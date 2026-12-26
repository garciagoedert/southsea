import { findUser } from './auth.js';
import { auth } from './firebase-config.js';
import {
    signInWithCustomToken,
    signInWithEmailAndPassword,
    createUserWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/11.6.1/firebase-auth.js";

async function ensureFirebaseAuthSession(email, password) {
    try {
        const res = await fetch('/api/auth-sync', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        });
        if (res.ok) {
            const data = await res.json();
            if (data.token) {
                await signInWithCustomToken(auth, data.token);
                sessionStorage.removeItem('fbAuthError');
                return;
            }
        }
    } catch (syncErr) {
        console.warn('Fallback após falha em /api/auth-sync:', syncErr);
    }

    try {
        await signInWithEmailAndPassword(auth, email, password);
        sessionStorage.removeItem('fbAuthError');
    } catch (err) {
        if (err && (err.code === 'auth/user-not-found' || err.code === 'auth/invalid-credential')) {
            try {
                await createUserWithEmailAndPassword(auth, email, password);
                sessionStorage.removeItem('fbAuthError');
            } catch (createErr) {
                const code = createErr?.code || String(createErr);
                sessionStorage.setItem('fbAuthError', code);
                console.warn('Não foi possível criar sessão no Firebase Auth:', code);
            }
        } else {
            const code = err?.code || String(err);
            sessionStorage.setItem('fbAuthError', code);
            console.warn('Falha ao sincronizar Firebase Auth:', code);
        }
    }
}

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
    const toggleBtn = document.getElementById('login-theme-toggle');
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

function setupPasswordToggle() {
    const toggleBtn = document.getElementById('toggle-password-visibility');
    const passwordInput = document.getElementById('password');
    if (!toggleBtn || !passwordInput) return;

    toggleBtn.addEventListener('click', () => {
        const isMasked = passwordInput.type === 'password';
        passwordInput.type = isMasked ? 'text' : 'password';
        toggleBtn.setAttribute('aria-pressed', String(isMasked));
        toggleBtn.setAttribute('aria-label', isMasked ? 'Ocultar senha' : 'Mostrar senha');
        const icon = toggleBtn.querySelector('i');
        if (icon) {
            icon.classList.toggle('fa-eye', !isMasked);
            icon.classList.toggle('fa-eye-slash', isMasked);
        }
    });
}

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
}

async function handleLogin(e) {
    e.preventDefault();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    const errorEl = document.getElementById('login-error');
    const submitBtn = document.getElementById('login-submit-btn');
    const defaultBtnHtml = submitBtn ? submitBtn.innerHTML : '';

    if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="fas fa-circle-notch fa-spin text-xs" aria-hidden="true"></i><span>Autenticando...</span>';
    }

    try {
        const foundUser = await findUser(email, password);

        if (foundUser) {
            await ensureFirebaseAuthSession(email, password);
            sessionStorage.setItem('isLoggedIn', 'true');
            sessionStorage.setItem('currentUser', JSON.stringify(foundUser));
            sessionStorage.setItem('userName', foundUser.name);
            sessionStorage.setItem('userRole', foundUser.role);
            errorEl.classList.add('hidden');
            if (foundUser.role === 'producao') {
                window.location.href = 'producao.html';
            } else {
                window.location.href = 'index.html';
            }
        } else {
            errorEl.textContent = 'Email ou senha inválidos.';
            errorEl.classList.remove('hidden');
        }
    } catch (error) {
        console.error('Erro ao autenticar:', error);
        errorEl.textContent = 'Não foi possível conectar. Tente novamente.';
        errorEl.classList.remove('hidden');
    } finally {
        if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.innerHTML = defaultBtnHtml;
        }
    }
}

document.addEventListener('DOMContentLoaded', () => {
    setupThemeToggle();
    setupPasswordToggle();
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        setupAfterInteractionValidation(loginForm);
        loginForm.addEventListener('submit', handleLogin);
    }
});
