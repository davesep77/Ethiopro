'use strict';
/* ============================================================
   ACADEMY.JS — Shared interactive JS for all CSS Academy pages
   ============================================================ */

/* ── NAVBAR HTML ──────────────────────────────────────────── */
const NAV_HTML = `
<div class="nav-inner">
  <a href="home.html" class="nav-brand">🎓 EthioPro Academy</a>
  <button class="nav-ham" id="nav-ham">☰</button>
  <ul class="nav-menu" id="nav-menu">
    <li><a href="home.html">🏠 Home</a></li>
    <li><a href="index.html" class="lnk-anim">🎨 Animations</a></li>
    <li class="drop-item">
      <button class="drop-btn lnk-css">🎨 CSS ▾</button>
      <ul class="drop-menu">
        <li style="padding:4px 18px 2px;font-size:.68rem;color:rgba(255,255,255,.3);font-weight:700;text-transform:uppercase;letter-spacing:1px">CSS Learning Path</li>
        <li><a href="level1.html">🟢 L1: CSS Basics</a></li>
        <li><a href="level2.html">🟡 L2: Layout</a></li>
        <li><a href="level3.html">🟠 L3: Modern Layout</a></li>
        <li><a href="level4.html">🔵 L4: Advanced CSS</a></li>
        <li><a href="level5.html">🟣 L5: Expert CSS</a></li>
      </ul>
    </li>
    <li class="drop-item">
      <button class="drop-btn lnk-html">🔶 HTML ▾</button>
      <ul class="drop-menu">
        <li style="padding:4px 18px 2px;font-size:.68rem;color:rgba(255,255,255,.3);font-weight:700;text-transform:uppercase;letter-spacing:1px">HTML Learning Path</li>
        <li><a href="html_level1.html">🔴 L1: HTML Basics</a></li>
        <li><a href="html_level2.html">🟠 L2: Forms & Input</a></li>
        <li><a href="html_level3.html">🟡 L3: Semantic HTML</a></li>
        <li><a href="html_level4.html">🔵 L4: Multimedia</a></li>
        <li><a href="html_level5.html">🟣 L5: Expert HTML</a></li>
      </ul>
    </li>
    <li class="drop-item">
      <button class="drop-btn lnk-js">🟡 JS ▾</button>
      <ul class="drop-menu">
        <li style="padding:4px 18px 2px;font-size:.68rem;color:rgba(255,255,255,.3);font-weight:700;text-transform:uppercase;letter-spacing:1px">JavaScript Learning Path</li>
        <li><a href="js_level1.html">🟢 L1: JS Basics</a></li>
        <li><a href="js_level2.html">🟡 L2: Functions &amp; Flow</a></li>
        <li><a href="js_level3.html">🔵 L3: Arrays &amp; Objects</a></li>
        <li><a href="js_level4.html">🟣 L4: DOM &amp; Events</a></li>
        <li><a href="js_level5.html">🔴 L5: Advanced JS</a></li>
      </ul>
    </li>
  </ul>
</div>`;

