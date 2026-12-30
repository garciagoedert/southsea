import DOMPurify from 'dompurify';
import './webmail.css';
import type { EmailFolder, EmailMessage, Mailbox } from '../types/email';

// Reutiliza a instância compartilhada do Firebase e UI da intranet (sem bundle duplicado)
// @ts-expect-error Módulo JS externo resolvido em runtime em intranet/dist/webmail.js
import { db, auth } from '../firebase-config.js';
// @ts-expect-error Módulo JS externo resolvido em runtime em intranet/dist/webmail.js
import { loadComponents } from '../common-ui.js';
// @ts-expect-error CDN ESM do Firebase 11.6.1
import { onAuthStateChanged } from 'https://www.gstatic.com/firebasejs/11.6.1/firebase-auth.js';
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  onSnapshot,
  orderBy,
  query,
  updateDoc,
  where,
  // @ts-expect-error CDN ESM do Firebase 11.6.1
} from 'https://www.gstatic.com/firebasejs/11.6.1/firebase-firestore.js';

interface CurrentUser {
  uid: string;
  email: string;
  name?: string;
  role?: string;
}

interface PendingAttachment {
  filename: string;
  contentType: string;
  size: number;
  contentBase64: string;
}

type EditorMode = 'visual' | 'html' | 'preview';

interface WebmailState {
  user: CurrentUser | null;
  mailboxes: Mailbox[];
  activeMailbox: string | null;
  activeFolder: EmailFolder;
  messages: EmailMessage[];
  activeMessageId: string | null;
  searchQuery: string;
  editorMode: EditorMode;
  unsubscribeMessages: (() => void) | null;
  replyContext: {
    inReplyTo?: string;
    threadId?: string;
    references?: string[];
  } | null;
  pendingAttachments: PendingAttachment[];
}

const state: WebmailState = {
  user: null,
  mailboxes: [],
  activeMailbox: null,
  activeFolder: 'inbox',
  messages: [],
  activeMessageId: null,
  searchQuery: '',
  editorMode: 'visual',
  unsubscribeMessages: null,
  replyContext: null,
  pendingAttachments: [],
};

const el = <T extends HTMLElement>(id: string): T => {
  const node = document.getElementById(id);
  if (!node) throw new Error(`Elemento #${id} não encontrado.`);
  return node as T;
};

