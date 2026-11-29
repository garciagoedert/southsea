import { db, appId } from './firebase-config.js';
import { collection, addDoc, getDocs, deleteDoc, doc, serverTimestamp, query, orderBy } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-firestore.js";
import { loadComponents, setupUIListeners, showNotification, showConfirmationModal } from './common-ui.js';
import { onAuthReady } from './auth.js';

let allProducts = [];
let allPayments = [];
let paymentsLoaded = false;

const copyTimers = new WeakMap();
let lastCopyAnnouncement = '';

function formatBRL(value) {
    const num = Number(value) || 0;
    return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(num);
}

// --- COPY BUTTON (Invoker Commands + Single Fallback + Live Region) ---
function reportCopyState(button, ok) {
    const tip = button.nextElementSibling;
    clearTimeout(copyTimers.get(button));
    button.removeAttribute('data-copied');
    button.removeAttribute('data-failed');

    let message = ok ? 'Copiado!' : 'Falha ao copiar';
    if (message === lastCopyAnnouncement) {
        message += '\u00A0';
    }
    lastCopyAnnouncement = message;

    if (tip) tip.textContent = '';
    void button.offsetWidth;
    button.setAttribute(ok ? 'data-copied' : 'data-failed', '');
    if (tip) {
        requestAnimationFrame(() => {
            tip.textContent = message;
        });
    }

    copyTimers.set(button, setTimeout(() => {
        button.removeAttribute('data-copied');
        button.removeAttribute('data-failed');
        if (tip) tip.textContent = '';
    }, 2000));
}

async function copyTargetText(button, target) {
    const text = target.matches('input, textarea') ? target.value : target.innerText.trim();
    if (!text) return;
    try {
        await navigator.clipboard.writeText(text);
        reportCopyState(button, true);
    } catch {
        reportCopyState(button, false);
    }
}

let copyListenersBound = false;
function setupCopyButtons() {
    if (copyListenersBound) return;
    copyListenersBound = true;

    if ('CommandEvent' in window) {
        document.addEventListener('command', (event) => {
            if (event.command === '--copy' && event.source && event.target) {
                copyTargetText(event.source, event.target);
            }
        }, true);
    } else {
        document.addEventListener('click', (event) => {
            if (event.defaultPrevented) return;
            const button = event.target.closest('button[command="--copy"]');
            if (!button) return;
            const target = document.getElementById(button.getAttribute('commandfor'));
            if (target) copyTargetText(button, target);
        });
    }
}