/* ── NAVBAR INIT ──────────────────────────────────────────── */
function initNav() {
    const nav = document.getElementById('main-nav');
    if (!nav) return;
    nav.innerHTML = NAV_HTML;

    // Active state
    const page = location.pathname.split('/').pop() || 'index.html';
    const cssPgs = ['level1.html', 'level2.html', 'level3.html', 'level4.html', 'level5.html'];
    const htmlPgs = ['html_level1.html', 'html_level2.html', 'html_level3.html', 'html_level4.html', 'html_level5.html'];
    const jsPgs = ['js_level1.html', 'js_level2.html', 'js_level3.html', 'js_level4.html', 'js_level5.html'];
    if (cssPgs.includes(page)) {
        nav.querySelector('.lnk-css')?.closest('li')?.classList.add('active');
    } else if (htmlPgs.includes(page)) {
        nav.querySelector('.lnk-html')?.closest('li')?.classList.add('active');
    } else if (jsPgs.includes(page)) {
        nav.querySelector('.lnk-js')?.closest('li')?.classList.add('active');
    } else if (page === 'index.html') {
        nav.querySelector('.lnk-anim')?.parentElement?.classList.add('active');
    }

    // Mobile hamburger
    const ham = document.getElementById('nav-ham');
    const menu = document.getElementById('nav-menu');
    ham.addEventListener('click', () => menu.classList.toggle('open'));

    // Mobile dropdowns
    nav.querySelectorAll('.drop-btn').forEach(btn => {
        btn.addEventListener('click', e => {
            const li = btn.closest('.drop-item');
            const isOpen = li.classList.contains('open');
            nav.querySelectorAll('.drop-item.open').forEach(x => x.classList.remove('open'));
            if (!isOpen) li.classList.add('open');
            e.stopPropagation();
        });
    });
    document.addEventListener('click', () => {
        nav.querySelectorAll('.drop-item.open').forEach(x => x.classList.remove('open'));
    });
}

/* ── LEVEL 1 — CSS BASICS ─────────────────────────────────── */

// Selectors demo
const selCodes = {
    element: `p {\n  color: white;\n  background: rgba(52,211,153,.25);\n  border-left: 3px solid #34d399;\n}`,
    class: `.highlight {\n  color: white;\n  background: rgba(96,165,250,.25);\n  border-left: 3px solid #60a5fa;\n}`,
    id: `#unique {\n  color: #fbbf24;\n  background: rgba(251,191,36,.2);\n  border-left: 3px solid #fbbf24;\n}`,
    universal: `* {\n  color: white;\n  background: rgba(244,114,182,.15);\n  /* targets ALL elements */\n}`,
};
window.selectDemo = function (type) {
    const area = document.getElementById('sel-area');
    if (!area) return;
    document.querySelectorAll('#sel-area .sel-p').forEach(p => p.classList.remove('sel-highlighted'));
    if (type === 'element') document.querySelectorAll('#sel-area .sel-p').forEach(p => p.classList.add('sel-highlighted'));
    if (type === 'class') document.querySelectorAll('#sel-area .sel-cls').forEach(p => p.classList.add('sel-highlighted'));
    if (type === 'id') document.getElementById('sel-id')?.classList.add('sel-highlighted');
    if (type === 'universal') document.querySelectorAll('#sel-area *').forEach(p => p.classList.add('sel-highlighted'));
    const code = document.getElementById('sel-code');
    if (code) code.textContent = selCodes[type] || '';
    document.querySelectorAll('[onclick*="selectDemo"] .ac-btn, .tc-ctrl .ac-btn').forEach(b => b.classList.remove('active'));
    event?.target?.classList.add('active');
};

// Colors
window.updateColor = function (hex) {
    const sw = document.getElementById('color-swatch');
    if (!sw) return;
    sw.style.background = hex;
    const r = parseInt(hex.slice(1, 3), 16), g = parseInt(hex.slice(3, 5), 16), b = parseInt(hex.slice(5, 7), 16);
    const h = Math.round(Math.atan2(Math.sqrt(3) * (g - b), 2 * r - g - b) * 180 / Math.PI + 360) % 360;
    const l = (Math.max(r, g, b) + Math.min(r, g, b)) / 2 / 255;
    const s = l === 0 || l === 1 ? 0 : Math.abs((Math.max(r, g, b) / 255 - l) / Math.min(l, 1 - l));
    const set = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
    set('cf-hex', `HEX: ${hex.toUpperCase()}`);
    set('cf-rgb', `RGB: rgb(${r}, ${g}, ${b})`);
    set('cf-hsl', `HSL: hsl(${h}, ${Math.round(s * 100)}%, ${Math.round(l * 100)}%)`);
    const namedColors = { red: '#FF0000', blue: '#0000FF', green: '#008000', white: '#FFFFFF', black: '#000000', purple: '#800080', orange: '#FFA500', pink: '#FFC0CB', yellow: '#FFFF00', gray: '#808080' };
    const named = Object.entries(namedColors).find(([, v]) => v.toLowerCase() === hex.toLowerCase());
    set('cf-named', named ? `Named: ${named[0]}` : 'Named: — not a named color');
};
window.updateColorFormat = function () { };

