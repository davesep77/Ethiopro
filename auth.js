'use strict';
/* ============================================================
   AUTH.JS — EthioPro authentication (localStorage-based)
   No backend required — all data stays on the user's device.
   ============================================================ */

const EP_KEY = 'ethiopro_users';
const EP_SESSION = 'ethiopro_session';

/* ── HELPERS ─────────────────────────────────────────────── */
function _getUsers() {
    try { return JSON.parse(localStorage.getItem(EP_KEY) || '[]'); }
    catch { return []; }
}
function _saveUsers(users) {
    localStorage.setItem(EP_KEY, JSON.stringify(users));
}
function _hash(str) {
    // Simple non-crypto hash (demo only — use bcrypt in production!)
    let h = 5381;
    for (let i = 0; i < str.length; i++) h = ((h << 5) + h) ^ str.charCodeAt(i);
    return (h >>> 0).toString(16);
}

/* ── PUBLIC API ──────────────────────────────────────────── */

/**
 * Register a new user.
 * @returns {{ ok: boolean, message: string, user?: object }}
 */
function epSignUp(name, email, password) {
    if (!name || !email || !password) return { ok: false, message: 'All fields are required.' };
    if (password.length < 6) return { ok: false, message: 'Password must be at least 6 characters.' };
    const users = _getUsers();
    if (users.find(u => u.email.toLowerCase() === email.toLowerCase()))
        return { ok: false, message: 'An account with this email already exists. Try signing in.' };
    const user = {
        id: Date.now().toString(36),
        name: name.trim(),
        email: email.toLowerCase().trim(),
        hash: _hash(password),
        avatar: name.trim()[0].toUpperCase(),
        joined: new Date().toISOString(),
    };
    users.push(user);
    _saveUsers(users);
    _createSession(user, true);
    return { ok: true, user };
}

/**
 * Sign in an existing user.
 * @returns {{ ok: boolean, message: string, user?: object }}
 */
function epSignIn(email, password, remember = false) {
    if (!email || !password) return { ok: false, message: 'Email and password are required.' };
    const users = _getUsers();
    const user = users.find(u => u.email === email.toLowerCase().trim());
    if (!user) return { ok: false, message: 'No account found with that email. Please sign up.' };
    if (user.hash !== _hash(password)) return { ok: false, message: 'Incorrect password. Please try again.' };
    _createSession(user, remember);
    return { ok: true, user };
}

/**
 * Get the currently signed-in user, or null.
 */
function epGetUser() {
    try {
        const raw = sessionStorage.getItem(EP_SESSION) || localStorage.getItem(EP_SESSION);
        if (!raw) return null;
        const sess = JSON.parse(raw);
        if (sess.expires && Date.now() > sess.expires) {
            epLogout(); return null;
        }
        return sess.user || null;
    } catch { return null; }
}

/**
 * Sign out the current user.
 */
function epLogout() {
    sessionStorage.removeItem(EP_SESSION);
    localStorage.removeItem(EP_SESSION);
    window.location.href = 'home.html';
}

/* ── PRIVATE ─────────────────────────────────────────────── */
function _createSession(user, persistent) {
    const safe = { id: user.id, name: user.name, email: user.email, avatar: user.avatar, joined: user.joined };
    const sess = { user: safe, expires: persistent ? Date.now() + 30 * 24 * 60 * 60 * 1000 : null };
    const raw = JSON.stringify(sess);
    if (persistent) localStorage.setItem(EP_SESSION, raw);
    sessionStorage.setItem(EP_SESSION, raw);
}

/* ── NAVBAR INJECTION ────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
    const user = epGetUser();

    // EthioPro navbar user area (home.html)
    const guestArea = document.getElementById('ep-guest-area');
    const userArea = document.getElementById('ep-user-area');
    const av = document.getElementById('ep-av');
    const uname = document.getElementById('ep-uname');

    if (guestArea && userArea) {
        if (user) {
            guestArea.style.display = 'none';
            userArea.style.display = 'flex';
            if (av) av.textContent = user.avatar;
            if (uname) uname.textContent = user.name.split(' ')[0];
        } else {
            guestArea.style.display = 'flex';
            userArea.style.display = 'none';
        }
    }

    // Academy navbar (inject into academy pages)
    const mainNav = document.getElementById('main-nav');
    if (mainNav && !mainNav.innerHTML.trim()) {
        // Handled by academy.js — nothing to do
    }

    // Update hero CTA if logged in (home.html)
    const heroCtaMain = document.querySelector('.hero-cta-main');
    if (heroCtaMain && user) {
        heroCtaMain.href = 'index.html';
        heroCtaMain.textContent = '🚀 Continue Learning →';
    }
});
