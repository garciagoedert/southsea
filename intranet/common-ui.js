const COLOR_SCHEME_KEY = 'color-scheme';
const SIDEBAR_COLLAPSED_KEY = 'ss-sidebar-collapsed';
const DESKTOP_SIDEBAR_QUERY = '(min-width: 1024px)';

function ensureColorSchemeMeta() {
    let meta = document.querySelector('meta[name="color-scheme"]');
    if (!meta) {
        meta = document.createElement('meta');
        meta.name = 'color-scheme';
        meta.content = 'light dark';
        document.head.appendChild(meta);
    }
    return meta;
}

function getSystemScheme() {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function getStoredColorScheme() {
    try {
        const stored = localStorage.getItem(COLOR_SCHEME_KEY);
        return stored === 'dark' || stored === 'light' ? stored : null;
    } catch (_) {
        return null;
    }
}

function getEffectiveTheme() {
    return getStoredColorScheme() || getSystemScheme();
}

function applyTheme(theme) {
    const html = document.documentElement;
    const toggleDot = document.getElementById('theme-toggle-dot');
    const meta = ensureColorSchemeMeta();

    const explicit = theme === 'dark' || theme === 'light' ? theme : null;
    meta.content = explicit || 'light dark';

    const effective = explicit || getSystemScheme();
    html.classList.toggle('dark', effective === 'dark');
    html.classList.toggle('light', effective === 'light');

    if (toggleDot) {
        toggleDot.style.transform = effective === 'dark' ? 'translateX(1.5rem)' : 'translateX(0)';
    }

    window.dispatchEvent(new CustomEvent('ss-theme-change', { detail: { theme: effective } }));
}

function toggleColorScheme() {
    const currentRendered = getEffectiveTheme();
    const target = currentRendered === 'dark' ? 'light' : 'dark';
    const system = getSystemScheme();

    try {
        if (target !== system) {
            localStorage.setItem(COLOR_SCHEME_KEY, target);
        } else {
            localStorage.removeItem(COLOR_SCHEME_KEY);
        }
    } catch (_) {
        // Ignore storage restrictions; still apply theme in memory
    }

    applyTheme(target !== system ? target : 'system');

    try {
        const currentUserStr = sessionStorage.getItem('currentUser');
        if (currentUserStr) {
            const currentUser = JSON.parse(currentUserStr);
            currentUser.theme = target;
            sessionStorage.setItem('currentUser', JSON.stringify(currentUser));
        }
    } catch (_) {
        // Ignore sessionStorage parse errors
    }

    return target;
}

let themeListenersInitialized = false;
function initThemeSyncListeners() {
    if (themeListenersInitialized) return;
    themeListenersInitialized = true;

    window.addEventListener('storage', (event) => {
        if (event.key === COLOR_SCHEME_KEY) {
            applyTheme(getStoredColorScheme() || 'system');
        }
    });

    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
        if (!getStoredColorScheme()) {
            applyTheme('system');
        }
    });
}

// --- NATIVE <dialog> TOP-LAYER HELPERS ---
let supportsDisplayTransition;
function canTransitionDisplay() {
    if (supportsDisplayTransition !== undefined) return supportsDisplayTransition;
    if (!window.CSS?.supports?.('transition-behavior', 'allow-discrete') || !document.body) {
        return false;
    }
    const probe = document.createElement('div');
    probe.style.cssText = 'transition: display 1s allow-discrete !important; display: block;';
    document.body.appendChild(probe);
    getComputedStyle(probe).display;
    probe.style.display = 'none';
    supportsDisplayTransition = getComputedStyle(probe).display === 'block';
    probe.remove();
    return supportsDisplayTransition;
}

function supportsTopLayerExit() {
    return Boolean(window.CSS?.supports?.('overlay', 'auto') && canTransitionDisplay());
}

async function closeTopLayer(element) {
    if (!element) return;
    if (typeof element.close === 'function' && !element.open) return;

    if (!supportsTopLayerExit()) {
        element.setAttribute('data-closing', '');
        const animations = element.getAnimations({ subtree: true });
        if (animations.length > 0) {
            await Promise.race([
                Promise.allSettled(animations.map((a) => a.finished)),
                new Promise((resolve) => setTimeout(resolve, 600)),
            ]);
        }
        if (!element.hasAttribute('data-closing')) return;
        element.removeAttribute('data-closing');
    }

    if (typeof element.close === 'function') {
        if (element.open) element.close();
    } else {
        element.classList.add('hidden');
        element.classList.remove('flex');
    }
}

function setupDialogLightDismiss(dialog) {
    if (!dialog || dialog.dataset.ssLightDismissBound === '1') return;
    dialog.dataset.ssLightDismissBound = '1';

    dialog.addEventListener('cancel', (event) => {
        event.preventDefault();
        closeTopLayer(dialog);
    });

    if (!('closedBy' in HTMLDialogElement.prototype)) {
        dialog.addEventListener('click', (event) => {
            if (event.target !== dialog) return;
            const rect = dialog.getBoundingClientRect();
            const isDialogContent = (
                rect.top <= event.clientY &&
                event.clientY <= rect.top + rect.height &&
                rect.left <= event.clientX &&
                event.clientX <= rect.left + rect.width
            );
            if (isDialogContent) return;
            closeTopLayer(dialog);
        });
    }
}

function openDialog(dialog) {
    if (!dialog) return;
    dialog.removeAttribute('data-closing');
    if (typeof dialog.showModal === 'function') {
        setupDialogLightDismiss(dialog);
        if (!dialog.open) dialog.showModal();
    } else {
        dialog.classList.remove('hidden');
        dialog.classList.add('flex');
    }
}

