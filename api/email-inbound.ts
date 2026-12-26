import type { IncomingMessage, ServerResponse } from 'node:http';
import crypto from 'node:crypto';
import { getAdminDb, getAdminStorage } from './_firebase-admin';
import type { EmailAttachment, EmailMessage, InboundEmailPayload } from '../src/types/email';

interface VercelRequest extends IncomingMessage {
  body?: InboundEmailPayload | string;
}

interface VercelResponse extends ServerResponse {
  status(code: number): VercelResponse;
  json(data: unknown): void;
}

const ALLOWED_DOMAIN = (process.env.EMAIL_DOMAIN || 'southsea.com.br').toLowerCase();
const FALLBACK_CATCHALL_MAILBOX = (process.env.FALLBACK_CATCHALL_MAILBOX || '').trim().toLowerCase();

function normalizeEmail(value: string): string {
  return value.trim().toLowerCase();
}

function buildSnippet(text: string, html?: string): string {
  const source = (text || html?.replace(/<[^>]+>/g, ' ') || '').replace(/\s+/g, ' ').trim();
  return source.length > 160 ? `${source.slice(0, 157)}...` : source;
}

function sanitizeFilename(name: string): string {
  return name.replace(/[^a-zA-Z0-9._-]/g, '_').slice(0, 120) || 'anexo';
}

function timingSafeMatch(expected: string, provided: string): boolean {
  const a = Buffer.from(expected, 'utf8');
  const b = Buffer.from(provided, 'utf8');
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

async function resolveThreadId(
  mailbox: string,
  payload: InboundEmailPayload
): Promise<string> {
  const db = getAdminDb();
  const candidates = [
    ...(payload.inReplyTo ? [payload.inReplyTo] : []),
    ...(payload.references ?? []),
  ].filter(Boolean);

  for (const refId of candidates.slice(0, 5)) {
    const snap = await db
      .collection('mailboxes')
      .doc(mailbox)
      .collection('messages')
      .where('messageIdHeader', '==', refId)
      .limit(1)
      .get();

    if (!snap.empty) {
      const existing = snap.docs[0].data() as EmailMessage;
      if (existing.threadId) return existing.threadId;
    }
  }

  return payload.messageId || `thread_${Date.now()}_${crypto.randomBytes(4).toString('hex')}`;
}

export default async function handler(req: VercelRequest, res: VercelResponse): Promise<void> {
  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method Not Allowed' });
    return;
  }

  const secret = process.env.INBOUND_EMAIL_SECRET;
  if (!secret) {
    res.status(500).json({ error: 'INBOUND_EMAIL_SECRET não configurado na Vercel.' });
    return;
  }

  const authHeader = String(req.headers.authorization || '');
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
  if (!token || !timingSafeMatch(secret, token)) {
    res.status(401).json({ error: 'Unauthorized' });
    return;
  }

  try {
    const payload: InboundEmailPayload =
      typeof req.body === 'string' ? JSON.parse(req.body) : (req.body as InboundEmailPayload);

    if (!payload || !payload.from?.address || !Array.isArray(payload.to) || payload.to.length === 0) {
      res.status(400).json({ error: 'Payload de e-mail inválido.' });
      return;
    }

    const db = getAdminDb();
    const recipients = new Set<string>();
    for (const r of [...payload.to, ...(payload.cc ?? [])]) {
      const addr = normalizeEmail(r.address);
      if (addr.endsWith(`@${ALLOWED_DOMAIN}`)) {
        recipients.add(addr);
      }
    }

    if (recipients.size === 0) {
      res.status(200).json({ saved: 0, reason: 'No recipients for allowed domain' });
      return;
    }

    const targetMailboxes = new Set<string>();
    for (const addr of recipients) {
      const boxSnap = await db.collection('mailboxes').doc(addr).get();
      if (boxSnap.exists && boxSnap.data()?.active !== false) {
        targetMailboxes.add(addr);
      } else if (FALLBACK_CATCHALL_MAILBOX) {
        const fallbackSnap = await db.collection('mailboxes').doc(FALLBACK_CATCHALL_MAILBOX).get();
        if (fallbackSnap.exists && fallbackSnap.data()?.active !== false) {
          targetMailboxes.add(FALLBACK_CATCHALL_MAILBOX);
        }
      }
    }

    if (targetMailboxes.size === 0) {
      res.status(200).json({ saved: 0, reason: 'No active mailbox matched' });
      return;
    }

    const bucket = getAdminStorage().bucket();
    const nowIso = new Date().toISOString();
    const savedIds: string[] = [];

    for (const mailbox of targetMailboxes) {
      const msgRef = db.collection('mailboxes').doc(mailbox).collection('messages').doc();
      const attachments: EmailAttachment[] = [];

      if (Array.isArray(payload.attachments) && payload.attachments.length > 0) {
        for (const att of payload.attachments) {
          const safeName = sanitizeFilename(att.filename);
          const storagePath = `webmail/${mailbox}/${msgRef.id}/${safeName}`;
          try {
            const file = bucket.file(storagePath);
            const buffer = Buffer.from(att.contentBase64, 'base64');
            await file.save(buffer, {
              contentType: att.contentType || 'application/octet-stream',
              resumable: false,
            });
            const [signedUrl] = await file.getSignedUrl({
              action: 'read',
              expires: Date.now() + 1000 * 60 * 60 * 24 * 365, // 1 ano
            });
            attachments.push({
              filename: att.filename,
              contentType: att.contentType || 'application/octet-stream',
              size: buffer.length,
              storagePath,
              downloadUrl: signedUrl,
            });
          } catch (storageErr) {
            console.error('Erro ao salvar anexo no Storage:', storageErr);
            attachments.push({
              filename: att.filename,
              contentType: att.contentType || 'application/octet-stream',
              size: att.size || 0,
            });
          }
        }
      }

      const threadId = await resolveThreadId(mailbox, payload);
      const docData: Omit<EmailMessage, 'id'> = {
        mailbox,
        folder: 'inbox',
        from: {
          address: normalizeEmail(payload.from.address),
          ...(payload.from.name ? { name: payload.from.name } : {}),
        },
        to: payload.to.map((r) => ({
          address: normalizeEmail(r.address),
          ...(r.name ? { name: r.name } : {}),
        })),
        ...(payload.cc?.length
          ? {
              cc: payload.cc.map((r) => ({
                address: normalizeEmail(r.address),
                ...(r.name ? { name: r.name } : {}),
              })),
            }
          : {}),
        ...(payload.replyTo?.address ? { replyTo: payload.replyTo } : {}),
        subject: payload.subject || '(Sem assunto)',
        snippet: buildSnippet(payload.text || '', payload.html),
        textBody: payload.text || '',
        ...(payload.html ? { htmlBody: payload.html } : {}),
        attachments,
        isRead: false,
        isStarred: false,
        threadId,
        ...(payload.messageId ? { messageIdHeader: payload.messageId } : {}),
        ...(payload.inReplyTo ? { inReplyTo: payload.inReplyTo } : {}),
        ...(payload.references?.length ? { references: payload.references } : {}),
        createdAt: nowIso,
        receivedAt: payload.receivedAt || nowIso,
      };

      await msgRef.set(docData);
      savedIds.push(`${mailbox}/${msgRef.id}`);
    }

    res.status(200).json({ saved: savedIds.length, ids: savedIds });
  } catch (error) {
    console.error('Erro ao processar e-mail recebido:', error);
    res.status(500).json({ error: 'Falha ao processar e-mail recebido.' });
  }
}
