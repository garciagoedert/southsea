import PostalMime from 'postal-mime';

export interface Env {
  INBOUND_WEBHOOK_URL: string;
  INBOUND_EMAIL_SECRET: string;
}

interface ForwardableEmailMessage {
  readonly from: string;
  readonly to: string;
  readonly headers: Headers;
  readonly raw: ReadableStream<Uint8Array>;
  readonly rawSize: number;
  setReject(reason: string): void;
}

function arrayBufferToBase64(buffer: ArrayBuffer): string {
  const bytes = new Uint8Array(buffer);
  let binary = '';
  const chunkSize = 0x8000;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
  }
  return btoa(binary);
}

const MAX_ATTACHMENT_BYTES = 5 * 1024 * 1024; // 5 MB por anexo (limite seguro para webhook JSON)

export default {
  async email(message: ForwardableEmailMessage, env: Env): Promise<void> {
    const parser = new PostalMime();
    const rawBuffer = await new Response(message.raw).arrayBuffer();
    const parsed = await parser.parse(rawBuffer);

    const attachments = (parsed.attachments ?? [])
      .filter((att) => {
        const size =
          typeof att.content === 'string' ? att.content.length : att.content.byteLength;
        return size <= MAX_ATTACHMENT_BYTES;
      })
      .map((att) => {
        const buffer =
          typeof att.content === 'string'
            ? new TextEncoder().encode(att.content).buffer
            : att.content;
        return {
          filename: att.filename || 'anexo',
          contentType: att.mimeType || 'application/octet-stream',
          size: buffer.byteLength,
          contentBase64: arrayBufferToBase64(buffer),
        };
      });

    const payload = {
      from: {
        address: parsed.from?.address || message.from,
        name: parsed.from?.name || undefined,
      },
      to: (parsed.to?.length ? parsed.to : [{ address: message.to }]).map((r) => ({
        address: r.address || message.to,
        name: r.name || undefined,
      })),
      cc: (parsed.cc ?? []).map((r) => ({
        address: r.address || '',
        name: r.name || undefined,
      })),
      replyTo: parsed.replyTo?.[0]
        ? {
            address: parsed.replyTo[0].address || '',
            name: parsed.replyTo[0].name || undefined,
          }
        : undefined,
      subject: parsed.subject || '(Sem assunto)',
      text: parsed.text || '',
      html: parsed.html || undefined,
      messageId: parsed.messageId || message.headers.get('message-id') || undefined,
      inReplyTo: parsed.inReplyTo || message.headers.get('in-reply-to') || undefined,
      references: parsed.references
        ? parsed.references.split(/\s+/).filter(Boolean)
        : undefined,
      attachments,
      receivedAt: new Date().toISOString(),
    };

    const res = await fetch(env.INBOUND_WEBHOOK_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${env.INBOUND_EMAIL_SECRET}`,
      },
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      const errText = await res.text();
      console.error('Webhook inbound falhou:', res.status, errText);
      throw new Error(`Webhook inbound returned ${res.status}`);
    }
  },
};
