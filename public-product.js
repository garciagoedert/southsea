import { db, appId } from './intranet/firebase-config.js';
import { doc, getDoc } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-firestore.js";

const COLOR_SCHEME_KEY = 'color-scheme';

function getSystemScheme() {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function getStoredScheme() {
    try {
        const value = localStorage.getItem(COLOR_SCHEME_KEY);
        return value === 'dark' || value === 'light' ? value : null;
    } catch (_) {
        return null;
    }
}

function applyColorScheme(theme) {
    const meta = document.querySelector('meta[name="color-scheme"]');
    const explicit = theme === 'dark' || theme === 'light' ? theme : null;
    if (meta) meta.content = explicit || 'light dark';

    const effective = explicit || getSystemScheme();
    document.documentElement.classList.toggle('dark', effective === 'dark');
    document.documentElement.classList.toggle('light', effective === 'light');
}

function setupThemeToggle() {
    const toggleBtn = document.getElementById('checkout-theme-toggle');
    if (toggleBtn) {
        toggleBtn.addEventListener('click', () => {
            const current = getStoredScheme() || getSystemScheme();
            const target = current === 'dark' ? 'light' : 'dark';
            const system = getSystemScheme();
            try {
                if (target !== system) {
                    localStorage.setItem(COLOR_SCHEME_KEY, target);
                } else {
                    localStorage.removeItem(COLOR_SCHEME_KEY);
                }
            } catch (_) {}
            applyColorScheme(target !== system ? target : 'system');
        });
    }

    window.addEventListener('storage', (event) => {
        if (event.key === COLOR_SCHEME_KEY) {
            applyColorScheme(getStoredScheme() || 'system');
        }
    });

    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
        if (!getStoredScheme()) applyColorScheme('system');
    });
}

function showError(msg) {
    document.getElementById('loading').classList.add('hidden');
    document.getElementById('product-card').classList.add('hidden');
    document.getElementById('error-container').classList.remove('hidden');
    document.getElementById('error-message').textContent = msg;
}

document.addEventListener('DOMContentLoaded', async () => {
    setupThemeToggle();

    const params = new URLSearchParams(window.location.search);
    const productId = params.get('id');

    if (!productId) {
        showError("ID do produto inválido na URL.");
        return;
    }

    try {
        const productRef = doc(db, 'artifacts', appId, 'public', 'data', 'store_products', productId);
        const productSnap = await getDoc(productRef);

        if (!productSnap.exists()) {
            showError("Desculpe, este produto não foi encontrado ou não está mais disponível.");
            return;
        }

        const data = productSnap.data();

        if (!data.mp_init_point) {
            showError("O link de pagamento deste produto ainda não está disponível.");
            return;
        }

        const productName = data.name || 'Produto South Sea';
        const productDesc = (data.description || '').trim();
        const priceBRL = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(Number(data.price) || 0);

        document.title = `${productName} — South Sea Store`;

        document.getElementById('product-title').textContent = productName;
        const showcaseTitle = document.getElementById('showcase-product-title');
        if (showcaseTitle) showcaseTitle.textContent = productName;

        const descEl = document.getElementById('product-desc');
        if (productDesc) {
            descEl.textContent = productDesc;
            descEl.classList.remove('hidden');
            const showcaseDesc = document.getElementById('showcase-product-desc');
            if (showcaseDesc) showcaseDesc.textContent = productDesc;
        } else {
            descEl.classList.add('hidden');
        }

        document.getElementById('product-price').textContent = priceBRL;
        document.getElementById('checkout-btn').href = data.mp_init_point;

        document.getElementById('loading').classList.add('hidden');
        document.getElementById('product-card').classList.remove('hidden');
    } catch (error) {
        console.error('Error fetching product:', error);
        showError("Ocorreu um erro ao carregar as informações do produto.");
    }
});
