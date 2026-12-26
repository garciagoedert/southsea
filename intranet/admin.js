import { loadComponents, setupUIListeners, showConfirmationModal, showNotification } from './common-ui.js';
import { db, auth } from './firebase-config.js';
import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-auth.js";
import {
    doc, setDoc, getDoc, addDoc, collection, getDocs, deleteDoc, serverTimestamp, query, orderBy
} from "https://www.gstatic.com/firebasejs/11.6.1/firebase-firestore.js";
import { getAllUsers, addUser, updateUser, deleteUser, onAuthReady } from './auth.js';

// --- CONSTANTS ---

const ROLE_META = {
    admin:          { label: 'Admin',     cls: 'bg-slate-900/5 text-slate-900 border-slate-900/15 dark:bg-white/10 dark:text-white dark:border-white/20' },
    bdr:            { label: 'BDR',       cls: 'bg-blue-500/10 text-blue-700 border-blue-500/20 dark:text-blue-300' },
    bdr_supervisor: { label: 'Líder BDR', cls: 'bg-violet-500/10 text-violet-700 border-violet-500/20 dark:text-violet-300' },
    closer:         { label: 'Closer',    cls: 'bg-emerald-500/10 text-emerald-700 border-emerald-500/20 dark:text-emerald-300' },
    cs:             { label: 'CS',        cls: 'bg-amber-500/10 text-amber-700 border-amber-500/20 dark:text-amber-300' },
    producao:       { label: 'Produção',  cls: 'bg-pink-500/10 text-pink-700 border-pink-500/20 dark:text-pink-300' },
};

const AVATAR_GRADIENTS = [
    ['#0f172a', '#334155'], ['#1d4ed8', '#3b82f6'], ['#047857', '#10b981'],
    ['#7c3aed', '#a78bfa'], ['#be185d', '#f472b6'], ['#b45309', '#f59e0b'],
];

const servicesCollection = () => collection(db, 'artifacts', db.app.options.appId, 'public', 'data', 'services');

// --- HELPERS ---

function el(tag, { className, text, attrs } = {}, children = []) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    if (attrs) Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, v));
    children.forEach((c) => c && node.append(c));
    return node;
}

function icon(classes) {
    return el('i', { className: classes, attrs: { 'aria-hidden': 'true' } });
}

function initials(name = '') {
    const parts = name.trim().split(/\s+/).filter(Boolean);
    if (!parts.length) return '?';
    return ((parts[0][0] || '') + (parts.length > 1 ? parts[parts.length - 1][0] : '')).toUpperCase();
}

function avatarGradient(seed = '') {
    let h = 0;
    for (const ch of seed) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
    const [a, b] = AVATAR_GRADIENTS[h % AVATAR_GRADIENTS.length];
    return `linear-gradient(135deg, ${a}, ${b})`;
}

function roleBadge(role) {
    const meta = ROLE_META[role] || { label: role || '—', cls: 'bg-slate-500/10 text-slate-600 border-slate-500/20 dark:text-slate-300' };
    return el('span', { className: `ss-role-badge ${meta.cls}`, text: meta.label });
}

function emptyState(iconCls, message) {
    return el('div', { className: 'ss-empty-state !py-6 text-xs gap-2' }, [icon(`${iconCls} text-base opacity-60`), el('span', { text: message })]);
}

// --- SERVICES (Firestore) ---

async function saveService(serviceData) {
    try {
        await addDoc(servicesCollection(), { ...serviceData, createdAt: serverTimestamp() });
        showNotification('Serviço adicionado com sucesso!');
    } catch (error) {
        console.error('Erro ao salvar serviço:', error);
        showNotification('Erro ao salvar serviço.', 'error');
    }
}

async function loadServices() {
    try {
        const snapshot = await getDocs(query(servicesCollection(), orderBy('createdAt', 'desc')));
        return snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
    } catch (error) {
        console.error('Erro ao carregar serviços:', error);
        return [];
    }
}

async function deleteService(serviceId) {
    try {
        await deleteDoc(doc(servicesCollection(), serviceId));
        showNotification('Serviço excluído com sucesso!');
    } catch (error) {
        console.error('Erro ao excluir serviço:', error);
        showNotification('Erro ao excluir serviço.', 'error');
    }
}

// --- WHITELABEL (Firestore) ---

