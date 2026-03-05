'use strict';
/* ============================================================
   CSS ANIMATION BIBLE — script.js
   Interactive controls for every animation section
   ============================================================ */

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const make = (tag, cls, html = '') => {
  const el = document.createElement(tag);
  if (cls) el.className = cls;
  if (html) el.innerHTML = html;
  return el;
};

/* ── 1. GLOBAL TOOLBAR ────────────────────────────────────── */
function initGlobalBar() {
  const bar = make('div', 'global-bar');
  bar.innerHTML = `
    <div class="gb-left">
      <span class="gb-logo">🎨 Abigail's CSS Bible</span>
    </div>
    <div class="gb-right">
      <label class="gb-item">Speed
        <input type="range" id="g-speed" min="0.2" max="3" step="0.1" value="1">
        <span id="g-speed-val">1×</span>
      </label>
      <button class="g-btn" id="g-pause">⏸ Pause All</button>
      <button class="g-btn" id="g-theme">🌙 Light</button>
    </div>`;
  document.body.prepend(bar);

  let paused = false;
  $('#g-pause').onclick = function () {
    paused = !paused;
    document.body.classList.toggle('anim-paused', paused);
    this.textContent = paused ? '▶ Resume All' : '⏸ Pause All';
  };

  $('#g-speed').oninput = function () {
    const v = parseFloat(this.value);
    $('#g-speed-val').textContent = v.toFixed(1) + '×';
    setGlobalSpeed(v);
  };

  let light = false;
  $('#g-theme').onclick = function () {
    light = !light;
    document.body.classList.toggle('light-mode', light);
    this.textContent = light ? '🌙 Dark' : '🌙 Light';
  };
}

function setGlobalSpeed(v) {
  let s = $('#dyn-speed');
  if (!s) { s = document.createElement('style'); s.id = 'dyn-speed'; document.head.appendChild(s); }
  const d = (1 / v).toFixed(2);
  s.textContent = `body:not(.anim-paused) .anim-box,
  .loader-ring,.loader-dots span,.loader-bars span,
  .progress-bar,.skeleton,.wave-text span,
  .bg-animgrad,.bg-stripes,.bg-radpulse { animation-duration: ${d}s !important; }`;
}

/* ── 2. COPY CODE BUTTONS ─────────────────────────────────── */
function initCopyButtons() {
  $$('.code').forEach(pre => {
    const header = make('div', 'code-header');
    header.innerHTML = `<span class="code-lang">css</span><button class="copy-btn">📋 Copy</button>`;
    pre.before(header);
    header.querySelector('.copy-btn').onclick = function () {
      navigator.clipboard.writeText(pre.textContent.trim()).then(() => {
        this.textContent = '✅ Copied!';
        setTimeout(() => (this.textContent = '📋 Copy'), 2000);
      });
    };
  });
}

/* ── 3. ANIM-BOX: CLICK REPLAY + SPEED ───────────────────── */
function initAnimBoxControls() {
  $$('.anim-box').forEach(box => {
    const strip = make('div', 'ctrl-strip');
    strip.innerHTML = `
      <button class="ctrl-btn pause-btn" title="Play/Pause">⏸</button>
      <input type="range" class="ctrl-slider" min="0.2" max="3" step="0.1" value="1" title="Speed">
      <button class="ctrl-btn replay-btn" title="Replay once">↺</button>`;
    box.closest('.demo')?.appendChild(strip);

    let isPaused = false;
    const pauseBtn  = strip.querySelector('.pause-btn');
    const speedSldr = strip.querySelector('.ctrl-slider');
    const replayBtn = strip.querySelector('.replay-btn');
    const origAnim  = getComputedStyle(box).animation;
    const origDur   = parseFloat(getComputedStyle(box).animationDuration) || 1;

    pauseBtn.onclick = () => {
      isPaused = !isPaused;
      box.style.animationPlayState = isPaused ? 'paused' : 'running';
      pauseBtn.textContent = isPaused ? '▶' : '⏸';
    };

    speedSldr.oninput = function () {
      box.style.animationDuration = (origDur / parseFloat(this.value)).toFixed(2) + 's';
    };

    replayBtn.onclick = () => {
      box.style.animation = 'none';
      void box.offsetWidth; // force reflow
      box.style.animation = '';
      box.style.animationIterationCount = '1';
      box.style.animationPlayState = 'running';
      setTimeout(() => { box.style.animationIterationCount = 'infinite'; }, 3000);
    };
  });
}

