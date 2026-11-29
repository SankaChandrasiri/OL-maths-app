/* Saved progress for the current grade, mastery levels, the review deck
   (spaced repetition of missed questions) and app settings.
   Everything stays on this device (localStorage). */
var OL = window.OL || {};
(function () {
  const G11 = typeof GRADE !== 'undefined' && GRADE === '11';
  const UG = G11 ? UNITS11 : UNITS;
  const DAY = 86400000;
  const UK = window.UK || '';          // the logged-in student's storage suffix ('' for the first student)
  const KEY = (G11 ? 'g11maths-v1' : 'g10maths-v2') + UK;
  const PASS = 7;

  const LIST = [];
  UG.forEach(u => u.subs.forEach((s, i) => LIST.push({ u, s, i, id: `u${u.n}-${i + 1}`, code: `${u.n}.${i + 1}` })));
  const byId = Object.fromEntries(LIST.map(x => [x.id, x]));

  const blank = () => ({ best: {}, attempts: [], viewed: {}, examples: {}, days: {}, passDays: {}, cards: [], grad: 0, mixed: [], log: {}, cue: {}, cueLog: [] });
  function load() {
    try {
      const d = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (d && d.best) return Object.assign(blank(), d);
      const old = G11 || UK ? null : JSON.parse(localStorage.getItem('g10maths') || 'null');
      if (old) { const b = blank(); for (const k in old) if (typeof old[k] === 'number' && old[k] > 1) b.best[k] = old[k]; return b; }
    } catch (e) { /* storage unavailable */ }
    return blank();
  }
  const st = { P: load() };
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(st.P)); } catch (e) { /* full or unavailable */ } if (OL.account) OL.account.changed(); };
  const dayKey = (t = Date.now()) => { const d = new Date(t); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
  const touch = () => { const P = st.P; P.days[dayKey()] = (P.days[dayKey()] || 0) + 1; };

  /* ---------- settings ---------- */
  const get = (k, d) => { try { const v = localStorage.getItem(k); return v === null ? d : v; } catch (e) { return d; } };
  const set = (k, v) => { try { localStorage.setItem(k, v); } catch (e) { /* ignore */ } };

  /* ---------- mastery: 0 new · 1 started · 2 practising · 3 proficient · 4 mastered ---------- */
  const isDone = id => (st.P.best[id] || 0) >= PASS;
  function mastery(id) {
    const P = st.P, b = P.best[id];
    if (b === undefined) return P.viewed[id] || P.examples[id] ? 1 : 0;
    if (b < PASS) return 2;
    return b >= 9 && (P.passDays[id] || []).length >= 2 ? 4 : 3;
  }
  const MNAME = () => [__t('New', 'නව', "புதியது"), __t('Started', 'ආරම්භ කළා', "தொடங்கியது"), __t('Practising', 'පුහුණු වෙමින්', "பயிற்சியில்"), __t('Proficient', 'ප්‍රවීණයි', "திறமையானது"), __t('Mastered', 'ප්‍රගුණ කළා', "தேர்ச்சி பெற்றது")];

  function recordTest(id, score, hints) {
    const P = st.P;
    const prev = P.best[id];
    P.best[id] = Math.max(score, prev || 0);
    P.attempts.push({ id, s: score, t: Date.now(), h: hints || 0 });
    if (P.attempts.length > 600) P.attempts = P.attempts.slice(-600);
    if (score >= PASS) {
      const d = dayKey(), pd = P.passDays[id] = P.passDays[id] || [];
      if (!pd.includes(d)) pd.push(d);
      if (pd.length > 8) pd.splice(0, pd.length - 8);
    }
    touch(); save();
    return prev;
  }
  /* every answered question, per section: [time, correct 0/1, source] (source: t test, r review, m mixed, c cue card) */
  function logAnswer(id, ok, src) {
    const P = st.P, l = P.log[id] = P.log[id] || [];
    l.push([Date.now(), ok ? 1 : 0, src || 't']);
    if (l.length > 60) l.splice(0, l.length - 60);
  }

  /* ---------- cue cards: one key-rule card per section, rated Again / Hard / Good / Easy ---------- */
  // intervals in days for each step; Again resets to step 0 (review again today)
  const CUE_STEPS = [0, 1, 3, 7, 14, 30, 60];
  function rateCue(id, r) {               // r: 0 again, 1 hard, 2 good, 3 easy
    const P = st.P, c = P.cue[id] = P.cue[id] || { step: 0, due: 0, reps: 0, lapses: 0 };
    if (r === 0) { c.step = 0; c.lapses++; }
    else if (r === 1) c.step = Math.max(1, c.step);
    else c.step = Math.min(CUE_STEPS.length - 1, Math.max(r === 3 ? 3 : 2, c.step + (r === 3 ? 2 : 1)));
    c.reps++; c.last = Date.now(); c.r = r;
    c.due = r === 0 ? Date.now() + 10 * 60000 : Date.now() + CUE_STEPS[c.step] * DAY - 4 * 3600000;
    P.cueLog.push([Date.now(), id, r]); if (P.cueLog.length > 800) P.cueLog.splice(0, P.cueLog.length - 800);
    logAnswer(id, r >= 2, 'c');
    touch(); save();
  }
  const cueDue = id => { const c = st.P.cue[id]; return !c || c.due <= Date.now(); };

  const lastTest = id => { const a = st.P.attempts; for (let i = a.length - 1; i >= 0; i--) if (a[i].id === id) return a[i]; return null; };

  /* ---------- review deck (Leitner boxes) ---------- */
  // box 1..5 → next review after 1, 3, 7, 16, 35 days; a correct answer in box 5 retires the card.
  const GAP = [0, 1, 3, 7, 16, 35];
  const due = (box, now = Date.now()) => now + GAP[box] * DAY - 4 * 3600000;
  function addCard(id, q) {
    const P = st.P, key = id + '|' + q.q;
    const old = P.cards.find(c => c.key === key);
    if (old) { old.box = 1; old.due = due(1); return; }
    const card = { key, id, q: q.q, o: q.o.slice(), a: q.a, why: q.why, box: 1, due: due(1), added: Date.now(), miss: 1 };
    if (q.fig) card.fig = q.fig;
    P.cards.push(card);
    if (P.cards.length > 200) { P.cards.sort((a, b) => b.box - a.box || a.added - b.added); P.cards.splice(0, P.cards.length - 200); }
  }
  function answerCard(key, ok) {
    const P = st.P, c = P.cards.find(x => x.key === key);
    if (!c) return;
    if (ok) {
      if (c.box >= 5) { P.cards = P.cards.filter(x => x !== c); P.grad = (P.grad || 0) + 1; return 'retired'; }
      c.box++; c.due = due(c.box);
    } else { c.box = 1; c.due = due(1); c.miss = (c.miss || 0) + 1; }
  }
  const dueCards = (now = Date.now()) => st.P.cards.filter(c => c.due <= now).sort((a, b) => a.box - b.box || a.due - b.due);

  /* ---------- summary numbers ---------- */
  function stats() {
    const P = st.P;
    const done = LIST.filter(x => isDone(x.id)).length;
    const tried = LIST.filter(x => P.best[x.id] !== undefined);
    const tests = P.attempts.length;
    const avg = tests ? P.attempts.reduce((a, t) => a + t.s, 0) / tests : 0;
    const exWatched = Object.values(P.examples).reduce((a, v) => a + Object.keys(v).length, 0);
    let streak = 0;
    const d = new Date();
    if (!P.days[dayKey(d)]) d.setDate(d.getDate() - 1); // today not studied yet: the streak is still alive
    for (; ; d.setDate(d.getDate() - 1)) { if (P.days[dayKey(d)]) streak++; else break; }
    const mcount = [0, 0, 0, 0, 0];
    LIST.forEach(x => mcount[mastery(x.id)]++);
    const todayStart = new Date(); todayStart.setHours(0, 0, 0, 0);
    const todaySecs = new Set(P.attempts.filter(a => a.t >= +todayStart).map(a => a.id)).size + P.mixed.filter(m => m.t >= +todayStart).length;
    return { done, tried, tests, avg, exWatched, days: Object.keys(P.days).length, streak, mcount, todaySecs };
  }

  function reset() { st.P = blank(); save(); }
  /* read the progress again after another device's work was merged in */
  function reload() { st.P = load(); if (OL.sci && OL.sci.load) OL.sci.load(); }   // science record follows the same student

  Object.assign(OL, { G11, UG, LIST, byId, PASS, DAY, st, save, touch, dayKey, get, set, isDone, mastery, MNAME, recordTest, lastTest, addCard, answerCard, dueCards, stats, reset, reload, logAnswer, rateCue, cueDue, CUE_STEPS });
})();
