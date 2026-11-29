import { getAuth, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-auth.js";
import { collection, addDoc, getDocs, query, orderBy, serverTimestamp, doc, setDoc, deleteDoc, getDoc } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-firestore.js";
import { db, app, appId } from './firebase-config.js';
import { loadComponents, showConfirmationModal, showNotification, setupUIListeners } from './common-ui.js';

const auth = getAuth(app);

// --- STATE ---
let formState = { id: null, name: '', sections: [], contractTemplate: '' };
let currentPreviewSectionIndex = 0;
let quill;
let allForms = [];
let sortables = [];
let previewTimer;

// --- DOM (initialized in pageInit) ---
let listView, builderView, formNameInput, sectionsContainer, addSectionBtn,
    previewContainer, previewNav, previewBackBtn, previewNextBtn, builderTitle,
    headerActionsContainer, developContractBtn, contractEditorContainer, syncTagsBtn,
    tagsModal, closeTagsModalBtn, tagSearchInput, tagsList;

const formsCollection = () => collection(db, 'artifacts', appId, 'public', 'data', 'forms');

// --- CONSTANTS ---
const FIELD_META = {
    title:    { label: 'Título',    icon: 'fa-heading',        cls: 'bg-slate-900/5 text-slate-700 dark:bg-white/10 dark:text-slate-200' },
    subtitle: { label: 'Subtítulo', icon: 'fa-font',           cls: 'bg-slate-500/10 text-slate-600 dark:text-slate-300' },
    question: { label: 'Pergunta',  icon: 'fa-circle-question', cls: 'bg-blue-500/10 text-blue-700 dark:text-blue-300' },
    address:  { label: 'Endereço',  icon: 'fa-location-dot',   cls: 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300' },
};

const INPUT_TYPES = [
    ['text', 'Texto Curto'], ['textarea', 'Texto Longo'], ['email', 'Email'], ['tel', 'Telefone'],
    ['cpf_cnpj', 'CPF/CNPJ'], ['rg', 'RG'], ['radio', 'Múltipla Escolha'], ['checkbox', 'Seleção'], ['select', 'Caixa de Seleção'],
];
const OPTION_TYPES = ['radio', 'checkbox', 'select'];

// --- HELPERS ---
const esc = (value) => String(value ?? '')
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');

const countFields = (sections = []) => sections.reduce((acc, s) => acc + (s.fields?.length || 0), 0);
const hasContract = (html) => Boolean(html && html.replace(/<[^>]*>/g, '').trim());
const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;

function formatDate(ts) {
    const date = ts?.toDate?.();
    if (!date) return null;
    return new Intl.DateTimeFormat('pt-BR', { day: '2-digit', month: 'short', year: 'numeric' }).format(date);
}

// --- VIEW TOGGLE ---
function setHeaderActions(mode) {
    if (!headerActionsContainer) return;
    if (mode === 'builder') {
        headerActionsContainer.innerHTML = `
            <button type="button" id="headerBackBtn" class="btn-branded-white">
                <i class="fas fa-arrow-left text-[10px]" aria-hidden="true"></i><span class="hidden sm:inline">Voltar</span>
            </button>
            <button type="button" id="headerSaveBtn" class="btn-branded-black">
                <i class="fas fa-check text-[10px]" aria-hidden="true"></i><span>Salvar</span>
            </button>`;
        document.getElementById('headerBackBtn').addEventListener('click', confirmLeaveBuilder);
        document.getElementById('headerSaveBtn').addEventListener('click', saveForm);
    } else {
        headerActionsContainer.innerHTML = `
            <button type="button" id="addFormBtnHeader" class="btn-branded-black">
                <i class="fas fa-plus text-[10px]" aria-hidden="true"></i><span class="hidden sm:inline">Novo Formulário</span>
            </button>`;
        document.getElementById('addFormBtnHeader').addEventListener('click', () => {
            resetFormState();
            showBuilder();
        });
    }
}

const showBuilder = () => {
    listView.classList.add('hidden');
    builderView.classList.remove('hidden');
    setHeaderActions('builder');
    window.scrollTo({ top: 0 });
    if (!formState.id) formNameInput.focus();
};

const showList = () => {
    builderView.classList.add('hidden');
    listView.classList.remove('hidden');
    setHeaderActions('list');
    resetFormState();
};

let savedSnapshot = '';
const snapshotState = () => JSON.stringify({ n: formState.name, s: formState.sections, c: quill ? quill.root.innerHTML : '' });

async function confirmLeaveBuilder() {
    if (snapshotState() !== savedSnapshot) {
        const ok = await showConfirmationModal('Existem alterações não salvas. Deseja sair mesmo assim?', 'Sair sem salvar');
        if (!ok) return;
    }
    showList();
}

// --- STATE MODIFICATION ---
const resetFormState = () => {
    formState = { id: null, name: '', sections: [], contractTemplate: '' };
    currentPreviewSectionIndex = 0;
    builderTitle.textContent = 'Criar Novo Formulário';
    if (quill) quill.setContents([]);
    setContractOpen(false);
    renderBuilder();
    savedSnapshot = snapshotState();
};

const findSection = (sectionId) => formState.sections.find((s) => s.id === sectionId);
const findField = (sectionId, fieldId) => findSection(sectionId)?.fields.find((f) => f.id === fieldId);

const addSection = () => {
    const id = `section-${Date.now()}`;
    formState.sections.push({ id, title: `Etapa ${formState.sections.length + 1}`, fields: [] });
    currentPreviewSectionIndex = formState.sections.length - 1;
    renderBuilder();
    const input = sectionsContainer.querySelector(`.section-title-input[data-section-id="${id}"]`);
    input?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    input?.select();
};

const removeSection = (sectionId) => {
    formState.sections = formState.sections.filter((s) => s.id !== sectionId);
    currentPreviewSectionIndex = Math.min(currentPreviewSectionIndex, Math.max(0, formState.sections.length - 1));
    renderBuilder();
};

const addField = (sectionId, fieldType) => {
    const section = findSection(sectionId);
    if (!section) return;
    const id = `field-${Date.now()}`;
    section.fields.push({
        id,
        type: fieldType,
        ...(fieldType === 'title' && { text: 'Novo Título' }),
        ...(fieldType === 'subtitle' && { text: 'Novo Subtítulo' }),
        ...(fieldType === 'question' && { questionText: 'Nova Pergunta', explanationText: '', inputType: 'text', tag: '', options: [] }),
        ...(fieldType === 'address' && { questionText: 'Endereço', tag: '' }),
    });
    currentPreviewSectionIndex = formState.sections.indexOf(section);
    renderBuilder();
    const first = sectionsContainer.querySelector(`.field-item[data-id="${id}"] input`);
    first?.focus();
    first?.select();
};

const removeField = (sectionId, fieldId) => {
    const section = findSection(sectionId);
    if (!section) return;
    section.fields = section.fields.filter((f) => f.id !== fieldId);
    renderBuilder();
};

const addOption = (sectionId, fieldId) => {
    const field = findField(sectionId, fieldId);
    if (!field) return;
    if (!field.options) field.options = [];
    field.options.push({ display: `Opção ${field.options.length + 1}`, value: '' });
    renderBuilder();
};

const removeOption = (sectionId, fieldId, optionIndex) => {
    const field = findField(sectionId, fieldId);
    if (!field?.options) return;
    field.options.splice(optionIndex, 1);
    renderBuilder();
};

// --- RENDER: BUILDER ---
function renderBuilderStats() {
    const stats = document.getElementById('builder-stats');
    const fields = countFields(formState.sections);
    const tags = formState.sections.flatMap((s) => s.fields).filter((f) => f.tag?.trim()).length;
    stats.innerHTML = `
        <span class="ss-meta-chip"><i class="fas fa-layer-group text-[10px]" aria-hidden="true"></i>${plural(formState.sections.length, 'etapa', 'etapas')}</span>
        <span class="ss-meta-chip"><i class="fas fa-list-check text-[10px]" aria-hidden="true"></i>${plural(fields, 'campo', 'campos')}</span>
        <span class="ss-meta-chip"><i class="fas fa-tags text-[10px]" aria-hidden="true"></i>${plural(tags, 'tag', 'tags')}</span>`;
}

const renderBuilder = () => {
    formNameInput.value = formState.name;
    sectionsContainer.replaceChildren();

    if (!formState.sections.length) {
        sectionsContainer.innerHTML = `
            <div class="ss-empty-state !py-10 gap-2">
                <i class="fas fa-layer-group text-2xl opacity-50" aria-hidden="true"></i>
                <p class="font-semibold text-sm text-slate-700 dark:text-slate-200">Nenhuma etapa ainda</p>
                <p class="text-xs max-w-xs text-pretty">Cada seção vira uma etapa do formulário público. Adicione a primeira para começar.</p>
            </div>`;
    }

    formState.sections.forEach((section, index) => {
        const sectionEl = document.createElement('section');
        sectionEl.className = 'ss-section-card section-item';
        sectionEl.dataset.id = section.id;
        sectionEl.setAttribute('aria-label', `Etapa ${index + 1}: ${section.title}`);
        sectionEl.innerHTML = `
            <div class="ss-section-head">
                <button type="button" class="ss-drag-handle section-handle !pt-0 !items-center self-stretch" aria-label="Arrastar etapa" title="Arrastar para reordenar">
                    <i class="fas fa-grip-vertical text-xs" aria-hidden="true"></i>
                </button>
                <span class="w-6 h-6 rounded-full bg-slate-900 text-white dark:bg-white dark:text-slate-900 text-[11px] font-black font-montserrat flex items-center justify-center flex-shrink-0 tabular-nums">${index + 1}</span>
                <label class="sr-only" for="section-title-${esc(section.id)}">Título da etapa ${index + 1}</label>
                <input type="text" id="section-title-${esc(section.id)}" value="${esc(section.title)}" data-section-id="${esc(section.id)}" class="section-title-input ss-section-title">
                <span class="text-[11px] font-semibold text-slate-500 dark:text-slate-400 tabular-nums whitespace-nowrap hidden sm:inline">${plural(section.fields.length, 'campo', 'campos')}</span>
                <button type="button" class="ss-action-btn preview-section-btn" data-index="${index}" aria-label="Pré-visualizar etapa ${index + 1}" title="Pré-visualizar">
                    <i class="fas fa-eye text-xs" aria-hidden="true"></i>
                </button>
                <button type="button" class="ss-action-btn is-danger remove-section-btn" data-section-id="${esc(section.id)}" aria-label="Remover etapa ${index + 1}" title="Remover etapa">
                    <i class="fas fa-trash text-xs" aria-hidden="true"></i>
                </button>
            </div>
            <div class="p-3 sm:p-4 space-y-3">
                <div class="fields-container space-y-2.5 min-h-[0.5rem]" data-section-id="${esc(section.id)}">
                    ${section.fields.map((field) => renderBuilderField(field, section.id)).join('')}
                </div>
                ${section.fields.length ? '' : '<p class="text-xs text-center text-slate-500 dark:text-slate-400 py-3">Etapa vazia — adicione um bloco abaixo ou arraste de outra etapa.</p>'}
                <div class="flex flex-wrap items-center gap-2 pt-1">
                    ${Object.entries(FIELD_META).map(([type, meta]) => `
                        <button type="button" class="ss-add-chip add-field-btn" data-section-id="${esc(section.id)}" data-type="${type}">
                            <i class="fas ${meta.icon} text-[10px]" aria-hidden="true"></i>${meta.label}
                        </button>`).join('')}
                </div>
            </div>`;
        sectionsContainer.appendChild(sectionEl);
    });

    renderBuilderStats();
    initSortable();
    renderPreview();
};

const renderBuilderField = (field, sectionId) => {
    const meta = FIELD_META[field.type] || { label: field.type, icon: 'fa-square', cls: 'bg-slate-500/10 text-slate-600' };
    const fid = esc(field.id);
    let body = '';

    switch (field.type) {
        case 'title':
            body = `<label class="sr-only" for="${fid}-text">Texto do título</label>
                <input type="text" id="${fid}-text" value="${esc(field.text)}" class="ss-input !text-base !font-bold field-title-text" placeholder="Texto do Título">`;
            break;
        case 'subtitle':
            body = `<label class="sr-only" for="${fid}-text">Texto do subtítulo</label>
                <input type="text" id="${fid}-text" value="${esc(field.text)}" class="ss-input field-subtitle-text" placeholder="Texto do Subtítulo">`;
            break;
        case 'address':
            body = `
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <div>
                        <label class="ss-label" for="${fid}-q">Rótulo</label>
                        <input type="text" id="${fid}-q" value="${esc(field.questionText)}" class="ss-input !font-semibold field-question-text" placeholder="Ex: Endereço de Entrega">
                    </div>
                    <div>
                        <label class="ss-label" for="${fid}-tag">Tag do contrato</label>
                        <input type="text" id="${fid}-tag" value="${esc(field.tag)}" class="ss-input font-mono !text-xs field-tag-input" placeholder="##endereco##" spellcheck="false">
                    </div>
                </div>
                <p class="text-[11px] text-slate-500 dark:text-slate-400 mt-2">Gera CEP, rua, número, complemento, bairro, cidade e estado (ex: <code class="font-mono">##endereco-cep##</code>).</p>`;
            break;
        case 'question': {
            const showOptions = OPTION_TYPES.includes(field.inputType);
            body = `
                <div class="space-y-2">
                    <div>
                        <label class="sr-only" for="${fid}-q">Texto da pergunta</label>
                        <input type="text" id="${fid}-q" value="${esc(field.questionText)}" class="ss-input !font-semibold field-question-text" placeholder="Texto da Pergunta">
                    </div>
                    <div>
                        <label class="sr-only" for="${fid}-exp">Texto de explicação</label>
                        <input type="text" id="${fid}-exp" value="${esc(field.explanationText)}" class="ss-input !text-xs field-explanation-text" placeholder="Texto de ajuda (opcional)">
                    </div>
                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        <div>
                            <label class="ss-label" for="${fid}-type">Tipo de resposta</label>
                            <select id="${fid}-type" class="ss-input field-type-select">
                                ${INPUT_TYPES.map(([v, l]) => `<option value="${v}" ${field.inputType === v ? 'selected' : ''}>${l}</option>`).join('')}
                            </select>
                        </div>
                        <div>
                            <label class="ss-label" for="${fid}-tag">Tag do contrato</label>
                            <input type="text" id="${fid}-tag" value="${esc(field.tag)}" class="ss-input font-mono !text-xs field-tag-input" placeholder="##nome##" spellcheck="false">
                        </div>
                    </div>
                    ${showOptions ? `
                    <div class="options-container mt-1 rounded-xl border border-dashed border-slate-300 dark:border-white/15 p-2.5 space-y-2">
                        <span class="ss-label !mb-1">Opções</span>
                        ${(field.options || []).map((opt, index) => `
                            <div class="option-item flex items-start gap-2">
                                <div class="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-2">
                                    <label class="sr-only" for="${fid}-opt-${index}">Texto da opção ${index + 1}</label>
                                    <input type="text" id="${fid}-opt-${index}" value="${esc(opt.display)}" class="ss-input !py-1.5 option-input" data-index="${index}" placeholder="Texto exibido">
                                    <label class="sr-only" for="${fid}-optv-${index}">Valor no contrato da opção ${index + 1}</label>
                                    <input type="text" id="${fid}-optv-${index}" value="${esc(opt.value)}" class="ss-input !py-1.5 !text-xs option-value-input" data-index="${index}" placeholder="Valor no contrato (opcional)">
                                </div>
                                <button type="button" class="ss-action-btn is-danger remove-option-btn mt-0.5" data-index="${index}" aria-label="Remover opção ${index + 1}">
                                    <i class="fas fa-xmark text-xs" aria-hidden="true"></i>
                                </button>
                            </div>`).join('')}
                        <button type="button" class="add-option-btn inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline px-1">
                            <i class="fas fa-plus text-[10px]" aria-hidden="true"></i> Adicionar opção
                        </button>
                    </div>` : ''}
                </div>`;
            break;
        }
    }

    return `
        <div class="ss-field-item field-item" data-id="${fid}">
            <button type="button" class="ss-drag-handle field-handle" aria-label="Arrastar campo" title="Arrastar para reordenar">
                <i class="fas fa-grip-vertical text-xs" aria-hidden="true"></i>
            </button>
            <div class="flex-1 min-w-0">
                <span class="ss-type-pill ${meta.cls} mb-2"><i class="fas ${meta.icon}" aria-hidden="true"></i>${esc(meta.label)}</span>
                ${body}
            </div>
            <button type="button" class="ss-action-btn is-danger remove-field-btn" data-section-id="${esc(sectionId)}" data-field-id="${fid}" aria-label="Remover campo" title="Remover campo">
                <i class="fas fa-trash text-xs" aria-hidden="true"></i>
            </button>
        </div>`;
};

// --- RENDER: PREVIEW ---
const renderPreview = () => {
    const progress = document.getElementById('preview-progress');
    const stepLabel = document.getElementById('preview-step-label');
    const sectionTitle = document.getElementById('preview-section-title');
    const total = formState.sections.length;

    if (!total) {
        progress.replaceChildren();
        stepLabel.textContent = '';
        sectionTitle.textContent = '';
        previewContainer.innerHTML = `
            <div class="text-center py-10 text-slate-500 dark:text-slate-400">
                <i class="fas fa-wand-magic-sparkles text-2xl opacity-50 mb-3" aria-hidden="true"></i>
                <p class="text-sm text-pretty">A pré-visualização do seu formulário aparecerá aqui.</p>
            </div>`;
        previewNav.classList.add('hidden');
        return;
    }

    currentPreviewSectionIndex = Math.min(currentPreviewSectionIndex, total - 1);
    const section = formState.sections[currentPreviewSectionIndex];
    previewNav.classList.remove('hidden');

    progress.innerHTML = formState.sections.map((_, i) =>
        `<span class="ss-progress-dot ${i === currentPreviewSectionIndex ? 'is-active' : i < currentPreviewSectionIndex ? 'is-done' : ''}"></span>`
    ).join('');
    stepLabel.textContent = `${currentPreviewSectionIndex + 1}/${total}`;
    sectionTitle.textContent = section.title;

    const input = 'ss-preview-input';
    const lbl = 'block text-xs font-semibold text-slate-600 dark:text-slate-300';
    let html = '';

    if (!section.fields.length) {
        html = '<p class="text-sm text-slate-500 dark:text-slate-400 text-center py-6">Esta etapa ainda não tem campos.</p>';
    }

    section.fields.forEach((field) => {
        const pid = `preview-${esc(field.id)}`;
        switch (field.type) {
            case 'title':
                html += `<h2 class="text-2xl font-black font-montserrat tracking-tight text-slate-900 dark:text-white text-balance">${esc(field.text)}</h2>`;
                break;
            case 'subtitle':
                html += `<p class="text-base text-slate-500 dark:text-slate-400 -mt-3 text-pretty">${esc(field.text)}</p>`;
                break;
            case 'address':
                html += `
                    <fieldset disabled>
                        <legend class="text-sm font-bold text-slate-900 dark:text-white mb-3">${esc(field.questionText)}</legend>
                        <div class="grid grid-cols-6 gap-3">
                            ${[['CEP', 2], ['Rua', 4], ['Número', 2], ['Complemento', 4], ['Bairro', 3], ['Cidade', 2], ['UF', 1]].map(([l, span]) =>
                                `<div style="grid-column: span ${span} / span ${span}"><label class="${lbl}" for="${pid}-${l}">${l}</label><input id="${pid}-${l}" type="text" class="${input}"></div>`
                            ).join('')}
                        </div>
                    </fieldset>`;
                break;
            case 'question': {
                const isGroup = field.inputType === 'radio' || field.inputType === 'checkbox';
                html += isGroup
                    ? `<fieldset disabled><legend class="text-sm font-bold text-slate-900 dark:text-white">${esc(field.questionText)}</legend>`
                    : `<div><label class="text-sm font-bold text-slate-900 dark:text-white" for="${pid}">${esc(field.questionText)}</label>`;
                if (field.explanationText) html += `<p class="text-xs text-slate-500 dark:text-slate-400 mt-0.5">${esc(field.explanationText)}</p>`;

                switch (field.inputType) {
                    case 'textarea':
                        html += `<textarea id="${pid}" class="${input}" rows="3" disabled></textarea>`;
                        break;
                    case 'radio':
                    case 'checkbox':
                        html += '<div class="mt-2 grid gap-2">';
                        (field.options || []).forEach((opt, i) => {
                            html += `<label class="flex items-center gap-3 px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-white/10 text-sm text-slate-700 dark:text-slate-200">
                                <input type="${field.inputType}" name="${pid}" id="${pid}-${i}" class="accent-slate-900 dark:accent-white" disabled>${esc(opt.display)}</label>`;
                        });
                        if (!(field.options || []).length) html += '<p class="text-xs italic text-slate-400">Sem opções cadastradas.</p>';
                        html += '</div>';
                        break;
                    case 'select':
                        html += `<select id="${pid}" class="${input}" disabled><option>Selecione uma opção</option>${(field.options || []).map((o) => `<option>${esc(o.display)}</option>`).join('')}</select>`;
                        break;
                    case 'rg':
                        html += `<input id="${pid}" type="text" class="${input}" placeholder="ex: 12.345.678-9 SSP/SC" disabled>`;
                        break;
                    case 'cpf_cnpj':
                        html += `<input id="${pid}" type="text" class="${input}" placeholder="000.000.000-00" disabled>`;
                        break;
                    default:
                        html += `<input id="${pid}" type="${esc(field.inputType || 'text')}" class="${input}" disabled>`;
                }
                html += isGroup ? '</fieldset>' : '</div>';
                break;
            }
        }
    });

    previewContainer.innerHTML = html;
    previewBackBtn.disabled = currentPreviewSectionIndex === 0;
    previewNextBtn.disabled = currentPreviewSectionIndex >= total - 1;
};

const schedulePreview = () => {
    clearTimeout(previewTimer);
    previewTimer = setTimeout(() => { renderPreview(); renderBuilderStats(); }, 200);
};

// --- CONTRACT ---
function setContractOpen(open) {
    contractEditorContainer.classList.toggle('hidden', !open);
    developContractBtn.setAttribute('aria-expanded', String(open));
    document.getElementById('contract-chevron').classList.toggle('rotate-180', open);
}

function updateContractStatus() {
    const status = document.getElementById('contract-status');
    if (!quill) return;
    const words = quill.getText().trim().split(/\s+/).filter(Boolean).length;
    status.textContent = words
        ? `${plural(words, 'palavra', 'palavras')} no modelo`
        : 'Escreva o contrato e insira as tags das respostas.';
}

// --- EVENT LISTENERS ---
const setupEventListeners = () => {
    addSectionBtn.addEventListener('click', addSection);
    document.getElementById('builder-back-link').addEventListener('click', confirmLeaveBuilder);
    developContractBtn.addEventListener('click', () => {
        setContractOpen(contractEditorContainer.classList.contains('hidden'));
    });
    syncTagsBtn.addEventListener('click', openTagsModal);
    closeTagsModalBtn.addEventListener('click', () => tagsModal.close());
    if (!('closedBy' in HTMLDialogElement.prototype)) {
        tagsModal.addEventListener('click', (e) => { if (e.target === tagsModal) tagsModal.close(); });
    }
    tagSearchInput.addEventListener('input', filterTags);
    formNameInput.addEventListener('input', (e) => {
        formState.name = e.target.value;
        builderTitle.textContent = e.target.value.trim() || (formState.id ? 'Sem nome' : 'Criar Novo Formulário');
    });

    previewBackBtn.addEventListener('click', () => {
        if (currentPreviewSectionIndex > 0) { currentPreviewSectionIndex--; renderPreview(); }
    });
    previewNextBtn.addEventListener('click', () => {
        if (currentPreviewSectionIndex < formState.sections.length - 1) { currentPreviewSectionIndex++; renderPreview(); }
    });

    document.addEventListener('keydown', (e) => {
        if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 's' && !builderView.classList.contains('hidden')) {
            e.preventDefault();
            saveForm();
        }
    });

    sectionsContainer.addEventListener('click', async (e) => {
        const fieldItem = e.target.closest('.field-item');
        const sectionIdOf = () => fieldItem.closest('.fields-container').dataset.sectionId;

        const removeSectionBtn = e.target.closest('.remove-section-btn');
        if (removeSectionBtn) {
            if (await showConfirmationModal('Tem certeza que deseja remover esta etapa e todos os seus campos?', 'Remover')) {
                removeSection(removeSectionBtn.dataset.sectionId);
            }
            return;
        }
        const previewBtn = e.target.closest('.preview-section-btn');
        if (previewBtn) { currentPreviewSectionIndex = Number(previewBtn.dataset.index); renderPreview(); return; }

        const addBtn = e.target.closest('.add-field-btn');
        if (addBtn) { addField(addBtn.dataset.sectionId, addBtn.dataset.type); return; }

        const removeFieldBtn = e.target.closest('.remove-field-btn');
        if (removeFieldBtn) { removeField(removeFieldBtn.dataset.sectionId, removeFieldBtn.dataset.fieldId); return; }

        if (e.target.closest('.add-option-btn')) { addOption(sectionIdOf(), fieldItem.dataset.id); return; }

        const removeOptBtn = e.target.closest('.remove-option-btn');
        if (removeOptBtn) removeOption(sectionIdOf(), fieldItem.dataset.id, parseInt(removeOptBtn.dataset.index, 10));
    });

    // Focusing a field in another section syncs the preview to that step.
    sectionsContainer.addEventListener('focusin', (e) => {
        const sectionEl = e.target.closest('.section-item');
        if (!sectionEl) return;
        const idx = formState.sections.findIndex((s) => s.id === sectionEl.dataset.id);
        if (idx !== -1 && idx !== currentPreviewSectionIndex) {
            currentPreviewSectionIndex = idx;
            renderPreview();
        }
    });

    const handleFieldEdit = (e) => {
        const target = e.target;
        if (target.matches('.section-title-input')) {
            const section = findSection(target.dataset.sectionId);
            if (section) section.title = target.value;
            schedulePreview();
            return;
        }

        const fieldItem = target.closest('.field-item');
        if (!fieldItem) return;
        const field = findField(target.closest('.fields-container').dataset.sectionId, fieldItem.dataset.id);
        if (!field) return;

        if (target.matches('.field-title-text, .field-subtitle-text')) field.text = target.value;
        if (target.matches('.field-question-text')) field.questionText = target.value;
        if (target.matches('.field-explanation-text')) field.explanationText = target.value;
        if (target.matches('.field-tag-input')) field.tag = target.value;
        if (target.matches('.option-input')) field.options[parseInt(target.dataset.index, 10)].display = target.value;
        if (target.matches('.option-value-input')) field.options[parseInt(target.dataset.index, 10)].value = target.value;
        if (target.matches('.field-type-select')) {
            field.inputType = target.value;
            if (!OPTION_TYPES.includes(target.value)) delete field.options;
            else if (!field.options) field.options = [];
            renderBuilder();
            sectionsContainer.querySelector(`.field-item[data-id="${CSS.escape(field.id)}"] .field-type-select`)?.focus();
            return;
        }
        schedulePreview();
    };

    sectionsContainer.addEventListener('input', handleFieldEdit);
    sectionsContainer.addEventListener('change', (e) => { if (e.target.matches('.field-type-select')) handleFieldEdit(e); });

    window.addEventListener('beforeunload', (e) => {
        if (!builderView.classList.contains('hidden') && snapshotState() !== savedSnapshot) e.preventDefault();
    });
};

// --- DRAG AND DROP ---
const initSortable = () => {
    sortables.forEach((s) => s.destroy());
    sortables = [];

    sortables.push(new Sortable(sectionsContainer, {
        animation: 150,
        handle: '.section-handle',
        draggable: '.section-item',
        ghostClass: 'sortable-ghost',
        chosenClass: 'sortable-chosen',
        onEnd: (evt) => {
            if (evt.oldIndex === evt.newIndex) return;
            const [moved] = formState.sections.splice(evt.oldIndex, 1);
            formState.sections.splice(evt.newIndex, 0, moved);
            currentPreviewSectionIndex = evt.newIndex;
            renderBuilder();
        },
    }));

    sectionsContainer.querySelectorAll('.fields-container').forEach((container) => {
        sortables.push(new Sortable(container, {
            group: 'form-fields',
            animation: 150,
            handle: '.field-handle',
            draggable: '.field-item',
            ghostClass: 'sortable-ghost',
            chosenClass: 'sortable-chosen',
            onEnd: (evt) => {
                const fromSection = findSection(evt.from.dataset.sectionId);
                const toSection = findSection(evt.to.dataset.sectionId);
                if (!fromSection || !toSection) return;
                if (fromSection === toSection && evt.oldIndex === evt.newIndex) return;
                const [moved] = fromSection.fields.splice(evt.oldIndex, 1);
                toSection.fields.splice(evt.newIndex, 0, moved);
                renderBuilder();
            },
        }));
    });
};

// --- TAGS DIALOG ---
const openTagsModal = () => {
    const allTags = [];
    formState.sections.flatMap((s) => s.fields).forEach((f) => {
        const cleanTag = f.tag?.trim();
        if (!cleanTag) return;
        if (f.type === 'question') {
            allTags.push({ tag: cleanTag, label: f.questionText });
        } else if (f.type === 'address') {
            const base = cleanTag.replace(/##/g, '');
            ['cep', 'rua', 'numero', 'complemento', 'bairro', 'cidade', 'estado'].forEach((part) => {
                allTags.push({ tag: `##${base}-${part}##`, label: `${f.questionText} · ${part}` });
            });
        }
    });
    const unique = allTags.filter((t, i, self) => self.findIndex((x) => x.tag === t.tag) === i);

    tagSearchInput.value = '';
    tagsList.replaceChildren();
    if (!unique.length) {
        tagsList.innerHTML = `<div class="ss-empty-state !py-8 gap-2 text-xs"><i class="fas fa-tags text-lg opacity-50" aria-hidden="true"></i>Nenhuma tag definida. Preencha o campo "Tag do contrato" nas perguntas.</div>`;
    } else {
        unique.forEach(({ tag, label }) => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'tag-option w-full text-left px-3.5 py-2.5 rounded-xl border border-transparent hover:border-slate-200 dark:hover:border-white/10 hover:bg-slate-50 dark:hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-blue-500 transition-colors';
            btn.dataset.search = `${tag} ${label || ''}`.toLowerCase();
            const code = document.createElement('code');
            code.className = 'block font-mono text-xs font-semibold text-indigo-700 dark:text-indigo-300';
            code.textContent = tag;
            const sub = document.createElement('span');
            sub.className = 'block text-[11px] text-slate-500 dark:text-slate-400 truncate';
            sub.textContent = label || '';
            btn.append(code, sub);
            btn.addEventListener('click', () => {
                const range = quill.getSelection(true);
                quill.insertText(range.index, tag);
                quill.setSelection(range.index + tag.length);
                tagsModal.close();
            });
            tagsList.appendChild(btn);
        });
    }
    tagsModal.showModal();
};

const filterTags = () => {
    const filter = tagSearchInput.value.toLowerCase();
    tagsList.querySelectorAll('.tag-option').forEach((btn) => {
        btn.hidden = !btn.dataset.search.includes(filter);
    });
};

// --- DATA ---
async function saveForm() {
    if (!formState.name.trim()) {
        showNotification('Por favor, dê um nome ao formulário.', 'info');
        formNameInput.focus();
        return;
    }
    const saveBtn = document.getElementById('headerSaveBtn');
    if (saveBtn) { saveBtn.disabled = true; saveBtn.setAttribute('aria-busy', 'true'); }
    try {
        formState.contractTemplate = quill.root.innerHTML;
        const formData = {
            name: formState.name.trim(),
            sections: formState.sections,
            contractTemplate: formState.contractTemplate,
            updatedAt: serverTimestamp(),
        };
        if (formState.id) {
            await setDoc(doc(formsCollection(), formState.id), formData, { merge: true });
            showNotification('Formulário atualizado com sucesso!');
        } else {
            formData.createdAt = serverTimestamp();
            const ref = await addDoc(formsCollection(), formData);
            formState.id = ref.id;
            showNotification('Formulário salvo com sucesso!');
        }
        savedSnapshot = snapshotState();
        showList();
        loadForms();
    } catch (error) {
        console.error('Erro ao salvar formulário: ', error);
        showNotification('Ocorreu um erro ao salvar o formulário.', 'error');
    } finally {
        if (saveBtn) { saveBtn.disabled = false; saveBtn.removeAttribute('aria-busy'); }
    }
}

async function editForm(formId) {
    try {
        const snap = await getDoc(doc(formsCollection(), formId));
        if (!snap.exists()) {
            showNotification('Formulário não encontrado.', 'error');
            return;
        }
        const data = snap.data();
        formState = {
            id: formId,
            name: data.name || '',
            sections: data.sections || [],
            contractTemplate: data.contractTemplate || '',
        };
        currentPreviewSectionIndex = 0;
        builderTitle.textContent = data.name || 'Sem nome';
        if (quill) {
            quill.setContents([]);
            quill.clipboard.dangerouslyPasteHTML(formState.contractTemplate);
        }
        setContractOpen(false);
        updateContractStatus();
        renderBuilder();
        savedSnapshot = snapshotState();
        showBuilder();
    } catch (error) {
        console.error('Erro ao carregar formulário para edição:', error);
        showNotification('Não foi possível carregar o formulário para edição.', 'error');
    }
}

async function duplicateForm(formId) {
    try {
        const snap = await getDoc(doc(formsCollection(), formId));
        if (!snap.exists()) return;
        const data = snap.data();
        await addDoc(formsCollection(), {
            name: `${data.name || 'Formulário'} (cópia)`,
            sections: data.sections || [],
            contractTemplate: data.contractTemplate || '',
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
        });
        showNotification('Formulário duplicado!');
        loadForms();
    } catch (error) {
        console.error('Erro ao duplicar formulário:', error);
        showNotification('Não foi possível duplicar o formulário.', 'error');
    }
}

async function deleteForm(formId, formName) {
    if (!(await showConfirmationModal(`Tem certeza que deseja excluir o formulário "${formName}"?`, 'Excluir'))) return;
    try {
        await deleteDoc(doc(formsCollection(), formId));
        showNotification('Formulário excluído com sucesso!');
        loadForms();
    } catch (error) {
        console.error('Erro ao excluir formulário:', error);
        showNotification('Ocorreu um erro ao excluir o formulário.', 'error');
    }
}

function updateListKpis() {
    document.getElementById('kpi-forms').textContent = String(allForms.length);
    document.getElementById('kpi-contracts').textContent = String(allForms.filter((f) => hasContract(f.contractTemplate)).length);
    document.getElementById('kpi-fields').textContent = String(allForms.reduce((acc, f) => acc + countFields(f.sections), 0));
}

function renderFormsList() {
    const formsList = document.getElementById('forms-list');
    const countEl = document.getElementById('forms-visible-count');
    const term = document.getElementById('forms-search').value.trim().toLowerCase();
    const visible = allForms.filter((f) => !term || (f.name || '').toLowerCase().includes(term));

    countEl.textContent = visible.length === allForms.length
        ? plural(allForms.length, 'formulário', 'formulários')
        : `${visible.length} de ${allForms.length} formulários`;

    formsList.replaceChildren();

    if (!visible.length) {
        formsList.innerHTML = `
            <div class="md:col-span-2 2xl:col-span-3 ss-empty-state !py-14 gap-2">
                <i class="fas ${allForms.length ? 'fa-magnifying-glass' : 'fa-file-circle-plus'} text-2xl opacity-50" aria-hidden="true"></i>
                <p class="font-semibold text-sm text-slate-700 dark:text-slate-200">${allForms.length ? 'Nenhum formulário encontrado' : 'Nenhum formulário criado ainda'}</p>
                <p class="text-xs">${allForms.length ? 'Tente outro termo de busca.' : 'Clique em "Novo Formulário" para criar o primeiro.'}</p>
            </div>`;
        return;
    }

    visible.forEach((form) => {
        const fields = countFields(form.sections);
        const steps = form.sections?.length || 0;
        const contract = hasContract(form.contractTemplate);
        const updated = formatDate(form.updatedAt) || formatDate(form.createdAt);

        const card = document.createElement('article');
        card.className = 'premium-card ss-form-card';
        card.innerHTML = `
            <div class="flex items-start gap-3.5">
                <span class="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 ${contract ? 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-300' : 'bg-slate-100 dark:bg-white/10 text-slate-700 dark:text-slate-200'}">
                    <i class="fas ${contract ? 'fa-file-contract' : 'fa-file-lines'}" aria-hidden="true"></i>
                </span>
                <div class="min-w-0 flex-1">
                    <h3 class="text-[15px] font-bold leading-snug text-slate-900 dark:text-white text-balance">
                        <button type="button" class="ss-card-link edit-btn text-left">${esc(form.name || 'Sem nome')}</button>
                    </h3>
                    ${updated ? `<p class="text-[11px] text-slate-500 dark:text-slate-400 mt-1">Atualizado em ${esc(updated)}</p>` : ''}
                </div>
            </div>
            <div class="flex flex-wrap gap-1.5 mt-auto">
                <span class="ss-meta-chip"><i class="fas fa-layer-group text-[10px]" aria-hidden="true"></i>${plural(steps, 'etapa', 'etapas')}</span>
                <span class="ss-meta-chip"><i class="fas fa-list-check text-[10px]" aria-hidden="true"></i>${plural(fields, 'campo', 'campos')}</span>
                ${contract ? '<span class="ss-meta-chip !text-indigo-700 dark:!text-indigo-300 !bg-indigo-500/10 !border-indigo-500/20"><i class="fas fa-check text-[10px]" aria-hidden="true"></i>Contrato</span>' : ''}
            </div>
            <div class="ss-card-actions flex items-center justify-end gap-1 pt-3 border-t border-slate-200/70 dark:border-white/10">
                <button type="button" class="ss-action-btn duplicate-btn" aria-label="Duplicar ${esc(form.name)}" title="Duplicar"><i class="fas fa-copy text-xs" aria-hidden="true"></i></button>
                <button type="button" class="ss-action-btn is-danger delete-btn" aria-label="Excluir ${esc(form.name)}" title="Excluir"><i class="fas fa-trash text-xs" aria-hidden="true"></i></button>
                <button type="button" class="btn-branded-black !py-1.5 !px-3.5 !text-[10px] ms-1 edit-btn-secondary">Editar <i class="fas fa-arrow-right text-[9px]" aria-hidden="true"></i></button>
            </div>`;
        card.querySelector('.edit-btn').addEventListener('click', () => editForm(form.id));
        card.querySelector('.edit-btn-secondary').addEventListener('click', () => editForm(form.id));
        card.querySelector('.duplicate-btn').addEventListener('click', () => duplicateForm(form.id));
        card.querySelector('.delete-btn').addEventListener('click', () => deleteForm(form.id, form.name));
        formsList.appendChild(card);
    });
}

async function loadForms() {
    try {
        const snapshot = await getDocs(query(formsCollection(), orderBy('createdAt', 'desc')));
        allForms = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
    } catch (error) {
        console.error('Erro ao carregar formulários: ', error);
        allForms = [];
        document.getElementById('forms-list').innerHTML = '<div class="md:col-span-2 2xl:col-span-3 ss-empty-state !py-10 text-red-600 dark:text-red-400 text-sm">Erro ao carregar os formulários.</div>';
        document.getElementById('forms-visible-count').textContent = 'Erro ao carregar';
        return;
    }
    updateListKpis();
    renderFormsList();
}

// --- INIT ---
function pageInit() {
    setupUIListeners();
    listView = document.getElementById('form-list-view');
    builderView = document.getElementById('form-builder-view');
    formNameInput = document.getElementById('formName');
    sectionsContainer = document.getElementById('sections-container');
    addSectionBtn = document.getElementById('addSectionBtn');
    previewContainer = document.getElementById('form-preview-container');
    previewNav = document.getElementById('preview-navigation');
    previewBackBtn = document.getElementById('preview-back-btn');
    previewNextBtn = document.getElementById('preview-next-btn');
    builderTitle = document.getElementById('builder-title');
    headerActionsContainer = document.getElementById('header-actions-container');
    developContractBtn = document.getElementById('developContractBtn');
    contractEditorContainer = document.getElementById('contract-editor-container');
    syncTagsBtn = document.getElementById('syncTagsBtn');
    tagsModal = document.getElementById('tags-modal');
    closeTagsModalBtn = document.getElementById('close-tags-modal-btn');
    tagSearchInput = document.getElementById('tag-search-input');
    tagsList = document.getElementById('tags-list');

    quill = new Quill('#quill-editor', {
        theme: 'snow',
        placeholder: 'Escreva o contrato aqui. Use "Inserir Tag" para incluir respostas do formulário...',
        modules: {
            toolbar: [
                [{ header: [1, 2, 3, false] }],
                ['bold', 'italic', 'underline'],
                [{ list: 'ordered' }, { list: 'bullet' }],
                [{ align: [] }],
                ['clean'],
            ],
        },
    });
    quill.on('text-change', updateContractStatus);

    document.getElementById('forms-search').addEventListener('input', renderFormsList);

    showList();
    setupEventListeners();
    loadForms();
}

onAuthStateChanged(auth, (user) => {
    if (user && sessionStorage.getItem('isLoggedIn') === 'true') {
        loadComponents(pageInit);
    } else {
        window.location.href = 'login.html';
    }
});
