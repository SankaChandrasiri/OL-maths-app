/* EduLab OL Science: data registry, language helper and progress store.
   Content follows the order of the Grade 10 and Grade 11 Science textbooks (Educational
   Publications Department). All lesson text, questions and animations are written for this app.
   Every piece of text is [English, Sinhala, Tamil]. */
(function () {
  const OL = window.OL = window.OL || {};
  const T = a => Array.isArray(a) ? (LANG === 'si' ? (a[1] || a[0]) : LANG === 'ta' ? (a[2] || a[0]) : a[0]) : (a == null ? '' : String(a));
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const AREAS = {
    bio: ['Biology', 'ජීව විද්‍යාව', 'உயிரியல்'],
    phy: ['Physics', 'භෞතික විද්‍යාව', 'பௌதிகவியல்'],
    chem: ['Chemistry', 'රසායන විද්‍යාව', 'இரசாயனவியல்']
  };
  const units = [], byId = {}, list = [];
  /* add([{ g, n, part, area, t, s: [ section, … ] }]) – section: { t, p: [points], k: key fact, a: animation, q: [questions], c: [cue cards], m3: 3D model, lab: [lab ids] } */
  function add(arr) {
    arr.forEach(u => {
      u.id = `s${u.g}-${u.n}`;
      units.push(u);
      u.s.forEach((s, i) => {
        s.id = `${u.id}-${i + 1}`; s.code = `${u.n}.${i + 1}`; s.u = u; s.i = i;
        byId[s.id] = s; list.push(s);
      });
    });
    units.sort((a, b) => a.g - b.g || a.n - b.n);
    list.sort((a, b) => a.u.g - b.u.g || a.u.n - b.u.n || a.i - b.i);
  }
  const ofGrade = g => units.filter(u => String(u.g) === String(g));
  const secsOf = g => list.filter(s => String(s.u.g) === String(g));

  /* ---------- progress: one record per student (window.UK), synced like the maths record ---------- */
  const KEY = () => 'ol-sci' + (window.UK || '');
  let P = null;
  function load() {
    try { P = JSON.parse(localStorage.getItem(KEY()) || 'null'); } catch (e) { P = null; }
    P = Object.assign({ best: {}, viewed: {}, done: {}, labs: {}, log: {}, cue: {}, days: {}, notes: [] }, P || {});
    return P;
  }
  function save() {
    try { localStorage.setItem(KEY(), JSON.stringify(P)); } catch (e) { /* storage full */ }
    if (OL.account && OL.account.changed) OL.account.changed();
  }
  const dayKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  function touch() { P.days[dayKey()] = (P.days[dayKey()] || 0) + 1; }
  function view(id) { P.viewed[id] = Date.now(); touch(); save(); }
  function answer(id, ok) { (P.log[id] = P.log[id] || []).push([Date.now(), ok ? 1 : 0]); P.log[id] = P.log[id].slice(-40); touch(); save(); }
  function quiz(id, pc) { P.best[id] = Math.max(P.best[id] || 0, pc); if (pc >= 70) P.done[id] = P.done[id] || Date.now(); touch(); save(); }
  function lab(id) { P.labs[id] = Date.now(); touch(); save(); }
  /* mastery 0–4 from the quiz best and recent answers */
  function mastery(id) {
    const b = P.best[id], lg = (P.log[id] || []).slice(-8);
    if (b === undefined && !lg.length) return P.viewed[id] ? 1 : 0;
    const acc = lg.length ? lg.reduce((t, e) => t + e[1], 0) / lg.length : (b || 0) / 100;
    const m = Math.max((b || 0) / 100, acc);
    return m >= 0.9 ? 4 : m >= 0.7 ? 3 : m >= 0.4 ? 2 : 1;
  }
  /* cue cards: Leitner steps 0..5 → 0, 1, 3, 7, 16, 35 days */
  const GAP = [0, 1, 3, 7, 16, 35];
  function cueDue() {
    const now = Date.now(), out = [];
    list.forEach(s => (s.c || []).forEach((c, j) => {
      const id = `${s.id}~${j}`, r = P.cue[id];
      if (r ? r.due <= now : P.viewed[s.id]) out.push({ id, s, c, r });
    }));
    return out;
  }
  function cueRate(id, good) {
    const r = P.cue[id] || { step: 0 };
    r.step = good ? Math.min(5, (r.step || 0) + 1) : 0;
    r.due = Date.now() + GAP[r.step] * 864e5 - (good ? 0 : -600000); r.last = Date.now();
    P.cue[id] = r; touch(); save();
  }
  /* weak sections first: wrong answers recently, then started but not done */
  function weak(g, n = 4) {
    return secsOf(g).map(s => {
      const lg = (P.log[s.id] || []).slice(-6), wrong = lg.filter(e => !e[1]).length;
      return { s, score: wrong * 2 + (P.viewed[s.id] && !P.done[s.id] ? 1 : 0) - (P.done[s.id] ? 3 : 0) };
    }).filter(x => x.score > 0).sort((a, b) => b.score - a.score).slice(0, n).map(x => x.s);
  }
  function merge(A, B) {   // used by cloud sync: keep everything from both copies
    if (!A) return B; if (!B) return A;
    const mx = (x, y) => { const r = Object.assign({}, x || {}); for (const k in (y || {})) r[k] = r[k] === undefined ? y[k] : Math.max(r[k], y[k]); return r; };
    const o = Object.assign({}, B, A);
    ['best', 'viewed', 'done', 'labs', 'days'].forEach(k => { o[k] = mx(A[k], B[k]); });
    o.log = {}; new Set([...Object.keys(A.log || {}), ...Object.keys(B.log || {})]).forEach(id => { const m = new Map(); [...((A.log || {})[id] || []), ...((B.log || {})[id] || [])].forEach(e => m.set(e[0], e)); o.log[id] = [...m.values()].sort((a, b) => a[0] - b[0]).slice(-40); });
    o.cue = {}; new Set([...Object.keys(A.cue || {}), ...Object.keys(B.cue || {})]).forEach(id => { const a = (A.cue || {})[id], b = (B.cue || {})[id]; o.cue[id] = !a ? b : !b ? a : ((a.last || 0) >= (b.last || 0) ? a : b); });
    const nm = new Map(); [...(B.notes || []), ...(A.notes || [])].forEach(n => nm.set(n.t, n)); o.notes = [...nm.values()].slice(-30);
    return o;
  }

  OL.sci = Object.assign(OL.sci || {}, {
    T, esc, AREAS, units, byId, list, add, ofGrade, secsOf,
    load, save, view, answer, quiz, lab, mastery, cueDue, cueRate, weak, merge,
    P: () => P || load()
  });
  load();
})();