function escapeHtml(raw: string): string {
  return raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatDate(iso?: string): string {
  if (!iso) return '';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  const now = new Date();
  const sameDay =
    d.getDate() === now.getDate() &&
    d.getMonth() === now.getMonth() &&
    d.getFullYear() === now.getFullYear();
  if (sameDay) {
    return d.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
  }
  return d.toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' });
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function setStatus(message: string, isError = false): void {
  const container = document.getElementById('wm-toast-container');
  if (!container || !message) return;

  const toast = document.createElement('div');
  toast.className = `wm-toast${isError ? ' is-error' : ''}`;
  toast.setAttribute('role', isError ? 'alert' : 'status');

  const icon = document.createElement('i');
  icon.className = isError
    ? 'fas fa-exclamation-circle text-red-500 text-sm shrink-0'
    : 'fas fa-check-circle text-emerald-500 text-sm shrink-0';

  const text = document.createElement('span');
  text.textContent = message;

  const closeBtn = document.createElement('button');
  closeBtn.type = 'button';
  closeBtn.className = 'wm-toast-close';
  closeBtn.setAttribute('aria-label', 'Fechar notificação');
  closeBtn.innerHTML = '&times;';

  toast.append(icon, text, closeBtn);
  container.appendChild(toast);

  // Limita a 3 toasts simultâneos para manter a tela limpa
  while (container.children.length > 3) {
    container.firstElementChild?.remove();
  }

  requestAnimationFrame(() => toast.classList.add('show'));

  let removed = false;
  const dismiss = (): void => {
    if (removed) return;
    removed = true;
    toast.classList.remove('show');
    window.setTimeout(() => toast.remove(), 220);
  };

  closeBtn.addEventListener('click', dismiss);
  window.setTimeout(dismiss, isError ? 5000 : 3000);
}

function getSavedMailboxKey(user: CurrentUser): string {
  return `southsea:webmail:activeMailbox:${user.email.toLowerCase()}`;
}

function getSavedMailbox(user: CurrentUser): string | null {
  try {
    return localStorage.getItem(getSavedMailboxKey(user));
  } catch {
    return null;
  }
}

function saveActiveMailbox(mailbox: string): void {
  if (!state.user) return;
  try {
    localStorage.setItem(getSavedMailboxKey(state.user), mailbox);
  } catch {
    // Ignora falha de storage em navegadores restritos
  }
}

function closeMailboxMenu(): void {
  const trigger = document.getElementById('wm-mailbox-trigger');
  const menu = document.getElementById('wm-mailbox-menu');
  if (trigger) trigger.setAttribute('aria-expanded', 'false');
  if (menu) menu.classList.add('hidden');
}

function selectMailbox(address: string): void {
  if (!address || address === state.activeMailbox) {
    closeMailboxMenu();
    return;
  }
  state.activeMailbox = address;
  state.activeMessageId = null;
  saveActiveMailbox(address);
  renderMailboxSelector();
  closeMailboxMenu();
  subscribeMessages(address);
}

function renderMailboxSelector(): void {
  const trigger = el<HTMLButtonElement>('wm-mailbox-trigger');
  const avatar = el<HTMLSpanElement>('wm-mailbox-avatar');
  const nameEl = el<HTMLSpanElement>('wm-mailbox-name');
  const addrEl = el<HTMLSpanElement>('wm-mailbox-address');
  const chevron = el<HTMLElement>('wm-mailbox-chevron');
  const menu = el<HTMLDivElement>('wm-mailbox-menu');

  if (state.mailboxes.length === 0) {
    avatar.textContent = '!';
    nameEl.textContent = 'Sem caixa vinculada';
    addrEl.textContent = '';
    chevron.classList.add('hidden');
    trigger.disabled = true;
    menu.innerHTML = '';
    return;
  }

  const active =
    state.mailboxes.find((b) => b.address === state.activeMailbox) || state.mailboxes[0];
  const label = active.displayName || active.address.split('@')[0];

  avatar.textContent = label.charAt(0).toUpperCase();
  nameEl.textContent = label;
  addrEl.textContent = active.address;
  trigger.title = `${label} (${active.address})`;

  const hasMultiple = state.mailboxes.length > 1;
  trigger.disabled = !hasMultiple;
  chevron.classList.toggle('hidden', !hasMultiple);

  if (!hasMultiple) {
    menu.innerHTML = '';
    closeMailboxMenu();
    return;
  }

  menu.innerHTML = state.mailboxes
    .map((box) => {
      const boxLabel = box.displayName || box.address.split('@')[0];
      const isSelected = box.address === state.activeMailbox;
      return `
        <button
          type="button"
          role="option"
          aria-selected="${isSelected}"
          data-mailbox-option="${escapeHtml(box.address)}"
          class="wm-mailbox-option ${isSelected ? 'active' : ''}"
        >
          <span class="w-6 h-6 rounded-full ${isSelected ? 'bg-slate-900 dark:bg-blue-600 text-white' : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-200'} text-[11px] font-bold flex items-center justify-center shrink-0">
            ${escapeHtml(boxLabel.charAt(0).toUpperCase())}
          </span>
          <span class="min-w-0 flex-1">
            <span class="block text-xs font-semibold text-gray-900 dark:text-white truncate">${escapeHtml(boxLabel)}</span>
            <span class="block text-[10px] text-gray-500 dark:text-gray-400 truncate">${escapeHtml(box.address)}</span>
          </span>
          ${isSelected ? '<i class="fas fa-check text-[10px] text-blue-600 dark:text-blue-400 shrink-0"></i>' : ''}
        </button>
      `;
    })
    .join('');

  menu.querySelectorAll<HTMLButtonElement>('[data-mailbox-option]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const addr = btn.dataset.mailboxOption;
      if (addr) selectMailbox(addr);
    });
  });
}

function renderFolderCounts(): void {
  const unreadInbox = state.messages.filter((m) => m.folder === 'inbox' && !m.isRead).length;
  const draftsCount = state.messages.filter((m) => m.folder === 'drafts').length;
  el<HTMLSpanElement>('wm-count-inbox').textContent = unreadInbox > 0 ? String(unreadInbox) : '';
  el<HTMLSpanElement>('wm-count-drafts').textContent = draftsCount > 0 ? String(draftsCount) : '';

  document.querySelectorAll<HTMLButtonElement>('[data-folder]').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.folder === state.activeFolder);
  });
}

function getFilteredMessages(): EmailMessage[] {
  const q = state.searchQuery.trim().toLowerCase();
  return state.messages.filter((msg) => {
    if (msg.folder !== state.activeFolder) return false;
    if (!q) return true;
    const hay = [
      msg.subject,
      msg.from?.name || '',
      msg.from?.address || '',
      msg.snippet || '',
      ...(msg.to || []).map((t) => t.address),
    ]
      .join(' ')
      .toLowerCase();
    return hay.includes(q);
  });
}

