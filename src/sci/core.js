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
    chem: ['Chemistry', 'රසායන විද්‍යාව', 'இரசாயனவியல்'],
    sl: ['Sri Lanka', 'ශ්‍රී ලංකාව', 'இலங்கை'],
    world: ['World', 'ලෝකය', 'உலகம்'],
    gram: ['Grammar', 'ව්‍යාකරණ', 'இலக்கணம்'],
    write: ['Writing', 'ලේඛනය', 'எழுத்து'],
    read: ['Reading and words', 'කියවීම සහ වචන', 'வாசிப்பும் சொற்களும்']
  };
  /* subjects that use this engine (Maths has its own). pre = first letter of section ids */
  const SUB = {
    sci: { pre: 's', t: ['Science', 'විද්‍යාව', 'விஞ்ஞானம்'], ic: '🔬', col: '#D9572B', areas: ['bio', 'phy', 'chem'], book: ['Chapters follow the order of the Science textbooks.', 'පරිච්ඡේද විද්‍යා පෙළපොත්වල අනුපිළිවෙළ අනුගමනය කරයි.', 'அத்தியாயங்கள் விஞ்ஞானப் பாடநூல்களின் வரிசையைப் பின்பற்றுகின்றன.'] },
    hist: { pre: 'h', t: ['History', 'ඉතිහාසය', 'வரலாறு'], ic: '🏛️', col: '#8D5524', areas: ['sl', 'world'], book: ['Chapters follow the order of the History syllabus.', 'පරිච්ඡේද ඉතිහාස විෂය නිර්දේශයේ අනුපිළිවෙළ අනුගමනය කරයි.', 'அத்தியாயங்கள் வரலாற்றுப் பாடத்திட்டத்தின் வரிசையைப் பின்பற்றுகின்றன.'] },
    eng: { pre: 'e', t: ['English', 'ඉංග්‍රීසි', 'ஆங்கிலம்'], ic: '🔤', col: '#2F5FA7', areas: ['gram', 'write', 'read'], book: ['Grammar, writing and reading skills from the English syllabus.', 'ඉංග්‍රීසි විෂය නිර්දේශයේ ව්‍යාකරණ, ලේඛන සහ කියවීමේ කුසලතා.', 'ஆங்கிலப் பாடத்திட்டத்தின் இலக்கண, எழுத்து, வாசிப்புத் திறன்கள்.'] }
  };
  /* the Maths + Science app (OL.APP 'ms') has no History or English yet */
  if (window.OL && OL.APP === 'ms') { delete SUB.hist; delete SUB.eng; }
  /* the subject on screen: from the address (#hist/…) or the last one chosen */
  function cur() {
    const h = (location.hash || '').replace('#', '').split('/')[0];
    if (SUB[h]) return h;
    let v = 'sci'; try { v = localStorage.getItem('ol-subj') || 'sci'; } catch (e) { /* ignore */ }
    return SUB[v] ? v : 'sci';
  }
  const units = [], byId = {}, list = [];
  /* add([{ g, n, part, area, t, s: [ section, … ] }]) – section: { t, p: [points], k: key fact, a: animation, q: [questions], c: [cue cards], m3: 3D model, lab: [lab ids] } */
  function add(arr) {
    arr.forEach(u => {
      u.subj = u.subj || 'sci';
      u.id = `${SUB[u.subj].pre}${u.g}-${u.n}`;
      units.push(u);
      u.s.forEach((s, i) => {
        s.id = `${u.id}-${i + 1}`; s.code = `${u.n}.${i + 1}`; s.u = u; s.i = i;
        byId[s.id] = s; list.push(s);
      });
    });
    units.sort((a, b) => a.g - b.g || a.n - b.n);
    list.sort((a, b) => a.u.g - b.u.g || a.u.n - b.u.n || a.i - b.i);
  }
  /* more({ sectionId: { q: [...], c: [...] } }) adds questions and cue cards to sections already added */
  function more(o) { Object.entries(o).forEach(([id, x]) => { const s = byId[id]; if (!s) { console.warn('more: no section', id); return; } s.q = (s.q || []).concat(x.q || []); s.c = (s.c || []).concat(x.c || []); if (x.ex) s.ex = (s.ex || []).concat(x.ex); if (x.more) s.more = (s.more || []).concat(x.more); if (x.mis) s.mis = x.mis; }); }
  const ofGrade = (g, sj) => units.filter(u => String(u.g) === String(g) && u.subj === (sj || cur()));
  const secsOf = (g, sj) => list.filter(s => String(s.u.g) === String(g) && s.u.subj === (sj || cur()));

  /* ---------- progress: one record per student (window.UK), synced like the maths record ---------- */
  const KEY = () => 'ol-sci' + (window.UK || '');
  let P = null;
  function load() {
    try { P = JSON.parse(localStorage.getItem(KEY()) || 'null'); } catch (e) { P = null; }
    P = Object.assign({ best: {}, viewed: {}, done: {}, labs: {}, log: {}, cue: {}, days: {}, notes: [], mist: {}, hist: [], mix: {}, play: {} }, P || {});
    if (typeof P.mixDay === 'string') { P.mix.sci = P.mixDay; delete P.mixDay; }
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
  function quiz(id, pc) { P.best[id] = Math.max(P.best[id] || 0, pc); if (pc >= 70) P.done[id] = P.done[id] || Date.now(); record(byId[id] ? byId[id].u.subj : cur(), pc, 'test', id); }
  /* score history for the progress charts: topic tests, mixed sets and model papers */
  function record(sj, pc, kind, id) { P.hist.push({ sj, pc, k: kind, id, t: Date.now() }); if (P.hist.length > 400) P.hist.shift(); touch(); save(); }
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
  function cueDue(sj, all) {
    const now = Date.now(), out = [];
    list.forEach(s => (sj === '*' || s.u.subj === (sj || cur())) && (s.c || []).forEach((c, j) => {
      const id = `${s.id}~${j}`, r = P.cue[id];
      if (all ? (r || P.viewed[s.id]) : r ? r.due <= now : P.viewed[s.id]) out.push({ id, s, c, r });
    }));
    return out;
  }
  /* rate 0 again · 1 hard · 2 good · 3 easy (true/false also work) */
  function cueRate(id, rate) {
    if (rate === true) rate = 2; if (rate === false) rate = 0;
    const r = P.cue[id] || { step: 0 };
    r.step = rate === 0 ? 0 : rate === 1 ? Math.max(1, r.step || 0) : Math.min(5, (r.step || 0) + (rate === 3 ? 2 : 1));
    r.due = rate === 0 ? Date.now() + 600000 : Date.now() + GAP[r.step] * 864e5; r.last = Date.now(); r.n = (r.n || 0) + 1;
    P.cue[id] = r; touch(); save();
  }
  const cueGap = (id, rate) => { const st = (P.cue[id] || { step: 0 }).step || 0; if (rate === 0) return 0; const s2 = rate === 1 ? Math.max(1, st) : Math.min(5, st + (rate === 3 ? 2 : 1)); return GAP[s2]; };
  /* saved mistakes: Leitner boxes 1–5 → 1, 3, 7, 16, 35 days */
  const MGAP = [0, 1, 3, 7, 16, 35];
  function addMistake(sid, q) {
    const key = sid + '|' + JSON.stringify(q.q).slice(0, 120);
    const m = P.mist[key] || { sid, q, box: 1 };
    m.box = 1; m.due = Date.now() + 864e5 / 24; m.q = q; P.mist[key] = m; save();
  }
  function dueMistakes(sj) { const now = Date.now(); return Object.entries(P.mist).filter(([k, m]) => byId[m.sid] && byId[m.sid].u.subj === (sj || cur()) && m.due <= now).map(([key, m]) => Object.assign({ key }, m)); }
  const allMistakes = sj => Object.entries(P.mist).filter(([k, m]) => byId[m.sid] && byId[m.sid].u.subj === (sj || cur())).map(([key, m]) => Object.assign({ key }, m));
  function answerMistake(key, ok) {
    const m = P.mist[key]; if (!m) return '';
    if (ok) { m.box++; if (m.box > 5) { delete P.mist[key]; save(); return 'retired'; } } else m.box = 1;
    m.due = Date.now() + MGAP[m.box] * 864e5; save(); return '';
  }
  /* weak sections first: wrong answers recently, then started but not done */
  function weak(g, n = 4, sj) {
    return secsOf(g, sj).map(s => {
      const lg = (P.log[s.id] || []).slice(-6), wrong = lg.filter(e => !e[1]).length;
      return { s, score: wrong * 2 + (P.viewed[s.id] && !P.done[s.id] ? 1 : 0) - (P.done[s.id] ? 3 : 0) };
    }).filter(x => x.score > 0).sort((a, b) => b.score - a.score).slice(0, n).map(x => x.s);
  }
  function merge(A, B) {   // used by cloud sync: keep everything from both copies
    if (!A) return B; if (!B) return A;
    const mx = (x, y) => { const r = Object.assign({}, x || {}); for (const k in (y || {})) r[k] = r[k] === undefined ? y[k] : Math.max(r[k], y[k]); return r; };
    const o = Object.assign({}, B, A);
    ['best', 'viewed', 'done', 'labs', 'days', 'play', 'ex'].forEach(k => { o[k] = mx(A[k], B[k]); });
    o.mist = Object.assign({}, B.mist || {}, A.mist || {}); o.mix = Object.assign({}, B.mix || {}, A.mix || {});
    const hm = new Map(); [...(B.hist || []), ...(A.hist || [])].forEach(h => hm.set(h.t + (h.id || ''), h)); o.hist = [...hm.values()].sort((a, b) => a.t - b.t).slice(-400);
    o.log = {}; new Set([...Object.keys(A.log || {}), ...Object.keys(B.log || {})]).forEach(id => { const m = new Map(); [...((A.log || {})[id] || []), ...((B.log || {})[id] || [])].forEach(e => m.set(e[0], e)); o.log[id] = [...m.values()].sort((a, b) => a[0] - b[0]).slice(-40); });
    o.cue = {}; new Set([...Object.keys(A.cue || {}), ...Object.keys(B.cue || {})]).forEach(id => { const a = (A.cue || {})[id], b = (B.cue || {})[id]; o.cue[id] = !a ? b : !b ? a : ((a.last || 0) >= (b.last || 0) ? a : b); });
    const nm = new Map(); [...(B.notes || []), ...(A.notes || [])].forEach(n => nm.set(n.t, n)); o.notes = [...nm.values()].slice(-30);
    return o;
  }

  OL.sci = Object.assign(OL.sci || {}, {
    T, esc, AREAS, SUB, cur, units, byId, list, add, more, ofGrade, secsOf, dayKey,
    load, save, view, answer, quiz, record, lab, mastery, cueDue, cueRate, cueGap, GAP, weak, merge, touch,
    addMistake, dueMistakes, allMistakes, answerMistake,
    P: () => P || load()
  });
  load();
})();