// Background
window.updateBg = function () {
    const preview = document.getElementById('bg-preview');
    if (!preview) return;
    const c1 = document.getElementById('bg-color')?.value || '#a78bfa';
    const c2 = document.getElementById('bg-color2')?.value || '#f472b6';
    const type = document.getElementById('bg-type')?.value || 'solid';
    const codeEl = document.getElementById('bg-code');
    let bg, css;
    if (type === 'solid') {
        bg = c1;
        css = `.box {\n  background-color: ${c1};\n}`;
    } else if (type === 'gradient-l') {
        bg = `linear-gradient(135deg, ${c1}, ${c2})`;
        css = `.box {\n  background: linear-gradient(\n    135deg,\n    ${c1},\n    ${c2}\n  );\n}`;
    } else if (type === 'gradient-r') {
        bg = `radial-gradient(circle, ${c1}, ${c2})`;
        css = `.box {\n  background: radial-gradient(\n    circle,\n    ${c1},\n    ${c2}\n  );\n}`;
    } else {
        bg = `repeating-linear-gradient(45deg, ${c1} 0px, ${c1} 10px, ${c2} 10px, ${c2} 20px)`;
        css = `.box {\n  background: repeating-linear-gradient(\n    45deg, ${c1} 0px, ${c1} 10px,\n    ${c2} 10px, ${c2} 20px\n  );\n}`;
    }
    preview.style.background = bg;
    if (codeEl) codeEl.textContent = css;
};

// Font
window.updateFont = function () {
    const el = document.getElementById('font-preview');
    if (!el) return;
    const ff = document.getElementById('font-family')?.value;
    const fs = document.getElementById('font-size')?.value;
    const fw = document.getElementById('font-weight')?.value;
    const ta = document.getElementById('text-align')?.value;
    const ls = document.getElementById('letter-spacing')?.value;
    if (ff) el.style.fontFamily = ff;
    if (fs) el.style.fontSize = fs + 'px';
    if (fw) el.style.fontWeight = fw;
    if (ta) el.style.textAlign = ta;
    if (ls) el.style.letterSpacing = ls + 'px';
    const code = document.getElementById('font-code');
    if (code) code.textContent = `.text {\n  font-family: '${ff}';\n  font-size: ${fs}px;\n  font-weight: ${fw};\n  text-align: ${ta};\n  letter-spacing: ${ls}px;\n}`;
};

// Units
window.updateUnits = function (v) {
    const lbl = document.getElementById('parent-fs-val');
    if (lbl) lbl.textContent = v + 'px';
    const emBox = document.getElementById('u-em');
    const remBox = document.getElementById('u-rem');
    if (emBox) { const w = Math.round(6.25 * v); emBox.style.width = w + 'px'; emBox.textContent = `6.25em = ${w}px`; }
    if (remBox) { const w = Math.round(6.25 * 16); remBox.style.width = w + 'px'; remBox.textContent = `6.25rem = ${w}px`; }
};

// Box model
window.updateBoxModel = function () {
    const m = document.getElementById('bm-margin')?.value || 16;
    const p = document.getElementById('bm-padding')?.value || 12;
    const b = document.getElementById('bm-bw')?.value || 4;
    const outer = document.getElementById('bm-outer');
    const border = document.getElementById('bm-border');
    if (outer) outer.style.padding = m + 'px';
    if (border) { border.style.padding = p + 'px'; border.style.borderWidth = b + 'px'; }
    const set = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
    set('bm-mv', m + 'px'); set('bm-pv', p + 'px'); set('bm-bwv', b + 'px');
    const code = document.getElementById('bm-code');
    if (code) code.textContent = `.box {\n  margin: ${m}px;\n  border: ${b}px solid #60a5fa;\n  padding: ${p}px;\n  box-sizing: border-box;\n}`;
};

