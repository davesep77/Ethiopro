/* ============================================================
   DevLayout Academy — script.js
   ============================================================ */
"use strict";

/* =========================================================
   1. PROGRESS BAR (scroll)
   ========================================================= */
const progressBar = document.getElementById('progress-bar');
window.addEventListener('scroll', () => {
  const total = document.documentElement.scrollHeight - window.innerHeight;
  progressBar.style.width = (window.scrollY / total * 100) + '%';
});

/* =========================================================
   2. NAVBAR — scroll + hamburger + active link
   ========================================================= */
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks = document.querySelector('.nav-links');
const allNavLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 10);
  updateActiveNav();
});
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
});
allNavLinks.forEach(link => link.addEventListener('click', () => {
  hamburger.classList.remove('open');
  navLinks.classList.remove('open');
}));
function updateActiveNav() {
  const sections = document.querySelectorAll('.section');
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 120) current = sec.id;
  });
  allNavLinks.forEach(link => link.classList.toggle('active', link.dataset.section === current));
}

/* =========================================================
   3. XP SYSTEM
   ========================================================= */
let totalXP = parseInt(localStorage.getItem('devlayout_xp') || '0');
const completedModules = new Set(JSON.parse(localStorage.getItem('devlayout_modules') || '[]'));

function addXP(amount, label) {
  totalXP += amount;
  localStorage.setItem('devlayout_xp', totalXP);
  document.getElementById('xp-badge').textContent = `🏆 ${totalXP} XP`;
  showToast(`+${amount} XP earned! ${label}`);
  updateModuleProgress();
}

function initXP() {
  document.getElementById('xp-badge').textContent = `🏆 ${totalXP} XP`;
  completedModules.forEach(m => {
    const btn = document.querySelector(`.module-complete-btn[data-module="${m}"]`);
    if (btn) { btn.textContent = '✅ Completed!'; btn.classList.add('done'); btn.disabled = true; }
    const step = document.querySelector(`.lp-step[data-module="${m}"]`);
    if (step) step.classList.add('completed');
  });
  updateModuleProgress();
}

document.querySelectorAll('.module-complete-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const mod = btn.dataset.module;
    if (completedModules.has(mod)) return;
    const xpMap = { flexbox: 200, grid: 200, projects: 300, challenges: 300, playground: 200 };
    completedModules.add(mod);
    localStorage.setItem('devlayout_modules', JSON.stringify([...completedModules]));
    btn.textContent = '✅ Completed!';
    btn.classList.add('done');
    btn.disabled = true;
    const step = document.querySelector(`.lp-step[data-module="${mod}"]`);
    if (step) step.classList.add('completed');
    addXP(xpMap[mod] || 100, `${mod.charAt(0).toUpperCase() + mod.slice(1)} module done!`);
  });
});

function updateModuleProgress() {
  const total = 5;
  const done = completedModules.size;
  document.getElementById('module-progress-fill').style.width = (done / total * 100) + '%';
  document.getElementById('module-progress-label').textContent = `${done} / ${total} modules completed`;
}
initXP();

/* =========================================================
   4. TOAST
   ========================================================= */
let toastTimer;
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 3000);
}

/* =========================================================
   5. COPY BUTTONS
   ========================================================= */
document.querySelectorAll('.copy-btn[data-target]').forEach(btn => {
  btn.addEventListener('click', () => {
    const el = document.getElementById(btn.dataset.target);
    if (!el) return;
    navigator.clipboard.writeText(el.textContent || el.innerText).then(() => {
      btn.textContent = '✅ Copied!';
      btn.classList.add('copied');
      showToast('Code copied to clipboard!');
      setTimeout(() => { btn.textContent = '📋 Copy'; btn.classList.remove('copied'); }, 2000);
    });
  });
});
document.querySelectorAll('.copy-btn[data-direct]').forEach(btn => {
  btn.addEventListener('click', () => {
    navigator.clipboard.writeText(btn.dataset.direct).then(() => {
      const orig = btn.textContent;
      btn.textContent = '✅ Copied!';
      btn.classList.add('copied');
      showToast('Code copied!');
      setTimeout(() => { btn.textContent = orig; btn.classList.remove('copied'); }, 2000);
    });
  });
});

/* =========================================================
   6. GENERIC BUTTON-GROUP PROP SWITCHER
   ========================================================= */
document.querySelectorAll('.btn-group[data-prop]').forEach(group => {
  const prop = group.dataset.prop;
  const target = document.getElementById(group.dataset.target);
  const codeEl = document.getElementById(group.dataset.target + '-code');
  group.querySelectorAll('.prop-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      group.querySelectorAll('.prop-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      if (target) {
        target.style[toCamel(prop)] = btn.dataset.val;
        updateCodeBlock(codeEl, prop, btn.dataset.val);
      }
    });
  });
});
function toCamel(s) { return s.replace(/-([a-z])/g, g => g[1].toUpperCase()); }
function updateCodeBlock(codeEl, prop, val) {
  if (!codeEl) return;
  const regex = new RegExp(`(${prop}:\\s*)([^;]+)(;)`);
  if (regex.test(codeEl.textContent)) {
    codeEl.textContent = codeEl.textContent.replace(regex, `$1${val}$3`);
  }
}

/* =========================================================
   7. FLEX GROW / BASIS SLIDERS
   ========================================================= */
const growSlider = document.getElementById('grow-slider');
const basisSlider = document.getElementById('basis-slider');
const growValEl = document.getElementById('grow-val');
const basisValEl = document.getElementById('basis-val');
const fg2 = document.getElementById('fg-item2');
const fgCode = document.getElementById('fg-code');

growSlider.addEventListener('input', () => {
  growValEl.textContent = growSlider.value;
  fg2.style.flexGrow = growSlider.value;
  updateFgCode();
});
basisSlider.addEventListener('input', () => {
  const v = basisSlider.value + 'px';
  basisValEl.textContent = v;
  fg2.style.flexBasis = v;
  updateFgCode();
});
function updateFgCode() {
  if (fgCode) fgCode.textContent =
    `.layout { display: flex; gap: 12px; }
.sidebar { flex-basis: ${basisSlider.value}px; flex-grow: ${growSlider.value}; }
.main    { flex: 1; }`;
}

/* =========================================================
   8. GRID SPAN LAYOUT SWITCHER
   ========================================================= */
const spanDemo = document.getElementById('span-demo');
const spanCode = document.getElementById('span-code');
const spanLayouts = {
  'span-layout-1': {
    cls: 'layout-1',
    code: `.page {\n  display: grid;\n  grid-template-columns: 200px 1fr 160px;\n  grid-template-rows: 50px 1fr 50px;\n  gap: 12px;\n}\n.header { grid-column: 1 / -1; }\n.footer { grid-column: 1 / -1; }`
  },
  'span-layout-2': {
    cls: 'layout-2',
    code: `.page {\n  display: grid;\n  grid-template-columns: repeat(4, 1fr);\n  grid-template-rows: repeat(3, 72px);\n}\n.header { grid-column: 1/3; grid-row: span 2; }\n.footer { grid-column: 1 / -1; }`
  },
  'span-layout-3': {
    cls: 'layout-3',
    code: `.app {\n  display: grid;\n  grid-template-columns: 60px 1fr 1fr;\n  grid-template-rows: 40px 1fr 1fr;\n}\n.header  { grid-column: 2 / -1; }\n.sidebar { grid-row: 1 / -1; grid-column: 1; }\n.footer  { grid-column: 2 / -1; }`
  },
  'span-layout-4': {
    cls: 'layout-4',
    code: `.blog {\n  display: grid;\n  grid-template-columns: 1fr 2fr;\n  grid-template-rows: repeat(3, 80px);\n}\n.header { grid-column: 1 / 3; }\n.sidebar { grid-row: 2 / 4; }`
  }
};
document.querySelectorAll('#span-btns .prop-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('#span-btns .prop-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const layout = spanLayouts[btn.id];
    if (!layout) return;
    spanDemo.className = 'span-demo-grid ' + layout.cls;
    if (spanCode) spanCode.textContent = layout.code;
  });
});

/* =========================================================
   9. MINMAX SLIDER
   ========================================================= */
const minmaxSlider = document.getElementById('minmax-slider');
const minmaxValEl = document.getElementById('minmax-val');
const minmaxDemo = document.getElementById('minmax-demo');
const minmaxCode = document.getElementById('minmax-code');
minmaxSlider.addEventListener('input', () => {
  const v = minmaxSlider.value + 'px';
  minmaxValEl.textContent = v;
  minmaxDemo.style.gridTemplateColumns = `repeat(auto-fit, minmax(${v}, 1fr))`;
  if (minmaxCode) minmaxCode.textContent =
    `/* Responsive grid — NO media queries! */
.product-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(${v}, 1fr));
  gap: 16px;
}`;
});

/* =========================================================
   10. PROJECT TABS
   ========================================================= */
document.querySelectorAll('.proj-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.proj-tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.project-panel').forEach(p => p.classList.remove('active'));
    tab.classList.add('active');
    const panel = document.getElementById('proj-' + tab.dataset.proj);
    if (panel) panel.classList.add('active');
  });
});

/* =========================================================
   11. CHALLENGES
   ========================================================= */
