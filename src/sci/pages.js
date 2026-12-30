/* Screens for every subject that uses this engine (Science, History, English):
   home, chapters, lessons (Learn · Examples · 3D · Practical · Quiz), topic tests, cue-card library,
   saved mistakes, timed model papers, mixed practice and progress. The address starts with the
   subject key (#sci/…, #hist/…, #eng/…). The maths app hands those addresses to OL.sci.route.
   Also the subjects hub (#subjects), the first screen of the app. */
(function () {
  const OL = window.OL, S = OL.sci, T = S.T, esc = S.esc;
  const $ = s => document.querySelector(s);
  const tri = (en, si, ta) => [en, si, ta];
  const G = () => String(window.GRADE || '10');
  const R = () => S.cur();
  const SB = () => S.SUB[R()];
  const NM = () => T(SB().t);
  const MN = () => [__t('Not started', 'ආරම්භ කර නැත', 'தொடங்கவில்லை'), __t('Started', 'ආරම්භ කළා', 'தொடங்கியது'), __t('Learning', 'ඉගෙන ගනිමින්', 'கற்கிறது'), __t('Good', 'හොඳයි', 'நன்று'), __t('Mastered', 'ප්‍රගුණ කළා', 'தேர்ச்சி பெற்றது')];
  const dot = id => { const m = S.mastery(id); return `<i class="md m${m}" title="${esc(MN()[m])}"></i>`; };
  const areaChip = a => `<span class="achip a-${a}">${esc(T(S.AREAS[a]))}</span>`;
  const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const motionOK = () => !document.documentElement.classList.contains('calm') && !(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches && !document.documentElement.classList.contains('motion'));
  let players = [], timer = null;
  const clean = () => { if (OL.cardset) OL.cardset.stop(); players.forEach(p => p && p.destroy && p.destroy()); players = []; if (S.three) S.three.stopAll(); if (OL.play) OL.play.stop(); if (timer) { clearInterval(timer); timer = null; } };

  /* ---------- the five places on the bottom bar, the same as Maths ---------- */
  const NAVK = ['home', 'topics', 'practice', 'ask', 'progress'];
  const href = k => k === 'home' ? '#' + R() : ['ask', 'notes', '3d', 'plan', 'play'].includes(k) ? '#' + k : `#${R()}/${k}`;
  const NAVL = {
    home: tri('Home', 'මුල් පිටුව', 'முகப்பு'), topics: tri('Learn', 'ඉගෙනීම', 'கற்க'), practice: tri('Practice', 'පුහුණුව', 'பயிற்சி'), ask: tri('Ask', 'අසන්න', 'கேள்'), progress: tri('Progress', 'ප්‍රගතිය', 'முன்னேற்றம்'),
    play: tri('Games', 'ක්‍රීඩා', 'விளையாட்டுகள்'),
    cards: tri('Cue cards', 'ඉඟි කාඩ්පත්', 'நினைவூட்டல் அட்டைகள்'), labs: tri('Practicals', 'ප්‍රායෝගික', 'செய்முறைகள்'), notes: tri('Short notes', 'කෙටි සටහන්', 'சுருக்கக் குறிப்புகள்'), '3d': tri('3D models', '3D ආකෘති', '3D மாதிரிகள்'),
    mist: tri('My mistakes', 'මගේ වැරදි', 'என் தவறுகள்'), paper: tri('Model papers', 'ආදර්ශ ප්‍රශ්න පත්‍ර', 'மாதிரி வினாத்தாள்கள்'), test: tri('Topic tests', 'මාතෘකා පරීක්ෂණ', 'தலைப்புத் தேர்வுகள்'), plan: tri('Study planner', 'අධ්‍යයන සැලසුම', 'கற்றல் திட்டம்'), subjects: tri('All subjects', 'සියලු විෂයයන්', 'எல்லாப் பாடங்களும்')
  };
  const NAVI = {
    home: '<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
    topics: '<path d="M4 5h16M4 12h16M4 19h10"/>',
    practice: '<path d="M12 3l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.4 6.8 19.1l1-5.8L3.5 9.2l5.9-.9z"/>',
    progress: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    labs: '<path d="M9 3h6M10 3v6L4.5 19a1.5 1.5 0 0 0 1.3 2h12.4a1.5 1.5 0 0 0 1.3-2L14 9V3"/><path d="M7 15h10"/>',
    notes: '<path d="M6 3h9l4 4v14H6z"/><path d="M9 11h7M9 15h7M9 7h3"/>',
    ask: '<path d="M4 5h16v11H9l-5 4z"/><path d="M9 10h.01M12 10h.01M15 10h.01"/>',
    '3d': '<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z"/><path d="M12 12l8-4.5M12 12v9M12 12L4 7.5"/>',
    play: '<rect x="2" y="7" width="20" height="11" rx="5.5"/><path d="M7 10.5v4M5 12.5h4M15.5 11.5h.01M18 13.5h.01"/>',
    cards: '<rect x="3" y="7" width="13" height="14" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2h-3"/>',
    mist: '<path d="M6 3h12v18l-6-4-6 4z"/><path d="M10 8l4 4M14 8l-4 4"/>',
    paper: '<path d="M6 3h9l4 4v14H6z"/><circle cx="12" cy="14" r="3.5"/><path d="M12 12.5V14l1 1"/>',
    test: '<path d="M9 11l2 2 4-4"/><rect x="4" y="4" width="16" height="16" rx="3"/>',
    plan: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    subjects: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>'
  };
  const ic = (k, s = 20) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${NAVI[k] || ''}</svg>`;
  const L = k => T(NAVL[k]);
  const PRACT = ['practice', 'cards', 'lab', 'labs', 'mix', 'mist', 'paper', 'test'];
  function navCur(h) {
    const p = h.replace('#', '').split('/');
    if (p[0] === 'ask') return 'ask';
    if (['notes', '3d', 'play', 'plan', 'bank', 'mod', 'set', 'today', 'explore', 'see', 'bonds', 'bond'].includes(p[0])) return 'practice';
    if (p[1] === 'l' || p[1] === 'topics') return 'topics';
    if (PRACT.includes(p[1])) return 'practice';
    if (p[1] === 'progress') return 'progress';
    return 'home';
  }
  const dueN = () => S.cueDue().filter(c => String(c.s.u.g) === G()).length + S.dueMistakes().length;
  function tabbar(tb) {
    const cur = navCur(location.hash), due = dueN();
    tb.innerHTML = NAVK.map(k => `<a href="${href(k)}" class="${cur === k ? 'cur' : ''}"${cur === k ? ' aria-current="page"' : ''}><span class="ic">${ic(k, 22)}</span>${esc(L(k))}${k === 'practice' && due ? `<span class="cnt">${due}</span>` : ''}</a>`).join('');
  }
  const extras = () => ['play', 'cards', 'mist', 'test', 'paper'].concat(R() === 'sci' ? ['labs'] : []).concat(['notes']).concat(R() === 'sci' ? ['3d'] : []).concat(['plan']);
  function side(sd, filter = '') {
    const f = filter.trim().toLowerCase(), cur = location.hash;
    let h = `<div class="nav1"><a href="#subjects">${ic('subjects', 19)}${esc(L('subjects'))}</a>${NAVK.filter(k => k !== 'topics').concat(extras()).map(k => `<a href="${href(k)}" class="${cur === href(k) || cur.startsWith(href(k) + '/') ? 'cur' : ''}">${ic(k, 19)}${esc(L(k))}</a>`).join('')}</div>`;
    S.ofGrade(G()).forEach(u => {
      const subs = u.s.filter(s => !f || (T(u.t) + ' ' + T(s.t)).toLowerCase().includes(f));
      if (!subs.length) return;
      const isCur = cur.startsWith(`#${R()}/l/${u.id}-`), open = isCur || !!f, dn = u.s.filter(s => S.P().done[s.id]).length;
      h += `<div class="unit${open ? ' open' : ''}${isCur ? ' cur' : ''}"><button type="button" aria-expanded="${open}"><span class="num${dn === u.s.length ? ' full' : ''}">${u.n}</span><span>${esc(T(u.t))}</span><span class="ucount">${dn}/${u.s.length}</span>
        <svg class="chev" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></button>
        <div class="subs">${subs.map(s => `<a href="#${R()}/l/${s.id}" class="${cur.startsWith(`#${R()}/l/${s.id}`) ? 'cur' : ''}">${dot(s.id)}<span>${s.code} ${esc(T(s.t))}</span></a>`).join('')}</div></div>`;
    });
    sd.innerHTML = h;
    sd.querySelectorAll('.unit>button').forEach(b => b.addEventListener('click', () => { const el = b.parentElement; el.classList.toggle('open'); b.setAttribute('aria-expanded', el.classList.contains('open')); }));
  }
  const crumb = (...xs) => `<div class="crumb">${xs.map(([h, t]) => h ? `<a href="${h}">${esc(t)}</a>` : `<span>${esc(t)}</span>`).join('<span>›</span>')}</div>`;

  /* ================= questions: authored, plus questions made from cue cards and formulas ================= */
  /* a cue card becomes a multiple-choice question; wrong options are other answers from the same subject */
  function cardQs(sec) {
    const pool = S.list.filter(x => x.u.subj === sec.u.subj && x !== sec).flatMap(x => (x.c || []).map(c => c[1]));
    const near = S.list.filter(x => x.u === sec.u && x !== sec).flatMap(x => (x.c || []).map(c => c[1]));
    return (sec.c || []).map(c => {
      const same = new Set([T(c[1])]), wrong = [];
      shuffle(near.slice()).concat(shuffle(pool.slice())).forEach(b => { if (wrong.length < 3 && !same.has(T(b))) { same.add(T(b)); wrong.push(b); } });
      if (wrong.length < 3) return null;
      return { q: c[0], o: [c[1], ...wrong], a: 0, e: c[1], gen: 1 };
    }).filter(Boolean);
  }
  /* a formula with sliders becomes a calculation question with fresh numbers each time */
  const fmt = (x, dp) => { const v = +x.toFixed(dp); return String(v); };
  function calcQs(sec) {
    const p = sec.a && sec.a.s === 'calc' && sec.a.p; if (!p || !p.vars || !p.f) return [];
    let f; try { f = OL.expr(p.f, p.vars.map(v => v.k)); } catch (e) { return []; }
    const out = [];
    for (let n = 0; n < 2; n++) {
      const v = p.vars.map(d => { const st = d.st || 1, lo = Math.max(d.min, st), steps = Math.max(1, Math.floor((d.max - lo) / st)); return +(lo + st * Math.floor(Math.random() * (steps + 1))).toFixed(4); });
      const ans = f(...v), dp = p.out.dp == null ? 2 : p.out.dp; if (!isFinite(ans) || ans === 0) continue;
      const opts = [ans, ans * 2, ans / 2, ans * 10, ans + (ans > 10 ? 10 : 1)].map(x => fmt(x, dp)).filter((x, i, a) => a.indexOf(x) === i).slice(0, 4);
      if (opts.length < 4) continue;
      const given = p.vars.map((d, i) => `${d.s || d.k} = ${v[i]} ${d.u || ''}`.trim()).join(', ');
      const ttl = T(p.out.l);
      out.push({ q: tri(`${p.eq}. If ${given}, find ${ttl}.`, `${p.eq}. ${given} නම්, ${ttl} සොයන්න.`, `${p.eq}. ${given} எனின், ${ttl} ஐக் காண்க.`), o: opts.map(x => `${x} ${p.out.u || ''}`.trim()), a: 0, e: tri(`${p.eq} → ${ttl} = ${opts[0]} ${p.out.u || ''}`, `${p.eq} → ${ttl} = ${opts[0]} ${p.out.u || ''}`, `${p.eq} → ${ttl} = ${opts[0]} ${p.out.u || ''}`), gen: 1 });
    }
    return out;
  }
  const allQs = sec => (sec.q || []).concat(calcQs(sec), cardQs(sec));
  /* a formula section also gets worked examples: formula → substitute → answer, solved by the Maths stepper */
  function calcEx(sec) {
    const p = sec.a && sec.a.s === 'calc' && sec.a.p; if (!p || !p.vars || !p.f) return [];
    let f; try { f = OL.expr(p.f, p.vars.map(v => v.k)); } catch (e) { return []; }
    const lhs = (p.out && p.out.s) || String(p.eq).split('=')[0].trim(), u = (p.out && p.out.u) || '', dp = p.out.dp == null ? 2 : p.out.dp;
    const sets = [p.vars.map(d => d.v), p.vars.map(d => { const st = d.st || 1, lo = Math.max(d.min, st), n = Math.max(1, Math.floor((d.max - lo) / st)); return +(lo + st * Math.floor(Math.random() * (n + 1))).toFixed(4); })];
    return sets.map((v, j) => {
      const ans = f(...v); if (!isFinite(ans)) return null;
      let sub = String(p.f).replace(/Math\.PI/g, 'π').replace(/Math\.sqrt/g, '√').replace(/\*\*\s*2/g, '²');
      p.vars.forEach((d, i) => { sub = sub.replace(new RegExp(`\\b${d.k}\\b`, 'g'), String(v[i])); });
      sub = sub.replace(/\*/g, ' × ').replace(/\//g, ' ÷ ').replace(/\s+/g, ' ').trim();
      const given = p.vars.map((d, i) => `${d.s || d.k} = ${v[i]} ${d.u || ''}`.trim()).join(', ');
      return { lv: j ? 'medium' : 'easy', q: tri(`${given}. Find ${T(p.out.l)}.`, `${given}. ${T(p.out.l)} සොයන්න.`, `${given}. ${T(p.out.l)} ஐக் காண்க.`),
        st: [[p.eq], [`${lhs} = ${sub}`], [`${lhs} = ${fmt(ans, dp)} ${u}`.trim()]] };
    }).filter(Boolean);
  }
  const exOf = s => (s.ex || []).concat(calcEx(s));   // written examples first, then fresh numbers for a formula
  const tagQ = (q, sec) => Object.assign({}, q, { sid: sec.id, tag: sec.code });

  /* ---------- one runner for every kind of question set ----------
     mode: lesson | mix | test | mist | paper. Paper: no feedback until the end, with a clock. */
  function run(host, items, mode, opt = {}) {
    const qs = items.map(q => { const o = q.o.map((x, i) => ({ x, ok: i === (q.a || 0) })); shuffle(o); return { raw: q, q: q.q, o, e: q.e, sid: q.sid, tag: q.tag, mk: q.mk }; });
    if (!qs.length) { host.innerHTML = `<section class="card mt"><p>${esc(opt.empty || __t('No questions yet.', 'තවම ප්‍රශ්න නැත.', 'இன்னும் வினாக்கள் இல்லை.'))}</p></section>`; return; }
    let k = 0; const picked = [];
    const paper = mode === 'paper', end0 = paper ? Date.now() + opt.mins * 60000 : 0;
    const finish = () => {
      if (timer) { clearInterval(timer); timer = null; }
      const right = picked.filter(x => x && x.ok).length, pc = Math.round(right / qs.length * 100);
      if (mode === 'lesson') S.quiz(opt.sec.id, pc); else if (mode !== 'mist') S.record(R(), pc, mode);
      if (OL.fx && pc === 100 && qs.length >= 5) setTimeout(OL.fx.confetti, 250);
      if (mode === 'mix') { const P = S.P(); P.mix[R()] = new Date().toDateString(); S.save(); }
      if (paper) qs.forEach((q, i) => { const p = picked[i]; if (q.sid) S.answer(q.sid, !!(p && p.ok)); if (!(p && p.ok) && q.sid) S.addMistake(q.sid, q.raw); });
      const msg = mode === 'mist' ? __t('Mistakes you get right move to a later box. After 5 right answers they leave the list.', 'නිවැරදි කළ වැරදි පසු පෙට්ටියකට යයි. නිවැරදි පිළිතුරු 5 කට පසු ඒවා ලැයිස්තුවෙන් ඉවත් වේ.', 'சரியாக்கிய தவறுகள் அடுத்த பெட்டிக்குச் செல்லும். 5 சரியான விடைகளுக்குப் பின் பட்டியலிலிருந்து நீங்கும்.')
        : pc >= 70 ? __t('Well done! Come back tomorrow: practice spread over days lasts longer.', 'ඉතා හොඳයි! හෙට නැවත එන්න: දින ගණනක් පුරා කරන පුහුණුව වැඩි කලක් මතක තිබේ.', 'சிறப்பு! நாளை மீண்டும் வாருங்கள்: பல நாள்களில் பரவிய பயிற்சி நீண்டகாலம் நினைவிலிருக்கும்.')
        : __t('Wrong answers are saved in My mistakes. Read those lessons again and try them later.', 'වැරදි පිළිතුරු මගේ වැරදි තුළ සුරැකේ. එම පාඩම් නැවත කියවා පසුව උත්සාහ කරන්න.', 'தவறான விடைகள் என் தவறுகளில் சேமிக்கப்படும். அப்பாடங்களை மீண்டும் படித்துப் பின்னர் முயலுங்கள்.');
      host.innerHTML = `<section class="card mt qres"><div class="big">${pc}%</div><p>${esc(__t(`${right} of ${qs.length} correct`, `${qs.length} න් ${right} ක් නිවැරදියි`, `${qs.length} இல் ${right} சரி`))}</p><p class="sub">${esc(msg)}</p>
        <div class="row" style="gap:8px;justify-content:center;flex-wrap:wrap">${opt.again ? `<button type="button" class="btn" id="qAgain">${esc(opt.againL || __t('Try again', 'නැවත උත්සාහ කරන්න', 'மீண்டும் முயல்க'))}</button>` : ''}<a class="btn pri" href="${opt.done || href('practice')}">${esc(__t('Done', 'අවසන්', 'முடிந்தது'))}</a></div></section>
        ${paper ? `<section class="card mt"><div class="h3">${esc(__t('Check your answers', 'ඔබේ පිළිතුරු පරීක්ෂා කරන්න', 'உங்கள் விடைகளைச் சரிபாருங்கள்'))}</div><ol class="prev">${qs.map((q, i) => { const p = picked[i]; return `<li class="${p && p.ok ? 'ok' : 'no'}"><p>${T(q.q)}</p><small>${p ? `${esc(__t('You:', 'ඔබ:', 'நீங்கள்:'))} ${T(p.x)} · ` : ''}${esc(__t('Answer:', 'පිළිතුර:', 'விடை:'))} <b>${T(q.o.find(o => o.ok).x)}</b></small></li>`; }).join('')}</ol></section>` : ''}`;
      const ag = $('#qAgain'); if (ag) ag.onclick = opt.again;
      if (opt.onEnd) opt.onEnd(pc);
    };
    const show = () => {
      if (k >= qs.length) return finish();
      const q = qs[k];
      host.innerHTML = `<section class="card mt"><div class="row sb"><small class="qn">${k + 1} / ${qs.length}${q.tag ? ` · ${esc(q.tag)}` : ''}</small>${paper ? '<b class="clock" id="clock"></b>' : ''}</div>
        <div class="qbar"><i style="width:${k / qs.length * 100}%"></i></div><p class="qq">${T(q.q)}</p><div class="opts">${q.o.map((o, i) => `<button type="button" class="opt" data-i="${i}">${mode === 'paper' ? `<span class="k">(${i + 1})</span>` : ''}${T(o.x)}</button>`).join('')}</div><div id="qfb"></div></section>`;
      if (paper) tick();
      host.querySelectorAll('.opt').forEach(b => b.onclick = () => {
        const o = q.o[+b.dataset.i]; picked[k] = o;
        if (paper) { k++; show(); return; }
        host.querySelectorAll('.opt').forEach((x, i) => { x.disabled = true; if (q.o[i].ok) x.classList.add('right'); }); if (!o.ok) b.classList.add('wrong');
        if (mode === 'mist') S.answerMistake(q.mk, o.ok);
        else { S.answer(q.sid || (opt.sec && opt.sec.id), o.ok); if (!o.ok && (q.sid || opt.sec)) S.addMistake(q.sid || opt.sec.id, q.raw); }
        $('#qfb').innerHTML = `<div class="fb ${o.ok ? 'ok' : 'no'}"><b>${esc(o.ok ? __t('Correct!', 'නිවැරදියි!', 'சரி!') : __t('Not quite.', 'නිවැරදි නැත.', 'சரியில்லை.'))}</b> ${q.e ? T(q.e) : ''}</div><button type="button" class="btn pri mt" id="qNext">${esc(k + 1 < qs.length ? __t('Next', 'ඊළඟ', 'அடுத்து') : __t('See my score', 'මගේ ලකුණ බලන්න', 'என் மதிப்பெண்'))} →</button>`;
        $('#qNext').onclick = () => { k++; show(); };
      });
    };
    function tick() {
      const c = $('#clock'); if (!c) return;
      const left = Math.max(0, end0 - Date.now()), m = Math.floor(left / 60000), s = Math.floor(left % 60000 / 1000);
      c.textContent = `⏱ ${m}:${String(s).padStart(2, '0')}`; c.classList.toggle('low', left < 120000);
      if (!timer) timer = setInterval(() => { if (Date.now() >= end0) { clearInterval(timer); timer = null; k = qs.length; finish(); } else tick(); }, 1000);
    }
    show();
  }

  /* ================= subjects hub: the first screen ================= */
  const chosenKey = 'ol-subjs';
  const ALL = () => ['maths'].concat(Object.keys(S.SUB));
  function chosen() { try { const v = JSON.parse(OL.get(chosenKey, 'null')); return Array.isArray(v) && v.length ? v.filter(k => ALL().includes(k)) : null; } catch (e) { return null; } }
  function subjInfo(k, mi) {
    if (k === 'maths') return Object.assign({ k, t: __t('Maths', 'ගණිතය', 'கணிதம்'), ic: '📐', col: '#2F67CF', home: '#home' }, mi || {});
    const P = S.P(), secs = S.secsOf(G(), k), done = secs.filter(s => P.done[s.id]).length;
    const last = Object.entries(P.viewed).sort((a, b) => b[1] - a[1]).map(e => S.byId[e[0]]).find(s => s && s.u.subj === k && String(s.u.g) === G());
    const due = S.cueDue(k).filter(c => String(c.s.u.g) === G()).length + S.dueMistakes(k).length;
    return { k, t: T(S.SUB[k].t), ic: S.SUB[k].ic, col: S.SUB[k].col, home: '#' + k, done, total: secs.length, due, cont: last ? `${last.code} ${T(last.t)}` : '' };
  }
  function hub(page, mi) {
    const pick = chosen(), list = (pick || ALL()).map(k => subjInfo(k, mi));
    const first = !pick, tot = list.reduce((a, x) => a + (x.total || 0), 0), dn = list.reduce((a, x) => a + (x.done || 0), 0), due = list.reduce((a, x) => a + (x.due || 0), 0);
    const card = x => { const pc = x.total ? Math.round(x.done / x.total * 100) : 0; return `<a class="sjcard" href="${x.home}" data-sj="${x.k}" style="--sc:${x.col}"><span class="sjic">${x.ic}</span><span class="sjt"><b>${esc(x.t)}</b><small>${esc(x.cont ? __t('Continue: ', 'දිගටම: ', 'தொடர்க: ') + x.cont : __t(`${x.total} lessons`, `පාඩම් ${x.total}`, `${x.total} பாடங்கள்`))}</small>
      <span class="bar sm"><i style="width:${pc}%"></i></span><small>${esc(__t(`${x.done}/${x.total} done`, `${x.total} න් ${x.done} ක් අවසන්`, `${x.total} இல் ${x.done} முடிந்தது`))}${x.due ? ` · <b class="dueb">${esc(__t(`${x.due} to review`, `පුනරීක්ෂණයට ${x.due}`, `மீள்பார்வைக்கு ${x.due}`))}</b>` : ''}</small></span>
      <span class="sjring" style="--p:${pc}"><b>${pc}%</b></span></a>`; };
    page.innerHTML = `<div class="hello"><div><h1>${esc(__t('Your subjects', 'ඔබේ විෂයයන්', 'உங்கள் பாடங்கள்'))}</h1><p>${esc(__t(`Grade ${G()} · ${dn} of ${tot} lessons complete`, `${G()} ශ්‍රේණිය · පාඩම් ${tot} න් ${dn} ක් සම්පූර්ණයි`, `தரம் ${G()} · ${tot} பாடங்களில் ${dn} முடிந்தன`))}</p></div>
        <button type="button" class="btn sm ghost" id="sjEdit">${esc(__t('Choose subjects', 'විෂයයන් තෝරන්න', 'பாடங்களைத் தெரிவுசெய்க'))}</button></div>
      ${due ? `<section class="card tplan"><div class="h3" style="margin:0">${esc(__t('Today', 'අද', 'இன்று'))}</div><p class="sub" style="margin:4px 0 0">${esc(__t(`${due} cards and mistakes are waiting across your subjects. A few minutes in each keeps them fresh.`, `ඔබේ විෂයයන් පුරා කාඩ් සහ වැරදි ${due} ක් බලා සිටී. එක් එක් විෂයයට විනාඩි කිහිපයක් ඒවා මතකයේ තබයි.`, `உங்கள் பாடங்களில் ${due} அட்டைகளும் தவறுகளும் காத்திருக்கின்றன. ஒவ்வொன்றிலும் சில நிமிடங்கள் நினைவில் வைக்கும்.`))}</p></section>` : ''}
      <div id="sjPick"></div>
      <div class="sjgrid mt">${list.map(card).join('')}</div>
      <p class="sub mt">${esc(__t('Tap a subject to open it. The button at the top takes you back here.', 'විෂයයක් විවෘත කිරීමට තට්ටු කරන්න. ඉහළ ඇති බොත්තම ඔබව නැවත මෙහි ගෙන එයි.', 'பாடத்தைத் திறக்கத் தட்டுக. மேலுள்ள பொத்தான் உங்களை மீண்டும் இங்கு கொண்டுவரும்.'))}</p>`;
    const editor = () => {
      const cur = new Set(chosen() || ALL());
      $('#sjPick').innerHTML = `<section class="card mt sjpick"><div class="h3">${esc(first ? __t('Welcome! Which subjects do you study?', 'සාදරයෙන් පිළිගනිමු! ඔබ අධ්‍යයනය කරන විෂයයන් මොනවාද?', 'வரவேற்கிறோம்! நீங்கள் எந்தப் பாடங்களைப் படிக்கிறீர்கள்?') : __t('Choose your subjects', 'ඔබේ විෂයයන් තෝරන්න', 'உங்கள் பாடங்களைத் தெரிவுசெய்க'))}</div>
        <div class="sjopts">${ALL().map(k => { const x = subjInfo(k, mi); return `<label><input type="checkbox" value="${k}"${cur.has(k) ? ' checked' : ''}> <span>${x.ic}</span> ${esc(x.t)}</label>`; }).join('')}</div>
        <button type="button" class="btn pri mt" id="sjSave">${esc(__t('Save', 'සුරකින්න', 'சேமி'))}</button></section>`;
      $('#sjSave').onclick = () => { const v = [...document.querySelectorAll('.sjopts input:checked')].map(i => i.value); OL.set(chosenKey, JSON.stringify(v.length ? v : ALL())); hub(page, mi); };
    };
    $('#sjEdit').onclick = editor;
    if (first) editor();
    page.querySelectorAll('.sjcard').forEach(a => a.addEventListener('click', () => OL.set('ol-subj', a.dataset.sj)));
    document.title = `${__t('Your subjects', 'ඔබේ විෂයයන්', 'உங்கள் பாடங்கள்')} – EduLab OL`;
  }

  /* ================= subject home ================= */
  const todayStr = () => new Date().toDateString();
  function nextSec() {
    const P = S.P(), secs = S.secsOf(G());
    const last = Object.entries(P.viewed).sort((a, b) => b[1] - a[1]).map(e => S.byId[e[0]]).find(s => s && s.u.subj === R() && String(s.u.g) === G());
    return last && !P.done[last.id] ? last : secs.find(s => !P.done[s.id]) || secs[0];
  }
  function home(page) {
    const P = S.P(), secs = S.secsOf(G()), done = secs.filter(s => P.done[s.id]).length;
    const cont = nextSec(), weak = S.weak(G(), 3);
    const areas = SB().areas.map(a => { const ss = secs.filter(s => s.u.area === a); return { a, d: ss.filter(s => P.done[s.id]).length, n: ss.length }; }).filter(x => x.n);
    page.innerHTML = `<div class="hello"><div><h1>${esc(__t(`Grade ${G()} ${NM()}`, `${G()} ශ්‍රේණිය ${NM()}`, `தரம் ${G()} ${NM()}`))}</h1><p>${esc(__t(`${done} of ${secs.length} lessons complete`, `පාඩම් ${secs.length} න් ${done} ක් සම්පූර්ණයි`, `${secs.length} பாடங்களில் ${done} முடிந்தன`))}</p></div></div>
      ${cont && R() === 'sci' ? '<section id="lagoon"></section>' : ''}
      ${todayPlan(cont)}
      <section class="card mt"><div class="h3">${esc(__t('Your progress by area', 'ක්ෂේත්‍රය අනුව ප්‍රගතිය', 'துறைவாரியாக முன்னேற்றம்'))}</div>
        ${areas.map(x => `<div class="arow">${areaChip(x.a)}<div class="bar"><i style="width:${x.n ? x.d / x.n * 100 : 0}%"></i></div><b>${x.d}/${x.n}</b></div>`).join('')}</section>
      ${weak.length ? `<section class="card mt"><div class="h3">${esc(__t('Study these again', 'මේවා නැවත පාඩම් කරන්න', 'இவற்றை மீண்டும் படிக்கவும்'))}</div><div class="wlist">${weak.map(s => `<a href="#${R()}/l/${s.id}">${dot(s.id)}<span>${s.code} ${esc(T(s.t))}</span><small>${esc(T(s.u.t))}</small></a>`).join('')}</div></section>` : ''}`;
    if ($('#lagoon')) OL.lagoon.mount($('#lagoon'), {
      areas: OL.lagoon.order.sci.map(k => ({ k, units: S.ofGrade(G()).filter(u => u.area === k).map(u => ({ n: u.n, t: T(u.t), done: u.s.filter(x => P.done[x.id]).length, total: u.s.length, href: `#sci/l/${(u.s.find(x => !P.done[x.id]) || u.s[0]).id}` })) })),
      next: { k: cont.u.area, href: `#sci/l/${cont.id}`, t: `${cont.code} ${esc(T(cont.t))}`, small: P.viewed[cont.id] ? __t('Continue', 'දිගටම කරන්න', 'தொடர்க') : __t('Your next lesson', 'ඔබේ ඊළඟ පාඩම', 'உங்கள் அடுத்த பாடம்'), cta: P.viewed[cont.id] ? __t('Continue', 'දිගටම කරන්න', 'தொடர்க') : __t('Start', 'අරඹන්න', 'தொடங்கு') }
    });
    document.title = `${NM()} – EduLab OL`;
  }
  function todayPlan(cont) {
    const P = S.P(), due = dueN(), mixed = P.mix[R()] === todayStr();
    const it = (ok, h, t, sub) => `<a class="titem${ok ? ' ok' : ''}" href="${h}"><span class="tck">${ok ? '✓' : ''}</span><span><b>${esc(t)}</b><small>${esc(sub)}</small></span><span class="tgo">→</span></a>`;
    const cd = S.cueDue().filter(c => String(c.s.u.g) === G()).length, md = S.dueMistakes().length;
    return `<section class="card mt tplan"><div class="row sb"><div class="h3" style="margin:0">${esc(__t("Today's plan", 'අද සැලසුම', 'இன்றைய திட்டம்'))}</div><span class="chip">${esc(__t('about 20 min', 'විනාඩි 20 ක් පමණ', 'சுமார் 20 நிமி.'))}</span></div>
      ${it(!due, md && !cd ? href('mist') : R() === 'sci' ? '#today' : href('cards'), __t('1. Remember', '1. මතක් කරන්න', '1. நினைவுகூர்'), due ? __t(`${cd} cue cards and ${md} mistakes are due`, `ඉඟි කාඩ්පත් ${cd} ක් සහ වැරදි ${md} ක් නියමිතයි`, `${cd} அட்டைகளும் ${md} தவறுகளும் உரியவை`) : __t('Nothing due. Well done!', 'නියමිත කිසිවක් නැත. ඉතා හොඳයි!', 'உரியது எதுவுமில்லை. சிறப்பு!'))}
      ${cont ? it(!!P.done[cont.id], `#${R()}/l/${cont.id}`, __t('2. Learn', '2. ඉගෙන ගන්න', '2. கற்க'), `${cont.code} ${T(cont.t)}`) : ''}
      ${it(mixed, href('mix'), __t('3. Mix it up', '3. මිශ්‍ර කරන්න', '3. கலந்து பயிற்சி'), __t('Questions from different lessons, like in the exam', 'විභාගයේ මෙන් විවිධ පාඩම්වලින් ප්‍රශ්න', 'தேர்வில் போல வெவ்வேறு பாடங்களிலிருந்து வினாக்கள்'))}
    </section>`;
  }

  /* ================= chapters and lessons ================= */
  function chapterList() {
    const P = S.P();
    return `<div class="clist">${S.ofGrade(G()).map(u => { const d = u.s.filter(s => P.done[s.id]).length; return `<a class="crow" href="#${R()}/l/${u.s[0].id}"><span class="num c-${u.area}">${u.n}</span><span class="ct"><b>${esc(T(u.t))}</b><small>${esc(T(S.AREAS[u.area]))} · ${d}/${u.s.length}</small></span><span class="bar sm"><i style="width:${d / u.s.length * 100}%"></i></span></a>`; }).join('')}</div>`;
  }
  function topics(page) {
    page.innerHTML = `<h1 class="title">${esc(__t(`Grade ${G()} ${NM()}`, `${G()} ශ්‍රේණිය ${NM()}`, `தரம் ${G()} ${NM()}`))}</h1><p class="sub">${esc(T(SB().book))}</p>
      ${S.ofGrade(G()).map(u => `<section class="card mt"><div class="row sb"><div class="h3">${u.n}. ${esc(T(u.t))}</div>${areaChip(u.area)}</div>
        <div class="slist">${u.s.map(s => `<a href="#${R()}/l/${s.id}">${dot(s.id)}<span>${s.code} ${esc(T(s.t))}</span>${exOf(s).length ? '<i class="tag3d">✎</i>' : ''}${(s.lab || []).length ? '<i class="taglab">🧪</i>' : ''}</a>`).join('')}</div>
        <a class="btn sm ghost mt" href="#${R()}/test/${u.id}">${ic('test', 16)} ${esc(__t('Topic test', 'මාතෘකා පරීක්ෂණය', 'தலைப்புத் தேர்வு'))}</a></section>`).join('')}`;
    document.title = `${L('topics')} · ${NM()} – EduLab OL`;
  }
  function lesson(page, s, tab) {
    S.view(s.id);
    const labs = (s.lab || []).map(id => S.labs && S.labs.byId[id]).filter(Boolean);
    const m3 = s.m3 ? [].concat(s.m3) : [];
    const TABS = [['learn', tri('Learn', 'ඉගෙන ගන්න', 'கற்க')]].concat(exOf(s).length ? [['ex', tri('Examples', 'නිදසුන්', 'உதாரணங்கள்')]] : []).concat(R() === 'sci' ? [['3d', tri('3D', '3D', '3D')]] : []).concat(labs.length ? [['lab', tri('Practical', 'ප්‍රායෝගික', 'செய்முறை')]] : []).concat([['quiz', tri('Quiz', 'ප්‍රශ්න', 'வினாடி வினா')]]);
    tab = TABS.some(t => t[0] === tab) ? tab : 'learn';
    const u = s.u, us = S.ofGrade(G(), u.subj), k = u.s.indexOf(s), prev = u.s[k - 1] || null, nu = us[us.indexOf(u) + 1], next = u.s[k + 1] || (nu && nu.s[0]);
    page.innerHTML = `${crumb(['#' + R(), NM()], ['#' + R() + '/topics', `${u.n}. ${T(u.t)}`])}
      <div class="row sb" style="gap:8px;align-items:flex-start"><h1 class="title">${s.code} ${esc(T(s.t))}</h1>${areaChip(u.area)}</div>
      <div class="seg ltabs" data-swipe role="tablist">${TABS.map(([t, l]) => `<button type="button" role="tab" data-t="${t}" class="${t === tab ? 'on' : ''}" aria-selected="${t === tab}">${esc(T(l))}</button>`).join('')}</div>
      <div id="sbody"></div>
      <div class="qnext">${prev ? `<a class="btn ghost" href="#${R()}/l/${prev.id}">‹ ${prev.code}</a>` : '<span></span>'}${next ? `<a class="btn" href="#${R()}/l/${next.id}">${next.code} ${esc(T(next.t))} ›</a>` : ''}</div>`;
    page.querySelectorAll('.ltabs button').forEach(b => b.onclick = () => { history.replaceState(null, '', `#${R()}/l/${s.id}/${b.dataset.t}`); clean(); lesson(page, s, b.dataset.t); });
    const body = $('#sbody');
    if (tab === 'learn') {
      body.innerHTML = `${s.a ? '<div class="sanimw" id="sanim"></div>' : ''}
        <section class="card mt sl-notes"><ul class="kpts">${(s.p || []).map(x => `<li>${T(x)}</li>`).join('')}</ul>
          ${s.k ? `<div class="kbox"><b>${esc(__t('Remember', 'මතක තබා ගන්න', 'நினைவில் கொள்க'))}</b><div>${T(s.k)}</div></div>` : ''}
          ${(s.w || []).length ? `<div class="kterms">${s.w.map(w => `<span title="${esc(T(w[1] || ''))}"><b>${esc(T(w[0]))}</b>${w[1] ? ' – ' + esc(T(w[1])) : ''}</span>`).join('')}</div>` : ''}</section>
        ${(s.more || []).length ? `<section class="card mt morebox"><div class="h3">${esc(__t('More for the exam', 'විභාගයට තවත් කරුණු', 'பரீட்சைக்கு மேலும்'))}</div><ul class="kpts">${s.more.map(x => `<li>${T(x)}</li>`).join('')}</ul></section>` : ''}
        ${s.mis && OL.mistakes ? OL.mistakes.box({ wrong: esc(T(s.mis[0])), right: esc(T(s.mis[1])) }) : ''}
        ${s.tl ? timeline(s.tl) : ''}
        <div class="row mt" style="gap:8px;flex-wrap:wrap"><button type="button" class="btn sm" id="addNote">＋ ${esc(__t('Add to my short notes', 'මගේ කෙටි සටහන්වලට එක් කරන්න', 'என் சுருக்கக் குறிப்புகளில் சேர்க்க'))}</button>
          ${R() === 'sci' ? OL.cardset.link(s.id) : ''}
          <a class="btn sm ghost" href="#ask/${s.id}">${esc(__t('Ask about this', 'මේ ගැන අසන්න', 'இதைப் பற்றிக் கேள்'))}</a>
          ${exOf(s).length ? `<a class="btn sm" href="#${R()}/l/${s.id}/ex">${esc(__t('Worked examples', 'විසඳූ නිදසුන්', 'தீர்க்கப்பட்ட உதாரணங்கள்'))}</a>` : ''}
          <a class="btn sm pri" href="#${R()}/l/${s.id}/quiz">${esc(__t('Check yourself', 'ඔබම පරීක්ෂා කරන්න', 'உங்களைச் சரிபார்க்கவும்'))} →</a></div>`;
      if (s.a) { players.push(S.anim.mount($('#sanim'), s.a)); if (OL.play) OL.play.sci($('#sanim'), s); }
      $('#addNote').onclick = () => { if (S.notes) S.notes.addSection(s.id); toast(__t('Added to your notes', 'ඔබේ සටහන්වලට එක් කළා', 'உங்கள் குறிப்புகளில் சேர்க்கப்பட்டது')); };
    } else if (tab === 'ex') examples(body, s);
    else if (tab === '3d') {
      body.innerHTML = '<div id="t3w" class="mt"></div>'; OL.cardset.model($('#t3w'), OL.cardset.get(s.id));
    } else if (tab === 'lab') {
      body.innerHTML = labs.map(l => `<a class="lrow mt" href="#sci/lab/${l.id}"><span class="lic">🧪</span><span><b>${esc(T(l.t))}</b><small>${esc(T(l.aim || ''))}</small></span>${S.P().labs[l.id] ? '<span class="chip ok">✓</span>' : ''}</a>`).join('');
    } else {
      const go = () => run(body, shuffle(allQs(s)).slice(0, 8).map(q => tagQ(q, s)), 'lesson', { sec: s, again: go, done: `#${R()}/l/${s.id}`, empty: __t('Questions for this lesson are coming soon.', 'මෙම පාඩමේ ප්‍රශ්න ළඟදීම.', 'இப்பாடத்தின் வினாக்கள் விரைவில்.') });
      go();
    }
    document.title = `${s.code} ${T(s.t)} – EduLab OL`;
  }
  /* dates for history lessons: [[year, text], …] */
  function timeline(tl) {
    return `<section class="card mt"><div class="h3">${esc(__t('Timeline', 'කාලරේඛාව', 'காலக்கோடு'))}</div><ol class="tline">${tl.map(([y, x]) => `<li><b>${esc(T(y))}</b><span>${T(x)}</span></li>`).join('')}</ol></section>`;
  }
  /* worked examples with the same step-by-step viewer as Maths */
  function examples(host, s) {
    const ex = exOf(s);
    let cur = 0;
    const draw = () => {
      const e = ex[cur];
      host.innerHTML = `<p class="sub mt">${esc(__t('Go one step at a time. Each card shows what changes and why.', 'වරකට එක් පියවරක් යන්න. එක් එක් කාඩ්පත වෙනස් වන දේ සහ හේතුව පෙන්වයි.', 'ஒவ்வொரு படியாகச் செல்லுங்கள். ஒவ்வொரு அட்டையும் என்ன மாறுகிறது, ஏன் என்று காட்டும்.'))}</p>
        ${ex.length > 1 ? `<div class="seg sa-seg">${ex.map((x, i) => `<button type="button" data-i="${i}" class="${i === cur ? 'on' : ''}">${i + 1}</button>`).join('')}</div>` : ''}
        <section class="card mt"><small class="qn">${esc(e.lv === 'hard' ? __t('Hard', 'අපහසු', 'கடினம்') : e.lv === 'medium' ? __t('Medium', 'මධ්‍යම', 'நடுத்தரம்') : __t('Easy', 'පහසු', 'எளிது'))}</small><p class="qq">${T(e.q)}</p></section><div id="exStp"></div>`;
      host.querySelectorAll('[data-i]').forEach(b => b.onclick = () => { cur = +b.dataset.i; draw(); });
      const lines = e.st.map((x, i) => ({ m: [T(x[0])], n: x[1] ? T(x[1]) : '', hi: i === e.st.length - 1 ? 1 : 0, lab: x[2] ? T(x[2]) : null, why: x[3] ? T(x[3]) : '' }));
      const txt = !!(s.ex && s.ex.includes(e)); $('#exStp').classList.toggle('txtex', txt);
      const p = OL.stepper.mount($('#exStp'), lines, { lvKey: e.lv || 'easy', noMark: R() === 'hist', mathHTML: m => (Array.isArray(m) ? m.join(' ') : String(m)), motionOK, onDone: () => { if (cur + 1 < ex.length) { cur++; draw(); } } });
      players.push(p);
    };
    draw();
  }

  /* ================= practice ================= */
  function mixItems(n, secs) {
    const P = S.P(), pool = (secs || S.secsOf(G())).filter(s => (secs || P.viewed[s.id] || P.best[s.id] !== undefined) && allQs(s).length);
    if (!pool.length) return [];
    const w = pool.map(s => 5 - S.mastery(s.id)), tot = w.reduce((a, b) => a + b, 0);
    const pick = () => { let r = Math.random() * tot; for (let i = 0; i < pool.length; i++) { r -= w[i]; if (r <= 0) return pool[i]; } return pool[pool.length - 1]; };
    const out = [], used = new Set(), qc = new Map();
    for (let t = 0; out.length < n && t < 600; t++) {
      const sec = pick();
      if (pool.length > 1 && out.length && out[out.length - 1].sid === sec.id) continue;
      if (!qc.has(sec)) qc.set(sec, allQs(sec));
      const qq = qc.get(sec), q = qq[Math.floor(Math.random() * qq.length)], key = sec.id + JSON.stringify(q.q);
      if (used.has(key)) continue; used.add(key);
      out.push(tagQ(q, sec));
    }
    return out;
  }
  function mix(page) {
    page.innerHTML = `${crumb([href('practice'), L('practice')], [null, __t("Today's mix", 'අද මිශ්‍රණය', 'இன்றைய கலவை')])}
      <h1 class="title">${esc(__t("Today's mixed practice", 'අද මිශ්‍ර පුහුණුව', 'இன்றைய கலப்புப் பயிற்சி'))}</h1>
      <p class="sub" style="margin-top:-6px">${esc(__t('Questions from different lessons you have opened. Mixing them is harder, but it helps you remember and choose the right idea in the exam.', 'ඔබ විවෘත කළ විවිධ පාඩම්වලින් ප්‍රශ්න. මිශ්‍ර කිරීම අපහසු වුවත්, එය මතක තබා ගැනීමට සහ විභාගයේදී නිවැරදි අදහස තෝරා ගැනීමට උපකාරී වේ.', 'நீங்கள் திறந்த வெவ்வேறு பாடங்களிலிருந்து வினாக்கள். கலப்பது கடினம், ஆனால் நினைவில் வைக்கவும் தேர்வில் சரியான கருத்தைத் தெரிவுசெய்யவும் உதவும்.'))}</p><div id="mixq"></div>`;
    const go = () => run($('#mixq'), mixItems(8), 'mix', { again: go, againL: __t('Another mix', 'තවත් මිශ්‍රණයක්', 'மற்றொரு கலவை'), empty: __t('Open a few lessons first. Then a mixed set appears here every day.', 'පළමුව පාඩම් කිහිපයක් විවෘත කරන්න. ඉන්පසු සෑම දිනකම මිශ්‍ර කට්ටලයක් මෙහි දිස් වේ.', 'முதலில் சில பாடங்களைத் திறக்கவும். பின் ஒவ்வொரு நாளும் கலப்புத் தொகுப்பு இங்கு தோன்றும்.') });
    go();
  }
  function practice(page) {
    const P = S.P(), today = P.mix[R()] === todayStr(), opened = S.secsOf(G()).filter(s => P.viewed[s.id]).length;
    const cd = S.cueDue().filter(c => String(c.s.u.g) === G()).length, md = S.dueMistakes().length, mAll = S.allMistakes().length;
    const labsAll = R() === 'sci' && S.labs ? S.labs.ofGrade(G()) : [], labsDone = labsAll.filter(l => P.labs[l.id]).length;
    const lastPaper = P.hist.filter(h => h.sj === R() && h.k === 'paper').pop();
    const tile = (k, sub, n) => `<a href="${href(k)}">${ic(k, 22)}<span><b>${esc(L(k))}${n ? ` <span class="cnt in">${n}</span>` : ''}</b><small>${esc(sub)}</small></span></a>`;
    page.innerHTML = `<h1 class="title">${esc(L('practice'))} · ${esc(NM())}</h1>
      <section class="dhero${today ? ' done' : ''}"><div><small>${esc(__t('TODAY · ABOUT 10 MINUTES', 'අද · විනාඩි 10 ක් පමණ', 'இன்று · சுமார் 10 நிமிடம்'))}</small>
        <h2>${esc(today ? __t("Today's mix is done ✓", 'අද මිශ්‍රණය අවසන් ✓', 'இன்றைய கலவை முடிந்தது ✓') : __t("Today's mixed practice", 'අද මිශ්‍ර පුහුණුව', 'இன்றைய கலப்புப் பயிற்சி'))}</h2>
        <p>${esc(opened ? __t('8 questions from different lessons you have opened. Mixing topics and spacing practice over days helps you remember until the exam.', 'ඔබ විවෘත කළ විවිධ පාඩම්වලින් ප්‍රශ්න 8 ක්. මාතෘකා මිශ්‍ර කිරීම සහ දින ගණනක් පුරා පුහුණුව බෙදීම විභාගය දක්වා මතකය රැක ගැනීමට උපකාරී වේ.', 'நீங்கள் திறந்த வெவ்வேறு பாடங்களிலிருந்து 8 வினாக்கள். தலைப்புகளைக் கலந்து பல நாள்களில் பயிற்சி செய்வது தேர்வு வரை நினைவில் வைக்க உதவும்.') : __t('Open your first lesson, then a mixed set of questions appears here every day.', 'ඔබේ පළමු පාඩම විවෘත කරන්න; ඉන්පසු සෑම දිනකම මිශ්‍ර ප්‍රශ්න කට්ටලයක් මෙහි දිස් වේ.', 'உங்கள் முதல் பாடத்தைத் திறக்கவும்; பின் ஒவ்வொரு நாளும் கலப்பு வினாக்கள் இங்கு தோன்றும்.'))}</p></div>
        <a class="btn amber" href="${opened ? href('mix') : href('topics')}">${esc(opened ? (today ? __t('Another mix', 'තවත් මිශ්‍රණයක්', 'மற்றொரு கலவை') : __t('Start', 'අරඹන්න', 'தொடங்கு')) : L('topics'))} →</a></section>
      <div class="ptiles">
        ${tile('play', __t('Play every animation and 3D model for stars', 'සෑම සජීවිකරණයක් සහ 3D ආකෘතියක් ම ක්‍රීඩා කර තරු දිනන්න', 'ஒவ்வோர் அசைவூட்டத்தையும் 3D மாதிரியையும் விளையாடி நட்சத்திரங்களை வெல்லுங்கள்'))}
        ${tile('cards', cd ? __t(`${cd} due now`, `දැන් ${cd} ක් නියමිතයි`, `இப்போது ${cd} உள்ளன`) : __t('Nothing due now', 'දැන් නියමිත කිසිවක් නැත', 'இப்போது எதுவுமில்லை'), cd)}
        ${tile('mist', mAll ? __t(`${mAll} saved · ${md} due`, `සුරැකි ${mAll} · නියමිත ${md}`, `${mAll} சேமிப்பு · ${md} உரியவை`) : __t('Wrong answers are saved here', 'වැරදි පිළිතුරු මෙහි සුරැකේ', 'தவறான விடைகள் இங்கு சேமிக்கப்படும்'), md)}
        ${tile('test', __t('10 fresh questions on one chapter', 'එක් පරිච්ඡේදයකින් නව ප්‍රශ්න 10', 'ஒரு அத்தியாயத்தில் 10 புதிய வினாக்கள்'))}
        ${tile('paper', lastPaper ? __t(`Last: ${lastPaper.pc}%`, `අවසන්: ${lastPaper.pc}%`, `கடைசி: ${lastPaper.pc}%`) : __t('Timed, like the real exam', 'සැබෑ විභාගය මෙන් කාලය සමඟ', 'உண்மைத் தேர்வு போல நேரத்துடன்'))}
        ${labsAll.length ? tile('labs', `${labsDone}/${labsAll.length} ${__t('done', 'අවසන්', 'முடிந்தது')}`) : ''}
        <a href="#bank">${ic('paper', 22)}<span><b>${esc(__t('Paper bank', 'ප්‍රශ්න පත්‍ර බැංකුව', 'வினாத்தாள் வங்கி'))}</b><small>${esc(__t('Past, term and model papers with answers', 'පිළිතුරු සහිත පසුගිය, වාර සහ ආදර්ශ ප්‍රශ්න පත්‍ර', 'விடைகளுடன் கடந்தகால, தவணை, மாதிரி வினாத்தாள்கள்'))}</small></span></a>
        ${tile('notes', __t('Make revision notes to print', 'මුද්‍රණය සඳහා පුනරීක්ෂණ සටහන් සාදන්න', 'அச்சிட மீள்பார்வைக் குறிப்புகள்'))}
        ${R() === 'sci' ? tile('3d', __t('Body systems, cells and atoms', 'දේහ පද්ධති, සෛල සහ පරමාණු', 'உடல் தொகுதிகள், கலங்கள், அணுக்கள்')) : ''}
        ${tile('plan', __t('Term dates and your timetable', 'වාර දින සහ ඔබේ කාලසටහන', 'தவணைத் தேதிகளும் கால அட்டவணையும்'))}
      </div>
      <section class="card"><div class="h3">${esc(__t('How to practise well', 'හොඳින් පුහුණු වන ආකාරය', 'நன்றாகப் பயிற்சி செய்வது எப்படி'))}</div>
        <ul class="plist"><li>${esc(__t('Test yourself instead of rereading: try to remember first, then check.', 'නැවත කියවීම වෙනුවට ඔබම පරීක්ෂා කරන්න: පළමුව මතක් කිරීමට උත්සාහ කර, ඉන්පසු පරීක්ෂා කරන්න.', 'மீண்டும் வாசிப்பதற்குப் பதில் உங்களைச் சோதியுங்கள்: முதலில் நினைவுகூர முயன்று பின் சரிபாருங்கள்.'))}</li>
        <li>${esc(__t('A little every day beats a lot in one night. Cards come back just before you would forget them.', 'එක් රැයක බොහෝ දේට වඩා සෑම දිනකම ටිකක් හොඳයි. ඔබ අමතක කිරීමට ආසන්න වන විට කාඩ් නැවත පැමිණේ.', 'ஒரே இரவில் அதிகத்தை விட ஒவ்வொரு நாளும் கொஞ்சம் சிறந்தது. மறக்கும் முன் அட்டைகள் மீண்டும் வரும்.'))}</li>
        <li>${esc(__t('Mix topics: the exam does not tell you which lesson a question comes from.', 'මාතෘකා මිශ්‍ර කරන්න: ප්‍රශ්නයක් කුමන පාඩමෙන් දැයි විභාගය නොකියයි.', 'தலைப்புகளைக் கலந்திடுங்கள்: வினா எந்தப் பாடத்திலிருந்து என்று தேர்வு சொல்லாது.'))}</li></ul></section>`;
    document.title = `${L('practice')} · ${NM()} – EduLab OL`;
  }

  /* ---------- topic tests: 10 fresh questions from one chapter ---------- */
  function tests(page, uid) {
    const u = S.ofGrade(G()).find(x => x.id === uid);
    if (u) {
      page.innerHTML = `${crumb([href('test'), L('test')], [null, `${u.n}. ${T(u.t)}`])}<h1 class="title">${esc(__t('Topic test', 'මාතෘකා පරීක්ෂණය', 'தலைப்புத் தேர்வு'))}: ${esc(T(u.t))}</h1><div id="tq"></div>`;
      const go = () => run($('#tq'), mixItems(10, u.s), 'test', { again: go, againL: __t('New questions', 'නව ප්‍රශ්න', 'புதிய வினாக்கள்'), done: href('test'), onEnd: pc => { const P = S.P(); P.best['T' + u.id] = Math.max(P.best['T' + u.id] || 0, pc); S.save(); } });
      go(); return;
    }
    const P = S.P();
    page.innerHTML = `${crumb([href('practice'), L('practice')], [null, L('test')])}<h1 class="title">${esc(L('test'))}</h1>
      <p class="sub">${esc(__t('Each test takes 10 questions from one chapter, different every time. Wrong answers go to My mistakes.', 'සෑම පරීක්ෂණයක්ම එක් පරිච්ඡේදයකින් ප්‍රශ්න 10 ක් ගනී, සෑම විටම වෙනස්. වැරදි පිළිතුරු මගේ වැරදි වෙත යයි.', 'ஒவ்வொரு தேர்வும் ஒரு அத்தியாயத்திலிருந்து 10 வினாக்களை எடுக்கும், ஒவ்வொரு முறையும் வேறுபடும். தவறான விடைகள் என் தவறுகளுக்குச் செல்லும்.'))}</p>
      <div class="clist mt">${S.ofGrade(G()).map(u => { const b = P.best['T' + u.id]; return `<a class="crow" href="#${R()}/test/${u.id}"><span class="num c-${u.area}">${u.n}</span><span class="ct"><b>${esc(T(u.t))}</b><small>${esc(b === undefined ? __t('Not tried yet', 'තවම උත්සාහ කර නැත', 'இன்னும் முயலவில்லை') : __t(`Best: ${b}%`, `හොඳම: ${b}%`, `சிறந்தது: ${b}%`))}</small></span>${b !== undefined ? `<span class="chip${b >= 70 ? ' ok' : ''}">${b}%</span>` : ''}</a>`; }).join('')}</div>`;
    document.title = `${L('test')} · ${NM()} – EduLab OL`;
  }

  /* ---------- saved mistakes, Leitner boxes like Maths ---------- */
  function mistakes(page, sub) {
    const all = S.allMistakes(), due = S.dueMistakes();
    if (sub === 'go') {
      page.innerHTML = `${crumb([href('mist'), L('mist')], [null, __t('Review', 'පුනරීක්ෂණය', 'மீள்பார்வை')])}<div id="mq"></div>`;
      run($('#mq'), shuffle(due).slice(0, 12).map(m => Object.assign({}, m.q, { sid: m.sid, tag: S.byId[m.sid].code, mk: m.key })), 'mist', { done: href('mist'), empty: __t('No mistakes are due now.', 'දැන් නියමිත වැරදි නැත.', 'இப்போது உரிய தவறுகள் இல்லை.') });
      return;
    }
    const box = [1, 2, 3, 4, 5].map(b => all.filter(m => m.box === b).length);
    page.innerHTML = `${crumb([href('practice'), L('practice')], [null, L('mist')])}<h1 class="title">${esc(L('mist'))}</h1>
      <p class="sub">${esc(__t('Every question you get wrong is saved here. Answer it right and it moves to the next box and comes back later. After box 5 it is learned.', 'ඔබට වැරදෙන සෑම ප්‍රශ්නයක්ම මෙහි සුරැකේ. නිවැරදිව පිළිතුරු දුන් විට එය ඊළඟ පෙට්ටියට ගොස් පසුව නැවත පැමිණේ. 5 වන පෙට්ටියෙන් පසු එය ඉගෙන ගෙන ඇත.', 'நீங்கள் தவறிய ஒவ்வொரு வினாவும் இங்கு சேமிக்கப்படும். சரியாக விடையளித்தால் அடுத்த பெட்டிக்குச் சென்று பின்னர் மீண்டும் வரும். 5ஆம் பெட்டிக்குப் பின் கற்றுக்கொண்டதாகும்.'))}</p>
      <div class="boxes">${box.map((n, i) => `<span><b>${n}</b>${esc(__t(`Box ${i + 1}`, `පෙට්ටිය ${i + 1}`, `பெட்டி ${i + 1}`))}</span>`).join('')}</div>
      <section class="card mt"><p>${esc(due.length ? __t(`${due.length} mistakes are ready to try again.`, `වැරදි ${due.length} ක් නැවත උත්සාහ කිරීමට සූදානම්.`, `${due.length} தவறுகள் மீண்டும் முயல தயார்.`) : all.length ? __t('Nothing is due right now. Come back later.', 'දැන් නියමිත කිසිවක් නැත. පසුව එන්න.', 'இப்போது எதுவும் உரியதில்லை. பின்னர் வாருங்கள்.') : __t('No mistakes saved yet. Do a quiz or a test.', 'තවම වැරදි සුරැකී නැත. ප්‍රශ්නාවලියක් හෝ පරීක්ෂණයක් කරන්න.', 'இன்னும் தவறுகள் சேமிக்கப்படவில்லை. வினாடிவினா அல்லது தேர்வு செய்யுங்கள்.'))}</p>
        ${due.length ? `<a class="btn pri" href="${href('mist')}/go">${esc(__t('Review now', 'දැන් පුනරීක්ෂණය කරන්න', 'இப்போது மீள்பார்'))} →</a>` : ''}</section>
      ${all.length ? `<section class="card mt"><div class="h3">${esc(__t('By lesson', 'පාඩම අනුව', 'பாடவாரியாக'))}</div><div class="wlist">${[...new Set(all.map(m => m.sid))].map(id => S.byId[id]).map(s => `<a href="#${R()}/l/${s.id}">${dot(s.id)}<span>${s.code} ${esc(T(s.t))}</span><small>${all.filter(m => m.sid === s.id).length}</small></a>`).join('')}</div></section>` : ''}`;
    document.title = `${L('mist')} · ${NM()} – EduLab OL`;
  }

  /* ---------- timed model papers: original questions mixed from the whole grade ---------- */
  function papers(page, sub) {
    const sets = [[20, 25], [40, 60]];
    if (sub === '20' || sub === '40') {
      const n = +sub, mins = sets.find(x => x[0] === n)[1];
      const secs = S.secsOf(G()), per = Math.max(1, Math.ceil(n / secs.length));
      let items = []; shuffle(secs.slice()).forEach(s => { const qq = shuffle(allQs(s)).slice(0, per); qq.forEach(q => items.push(tagQ(q, s))); });
      items = shuffle(items).slice(0, n);
      page.innerHTML = `${crumb([href('paper'), L('paper')], [null, __t(`${n} questions · ${mins} min`, `ප්‍රශ්න ${n} · මිනි ${mins}`, `${n} வினாக்கள் · ${mins} நிமி`)])}<div id="pq"></div>`;
      run($('#pq'), items, 'paper', { mins, done: href('paper') });
      return;
    }
    const P = S.P(), past = P.hist.filter(h => h.sj === R() && h.k === 'paper').slice(-5).reverse();
    page.innerHTML = `${crumb([href('practice'), L('practice')], [null, L('paper')])}<h1 class="title">${esc(L('paper'))}</h1>
      <p class="sub">${esc(__t('Questions written for this app, mixed from every chapter of the grade. The clock runs and answers are shown at the end, like an exam. For real past papers, use the ones from your school or teacher.', 'මෙම යෙදුම සඳහා ලියූ ප්‍රශ්න, ශ්‍රේණියේ සෑම පරිච්ඡේදයකින්ම මිශ්‍ර කර ඇත. විභාගයක් මෙන් ඔරලෝසුව ක්‍රියා කරන අතර පිළිතුරු අවසානයේ පෙන්වයි. සැබෑ පසුගිය ප්‍රශ්න පත්‍ර සඳහා ඔබේ පාසලෙන් හෝ ගුරුවරයාගෙන් ලැබෙන ඒවා භාවිත කරන්න.', 'இச்செயலிக்காக எழுதப்பட்ட வினாக்கள், தரத்தின் எல்லா அத்தியாயங்களிலிருந்தும் கலக்கப்பட்டவை. தேர்வு போல நேரம் ஓடும், விடைகள் இறுதியில் காட்டப்படும். உண்மையான கடந்தகால வினாத்தாள்களுக்கு உங்கள் பாடசாலை அல்லது ஆசிரியரிடமிருந்து பெறுங்கள்.'))}</p>
      <div class="ptiles">${sets.map(([n, m]) => `<a href="${href('paper')}/${n}">${ic('paper', 22)}<span><b>${esc(__t(`${n} questions`, `ප්‍රශ්න ${n}`, `${n} வினாக்கள்`))}</b><small>${esc(__t(`${m} minutes`, `මිනිත්තු ${m}`, `${m} நிமிடங்கள்`))}${n === 40 && R() !== 'eng' ? esc(__t(' · O/L Paper I style, options (1)–(4)', ' · සා/පෙළ I පත්‍ර ආකෘතිය, විකල්ප (1)–(4)', ' · சா/த பகுதி I அமைப்பு, தெரிவுகள் (1)–(4)')) : ''}</small></span></a>`).join('')}</div>
      ${past.length ? `<section class="card"><div class="h3">${esc(__t('Your last papers', 'ඔබේ අවසන් ප්‍රශ්න පත්‍ර', 'உங்கள் கடைசி வினாத்தாள்கள்'))}</div>${past.map(h => `<div class="arow"><small>${new Date(h.t).toLocaleDateString()}</small><div class="bar"><i style="width:${h.pc}%"></i></div><b>${h.pc}%</b></div>`).join('')}</section>` : ''}`;
    document.title = `${L('paper')} · ${NM()} – EduLab OL`;
  }

  /* ---------- cue-card library like Maths: suggested, weak, all, by chapter; 4 ratings ---------- */
  function cards(page, mode, arg) {
    const P = S.P(), lib = S.cueDue(R(), true).filter(c => String(c.s.u.g) === G()), now = Date.now();
    const allC = S.secsOf(G()).flatMap(s => (s.c || []).map((c, j) => ({ id: `${s.id}~${j}`, s, c, r: P.cue[`${s.id}~${j}`] })));
    const due = allC.filter(x => x.r ? x.r.due <= now : P.viewed[x.s.id]);
    const weakC = allC.filter(x => x.r && x.r.step <= 1 && x.r.n);
    const mastered = allC.filter(x => x.r && x.r.step >= 4).length;
    if (mode === 'go') {
      const pick = arg === 'weak' ? weakC : arg === 'all' ? allC : arg && arg.startsWith('u') ? allC.filter(x => x.s.u.id === arg.slice(1)) : due;
      session(page, shuffle(pick.slice()).slice(0, 20));
      return;
    }
    const opt = (k, n, t, sub) => `<a class="crow" href="${href('cards')}/go/${k}"><span class="num">${n}</span><span class="ct"><b>${esc(t)}</b><small>${esc(sub)}</small></span><span class="tgo">→</span></a>`;
    page.innerHTML = `${crumb([href('practice'), L('practice')], [null, L('cards')])}<h1 class="title">${esc(L('cards'))}</h1>
      <div class="stats"><div class="stat"><b>${lib.length}</b><small>${esc(__t('cards started', 'ආරම්භ කළ කාඩ්', 'தொடங்கிய அட்டைகள்'))}</small></div><div class="stat"><b>${due.length}</b><small>${esc(__t('due now', 'දැන් නියමිත', 'இப்போது உரியவை'))}</small></div>
        <div class="stat"><b>${mastered}</b><small>${esc(__t('well known', 'හොඳින් දන්නා', 'நன்கு தெரிந்தவை'))}</small></div><div class="stat"><b>${allC.length}</b><small>${esc(__t('in this grade', 'මෙම ශ්‍රේණියේ', 'இத்தரத்தில்'))}</small></div></div>
      ${R() === 'sci' ? OL.cardset.hero('sci') : ''}
      <section class="card mt"><div class="clist">
        ${opt('due', due.length, __t('Suggested: due today', 'යෝජිත: අද නියමිත', 'பரிந்துரை: இன்று உரியவை'), __t('Cards from lessons you opened, just before you would forget them', 'ඔබ විවෘත කළ පාඩම්වල කාඩ්, අමතක වීමට ආසන්නයේ', 'நீங்கள் திறந்த பாடங்களின் அட்டைகள், மறக்கும் முன்'))}
        ${opt('weak', weakC.length, __t('My weak cards', 'මගේ දුර්වල කාඩ්', 'என் பலவீன அட்டைகள்'), __t('Cards you marked Again or Hard', 'ඔබ නැවත හෝ අපහසු ලෙස සලකුණු කළ කාඩ්', 'மீண்டும் அல்லது கடினம் எனக் குறித்தவை'))}
        ${opt('all', allC.length, __t('All cards', 'සියලු කාඩ්', 'எல்லா அட்டைகளும்'), __t('A random set of 20 from the whole grade', 'මුළු ශ්‍රේණියෙන් අහඹු 20 ක්', 'முழுத் தரத்திலிருந்து தற்செயலான 20'))}</div></section>
      <section class="card mt"><div class="h3">${esc(__t('By chapter', 'පරිච්ඡේදය අනුව', 'அத்தியாயவாரியாக'))}</div><div class="clist">${S.ofGrade(G()).map(u => { const n = allC.filter(x => x.s.u === u).length; return n ? opt('u' + u.id, u.n, T(u.t), __t(`${n} cards`, `කාඩ් ${n}`, `${n} அட்டைகள்`)) : ''; }).join('')}</div></section>`;
    if (R() === 'sci') { page.insertAdjacentHTML('beforeend', `<section class="card mt"><div class="h3">${esc(__t('Cards for every lesson', 'සෑම පාඩමකටම කාඩ්පත්', 'ஒவ்வொரு பாடத்திற்கும் அட்டைகள்'))}</div><div class="clib">${S.ofGrade(G()).map(u => `<details><summary><span><b>${u.n}</b> ${esc(T(u.t))}</span></summary><ul>${u.s.map(x => `<li><a href="#set/${x.id}"><span class="code">${x.code}</span><span class="nm">${esc(T(x.t))}</span>${dot(x.id)}</a></li>`).join('')}</ul></details>`).join('')}</div></section>`); OL.cardset.thumbs(page); }
    document.title = `${L('cards')} · ${NM()} – EduLab OL`;
  }
  function session(page, list) {
    const back = `${href('cards')}`;
    if (!list.length) { page.innerHTML = `${crumb([back, L('cards')])}<section class="card mt"><p>${esc(__t('No cards here yet. Cards appear after you open a lesson, and come back just before you would forget them.', 'මෙහි තවම කාඩ් නැත. ඔබ පාඩමක් විවෘත කළ පසු කාඩ් දිස් වන අතර අමතක වීමට ආසන්නයේ නැවත පැමිණේ.', 'இங்கு இன்னும் அட்டைகள் இல்லை. பாடத்தைத் திறந்த பின் அட்டைகள் தோன்றி, மறக்கும் முன் மீண்டும் வரும்.'))}</p><a class="btn pri" href="${href('topics')}">${esc(L('topics'))}</a></section>`; return; }
    const done = () => { page.innerHTML = `<h1 class="title">${esc(L('cards'))}</h1><section class="card mt qres"><div class="big">✓</div><p>${esc(__t('Session done! Cards you knew come back later; the others come back soon.', 'සැසිය අවසන්! ඔබ දැන සිටි කාඩ් පසුව ද, අනෙක් ඒවා ඉක්මනින් ද නැවත පැමිණේ.', 'அமர்வு முடிந்தது! தெரிந்த அட்டைகள் பின்னரும் மற்றவை விரைவிலும் வரும்.'))}</p><a class="btn pri" href="${back}">${esc(__t('Done', 'අවසන්', 'முடிந்தது'))}</a></section>`; };
    page.innerHTML = `${crumb([href('practice'), L('practice')], [back, L('cards')])}<div id="deckHost"></div>`;
    const days = d => d === 0 ? __t('<10 min', 'මිනි 10 ට අඩු', '<10 நிமி') : __t(`${d} d`, `දින ${d}`, `${d} நா`);
    OL.deck.mount(page.querySelector('#deckHost'), {
      cards: list.map(c => ({ c, front: `<div class="row sb"><span class="chip br">${esc(c.s.code)}</span></div><div class="cue-u">${esc(T(c.s.u.t))}</div><h2>${T(c.c[0])}</h2><p class="dk-tap">${esc(__t('Tap the card to turn it over', 'පෙරළීමට කාඩ්පත තට්ටු කරන්න', 'திருப்ப அட்டையைத் தட்டுக'))}</p>`, back: `<span class="chip br">${esc(T(c.s.t))}</span><p class="cue-p">${T(c.c[0])}</p><div class="key"><span>${T(c.c[1])}</span></div><a class="btn sm ghost" href="#${R()}/l/${c.s.id}">${esc(__t('Open the lesson', 'පාඩම විවෘත කරන්න', 'பாடத்தைத் திற'))}</a>` })),
      goodIndex: 2, motionOK,
      rates: [{ label: __t('Again', 'නැවත', 'மீண்டும்'), cls: 'r0', sub: x => days(S.cueGap(x.c.id, 0)) }, { label: __t('Hard', 'අපහසුයි', 'கடினம்'), cls: 'r1', sub: x => days(S.cueGap(x.c.id, 1)) }, { label: __t('Good', 'හොඳයි', 'நன்று'), cls: 'r2', sub: x => days(S.cueGap(x.c.id, 2)) }, { label: __t('Easy', 'පහසුයි', 'எளிது'), cls: 'r3', sub: x => days(S.cueGap(x.c.id, 3)) }],
      onRate: (x, r) => S.cueRate(x.c.id, r), onDone: done,
      text: { show: __t('Show answer', 'පිළිතුර පෙන්වන්න', 'விடையைக் காட்டு'), ask: __t('How well did you know it?', 'ඔබ එය කෙතරම් දැන සිටියාද?', 'எவ்வளவு நன்றாகத் தெரிந்திருந்தது?'), hint: __t('Swipe right if you knew it, left to see it again soon.', 'දැන සිටියා නම් දකුණට, ඉක්මනින් නැවත බැලීමට වමට ස්වයිප් කරන්න.', 'தெரிந்திருந்தால் வலப்புறம், விரைவில் மீண்டும் பார்க்க இடப்புறம் தள்ளுங்கள்.'), again: __t('Again', 'නැවත', 'மீண்டும்'), knew: __t('Good', 'හොඳයි', 'நன்று') }
    });
  }

  /* ================= progress, with a chart of scores ================= */
  function chart(hist) {
    if (hist.length < 2) return `<p class="sub">${esc(__t('Do a few quizzes, tests or papers and your scores will be drawn here.', 'ප්‍රශ්නාවලි, පරීක්ෂණ හෝ ප්‍රශ්න පත්‍ර කිහිපයක් කරන්න; ඔබේ ලකුණු මෙහි ඇඳේ.', 'சில வினாடிவினாக்கள், தேர்வுகள் அல்லது வினாத்தாள்கள் செய்யுங்கள்; உங்கள் மதிப்பெண்கள் இங்கு வரையப்படும்.'))}</p>`;
    const W = 340, H = 140, h = hist.slice(-20), x = i => 26 + i * (W - 36) / Math.max(1, h.length - 1), y = v => 10 + (100 - v) * (H - 30) / 100;
    const pts = h.map((e, i) => `${x(i).toFixed(1)},${y(e.pc).toFixed(1)}`).join(' ');
    const C = { test: 'var(--brand)', paper: 'var(--amber)', mix: '#7E57C2' };
    return `<svg class="pchart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(__t('Scores over time', 'කාලයත් සමඟ ලකුණු', 'காலப்போக்கில் மதிப்பெண்கள்'))}">
      ${[0, 50, 70, 100].map(v => `<line x1="24" x2="${W - 6}" y1="${y(v)}" y2="${y(v)}" stroke="var(--line)" ${v === 70 ? 'stroke-dasharray="4 3"' : ''}/><text x="2" y="${y(v) + 4}" font-size="10" fill="var(--muted)">${v}</text>`).join('')}
      <polyline points="${pts}" fill="none" stroke="var(--brand)" stroke-width="2"/>
      ${h.map((e, i) => `<circle cx="${x(i)}" cy="${y(e.pc)}" r="3.6" fill="${C[e.k] || 'var(--brand)'}"><title>${e.pc}%</title></circle>`).join('')}</svg>
      <div class="plegend"><span><i style="background:var(--brand)"></i>${esc(__t('quiz / test', 'ප්‍රශ්න / පරීක්ෂණ', 'வினா / தேர்வு'))}</span><span><i style="background:#7E57C2"></i>${esc(__t('mixed', 'මිශ්‍ර', 'கலப்பு'))}</span><span><i style="background:var(--amber)"></i>${esc(__t('paper', 'ප්‍රශ්න පත්‍රය', 'வினாத்தாள்'))}</span></div>`;
  }
  /* progress by main topic and sub-topic (best quiz score), for the spider graph and the report */
  function topicItems(g, sj) {
    const P = S.P(), secs = S.secsOf(g, sj);
    return S.ofGrade(g, sj).map(u => {
      const subs = secs.filter(s => s.u === u).map((s, i) => { const on = P.best[s.id] !== undefined; return { label: T(s.t), short: `${u.n}.${i + 1}`, v: on ? P.best[s.id] : 0, started: on, href: `#${sj}/l/${s.id}` }; });
      return { label: T(u.t), short: String(u.n), v: subs.reduce((a, s) => a + s.v, 0) / Math.max(1, subs.length), started: subs.some(s => s.started), href: subs[0] ? subs[0].href : '#', subs };
    }).filter(u => u.subs.length);
  }
  OL.sci.topicItems = topicItems;
  OL.sci.studyDays = n => { const P = S.P(), d = new Date(); let c = 0; for (let i = 0; i < n; i++) { const x = new Date(d - i * 864e5); if (P.days[S.dayKey(x)]) c++; } return c; };
  function progress(page) {
    const P = S.P(), secs = S.secsOf(G()), done = secs.filter(s => P.done[s.id]).length;
    const scores = secs.filter(s => P.best[s.id] !== undefined).map(s => P.best[s.id]);
    const avg = scores.length ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : null;
    const areas = SB().areas.map(a => { const ss = secs.filter(s => s.u.area === a); return { a, d: ss.filter(s => P.done[s.id]).length, n: ss.length }; }).filter(x => x.n);
    const weak = S.weak(G(), 5), hist = P.hist.filter(h => h.sj === R());
    const days = Object.keys(P.days).filter(d => P.days[d]).sort(), streak = (() => { let n = 0; for (let d = new Date(); P.days[S.dayKey(d)]; d.setDate(d.getDate() - 1)) n++; return n; })();
    const labsAll = R() === 'sci' && S.labs ? S.labs.ofGrade(G()) : [], labsDone = labsAll.filter(l => P.labs[l.id]).length;
    page.innerHTML = `<h1 class="title">${esc(L('progress'))} · ${esc(NM())}</h1>
      <div class="stats"><div class="stat"><b>${Math.round(done / Math.max(1, secs.length) * 100)}%</b><small>${esc(__t('lessons complete', 'පාඩම් සම්පූර්ණයි', 'பாடங்கள் முடிந்தன'))}</small></div>
        <div class="stat"><b>${avg === null ? '–' : avg + '%'}</b><small>${esc(__t('average quiz score', 'සාමාන්‍ය ප්‍රශ්නාවලි ලකුණ', 'சராசரி வினாடிவினா மதிப்பெண்'))}</small></div>
        <div class="stat"><b>${streak}</b><small>${esc(__t('days in a row', 'අඛණ්ඩ දින', 'தொடர் நாள்கள்'))}</small></div>
        <div class="stat"><b>${labsAll.length ? `${labsDone}/${labsAll.length}` : S.allMistakes().length}</b><small>${esc(labsAll.length ? __t('practicals done', 'කළ ප්‍රායෝගික', 'செய்த செய்முறைகள்') : __t('saved mistakes', 'සුරැකි වැරදි', 'சேமித்த தவறுகள்'))}</small></div></div>
      <section class="card mt"><div class="h3">${esc(__t('Progress spider graph', 'ප්‍රගති මකුළු ප්‍රස්තාරය', 'முன்னேற்றச் சிலந்தி வரைபு'))}</div><div id="rdrHost"></div></section>
      <a class="card mt rp-link" href="#report"><b>${esc(__t('Progress report for a parent or teacher', 'දෙමාපියෙකුට හෝ ගුරුවරයෙකුට ප්‍රගති වාර්තාව', 'பெற்றோர் அல்லது ஆசிரியருக்கான முன்னேற்ற அறிக்கை'))}</b><small>${esc(__t('Print it, save as PDF or share it.', 'මුද්‍රණය කරන්න, PDF ලෙස සුරකින්න හෝ බෙදාගන්න.', 'அச்சிடுக, PDF ஆகச் சேமிக்க அல்லது பகிர்க.'))}</small></a>
      <section class="card mt"><div class="h3">${esc(__t('Your scores', 'ඔබේ ලකුණු', 'உங்கள் மதிப்பெண்கள்'))}</div>${chart(hist)}</section>
      <section class="card mt"><div class="h3">${esc(__t('Your progress by area', 'ක්ෂේත්‍රය අනුව ප්‍රගතිය', 'துறைவாரியாக முன்னேற்றம்'))}</div>
        ${areas.map(x => `<div class="arow">${areaChip(x.a)}<div class="bar"><i style="width:${x.n ? x.d / x.n * 100 : 0}%"></i></div><b>${x.d}/${x.n}</b></div>`).join('')}</section>
      <section class="card mt"><div class="h3">${esc(__t('Study days', 'අධ්‍යයන දින', 'கற்ற நாள்கள்'))}</div><div class="heat">${(() => { const out = []; for (let i = 27; i >= 0; i--) { const d = new Date(); d.setDate(d.getDate() - i); const n = P.days[S.dayKey(d)] || 0; out.push(`<i class="h${n ? Math.min(3, 1 + Math.floor(n / 8)) : 0}" title="${S.dayKey(d)}"></i>`); } return out.join(''); })()}</div><small class="sub">${esc(__t(`${days.length} study days so far`, `මෙතෙක් අධ්‍යයන දින ${days.length}`, `இதுவரை ${days.length} கற்ற நாள்கள்`))}</small></section>
      ${weak.length ? `<section class="card mt"><div class="h3">${esc(__t('Study these again', 'මේවා නැවත පාඩම් කරන්න', 'இவற்றை மீண்டும் படிக்கவும்'))}</div><div class="clist">${weak.map(s => `<a class="crow" href="#${R()}/l/${s.id}">${dot(s.id)}<span class="ct"><b>${s.code} ${esc(T(s.t))}</b><small>${esc(T(s.u.t))}</small></span></a>`).join('')}</div></section>` : ''}
      <section class="card mt"><div class="h3">${esc(__t('Chapters', 'පරිච්ඡේද', 'அத்தியாயங்கள்'))}</div>${chapterList()}</section>`;
    if (OL.radar) OL.radar.mount(page.querySelector('#rdrHost'), { items: topicItems(G(), R()) });
    document.title = `${L('progress')} · ${NM()} – EduLab OL`;
  }

  function toast(m) { document.querySelectorAll('.stoast').forEach(x => x.remove()); const t = document.createElement('div'); t.className = 'stoast'; t.textContent = m; document.body.appendChild(t); setTimeout(() => t.classList.add('in'), 10); setTimeout(() => { t.classList.remove('in'); setTimeout(() => t.remove(), 300); }, 2200); }

  /* ---------- router ---------- */
  function route(page, h) {
    clean();
    const p = h.replace('#', '').split('/');
    if (p[0] === 'notes') return S.notes.page(page, p[1]);
    if (p[0] === 'ask') return S.ask.page(page, p[1]);
    if (p[0] === '3d') return S.three.gallery(page, p[1]);
    if (p[0] === 'play') return OL.play.hub(page);
    if (['set', 'today', 'explore', 'see', 'bonds', 'bond'].includes(p[0])) return OL.cardset.page(page, p);
    try { localStorage.setItem('ol-subj', p[0]); } catch (e) { /* ignore */ }
    if (p[1] === 'topics') return topics(page);
    if (p[1] === 'l' && S.byId[p[2]]) return lesson(page, S.byId[p[2]], p[3]);
    if (p[1] === 'cards') return cards(page, p[2], p[3]);
    if (p[1] === 'practice') return practice(page);
    if (p[1] === 'progress') return progress(page);
    if (p[1] === 'mix') return mix(page);
    if (p[1] === 'mist') return mistakes(page, p[2]);
    if (p[1] === 'paper') return papers(page, p[2]);
    if (p[1] === 'test') return tests(page, p[2]);
    if (p[0] === 'sci' && p[1] === 'labs') return S.labs.list(page);
    if (p[0] === 'sci' && p[1] === 'lab' && S.labs.byId[p[2]]) return S.labs.run(page, S.labs.byId[p[2]]);
    return home(page);
  }
  const owns = h => new RegExp(`^#(${Object.keys(S.SUB).join('|')}|notes|ask|3d|play|set|today|explore|see|bonds|bond)(\\/|$)`).test(h);
  const navList = () => NAVK.map(href);
  S.show3d = (h, k) => OL.play ? OL.play.three(h, k) : S.three.mount(h, k);
  Object.assign(S, { route, owns, tabbar, side, toast, navList, clean, dot, areaChip, hub, run, allQs, cardQs, calcQs, subjInfo, chosen });
})();