function setupSidebarController() {
    const sidebar = document.getElementById('sidebar');
    const menuToggle = document.getElementById('menu-toggle');
    const sidebarCloseBtn = document.getElementById('sidebar-close-btn');
    const backdrop = document.getElementById('sidebar-backdrop');

    if (!sidebar || !menuToggle || !backdrop) return;
    if (sidebar.dataset.ssSidebarBound === '1') return;
    sidebar.dataset.ssSidebarBound = '1';

    const desktopMql = window.matchMedia(DESKTOP_SIDEBAR_QUERY);

    const setSidebarOpen = (isOpen, { persistDesktop = false } = {}) => {
        const isDesktop = desktopMql.matches;
        if (isDesktop) {
            document.body.classList.toggle('ss-sidebar-open', isOpen);
            sidebar.classList.toggle('-translate-x-full', !isOpen);
            backdrop.classList.add('hidden');
            menuToggle.setAttribute('aria-expanded', String(isOpen));
            if (persistDesktop) {
                try {
                    localStorage.setItem(SIDEBAR_COLLAPSED_KEY, String(!isOpen));
                } catch (_) {}
            }
        } else {
            document.body.classList.remove('ss-sidebar-open');
            sidebar.classList.toggle('-translate-x-full', !isOpen);
            backdrop.classList.toggle('hidden', !isOpen);
            menuToggle.setAttribute('aria-expanded', String(isOpen));
        }
    };

    const isCurrentlyOpen = () => {
        if (desktopMql.matches) {
            return document.body.classList.contains('ss-sidebar-open');
        }
        return !sidebar.classList.contains('-translate-x-full');
    };

    const applyInitialState = () => {
        if (desktopMql.matches) {
            let collapsed = false;
            try {
                collapsed = localStorage.getItem(SIDEBAR_COLLAPSED_KEY) === 'true';
            } catch (_) {}
            setSidebarOpen(!collapsed);
        } else {
            setSidebarOpen(false);
        }
    };

    applyInitialState();

    menuToggle.addEventListener('click', () => {
        setSidebarOpen(!isCurrentlyOpen(), { persistDesktop: desktopMql.matches });
    });

    sidebarCloseBtn?.addEventListener('click', () => {
        setSidebarOpen(false, { persistDesktop: desktopMql.matches });
    });

    backdrop.addEventListener('click', () => {
        setSidebarOpen(false);
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && !desktopMql.matches && isCurrentlyOpen()) {
            setSidebarOpen(false);
        }
    });

    desktopMql.addEventListener('change', applyInitialState);
}

function setupUIListeners(handlers = {}) {
    const {
        openFormModal,
        exportData,
        openImportModal,
        closeFormModal,
        handleFormSubmit,
        closeImportModal,
        handleImport,
        applyFilters,
        resetFilters,
        openQuickMessagesModal
    } = handlers;

    setupSidebarController();

    // Modal Buttons (only if they exist on the page)
    if (openFormModal) document.getElementById('addProspectBtnHeader')?.addEventListener('click', () => openFormModal());
    if (exportData) {
        document.getElementById('exportBtnSidebar')?.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            exportData();
        });
    }
    if (openImportModal) {
        document.getElementById('importBtnSidebar')?.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            openImportModal();
        });
    }
    if (openQuickMessagesModal) document.getElementById('quickMessagesBtn')?.addEventListener('click', openQuickMessagesModal);

    // Form and Modal controls (only if they exist on the page)
    if (closeFormModal) {
        document.getElementById('closeFormModalBtn')?.addEventListener('click', closeFormModal);
        document.getElementById('cancelFormBtn')?.addEventListener('click', closeFormModal);
    }
    if (handleFormSubmit) {
        const prospectForm = document.getElementById('prospectForm');
        prospectForm?.addEventListener('submit', handleFormSubmit);
    }
    if (closeImportModal) {
        document.getElementById('closeImportModalBtn')?.addEventListener('click', closeImportModal);
        document.getElementById('cancelImportBtn')?.addEventListener('click', closeImportModal);
    }
    if (handleImport) document.getElementById('processImportBtn')?.addEventListener('click', handleImport);

    // Filters (only if they exist on the page)
    if (applyFilters) {
        document.getElementById('searchInput')?.addEventListener('keyup', applyFilters);
        document.getElementById('priorityFilter')?.addEventListener('change', applyFilters);
        document.getElementById('tagFilter')?.addEventListener('change', applyFilters);
        document.getElementById('userFilter')?.addEventListener('change', applyFilters);

        const resetFiltersBtn = document.getElementById('resetFiltersBtn');
        if (resetFiltersBtn) {
            if (resetFilters) {
                resetFiltersBtn.addEventListener('click', resetFilters);
            } else {
                resetFiltersBtn.addEventListener('click', () => {
                    document.getElementById('searchInput').value = '';
                    document.getElementById('priorityFilter').value = '';
                    
                    const tagFilter = document.getElementById('tagFilter');
                    if (tagFilter) tagFilter.value = '';

                    const userFilter = document.getElementById('userFilter');
                    if (userFilter) userFilter.value = '';

                    applyFilters();
                });
            }
        }
    }
    
    // Add modal close listeners
    setupModalCloseListeners({ closeFormModal, closeImportModal, closeConfirmModal: handlers.closeConfirmModal });
}

function setupModalCloseListeners(handlers = {}) {
    const { closeFormModal, closeImportModal, closeConfirmModal } = handlers;

    const formModal = document.getElementById('formModal');
    const importModal = document.getElementById('importModal');
    const confirmModal = document.getElementById('confirmModal');

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
            if (formModal && !formModal.classList.contains('hidden') && closeFormModal) {
                closeFormModal();
            }
            if (importModal && !importModal.classList.contains('hidden') && closeImportModal) {
                closeImportModal();
            }
            if (confirmModal && !confirmModal.open && !confirmModal.classList.contains('hidden') && closeConfirmModal) {
                closeConfirmModal();
            }
        }
    });

    if (formModal && closeFormModal) {
        formModal.addEventListener('click', (event) => {
            if (event.target === formModal) closeFormModal();
        });
    }
    if (importModal && closeImportModal) {
        importModal.addEventListener('click', (event) => {
            if (event.target === importModal) closeImportModal();
        });
    }
    if (confirmModal && closeConfirmModal && typeof confirmModal.showModal !== 'function') {
        confirmModal.addEventListener('click', (event) => {
            if (event.target === confirmModal) closeConfirmModal();
        });
    }
}