function renderMessageList(): void {
  const container = el<HTMLDivElement>('wm-message-list');
  const filtered = getFilteredMessages();

  if (!state.activeMailbox) {
    container.innerHTML = `
      <div class="p-6 text-center text-sm text-gray-500 dark:text-gray-400">
        <i class="fas fa-envelope-open-text text-3xl mb-3 opacity-40"></i>
        <p class="font-semibold mb-1">Nenhuma caixa @southsea.com.br vinculada.</p>
        <p>Peça ao administrador para criar e vincular um endereço em <strong>Admin → Caixas de E-mail</strong>.</p>
      </div>
    `;
    return;
  }

  if (filtered.length === 0) {
    container.innerHTML = `
      <div class="p-6 text-center text-sm text-gray-500 dark:text-gray-400">
        <i class="fas fa-inbox text-2xl mb-2 opacity-40"></i>
        <p>Nenhuma mensagem nesta pasta.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = filtered
    .map((msg) => {
      const isSelected = msg.id === state.activeMessageId;
      const isUnread = !msg.isRead && msg.folder === 'inbox';
      const senderLabel =
        msg.folder === 'sent'
          ? `Para: ${msg.to.map((t) => t.address).join(', ')}`
          : msg.from.name || msg.from.address;
      const attachIcon = msg.attachments?.length
        ? `<i class="fas fa-paperclip text-xs opacity-60 ml-1" title="${msg.attachments.length} anexo(s)"></i>`
        : '';

      return `
        <button
          type="button"
          data-msg-id="${escapeHtml(msg.id || '')}"
          class="webmail-list-item w-full text-left px-4 py-3 hover:bg-gray-100 dark:hover:bg-gray-800/70 ${
            isUnread ? 'unread bg-blue-50/40 dark:bg-blue-950/20' : ''
          } ${isSelected ? 'active' : ''}"
        >
          <div class="flex items-center justify-between gap-2 mb-1">
            <span class="truncate text-sm ${isUnread ? 'font-bold text-gray-900 dark:text-white' : 'font-medium text-gray-700 dark:text-gray-300'}">
              ${escapeHtml(senderLabel)}
            </span>
            <span class="text-xs text-gray-400 shrink-0">${formatDate(msg.receivedAt || msg.sentAt || msg.createdAt)}</span>
          </div>
          <div class="flex items-center justify-between gap-1">
            <span class="truncate text-sm ${isUnread ? 'font-semibold text-gray-900 dark:text-white' : 'text-gray-600 dark:text-gray-300'}">
              ${escapeHtml(msg.subject || '(Sem assunto)')}
            </span>
            ${attachIcon}
          </div>
          <p class="truncate text-xs text-gray-500 dark:text-gray-400 mt-0.5">${escapeHtml(msg.snippet || '')}</p>
        </button>
      `;
    })
    .join('');

  container.querySelectorAll<HTMLButtonElement>('[data-msg-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.msgId;
      if (id) void openMessage(id);
    });
  });
}

function renderReadingPane(): void {
  const pane = el<HTMLDivElement>('wm-reading-pane');
  const msg = state.messages.find((m) => m.id === state.activeMessageId);

  if (!msg) {
    pane.innerHTML = `
      <div class="h-full flex flex-col items-center justify-center text-gray-400 dark:text-gray-500 p-8 text-center">
        <i class="fas fa-envelope text-5xl mb-4 opacity-30"></i>
        <p class="text-base font-medium">Selecione uma mensagem para ler</p>
        <p class="text-sm mt-1">Ou clique em <strong>Novo E-mail</strong> para enviar uma mensagem.</p>
      </div>
    `;
    return;
  }

  const sanitizedHtml = msg.htmlBody
    ? DOMPurify.sanitize(msg.htmlBody, { USE_PROFILES: { html: true } })
    : '';

  const attachmentsHtml = msg.attachments?.length
    ? `
      <div class="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
        <p class="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-2">
          Anexos (${msg.attachments.length})
        </p>
        <div class="flex flex-wrap gap-2">
          ${msg.attachments
            .map((att) =>
              att.downloadUrl
                ? `<a href="${escapeHtml(att.downloadUrl)}" target="_blank" rel="noopener noreferrer"
                     class="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 text-xs">
                     <i class="fas fa-paperclip text-blue-500"></i>
                     <span>${escapeHtml(att.filename)}</span>
                     <span class="text-gray-400">(${formatBytes(att.size)})</span>
                   </a>`
                : `<span class="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-xs opacity-70">
                     <i class="fas fa-paperclip"></i>
                     <span>${escapeHtml(att.filename)} (${formatBytes(att.size)})</span>
                   </span>`
            )
            .join('')}
        </div>
      </div>
    `
    : '';

  pane.innerHTML = `
    <div class="p-6 flex flex-col h-full overflow-y-auto">
      <div class="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-gray-200 dark:border-gray-700">
        <div>
          <h2 class="text-xl font-bold text-gray-900 dark:text-white">${escapeHtml(msg.subject || '(Sem assunto)')}</h2>
          <div class="mt-2 text-sm text-gray-600 dark:text-gray-300 space-y-0.5">
            <p><span class="font-semibold">De:</span> ${escapeHtml(msg.from.name ? `${msg.from.name} <${msg.from.address}>` : msg.from.address)}</p>
            <p><span class="font-semibold">Para:</span> ${escapeHtml(msg.to.map((t) => t.address).join(', '))}</p>
            ${msg.cc?.length ? `<p><span class="font-semibold">Cc:</span> ${escapeHtml(msg.cc.map((t) => t.address).join(', '))}</p>` : ''}
            ${msg.bcc?.length ? `<p><span class="font-semibold">Cco:</span> ${escapeHtml(msg.bcc.map((t) => t.address).join(', '))}</p>` : ''}
            <p class="text-xs text-gray-400">${new Date(msg.receivedAt || msg.sentAt || msg.createdAt).toLocaleString('pt-BR')}</p>
          </div>
        </div>
        <div class="flex items-center gap-2">
          <button id="wm-reply-btn" class="px-3 py-1.5 rounded-lg bg-slate-900 dark:bg-blue-600 text-white text-xs font-semibold hover:opacity-90">
            <i class="fas fa-reply mr-1"></i> Responder
          </button>
          <button id="wm-forward-btn" class="px-3 py-1.5 rounded-lg border border-gray-300 dark:border-gray-600 text-xs font-semibold hover:bg-gray-100 dark:hover:bg-gray-800">
            <i class="fas fa-share mr-1"></i> Encaminhar
          </button>
          <button id="wm-trash-btn" class="px-3 py-1.5 rounded-lg border border-red-300 dark:border-red-800 text-red-600 dark:text-red-400 text-xs font-semibold hover:bg-red-50 dark:hover:bg-red-900/30">
            <i class="fas fa-trash mr-1"></i> ${msg.folder === 'trash' ? 'Excluir' : 'Lixeira'}
          </button>
        </div>
      </div>

      <div class="mt-5 flex-1 flex flex-col min-h-0">
        ${
          sanitizedHtml
            ? `<iframe id="wm-html-frame" class="webmail-iframe" sandbox="allow-popups allow-popups-to-escape-sandbox"></iframe>`
            : `<pre class="whitespace-pre-wrap font-sans text-sm leading-relaxed text-gray-800 dark:text-gray-200">${escapeHtml(msg.textBody || '')}</pre>`
        }
      </div>

      ${attachmentsHtml}
    </div>
  `;

  if (sanitizedHtml) {
    const iframe = document.getElementById('wm-html-frame') as HTMLIFrameElement | null;
    if (iframe) {
      iframe.srcdoc = `<!DOCTYPE html><html><head><meta charset="utf-8"><style>body{font-family:Inter,system-ui,sans-serif;font-size:14px;line-height:1.5;color:#1e293b;padding:16px;margin:0;}img{max-width:100%;height:auto;}</style></head><body>${sanitizedHtml}</body></html>`;
    }
  }

  document.getElementById('wm-reply-btn')?.addEventListener('click', () => openComposer('reply', msg));
  document.getElementById('wm-forward-btn')?.addEventListener('click', () => openComposer('forward', msg));
  document.getElementById('wm-trash-btn')?.addEventListener('click', () => void moveOrDelete(msg));
}