// --- AFTER-INTERACTION FORM VALIDATION (:user-invalid + ARIA) ---
function setupAfterInteractionValidation(form) {
    if (!form) return;

    const supportsUserInvalid = typeof CSS !== 'undefined' && CSS.supports?.('selector(:user-invalid)');
    const dirtyState = new WeakMap();
    const flagged = new WeakSet();
    const announced = new WeakSet();

    const announcer = document.createElement('div');
    announcer.setAttribute('aria-live', 'polite');
    announcer.className = 'visually-hidden';
    document.body.append(announcer);
    let announceTimer;
    let announcedField;

    const linkError = (el, shown) => {
        const errorId = el.dataset.error;
        if (!errorId) return;
        const ids = (el.getAttribute('aria-describedby') || '')
            .split(/\s+/)
            .filter((id) => id && id !== errorId);
        if (shown) ids.push(errorId);
        if (ids.length) el.setAttribute('aria-describedby', ids.join(' '));
        else el.removeAttribute('aria-describedby');
    };

    const spokenText = (node) => {
        const copy = node.cloneNode(true);
        copy.querySelectorAll('[aria-hidden="true"]').forEach((n) => n.remove());
        copy.querySelectorAll('[role="img"][aria-label]').forEach((n) => n.replaceWith(`${n.getAttribute('aria-label')}: `));
        return copy.textContent.replace(/\s+/g, ' ').trim();
    };

    const announceError = (el) => {
        const error = document.getElementById(el.dataset.error);
        if (!error) return;
        const label = el.labels?.[0] ? `${spokenText(el.labels[0])}: ` : '';
        clearTimeout(announceTimer);
        announcer.textContent = '';
        announcedField = el;
        announceTimer = setTimeout(() => {
            announcer.textContent = label + spokenText(error);
        }, 500);
    };

    const syncAria = (el, announce = false) => {
        if (!el?.matches?.('input, select, textarea')) return;
        const invalid = supportsUserInvalid
            ? el.matches(':user-invalid')
            : el.classList.contains('user-invalid-fallback');

        if (invalid) {
            if (announce && !announced.has(el)) {
                announceError(el);
                announced.add(el);
            }
            el.setAttribute('aria-invalid', 'true');
            linkError(el, true);
            flagged.add(el);
        } else if (flagged.has(el) || el.getAttribute('aria-invalid') !== 'true') {
            el.setAttribute('aria-invalid', 'false');
            linkError(el, false);
            flagged.delete(el);
            announced.delete(el);
            if (announcedField === el) {
                clearTimeout(announceTimer);
                announcer.textContent = '';
            }
        }
    };

    if (!supportsUserInvalid) {
        const updateFallback = (input) => {
            const isValid = input.validity.valid;
            input.classList.toggle('user-invalid-fallback', !isValid);
            input.classList.toggle('user-valid-fallback', isValid);
        };

        form.addEventListener('invalid', (e) => {
            if (!e.target.checkValidity) return;
            dirtyState.set(e.target, { hasInteracted: true, hasBlurred: true });
            updateFallback(e.target);
        }, true);

        form.addEventListener('input', (e) => {
            if (!e.target.checkValidity) return;
            const state = dirtyState.get(e.target) || { hasInteracted: false, hasBlurred: false };
            state.hasInteracted = true;
            dirtyState.set(e.target, state);
            if (state.hasBlurred) updateFallback(e.target);
        });

        form.addEventListener('blur', (e) => {
            if (!e.target.checkValidity) return;
            const state = dirtyState.get(e.target) || { hasInteracted: false, hasBlurred: false };
            state.hasBlurred = true;
            dirtyState.set(e.target, state);
            if (state.hasInteracted) updateFallback(e.target);
        }, true);
    }

    form.querySelectorAll('input, select, textarea').forEach((el) => syncAria(el));
    form.addEventListener('blur', (e) => syncAria(e.target, true), true);
    form.addEventListener('input', (e) => {
        if (e.target.hasAttribute('aria-invalid')) syncAria(e.target);
    });
    form.addEventListener('invalid', (e) => {
        announced.add(e.target);
        syncAria(e.target);
    }, true);
    form.addEventListener('reset', (e) => {
        setTimeout(() => {
            [...e.target.elements].forEach((el) => {
                dirtyState.delete(el);
                el.classList.remove('user-invalid-fallback', 'user-valid-fallback');
                syncAria(el);
            });
        });
    }, true);
}

// --- INITIALIZATION ---
function initStorePage() {
    setupCopyButtons();
    setupTabs();
    setupPayments();
    setupUIListeners();

    const productForm = document.getElementById('product-form');
    setupAfterInteractionValidation(productForm);

    document.getElementById('products-search')?.addEventListener('input', renderProductsTable);

    loadProducts();

    productForm?.addEventListener('submit', async (e) => {
        e.preventDefault();
        const btn = document.getElementById('submit-product-btn');
        const defaultBtnHtml = btn.innerHTML;
        btn.disabled = true;
        btn.innerHTML = '<i class="fas fa-circle-notch fa-spin text-xs" aria-hidden="true"></i><span>Processando...</span>';

        try {
            const name = document.getElementById('product-name').value.trim();
            const price = parseFloat(document.getElementById('product-price').value);
            const desc = document.getElementById('product-desc').value.trim();

            const response = await fetch('/api/create-preference', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ title: name, description: desc, price })
            });

            if (!response.ok) {
                throw new Error('Falha ao criar preferência do Mercado Pago no servidor. Rodou o servidor via "node server.js"?');
            }
            const data = await response.json();

            const productsRef = collection(db, 'artifacts', appId, 'public', 'data', 'store_products');
            await addDoc(productsRef, {
                name,
                price,
                description: desc,
                mp_preference_id: data.id,
                mp_init_point: data.init_point,
                createdAt: serverTimestamp()
            });

            showNotification('Produto e link de pagamento criados com sucesso!', 'success');
            productForm.reset();
            await loadProducts();
        } catch (error) {
            console.error(error);
            showNotification('Erro ao criar produto: ' + error.message, 'error');
        } finally {
            btn.disabled = false;
            btn.innerHTML = defaultBtnHtml;
        }
    });
}