/* ── LEVEL 2 — LAYOUT ─────────────────────────────────────── */

window.setDisplay = function (val, elOrBtn, btn) {
    const boxes = ['d1', 'd2', 'd3'].map(id => document.getElementById(id)).filter(Boolean);
    if (val === 'none') {
        const box3 = document.getElementById('d3');
        if (box3) { box3.style.display = 'none'; }
        document.getElementById('disp-code').textContent = `.box-3 {\n  display: none;\n  /* removed from layout flow */\n}`;
    } else {
        boxes.forEach(b => { b.style.display = val; b.style.removeProperty('display'); });
        boxes.forEach(b => b.style.display = val);
        if (val === 'flex') boxes.forEach(b => b.style.display = 'flex');
        const code = document.getElementById('disp-code');
        if (code) code.textContent = `.box {\n  display: ${val};\n}`;
        const box3 = document.getElementById('d3');
        if (box3) box3.style.display = val;
    }
    document.querySelectorAll('.tc-ctrl .ac-btn').forEach(b => b.classList.remove('active'));
    if (event?.target) event.target.classList.add('active');
};

window.setPos = function (val, btn) {
    const box = document.getElementById('pos-box');
    const note = document.getElementById('pos-note');
    if (!box) return;
    const notes = {
        static: 'static — normal document flow, top/left have no effect',
        relative: 'relative — offset from normal position, other elements unaffected',
        absolute: 'absolute — removed from flow, positioned to nearest positioned ancestor',
        sticky: 'sticky — stays in flow until threshold, then fixed',
    };
    box.style.position = val;
    box.style.top = val === 'static' ? '' : '0px';
    box.style.left = val === 'static' ? '' : '0px';
    if (note) note.textContent = notes[val] || '';
    const code = document.getElementById('pos-code');
    if (code) code.textContent = `.box {\n  position: ${val};\n  /* ${notes[val]} */\n}`;
    document.querySelectorAll('.tc-ctrl .ac-btn').forEach(b => b.classList.remove('active'));
    if (event?.target) event.target.classList.add('active');
};

window.updatePosOffset = function () {
    const box = document.getElementById('pos-box');
    const t = document.getElementById('pos-top')?.value || 0;
    const l = document.getElementById('pos-left')?.value || 0;
    if (box && box.style.position !== 'static') {
        box.style.top = t + 'px'; box.style.left = l + 'px';
    }
    const set = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
    set('pos-tv', t + 'px'); set('pos-lv', l + 'px');
};

window.setFloat = function (val, btn) {
    const box = document.getElementById('float-box');
    if (box) box.style.float = val;
    const code = document.getElementById('float-code');
    if (code) code.textContent = `.image {\n  float: ${val};\n  margin: 0 12px 8px 0;\n}\n.clear-fix::after {\n  content: "";\n  display: block;\n  clear: both;\n}`;
    document.querySelectorAll('.tc-ctrl .ac-btn').forEach(b => b.classList.remove('active'));
    if (event?.target) event.target.classList.add('active');
};

window.setOverflow = function (val, btn) {
    const box = document.getElementById('overflow-box');
    if (box) box.style.overflow = val;
    const code = document.getElementById('overflow-code');
    if (code) code.textContent = `.container {\n  width: 180px;\n  height: 90px;\n  overflow: ${val};\n}`;
    document.querySelectorAll('.tc-ctrl .ac-btn').forEach(b => b.classList.remove('active'));
    if (event?.target) event.target.classList.add('active');
};

