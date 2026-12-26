import type { IncomingMessage, ServerResponse } from 'node:http';
import crypto from 'node:crypto';
import { Resend } from 'resend';
import { getAdminAuth, getAdminDb, getAdminStorage } from './_firebase-admin';
import type { EmailAttachment, EmailMessage, Mailbox, SendEmailPayload } from '../src/types/email';

interface VercelRequest extends IncomingMessage {
  body?: SendEmailPayload | string;
}

interface VercelResponse extends ServerResponse {
  status(code: number): VercelResponse;
  json(data: unknown): void;
}

function setCors(res: VercelResponse): void {
  res.setHeader('Access-Control-Allow-Credentials', 'true');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Authorization, Content-Type');
}

function normalizeEmail(value: string): string {
  return value.trim().toLowerCase();
}

function sanitizeFilename(name: string): string {
  return name.replace(/[^a-zA-Z0-9._-]/g, '_').slice(0, 120) || 'anexo';
}

function buildSnippet(text: string, html?: string): string {
  const source = (text || html?.replace(/<[^>]+>/g, ' ') || '').replace(/\s+/g, ' ').trim();
  return source.length > 160 ? `${source.slice(0, 157)}...` : source;
}

export default async function handler(req: VercelRequest, res: VercelResponse): Promise<void> {
  setCors(res);

  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method Not Allowed' });
    return;
  }

  const resendKey = process.env.RESEND_API_KEY;
  if (!resendKey) {
    res.status(500).json({ error: 'RESEND_API_KEY não configurado na Vercel.' });
    return;
  }

  try {
    const authHeader = String(req.headers.authorization || '');
    const idToken = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
    if (!idToken) {
      res.status(401).json({ error: 'Token de autenticação ausente.' });
      return;
    }

    const decoded = await getAdminAuth().verifyIdToken(idToken);
    const payload: SendEmailPayload =
      typeof req.body === 'string' ? JSON.parse(req.body) : (req.body as SendEmailPayload);

    if (!payload?.fromAddress || !Array.isArray(payload.to) || payload.to.length === 0) {
      res.status(400).json({ error: 'Informe remetente e ao menos um destinatário.' });
      return;
    }

    const fromAddress = normalizeEmail(payload.fromAddress);
    const db = getAdminDb();

    // Verifica se a caixa existe e pertence ao usuário autenticado (ou se é Admin)
    const mailboxRef = db.collection('mailboxes').doc(fromAddress);
    const mailboxSnap = await mailboxRef.get();
    if (!mailboxSnap.exists) {
      res.status(404).json({ error: 'Caixa de e-mail não encontrada.' });
      return;
    }

    const mailbox = mailboxSnap.data() as Mailbox;
    if (mailbox.active === false) {
      res.status(403).json({ error: 'Esta caixa de e-mail está desativada.' });
      return;
    }

    const userEmail = decoded.email ? normalizeEmail(decoded.email) : '';
    const isOwner =
      Array.isArray(mailbox.owners) &&
      (mailbox.owners.includes(decoded.uid) || (userEmail && mailbox.owners.includes(userEmail)));

    if (!isOwner) {
      let isAdmin = false;
      if (userEmail) {
        const userDoc = await db.collection('users').doc(userEmail).get();
        const role = String(userDoc.data()?.role || '').toLowerCase();
        isAdmin = role === 'admin';
      }
      if (!isAdmin) {
        res.status(403).json({ error: 'Sem permissão para enviar por esta caixa.' });
        return;
      }
    }

    const resend = new Resend(resendKey);
    const formattedFrom = mailbox.displayName
      ? `${mailbox.displayName} <${fromAddress}>`
      : fromAddress;

    const toList = payload.to.map(normalizeEmail).filter(Boolean);
    const ccList = (payload.cc ?? []).map(normalizeEmail).filter(Boolean);
    const bccList = (payload.bcc ?? []).map(normalizeEmail).filter(Boolean);

    const headers: Record<string, string> = {};
    if (payload.inReplyTo) headers['In-Reply-To'] = payload.inReplyTo;
    if (payload.references?.length) headers['References'] = payload.references.join(' ');

    const resendAttachments = payload.attachments?.map((att) => ({
      filename: att.filename,
      content: Buffer.from(att.contentBase64, 'base64'),
    }));

    const emailOptions = {
      from: formattedFrom,
      to: toList,
      ...(ccList.length ? { cc: ccList } : {}),
      ...(bccList.length ? { bcc: bccList } : {}),
      subject: payload.subject || '(Sem assunto)',
      ...(payload.html ? { html: payload.html, text: payload.text || '' } : { text: payload.text || '' }),
      ...(Object.keys(headers).length ? { headers } : {}),
      ...(resendAttachments?.length ? { attachments: resendAttachments } : {}),
    };

    const { data, error } = await resend.emails.send(emailOptions);

    if (error) {
      console.error('Erro Resend:', error);
      res.status(502).json({ error: error.message || 'Falha ao enviar via Resend.' });
      return;
    }

    const msgRef = mailboxRef.collection('messages').doc();
    const nowIso = new Date().toISOString();
    const savedAttachments: EmailAttachment[] = [];

    if (payload.attachments?.length) {
      const bucket = getAdminStorage().bucket();
      for (const att of payload.attachments) {
        const safeName = sanitizeFilename(att.filename);
        const storagePath = `webmail/${fromAddress}/${msgRef.id}/${safeName}`;
        try {
          const file = bucket.file(storagePath);
          const buffer = Buffer.from(att.contentBase64, 'base64');
          await file.save(buffer, {
            contentType: att.contentType || 'application/octet-stream',
            resumable: false,
          });
          const [signedUrl] = await file.getSignedUrl({
            action: 'read',
            expires: Date.now() + 1000 * 60 * 60 * 24 * 365,
          });
          savedAttachments.push({
            filename: att.filename,
            contentType: att.contentType || 'application/octet-stream',
            size: buffer.length,
            storagePath,
            downloadUrl: signedUrl,
          });
        } catch (storageErr) {
          console.error('Erro ao salvar anexo enviado:', storageErr);
        }
      }
    }

    const threadId =
      payload.threadId ||
      data?.id ||
      `thread_${Date.now()}_${crypto.randomBytes(4).toString('hex')}`;

    const sentDoc: Omit<EmailMessage, 'id'> = {
      mailbox: fromAddress,
      folder: 'sent',
      from: { address: fromAddress, name: mailbox.displayName },
      to: toList.map((address) => ({ address })),
      ...(ccList.length ? { cc: ccList.map((address) => ({ address })) } : {}),
      ...(bccList.length ? { bcc: bccList.map((address) => ({ address })) } : {}),
      subject: payload.subject || '(Sem assunto)',
      snippet: buildSnippet(payload.text || '', payload.html),
      textBody: payload.text || '',
      ...(payload.html ? { htmlBody: payload.html } : {}),
      attachments: savedAttachments,
      isRead: true,
      threadId,
      ...(data?.id ? { messageIdHeader: `<${data.id}@resend.dev>` } : {}),
      ...(payload.inReplyTo ? { inReplyTo: payload.inReplyTo } : {}),
      createdAt: nowIso,
      sentAt: nowIso,
    };

    await msgRef.set(sentDoc);

    res.status(200).json({
      id: msgRef.id,
      resendId: data?.id,
      threadId,
    });
  } catch (error) {
    console.error('Erro ao enviar e-mail:', error);
    res.status(500).json({ error: 'Falha interna ao enviar e-mail.' });
  }
}