function updateStoreKPIs() {
    const total = allProducts.length;
    const sum = allProducts.reduce((acc, p) => acc + (Number(p.price) || 0), 0);
    const avg = total > 0 ? sum / total : 0;

    const totalEl = document.getElementById('kpi-total-products');
    const avgEl = document.getElementById('kpi-avg-price');
    const catalogEl = document.getElementById('kpi-catalog-value');
    const tabCountEl = document.getElementById('tab-count-produtos');

    if (totalEl) totalEl.textContent = String(total);
    if (avgEl) avgEl.textContent = formatBRL(avg);
    if (catalogEl) catalogEl.textContent = formatBRL(sum);
    if (tabCountEl) tabCountEl.textContent = String(total);
}

async function loadProducts() {
    const tableBody = document.getElementById('products-table-body');
    tableBody.innerHTML = '<tr><td colspan="4" class="text-center py-8 text-slate-500 dark:text-slate-400"><i class="fas fa-circle-notch fa-spin mr-2" aria-hidden="true"></i>Carregando produtos...</td></tr>';

    try {
        const productsRef = collection(db, 'artifacts', appId, 'public', 'data', 'store_products');
        const q = query(productsRef, orderBy('createdAt', 'desc'));
        const snapshot = await getDocs(q);

        allProducts = snapshot.docs.map(docSnap => ({
            id: docSnap.id,
            ...docSnap.data()
        }));

        updateStoreKPIs();
        renderProductsTable();
    } catch (error) {
        console.error('Error fetching products:', error);
        tableBody.innerHTML = '<tr><td colspan="4" class="text-center py-8 text-red-600 dark:text-red-400">Erro ao carregar produtos. Você possui permissão?</td></tr>';
    }
}