import { db } from './firebase-config.js';
import { doc, getDoc, collection, query, where, onSnapshot } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-firestore.js";
import { showNotification as showChatMessageNotification } from './notification.js';

// Atualiza ou remove o indicador de notificação (ponto ou contador)
function updateNotificationIndicator(element, count) {
    if (!element) return;

    let indicator = element.querySelector('.notification-indicator');

    if (count > 0) {
        if (!indicator) {
            indicator = document.createElement('span');
            indicator.className = 'notification-indicator';
            element.appendChild(indicator);
            element.style.position = 'relative'; // Garante que o posicionamento absoluto funcione
        }
        indicator.textContent = count;
    } else {
        if (indicator) {
            indicator.remove();
        }
    }
}


// Variável para manter a função de anulação da inscrição do listener do Firestore
let unsubscribeFromChatNotifications = null;

// Listener global para notificações de novas mensagens, agora pode ser reiniciado para um usuário específico
function listenForChatNotifications(user = null) {
    // Se já houver um listener ativo, desative-o antes de criar um novo
    if (unsubscribeFromChatNotifications) {
        unsubscribeFromChatNotifications();
        unsubscribeFromChatNotifications = null; // Limpa a referência
    }

    const currentUser = user || JSON.parse(sessionStorage.getItem('currentUser'));
    if (!currentUser || !currentUser.id) {
        console.log("Nenhum usuário fornecido ou na sessão para o listener de chat.");
        return;
    }

    const chatsCollection = collection(db, 'chats');
    const q = query(chatsCollection, where('members', 'array-contains', currentUser.id));
    
    let isInitialLoad = true;

    // Armazena a função de anulação da inscrição retornada pelo onSnapshot
    unsubscribeFromChatNotifications = onSnapshot(q, (snapshot) => {
        let totalUnreadCount = 0;
        const safeCurrentUserKey = currentUser.id.replace(/\./g, '_');
        const groups = [];
        const directMessages = [];

        // 1. Processa todos os documentos para contagem e listas
        snapshot.forEach(doc => {
            const chatData = { id: doc.id, ...doc.data() };
            totalUnreadCount += chatData.unreadCount?.[safeCurrentUserKey] || 0;
            
            if (chatData.isGroup) {
                groups.push(chatData);
            } else {
                directMessages.push(chatData);
            }
        });

        // 2. Atualiza a UI global (indicadores na sidebar)
        const chatLink = document.getElementById('chat-link');
        const menuToggle = document.getElementById('menu-toggle');
        updateNotificationIndicator(chatLink, totalUnreadCount);
        updateNotificationIndicator(menuToggle, totalUnreadCount);

        // 3. Dispara evento para a página de chat (se estiver aberta)
        document.dispatchEvent(new CustomEvent('chat-data-updated', {
            detail: {
                groups,
                directMessages,
                totalUnreadCount,
                currentUser
            }
        }));

        // 4. Lógica para notificações push, ignorando o carregamento inicial
        if (!isInitialLoad) {
            snapshot.docChanges().forEach(async (change) => {
                if (change.type === 'modified') {
                    const chatData = change.doc.data();
                    const lastMessage = chatData.lastMessage;

                    // Verifica se a modificação foi na última mensagem e se não é do próprio usuário
                    if (lastMessage && lastMessage.senderId !== currentUser.id) {
                        const unreadCount = chatData.unreadCount?.[safeCurrentUserKey] || 0;
                        // A notificação só deve ser enviada se a mensagem realmente for nova (contador > 0)
                        if (unreadCount > 0) {
                            // Verifica se a mensagem é do chat que já está aberto
                            const activeChatId = sessionStorage.getItem('activeChatId');
                            if (change.doc.id === activeChatId) {
                                return; // Não mostra notificação para o chat ativo
                            }

                            const isChatPage = window.location.pathname.endsWith('chat.html');
                            const senderRef = doc(db, 'users', lastMessage.senderId);
                            const senderSnap = await getDoc(senderRef);
                            if (senderSnap.exists()) {
                                const senderData = senderSnap.data();
                                const isChatPage = window.location.pathname.endsWith('chat.html');

                                // Prepara os detalhes da notificação
                                const notificationDetails = {
                                    title: `Nova mensagem de ${senderData.name || senderData.email}`,
                                    message: lastMessage.text,
                                    icon: senderData.profilePicture || './default-profile.svg'
                                };

                                // Adiciona a URL de clique apenas se não estiver na página de chat
                                if (!isChatPage) {
                                    notificationDetails.onClickUrl = `chat.html?chatId=${change.doc.id}`;
                                }

                                // Mostra a notificação
                                showChatMessageNotification(notificationDetails);
                            }
                        }
                    }
                }
            });
        }
        
        isInitialLoad = false;
    });
}


async function loadWhitelabelSettings() {
    try {
        const settingsRef = doc(db, 'settings', 'whitelabel');
        const docSnap = await getDoc(settingsRef);
        if (docSnap.exists()) {
            return docSnap.data();
        }
        return null;
    } catch (error) {
        console.error("Error loading whitelabel settings:", error);
        return null;
    }
}

async function checkAdminRole(userId) {
    if (!userId) return false;
    try {
        const userRef = doc(db, 'users', userId);
        const docSnap = await getDoc(userRef);
        if (docSnap.exists() && docSnap.data().role === 'admin') {
            return true;
        }
        return false;
    } catch (error) {
        console.error("Error checking admin role:", error);
        return false;
    }
}

