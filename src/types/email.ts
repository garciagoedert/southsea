export type EmailFolder = 'inbox' | 'sent' | 'drafts' | 'trash';

export interface EmailAddress {
  name?: string;
  address: string;
}

export interface EmailAttachment {
  filename: string;
  contentType: string;
  size: number;
  storagePath?: string;
  downloadUrl?: string;
  contentBase64?: string;
}

export interface Mailbox {
  address: string;
  displayName: string;
  owners: string[];
  active: boolean;
  signatureHtml?: string;
  createdAt: string;
  createdBy?: string;
}

export interface EmailMessage {
  id?: string;
  mailbox: string;
  folder: EmailFolder;
  from: EmailAddress;
  to: EmailAddress[];
  cc?: EmailAddress[];
  bcc?: EmailAddress[];
  replyTo?: EmailAddress;
  subject: string;
  snippet: string;
  textBody: string;
  htmlBody?: string;
  attachments: EmailAttachment[];
  isRead: boolean;
  isStarred?: boolean;
  threadId: string;
  messageIdHeader?: string;
  inReplyTo?: string;
  references?: string[];
  createdAt: string;
  receivedAt?: string;
  sentAt?: string;
}

export interface InboundEmailPayload {
  from: EmailAddress;
  to: EmailAddress[];
  cc?: EmailAddress[];
  replyTo?: EmailAddress;
  subject: string;
  text?: string;
  html?: string;
  messageId?: string;
  inReplyTo?: string;
  references?: string[];
  attachments?: Array<{
    filename: string;
    contentType: string;
    size: number;
    contentBase64: string;
  }>;
  receivedAt?: string;
}

export interface SendEmailPayload {
  fromAddress: string;
  to: string[];
  cc?: string[];
  bcc?: string[];
  subject: string;
  text?: string;
  html?: string;
  inReplyTo?: string;
  threadId?: string;
  references?: string[];
  attachments?: Array<{
    filename: string;
    contentType: string;
    contentBase64: string;
  }>;
}
