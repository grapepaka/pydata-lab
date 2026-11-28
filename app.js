/* PyData Lab: page UI, the Python runtime (Pyodide in a Web Worker) and the grader.
   Course content lives in content.js and the practice files in data.js. */
(() => {
'use strict';

const PYODIDE_URL = 'https://cdn.jsdelivr.net/pyodide/v0.27.8/full/';
const TIME_LIMIT_MS = 20000;
const MAX_STREAM = 20000;
const XP = { 'ง่าย': 10, 'กลาง': 20, 'ยาก': 30, exam: 50 };
const EXAM_UNLOCK = 3; // exercises to pass before a level's exam opens

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const store = {
  get(k, d) { try { const v = localStorage.getItem('pdl:' + k); return v == null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem('pdl:' + k, JSON.stringify(v)); } catch {} },
  clear(prefix) { try { Object.keys(localStorage).filter(k => k.startsWith('pdl:' + prefix)).forEach(k => localStorage.removeItem(k)); } catch {} },
};
const ICON = {
  check: '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 6.2 5 8.5l4.5-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  cross: '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="m3 3 6 6M9 3 3 9" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  lock: '<svg viewBox="0 0 12 12" aria-hidden="true"><rect x="2" y="5.5" width="8" height="5.5" rx="1" fill="currentColor"/><path d="M4 5.5V4a2 2 0 0 1 4 0v1.5" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>',
  book: '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2 2.5h3.2c.5 0 .8.3.8.8V10c0-.4-.4-.7-.8-.7H2zM10 2.5H6.8c-.5 0-.8.3-.8.8V10c0-.4.4-.7.8-.7H10z" fill="none" stroke="currentColor" stroke-width="1.2"/></svg>',
};

/* ---------- course index ---------- */
const LEVELS = window.COURSE.levels;
const TIERS = window.COURSE.tiers;
const TASKS = new Map();
LEVELS.forEach((lv, li) => {
  lv.no = li + 1;
  lv.exercises.forEach((t, i) => Object.assign(t, { id: `${lv.id}-${i + 1}`, kind: 'exercise', level: lv, label: `${lv.no}.${i + 1}`, xp: XP[t.diff] }));
  lv.exam.forEach((t, i) => Object.assign(t, { id: `${lv.id}-x${i + 1}`, kind: 'exam', level: lv, label: `${i + 1}`, xp: XP.exam }));
  [...lv.exercises, ...lv.exam].forEach(t => TASKS.set(t.id, t));
});

/* ---------- progress ---------- */
const P = Object.assign({ passed: {}, fails: {}, hints: {} }, store.get('progress', {}));
const saveP = () => store.set('progress', P);
let teacher = store.get('teacher', false);
const isPassed = t => !!P.passed[t.id];
const exPassed = lv => lv.exercises.filter(isPassed).length;
const examNeed = lv => Math.min(EXAM_UNLOCK, lv.exercises.length);
const examDone = lv => lv.exam.every(isPassed);
const levelOpen = lv => teacher || lv.no === 1 || examDone(LEVELS[lv.no - 2]);
const examOpen = lv => teacher || exPassed(lv) >= examNeed(lv);
const totalXP = () => [...TASKS.values()].filter(isPassed).reduce((a, t) => a + t.xp, 0);
const isPass = r => r.ok && !r.test_error && r.checks.length > 0 && r.checks.every(c => c.ok);

// Preludes are hidden setup code (e.g. building shop.db) added only when the code or tests need them.
const PRELUDES = (window.COURSE.preludes || []).map(p => ({ re: new RegExp(p.when), code: p.code }));
function setupFor(code, t, tests) {
  const src = code + '\n' + (tests || '');
  return [...PRELUDES.filter(p => p.re.test(src)).map(p => p.code), t && t.setup].filter(Boolean).join('\n');
}

/* =====================================================================
   Python runtime. The worker source is this function's text, loaded from
   a blob URL so the app also works when index.html is opened from disk.
   ===================================================================== */
function workerMain() {
  let py = null, files = {}, runId = null, queue = Promise.resolve();
  const post = m => self.postMessage(m);
  const thai = t => String(t).replace(/^Loading/, 'กำลังโหลด').replace(/^Loaded/, 'โหลดแล้ว');

  async function init(m) {
    files = m.files;
    post({ type: 'status', state: 'loading', text: 'กำลังโหลด Python…' });
    importScripts(m.url + 'pyodide.js');
    py = await loadPyodide({
      indexURL: m.url,
      stdout: s => post({ type: 'out', id: runId, stream: 'stdout', text: s + '\n' }),
      stderr: s => post({ type: 'out', id: runId, stream: 'stderr', text: s + '\n' }),
    });
    py.runPython(m.runner);
    post({ type: 'ready', version: py.runPython('import sys; sys.version.split()[0]') });
  }
  async function loadImports(src) {
    if (!src) return;
    try {
      await py.loadPackagesFromImports(src, { messageCallback: t => post({ type: 'status', state: 'busy', text: thai(t) }) });
    } catch (e) { /* a syntax error here shows up later as a proper traceback */ }
  }
  async function run(m) {
    runId = m.id;
    try {
      for (const [name, text] of Object.entries(files)) py.FS.writeFile(name, text);
      await loadImports(m.setup);
      await loadImports(m.code);
      await loadImports(m.tests);
      post({ type: 'started', id: m.id });
      post({ type: 'status', state: 'busy', text: 'กำลังรันโค้ด…' });
      const fn = py.globals.get('_pdl_run');
      const json = fn(m.code, m.setup || '', m.tests || '');
      fn.destroy();
      post({ type: 'result', id: m.id, result: JSON.parse(json) });
    } catch (e) {
      post({ type: 'result', id: m.id, result: { ok: false, error: String((e && e.message) || e), checks: [], figures: [] } });
    }
    runId = null;
    post({ type: 'status', state: 'ready' });
  }
  // First imports are slow, so preloading also imports the modules lessons use.
  const IMPORTS = { matplotlib: 'import matplotlib.pyplot', scipy: 'import scipy.stats', 'scikit-learn': 'import sklearn.linear_model, sklearn.model_selection, sklearn.ensemble, sklearn.compose' };
  async function preload(m) {
    if (!m.pkgs.length) return;
    try {
      await py.loadPackage(m.pkgs, { messageCallback: t => post({ type: 'status', state: 'busy', text: thai(t) }) });
      py.runPython(m.pkgs.map(p => IMPORTS[p] || 'import ' + p).join('\n'));
    } catch (e) { /* the next run reports a missing package itself */ }
    post({ type: 'status', state: 'ready' });
  }
  self.onmessage = e => {
    const m = e.data;
    const job = m.type === 'init' ? () => init(m) : m.type === 'run' ? () => run(m) : () => preload(m);
    queue = queue.then(job).catch(err => post({ type: 'fatal', error: String((err && err.message) || err) }));
  };
}

const Runtime = {
  worker: null, version: '', seq: 0, job: null, timer: null, pkgs: [], loaded: new Set(),
  start() {
    const src = '(' + workerMain.toString() + ')()';
    this.worker = new Worker(URL.createObjectURL(new Blob([src], { type: 'text/javascript' })));
    this.worker.onmessage = e => this.receive(e.data);
    this.worker.onerror = () => setStatus('error', 'เริ่ม Python ไม่สำเร็จ');
    this.loaded = new Set();
    this.worker.postMessage({ type: 'init', url: PYODIDE_URL, files: window.COURSE_FILES, runner: $('#py-runner').textContent });
    if (this.pkgs.length) this.preload(this.pkgs);
  },
  preload(pkgs) {
    this.pkgs = pkgs;
    const todo = pkgs.filter(p => !this.loaded.has(p));
    if (!todo.length) return;
    todo.forEach(p => this.loaded.add(p));
    this.worker.postMessage({ type: 'preload', pkgs: todo });
  },
  run(code, opts = {}) {
    return new Promise(resolve => {
      const id = ++this.seq;
      this.job = { id, resolve, limit: opts.timeLimit || TIME_LIMIT_MS, onOut: opts.onOut || (() => {}), onStart: opts.onStart || (() => {}) };
      this.worker.postMessage({ type: 'run', id, code, setup: opts.setup || '', tests: opts.tests || '' });
    });
  },
  stop(message) {
    clearTimeout(this.timer);
    const job = this.job;
    this.job = null;
    this.worker.terminate();
    setStatus('loading', 'กำลังเริ่ม Python ใหม่…');
    this.start();
    if (job) job.resolve({ ok: false, stopped: true, error: message, checks: [], figures: [] });
  },
  receive(m) {
    const job = this.job;
    const mine = job && m.id === job.id;
    if (m.type === 'status') setStatus(m.state, m.text);
    else if (m.type === 'ready') { this.version = m.version; setStatus('ready'); }
    else if (m.type === 'fatal') { setStatus('error', 'โหลด Python ไม่สำเร็จ ตรวจอินเทอร์เน็ตแล้วรีเฟรชหน้า'); console.error(m.error); }
    else if (m.type === 'out' && mine) job.onOut(m.stream, m.text);
    else if (m.type === 'started' && mine) {
      job.onStart();
      clearTimeout(this.timer);
      this.timer = setTimeout(() => this.stop(`โค้ดทำงานนานเกิน ${job.limit / 1000} วินาทีจึงถูกหยุด อาจมี loop ที่ไม่มีวันจบ`), job.limit);
    } else if (m.type === 'result' && mine) {
      clearTimeout(this.timer);
      this.job = null;
      job.resolve(m.result);
    }
  },
};

function setStatus(state, text) {
  const el = $('#rt');
  el.dataset.state = state;
  const label = text || { loading: 'กำลังโหลด Python…', ready: `Python ${Runtime.version} พร้อม`, busy: 'กำลังทำงาน…', error: 'Python มีปัญหา' }[state];
  $('#rtText').textContent = label;
  el.title = label;
}

/* ---------- helpers ---------- */
const KW = new Set(['import', 'as', 'from', 'def', 'return', 'for', 'in', 'if', 'else', 'elif', 'True', 'False', 'None', 'and', 'or', 'not', 'lambda', 'with', 'while', 'is', 'pass']);
function hl(code) {
  const re = /(#[^\n]*)|("(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*')|(\b\d+(?:\.\d+)?\b)|([A-Za-z_]\w*)/g;
  let out = '', last = 0, m;
  while ((m = re.exec(code))) {
    out += esc(code.slice(last, m.index));
    const t = m[0];
    if (m[1]) out += `<span class="t-c">${esc(t)}</span>`;
    else if (m[2]) out += `<span class="t-s">${esc(t)}</span>`;
    else if (m[3]) out += `<span class="t-n">${t}</span>`;
    else if (KW.has(t)) out += `<span class="t-k">${t}</span>`;
    else if (code[re.lastIndex] === '(') out += `<span class="t-f">${t}</span>`;
    else out += t;
    last = re.lastIndex;
  }
  return out + esc(code.slice(last));
}

const ERR_TIPS = {
  NameError: 'เรียกใช้ชื่อตัวแปรหรือฟังก์ชันที่ยังไม่ได้สร้าง ตรวจตัวสะกด ตัวพิมพ์เล็กใหญ่ และลำดับบรรทัด',
  SyntaxError: 'รูปแบบคำสั่งไม่ถูกต้อง เช่น ลืมปิดวงเล็บ ลืม : หลัง if/for/def หรือเครื่องหมายคำพูดไม่ครบคู่',
  IndentationError: 'ย่อหน้าไม่ตรงกัน บรรทัดในบล็อก if/for/def ต้องย่อหน้าเท่ากัน (4 ช่องว่าง)',
  TypeError: 'ชนิดข้อมูลไม่ตรงกับที่คำสั่งต้องการ เช่น บวกข้อความกับตัวเลข หรือส่งค่าเข้าฟังก์ชันผิดจำนวน',
  KeyError: 'ไม่มี key หรือชื่อคอลัมน์นี้ ตรวจตัวสะกดของชื่อ (ตัวพิมพ์เล็กใหญ่มีผล)',
  IndexError: 'ตำแหน่งที่ขอเกินขนาดของข้อมูล index เริ่มที่ 0 และตัวสุดท้ายคือ -1',
  ZeroDivisionError: 'มีการหารด้วยศูนย์',
  AttributeError: 'ข้อมูลชนิดนี้ไม่มีคำสั่งหรือคุณสมบัตินั้น ตรวจว่าตัวแปรเป็นชนิดที่คิดไว้จริงไหม',
  ValueError: 'ค่าที่ส่งเข้าไปไม่เหมาะกับคำสั่ง ถ้าใช้เงื่อนไขกับ array หรือ DataFrame ให้ใช้ & | และใส่วงเล็บแต่ละเงื่อนไข',
  ModuleNotFoundError: 'ไม่มีไลบรารีนี้ในเว็บ ใช้ได้ numpy, pandas, matplotlib, scipy, scikit-learn และไลบรารีมาตรฐานของ Python',
  RuntimeError: 'เกิดปัญหาระหว่างรัน อ่านข้อความด้านบนเพื่อดูสาเหตุ',
};
function errorInfo(tb) {
  const lines = tb.trim().split('\n');
  const last = lines[lines.length - 1];
  const type = (last.match(/^(\w+)(?::|$)/) || [])[1];
  const lineNos = [...tb.matchAll(/File "<โค้ดของคุณ>", line (\d+)/g)].map(m => +m[1]);
  let tip = ERR_TIPS[type] || '';
  if (/ellipsis/.test(last) || /'ellipsis'/.test(tb)) tip = 'ในโค้ดยังมี <code>...</code> ที่ต้องแทนด้วยคำตอบของคุณ';
  return { type, tip, line: lineNos.length ? lineNos[lineNos.length - 1] : null };
}

/* ---------- editor ---------- */
let cm, errMark = null;
const UI = { mode: null, lv: null, item: null, running: false, key: null };

function initEditor() {
  const tab = c => c.somethingSelected() ? c.indentSelection('add') : c.replaceSelection(' '.repeat(c.getOption('indentUnit')), 'end');
  cm = CodeMirror($('#editor'), {
    mode: 'python', theme: 'pdl', lineNumbers: true, indentUnit: 4, tabSize: 4, indentWithTabs: false,
    matchBrackets: true, autoCloseBrackets: true,
    extraKeys: {
      'Ctrl-Enter': () => runCode(false), 'Cmd-Enter': () => runCode(false),
      'Shift-Ctrl-Enter': () => runCode(true), 'Shift-Cmd-Enter': () => runCode(true),
      Tab: tab, 'Shift-Tab': c => c.indentSelection('subtract'),
    },
  });
  let t;
  cm.on('change', () => { clearTimeout(t); t = setTimeout(saveDraft, 400); clearErrLine(); });
}
function saveDraft() { if (UI.key) store.set('draft:' + UI.key, cm.getValue()); }
function loadEditor(key, fallback) {
  saveDraft();
  UI.key = null;
  cm.setValue(store.get('draft:' + key, fallback));
  cm.clearHistory();
  UI.key = key;
  clearErrLine();
}
function clearErrLine() { if (errMark !== null) { cm.removeLineClass(errMark, 'background', 'cm-errline'); errMark = null; } }

/* ---------- routing ---------- */
function parseHash() {
  const h = decodeURIComponent(location.hash.slice(1));
  if (h === 'play') return { mode: 'play' };
  const m = h.match(/^L-(\w+)(?:\/([\w-]+))?$/);
  const lv = m && LEVELS.find(l => l.id === m[1]);
  if (lv) return { mode: 'work', lv, item: m[2] || 'intro' };
  return { mode: 'map' };
}
function go(hash) {
  if (location.hash === '#' + hash) route(); else location.hash = hash;
}
function route() {
  const r = parseHash();
  $$('[data-nav]').forEach(a => a.setAttribute('aria-current', a.dataset.nav === (r.mode === 'play' ? 'play' : 'map') ? 'page' : 'false'));
  if (r.mode === 'work') {
    if (!levelOpen(r.lv)) return go('map');
    let item = r.item === 'intro' ? 'intro' : TASKS.get(r.item);
    if (!item || (item !== 'intro' && item.level !== r.lv)) item = 'intro';
    if (item !== 'intro' && item.kind === 'exam' && !examOpen(r.lv)) item = 'intro';
    openWork(r.lv, item);
  } else if (r.mode === 'play') openPlay();
  else openMap();
}

/* ---------- map ---------- */
function resumeTarget() {
  for (const lv of LEVELS) {
    if (!levelOpen(lv) || examDone(lv)) continue;
    return { lv, t: lv.exercises.find(t => !isPassed(t)) || lv.exam.find(t => !isPassed(t)) };
  }
  return null;
}
function openMap() {
  saveDraft();
  UI.mode = 'map';
  $('#view-work').hidden = true;
  const v = $('#view-map');
  v.hidden = false;
  const done = [...TASKS.values()].filter(isPassed).length;
  const levelsDone = LEVELS.filter(examDone).length;
  const rt = resumeTarget();
  const started = done > 0;
  const cta = rt
    ? `<a class="btn primary" href="#L-${rt.lv.id}${started ? '/' + rt.t.id : ''}">${started ? `เรียนต่อ: ${rt.t.kind === 'exam' ? `ด่านทดสอบระดับ ${rt.lv.no}` : `แบบฝึก ${rt.t.label}`}` : 'เริ่มระดับ 1'}</a>`
    : '<span class="pill good">จบหลักสูตรแล้ว</span>';
  v.innerHTML = `
    <div class="map-hero">
      <div>
        <p class="eyebrow">Python สำหรับ Data Science</p>
        <h1>เขียนโค้ดจริง ตรวจผลทันที จากพื้นฐานถึง Machine Learning</h1>
        <p class="lead">${LEVELS.length} ระดับใน 3 ช่วง ทุกข้อมีตัวแก้โค้ดที่รัน Python, NumPy, pandas, Matplotlib, SciPy และ scikit-learn จริงในเบราว์เซอร์ ทำแบบฝึกให้ผ่านแล้วผ่านด่านทดสอบเพื่อปลดล็อกระดับถัดไป</p>
        <div class="btn-row">${cta}<a class="btn" href="#play">เปิดสนามฝึกอิสระ</a></div>
      </div>
      <div class="stats">
        <div class="stat"><b>${totalXP()}</b><span>XP</span></div>
        <div class="stat"><b>${done}/${TASKS.size}</b><span>ข้อที่ผ่าน</span></div>
        <div class="stat"><b>${levelsDone}/${LEVELS.length}</b><span>ระดับที่ผ่าน</span></div>
      </div>
    </div>
    ${TIERS.map(tierSection).join('')}
    <div class="howto">
      <div><b>1 · อ่านบทนำ</b><p>แต่ละระดับเริ่มด้วยตัวอย่างสั้น ๆ กดเปิดในตัวแก้โค้ดแล้วลองแก้ดูได้ทันที</p></div>
      <div><b>2 · ทำแบบฝึก</b><p>เขียนโค้ดแล้วกดส่งตรวจ ระบบบอกว่าผ่านข้อไหน ไม่ผ่านข้อไหน พร้อมคำใบ้</p></div>
      <div><b>3 · ผ่านด่านทดสอบ</b><p>ผ่านแบบฝึกอย่างน้อย ${EXAM_UNLOCK} ข้อเพื่อเปิดด่าน ผ่านทุกข้อในด่านเพื่อปลดล็อกระดับถัดไป</p></div>
    </div>`;
  updateXP();
}
function tierSection(tier) {
  const lvls = LEVELS.filter(l => l.tier === tier.id);
  if (!lvls.length) return '';
  const done = lvls.filter(examDone).length;
  return `<section class="tier">
    <div class="tier-head"><h2>${esc(tier.title)}</h2><span class="tier-range">ระดับ ${lvls[0].no}–${lvls[lvls.length - 1].no} · ผ่านแล้ว ${done}/${lvls.length}</span><p>${esc(tier.blurb)}</p></div>
    <ol class="levels">${lvls.map(levelCard).join('')}</ol></section>`;
}
function levelCard(lv) {
  const open = levelOpen(lv), done = examDone(lv);
  const n = lv.exercises.length, k = exPassed(lv);
  const examTxt = done ? 'ผ่านด่านทดสอบแล้ว' : examOpen(lv) ? 'ด่านทดสอบเปิดแล้ว' : `ผ่านแบบฝึก ${examNeed(lv)} ข้อเพื่อเปิดด่านทดสอบ`;
  const action = !open
    ? `<span class="lock-note">${ICON.lock} ผ่านด่านทดสอบระดับ ${lv.no - 1} ก่อน</span>`
    : `<a class="btn${done ? '' : ' primary'}" href="#L-${lv.id}">${done ? 'ทบทวน' : k ? 'เรียนต่อ' : 'เข้าเรียน'}</a>`;
  return `<li class="lv ${done ? 'done' : open ? 'open' : 'locked'}">
    <div class="lv-no">${done ? ICON.check.replace('viewBox', 'width="22" height="22" viewBox') : lv.no}</div>
    <div class="lv-card">
      <div class="lv-info">
        <div class="lv-meta">${lv.libs.map(l => `<span class="lib">${esc(l)}</span>`).join('')}<span>แบบฝึก ${n} ข้อ · ด่านทดสอบ ${lv.exam.length} ข้อ</span></div>
        <h3>ระดับ ${lv.no} · ${esc(lv.title)}</h3>
        <p class="lv-blurb">${lv.blurb}</p>
        ${open ? `<div class="lv-prog"><span class="bar"><i style="width:${Math.round((k + lv.exam.filter(isPassed).length) / (n + lv.exam.length) * 100)}%"></i></span><span>แบบฝึก ${k}/${n} · ${examTxt}</span></div>` : ''}
      </div>
      ${action}
    </div></li>`;
}
function updateXP() { $('#xp').textContent = `${totalXP()} XP`; }

/* ---------- workspace ---------- */
function showWork() {
  $('#view-map').hidden = true;
  $('#view-work').hidden = false;
  cm.refresh();
}
function openWork(lv, item) {
  const changed = UI.lv !== lv || UI.item !== item || UI.mode !== 'work';
  UI.mode = 'work'; UI.lv = lv; UI.item = item;
  showWork();
  $('#wBadge').textContent = `ระดับ ${lv.no} · ${(TIERS.find(t => t.id === lv.tier) || {}).title || ''}`;
  $('#wTitle').textContent = lv.title;
  $('#wSteps').hidden = false;
  renderSteps();
  renderDoc();
  if (changed) {
    if (item === 'intro') loadEditor('intro-' + lv.id, lv.intro[0].code);
    else loadEditor(item.id, item.starter);
    clearConsole();
    $('#wDoc').scrollTop = 0;
  }
  $('#btnSubmit').hidden = item === 'intro';
  $('#btnReset').hidden = false;
  Runtime.preload(lv.packages || []);
}
function openPlay() {
  const changed = UI.mode !== 'play';
  UI.mode = 'play'; UI.lv = null; UI.item = null;
  showWork();
  $('#wBadge').textContent = 'สนามฝึก';
  $('#wTitle').textContent = 'เขียนอะไรก็ได้ ไม่มีการตรวจ';
  $('#wSteps').hidden = true;
  $('#wDoc').innerHTML = playDoc();
  if (changed) { loadEditor('play', window.COURSE.playground[0].code); clearConsole(); }
  $('#btnSubmit').hidden = true;
  $('#btnReset').hidden = true;
  Runtime.preload(['numpy', 'pandas', 'matplotlib']);
}

function renderSteps() {
  const lv = UI.lv, item = UI.item;
  const btn = (t, locked) => {
    const cur = item === t;
    const dot = isPassed(t) ? ICON.check : locked ? ICON.lock : t.label.split('.').pop();
    const name = t.kind === 'exam' ? `ด่านทดสอบ ${t.label}` : `แบบฝึก ${t.label}`;
    return `<button type="button" class="step${t.kind === 'exam' ? ' exam' : ''}${isPassed(t) ? ' passed' : ''}" data-go="L-${lv.id}/${t.id}" aria-current="${cur ? 'step' : 'false'}"${locked ? ` disabled title="ผ่านแบบฝึกอย่างน้อย ${examNeed(lv)} ข้อก่อน"` : ''}><span class="dot">${dot}</span>${name}</button>`;
  };
  const locked = !examOpen(lv);
  $('#wSteps').innerHTML =
    `<button type="button" class="step" data-go="L-${lv.id}" aria-current="${item === 'intro' ? 'step' : 'false'}"><span class="dot">${ICON.book}</span>บทนำ</button>` +
    lv.exercises.map(t => btn(t, false)).join('') + '<span class="step-sep"></span>' + lv.exam.map(t => btn(t, locked)).join('');
  const cur = $('#wSteps [aria-current="step"]');
  if (cur) cur.scrollIntoView({ block: 'nearest', inline: 'nearest' });
}

function renderDoc() {
  const lv = UI.lv, item = UI.item;
  $('#wDoc').innerHTML = item === 'intro' ? introDoc(lv) : taskDoc(item);
}
function introDoc(lv) {
  const first = lv.exercises[0];
  return `<p class="eyebrow">ระดับ ${lv.no} · บทนำ</p><h2>${esc(lv.title)}</h2><p class="lead-s">${lv.blurb}</p>` +
    (lv.note ? `<div class="note">${lv.note}</div>` : '') +
    lv.intro.map((s, i) => `<section class="lsec"><h3><span class="lsec-no">${i + 1}</span>${esc(s.title)}</h3>${s.html || ''}
      <div class="snip"><pre><code>${hl(s.code)}</code></pre><div class="snip-bar"><button type="button" class="btn sm" data-load="${i}">เปิดในตัวแก้โค้ดแล้วรัน</button></div></div></section>`).join('') +
    `<div class="next-card"><div><b>พร้อมลงมือแล้ว</b><p>แบบฝึก ${lv.exercises.length} ข้อ ผ่าน ${examNeed(lv)} ข้อเพื่อเปิดด่านทดสอบ</p></div><a class="btn primary" href="#L-${lv.id}/${first.id}">เริ่มแบบฝึก ${first.label}</a></div>`;
}
function taskDoc(t) {
  const lv = t.level, exam = t.kind === 'exam';
  const head = exam ? `ด่านทดสอบระดับ ${lv.no} · ข้อ ${t.label}/${lv.exam.length}` : `แบบฝึก ${t.label} · ${t.diff}`;
  let h = `<div class="task-head"><p class="eyebrow">${head} · ${t.xp} XP</p>${isPassed(t) ? '<span class="pill good">ผ่านแล้ว</span>' : ''}</div>
    <h2>${esc(t.title)}</h2><div class="prompt">${t.prompt}</div>`;
  if (exam) h += `<p class="rule">ด่านทดสอบไม่มีคำใบ้และเฉลย ต้องผ่านทุกข้อเพื่อ${lv.no < LEVELS.length ? `ปลดล็อกระดับ ${lv.no + 1}` : 'จบหลักสูตร'}</p>`;
  else h += `<div id="aids">${aidsHTML(t)}</div>`;
  return h + '<p class="keys"><kbd>Ctrl</kbd>+<kbd>Enter</kbd> รัน · <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>Enter</kbd> ส่งตรวจ</p>';
}
function aidsHTML(t) {
  const shown = P.hints[t.id] || 0, n = (t.hints || []).length;
  let h = `<div class="hints">${t.hints.slice(0, shown).map((x, i) => `<p class="hint"><b>คำใบ้ ${i + 1}</b>${x}</p>`).join('')}` +
    (shown < n ? `<button type="button" class="btn sm ghost" id="btnHint">ขอคำใบ้ (${shown + 1}/${n})</button>` : '') + '</div>';
  const canSee = teacher || isPassed(t) || (P.fails[t.id] || 0) >= 2;
  h += canSee
    ? `<details class="sol"><summary>ดูเฉลย</summary><div class="snip"><pre><code>${hl(t.solution)}</code></pre><div class="snip-bar"><button type="button" class="btn sm" data-sol>ใส่เฉลยในตัวแก้โค้ด</button></div></div></details>`
    : '<p class="sol-lock">ส่งตรวจไม่ผ่านครบ 2 ครั้งแล้วจะเปิดดูเฉลยได้</p>';
  return h;
}
function playDoc() {
  const pg = window.COURSE.playground;
  return `<p class="eyebrow">สนามฝึกอิสระ</p><h2>ลองไอเดีย ทำการบ้าน หรือสำรวจข้อมูล</h2>
    <p class="lead-s">โค้ดที่เขียนที่นี่บันทึกไว้ในเบราว์เซอร์ให้อัตโนมัติ</p>
    <section class="lsec"><h3>ไฟล์ข้อมูลที่อ่านได้</h3><ul>
      ${window.COURSE.files.map(f => `<li><code>${esc(f.name)}</code> ${esc(f.desc)}</li>`).join('')}</ul>
      <p class="muted small">ทุกไฟล์เป็นข้อมูลจำลองเพื่อการฝึก</p></section>
    <section class="lsec"><h3>เริ่มจากตัวอย่าง</h3>${pg.map((s, i) => `<div class="snip"><b>${esc(s.title)}</b><pre><code>${hl(s.code)}</code></pre><div class="snip-bar"><button type="button" class="btn sm" data-play="${i}">เปิดในตัวแก้โค้ดแล้วรัน</button></div></div>`).join('')}</section>
    <section class="lsec"><h3>ข้อจำกัด</h3><ul>
      <li>ใช้ได้ numpy, pandas, matplotlib, scipy, scikit-learn และไลบรารีมาตรฐานของ Python</li>
      <li>ใช้ <code>input()</code> ไม่ได้ ให้กำหนดค่าในตัวแปรแทน</li>
      <li>โค้ดที่รันนานเกิน 60 วินาทีจะถูกหยุดอัตโนมัติ</li>
      <li>ตัวอักษรบนกราฟให้ใช้ภาษาอังกฤษ เพราะ Matplotlib ในเบราว์เซอร์ไม่มีฟอนต์ไทย</li></ul></section>`;
}

/* ---------- running and grading ---------- */
function clearConsole() {
  $('#conOut').innerHTML = '<p class="empty">กด “รัน” เพื่อดูผลลัพธ์ หรือ “ส่งตรวจ” เพื่อให้ระบบตรวจคำตอบ</p>';
  $('#conMeta').textContent = '';
}
function setRunning(on) {
  UI.running = on;
  $('#btnRun').disabled = on;
  $('#btnSubmit').disabled = on;
  $('#btnStop').hidden = !on;
}

async function runCode(grade) {
  if (UI.running || UI.mode === 'map') return;
  const t = UI.mode === 'work' && UI.item !== 'intro' ? UI.item : null;
  if (grade && !t) return;
  saveDraft();
  clearErrLine();
  setRunning(true);
  const out = $('#conOut');
  out.innerHTML = `<p class="con-status">${Runtime.version ? 'กำลังเตรียม…' : 'กำลังโหลด Python ครั้งแรกอาจใช้เวลาสักครู่…'}</p><pre class="stream"></pre>`;
  $('#conMeta').textContent = grade ? 'กำลังตรวจ…' : 'กำลังรัน…';
  const stream = $('.stream', out);
  let len = 0;
  const code = cm.getValue();
  const res = await Runtime.run(code, {
    setup: setupFor(code, t, grade ? t.tests : ''),
    tests: grade ? t.tests : '',
    timeLimit: UI.mode === 'work' ? UI.lv.timeLimit : 60000,
    onStart: () => { const s = $('.con-status', out); if (s) s.remove(); },
    onOut: (kind, text) => {
      if (len > MAX_STREAM) return;
      len += text.length;
      const span = document.createElement('span');
      if (kind === 'stderr') span.className = 'e';
      span.textContent = len > MAX_STREAM ? text + '\n… ผลลัพธ์ยาวเกินไป ตัดส่วนที่เหลือออก\n' : text;
      stream.appendChild(span);
      out.scrollTop = out.scrollHeight;
    },
  });
  setRunning(false);
  showResult(out, res, grade ? t : null);
}

function showResult(out, res, t) {
  const status = $('.con-status', out);
  if (status) status.remove();
  const stream = $('.stream', out);
  if (stream && !stream.textContent) stream.remove();
  const parts = [];
  if (res.error) {
    const info = res.stopped ? {} : errorInfo(res.error);
    parts.push(`<pre class="tb">${esc(res.error)}</pre>`);
    if (info.tip) parts.push(`<p class="tip"><b>${esc(info.type || '')}</b>${info.tip}${info.line ? ` · ดูบรรทัดที่ ${info.line}` : ''}</p>`);
    if (info.line && info.line <= cm.lineCount()) { errMark = info.line - 1; cm.addLineClass(errMark, 'background', 'cm-errline'); }
  }
  if (res.value != null) {
    parts.push('<div class="out-label">Out:</div>');
    parts.push(res.value_html ? `<div class="df-html">${res.value_html}</div>` : `<pre class="val">${esc(res.value)}</pre>`);
  }
  (res.figures || []).forEach(b64 => parts.push(`<figure class="fig"><img alt="กราฟที่สร้างจากโค้ด" src="data:image/png;base64,${b64}"></figure>`));
  out.insertAdjacentHTML('beforeend', parts.join(''));
  if (!out.textContent.trim() && !(res.figures || []).length) {
    out.insertAdjacentHTML('beforeend', '<p class="empty">รันจบแล้วแต่ไม่มีผลลัพธ์ ใช้ print() หรือเขียนชื่อตัวแปรไว้บรรทัดสุดท้ายเพื่อดูค่า</p>');
  }
  $('#conMeta').textContent = res.stopped ? 'หยุดแล้ว' : res.error ? 'มี error' : 'รันจบ';
  if (t) {
    out.insertAdjacentHTML('afterbegin', gradeHTML(res, t));
    out.scrollTop = 0;
  }
}

function gradeHTML(res, t) {
  const pass = isPass(res);
  const lv = t.level;
  const wasExamDone = examDone(lv), wasExamOpen = examOpen(lv);
  let fresh = false;
  if (pass) {
    fresh = !isPassed(t);
    if (fresh) { P.passed[t.id] = Date.now(); saveP(); }
  } else if (!res.stopped) {
    P.fails[t.id] = (P.fails[t.id] || 0) + 1;
    saveP();
  }
  updateXP();
  renderSteps();
  const head = $('#wDoc .task-head');
  if (pass && head && !$('.pill.good', head)) head.insertAdjacentHTML('beforeend', '<span class="pill good">ผ่านแล้ว</span>');
  const aids = $('#aids');
  if (aids) aids.innerHTML = aidsHTML(t);

  const n = res.checks.length, k = res.checks.filter(c => c.ok).length;
  const list = res.checks.map(c => `<li class="ck ${c.ok ? 'ok' : 'no'}"><span class="ck-ic">${c.ok ? ICON.check : ICON.cross}</span><div><span>${esc(c.label)}</span>${!c.ok && c.hint ? `<p>${esc(c.hint)}</p>` : ''}${!c.ok && c.error && !res.error ? `<code>${esc(c.error)}</code>` : ''}</div></li>`).join('');
  if (!pass) {
    const why = res.stopped ? 'โค้ดถูกหยุดก่อนรันจบ'
      : res.test_error ? `ระบบตรวจทำงานไม่สำเร็จ (${esc(res.test_error)})`
      : res.error ? 'โค้ดยังมี error ต้องรันจบโดยไม่มี error ก่อน' : `ผ่าน ${k} จาก ${n} ข้อ`;
    return `<div class="grade fail"><div class="grade-head"><b>ยังไม่ผ่าน</b><span>${why}</span></div>${n ? `<ul class="cks">${list}</ul>` : ''}</div>`;
  }
  let extra = '';
  if (t.kind === 'exam' && !wasExamDone && examDone(lv)) {
    const next = LEVELS[lv.no];
    extra = `<p class="unlock">ผ่านด่านทดสอบระดับ ${lv.no} แล้ว${next ? ` ปลดล็อกระดับ ${next.no}: ${esc(next.title)}` : ' จบหลักสูตรแล้ว ยินดีด้วย'}</p>`;
  } else if (t.kind === 'exercise' && !wasExamOpen && examOpen(lv)) {
    extra = `<p class="unlock">เปิดด่านทดสอบระดับ ${lv.no} แล้ว</p>`;
  }
  const nx = nextItem(t);
  return `<div class="grade pass"><div class="grade-head"><b>ผ่านแล้ว${fresh ? ` +${t.xp} XP` : ''}</b>${nx ? `<a class="btn sm primary" href="#${nx.hash}">${nx.label}</a>` : ''}</div><ul class="cks">${list}</ul>${extra}</div>`;
}

function nextItem(t) {
  const lv = t.level;
  if (t.kind === 'exercise') {
    const i = lv.exercises.indexOf(t);
    if (i + 1 < lv.exercises.length) return { hash: `L-${lv.id}/${lv.exercises[i + 1].id}`, label: `แบบฝึก ${lv.exercises[i + 1].label}` };
    if (examOpen(lv)) { const x = lv.exam.find(e => !isPassed(e)) || lv.exam[0]; return { hash: `L-${lv.id}/${x.id}`, label: 'ไปด่านทดสอบ' }; }
    const left = lv.exercises.find(e => !isPassed(e));
    return left ? { hash: `L-${lv.id}/${left.id}`, label: `กลับไปแบบฝึก ${left.label}` } : null;
  }
  const pending = lv.exam.find(e => !isPassed(e));
  if (pending) return { hash: `L-${lv.id}/${pending.id}`, label: `ด่านทดสอบข้อ ${pending.label}` };
  const next = LEVELS[lv.no];
  return next ? { hash: `L-${next.id}`, label: `เริ่มระดับ ${next.no}` } : { hash: 'map', label: 'กลับหน้าเส้นทาง' };
}

/* ---------- teacher self-test ---------- */
async function selfTest(onRow = () => {}) {
  const rows = [];
  for (const t of TASKS.values()) {
    const opts = code => ({ setup: setupFor(code, t, t.tests), tests: t.tests, timeLimit: t.level.timeLimit });
    const started = performance.now();
    const good = await Runtime.run(t.solution, opts(t.solution));
    const seconds = (performance.now() - started) / 1000;
    const bad = await Runtime.run(t.starter, opts(t.starter));
    const row = {
      id: t.id, solutionPasses: isPass(good), starterFails: !isPass(bad), seconds: +seconds.toFixed(1),
      failed: good.checks.filter(c => !c.ok).map(c => c.label + (c.error ? ` (${c.error})` : '')),
      error: good.error || good.test_error || null,
    };
    rows.push(row);
    onRow(row);
  }
  return rows;
}

/* ---------- settings ---------- */
function openSheet(open) {
  $('#sheet').hidden = !open;
  if (open) {
    $('#optTeacher').checked = teacher;
    $('#teacherTools').hidden = !teacher;
    $('#aboutRt').textContent = `Python ${Runtime.version || '(กำลังโหลด)'} รันในเบราว์เซอร์ด้วย Pyodide 0.27.8 ความคืบหน้าเก็บไว้ในเบราว์เซอร์นี้เท่านั้น`;
    $('#sheet [data-close]').focus();
  }
}

/* ---------- events ---------- */
function bind() {
  window.addEventListener('hashchange', route);
  $('#btnRun').addEventListener('click', () => runCode(false));
  $('#btnSubmit').addEventListener('click', () => runCode(true));
  $('#btnStop').addEventListener('click', () => Runtime.stop('หยุดการทำงานแล้ว'));
  $('#btnClear').addEventListener('click', clearConsole);
  $('#btnReset').addEventListener('click', () => {
    const base = UI.item === 'intro' ? UI.lv.intro[0].code : UI.item.starter;
    cm.replaceRange(base, { line: 0, ch: 0 }, { line: cm.lastLine() });
    cm.focus();
    $('#conMeta').textContent = 'รีเซ็ตแล้ว กด Ctrl+Z เพื่อย้อนกลับ';
  });
  document.addEventListener('click', e => {
    const goBtn = e.target.closest('[data-go]');
    if (goBtn && !goBtn.disabled) { go(goBtn.dataset.go); return; }
    const load = e.target.closest('[data-load]');
    if (load) { cm.setValue(UI.lv.intro[+load.dataset.load].code); runCode(false); return; }
    const play = e.target.closest('[data-play]');
    if (play) { cm.setValue(window.COURSE.playground[+play.dataset.play].code); runCode(false); return; }
    if (e.target.closest('[data-sol]')) { cm.setValue(UI.item.solution); cm.focus(); return; }
    if (e.target.id === 'btnHint') {
      P.hints[UI.item.id] = (P.hints[UI.item.id] || 0) + 1;
      saveP();
      $('#aids').innerHTML = aidsHTML(UI.item);
    }
  });
  $('#btnSettings').addEventListener('click', () => openSheet(true));
  $('#sheet').addEventListener('click', e => { if (e.target.id === 'sheet' || e.target.closest('[data-close]')) openSheet(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !$('#sheet').hidden) openSheet(false); });
  $('#optTeacher').addEventListener('change', e => {
    teacher = e.target.checked;
    store.set('teacher', teacher);
    $('#teacherTools').hidden = !teacher;
    route();
  });
  $('#btnSelfTest').addEventListener('click', async e => {
    const btn = e.currentTarget, box = $('#selfTestOut');
    btn.disabled = true;
    box.innerHTML = '';
    const rows = await selfTest(r => box.insertAdjacentHTML('beforeend',
      `<div class="${r.solutionPasses && r.starterFails ? 'ok' : 'bad'}">${r.solutionPasses && r.starterFails ? '✓' : '✗'} ${esc(r.id)}${r.solutionPasses ? '' : ' เฉลยไม่ผ่าน: ' + esc(r.failed.join(', ') || r.error || '')}${r.starterFails ? '' : ' โค้ดตั้งต้นผ่านเอง'}</div>`));
    const bad = rows.filter(r => !(r.solutionPasses && r.starterFails)).length;
    box.insertAdjacentHTML('afterbegin', `<b>${bad ? `มีปัญหา ${bad} ข้อ` : `ผ่านทั้งหมด ${rows.length} ข้อ`}</b>`);
    btn.disabled = false;
  });
  $('#btnResetAll').addEventListener('click', () => { $('#resetConfirm').hidden = false; });
  $('#btnResetNo').addEventListener('click', () => { $('#resetConfirm').hidden = true; });
  $('#btnResetYes').addEventListener('click', () => {
    UI.key = null;
    store.clear('draft:');
    P.passed = {}; P.fails = {}; P.hints = {};
    saveP();
    $('#resetConfirm').hidden = true;
    openSheet(false);
    UI.mode = null;
    go('map');
  });
}

/* ---------- boot ---------- */
initEditor();
bind();
Runtime.start();
route();
window.PDL = { selfTest, Runtime };
})();