async function applyWhitelabelSettings() {
    const settings = await loadWhitelabelSettings();
    const primaryColor = settings?.primaryColor || '#2563eb'; // Default to Tailwind's blue-600

    // Apply header logo
    if (settings?.headerLogoUrl) {
        const headerLogo = document.querySelector('#header-container img');
        if (headerLogo) {
            headerLogo.src = settings.headerLogoUrl;
        }
    }
    // Apply sidebar logo
    if (settings?.sidebarLogoUrl) {
        const sidebarLogo = document.querySelector('#sidebar-container img');
        if (sidebarLogo) {
            sidebarLogo.src = settings.sidebarLogoUrl;
        }
    }
    
    // Apply primary color
    const style = document.createElement('style');
    style.innerHTML = `
        .bg-primary { background-color: ${primaryColor} !important; }
        .text-primary { color: ${primaryColor} !important; }
        .border-primary { border-color: ${primaryColor} !important; }
        .hover\\:bg-primary-dark:hover { background-color: ${shadeColor(primaryColor, -20)} !important; }
        .bg-primary-light { background-color: ${shadeColor(primaryColor, 20)} !important; }
        .hover\\:bg-primary:hover { background-color: ${primaryColor} !important; }
    `;
    document.head.appendChild(style);
}

// Helper function to lighten or darken a hex color
function shadeColor(color, percent) {
    let R = parseInt(color.substring(1, 3), 16);
    let G = parseInt(color.substring(3, 5), 16);
    let B = parseInt(color.substring(5, 7), 16);

    R = parseInt(R * (100 + percent) / 100);
    G = parseInt(G * (100 + percent) / 100);
    B = parseInt(B * (100 + percent) / 100);

    R = (R < 255) ? R : 255;
    G = (G < 255) ? G : 255;
    B = (B < 255) ? B : 255;

    const RR = ((R.toString(16).length === 1) ? "0" + R.toString(16) : R.toString(16));
    const GG = ((G.toString(16).length === 1) ? "0" + G.toString(16) : G.toString(16));
    const BB = ((B.toString(16).length === 1) ? "0" + B.toString(16) : B.toString(16));

    return "#" + RR + GG + BB;
}