window.updateZindex = function () {
    const ids = ['a', 'b', 'c'];
    ids.forEach(id => {
        const box = document.getElementById(`z${id}`);
        const slider = document.getElementById(`z${id}-z`);
        const val = document.getElementById(`z${id}-v`);
        if (box && slider) { box.style.zIndex = slider.value; box.textContent = `${id.toUpperCase()} (z:${slider.value})`; }
        if (val && slider) val.textContent = slider.value;
    });
};

/* ── LEVEL 3 — MODERN LAYOUT ──────────────────────────────── */

window.updateFlex = function () {
    const demo = document.getElementById('flex-demo');
    if (!demo) return;
    const dir = document.getElementById('flex-dir')?.value || 'row';
    const jc = document.getElementById('flex-jc')?.value || 'flex-start';
    const ai = document.getElementById('flex-ai')?.value || 'stretch';
    const wrap = document.getElementById('flex-wrap')?.value || 'nowrap';
    const gap = document.getElementById('flex-gap')?.value || 8;
    demo.style.flexDirection = dir;
    demo.style.justifyContent = jc;
    demo.style.alignItems = ai;
    demo.style.flexWrap = wrap;
    demo.style.gap = gap + 'px';
    demo.style.minHeight = dir.startsWith('column') ? '200px' : '110px';
    const gv = document.getElementById('flex-gv');
    if (gv) gv.textContent = gap + 'px';
    const status = document.getElementById('flex-status');
    if (status) status.textContent = `flex-direction: ${dir} | justify-content: ${jc} | align-items: ${ai}`;
    const code = document.getElementById('flex-code');
    if (code) code.textContent = `.container {\n  display: flex;\n  flex-direction: ${dir};\n  justify-content: ${jc};\n  align-items: ${ai};\n  flex-wrap: ${wrap};\n  gap: ${gap}px;\n}`;
};

window.updateGrid = function () {
    const demo = document.getElementById('grid-demo');
    if (!demo) return;
    const cols = document.getElementById('grid-cols')?.value || 'repeat(3,1fr)';
    const gap = document.getElementById('grid-gap')?.value || 6;
    const ji = document.getElementById('grid-ji')?.value || 'stretch';
    demo.style.gridTemplateColumns = cols;
    demo.style.gap = gap + 'px';
    demo.style.justifyItems = ji;
    const gv = document.getElementById('grid-gv');
    if (gv) gv.textContent = gap + 'px';
    const status = document.getElementById('grid-status');
    if (status) status.textContent = `grid-template-columns: ${cols}`;
    const code = document.getElementById('grid-code');
    if (code) code.textContent = `.container {\n  display: grid;\n  grid-template-columns: ${cols};\n  gap: ${gap}px;\n  justify-items: ${ji};\n}`;
};

window.setViewport = function (size, btn) {
    const frame = document.getElementById('resp-frame');
    const label = document.getElementById('resp-size-label');
    const rgrid = document.getElementById('resp-grid');
    if (!frame) return;
    const config = {
        mobile: { w: '380px', label: 'Mobile — 375px', dir: 'column', cols: 1 },
        tablet: { w: '580px', label: 'Tablet — 768px', dir: 'row', cols: 2 },
        desktop: { w: '100%', label: 'Desktop — 1280px', dir: 'row', cols: 3 },
    };
    const cfg = config[size] || config.mobile;
    frame.style.maxWidth = cfg.w;
    if (label) label.textContent = cfg.label;
    if (rgrid) {
        rgrid.style.flexDirection = cfg.dir;
        rgrid.style.display = cfg.cols === 3 ? 'grid' : 'flex';
        if (cfg.cols === 3) {
            rgrid.style.gridTemplateColumns = 'repeat(3,1fr)';
            const extra = document.createElement('div');
            extra.style.cssText = 'height:60px;background:rgba(251,146,60,.2);border-radius:6px';
            if (rgrid.children.length < 3) rgrid.appendChild(extra);
        } else {
            rgrid.style.gridTemplateColumns = '';
            while (rgrid.children.length > 2) rgrid.removeChild(rgrid.lastChild);
        }
    }
    document.querySelectorAll('.tc-ctrl .ac-btn').forEach(b => b.classList.remove('active'));
    if (event?.target) event.target.classList.add('active');
};