function renderProductsTable() {
    const tableBody = document.getElementById('products-table-body');
    const searchTerm = (document.getElementById('products-search')?.value || '').trim().toLowerCase();
    const countLabel = document.getElementById('products-visible-count');

    const filtered = allProducts.filter((item) => {
        if (!searchTerm) return true;
        return (item.name || '').toLowerCase().includes(searchTerm) ||
               (item.description || '').toLowerCase().includes(searchTerm);
    });

    if (countLabel) {
        countLabel.textContent = filtered.length === allProducts.length
            ? `${allProducts.length} ${allProducts.length === 1 ? 'produto cadastrado' : 'produtos cadastrados'}`
            : `Exibindo ${filtered.length} de ${allProducts.length} produtos`;
    }

    tableBody.replaceChildren();

    if (filtered.length === 0) {
        const emptyRow = document.createElement('tr');
        const td = document.createElement('td');
        td.colSpan = 4;
        td.className = 'p-6';
        td.innerHTML = `
            <div class="ss-empty-state">
                <i class="fas fa-box-open text-2xl mb-2 opacity-50" aria-hidden="true"></i>
                <p class="text-sm font-semibold text-slate-700 dark:text-slate-200">${allProducts.length === 0 ? 'Nenhum produto cadastrado' : 'Nenhum produto encontrado'}</p>
                <p class="text-xs text-slate-500 dark:text-slate-400 mt-1">${allProducts.length === 0 ? 'Use o formulário acima para criar seu primeiro produto e gerar um link de checkout.' : 'Tente buscar com outro termo.'}</p>
            </div>
        `;
        emptyRow.appendChild(td);
        tableBody.appendChild(emptyRow);
        return;
    }

    filtered.forEach((data) => {
        const publicLink = `${window.location.protocol}//${window.location.host}/public-product.html?id=${data.id}`;
        const tr = document.createElement('tr');

        // Product name + optional description (row header)
        const th = document.createElement('th');
        th.scope = 'row';
        const nameEl = document.createElement('div');
        nameEl.className = 'font-bold text-slate-900 dark:text-white';
        nameEl.textContent = data.name || 'Produto sem nome';
        th.appendChild(nameEl);
        if (data.description) {
            const descEl = document.createElement('p');
            descEl.className = 'text-xs font-normal text-slate-500 dark:text-slate-400 line-clamp-1 mt-0.5 max-w-md';
            descEl.textContent = data.description;
            th.appendChild(descEl);
        }

        // Price
        const priceTd = document.createElement('td');
        priceTd.dataset.label = 'Preço';
        const priceBadge = document.createElement('span');
        priceBadge.className = 'inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold tabular-nums bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20';
        priceBadge.textContent = formatBRL(data.price);
        priceTd.appendChild(priceBadge);

        // Public Link + Copy Button + Open Link
        const linkTd = document.createElement('td');
        linkTd.dataset.label = 'Link Público';
        const linkControls = document.createElement('div');
        linkControls.className = 'flex items-center justify-end sm:justify-start gap-2';

        const linkTargetId = `product-link-${data.id}`;
        const linkSpan = document.createElement('span');
        linkSpan.id = linkTargetId;
        linkSpan.className = 'px-2.5 py-1.5 rounded-lg text-xs font-mono bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-white/10 truncate max-w-[180px] sm:max-w-[220px]';
        linkSpan.textContent = publicLink;
        linkSpan.title = publicLink;

        const copyWrap = document.createElement('span');
        copyWrap.className = 'ss-copy-wrap';

        const copyBtn = document.createElement('button');
        copyBtn.type = 'button';
        copyBtn.className = 'ss-copy-btn';
        copyBtn.setAttribute('command', '--copy');
        copyBtn.setAttribute('commandfor', linkTargetId);
        copyBtn.setAttribute('aria-label', `Copiar link de ${data.name || 'produto'}`);
        copyBtn.title = 'Copiar link';
        copyBtn.innerHTML = `
            <i class="fas fa-copy text-xs ss-copy-icon-idle" aria-hidden="true"></i>
            <i class="fas fa-check text-xs ss-copy-icon-done" aria-hidden="true"></i>
            <i class="fas fa-times text-xs ss-copy-icon-fail" aria-hidden="true"></i>
        `;

        const copyTip = document.createElement('span');
        copyTip.className = 'ss-copy-tip';
        copyTip.setAttribute('role', 'status');

        copyWrap.append(copyBtn, copyTip);

        const openLink = document.createElement('a');
        openLink.href = publicLink;
        openLink.target = '_blank';
        openLink.rel = 'noopener noreferrer';
        openLink.className = 'ss-icon-btn';
        openLink.title = 'Abrir página pública do produto';
        openLink.setAttribute('aria-label', `Abrir página pública de ${data.name || 'produto'}`);
        openLink.innerHTML = '<i class="fas fa-external-link-alt text-xs" aria-hidden="true"></i>';

        linkControls.append(linkSpan, copyWrap, openLink);
        linkTd.appendChild(linkControls);

        // Actions (Delete)
        const actionsTd = document.createElement('td');
        actionsTd.dataset.label = 'Ações';
        actionsTd.className = 'sm:text-right';

        const deleteBtn = document.createElement('button');
        deleteBtn.type = 'button';
        deleteBtn.className = 'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold text-red-600 dark:text-red-400 hover:bg-red-500/10 transition-colors cursor-pointer';
        deleteBtn.innerHTML = '<i class="fas fa-trash-alt text-[11px]" aria-hidden="true"></i><span>Excluir</span>';
        deleteBtn.addEventListener('click', async () => {
            const confirmed = await showConfirmationModal(
                `Tem certeza que deseja excluir o produto <strong>${data.name || 'selecionado'}</strong>?`,
                'Excluir Produto',
                'Cancelar'
            );
            if (!confirmed) return;
            try {
                await deleteDoc(doc(db, 'artifacts', appId, 'public', 'data', 'store_products', data.id));
                showNotification('Produto excluído com sucesso.', 'success');
                await loadProducts();
            } catch (err) {
                showNotification('Erro ao excluir: ' + err.message, 'error');
            }
        });
        actionsTd.appendChild(deleteBtn);

        tr.append(th, priceTd, linkTd, actionsTd);
        tableBody.appendChild(tr);
    });
}