const challenges = [
  {
    title: 'Challenge 01: Center Everything',
    desc: 'Make the red box perfectly centered — both horizontally and vertically — inside the container.',
    targetCSS: 'display:flex;align-items:center;justify-content:center;',
    targetHTML: '<div style="width:80px;height:80px;background:linear-gradient(135deg,#ff6b9d,#f7c948);border-radius:10px;"></div>',
    hint: 'Use <code>display: flex</code> with <code>align-items: center</code> and <code>justify-content: center</code>.',
    check: css => /display\s*:\s*flex/.test(css) && /align-items\s*:\s*center/.test(css) && /justify-content\s*:\s*center/.test(css),
    xp: 50
  },
  {
    title: 'Challenge 02: 3-Column Card Grid',
    desc: 'Create a 3-column grid with equal columns and a 16px gap between cards.',
    targetCSS: 'display:grid;grid-template-columns:repeat(3,1fr);gap:16px;',
    targetHTML: '<div style="background:rgba(124,111,247,0.3);border-radius:8px;height:60px;"></div><div style="background:rgba(78,205,196,0.3);border-radius:8px;height:60px;"></div><div style="background:rgba(255,107,157,0.3);border-radius:8px;height:60px;"></div><div style="background:rgba(247,201,72,0.3);border-radius:8px;height:60px;"></div><div style="background:rgba(67,233,123,0.3);border-radius:8px;height:60px;"></div><div style="background:rgba(124,111,247,0.3);border-radius:8px;height:60px;"></div>',
    hint: 'Use <code>display: grid</code> with <code>grid-template-columns: repeat(3, 1fr)</code> and <code>gap: 16px</code>.',
    check: css => /display\s*:\s*grid/.test(css) && /repeat\s*\(\s*3/.test(css) && /gap/.test(css),
    xp: 100
  },
  {
    title: 'Challenge 03: Holy Grail Layout',
    desc: 'Create a page layout with a full-width header, 3-column middle (sidebar | main | aside), and full-width footer.',
    targetCSS: 'display:grid;grid-template-columns:1fr 3fr 1fr;grid-template-rows:50px 1fr 50px;gap:8px;',
    targetHTML: '<div style="grid-column:1/-1;background:linear-gradient(135deg,#7c6ff7,#5b50d6);border-radius:8px;display:flex;align-items:center;justify-content:center;color:#fff;font-weight:700;font-size:0.8rem;">Header</div><div style="background:rgba(78,205,196,0.3);border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:0.75rem;">Sidebar</div><div style="background:rgba(124,111,247,0.2);border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:0.75rem;">Main</div><div style="background:rgba(255,107,157,0.2);border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:0.75rem;">Aside</div><div style="grid-column:1/-1;background:linear-gradient(135deg,#ff6b9d,#e0557f);border-radius:8px;display:flex;align-items:center;justify-content:center;color:#fff;font-weight:700;font-size:0.8rem;">Footer</div>',
    hint: 'Use <code>grid-template-columns: 1fr 3fr 1fr</code> and set header/footer to <code>grid-column: 1 / -1</code>.',
    check: css => /display\s*:\s*grid/.test(css) && /grid-template-columns/.test(css) && /1fr/.test(css),
    xp: 150
  },
  {
    title: 'Challenge 04: Sticky Sidebar Layout',
    desc: 'Create a layout with a fixed 260px sidebar on the left and a flexible main content area on the right using Flex.',
    targetCSS: 'display:flex;gap:20px;',
    targetHTML: '<div style="width:260px;flex-shrink:0;background:rgba(124,111,247,0.2);border-radius:8px;padding:12px;font-size:0.75rem;min-height:120px;">Sidebar (260px fixed)</div><div style="flex:1;background:rgba(78,205,196,0.15);border-radius:8px;padding:12px;font-size:0.75rem;">Main content area (flexible)</div>',
    hint: 'Use Flexbox. Give sidebar <code>width: 260px; flex-shrink: 0;</code> and main <code>flex: 1</code>.',
    check: css => /display\s*:\s*flex/.test(css),
    xp: 200
  },
  {
    title: 'Challenge 05: Responsive Masonry',
    desc: 'Create a responsive product grid that automatically fits as many columns as possible with a minimum card width of 140px.',
    targetCSS: 'display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:12px;',
    targetHTML: '<div style="background:linear-gradient(135deg,#7c6ff7,#5b50d6);border-radius:8px;height:80px;"></div><div style="background:linear-gradient(135deg,#4ecdc4,#2fb8af);border-radius:8px;height:100px;"></div><div style="background:linear-gradient(135deg,#ff6b9d,#e0557f);border-radius:8px;height:70px;"></div><div style="background:linear-gradient(135deg,#f7c948,#e0a800);border-radius:8px;height:110px;"></div><div style="background:linear-gradient(135deg,#43e97b,#0fb55e);border-radius:8px;height:85px;"></div>',
    hint: 'Use <code>grid-template-columns: repeat(auto-fill, minmax(140px, 1fr))</code>.',
    check: css => /auto-fill|auto-fit/.test(css) && /minmax/.test(css),
    xp: 250
  }
];

let currentChallenge = 0;
const solvedChallenges = new Set(JSON.parse(localStorage.getItem('devlayout_solved') || '[]'));

function loadChallenge(idx) {
  const ch = challenges[idx];
  currentChallenge = idx;
  document.getElementById('challenge-title').textContent = ch.title;
  document.getElementById('challenge-desc').textContent = ch.desc;
  document.getElementById('challenge-css').value = '';
  document.getElementById('challenge-result').className = 'challenge-result';
  document.getElementById('hint-box').style.display = 'none';

  // Target
  const target = document.getElementById('challenge-target');
  target.innerHTML = `<div style="width:100%;height:100%;padding:10px;${ch.targetCSS}">${ch.targetHTML}</div>`;

  // Output
  updateChallengeOutput();

  // Mark active
  document.querySelectorAll('.challenge-item').forEach((item, i) => {
    item.classList.toggle('active', i === idx);
  });
}

function updateChallengeOutput() {
  const css = document.getElementById('challenge-css').value;
  const ch = challenges[currentChallenge];
  const output = document.getElementById('challenge-output');
  output.innerHTML = `<div style="width:100%;height:100%;padding:10px;${css}">${ch.targetHTML}</div>`;
}

document.getElementById('challenge-css').addEventListener('input', updateChallengeOutput);

document.getElementById('check-btn').addEventListener('click', () => {
  const css = document.getElementById('challenge-css').value;
  const ch = challenges[currentChallenge];
  const result = document.getElementById('challenge-result');
  if (ch.check(css)) {
    result.className = 'challenge-result success';
    result.textContent = `🎉 Correct! You nailed it! +${ch.xp} XP`;
    if (!solvedChallenges.has(currentChallenge)) {
      solvedChallenges.add(currentChallenge);
      localStorage.setItem('devlayout_solved', JSON.stringify([...solvedChallenges]));
      addXP(ch.xp, `Challenge ${currentChallenge + 1} solved!`);
      document.querySelectorAll('.challenge-item')[currentChallenge].classList.add('solved');
    }
  } else {
    result.className = 'challenge-result fail';
    result.textContent = '❌ Not quite. Try again! Check the hint if you\'re stuck.';
  }
});

document.getElementById('hint-btn').addEventListener('click', () => {
  const hintBox = document.getElementById('hint-box');
  hintBox.style.display = hintBox.style.display === 'none' ? 'block' : 'none';
  hintBox.innerHTML = '💡 <strong>Hint:</strong> ' + challenges[currentChallenge].hint;
});

document.querySelectorAll('.challenge-item').forEach((item, i) => {
  item.addEventListener('click', () => loadChallenge(i));
  if (solvedChallenges.has(i)) item.classList.add('solved');
});
loadChallenge(0);

/* =========================================================
   12. PLAYGROUND
   ========================================================= */
const containerCSS = document.getElementById('container-css');
const itemCSS = document.getElementById('item-css');
const itemCountEl = document.getElementById('item-count');
const preview = document.getElementById('playground-preview');
const defaultCC = containerCSS.value;
const defaultIC = itemCSS.value;

const labels = ['Alpha', 'Beta', 'Gamma', 'Delta', 'Epsilon', 'Zeta', 'Eta', 'Theta', 'Iota', 'Kappa', 'Lambda', 'Mu'];

function renderPlayground() {
  const count = Math.min(parseInt(itemCountEl.value) || 6, 20);
  let items = '';
  for (let i = 0; i < count; i++) {
    items += `<div style="--i:${i}; ${itemCSS.value}">${labels[i] || i + 1}</div>`;
  }
  preview.innerHTML = `<div style="width:100%;min-height:280px;${containerCSS.value}">${items}</div>`;
}

containerCSS.addEventListener('input', renderPlayground);
itemCSS.addEventListener('input', renderPlayground);
itemCountEl.addEventListener('input', renderPlayground);
document.getElementById('reset-container').addEventListener('click', () => { containerCSS.value = defaultCC; renderPlayground(); });
document.getElementById('reset-item').addEventListener('click', () => { itemCSS.value = defaultIC; renderPlayground(); });

document.getElementById('copy-playground').addEventListener('click', () => {
  const code = `.container {\n  ${containerCSS.value.split('\n').join('\n  ')}\n}\n.item {\n  ${itemCSS.value.split('\n').join('\n  ')}\n}`;
  navigator.clipboard.writeText(code).then(() => showToast('Playground CSS copied!'));
});

const presets = {
  'preset-flex': {
    c: `display: flex;\nflex-wrap: wrap;\ngap: 12px;\npadding: 20px;\nalign-items: center;`,
    i: `background: linear-gradient(135deg, #ff6b9d, #f7c948);\ncolor: #111;\npadding: 16px 24px;\nborder-radius: 8px;\nfont-weight: 700;`
  },
  'preset-grid3': {
    c: `display: grid;\ngrid-template-columns: repeat(3, 1fr);\ngap: 16px;\npadding: 20px;`,
    i: `background: linear-gradient(135deg, #7c6ff7, #4ecdc4);\ncolor: #fff;\npadding: 24px;\nborder-radius: 12px;\nfont-weight: 700;\ntext-align: center;\ndisplay: flex;\nalign-items: center;\njustify-content: center;`
  },
  'preset-hg': {
    c: `display: grid;\ngrid-template-columns: 180px 1fr 120px;\ngrid-template-rows: 60px 1fr 60px;\ngap: 10px;\npadding: 20px;\nmin-height: 340px;`,
    i: `background: var(--surface-2, #1c2038);\nborder: 1px solid rgba(255,255,255,0.1);\ncolor: #b0bef0;\npadding: 12px;\nborder-radius: 8px;\nfont-weight: 600;\ndisplay: flex;\nalign-items: center;\njustify-content: center;`
  },
  'preset-masonry': {
    c: `display: grid;\ngrid-template-columns: repeat(auto-fit, minmax(120px, 1fr));\ngap: 12px;\npadding: 20px;`,
    i: `background: linear-gradient(135deg, #43e97b, #06b6d4);\ncolor: #111;\npadding: 16px;\nborder-radius: 10px;\nfont-weight: 700;\nheight: calc(70px + calc(var(--i) * 12px));`
  },
  'preset-center': {
    c: `display: flex;\nalign-items: center;\njustify-content: center;\nmin-height: 280px;\npadding: 20px;`,
    i: `background: linear-gradient(135deg, #7c6ff7, #4ecdc4);\ncolor: #fff;\npadding: 32px 48px;\nborder-radius: 16px;\nfont-weight: 900;\nfont-size: 1.3rem;\nletter-spacing: -0.5px;`
  },
  'preset-dashboard': {
    c: `display: grid;\ngrid-template-columns: 180px 1fr 1fr;\ngrid-template-rows: 50px 1fr 1fr;\ngap: 12px;\npadding: 16px;\nmin-height: 300px;`,
    i: `background: rgba(124,111,247,0.15);\nborder: 1px solid rgba(124,111,247,0.25);\ncolor: #a69af9;\npadding: 14px;\nborder-radius: 10px;\nfont-weight: 600;\nfont-size: 0.85rem;\ndisplay: flex;\nalign-items: center;\njustify-content: center;`
  }
};

Object.entries(presets).forEach(([id, vals]) => {
  const btn = document.getElementById(id);
  if (btn) btn.addEventListener('click', () => {
    containerCSS.value = vals.c;
    itemCSS.value = vals.i;
    renderPlayground();
  });
});
renderPlayground();

/* =========================================================
   13. HERO STAT COUNTER ANIMATION
   ========================================================= */
function animateCounters() {
  document.querySelectorAll('.stat-num[data-count]').forEach(el => {
    const target = parseInt(el.dataset.count);
    let current = 0;
    const step = target / 40;
    const timer = setInterval(() => {
      current = Math.min(current + step, target);
      el.textContent = Math.floor(current) + (el.dataset.count === '100' ? '%' : '+');
      if (current >= target) clearInterval(timer);
    }, 30);
  });
}
setTimeout(animateCounters, 600);

/* =========================================================
   14. SCROLL REVEAL
   ========================================================= */
const revealObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('visible'); revealObs.unobserve(e.target); }
  });
}, { threshold: 0.08 });
document.querySelectorAll('.reveal').forEach(el => revealObs.observe(el));

