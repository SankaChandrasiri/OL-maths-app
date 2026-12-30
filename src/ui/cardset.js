/* Learning cards and the 3D Explorer, with the options of EduLab Quest.
   Every lesson has five cards: Learn, Picture, 3D model, Remember, Try it (#set/<lesson>).
   Where the teacher's guides or past papers ask for more, "For the exam" and "Watch out" cards follow the 3D card.
   #bonds and #bond/<compound>: bonds in 3D with shared electrons, polarity, electron transfer and the Lewis structure.
   "Today's cards" (#today) are chosen from the student's progress: due, weak and new, each with its reason.
   #explore lists every 3D model as small pictures; #see/<key> opens one: turn it, tap its names, then predict or find the parts.
   Lesson ids here are m10-1-1 (Maths) and s10-1-1 (Science). The 3D scenes (js/quest3d.js) load the first time they are needed. */
(function () {
  const OL = window.OL = window.OL || {}, S = OL.sci, esc = S.esc, T = S.T, $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const G = () => OL.G11 ? 11 : 10, calm = () => OL.fx && OL.fx.calm(), mix = a => a.map(x => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map(x => x[1]), plain = h => String(h == null ? '' : h).replace(/<[^>]+>/g, '');
  const DAY = 864e5, dayNo = (ms = Date.now()) => Math.floor((ms - new Date(ms).getTimezoneOffset() * 6e4) / DAY), PER_DAY = 12;

  /* ---------- 3D scenes: loaded once, when first needed ---------- */
  let wait3 = null;
  const load3 = () => window.Q3D ? Promise.resolve(window.Q3D) : (wait3 = wait3 || new Promise((ok, no) => { const s = document.createElement('script'); s.src = 'js/quest3d.js'; s.onload = () => ok(window.Q3D); s.onerror = () => { wait3 = null; s.remove(); no(new Error('quest3d')); }; document.head.append(s); }));
  const stop3 = () => { if (window.Q3D) window.Q3D.close(); };
  const NO3 = () => `<p class="cs-no3">${esc(__t('The 3D model did not open on this phone. Read the idea and carry on.', 'මෙම දුරකථනයේ 3D ආකෘතිය විවෘත නොවීය. අදහස කියවා ඉදිරියට යන්න.', 'இந்தத் தொலைபேசியில் 3D மாதிரி திறக்கவில்லை. கருத்தைப் படித்துத் தொடருங்கள்.'))}</p>`;

  /* ---------- one lesson, the same shape for Maths and Science ---------- */
  /* extra cards of a lesson: exam points two to a card (g0, g1 …), then the common mistake (x) */
  const guide = L => { const g = (OL.guide || {})[L.id] || {}, sci = L.sj === 'sci', e = !sci && OL.mistakes && OL.mistakes.M[`${L.id.slice(1, 3)}:${L.id.slice(4)}`]; return { p: (sci ? L.s.more : g.p) || [], v: g.v || null, x: sci ? (L.s.mis ? [L.s.mis[0], L.s.mis[1], null] : null) : e ? [e[1], e[2], e[0]] : null }; };
  const gCards = L => { const g = guide(L); return Array.from({ length: Math.max(g.v ? 1 : 0, Math.ceil(g.p.length / 2)) }, (_, i) => 'g' + i); };
  const setOf = L => ['l', 'p', '3', ...gCards(L), ...(guide(L).x ? ['x'] : []), 'r', 'q'];
  function get(id) {
    if (id[0] === 's') { const s = S.byId[id]; return s && { id, sj: 'sci', s, code: s.code, t: T(s.t), unit: T(s.u.t), un: s.u.n, area: s.u.area, href: `#sci/l/${id}`, pts: (s.p || []).map(T), key: T(s.k), words: (s.w || []).map(w => [T(w[0]), T(w[1] || '')]), own3: s.m3 ? [].concat(s.m3) : [] }; }
    const m = /^m(1[01])-(\d+-\d+)$/.exec(id), x = m && +m[1] === G() && OL.byId['u' + m[2]]; if (!x) return null;
    const own = S.three.mathsModel(String(G()), x.id);
    return { id, sj: 'maths', x, code: x.code, t: plain(x.s.t), unit: plain(x.u.t), un: x.u.n, area: OL.lagoon.UNIT[G()][x.u.n - 1], href: '#' + x.id, pts: x.s.b, key: x.s.k, words: [], own3: own ? [own] : [] };
  }
  const qid = x => x.u && x.u.subj ? x.id : `m${G()}-${x.id.slice(1)}`;
  const all = sj => sj === 'maths' ? OL.LIST.map(qid) : S.secsOf(String(G()), 'sci').map(s => s.id);

  /* ---------- when a card comes back: the same schedule as the cue-card library ---------- */
  const cueOf = L => { if (L.sj === 'maths') return OL.st.P.cue[L.x.id]; const c = (L.s.c || []).map((_, j) => S.P().cue[`${L.id}~${j}`]).filter(Boolean); return c.length ? c.reduce((a, b) => a.due < b.due ? a : b) : null; };
  const rateL = (L, j, r) => L.sj === 'maths' ? OL.rateCue(L.x.id, r) : S.cueRate(`${L.id}~${j}`, r);
  const gapL = (L, j, r) => { if (!r) return 0; if (L.sj !== 'maths') return S.cueGap(`${L.id}~${j}`, r); const c = OL.st.P.cue[L.x.id] || { step: 0 }; return OL.CUE_STEPS[r === 1 ? Math.max(1, c.step) : Math.min(OL.CUE_STEPS.length - 1, Math.max(2, c.step + 1))]; };
  const inDays = n => n === 0 ? __t('Again today', 'අද නැවත', 'இன்று மீண்டும்') : n === 1 ? __t('Tomorrow', 'හෙට', 'நாளை') : __t(`In ${n} days`, `දින ${n}කින්`, `${n} நாட்களில்`);
  const book = () => { const P = S.P(), d = dayNo(); if (!P.cset || P.cset.d !== d) P.cset = { d, n: {} }; return P.cset; };
  const doneToday = sj => book().n[sj] || 0, countCard = sj => { const b = book(); b.n[sj] = (b.n[sj] || 0) + 1; S.save(); };
  const logOf = L => (L.sj === 'maths' ? OL.st.P.log[L.x.id] : S.P().log[L.id]) || [], opened = L => L.sj === 'maths' ? OL.st.P.viewed[L.x.id] || OL.st.P.best[L.x.id] !== undefined : S.P().viewed[L.id];

  /* ---------- today's cards: due first, then weak, then new; each with its reason ---------- */
  const WHY = { due: ['Time to remember', 'මතක් කිරීමට කාලයයි', 'நினைவுபடுத்தும் நேரம்'], weak: ['Weak', 'දුර්වලයි', 'பலவீனம்'], new: ['New', 'අලුත්', 'புதியது'] };
  function plan(sj, room = PER_DAY - doneToday(sj)) {
    const now = Date.now(), d = dayNo(), out = [], used = new Set(), Ls = all(sj).map(get).filter(Boolean);
    const add = (L, why, note, c) => { if (used.has(L.id) || room <= 0) return; c = c.slice(0, Math.max(1, room)); used.add(L.id); out.push({ L, why, note, c }); room -= c.length; };
    const ago = n => n <= 0 ? __t('Last seen today', 'අද බැලුවා', 'இன்று பார்த்தது') : n === 1 ? __t('Last seen yesterday', 'ඊයේ බැලුවා', 'நேற்று பார்த்தது') : __t(`Last seen ${n} days ago`, `දින ${n}කට පෙර බැලුවා`, `${n} நாட்களுக்கு முன் பார்த்தது`);
    const acc = L => { const l = logOf(L).slice(-10); return l.length >= 4 ? l.reduce((a, e) => a + e[1], 0) / l.length : 1; };
    const weak = Ls.filter(L => acc(L) < 0.7 && !(cueOf(L) && dayNo(cueOf(L).last || 0) === d && cueOf(L).due > now)).sort((a, b) => acc(a) - acc(b)), low = new Set(weak.map(L => L.id));
    const due = Ls.map(L => [L, cueOf(L)]).filter(([L, c]) => c && c.due <= now && !low.has(L.id)).sort((a, b) => a[1].due - b[1].due);
    const wk = L => { const p = Math.round(acc(L) * 100); return __t(`You got ${p}% right here lately`, `මෑතකදී මෙහි ${p}%ක් නිවැරදියි`, `அண்மையில் இங்கே ${p}% சரி`); };
    due.slice(0, 5).forEach(([L, c]) => add(L, 'due', ago(d - dayNo(c.last || now)), ['r']));
    const wc = L => gCards(L).length ? ['g0', 'r'] : guide(L).x ? ['x', 'r'] : ['p', 'r'];
    weak.slice(0, 2).forEach(L => add(L, 'weak', wk(L), wc(L)));
    for (const L of Ls) { if (room < 3) break; if (!opened(L) && !cueOf(L)) add(L, 'new', __t('The next lesson in your book', 'පෙළපොතේ ඊළඟ පාඩම', 'உங்கள் புத்தகத்தின் அடுத்த பாடம்'), room >= 5 ? ['l', 'p', '3', 'r', 'q'] : ['l', '3', 'r']); }
    due.slice(5).forEach(([L, c]) => add(L, 'due', ago(d - dayNo(c.last || now)), ['r'])); weak.slice(2).forEach(L => add(L, 'weak', wk(L), wc(L)));
    return out;
  }
  const count = P => P.reduce((n, x) => n + x.c.length, 0);

  /* ---------- small and still pictures of a lesson ---------- */
  const trim = (svg, small) => { try { const p = 8, TX = small ? $$('text,foreignObject', svg) : []; TX.forEach(e => { e.style.display = 'none'; }); let b = svg.getBBox(); if (small && (b.width < 60 || b.height < 40)) { TX.forEach(e => { e.style.display = ''; }); b = svg.getBBox(); } if (b.width && b.height) svg.setAttribute('viewBox', [b.x - p, b.y - p, b.width + 2 * p, b.height + 2 * p].map(n => n.toFixed(1)).join(' ')); } catch (e) { /* not drawn yet */ } };
  let picN = 0;
  function still(host, id, small) {
    const L = get(id); if (!L) return;
    try {
      if (L.sj === 'maths') { const v = L.x.s.v, V = VIZ[v.viz], p = Object.assign({}, V.defaults || {}, v.p || {}); (V.params || []).concat(v.sliders || []).forEach(q => { if (p[q.key] === undefined) p[q.key] = q.value; }); host.innerHTML = `<svg viewBox="0 0 640 400">${V.draw(V.caps(p).length - 1, p)}</svg>`; }
      else if (L.s.a) { const d = document.createElement('div'); d.style.cssText = 'position:absolute;visibility:hidden;width:400px'; document.body.append(d); const m = S.anim.mount(d, L.s.a); if (m.go) m.go(m.n - 1, true); if (m.destroy) m.destroy(); host.replaceChildren($('svg', d)); d.remove(); }
      const v = $('svg', host); if (!v) return; v.removeAttribute('role'); v.setAttribute('aria-hidden', 'true');
      /* the same picture can be on the screen twice, so its inner names must differ */
      $$('[id]', v).forEach(e => { const o = e.id, n = 'cs' + (++picN) + o; e.id = n; $$('*', v).forEach(q => [...q.attributes].forEach(a => { if (a.value.includes('#' + o + ')') || a.value === '#' + o) q.setAttribute(a.name, a.value.replace('#' + o, '#' + n)); })); });
      trim(v, small);
    } catch (e) { host.textContent = ''; }
  }
  /* small pictures are drawn one at a time, only when they come into view */
  function thumbs(root) {
    const L = $$('[data-th]', root).filter(h => !h.dataset.q), Q = []; let on = false; if (!L.length) return; L.forEach(h => { h.dataset.q = 1; });
    const next = () => { const h = Q.shift(); if (h && h.isConnected) still(h, h.dataset.th, true); if (Q.length) setTimeout(next, 16); else on = false; }, put = h => { Q.push(h); if (!on) { on = true; setTimeout(next, 60); } };
    if (!window.IntersectionObserver) { L.forEach(put); return; }
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { io.unobserve(e.target); put(e.target); } }), { rootMargin: '150px' }); L.forEach(h => io.observe(h));
  }

  /* ---------- the panel at the top of the card library ---------- */
  function hero(sj) {
    const P = plan(sj), n = count(P), done = doneToday(sj), by = w => count(P.filter(x => x.why === w));
    const parts = [[by('due'), __t('to remember', 'මතක් කිරීමට', 'நினைவுபடுத்த')], [by('weak'), __t('weak', 'දුර්වල', 'பலவீனம்')], [by('new'), __t('new', 'අලුත්', 'புதியவை')]].filter(x => x[0]).map(x => LANG === 'en' ? x.join(' ') : x[1] + ' ' + x[0]).join(', ');
    return `<section class="cs-today"><div><h2>${esc(n ? __t('Today’s cards', 'අද කාඩ්පත්', 'இன்றைய அட்டைகள்') : __t('Done for today', 'අදට අවසන්', 'இன்றைக்கு முடிந்தது'))}</h2><p>${esc(n ? parts : __t('Your next cards come tomorrow. You can still open any lesson below.', 'ඊළඟ කාඩ්පත් හෙට. පහළ ඕනෑම පාඩමක් දැනුත් විවෘත කළ හැක.', 'அடுத்த அட்டைகள் நாளை. கீழுள்ள எந்தப் பாடத்தையும் இப்போதும் திறக்கலாம்.'))}</p>${done ? `<p>${esc(__t(`Done today: ${done}`, `අද කළ ගණන: ${done}`, `இன்று முடித்தவை: ${done}`))}</p>` : ''}</div><a class="btn amber" href="#today${n ? '' : '/more'}">${esc(n ? __t('Start', 'අරඹන්න', 'தொடங்கு') : __t('More cards', 'තව කාඩ්පත්', 'மேலும்'))} →</a></section>
      <div class="cs-sug">${P.slice(0, 6).map(x => row(x.L.id, x.note, x.why)).join('')}</div>${xBtn()}`;
  }
  const row = (id, note, why) => { const L = get(id); return `<a class="cs-row" href="#set/${id}"><span class="cs-th" data-th="${id}" aria-hidden="true"></span><span><b>${esc(L.t)}</b><small>${esc(note || L.unit)}</small>${why ? `<i class="cs-why ${why}">${esc(T(WHY[why]))}</i>` : ''}</span></a>`; };
  const link = id => `<a class="btn sm cs-link" href="#set/${id}">🃏 ${esc(__t('Learn it with cards', 'කාඩ්පත්වලින් ඉගෙන ගන්න', 'அட்டைகளால் கற்க'))}</a>`;

  /* ---------- the card player ---------- */
  const KIND = { l: ['Learn', 'ඉගෙන ගන්න', 'கற்க'], p: ['Picture', 'රූපය', 'படம்'], 3: ['3D model', '3D ආකෘතිය', '3D மாதிரி'], g: ['For the exam', 'විභාගයට', 'பரீட்சைக்கு'], x: ['Watch out', 'පරෙස්සම් වන්න', 'கவனம்'], r: ['Remember', 'මතක් කරන්න', 'நினைவுபடுத்துக'], q: ['Try it', 'උත්සාහ කරන්න', 'முயன்று பார்க்க'] };
  /* the question side and the answer side of a Remember card; a different one each time */
  function recall(L, n) {
    if (L.sj === 'sci') { const c = L.s.c || []; if (c.length) { const j = n % c.length; return { j, q: T(c[j][0]), a: `<div class="cs-key">${T(c[j][1])}</div>` }; } return { j: 0, q: esc(L.t), a: `<div class="cs-key">${L.key}</div>` }; }
    if (n % 2) { const q = question(L, /\b(which|following|true|false|these)\b/i); if (q) return { j: 0, q: esc(q.q), a: `<p><b class="math">${esc(q.o[q.a])}</b></p>${OL.mq.why(q)}` }; }
    return { j: 0, q: esc(__t('What is the rule or key fact?', 'රීතිය හෝ ප්‍රධාන කරුණ කුමක්ද?', 'விதி அல்லது முக்கிய விடயம் என்ன?')) + `<small class="cs-qs">${esc(L.t)}</small>`, a: `<div class="cs-key math">${L.key}</div>` };
  }
  function question(L, not) {
    if (L.sj === 'maths') { const Q = mix(OL.mq.make(L.x.id, Math.floor(Math.random() * 1e9))); return (LANG === 'en' && not ? Q.find(q => !not.test(q.q)) : null) || Q[0]; }
    return mix(S.allQs(L.s))[0] || null;
  }
  let run = 0;
  function play(page, items, back, title) {
    const queue = items.flatMap(x => x.c.map(c => ({ L: x.L, c, why: x.why }))), N0 = queue.length, me = ++run, again = {}, got = { r: [0, 0, 0], q: [0, 0] }; let i = 0, off = null;
    page.innerHTML = `<div class="cs"><header class="cs-top"><a class="ib" href="${back}" aria-label="${esc(__t('Leave', 'ඉවත් වන්න', 'வெளியேறு'))}">✕</a><b id="csT"></b><span id="csN"></span></header><div class="cs-seg" id="csS" aria-hidden="true"></div><div id="csC"></div><div class="cs-act" id="csF"></div></div>`;
    const H = $('#csC', page), F = $('#csF', page), live = () => run === me && H.isConnected;
    const leave = () => { if (off) { try { off(); } catch (e) { /* closed */ } } off = null; stop3(); S.three.stopAll(); };
    const move = d => { if (!live()) return; const x = queue[i]; if (d > 0 && (x.c === 'r' || x.c === 'q') && !x.done) return; if (d < 0 && !i) return; if (d > 0 && !x.n) { x.n = 1; countCard(x.L.sj); } leave(); i += d; if (i >= queue.length) finish(); else draw(d); };
    const prev = () => i ? `<button type="button" class="btn cs-prev" data-m="-1" aria-label="${esc(__t('Previous card', 'පෙර කාඩ්පත', 'முந்தைய அட்டை'))}">‹</button>` : '';
    const foot = h => { F.innerHTML = h; $$('[data-m]', F).forEach(b => { b.onclick = () => move(+b.dataset.m); }); };
    const next = dis => foot(`${prev()}<button type="button" class="btn pri" data-m="1"${dis ? ' disabled' : ''}>${esc(__t('Next card', 'ඊළඟ කාඩ්පත', 'அடுத்த அட்டை'))} →</button>`);
    const draw = d => {
      const x = queue[i], L = x.L; $('#csT', page).textContent = L.t; $('#csN', page).textContent = `${i + 1}/${queue.length}`; $('#csS', page).innerHTML = queue.map((_, j) => `<i${j <= i ? ' class="on"' : ''}></i>`).join('');
      const put = h => { H.innerHTML = `<article class="cs-card k${x.c[0]}" tabindex="-1"><div class="cs-hd"><i class="cs-k">${esc(T(KIND[x.c[0]]))}</i>${x.why ? `<i class="cs-why ${x.why}">${esc(T(WHY[x.why]))}</i>` : ''}</div>${h}</article>`; const a = $('.cs-card', H); if (d && a.animate) a.animate(calm() ? [{ opacity: 0 }, { opacity: 1 }] : [{ transform: `translate3d(${d * 60}px,0,0) rotate(${d * 1.5}deg)`, opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: calm() ? 120 : 280, easing: 'cubic-bezier(.2,.8,.3,1)' }); if (d) { a.focus({ preventScroll: true }); window.scrollTo(0, 0); } return a; };
      if (x.c === 'l') {
        const a = put(`<h2>${esc(L.t)}</h2><div class="cs-learn"><div class="cs-pic" aria-hidden="true"></div><div>${L.pts.slice(0, 4).map(p => `<p>${p}</p>`).join('')}<div class="cs-key math"><small>${esc(__t('Key fact', 'ප්‍රධාන කරුණ', 'முக்கிய விடயம்'))}</small>${L.key}</div>${L.words.length ? `<dl class="cs-words">${L.words.slice(0, 4).map(w => `<div><dt>${esc(w[0])}</dt><dd>${esc(w[1])}</dd></div>`).join('')}</dl>` : ''}<a class="btn sm ghost" href="${L.href}">${esc(__t('Open the full lesson', 'සම්පූර්ණ පාඩම විවෘත කරන්න', 'முழுப் பாடத்தைத் திற'))} →</a></div></div>`);
        still($('.cs-pic', a), L.id); if (L.sj === 'sci') S.view(L.id); else { OL.st.P.viewed[L.x.id] = Date.now(); OL.save(); } next();
      } else if (x.c === 'p') {
        const a = put(`<h2>${esc(L.t)}</h2><section class="stage cs-anim"></section>`), h = $('.cs-anim', a);
        if (L.sj === 'maths') { const m = OL.mq.player(h, L.x.s.v); if (!calm() && !m.playing) m.toggle(); off = () => m.destroy(); }
        else if (L.s.a) { const m = S.anim.mount(h, L.s.a); off = () => m.destroy && m.destroy(); } next();
      } else if (x.c === '3') { const a = put('<div class="cs-3"></div>'); model($('.cs-3', a), L); next(); }
      else if (x.c[0] === 'g') {
        const g = guide(L), n = +x.c.slice(1), v = n ? null : g.v, a = put(`<h2>${esc(L.t)}</h2><div class="cs-learn1">${g.p.slice(n * 2, n * 2 + 2).map(p => `<p>${T(p)}</p>`).join('')}</div>${v ? '<div class="cs-g3"></div>' : ''}`); if (v) guideModel($('.cs-g3', a), L, v); next();
      } else if (x.c === 'x') {
        const g = guide(L).x, m = L.sj === 'maths' ? ' class="math"' : ''; put(`<h2>${esc(g[2] ? T(g[2]) : L.t)}</h2><div class="cs-mx no"><small>✗ ${esc(__t('Wrong', 'වැරදි', 'தவறு'))}</small><p${m}>${esc(T(g[0]))}</p></div><div class="cs-mx ok"><small>✓ ${esc(__t('Right', 'නිවැරදි', 'சரி'))}</small><p${m}>${esc(T(g[1]))}</p></div>`); next();
      }
      else if (x.c === 'r') {
        const c = cueOf(L); if (!x.r) x.r = recall(L, L.sj === 'maths' ? ((c && c.reps) || 0) + (again[L.id] || 0) : Math.floor(Math.random() * 9));
        const a = put(`<h2 class="cs-q">${x.r.q}</h2><div class="cs-ans" aria-live="polite" hidden>${x.r.a}</div>`);
        const open = () => { $('.cs-ans', a).hidden = false; if (x.done) return next(); foot(`<div class="cs-rate"><p>${esc(__t('How well did you know it?', 'ඔබ එය කොතරම් හොඳින් දැන සිටියාද?', 'உங்களுக்கு எவ்வளவு தெரிந்திருந்தது?'))}</p><div>${[['Not yet', 'තවම නැහැ', 'இன்னும் இல்லை'], ['Almost', 'ආසන්නයි', 'கிட்டத்தட்ட'], ['I knew it', 'දැන සිටියා', 'தெரிந்தது']].map((l, r) => `<button type="button" class="btn r${r}" data-r="${r}">${esc(T(l))}<small>${esc(inDays(gapL(L, x.r.j, r)))}</small></button>`).join('')}</div></div>`);
          $$('[data-r]', F).forEach(b => { b.onclick = () => { const r = +b.dataset.r; x.done = 1; got.r[r]++; rateL(L, x.r.j, r); if (!r && (again[L.id] = (again[L.id] || 0) + 1) <= 2) queue.push({ L, c: 'r', why: x.why, n: 1, r: x.r }); move(1); }; }); };
        if (x.done) open(); else { foot(`${prev()}<button type="button" class="btn pri" id="csShow">${esc(__t('Show the answer', 'පිළිතුර පෙන්වන්න', 'விடையைக் காட்டு'))}</button>`); $('#csShow', F).onclick = open; }
      } else {
        const q = x.q = x.q || question(L); if (!q) { x.done = 1; put(`<h2>${esc(L.t)}</h2><div class="cs-key">${L.key}</div>`); next(); return; }
        const m = L.sj === 'maths', f = m ? esc : T, o = x.o = x.o || mix(q.o.map((_, j) => j)), ra = q.a || 0;
        const a = put(`<h2 class="cs-q">${f(q.q)}</h2><div class="opts">${o.map((j, k) => `<button type="button" class="opt" data-j="${j}"><span class="k">(${k + 1})</span><span${m ? ' class="math"' : ''}>${f(q.o[j])}</span></button>`).join('')}</div><div class="cs-fb" aria-live="polite"></div>`);
        const end = j => { const ok = j === ra; $$('.opt', a).forEach(b => { b.disabled = true; if (+b.dataset.j === ra) b.classList.add('right'); else if (+b.dataset.j === j) b.classList.add('wrong'); }); $('.cs-fb', a).innerHTML = m ? OL.mq.why(q, ok) : `<div class="fb ${ok ? 'ok' : 'no'}"><b>${esc(ok ? __t('Correct!', 'නිවැරදියි!', 'சரி!') : __t('Not quite.', 'නිවැරදි නැත.', 'சரியில்லை.'))}</b> ${q.e ? T(q.e) : `${T(q.o[ra])}`}</div>`; next(); };
        next(true); $$('.opt', a).forEach(b => { b.onclick = () => { const j = +b.dataset.j, ok = j === ra; x.done = 1; x.pick = j; got.q[0] += ok; got.q[1]++; if (m) { OL.logAnswer(L.x.id, ok, 'c'); if (!ok) OL.addCard(L.x.id, q); OL.save(); } else { S.answer(L.id, ok); if (!ok) S.addMistake(L.id, q); } end(j); requestAnimationFrame(() => $('.cs-fb', a).scrollIntoView({ block: 'nearest', behavior: calm() ? 'auto' : 'smooth' })); }; });
        if (x.done) end(x.pick);
      }
    };
    const finish = () => {
      const r = got.r, Ls = [...new Map(items.map(x => [x.L.id, x.L])).values()].slice(0, 3); if (OL.fx && !calm() && N0 >= 5) OL.fx.confetti();
      page.innerHTML = `<div class="cs"><h1 class="title" tabindex="-1" id="csEnd">${esc(title)}</h1><section class="card mt cs-end"><div class="cs-big">${esc(__t(`${N0} card${N0 === 1 ? '' : 's'} done`, `කාඩ්පත් ${N0}ක් අවසන්`, `${N0} அட்டைகள் முடிந்தன`))}</div>
        ${r[0] + r[1] + r[2] ? `<p>${esc(__t(`I knew it: ${r[2]} · Almost: ${r[1]} · Not yet: ${r[0]}`, `දැන සිටියා: ${r[2]} · ආසන්නයි: ${r[1]} · තවම නැහැ: ${r[0]}`, `தெரிந்தது: ${r[2]} · கிட்டத்தட்ட: ${r[1]} · இன்னும் இல்லை: ${r[0]}`))}</p>` : ''}${got.q[1] ? `<p>${esc(__t(`Questions right: ${got.q[0]} of ${got.q[1]}`, `නිවැරදි ප්‍රශ්න: ${got.q[1]}න් ${got.q[0]}`, `சரியான வினாக்கள்: ${got.q[1]} இல் ${got.q[0]}`))}</p>` : ''}</section>
        <section class="card mt"><div class="h3">${esc(__t('Now practise', 'දැන් පුහුණු වන්න', 'இப்போது பயிற்சி செய்க'))}</div><div class="cs-sug">${Ls.map(L => `<a class="cs-row" href="${L.sj === 'maths' ? L.href + '/practice' : L.href + '/quiz'}"><span class="cs-th" data-th="${L.id}" aria-hidden="true"></span><span><b>${esc(L.t)}</b><small>${esc(__t('Test yourself', 'ඔබම පරීක්ෂා කරන්න', 'உங்களைச் சோதியுங்கள்'))}</small></span></a>`).join('')}</div></section>
        <div class="row mt"><a class="btn pri" href="${back}">${esc(__t('Done', 'අවසන්', 'முடிந்தது'))}</a></div></div>`;
      $('#csEnd').focus({ preventScroll: true }); window.scrollTo(0, 0); thumbs(page);
    };
    /* a quick swipe across the card: left for the next card, right for the one before */
    let p = null; H.addEventListener('pointerdown', e => { p = e.target.closest('.cs-3d,.three-host,.t3-stage,button,input,.svgbox,.sa-bar,a') ? null : [e.clientX, e.clientY]; }); H.addEventListener('pointerup', e => { if (!p) return; const dx = e.clientX - p[0], dy = e.clientY - p[1]; p = null; if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.6 && !String(getSelection()).trim()) move(dx < 0 ? 1 : -1); });
    draw(0);
  }

  /* ---------- the 3D model of a lesson: this app's own model, or a scene of EduLab Quest ---------- */
  /* scenes ask first ("what will happen?"), then show it and say why: predicting first helps more than watching */
  async function scene(host, L) {
    host.innerHTML = '<div class="cs-3d" role="img"></div><div class="cs-3x" aria-live="polite"><p class="sub">…</p></div>'; const v = $('.cs-3d', host), I = $('.cs-3x', host); v.setAttribute('aria-label', L.t);
    let Q, R; try { Q = await load3(); } catch (e) { host.innerHTML = NO3(); return; } if (!host.isConnected) return;
    try { R = await Q.openLesson(v, L.id); } catch (e) { R = null; } if (!host.isConnected) { if (R) R.S.dispose(); return; }
    const ex = Q.explorerOf(L.id), exB = ex ? `<a class="btn sm" href="#see/${ex}">${esc(__t('Explore the parts', 'කොටස් ගවේෂණය කරන්න', 'பகுதிகளை ஆராய்க'))} →</a>` : '';
    if (!R || !R.round) { if (!R) v.remove(); I.innerHTML = `${R ? '' : NO3()}<p class="cs-cap">${Q.caption(L.id).q}</p>${R ? `<p class="sub">${esc(__t('Turn it with your finger.', 'ඇඟිල්ලෙන් කරකවන්න.', 'விரலால் சுழற்றுங்கள்.'))}</p>` : ''}${exB}`; return; }
    const ask = () => { const r = R.round(), o = r.fix ? r.o.map((_, j) => j) : mix(r.o.map((_, j) => j)); let tries = 0;
      I.innerHTML = `<p class="cs-k3">${esc(__t('Predict first, then watch', 'පළමුව පුරෝකථනය කර, පසුව බලන්න', 'முதலில் ஊகித்து, பின் பாருங்கள்'))}</p><p class="cs-cap">${r.q}</p><div class="opts">${o.map((j, k) => `<button type="button" class="opt" data-j="${j}"><span class="k">(${k + 1})</span><span>${r.o[j]}</span></button>`).join('')}</div><div class="cs-w"></div>`;
      const end = (ok, b) => { $$('.opt', I).forEach(q => { q.disabled = true; if (+q.dataset.j === r.a) q.classList.add('right'); }); if (b && !ok) b.classList.add('wrong'); R.play(); if (ok) R.cheer(); $('.cs-w', I).innerHTML = `<div class="fb ${ok ? 'ok' : 'no'}"><b>${esc(ok ? __t('You predicted it!', 'ඔබ නිවැරදිව පුරෝකථනය කළා!', 'சரியாக ஊகித்தீர்கள்!') : __t('Watch what happens.', 'සිදුවන දේ බලන්න.', 'நடப்பதைப் பாருங்கள்.'))}</b> ${r.why}</div><div class="row mt" style="gap:8px;flex-wrap:wrap"><button type="button" class="btn sm" data-x="again">▶ ${esc(__t('Watch again', 'නැවත බලන්න', 'மீண்டும் பார்க்க'))}</button><button type="button" class="btn sm" data-x="new">${esc(__t('Another one', 'තවත් එකක්', 'இன்னொன்று'))}</button>${exB}</div>`; $('[data-x=again]', I).onclick = () => R.play(); $('[data-x=new]', I).onclick = ask; };
      $$('.opt', I).forEach(b => { b.onclick = () => { const ok = +b.dataset.j === r.a; if (!ok && !tries++ && r.hint && r.o.length > 2) { b.disabled = true; b.classList.add('wrong'); $('.cs-w', I).innerHTML = `<div class="hint"><b>${esc(__t('Hint', 'ඉඟිය', 'குறிப்பு'))}:</b> ${r.hint}</div>`; return; } end(ok, b); }; }); };
    ask();
  }
  /* the 3D model beside the exam points */
  async function guideModel(host, L, v) {
    host.innerHTML = '<div class="cs-3d" role="img"></div><div class="cs-3x"></div>'; const d = $('.cs-3d', host), I = $('.cs-3x', host); d.setAttribute('aria-label', L.t); let Q; try { Q = await load3(); } catch (e) { host.innerHTML = NO3(); return; } if (!host.isConnected) return;
    const bond = v[0] === 'bond', ex = bond ? null : Q.explorerOf(L.id, v[0]), cap = Q.modelText(v);
    I.innerHTML = `${cap ? `<p class="cs-cap">${esc(cap)}</p>` : ''}${bond ? `<a class="btn sm" href="#bond/${v[1]}">${esc(__t('See its bonds and electrons', 'බන්ධන සහ ඉලෙක්ට්‍රෝන බලන්න', 'பிணைப்புகளையும் இலத்திரன்களையும் பார்க்க'))} →</a>` : ex ? `<a class="btn sm" href="#see/${ex}">${esc(__t('Explore the parts', 'කොටස් ගවේෂණය කරන්න', 'பகுதிகளை ஆராய்க'))} →</a>` : ''}`;
    try { const R = await Q.openModel(d, v); if (!host.isConnected && R) R.S.dispose(); } catch (e) { d.remove(); I.insertAdjacentHTML('afterbegin', NO3()); }
  }
  function model(host, L) {
    const Qpick = () => window.Q3D ? Q3D.pick(L.id).t : null, tabs = L.own3.map(k => ['own:' + k, T(S.three.M[k].t)]);
    const paint = k => { stop3(); S.three.stopAll(); host.innerHTML = `${tabs.length > 1 ? `<div class="seg sa-seg cs-tabs" role="tablist">${tabs.map(([q, t]) => `<button type="button" role="tab" data-k="${q}" class="${q === k ? 'on' : ''}" aria-selected="${q === k}">${esc(t)}</button>`).join('')}</div>` : ''}<div class="three-host cs-m"></div>`; $$('[data-k]', host).forEach(b => { b.onclick = () => paint(b.dataset.k); }); const h = $('.cs-m', host); if (k === 'g') guideModel(h, L, guide(L).v); else if (k.startsWith('own:')) { S.show3d(h, k.slice(4)); const x = window.Q3D && Q3D.explorerOf(L.id); if (x) host.insertAdjacentHTML('beforeend', `<a class="btn sm mt" href="#see/${x}">${esc(__t('Explore the parts', 'කොටස් ගවේෂණය කරන්න', 'பகுதிகளை ஆராய்க'))} →</a>`); } else scene(h, L); };
    load3().then(() => { if (!host.isConnected) return; const extra = !L.own3.length || Qpick() === 'poe'; if (extra) tabs.push(['q', L.own3.length ? __t('Predict and watch', 'පුරෝකථනය කර බලන්න', 'ஊகித்துப் பார்க்க') : L.t]); const gv = guide(L).v; if (gv) tabs.push(['g', gv[0] === 'bond' ? __t('Bonds', 'බන්ධන', 'பிணைப்புகள்') : __t('For the exam', 'විභාගයට', 'பரீட்சைக்கு')]); if (tabs.length > 1 && tabs[0][1] === L.t) tabs[0][1] = __t('3D model', '3D ආකෘතිය', '3D மாதிரி'); paint(tabs[0][0]); }).catch(() => { if (!host.isConnected) return; if (tabs.length) paint(tabs[0][0]); else host.innerHTML = NO3(); });
  }

  /* ---------- 3D Explorer ---------- */
  const NATIVE = { heart: 'heart', eye: 'eye', flower: 'flower', digest: 'digestive', neuron: 'neuron', lungs: 'lungs', kidney: 'urinary', nephron: 'nephron' };
  const secOf = (Q, k) => NATIVE[k] ? { heart: 's11-6-4', eye: 's11-6-5', flower: 's10-14-2', digest: 's11-6-1', neuron: 's10-8-3', lungs: 's11-6-2', kidney: 's11-6-3', nephron: 's10-8-2' }[k] : Q.explorer(k) ? Q.explorer(k).sec : k;
  const areaOf = id => { const m = /^([ms])(1[01])-(\d+)-/.exec(id); return m[1] === 'm' ? OL.lagoon.UNIT[m[2]][m[3] - 1] : S.byId[id] ? S.byId[id].u.area : 'phy'; };
  const mathsTitle = id => { const m = /^m(1[01])-(\d+)-(\d+)$/.exec(id), U = (m[1] === '11' ? UNITS11 : UNITS).find(u => u.n === +m[2]); return U && U.subs[m[3] - 1] ? plain(U.subs[m[3] - 1].t) : id; };
  const nameOf = (Q, k) => NATIVE[k] ? T(S.three.M[NATIVE[k]].t) : Q.explorer(k) ? Q.explorer(k).name : k[0] === 'm' ? mathsTitle(k) : S.byId[k] ? T(S.byId[k].t) : k;
  const seen = k => !!(S.P().ex || {})[k], mark = k => { const P = S.P(); P.ex = P.ex || {}; if (!P.ex[k]) { P.ex[k] = Date.now(); S.touch(); S.save(); return true; } return false; };
  const pic = (Q, k) => { const i = Q.keys.indexOf(k), r = Math.ceil(Q.keys.length / Q.cols); return `<span class="x3-p" aria-hidden="true" style="background-size:${Q.cols * 100}% ${r * 100}%;background-position:${i % Q.cols / (Q.cols - 1) * 100}% ${Math.floor(i / Q.cols) / (r - 1) * 100}%"></span>`; };
  const xBtn = () => `<a class="cs-row x3-e" href="#explore"><span class="x3-p" aria-hidden="true" style="background-size:1000% 1800%;background-position:0% 5.8824%"></span><span><b>${esc(__t('3D Explorer', '3D ගවේෂකය', '3D ஆய்வகம்'))}</b><small>${esc(__t('Turn 176 models, find their parts, predict what happens', 'ආකෘති 176ක් කරකවා, කොටස් සොයා, සිදුවන දේ පුරෝකථනය කරන්න', '176 மாதிரிகளைச் சுழற்றி, பகுதிகளைக் கண்டு, நடப்பதை ஊகியுங்கள்'))}</small></span></a>`;
  let xAt = 0;
  const subj = () => OL.get('ol-subj', 'maths') === 'sci' ? 'sci' : 'maths', listOf = (Q, sj) => Q.keys.filter(k => !k.startsWith('b:') && secOf(Q, k)[0] === (sj === 'maths' ? 'm' : 's'));
  async function explore(page) {
    const h1 = `<h1 class="title">${esc(__t('3D Explorer', '3D ගවේෂකය', '3D ஆய்வகம்'))}</h1>`; page.innerHTML = h1 + '<p class="sub">…</p>'; let Q; try { Q = await load3(); } catch (e) { page.innerHTML = h1 + NO3(); return; } if (location.hash !== '#explore') return;
    const sj = subj(), L = listOf(Q, sj), A = L.filter(k => NATIVE[k] || Q.explorer(k)), B = L.filter(k => !A.includes(k)), n = L.filter(seen).length;
    const tile = k => `<a class="x3" href="#see/${k}">${pic(Q, k)}<b>${esc(nameOf(Q, k))}</b>${seen(k) ? `<i class="x3-ok" role="img" aria-label="${esc(__t('Explored', 'ගවේෂණය කළා', 'ஆராய்ந்தது'))}">✓</i>` : ''}</a>`;
    page.innerHTML = `${h1}<p class="sub">${esc(__t(`${L.length} models · ${n} explored. Tap one to turn it and look inside.`, `ආකෘති ${L.length} · ගවේෂණය කළ ${n}. කරකවා බැලීමට එකක් තට්ටු කරන්න.`, `${L.length} மாதிரிகள் · ஆராய்ந்தவை ${n}. சுழற்றிப் பார்க்க ஒன்றைத் தட்டுங்கள்.`))}</p>
      ${sj === 'sci' ? `<a class="cs-row x3-e" href="#bonds">${pic(Q, 'b:CH4')}<span><b>${esc(__t('Bonds in 3D', 'ත්‍රිමාණ බන්ධන', '3D பிணைப்புகள்'))}</b><small>${esc(__t(`${Q.bonds.keys().length} compounds: shape, shared electrons, polarity, Lewis structure`, `සංයෝග ${Q.bonds.keys().length}: හැඩය, හවුල් ඉලෙක්ට්‍රෝන, ධ්‍රැවීයතාව, ලුවිස් ව්‍යුහය`, `${Q.bonds.keys().length} சேர்வைகள்: வடிவம், பகிர்ந்த இலத்திரன், முனைவுத்தன்மை, லூயிசு கட்டமைப்பு`))}</small></span></a>` : ''}
      <section class="card mt"><div class="h3">${esc(__t('Name the parts', 'කොටස් නම් කරන්න', 'பகுதிகளைப் பெயரிடுக'))} (${A.length})</div><div class="x3g">${A.map(tile).join('')}</div></section>
      ${OL.lagoon.order[sj].map(a => { const q = B.filter(k => areaOf(k) === a); return q.length ? `<section class="card mt"><div class="h3">${esc(OL.lagoon.name(a))} (${q.length})</div><div class="x3g">${q.map(tile).join('')}</div></section>` : ''; }).join('')}
      <div class="row mt"><a class="btn" href="#3d">${esc(__t('Models with sliders and games', 'ස්ලයිඩර් සහ ක්‍රීඩා සහිත ආකෘති', 'நகர்த்திகளும் விளையாட்டுகளும் உள்ள மாதிரிகள்'))} →</a></div>`;
    $$('.x3', page).forEach(b => b.addEventListener('click', () => { xAt = window.scrollY; })); if (xAt) { const y = xAt; xAt = 0; requestAnimationFrame(() => window.scrollTo(0, y)); }
    document.title = `${__t('3D Explorer', '3D ගවේෂකය', '3D ஆய்வகம்')} – EduLab OL`;
  }
  /* ---------- bonds in 3D ---------- */
  let bAt = 0;
  async function bonds(page) {
    const nm = __t('Bonds in 3D', 'ත්‍රිමාණ බන්ධන', '3D பிணைப்புகள்'), top = `<div class="cs-top"><a class="ib" href="#explore" aria-label="${esc(__t('Back', 'ආපසු', 'பின்'))}">‹</a><h1 class="title" style="margin:0;flex:1">${esc(nm)}</h1></div>`; page.innerHTML = top + '<p class="sub">…</p>'; let Q; try { Q = await load3(); } catch (e) { page.innerHTML = top + NO3(); return; } if (location.hash !== '#bonds') return; document.title = nm + ' – EduLab OL';
    page.innerHTML = `${top}<p class="sub">${esc(__t('Open a compound to see its bonds, shape and electrons.', 'බන්ධන, හැඩය සහ ඉලෙක්ට්‍රෝන බැලීමට සංයෝගයක් විවෘත කරන්න.', 'பிணைப்பு, வடிவம், இலத்திரன்களைப் பார்க்கச் சேர்வையொன்றைத் திறக்க.'))}</p>${Q.bonds.groups().map(g => `<section class="card mt"><div class="h3">${esc(g.n)}</div><div class="x3g">${g.keys.map(k => `<a class="x3" href="#bond/${k}">${pic(Q, 'b:' + k)}<b>${Q.bonds.form(k)}</b><small>${esc(Q.bonds.name(k))}</small>${seen('b:' + k) ? '<i class="x3-ok" aria-hidden="true">✓</i>' : ''}</a>`).join('')}</div></section>`).join('')}`;
    $$('.x3', page).forEach(b => b.addEventListener('click', () => { bAt = window.scrollY; })); if (bAt) { const y = bAt; bAt = 0; requestAnimationFrame(() => window.scrollTo(0, y)); }
  }
  async function bond(page, k) {
    page.innerHTML = '<p class="sub">…</p>'; let Q; try { Q = await load3(); } catch (e) { page.innerHTML = NO3(); return; } if (location.hash !== '#bond/' + k) return; const B = Q.bonds; if (!B.has(k)) { location.replace('#bonds'); return; }
    const K = B.keys(), at = K.indexOf(k), near = d => K[(at + d + K.length) % K.length], V = B.views(k), lw = B.lewis(k), F = B.facts(k).map(r => [r[0], String(r[1]).replace(/<button[^>]*data-go="bond-([^"]+)"[^>]*>(.*?)<\/button>/, '<a href="#bond/$1">$2</a>')]), id = B.sec(k), L = get(id); mark('b:' + k); document.title = `${B.name(k)} – EduLab OL`;
    page.innerHTML = `<div class="cs"><header class="cs-top"><a class="ib" href="#bonds" aria-label="${esc(__t('Back', 'ආපසු', 'பின்'))}">‹</a><b>${B.form(k)} <span class="bn-n">${esc(B.name(k))}</span></b><span class="x3-nav"><a class="ib" href="#bond/${near(-1)}" aria-label="${esc(__t('Compound before', 'පෙර සංයෝගය', 'முந்தைய சேர்வை'))}">←</a><a class="ib" href="#bond/${near(1)}" aria-label="${esc(__t('Next compound', 'ඊළඟ සංයෝගය', 'அடுத்த சேர்வை'))}">→</a></span></header>
      <div class="bn"><article class="cs-card"><div class="cs-3d" role="img" aria-label="${esc(B.name(k))}"></div>${V.length > 1 ? `<div class="bn-v" role="group">${V.map(([v, t], i) => `<button type="button" class="chip" data-v="${v}" aria-pressed="${!i}">${esc(t)}</button>`).join('')}</div>` : ''}<p class="cs-cap" id="bnT" aria-live="polite"></p></article>
      <article class="cs-card" id="bnI">${lw ? `<div class="bn-l"><small>${esc(B.ion(k) ? __t('How the ions form', 'අයන සෑදෙන හැටි', 'அயன்கள் உருவாகும் விதம்') : __t('Lewis structure', 'ලුවිස් ව්‍යුහය', 'லூயிசு கட்டமைப்பு'))}</small>${lw}</div>` : ''}${F.length ? `<dl class="bn-f">${F.map(r => `<div><dt>${r[0]}</dt><dd>${r[1]}</dd></div>`).join('')}</dl>` : ''}<div class="row mt" style="gap:8px;flex-wrap:wrap"><button type="button" class="btn pri" id="bnG">${esc(__t('Play', 'ක්‍රීඩා කරන්න', 'விளையாடு'))}: ${esc(Q.game(B.game(k)))}</button>${L ? `<a class="btn" href="#set/${id}">${esc(__t('Learn it with cards', 'කාඩ්පත්වලින් ඉගෙන ගන්න', 'அட்டைகளால் கற்க'))}</a>` : ''}</div></article></div></div>`;
    const h = $('.cs-3d', page), txt = v => { $('#bnT').textContent = B.text(k, v); }; txt(V[0][0]); let R = null;
    $$('[data-v]', page).forEach(b => { b.onclick = () => { $$('[data-v]', page).forEach(x => x.setAttribute('aria-pressed', x === b)); if (R) R.draw(b.dataset.v); txt(b.dataset.v); }; });
    $('#bnG').onclick = () => { stop3(); page.innerHTML = `<div class="cs"><header class="cs-top"><button type="button" class="ib" id="bnX" aria-label="${esc(__t('Leave', 'ඉවත් වන්න', 'வெளியேறு'))}">✕</button><b>${esc(Q.game(B.game(k)))}</b><span id="bnS"></span></header><article class="cs-card"><div id="bnP"></div></article></div>`; $('#bnX').onclick = () => { stop3(); bond(page, k); }; window.scrollTo(0, 0); rounds($('#bnP'), Q, B.game(k), 8, $('#bnS')); };
    try { R = await Q.openBond(h, k); if (!h.isConnected) { if (R) R.S.dispose(); return; } R.draw(V[0][0]); } catch (e) { h.remove(); $('#bnT').insertAdjacentHTML('beforebegin', NO3()); }
  }
  /* a short game of questions read from a 3D scene; first tries are counted */
  async function rounds(host, Q, key, N, score) {
    host.innerHTML = '<div class="cs-3d" role="img"></div><div class="cs-3x" aria-live="polite"></div>'; const v = $('.cs-3d', host), I = $('.cs-3x', host); v.setAttribute('aria-label', Q.game(key)); let R; try { R = await Q.openGame(v, key); } catch (e) { host.innerHTML = NO3(); return; } if (!host.isConnected) { R.S.dispose(); return; }
    let n = 0, right = 0; const ask = () => { score.textContent = `${n + 1}/${N}`; const r = R.round(), ra = r.a || 0, o = r.fix ? r.o.map((_, j) => j) : mix(r.o.map((_, j) => j)); let tries = 0;
      I.innerHTML = `<p class="cs-cap">${r.q}</p><div class="opts">${o.map((j, q) => `<button type="button" class="opt" data-j="${j}"><span class="k">(${q + 1})</span><span>${r.o[j]}</span></button>`).join('')}</div><div class="cs-w"></div>`;
      $$('.opt', I).forEach(b => { b.onclick = () => { const ok = +b.dataset.j === ra; if (!ok && !tries++ && r.o.length > 2) { b.disabled = true; b.classList.add('wrong'); $('.cs-w', I).innerHTML = `<div class="hint"><b>${esc(__t('Hint', 'ඉඟිය', 'குறிப்பு'))}:</b> ${r.hint}</div>`; return; } if (ok && !tries) right++; $$('.opt', I).forEach(q => { q.disabled = true; if (+q.dataset.j === ra) q.classList.add('right'); }); if (!ok) b.classList.add('wrong'); R.play(); if (ok) R.cheer(); n++;
        $('.cs-w', I).innerHTML = `<div class="fb ${ok ? 'ok' : 'no'}"><b>${ok ? '✓' : '✗'}</b> ${r.why || r.o[ra]}</div><button type="button" class="btn pri mt" style="width:100%">${esc(n < N ? __t('Next', 'ඊළඟ', 'அடுத்து') : __t('See my score', 'ලකුණු බලන්න', 'புள்ளியைப் பார்'))} →</button>`; $('.cs-w button', I).onclick = () => n < N ? ask() : end(); }; }); };
    const end = () => { const st = right === N ? 3 : right >= N * .7 ? 2 : 1, P = S.P(), id = 'x3:' + key; P.play = P.play || {}; if ((P.play[id] || 0) < st) { P.play[id] = st; S.touch(); S.save(); } if (st === 3 && OL.fx && !calm()) OL.fx.confetti(); stop3(); v.remove(); score.textContent = ''; I.innerHTML = `<div class="cs-end"><p class="cs-big">${'★'.repeat(st)}${'☆'.repeat(3 - st)}</p><p class="cs-cap">${esc(__t(`Right at the first try: ${right} of ${N}`, `පළමු උත්සාහයෙන් නිවැරදි: ${N}න් ${right}`, `முதல் முயற்சியில் சரி: ${N} இல் ${right}`))}</p><button type="button" class="btn pri">${esc(__t('Play again', 'නැවත ක්‍රීඩා කරන්න', 'மீண்டும் விளையாடு'))}</button></div>`; $('button', I).onclick = () => rounds(host, Q, key, N, score); };
    ask();
  }
  async function see(page, k) {
    page.innerHTML = '<p class="sub">…</p>'; let Q; try { Q = await load3(); } catch (e) { page.innerHTML = NO3(); return; } if (location.hash !== '#see/' + k) return; if (!Q.keys.includes(k) && !Q.explorer(k)) { location.replace('#explore'); return; }
    const id = secOf(Q, k), sj = id[0] === 'm' ? 'maths' : 'sci', Ls = listOf(Q, sj), at = Ls.indexOf(k), near = d => Ls[(Math.max(0, at) + d + Ls.length) % Ls.length], L = get(id), X = Q.explorer(k), nm = nameOf(Q, k);
    page.innerHTML = `<div class="cs"><header class="cs-top"><a class="ib" href="#explore" aria-label="${esc(__t('Back', 'ආපසු', 'பின்'))}">‹</a><b>${esc(nm)}</b><span class="x3-nav"><a class="ib" href="#see/${near(-1)}" aria-label="${esc(__t('Model before', 'පෙර ආකෘතිය', 'முந்தைய மாதிரி'))}">←</a><a class="ib" href="#see/${near(1)}" aria-label="${esc(__t('Next model', 'ඊළඟ ආකෘතිය', 'அடுத்த மாதிரி'))}">→</a></span></header><article class="cs-card"><div id="x3h"></div></article>
      <div class="row mt" style="gap:8px;flex-wrap:wrap">${L ? `<a class="btn pri" href="#set/${id}">${esc(__t('Learn it with cards', 'කාඩ්පත්වලින් ඉගෙන ගන්න', 'அட்டைகளால் கற்க'))}</a><a class="btn" href="${L.href}">${esc(__t('Open the lesson', 'පාඩම විවෘත කරන්න', 'பாடத்தைத் திற'))}</a>` : `<p class="sub">${esc(__t(`This model belongs to Grade ${id.slice(1, 3)}.`, `මෙම ආකෘතිය ${id.slice(1, 3)} ශ්‍රේණියට අයත් වේ.`, `இந்த மாதிரி தரம் ${id.slice(1, 3)} ஐச் சேர்ந்தது.`))}</p>`}</div></div>`;
    document.title = `${nm} – EduLab OL`; const H = $('#x3h');
    if (NATIVE[k]) { H.className = 'three-host'; S.show3d(H, NATIVE[k]); mark(k); return; }
    if (!X) { mark(k); scene(H, { id, t: nm }); return; }
    parts(H, Q, k, X, nm);
  }
  /* a model with named parts: names around it with arrows; tap a name to read what it does; then find the parts */
  async function parts(H, Q, k, X, nm) {
    H.innerHTML = `<div class="cs-3d x3-s" role="img" aria-label="${esc(nm)}"><svg class="x3-l" aria-hidden="true"></svg></div><div class="x3-bar"><button type="button" class="btn sm" data-x="names" aria-pressed="true"></button><button type="button" class="btn sm amber" data-x="play">${esc(__t('Play: find the parts', 'ක්‍රීඩා කරන්න: කොටස් සොයන්න', 'விளையாடு: பகுதிகளைக் காண்க'))}</button></div><div class="cs-3x" aria-live="polite"></div><div class="x3-n">${X.parts.map((p, i) => `<button type="button" class="chip" data-i="${i}">${i + 1}. ${esc(p.name)}</button>`).join('')}</div>`;
    const v = $('.cs-3d', H), I = $('.cs-3x', H), svg = $('.x3-l', H), bN = $('[data-x=names]', H), N = $('.x3-n', H), done = new Set(); let on = true, game = null, sel = -1, R = null;
    const tags = X.parts.map((p, i) => { const b = document.createElement('button'); b.type = 'button'; b.className = 't3-lab x3-t'; b.onclick = () => pick(i); v.append(b); return b; }), ln = X.parts.map(() => { const g = document.createElementNS('http://www.w3.org/2000/svg', 'g'); g.innerHTML = '<line/><circle r="3.5"/>'; svg.append(g); return g; });
    const face = () => { tags.forEach((b, i) => { b.textContent = game ? String(i + 1) : X.parts[i].name; b.setAttribute('aria-label', game ? `${__t('Part', 'කොටස', 'பகுதி')} ${i + 1}` : X.parts[i].name); b.classList.toggle('on', i === sel); b.classList.toggle('num', !!game); b.w = 0; }); bN.textContent = on ? __t('Hide names', 'නම් සඟවන්න', 'பெயர்களை மறை') : __t('Show names', 'නම් පෙන්වන්න', 'பெயர்களைக் காட்டு'); bN.setAttribute('aria-pressed', on); bN.hidden = !!game; N.hidden = !!game; v.classList.toggle('nonames', !on && !game); };
    const tip = () => { I.innerHTML = `<p class="cs-cap">${esc(__t('Tap a name to read what it does. Turn the model with your finger.', 'එය කරන දේ කියවීමට නමක් තට්ටු කරන්න. ආකෘතිය ඇඟිල්ලෙන් කරකවන්න.', 'அது என்ன செய்கிறது எனப் படிக்கப் பெயரைத் தட்டுங்கள். மாதிரியை விரலால் சுழற்றுங்கள்.'))}</p>`; };
    const pick = i => { if (game) return game(i); sel = i; done.add(i); const p = X.parts[i], all1 = done.size === X.parts.length; if (all1) mark(k); I.innerHTML = `<h2>${i + 1}. ${esc(p.name)}</h2><p class="cs-cap">${esc(p.text)}</p>${all1 ? `<p class="cs-ok">✓ ${esc(__t('You have seen every part. Now play and find them.', 'සියලු කොටස් දුටුවා. දැන් ක්‍රීඩා කර ඒවා සොයන්න.', 'எல்லாப் பகுதிகளையும் பார்த்துவிட்டீர்கள். இப்போது விளையாடிக் கண்டுபிடியுங்கள்.'))}</p>` : ''}`; $$('[data-i]', N).forEach((b, j) => { b.classList.toggle('br', done.has(j)); }); face(); if (R) R.face(i); };
    const start = () => { const Qs = mix(X.parts.map((_, i) => i)); let j = 0, right = 0, tries = 0; sel = -1;
      const ask = () => { if (j >= Qs.length) { game = null; mark(k); const st = right === Qs.length ? 3 : right >= Qs.length * .7 ? 2 : 1, P = S.P(); P.play = P.play || {}; const id = 'x3:' + k; if ((P.play[id] || 0) < st) { P.play[id] = st; S.touch(); S.save(); } if (st === 3 && OL.fx && !calm()) OL.fx.confetti(); I.innerHTML = `<p class="cs-big">${'★'.repeat(st)}${'☆'.repeat(3 - st)}</p><p class="cs-cap">${esc(__t(`First try: ${right} of ${Qs.length}`, `පළමු උත්සාහය: ${Qs.length}න් ${right}`, `முதல் முயற்சி: ${Qs.length} இல் ${right}`))}</p>`; bP.textContent = __t('Play again', 'නැවත ක්‍රීඩා කරන්න', 'மீண்டும் விளையாடு'); face(); return; }
        tries = 0; const p = X.parts[Qs[j]]; I.innerHTML = `<p class="cs-k3">${j + 1}/${Qs.length}</p><h2>${esc(__t('Tap the part', 'කොටස තට්ටු කරන්න', 'பகுதியைத் தட்டுக'))}: ${esc(p.text)}</h2><div class="cs-w"></div>`; };
      game = i => { const w = $('.cs-w', I); if (!w || w.dataset.done) return; const a = Qs[j], ok = i === a; if (!ok && !tries++) { w.innerHTML = `<div class="hint">${esc(__t(`Number ${i + 1} is the ${X.parts[i].name}. Try again.`, `අංක ${i + 1} ${X.parts[i].name} වේ. නැවත උත්සාහ කරන්න.`, `எண் ${i + 1} என்பது ${X.parts[i].name}. மீண்டும் முயல்க.`))}</div>`; return; } if (ok && !tries) right++; w.dataset.done = 1; sel = a; face(); if (R) R.face(a); w.innerHTML = `<div class="fb ${ok ? 'ok' : 'no'}"><b>${ok ? '✓' : '✗'} ${a + 1}. ${esc(X.parts[a].name)}</b></div><button type="button" class="btn pri sm mt">${esc(__t('Next', 'ඊළඟ', 'அடுத்து'))} →</button>`; $('button', w).onclick = () => { j++; sel = -1; ask(); face(); }; };
      ask(); face(); };
    const bP = $('[data-x=play]', H); bP.onclick = start; bN.onclick = () => { on = !on; face(); }; $$('[data-i]', N).forEach(b => { b.onclick = () => pick(+b.dataset.i); }); tip(); face();
    try { R = await Q.openExplorer(v, k); } catch (e) { R = null; } if (!H.isConnected) { if (R) R.S.dispose(); return; } if (!R) { v.remove(); I.insertAdjacentHTML('beforebegin', NO3()); return; }
    /* names go to the nearer side, spread out so they do not cover each other, with an arrow to the exact point */
    const place = () => { const w = R.S.w, h = R.S.h; if (!w) return; const Lb = tags.map((b, i) => { const [x, y] = R.at(i); if (!b.w) { b.w = b.offsetWidth; b.h = b.offsetHeight; } return { b, i, x, y, l: x < w / 2 }; });
      if (game) { Lb.forEach(o => { o.b.style.transform = `translate(${o.x - o.b.w / 2}px,${o.y - o.b.h / 2}px)`; ln[o.i].style.display = 'none'; }); return; }
      let A = Lb.filter(o => o.l), B = Lb.filter(o => !o.l); [[A, B], [B, A]].forEach(([p, q]) => { while (p.length > q.length + 1) { p.sort((a, b) => Math.abs(a.x - w / 2) - Math.abs(b.x - w / 2)); q.push(p.shift()); } });
      [[A, 0], [B, 1]].forEach(([p, r]) => { p.sort((a, b) => a.y - b.y); let y = 6; p.forEach(o => { o.ty = Math.max(y, Math.min(h - o.b.h - 6, o.y - o.b.h / 2 - 14)); y = o.ty + o.b.h + 5; }); let m = h - 4; for (let j = p.length - 1; j >= 0; j--) { p[j].ty = Math.min(p[j].ty, m - p[j].b.h); m = p[j].ty - 5; }
        p.forEach(o => { const tx = r ? w - o.b.w - 6 : 6; o.b.style.transform = `translate(${tx}px,${o.ty}px)`; const g = ln[o.i], [a, c] = g.children; g.style.display = on ? '' : 'none'; a.setAttribute('x1', r ? tx : tx + o.b.w); a.setAttribute('y1', o.ty + o.b.h / 2); a.setAttribute('x2', o.x); a.setAttribute('y2', o.y); c.setAttribute('cx', o.x); c.setAttribute('cy', o.y); }); }); };
    R.S.ticks.push(place); setTimeout(() => { if (H.isConnected) { tags.forEach(b => { b.w = 0; }); place(); } }, 400);
  }

  /* ---------- pages ---------- */
  function page(host, p) {
    run++; const home = sj => sj === 'maths' ? '#cards' : '#sci/cards';
    if (p[0] === 'explore') return explore(host); if (p[0] === 'see') return see(host, p[1]); if (p[0] === 'bonds') return bonds(host); if (p[0] === 'bond') return bond(host, p[1]);
    if (p[0] === 'set') { const L = get(p[1] || ''); if (!L) { location.replace('#home'); return; } document.title = `${L.t} – EduLab OL`; return play(host, [{ L, c: setOf(L) }], home(L.sj), L.t); }
    const sj = subj(), P = p[1] === 'more' ? plan(sj, PER_DAY) : plan(sj), title = __t('Today’s cards', 'අද කාඩ්පත්', 'இன்றைய அட்டைகள்'); document.title = title + ' – EduLab OL';
    if (!P.length) { location.replace(home(sj)); return; } play(host, P, home(sj), title);
  }
  const subjectOf = h => { if (/^#bonds?(\/|$)/.test(h)) return 'sci'; const m = /^#(set|see)\/([ms])1[01]-/.exec(h); return m ? (m[2] === 'm' ? 'maths' : 'sci') : null; };
  OL.cardset = { setOf, guide, page, hero, link, thumbs, plan, count, model, get, qid, load3, stop: () => { run++; stop3(); }, subjectOf, xBtn };
})();