async function loadComponents(pageSpecificSetup) {
    // Injeta o CSS para o indicador de notificação
    const style = document.createElement('style');
    style.innerHTML = `
        .notification-indicator {
            position: absolute;
            top: 50%;
            right: 0.75rem;
            transform: translateY(-50%);
            width: 1.25rem;
            height: 1.25rem;
            background-color: #3b82f6; /* blue-500 */
            color: white;
            font-size: 0.75rem;
            font-weight: 500;
            border-radius: 9999px;
            display: flex;
            align-items: center;
            justify-content: center;
            line-height: 1;
        }
        #menu-toggle .notification-indicator {
             top: 0.25rem;
             right: 0.25rem;
             width: 1.25rem;
             height: 1.25rem;
        }
    `;
    document.head.appendChild(style);

    const headerContainer = document.getElementById('header-container');
    const sidebarContainer = document.getElementById('sidebar-container');
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';

    try {
        const [headerRes, sidebarRes, notificationRes, confirmModalRes] = await Promise.all([
            fetch(`header.html?v=${new Date().getTime()}`),
            fetch(`sidebar.html?v=${new Date().getTime()}`),
            fetch(`notification-container.html?v=${new Date().getTime()}`),
            fetch(`confirm-modal.html?v=${new Date().getTime()}`)
        ]);

        if (!headerRes.ok || !sidebarRes.ok) {
            throw new Error('Failed to fetch components');
        }

        headerContainer.innerHTML = await headerRes.text();
        sidebarContainer.innerHTML = await sidebarRes.text();

        if (notificationRes.ok) {
            const notificationHtml = await notificationRes.text();
            const tempContainer = document.createElement('div');
            tempContainer.innerHTML = notificationHtml;
            // Append all children from the temporary container to the body
            while (tempContainer.firstChild) {
                document.body.appendChild(tempContainer.firstChild);
            }
        }

        if (confirmModalRes.ok) {
            const confirmModalHtml = await confirmModalRes.text();
            const tempContainer = document.createElement('div');
            tempContainer.innerHTML = confirmModalHtml;
            while (tempContainer.firstChild) {
                document.body.appendChild(tempContainer.firstChild);
            }
        }

        await applyWhitelabelSettings();

        const userRole = sessionStorage.getItem('userRole');

        // Adjust logo link based on user role
        if (userRole === 'producao') {
            const logoLink = headerContainer.querySelector('a');
            if (logoLink) {
                logoLink.href = 'producao.html';
            }
        }

        // Set active link in sidebar and update header context
        const sidebarLinks = sidebarContainer.querySelectorAll('nav a');
        let activeLinkEl = null;
        sidebarLinks.forEach(link => {
            const href = link.getAttribute('href') || '';
            const linkPage = href.split('/').pop();
            link.classList.remove('active');
            
            if (linkPage === currentPage) {
                link.classList.add('active');
                activeLinkEl = link;

                if (linkPage === 'prospeccao.html') {
                    const prospectActions = document.getElementById('prospect-actions');
                    if (prospectActions) {
                        prospectActions.classList.remove('hidden');
                        prospectActions.classList.add('flex');
                    }
                }
            }
        });

        const headerPageTitle = document.getElementById('header-page-title');
        const headerPageSection = document.getElementById('header-page-section');
        if (headerPageTitle) {
            const linkLabel = activeLinkEl?.querySelector('span:last-child')?.textContent?.trim()
                || activeLinkEl?.textContent?.trim()
                || document.title.replace(/\s*[-|].*$/, '').trim()
                || 'Início';
            headerPageTitle.textContent = linkLabel;
        }
        if (headerPageSection) {
            const categoryTitle = activeLinkEl?.closest('.sidebar-category')?.querySelector('.category-title')?.textContent?.trim();
            headerPageSection.textContent = categoryTitle || 'Intranet';
        }

        // Bind header theme toggle
        const headerThemeToggle = document.getElementById('header-theme-toggle');
        if (headerThemeToggle && headerThemeToggle.dataset.ssBound !== '1') {
            headerThemeToggle.dataset.ssBound = '1';
            headerThemeToggle.addEventListener('click', () => {
                toggleColorScheme();
            });
        }

        // Show/hide elements based on page and user role
        if (userRole) {
            const normalizeString = (str) => {
                if (!str) return '';
                return str
                    .toLowerCase()
                    .normalize("NFD")
                    .replace(/[\u0300-\u036f]/g, "")
                    .replace(/[\s_-]/g, "");
            };

            const normalizedUserRole = normalizeString(userRole);

            const menuPermissions = {
                'prospeccao-link': ['BDR', 'BDR Líder', 'bdr_supervisor', 'Closer', 'CS', 'Admin'],
                'whatsapp-link': ['BDR', 'BDR Líder', 'bdr_supervisor', 'CS', 'Admin'],
                'closed-clients-link': ['BDR', 'BDR Líder', 'bdr_supervisor', 'Closer', 'CS', 'Admin'],
                'producao-link': ['Produção', 'CS', 'Admin'],
                'arquivo-link': ['BDR', 'BDR Líder', 'bdr_supervisor', 'Closer', 'CS', 'Admin'],
                'analysis-link': ['BDR', 'BDR Líder', 'bdr_supervisor', 'Closer', 'Produção', 'CS', 'Admin'],
                'marketing-link': ['BDR', 'BDR Líder', 'bdr_supervisor', 'Admin'],
                'log-link': ['BDR', 'BDR Líder', 'bdr_supervisor', 'Closer', 'Produção', 'CS', 'Admin'],
                'tarefas-link': ['BDR', 'BDR Líder', 'bdr_supervisor', 'Closer', 'Produção', 'CS', 'Admin'],
                'calendario-link': ['BDR', 'BDR Líder', 'bdr_supervisor', 'Closer', 'Produção', 'CS', 'Admin'],
                'chat-link': ['BDR', 'BDR Líder', 'bdr_supervisor', 'Closer', 'Produção', 'CS', 'Admin'],
                'webmail-link': ['BDR', 'BDR Líder', 'bdr_supervisor', 'Closer', 'Produção', 'CS', 'Admin'],
                'mapas-mentais-link': ['BDR', 'BDR Líder', 'bdr_supervisor', 'Closer', 'Produção', 'CS', 'Admin'],
                'links-internos-link': ['BDR', 'BDR Líder', 'bdr_supervisor', 'Closer', 'CS', 'Admin'],
                'perfil-link': ['BDR', 'BDR Líder', 'bdr_supervisor', 'Closer', 'Produção', 'CS', 'Admin'],
                'formularios-link': ['Admin'],
                'cs-link': ['CS', 'Admin'],
                'admin-link': ['Admin']
            };

            for (const [linkId, allowedRoles] of Object.entries(menuPermissions)) {
                const linkElement = document.getElementById(linkId);
                if (linkElement) {
                    const normalizedAllowedRoles = allowedRoles.map(normalizeString);
                    if (normalizedAllowedRoles.includes(normalizedUserRole)) {
                        // If user has permission, make sure the link is visible
                        linkElement.classList.remove('hidden');
                        linkElement.style.display = ''; // Reset display style in case it was set to 'none'
                    } else {
                        // If user does not have permission, hide the link
                        linkElement.style.display = 'none';
                    }
                }
            }
        } else {
            // Hide all managed links if no role is found, for a secure default state.
            const allManagedLinks = ['prospeccao-link', 'whatsapp-link', 'closed-clients-link', 'producao-link', 'arquivo-link', 'analysis-link', 'marketing-link', 'log-link', 'tarefas-link', 'calendario-link', 'chat-link', 'webmail-link', 'mapas-mentais-link', 'links-internos-link', 'perfil-link', 'formularios-link', 'cs-link', 'admin-link'];
            allManagedLinks.forEach(linkId => {
                const linkElement = document.getElementById(linkId);
                if (linkElement) {
                    linkElement.style.display = 'none';
                }
            });
        }

        // Apenas mostra o botão de prospecção na página de prospecção
        const mainHeaderBtn = document.getElementById('addProspectBtnHeader');
        if (mainHeaderBtn) {
            if (currentPage === 'prospeccao.html') {
                mainHeaderBtn.classList.remove('hidden');
            } else if (currentPage === 'formularios.html') {
                mainHeaderBtn.innerHTML = `<i class="fas fa-plus mr-2"></i><span class="hidden md:inline">Criar Novo Formulário</span>`;
                mainHeaderBtn.classList.remove('hidden');
            } else {
                mainHeaderBtn.classList.add('hidden');
            }
        }

        // Mostra o botão de editar Kanban para admins nas páginas de prospecção e produção
        const editKanbanBtn = document.getElementById('editKanbanBtn');
        if (editKanbanBtn && (currentPage === 'prospeccao.html' || currentPage === 'producao.html') && userRole && userRole.toLowerCase() === 'admin') {
            editKanbanBtn.classList.remove('hidden');
        }

        // Mostra os botões de sub-role do Kanban na página de produção
        if (currentPage === 'producao.html') {
            const subroleButtonsContainer = document.getElementById('kanban-subrole-buttons');
            const currentUserStr = sessionStorage.getItem('currentUser');

            if (subroleButtonsContainer && currentUserStr) {
                const currentUser = JSON.parse(currentUserStr);
                let hasVisibleButton = false;

                // Garante que todos os botões estejam ocultos por padrão antes de verificar as permissões
                document.querySelectorAll('.subrole-btn').forEach(btn => btn.classList.add('hidden'));

                if (userRole === 'admin' || userRole === 'cs' || userRole === 'producao') {
                    // Mostra todos os botões para admin, CS e Produção
                    document.querySelectorAll('.subrole-btn').forEach(btn => btn.classList.remove('hidden'));
                    hasVisibleButton = true;
                } else if (Array.isArray(currentUser.subRoles) && currentUser.subRoles.length > 0) {
                    // Mostra botões baseados nas subRoles do usuário
                    currentUser.subRoles.forEach(subRole => {
                        const btn = document.getElementById(`btn-kanban-${subRole}`);
                        if (btn) {
                            btn.classList.remove('hidden');
                            hasVisibleButton = true;
                        }
                    });
                }

                if (hasVisibleButton) {
                    subroleButtonsContainer.classList.remove('hidden');
                    subroleButtonsContainer.classList.add('flex');
                }
            }
        }

        if (pageSpecificSetup && typeof pageSpecificSetup === 'function') {
            pageSpecificSetup();
        }

        // Ensure sidebar controller is initialized even on pages that don't invoke setupUIListeners directly
        setupSidebarController();

        updateUserProfilePicture();

        // Sync color-scheme preference (explicit localStorage override -> user profile -> system)
        initThemeSyncListeners();
        const storedScheme = getStoredColorScheme();
        if (storedScheme) {
            applyTheme(storedScheme);
        } else {
            const currentUserStr = sessionStorage.getItem('currentUser');
            if (currentUserStr) {
                const currentUser = JSON.parse(currentUserStr);
                if (currentUser.theme === 'dark' || currentUser.theme === 'light') {
                    applyTheme(currentUser.theme);
                } else {
                    applyTheme('system');
                }
            } else {
                applyTheme('system');
            }
        }

        // Inicia o listener de notificações de chat
        listenForChatNotifications();

    } catch (error) {
        console.error('Error loading components:', error);
        headerContainer.innerHTML = '<p class="text-red-500 p-4">Error loading header.</p>';
        sidebarContainer.innerHTML = '<p class="text-red-500 p-4">Error loading sidebar.</p>';
    }
}