/* =========================================================
   15. HERO CELL ANIMATIONS
   ========================================================= */
document.querySelectorAll('.hg-cell').forEach((cell, i) => {
  cell.addEventListener('mouseenter', () => cell.style.boxShadow = '0 0 28px rgba(124,111,247,0.55)');
  cell.addEventListener('mouseleave', () => cell.style.boxShadow = '');
  cell.style.opacity = '0';
  cell.style.transform = 'scale(0.75)';
  setTimeout(() => {
    cell.style.transition = 'opacity .4s ease, transform .4s ease, box-shadow .3s';
    cell.style.opacity = '1';
    cell.style.transform = '';
  }, 300 + i * 90);
});

/* =========================================================
   16. KEYBOARD SHORTCUT — Ctrl+K → Playground
   ========================================================= */
document.addEventListener('keydown', e => {
  if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
    e.preventDefault();
    document.getElementById('playground').scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => containerCSS.focus(), 600);
  }
});

/* =========================================================
   17. FOOTER YEAR
   ========================================================= */
const yr = document.getElementById('footer-year');
if (yr) yr.textContent = new Date().getFullYear();

/* =========================================================
   18. LEARNING PATH STEP CLICKS
   ========================================================= */
document.querySelectorAll('.lp-step').forEach(step => {
  step.addEventListener('click', () => {
    const mod = step.dataset.module;
    const el = document.getElementById(mod);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  });
});

/* =========================================================
   19. LOAD COMPLETE
   ========================================================= */
window.addEventListener('load', () => {
  updateActiveNav();
  showToast('Welcome to DevLayout Academy! 🚀');
});

/* =========================================================
   20. IMAGE CARD GALLERY LESSON
   ========================================================= */

// Assign creature emojis via data-icon attribute
const galleryIcons = ['🦊', '🐢', '🐉', '🌿', '⚡'];
const galleryNames = ['PsyFox', 'AquaTurtle', 'FlameDrake', 'NatureSprite', 'ThunderPup'];
const galleryTypes = ['Psychic Type', 'Water Type', 'Fire Type', 'Grass Type', 'Electric Type'];

document.querySelectorAll('.flex-card-container').forEach((card, i) => {
  card.setAttribute('data-icon', galleryIcons[i] || '✨');
  // Set default active card (card index 2 = FlameDrake)
  if (i === 2) card.classList.add('card-active');
});

// Click to set active card
const pokeGallery = document.getElementById('poke-gallery');
if (pokeGallery) {
  pokeGallery.querySelectorAll('.flex-card-container').forEach((card, i) => {
    card.addEventListener('click', () => {
      pokeGallery.querySelectorAll('.flex-card-container').forEach(c => {
        c.classList.remove('card-active');
        c.querySelector('.card-overlay')?.classList.remove('active-overlay');
      });
      card.classList.add('card-active');
      card.querySelector('.card-overlay')?.classList.add('active-overlay');
    });
  });
}

// Flex grow slider
const galleryFlexSlider = document.getElementById('gallery-flex-slider');
const galleryFlexVal = document.getElementById('gallery-flex-val');
if (galleryFlexSlider) {
  galleryFlexSlider.addEventListener('input', () => {
    const v = galleryFlexSlider.value;
    galleryFlexVal.textContent = v;
    // Update CSS custom property on gallery
    if (pokeGallery) {
      pokeGallery.style.setProperty('--active-flex', v);
      // Dynamically update the hover behaviour via a dynamic style rule
      let styleTag = document.getElementById('gallery-dynamic-style');
      if (!styleTag) {
        styleTag = document.createElement('style');
        styleTag.id = 'gallery-dynamic-style';
        document.head.appendChild(styleTag);
      }
      styleTag.textContent = `
        .poke-gallery:hover .flex-card-container:hover { flex: ${v} !important; }
        .flex-card-container.card-active { flex: ${v} !important; }
      `;
    }
  });
}

// Speed buttons
document.querySelectorAll('#gallery-speed-btns .prop-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('#gallery-speed-btns .prop-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const speed = btn.dataset.speed;
    document.querySelectorAll('.flex-card-container').forEach(card => {
      card.style.transition = `flex ${speed} cubic-bezier(0.4,0,0.2,1)`;
    });
    showToast(`Transition speed: ${speed}`);
  });
});

// Overlay style buttons
document.querySelectorAll('#gallery-overlay-btns .prop-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('#gallery-overlay-btns .prop-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    if (pokeGallery) {
      pokeGallery.classList.remove('overlay-glass', 'overlay-solid', 'overlay-gradient');
      pokeGallery.classList.add('overlay-' + btn.dataset.overlay);
    }
    showToast(`Overlay style: ${btn.dataset.overlay}`);
  });
});

// Breakdown tabs
document.querySelectorAll('.breakdown-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.breakdown-tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.breakdown-panel').forEach(p => p.classList.remove('active'));
    tab.classList.add('active');
    const panel = document.getElementById('btab-' + tab.dataset.tab);
    if (panel) panel.classList.add('active');
  });
});

/* ---- Mini Challenge Gallery CSS Editor ---- */
const galleryCssTA = document.getElementById('gallery-css');
const galleryPreview = document.getElementById('gallery-preview');
const defaultGalleryCss = galleryCssTA ? galleryCssTA.value : '';

const galleryPreviewItems = [
  { label: 'PsyFox 🦊', grad: 'linear-gradient(160deg,#1a0533,#a855f7,#e879f9)' },
  { label: 'AquaTurtle 🐢', grad: 'linear-gradient(160deg,#0c1a40,#3b82f6,#7dd3fc)' },
  { label: 'FlameDrake 🐉', grad: 'linear-gradient(160deg,#3b0000,#f97316,#fbbf24)' },
  { label: 'NatureSprite 🌿', grad: 'linear-gradient(160deg,#052e16,#4ade80,#86efac)' },
  { label: 'ThunderPup ⚡', grad: 'linear-gradient(160deg,#1c1a00,#eab308,#fde68a)' },
];