// --- ACCESSIBLE TABS (roving tabindex + hidden="until-found" + beforematch) ---
function setupTabs() {
    const tablist = document.getElementById('store-tabs');
    const tabProd = document.getElementById('tab-produtos');
    const tabPag = document.getElementById('tab-pagamentos');
    const secProd = document.getElementById('section-produtos');
    const secPag = document.getElementById('section-pagamentos');

    if (!tablist || !tabProd || !tabPag || !secProd || !secPag) return;

    const tabPairs = [
        { tab: tabProd, panel: secProd, onSelect: null },
        {
            tab: tabPag,
            panel: secPag,
            onSelect: () => {
                if (!paymentsLoaded) {
                    paymentsLoaded = true;
                    fetchPayments();
                }
            }
        }
    ];

    const selectTab = (targetTab, { moveFocus = false } = {}) => {
        tabPairs.forEach(({ tab, panel, onSelect }) => {
            const isSelected = tab === targetTab;
            tab.setAttribute('aria-selected', String(isSelected));
            tab.tabIndex = isSelected ? 0 : -1;
            if (isSelected) {
                panel.hidden = false;
                if (moveFocus) tab.focus();
                onSelect?.();
            } else {
                panel.hidden = 'until-found';
            }
        });
        targetTab.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    };

    tabPairs.forEach(({ tab, panel }) => {
        tab.addEventListener('click', () => selectTab(tab));
        panel.addEventListener('beforematch', () => selectTab(tab));
    });

    tablist.addEventListener('keydown', (event) => {
        const tabs = tabPairs.map((p) => p.tab);
        const currentIndex = tabs.indexOf(document.activeElement);
        if (currentIndex === -1) return;

        let nextIndex = null;
        if (event.key === 'ArrowRight') nextIndex = (currentIndex + 1) % tabs.length;
        else if (event.key === 'ArrowLeft') nextIndex = (currentIndex - 1 + tabs.length) % tabs.length;
        else if (event.key === 'Home') nextIndex = 0;
        else if (event.key === 'End') nextIndex = tabs.length - 1;

        if (nextIndex !== null) {
            event.preventDefault();
            selectTab(tabs[nextIndex], { moveFocus: true });
        }
    });
}

// --- PAYMENTS HISTORY ---
function setupPayments() {
    document.getElementById('payments-refresh-btn')?.addEventListener('click', () => fetchPayments());
    document.getElementById('payments-search')?.addEventListener('input', renderPayments);
    document.getElementById('payments-status-filter')?.addEventListener('change', renderPayments);
}

async function fetchPayments() {
    const tableBody = document.getElementById('payments-table-body');
    const refreshIcon = document.querySelector('#payments-refresh-btn i');
    refreshIcon?.classList.add('fa-spin');
    tableBody.innerHTML = '<tr><td colspan="6" class="text-center py-8 text-slate-500 dark:text-slate-400"><i class="fas fa-circle-notch fa-spin mr-2" aria-hidden="true"></i>Buscando pagamentos do Mercado Pago...</td></tr>';

    try {
        const res = await fetch('/api/payments');
        if (!res.ok) throw new Error('Falha ao buscar pagamentos');
        const data = await res.json();
        allPayments = data.results || [];
        renderPayments();
    } catch (e) {
        console.error(e);
        tableBody.innerHTML = `
            <tr>
                <td colspan="6" class="p-6">
                    <div class="ss-empty-state">
                        <i class="fas fa-plug text-2xl mb-2 opacity-50" aria-hidden="true"></i>
                        <p class="text-sm font-semibold text-red-600 dark:text-red-400">Erro ao carregar pagamentos do servidor</p>
                        <p class="text-xs text-slate-500 dark:text-slate-400 mt-1">Verifique se o servidor Node com a rota <code class="font-mono">/api/payments</code> está rodando.</p>
                    </div>
                </td>
            </tr>
        `;
    } finally {
        refreshIcon?.classList.remove('fa-spin');
    }
}