function showConfirmationModal(message, confirmText = 'Confirmar', cancelText = 'Cancelar') {
    return new Promise((resolve) => {
        const modal = document.getElementById('confirmModal');
        const messageEl = document.getElementById('confirmMessage');
        const confirmBtn = document.getElementById('confirmActionBtn');
        const cancelBtn = document.getElementById('cancelConfirmBtn');

        if (!modal || !messageEl || !confirmBtn || !cancelBtn) {
            console.error('Confirmation modal elements not found!');
            resolve(false);
            return;
        }

        messageEl.innerHTML = message;
        confirmBtn.textContent = confirmText;
        cancelBtn.textContent = cancelText;

        let settled = false;
        const finish = async (result) => {
            if (settled) return;
            settled = true;
            newConfirmBtn.removeEventListener('click', onConfirm);
            newCancelBtn.removeEventListener('click', onCancel);
            modal.removeEventListener('close', onDialogClose);
            await closeTopLayer(modal);
            resolve(result);
        };

        const onConfirm = () => finish(true);
        const onCancel = () => finish(false);
        const onDialogClose = () => {
            if (settled) return;
            settled = true;
            newConfirmBtn.removeEventListener('click', onConfirm);
            newCancelBtn.removeEventListener('click', onCancel);
            modal.removeEventListener('close', onDialogClose);
            resolve(false);
        };

        const newConfirmBtn = confirmBtn.cloneNode(true);
        confirmBtn.parentNode.replaceChild(newConfirmBtn, confirmBtn);

        const newCancelBtn = cancelBtn.cloneNode(true);
        cancelBtn.parentNode.replaceChild(newCancelBtn, cancelBtn);

        newConfirmBtn.addEventListener('click', onConfirm);
        newCancelBtn.addEventListener('click', onCancel);
        modal.addEventListener('close', onDialogClose);

        openDialog(modal);
    });
}

function updateUserProfilePicture() {
    const currentUserStr = sessionStorage.getItem('currentUser');
    if (!currentUserStr) return;

    const currentUser = JSON.parse(currentUserStr);
    const storedPic = localStorage.getItem(`profilePic_${currentUser.email}`);
    const profilePicture = storedPic || currentUser.profilePicture;

    const sidebarUserAvatar = document.getElementById('sidebar-user-avatar');
    const sidebarUserIcon = sidebarUserAvatar ? sidebarUserAvatar.previousElementSibling : null;

    if (sidebarUserAvatar && sidebarUserIcon) {
        if (profilePicture) {
            sidebarUserAvatar.src = profilePicture;
            sidebarUserAvatar.classList.remove('hidden');
            sidebarUserIcon.classList.add('hidden');
        } else {
            sidebarUserAvatar.classList.add('hidden');
            sidebarUserIcon.classList.remove('hidden');
        }
    }

    // Update header profile pill
    const headerAvatar = document.getElementById('header-user-avatar');
    const headerInitials = document.getElementById('header-user-initials');
    const headerName = document.getElementById('header-user-name');
    const headerRole = document.getElementById('header-user-role');

    const displayName = currentUser.name || currentUser.email || 'Usuário';
    if (headerName) headerName.textContent = displayName.split(' ')[0];
    if (headerRole) {
        const roleLabels = {
            admin: 'Admin',
            bdr: 'BDR',
            bdr_supervisor: 'Líder BDR',
            closer: 'Closer',
            cs: 'CS',
            producao: 'Produção'
        };
        headerRole.textContent = roleLabels[currentUser.role] || currentUser.role || 'Membro';
    }
    if (headerInitials) {
        const parts = displayName.trim().split(/\s+/);
        headerInitials.textContent = ((parts[0]?.[0] || '') + (parts[1]?.[0] || '')).toUpperCase() || 'SS';
    }
    if (headerAvatar && headerInitials) {
        if (profilePicture) {
            headerAvatar.src = profilePicture;
            headerAvatar.classList.remove('hidden');
            headerInitials.classList.add('hidden');
        } else {
            headerAvatar.classList.add('hidden');
            headerInitials.classList.remove('hidden');
        }
    }
}