function renderGalleryPreview() {
  if (!galleryPreview || !galleryCssTA) return;
  const css = galleryCssTA.value;
  const cards = galleryPreviewItems.map(item =>
    `<div class="card" style="background:${item.grad};background-size:cover;background-position:center;">
       <div class="card-label">${item.label}</div>
     </div>`
  ).join('');
  const styleId = 'gallery-preview-style';
  let styleEl = document.getElementById(styleId);
  if (!styleEl) { styleEl = document.createElement('style'); styleEl.id = styleId; document.head.appendChild(styleEl); }
  // Scope the CSS to the preview element
  const scoped = css.replace(/\.gallery/g, '#gallery-preview .gallery')
    .replace(/\.card(?!-)/g, '#gallery-preview .card');
  styleEl.textContent = scoped;
  galleryPreview.innerHTML = `<div class="gallery">${cards}</div>`;
}

if (galleryCssTA) {
  galleryCssTA.addEventListener('input', renderGalleryPreview);
  renderGalleryPreview(); // initial render
}

document.getElementById('gallery-reset')?.addEventListener('click', () => {
  if (galleryCssTA) galleryCssTA.value = defaultGalleryCss;
  renderGalleryPreview();
  showToast('Gallery CSS reset!');
});

/* =========================================================
   21. IMAGE SLIDER LESSON
   ========================================================= */
(function initSlider() {
  const track = document.getElementById('slider-track');
  const dots = document.querySelectorAll('.slider-dot');
  const counterEl = document.getElementById('slider-counter');
  const prevBtn = document.getElementById('slider-prev');
  const nextBtn = document.getElementById('slider-next');
  if (!track) return;

  const totalSlides = document.querySelectorAll('.slider-slide').length;
  let currentIdx = 0;
  let autoTimer = null;
  let duration = 500;
  let easing = 'cubic-bezier(0.4,0,0.2,1)';

  function updateTransition() {
    track.style.transition = `transform ${duration}ms ${easing}`;
  }

  function goTo(idx) {
    currentIdx = ((idx % totalSlides) + totalSlides) % totalSlides;
    track.style.transform = `translateX(-${currentIdx * 100}%)`;
    dots.forEach((d, i) => d.classList.toggle('active', i === currentIdx));
    if (counterEl) {
      counterEl.textContent =
        String(currentIdx + 1).padStart(2, '0') + ' / ' +
        String(totalSlides).padStart(2, '0');
    }
  }

  function startAutoPlay() {
    stopAutoPlay();
    autoTimer = setInterval(() => goTo(currentIdx + 1), 3200);
  }
  function stopAutoPlay() {
    if (autoTimer) { clearInterval(autoTimer); autoTimer = null; }
  }

  // Arrows
  prevBtn?.addEventListener('click', () => { goTo(currentIdx - 1); startAutoPlay(); });
  nextBtn?.addEventListener('click', () => { goTo(currentIdx + 1); startAutoPlay(); });

  // Dots
  dots.forEach(dot => {
    dot.addEventListener('click', () => {
      goTo(parseInt(dot.dataset.idx));
      startAutoPlay();
    });
  });

  // Auto-play toggle
  document.getElementById('slider-autoplay-on')?.addEventListener('click', () => {
    document.getElementById('slider-autoplay-on')?.classList.add('active');
    document.getElementById('slider-autoplay-off')?.classList.remove('active');
    startAutoPlay();
    showToast('Auto-play on ▶');
  });
  document.getElementById('slider-autoplay-off')?.addEventListener('click', () => {
    document.getElementById('slider-autoplay-off')?.classList.add('active');
    document.getElementById('slider-autoplay-on')?.classList.remove('active');
    stopAutoPlay();
    showToast('Auto-play off ⏹');
  });

  // Transition easing buttons
  document.querySelectorAll('#slider-transition-btns .prop-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#slider-transition-btns .prop-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      easing = btn.dataset.ease;
      updateTransition();
      showToast(`Easing: ${btn.textContent}`);
    });
  });

  // Speed buttons
  document.querySelectorAll('#slider-speed-btns .prop-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#slider-speed-btns .prop-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      duration = parseInt(btn.dataset.dur);
      updateTransition();
      showToast(`Speed: ${btn.textContent} (${duration}ms)`);
    });
  });

  // Slider breakdown tabs (data-stab)
  document.querySelectorAll('[data-stab]').forEach(tab => {
    tab.addEventListener('click', () => {
      // Only handle tabs in the slider's breakdown
      const sliderBreakdown = document.getElementById('slider-lesson')?.querySelector('.gallery-code-breakdown');
      if (!sliderBreakdown) return;
      sliderBreakdown.querySelectorAll('.breakdown-tab').forEach(t => t.classList.remove('active'));
      sliderBreakdown.querySelectorAll('.breakdown-panel').forEach(p => p.classList.remove('active'));
      tab.classList.add('active');
      const panel = document.getElementById('stab-' + tab.dataset.stab);
      if (panel) panel.classList.add('active');
    });
  });

  // Touch / swipe support
  let touchStartX = 0;
  const wrapper = document.getElementById('slider-wrapper');
  wrapper?.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive: true });
  wrapper?.addEventListener('touchend', e => {
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) { goTo(currentIdx + (diff > 0 ? 1 : -1)); startAutoPlay(); }
  });

  // Pause on hover
  wrapper?.addEventListener('mouseenter', stopAutoPlay);
  wrapper?.addEventListener('mouseleave', startAutoPlay);

  // Init
  updateTransition();
  goTo(0);
  startAutoPlay();
})();

/* =========================================================
   22. 3D CARD FAN LESSON
   ========================================================= */
(function initFan3D() {
  const box = document.getElementById('fan3d-box');
  const scene = document.getElementById('fan3d-scene');
  const cards = document.querySelectorAll('.fan3d-card');
  if (!box || !cards.length) return;

  /* ---- live state ---- */
  let fanAngle = 45;   // degrees between cards
  let liftZ = 170;  // translateZ in px
  let perspPx = 800;  // scene perspective
  let isSpinOn = true;
  let manualRot = 0;    // current Y rotation when not animating
  let isDrag = false, dragStartX = 0, rotAtDragStart = 0;

  /* ---- Dynamic style tag for card transforms ---- */
  let styleTag = document.getElementById('fan3d-dynamic');
  if (!styleTag) {
    styleTag = document.createElement('style');
    styleTag.id = 'fan3d-dynamic';
    document.head.appendChild(styleTag);
  }

  function applyCardTransforms() {
    styleTag.textContent = `
      .fan3d-card {
        transform: rotateY(calc(var(--i) * ${fanAngle}deg)) translateZ(${liftZ}px);
      }
      @media (max-width: 768px) {
        .fan3d-card {
          transform: rotateY(calc(var(--i) * ${fanAngle}deg)) translateZ(${Math.round(liftZ * 0.65)}px);
        }
      }
    `;
  }

  function applyPerspective() {
    if (scene) scene.style.perspective = perspPx + 'px';
  }

  function setSpinState(on) {
    isSpinOn = on;
    if (on) {
      box.classList.remove('paused');
      box.style.transform = '';  // let animation take over
    } else {
      box.classList.add('paused');
      box.style.transform = `rotateX(-8deg) rotateY(${manualRot}deg)`;
    }
  }

  /* ---- Sliders ---- */
  const angleSlider = document.getElementById('fan-angle');
  const angleVal = document.getElementById('fan-angle-val');
  const perspSlider = document.getElementById('fan-persp');
  const perspVal = document.getElementById('fan-persp-val');
  const tzSlider = document.getElementById('fan-tz');
  const tzVal = document.getElementById('fan-tz-val');

  angleSlider?.addEventListener('input', () => {
    fanAngle = parseInt(angleSlider.value);
    if (angleVal) angleVal.textContent = fanAngle + '°';
    applyCardTransforms();
    showToast(`Fan angle: ${fanAngle}°`);
  });

  perspSlider?.addEventListener('input', () => {
    perspPx = parseInt(perspSlider.value);
    if (perspVal) perspVal.textContent = perspPx + 'px';
    applyPerspective();
    showToast(`Perspective: ${perspPx}px`);
  });

  tzSlider?.addEventListener('input', () => {
    liftZ = parseInt(tzSlider.value);
    if (tzVal) tzVal.textContent = liftZ + 'px';
    applyCardTransforms();
  });

  /* ---- Auto-rotate toggle ---- */
  document.getElementById('fan-spin-on')?.addEventListener('click', () => {
    document.getElementById('fan-spin-on')?.classList.add('active');
    document.getElementById('fan-spin-off')?.classList.remove('active');
    setSpinState(true);
    showToast('Auto-rotate on 🌀');
  });
  document.getElementById('fan-spin-off')?.addEventListener('click', () => {
    document.getElementById('fan-spin-off')?.classList.add('active');
    document.getElementById('fan-spin-on')?.classList.remove('active');
    setSpinState(false);
    showToast('Auto-rotate off — drag to rotate');
  });

  /* ---- Click a card → face it forward ---- */
  cards.forEach((card, i) => {
    card.addEventListener('click', () => {
      cards.forEach(c => c.classList.remove('front-card'));
      card.classList.add('front-card');
      // Counter-rotate the box so this card faces us
      const targetAngle = -(parseInt(card.style.getPropertyValue('--i') || i + 1) * fanAngle);
      manualRot = targetAngle;
      setSpinState(false);
      box.classList.remove('paused');
      box.style.transition = 'transform 0.7s cubic-bezier(0.4,0,0.2,1)';
      box.style.transform = `rotateX(-8deg) rotateY(${targetAngle}deg)`;
      // Re-add paused class after transition
      setTimeout(() => { box.classList.add('paused'); }, 720);
      // Toggle spin controls UI
      document.getElementById('fan-spin-off')?.classList.add('active');
      document.getElementById('fan-spin-on')?.classList.remove('active');
      document.getElementById('fan-spin-off')?.click();
    });
  });

  /* ---- Drag-to-rotate ---- */
  function onDragStart(clientX) {
    if (isSpinOn) return;  // only when auto-rotate is off
    isDrag = true;
    dragStartX = clientX;
    rotAtDragStart = manualRot;
    box.style.transition = 'none';
  }
  function onDragMove(clientX) {
    if (!isDrag) return;
    const delta = clientX - dragStartX;
    manualRot = rotAtDragStart + delta * 0.55;
    box.style.transform = `rotateX(-8deg) rotateY(${manualRot}deg)`;
  }
  function onDragEnd() { isDrag = false; }

  scene?.addEventListener('mousedown', e => onDragStart(e.clientX));
  window.addEventListener('mousemove', e => onDragMove(e.clientX));
  window.addEventListener('mouseup', onDragEnd);
  scene?.addEventListener('touchstart', e => onDragStart(e.touches[0].clientX), { passive: true });
  window.addEventListener('touchmove', e => onDragMove(e.touches[0].clientX), { passive: true });
  window.addEventListener('touchend', onDragEnd);

  /* ---- Pause animation on hover (for auto-rotate mode) ---- */
  scene?.addEventListener('mouseenter', () => {
    if (isSpinOn) box.classList.add('paused');
  });
  scene?.addEventListener('mouseleave', () => {
    if (isSpinOn && !isDrag) box.classList.remove('paused');
  });

  /* ---- Fan3D tab handler ---- */
  document.querySelectorAll('[data-ftab]').forEach(tab => {
    tab.addEventListener('click', () => {
      const lesson = document.getElementById('fan3d-lesson');
      if (!lesson) return;
      lesson.querySelectorAll('.breakdown-tab').forEach(t => t.classList.remove('active'));
      lesson.querySelectorAll('.breakdown-panel').forEach(p => p.classList.remove('active'));
      tab.classList.add('active');
      const panel = document.getElementById('ftab-' + tab.dataset.ftab);
      if (panel) panel.classList.add('active');
    });
  });

  /* ---- Init ---- */
  applyCardTransforms();
  applyPerspective();
})();