/* ── 4. TRANSITION LIVE CONTROLS ─────────────────────────── */
function initTransitionControls() {
  const sec = $('#transitions');
  if (!sec) return;
  const panel = make('div', 'control-panel');
  panel.innerHTML = `
    <p class="cp-title">🎛 Adjust all transitions below in real-time</p>
    <div class="cp-row">
      <label class="cp-label">Duration
        <input type="range" id="t-dur" min="0.1" max="3" step="0.1" value="0.4">
        <span id="t-dur-lbl">0.4s</span>
      </label>
      <label class="cp-label">Timing
        <select id="t-timing">
          <option>ease</option><option>linear</option>
          <option>ease-in</option><option>ease-out</option>
          <option>ease-in-out</option>
          <option value="cubic-bezier(.34,1.56,.64,1)">spring</option>
          <option value="steps(5,end)">steps(5)</option>
        </select>
      </label>
      <label class="cp-label">Delay
        <input type="range" id="t-del" min="0" max="2" step="0.1" value="0">
        <span id="t-del-lbl">0s</span>
      </label>
    </div>`;
  sec.querySelector('.grid').before(panel);

  const apply = () => {
    const d  = $('#t-dur').value;
    const tf = $('#t-timing').value;
    const dl = $('#t-del').value;
    $('#t-dur-lbl').textContent = d + 's';
    $('#t-del-lbl').textContent = dl + 's';
    $$('.box', sec).forEach(b => b.style.transition = `all ${d}s ${tf} ${dl}s`);
  };
  ['#t-dur','#t-timing','#t-del'].forEach(sel => $(sel).addEventListener('input', apply));
}

/* ── 5. FILTER INTENSITY SLIDERS ─────────────────────────── */
function initFilterSliders() {
  const configs = [
    { sel: '.f-blur',       fn: v => `blur(${v}px)`,         min:0, max:10,  step:.5 },
    { sel: '.f-bright',     fn: v => `brightness(${v})`,     min:.5,max:3,   step:.1 },
    { sel: '.f-grayscale',  fn: v => `grayscale(${v})`,      min:0, max:1,   step:.05},
    { sel: '.f-sepia',      fn: v => `sepia(${v})`,          min:0, max:1,   step:.05},
    { sel: '.f-invert',     fn: v => `invert(${v})`,         min:0, max:1,   step:.05},
    { sel: '.f-dropshadow', fn: v => `drop-shadow(0 0 ${v}px #a78bfa) drop-shadow(0 0 ${v*2}px #f472b6)`, min:0, max:25, step:1 },
  ];
  configs.forEach(({ sel, fn, min, max, step }) => {
    $$(sel).forEach(box => {
      const mid = ((min + max) / 2).toFixed(1);
      const strip = make('div', 'ctrl-strip');
      strip.innerHTML = `<input type="range" class="ctrl-slider full" min="${min}" max="${max}" step="${step}" value="${min}">`;
      box.closest('.demo')?.appendChild(strip);
      box.style.transition = 'filter .3s';
      strip.querySelector('input').oninput = function () {
        box.style.filter = fn(parseFloat(this.value));
      };
    });
  });
}