async function openMessage(messageId: string): Promise<void> {
  state.activeMessageId = messageId;
  renderMessageList();
  renderReadingPane();

  const msg = state.messages.find((m) => m.id === messageId);
  if (msg && !msg.isRead && state.activeMailbox) {
    try {
      await updateDoc(doc(db, 'mailboxes', state.activeMailbox, 'messages', messageId), {
        isRead: true,
      });
    } catch (err) {
      console.error('Erro ao marcar como lido:', err);
    }
  }
}

async function moveOrDelete(msg: EmailMessage): Promise<void> {
  if (!state.activeMailbox || !msg.id) return;
  const ref = doc(db, 'mailboxes', state.activeMailbox, 'messages', msg.id);
  try {
    if (msg.folder === 'trash') {
      if (!window.confirm('Excluir permanentemente esta mensagem?')) return;
      await deleteDoc(ref);
      setStatus('Mensagem excluída permanentemente.');
    } else {
      await updateDoc(ref, { folder: 'trash' });
      setStatus('Mensagem movida para a Lixeira.');
    }
    state.activeMessageId = null;
    renderReadingPane();
  } catch (err) {
    console.error(err);
    setStatus('Erro ao atualizar mensagem.', true);
  }
}

function subscribeMessages(mailbox: string): void {
  if (state.unsubscribeMessages) {
    state.unsubscribeMessages();
    state.unsubscribeMessages = null;
  }

  const q = query(
    collection(db, 'mailboxes', mailbox, 'messages'),
    orderBy('createdAt', 'desc')
  );

  state.unsubscribeMessages = onSnapshot(
    q,
    (snap: { docs: Array<{ id: string; data: () => Omit<EmailMessage, 'id'> }> }) => {
      state.messages = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      renderFolderCounts();
      renderMessageList();
      if (state.activeMessageId && !state.messages.some((m) => m.id === state.activeMessageId)) {
        state.activeMessageId = null;
      }
      renderReadingPane();
    },
    (err: unknown) => {
      console.error('Erro ao carregar mensagens:', err);
      setStatus('Erro ao carregar mensagens da caixa selecionada.', true);
    }
  );
}