/* =========================================================
   23. ANIMATED LOGIN FORM LESSON
   ========================================================= */
(function initLoginForm() {
  const ring = document.getElementById('lf-ring');
  const box = document.getElementById('lf-box');
  const eyeBtn = document.getElementById('lf-eye');
  const pwInput = document.getElementById('lf-password');
  const lfBtn = document.getElementById('lf-btn');
  if (!ring) return;

  /* ---- Generate 60 dash spans for the ring ---- */
  for (let i = 1; i <= 60; i++) {
    const s = document.createElement('span');
    s.style.setProperty('--i', i);
    ring.appendChild(s);
  }

  /* ---- Theme colours ---- */
  const themes = {
    cyan: '#0ef', purple: '#b44fff', green: '#43e97b', orange: '#f97316'
  };
  function applyTheme(name) {
    const color = themes[name] || '#0ef';
    ring.style.setProperty('--lf-accent', color);
    if (box) box.style.setProperty('--lf-accent', color);
    ring.className = ring.className.replace(/theme-\w+/g, '').trim();
    ring.classList.add('theme-' + name);
  }
  document.querySelectorAll('#login-theme-btns .prop-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#login-theme-btns .prop-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      applyTheme(btn.dataset.theme);
      showToast('Theme: ' + btn.textContent + ' 🎨');
    });
  });

  /* ---- Speed ---- */
  document.querySelectorAll('#login-speed-btns .prop-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#login-speed-btns .prop-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      ring.querySelectorAll('span').forEach(s => { s.style.animationDuration = btn.dataset.lspeed; });
      showToast('Ring speed: ' + btn.textContent);
    });
  });

  /* ---- Style (dash / dot / bar) ---- */
  document.querySelectorAll('#login-style-btns .prop-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#login-style-btns .prop-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      ring.classList.remove('ring-dash', 'ring-dot', 'ring-bar');
      ring.classList.add('ring-' + btn.dataset.lstyle);
      showToast('Ring style: ' + btn.textContent);
    });
  });

  /* ---- Password eye toggle ---- */
  eyeBtn && eyeBtn.addEventListener('click', function () {
    if (!pwInput) return;
    var hidden = pwInput.type === 'password';
    pwInput.type = hidden ? 'text' : 'password';
    eyeBtn.style.color = hidden ? 'var(--lf-accent, #0ef)' : 'rgba(255,255,255,0.4)';
  });

  /* ---- Login button ---- */
  lfBtn && lfBtn.addEventListener('click', function () {
    var email = document.getElementById('lf-email') ? document.getElementById('lf-email').value.trim() : '';
    var pw = pwInput ? pwInput.value : '';
    if (!email || !pw) { showToast('Fill in both fields first!'); return; }
    lfBtn.style.transform = 'scale(0.94)';
    setTimeout(function () { lfBtn.style.transform = ''; }, 150);
    showToast('Login successful! (demo)');
  });

  /* ---- Login breakdown tabs ---- */
  document.querySelectorAll('[data-ltab]').forEach(function (tab) {
    tab.addEventListener('click', function () {
      var lesson = document.getElementById('login-lesson');
      if (!lesson) return;
      lesson.querySelectorAll('.breakdown-tab').forEach(function (t) { t.classList.remove('active'); });
      lesson.querySelectorAll('.breakdown-panel').forEach(function (p) { p.classList.remove('active'); });
      tab.classList.add('active');
      var panel = document.getElementById('ltab-' + tab.dataset.ltab);
      if (panel) panel.classList.add('active');
    });
  });

  applyTheme('cyan');
})();

/* =========================================================
   24. INFOGRAPHIC CARD LAYOUT LESSON
   ========================================================= */
(function initInfographic() {
  var cards = document.getElementById('ig-cards');
  if (!cards) return;

  // Layout toggle
  document.querySelectorAll('#ig-layout-btns .prop-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      document.querySelectorAll('#ig-layout-btns .prop-btn').forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      cards.classList.remove('layout-stack', 'layout-grid2');
      cards.classList.add('layout-' + btn.dataset.iglayout);
      showToast('Layout: ' + btn.textContent);
    });
  });

  // Style toggle
  document.querySelectorAll('#ig-style-btns .prop-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      document.querySelectorAll('#ig-style-btns .prop-btn').forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      cards.classList.remove('style-rounded', 'style-sharp', 'style-glass');
      cards.classList.add('style-' + btn.dataset.igstyle);
      showToast('Style: ' + btn.textContent);
    });
  });

  // Animation toggle
  document.querySelectorAll('#ig-anim-btns .prop-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      document.querySelectorAll('#ig-anim-btns .prop-btn').forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      if (btn.dataset.iganim === 'off') {
        cards.classList.add('no-anim');
      } else {
        cards.classList.remove('no-anim');
        // Re-trigger animation
        cards.querySelectorAll('.ig-card').forEach(function (c) {
          c.style.animation = 'none';
          c.offsetHeight; // reflow
          c.style.animation = '';
        });
      }
      showToast('Animation: ' + btn.textContent);
    });
  });

  // Infographic tab handler
  document.querySelectorAll('[data-igtab]').forEach(function (tab) {
    tab.addEventListener('click', function () {
      var lesson = document.getElementById('infographic-lesson');
      if (!lesson) return;
      lesson.querySelectorAll('.breakdown-tab').forEach(function (t) { t.classList.remove('active'); });
      lesson.querySelectorAll('.breakdown-panel').forEach(function (p) { p.classList.remove('active'); });
      tab.classList.add('active');
      var panel = document.getElementById('igtab-' + tab.dataset.igtab);
      if (panel) panel.classList.add('active');
    });
  });
})();

/* =========================================================
   25. FUTURISTIC CALCULATOR LESSON
   ========================================================= */