function renderPayments() {
    const tableBody = document.getElementById('payments-table-body');
    const search = (document.getElementById('payments-search')?.value || '').trim().toLowerCase();
    const statusFilter = document.getElementById('payments-status-filter')?.value || '';
    const countLabel = document.getElementById('payments-visible-count');

    const filtered = allPayments.filter(p => {
        const matchesSearch = !search ||
            String(p.id).includes(search) ||
            (p.payer?.email || '').toLowerCase().includes(search) ||
            (p.description || '').toLowerCase().includes(search);
        const matchesStatus = statusFilter ? p.status === statusFilter : true;
        return matchesSearch && matchesStatus;
    });

    if (countLabel) {
        countLabel.textContent = `${filtered.length} ${filtered.length === 1 ? 'transação exibida' : 'transações exibidas'}`;
    }

    tableBody.replaceChildren();

    if (filtered.length === 0) {
        const emptyRow = document.createElement('tr');
        const td = document.createElement('td');
        td.colSpan = 6;
        td.className = 'p-6';
        td.innerHTML = `
            <div class="ss-empty-state">
                <i class="fas fa-receipt text-2xl mb-2 opacity-50" aria-hidden="true"></i>
                <p class="text-sm font-semibold text-slate-700 dark:text-slate-200">Nenhum pagamento encontrado</p>
                <p class="text-xs text-slate-500 dark:text-slate-400 mt-1">Ajuste a busca ou o filtro de status para ver outras transações.</p>
            </div>
        `;
        emptyRow.appendChild(td);
        tableBody.appendChild(emptyRow);
        return;
    }

    filtered.forEach(p => {
        const tr = document.createElement('tr');

        const date = new Date(p.date_created).toLocaleDateString('pt-BR', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
        const price = formatBRL(p.transaction_amount);
        const productName = p.description || p.additional_info?.items?.[0]?.title || p.title || 'Desconhecido';

        const idTh = document.createElement('th');
        idTh.scope = 'row';
        idTh.className = 'font-mono text-xs tabular-nums';
        idTh.textContent = `#${p.id}`;

        const dateTd = document.createElement('td');
        dateTd.dataset.label = 'Data';
        dateTd.className = 'tabular-nums whitespace-nowrap';
        dateTd.textContent = date;

        const productTd = document.createElement('td');
        productTd.dataset.label = 'Produto';
        productTd.className = 'font-medium text-slate-900 dark:text-white';
        productTd.textContent = productName;

        const emailTd = document.createElement('td');
        emailTd.dataset.label = 'Cliente / Email';
        emailTd.className = 'truncate max-w-[180px]';
        emailTd.textContent = p.payer?.email || 'N/A';

        const priceTd = document.createElement('td');
        priceTd.dataset.label = 'Valor';
        priceTd.className = 'font-bold text-slate-900 dark:text-white tabular-nums whitespace-nowrap';
        priceTd.textContent = price;

        const statusTd = document.createElement('td');
        statusTd.dataset.label = 'Status';
        const badge = document.createElement('span');
        if (p.status === 'approved') {
            badge.className = 'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/15 text-emerald-700 dark:text-emerald-300';
            badge.textContent = 'Aprovado';
        } else if (p.status === 'pending' || p.status === 'in_process') {
            badge.className = 'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-500/15 text-amber-700 dark:text-amber-300';
            badge.textContent = 'Pendente';
        } else {
            badge.className = 'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-red-500/15 text-red-700 dark:text-red-300';
            badge.textContent = p.status || 'Rejeitado';
        }
        statusTd.appendChild(badge);

        tr.append(idTh, dateTd, productTd, emailTd, priceTd, statusTd);
        tableBody.appendChild(tr);
    });
}

loadComponents(() => {
    onAuthReady(initStorePage);
});