async function loadMailboxes(user: CurrentUser): Promise<void> {
  try {
    const boxesMap = new Map<string, Mailbox>();
    const normalizedEmail = user.email.toLowerCase();
    const isAdmin = (user.role || '').toLowerCase() === 'admin';

    if (isAdmin) {
      const allSnap = await getDocs(collection(db, 'mailboxes'));
      allSnap.forEach((d: { id: string; data: () => Mailbox }) => {
        const data = d.data();
        if (data.active !== false) boxesMap.set(d.id, { ...data, address: d.id });
      });
    } else {
      const byUid = await getDocs(
        query(collection(db, 'mailboxes'), where('owners', 'array-contains', user.uid))
      );
      byUid.forEach((d: { id: string; data: () => Mailbox }) => {
        const data = d.data();
        if (data.active !== false) boxesMap.set(d.id, { ...data, address: d.id });
      });

      const byEmail = await getDocs(
        query(collection(db, 'mailboxes'), where('owners', 'array-contains', normalizedEmail))
      );
      byEmail.forEach((d: { id: string; data: () => Mailbox }) => {
        const data = d.data();
        if (data.active !== false) boxesMap.set(d.id, { ...data, address: d.id });
      });
    }

    state.mailboxes = Array.from(boxesMap.values()).sort((a, b) =>
      a.address.localeCompare(b.address)
    );

    const saved = getSavedMailbox(user);
    const hasCurrent = state.activeMailbox && state.mailboxes.some((b) => b.address === state.activeMailbox);
    const hasSaved = saved && state.mailboxes.some((b) => b.address === saved);

    if (!hasCurrent) {
      if (hasSaved && saved) {
        state.activeMailbox = saved;
      } else if (state.mailboxes.length > 0) {
        state.activeMailbox = state.mailboxes[0].address;
        saveActiveMailbox(state.activeMailbox);
      } else {
        state.activeMailbox = null;
      }
    }

    renderMailboxSelector();
    if (state.activeMailbox) {
      subscribeMessages(state.activeMailbox);
    } else {
      renderMessageList();
    }
  } catch (err) {
    console.error('Erro ao carregar caixas de e-mail:', err);
    setStatus('Não foi possível carregar suas caixas de e-mail.', true);
  }
}

function renderPendingAttachments(): void {
  const list = el<HTMLDivElement>('wm-compose-attachments-list');
  if (state.pendingAttachments.length === 0) {
    list.innerHTML = '';
    return;
  }
  list.innerHTML = state.pendingAttachments
    .map(
      (att, idx) => `
      <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-gray-100 dark:bg-gray-700 text-xs">
        <i class="fas fa-paperclip text-blue-500"></i>
        ${escapeHtml(att.filename)} (${formatBytes(att.size)})
        <button type="button" data-remove-att="${idx}" class="text-red-500 hover:text-red-700 ml-1">&times;</button>
      </span>
    `
    )
    .join('');

  list.querySelectorAll<HTMLButtonElement>('[data-remove-att]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.removeAtt);
      state.pendingAttachments.splice(idx, 1);
      renderPendingAttachments();
    });
  });
}

function getComposerHtml(): string {
  const visual = el<HTMLDivElement>('wm-compose-visual');
  const htmlArea = el<HTMLTextAreaElement>('wm-compose-body');
  if (state.editorMode === 'html') return htmlArea.value;
  if (state.editorMode === 'preview') return htmlArea.value || visual.innerHTML;
  return visual.innerHTML;
}

function getComposerPlainText(html: string): string {
  const tmp = document.createElement('div');
  tmp.innerHTML = html;
  return (tmp.textContent || tmp.innerText || '').trim();
}

function buildFinalHtml(rawHtml: string): string {
  const activeBox = state.mailboxes.find((b) => b.address === state.activeMailbox);
  const sig = activeBox?.signatureHtml ? `<br><br>${activeBox.signatureHtml}` : '';
  return rawHtml + sig;
}