/* ── 6. TRANSFORM SLIDERS ─────────────────────────────────── */
function initTransformSliders() {
  [
    { sel:'.tr-tx',    min:0,   max:80,  v:40,  fn: v=>`translateX(${v}px)` },
    { sel:'.tr-ty',    min:0,   max:40,  v:20,  fn: v=>`translateY(${v}px)` },
    { sel:'.tr-scale', min:.5,  max:2.5, v:1.5, step:.05, fn: v=>`scale(${v})` },
    { sel:'.tr-rotate',min:0,   max:360, v:90,  fn: v=>`rotate(${v}deg)` },
    { sel:'.tr-skewx', min:-30, max:30,  v:0,   fn: v=>`skewX(${v}deg)` },
    { sel:'.tr-scalex',min:.2,  max:2.5, v:1,   step:.05, fn: v=>`scaleX(${v})` },
  ].forEach(({ sel, min, max, v, step=1, fn }) => {
    $$(sel).forEach(box => {
      const strip = make('div', 'ctrl-strip');
      strip.innerHTML = `<input type="range" class="ctrl-slider full" min="${min}" max="${max}" step="${step}" value="${min}">`;
      box.closest('.demo')?.appendChild(strip);
      box.style.transition = 'transform .25s ease';
      strip.querySelector('input').oninput = function () {
        box.style.transform = fn(parseFloat(this.value));
      };
    });
  });
}

/* ── 7. 3D MOUSE TILT ────────────────────────────────────── */
function init3DTilt() {
  $$('.tr-perspective, .tr-rotatex, .tr-rotatey').forEach(box => {
    const card = box.closest('.card');
    if (!card || card._tiltDone) return;
    card._tiltDone = true;
    card.addEventListener('mousemove', e => {
      const r = card.getBoundingClientRect();
      const x = ((e.clientY - r.top)  / r.height - .5) * 30;
      const y = ((e.clientX - r.left) / r.width  - .5) * -30;
      box.style.transform = `perspective(500px) rotateX(${x}deg) rotateY(${y}deg)`;
      box.style.transition = 'transform .05s linear';
    });
    card.addEventListener('mouseleave', () => {
      box.style.transition = 'transform .5s ease';
      box.style.transform = '';
    });
    box.closest('.demo')?.appendChild(make('p','hint-note','🖱️ Move mouse over card'));
  });
}

/* ── 8. TYPEWRITER EDITOR ────────────────────────────────── */
function initTypewriterEditor() {
  const tw = $('.typewriter');
  if (!tw) return;
  const demo = tw.closest('.demo');
  if (!demo) return;
  const strip = make('div', 'ctrl-strip col');
  strip.innerHTML = `
    <input type="text" class="text-editor" value="Hello, I am Abigail!" maxlength="50">
    <button class="ctrl-btn apply-btn">▶ Apply</button>`;
  demo.appendChild(strip);

  strip.querySelector('.apply-btn').onclick = () => {
    const txt = strip.querySelector('.text-editor').value;
    tw.style.animation = 'none';
    tw.textContent = txt;
    void tw.offsetWidth;
    const steps = txt.length || 1;
    const dur = Math.max(1.5, steps * 0.1).toFixed(1);
    tw.style.animation = `typewrite ${dur}s steps(${steps},end) infinite, blinkCursor .75s step-end infinite`;
  };
}

/* ── 9. CLIP-PATH SHAPE CYCLER ───────────────────────────── */
function initClipCycler() {
  const shapes = [
    ['Circle',   'circle(50%)'],
    ['Diamond',  'polygon(50% 0%,100% 50%,50% 100%,0 50%)'],
    ['Triangle', 'polygon(50% 0%,100% 100%,0% 100%)'],
    ['Star',     'polygon(50% 0%,61% 35%,98% 35%,68% 57%,79% 91%,50% 70%,21% 91%,32% 57%,2% 35%,39% 35%)'],
    ['Arrow',    'polygon(0% 20%,60% 20%,60% 0%,100% 50%,60% 100%,60% 80%,0% 80%)'],
    ['Pentagon', 'polygon(50% 0%,100% 38%,82% 100%,18% 100%,0% 38%)'],
    ['Full',     'inset(0 round 8px)'],
  ];
  $$('.clip-box').forEach(box => {
    let idx = 0;
    box.style.cursor = 'pointer';
    box.style.transition = 'clip-path .5s cubic-bezier(.34,1.56,.64,1), background .4s';
    box.title = 'Click to cycle shapes';
    box.onclick = () => {
      idx = (idx + 1) % shapes.length;
      box.style.clipPath = shapes[idx][1];
      box.textContent = shapes[idx][0];
      box.style.animation = 'none';
    };
    box.closest('.demo')?.appendChild(make('p','hint-note','👆 Click to cycle shapes'));
  });
}