window.updateMQ = function (v) {
    const fill = document.getElementById('mq-fill');
    const ind = document.getElementById('mq-indicator');
    const wv = document.getElementById('mq-width-val');
    const code = document.getElementById('mq-code');
    if (wv) wv.textContent = v + 'px';
    const pct = ((v - 320) / (1280 - 320) * 100).toFixed(1);
    if (fill) fill.style.width = pct + '%';
    const w = parseInt(v);
    let label, color, css;
    if (w < 480) {
        label = '📱 Mobile: < 480px'; color = 'rgba(52,211,153,.2)'; const lc = '#34d399';
        css = `/* Mobile: < 480px */\n@media (max-width: 479px) {\n  .nav { flex-direction: column; }\n  .grid { grid-template-columns: 1fr; }\n}`;
        if (ind) { ind.style.background = color; ind.style.color = '#34d399'; }
    } else if (w < 768) {
        label = '📲 Large Mobile: 480–767px'; color = 'rgba(251,191,36,.2)';
        css = `/* Large Mobile: 480px–767px */\n@media (min-width: 480px) and\n       (max-width: 767px) {\n  .grid { grid-template-columns: repeat(2,1fr); }\n}`;
        if (ind) { ind.style.background = color; ind.style.color = '#fbbf24'; }
    } else if (w < 1024) {
        label = '📟 Tablet: 768px–1023px'; color = 'rgba(96,165,250,.2)';
        css = `/* Tablet: 768px–1023px */\n@media (min-width: 768px) and\n       (max-width: 1023px) {\n  .grid { grid-template-columns: repeat(2,1fr); }\n  .sidebar { width: 240px; }\n}`;
        if (ind) { ind.style.background = color; ind.style.color = '#60a5fa'; }
    } else {
        label = '💻 Desktop: ≥ 1024px'; color = 'rgba(192,132,252,.2)';
        css = `/* Desktop: ≥ 1024px */\n@media (min-width: 1024px) {\n  .grid { grid-template-columns: repeat(3,1fr); }\n  .sidebar { width: 280px; }\n}`;
        if (ind) { ind.style.background = color; ind.style.color = '#c084fc'; }
    }
    if (ind) ind.textContent = label;
    if (code) code.textContent = css;
};

/* ── LEVEL 4 — ADVANCED ───────────────────────────────────── */

window.updateVars = function () {
    const p = document.getElementById('var-primary')?.value || '#a78bfa';
    const a = document.getElementById('var-accent')?.value || '#f472b6';
    const t = document.getElementById('var-text')?.value || '#e2e2f0';
    const box = document.getElementById('var-demo-box');
    if (box) {
        box.style.background = p;
        box.style.color = t;
        const btn = box.querySelector('.vd-btn');
        if (btn) btn.style.background = a;
    }
    const code = document.getElementById('var-code');
    if (code) code.textContent = `:root {\n  --theme-primary: ${p};\n  --theme-accent:  ${a};\n  --theme-text:    ${t};\n}\n\n.card {\n  background: var(--theme-primary);\n  color:      var(--theme-text);\n}\n.btn {\n  background: var(--theme-accent);\n}`;
};