function setEditorMode(mode: EditorMode): void {
  const visual = el<HTMLDivElement>('wm-compose-visual');
  const htmlArea = el<HTMLTextAreaElement>('wm-compose-body');
  const preview = el<HTMLIFrameElement>('wm-compose-preview');
  const toolbar = el<HTMLDivElement>('wm-rich-toolbar');

  // Sincroniza conteúdo ao trocar de aba
  if (state.editorMode === 'visual' && mode !== 'visual') {
    htmlArea.value = visual.innerHTML;
  } else if (state.editorMode === 'html' && mode === 'visual') {
    visual.innerHTML = DOMPurify.sanitize(htmlArea.value, { USE_PROFILES: { html: true } });
  }

  state.editorMode = mode;

  document.querySelectorAll<HTMLButtonElement>('[data-editor-mode]').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.editorMode === mode);
  });

  visual.classList.toggle('hidden', mode !== 'visual');
  htmlArea.classList.toggle('hidden', mode !== 'html');
  preview.classList.toggle('hidden', mode !== 'preview');
  toolbar.classList.toggle('hidden', mode !== 'visual');

  if (mode === 'preview') {
    const safe = DOMPurify.sanitize(buildFinalHtml(htmlArea.value || visual.innerHTML), {
      USE_PROFILES: { html: true },
    });
    preview.srcdoc = `<!DOCTYPE html><html><head><meta charset="utf-8"><style>body{font-family:Inter,system-ui,sans-serif;font-size:14px;line-height:1.5;color:#1e293b;padding:16px;margin:0;}img{max-width:100%;height:auto;}</style></head><body>${safe}</body></html>`;
  }
}

function openComposer(mode: 'new' | 'reply' | 'forward' = 'new', refMsg?: EmailMessage): void {
  if (!state.activeMailbox) {
    setStatus('Nenhuma caixa de e-mail vinculada para enviar.', true);
    return;
  }

  state.pendingAttachments = [];
  renderPendingAttachments();
  state.replyContext = null;

  const toInput = el<HTMLInputElement>('wm-compose-to');
  const ccInput = el<HTMLInputElement>('wm-compose-cc');
  const bccInput = el<HTMLInputElement>('wm-compose-bcc');
  const subjectInput = el<HTMLInputElement>('wm-compose-subject');
  const visual = el<HTMLDivElement>('wm-compose-visual');
  const bodyInput = el<HTMLTextAreaElement>('wm-compose-body');
  const fromLabel = el<HTMLSpanElement>('wm-compose-from');

  fromLabel.textContent = state.activeMailbox;
  ccInput.value = '';
  bccInput.value = '';

  let initialHtml = '';
  if (mode === 'reply' && refMsg) {
    toInput.value = refMsg.from.address;
    subjectInput.value = /^re:/i.test(refMsg.subject) ? refMsg.subject : `Re: ${refMsg.subject}`;
    const quoted = escapeHtml(refMsg.textBody || '').replace(/\n/g, '<br>');
    initialHtml = `<p><br></p><blockquote style="border-left:3px solid #cbd5e1;padding-left:12px;color:#64748b;margin:12px 0;">Em ${new Date(refMsg.createdAt).toLocaleString('pt-BR')}, ${escapeHtml(refMsg.from.address)} escreveu:<br>${quoted}</blockquote>`;
    state.replyContext = {
      inReplyTo: refMsg.messageIdHeader,
      threadId: refMsg.threadId,
      references: [...(refMsg.references ?? []), ...(refMsg.messageIdHeader ? [refMsg.messageIdHeader] : [])],
    };
  } else if (mode === 'forward' && refMsg) {
    toInput.value = '';
    subjectInput.value = /^fwd:/i.test(refMsg.subject) ? refMsg.subject : `Fwd: ${refMsg.subject}`;
    const fwd = refMsg.htmlBody
      ? DOMPurify.sanitize(refMsg.htmlBody, { USE_PROFILES: { html: true } })
      : escapeHtml(refMsg.textBody || '').replace(/\n/g, '<br>');
    initialHtml = `<p><br></p><div style="border-top:1px solid #cbd5e1;padding-top:10px;color:#475569;"><strong>Mensagem encaminhada</strong><br>De: ${escapeHtml(refMsg.from.address)}<br>Assunto: ${escapeHtml(refMsg.subject)}<br><br>${fwd}</div>`;
  } else {
    toInput.value = '';
    subjectInput.value = '';
  }

  visual.innerHTML = initialHtml;
  bodyInput.value = initialHtml;
  setEditorMode('visual');

  const drawer = el<HTMLElement>('wm-compose-modal');
  const backdrop = el<HTMLDivElement>('wm-compose-backdrop');
  backdrop.classList.add('open');
  drawer.classList.add('open');
  drawer.setAttribute('aria-hidden', 'false');
}