/* ── 10. COLOR PICKERS ───────────────────────────────────── */
function initColorPickers() {
  $$('.a-grad,.a-aurora').forEach(box => {
    const strip = make('div', 'ctrl-strip');
    strip.innerHTML = `
      <input type="color" class="color-pick" value="#a78bfa" title="Color 1">
      <input type="color" class="color-pick" value="#f472b6" title="Color 2">
      <input type="color" class="color-pick" value="#60a5fa" title="Color 3">`;
    box.closest('.demo')?.appendChild(strip);
    const [c1, c2, c3] = strip.querySelectorAll('input');
    const update = () => {
      box.style.background = `linear-gradient(270deg,${c1.value},${c2.value},${c3.value},${c1.value})`;
      box.style.backgroundSize = '400%';
    };
    [c1,c2,c3].forEach(c => c.oninput = update);
  });
  $$('.a-neon').forEach(box => {
    const strip = make('div', 'ctrl-strip');
    strip.innerHTML = `<input type="color" class="color-pick" value="#a78bfa" title="Glow color">`;
    box.closest('.demo')?.appendChild(strip);
    strip.querySelector('input').oninput = function () {
      box.style.borderColor = this.value;
      box.style.boxShadow = `0 0 20px ${this.value}`;
    };
  });
}

/* ── 11. CLICK-TO-TRIGGER ANIMATIONS ────────────────────── */
function initClickTriggers() {
  const map = {
    '.a-heartbeat': 'heartbeat .6s ease',
    '.a-rubber':    'rubber .6s ease',
    '.a-pop':       'pop .5s cubic-bezier(.34,1.56,.64,1)',
    '.a-bounce':    'bounce 1s ease',
    '.a-shake':     'shake .5s ease',
    '.a-jello':     'jello .8s ease',
    '.a-wobble':    'wobble .6s ease',
    '.a-tada':      'tada .8s ease',
  };
  Object.entries(map).forEach(([sel, anim]) => {
    $$(sel).forEach(box => {
      box.style.cursor = 'pointer';
      box.title = 'Click to trigger!';
      box.onclick = () => {
        box.style.animation = 'none';
        void box.offsetWidth;
        box.style.animation = anim;
        box.addEventListener('animationend', () => {
          box.style.animation = sel.slice(1); // restore class-based
        }, { once: true });
      };
      box.closest('.demo')?.appendChild(make('p','hint-note','👆 Click to trigger'));
    });
  });
}

/* ── 12. PROGRESS BAR SPEED ─────────────────────────────── */
function initProgressControl() {
  $$('.progress-bar').forEach(bar => {
    const demo = bar.closest('.demo');
    if (!demo) return;
    const strip = make('div', 'ctrl-strip');
    strip.innerHTML = `<span class="ctrl-lbl">Speed:</span>
      <input type="range" class="ctrl-slider full" min="0.3" max="5" step="0.1" value="2">`;
    demo.appendChild(strip);
    strip.querySelector('input').oninput = function () {
      bar.style.animationDuration = this.value + 's';
    };
  });
}

/* ── 13. WAVE TEXT SPEED ─────────────────────────────────── */
function initWaveSpeed() {
  const wt = $('.wave-text');
  if (!wt) return;
  const strip = make('div', 'ctrl-strip');
  strip.innerHTML = `<span class="ctrl-lbl">Wave speed:</span>
    <input type="range" class="ctrl-slider full" min="0.3" max="3" step="0.1" value="1.2">`;
  wt.closest('.demo')?.appendChild(strip);
  strip.querySelector('input').oninput = function () {
    $$('span', wt).forEach(s => s.style.animationDuration = this.value + 's');
  };
}