const themes = {
    dark: { bg: '#0f0f20', text: '#e2e2f0', primary: '#a78bfa', css: '[data-theme="dark"] {\n  --bg: #0f0f20;\n  --text: #e2e2f0;\n  --primary: #a78bfa;\n}' },
    light: { bg: '#f8f8ff', text: '#1a1a30', primary: '#6366f1', css: '[data-theme="light"] {\n  --bg: #f8f8ff;\n  --text: #1a1a30;\n  --primary: #6366f1;\n}' },
    ocean: { bg: '#0c2340', text: '#90e0ef', primary: '#00b4d8', css: '[data-theme="ocean"] {\n  --bg: #0c2340;\n  --text: #90e0ef;\n  --primary: #00b4d8;\n}' },
    forest: { bg: '#0d2b0d', text: '#a7f3d0', primary: '#34d399', css: '[data-theme="forest"] {\n  --bg: #0d2b0d;\n  --text: #a7f3d0;\n  --primary: #34d399;\n}' },
};
window.applyTheme = function (name, card) {
    const t = themes[name];
    if (!t) return;
    document.querySelectorAll('.theme-card').forEach(c => c.classList.remove('selected'));
    card.classList.add('selected');
    const code = document.getElementById('theme-code');
    if (code) code.textContent = t.css;
};

window.updatePseudo = function () {
    const bt = document.getElementById('pe-before-text')?.value || '★ ';
    const bc = document.getElementById('pe-before-color')?.value || '#fbbf24';
    const at = document.getElementById('pe-after-text')?.value || ' ★';
    const ac = document.getElementById('pe-after-color')?.value || '#f472b6';
    const box = document.getElementById('pe-box');
    if (box) {
        box.style.setProperty('--pe-before', `"${bt}"`);
        box.style.setProperty('--pe-before-color', bc);
        box.style.setProperty('--pe-after', `"${at}"`);
        box.style.setProperty('--pe-after-color', ac);
    }
    const bv = document.getElementById('pe-bv');
    const av = document.getElementById('pe-av');
    if (bv) bv.textContent = bt;
    if (av) av.textContent = at;
    const code = document.getElementById('pe-code');
    if (code) code.textContent = `.heading::before {\n  content: "${bt}";\n  color: ${bc};\n}\n.heading::after {\n  content: "${at}";\n  color: ${ac};\n}`;
};

/* ── LEVEL 5 — EXPERT ─────────────────────────────────────── */

window.updateBEM = function () {
    const block = document.getElementById('bem-block')?.value.trim().replace(/\s+/g, '-').toLowerCase() || 'card';
    const output = document.getElementById('bem-output');
    if (!output) return;
    output.innerHTML = `
    <span class="bem-good">.${block} { }                    /* Block */</span>
    <span class="bem-good">.${block}__title { }             /* Element */</span>
    <span class="bem-good">.${block}__image { }             /* Element */</span>
    <span class="bem-good">.${block}__description { }       /* Element */</span>
    <span class="bem-good">.${block}--featured { }          /* Modifier */</span>
    <span class="bem-good">.${block}--dark { }              /* Modifier */</span>
    <div style="margin-top:8px;color:#f87171">❌ Avoid these:</div>
    <span class="bem-bad">.${block} .title { }             /* descendant selector */</span>
    <span class="bem-bad">.${block}-title { }              /* wrong BEM separator */</span>
  `;
};