function showNotification(message, type = 'success') {
    const container = document.getElementById('notification-container');
    if (!container) {
        console.error('Notification container not found!');
        return;
    }

    const styles = {
        success: {
            bg: 'bg-emerald-600 dark:bg-emerald-500 text-white',
            icon: 'fa-check-circle'
        },
        error: {
            bg: 'bg-red-600 dark:bg-red-500 text-white',
            icon: 'fa-exclamation-circle'
        },
        info: {
            bg: 'bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900',
            icon: 'fa-info-circle'
        }
    };

    const config = styles[type] || styles.info;
    const notification = document.createElement('div');
    notification.setAttribute('role', 'status');
    notification.setAttribute('aria-live', 'polite');
    notification.className = `flex items-center gap-2.5 px-4 py-3 rounded-2xl shadow-xl text-xs font-semibold transition-all duration-300 transform translate-x-full opacity-0 ${config.bg}`;

    const iconEl = document.createElement('i');
    iconEl.className = `fas ${config.icon} text-sm flex-shrink-0`;
    iconEl.setAttribute('aria-hidden', 'true');

    const textEl = document.createElement('span');
    textEl.textContent = message;

    notification.append(iconEl, textEl);
    container.appendChild(notification);

    requestAnimationFrame(() => {
        notification.classList.remove('translate-x-full', 'opacity-0');
    });

    setTimeout(() => {
        notification.classList.add('opacity-0');
        const animations = notification.getAnimations();
        if (animations.length === 0) {
            notification.remove();
        } else {
            Promise.allSettled(animations.map((a) => a.finished)).then(() => notification.remove());
        }
    }, 4000);
}

// Floating Stopwatch Logic
let floatingStopwatchInterval = null;

function createFloatingStopwatch() {
    const stopwatchHTML = `
        <div id="floating-stopwatch" class="hidden fixed bottom-4 left-4 bg-gray-800 border border-gray-700 rounded-lg p-3 shadow-lg select-none z-50 cursor-move" style="will-change: transform;">
            <div class="flex items-center gap-3" style="pointer-events: none;">
                <i class="fas fa-clock text-primary text-lg"></i>
                <div>
                    <span id="floating-time" class="font-mono text-xl text-white">00:00:00</span>
                    <p id="floating-task-title" class="text-xs text-gray-400 truncate max-w-[150px]">Nenhuma tarefa ativa</p>
                </div>
            </div>
        </div>
    `;
    document.body.insertAdjacentHTML('beforeend', stopwatchHTML);

    const stopwatchElement = document.getElementById('floating-stopwatch');
    makeElementDraggable(stopwatchElement);

    // Restore state on page load
    restoreStopwatchState();
}

function makeElementDraggable(elmnt) {
    let startX = 0, startY = 0, currentX = 0, currentY = 0, initialX = 0, initialY = 0;
    let isDragging = false;
    const dragThreshold = 5;

    elmnt.onmousedown = dragMouseDown;

    function dragMouseDown(e) {
        e = e || window.event;
        e.preventDefault();

        startX = e.clientX;
        startY = e.clientY;
        
        const style = window.getComputedStyle(elmnt);
        const matrix = new DOMMatrix(style.transform);
        initialX = matrix.m41;
        initialY = matrix.m42;

        document.onmouseup = closeDragElement;
        document.onmousemove = elementDrag;
    }

    function elementDrag(e) {
        e = e || window.event;
        e.preventDefault();
        isDragging = true;

        currentX = e.clientX - startX;
        currentY = e.clientY - startY;

        const newX = initialX + currentX;
        const newY = initialY + currentY;

        elmnt.style.transform = `translate3d(${newX}px, ${newY}px, 0)`;
    }

    function closeDragElement(e) {
        document.onmouseup = null;
        document.onmousemove = null;

        const moveX = Math.abs(e.clientX - startX);
        const moveY = Math.abs(e.clientY - startY);

        if (moveX < dragThreshold && moveY < dragThreshold) {
            const activeTaskJSON = localStorage.getItem('activeStopwatchTask');
            if (activeTaskJSON) {
                const activeTask = JSON.parse(activeTaskJSON);
                if (activeTask && activeTask.id) {
                    window.location.href = `tarefas.html?taskId=${activeTask.id}`;
                }
            }
        }
        isDragging = false;
    }
}

function formatStopwatchTime(seconds) {
    const h = Math.floor(seconds / 3600).toString().padStart(2, '0');
    const m = Math.floor((seconds % 3600) / 60).toString().padStart(2, '0');
    const s = Math.floor(seconds % 60).toString().padStart(2, '0');
    return `${h}:${m}:${s}`;
}

function updateFloatingStopwatch() {
    const activeTask = JSON.parse(localStorage.getItem('activeStopwatchTask'));
    if (!activeTask || !activeTask.startTime) return;

    const elapsedSeconds = Math.floor((Date.now() - activeTask.startTime) / 1000);
    document.getElementById('floating-time').textContent = formatStopwatchTime(elapsedSeconds);
}

function restoreStopwatchState() {
    const activeTaskJSON = localStorage.getItem('activeStopwatchTask');
    if (!activeTaskJSON) return;

    const activeTask = JSON.parse(activeTaskJSON);

    // Handle legacy stopwatch data that doesn't have userId
    if (!activeTask.hasOwnProperty('userId')) {
        localStorage.removeItem('activeStopwatchTask');
        return;
    }

    const currentUserStr = sessionStorage.getItem('currentUser');
    if (!currentUserStr) return;
    
    const currentUser = JSON.parse(currentUserStr);

    // Only restore if the active task belongs to the current user
    if (activeTask && activeTask.id && activeTask.userId === currentUser.id) {
        document.getElementById('floating-task-title').textContent = activeTask.title;
        document.getElementById('floating-stopwatch').classList.remove('hidden');
        if (floatingStopwatchInterval) clearInterval(floatingStopwatchInterval);
        floatingStopwatchInterval = setInterval(updateFloatingStopwatch, 1000);
    }
}