/* ── 14. LOADER PAUSE BUTTONS ────────────────────────────── */
function initLoaderPause() {
  $$('.loader-ring, .loader-dual, .loader-grad-ring').forEach(el => {
    const demo = el.closest('.demo');
    if (!demo || demo._loaderDone) return;
    demo._loaderDone = true;
    const strip = make('div', 'ctrl-strip');
    strip.innerHTML = `<button class="ctrl-btn">⏸ Pause</button>`;
    demo.appendChild(strip);
    let paused = false;
    strip.querySelector('button').onclick = function () {
      paused = !paused;
      $$('*', demo).forEach(child => {
        if (!child.closest('.ctrl-strip')) child.style.animationPlayState = paused ? 'paused' : 'running';
      });
      this.textContent = paused ? '▶ Resume' : '⏸ Pause';
    };
  });
}

/* ── 15. LETTER SPACING CONTROL ──────────────────────────── */
function initLetterSpacingControl() {
  $$('.a-letterspacing').forEach(box => {
    const demo = box.closest('.demo');
    if (!demo) return;
    const strip = make('div', 'ctrl-strip');
    strip.innerHTML = `
      <button class="ctrl-btn ls-pause">⏸</button>
      <input type="range" class="ctrl-slider full" min="0" max="26" step="1" value="0" title="Letter spacing">`;
    demo.appendChild(strip);
    let paused = false;
    strip.querySelector('.ls-pause').onclick = function () {
      paused = !paused;
      box.style.animationPlayState = paused ? 'paused' : 'running';
      this.textContent = paused ? '▶' : '⏸';
    };
    strip.querySelector('input').oninput = function () {
      box.style.animation = 'none';
      box.style.letterSpacing = this.value + 'px';
    };
  });
}

/* ── 16. SECTION IDs + TOOLTIP for Cheatsheet codes ─────── */
function initCheatCopy() {
  $$('.cheat-group code').forEach(code => {
    code.style.cursor = 'pointer';
    code.title = 'Click to copy';
    code.onclick = function () {
      navigator.clipboard.writeText(this.textContent.trim()).then(() => {
        const orig = this.textContent;
        this.textContent = '✅ Copied!';
        setTimeout(() => (this.textContent = orig), 1500);
      });
    };
  });
}

/* ── PAUSED STATE via CSS ────────────────────────────────── */
(function injectPausedStyle() {
  const s = document.createElement('style');
  s.textContent = `
    body.anim-paused .anim-box,
    body.anim-paused .loader-ring,
    body.anim-paused .loader-dots span,
    body.anim-paused .loader-bars span,
    body.anim-paused .progress-bar,
    body.anim-paused .skeleton,
    body.anim-paused .bg-animgrad,
    body.anim-paused .bg-stripes,
    body.anim-paused .wave-text span,
    body.anim-paused .bg-radpulse { animation-play-state: paused !important; }
    body.light-mode { --bg:#f0f0f8; --card:#ffffff; --card2:#e8e8f0; --border:rgba(0,0,0,.1); --text:#1a1a30; --muted:rgba(0,0,0,.5); }
    body.light-mode .global-bar { background: rgba(240,240,255,.95); border-color: rgba(0,0,0,.1); color: #1a1a30; }
    body.light-mode .code { background:#1a1a2e; }
  `;
  document.head.appendChild(s);
})();

/* ── INIT ────────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  initGlobalBar();
  initCopyButtons();
  initAnimBoxControls();
  initTransitionControls();
  initFilterSliders();
  initTransformSliders();
  init3DTilt();
  initTypewriterEditor();
  initClipCycler();
  initColorPickers();
  initClickTriggers();
  initProgressControl();
  initWaveSpeed();
  initLoaderPause();
  initLetterSpacingControl();
  initCheatCopy();
});