(function initCalc() {
  var grid = document.getElementById('calc-grid');
  var body = document.getElementById('calc-body');
  var dispInner = document.querySelector('.calc-display-inner');
  var prevEl = document.getElementById('calc-prev');
  var currEl = document.getElementById('calc-curr');
  if (!grid || !body) return;

  /* ---- Calculator state ---- */
  var current = '0';
  var previous = '';
  var operator = null;
  var freshCalc = false;

  function updateDisplay() {
    currEl.textContent = current.length > 12 ? parseFloat(current).toPrecision(8) : current;
    prevEl.textContent = operator ? (previous + ' ' + operator) : '';
  }

  function handleNum(n) {
    if (freshCalc) { current = '0'; freshCalc = false; }
    if (n === '.' && current.includes('.')) return;
    if (current === '0' && n !== '.') { current = n; }
    else { if (current.length < 13) current += n; }
    updateDisplay();
  }

  function handleOp(op) {
    if (operator && !freshCalc) compute();
    previous = current;
    operator = op;
    freshCalc = true;
    updateDisplay();
  }

  function compute() {
    var a = parseFloat(previous), b = parseFloat(current);
    var ops = { '÷': a / b, '×': a * b, '−': a - b, '+': a + b };
    var result = ops[operator];
    if (result === undefined || isNaN(result)) { current = 'Error'; }
    else { current = String(parseFloat(result.toPrecision(10))); }
    operator = null;
    previous = '';
    freshCalc = true;
    updateDisplay();
    // flash
    currEl.style.color = 'var(--calc-accent)';
    setTimeout(function () { currEl.style.color = ''; }, 200);
  }

  grid.addEventListener('click', function (e) {
    var btn = e.target.closest('.cbtn');
    if (!btn) return;
    var a = btn.dataset.action;
    // Ripple
    var r = document.createElement('span');
    r.style.cssText = 'position:absolute;border-radius:50%;background:rgba(255,255,255,0.18);width:60px;height:60px;transform:scale(0);animation:cbtn-ripple 0.4s ease-out;pointer-events:none;top:50%;left:50%;margin:-30px 0 0 -30px';
    btn.appendChild(r);
    r.addEventListener('animationend', function () { r.remove(); });

    if (!isNaN(a) || a === '.') { handleNum(a); }
    else if (a === '=') { if (operator) compute(); }
    else if (a === 'clear') { current = '0'; previous = ''; operator = null; freshCalc = false; updateDisplay(); }
    else if (a === 'sign') { current = String(-parseFloat(current)); updateDisplay(); }
    else if (a === 'percent') { current = String(parseFloat(current) / 100); updateDisplay(); }
    else { handleOp(a); }
  });

  /* Keyboard support */
  document.addEventListener('keydown', function (e) {
    var lesson = document.getElementById('calc-lesson');
    if (!lesson || !lesson.getBoundingClientRect().top < window.innerHeight) return;
    var map = { '0': '0', '1': '1', '2': '2', '3': '3', '4': '4', '5': '5', '6': '6', '7': '7', '8': '8', '9': '9', '.': '.', '/': '÷', '*': '×', '-': '−', '+': '+', 'Enter': '=', '=': '=', 'Backspace': 'del', 'Escape': 'clear' };
    var act = map[e.key];
    if (!act) return;
    if (!isNaN(act) || act === '.') handleNum(act);
    else if (act === '=') { if (operator) compute(); }
    else if (act === 'clear') { current = '0'; previous = ''; operator = null; freshCalc = false; updateDisplay(); }
    else if (act === 'del') { current = current.length > 1 ? current.slice(0, -1) : '0'; updateDisplay(); }
    else handleOp(act);
  });

  /* ---- Theme buttons ---- */
  var themes = { neon: '', cyber: 'theme-cyber', retro: 'theme-retro', matrix: 'theme-matrix' };
  document.querySelectorAll('#calc-theme-btns .prop-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      document.querySelectorAll('#calc-theme-btns .prop-btn').forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      body.classList.remove('theme-cyber', 'theme-retro', 'theme-matrix');
      if (themes[btn.dataset.ctheme]) body.classList.add(themes[btn.dataset.ctheme]);
      showToast('Theme: ' + btn.textContent + ' ✨');
    });
  });

  /* ---- Glow buttons ---- */
  document.querySelectorAll('#calc-glow-btns .prop-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      document.querySelectorAll('#calc-glow-btns .prop-btn').forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      body.classList.remove('glow-low', 'glow-high');
      if (btn.dataset.cglow !== 'mid') body.classList.add('glow-' + btn.dataset.cglow);
      showToast('Glow: ' + btn.textContent);
    });
  });

  /* ---- 3D display toggle ---- */
  document.querySelectorAll('#calc-3d-btns .prop-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      document.querySelectorAll('#calc-3d-btns .prop-btn').forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      if (dispInner) {
        dispInner.classList.toggle('flat', btn.dataset.c3d === 'off');
      }
      showToast('Display 3D: ' + btn.textContent);
    });
  });

  /* ---- Calc tab handler ---- */
  document.querySelectorAll('[data-ctab]').forEach(function (tab) {
    tab.addEventListener('click', function () {
      var lesson = document.getElementById('calc-lesson');
      if (!lesson) return;
      lesson.querySelectorAll('.breakdown-tab').forEach(function (t) { t.classList.remove('active'); });
      lesson.querySelectorAll('.breakdown-panel').forEach(function (p) { p.classList.remove('active'); });
      tab.classList.add('active');
      var panel = document.getElementById('ctab-' + tab.dataset.ctab);
      if (panel) panel.classList.add('active');
    });
  });

  /* Inject ripple keyframe if missing */
  if (!document.getElementById('cbtn-ripple-style')) {
    var s = document.createElement('style');
    s.id = 'cbtn-ripple-style';
    s.textContent = '@keyframes cbtn-ripple { to { transform:scale(3); opacity:0; } }';
    document.head.appendChild(s);
  }

  updateDisplay();
})();

/* =========================================================
   26. 3D PRODUCT CARD TILT LESSON
   ========================================================= */
(function initTiltCard() {
  var wrapper = document.getElementById('tilt-wrapper');
  var card = document.getElementById('tilt-card');
  var glareEl = document.getElementById('tilt-glare');
  var shoe = document.getElementById('tilt-shoe');
  var colorName = document.getElementById('tilt-colorname');
  var addBtn = document.getElementById('tilt-add-btn');
  var imgWrap = card ? card.querySelector('.tilt-img-wrap') : null;
  if (!card || !wrapper) return;

  /* ---- Spring-based tilt ---- */
  var maxTilt = 28;
  var curX = 0, curY = 0, tgtX = 0, tgtY = 0;
  var raf, isHover = false, isFloating = true;

  function lerp(a, b, t) { return a + (b - a) * t; }

  function springLoop() {
    curX = lerp(curX, tgtX, 0.1);
    curY = lerp(curY, tgtY, 0.1);
    card.style.transform = 'rotateX(' + curX + 'deg) rotateY(' + curY + 'deg)';
    if (Math.abs(curX - tgtX) > 0.01 || Math.abs(curY - tgtY) > 0.01 || isHover) {
      raf = requestAnimationFrame(springLoop);
    } else {
      card.style.transform = 'rotateX(0deg) rotateY(0deg)';
      if (isFloating) card.classList.remove('no-float');
    }
  }

  wrapper.addEventListener('mousemove', function (e) {
    var rect = card.getBoundingClientRect();
    var xNorm = (e.clientX - rect.left) / rect.width - 0.5;
    var yNorm = (e.clientY - rect.top) / rect.height - 0.5;
    tgtY = xNorm * maxTilt;
    tgtX = -yNorm * maxTilt;
    /* Update glare */
    if (glareEl && !glareEl.classList.contains('glare-off')) {
      var gx = ((e.clientX - rect.left) / rect.width) * 100;
      var gy = ((e.clientY - rect.top) / rect.height) * 100;
      glareEl.style.background = 'radial-gradient(circle at ' + gx + '% ' + gy + '%, rgba(255,255,255,0.26) 0%, transparent 55%)';
    }
  });

  wrapper.addEventListener('mouseenter', function () {
    isHover = true;
    card.classList.add('no-float', 'tilting');
    cancelAnimationFrame(raf);
    springLoop();
  });

  wrapper.addEventListener('mouseleave', function () {
    isHover = false;
    card.classList.remove('tilting');
    tgtX = 0; tgtY = 0;
    raf = requestAnimationFrame(springLoop);
  });

  /* ---- Tilt strength ---- */
  document.querySelectorAll('#tilt-strength-btns .prop-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      document.querySelectorAll('#tilt-strength-btns .prop-btn').forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      maxTilt = parseInt(btn.dataset.tstrength);
      showToast('Tilt: ' + btn.textContent);
    });
  });

  /* ---- Glare toggle ---- */
  document.querySelectorAll('#tilt-glare-btns .prop-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      document.querySelectorAll('#tilt-glare-btns .prop-btn').forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      if (glareEl) glareEl.classList.toggle('glare-off', btn.dataset.tglare === 'off');
      showToast('Glare: ' + btn.textContent);
    });
  });

  /* ---- Float toggle ---- */
  document.querySelectorAll('#tilt-float-btns .prop-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      document.querySelectorAll('#tilt-float-btns .prop-btn').forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      isFloating = btn.dataset.tfloat === 'on';
      if (!isHover) {
        card.classList.toggle('no-float', !isFloating);
      }
      showToast('Float: ' + btn.textContent);
    });
  });

  /* ---- Color swatches ---- */
  document.querySelectorAll('#tilt-swatches .tilt-swatch').forEach(function (sw) {
    sw.addEventListener('click', function () {
      document.querySelectorAll('#tilt-swatches .tilt-swatch').forEach(function (s) { s.classList.remove('active'); });
      sw.classList.add('active');
      var color = sw.dataset.color;
      var name = sw.dataset.name;
      if (colorName) colorName.textContent = name;
      /* Tint the shoe image area */
      if (imgWrap) {
        var lighter = color === '#ffffff' ? '#f8f8f8' : color + '22';
        imgWrap.style.background = 'linear-gradient(135deg, ' + lighter + ' 0%, ' + color + '11 100%)';
      }
      /* Update add button color */
      if (addBtn) {
        addBtn.style.background = color === '#ffffff' ? '#111' : color;
      }
      showToast(name + ' selected ✓');
    });
  });

  /* ---- Add to cart button ripple ---- */
  addBtn && addBtn.addEventListener('click', function (e) {
    var r = document.createElement('span');
    r.style.cssText = 'position:absolute;border-radius:50%;background:rgba(255,255,255,0.3);width:100px;height:100px;transform:scale(0);animation:cbtn-ripple 0.5s ease-out;pointer-events:none;top:50%;left:50%;margin:-50px 0 0 -50px';
    addBtn.appendChild(r);
    r.addEventListener('animationend', function () { r.remove(); });
    showToast('👟 Added to cart!');
  });

  /* ---- Tilt tabs ---- */
  document.querySelectorAll('[data-ttab]').forEach(function (tab) {
    tab.addEventListener('click', function () {
      var lesson = document.getElementById('tilt-lesson');
      if (!lesson) return;
      lesson.querySelectorAll('.breakdown-tab').forEach(function (t) { t.classList.remove('active'); });
      lesson.querySelectorAll('.breakdown-panel').forEach(function (p) { p.classList.remove('active'); });
      tab.classList.add('active');
      var panel = document.getElementById('ttab-' + tab.dataset.ttab);
      if (panel) panel.classList.add('active');
    });
  });
})();