function startFloatingStopwatch(task) {
    const currentUserStr = sessionStorage.getItem('currentUser');
    if (!currentUserStr) {
        console.error("Current user not found in sessionStorage. Cannot start stopwatch.");
        return;
    }
    const currentUser = JSON.parse(currentUserStr);

    if (!task || !task.id) {
        console.error("Invalid task object passed to startFloatingStopwatch:", task);
        return;
    }

    const activeTask = {
        id: task.id,
        title: task.title,
        startTime: Date.now(),
        userId: currentUser.id // FIX: Use .id instead of .uid
    };
    localStorage.setItem('activeStopwatchTask', JSON.stringify(activeTask));
    restoreStopwatchState();
}

function stopFloatingStopwatch() {
    localStorage.removeItem('activeStopwatchTask');
    if (floatingStopwatchInterval) clearInterval(floatingStopwatchInterval);
    floatingStopwatchInterval = null;
    document.getElementById('floating-stopwatch').classList.add('hidden');
}

document.addEventListener('DOMContentLoaded', createFloatingStopwatch);

// --- INPUT MODAL (Advanced) ---
async function showInputModal(options) {
    const { title, inputs, confirmText = 'Confirmar', cancelText = 'Cancelar' } = options;

    return new Promise(async (resolve, reject) => {
        if (!document.getElementById('inputModal')) {
            try {
                const response = await fetch(`input-modal.html?v=${new Date().getTime()}`);
                if (!response.ok) throw new Error('Failed to fetch input-modal.html');
                const modalHtml = await response.text();
                document.body.insertAdjacentHTML('beforeend', modalHtml);
            } catch (error) {
                console.error(error);
                reject(error);
                return;
            }
        }

        const modal = document.getElementById('inputModal');
        const titleEl = document.getElementById('inputModalTitle');
        const formContainer = document.getElementById('inputModalFormContainer');
        const errorEl = document.getElementById('inputModalError');
        const confirmBtn = document.getElementById('confirmInputModalBtn');
        const cancelBtn = document.getElementById('cancelInputModalBtn');
        const closeBtn = document.getElementById('closeInputModalBtn');

        titleEl.textContent = title;
        confirmBtn.textContent = confirmText;
        cancelBtn.textContent = cancelText;
        errorEl.classList.add('hidden');
        formContainer.replaceChildren(); // Clear previous form

        // --- Build Form Dynamically ---
        const inputElements = [];
        const inputsConfig = options.inputs || [{
            id: 'inputModalField',
            label: options.label,
            type: options.inputType || 'text',
            placeholder: options.placeholder || '',
            initialValue: options.initialValue || '',
            options: options.options || []
        }];

        inputsConfig.forEach(config => {
            const formGroup = document.createElement('div');
            formGroup.className = 'mb-4 last:mb-0';

            const label = document.createElement('label');
            label.htmlFor = config.id;
            label.className = 'block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-1.5 font-montserrat';
            label.textContent = config.label;
            formGroup.appendChild(label);

            let input;
            const baseClasses = 'date-select-item font-normal';
            
            if (config.type === 'textarea') {
                input = document.createElement('textarea');
                input.rows = 4;
            } else if (config.type === 'select') {
                input = document.createElement('select');
                config.options.forEach(opt => {
                    const option = document.createElement('option');
                    option.value = opt.value;
                    option.textContent = opt.text;
                    if (opt.value == config.initialValue) {
                        option.selected = true;
                    }
                    input.appendChild(option);
                });
            } else {
                input = document.createElement('input');
                input.type = config.type || 'text';
                input.placeholder = config.placeholder || '';
            }

            input.id = config.id;
            input.name = config.id;
            input.className = baseClasses;
            input.value = config.initialValue || '';
            formGroup.appendChild(input);
            formContainer.appendChild(formGroup);
            inputElements.push(input);
        });

        let settled = false;
        const onDialogClose = () => {
            if (settled) return;
            settled = true;
            modal.removeEventListener('close', onDialogClose);
            reject('Modal cancelled by user.');
        };

        const handleConfirm = async () => {
            const results = {};
            let isValid = true;
            inputElements.forEach(input => {
                if (input.required && !input.value.trim()) {
                    isValid = false;
                }
                results[input.id] = input.value;
            });

            if (!isValid) {
                errorEl.textContent = 'Por favor, preencha todos os campos obrigatórios.';
                errorEl.classList.remove('hidden');
                return;
            }
            if (settled) return;
            settled = true;
            modal.removeEventListener('close', onDialogClose);
            await closeTopLayer(modal);
            resolve(results);
        };

        const handleCancel = async () => {
            if (settled) return;
            settled = true;
            modal.removeEventListener('close', onDialogClose);
            await closeTopLayer(modal);
            reject('Modal cancelled by user.');
        };

        const newConfirmBtn = confirmBtn.cloneNode(true);
        confirmBtn.parentNode.replaceChild(newConfirmBtn, confirmBtn);
        const newCancelBtn = cancelBtn.cloneNode(true);
        cancelBtn.parentNode.replaceChild(newCancelBtn, cancelBtn);
        const newCloseBtn = closeBtn.cloneNode(true);
        closeBtn.parentNode.replaceChild(newCloseBtn, closeBtn);

        newConfirmBtn.addEventListener('click', handleConfirm);
        newCancelBtn.addEventListener('click', handleCancel);
        newCloseBtn.addEventListener('click', handleCancel);
        modal.addEventListener('close', onDialogClose);

        openDialog(modal);
        if (inputElements.length > 0) {
            inputElements[0].focus();
            if (inputElements[0].select) inputElements[0].select();
        }
    });
}


export { setupUIListeners, loadComponents, showConfirmationModal, showNotification, startFloatingStopwatch, stopFloatingStopwatch, checkAdminRole, applyTheme, toggleColorScheme, showInputModal, listenForChatNotifications, openDialog, closeTopLayer, setupDialogLightDismiss };