const scssExamples = {
    nesting: {
        left: `// SCSS — Nesting\n$primary: #a78bfa;\n\n.nav {\n  display: flex;\n  background: #0f0f20;\n\n  &__item {\n    padding: 12px 16px;\n  }\n\n  &__link {\n    color: $primary;\n    &:hover {\n      color: white;\n    }\n  }\n}`,
        right: `/* Compiled CSS */\n\n.nav {\n  display: flex;\n  background: #0f0f20;\n}\n.nav__item {\n  padding: 12px 16px;\n}\n.nav__link {\n  color: #a78bfa;\n}\n.nav__link:hover {\n  color: white;\n}`,
    },
    mixin: {
        left: `// SCSS — Mixins\n@mixin flex-center {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n\n@mixin button($color) {\n  background: $color;\n  border-radius: 8px;\n  padding: 10px 20px;\n  color: white;\n}\n\n.card { @include flex-center; }\n.btn-primary { @include button(#a78bfa); }\n.btn-danger  { @include button(#f472b6); }`,
        right: `/* Compiled CSS */\n\n.card {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.btn-primary {\n  background: #a78bfa;\n  border-radius: 8px;\n  padding: 10px 20px;\n  color: white;\n}\n.btn-danger {\n  background: #f472b6;\n  border-radius: 8px;\n  padding: 10px 20px;\n  color: white;\n}`,
    },
    loop: {
        left: `// SCSS — @each loop\n$colors: (\n  'primary': #a78bfa,\n  'success': #34d399,\n  'warning': #fbbf24,\n  'danger':  #f472b6,\n);\n\n@each $name, $color in $colors {\n  .badge--#{$name} {\n    background: $color;\n    color: white;\n  }\n}`,
        right: `/* Compiled CSS */\n\n.badge--primary {\n  background: #a78bfa;\n  color: white;\n}\n.badge--success {\n  background: #34d399;\n  color: white;\n}\n.badge--warning {\n  background: #fbbf24;\n  color: white;\n}\n.badge--danger {\n  background: #f472b6;\n  color: white;\n}`,
    },
    extend: {
        left: `// SCSS — @extend\n%button-base {\n  padding: 10px 20px;\n  border: none;\n  border-radius: 8px;\n  cursor: pointer;\n  font-weight: 700;\n}\n\n.btn-primary {\n  @extend %button-base;\n  background: #a78bfa;\n  color: white;\n}\n\n.btn-secondary {\n  @extend %button-base;\n  background: transparent;\n  border: 2px solid #a78bfa;\n}`,
        right: `/* Compiled CSS */\n\n.btn-primary,\n.btn-secondary {\n  padding: 10px 20px;\n  border: none;\n  border-radius: 8px;\n  cursor: pointer;\n  font-weight: 700;\n}\n.btn-primary {\n  background: #a78bfa;\n  color: white;\n}\n.btn-secondary {\n  background: transparent;\n  border: 2px solid #a78bfa;\n}`,
    },
};
window.showScss = function (type, btn) {
    const ex = scssExamples[type];
    if (!ex) return;
    const l = document.getElementById('scss-left');
    const r = document.getElementById('scss-right');
    if (l) l.textContent = ex.left;
    if (r) r.textContent = ex.right;
    document.querySelectorAll('.tc-ctrl .ac-btn').forEach(b => b.classList.remove('active'));
    if (btn) btn.classList.add('active');
};

window.updateFunctions = function () {
    const calcSub = document.getElementById('calc-slider')?.value || 40;
    const clampMin = document.getElementById('clamp-min-s')?.value || 14;
    const clampMax = document.getElementById('clamp-max-s')?.value || 24;
    const set = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
    set('calc-sub', calcSub + 'px');
    set('calc-result', `calc(100% - ${calcSub}px)`);
    set('clamp-min', clampMin + 'px');
    set('clamp-max', clampMax + 'px');
    const preview = document.getElementById('clamp-preview');
    if (preview) preview.style.fontSize = `clamp(${clampMin}px, 2vw, ${clampMax}px)`;
};

window.updateFluid = function () {
    const mn = document.getElementById('fluid-min')?.value || 14;
    const mx = document.getElementById('fluid-max')?.value || 36;
    const el = document.getElementById('fluid-text');
    if (el) el.style.fontSize = `clamp(${mn}px, 3vw, ${mx}px)`;
    const set = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
    set('fluid-min-v', mn + 'px');
    set('fluid-max-v', mx + 'px');
};

/* ── INIT ────────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
    initNav();

    // Smooth anchor scroll offset for sticky nav
    document.querySelectorAll('a[href^="#"]').forEach(a => {
        a.addEventListener('click', e => {
            const target = document.querySelector(a.getAttribute('href'));
            if (target) {
                e.preventDefault();
                const offset = 80;
                const top = target.getBoundingClientRect().top + scrollY - offset;
                window.scrollTo({ top, behavior: 'smooth' });
            }
        });
    });
});