/* =========================================================
   27. FINGERPRINT SCANNER LESSON
   ========================================================= */
(function initFingerprint() {
  var scanBox = document.getElementById('fp-scan-box');
  var svg = scanBox ? scanBox.querySelector('.fp-svg') : null;
  var statusText = document.getElementById('fp-status-text');
  var dots = scanBox ? scanBox.querySelectorAll('.fp-dot') : [];
  var scanline = document.getElementById('fp-scanline');
  var rings = scanBox ? scanBox.querySelectorAll('.fp-ring') : [];
  if (!scanBox) return;

  /* Current state */
  var state = 'scanning';
  var colorClass = '';

  /* State config */
  var states = {
    scanning: { text: 'SCANNING...', blink: true },
    approved: { text: 'APPROVED ✓', blink: false },
    denied: { text: 'DENIED ✗', blink: false },
    idle: { text: 'PLACE FINGER', blink: false }
  };

  function applyState(s) {
    state = s;
    scanBox.classList.remove('state-scanning', 'state-approved', 'state-denied', 'state-idle');
    scanBox.classList.add('state-' + s);
    if (statusText) {
      statusText.textContent = states[s].text;
      statusText.style.animation = states[s].blink ? '' : 'none';
      statusText.style.opacity = '1';
    }
    /* Dot animation */
    dots.forEach(function (d) {
      d.style.animationPlayState = (s === 'scanning') ? 'running' : 'paused';
      d.style.opacity = (s === 'idle') ? '0.3' : '1';
    });
    /* For denied/approved: flash once then settle */
    if (s === 'denied') {
      setTimeout(function () {
        scanBox.querySelectorAll('.fp-corner').forEach(function (c) {
          c.style.animation = 'none';
        });
      }, 600);
    }
  }

  /* State buttons */
  document.querySelectorAll('#fp-state-btns .prop-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      document.querySelectorAll('#fp-state-btns .prop-btn').forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      applyState(btn.dataset.fpstate);
      showToast('State: ' + btn.textContent);
    });
  });

  /* Color buttons */
  var colorMap = { cyan: '', green: 'color-green', red: 'color-red', gold: 'color-gold' };
  document.querySelectorAll('#fp-color-btns .prop-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      document.querySelectorAll('#fp-color-btns .prop-btn').forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      /* Remove old color class */
      scanBox.classList.remove('color-green', 'color-red', 'color-gold');
      var cls = colorMap[btn.dataset.fpcolor];
      if (cls) scanBox.classList.add(cls);
      showToast('Color: ' + btn.textContent);
    });
  });

  /* Speed buttons — change animation duration on scanline */
  document.querySelectorAll('#fp-speed-btns .prop-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      document.querySelectorAll('#fp-speed-btns .prop-btn').forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      var dur = btn.dataset.fpspeed;
      if (scanline) scanline.style.animationDuration = dur;
      rings.forEach(function (r) { r.style.animationDuration = dur; });
      showToast('Speed: ' + btn.textContent);
    });
  });

  /* Tab handler */
  document.querySelectorAll('[data-fptab]').forEach(function (tab) {
    tab.addEventListener('click', function () {
      var lesson = document.getElementById('fp-lesson');
      if (!lesson) return;
      lesson.querySelectorAll('.breakdown-tab').forEach(function (t) { t.classList.remove('active'); });
      lesson.querySelectorAll('.breakdown-panel').forEach(function (p) { p.classList.remove('active'); });
      tab.classList.add('active');
      var panel = document.getElementById('fptab-' + tab.dataset.fptab);
      if (panel) panel.classList.add('active');
    });
  });

  /* Also: clicking the scanner directly cycles approved → denied → scanning */
  scanBox.addEventListener('click', function () {
    var cycle = ['scanning', 'approved', 'denied', 'idle'];
    var idx = cycle.indexOf(state);
    var next = cycle[(idx + 1) % cycle.length];
    /* Sync button active state */
    document.querySelectorAll('#fp-state-btns .prop-btn').forEach(function (btn) {
      btn.classList.toggle('active', btn.dataset.fpstate === next);
    });
    applyState(next);
    showToast('State: ' + next);
  });

  /* Init */
  applyState('scanning');
})();

/* =========================================================
   28. APPLE-STYLE PRODUCT SHOWCASE LESSON
   ========================================================= */
(function initShowcase() {
  var card = document.getElementById('sc-card');
  var buyBtn = document.getElementById('sc-buy-btn');
  var varTag = document.getElementById('sc-variant-tag');
  var productImg = document.getElementById('sc-product-img');
  if (!card) return;

  /* Light backgrounds (need dark text) */
  var lightBgs = ['#e8e0d4', '#f5f5f5', '#ffffff'];

  /* ---- Color variant buttons ---- */
  document.querySelectorAll('#sc-color-btns .prop-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      document.querySelectorAll('#sc-color-btns .prop-btn').forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      var color = btn.dataset.sccolor;
      var name = btn.dataset.scname;
      card.style.backgroundColor = color;
      /* update buy button text color to match card */
      if (buyBtn) buyBtn.style.color = color;
      /* update variant tag */
      if (varTag) varTag.textContent = name;
      /* check if light bg */
      var isLight = lightBgs.indexOf(color) !== -1 || isColorLight(color);
      card.classList.toggle('light-bg', isLight);
      showToast(name + ' ✓');
    });
  });

  /* Utility: check if a hex color is light */
  function isColorLight(hex) {
    var r = parseInt(hex.slice(1, 3), 16);
    var g = parseInt(hex.slice(3, 5), 16);
    var b = parseInt(hex.slice(5, 7), 16);
    return (r * 299 + g * 587 + b * 114) / 1000 > 150;
  }

  /* ---- Layout toggle ---- */
  document.querySelectorAll('#sc-view-btns .prop-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      document.querySelectorAll('#sc-view-btns .prop-btn').forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      card.classList.remove('layout-left', 'layout-center');
      if (btn.dataset.scview === 'left') card.classList.add('layout-left');
      if (btn.dataset.scview === 'center') card.classList.add('layout-center');
      showToast('Layout: ' + btn.textContent);
    });
  });

  /* ---- Float toggle ---- */
  document.querySelectorAll('#sc-anim-btns .prop-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      document.querySelectorAll('#sc-anim-btns .prop-btn').forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      if (productImg) productImg.classList.toggle('no-float', btn.dataset.scanim === 'off');
      showToast('Animation: ' + btn.textContent);
    });
  });

  /* ---- Buy button: ripple + toast ---- */
  buyBtn && buyBtn.addEventListener('click', function () {
    var r = document.createElement('span');
    r.style.cssText = 'position:absolute;border-radius:50%;background:rgba(0,0,0,0.08);width:120px;height:120px;transform:scale(0);animation:cbtn-ripple 0.5s ease-out;pointer-events:none;top:50%;left:50%;margin:-60px 0 0 -60px';
    buyBtn.appendChild(r);
    r.addEventListener('animationend', function () { r.remove(); });
    showToast('🎧 Added to cart! $779.99');
  });

  /* ---- Showcase tab handler ---- */
  document.querySelectorAll('[data-sctab]').forEach(function (tab) {
    tab.addEventListener('click', function () {
      var lesson = document.getElementById('showcase-lesson');
      if (!lesson) return;
      lesson.querySelectorAll('.breakdown-tab').forEach(function (t) { t.classList.remove('active'); });
      lesson.querySelectorAll('.breakdown-panel').forEach(function (p) { p.classList.remove('active'); });
      tab.classList.add('active');
      var panel = document.getElementById('sctab-' + tab.dataset.sctab);
      if (panel) panel.classList.add('active');
    });
  });
})();

/* =========================================================
   29. SAAS APP LANDING PAGE CAPSTONE
   ========================================================= */