function closeComposer(): void {
  const drawer = el<HTMLElement>('wm-compose-modal');
  const backdrop = el<HTMLDivElement>('wm-compose-backdrop');
  backdrop.classList.remove('open');
  drawer.classList.remove('open');
  drawer.setAttribute('aria-hidden', 'true');
}

function readFileAsBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = String(reader.result || '');
      const comma = result.indexOf(',');
      resolve(comma >= 0 ? result.slice(comma + 1) : result);
    };
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
}

async function handleSendEmail(event: Event): Promise<void> {
  event.preventDefault();
  if (!state.activeMailbox || !auth.currentUser) {
    setStatus('Sessão inválida. Faça login novamente.', true);
    return;
  }

  const sendBtn = el<HTMLButtonElement>('wm-send-btn');
  const to = el<HTMLInputElement>('wm-compose-to')
    .value.split(/[,;\s]+/)
    .map((s) => s.trim())
    .filter(Boolean);
  const cc = el<HTMLInputElement>('wm-compose-cc')
    .value.split(/[,;\s]+/)
    .map((s) => s.trim())
    .filter(Boolean);
  const bcc = el<HTMLInputElement>('wm-compose-bcc')
    .value.split(/[,;\s]+/)
    .map((s) => s.trim())
    .filter(Boolean);
  const subject = el<HTMLInputElement>('wm-compose-subject').value.trim();
  const rawHtml = getComposerHtml();
  const text = getComposerPlainText(rawHtml);

  if (to.length === 0) {
    setStatus('Informe ao menos um destinatário.', true);
    return;
  }

  const html = buildFinalHtml(rawHtml);

  sendBtn.disabled = true;
  sendBtn.innerHTML = '<i class="fas fa-spinner fa-spin mr-1"></i> Enviando...';

  try {
    const idToken = await auth.currentUser.getIdToken();
    const res = await fetch('/api/email-send', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${idToken}`,
      },
      body: JSON.stringify({
        fromAddress: state.activeMailbox,
        to,
        ...(cc.length ? { cc } : {}),
        ...(bcc.length ? { bcc } : {}),
        subject: subject || '(Sem assunto)',
        text,
        html,
        ...(state.replyContext?.inReplyTo ? { inReplyTo: state.replyContext.inReplyTo } : {}),
        ...(state.replyContext?.threadId ? { threadId: state.replyContext.threadId } : {}),
        ...(state.replyContext?.references?.length ? { references: state.replyContext.references } : {}),
        ...(state.pendingAttachments.length
          ? {
              attachments: state.pendingAttachments.map((a) => ({
                filename: a.filename,
                contentType: a.contentType,
                contentBase64: a.contentBase64,
              })),
            }
          : {}),
      }),
    });

    const data = (await res.json()) as { error?: string };
    if (!res.ok) {
      throw new Error(data.error || `Erro HTTP ${res.status}`);
    }

    closeComposer();
    setStatus('E-mail enviado com sucesso!');
  } catch (err) {
    console.error('Erro ao enviar:', err);
    setStatus(err instanceof Error ? err.message : 'Erro ao enviar e-mail.', true);
  } finally {
    sendBtn.disabled = false;
    sendBtn.innerHTML = '<i class="fas fa-paper-plane mr-1"></i> Enviar';
  }
}

async function handleSaveDraft(): Promise<void> {
  if (!state.activeMailbox) return;
  const to = el<HTMLInputElement>('wm-compose-to')
    .value.split(/[,;\s]+/)
    .map((s) => s.trim())
    .filter(Boolean)
    .map((address) => ({ address }));
  const subject = el<HTMLInputElement>('wm-compose-subject').value.trim();
  const htmlBody = getComposerHtml();
  const textBody = getComposerPlainText(htmlBody);

  try {
    await addDoc(collection(db, 'mailboxes', state.activeMailbox, 'messages'), {
      mailbox: state.activeMailbox,
      folder: 'drafts',
      from: { address: state.activeMailbox },
      to,
      subject: subject || '(Rascunho sem assunto)',
      snippet: textBody.slice(0, 140),
      textBody,
      htmlBody,
      attachments: [],
      isRead: true,
      threadId: `draft_${Date.now()}`,
      createdAt: new Date().toISOString(),
    });
    closeComposer();
    setStatus('Rascunho salvo.');
  } catch (err) {
    console.error(err);
    setStatus('Erro ao salvar rascunho.', true);
  }
}

async function handleRefresh(): Promise<void> {
  if (!state.user) return;
  const btn = el<HTMLButtonElement>('wm-refresh-btn');
  const icon = el<HTMLElement>('wm-refresh-icon');
  btn.disabled = true;
  icon.classList.add('fa-spin');

  try {
    await loadMailboxes(state.user);
    if (state.activeMailbox) {
      const q = query(
        collection(db, 'mailboxes', state.activeMailbox, 'messages'),
        orderBy('createdAt', 'desc')
      );
      const snap = await getDocs(q);
      state.messages = snap.docs.map((d: { id: string; data: () => Omit<EmailMessage, 'id'> }) => ({
        id: d.id,
        ...d.data(),
      }));
      renderFolderCounts();
      renderMessageList();
      renderReadingPane();
    }
    setStatus('Caixa atualizada.');
  } catch (err) {
    console.error('Erro ao atualizar caixa:', err);
    setStatus('Erro ao atualizar a caixa de e-mail.', true);
  } finally {
    window.setTimeout(() => {
      icon.classList.remove('fa-spin');
      btn.disabled = false;
    }, 350);
  }
}

function bindEvents(): void {
  el<HTMLButtonElement>('wm-compose-btn').addEventListener('click', () => openComposer('new'));
  el<HTMLButtonElement>('wm-refresh-btn').addEventListener('click', () => void handleRefresh());
  el<HTMLButtonElement>('wm-compose-close').addEventListener('click', closeComposer);
  el<HTMLDivElement>('wm-compose-backdrop').addEventListener('click', closeComposer);
  el<HTMLButtonElement>('wm-save-draft-btn').addEventListener('click', () => void handleSaveDraft());
  el<HTMLFormElement>('wm-compose-form').addEventListener('submit', (e) => void handleSendEmail(e));

  document.querySelectorAll<HTMLButtonElement>('[data-editor-mode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const mode = btn.dataset.editorMode as EditorMode | undefined;
      if (mode) setEditorMode(mode);
    });
  });

  document.querySelectorAll<HTMLButtonElement>('[data-cmd]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const cmd = btn.dataset.cmd;
      if (!cmd) return;
      el<HTMLDivElement>('wm-compose-visual').focus();
      if (cmd === 'createLink') {
        const url = window.prompt('Digite a URL do link (ex.: https://southsea.com.br):');
        if (url) document.execCommand('createLink', false, url);
      } else {
        document.execCommand(cmd, false);
      }
    });
  });

  el<HTMLButtonElement>('wm-mailbox-trigger').addEventListener('click', (e) => {
    e.stopPropagation();
    const trigger = el<HTMLButtonElement>('wm-mailbox-trigger');
    if (trigger.disabled) return;
    const menu = el<HTMLDivElement>('wm-mailbox-menu');
    const isOpen = !menu.classList.contains('hidden');
    if (isOpen) {
      closeMailboxMenu();
    } else {
      trigger.setAttribute('aria-expanded', 'true');
      menu.classList.remove('hidden');
    }
  });

  document.addEventListener('click', (e) => {
    const switcher = document.getElementById('wm-mailbox-switcher');
    if (switcher && !switcher.contains(e.target as Node)) {
      closeMailboxMenu();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeMailboxMenu();
  });

  el<HTMLInputElement>('wm-search-input').addEventListener('input', (e) => {
    state.searchQuery = (e.target as HTMLInputElement).value;
    renderMessageList();
  });

  document.querySelectorAll<HTMLButtonElement>('[data-folder]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const folder = btn.dataset.folder as EmailFolder | undefined;
      if (!folder) return;
      state.activeFolder = folder;
      state.activeMessageId = null;
      renderFolderCounts();
      renderMessageList();
      renderReadingPane();
    });
  });

  el<HTMLInputElement>('wm-compose-files').addEventListener('change', async (e) => {
    const input = e.target as HTMLInputElement;
    const files = Array.from(input.files || []);
    for (const file of files) {
      if (file.size > 5 * 1024 * 1024) {
        setStatus(`Arquivo "${file.name}" excede 5 MB.`, true);
        continue;
      }
      const contentBase64 = await readFileAsBase64(file);
      state.pendingAttachments.push({
        filename: file.name,
        contentType: file.type || 'application/octet-stream',
        size: file.size,
        contentBase64,
      });
    }
    input.value = '';
    renderPendingAttachments();
  });
}

function init(): void {
  loadComponents(() => {
    bindEvents();

    const sessionRaw = sessionStorage.getItem('currentUser');
    const sessionUser = sessionRaw ? (JSON.parse(sessionRaw) as Partial<CurrentUser>) : null;

    onAuthStateChanged(auth, async (fbUser: { uid: string; email: string | null } | null) => {
      const email = fbUser?.email || sessionUser?.email || '';
      if (!fbUser && !sessionUser) {
        window.location.href = 'login.html';
        return;
      }

      state.user = {
        uid: fbUser?.uid || sessionUser?.uid || email,
        email,
        name: sessionUser?.name,
        role: sessionUser?.role,
      };

      await loadMailboxes(state.user);
    });
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