async function saveWhitelabelSettings(settings) {
    try {
        await setDoc(doc(db, 'settings', 'whitelabel'), settings, { merge: true });
        showNotification('Configurações salvas com sucesso!');
    } catch (error) {
        console.error('Erro ao salvar configurações:', error);
        showNotification('Erro ao salvar configurações.', 'error');
    }
}

async function loadWhitelabelSettings() {
    try {
        const snap = await getDoc(doc(db, 'settings', 'whitelabel'));
        return snap.exists() ? snap.data() : {};
    } catch (error) {
        console.error('Erro ao carregar configurações:', error);
        return {};
    }
}

// --- PAGE ---

function setupAdminPage() {
    if (sessionStorage.getItem('userRole') !== 'admin') {
        window.location.href = 'index.html';
        return;
    }

    const $ = (id) => document.getElementById(id);

    // Users
    const userTableBody = $('user-table-body');
    const usersSearch = $('users-search');
    const usersRoleFilter = $('users-role-filter');
    const usersVisibleCount = $('users-visible-count');
    const userFormCard = $('user-form-card');
    const userForm = $('user-form');
    const formTitle = $('form-title');
    const formSubtitle = $('form-subtitle');
    const formIcon = $('form-icon');
    const saveUserBtn = $('save-user-btn');
    const saveUserLabel = $('save-user-label');
    const nameInput = $('name');
    const emailInput = $('email');
    const passwordInput = $('password');
    const togglePasswordBtn = $('toggle-password');
    const roleInput = $('role');
    const hiddenEmailInput = $('user-email-hidden');
    const cancelEditBtn = $('cancel-edit');
    const newUserBtn = $('new-user-btn');
    const csSection = $('cs-client-association-section');
    const producaoSubrolesSection = $('producao-subroles-section');
    const clientSearchInput = $('client-search-input');
    const clientSearchResults = $('client-search-results');
    const associatedClientsList = $('associated-clients-list');

    // Services
    const serviceForm = $('service-form');
    const serviceNameInput = $('service-name');
    const serviceAreaInput = $('service-area');
    const serviceLists = {
        site: { list: $('services-list-site'), count: $('count-site') },
        gestaodetrafego: { list: $('services-list-gestao'), count: $('count-gestao') },
        design: { list: $('services-list-design'), count: $('count-design') },
    };

    // Whitelabel
    const whitelabelForm = $('whitelabel-form');
    const headerLogoInput = $('header-logo');
    const sidebarLogoInput = $('sidebar-logo');
    const primaryColorInput = $('primary-color');
    const primaryColorValue = $('primary-color-value');
    const previewHeaderLogo = $('preview-header-logo');
    const previewSidebarLogo = $('preview-sidebar-logo');
    const previewPrimaryBtn = $('preview-primary-btn');
    const DEFAULT_LOGO = previewHeaderLogo.src;

    let allUsers = [];
    let allProspects = [];
    let associatedClientIds = new Set();

    const subroleCheckboxes = () => producaoSubrolesSection.querySelectorAll('input[type="checkbox"]');

    // ---------- USERS ----------

    function updateUserKpis() {
        $('kpi-users').textContent = String(allUsers.length);
        $('kpi-admins').textContent = String(allUsers.filter((u) => u.role === 'admin').length);
        $('kpi-roles').textContent = String(new Set(allUsers.map((u) => u.role).filter(Boolean)).size);
        $('tab-count-usuarios').textContent = String(allUsers.length);
    }

    async function loadUsers() {
        try {
            allUsers = (await getAllUsers()) || [];
            allUsers.sort((a, b) => (a.name || '').localeCompare(b.name || '', 'pt-BR', { sensitivity: 'base' }));
        } catch (error) {
            console.error('Erro ao carregar usuários:', error);
            allUsers = [];
            showNotification('Erro ao carregar usuários.', 'error');
        }
        updateUserKpis();
        renderUsers();
    }

    function renderUsers() {
        const term = usersSearch.value.trim().toLowerCase();
        const role = usersRoleFilter.value;
        const editingEmail = hiddenEmailInput.value;

        const visible = allUsers.filter((u) =>
            (!role || u.role === role) &&
            (!term || (u.name || '').toLowerCase().includes(term) || (u.email || '').toLowerCase().includes(term))
        );

        usersVisibleCount.textContent = visible.length === allUsers.length
            ? `${allUsers.length} ${allUsers.length === 1 ? 'membro' : 'membros'} na equipe`
            : `${visible.length} de ${allUsers.length} membros`;

        userTableBody.replaceChildren();

        if (!visible.length) {
            const td = el('td', { attrs: { colspan: '3' } }, [emptyState('fas fa-user-slash', allUsers.length ? 'Nenhum usuário encontrado com esses filtros.' : 'Nenhum usuário cadastrado.')]);
            userTableBody.append(el('tr', {}, [td]));
            return;
        }

        visible.forEach((user) => {
            const avatar = el('span', { className: 'ss-avatar', text: initials(user.name), attrs: { 'aria-hidden': 'true' } });
            avatar.style.background = avatarGradient(user.email || user.name);

            const identity = el('div', { className: 'flex items-center gap-3 min-w-0' }, [
                avatar,
                el('div', { className: 'min-w-0' }, [
                    el('div', { className: 'font-semibold text-slate-900 dark:text-white truncate', text: user.name || '—' }),
                    el('div', { className: 'text-xs text-slate-500 dark:text-slate-400 truncate font-normal', text: user.email }),
                ]),
            ]);

            const roleCell = el('div', { className: 'flex flex-wrap items-center gap-1.5' }, [roleBadge(user.role)]);
            if (user.role === 'producao' && Array.isArray(user.subRoles)) {
                user.subRoles.forEach((s) => roleCell.append(el('span', { className: 'text-[10px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400', text: s })));
            }
            if (user.role === 'cs' && Array.isArray(user.associatedClients) && user.associatedClients.length) {
                roleCell.append(el('span', { className: 'text-[11px] text-slate-500 dark:text-slate-400 tabular-nums', text: `${user.associatedClients.length} cliente(s)` }));
            }

            const editBtn = el('button', { className: 'ss-action-btn edit-btn', attrs: { type: 'button', 'data-email': user.email, 'aria-label': `Editar ${user.name || user.email}`, title: 'Editar' } }, [icon('fas fa-pen text-xs')]);
            const deleteBtn = el('button', { className: 'ss-action-btn is-danger delete-btn', attrs: { type: 'button', 'data-email': user.email, 'aria-label': `Excluir ${user.name || user.email}`, title: 'Excluir' } }, [icon('fas fa-trash text-xs')]);

            const tr = el('tr', {}, [
                el('th', { attrs: { scope: 'row' } }, [identity]),
                el('td', { attrs: { 'data-label': 'Função' } }, [roleCell]),
                el('td', { className: 'text-right', attrs: { 'data-label': 'Ações' } }, [el('div', { className: 'inline-flex gap-1' }, [editBtn, deleteBtn])]),
            ]);
            if (editingEmail && editingEmail === user.email) tr.classList.add('bg-blue-500/5');
            userTableBody.append(tr);
        });
    }

    function syncRoleSections() {
        const role = roleInput.value;
        csSection.classList.toggle('hidden', role !== 'cs');
        producaoSubrolesSection.classList.toggle('hidden', role !== 'producao');
        if (role === 'cs') fetchAllProspects();
    }

    function setFormMode(mode, user) {
        const editing = mode === 'edit';
        userFormCard.classList.toggle('is-editing', editing);
        formTitle.textContent = editing ? 'Editar Usuário' : 'Adicionar Novo Usuário';
        formSubtitle.textContent = editing ? user.email : 'Crie um acesso para um novo membro da equipe.';
        formIcon.replaceChildren(icon(`fas ${editing ? 'fa-user-pen' : 'fa-user-plus'} text-sm`));
        saveUserLabel.textContent = editing ? 'Salvar Alterações' : 'Criar Usuário';
        cancelEditBtn.classList.toggle('hidden', !editing);
        passwordInput.required = !editing;
        passwordInput.placeholder = editing ? 'Deixe em branco para não alterar' : 'Mínimo 6 caracteres';
    }

    function resetForm() {
        userForm.reset();
        hiddenEmailInput.value = '';
        emailInput.disabled = false;
        subroleCheckboxes().forEach((c) => { c.checked = false; });
        associatedClientIds.clear();
        renderAssociatedClients();
        clientSearchResults.replaceChildren();
        userForm.querySelectorAll('.user-invalid-fallback').forEach((n) => n.classList.remove('user-invalid-fallback'));
        setFormMode('create');
        syncRoleSections();
        renderUsers();
    }

    function startEdit(user) {
        resetForm();
        hiddenEmailInput.value = user.email;
        nameInput.value = user.name || '';
        emailInput.value = user.email;
        emailInput.disabled = true;
        roleInput.value = user.role;
        setFormMode('edit', user);
        syncRoleSections();

        if (user.role === 'producao' && Array.isArray(user.subRoles)) {
            user.subRoles.forEach((s) => { const c = $(`subrole-${s}`); if (c) c.checked = true; });
        }
        if (user.role === 'cs' && Array.isArray(user.associatedClients)) {
            associatedClientIds = new Set(user.associatedClients);
            fetchAllProspects().then(renderAssociatedClients);
        }

        renderUsers();
        userFormCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        nameInput.focus({ preventScroll: true });
    }

    async function handleFormSubmit(e) {
        e.preventDefault();
        const isEditing = Boolean(hiddenEmailInput.value);

        // Password is optional when editing, but must still meet minlength if provided.
        if (isEditing && !passwordInput.value) passwordInput.setCustomValidity('');
        if (!userForm.checkValidity()) {
            userForm.querySelectorAll('input:invalid').forEach((n) => n.classList.add('user-invalid-fallback'));
            userForm.querySelector('input:invalid')?.focus();
            return;
        }

        const data = { name: nameInput.value.trim(), email: emailInput.value.trim(), role: roleInput.value };
        if (passwordInput.value) data.password = passwordInput.value;
        if (data.role === 'cs') {
            data.associatedClients = Array.from(associatedClientIds);
        } else if (data.role === 'producao') {
            data.subRoles = Array.from(subroleCheckboxes()).filter((c) => c.checked).map((c) => c.value);
        }

        saveUserBtn.disabled = true;
        saveUserBtn.setAttribute('aria-busy', 'true');
        try {
            if (isEditing) await updateUser(hiddenEmailInput.value, data);
            else await addUser(data);
            resetForm();
            await loadUsers();
        } catch (error) {
            console.error('Erro ao salvar usuário:', error);
            showNotification('Erro ao salvar usuário.', 'error');
        } finally {
            saveUserBtn.disabled = false;
            saveUserBtn.removeAttribute('aria-busy');
        }
    }

    userForm.addEventListener('input', (e) => e.target.classList?.remove('user-invalid-fallback'));

    userTableBody.addEventListener('click', async (e) => {
        const editBtn = e.target.closest('.edit-btn');
        const deleteBtn = e.target.closest('.delete-btn');

        if (editBtn) {
            const user = allUsers.find((u) => u.email === editBtn.dataset.email);
            if (user) startEdit(user);
        }

        if (deleteBtn) {
            const email = deleteBtn.dataset.email;
            if (await showConfirmationModal(`Tem certeza que deseja excluir o usuário ${email}?`, 'Excluir')) {
                await deleteUser(email);
                if (hiddenEmailInput.value === email) resetForm();
                await loadUsers();
            }
        }
    });

    togglePasswordBtn.addEventListener('click', () => {
        const show = passwordInput.type === 'password';
        passwordInput.type = show ? 'text' : 'password';
        togglePasswordBtn.setAttribute('aria-pressed', String(show));
        togglePasswordBtn.setAttribute('aria-label', show ? 'Ocultar senha' : 'Mostrar senha');
        togglePasswordBtn.replaceChildren(icon(`fas ${show ? 'fa-eye-slash' : 'fa-eye'} text-xs`));
    });

    newUserBtn.addEventListener('click', () => {
        selectTab($('tab-usuarios'));
        resetForm();
        userFormCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        nameInput.focus({ preventScroll: true });
    });

    cancelEditBtn.addEventListener('click', resetForm);
    userForm.addEventListener('submit', handleFormSubmit);
    roleInput.addEventListener('change', syncRoleSections);
    usersSearch.addEventListener('input', renderUsers);
    usersRoleFilter.addEventListener('change', renderUsers);

    // ---------- CS CLIENT ASSOCIATION ----------

    async function fetchAllProspects() {
        if (allProspects.length) return;
        try {
            const snapshot = await getDocs(collection(db, 'artifacts', db.app.options.appId, 'public', 'data', 'prospects'));
            allProspects = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
        } catch (error) {
            console.error('Erro ao buscar prospects:', error);
        }
    }

    function addClient(prospect) {
        associatedClientIds.add(prospect.id);
        renderAssociatedClients();
        clientSearchInput.value = '';
        clientSearchResults.replaceChildren();
        clientSearchInput.focus();
    }

    clientSearchInput.addEventListener('input', () => {
        const term = clientSearchInput.value.trim().toLowerCase();
        clientSearchResults.replaceChildren();
        if (term.length < 2) return;

        const results = allProspects
            .filter((p) => (p.empresa || '').toLowerCase().includes(term) && !associatedClientIds.has(p.id))
            .slice(0, 6);

        if (!results.length) {
            clientSearchResults.append(el('li', { className: 'px-3.5 py-2.5 text-xs text-slate-500 dark:text-slate-400', text: 'Nenhum cliente encontrado.' }));
            return;
        }

        results.forEach((prospect) => {
            const btn = el('button', {
                className: 'w-full text-left px-3.5 py-2.5 text-sm hover:bg-slate-100 dark:hover:bg-white/10 focus-visible:bg-slate-100 dark:focus-visible:bg-white/10 outline-none flex items-center gap-2',
                attrs: { type: 'button', role: 'option' },
            }, [icon('fas fa-plus text-[10px] text-slate-400'), el('span', { text: prospect.empresa })]);
            btn.addEventListener('click', () => addClient(prospect));
            clientSearchResults.append(el('li', {}, [btn]));
        });
    });

    clientSearchInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            clientSearchResults.querySelector('button')?.click();
        } else if (e.key === 'ArrowDown') {
            e.preventDefault();
            clientSearchResults.querySelector('button')?.focus();
        }
    });

    clientSearchResults.addEventListener('keydown', (e) => {
        const buttons = Array.from(clientSearchResults.querySelectorAll('button'));
        const i = buttons.indexOf(document.activeElement);
        if (i === -1) return;
        if (e.key === 'ArrowDown') { e.preventDefault(); buttons[Math.min(i + 1, buttons.length - 1)].focus(); }
        if (e.key === 'ArrowUp') { e.preventDefault(); (i === 0 ? clientSearchInput : buttons[i - 1]).focus(); }
        if (e.key === 'Escape') { clientSearchResults.replaceChildren(); clientSearchInput.focus(); }
    });

    function renderAssociatedClients() {
        associatedClientsList.replaceChildren();
        associatedClientIds.forEach((id) => {
            const prospect = allProspects.find((p) => p.id === id);
            const name = prospect?.empresa || 'Cliente';
            const removeBtn = el('button', {
                className: 'w-5 h-5 rounded-full inline-flex items-center justify-center hover:bg-red-500/15 hover:text-red-600 dark:hover:text-red-400',
                attrs: { type: 'button', 'aria-label': `Remover ${name}` },
            }, [icon('fas fa-xmark text-[10px]')]);
            removeBtn.addEventListener('click', () => {
                associatedClientIds.delete(id);
                renderAssociatedClients();
            });
            associatedClientsList.append(el('li', {
                className: 'inline-flex items-center gap-1.5 ps-3 pe-1 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-800 dark:text-amber-200 border border-amber-500/20',
            }, [el('span', { text: name }), removeBtn]));
        });
    }

    // ---------- SERVICES ----------

    async function renderServices() {
        const services = await loadServices();
        Object.values(serviceLists).forEach(({ list }) => list.replaceChildren());

        const counts = { site: 0, gestaodetrafego: 0, design: 0 };
        services.forEach((service) => {
            const key = (service.area || '').replace(/\s+/g, '').toLowerCase();
            const target = serviceLists[key];
            if (!target) return;
            counts[key] += 1;

            const del = el('button', {
                className: 'ss-action-btn is-danger delete-service-btn !w-7 !h-7',
                attrs: { type: 'button', 'data-id': service.id, 'aria-label': `Excluir serviço ${service.name}`, title: 'Excluir' },
            }, [icon('fas fa-trash text-[11px]')]);

            target.list.append(el('li', { className: 'ss-service-item text-slate-800 dark:text-slate-200' }, [
                el('span', { className: 'truncate', text: service.name }),
                del,
            ]));
        });

        Object.entries(serviceLists).forEach(([key, { list, count }]) => {
            count.textContent = String(counts[key]);
            if (!counts[key]) list.append(el('li', {}, [emptyState('fas fa-inbox', 'Nenhum serviço nesta área.')]));
        });
        $('kpi-services').textContent = String(services.length);
    }

    serviceForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const name = serviceNameInput.value.trim();
        if (!name) return;
        const submitBtn = serviceForm.querySelector('button[type="submit"]');
        submitBtn.disabled = true;
        await saveService({ name, area: serviceAreaInput.value });
        serviceForm.reset();
        submitBtn.disabled = false;
        serviceNameInput.focus();
        renderServices();
    });

    Object.values(serviceLists).forEach(({ list }) => {
        list.addEventListener('click', async (e) => {
            const btn = e.target.closest('.delete-service-btn');
            if (!btn) return;
            if (await showConfirmationModal('Tem certeza que deseja excluir este serviço?', 'Excluir')) {
                await deleteService(btn.dataset.id);
                renderServices();
            }
        });
    });

    // ---------- WHITELABEL ----------

    function updatePreview() {
        previewHeaderLogo.src = headerLogoInput.value || DEFAULT_LOGO;
        previewSidebarLogo.src = sidebarLogoInput.value || DEFAULT_LOGO;
        previewPrimaryBtn.style.background = primaryColorInput.value;
        primaryColorValue.textContent = primaryColorInput.value.toUpperCase();
    }

    [previewHeaderLogo, previewSidebarLogo].forEach((img) => {
        img.addEventListener('error', () => { if (img.src !== DEFAULT_LOGO) img.src = DEFAULT_LOGO; });
    });

    async function populateWhitelabelForm() {
        const settings = await loadWhitelabelSettings();
        if (settings.headerLogoUrl) headerLogoInput.value = settings.headerLogoUrl;
        if (settings.sidebarLogoUrl) sidebarLogoInput.value = settings.sidebarLogoUrl;
        if (settings.primaryColor) primaryColorInput.value = settings.primaryColor;
        updatePreview();
    }

    [headerLogoInput, sidebarLogoInput, primaryColorInput].forEach((i) => i.addEventListener('input', updatePreview));

    whitelabelForm.addEventListener('submit', (e) => {
        e.preventDefault();
        saveWhitelabelSettings({
            headerLogoUrl: headerLogoInput.value,
            sidebarLogoUrl: sidebarLogoInput.value,
            primaryColor: primaryColorInput.value,
        });
    });

    // ---------- TABS (roving tabindex + hidden="until-found") ----------

    const tabPairs = [
        ['tab-usuarios', 'section-usuarios'],
        ['tab-servicos', 'section-servicos'],
        ['tab-whitelabel', 'section-whitelabel'],
        ['tab-webmail', 'section-webmail'],
    ].map(([t, p]) => ({ tab: $(t), panel: $(p) }));

    function selectTab(targetTab, { moveFocus = false } = {}) {
        tabPairs.forEach(({ tab, panel }) => {
            const selected = tab === targetTab;
            tab.setAttribute('aria-selected', String(selected));
            tab.tabIndex = selected ? 0 : -1;
            panel.hidden = selected ? false : 'until-found';
            if (selected && moveFocus) tab.focus();
        });
    }

    tabPairs.forEach(({ tab, panel }) => {
        tab.addEventListener('click', () => selectTab(tab));
        panel.addEventListener('beforematch', () => selectTab(tab));
    });

    $('admin-tabs').addEventListener('keydown', (e) => {
        const tabs = tabPairs.map((p) => p.tab);
        const i = tabs.indexOf(document.activeElement);
        if (i === -1) return;
        const next = { ArrowRight: (i + 1) % tabs.length, ArrowLeft: (i - 1 + tabs.length) % tabs.length, Home: 0, End: tabs.length - 1 }[e.key];
        if (next !== undefined) {
            e.preventDefault();
            selectTab(tabs[next], { moveFocus: true });
        }
    });

    // ---------- WEBMAIL MAILBOXES ----------

    const mailboxesTbody = $('mailboxes-table-body');
    const mailboxForm = $('mailbox-form');

    async function loadMailboxesAdmin() {
        if (!mailboxesTbody) return;
        try {
            const snap = await getDocs(collection(db, 'mailboxes'));
            const rows = [];
            snap.forEach((d) => rows.push({ address: d.id, ...d.data() }));
            rows.sort((a, b) => a.address.localeCompare(b.address));

            if (rows.length === 0) {
                mailboxesTbody.innerHTML = '<tr><td colspan="5" class="py-6 text-center text-slate-400">Nenhuma caixa cadastrada ainda.</td></tr>';
                return;
            }

            mailboxesTbody.innerHTML = rows.map((mb) => {
                const owners = Array.isArray(mb.owners) ? mb.owners.join(', ') : '';
                const badge = mb.active !== false
                    ? '<span class="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-500/10 text-emerald-700 dark:text-emerald-300">Ativa</span>'
                    : '<span class="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-slate-500/10 text-slate-600 dark:text-slate-300">Inativa</span>';
                return `
                    <tr>
                        <td class="py-2.5 pr-3 font-semibold">${mb.address}</td>
                        <td class="py-2.5 pr-3">${mb.displayName || ''}</td>
                        <td class="py-2.5 pr-3 text-xs text-slate-500">${owners}</td>
                        <td class="py-2.5 pr-3">${badge}</td>
                        <td class="py-2.5 text-right space-x-2 whitespace-nowrap">
                            <button type="button" data-mb-edit="${mb.address}" class="text-xs font-semibold text-blue-600 hover:underline">Editar</button>
                            <button type="button" data-mb-delete="${mb.address}" class="text-xs font-semibold text-red-600 hover:underline">Excluir</button>
                        </td>
                    </tr>
                `;
            }).join('');

            mailboxesTbody.querySelectorAll('[data-mb-edit]').forEach((btn) => {
                btn.addEventListener('click', () => {
                    const addr = btn.dataset.mbEdit;
                    const mb = rows.find((r) => r.address === addr);
                    if (!mb) return;
                    $('mb-address').value = addr.replace(/@southsea\.com\.br$/i, '');
                    $('mb-display-name').value = mb.displayName || '';
                    $('mb-owners').value = Array.isArray(mb.owners) ? mb.owners.join(', ') : '';
                    $('mb-signature').value = mb.signatureHtml || '';
                    $('mb-active').checked = mb.active !== false;
                });
            });

            mailboxesTbody.querySelectorAll('[data-mb-delete]').forEach((btn) => {
                btn.addEventListener('click', async () => {
                    const addr = btn.dataset.mbDelete;
                    const ok = await showConfirmationModal(`Excluir a caixa ${addr}?`);
                    if (!ok) return;
                    await deleteDoc(doc(db, 'mailboxes', addr));
                    showNotification('Caixa removida.', 'success');
                    loadMailboxesAdmin();
                });
            });
        } catch (err) {
            console.error('Erro ao carregar caixas:', err);
            mailboxesTbody.innerHTML = `<tr><td colspan="5" class="py-6 text-center text-red-500">Erro ao carregar caixas (${auth.currentUser?.email ? `logado como ${auth.currentUser.email}` : 'sessão Firebase Auth sem e-mail'}).</td></tr>`;
        }
    }

    if (mailboxForm) {
        mailboxForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const rawLocal = $('mb-address').value.trim().toLowerCase().replace(/@southsea\.com\.br$/i, '');
            if (!/^[a-z0-9._-]+$/.test(rawLocal)) {
                showNotification('Endereço inválido. Use apenas letras, números, ponto, hífen ou underline.', 'error');
                return;
            }
            const address = `${rawLocal}@southsea.com.br`;
            const displayName = $('mb-display-name').value.trim() || rawLocal;
            const owners = $('mb-owners').value.split(/[,;\s]+/).map((s) => s.trim().toLowerCase()).filter(Boolean);
            const signatureHtml = $('mb-signature').value.trim();
            const active = $('mb-active').checked;

            try {
                await setDoc(doc(db, 'mailboxes', address), {
                    address,
                    displayName,
                    owners,
                    signatureHtml,
                    active,
                    createdAt: new Date().toISOString(),
                }, { merge: true });
                mailboxForm.reset();
                $('mb-active').checked = true;
                showNotification(`Caixa ${address} salva!`, 'success');
                loadMailboxesAdmin();
            } catch (err) {
                console.error('Erro ao salvar caixa:', err);
                showNotification('Erro ao salvar caixa de e-mail.', 'error');
            }
        });
    }

    // ---------- INIT ----------

    setFormMode('create');
    syncRoleSections();
    loadUsers();
    renderServices();
    populateWhitelabelForm();
    onAuthStateChanged(auth, (fbUser) => {
        if (fbUser) {
            loadMailboxesAdmin();
        } else if (mailboxesTbody) {
            const reason = sessionStorage.getItem('fbAuthError') || 'faça login novamente em login.html';
            mailboxesTbody.innerHTML = `<tr><td colspan="5" class="py-6 text-center text-red-500">Sessão Firebase Auth não iniciada (${reason}).</td></tr>`;
        }
    });
    setupUIListeners();
}

loadComponents(() => {
    onAuthReady(setupAdminPage);
});