(function initLandingPage() {
  var outer = document.getElementById('lp-outer');
  if (!outer) return;

  /* ---- Section highlight buttons ---- */
  var sectionIds = { hero: 'lp-hero', trust: 'lp-trust', features: 'lp-features', overview: 'lp-overview' };
  document.querySelectorAll('#lp-section-btns .prop-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      document.querySelectorAll('#lp-section-btns .prop-btn').forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      var secId = sectionIds[btn.dataset.lpsec];
      var sec = document.getElementById(secId);
      if (!sec) return;
      /* Remove highlight from all */
      outer.querySelectorAll('.lp-section').forEach(function (s) { s.classList.remove('lp-highlighted'); });
      /* Add highlight, scroll into view */
      sec.classList.add('lp-highlighted');
      sec.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      setTimeout(function () { sec.classList.remove('lp-highlighted'); }, 3000);
      showToast('📌 ' + btn.textContent + ' section highlighted');
    });
  });

  /* ---- Accent color buttons ---- */
  var themes = { purple: '', blue: 'theme-blue', green: 'theme-green', orange: 'theme-orange' };
  document.querySelectorAll('#lp-color-btns .prop-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      document.querySelectorAll('#lp-color-btns .prop-btn').forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      outer.classList.remove('theme-blue', 'theme-green', 'theme-orange');
      if (themes[btn.dataset.lpcolor]) outer.classList.add(themes[btn.dataset.lpcolor]);
      showToast('Theme: ' + btn.textContent + ' ✓');
    });
  });

  /* ---- Landing page code tabs ---- */
  document.querySelectorAll('[data-lptab]').forEach(function (tab) {
    tab.addEventListener('click', function () {
      var lesson = document.getElementById('landing-lesson');
      if (!lesson) return;
      lesson.querySelectorAll('.breakdown-tab').forEach(function (t) { t.classList.remove('active'); });
      lesson.querySelectorAll('.breakdown-panel').forEach(function (p) { p.classList.remove('active'); });
      tab.classList.add('active');
      var panel = document.getElementById('lptab-' + tab.dataset.lptab);
      if (panel) panel.classList.add('active');
    });
  });

  /* ---- Nav CTA ripple ---- */
  var navCta = document.querySelector('.lp-nav-cta');
  navCta && navCta.addEventListener('click', function () {
    showToast('🚀 Sign up flow would launch here!');
  });

  /* ---- Primary buttons ---- */
  document.querySelectorAll('#lp-outer .lp-primary-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      showToast('📱 Redirecting to store...');
    });
  });

  /* ---- Secondary button ---- */
  document.querySelectorAll('#lp-outer .lp-secondary-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      showToast('▶ Demo player would open here!');
    });
  });

  /* ---- Feature cards hover toast (once) ---- */
  document.querySelectorAll('.lp-feat-card').forEach(function (card) {
    var title = card.querySelector('.lp-feat-title');
    card.addEventListener('click', function () {
      showToast((title ? title.textContent : 'Feature') + ' — click opens feature details!');
    });
  });
})();

/* =========================================================
   30. ECLIPSE DARK SaaS ECOSYSTEM PAGE
   ========================================================= */
(function initEclipse() {
  var outer = document.getElementById('ec-outer');
  if (!outer) return;

  /* ---- Orb color themes ---- */
  var orbThemes = { purple: '', cyan: 'orb-cyan', rose: 'orb-rose', gold: 'orb-gold' };
  document.querySelectorAll('#ec-orb-btns .prop-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      document.querySelectorAll('#ec-orb-btns .prop-btn').forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      outer.classList.remove('orb-cyan', 'orb-rose', 'orb-gold');
      if (orbThemes[btn.dataset.ecorb]) outer.classList.add(orbThemes[btn.dataset.ecorb]);
      showToast('Orb: ' + btn.textContent + ' ✓');
    });
  });

  /* ---- Stats count-up animation ---- */
  var animOn = true;
  function countUp() {
    document.querySelectorAll('#ec-outer .ec-stat-big').forEach(function (el) {
      var target = parseFloat(el.dataset.target);
      var suffix = el.dataset.suffix || '';
      var start = 0;
      var dur = 1600;
      var step = 16;
      var steps = dur / step;
      var inc = target / steps;
      var cur = 0;
      var t = setInterval(function () {
        cur = Math.min(cur + inc, target);
        el.textContent = (Number.isInteger(target) ? Math.round(cur) : cur.toFixed(1)) + suffix;
        if (cur >= target) clearInterval(t);
      }, step);
    });
  }

  /* Run count-up when section scrolls into view */
  var statsSection = outer.querySelector('.ec-stats-section');
  var counted = false;
  if (statsSection) {
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting && animOn && !counted) {
          counted = true;
          countUp();
        }
      });
    }, { threshold: 0.3 });
    obs.observe(statsSection);
  }

  /* ---- Stats animation toggle ---- */
  document.querySelectorAll('#ec-anim-btns .prop-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      document.querySelectorAll('#ec-anim-btns .prop-btn').forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      animOn = btn.dataset.ecanim === 'on';
      if (animOn) { counted = false; countUp(); showToast('Count-up enabled!'); }
      else showToast('Static stats');
    });
  });

  /* ---- Sign up form ---- */
  var signupBtn = document.getElementById('ec-signup-btn');
  var emailInput = document.getElementById('ec-email');
  signupBtn && signupBtn.addEventListener('click', function () {
    var val = emailInput ? emailInput.value.trim() : '';
    if (val && val.includes('@')) {
      showToast('🎉 Welcome to Eclipse! Free trial started.');
      if (emailInput) emailInput.value = '';
    } else {
      showToast('📧 Please enter a valid email address');
    }
  });

  /* ---- CTA main button ---- */
  var ctaMain = outer.querySelector('.ec-cta-main');
  ctaMain && ctaMain.addEventListener('click', function () {
    showToast('🚀 7-day free trial would start here!');
  });

  /* ---- Pill CTAs ---- */
  outer.querySelectorAll('.ec-cta-pill').forEach(function (pill) {
    pill.addEventListener('click', function () {
      showToast(pill.textContent + ' module demo');
    });
  });

  /* ---- Eclipse tabs ---- */
  document.querySelectorAll('[data-ectab]').forEach(function (tab) {
    tab.addEventListener('click', function () {
      var lesson = document.getElementById('eclipse-lesson');
      if (!lesson) return;
      lesson.querySelectorAll('.breakdown-tab').forEach(function (t) { t.classList.remove('active'); });
      lesson.querySelectorAll('.breakdown-panel').forEach(function (p) { p.classList.remove('active'); });
      tab.classList.add('active');
      var panel = document.getElementById('ectab-' + tab.dataset.ectab);
      if (panel) panel.classList.add('active');
    });
  });
})();

/* =========================================================
   31. FURNI INTERIOR DESIGN LANDING PAGE
   ========================================================= */
(function initFurni() {
  var outer = document.getElementById('furni-outer');
  if (!outer) return;

  /* ---- Section highlight buttons ---- */
  var sectionIds = {
    hero: 'furni-hero',
    products: 'furni-products',
    features: 'furni-features',
    split: 'furni-split'
  };

  document.querySelectorAll('#furni-sec-btns .prop-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      document.querySelectorAll('#furni-sec-btns .prop-btn').forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      var secId = sectionIds[btn.dataset.furnisec];
      var sec = document.getElementById(secId);
      if (!sec) return;
      /* Remove highlight from all sections */
      outer.querySelectorAll('section, footer').forEach(function (s) { s.classList.remove('furni-section-highlighted'); });
      sec.classList.add('furni-section-highlighted');
      sec.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      setTimeout(function () { sec.classList.remove('furni-section-highlighted'); }, 3000);
      showToast('📌 ' + btn.textContent + ' section highlighted');
    });
  });

  /* ---- Accent color themes ---- */
  var colorThemes = {
    green: '',
    amber: 'theme-amber',
    slate: 'theme-slate',
    rose: 'theme-rose'
  };

  document.querySelectorAll('#furni-color-btns .prop-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      document.querySelectorAll('#furni-color-btns .prop-btn').forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      outer.classList.remove('theme-amber', 'theme-slate', 'theme-rose');
      if (colorThemes[btn.dataset.furnicolor]) outer.classList.add(colorThemes[btn.dataset.furnicolor]);
      showToast('🎨 Theme: ' + btn.textContent + ' ✓');
    });
  });

  /* ---- Code breakdown tabs ---- */
  document.querySelectorAll('[data-furnitab]').forEach(function (tab) {
    tab.addEventListener('click', function () {
      var lesson = document.getElementById('furni-lesson');
      if (!lesson) return;
      lesson.querySelectorAll('.breakdown-tab').forEach(function (t) { t.classList.remove('active'); });
      lesson.querySelectorAll('.breakdown-panel').forEach(function (p) { p.classList.remove('active'); });
      tab.classList.add('active');
      var panel = document.getElementById('furnitab-' + tab.dataset.furnitab);
      if (panel) panel.classList.add('active');
    });
  });

  /* ---- Cart + CTA button interactions ---- */
  var cartBtn = outer.querySelector('.furni-cart-btn');
  cartBtn && cartBtn.addEventListener('click', function () {
    showToast('🛒 Nordic Chair added to cart!');
  });

  outer.querySelectorAll('.furni-btn-primary, .furni-btn-outline').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var txt = btn.textContent.trim();
      if (txt === 'Shop Now') showToast('🛋️ Opening shop catalogue...');
      else if (txt === 'Explore') showToast('✨ Exploring collection...');
      else if (txt === 'Subscribe') showToast('📧 Subscribed! Thank you.');
      else showToast('👆 ' + txt + ' clicked!');
    });
  });

  /* ---- Product card hover ---- */
  outer.querySelectorAll('.furni-prod-card').forEach(function (card) {
    var name = card.querySelector('.furni-prod-name');
    var price = card.querySelector('.furni-prod-price');
    card.addEventListener('click', function (e) {
      if (e.target.classList.contains('furni-cart-btn')) return;
      showToast((name ? name.textContent : 'Item') + ' — ' + (price ? price.textContent : '') + ' · View details');
    });
  });
})();
