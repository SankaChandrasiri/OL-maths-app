/* App shell: navigation, home, topics, lessons (Learn · Examples · Practice),
   quiz cards, review deck, mixed practice, progress, settings. */
(function () {
  const $ = s => document.querySelector(s);
  const side = $('#side'), page = $('#page'), tabbar = $('#tabbar');
  const { G11, UG, LIST, byId, PASS, DAY } = OL;
  const EXG = G11 ? EX11 : EX, QBG = G11 ? QB11 : QB;
  /* questions and exam points added from the teacher's guides (sci/guide.js) */
  Object.entries(OL.guide || {}).forEach(([id, g]) => { const m = /^m(1[01])-(.+)$/.exec(id), B = m && (m[1] === '11' ? QB11 : QB), f = B && B['u' + m[2]]; if (!f || !g.q) return; B['u' + m[2]] = () => { const T = OL.sci.T, L = f(), n = Math.min(9, L.length); return [...L.slice(0, n), ...g.q.map(q => mc(T(q.q), T(q.o[0]), q.o.slice(1).map(T), [T(q.e)])), ...L.slice(n)]; }; });
  const morePts = id => { const g = (OL.guide || {})[`m${G11 ? 11 : 10}-${id.slice(1)}`]; return g && g.p ? `<section class="card mt morebox"><div class="h3">${__t('More for the exam', 'විභාගයට තවත් කරුණු', 'பரீட்சைக்கு மேலும்')}</div><ul class="kpts">${g.p.map(x => `<li>${OL.sci.T(x)}</li>`).join('')}</ul></section>` : ''; };
  const GN = G11 ? 11 : 10;
  const PARTS = [...new Set(UG.map(u => u.part))];
  const ROMAN = ['', 'I', 'II', 'III'];
  const P = () => OL.st.P;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const strip = s => String(s).replace(/<[^>]+>/g, '');
  const motionOK = () => !document.documentElement.classList.contains('calm') && (document.documentElement.classList.contains('motion') || !(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches));
  const seeds = {};
  let players = [];

  const I = {
    home: '<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
    topics: '<path d="M4 5h16M4 12h16M4 19h10"/>',
    review: '<path d="M12 3l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.4 6.8 19.1l1-5.8L3.5 9.2l5.9-.9z"/>',
    progress: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    papers: '<path d="M7 3h8l4 4v14H7z"/><path d="M15 3v4h4M10 12h6M10 16h6"/><circle cx="5" cy="18" r="0"/>',
    plan: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4M7 14h3M7 17h6"/>',
    out: '<path d="M15 4h4a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1h-4M10 16l-4-4 4-4M6 12h11"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>',
    cards: '<rect x="3" y="7" width="13" height="14" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2h-3"/><path d="M7 12h5M7 16h3"/>',
    ask: '<path d="M4 5h16v11H9l-5 4z"/><path d="M9 10h.01M12 10h.01M15 10h.01"/>',
    notes: '<path d="M6 3h9l4 4v14H6z"/><path d="M9 11h7M9 15h7M9 7h3"/>',
    subjects: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
    play: '<rect x="2" y="7" width="20" height="11" rx="5.5"/><path d="M7 10.5v4M5 12.5h4M15.5 11.5h.01M18 13.5h.01"/>',
    '3d': '<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z"/><path d="M12 12l8-4.5M12 12v9M12 12L4 7.5"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/>'
  };
  const icon = (n, s = 20) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[n]}</svg>`;
  const mdot = id => { const m = OL.mastery(id); return `<i class="md m${m}" title="${OL.MNAME()[m]}"></i>`; };
  const L = {
    home: () => __t('Home', 'මුල් පිටුව', "முகப்பு"), topics: () => __t('Learn', 'ඉගෙනීම', 'கற்க'), review: () => __t('Practice', 'පුහුණුව', 'பயிற்சி'),
    ask: () => __t('Ask', 'අසන්න', 'கேள்'), notes: () => __t('Short notes', 'කෙටි සටහන්', 'சுருக்கக் குறிப்புகள்'),
    subjects: () => __t('All subjects', 'සියලු විෂයයන්', 'எல்லாப் பாடங்களும்'), '3d': () => __t('3D solids', '3D ඝන වස්තු', '3D திண்மங்கள்'),
    progress: () => __t('Progress', 'ප්‍රගතිය', "முன்னேற்றம்"), settings: () => __t('Settings', 'සැකසීම්', "அமைப்புகள்"),
    play: () => __t('Games', 'ක්‍රීඩා', 'விளையாட்டுகள்'), cards: () => __t('Cards', 'කාඩ්පත්', 'அட்டைகள்'),
    plan: () => __t('Study planner', 'අධ්‍යයන සැලසුම', 'கற்றல் திட்டமிடல்'),
    papers: () => __t('Papers', 'ප්‍රශ්න පත්‍ර', 'வினாத்தாள்கள்')
  };
  const tnote = () => `<div class="tnote" role="note"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16.5v.5"/></svg>
    <span><b>${__t('Use this app with your teacher.', 'මෙම යෙදුම ඔබේ ගුරුවරයා සමඟ භාවිත කරන්න.', "இச்செயலியை உங்கள் ஆசிரியருடன் பயன்படுத்துக.")}</b> ${__t('It does not replace your teacher or the textbook; it is only for revising and strengthening what you learn in class. Ask your teacher when something is unclear.', 'එය ඔබේ ගුරුවරයා හෝ පෙළපොත වෙනුවට නොවේ; පන්තියේදී ඉගෙන ගන්නා දේ පුනරීක්ෂණය කිරීමට සහ ශක්තිමත් කිරීමට පමණි. යමක් පැහැදිලි නැති විට ඔබේ ගුරුවරයාගෙන් අසන්න.', "இது உங்கள் ஆசிரியருக்கோ பாடநூலுக்கோ மாற்றீடு அல்ல; வகுப்பில் கற்பவற்றை மீட்டுவதற்கும் வலுப்படுத்துவதற்கும் மாத்திரமே உரியது. ஏதேனும் தெளிவில்லாதபோது உங்கள் ஆசிரியரிடம் கேட்க.")}</span></div>`;

  /* ---------------- header, side menu, tab bar ---------------- */
  function header() {
    $('#logoN').textContent = GN;
    const lg = $('#logoN');
    lg.setAttribute('role', 'button'); lg.tabIndex = 0;
    lg.setAttribute('aria-label', __t('Change grade or student', 'ශ්‍රේණිය හෝ සිසුවා වෙනස් කරන්න', 'தரத்தை அல்லது மாணவரை மாற்றுக'));
    lg.onclick = e => { e.preventDefault(); e.stopPropagation(); logoMenu(); };
    lg.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); logoMenu(); } };
    $('#brandT').textContent = OL.APP === 'maths' ? 'EduLab OL Maths' : OL.APP === 'ms' ? 'EduLab OL Maths & Science' : 'EduLab OL';
    const sj = SUBJ(), si = OL.sci && sj !== 'maths' ? OL.sci.SUB[sj] : null, sname = si ? OL.sci.T(si.t) : __t('Maths', 'ගණිතය', 'கணிதம்');
    $('#brandS').textContent = sname + ' · ' + __t(`Grade ${GN}`, `${GN} ශ්‍රේණිය`, `தரம் ${GN}`);
    $('#sbIc').textContent = si ? si.ic : '📐'; $('#sbT').textContent = sname;
    const sb = $('#subjBtn'); sb.style.setProperty('--sc', si ? si.col : '#2F67CF'); sb.setAttribute('aria-label', __t('Change subject', 'විෂය වෙනස් කරන්න', 'பாடத்தை மாற்றுக') + ': ' + sname); sb.classList.toggle('cur', location.hash === '#subjects');
    /* two subjects: a Maths | Science switch takes the place of the button that opens the subjects page */
    const two = OL.APP === 'ms' && !!OL.sci, ss = $('#ssel'); ss.hidden = !two; sb.hidden = OL.APP === 'maths' || two;
    if (two) {
      ss.setAttribute('aria-label', __t('Subject', 'විෂය', 'பாடம்'));
      ss.querySelectorAll('button').forEach(b => {
        const k = b.dataset.sj, sub = OL.sci.SUB[k], on = k === sj && location.hash !== '#subjects', nm = sub ? OL.sci.T(sub.t) : __t('Maths', 'ගණිතය', 'கணிதம்');
        b.querySelector('.sbt').textContent = nm; b.title = nm; b.style.setProperty('--sc', sub ? sub.col : '#2F67CF');
        b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); b.onclick = () => switchSubj(k);
      });
    }
    $('.brand').setAttribute('aria-label', L.home());
    $('#setBtn').setAttribute('aria-label', L.settings());
    const s = $('#search'); s.placeholder = __t('Search topics…', 'මාතෘකා සොයන්න…', "தலைப்புகளைத் தேடுக…"); s.setAttribute('aria-label', __t('Search topics', 'මාතෘකා සොයන්න', "தலைப்புகளைத் தேடுக"));
    document.querySelectorAll('.gsel button').forEach(b => { b.classList.toggle('on', b.dataset.g === String(GN)); b.setAttribute('aria-pressed', b.dataset.g === String(GN)); b.title = __t(`Grade ${b.dataset.g}`, `${b.dataset.g} ශ්‍රේණිය`, `தரம் ${b.dataset.g}`); b.onclick = () => setGrade(b.dataset.g); });
    document.querySelectorAll('.lsel button').forEach(b => { b.classList.toggle('on', b.dataset.l === LANG); b.setAttribute('aria-pressed', b.dataset.l === LANG); b.onclick = () => setLang(b.dataset.l); });
    ring();
  }
  function ring() {
    const n = LIST.filter(x => OL.isDone(x.id)).length;
    $('#ringSlot').innerHTML = `<a href="#progress" class="ring-link" title="${L.progress()}"><span class="pring" style="--p:${(n / LIST.length) * 100}"></span><span><b>${n}</b>/${LIST.length}</span></a>`;
  }
  /* change subject and stay on the matching screen: Progress to Progress, Practice to Practice */
  const TWIN = [['home', 'sci'], ['topics', 'sci/topics'], ['review', 'sci/practice'], ['review/daily', 'sci/mix'], ['cards', 'sci/cards'], ['papers', 'sci/paper'], ['progress', 'sci/progress']];
  function switchSubj(k) {
    const h = location.hash.replace('#', ''), p = h.split('/'), sci = k === 'sci', go = x => { if (location.hash === '#' + x) { if (OL.fx) OL.fx.swap(route, ''); else route(); } else location.hash = '#' + x; };
    if (h === 'subjects' || !h) { OL.set('ol-subj', k); go(sci ? 'sci' : 'home'); return; }
    if (k === SUBJ()) return;
    OL.set('ol-subj', k);
    if (['ask', 'notes', '3d', 'play', 'plan', 'settings', 'bank', 'mod', 'privacy', 'report'].includes(p[0])) { go(p[0]); return; }   // screens both subjects share
    const from = sci ? 0 : 1, at = x => TWIN.find(t => t[from] === x), lesson = sci ? !!byId[p[0]] : p[1] === 'l';
    const t = at(h) || (lesson ? TWIN[1] : at(sci ? p[0] : p.slice(0, 2).join('/'))) || (sci ? TWIN[0] : p.length > 1 ? TWIN[2] : TWIN[0]);
    go(t[1 - from]);
  }
  function setGrade(g) { if (g === String(GN)) return; OL.profile.setGrade(g); }
  function setLang(l) { if (l === LANG) return; OL.set('ol-lang', l); location.reload(); }

  const NAV = ['home', 'topics', 'review', 'ask', 'progress'];   // same five places in Maths and Science
  const cueDueN = () => Object.values(OL.st.P.cue || {}).filter(c => c.due <= Date.now()).length;
  function navCur(r) { return byId[r] ? 'topics' : r === 'settings' ? r : ['cards', 'papers', 'plan', 'notes', '3d', 'play', 'bank', 'mod', 'set', 'today', 'explore', 'see', 'bonds', 'bond'].includes(r) ? 'review' : NAV.includes(r) ? r : 'home'; }
  function buildTabbar(r) {
    const cur = navCur(r), due = OL.dueCards().length;
    tabbar.innerHTML = NAV.map(k => `<a href="#${k}" class="${cur === k ? 'cur' : ''}"${cur === k ? ' aria-current="page"' : ''}><span class="ic">${icon(k, 22)}</span>${L[k]()}${k === 'review' && due + cueDueN() ? `<span class="cnt">${due + cueDueN()}</span>` : ''}</a>`).join('');
  }
  function buildSide(curId, filter = '') {
    const f = filter.trim().toLowerCase(), cur = navCur(curId), due = OL.dueCards().length;
    let h = `<div class="nav1">${[...(OL.APP === 'maths' ? [] : ['subjects']), ...NAV, 'play', 'cards', 'papers', '3d', 'plan', 'notes', 'settings'].filter(k => k !== 'topics').map(k => `<a href="#${k}" class="${cur === k ? 'cur' : ''}">${icon(k, 19)}${L[k]()}${k === 'review' && due ? `<span class="cnt">${due}</span>` : ''}${k === 'cards' && cueDueN() ? `<span class="cnt">${cueDueN()}</span>` : ''}</a>`).join('')}</div>`;
    PARTS.forEach(part => {
      let block = '';
      UG.filter(u => u.part === part).forEach(u => {
        const subs = u.subs.map((s, i) => ({ s, id: `u${u.n}-${i + 1}`, code: `${u.n}.${i + 1}` })).filter(x => !f || (u.t + ' ' + strip(x.s.t)).toLowerCase().includes(f));
        if (!subs.length) return;
        const isCur = curId && curId.startsWith(`u${u.n}-`), open = isCur || !!f;
        const dn = u.subs.filter((s, i) => OL.isDone(`u${u.n}-${i + 1}`)).length;
        block += `<div class="unit${open ? ' open' : ''}${isCur ? ' cur' : ''}"><button type="button" aria-expanded="${open}"><span class="num${dn === u.subs.length ? ' full' : ''}">${u.n}</span><span>${esc(u.t)}</span><span class="ucount">${dn}/${u.subs.length}</span>
          <svg class="chev" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></button>
          <div class="subs">${subs.map(x => `<a href="#${x.id}" class="${x.id === curId ? 'cur' : ''}">${mdot(x.id)}<span>${x.code} ${esc(x.s.t)}</span></a>`).join('')}</div></div>`;
      });
      if (block) h += `<h4>${__t('PART', 'කොටස', "பகுதி")} ${ROMAN[part]}</h4>` + block;
    });
    side.innerHTML = h;
    side.querySelectorAll('.unit>button').forEach(b => b.addEventListener('click', () => { const el = b.parentElement; el.classList.toggle('open'); b.setAttribute('aria-expanded', el.classList.contains('open')); }));
    const c = side.querySelector('.subs a.cur');
    if (c) c.scrollIntoView({ block: 'nearest' });
  }

  /* ---------------- shared blocks ---------------- */
  function weekStrip() {
    const names = LANG === 'si' ? ['ඉ', 'ස', 'අ', 'බ', 'බ්‍ර', 'සි', 'සෙ'] : LANG === 'ta' ? ['ஞா', 'தி', 'செ', 'பு', 'வி', 'வெ', 'ச'] : ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
    const out = [], d = new Date(); d.setDate(d.getDate() - 6);
    for (let k = 0; k < 7; k++, d.setDate(d.getDate() + 1)) {
      const on = !!P().days[OL.dayKey(d)];
      out.push(`<span><i class="${on ? 'on' : ''}${k === 6 ? ' today' : ''}">${on ? '✓' : ''}</i>${names[d.getDay()]}</span>`);
    }
    return `<div class="week" aria-label="${__t('Study days this week', 'මෙම සතියේ අධ්‍යයන දින', "இவ்வாரம் கற்ற நாள்கள்")}">${out.join('')}</div>`;
  }
  function coachBlock(limit) { return OL.coach.tipsHTML(OL.coach.tips(limit)); }
  function wireAI() { /* the coach runs on this device; nothing to connect */ }
  function installBanner() {
    if (!OL.pwa || !OL.pwa.canInstall() || OL.get('ol-install-hide', '') === '1') return '';
    return `<div class="install" id="instBan"><span class="logo">${GN}</span><div><b>${__t('Install EduLab OL', 'EduLab OL ස්ථාපනය කරන්න')}</b>${__t('Open it from your home screen and study without the internet.', 'මුල් තිරයෙන් විවෘත කර අන්තර්ජාලය නොමැතිව අධ්‍යයනය කරන්න.', "முகப்புத் திரையிலிருந்து திறந்து இணையம் இல்லாமல் கற்க.")}</div>
      <button type="button" class="btn sm pri" id="instGo">${__t('Install', 'ස්ථාපනය', "நிறுவுக")}</button><button type="button" class="ib" id="instX" aria-label="${__t('Hide', 'සඟවන්න', "மறைக்க")}" style="width:38px;height:38px">✕</button></div>`;
  }
  function wireInstall() {
    const g = $('#instGo'), x = $('#instX');
    if (g) g.onclick = () => OL.pwa.install().then(() => { if (!OL.pwa.canInstall() && $('#instBan')) $('#instBan').remove(); });
    if (x) x.onclick = () => { OL.set('ol-install-hide', '1'); $('#instBan').remove(); };
  }

  /* ---------------- home ---------------- */
  function home() {
    const st = OL.stats(), p = P();
    const goal = +OL.get('ol-goal', '1');
    const h = new Date().getHours();
    const greet = h < 12 ? __t('Good morning', 'සුභ උදෑසනක්', "காலை வணக்கம்") : h < 17 ? __t('Good afternoon', 'සුභ දහවලක්', "மதிய வணக்கம்") : __t('Good evening', 'සුභ සන්ධ්‍යාවක්', "மாலை வணக்கம்");
    const lastOpen = Object.entries(p.viewed).sort((a, b) => b[1] - a[1]).map(e => byId[e[0]]).find(Boolean);
    const cont = lastOpen && !OL.isDone(lastOpen.id) ? lastOpen : (LIST.find(x => !OL.isDone(x.id) && p.best[x.id] === undefined) || LIST.find(x => !OL.isDone(x.id)) || LIST[0]);
    const uDone = cont.u.subs.filter((s, i) => OL.isDone(`u${cont.u.n}-${i + 1}`)).length;
    const me = OL.profile.cur(), first = me ? me.name.trim().split(/\s+/)[0] : '';
    /* today's plan: spaced review, the next lesson, and mixed practice */
    const cueN = cueDueN(), fixN = OL.dueCards().length, mixed = p.mixDay === new Date().toDateString();
    const tItem = (ok, href, t, sub) => `<a class="titem${ok ? ' ok' : ''}" href="${href}"><span class="tck">${ok ? '✓' : ''}</span><span><b>${t}</b><small>${sub}</small></span><span class="tgo">→</span></a>`;
    const todayHTML = `<section class="card mt tplan"><div class="row sb"><div class="h3" style="margin:0">${__t("Today's plan", 'අද සැලසුම', 'இன்றைய திட்டம்')}</div><span class="chip">${__t('about 20 min', 'විනාඩි 20 ක් පමණ', 'சுமார் 20 நிமி.')}</span></div>
      ${tItem(!cueN && !fixN, cueN ? '#today' : '#review/go', __t('1. Remember', '1. මතක් කරන්න', '1. நினைவுகூர்'), cueN || fixN ? __t(`${cueN} cue cards and ${fixN} mistakes are due`, `ඉඟි කාඩ්පත් ${cueN} ක් සහ වැරදි ${fixN} ක් නියමිතයි`, `${cueN} அட்டைகளும் ${fixN} தவறுகளும் உரியவை`) : __t('Nothing due. Well done!', 'නියමිත කිසිවක් නැත. ඉතා හොඳයි!', 'உரியது எதுவுமில்லை. சிறப்பு!'))}
      ${tItem(OL.isDone(cont.id), '#' + cont.id, __t('2. Learn', '2. ඉගෙන ගන්න', '2. கற்க'), `${cont.code} ${esc(cont.s.t)}`)}
      ${tItem(mixed, '#review/daily', __t('3. Mix it up', '3. මිශ්‍ර කරන්න', '3. கலந்து பயிற்சி'), __t('Questions from different sections, like in the exam', 'විභාගයේ මෙන් විවිධ කොටස්වලින් ප්‍රශ්න', 'தேர்வில் போல வெவ்வேறு பகுதிகளிலிருந்து வினாக்கள்'))}
    </section>`;
    let html = installBanner() + termStrip() + `<div class="hello"><div><h1>${greet}${first ? ', ' + esc(first) : ''}!</h1><p>${__t(`Grade ${GN} Mathematics · ${st.done} of ${LIST.length} sections complete`, `${GN} ශ්‍රේණිය ගණිතය · කොටස් ${LIST.length} න් ${st.done} ක් සම්පූර්ණයි`, `தரம் ${GN} கணிதம் · ${LIST.length} பகுதிகளில் ${st.done} நிறைவு`)}</p></div>${weekStrip()}</div>
      <section id="lagoon"></section>
      ${todayHTML}
      <section class="card mt"><div class="row sb"><div class="goal"><div class="gring" style="--p:${Math.min(100, (st.todaySecs / goal) * 100)}"><b>${Math.min(st.todaySecs, goal)}/${goal}</b></div>
        <div><div class="h3">${__t('Today', 'අද', "இன்று")}</div><b>${st.todaySecs >= goal ? __t('Daily goal reached. Well done!', 'දෛනික ඉලක්කය සපුරා ඇත. ඉතා හොඳයි!', "நாளாந்த இலக்கை அடைந்துவிட்டீர்கள். சிறப்பு!") : __t(`Practise ${goal} section${goal > 1 ? 's' : ''} today`, `අද කොටස් ${goal} ක් පුහුණු වන්න`, `இன்று ${goal} பகுதி(கள்) பயிற்சி செய்க`)}</b>
        <div class="sub" style="margin:0">${st.streak ? __t(`${st.streak}-day study streak`, `අඛණ්ඩ අධ්‍යයන දින ${st.streak}`, `தொடர்ந்து ${st.streak} நாள்கள் கற்றல்`) : __t('A short session every day works better than one long one.', 'දිනපතා කෙටි අධ්‍යයනයක් එක් දිගු අධ්‍යයනයකට වඩා ඵලදායී ය.', "ஒரு நீண்ட அமர்வை விட, நாள்தோறும் ஒரு சிறு அமர்வு சிறந்தது.")}</div></div></div></div>
        <div class="row sb" style="margin-top:16px"><div class="h3" style="margin:0">${__t('Suggested for you', 'ඔබට යෝජිත', "உங்களுக்கான பரிந்துரைகள்")}</div><a class="btn sm ghost" href="#progress/plan">${__t('My 3-day plan', 'මගේ දින 3 සැලැස්ම', "எனது 3 நாள் திட்டம்")} →</a></div>${coachBlock(3)}</section>
      <div class="stats mt">
        <div class="stat"><b>${Math.round((st.done / LIST.length) * 100)}%</b><small>${__t('course complete', 'පාඨමාලාව සම්පූර්ණයි', "பாடநெறி நிறைவு")}</small></div>
        <div class="stat"><b>${st.mcount[4]}</b><small>${__t('sections mastered', 'ප්‍රගුණ කළ කොටස්', "தேர்ச்சி பெற்ற பகுதிகள்")}</small></div>
        <div class="stat"><b>${st.tests ? st.avg.toFixed(1) : '–'}</b><small>${__t('average score', 'සාමාන්‍ය ලකුණ', "சராசரிப் புள்ளி")}</small></div>
        <div class="stat"><b>${OL.dueCards().length}</b><small>${__t('cards to review', 'පුනරීක්ෂණයට කාඩ්පත්', "மீட்ட வேண்டிய அட்டைகள்")}</small></div></div>
`;
    page.innerHTML = html + tnote();
    const AR = OL.lagoon.UNIT[GN], begun = p.best[cont.id] !== undefined || p.viewed[cont.id];
    OL.lagoon.mount($('#lagoon'), {
      areas: OL.lagoon.order.maths.map(k => ({ k, units: UG.filter(u => AR[u.n - 1] === k).map(u => { const ids = u.subs.map((x, i) => `u${u.n}-${i + 1}`), nx = ids.find(x => !OL.isDone(x)) || ids[0]; return { n: u.n, t: strip(u.t), done: ids.filter(x => OL.isDone(x)).length, total: ids.length, href: '#' + nx }; }) })),
      next: { k: AR[cont.u.n - 1], href: '#' + cont.id, t: `${cont.code} ${esc(strip(cont.s.t))}`, small: `${begun ? __t('Continue', 'දිගටම කරන්න', "தொடர்க") : __t('Your next lesson', 'ඔබේ ඊළඟ පාඩම', 'உங்கள் அடுத்த பாடம்')} · ${__t('Unit', 'පාඩම', "பாடம்")} ${cont.u.n}`, sub: `<div class="row lg-sub">${mdot(cont.id)}<span>${OL.MNAME()[OL.mastery(cont.id)]} · ${__t(`Unit ${uDone}/${cont.u.subs.length} done`, `පාඩම ${uDone}/${cont.u.subs.length} නිමයි`, `பாடம் ${uDone}/${cont.u.subs.length} நிறைவு`)}</span></div>`, cta: begun ? __t('Continue', 'දිගටම කරන්න', "தொடர்க") : __t('Start', 'අරඹන්න', "தொடங்குக") }
    });
    wireTermStrip();
    document.title = __t(`Grade ${GN} Mathematics – EduLab OL`, `${GN} ශ්‍රේණිය ගණිතය – EduLab OL`);
    wireAI(); wireInstall();
  }

  /* ---------------- topics ---------------- */
  function topics() {
    page.innerHTML = `<h1 class="title">${__t('Topics', 'මාතෘකා', "தலைப்புகள்")}</h1>
      <div class="row sb" style="margin-bottom:12px"><div class="seg" role="group" aria-label="${__t('Grade', 'ශ්‍රේණිය', "தரம்")}">${['10', '11'].map(g => `<button type="button" data-g="${g}" class="${g === String(GN) ? 'on' : ''}">${__t(`Grade ${g}`, `${g} ශ්‍රේණිය`, `தரம் ${g}`)}</button>`).join('')}</div>
        <div class="legend" style="margin:0">${OL.MNAME().map((n, m) => `<span><i class="md m${m}"></i>${n}</span>`).join('')}</div></div>
      <div class="tsearch"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>
        <input type="search" id="tq" placeholder="${__t('Search topics…', 'මාතෘකා සොයන්න…', "தலைப்புகளைத் தேடுக…")}" aria-label="${__t('Search topics', 'මාතෘකා සොයන්න', "தலைப்புகளைத் தேடுக")}"></div><div id="tlist"></div>`;
    page.querySelectorAll('[data-g]').forEach(b => b.onclick = () => setGrade(b.dataset.g));
    const draw = f => {
      f = f.trim().toLowerCase();
      let h = '';
      PARTS.forEach(part => {
        let blk = '';
        UG.filter(u => u.part === part).forEach(u => {
          const subs = u.subs.map((s, i) => ({ s, id: `u${u.n}-${i + 1}`, code: `${u.n}.${i + 1}` })).filter(x => !f || (u.t + ' ' + strip(x.s.t)).toLowerCase().includes(f));
          if (!subs.length) return;
          const dn = u.subs.filter((s, i) => OL.isDone(`u${u.n}-${i + 1}`)).length;
          blk += `<div class="tunit${f ? ' open' : ''}"><button type="button" aria-expanded="${!!f}"><span class="num${dn === u.subs.length ? ' full' : ''}">${u.n}</span><span style="flex:1"><b>${esc(u.t)}</b><small>${__t(`${dn} of ${u.subs.length} complete`, `${u.subs.length} න් ${dn} ක් සම්පූර්ණයි`, `${u.subs.length} இல் ${dn} நிறைவு`)}</small></span>
            <svg class="chev" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></button>
            <div class="tsubs">${subs.map(x => `<a href="#${x.id}">${mdot(x.id)}<span>${x.code} ${esc(x.s.t)}</span>${P().best[x.id] !== undefined ? `<span class="chip ${OL.isDone(x.id) ? 'ok' : 'mid'} sc">${P().best[x.id]}/10</span>` : ''}</a>`).join('')}</div></div>`;
        });
        if (blk) h += `<h2 class="parth">${__t('PART', 'කොටස', "பகுதி")} ${ROMAN[part]}</h2>` + blk;
      });
      $('#tlist').innerHTML = h || `<div class="empty">${__t('No topics match your search.', 'ඔබේ සෙවුමට ගැළපෙන මාතෘකා නැත.', "உங்கள் தேடலுக்குப் பொருந்தும் தலைப்புகள் இல்லை.")}</div>`;
      $('#tlist').querySelectorAll('.tunit>button').forEach(b => b.onclick = () => { const el = b.parentElement; el.classList.toggle('open'); b.setAttribute('aria-expanded', el.classList.contains('open')); });
    };
    $('#tq').addEventListener('input', e => draw(e.target.value));
    draw('');
    document.title = `${L.topics()} – OL ${__t('Maths', 'ගණිතය', "கணிதம்")}`;
  }

  /* ---------------- player, written solutions, explanations ---------------- */
  const playSvg = '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 5v14l12-7z"/></svg>';
  const pauseSvg = '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6 5h4v14H6zM14 5h4v14h-4z"/></svg>';
  const untag = x => String(x).replace(/<(?!\/?(b|i|sup|sub)\b)[^>]+>/g, '');
  const mathHTML = m => (Array.isArray(m) ? m : [m]).map(t => Array.isArray(t) ? `<span class="fr"><span>${untag(t[1])}</span><span>${untag(t[2])}</span></span>` : untag(t)).join('');
  function specP(spec) {
    const d = VIZ[spec.viz], p = Object.assign({}, d.defaults || {}, spec.p || {});
    (d.params || []).forEach(q => { if (p[q.key] === undefined) p[q.key] = q.value; });
    (spec.sliders || []).forEach(q => { if (p[q.key] === undefined) p[q.key] = q.value; });
    return p;
  }
  function figSVG(spec) {
    if (!spec || !VIZ[spec.viz]) return '';
    try {
      const d = VIZ[spec.viz], p = specP(spec), t = spec.t !== undefined ? spec.t : d.caps(p).length - 1;
      return `<svg viewBox="0 0 640 400" role="img" aria-label="${__t('Diagram', 'රූප සටහන', "வரிப்படம்")}">${d.draw(t, p)}</svg>`;
    } catch (e) { console.error(e); return ''; }
  }
  function solSteps(spec) {
    const d = VIZ[spec.viz], p = specP(spec), caps = d.caps(p);
    if (spec.viz === 'steps' && OL.stepper) return OL.stepper.expand(p.lines).map(x => ({ m: x.m, n: x.n, hi: x.hi }));
    if (spec.viz === 'steps') return p.lines.map((l, i) => ({ m: l.m, n: l.n || (i === 0 ? __t('Start from the question: write down the facts or the formula to use.', 'ප්‍රශ්නයෙන් ආරම්භ කරන්න: භාවිත කරන කරුණු හෝ සූත්‍රය ලියන්න.', "வினாவிலிருந்து தொடங்குக: தரப்பட்டவற்றை அல்லது பயன்படுத்த வேண்டிய சூத்திரத்தை எழுதுக.") : ''), hi: l.hi }));
    return caps.map(c => ({ m: '', n: c }));
  }
  function solHTML(spec) {
    const st = solSteps(spec);
    return `<div class="solhead"><b>${__t('WRITTEN SOLUTION', 'ලිඛිත විසඳුම', "எழுத்துமூலத் தீர்வு")}</b><button type="button" class="btn sm solall">${__t('Show all steps', 'සියලු පියවර පෙන්වන්න', "எல்லாப் படிகளையும் காட்டுக")}</button></div>
      <ol class="sol">${st.map((x, i) => `<li data-i="${i}" class="${x.hi ? 'fin' : ''}"><span class="sn">${i + 1}</span><div>${x.m !== '' ? `<div class="sm math">${mathHTML(x.m)}</div>` : ''}${x.n ? `<div class="sx">${x.n}</div>` : ''}</div></li>`).join('')}</ol>`;
  }
  function wireSol(box, pl) {
    let all = false;
    const sync = i => box.querySelectorAll('.sol li').forEach((li, k) => { li.classList.toggle('cur', k === i); li.hidden = !all && k > i; });
    box.querySelector('.solall').onclick = e => { all = !all; e.target.textContent = all ? __t('Hide later steps', 'ඉදිරි පියවර සඟවන්න', "அடுத்த படிகளை மறைக்க") : __t('Show all steps', 'සියලු පියවර පෙන්වන්න', "எல்லாப் படிகளையும் காட்டுக"); sync(box._i || 0); };
    box.querySelectorAll('.sol li').forEach(li => li.addEventListener('click', () => pl.go(+li.dataset.i)));
    return i => { box._i = i; sync(i); };
  }
  const splitWhy = w => String(w || '').split(/(?<=[.;:])\s+(?=[A-Z0-9(√−඀-෿∠△□⇒=])/).map(x => x.trim()).filter(Boolean);
  const whySteps = q => Array.isArray(q.why) ? q.why : splitWhy(q.why);
  function whyHTML(q, ok, ansText) {
    const st = whySteps(q);
    return `<div class="why ${ok === undefined ? 'plain' : ok ? 'ok' : 'no'}">${ok === undefined ? '' : `<b>${ok ? __t('Correct!', 'නිවැරදියි!', "சரி!") : __t('Not quite.', 'එතරම් නිවැරදි නැත.', "சரியில்லை.")}</b> ${__t('Here is how to work it out:', 'විසඳන ආකාරය මෙසේ ය:', "இதனைத் தீர்க்கும் முறை:")}`}
      <div class="whybody">${q.fig ? `<div class="qfig">${figSVG(q.fig)}</div>` : ''}
      <ol class="wsteps">${st.map(x => `<li>${esc(x)}</li>`).join('')}<li class="wans">${__t('Answer', 'පිළිතුර', "விடை")}: <b class="math">${esc(ansText !== undefined ? ansText : q.o[q.a])}</b></li></ol></div></div>`;
  }

  function mountPlayer(host, spec, onEnd, onStep) {
    host.innerHTML = `<div class="svgbox"></div>
      <div class="cap" aria-live="polite"><span class="stepn">1/1</span><span class="ctext"></span></div>
      <div class="ctrl">
        <button class="ib b-restart" aria-label="${__t('Replay from the start', 'මුල සිට නැවත', "தொடக்கத்திலிருந்து மீண்டும்")}"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg></button>
        <button class="ib b-prev" aria-label="${__t('Previous step', 'පෙර පියවර', "முந்திய படி")}"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg></button>
        <button class="ib play b-play"><span class="pi"></span><span class="pt">${__t('Play', 'ධාවනය', "இயக்குக")}</span></button>
        <button class="ib b-next" aria-label="${__t('Next step', 'ඊළඟ පියවර', "அடுத்த படி")}"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></button>
        <div class="pdots"></div>
        <select class="speed" aria-label="${__t('Animation speed', 'සජීවිකරණ වේගය', "அசைவூட்ட வேகம்")}"><option value="0.6">0.6×</option><option value="1">1×</option><option value="1.5">1.5×</option></select>
      </div>
      <div class="sliders" hidden></div>`;
    const q = s => host.querySelector(s);
    let dotsN = -1, ended = false, pl = null;
    pl = new Player(q('.svgbox'), spec, (i, n, cap, playing) => {
      q('.ctext').innerHTML = cap;
      q('.stepn').textContent = `${i + 1}/${n + 1}`;
      q('.pi').innerHTML = playing ? pauseSvg : playSvg;
      q('.pt').textContent = playing ? __t('Pause', 'නවත්වන්න', "நிறுத்துக") : (i >= n ? __t('Replay', 'නැවත', "மீண்டும்") : __t('Play', 'ධාවනය', "இயக்குக"));
      q('.b-prev').disabled = i <= 0 && !playing;
      q('.b-next').disabled = i >= n;
      if (dotsN !== n) {
        dotsN = n;
        q('.pdots').innerHTML = Array.from({ length: n + 1 }, (_, k) => `<button type="button" aria-label="${__t('Go to step', 'පියවරට යන්න', "படிக்குச் செல்க")} ${k + 1}"></button>`).join('');
        q('.pdots').querySelectorAll('button').forEach((b, k) => b.addEventListener('click', () => pl && pl.go(k)));
      }
      q('.pdots').querySelectorAll('button').forEach((b, k) => b.classList.toggle('on', k <= i));
      if (onStep) onStep(i, n);
      if (i >= n && pl && pl.t >= n && !ended) { ended = true; if (onEnd) onEnd(); }
    });
    const sp = OL.get('ol-speed', '1');
    q('.speed').value = sp; pl.speed = +sp;
    q('.b-play').onclick = () => pl.toggle();
    q('.b-next').onclick = () => pl.next();
    q('.b-prev').onclick = () => pl.prev();
    q('.b-restart').onclick = () => pl.restart();
    q('.speed').onchange = e => { pl.speed = +e.target.value; OL.set('ol-speed', e.target.value); };
    const sl = pl.sliders;
    if (sl.length) {
      const box = q('.sliders');
      box.hidden = false;
      box.innerHTML = sl.map(z => `<label>${esc(z.label)}: <output data-o="${z.key}">${pl.p[z.key]}</output>
        <input type="range" min="${z.min}" max="${z.max}" step="${z.step}" value="${pl.p[z.key]}" data-k="${z.key}"></label>`).join('');
      box.querySelectorAll('input').forEach(inp => inp.addEventListener('input', () => { box.querySelector(`[data-o="${inp.dataset.k}"]`).textContent = inp.value; pl.set(inp.dataset.k, +inp.value); }));
    }
    players.push(pl);
    return pl;
  }

  /* ---------------- quiz cards (tests, review, mixed practice) ---------------- */
  // items: [{ q, o, a, why, fig, tag?, key? }]
  function quiz(box, items, opt) {
    const ans = [];
    let cur = 0, hints = 0;
    const N = items.length;
    function show() {
      const q = items[cur];
      box.innerHTML = `<div class="qtop"><div class="bar" role="progressbar" aria-valuemin="0" aria-valuemax="${N}" aria-valuenow="${cur}"><i style="width:${(cur / N) * 100}%"></i></div><span class="qx">${ans.filter(a => a.ok).length} ✓</span></div>
        <div class="qcard in"><div class="qn"><span>${q.tag ? `<span class="chip br">${esc(q.tag)}</span> ` : ''}${__t(`Question ${cur + 1} of ${N}`, `ප්‍රශ්න ${N} න් ${cur + 1}`, `வினா ${cur + 1} / ${N}`)}</span>
          ${whySteps(q).length > 1 ? `<button type="button" class="btn sm ghost" id="qHint">💡 ${__t('Hint', 'ඉඟිය', "குறிப்பு")}</button>` : ''}</div>
          <div class="qq">${esc(q.q)}</div>
          <div class="opts">${q.o.map((o, k) => `<button type="button" class="opt" data-i="${k}"><span class="k">${'ABCD'[k]}</span><span class="math">${esc(o)}</span></button>`).join('')}</div>
          <div id="qHintBox"></div><div id="qWhy"></div></div>`;
      box.querySelectorAll('.opt').forEach(b => b.addEventListener('click', () => choose(+b.dataset.i)));
      const hb = $('#qHint');
      if (hb) hb.onclick = () => { hints++; hb.remove(); $('#qHintBox').innerHTML = `<div class="hint"><b>${__t('Hint', 'ඉඟිය', "குறிப்பு")}:</b> ${esc(whySteps(q)[0])}</div>`; };
    }
    function choose(k) {
      if (ans.length > cur) return;
      const q = items[cur], ok = k === q.a;
      ans.push({ k, ok });
      box.querySelectorAll('.opt').forEach((x, j) => { x.disabled = true; if (j === q.a) x.classList.add('right'); else if (j === k) x.classList.add('wrong'); });
      box.querySelector('.qx').textContent = ans.filter(a => a.ok).length + ' ✓';
      box.querySelector('.qtop .bar i').style.width = ((cur + 1) / N) * 100 + '%';
      if (opt.onAnswer) opt.onAnswer(q, ok);
      const last = cur === N - 1;
      $('#qHintBox').innerHTML = '';
      $('#qWhy').innerHTML = `${whyHTML(q, ok)}<div class="qnext"><button type="button" class="btn pri" id="qNext">${last ? __t('See my score', 'මගේ ලකුණ බලන්න', "எனது புள்ளியைப் பார்க்க") : __t('Next question', 'ඊළඟ ප්‍රශ්නය', "அடுத்த வினா")} →</button></div>`;
      const nb = $('#qNext');
      nb.onclick = () => { if (last) finish(); else { cur++; show(); if (box.getBoundingClientRect().top < 120) box.scrollIntoView({ block: 'start', behavior: motionOK() ? 'smooth' : 'auto' }); } };
      nb.focus({ preventScroll: true });
      $('#qWhy').scrollIntoView({ block: 'nearest', behavior: motionOK() ? 'smooth' : 'auto' });
    }
    function finish() {
      const score = ans.filter(a => a.ok).length;
      const res = opt.onFinish ? opt.onFinish(score, ans, hints) || {} : {};
      const pct = (score / N) * 100, pass = score / N >= PASS / 10;
      box.innerHTML = `<div class="qcard in"><div class="result"><div class="sring" style="--p:${pct};--c:${pass ? 'var(--green)' : score / N >= .4 ? 'var(--amber)' : 'var(--red)'}"><div><b>${score}</b><span>/ ${N}</span></div></div>
        <div style="flex:1;min-width:220px"><div class="h3">${opt.title || __t('Result', 'ප්‍රතිඵලය', "பெறுபேறு")}</div><div class="qq" style="margin:4px 0 6px">${res.msg || ''}</div>${res.sub ? `<div class="sub">${res.sub}</div>` : ''}</div></div>
        <div class="qnext" style="justify-content:flex-start">${res.buttons || ''}<button type="button" class="btn" id="qRev">${__t('Review answers', 'පිළිතුරු සමාලෝචනය', "விடைகளை மீளாய்வு செய்க")}</button></div>
        <ol class="review" id="qReview" hidden>${items.map((q, k) => `<li class="${ans[k].ok ? 'ok' : 'no'}"><div>${q.tag ? `<span class="chip br">${esc(q.tag)}</span> ` : ''}${esc(q.q)}</div>
          <div class="ra">${ans[k].ok ? '✓' : __t('✗ Your answer: ', '✗ ඔබේ පිළිතුර: ', "✗ உங்கள் விடை:") + esc(q.o[ans[k].k]) + ' ·'} ${__t('Correct', 'නිවැරදි', "சரியான விடை")}: <b class="math">${esc(q.o[q.a])}</b></div>${whyHTML(q)}</li>`).join('')}</ol></div>`;
      $('#qRev').onclick = () => { const r = $('#qReview'); r.hidden = !r.hidden; };
      if (res.wire) res.wire();
      if (pass && motionOK()) confetti();
      box.scrollIntoView({ block: 'start', behavior: motionOK() ? 'smooth' : 'auto' });
    }
    show();
  }
  function confetti() {
    const c = document.createElement('div'); c.className = 'confetti'; c.setAttribute('aria-hidden', 'true');
    const cols = ['#0F5E6B', '#F2A93B', '#1C9461', '#2F6FDE', '#C8432A', '#7A4FD8'];
    c.innerHTML = Array.from({ length: 70 }, (_, i) => `<i style="left:${Math.random() * 100}%;background:${cols[i % 6]};animation-delay:${Math.random() * .5}s;animation-duration:${1.2 + Math.random() * .9}s"></i>`).join('');
    document.body.appendChild(c); setTimeout(() => c.remove(), 2600);
  }
  // shuffle the options of a saved card so the position is not memorised
  function shuffled(c) {
    const ord = c.o.map((_, i) => i).sort(() => Math.random() - .5);
    return { q: c.q, o: ord.map(i => c.o[i]), a: ord.indexOf(c.a), why: c.why, fig: c.fig, key: c.key, sid: c.id, tag: byId[c.id] ? byId[c.id].code : '' };
  }

  /* ---------------- lesson: Learn · Examples · Practice ---------------- */
  const LVC = ['easy', 'easy', 'medium', 'medium', 'hard', 'hard', 'hard'];
  let mainPlayer = null, exPlayer = null;
  OL.mq = { make: (id, seed) => makeQuestions(id, seed, QBG), why: whyHTML, player: mountPlayer };   // used by the learning cards (ui/cardset.js)
  function lesson(item, tab) {
    const { u, s, code } = item;
    const idx = LIST.indexOf(item), prev = LIST[idx - 1], next = LIST[idx + 1];
    const exs = EXG[item.id] ? EXG[item.id]() : [];
    const p = P();
    const m3 = OL.sci && OL.sci.three ? OL.sci.three.mathsModel(GN, item.id) : null;   // interactive 3D solid for volume and surface-area lessons
    const TABS = [['learn', __t('Learn', 'ඉගෙනීම', "கற்றல்")]].concat([['3d', '3D']]).concat([['examples', __t('Examples', 'උදාහරණ', "உதாரணங்கள்")], ['practice', __t('Practice', 'පුහුණුව', "பயிற்சி")]]);
    if (!TABS.some(t => t[0] === tab)) tab = 'learn';
    const badge = () => { const b = p.best[item.id], m = OL.mastery(item.id); return `<span class="chip ${m >= 3 ? 'ok' : m === 2 ? 'mid' : ''}" id="lbadge">${mdot(item.id)} ${OL.MNAME()[m]}${b !== undefined ? ` · ${__t('best', 'හොඳම', "உயர்ந்த")} ${b}/10` : ''}</span>`; };
    page.innerHTML = `<article>
      <div class="crumb"><a href="#topics">${L.topics()}</a><span>›</span><a href="#u${u.n}-1">${__t('Unit', 'පාඩම', "பாடம்")} ${u.n} · ${esc(u.t)}</a></div>
      <div class="lhead"><h1><span>${code}</span> ${esc(s.t)}</h1>${badge()}</div>
      <div class="ltabs"><div class="seg" role="tablist" data-swipe>${TABS.map(([k, t], i) => `<button type="button" role="tab" data-tab="${k}"><i>${i + 1}</i>${t}</button>`).join('')}</div></div>
      <section class="panel" data-p="learn" hidden><div class="cols two"><div class="left"><div class="explain">${s.b.map(x => `<p>${x}</p>`).join('')}
          <div class="key math"><b>${__t('KEY', 'මූලික කරුණ', "முக்கிய விதி")}</b><span>${s.k}</span></div>
          ${morePts(item.id)}
          ${OL.mistakes ? OL.mistakes.maths(GN, item.id) : ''}
          ${OL.cardset.link(OL.cardset.qid(item))}</div></div>
        <div class="right"><section class="stage" id="mainStage" aria-label="${__t('Animation', 'සජීවිකරණය', "அசைவூட்டம்")}"></section></div></div>
        <div class="flow"><button type="button" class="btn pri" data-goto="${exs.length ? 'examples' : 'practice'}">${exs.length ? __t('Next: worked examples', 'ඊළඟට: විසඳූ උදාහරණ', "அடுத்து: செய்து காட்டப்பட்ட உதாரணங்கள்") : __t('Next: practice', 'ඊළඟට: පුහුණුව', "அடுத்து: பயிற்சி")} →</button></div></section>
      <section class="panel" data-p="3d" hidden><div id="m3d"></div></section>
      <section class="panel" data-p="examples" hidden>${exs.length ? `<div class="card">
        <div class="row sb"><div><div class="h3">${__t('Worked examples · easy to hard', 'විසඳූ උදාහරණ · පහසු සිට අපහසු දක්වා', "செய்து காட்டப்பட்ட உதாரணங்கள் · இலகுவானதிலிருந்து கடினமானது வரை")}</div><div class="sub" style="margin:0">${__t('Go through each solution one step at a time. Easy examples are fully worked, medium ones ask you to think first, and hard ones leave the last step for you.', 'සෑම විසඳුමක්ම එක් පියවරක් බැගින් බලන්න. පහසු උදාහරණ සම්පූර්ණයෙන් විසඳා ඇත; මධ්‍යම ඒවා පළමුව සිතීමට ඉල්ලයි; අපහසු ඒවායේ අවසාන පියවර ඔබට ඉතිරි කරයි.', 'ஒவ்வொரு தீர்வையும் ஒரு படி ஒரு படியாகப் பாருங்கள். எளிய உதாரணங்கள் முழுமையாகத் தீர்க்கப்பட்டவை; நடுத்தரமானவை முதலில் சிந்திக்கக் கேட்கும்; கடினமானவை கடைசிப் படியை உங்களுக்கு விடும்.')}</div></div><span class="chip br" id="exCount"></span></div>
        <div class="extabs" role="tablist">${exs.map((e, k) => `<button type="button" role="tab" class="extab lv-${LVC[k]}" data-k="${k}"><b>${__t('Example', 'උදාහරණය', "உதாரணம்")} ${k + 1}</b><span>${e.lv}</span></button>`).join('')}</div>
        <div class="exq" id="exQ"></div>
        <div class="exwrap"><section class="stage" id="exStage" aria-label="${__t('Worked example animation', 'විසඳූ උදාහරණ සජීවිකරණය', "உதாரண அசைவூட்டம்")}"></section>
        <section class="solbox" id="exSol" aria-label="${__t('Written solution', 'ලිඛිත විසඳුම', "எழுத்துமூலத் தீர்வு")}"></section></div>
        <div class="exnav"><button type="button" class="btn" id="exPrev">← ${__t('Easier', 'පහසු', "இலகுவானது")}</button><button type="button" class="btn" id="exNext">${__t('Harder', 'අපහසු', "கடினமானது")} →</button></div></div>
        <div class="flow"><button type="button" class="btn pri" data-goto="practice">${__t('Next: practice questions', 'ඊළඟට: පුහුණු ප්‍රශ්න', "அடுத்து: பயிற்சி வினாக்கள்")} →</button></div>` : ''}</section>
      <section class="panel" data-p="practice" hidden><div class="row sb"><div><div class="h3">${__t('Test yourself · 10 questions', 'ඔබම පරීක්ෂා කරන්න · ප්‍රශ්න 10', "உங்களை நீங்களே பரீட்சித்துப் பாருங்கள் · 10 வினாக்கள்")}</div>
          <div class="sub" style="margin:0">${__t('Every answer is explained step by step. Wrong answers are saved for review. Score 7 or more to complete this section.', 'සෑම පිළිතුරක්ම පියවරෙන් පියවර පැහැදිලි කෙරේ. වැරදි පිළිතුරු පුනරීක්ෂණයට සුරැකේ. මෙම කොටස සම්පූර්ණ කිරීමට ලකුණු 7 ක් හෝ වැඩියෙන් ලබා ගන්න.', "ஒவ்வொரு விடையும் படிப்படியாக விளக்கப்படும். தவறான விடைகள் மீட்டலுக்காகச் சேமிக்கப்படும். இப்பகுதியை நிறைவுசெய்ய 7 அல்லது அதற்கு மேற்பட்ட புள்ளிகள் பெறுக.")}</div></div></div>
        <div id="check"></div></section>
      <div class="lnav">${prev ? `<a href="#${prev.id}"><small>← ${__t('Previous', 'පෙර', "முந்தியது")}</small>${prev.code} ${esc(prev.s.t)}</a>` : '<span></span>'}
        ${next ? `<a class="nx" href="#${next.id}"><small>${__t('Next', 'ඊළඟ', "அடுத்தது")} →</small>${next.code} ${esc(next.s.t)}</a>` : ''}</div>
      ${tnote()}</article>`;
    document.title = `${code} ${strip(s.t)} – ${__t(`Grade ${GN} Maths`, `${GN} ශ්‍රේණිය ගණිතය`, `தரம் ${GN} கணிதம்`)}`;
    p.viewed[item.id] = Date.now(); OL.touch(); OL.save();

    const opened = {};
    const tabState = () => {
      const exSeen = Object.keys(p.examples[item.id] || {}).length;
      page.querySelectorAll('[data-tab]').forEach(b => {
        b.classList.toggle('ok', (b.dataset.tab === 'examples' && exs.length && exSeen >= exs.length) || (b.dataset.tab === 'practice' && OL.isDone(item.id)));
      });
    };
    function openTab(k, scroll) {
      page.querySelectorAll('[data-tab]').forEach(b => { const on = b.dataset.tab === k; b.classList.toggle('on', on); b.setAttribute('aria-selected', on); });
      page.querySelectorAll('.panel').forEach(pn => { pn.hidden = pn.dataset.p !== k; });
      if (mainPlayer && k !== 'learn' && mainPlayer.playing) mainPlayer.toggle();
      if (exPlayer && k !== 'examples' && exPlayer.playing) exPlayer.toggle();
      history.replaceState(null, '', `#${item.id}${k === 'learn' ? '' : '/' + k}`);
      if (!opened[k]) {
        opened[k] = 1;
        if (k === 'learn') { mainPlayer = mountPlayer($('#mainStage'), s.v); if (OL.play) OL.play.maths($('#mainStage'), `m${GN}:${item.id}`, s.v, LIST.filter(x => x.u === u && x !== item).map(x => x.s.v), () => { if (mainPlayer.playing) mainPlayer.toggle(); }); }
        if (k === 'examples' && exs.length) examples();
        if (k === 'practice') test(item);
        if (k === '3d') OL.cardset.model($('#m3d'), OL.cardset.get(OL.cardset.qid(item)));
      }
      tabState();
      if (scroll) { const t = page.querySelector('.ltabs'); const y = t.getBoundingClientRect().top + window.scrollY - 70; if (window.scrollY > y) window.scrollTo({ top: y, behavior: motionOK() ? 'smooth' : 'auto' }); }
    }
    function examples() {
      const seen = () => Object.keys(p.examples[item.id] || {}).length;
      const showCount = () => { $('#exCount').textContent = `${seen()}/${exs.length} ${__t('watched', 'නැරඹුවා', "பார்க்கப்பட்டது")}`; };
      let cur = 0;
      const openEx = k => {
        cur = k;
        if (exPlayer) { exPlayer.destroy(); players = players.filter(x => x !== exPlayer); }
        page.querySelectorAll('.extab').forEach((b, j) => { b.classList.toggle('on', j === k); b.setAttribute('aria-selected', j === k); b.classList.toggle('seen', !!(p.examples[item.id] || {})[j]); });
        $('#exQ').innerHTML = `<span class="lvtag lv-${LVC[k]}">${exs[k].lv}</span> ${esc(exs[k].q)}`;
        $('#exSol').innerHTML = solHTML(exs[k].v);
        let onStep = null;
        const watched = () => {
          p.examples[item.id] = p.examples[item.id] || {}; p.examples[item.id][k] = 1; OL.touch(); OL.save();
          showCount(); page.querySelectorAll('.extab')[k].classList.add('seen'); tabState();
        };
        if (exs[k].v.viz === 'steps' && OL.stepper) {
          /* worked solutions: one explained step at a time */
          const sp = specP(exs[k].v);
          $('#exSol').hidden = true; $('#exStage').classList.add('stpstage');
          exPlayer = OL.stepper.mount($('#exStage'), sp.lines, { lvKey: LVC[k], fig: sp.fig, mathHTML, figSVG, motionOK, onEnd: watched, onStep: (i, n) => onStep && onStep(i, n), onDone: () => { if (k < exs.length - 1) openEx(k + 1); } });
          const tp = $('#exQ').getBoundingClientRect().top; if (tp < 70) window.scrollTo({ top: window.scrollY + tp - 130, behavior: motionOK() ? 'smooth' : 'auto' });
        } else { $('#exSol').hidden = false; $('#exStage').classList.remove('stpstage'); exPlayer = mountPlayer($('#exStage'), exs[k].v, watched, (i, n) => onStep && onStep(i, n)); }
        onStep = wireSol($('#exSol'), exPlayer); onStep(0);
        $('#exPrev').disabled = k === 0; $('#exNext').disabled = k === exs.length - 1;
      };
      page.querySelectorAll('.extab').forEach(b => b.addEventListener('click', () => openEx(+b.dataset.k)));
      $('#exPrev').onclick = () => cur > 0 && openEx(cur - 1);
      $('#exNext').onclick = () => cur < exs.length - 1 && openEx(cur + 1);
      showCount(); openEx(0);
    }
    function test(it) {
      if (!seeds[it.id]) seeds[it.id] = Math.floor(Math.random() * 1e9);
      const qs = makeQuestions(it.id, seeds[it.id], QBG);
      quiz($('#check'), qs, {
        title: __t('Test result', 'පරීක්ෂණ ප්‍රතිඵලය', "பரீட்சைப் பெறுபேறு"),
        onAnswer: (q, ok) => { OL.logAnswer(it.id, ok, 't'); if (!ok) OL.addCard(it.id, q); OL.save(); },
        onFinish: (score, ans, hints) => {
          const prevBest = OL.recordTest(it.id, score, hints);
          if (OL.fx && (score === 10 || (score >= PASS && (prevBest === undefined || prevBest < PASS)))) setTimeout(OL.fx.confetti, 250);
          ring(); buildSide(it.id, $('#search').value); buildTabbar(it.id);
          $('#lbadge').outerHTML = badge(); tabState();
          const wrong = ans.filter(a => !a.ok).length;
          const msg = score === 10 ? __t('Perfect score!', 'පූර්ණ ලකුණු!', "முழுப் புள்ளிகள்!") : score >= PASS ? __t('Well done. This section is complete.', 'ඉතා හොඳයි. මෙම කොටස සම්පූර්ණයි.', "சிறப்பு. இப்பகுதி நிறைவுற்றது.") : score >= 4 ? __t('Good try. Watch the worked examples again, then try a new set.', 'හොඳ උත්සාහයක්. විසඳූ උදාහරණ නැවත බලා, නව ප්‍රශ්න කට්ටලයක් උත්සාහ කරන්න.', "நல்ல முயற்சி. உதாரணங்களை மீண்டும் பார்த்து, புதிய வினாத் தொகுதியை முயல்க.") : __t('Go back over the explanation and the examples, then try again.', 'පැහැදිලි කිරීම සහ උදාහරණ නැවත බලා, නැවත උත්සාහ කරන්න.', "விளக்கத்தையும் உதாரணங்களையும் மீண்டும் பார்த்து, மறுபடி முயல்க.");
          const sub = `${__t('Best score', 'හොඳම ලකුණ', "உயர்ந்த புள்ளி")}: <b>${P().best[it.id]}/10</b>${prevBest !== undefined && score > prevBest ? __t(' · new best!', ' · නව හොඳම!', " · புதிய உயர்ந்த புள்ளி!") : ''}${wrong ? ' · ' + __t(`${wrong} question${wrong > 1 ? 's' : ''} saved for review`, `ප්‍රශ්න ${wrong} ක් පුනරීක්ෂණයට සුරැකිණි`, `${wrong} வினா(க்கள்) மீட்டலுக்காகச் சேமிக்கப்பட்டன`) : ''}`;
          return {
            msg, sub,
            buttons: `<button type="button" class="btn pri" id="tNew">${__t('New questions', 'නව ප්‍රශ්න', "புதிய வினாக்கள்")}</button>${score < PASS && exs.length ? `<button type="button" class="btn" data-goto2="examples">${__t('Watch examples', 'උදාහරණ බලන්න', "உதாரணங்களைப் பார்க்க")}</button>` : next ? `<a class="btn" href="#${next.id}">${__t('Next section', 'ඊළඟ කොටස', "அடுத்த பகுதி")} →</a>` : ''}`,
            wire: () => {
              $('#tNew').onclick = () => { seeds[it.id] = Math.floor(Math.random() * 1e9); test(it); };
              const g = page.querySelector('[data-goto2]'); if (g) g.onclick = () => openTab('examples', true);
            }
          };
        }
      });
    }
    page.querySelectorAll('[data-tab]').forEach(b => b.addEventListener('click', () => openTab(b.dataset.tab, true)));
    page.querySelectorAll('[data-goto]').forEach(b => b.addEventListener('click', () => openTab(b.dataset.goto, true)));
    openTab(tab, false);
  }

  /* ---------------- cue cards (key rules) ---------------- */
  function cueSession(mode) {
    mode = mode || 'auto';
    const deck = mode.startsWith('one-') ? (byId[mode.slice(4)] ? [byId[mode.slice(4)]] : []) : OL.coach.cueDeck(mode.replace('unit-', 'unit:'), mode === 'all' ? 30 : 12);
    const backTo = `<a href="#cards">${L.cards()}</a><span>›</span><span>${__t('Cue cards', 'ඉඟි කාඩ්පත්', "நினைவூட்டல் அட்டைகள்")}</span>`;
    if (!deck.length) {
      page.innerHTML = `<div class="crumb">${backTo}</div><h1 class="title">${__t('Cue cards', 'ඉඟි කාඩ්පත්', "நினைவூட்டல் அட்டைகள்")}</h1>
        <div class="card empty">${__t('No cards to revise right now. Open a few sections first, or choose “All studied”.', 'දැනට පුනරීක්ෂණයට කාඩ්පත් නැත. පළමුව කොටස් කිහිපයක් විවෘත කරන්න, නැතහොත් “අධ්‍යයනය කළ සියල්ල” තෝරන්න.', "தற்போது மீட்ட வேண்டிய அட்டைகள் இல்லை. முதலில் சில பகுதிகளைத் திறக்க, அல்லது “கற்ற அனைத்தும்” என்பதைத் தெரிவுசெய்க.")}</div>`;
      return;
    }
    let i = 0, flipped = false;
    const tally = [0, 0, 0, 0];
    const NAMES = () => [__t('Again', 'නැවත', "மீண்டும்"), __t('Hard', 'අපහසු', "கடினம்"), __t('Good', 'හොඳයි', "நன்று"), __t('Easy', 'පහසුයි', "இலகு")];
    const nextGap = (id, r) => {
      const c = OL.st.P.cue[id] || { step: 0 };
      if (r === 0) return __t('10 min', 'මිනි. 10', "10 நிமி.");
      const step = r === 1 ? Math.max(1, c.step) : Math.min(OL.CUE_STEPS.length - 1, Math.max(r === 3 ? 3 : 2, c.step + (r === 3 ? 2 : 1)));
      const d = OL.CUE_STEPS[step];
      return __t(`${d} day${d > 1 ? 's' : ''}`, `දින ${d}`, `${d} நாள்`);
    };
    function show() {
      cueKeys = null;
      page.innerHTML = `<div class="crumb">${backTo}</div><div id="deckHost"></div>`;
      const cards = deck.map(x => {
        const m = OL.coach.model(x.id), first = String(x.s.b[0] || '');
        return {
          x,
          front: `<div class="row sb"><span class="chip br">${x.code}</span><span class="chip">${__t('Mastery', 'ප්‍රගුණතාව', "தேர்ச்சி")} ${Math.round(m.p * 100)}%</span></div>
            <div class="cue-u">${__t('Unit', 'පාඩම', "பாடம்")} ${x.u.n} · ${esc(x.u.t)}</div><h2>${esc(x.s.t)}</h2>
            <p class="cue-p">${__t('What is the key rule or formula? Say it aloud or write it down, then turn the card.', 'මූලික රීතිය හෝ සූත්‍රය කුමක්ද? එය හඬ නගා කියන්න හෝ ලියන්න, ඉන්පසු කාඩ්පත පෙරළන්න.', "முக்கிய விதி அல்லது சூத்திரம் என்ன? அதனை உரக்கச் சொல்லுங்கள் அல்லது எழுதுங்கள்; பின்னர் அட்டையைத் திருப்புக.")}</p>
            <p class="dk-tap">${__t('Tap the card to turn it over', 'පෙරළීමට කාඩ්පත තට්ටු කරන්න', 'திருப்ப அட்டையைத் தட்டுக')}</p>`,
          back: `<span class="chip br">${x.code} · ${esc(x.s.t)}</span>
            <div class="key math"><b>${__t('KEY', 'මූලික කරුණ', "முக்கிய விதி")}</b><span>${x.s.k}</span></div>
            <p class="cue-p">${first}</p>
            <a class="btn sm ghost" href="#${x.id}">${__t('Open the lesson', 'පාඩම විවෘත කරන්න', "பாடத்தைத் திறக்க")} →</a>`
        };
      });
      OL.deck.mount($('#deckHost'), {
        cards, goodIndex: 2, motionOK,
        rates: NAMES().map((label, r) => ({ label, cls: 'r' + r, sub: c => nextGap(c.x.id, r) })),
        onRate: (c, r) => { tally[r]++; OL.rateCue(c.x.id, r); },
        onDone: done,
        text: {
          show: __t('Show answer', 'පිළිතුර පෙන්වන්න', "விடையைக் காட்டுக"),
          ask: __t('How well did you remember it?', 'ඔබට එය කොතරම් හොඳින් මතක තිබුණාද?', "இதனை எவ்வளவு நன்றாக நினைவுகூர்ந்தீர்கள்?"),
          hint: __t('Swipe right if you knew it, left to see it again soon.', 'දැන සිටියා නම් දකුණට, ඉක්මනින් නැවත බැලීමට වමට ස්වයිප් කරන්න.', 'தெரிந்திருந்தால் வலப்புறம், விரைவில் மீண்டும் பார்க்க இடப்புறம் தள்ளுங்கள்.'),
          again: __t('Again', 'නැවත', "மீண்டும்"), knew: __t('Knew it', 'දැන සිටියා', 'தெரிந்தது')
        }
      });
    }
    function done() {
      cueKeys = null;
      buildTabbar('cards'); buildSide('cards', $('#search').value); ring();
      const good = tally[2] + tally[3], tot = tally.reduce((a, b) => a + b, 0);
      page.innerHTML = `<div class="crumb">${backTo}</div><div class="card mt"><div class="result"><div class="sring" style="--p:${tot ? (good / tot) * 100 : 0};--c:var(--green)"><div><b>${good}</b><span>/ ${tot}</span></div></div>
        <div style="flex:1;min-width:220px"><div class="h3">${__t('Cue cards done', 'ඉඟි කාඩ්පත් අවසන්', "நினைவூட்டல் அட்டைகள் நிறைவு")}</div>
        <div class="qq" style="margin:4px 0 6px">${__t('Your ratings were saved to your progress. Cards you found hard come back sooner.', 'ඔබේ ශ්‍රේණිගත කිරීම් ප්‍රගතියට සුරැකිණි. අපහසු කාඩ්පත් ඉක්මනින් නැවත පැමිණේ.', "உங்கள் மதிப்பீடுகள் முன்னேற்றத்தில் சேமிக்கப்பட்டன. கடினமாக இருந்த அட்டைகள் விரைவில் மீண்டும் வரும்.")}</div>
        <div class="legend">${NAMES().map((n, r) => `<span><i class="md m${[2, 2, 3, 4][r]}"></i>${n} <b>${tally[r]}</b></span>`).join('')}</div></div></div>
        <div class="qnext" style="justify-content:flex-start"><a class="btn pri" href="#cards">${__t('More cue cards', 'තවත් ඉඟි කාඩ්පත්', 'மேலும் நினைவூட்டல் அட்டைகள்')}</a><a class="btn" href="#progress">${__t('See my progress', 'මගේ ප්‍රගතිය බලන්න', "எனது முன்னேற்றத்தைப் பார்க்க")}</a></div></div>`;
    }
    show();
    document.title = `${__t('Cue cards', 'ඉඟි කාඩ්පත්', "நினைவூட்டல் அட்டைகள்")} – OL`;
  }

  /* ---------------- term time, year plan and weekly timetable ---------------- */
  const TM = () => OL.terms;
  const LOC = () => (LANG === 'si' ? 'si-LK' : LANG === 'ta' ? 'ta-LK' : 'en-GB');
  const fmtD = (d, y) => d.toLocaleDateString(LOC(), y ? { day: 'numeric', month: 'short', year: 'numeric' } : { day: 'numeric', month: 'short' });
  const termName = t => [__t('First term', 'පළමු වාරය', 'முதலாம் தவணை'), __t('Second term', 'දෙවන වාරය', 'இரண்டாம் தவணை'), __t('Third term', 'තෙවන වාරය', 'மூன்றாம் தவணை')][t - 1];
  const examYearNow = () => { const me = OL.profile.cur(); return me && me.examYear ? +me.examYear : TM().defaultExamYear(String(GN)); };
  const estNote = () => `<span class="chip">${__t('estimated', 'ඇස්තමේන්තුගත', 'மதிப்பீடு')}</span>`;
  function termLine(n) {
    if (n.kind === 'term') return __t(`${termName(n.T.t)} · ${n.left} school day${n.left === 1 ? '' : 's'} left`, `${termName(n.T.t)} · පාසල් දින ${n.left} ක් ඉතිරියි`, `${termName(n.T.t)} · ${n.left} பாடசாலை நாட்கள் உள்ளன`);
    if (n.kind === 'break') return __t(`Mid-term holidays · school again on ${fmtD(n.back)}`, `වාර මැද නිවාඩුව · ${fmtD(n.back)} නැවත පාසල්`, `தவணை இடை விடுமுறை · ${fmtD(n.back)} மீண்டும் பாடசாலை`);
    return n.next ? __t(`School holidays · ${termName(n.next.t)} starts ${fmtD(n.next.a)} (${n.daysTo} days)`, `පාසල් නිවාඩුව · ${termName(n.next.t)} ${fmtD(n.next.a)} ආරම්භ වේ (දින ${n.daysTo})`, `பாடசாலை விடுமுறை · ${termName(n.next.t)} ${fmtD(n.next.a)} தொடங்கும் (${n.daysTo} நாட்கள்)`) : '';
  }
  function examLine() {
    const ey = examYearNow(), a = TM().examStart(ey), dd = TM().days(TM().today(), a);
    if (dd < -12) return '';
    if (dd <= 0) return __t(`O/L ${ey} is on now. Good luck!`, `${ey} සා/පෙළ විභාගය දැන් පැවැත්වේ. සුභ පැතුම්!`, `${ey} சா/த பரீட்சை இப்போது நடைபெறுகிறது. வாழ்த்துகள்!`);
    return __t(`O/L ${ey} in ${dd} days`, `${ey} සා/පෙළට දින ${dd}`, `${ey} சா/த பரீட்சைக்கு ${dd} நாட்கள்`);
  }
  function termStrip() {
    const n = TM().now(), e = examLine();
    return `<a class="termstrip" href="#plan">${icon('plan', 18)}<span>${termLine(n)}${e ? `<b>${e}</b>` : ''}</span><span class="go">›</span></a>`;
  }
  function wireTermStrip() { /* the strip is a plain link to the planner */ }

  /* the other grade's progress lives under its own key */
  function bestOf(grade) {
    if (String(grade) === String(GN)) return P().best;
    try { const d = JSON.parse(localStorage.getItem((grade === '11' ? 'g11maths-v1' : 'g10maths-v2') + (window.UK || '')) || 'null'); return (d && d.best) || {}; } catch (e) { return {}; }
  }
  function unitState(u, best, a, b) {
    const n = u.subs.filter((s, i) => (best[`u${u.n}-${i + 1}`] || 0) >= OL.PASS).length, t = TM().today();
    const started = u.subs.some((s, i) => best[`u${u.n}-${i + 1}`] !== undefined);
    if (n === u.subs.length) return ['done', __t('Done', 'අවසන්', 'முடிந்தது'), n];
    if (b < t) return ['behind', __t('Not done here yet', 'මෙහි තවම නැත', 'இங்கு இன்னும் இல்லை'), n];
    if (a <= t) return ['now', __t('Now', 'දැන්', 'இப்போது'), n];
    return [started ? 'started' : 'later', started ? __t('Started', 'ආරම්භ කළා', 'தொடங்கியது') : __t('Later', 'පසුව', 'பின்னர்'), n];
  }

  /* timetable settings for this student */
  const TTK = () => 'ol-tt' + (window.UK || '');
  const ttGet = () => { try { return Object.assign({ days: [1, 2, 3, 4, 6, 0], time: '18:30', mins: 45, wk2: true }, JSON.parse(OL.get(TTK(), '{}'))); } catch (e) { return { days: [1, 2, 3, 4, 6, 0], time: '18:30', mins: 45, wk2: true }; } };
  const WD = () => LANG === 'si' ? ['ඉරිදා', 'සඳුදා', 'අඟහරුවාදා', 'බදාදා', 'බ්‍රහස්පතින්දා', 'සිකුරාදා', 'සෙනසුරාදා'] : LANG === 'ta' ? ['ஞாயிறு', 'திங்கள்', 'செவ்வாய்', 'புதன்', 'வியாழன்', 'வெள்ளி', 'சனி'] : ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const WDS = () => LANG === 'si' ? ['ඉ', 'ස', 'අ', 'බ', 'බ්‍ර', 'සි', 'සෙ'] : LANG === 'ta' ? ['ஞா', 'தி', 'செ', 'பு', 'வி', 'வெ', 'ச'] : ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const ORDER = [1, 2, 3, 4, 5, 6, 0];
  const addMin = (hm, m) => { const [h, mm] = hm.split(':').map(Number), t = h * 60 + mm + m; return `${String(Math.floor(t / 60) % 24).padStart(2, '0')}:${String(t % 60).padStart(2, '0')}`; };

  /* sections to learn next: behind first, then what the year plan says now, then the rest in order */
  function learnQueue() {
    const ey = examYearNow(), yp = TM().yearPlan(UG, String(GN), ey), t = TM().today(), soon = TM().addDays(t, 14);
    const rank = u => { const p = yp.plan.find(x => x.u === u); return !p ? 3 : p.b < t ? 0 : p.a <= soon ? 1 : 2; };
    return LIST.filter(x => !OL.isDone(x.id)).map((x, k) => ({ x, r: rank(x.u), k })).sort((a, b) => a.r - b.r || a.k - b.k).map(o => o.x);
  }
  function buildWeek(tt) {
    const q = learnQueue(), out = [];
    const days = ORDER.filter(d => tt.days.includes(d));
    const lastWeekday = [...days].reverse().find(d => d >= 1 && d <= 5);
    days.forEach(d => {
      const ses = [], weekend = d === 0 || d === 6;
      if (d === lastWeekday && days.length > 2) ses.push({ k: 'rev', what: __t('Review saved mistakes, then mixed practice', 'සුරැකි වැරදි පුනරීක්ෂණය, පසුව මිශ්‍ර පුහුණුව', 'சேமித்த தவறுகளை மீட்டல், பின்னர் கலப்புப் பயிற்சி'), href: '#review' });
      else { const x = q.shift(); ses.push(x ? { k: 'learn', what: `${x.code} ${strip(x.s.t)}`, sub: __t('Learn, watch the examples, take the test', 'ඉගෙන ගන්න, උදාහරණ බලන්න, පරීක්ෂණය කරන්න', 'கற்க, உதாரணங்களைப் பார்க்க, சோதனை செய்க'), href: '#' + x.id } : { k: 'mixed', what: __t('Mixed practice', 'මිශ්‍ර පුහුණුව', 'கலப்புப் பயிற்சி'), href: '#review/mixed' }); }
      if (weekend && tt.wk2) ses.push({ k: 'test', what: __t('Timed practice: 10 mixed questions', 'කාලය සහිත පුහුණුව: මිශ්‍ර ප්‍රශ්න 10', 'நேரக் கட்டுப்பாட்டுப் பயிற்சி: 10 கலப்பு வினாக்கள்'), href: '#review/mixed' });
      ses.forEach((s, i) => { s.time = addMin(tt.time, i * (tt.mins + 15)); });
      out.push({ d, ses });
    });
    return out;
  }

  function planPage(sub) {
    const tab = ['term', 'year', 'week'].includes(sub) ? sub : 'term';
    const me = OL.profile.cur(), ey = examYearNow();
    const seg = `<div class="seg plseg" role="tablist" data-swipe>${[['term', __t('Term time', 'වාර කාලය', 'தவணைக் காலம்')], ['year', __t('Year plan', 'වාර්ෂික සැලැස්ම', 'வருடாந்தத் திட்டம்')], ['week', __t('Timetable', 'කාලසටහන', 'நேர அட்டவணை')]].map(([k, t]) => `<button type="button" role="tab" data-k="${k}" class="${k === tab ? 'on' : ''}" aria-selected="${k === tab}">${t}</button>`).join('')}</div>`;
    let body = '';
    const n = TM().now(), t0 = TM().today();

    if (tab === 'term') {
      const ex = TM().examStart(ey), exE = TM().examEnd(ey), dd = TM().days(t0, ex), exEst = TM().year(ey).est;
      const tt = ttGet(), sess = (() => { let c = 0; for (let d = new Date(t0); d < ex; d = TM().addDays(d, 1)) if (tt.days.includes(d.getDay())) c += (d.getDay() === 0 || d.getDay() === 6) && tt.wk2 ? 2 : 1; return c; })();
      body = `<section class="card mt tcard">
          <div class="h3">${n.kind === 'term' ? `${termName(n.T.t)} ${n.T.y}` : n.kind === 'break' ? __t('Mid-term holidays', 'වාර මැද නිවාඩුව', 'தவணை இடை விடுமுறை') : __t('School holidays', 'පාසල් නිවාඩුව', 'பாடசாலை விடுமுறை')} ${n.est ? estNote() : ''}</div>
          ${n.kind !== 'holiday' ? `<p class="sub" style="margin:4px 0 12px">${fmtD(n.T.a, 1)} – ${fmtD(n.T.b, 1)}</p>
          <div class="tbar"><i style="width:${Math.round(n.pct * 100)}%"></i></div>
          <div class="tnums"><div><b>${n.left}</b><span>${__t('school days left', 'ඉතිරි පාසල් දින', 'மீதமுள்ள பாடசாலை நாட்கள்')}</span></div><div><b>${n.weeksLeft}</b><span>${__t('school weeks left', 'ඉතිරි පාසල් සති', 'மீதமுள்ள பாடசாலை வாரங்கள்')}</span></div><div><b>${Math.round(n.pct * 100)}%</b><span>${__t('of the term done', 'වාරයෙන් අවසන්', 'தவணையில் முடிந்தது')}</span></div></div>
          ${n.kind === 'break' ? `<p class="sub">${termLine(n)}</p>` : ''}` : `<p class="sub" style="margin:6px 0 0">${termLine(n)}</p>`}
        </section>
        <section class="card mt tcard exam"><div class="h3">${__t(`G.C.E. O/L examination ${ey}`, `අ.පො.ස. සා/පෙළ විභාගය ${ey}`, `க.பொ.த. சா/த பரீட்சை ${ey}`)} ${exEst ? estNote() : ''}</div>
          <p class="sub" style="margin:4px 0 12px">${fmtD(ex, 1)} – ${fmtD(exE, 1)}${me ? '' : ` · ${__t('change the exam year in My details', 'මගේ විස්තර තුළ විභාග වර්ෂය වෙනස් කරන්න', 'எனது விவரங்களில் பரீட்சை ஆண்டை மாற்றுக')}`}</p>
          <div class="tnums"><div><b>${Math.max(0, dd)}</b><span>${__t('days to go', 'ඉතිරි දින', 'மீதமுள்ள நாட்கள்')}</span></div><div><b>${Math.max(0, Math.floor(dd / 7))}</b><span>${__t('weeks', 'සති', 'வாரங்கள்')}</span></div><div><b>${sess}</b><span>${__t('study sessions in your timetable', 'ඔබේ කාලසටහනේ අධ්‍යයන වාර', 'உங்கள் நேர அட்டவணையிலுள்ள கற்றல் அமர்வுகள்')}</span></div></div>
          <div class="row" style="gap:8px;margin-top:12px;flex-wrap:wrap"><a class="btn sm" href="#plan/year">${__t('See my year plan', 'මගේ වාර්ෂික සැලැස්ම බලන්න', 'எனது வருடாந்தத் திட்டத்தைப் பார்க்க')} →</a><a class="btn sm ghost" href="#plan/week">${__t('Make my timetable', 'මගේ කාලසටහන සාදන්න', 'எனது நேர அட்டவணையை உருவாக்குக')}</a></div></section>
        <section class="card mt"><div class="h3">${__t('School term calendar', 'පාසල් වාර දින දර්ශනය', 'பாடசாலைத் தவணை நாட்காட்டி')}</div>
          ${[t0.getFullYear(), t0.getFullYear() + 1].map(y => `<h4 class="cal-y">${y} ${TM().year(y).est ? estNote() : ''}</h4><div class="calrows">${TM().terms(y).map(T => {
            const st = T.b < t0 ? 'past' : T.a <= t0 ? 'cur' : '';
            return `<div class="calrow ${st}"><b>${termName(T.t)}</b><span>${fmtD(T.a)} – ${fmtD(T.b)}</span><span class="sd">${TM().schoolDays(T, T.a, T.b)} ${__t('school days', 'පාසල් දින', 'பாடசாலை நாட்கள்')}</span>${T.gaps.map(([p, q]) => `<small>${__t('Holidays', 'නිවාඩු', 'விடுமுறை')} ${fmtD(p)} – ${fmtD(q)}</small>`).join('')}</div>`;
          }).join('')}<div class="calrow exam"><b>${__t('O/L exam', 'සා/පෙළ විභාගය', 'சா/த பரீட்சை')}</b><span>${fmtD(TM().examStart(y))} – ${fmtD(TM().examEnd(y))}</span></div></div>`).join('')}
          <p class="pnote">${__t('Ministry of Education term calendar for Sinhala- and Tamil-medium government schools, and Department of Examinations O/L dates. Muslim schools have different dates in some terms, and your school or province may change them. School days count Monday to Friday; public and poya holidays are not taken off.', 'සිංහල සහ දෙමළ මාධ්‍ය රජයේ පාසල් සඳහා අධ්‍යාපන අමාත්‍යාංශයේ වාර දින දර්ශනය සහ විභාග දෙපාර්තමේන්තුවේ සා/පෙළ දිනයන්. මුස්ලිම් පාසල්වල සමහර වාරවල දින වෙනස් වේ; ඔබේ පාසල හෝ පළාත ඒවා වෙනස් කළ හැක. පාසල් දින සඳුදා සිට සිකුරාදා දක්වා ගණන් කෙරේ; රජයේ සහ පොහොය නිවාඩු අඩු කර නැත.', 'சிங்கள, தமிழ் மொழிமூல அரசாங்கப் பாடசாலைகளுக்கான கல்வி அமைச்சின் தவணை நாட்காட்டியும் பரீட்சைத் திணைக்களத்தின் சா/த திகதிகளும். முஸ்லிம் பாடசாலைகளுக்குச் சில தவணைகளில் திகதிகள் வேறுபடும்; உங்கள் பாடசாலை அல்லது மாகாணம் அவற்றை மாற்றலாம். பாடசாலை நாட்கள் திங்கள் முதல் வெள்ளி வரை எண்ணப்படுகின்றன; பொது, போயா விடுமுறைகள் கழிக்கப்படவில்லை.')}</p></section>`;
    }

    if (tab === 'year') {
      const g = page.dataset.yg || String(GN);
      const units = g === '11' ? UNITS11 : UNITS, yp = TM().yearPlan(units, g, ey), best = bestOf(g);
      const rows = yp.plan.map(p => ({ p, s: unitState(p.u, best, p.a, p.b) }));
      const behind = rows.filter(r => r.s[0] === 'behind');
      body = `<div class="row sb mt" style="gap:10px;flex-wrap:wrap"><div class="seg gseg">${['10', '11'].map(x => `<button type="button" data-yg="${x}" class="${x === g ? 'on' : ''}">${OL.profile.gradeName(x)} · ${x === '11' ? ey : ey - 1}</button>`).join('')}</div>
          <span class="sub" style="margin:0">${yp.schoolDays} ${__t('school days', 'පාසල් දින', 'பாடசாலை நாட்கள்')} ${yp.est ? estNote() : ''}</span></div>
        ${behind.length ? `<div class="card mt behind"><b>${__t(`${behind.length} earlier unit${behind.length > 1 ? 's are' : ' is'} not finished in the app yet`, `කලින් පාඩම් ${behind.length} ක් තවම යෙදුමේ අවසන් කර නැත`, `முந்தைய ${behind.length} அலகுகள் இன்னும் செயலியில் முடிக்கப்படவில்லை`)}</b><p class="sub" style="margin:4px 0 0">${__t('If you already learnt them in class, a quick test in each section marks them done. Your timetable brings them up first.', 'ඔබ ඒවා දැනටමත් පන්තියේදී ඉගෙන ගෙන ඇත්නම්, එක් එක් කොටසේ කෙටි පරීක්ෂණයකින් ඒවා අවසන් ලෙස සලකුණු වේ. ඔබේ කාලසටහන ඒවා මුලින්ම ගෙන එයි.', 'வகுப்பில் ஏற்கனவே கற்றிருந்தால், ஒவ்வொரு பகுதியிலும் ஒரு சிறிய சோதனை அவற்றை முடிந்ததாகக் குறிக்கும். உங்கள் நேர அட்டவணை அவற்றை முதலில் கொண்டுவரும்.')}</p></div>` : ''}
        ${[1, 2, 3].map(tn => {
          const T = yp.terms[tn - 1], rs = rows.filter(r => r.p.t === tn);
          return `<section class="card mt"><div class="row sb"><div class="h3">${termName(tn)} ${yp.y}</div><span class="sub" style="margin:0">${fmtD(T.a)} – ${fmtD(T.b)}</span></div>
            <div class="yrows">${rs.map(({ p, s }) => `<a class="yrow ${s[0]}" href="${g === String(GN) ? `#u${p.u.n}-1` : '#plan/year'}"><span class="n">${p.u.n}</span><span class="t"><b>${esc(strip(p.u.t))}</b><small>${fmtD(p.a)} – ${fmtD(p.b)} · ${s[2]}/${p.u.subs.length} ${__t('sections', 'කොටස්', 'பகுதிகள்')}</small></span><span class="st">${s[1]}</span></a>`).join('') || `<p class="sub">–</p>`}</div>
            ${tn === 3 && yp.rev ? `<div class="yrow rev"><span class="n">★</span><span class="t"><b>${__t('Revision and past papers', 'පුනරීක්ෂණය සහ පසුගිය ප්‍රශ්න පත්‍ර', 'மீட்டலும் கடந்தகால வினாத்தாள்களும்')}</b><small>${fmtD(yp.rev.a)} – ${fmtD(yp.rev.b)}</small></span><span class="st">${__t('Exam', 'විභාගය', 'பரீட்சை')} ${fmtD(TM().examStart(ey))}</span></div><a class="btn sm mt" href="#papers">${__t('Write model papers', 'ආදර්ශ ප්‍රශ්න පත්‍ර ලියන්න', 'மாதிரி வினாத்தாள்களை எழுதுக')} →</a>` : ''}</section>`;
        }).join('')}
        <p class="pnote">${__t('A suggested pace: units follow the textbook order and get school time in proportion to their number of sections. Your teacher’s scheme of work comes first.', 'යෝජිත වේගයකි: පාඩම් පෙළපොතේ අනුපිළිවෙළ අනුගමනය කරන අතර ඒවායේ කොටස් ගණනට සමානුපාතිකව පාසල් කාලය ලැබේ. ඔබේ ගුරුවරයාගේ වැඩ සැලැස්ම මුලින්ම සලකන්න.', 'பரிந்துரைக்கப்பட்ட வேகம்: அலகுகள் பாடநூல் ஒழுங்கைப் பின்பற்றி, அவற்றின் பகுதிகளின் எண்ணிக்கைக்கு ஏற்ப பாடசாலை நேரத்தைப் பெறுகின்றன. உங்கள் ஆசிரியரின் வேலைத் திட்டமே முதன்மையானது.')}</p>`;
    }

    if (tab === 'week') {
      const tt = ttGet(), wk = buildWeek(tt);
      body = `<section class="card mt"><div class="h3">${__t('When can you study?', 'ඔබට අධ්‍යයනය කළ හැක්කේ කවදාද?', 'நீங்கள் எப்போது படிக்கலாம்?')}</div>
          <div class="dpick">${ORDER.map(d => `<button type="button" data-d="${d}" class="${tt.days.includes(d) ? 'on' : ''}" aria-pressed="${tt.days.includes(d)}">${WDS()[d]}</button>`).join('')}</div>
          <div class="ttform"><label>${__t('Start time', 'ආරම්භක වේලාව', 'தொடக்க நேரம்')}<input type="time" id="ttTime" value="${tt.time}"></label>
            <label>${__t('Minutes per session', 'වාරයකට මිනිත්තු', 'அமர்வுக்கு நிமிடங்கள்')}<select id="ttMins">${[20, 30, 45, 60].map(m => `<option${m === tt.mins ? ' selected' : ''}>${m}</option>`).join('')}</select></label>
            <label class="chk"><input type="checkbox" id="ttWk2"${tt.wk2 ? ' checked' : ''}> ${__t('Two sessions on Saturday and Sunday', 'සෙනසුරාදා සහ ඉරිදා වාර දෙකක්', 'சனி, ஞாயிறு இரண்டு அமர்வுகள்')}</label></div></section>
        <section class="card mt ttcard"><div class="row sb" style="gap:8px;flex-wrap:wrap"><div class="h3">${__t('My timetable this week', 'මෙම සතියේ මගේ කාලසටහන', 'இந்த வாரத்துக்கான எனது நேர அட்டவணை')}${me ? ` · ${esc(me.name)}` : ''}</div>
          <div class="row" style="gap:8px"><button type="button" class="btn sm" id="ttPrint">${__t('Print', 'මුද්‍රණය', 'அச்சிடுக')}</button><button type="button" class="btn sm" id="ttIcs">${__t('Add to calendar', 'දින දර්ශනයට එක් කරන්න', 'நாட்காட்டியில் சேர்க்க')}</button></div></div>
          ${wk.length ? `<div class="ttgrid">${wk.map(({ d, ses }) => `<div class="ttday"><div class="dn">${WD()[d]}</div>${ses.map(s => `<a class="tts ${s.k}" href="${s.href}"><span class="tm">${s.time}–${addMin(s.time, tt.mins)}</span><b>${esc(s.what)}</b>${s.sub ? `<small>${s.sub}</small>` : ''}<small class="cc">+ ${__t('5 min cue cards', 'මිනි. 5 ඉඟි කාඩ්පත්', '5 நிமிட நினைவூட்டல் அட்டைகள்')}</small></a>`).join('')}</div>`).join('')}</div>`
          : `<p class="sub">${__t('Choose at least one study day.', 'අවම වශයෙන් එක් අධ්‍යයන දිනයක් තෝරන්න.', 'குறைந்தது ஒரு கற்றல் நாளைத் தெரிவுசெய்க.')}</p>`}
          <p class="pnote">${__t('New sections come from your year plan, with units you are behind in first. Each week the timetable moves on to the next sections you have not finished. Take a 15-minute break between sessions.', 'නව කොටස් ඔබේ වාර්ෂික සැලැස්මෙන් ලැබෙන අතර ඔබ පසුපසින් සිටින පාඩම් මුලින්ම එයි. සෑම සතියකම කාලසටහන ඔබ අවසන් නොකළ ඊළඟ කොටස් වෙත ගමන් කරයි. වාර අතර මිනිත්තු 15 ක විවේකයක් ගන්න.', 'புதிய பகுதிகள் உங்கள் வருடாந்தத் திட்டத்திலிருந்து வருகின்றன; பின்தங்கிய அலகுகள் முதலில் வரும். ஒவ்வொரு வாரமும் நேர அட்டவணை நீங்கள் முடிக்காத அடுத்த பகுதிகளுக்குச் செல்லும். அமர்வுகளுக்கு இடையில் 15 நிமிட ஓய்வு எடுக்க.')}</p></section>`;
    }

    page.innerHTML = `<h1 class="title">${L.plan()}</h1>
      <p class="sub">${me ? `${OL.profile.avatar(me)} <b>${esc(me.name)}</b> · ${OL.profile.gradeName(me.grade)}${me.school ? ' · ' + esc(me.school) : ''} · ` : ''}${__t(`O/L ${ey}`, `සා/පෙළ ${ey}`, `சா/த ${ey}`)}</p>${seg}${body}`;
    page.querySelectorAll('.plseg [data-k]').forEach(b => b.onclick = () => { if (b.dataset.k !== tab) { location.hash = '#plan/' + b.dataset.k; } });
    page.querySelectorAll('[data-yg]').forEach(b => b.onclick = () => { page.dataset.yg = b.dataset.yg; planPage('year'); });
    if (tab === 'week') {
      const save = patch => { OL.set(TTK(), JSON.stringify(Object.assign(ttGet(), patch))); planPage('week'); };
      page.querySelectorAll('[data-d]').forEach(b => b.onclick = () => { const d = +b.dataset.d, s = ttGet().days; save({ days: s.includes(d) ? s.filter(x => x !== d) : [...s, d] }); });
      $('#ttTime').onchange = e => save({ time: e.target.value || '18:30' });
      $('#ttMins').onchange = e => save({ mins: +e.target.value });
      $('#ttWk2').onchange = e => save({ wk2: e.target.checked });
      $('#ttPrint').onclick = () => window.print();
      $('#ttIcs').onclick = () => {
        const tt = ttGet(), ses = [];
        buildWeek(tt).forEach(({ d, ses: ss }) => ss.forEach(s => ses.push({ day: d, time: s.time, mins: tt.mins, what: s.k === 'learn' ? __t('Maths: learn a new section', 'ගණිතය: නව කොටසක් ඉගෙන ගන්න', 'கணிதம்: புதிய பகுதியைக் கற்க') : s.what })));
        const blob = new Blob([TM().ics(ses, TM().examStart(ey), 'EduLab OL')], { type: 'text/calendar' });
        const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'EduLab-OL-Maths-timetable.ics'; document.body.appendChild(a); a.click();
        setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
      };
    }
    document.title = `${L.plan()} – EduLab OL`;
  }

  /* ---------------- logo menu: grade and student ---------------- */
  function logoMenu() {
    const old = document.getElementById('lmenu'); if (old) { old.remove(); return; }
    const me = OL.profile.cur(), users = OL.profile.list();
    const m = document.createElement('div'); m.id = 'lmenu'; m.className = 'lmenu'; m.setAttribute('role', 'dialog'); m.setAttribute('aria-label', __t('Grade and student', 'ශ්‍රේණිය සහ සිසුවා', 'தரமும் மாணவரும்'));
    m.innerHTML = `${me ? `<div class="lm-me">${OL.profile.avatar(me)}<div><b>${esc(me.name)}</b><small>${[me.school, me.cls].filter(Boolean).map(esc).join(' · ') || OL.profile.gradeName(me.grade)}</small></div></div>` : ''}
      <div class="lm-h">${__t('Grade', 'ශ්‍රේණිය', 'தரம்')}</div>
      <div class="seg lm-g">${['10', '11'].map(g => `<button type="button" data-g="${g}" class="${g === String(GN) ? 'on' : ''}" aria-pressed="${g === String(GN)}">${OL.profile.gradeName(g)}</button>`).join('')}</div>
      <div class="lm-links">
        ${OL.APP === 'maths' ? '' : `<a href="#subjects">${icon('subjects', 18)}${L.subjects()}</a>`}
        <a href="#plan">${icon('plan', 18)}${L.plan()}</a>
        <a href="#papers">${icon('papers', 18)}${L.papers()}</a>
        ${me ? `<button type="button" id="lmEdit">${icon('user', 18)}${__t('My details', 'මගේ විස්තර', 'எனது விவரங்கள்')}</button>` : `<button type="button" id="lmNew">${icon('user', 18)}${__t('Create my profile', 'මගේ පැතිකඩ සාදන්න', 'எனது சுயவிவரத்தை உருவாக்குக')}</button>`}
        ${users.length ? `<button type="button" id="lmSwitch">${icon('out', 18)}${users.length > 1 ? __t('Switch student', 'සිසුවා මාරු කරන්න', 'மாணவரை மாற்றுக') : __t('Log out', 'ඉවත් වන්න', 'வெளியேறுக')}</button>` : ''}
      </div>`;
    document.body.appendChild(m);
    const close = () => { m.remove(); document.removeEventListener('pointerdown', outside, true); document.removeEventListener('keydown', esc1); };
    const outside = e => { if (!m.contains(e.target) && e.target.id !== 'logoN') close(); };
    const esc1 = e => { if (e.key === 'Escape') { close(); $('#logoN').focus(); } };
    setTimeout(() => { document.addEventListener('pointerdown', outside, true); document.addEventListener('keydown', esc1); }, 0);
    m.querySelectorAll('[data-g]').forEach(b => b.onclick = () => { if (b.dataset.g !== String(GN)) setGrade(b.dataset.g); else close(); });
    m.querySelectorAll('a').forEach(a => a.addEventListener('click', close));
    const ed = m.querySelector('#lmEdit'); if (ed) ed.onclick = () => { close(); OL.profile.edit(() => { header(); route(); }); };
    const nw = m.querySelector('#lmNew'); if (nw) nw.onclick = () => { close(); OL.profile.form(null); };
    const sw = m.querySelector('#lmSwitch'); if (sw) sw.onclick = () => { close(); OL.profile.signOut(); };
    const f = m.querySelector('button.on'); if (f) f.focus();
  }

  /* ---------------- papers: O/L model papers, term tests and printed past papers, with an exam timer ---------------- */
  const PK = () => 'ol-paper' + (window.UK || '');            // the paper in progress
  const PH = () => 'ol-papers' + (window.UK || '');           // finished papers
  const pGet = () => { try { return JSON.parse(OL.get(PK(), 'null')); } catch (e) { return null; } };
  const pSet = s => OL.set(PK(), s ? JSON.stringify(s) : '');
  const hGet = () => { try { return JSON.parse(OL.get(PH(), '[]')) || []; } catch (e) { return []; } };
  const MIN = 60000;
  /* a small seeded random generator for choosing questions */
  const mul = a => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const shuf = (arr, r) => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const secs = g => { const out = []; (g === '11' ? UNITS11 : UNITS).forEach(u => u.subs.forEach((s, i) => out.push({ g, u, s, id: `u${u.n}-${i + 1}`, code: `${u.n}.${i + 1}` }))); return out; };
  const bank = g => g === '11' ? QB11 : QB, exb = g => g === '11' ? EX11 : EX;
  const gLabel = g => OL.profile.gradeName(g);
  const fmtT = ms => { const s = Math.max(0, Math.ceil(ms / 1000)), h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), x = s % 60; return (h ? h + ':' + String(m).padStart(2, '0') : m) + ':' + String(x).padStart(2, '0'); };
  const KINDS = () => ({
    ol1: { title: __t('O/L model paper – Paper I', 'සා/පෙළ ආදර්ශ ප්‍රශ්න පත්‍රය – I පත්‍රය', 'சா/த மாதிரி வினாத்தாள் – பகுதி I'), mins: 120, a: 25, b: 5, partsB: 2 },
    ol2: { title: __t('O/L model paper – Paper II', 'සා/පෙළ ආදර්ශ ප්‍රශ්න පත්‍රය – II පත්‍රය', 'சா/த மாதிரி வினாத்தாள் – பகுதி II'), mins: 190, a: 0, b: 12, partsB: 3, choose: 5 },
    term: { title: __t('Term test', 'වාර පරීක්ෂණය', 'தவணைப் பரீட்சை'), mins: 120, a: 20, b: 6, partsB: 2 }
  });

  /* which sections a paper covers */
  const hashS = t => { let h = 2166136261; for (const c of String(t)) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return (h >>> 0) % 2147483646 + 1; };
  const unitsOf = g => g === '11' ? UNITS11 : UNITS;
  /* the year plan for grade g in school year y (Grade 11 sits the O/L at the end of y) */
  const planFor = (g, y) => OL.terms.yearPlan(unitsOf(g), g, g === '11' ? y : y + 1);
  /* which sections a paper covers */
  function scope(kind, term, g, y) {
    if (kind === 'term') {
      const us = planFor(g, y).plan.filter(p => p.t <= term).map(p => p.u);
      return secs(g).filter(x => us.includes(x.u));
    }
    return g === '11' ? [...secs('10'), ...secs('11')] : secs('10');
  }
  /* o: { g, y, set, v }: grade, school year (term papers), model set number, version (a new version of the same paper) */
  function buildPaper(kind, term, o = {}) {
    const g = o.g || String(GN), y = o.y || OL.terms.today().getFullYear();
    const key = kind === 'term' ? `term-${y}-${g}-${term}` : `${kind}-set${o.set || 1}-${g}`;
    const K = KINDS()[kind], seed = hashS(key + (o.v ? '-v' + o.v : '')), r = mul(seed), S = scope(kind, term, g, y);
    const withQ = S.filter(x => bank(x.g)[x.id]);
    let pool = shuf(withQ, r);
    if (kind === 'term' && term > 1) {   // more questions from this term's units
      const now = planFor(g, y).plan.filter(p => p.t === term).map(p => p.u);
      pool = [...pool.filter(x => now.includes(x.u)), ...pool.filter(x => !now.includes(x.u))];
      pool = [...pool.slice(0, Math.ceil(K.a * 0.6)), ...shuf(pool.slice(Math.ceil(K.a * 0.6)), r)];
    }
    const A = [];
    for (let i = 0; A.length < K.a && i < K.a * 3 && pool.length; i++) {
      const x = pool[i % pool.length], s = Math.floor(r() * 1e9), k = Math.floor(r() * 10);
      A.push({ g: x.g, id: x.id, s, k });
    }
    /* structured questions: one unit each, parts from its worked examples, harder ones first */
    const units = shuf([...new Set(S.map(x => x.g + ':' + x.u.n))], r);
    const B = [];
    for (const key of units) {
      if (B.length >= K.b) break;
      const [g, n] = key.split(':'), xs = S.filter(x => x.g === g && String(x.u.n) === n && exb(g)[x.id]);
      const cands = [];
      shuf(xs, r).forEach(x => { const es = exb(g)[x.id](); [4, 3, 2].forEach(e => { if (es[e] && es[e].v && es[e].v.viz === 'steps') cands.push({ id: x.id, e }); }); });
      if (cands.length < K.partsB) continue;
      const parts = [], used = new Set();
      for (const c of cands) { if (parts.length >= K.partsB) break; if (!used.has(c.id) || cands.length <= K.partsB) { parts.push(c); used.add(c.id); } }
      parts.sort((p, q) => q.e - p.e).reverse();     // easier part first
      B.push({ g, u: +n, parts });
    }
    const title = kind === 'term' ? __t(`${termName(term)} test ${y} · Grade ${g}`, `${y} ${termName(term)} පරීක්ෂණය · ${g} ශ්‍රේණිය`, `${y} ${termName(term)} பரீட்சை · தரம் ${g}`)
      : `${K.title} · ${__t('Set', 'කට්ටලය', 'தொகுதி')} ${o.set || 1}`;
    const mode = o.mode === 'practice' ? 'practice' : 'exam', read = kind === 'ol2' ? 10 : 0;
    /* real O/L format: Paper I Part A is short written answers, Paper II starts with 10 minutes of reading */
    const sess = { kind, term, key, y, g, v: o.v || 0, title, mins: K.mins - read, start: Date.now(), paused: 0, pauseAt: 0, A, B, ans: {}, flag: {}, cur: 0, phase: read ? 'read' : K.a ? 'A' : 'B', ticks: {}, grade: g,
      mode, sa: kind === 'ol1', txt: {}, self: {}, chk: {}, read, readStart: Date.now() };
    pSet(sess); return sess;
  }
  /* rebuild the questions of a paper from its recipe (the generators are seeded) */
  function paperQs(sess) {
    return sess.A.map(x => {
      const qs = makeQuestions(x.id, x.s, bank(x.g)), q = qs[x.k % qs.length];
      return q ? Object.assign(shuffled(Object.assign({ id: x.id }, q)), { tag: x.id.replace(/^u(\d+)-(\d+)$/, '$1.$2'), g: x.g, unit: x.g + ':' + x.id.split('-')[0].slice(1) }) : null;
    }).filter(Boolean);
  }
  function paperB(sess) {
    return sess.B.map(b => {
      const U = (b.g === '11' ? UNITS11 : UNITS).find(u => u.n === b.u);
      return { g: b.g, u: U, parts: b.parts.map(p => { const ex = exb(b.g)[p.id]()[p.e]; return { id: p.id, q: ex.q, spec: ex.v }; }) };
    });
  }
  const left = s => s.mins * MIN - ((s.pauseAt || Date.now()) - s.start - s.paused);

  /* the timer chip in the header and the warnings */
  let ptick = null, warned = {};
  function paperTimer() {
    const s = pGet(), chip = $('#ptChip');
    if (!s || !['A', 'B', 'printed'].includes(s.phase)) { if (chip) chip.remove(); if (ptick) { clearInterval(ptick); ptick = null; } return; }
    const ms = left(s);
    let c = chip;
    if (!c) { c = document.createElement('a'); c.id = 'ptChip'; c.className = 'ptchip'; c.href = '#papers/go'; document.body.appendChild(c); }
    c.classList.toggle('warn', ms < 10 * MIN); c.classList.toggle('crit', ms < 5 * MIN); c.classList.toggle('paused', !!s.pauseAt);
    c.innerHTML = `<span class="ic">⏱</span><b>${fmtT(ms)}</b>${s.pauseAt ? `<small>${__t('paused', 'නවතා ඇත', 'இடைநிறுத்தம்')}</small>` : ''}`;
    c.setAttribute('aria-label', __t(`Time left: ${fmtT(ms)}`, `ඉතිරි කාලය: ${fmtT(ms)}`, `மீதமுள்ள நேரம்: ${fmtT(ms)}`));
    const big = $('#ptBig'); if (big) { big.textContent = fmtT(ms); big.parentElement.classList.toggle('warn', ms < 10 * MIN); big.parentElement.classList.toggle('crit', ms < 5 * MIN); }
    [30, 10, 5, 1].forEach(m => {
      if (ms <= m * MIN && ms > (m * MIN - 5000) && !warned[m] && !s.pauseAt) {
        warned[m] = 1; toast(__t(`${m} minute${m > 1 ? 's' : ''} left`, `මිනිත්තු ${m} ක් ඉතිරියි`, `${m} நிமிடங்கள் உள்ளன`));
        try { if (navigator.vibrate) navigator.vibrate(m === 1 ? [200, 100, 200] : 200); } catch (e) { /* ignore */ }
      }
    });
    if (ms <= 0 && !s.pauseAt) { s.timeUp = true; s.phase = s.phase === 'printed' ? 'enter' : 'mark'; pSet(s); toast(__t('Time is up. Pens down!', 'කාලය අවසන්. පෑන් පහත තබන්න!', 'நேரம் முடிந்தது. பேனாக்களை வையுங்கள்!')); location.hash = '#papers/go'; if (location.hash === '#papers/go') route(); }
    if (!ptick) ptick = setInterval(paperTimer, 1000);
  }
  function toast(msg) {
    const t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status'); t.textContent = msg;
    document.body.appendChild(t); setTimeout(() => t.classList.add('out'), 2600); setTimeout(() => t.remove(), 3200);
  }
  const bandOf = pc => pc >= 75 ? 'A' : pc >= 65 ? 'B' : pc >= 50 ? 'C' : pc >= 35 ? 'S' : 'W';

  /* ---------- topics: every paper question belongs to a unit ("g:n") ---------- */
  const topicU = k => { const [g, n] = String(k).split(':'); return unitsOf(g).find(u => String(u.n) === n); };
  const topicName = k => { const U = topicU(k); return U ? strip(U.t) : k; };
  const topicOpts = (sel, gs) => gs.map(g => `<optgroup label="${esc(gLabel(g))}">${unitsOf(g).map(u => `<option value="${g}:${u.n}"${sel === g + ':' + u.n ? ' selected' : ''}>${u.n}. ${esc(strip(u.t))}</option>`).join('')}</optgroup>`).join('');
  const addT = (T, k, got, max) => { if (!k) return; const t = T[k] = T[k] || [0, 0, 0]; t[0] += got; t[1] += max; t[2]++; };
  /* a weak result makes that topic's cue cards due now, so they come up in the next cue-card session */
  function cueDueSec(id) { const c = OL.st.P.cue[id]; if (c) { c.due = Math.min(c.due, Date.now()); c.step = Math.min(c.step, 1); } }
  function cueDueUnit(k) { const [g, n] = k.split(':'); if (g !== String(GN)) return 0; let m = 0; LIST.filter(x => String(x.u.n) === n).forEach(x => { if (OL.st.P.cue[x.id]) { cueDueSec(x.id); m++; } }); return m; }
  /* all topic results from saved papers, newer papers count a little more */
  function topicTotals(H) {
    const T = {}, n = H.length;
    H.forEach((h, i) => { const w = 0.6 + 0.4 * (i + 1) / n; Object.entries(h.topics || {}).forEach(([k, v]) => { const t = T[k] = T[k] || { got: 0, max: 0, q: 0, papers: 0 }; t.got += v[0] * w; t.max += v[1] * w; t.q += v[2]; t.papers++; }); });
    return Object.entries(T).map(([k, t]) => ({ k, pc: t.max ? Math.round(t.got / t.max * 100) : 0, q: t.q, papers: t.papers })).sort((a, b) => a.pc - b.pc || b.q - a.q);
  }
  const pcCol = pc => pc >= 65 ? 'var(--green)' : pc >= 40 ? 'var(--amber)' : 'var(--red)';
  function topicActions(k) {
    const [g, n] = k.split(':');
    if (g !== String(GN)) return `<small class="tnote">${__t(`${gLabel(g)} topic: tap the logo to switch grade and study it.`, `${gLabel(g)} මාතෘකාවකි: ශ්‍රේණිය මාරු කර එය පාඩම් කිරීමට ලාංඡනය ඔබන්න.`, `${gLabel(g)} தலைப்பு: தரத்தை மாற்றிப் படிக்க இலச்சினையைத் தட்டுக.`)}</small>`;
    return `<span class="tact"><a class="btn sm" href="#u${n}-1">${__t('Study', 'පාඩම් කරන්න', 'படிக்க')}</a><a class="btn sm ghost" href="#cards/go/unit:${n}">${__t('Cue cards', 'සංකේත කාඩ්', 'குறிப்பு அட்டைகள்')}</a></span>`;
  }
  function topicRows(list) {
    return `<div class="trows">${list.map(t => `<div class="trow"><div class="tn"><b>${esc(topicName(t.k))}</b><small>${esc(gLabel(t.k.split(':')[0]))} · ${__t(`${t.q} question${t.q > 1 ? 's' : ''}`, `ප්‍රශ්න ${t.q}`, `${t.q} வினாக்கள்`)}</small></div>
      <div class="tbar"><i style="width:${Math.max(3, t.pc)}%;background:${pcCol(t.pc)}"></i></div><b class="tpc" style="color:${pcCol(t.pc)}">${t.pc}%</b>${t.pc < 50 ? topicActions(t.k) : ''}</div>`).join('')}</div>`;
  }
  /* "study more" advice from the topic results */
  function topicAdvice(list, max = 3) {
    const weak = list.filter(t => t.pc < 50).slice(0, max), mid = list.filter(t => t.pc >= 50 && t.pc < 65).slice(0, 2), strong = list.filter(t => t.pc >= 75).slice(-3).reverse();
    if (!list.length) return '';
    return `<div class="tadv">${weak.length ? `<p><b>${__t('Study these more:', 'මේවා තව පාඩම් කරන්න:', 'இவற்றை மேலும் படிக்க:')}</b> ${weak.map(t => `${esc(topicName(t.k))} (${t.pc}%)`).join(', ')}. ${__t('Read the lesson again, do the worked examples, then a section test. The cue cards for these topics are now due.', 'පාඩම නැවත කියවා, විසඳූ උදාහරණ කර, පසුව කොටස් පරීක්ෂණයක් කරන්න. මෙම මාතෘකාවල සංකේත කාඩ් දැන් පුනරීක්ෂණයට නියමිතයි.', 'பாடத்தை மீண்டும் வாசித்து, தீர்த்த உதாரணங்களைச் செய்து, பின்னர் பிரிவுப் பரீட்சை செய்க. இத்தலைப்புகளின் குறிப்பு அட்டைகள் இப்போது மீட்கத் தயார்.')}</p>` : ''}
      ${mid.length ? `<p><b>${__t('Nearly there:', 'තව ටිකයි:', 'கிட்டத்தட்ட:')}</b> ${mid.map(t => `${esc(topicName(t.k))} (${t.pc}%)`).join(', ')}. ${__t('A little more practice will lift these to a B.', 'තව ටිකක් පුහුණුවෙන් මේවා B දක්වා ඉහළ යයි.', 'சற்று மேலும் பயிற்சி இவற்றை B க்கு உயர்த்தும்.')}</p>` : ''}
      ${strong.length ? `<p><b>${__t('Strong topics:', 'ශක්තිමත් මාතෘකා:', 'வலுவான தலைப்புகள்:')}</b> ${strong.map(t => esc(topicName(t.k))).join(', ')}.</p>` : ''}</div>`;
  }
  /* a short version for the Progress page */
  function paperTopicsCard() {
    const list = topicTotals(hGet());
    if (!list.length) return '';
    return `<section class="card mt"><div class="row sb"><div class="h3">${__t('Topics from your papers', 'ඔබේ ප්‍රශ්න පත්‍රවලින් මාතෘකා', 'உங்கள் வினாத்தாள்களிலிருந்து தலைப்புகள்')}</div><a class="btn sm ghost" href="#papers/report">${__t('Full report', 'සම්පූර්ණ වාර්තාව', 'முழு அறிக்கை')}</a></div>
      ${topicAdvice(list)}${topicRows(list.slice(0, 5))}</section>`;
  }

  /* rows to fill in for a printed paper: [label, marks] */
  /* answer guides for real past papers (js/sci/past*.js): answers and working written for the app */
  const pastOf = (y, no) => OL.past && OL.past[y] && OL.past[y][no] ? OL.past[y][no] : null;
  const TT = a => Array.isArray(a) ? (LANG === 'si' ? a[1] : LANG === 'ta' ? (a[2] || a[0]) : a[0]) : (a || '');
  function rowsFor(src, no, y) {
    const G = src === 'ol' && pastOf(y, no);
    if (G) return G.items.map(it => ({ n: it.n, max: it.max, t: it.t, got: '' }));
    const R = (p, n, m) => Array.from({ length: n }, (_, i) => ({ n: p + (i + 1), max: m, t: '', got: '' }));
    if (src === 'ol') return no === 1 ? [...R('A', 25, 2), ...R('B', 5, 10)] : [...R('A', 6, 10), ...R('B', 6, 10)];
    return [...R('A', 20, 2), ...R('B', 6, 10)];
  }
  const pkeyOf = s => s.pkey || s.key || '';
  const bestPaper = (H, key) => { const hs = H.filter(h => h.pkey === key); return hs.length ? hs.reduce((a, b) => b.pc > a.pc ? b : a) : null; };
  const chipRes = h => h ? `<span class="band b${h.band}" title="${h.score}/${h.max}">${h.band}</span>` : '';
  function startPrinted(o) {
    const H = hGet(), last = H.slice().reverse().find(h => h.pkey === o.pkey && h.tmap), rows = rowsFor(o.src, o.no, o.y);
    if (last) rows.forEach((r, i) => { if (last.tmap[i]) r.t = last.tmap[i]; });   // topics chosen last time
    const read = o.src === 'ol' && o.no === 2 && +o.y >= 2015 ? 10 : 0;   // Paper II starts with 10 minutes of reading
    pSet(Object.assign({ kind: 'printed', start: Date.now(), paused: 0, pauseAt: 0, phase: 'ready', rows }, o, { read, mins: (o.mins || 120) - read }));   // the timer starts when the student is ready
  }

  /* one question of an answer guide: what it tests, the answer, the working, marks and how many got it right */
  function ansHTML(it) {
    const g = it.t ? it.t.split(':') : null, U = g && unitsOf(g[0]).find(u => String(u.n) === g[1]);
    return `<div class="pa-d">${esc(TT(it.d))}</div>
      <div class="pa-a"><span>${__t('Answer', 'පිළිතුර', 'விடை')}</span><b>${esc(TT(it.a))}</b></div>
      ${it.w.length ? `<ul class="pa-w">${it.w.map(l => `<li>${esc(TT(l))}</li>`).join('')}</ul>` : ''}
      <div class="pa-m"><span>${it.max} ${it.max === 1 ? __t('mark', 'ලකුණ', 'புள்ளி') : __t('marks', 'ලකුණු', 'புள்ளிகள்')}</span>${it.pc ? `<span>${__t(`About ${it.pc}% got it right in 2010`, `2010 දී ${it.pc}% ක් පමණ නිවැරදි කළා`, `2010 இல் சுமார் ${it.pc}% சரியாகச் செய்தனர்`)}</span>` : ''}${U ? `<span>${__t('Topic', 'මාතෘකාව', 'தலைப்பு')}: ${esc(gLabel(g[0]))} · ${U.n}. ${esc(strip(U.t))}</span>` : ''}</div>`;
  }
  function answersPage(y, no) {
    const G = pastOf(y, no), P = OL.past && OL.past[y];
    if (!G) { location.replace('#papers/ol'); return; }
    const roman = no === 1 ? 'I' : 'II';
    page.innerHTML = `<div class="crumb"><a href="#papers/ol">${__t('Papers', 'ප්‍රශ්න පත්‍ර', 'வினாத்தாள்கள்')}</a></div>
      <h1 class="title">${__t(`O/L ${y} Paper ${roman}: answers`, `${y} සා/පෙළ ${roman} පත්‍රය: පිළිතුරු`, `${y} சா/த பகுதி ${roman}: விடைகள்`)}</h1>
      <p class="sub">${__t('Worked answers written for this app. Try each question on your own copy of the paper first, then open its answer.', 'මෙම යෙදුම සඳහා ලියූ විසඳුම්. පළමුව ඔබේ ප්‍රශ්න පත්‍ර පිටපතෙන් ප්‍රශ්නය උත්සාහ කර, පසුව පිළිතුර විවෘත කරන්න.', 'இச்செயலிக்காக எழுதப்பட்ட தீர்வுகள். முதலில் உங்கள் வினாத்தாள் பிரதியில் முயன்று, பின் விடையைத் திறக்க.')}${P && P.note ? ' ' + esc(TT(P.note)) : ''}</p>
      <div class="seg ptabs mt" role="tablist">${[1, 2].map(k => `<a role="tab" href="#papers/ans/${y}-${k}" class="${k === no ? 'on' : ''}" aria-selected="${k === no}">${k === 1 ? __t('Paper I', 'I පත්‍රය', 'பகுதி I') : __t('Paper II', 'II පත්‍රය', 'பகுதி II')}</a>`).join('')}</div>
      <div class="row mt" style="gap:8px;flex-wrap:wrap"><button type="button" class="btn sm" id="paAll">${__t('Show all answers', 'සියලු පිළිතුරු පෙන්වන්න', 'எல்லா விடைகளையும் காட்டு')}</button><button type="button" class="btn sm pri" id="paWrite">⏱ ${__t('Write this paper', 'මෙම ප්‍රශ්න පත්‍රය ලියන්න', 'இவ்வினாத்தாளை எழுதுக')}</button></div>
      ${['A', 'B'].map(p => { const its = G.items.filter(it => it.n[0] === p); return its.length ? `<section class="card mt"><div class="h3">${p === 'A' ? __t('Part A', 'A කොටස', 'பகுதி A') : __t('Part B', 'B කොටස', 'பகுதி B')}${G.best5 ? ` <small class="sub">· ${__t('answer any 5', 'ඕනෑම 5 කට', 'ஏதாவது 5')}</small>` : ''}</div>
        ${its.map(it => `<details class="pa"><summary><b>${esc(it.n.slice(1))}</b><span>${esc(TT(it.d))}</span><small>${it.max}</small></summary>${ansHTML(it)}</details>`).join('')}</section>` : ''; }).join('')}`;
    $('#paAll').onclick = () => { const ds = page.querySelectorAll('details.pa'), open = [...ds].some(d => !d.open); ds.forEach(d => d.open = open); };
    $('#paWrite').onclick = () => {
      const cur = pGet();
      if (cur && cur.phase !== 'done' && !confirm(__t('Abandon the paper in progress and start a new one?', 'දැනට ලියමින් පවතින ප්‍රශ්න පත්‍රය අත්හැර නව එකක් අරඹන්නද?', 'நடைபெறும் வினாத்தாளைக் கைவிட்டு புதியதைத் தொடங்கவா?'))) return;
      startPrinted({ src: 'ol', y: +y, no, pkey: `ol-${y}-${no}`, mins: G.mins, title: __t(`O/L ${y} past paper – Paper ${roman}`, `${y} සා/පෙළ පසුගිය ප්‍රශ්න පත්‍රය – ${roman} පත්‍රය`, `${y} சா/த கடந்தகால வினாத்தாள் – பகுதி ${roman}`) });
      warned = {}; location.hash = '#papers/go';
    };
  }

  function papersPage(sub) {
    if (sub === 'go') return paperRun();
    if (sub === 'ans') { const m = /^(\d{4})-(\d)$/.exec(location.hash.split('/')[2] || ''); return m ? answersPage(m[1], +m[2]) : (location.hash = '#papers/ol'); }
    const tab = ['ol', 'term', 'model', 'report'].includes(sub) ? sub : 'ol';
    const s = pGet(), H = hGet(), K = KINDS(), today = OL.terms.today(), Y = today.getFullYear();
    const TABS = [['ol', __t('Past papers', 'පසුගිය පත්‍ර', 'கடந்தகாலம்')], ['term', __t('Term tests', 'වාර පරීක්ෂණ', 'தவணை')], ['model', __t('Model', 'ආදර්ශ', 'மாதிரி')], ['report', __t('By topic', 'මාතෘකා', 'தலைப்புகள்')]];
    let body = '';
    if (tab === 'ol') {
      const years = []; for (let y = Y - 1; y >= 2010; y--) years.push(y);
      body = `<p class="sub">${__t('Get the real paper for a year from your school or the Department of Examinations (doenets.lk). The app times you while you write it, then you mark each question with the marking scheme and choose its topic. Your topic results update your progress and cue cards.', 'වර්ෂයක සැබෑ ප්‍රශ්න පත්‍රය ඔබේ පාසලෙන් හෝ විභාග දෙපාර්තමේන්තුවෙන් (doenets.lk) ලබා ගන්න. ඔබ එය ලියන අතරතුර යෙදුම කාලය ගණන් කරයි; පසුව ලකුණු දීමේ පටිපාටිය අනුව එක් එක් ප්‍රශ්නය ලකුණු කර එහි මාතෘකාව තෝරන්න. මාතෘකා ප්‍රතිඵල ඔබේ ප්‍රගතිය සහ සංකේත කාඩ් යාවත්කාලීන කරයි.', 'ஒரு ஆண்டின் உண்மையான வினாத்தாளை உங்கள் பாடசாலையிலிருந்து அல்லது பரீட்சைத் திணைக்களத்திலிருந்து (doenets.lk) பெறுக. நீங்கள் எழுதும்போது செயலி நேரத்தைக் கணிக்கும்; பின்னர் புள்ளியிடல் திட்டத்தின்படி ஒவ்வொரு வினாவையும் புள்ளியிட்டு அதன் தலைப்பைத் தெரிவுசெய்க. தலைப்பு முடிவுகள் உங்கள் முன்னேற்றத்தையும் குறிப்பு அட்டைகளையும் புதுப்பிக்கும்.')} <a href="https://www.doenets.lk" target="_blank" rel="noopener">doenets.lk ↗</a></p>
        <div class="yrs">${years.map(y => { const b1 = bestPaper(H, `ol-${y}-1`), b2 = bestPaper(H, `ol-${y}-2`); return `<div class="yr${y < 2015 ? ' old' : ''}"><div class="yh"><b>${y}</b>${y < 2015 ? `<small>${__t('older syllabus', 'පැරණි විෂය නිර්දේශය', 'பழைய பாடத்திட்டம்')}</small>` : ''}</div>
          <button type="button" class="btn sm" data-pp="${y}" data-no="1">${__t('Paper I', 'I පත්‍රය', 'பகுதி I')} ${chipRes(b1)}</button><button type="button" class="btn sm" data-pp="${y}" data-no="2">${__t('Paper II', 'II පත්‍රය', 'பகுதி II')} ${chipRes(b2)}</button>${pastOf(y, 1) ? `<a class="btn sm ghost pa-link" href="#papers/ans/${y}-1">✓ ${__t('Answers', 'පිළිතුරු', 'விடைகள்')}</a>` : ''}${(OL.seedPapers || []).some(x => x.id === `seed${y}-I-${LANG}`) ? `<a class="btn sm ghost" href="#bank/p/seed${y}-I-${LANG}">📄 ${__t(`${y}-style paper`, `${y} ආකෘති පත්‍රය`, `${y} அமைப்புத் தாள்`)}</a>` : ''}</div>`; }).join('')}</div>
        <p class="pnote">${__t('Paper I: 2 hours. Paper II: 3 hours 10 minutes. Papers from 2010 to 2014 follow the older syllabus and layout: add or remove questions on the marking screen to match your paper. The app does not include the question papers themselves; they belong to the Department of Examinations.', 'I පත්‍රය: පැය 2. II පත්‍රය: පැය 3 විනාඩි 10. 2010 සිට 2014 දක්වා ප්‍රශ්න පත්‍ර පැරණි විෂය නිර්දේශය සහ ආකෘතිය අනුගමනය කරයි: ඔබේ ප්‍රශ්න පත්‍රයට ගැළපෙන සේ ලකුණු තිරයේ ප්‍රශ්න එකතු කරන්න හෝ ඉවත් කරන්න. යෙදුමේ ප්‍රශ්න පත්‍ර ඇතුළත් නැත; ඒවා විභාග දෙපාර්තමේන්තුවට අයත් ය.', 'பகுதி I: 2 மணித்தியாலம். பகுதி II: 3 மணி 10 நிமிடம். 2010 முதல் 2014 வரையான வினாத்தாள்கள் பழைய பாடத்திட்டத்தையும் அமைப்பையும் பின்பற்றுகின்றன: உங்கள் வினாத்தாளுக்கு ஏற்ப புள்ளியிடல் திரையில் வினாக்களைச் சேர்க்க அல்லது நீக்குக. செயலியில் வினாத்தாள்கள் உள்ளடக்கப்படவில்லை; அவை பரீட்சைத் திணைக்களத்திற்கு உரியவை.')}</p>`;
    } else if (tab === 'term') {
      const g = OL.get('ol-tg', String(GN)) === '11' ? '11' : '10', ty = +OL.get('ol-ty', String(Y)) || Y;
      const yrs = [Y, Y - 1, Y - 2, Y - 3];
      body = `<p class="sub">${__t('Term tests are arranged by school year, grade and term. Each one covers the units taught up to that term. Write the app’s test, or time a printed test from your school and mark it by topic.', 'වාර පරීක්ෂණ පාසල් වර්ෂය, ශ්‍රේණිය සහ වාරය අනුව සකසා ඇත. එක් එක් පරීක්ෂණය එම වාරය දක්වා උගන්වන පාඩම් ආවරණය කරයි. යෙදුමේ පරීක්ෂණය ලියන්න, නැතහොත් ඔබේ පාසලේ මුද්‍රිත පරීක්ෂණයක් කාලය ගණන් කර මාතෘකා අනුව ලකුණු කරන්න.', 'தவணைப் பரீட்சைகள் பாடசாலை ஆண்டு, தரம், தவணை அடிப்படையில் ஒழுங்குபடுத்தப்பட்டுள்ளன. ஒவ்வொன்றும் அத்தவணை வரை கற்பிக்கப்பட்ட அலகுகளை உள்ளடக்கும். செயலியின் பரீட்சையை எழுதுக, அல்லது உங்கள் பாடசாலையின் அச்சிட்ட பரீட்சையை நேரம் கணித்து தலைப்பு வாரியாகப் புள்ளியிடுக.')}</p>
        <div class="row" style="gap:10px;flex-wrap:wrap"><div class="seg" role="group" aria-label="${__t('School year', 'පාසල් වර්ෂය', 'பாடசாலை ஆண்டு')}">${yrs.map(y => `<button type="button" data-ty="${y}" class="${y === ty ? 'on' : ''}">${y}</button>`).join('')}</div>
          <div class="seg" role="group" aria-label="${__t('Grade', 'ශ්‍රේණිය', 'தரம்')}">${['10', '11'].map(x => `<button type="button" data-tg="${x}" class="${x === g ? 'on' : ''}">${esc(gLabel(x))}</button>`).join('')}</div></div>
        ${[1, 2, 3].map(t => { const key = `term-${ty}-${g}-${t}`, b = bestPaper(H, key), bp = bestPaper(H, 'p' + key), tt = OL.terms.terms(ty)[t - 1], future = !!tt && tt.a > today;
          return `<section class="card mt pcard"><div class="pc-h"><span class="pc-i">${t}</span><div><div class="h3">${termName(t)} · ${ty} · ${esc(gLabel(g))}</div><p class="sub">${__t('2 hours · Part A: 20 short questions (40 marks), Part B: 6 structured questions (60 marks).', 'පැය 2 · A කොටස: කෙටි ප්‍රශ්න 20 (ලකුණු 40), B කොටස: ව්‍යුහගත ප්‍රශ්න 6 (ලකුණු 60).', '2 மணித்தியாலம் · பகுதி A: 20 குறு வினாக்கள் (40 புள்ளிகள்), பகுதி B: 6 அமைப்பு வினாக்கள் (60 புள்ளிகள்).')}${future ? ' ' + __t('This term has not started yet.', 'මෙම වාරය තවම ආරම්භ වී නැත.', 'இத்தவணை இன்னும் தொடங்கவில்லை.') : ''}</p></div></div>
            <div class="row" style="gap:8px;flex-wrap:wrap"><button type="button" class="btn pri" data-tt="${t}">${__t('Write the app test', 'යෙදුමේ පරීක්ෂණය ලියන්න', 'செயலியின் பரீட்சையை எழுதுக')} ${chipRes(b)}</button><button type="button" class="btn" data-tp="${t}">${__t('Printed school test', 'පාසලේ මුද්‍රිත පරීක්ෂණය', 'பாடசாலை அச்சிட்ட பரீட்சை')} ${chipRes(bp)}</button></div></section>`; }).join('')}`;
    } else if (tab === 'model') {
      const g = String(GN), sets = [1, 2, 3, 4, 5, 6];
      body = `<p class="sub">${__t('Original papers written in the O/L style, with every question tagged by topic. The app marks Part A; you mark Part B step by step.', 'සා/පෙළ ආකෘතියට ලියූ මුල් ප්‍රශ්න පත්‍ර; සෑම ප්‍රශ්නයක්ම මාතෘකාව අනුව සලකුණු කර ඇත. A කොටස යෙදුම ලකුණු කරයි; B කොටස ඔබ පියවරෙන් පියවර ලකුණු කරයි.', 'சா/த பாணியில் எழுதப்பட்ட சொந்த வினாத்தாள்கள்; ஒவ்வொரு வினாவும் தலைப்பு வாரியாகக் குறிக்கப்பட்டுள்ளது. பகுதி A ஐச் செயலி புள்ளியிடும்; பகுதி B ஐ நீங்கள் படிப்படியாகப் புள்ளியிடுவீர்கள்.')} ${g === '11' ? __t('They cover Grade 10 and Grade 11, like the real exam.', 'සැබෑ විභාගය මෙන් ඒවා 10 සහ 11 ශ්‍රේණි ආවරණය කරයි.', 'உண்மையான பரீட்சை போல அவை தரம் 10, 11 இரண்டையும் உள்ளடக்கும்.') : __t('In Grade 10 they cover Grade 10 units only.', '10 ශ්‍රේණියේදී ඒවා 10 ශ්‍රේණියේ පාඩම් පමණක් ආවරණය කරයි.', 'தரம் 10 இல் அவை தரம் 10 அலகுகளை மாத்திரமே உள்ளடக்கும்.')}</p>
        <div class="seg pmseg mt" role="group" aria-label="${__t('How to write', 'ලියන ආකාරය', 'எழுதும் முறை')}">${[['exam', __t('Exam mode', 'විභාග ප්‍රකාරය', 'பரீட்சை முறை')], ['practice', __t('Practice mode', 'පුහුණු ප්‍රකාරය', 'பயிற்சி முறை')]].map(([k, l]) => `<button type="button" data-pm="${k}" class="${OL.get('ol-pmode', 'exam') === k ? 'on' : ''}" aria-pressed="${OL.get('ol-pmode', 'exam') === k}">${l}</button>`).join('')}</div>
        <p class="pnote">${OL.get('ol-pmode', 'exam') === 'exam' ? __t('Exam mode: real timings, no pausing, answers only at the end.', 'විභාග ප්‍රකාරය: සැබෑ කාලය, නැවැත්වීම නැත, පිළිතුරු අවසානයේ පමණි.', 'பரீட்சை முறை: உண்மை நேரம், இடைநிறுத்தம் இல்லை, விடைகள் இறுதியில் மட்டும்.') : __t('Practice mode: you can pause, and each Part A answer is checked straight away with the right answer.', 'පුහුණු ප්‍රකාරය: නැවැත්විය හැකි අතර A කොටසේ සෑම පිළිතුරක්ම නිවැරදි පිළිතුර සමඟ වහාම පරීක්ෂා කෙරේ.', 'பயிற்சி முறை: இடைநிறுத்தலாம்; பகுதி A இன் ஒவ்வொரு விடையும் உடனே சரியான விடையுடன் சரிபார்க்கப்படும்.')}</p>
        ${[['ol1', 'I', __t('2 hours · Part A: 25 short questions (50 marks), Part B: 5 structured questions (50 marks).', 'පැය 2 · A කොටස: කෙටි ප්‍රශ්න 25 (ලකුණු 50), B කොටස: ව්‍යුහගත ප්‍රශ්න 5 (ලකුණු 50).', '2 மணித்தியாலம் · பகுதி A: 25 குறு வினாக்கள் (50 புள்ளிகள்), பகுதி B: 5 அமைப்பு வினாக்கள் (50 புள்ளிகள்).')], ['ol2', 'II', __t('3 hours 10 minutes · Section A and Section B: 6 questions each, answer any 5 from each (10 marks each).', 'පැය 3 විනාඩි 10 · A සහ B කොටස්: එක් එක් කොටසේ ප්‍රශ්න 6 කින් ඕනෑම 5 කට පිළිතුරු (එකකට ලකුණු 10).', '3 மணி 10 நிமிடம் · பிரிவு A, பிரிவு B: ஒவ்வொன்றிலும் 6 வினாக்கள், ஒவ்வொன்றிலிருந்தும் ஏதேனும் 5 இற்கு விடை (ஒவ்வொன்றும் 10 புள்ளிகள்).')]].map(([k, ic, d]) => `<section class="card mt pcard"><div class="pc-h"><span class="pc-i">${ic}</span><div><div class="h3">${K[k].title}</div><p class="sub">${d}</p></div></div>
          <div class="sets">${sets.map(n => `<button type="button" class="btn sm" data-ms="${k}" data-set="${n}">${__t('Set', 'කට්ටලය', 'தொகுதி')} ${n} ${chipRes(bestPaper(H, `${k}-set${n}-${g}`))}</button>`).join('')}</div></section>`).join('')}`;
    } else {
      const list = topicTotals(H);
      body = list.length ? `<section class="card mt"><div class="h3">${__t('What to study next', 'ඊළඟට පාඩම් කළ යුත්තේ කුමක්ද', 'அடுத்து எதைப் படிக்க வேண்டும்')}</div>${topicAdvice(list, 4)}</section>
        <section class="card mt"><div class="h3">${__t('Every topic, weakest first', 'සියලු මාතෘකා, දුර්වලම ඒවා මුලින්', 'எல்லாத் தலைப்புகளும், பலவீனமானவை முதலில்')}</div><p class="sub">${__t('From all your papers. Newer papers count a little more.', 'ඔබේ සියලු ප්‍රශ්න පත්‍රවලින්. නව ප්‍රශ්න පත්‍රවලට මඳක් වැඩි බරක් ඇත.', 'உங்கள் எல்லா வினாத்தாள்களிலிருந்தும். புதிய வினாத்தாள்கள் சற்று அதிகம் கணக்கிடப்படும்.')}</p>${topicRows(list)}</section>`
        : `<section class="card mt"><p class="sub">${__t('Write a paper to see your results topic by topic.', 'මාතෘකා අනුව ඔබේ ප්‍රතිඵල දැකීමට ප්‍රශ්න පත්‍රයක් ලියන්න.', 'தலைப்பு வாரியாக உங்கள் முடிவுகளைக் காண ஒரு வினாத்தாளை எழுதுக.')}</p></section>`;
      body += `<section class="card mt"><div class="h3">${__t('My papers', 'මගේ ප්‍රශ්න පත්‍ර', 'எனது வினாத்தாள்கள்')}</div>
        ${H.length ? `<div class="phist">${H.slice().reverse().map(h => `<div class="ph"><span class="band b${h.band}">${h.band}</span><span class="t"><b>${esc(h.title)}</b><small>${fmtD(new Date(h.t), 1)} · ${h.mins} ${__t('min', 'මිනි.', 'நிமி.')}${h.timeUp ? ' · ' + __t('time ran out', 'කාලය අවසන් විය', 'நேரம் முடிந்தது') : ''}</small></span><b class="sc">${h.score}/${h.max}</b></div>`).join('')}</div>
          <p class="pnote">${__t('The letter is a rough guide from the usual O/L grade bands (A 75, B 65, C 50, S 35). The real grade combines both papers and the examiners’ marking.', 'අකුර සාමාන්‍ය සා/පෙළ ශ්‍රේණි පරාස (A 75, B 65, C 50, S 35) අනුව දළ මාර්ගෝපදේශයකි. සැබෑ ශ්‍රේණිය ප්‍රශ්න පත්‍ර දෙකම සහ පරීක්ෂකයන්ගේ ලකුණු දීම ඒකාබද්ධ කරයි.', 'எழுத்து வழக்கமான சா/த தர வரம்புகளிலிருந்து (A 75, B 65, C 50, S 35) ஒரு தோராயமான வழிகாட்டி. உண்மையான தரம் இரண்டு வினாத்தாள்களையும் பரீட்சகர்களின் புள்ளியிடலையும் இணைக்கும்.')}</p>`
          : `<p class="sub">${__t('No papers yet. Your results will appear here.', 'තවම ප්‍රශ්න පත්‍ර නැත. ඔබේ ප්‍රතිඵල මෙහි දිස් වේ.', 'இன்னும் வினாத்தாள்கள் இல்லை. உங்கள் முடிவுகள் இங்கே தோன்றும்.')}</p>`}</section>`;
    }
    page.innerHTML = `<h1 class="title">${__t('Papers', 'ප්‍රශ්න පත්‍ර', 'வினாத்தாள்கள்')}</h1>
      <p class="sub">${__t('Write papers under exam conditions: a timer runs, answers are shown only at the end, and no calculator.', 'විභාග තත්ත්වයන් යටතේ ප්‍රශ්න පත්‍ර ලියන්න: කාල ගණකයක් ක්‍රියා කරයි, පිළිතුරු පෙන්වන්නේ අවසානයේ පමණි, ගණක යන්ත්‍ර නැත.', 'பரீட்சை நிலைமைகளின் கீழ் வினாத்தாள்களை எழுதுக: நேரக் கணிப்பான் ஓடும், விடைகள் இறுதியில் மாத்திரமே காட்டப்படும், கணிப்பான் இல்லை.')}</p>
      ${s && s.phase !== 'done' ? `<section class="card mt resume"><div class="row sb" style="gap:10px;flex-wrap:wrap"><div><b>${esc(s.title)}</b><div class="sub" style="margin:2px 0 0">${['A', 'B', 'printed'].includes(s.phase) ? __t(`${fmtT(left(s))} left`, `${fmtT(left(s))} ඉතිරියි`, `${fmtT(left(s))} உள்ளது`) : s.phase === 'read' ? __t('Reading time', 'කියවීමේ කාලය', 'வாசிப்பு நேரம்') : s.phase === 'ready' ? __t('Not started yet', 'තවම ආරම්භ කර නැත', 'இன்னும் தொடங்கவில்லை') : __t('Ready to mark', 'ලකුණු දීමට සූදානම්', 'புள்ளியிடத் தயார்')}</div></div>
        <div class="row" style="gap:8px"><a class="btn pri" href="#papers/go">${__t('Continue', 'දිගටම කරන්න', 'தொடர்க')}</a><button type="button" class="btn ghost" id="pDrop">${__t('Abandon', 'අත්හරින්න', 'கைவிடுக')}</button></div></div></section>` : ''}
      <a class="card mt bk-entry" href="#bank"><b>📚 ${__t('Paper bank', 'ප්‍රශ්න පත්‍ර බැංකුව', 'வினாத்தாள் வங்கி')}</b><small>${__t('Past, term and model papers with answers, added by teachers', 'ගුරුවරුන් එක් කළ, පිළිතුරු සහිත පසුගිය, වාර සහ ආදර්ශ ප්‍රශ්න පත්‍ර', 'ஆசிரியர்கள் சேர்த்த, விடைகளுடனான கடந்தகால, தவணை, மாதிரி வினாத்தாள்கள்')}</small></a>
      <div class="seg ptabs mt" data-swipe role="tablist">${TABS.map(([k, l]) => `<a role="tab" href="#papers/${k}" class="${k === tab ? 'on' : ''}" aria-selected="${k === tab}">${l}</a>`).join('')}</div>
      ${body}`;
    const go = fn => () => {
      const cur = pGet();
      if (cur && cur.phase !== 'done' && !confirm(__t('Abandon the paper in progress and start a new one?', 'දැනට ලියමින් පවතින ප්‍රශ්න පත්‍රය අත්හැර නව එකක් අරඹන්නද?', 'நடைபெறும் வினாத்தாளைக் கைவிட்டு புதியதைத் தொடங்கவா?'))) return;
      fn(); warned = {}; location.hash = '#papers/go';
    };
    page.querySelectorAll('[data-pp]').forEach(b => b.onclick = go(() => { const y = +b.dataset.pp, no = +b.dataset.no;
      startPrinted({ src: 'ol', y, no, pkey: `ol-${y}-${no}`, mins: pastOf(y, no) ? pastOf(y, no).mins : no === 1 ? 120 : 190, title: __t(`O/L ${y} past paper – Paper ${no === 1 ? 'I' : 'II'}`, `${y} සා/පෙළ පසුගිය ප්‍රශ්න පත්‍රය – ${no === 1 ? 'I' : 'II'} පත්‍රය`, `${y} சா/த கடந்தகால வினாத்தாள் – பகுதி ${no === 1 ? 'I' : 'II'}`) }); }));
    if (tab === 'ol' && OL.pdf) OL.pdf.keys().then(ks => ks.forEach(k => { const m = /^ol-(\d+)-(\d)$/.exec(k), b = m && page.querySelector(`[data-pp="${m[1]}"][data-no="${m[2]}"]`); if (b) { b.insertAdjacentHTML('afterbegin', '<span aria-hidden="true">📄</span> '); b.title = __t('The paper is on this device', 'ප්‍රශ්න පත්‍රය මෙම උපාංගයේ ඇත', 'வினாத்தாள் இச்சாதனத்தில் உள்ளது'); } }));
    page.querySelectorAll('[data-ty]').forEach(b => b.onclick = () => { OL.set('ol-ty', b.dataset.ty); papersPage('term'); });
    page.querySelectorAll('[data-tg]').forEach(b => b.onclick = () => { OL.set('ol-tg', b.dataset.tg); papersPage('term'); });
    const tg = () => OL.get('ol-tg', String(GN)) === '11' ? '11' : '10', ty = () => +OL.get('ol-ty', String(OL.terms.today().getFullYear())) || OL.terms.today().getFullYear();
    page.querySelectorAll('[data-tt]').forEach(b => b.onclick = go(() => buildPaper('term', +b.dataset.tt, { g: tg(), y: ty() })));
    page.querySelectorAll('[data-tp]').forEach(b => b.onclick = go(() => { const t = +b.dataset.tp, g = tg(), y = ty();
      startPrinted({ src: 'term', y, g, term: t, no: 0, pkey: `pterm-${y}-${g}-${t}`, mins: 120, title: __t(`School ${termName(t)} test ${y} · Grade ${g}`, `පාසල් ${y} ${termName(t)} පරීක්ෂණය · ${g} ශ්‍රේණිය`, `பாடசாலை ${y} ${termName(t)} பரீட்சை · தரம் ${g}`) }); }));
    page.querySelectorAll('[data-ms]').forEach(b => b.onclick = go(() => buildPaper(b.dataset.ms, 0, { set: +b.dataset.set, g: String(GN), mode: OL.get('ol-pmode', 'exam') })));
    page.querySelectorAll('[data-pm]').forEach(b => b.onclick = () => { OL.set('ol-pmode', b.dataset.pm); papersPage('model'); });
    const dr = $('#pDrop'); if (dr) dr.onclick = () => { if (confirm(__t('Abandon this paper? It will not be saved.', 'මෙම ප්‍රශ්න පත්‍රය අත්හරින්නද? එය සුරැකෙන්නේ නැත.', 'இந்த வினாத்தாளைக் கைவிடவா? அது சேமிக்கப்படாது.'))) { pSet(null); paperTimer(); papersPage(tab); } };
    document.title = `${__t('Papers', 'ප්‍රශ්න පත්‍ර', 'வினாத்தாள்கள்')} – EduLab OL`;
  }

  function paperRun() {
    const s = pGet();
    if (!s || s.phase === 'done') { location.hash = '#papers'; return; }
    paperTimer();
    const bar = `<div class="pbar"><div><b>${esc(s.title)}</b><small>${__t('No calculator. Answers are shown at the end.', 'ගණක යන්ත්‍ර නැත. පිළිතුරු අවසානයේ පෙන්වයි.', 'கணிப்பான் இல்லை. விடைகள் இறுதியில் காட்டப்படும்.')}</small></div>
      ${['A', 'B', 'printed'].includes(s.phase) ? `<div class="pclock"><span id="ptBig">${fmtT(left(s))}</span>${s.mode === 'exam' ? `<span class="pmode">${__t('Exam mode', 'විභාග ප්‍රකාරය', 'பரீட்சை முறை')}</span>` : ''}<button type="button" class="btn sm ghost${s.mode === 'exam' ? ' hide' : ''}" id="pPause" title="${__t('Pausing is not allowed in the real exam', 'සැබෑ විභාගයේදී නැවැත්වීමට ඉඩ නැත', 'உண்மையான பரீட்சையில் இடைநிறுத்த அனுமதி இல்லை')}">${s.pauseAt ? __t('Resume', 'නැවත අරඹන්න', 'தொடர்க') : __t('Pause', 'නවත්වන්න', "நிறுத்துக")}</button></div>` : ''}</div>`;
    const wirePause = () => { const pb = $('#pPause'); if (pb) pb.onclick = () => { const x = pGet(); if (x.pauseAt) { x.paused += Date.now() - x.pauseAt; x.pauseAt = 0; } else x.pauseAt = Date.now(); pSet(x); paperRun(); }; };

    /* the real paper: official download links, the student's own PDF kept on this device, and the marking scheme */
    const OFFICIAL = 'https://e-thaksalawa.moe.gov.lk/lcms/course/section.php?id=14674', DOE = 'https://www.doenets.lk';
    const pdfBox = (key, what) => `<div class="pdfrow" data-pdf="${key}"><span class="pdfname" data-pn="${key}"></span>
      <button type="button" class="btn sm pri" data-pv="${key}" hidden>📄 ${what === 'ms' ? __t('Open the marking scheme', 'ලකුණු දීමේ පටිපාටිය විවෘත කරන්න', 'புள்ளியிடல் திட்டத்தைத் திறக்க') : __t('Open the paper', 'ප්‍රශ්න පත්‍රය විවෘත කරන්න', 'வினாத்தாளைத் திறக்க')}</button>
      <button type="button" class="btn sm" data-pa="${key}">${what === 'ms' ? __t('Add the marking scheme PDF', 'ලකුණු දීමේ පටිපාටියේ PDF එක් කරන්න', 'புள்ளியிடல் திட்டத்தின் PDF ஐச் சேர்க்க') : __t('Add the paper PDF', 'ප්‍රශ්න පත්‍රයේ PDF එක් කරන්න', 'வினாத்தாளின் PDF ஐச் சேர்க்க')}</button>
      <button type="button" class="btn sm ghost" data-pd="${key}" hidden>${__t('Remove', 'ඉවත් කරන්න', 'நீக்குக')}</button></div>`;
    const wirePdf = () => page.querySelectorAll('[data-pdf]').forEach(async row => {
      const key = row.dataset.pdf, show = async () => {
        const rec = await OL.pdf.get(key);
        row.querySelector('[data-pv]').hidden = !rec; row.querySelector('[data-pd]').hidden = !rec;
        row.querySelector('[data-pa]').textContent = rec ? __t('Choose another file', 'වෙනත් ගොනුවක් තෝරන්න', 'வேறு கோப்பைத் தெரிவுசெய்க') : row.querySelector('[data-pa]').textContent;
        row.querySelector('[data-pn]').textContent = rec ? `${rec.name} · ${Math.max(1, Math.round(rec.size / 1024))} KB · ${__t('kept on this device', 'මෙම උපාංගයේ තබා ඇත', 'இச்சாதனத்தில் வைக்கப்பட்டுள்ளது')}` : '';
        return rec;
      };
      await show();
      row.querySelector('[data-pv]').onclick = async () => { const rec = await OL.pdf.get(key); if (rec) OL.pdf.view(rec.blob, s.title); };
      row.querySelector('[data-pd]').onclick = async () => { await OL.pdf.del(key); row.querySelector('[data-pa]').textContent = __t('Add the PDF', 'PDF එක් කරන්න', 'PDF ஐச் சேர்க்க'); show(); };
      row.querySelector('[data-pa]').onclick = async () => {
        const f = await OL.pdf.pick(); if (!f) return;
        try { await OL.pdf.save(key, f); } catch (e) { toast(__t('This file could not be kept on this device.', 'මෙම ගොනුව මෙම උපාංගයේ තබා ගත නොහැකි විය.', 'இக்கோப்பை இச்சாதனத்தில் வைக்க முடியவில்லை.')); OL.pdf.view(f, s.title); return; }
        await show(); if (!key.endsWith('-ms')) OL.pdf.view(f, s.title);
      };
    });
    const pk = pkeyOf(s) || 'paper';
    if (s.phase === 'ready') {
      page.innerHTML = `<div class="crumb"><a href="#papers">${__t('Papers', 'ප්‍රශ්න පත්‍ර', 'வினாத்தாள்கள்')}</a></div>
        <h1 class="title">${esc(s.title)}</h1>
        <section class="card mt"><div class="h3">${__t('1. Get the real paper', '1. සැබෑ ප්‍රශ්න පත්‍රය ලබා ගන්න', '1. உண்மையான வினாத்தாளைப் பெறுக')}</div>
          <p class="sub">${s.src === 'ol' ? __t('Download this year’s Mathematics paper (in your medium) and its marking scheme free from the Ministry of Education’s e-thaksalawa site or the Department of Examinations, then add the PDF here. It is kept only on this device and opens inside the app while the timer runs. A printed copy works too.', 'මෙම වර්ෂයේ ගණිතය ප්‍රශ්න පත්‍රය (ඔබේ මාධ්‍යයෙන්) සහ එහි ලකුණු දීමේ පටිපාටිය අධ්‍යාපන අමාත්‍යාංශයේ ඊ-තක්සලාව වෙබ් අඩවියෙන් හෝ විභාග දෙපාර්තමේන්තුවෙන් නොමිලේ බාගත කර, PDF ගොනුව මෙහි එක් කරන්න. එය මෙම උපාංගයේ පමණක් තබා ඇති අතර කාල ගණකය ක්‍රියාත්මක වන අතරතුර යෙදුම තුළ විවෘත වේ. මුද්‍රිත පිටපතක් ද භාවිත කළ හැකිය.', 'இந்த ஆண்டின் கணித வினாத்தாளையும் (உங்கள் மொழிமூலத்தில்) அதன் புள்ளியிடல் திட்டத்தையும் கல்வி அமைச்சின் இ-தக்சலாவ இணையத்தளத்திலிருந்து அல்லது பரீட்சைத் திணைக்களத்திலிருந்து இலவசமாகப் பதிவிறக்கி, PDF ஐ இங்கே சேர்க்குக. அது இச்சாதனத்தில் மாத்திரம் வைக்கப்பட்டு, நேரக் கணிப்பான் ஓடும்போது செயலிக்குள் திறக்கும். அச்சிட்ட பிரதியையும் பயன்படுத்தலாம்.') : __t('Use the term test from your school, or a provincial term paper from e-thaksalawa. Add its PDF here to open it inside the app, or use a printed copy.', 'ඔබේ පාසලේ වාර පරීක්ෂණය හෝ ඊ-තක්සලාවේ පළාත් වාර ප්‍රශ්න පත්‍රයක් භාවිත කරන්න. යෙදුම තුළ විවෘත කිරීමට එහි PDF මෙහි එක් කරන්න, නැතහොත් මුද්‍රිත පිටපතක් භාවිත කරන්න.', 'உங்கள் பாடசாலையின் தவணைப் பரீட்சையை அல்லது இ-தக்சலாவவில் உள்ள மாகாணத் தவணை வினாத்தாளைப் பயன்படுத்துக. செயலிக்குள் திறக்க அதன் PDF ஐ இங்கே சேர்க்குக, அல்லது அச்சிட்ட பிரதியைப் பயன்படுத்துக.')}</p>
          <div class="row" style="gap:8px;flex-wrap:wrap"><a class="btn sm" href="${OFFICIAL}" target="_blank" rel="noopener">e-thaksalawa ↗</a><a class="btn sm ghost" href="${DOE}" target="_blank" rel="noopener">doenets.lk ↗</a></div>
          ${pdfBox(pk, 'paper')}${pdfBox(pk + '-ms', 'ms')}</section>
        <section class="card mt"><div class="h3">${__t('2. Write it under exam conditions', '2. විභාග තත්ත්වයන් යටතේ ලියන්න', '2. பரீட்சை நிலைமைகளின் கீழ் எழுதுக')}</div>
          <p class="sub">${__t(`You have ${s.mins >= 180 ? '3 hours 10 minutes' : '2 hours'}. No calculator. Write your answers on paper. The phone vibrates at 30, 10, 5 and 1 minutes left.`, `ඔබට ${s.mins >= 180 ? 'පැය 3 විනාඩි 10' : 'පැය 2'} ක් ඇත. ගණක යන්ත්‍ර නැත. පිළිතුරු කඩදාසියක ලියන්න. මිනිත්තු 30, 10, 5 සහ 1 ඉතිරි වූ විට දුරකථනය කම්පනය වේ.`, `உங்களுக்கு ${s.mins >= 180 ? '3 மணி 10 நிமிடம்' : '2 மணித்தியாலம்'} உள்ளது. கணிப்பான் இல்லை. விடைகளைத் தாளில் எழுதுக. 30, 10, 5, 1 நிமிடங்கள் இருக்கும்போது தொலைபேசி அதிரும்.`)}</p>
          <button type="button" class="btn pri" id="pGo">⏱ ${__t('Start the timer', 'කාල ගණකය අරඹන්න', 'நேரக் கணிப்பானைத் தொடங்குக')}</button></section>`;
      wirePdf();
      $('#pGo').onclick = async () => { const x = pGet(); x.start = Date.now(); x.paused = 0; x.pauseAt = 0; x.phase = x.read ? 'read' : 'printed'; x.readStart = Date.now(); pSet(x); warned = {}; paperRun(); const rec = await OL.pdf.get(pk); if (rec) OL.pdf.view(rec.blob, s.title); };
      return;
    }
    if (s.phase === 'printed') {
      page.innerHTML = `<div class="crumb"><a href="#papers">${__t('Papers', 'ප්‍රශ්න පත්‍ර', 'வினாத்தாள்கள்')}</a></div>${bar}
        <section class="card mt bigclock"><p class="sub">${__t('Write the paper now. Keep your phone face down; it will vibrate at 30, 10, 5 and 1 minutes left.', 'දැන් ප්‍රශ්න පත්‍රය ලියන්න. දුරකථනය මුහුණත පහළට තබන්න; මිනිත්තු 30, 10, 5 සහ 1 ඉතිරි වූ විට එය කම්පනය වේ.', 'இப்போது வினாத்தாளை எழுதுக. தொலைபேசியைக் கவிழ்த்து வையுங்கள்; 30, 10, 5, 1 நிமிடங்கள் இருக்கும்போது அதிரும்.')}</p>
          ${pdfBox(pk, 'paper')}
          <button type="button" class="btn pri mt" id="pDone">${__t('I have finished', 'මම අවසන් කළා', 'நான் முடித்துவிட்டேன்')}</button></section>`;
      wirePause(); wirePdf();
      $('#pDone').onclick = () => { const x = pGet(); x.used = Math.round((x.mins * MIN - left(x)) / MIN); x.phase = 'enter'; pSet(x); paperRun(); };
      return;
    }
    if (s.phase === 'enter') {
      if (!s.rows) { s.src = s.src || 'ol'; s.rows = rowsFor(s.src, s.no || 1, s.y); }   // a paper started in an older version
      const gs = s.src === 'term' ? [s.g] : ['10', '11'], best5 = s.src === 'ol' && s.no === 2, guide = s.src === 'ol' && pastOf(s.y, s.no);
      const rowsHTML = () => s.rows.map((r, i) => `<div class="erow"><b class="en">${esc(r.n)}</b>
        <select data-et="${i}" aria-label="${__t(`Topic of question ${r.n}`, `${r.n} ප්‍රශ්නයේ මාතෘකාව`, `வினா ${r.n} இன் தலைப்பு`)}"><option value="">${__t('Topic…', 'මාතෘකාව…', 'தலைப்பு…')}</option>${topicOpts(r.t, gs)}</select>
        <span class="em"><input type="number" data-eg="${i}" min="0" max="${r.max}" step="1" inputmode="numeric" value="${r.got}" placeholder="–" aria-label="${__t(`Marks for question ${r.n}`, `${r.n} ප්‍රශ්නයේ ලකුණු`, `வினா ${r.n} இன் புள்ளிகள்`)}"><small>/ ${r.max}</small></span>
        ${guide ? `<button type="button" class="btn sm ghost" data-ans="${i}" aria-expanded="false">${__t('Answer', 'පිළිතුර', 'விடை')}</button>` : `<button type="button" class="btn sm ghost" data-ex="${i}" aria-label="${__t('Remove', 'ඉවත් කරන්න', 'நீக்குக')}">×</button>`}</div>${guide ? `<div class="pans" id="pans${i}" hidden></div>` : ''}`).join('');
      page.innerHTML = `<div class="crumb"><a href="#papers">${__t('Papers', 'ප්‍රශ්න පත්‍ර', 'வினாத்தாள்கள்')}</a></div>${bar}
        <section class="card mt"><div class="h3">${__t('Mark your paper question by question', 'ඔබේ ප්‍රශ්න පත්‍රය ප්‍රශ්නයෙන් ප්‍රශ්නයට ලකුණු කරන්න', 'உங்கள் வினாத்தாளை வினா வினாவாகப் புள்ளியிடுக')}</div>
          <p class="sub">${__t('Use the official marking scheme or ask your teacher. Choose the topic of each question so the app can find your weak topics. Leave the marks empty for a question you did not attempt.', 'නිල ලකුණු දීමේ පටිපාටිය භාවිත කරන්න, නැතහොත් ගුරුවරයාගෙන් අසන්න. ඔබේ දුර්වල මාතෘකා සොයා ගැනීමට එක් එක් ප්‍රශ්නයේ මාතෘකාව තෝරන්න. ඔබ උත්සාහ නොකළ ප්‍රශ්නයක ලකුණු හිස්ව තබන්න.', 'உத்தியோகபூர்வ புள்ளியிடல் திட்டத்தைப் பயன்படுத்துக அல்லது உங்கள் ஆசிரியரிடம் கேளுங்கள். உங்கள் பலவீனமான தலைப்புகளைக் கண்டறிய ஒவ்வொரு வினாவின் தலைப்பையும் தெரிவுசெய்க. முயற்சிக்காத வினாவின் புள்ளிகளை வெறுமையாக விடுக.')}${best5 ? ' ' + __t('Only your best five in each section count.', 'එක් එක් කොටසේ ඔබේ හොඳම පහ පමණක් ගණන් ගැනේ.', 'ஒவ்வொரு பிரிவிலும் உங்கள் சிறந்த ஐந்து மாத்திரமே கணக்கிடப்படும்.') : ''}</p>
          ${pdfBox(pk + '-ms', 'ms')}
          <div class="tnums"><div><b id="eTot">0</b><span>${__t('Total so far', 'මෙතෙක් එකතුව', 'இதுவரை மொத்தம்')}</span></div></div>
          <div class="erows" id="eRows">${rowsHTML()}</div>
          <div class="row" style="gap:8px;flex-wrap:wrap;margin-top:10px"><button type="button" class="btn sm" data-add="2">+ ${__t('Short question (2 marks)', 'කෙටි ප්‍රශ්නයක් (ලකුණු 2)', 'குறு வினா (2 புள்ளிகள்)')}</button><button type="button" class="btn sm" data-add="10">+ ${__t('Structured question (10 marks)', 'ව්‍යුහගත ප්‍රශ්නයක් (ලකුණු 10)', 'அமைப்பு வினா (10 புள்ளிகள்)')}</button></div>
          <p class="err" id="mErr"></p><button type="button" class="btn pri" id="mSave">${__t('Save result', 'ප්‍රතිඵලය සුරකින්න', 'முடிவைச் சேமிக்க')}</button></section>`;
      const keep = () => { const x = pGet(); if (x) { x.rows = s.rows; pSet(x); } };
      const score = () => {
        const v = r => r.got === '' ? 0 : +r.got;
        if (best5) { const top = p => s.rows.filter(r => r.n[0] === p).map(v).sort((a, b) => b - a).slice(0, 5).reduce((t, x) => t + x, 0); return [top('A') + top('B'), 100]; }
        return [s.rows.reduce((t, r) => t + v(r), 0), s.rows.reduce((t, r) => t + r.max, 0)];
      };
      const upd = () => { const [a, m] = score(); $('#eTot').textContent = `${a}/${m}`; };
      const wire = () => {
        page.querySelectorAll('[data-et]').forEach(e => e.onchange = () => { s.rows[+e.dataset.et].t = e.value; keep(); });
        page.querySelectorAll('[data-eg]').forEach(e => e.oninput = () => { const r = s.rows[+e.dataset.eg]; r.got = e.value === '' ? '' : Math.max(0, Math.min(r.max, Math.round(+e.value) || 0)); keep(); upd(); });
        page.querySelectorAll('[data-ex]').forEach(b => b.onclick = () => { s.rows.splice(+b.dataset.ex, 1); keep(); $('#eRows').innerHTML = rowsHTML(); wire(); upd(); });
        page.querySelectorAll('[data-ans]').forEach(b => b.onclick = () => {
          const i = +b.dataset.ans, box = $('#pans' + i), it = guide.items.find(x => x.n === s.rows[i].n), open = box.hidden;
          if (open && !box.innerHTML && it) box.innerHTML = ansHTML(it);
          box.hidden = !open; b.setAttribute('aria-expanded', String(open));
        });
      };
      page.querySelectorAll('[data-add]').forEach(b => b.onclick = () => { const m = +b.dataset.add, p = m === 2 ? 'A' : 'B', n = s.rows.filter(r => r.n[0] === p).length + 1; s.rows.push({ n: p + n, max: m, t: '', got: '' }); keep(); $('#eRows').innerHTML = rowsHTML(); wire(); upd(); });
      wire(); upd(); wirePdf();
      $('#mSave').onclick = () => {
        if (!s.rows.some(r => r.got !== '')) { $('#mErr').textContent = __t('Enter the marks for at least one question.', 'අවම වශයෙන් එක් ප්‍රශ්නයකට ලකුණු ඇතුළත් කරන්න.', 'குறைந்தது ஒரு வினாவிற்காவது புள்ளிகளை உள்ளிடுக.'); return; }
        const T = {}; s.rows.forEach(r => { if (r.t && r.got !== '') addT(T, r.t, +r.got, r.max); });
        Object.entries(T).forEach(([k, v]) => { if (v[0] / v[1] < 0.5) cueDueUnit(k); });
        const [a, m] = score();
        saveResult(s, a, m, s.used != null ? s.used : s.mins, T);
      };
      return;
    }
    const QS = s.A ? paperQs(s) : [], BS = s.B ? paperB(s) : [], K = KINDS()[s.kind] || {};
    const norm = t => String(t == null ? '' : t).toLowerCase().replace(/<[^>]+>/g, '').replace(/[−–]/g, '-').replace(/×/g, 'x').replace(/\s+/g, '').replace(/^rs\.?/, '').replace(/[.,]$/, '');
    const same = (a, b) => { const x = norm(a), y = norm(b); if (!x) return false; if (x === y) return true; const nx = parseFloat(x), ny = parseFloat(y); return isFinite(nx) && isFinite(ny) && Math.abs(nx - ny) < 1e-9 && x.replace(/^[-\d.]+/, '') === y.replace(/^[-\d.]+/, '').slice(0, x.replace(/^[-\d.]+/, '').length); };
    /* Part A marks for one question: choices are marked by the app; a written answer is marked by the app when it matches, otherwise by the student */
    const aMark = k => { const q = QS[k]; if (!q) return 0; if (!s.sa) return s.ans[k] === q.a ? 2 : 0; if (same(s.txt[k], q.o[q.a])) return 2; return +(s.self[k] || 0); };
    const answered = k => s.sa ? !!String(s.txt[k] || '').trim() : s.ans[k] !== undefined;

    /* Paper II reading time: 10 minutes to read every question and choose five from each section, no writing */
    if (s.phase === 'read') {
      const RD = s.read * MIN, rleft = () => RD - (Date.now() - s.readStart);
      const startWriting = () => { clearInterval(window.__rdT); const x = pGet(); if (!x || x.phase !== 'read') return; x.phase = x.kind === 'printed' ? 'printed' : 'B'; x.start = Date.now(); x.paused = 0; x.pauseAt = 0; pSet(x); warned = {}; paperRun(); window.scrollTo(0, 0); };
      if (rleft() <= 0) return startWriting();
      const L2 = ['a', 'b', 'c', 'd'], qRead = (b, k) => `<section class="card mt sq"><div class="row sb"><b>${k + 1}.</b><span class="chip">${esc(strip(b.u.t))}</span></div><ol class="sqp">${b.parts.map((p, j) => `<li><b>(${L2[j]})</b> ${esc(p.q)}</li>`).join('')}</ol></section>`;
      page.innerHTML = `<div class="crumb"><a href="#papers">${__t('Papers', 'ප්‍රශ්න පත්‍ර', 'வினாத்தாள்கள்')}</a></div>
        <section class="card mt rdbox"><small>${__t('READING TIME', 'කියවීමේ කාලය', 'வாசிப்பு நேரம்')}</small><b id="pRead">${fmtT(rleft())}</b>
          <p class="sub">${__t('Read every question and choose the five you will answer in each section. Do not start writing yet; the 3-hour writing time begins after this.', 'සියලු ප්‍රශ්න කියවා එක් එක් කොටසින් ඔබ පිළිතුරු දෙන ප්‍රශ්න පහ තෝරන්න. තවම ලිවීම අරඹන්න එපා; පැය 3 ලිවීමේ කාලය මෙයින් පසු ආරම්භ වේ.', 'எல்லா வினாக்களையும் வாசித்து ஒவ்வொரு பிரிவிலும் விடையளிக்கும் ஐந்தைத் தெரிவுசெய்க. இன்னும் எழுதத் தொடங்காதீர்; 3 மணி எழுதும் நேரம் இதன் பின் தொடங்கும்.')}</p>
          <button type="button" class="btn pri" id="pWrite">✎ ${__t('Start writing now', 'දැන් ලිවීම අරඹන්න', 'இப்போது எழுதத் தொடங்குக')}</button></section>
        ${s.kind === 'printed' ? `<section class="card mt">${pdfBox(pkeyOf(s) || 'paper', 'paper')}</section>` : `<h2 class="parth">${__t('Section A', 'A කොටස', 'பிரிவு A')}</h2>${BS.slice(0, 6).map(qRead).join('')}<h2 class="parth">${__t('Section B', 'B කොටස', 'பிரிவு B')}</h2>${BS.slice(6).map((b, k) => qRead(b, k + 6)).join('')}`}`;
      if (s.kind === 'printed') wirePdf();
      $('#pWrite').onclick = startWriting;
      clearInterval(window.__rdT);
      window.__rdT = setInterval(() => { const el = $('#pRead'); if (!el) { clearInterval(window.__rdT); return; } const l = rleft(); el.textContent = fmtT(l); if (l <= 0) startWriting(); }, 1000);
      return;
    }

    if (s.phase === 'A') {
      const i = Math.min(s.cur || 0, QS.length - 1), q = QS[i], mine = s.ans[i];
      page.innerHTML = `<div class="crumb"><a href="#papers">${__t('Papers', 'ප්‍රශ්න පත්‍ර', 'வினாத்தாள்கள்')}</a></div>${bar}
        <div class="pnav" aria-label="${__t('Questions', 'ප්‍රශ්න', 'வினாக்கள்')}">${QS.map((_, k) => `<button type="button" data-q="${k}" class="${k === i ? 'cur ' : ''}${answered(k) ? 'done ' : ''}${s.flag[k] ? 'flag' : ''}">${k + 1}</button>`).join('')}</div>
        <div class="qcard in mt"><div class="qn"><span><span class="chip">${__t('Part A', 'A කොටස', 'பகுதி A')}</span> ${__t(`Question ${i + 1} of ${QS.length}`, `ප්‍රශ්න ${QS.length} න් ${i + 1}`)} · ${__t('2 marks', 'ලකුණු 2', '2 புள்ளிகள்')}</span>
          <button type="button" class="btn sm ghost" id="pFlag" aria-pressed="${!!s.flag[i]}">${s.flag[i] ? '⚑ ' + __t('Flagged', 'සලකුණු කළා', 'குறிக்கப்பட்டது') : '⚐ ' + __t('Flag', 'සලකුණු කරන්න', 'குறிக்க')}</button></div>
          <div class="qq">${esc(q.q)}</div>${q.fig ? `<div class="qfig">${figSVG(q.fig)}</div>` : ''}
          ${s.sa ? `<label class="sa-in"><span>${__t('Your answer', 'ඔබේ පිළිතුර', 'உங்கள் விடை')}</span><input type="text" id="pSA" value="${esc(s.txt[i] || '')}" autocomplete="off" spellcheck="false" placeholder="${__t('Final answer with its unit; working on paper', 'ඒකකය සමඟ අවසන් පිළිතුර; ගණනය කඩදාසියේ', 'அலகுடன் இறுதி விடை; வேலை தாளில்')}"${s.mode === 'practice' && s.chk[i] ? ' readonly' : ''}></label>
            ${s.mode === 'practice' ? (s.chk[i] ? `<div class="fb ${same(s.txt[i], q.o[q.a]) ? 'ok' : 'no'}">${same(s.txt[i], q.o[q.a]) ? '✓ ' + __t('Correct', 'නිවැරදියි', 'சரி') : '✗ ' + __t('The answer is', 'පිළිතුර', 'விடை')} <b class="math">${esc(q.o[q.a])}</b>${q.e ? `<p>${esc(q.e)}</p>` : ''}</div>` : `<button type="button" class="btn sm" id="pChk">${__t('Check my answer', 'මගේ පිළිතුර පරීක්ෂා කරන්න', 'என் விடையைச் சரிபார்க்க')}</button>`) : ''}`
          : `<div class="opts">${q.o.map((o, k) => `<button type="button" class="opt${mine === k ? ' sel' : ''}${s.mode === 'practice' && mine !== undefined ? (k === q.a ? ' right' : mine === k ? ' wrong' : '') : ''}" data-i="${k}" aria-pressed="${mine === k}"${s.mode === 'practice' && mine !== undefined ? ' disabled' : ''}><span class="k">(${k + 1})</span><span class="math">${esc(o)}</span></button>`).join('')}</div>
            ${s.mode === 'practice' && mine !== undefined ? `<div class="fb ${mine === q.a ? 'ok' : 'no'}">${mine === q.a ? '✓ ' + __t('Correct', 'නිවැරදියි', 'சரி') : '✗ ' + __t(`The answer is (${q.a + 1})`, `පිළිතුර (${q.a + 1})`, `விடை (${q.a + 1})`)}${q.e ? `<p>${esc(q.e)}</p>` : ''}</div>` : ''}`}
          <div class="qnext"><button type="button" class="btn" id="pPrev"${i ? '' : ' disabled'}>← ${__t('Previous', 'පෙර', 'முந்தைய')}</button>
            ${i < QS.length - 1 ? `<button type="button" class="btn pri" id="pNext">${__t('Next', 'ඊළඟ', 'அடுத்து')} →</button>` : `<button type="button" class="btn pri" id="pToB">${K.b ? __t('Go to Part B', 'B කොටසට යන්න', 'பகுதி B இற்குச் செல்க') : __t('Finish paper', 'ප්‍රශ්න පත්‍රය අවසන් කරන්න', 'வினாத்தாளை முடிக்க')} →</button>`}</div></div>
        <p class="pnote">${__t(`${QS.filter((_, k) => answered(k)).length} of ${QS.length} answered.`, `${QS.length} න් ${QS.filter((_, k) => answered(k)).length} කට පිළිතුරු දී ඇත.`, `${QS.length} இல் ${QS.filter((_, k) => answered(k)).length} இற்கு விடையளிக்கப்பட்டது.`)} ${K.b ? __t('Part B is on the next screen; you can move between the parts at any time.', 'B කොටස ඊළඟ තිරයේ ඇත; ඔබට ඕනෑම වේලාවක කොටස් අතර යා හැක.', 'பகுதி B அடுத்த திரையில் உள்ளது; எந்த நேரத்திலும் பகுதிகளுக்கு இடையில் செல்லலாம்.') : ''}</p>`;
      wirePause();
      const go = k => { const x = pGet(); x.cur = k; pSet(x); paperRun(); };
      page.querySelectorAll('[data-q]').forEach(b => b.onclick = () => go(+b.dataset.q));
      const sa = $('#pSA'); if (sa) { sa.oninput = () => { const x = pGet(); x.txt = x.txt || {}; x.txt[i] = sa.value; pSet(x); s.txt = x.txt; const nb = page.querySelector(`[data-q="${i}"]`); if (nb) nb.classList.toggle('done', !!sa.value.trim()); }; sa.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); const n = $('#pChk') || $('#pNext'); if (n) n.click(); } }; }
      const ck = $('#pChk'); if (ck) ck.onclick = () => { const x = pGet(); x.chk = x.chk || {}; x.chk[i] = true; pSet(x); paperRun(); };
      page.querySelectorAll('.opt').forEach(b => b.onclick = () => { const x = pGet(); x.ans[i] = +b.dataset.i; pSet(x); if (x.mode === 'practice') { paperRun(); return; } page.querySelectorAll('.opt').forEach(o => { const on = o === b; o.classList.toggle('sel', on); o.setAttribute('aria-pressed', on); }); const nb = page.querySelector(`[data-q="${i}"]`); if (nb) nb.classList.add('done'); });
      $('#pFlag').onclick = () => { const x = pGet(); x.flag[i] = !x.flag[i]; pSet(x); paperRun(); };
      $('#pPrev').onclick = () => go(i - 1);
      const nx = $('#pNext'); if (nx) nx.onclick = () => go(i + 1);
      const tb = $('#pToB'); if (tb) tb.onclick = () => { const x = pGet(); if (K.b) { x.phase = 'B'; pSet(x); paperRun(); window.scrollTo(0, 0); } else finishPaper(); };
      return;
    }

    if (s.phase === 'B') {
      const two = s.kind === 'ol2', L2 = ['a', 'b', 'c', 'd'];
      const qHTML = (b, k) => `<section class="card mt sq"><div class="row sb"><b>${k + 1}.</b><span class="chip">${__t('Unit', 'පාඩම', "பாடம்")} ${b.u.n} · ${esc(strip(b.u.t))}${b.g !== String(GN) ? ' · ' + gLabel(b.g) : ''}</span></div>
        <ol class="sqp">${b.parts.map((p, j) => `<li><b>(${L2[j]})</b> ${esc(p.q)}</li>`).join('')}</ol><div class="sqm">${__t('10 marks', 'ලකුණු 10', '10 புள்ளிகள்')}</div></section>`;
      page.innerHTML = `<div class="crumb"><a href="#papers">${__t('Papers', 'ප්‍රශ්න පත්‍ර', 'வினாத்தாள்கள்')}</a></div>${bar}
        <p class="sub mt">${two ? __t('Answer any five questions from Section A and any five from Section B. Write your answers on paper.', 'A කොටසින් ඕනෑම ප්‍රශ්න පහකට සහ B කොටසින් ඕනෑම ප්‍රශ්න පහකට පිළිතුරු සපයන්න. පිළිතුරු කඩදාසියේ ලියන්න.', 'பிரிவு A இலிருந்து ஏதேனும் ஐந்து வினாக்களுக்கும் பிரிவு B இலிருந்து ஏதேனும் ஐந்து வினாக்களுக்கும் விடையளிக்க. விடைகளைத் தாளில் எழுதுக.') : __t('Part B: answer all the questions. Write your working and answers on paper; you will mark them at the end.', 'B කොටස: සියලු ප්‍රශ්නවලට පිළිතුරු සපයන්න. ගණනය කිරීම් සහ පිළිතුරු කඩදාසියේ ලියන්න; අවසානයේ ඔබ ඒවා ලකුණු කරයි.', 'பகுதி B: எல்லா வினாக்களுக்கும் விடையளிக்க. கணிப்புகளையும் விடைகளையும் தாளில் எழுதுக; இறுதியில் நீங்களே புள்ளியிடுவீர்கள்.')}</p>
        ${two ? `<h2 class="parth">${__t('Section A', 'A කොටස', 'பிரிவு A')}</h2>${BS.slice(0, 6).map(qHTML).join('')}<h2 class="parth">${__t('Section B', 'B කොටස', 'பிரிவு B')}</h2>${BS.slice(6).map((b, k) => qHTML(b, k + 6)).join('')}` : BS.map(qHTML).join('')}
        <div class="qnext">${s.A.length ? `<button type="button" class="btn" id="pToA">← ${__t('Back to Part A', 'A කොටසට ආපසු', 'பகுதி A இற்குத் திரும்புக')}</button>` : ''}<button type="button" class="btn pri" id="pFin">${__t('Finish paper', 'ප්‍රශ්න පත්‍රය අවසන් කරන්න', 'வினாத்தாளை முடிக்க')}</button></div>`;
      wirePause();
      const ta = $('#pToA'); if (ta) ta.onclick = () => { const x = pGet(); x.phase = 'A'; pSet(x); paperRun(); };
      $('#pFin').onclick = () => { if (confirm(__t('Finish the paper now? The timer stops and you move to marking.', 'දැන් ප්‍රශ්න පත්‍රය අවසන් කරන්නද? කාල ගණකය නතර වී ලකුණු දීමට යයි.', 'இப்போது வினாத்தாளை முடிக்கவா? நேரக் கணிப்பான் நின்று புள்ளியிடலுக்குச் செல்லும்.'))) finishPaper(); };
      return;
    }

    if (s.phase === 'mark') {
      const partMax = (k, j) => { const n = BS[k].parts.length; return n === 3 ? [3, 3, 4][j] : n === 2 ? 5 : 10; };   // every question is out of 10
      const scoreB = () => BS.map((b, k) => b.parts.reduce((t, p, j) => { const st = solSteps(p.spec), tk = (s.ticks[k + '-' + j] || []).length; return t + Math.round(partMax(k, j) * tk / st.length); }, 0));
      const aOK = QS.map((q, k) => aMark(k) === 2), aSum = () => QS.reduce((t, q, k) => t + aMark(k), 0); let aScore = aSum();
      const total = () => { aScore = aSum(); const bs = scoreB(); let b; if (s.kind === 'ol2') { const top5 = a => a.slice().sort((x, y) => y - x).slice(0, 5).reduce((t, v) => t + v, 0); b = top5(bs.slice(0, 6)) + top5(bs.slice(6)); } else b = bs.reduce((t, v) => t + v, 0); return { a: aScore, b, bs }; };
      const maxA = QS.length * 2, maxB = s.kind === 'ol2' ? 100 : BS.length * 10;
      const L2 = ['a', 'b', 'c', 'd'];
      page.innerHTML = `<div class="crumb"><a href="#papers">${__t('Papers', 'ප්‍රශ්න පත්‍ර', 'வினாத்தாள்கள்')}</a></div>${bar}
        ${s.timeUp ? `<div class="card mt behind"><b>${__t('Time ran out.', 'කාලය අවසන් විය.', 'நேரம் முடிந்தது.')}</b> ${__t('Unanswered Part A questions get no marks.', 'පිළිතුරු නොදුන් A කොටසේ ප්‍රශ්නවලට ලකුණු නැත.', 'விடையளிக்காத பகுதி A வினாக்களுக்குப் புள்ளிகள் இல்லை.')}</div>` : ''}
        <section class="card mt msum"><div class="h3">${__t('Mark your paper', 'ඔබේ ප්‍රශ්න පත්‍රය ලකුණු කරන්න', 'உங்கள் வினாத்தாளைப் புள்ளியிடுக')}</div>
          <div class="tnums">${QS.length ? `<div><b id="mA">${aScore}/${maxA}</b><span>${__t('Part A (marked by the app)', 'A කොටස (යෙදුම ලකුණු කළා)', 'பகுதி A (செயலி புள்ளியிட்டது)')}</span></div>` : ''}<div><b id="mB">0/${maxB}</b><span>${__t('Part B (you mark)', 'B කොටස (ඔබ ලකුණු කරයි)', 'பகுதி B (நீங்கள் புள்ளியிடுவீர்)')}</span></div><div><b id="mT">0</b><span>${__t('total', 'මුළු', 'மொத்தம்')}</span></div></div></section>
        ${BS.length ? `<h2 class="parth">${s.kind === 'ol2' ? __t('Paper II: tick each step you wrote correctly', 'II පත්‍රය: ඔබ නිවැරදිව ලියූ සෑම පියවරක්ම සලකුණු කරන්න', 'பகுதி II: நீங்கள் சரியாக எழுதிய ஒவ்வொரு படியையும் குறிக்க') : __t('Part B: tick each step you wrote correctly', 'B කොටස: ඔබ නිවැරදිව ලියූ සෑම පියවරක්ම සලකුණු කරන්න', 'பகுதி B: நீங்கள் சரியாக எழுதிய ஒவ்வொரு படியையும் குறிக்க')}</h2>
          ${s.kind === 'ol2' ? `<p class="pnote" style="margin-top:0">${__t('Only your best five in each section count, as in the exam.', 'විභාගයේ මෙන්, එක් එක් කොටසේ ඔබේ හොඳම පහ පමණක් ගණන් ගැනේ.', 'பரீட்சை போல ஒவ்வொரு பிரிவிலும் உங்கள் சிறந்த ஐந்து மாத்திரமே கணக்கிடப்படும்.')}</p>` : ''}
          ${BS.map((b, k) => `<section class="card mt sq mk"><div class="row sb"><b>${k + 1}. ${esc(strip(b.u.t))}</b><span class="chip" data-qs="${k}">0/10</span></div>
            ${b.parts.map((p, j) => { const st = solSteps(p.spec), tk = s.ticks[k + '-' + j] || []; return `<div class="mpart"><div class="mq"><b>(${L2[j]})</b> ${esc(p.q)} <span class="chip">${partMax(k, j)} ${__t('marks', 'ලකුණු', 'புள்ளிகள்')}</span></div>
              <ol class="msteps">${st.map((x, i) => `<li><label><input type="checkbox" data-t="${k}-${j}" data-i="${i}"${tk.includes(i) ? ' checked' : ''}><span>${x.m !== '' ? `<span class="sm math">${mathHTML(x.m)}</span>` : ''}${x.n ? `<span class="sn2">${x.n}</span>` : ''}</span></label></li>`).join('')}</ol>
              <div class="row" style="gap:8px"><button type="button" class="btn sm" data-all="${k}-${j}">${__t('I got it all', 'මට සියල්ල නිවැරදියි', 'எல்லாம் சரி')}</button><button type="button" class="btn sm ghost" data-none="${k}-${j}">${__t('Not attempted', 'උත්සාහ නොකළා', 'முயற்சிக்கவில்லை')}</button></div></div>`; }).join('')}</section>`).join('')}` : ''}
        ${QS.length ? `<details class="card mt"${s.sa ? ' open' : ''}><summary><b>${__t('Part A answers', 'A කොටසේ පිළිතුරු', 'பகுதி A விடைகள்')}</b> · <span id="mAok">${aOK.filter(Boolean).length}</span>/${QS.length} ${__t('correct', 'නිවැරදි', 'சரி')}</summary>
          ${s.sa ? `<p class="pnote">${__t('Answers that match are marked by the app. For the others, compare with the correct answer and your working, then give yourself 2, 1 or 0 marks, as an examiner would (1 mark for a correct method with a slip).', 'ගැළපෙන පිළිතුරු යෙදුම ලකුණු කරයි. අනෙක් ඒවා නිවැරදි පිළිතුර සහ ඔබේ ගණනය සමඟ සසඳා, පරීක්ෂකයෙකු මෙන් ලකුණු 2, 1 හෝ 0 දෙන්න (නිවැරදි ක්‍රමයට කුඩා වැරැද්දක් සහිතව ලකුණ 1).', 'பொருந்தும் விடைகளைச் செயலி புள்ளியிடும். மற்றவற்றைச் சரியான விடையுடனும் உங்கள் வேலையுடனும் ஒப்பிட்டுப் பரீட்சகர் போல 2, 1 அல்லது 0 வழங்குக (சிறு தவறுடன் சரியான முறைக்கு 1).')}</p>` : ''}
          <ol class="review">${QS.map((q, k) => { const auto = s.sa ? same(s.txt[k], q.o[q.a]) : aOK[k];
            return `<li class="${aMark(k) === 2 ? 'ok' : 'no'}" data-ar="${k}"><div><span class="chip br">${esc(q.tag)}</span> ${esc(q.q)}</div>
              <div class="ra">${s.sa ? `${__t('Your answer', 'ඔබේ පිළිතුර', 'உங்கள் விடை')}: <b class="math">${esc(String(s.txt[k] || '').trim() || '–')}</b> · ` : aOK[k] ? '✓ ' : (s.ans[k] === undefined ? __t('✗ Not answered', '✗ පිළිතුරු නොදුන්', '✗ விடையளிக்கவில்லை') + ' · ' : __t('✗ Your answer: ', '✗ ඔබේ පිළිතුර: ', '✗ உங்கள் விடை: ') + esc(`(${s.ans[k] + 1}) ` + q.o[s.ans[k]]) + ' · ')}${__t('Correct', 'නිවැරදි', 'சரி')}: <b class="math">${esc(s.sa ? q.o[q.a] : `(${q.a + 1}) ${q.o[q.a]}`)}</b></div>
              ${s.sa && !auto ? `<div class="selfmk" role="group" aria-label="${__t('Your marks', 'ඔබේ ලකුණු', 'உங்கள் புள்ளிகள்')}">${[2, 1, 0].map(v => `<button type="button" class="btn sm${+(s.self[k] || 0) === v && (s.self[k] !== undefined || v === 0) ? ' on' : ''}" data-sm="${k}" data-v="${v}">${v}</button>`).join('')}</div>` : s.sa ? `<div class="ra">✓ ${__t('Marked by the app: 2', 'යෙදුම ලකුණු කළා: 2', 'செயலி புள்ளியிட்டது: 2')}</div>` : ''}
              ${aMark(k) === 2 ? '' : whyHTML(q)}</li>`; }).join('')}</ol></details>` : ''}
        <div class="qnext"><button type="button" class="btn pri" id="mDone">${__t('Save my result', 'මගේ ප්‍රතිඵලය සුරකින්න', 'எனது முடிவைச் சேமிக்க')}</button></div>`;
      const upd = () => { const t = total(); const ma = $('#mA'); if (ma) ma.textContent = `${t.a}/${maxA}`; $('#mB').textContent = `${t.b}/${maxB}`; $('#mT').textContent = `${t.a + t.b}/${maxA + maxB}`; t.bs.forEach((v, k) => { const c = page.querySelector(`[data-qs="${k}"]`); if (c) c.textContent = `${v}/10`; }); };
      const setT = (key, arr) => { const x = pGet(); x.ticks[key] = arr; pSet(x); s.ticks = x.ticks; page.querySelectorAll(`[data-t="${key}"]`).forEach(c => { c.checked = arr.includes(+c.dataset.i); }); upd(); };
      page.querySelectorAll('[data-t]').forEach(c => c.onchange = () => { const key = c.dataset.t; setT(key, [...page.querySelectorAll(`[data-t="${key}"]`)].filter(x => x.checked).map(x => +x.dataset.i)); });
      page.querySelectorAll('[data-all]').forEach(b => b.onclick = () => { const key = b.dataset.all; setT(key, [...page.querySelectorAll(`[data-t="${key}"]`)].map(x => +x.dataset.i)); });
      page.querySelectorAll('[data-none]').forEach(b => b.onclick = () => setT(b.dataset.none, []));
      page.querySelectorAll('[data-sm]').forEach(b => b.onclick = () => { const k = +b.dataset.sm, x = pGet(); x.self = x.self || {}; x.self[k] = +b.dataset.v; pSet(x); s.self = x.self;
        page.querySelectorAll(`[data-sm="${k}"]`).forEach(o => o.classList.toggle('on', o === b)); const li = page.querySelector(`[data-ar="${k}"]`); if (li) { li.classList.toggle('ok', aMark(k) === 2); li.classList.toggle('no', aMark(k) !== 2); }
        $('#mAok').textContent = QS.filter((_, j) => aMark(j) === 2).length; upd(); });
      upd();
      $('#mDone').onclick = () => {
        const t = total(), T = {}, me = String(GN);
        QS.forEach((q, k) => {     // Part A: each answer feeds the study coach; a wrong one goes into the review deck
          const ok = aMark(k) === 2;
          addT(T, q.unit, aMark(k), 2);
          if (q.g === me && answered(k)) { OL.logAnswer(q.id, ok, 'p'); if (!ok) { OL.addCard(q.id, q); cueDueSec(q.id); } }
        });
        BS.forEach((b, k) => {     // Part B: steps ticked in each part
          const tried = b.parts.some((p, j) => (s.ticks[k + '-' + j] || []).length);
          if (s.kind === 'ol2' && !tried) return;              // a question left out in Paper II does not count against the topic
          addT(T, b.g + ':' + b.u.n, t.bs[k], 10);
          b.parts.forEach((p, j) => { const r = (s.ticks[k + '-' + j] || []).length / solSteps(p.spec).length; if (b.g === me) { OL.logAnswer(p.id, r >= 0.6, 'p'); if (r < 0.6) cueDueSec(p.id); } });
        });
        saveResult(s, t.a + t.b, maxA + maxB, s.used != null ? s.used : s.mins, T);
      };
      return;
    }
  }
  function finishPaper() {
    const x = pGet(); if (!x) return;
    x.used = Math.round((x.mins * MIN - left(x)) / MIN); x.phase = 'mark'; pSet(x); paperTimer(); paperRun(); window.scrollTo(0, 0);
  }
  function saveResult(s, score, max, mins, T = {}) {
    const H = hGet(), pc = max ? Math.round(score / max * 100) : 0;
    const e = { t: Date.now(), kind: s.kind, title: s.title, score, max, pc, band: bandOf(pc), mins: Math.max(1, Math.min(s.mins, mins)), timeUp: !!s.timeUp, grade: s.grade || s.g || String(GN), pkey: pkeyOf(s), topics: T };
    if (s.rows) e.tmap = s.rows.map(r => r.t);
    H.push(e);
    OL.set(PH(), JSON.stringify(H.slice(-60)));
    pSet(null); paperTimer(); OL.touch(); OL.save();
    page.innerHTML = `<div class="crumb"><a href="#papers">${__t('Papers', 'ප්‍රශ්න පත්‍ර', 'வினாத்தாள்கள்')}</a></div><div class="card mt"><div class="result"><div class="sring" style="--p:${pc};--c:${pc >= 50 ? 'var(--green)' : pc >= 35 ? 'var(--amber)' : 'var(--red)'}"><div><b>${score}</b><span>/ ${max}</span></div></div>
      <div style="flex:1;min-width:220px"><div class="h3">${esc(s.title)}</div><div class="qq" style="margin:4px 0 6px">${__t(`About grade ${bandOf(pc)} (${pc}%)`, `ආසන්න වශයෙන් ${bandOf(pc)} ශ්‍රේණිය (${pc}%)`, `ஏறத்தாழ ${bandOf(pc)} தரம் (${pc}%)`)}</div>
      <p class="sub">${pc >= 75 ? __t('Excellent work. Keep writing papers to stay sharp.', 'ඉතා විශිෂ්ටයි. තියුණුව සිටීමට දිගටම ප්‍රශ්න පත්‍ර ලියන්න.', 'மிகச் சிறப்பு. தொடர்ந்து வினாத்தாள்களை எழுதுக.') : __t('Your study suggestions now include the sections you missed. Review them, then try another paper.', 'ඔබට මඟ හැරුණු කොටස් දැන් ඔබේ අධ්‍යයන යෝජනාවලට ඇතුළත් වේ. ඒවා පුනරීක්ෂණය කර, නැවත ප්‍රශ්න පත්‍රයක් ලියන්න.', 'நீங்கள் தவறவிட்ட பகுதிகள் இப்போது உங்கள் கற்றல் பரிந்துரைகளில் உள்ளன. அவற்றை மீட்டு, இன்னொரு வினாத்தாளை முயல்க.')}</p></div></div>
      <div class="qnext" style="justify-content:flex-start"><a class="btn pri" href="#papers">${__t('Back to papers', 'ප්‍රශ්න පත්‍ර වෙත ආපසු', 'வினாத்தாள்களுக்குத் திரும்புக')}</a><a class="btn" href="#progress">${__t('See my progress', 'මගේ ප්‍රගතිය බලන්න', "எனது முன்னேற்றத்தைப் பார்க்க")}</a></div></div>`;
    const list = Object.entries(T).map(([k, v]) => ({ k, pc: Math.round(v[0] / v[1] * 100), q: v[2] })).sort((a, b) => a.pc - b.pc || b.q - a.q);
    if (list.length) page.insertAdjacentHTML('beforeend', `<section class="card mt"><div class="h3">${__t('Your marks by topic', 'මාතෘකා අනුව ඔබේ ලකුණු', 'தலைப்பு வாரியாக உங்கள் புள்ளிகள்')}</div>${topicAdvice(list)}${topicRows(list)}
      <div class="qnext" style="justify-content:flex-start"><a class="btn" href="#papers/report">${__t('Topic report from all papers', 'සියලු ප්‍රශ්න පත්‍රවල මාතෘකා වාර්තාව', 'எல்லா வினாத்தாள்களின் தலைப்பு அறிக்கை')}</a><a class="btn ghost" href="#cards/go/auto">${__t('Revise with cue cards', 'සංකේත කාඩ් සමඟ පුනරීක්ෂණය', 'குறிப்பு அட்டைகளுடன் மீட்டல்')}</a></div></section>`);
    else if (!e.topics || !Object.keys(T).length) page.insertAdjacentHTML('beforeend', `<p class="pnote">${__t('Choose a topic for each question next time to see your weak topics.', 'ඔබේ දුර්වල මාතෘකා දැකීමට ඊළඟ වතාවේ එක් එක් ප්‍රශ්නයට මාතෘකාවක් තෝරන්න.', 'உங்கள் பலவீனமான தலைப்புகளைக் காண அடுத்த முறை ஒவ்வொரு வினாவிற்கும் தலைப்பைத் தெரிவுசெய்க.')}</p>`);
    if (pc >= 75 && motionOK()) confetti();
  }

  let cueKeys = null;
  document.addEventListener('keydown', e => { if (cueKeys && location.hash.startsWith('#cards/') && document.getElementById('cue')) cueKeys(e); });
  /* ---------------- cue cards page ---------------- */
  function cardsPage(sub, arg) {
    if (sub === 'go') return cueSession(arg || 'auto');
    if (sub === 'one' && arg) return cueSession('one-' + arg);
    const P = OL.st.P, now = Date.now();
    const sugg = OL.coach.cueDeck('auto'), weakN = OL.coach.cueDeck('weak', 99).length, studied = OL.coach.cueDeck('all');
    const seen = LIST.filter(x => P.cue[x.id]), dueN = seen.filter(x => P.cue[x.id].due <= now).length;
    const strong = seen.filter(x => P.cue[x.id].step >= 4).length;
    const state = x => {
      const c = P.cue[x.id];
      if (!c) return studied.includes(x) ? ['new', __t('New', 'නව', 'புதியது')] : ['', ''];
      if (c.due <= now) return ['due', __t('Due now', 'දැන් කළ යුතුයි', 'இப்போது மீட்க')];
      const d = Math.ceil((c.due - now) / DAY);
      return ['ok', d <= 1 ? __t('Tomorrow', 'හෙට', 'நாளை') : __t(`In ${d} days`, `දින ${d} කින්`, `${d} நாட்களில்`)];
    };
    const stat = (n, t) => `<div class="cstat"><b>${n}</b><span>${t}</span></div>`;
    page.innerHTML = `<h1 class="title">${__t('Cue cards', 'ඉඟි කාඩ්පත්', "நினைவூட்டல் அட்டைகள்")}</h1>
      <p class="sub">${__t('Each section has a cue card. The front asks for the key rule; the back shows it. Say the answer, turn the card, then rate how well you remembered. Your rating updates your progress and decides when the card comes back.', 'සෑම කොටසකටම ඉඟි කාඩ්පතක් ඇත. ඉදිරිපස මූලික රීතිය අසයි; පිටුපස එය පෙන්වයි. පිළිතුර කියා, කාඩ්පත හරවා, ඔබට කොතරම් මතක තිබුණාද යන්න ශ්‍රේණිගත කරන්න. ඔබේ ශ්‍රේණිගත කිරීම ප්‍රගතිය යාවත්කාලීන කරන අතර කාඩ්පත නැවත එන කාලය තීරණය කරයි.', 'ஒவ்வொரு பகுதிக்கும் ஒரு நினைவூட்டல் அட்டை உண்டு. முன்பக்கம் முக்கிய விதியைக் கேட்கும்; பின்பக்கம் அதனைக் காட்டும். விடையைச் சொல்லி, அட்டையைத் திருப்பி, எவ்வளவு நன்றாக நினைவிருந்தது என மதிப்பிடுக. உங்கள் மதிப்பீடு முன்னேற்றத்தைப் புதுப்பித்து, அட்டை மீண்டும் வரும் நேரத்தைத் தீர்மானிக்கும்.')}</p>
      <div class="cstats">${stat(dueN, __t('due now', 'දැන් කළ යුතු', 'இப்போது மீட்க'))}${stat(seen.length, __t('cards started', 'ආරම්භ කළ කාඩ්පත්', 'தொடங்கிய அட்டைகள்'))}${stat(strong, __t('well remembered', 'හොඳින් මතක', 'நன்கு நினைவில்'))}${stat(LIST.length, __t('cards in all', 'මුළු කාඩ්පත්', 'மொத்த அட்டைகள்'))}</div>
      ${OL.cardset.hero('maths')}
      <section class="card mt ">
        <div class="h3">${__t('Suggested for you', 'ඔබට යෝජිත', 'உங்களுக்குப் பரிந்துரைக்கப்பட்டவை')}</div>
        <p class="sub" style="margin:4px 0 12px">${sugg.length ? __t('Chosen from your progress: cards that are due, your weakest sections and what you learnt recently.', 'ඔබේ ප්‍රගතිය අනුව තෝරාගත්: කල් පිරුණු කාඩ්පත්, දුර්වලම කොටස් සහ මෑතකදී ඉගෙන ගත් දේ.', 'உங்கள் முன்னேற்றத்திலிருந்து தெரிவுசெய்யப்பட்டவை: காலம் வந்த அட்டைகள், பலவீனமான பகுதிகள், அண்மையில் கற்றவை.') : __t('Nothing is due. Open a lesson, or pick a unit below to start its cards.', 'කිසිවක් කල් පිරී නැත. පාඩමක් විවෘත කරන්න, නැතහොත් පහතින් පාඩමක් තෝරා එහි කාඩ්පත් අරඹන්න.', 'எதுவும் காலம் வரவில்லை. ஒரு பாடத்தைத் திறக்க, அல்லது கீழே ஒரு அலகைத் தெரிவுசெய்து அதன் அட்டைகளைத் தொடங்குக.')}</p>
        <div class="row" style="gap:8px;flex-wrap:wrap">${sugg.length ? `<a class="btn" href="#cards/go/auto">${__t(`Start ${sugg.length} cards`, `කාඩ්පත් ${sugg.length} ක් අරඹන්න`, `${sugg.length} அட்டைகளைத் தொடங்குக`)} →</a>` : ''}
          ${weakN ? `<a class="btn" href="#cards/go/weak">${__t('Weak sections', 'දුර්වල කොටස්', "பலவீனமான பகுதிகள்")} (${weakN})</a>` : ''}
          ${studied.length ? `<a class="btn" href="#cards/go/all">${__t('All studied', 'අධ්‍යයනය කළ සියල්ල', "கற்ற அனைத்தும்")} (${studied.length})</a>` : ''}</div>
      </section>
      <section class="card mt"><div class="row sb" style="gap:10px;flex-wrap:wrap"><div class="h3">${__t('All cue cards by unit', 'පාඩම අනුව සියලු ඉඟි කාඩ්පත්', 'அலகுவாரியாக எல்லா நினைவூட்டல் அட்டைகளும்')}</div>
        <div class="legend"><span><i class="cdot due"></i>${__t('Due now', 'දැන් කළ යුතුයි', 'இப்போது மீட்க')}</span><span><i class="cdot new"></i>${__t('New', 'නව', 'புதியது')}</span><span><i class="cdot ok"></i>${__t('Scheduled', 'සැලසුම් කළ', 'அட்டவணையிடப்பட்டது')}</span></div></div>
        <div class="clib">${UG.map(u => {
          const xs = LIST.filter(x => x.u === u), d = xs.filter(x => state(x)[0] === 'due').length;
          return `<details${d ? ' open' : ''}><summary><span><b>${u.n}</b> ${esc(strip(u.t))}</span><span class="row" style="gap:6px">${d ? `<span class="chip mid">${d}</span>` : ''}<a class="btn sm" href="#cards/go/unit-${u.n}">${__t('Study unit', 'පාඩම අධ්‍යයනය', 'அலகைப் படிக்க')}</a></span></summary>
            <ul>${xs.map(x => { const [k, t] = state(x); return `<li><a href="#set/${OL.cardset.qid(x)}"><span class="code">${x.code}</span><span class="nm">${esc(x.s.t)}</span>${t ? `<span class="cst ${k}">${t}</span>` : ''}${mdot(x.id)}</a></li>`; }).join('')}</ul></details>`;
        }).join('')}</div></section>`;
    OL.cardset.thumbs(page);
    document.title = `${__t('Cue cards', 'ඉඟි කාඩ්පත්', "நினைவூட்டல் அட்டைகள்")} – EduLab OL`;
  }

  /* ---------------- review deck and mixed practice ---------------- */
  function review(sub, mode) {
    if (sub === 'cue') return cueSession(mode);
    const p = P(), dc = OL.dueCards(), all = p.cards;
    const tried = LIST.filter(x => p.best[x.id] !== undefined);
    if (sub === 'go' || sub === 'early') {
      const pool = sub === 'go' && dc.length ? dc : all.slice().sort((a, b) => a.due - b.due);
      if (!pool.length) { location.hash = '#review'; return; }
      const items = pool.slice(0, 10).map(shuffled);
      page.innerHTML = `<div class="crumb"><a href="#review">${L.review()}</a><span>›</span><span>${__t('Review session', 'පුනරීක්ෂණ සැසිය', "மீட்டல் அமர்வு")}</span></div><h1 class="title">${__t('Review your mistakes', 'ඔබේ වැරදි පුනරීක්ෂණය', "உங்கள் தவறுகளை மீட்டுக")}</h1><div id="rq"></div>`;
      let retired = 0;
      quiz($('#rq'), items, {
        title: __t('Review result', 'පුනරීක්ෂණ ප්‍රතිඵලය', "மீட்டல் பெறுபேறு"),
        onAnswer: (q, ok) => { if (q.sid) OL.logAnswer(q.sid, ok, 'r'); if (OL.answerCard(q.key, ok) === 'retired') retired++; OL.touch(); OL.save(); },
        onFinish: score => {
          buildTabbar('review'); buildSide('review', $('#search').value);
          return {
            msg: score === items.length ? __t('All correct. These cards move further apart.', 'සියල්ල නිවැරදියි. මෙම කාඩ්පත් තවත් දින කිහිපයකට පසු නැවත පැමිණේ.', "அனைத்தும் சரி. இந்த அட்டைகள் இனி நீண்ட இடைவெளியின் பின் வரும்.") : __t('Cards you missed come back tomorrow. Correct ones come back later.', 'වැරදුණු කාඩ්පත් හෙට නැවත පැමිණේ. නිවැරදි ඒවා පසුව පැමිණේ.', "தவறிய அட்டைகள் நாளை மீண்டும் வரும். சரியானவை பின்னர் வரும்."),
            sub: retired ? __t(`${retired} card${retired > 1 ? 's' : ''} learnt and retired.`, `කාඩ්පත් ${retired} ක් ඉගෙන අවසන්.`, `${retired} அட்டை(கள்) கற்று முடிக்கப்பட்டன.`) : '',
            buttons: `<a class="btn pri" href="#review">${__t('Done', 'අවසන්', "முடிந்தது")}</a>`
          };
        }
      });
      document.title = `${L.review()} – OL`;
      return;
    }
    /* questions from studied sections, weaker ones more often, never the same section twice in a row */
    const mixedItems = n => {
      const pool = (tried.length >= 2 ? tried : LIST.filter(x => p.viewed[x.id] || p.best[x.id] !== undefined)).filter(x => QBG[x.id]);
      if (!pool.length) return [];
      const w = pool.map(x => 11 - (p.best[x.id] === undefined ? 4 : p.best[x.id])), tot = w.reduce((a, b) => a + b, 0);
      const pick = () => { let r = Math.random() * tot; for (let i = 0; i < pool.length; i++) { r -= w[i]; if (r <= 0) return pool[i]; } return pool[pool.length - 1]; };
      const out = [], used = new Set();
      for (let tries = 0; out.length < n && tries < 300; tries++) {
        const x = pick();
        if (pool.length > 1 && out.length && out[out.length - 1].sid === x.id) continue;
        const qs = makeQuestions(x.id, Math.floor(Math.random() * 1e9), QBG), q = qs[Math.floor(Math.random() * qs.length)];
        if (!q || used.has(q.q)) continue; used.add(q.q);
        out.push(Object.assign({}, q, { tag: x.code, sid: x.id }));
      }
      return out;
    };
    if (sub === 'daily') {
      /* today's session: saved mistakes that are due, mixed with questions from different sections */
      const fix = dc.slice(0, 4).map(c => Object.assign(shuffled(c), { mistake: true }));
      const mix = mixedItems(Math.max(4, 8 - fix.length));
      const items = [];
      while (fix.length || mix.length) { if (mix.length) items.push(mix.shift()); if (fix.length) items.push(fix.shift()); }
      if (!items.length) { location.hash = '#review'; return; }
      page.innerHTML = `<div class="crumb"><a href="#review">${L.review()}</a><span>›</span><span>${__t("Today's mix", 'අද මිශ්‍රණය', 'இன்றைய கலவை')}</span></div><h1 class="title">${__t("Today's mixed practice", 'අද මිශ්‍ර පුහුණුව', 'இன்றைய கலப்புப் பயிற்சி')}</h1>
        <p class="sub" style="margin-top:-6px">${__t('A few questions from different sections, plus the mistakes that are due. For each one, first decide which method fits.', 'විවිධ කොටස්වලින් ප්‍රශ්න කිහිපයක් සහ නියමිත වැරදි. එක් එක් ප්‍රශ්නයට පළමුව ගැළපෙන ක්‍රමය තීරණය කරන්න.', 'வெவ்வேறு பகுதிகளிலிருந்து சில வினாக்களும் உரிய தவறுகளும். ஒவ்வொன்றுக்கும் முதலில் பொருத்தமான முறையைத் தீர்மானியுங்கள்.')}</p><div id="rq"></div>`;
      quiz($('#rq'), items, {
        title: __t("Today's result", 'අද ප්‍රතිඵලය', 'இன்றைய முடிவு'),
        onAnswer: (q, ok) => {
          if (q.mistake) { if (q.sid) OL.logAnswer(q.sid, ok, 'r'); OL.answerCard(q.key, ok); }
          else { OL.logAnswer(q.sid, ok, 'm'); if (!ok) OL.addCard(q.sid, q); }
          OL.touch(); OL.save();
        },
        onFinish: score => {
          p.mixDay = new Date().toDateString(); OL.save(); buildTabbar('review');
          const cueN = cueDueN();
          return {
            msg: score >= items.length * 0.8 ? __t('Great work. Come back tomorrow for a new mix.', 'ඉතා හොඳයි. නව මිශ්‍රණයක් සඳහා හෙට නැවත එන්න.', 'சிறப்பு. நாளை புதிய கலவைக்கு வாருங்கள்.') : __t('Wrong answers were saved as cards, so they come back until you get them right.', 'වැරදි පිළිතුරු කාඩ්පත් ලෙස සුරැකිණි; ඒවා නිවැරදි වන තෙක් නැවත පැමිණේ.', 'தவறான விடைகள் அட்டைகளாகச் சேமிக்கப்பட்டன; சரியாகும் வரை மீண்டும் வரும்.'),
            sub: cueN ? __t(`${cueN} cue cards are also due.`, `ඉඟි කාඩ්පත් ${cueN} ක් ද නියමිතයි.`, `${cueN} நினைவூட்டல் அட்டைகளும் உரியவை.`) : '',
            buttons: `${cueN ? `<a class="btn pri" href="#cards/go/auto">${__t('Do the cue cards', 'ඉඟි කාඩ්පත් කරන්න', 'அட்டைகளைச் செய்')} →</a>` : ''}<a class="btn${cueN ? '' : ' pri'}" href="#review">${__t('Done', 'අවසන්', "முடிந்தது")}</a>`
          };
        }
      });
      document.title = `${__t("Today's mix", 'අද මිශ්‍රණය', 'இன்றைய கலவை')} – OL`;
      return;
    }
    if (sub === 'mixed') {
      const pool = (tried.length >= 2 ? tried : LIST.filter(x => p.viewed[x.id])).filter(x => QBG[x.id]);
      if (!pool.length) { location.hash = '#review'; return; }
      // weaker sections are picked more often
      const w = pool.map(x => 11 - (p.best[x.id] === undefined ? 4 : p.best[x.id]));
      const tot = w.reduce((a, b) => a + b, 0);
      const pick = () => { let r = Math.random() * tot; for (let i = 0; i < pool.length; i++) { r -= w[i]; if (r <= 0) return pool[i]; } return pool[pool.length - 1]; };
      const items = [], used = new Set();
      for (let tries = 0; items.length < 10 && tries < 200; tries++) {
        const x = pick();
        const qs = makeQuestions(x.id, Math.floor(Math.random() * 1e9), QBG);
        const q = qs[Math.floor(Math.random() * qs.length)];
        if (used.has(q.q)) continue; used.add(q.q);
        items.push(Object.assign({}, q, { tag: x.code, sid: x.id }));
      }
      page.innerHTML = `<div class="crumb"><a href="#review">${L.review()}</a><span>›</span><span>${__t('Mixed practice', 'මිශ්‍ර පුහුණුව', "கலப்புப் பயிற்சி")}</span></div><h1 class="title">${__t('Mixed practice', 'මිශ්‍ර පුහුණුව', "கலப்புப் பயிற்சி")}</h1>
        <p class="sub" style="margin-top:-6px">${__t('Questions from different sections, mixed like in the exam. First decide which method fits.', 'විභාගයේ මෙන් විවිධ කොටස්වලින් මිශ්‍ර කළ ප්‍රශ්න. පළමුව ගැළපෙන ක්‍රමය කුමක්දැයි තීරණය කරන්න.', "வெவ்வேறு பகுதிகளிலிருந்து, பரீட்சையில் போலக் கலக்கப்பட்ட வினாக்கள். முதலில் எந்த முறை பொருந்தும் எனத் தீர்மானிக்க.")}</p><div id="rq" style="margin-top:12px"></div>`;
      quiz($('#rq'), items, {
        title: __t('Mixed practice result', 'මිශ්‍ර පුහුණු ප්‍රතිඵලය', "கலப்புப் பயிற்சிப் பெறுபேறு"),
        onAnswer: (q, ok) => { OL.logAnswer(q.sid, ok, 'm'); if (!ok) OL.addCard(q.sid, q); OL.touch(); OL.save(); },
        onFinish: (score, ans) => {
          p.mixed.push({ s: score, t: Date.now() }); if (p.mixed.length > 100) p.mixed.shift(); OL.save();
          buildTabbar('review');
          const weakTags = [...new Set(items.filter((q, k) => !ans[k].ok).map(q => q.sid))].map(id => byId[id]);
          return {
            msg: score >= PASS ? __t('Great mixing! You can choose the right method.', 'ඉතා හොඳයි! ඔබට නිවැරදි ක්‍රමය තෝරා ගත හැක.', "சிறந்த கலப்பு! சரியான முறையைத் தெரிவுசெய்ய உங்களால் முடிகிறது.") : __t('Mixed questions are harder. Look at the sections below again.', 'මිශ්‍ර ප්‍රශ්න අපහසුයි. පහත කොටස් නැවත බලන්න.', "கலப்பு வினாக்கள் கடினமானவை. கீழுள்ள பகுதிகளை மீண்டும் பார்க்க."),
            sub: weakTags.length ? weakTags.map(x => `<a href="#${x.id}">${x.code} ${esc(x.s.t)}</a>`).join(' · ') : '',
            buttons: `<a class="btn pri" href="#review/mixed" id="mxAgain">${__t('Another 10', 'තවත් 10 ක්', "இன்னும் 10")}</a><a class="btn" href="#review">${__t('Done', 'අවසන්', "முடிந்தது")}</a>`,
            wire: () => { $('#mxAgain').onclick = e => { e.preventDefault(); review('mixed'); window.scrollTo(0, 0); }; }
          };
        }
      });
      document.title = `${__t('Mixed practice', 'මිශ්‍ර පුහුණුව', "கலப்புப் பயிற்சி")} – OL`;
      return;
    }
    const boxes = [1, 2, 3, 4, 5].map(b => all.filter(c => c.box === b).length);
    const cue = OL.coach.cueDeck('auto'), studiedN = OL.coach.cueDeck('all').length, weakN = OL.coach.cueDeck('weak', 99).length;
    const nextDue = all.length ? Math.min(...all.map(c => c.due)) : 0;
    const inDays = nextDue ? Math.max(0, Math.ceil((nextDue - Date.now()) / DAY)) : 0;
    const studied = LIST.filter(x => p.viewed[x.id] || p.best[x.id] !== undefined).length, today = p.mixDay === new Date().toDateString();
    page.innerHTML = `<h1 class="title">${L.review()}</h1>
      <section class="dhero${today ? ' done' : ''}"><div><small>${__t('TODAY · ABOUT 10 MINUTES', 'අද · විනාඩි 10 ක් පමණ', 'இன்று · சுமார் 10 நிமிடம்')}</small>
        <h2>${today ? __t("Today's mix is done ✓", 'අද මිශ්‍රණය අවසන් ✓', 'இன்றைய கலவை முடிந்தது ✓') : __t("Today's mixed practice", 'අද මිශ්‍ර පුහුණුව', 'இன்றைய கலப்புப் பயிற்சி')}</h2>
        <p>${studied ? __t(`${dc.length ? `Mistakes to fix: ${Math.min(4, dc.length)}. ` : ''}Questions from ${Math.min(studied, 6)} different sections. Mixing topics and spacing practice over days helps you remember until the exam.`, `නිවැරදි කිරීමට වැරදි ${Math.min(4, dc.length)} ක් සහ විවිධ කොටස් ${Math.min(studied, 6)} කින් ප්‍රශ්න. මාතෘකා මිශ්‍ර කිරීම සහ දින ගණනක් පුරා පුහුණුව බෙදීම විභාගය දක්වා මතකය රැක ගැනීමට උපකාරී වේ.`, `திருத்த ${Math.min(4, dc.length)} தவறுகளும் ${Math.min(studied, 6)} வெவ்வேறு பகுதிகளின் வினாக்களும். தலைப்புகளைக் கலந்து நாள்களுக்கு இடைவெளி விட்டுப் பயிற்சி செய்வது தேர்வு வரை நினைவில் வைக்க உதவும்.`) : __t('Study a section first. Then a short mixed session appears here every day.', 'පළමුව කොටසක් අධ්‍යයනය කරන්න. ඉන්පසු සෑම දිනකම කෙටි මිශ්‍ර සැසියක් මෙහි දිස් වේ.', 'முதலில் ஒரு பகுதியைப் படியுங்கள். பின் ஒவ்வொரு நாளும் குறுகிய கலப்பு அமர்வு இங்கு தோன்றும்.')}</p></div>
        ${studied || dc.length ? `<a class="btn amber" href="#review/daily">${today ? __t('Another mix', 'තවත් මිශ්‍රණයක්', 'மற்றொரு கலவை') : __t('Start', 'අරඹන්න', 'தொடங்கு')} →</a>` : `<a class="btn amber" href="#topics">${L.topics()} →</a>`}</section>
      <div class="ptiles">
        <a href="#play">${icon('play', 22)}<span><b>${L.play()}</b><small>${__t('Play every animation and 3D model for stars', 'සෑම සජීවිකරණයක් සහ 3D ආකෘතියක් ම ක්‍රීඩා කර තරු දිනන්න', 'ஒவ்வோர் அசைவூட்டத்தையும் 3D மாதிரியையும் விளையாடி நட்சத்திரங்களை வெல்லுங்கள்')}</small></span></a>
        <a href="#papers">${icon('papers', 22)}<span><b>${L.papers()}</b><small>${__t('Past papers and timed tests', 'පසුගිය ප්‍රශ්න පත්‍ර සහ කාලය සහිත පරීක්ෂණ', 'கடந்த வினாத்தாள்களும் நேர வரம்புத் தேர்வுகளும்')}</small></span></a>
        <a href="#cards">${icon('cards', 22)}<span><b>${__t('Cue cards', 'ඉඟි කාඩ්පත්', "நினைவூட்டல் அட்டைகள்")}</b><small>${__t('Every key rule, by unit', 'සියලු මූලික රීති, පාඩම අනුව', 'அனைத்து முக்கிய விதிகளும், அலகு வாரியாக')}</small></span></a>
        <a href="#notes">${icon('notes', 22)}<span><b>${L.notes()}</b><small>${__t('Make revision notes to print', 'මුද්‍රණය සඳහා පුනරීක්ෂණ සටහන් සාදන්න', 'அச்சிட மீள்பார்வைக் குறிப்புகள்')}</small></span></a>
        <a href="#3d">${icon('3d', 22)}<span><b>${L['3d']()}</b><small>${__t('Turn solids and watch them fill', 'ඝන වස්තු කරකවා පිරෙන අයුරු බලන්න', 'திண்மங்களைச் சுழற்றி நிரம்புவதைப் பாருங்கள்')}</small></span></a>
        <a href="#plan">${icon('plan', 22)}<span><b>${L.plan()}</b><small>${__t('Timetable and exam countdown', 'කාලසටහන සහ විභාග ගණන් කිරීම', 'நேர அட்டவணையும் தேர்வு எண்ணிக்கையும்')}</small></span></a>
      </div>
      <div class="rhero">
        <div class="rbox"><div class="h3">${__t('Cue cards · key rules', 'ඉඟි කාඩ්පත් · මූලික රීති', "நினைவூட்டல் அட்டைகள் · முக்கிய விதிகள்")}</div><div class="big">${cue.length}</div><div class="sub" style="margin:0">${cue.length ? __t('cards chosen from your progress: due cards, your weakest sections and what you learnt recently', 'ඔබේ ප්‍රගතිය අනුව තෝරාගත් කාඩ්පත්: කල් පිරුණු ඒවා, දුර්වලම කොටස් සහ මෑතකදී ඉගෙන ගත් දේ', "உங்கள் முன்னேற்றத்திலிருந்து தெரிவுசெய்யப்பட்ட அட்டைகள்: காலம் வந்தவை, மிகப் பலவீனமான பகுதிகள், அண்மையில் கற்றவை") : __t('Open a few sections to get cue cards.', 'ඉඟි කාඩ්පත් ලබා ගැනීමට කොටස් කිහිපයක් විවෘත කරන්න.', "நினைவூட்டல் அட்டைகளைப் பெற சில பகுதிகளைத் திறக்க.")}</div>
          ${cue.length ? `<a class="btn pri" href="#cards/go/auto">${__t('Start suggested cards', 'යෝජිත කාඩ්පත් අරඹන්න', "பரிந்துரைக்கப்பட்ட அட்டைகளைத் தொடங்குக")} →</a>` : ''}
          <div class="row" style="gap:8px">${weakN ? `<a class="btn sm" href="#cards/go/weak">${__t('Weak sections', 'දුර්වල කොටස්', "பலவீனமான பகுதிகள்")} (${weakN})</a>` : ''}${studiedN ? `<a class="btn sm" href="#cards/go/all">${__t('All studied', 'අධ්‍යයනය කළ සියල්ල', "கற்ற அனைத்தும்")} (${studiedN})</a>` : ''}
            <select class="btn sm" id="cueUnit" aria-label="${__t('Cards for one unit', 'එක් පාඩමක කාඩ්පත්', "ஒரு பாடத்துக்கான அட்டைகள்")}"><option value="">${__t('By unit…', 'පාඩම අනුව…', "பாடவாரியாக…")}</option>${UG.map(u => `<option value="${u.n}">${u.n} · ${esc(strip(u.t))}</option>`).join('')}</select></div></div>
        <div class="rbox"><div class="h3">${__t('Saved mistakes', 'සුරැකි වැරදි', "சேமித்த தவறுகள்")}</div><div class="big">${dc.length}</div><div class="sub" style="margin:0">${dc.length ? __t('cards are due today', 'කාඩ්පත් අද පුනරීක්ෂණය කළ යුතුයි', "அட்டைகளை இன்று மீட்ட வேண்டும்") : all.length ? __t(`Nothing due now. Next cards in ${inDays} day${inDays === 1 ? '' : 's'}.`, `දැන් කිසිවක් නැත. ඊළඟ කාඩ්පත් දින ${inDays} කින්.`, `தற்போது எதுவும் இல்லை. அடுத்த அட்டைகள் ${inDays} நாளில்.`) : __t('Questions you get wrong in tests are saved here.', 'පරීක්ෂණවලදී ඔබ වැරදි කරන ප්‍රශ්න මෙහි සුරැකේ.', "பரீட்சைகளில் நீங்கள் தவறும் வினாக்கள் இங்கே சேமிக்கப்படும்.")}</div>
          ${dc.length ? `<a class="btn pri" href="#review/go">${__t(`Review ${Math.min(10, dc.length)} card${dc.length > 1 ? 's' : ''}`, `කාඩ්පත් ${Math.min(10, dc.length)} ක් පුනරීක්ෂණය`, `${Math.min(10, dc.length)} அட்டைகளை மீட்டுக`)} →</a>` : all.length ? `<a class="btn" href="#review/early">${__t('Practise them early', 'කලින් පුහුණු වන්න', "முன்கூட்டியே பயிற்சி செய்க")}</a>` : ''}
          ${all.length ? `<div class="boxes" aria-label="${__t('Cards in each box', 'එක් එක් පෙට්ටියේ කාඩ්පත්', "ஒவ்வொரு பெட்டியிலுமுள்ள அட்டைகள்")}">${boxes.map((n, i) => `<span><b>${n}</b>${__t('Box', 'පෙට්ටිය', "பெட்டி")} ${i + 1}</span>`).join('')}</div>` : ''}</div>
        <div class="rbox"><div class="h3">${__t('Mixed practice', 'මිශ්‍ර පුහුණුව', "கலப்புப் பயிற்சி")}</div><div class="big">10</div><div class="sub" style="margin:0">${__t('Questions from sections you have studied, mixed together. Mixing topics trains you to pick the right method, as in the exam.', 'ඔබ අධ්‍යයනය කළ කොටස්වලින් මිශ්‍ර කළ ප්‍රශ්න. මාතෘකා මිශ්‍ර කිරීමෙන් විභාගයේ මෙන් නිවැරදි ක්‍රමය තෝරා ගැනීමට පුහුණු වේ.', "நீங்கள் கற்ற பகுதிகளிலிருந்து கலக்கப்பட்ட வினாக்கள். தலைப்புகளைக் கலப்பது, பரீட்சையில் போலச் சரியான முறையைத் தெரிவுசெய்யப் பயிற்றுவிக்கும்.")}</div>
          ${tried.length >= 2 ? `<a class="btn pri" href="#review/mixed">${__t('Start mixed practice', 'මිශ්‍ර පුහුණුව අරඹන්න', "கலப்புப் பயிற்சியைத் தொடங்குக")} →</a>` : `<div class="chip">${__t('Take tests in 2 sections to unlock', 'අගුළු හැරීමට කොටස් 2 ක පරීක්ෂණ කරන්න', "திறப்பதற்கு 2 பகுதிகளில் பரீட்சை செய்க")}</div>`}</div></div>
      <section class="card mt"><div class="h3">${__t('How review works', 'පුනරීක්ෂණය ක්‍රියා කරන ආකාරය', "மீட்டல் செயற்படும் விதம்")}</div>
        <p class="sub">${__t('Each wrong answer becomes a card in box 1. Answer it correctly and it moves to the next box, which comes back after a longer gap: 1, 3, 7, 16 and 35 days. Get it wrong and it goes back to box 1. Spacing practice out like this helps you remember for the exam.', 'සෑම වැරදි පිළිතුරක්ම 1 වන පෙට්ටියේ කාඩ්පතක් බවට පත් වේ. එය නිවැරදිව පිළිතුරු දුන් විට ඊළඟ පෙට්ටියට යන අතර, දින 1, 3, 7, 16 සහ 35 ලෙස වැඩි කාලයකට පසු නැවත පැමිණේ. වැරදුණොත් එය නැවත 1 වන පෙට්ටියට යයි. මෙලෙස කාලයෙන් කාලයට පුහුණු වීම විභාගය සඳහා මතක තබා ගැනීමට උපකාරී වේ.', "ஒவ்வொரு தவறான விடையும் பெட்டி 1 இல் ஓர் அட்டையாகும். அதற்குச் சரியாக விடையளித்தால் அது அடுத்த பெட்டிக்குச் சென்று, 1, 3, 7, 16, 35 நாள்கள் என நீண்ட இடைவெளியின் பின் மீண்டும் வரும். தவறினால் மீண்டும் பெட்டி 1 க்குச் செல்லும். இவ்வாறு இடைவெளிவிட்டுப் பயிற்சி செய்வது பரீட்சைக்கு நினைவில் வைத்திருக்க உதவும்.")}</p>
        ${all.length ? `<ul class="plist">${all.slice().sort((a, b) => a.due - b.due).slice(0, 8).map(c => `<li><a href="#${c.id}"><span>${byId[c.id] ? byId[c.id].code : ''} · ${esc(c.q.length > 80 ? c.q.slice(0, 78) + '…' : c.q)}</span><span class="chip ${c.due <= Date.now() ? 'mid' : ''}">${__t('Box', 'පෙට්ටිය', "பெட்டி")} ${c.box}</span></a></li>`).join('')}</ul>` : ''}</section>`;
    const cu = $('#cueUnit'); if (cu) cu.onchange = () => { if (cu.value) location.hash = '#cards/go/unit-' + cu.value; };
    document.title = `${L.review()} – OL ${__t('Maths', 'ගණිතය', "கணிதம்")}`;
  }

  /* ---------------- progress ---------------- */
  function progressPage(sub) {
    const st = OL.stats(), p = P(), C = OL.coach;
    const pct = Math.round((st.done / LIST.length) * 100);
    const units = C.unitModel();
    const MC = ['var(--line2)', 'var(--blue)', 'var(--amber)', 'var(--green)', '#D9A520'];
    // 1. test scores over time with a moving average
    const at = p.attempts.slice(-30);
    const W = 600, H = 200, X0 = 34, Y0 = 12, ph = H - 30;
    const xs = i => X0 + (at.length < 2 ? (W - X0) / 2 : i * (W - X0 - 10) / (at.length - 1)), ys = v => Y0 + ph - v / 10 * ph;
    let sc = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${__t('Test scores over time', 'කාලයත් සමඟ පරීක්ෂණ ලකුණු', "காலப்போக்கில் பரீட்சைப் புள்ளிகள்")}">`;
    for (let v = 0; v <= 10; v += 2) sc += `<line class="gl" x1="${X0}" x2="${W}" y1="${ys(v)}" y2="${ys(v)}"/><text x="${X0 - 8}" y="${ys(v) + 4}" font-size="11" text-anchor="end">${v}</text>`;
    sc += `<line x1="${X0}" x2="${W}" y1="${ys(PASS)}" y2="${ys(PASS)}" stroke="var(--green)" stroke-dasharray="5 4"/><text x="${W}" y="${ys(PASS) - 5}" font-size="11" text-anchor="end" style="fill:var(--green)">${__t('pass 7', 'සමත් 7', "சித்தி 7")}</text>`;
    if (at.length) {
      const avg = at.map((a, i) => { const w = at.slice(Math.max(0, i - 2), i + 1); return w.reduce((s, x) => s + x.s, 0) / w.length; });
      sc += `<polyline points="${avg.map((v, i) => `${xs(i)},${ys(v)}`).join(' ')}" fill="none" stroke="var(--brand)" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>`;
      at.forEach((a, i) => { sc += `<circle cx="${xs(i)}" cy="${ys(a.s)}" r="5" fill="${a.s >= PASS ? 'var(--green)' : a.s >= 4 ? 'var(--amber)' : 'var(--red)'}" stroke="var(--paper)" stroke-width="2"><title>${byId[a.id] ? byId[a.id].code : ''}: ${a.s}/10 · ${new Date(a.t).toLocaleDateString()}</title></circle>`; });
    }
    sc += '</svg>';
    // 2. sections complete, week by week (last 10 weeks)
    const firstPass = Object.values(p.passDays).map(d => d && d[0]).filter(Boolean).map(d => +new Date(d + 'T12:00'));
    const wk = [], now = Date.now();
    for (let k = 9; k >= 0; k--) { const end = now - k * 7 * DAY; wk.push({ end, n: firstPass.filter(t => t <= end).length }); }
    const maxN = Math.max(4, ...wk.map(w => w.n));
    let gr = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${__t('Sections complete by week', 'සතිය අනුව සම්පූර්ණ කොටස්', "வாரவாரியாக நிறைவுற்ற பகுதிகள்")}">`;
    const bw = (W - X0) / wk.length;
    for (let v = 0; v <= maxN; v += Math.ceil(maxN / 4)) gr += `<line class="gl" x1="${X0}" x2="${W}" y1="${Y0 + ph - v / maxN * ph}" y2="${Y0 + ph - v / maxN * ph}"/><text x="${X0 - 8}" y="${Y0 + ph - v / maxN * ph + 4}" font-size="11" text-anchor="end">${v}</text>`;
    wk.forEach((w, i) => { const h = w.n / maxN * ph; gr += `<rect x="${X0 + i * bw + 6}" y="${Y0 + ph - h}" width="${bw - 12}" height="${Math.max(1, h)}" rx="6" fill="var(--brand)" opacity="${.45 + .55 * (i / (wk.length - 1))}"><title>${w.n}</title></rect>
      <text x="${X0 + i * bw + bw / 2}" y="${H - 4}" font-size="10" text-anchor="middle">${i === wk.length - 1 ? __t('now', 'දැන්', "இப்போது") : '−' + (wk.length - 1 - i) + __t('w', 'ස', "வா")}</text>`; });
    gr += '</svg>';
    // 3. study activity heat map (12 weeks)
    const cells = []; const d0 = new Date(); d0.setDate(d0.getDate() - 83 - d0.getDay());
    for (let k = 0; k < 84 + new Date().getDay() + 1; k++) { const d = new Date(d0); d.setDate(d0.getDate() + k); const n = p.days[OL.dayKey(d)] || 0; cells.push(`<i class="${n >= 8 ? 'h3' : n >= 3 ? 'h2' : n ? 'h1' : ''}" title="${d.toLocaleDateString()}: ${n}"></i>`); }
    // 4. estimated mastery by unit
    const ub = units.map(r => `<a class="urow" href="#u${r.u.n}-1"><span class="num${r.n && r.p >= .8 ? ' full' : ''}">${r.u.n}</span><span class="ut">${esc(r.u.t)}</span>
      <span class="bar"><i style="width:${r.p * 100}%;background:${r.p >= .8 ? 'var(--green)' : r.p >= .5 ? 'var(--amber)' : r.n ? 'var(--red)' : 'var(--line2)'}"></i></span><span class="uc">${r.n ? Math.round(r.p * 100) + '%' : '–'}</span><span class="ua">${r.n}/${r.tot}</span></a>`).join('');
    // 5. cue-card stats (last 30 days)
    const cl = (p.cueLog || []).filter(c => c[0] > now - 30 * DAY), cg = cl.filter(c => c[2] >= 2).length;
    const ins = C.insights(), IIC = { up: '↗', down: '↘', flat: '→', best: '★', weak: '!', fade: '↻' };
    page.innerHTML = `<h1 class="title">${__t('My progress', 'මගේ ප්‍රගතිය', "எனது முன்னேற்றம்")}</h1>
      <section class="pgrid">
        <div class="pcard big"><div class="dial" style="--p:${pct}"><div><b>${pct}%</b><small>${__t('complete', 'සම්පූර්ණයි', "நிறைவு")}</small></div></div>
          <div><div class="pt">${__t(`${st.done} of ${LIST.length} sections complete`, `කොටස් ${LIST.length} න් ${st.done} ක් සම්පූර්ණයි`, `${LIST.length} பகுதிகளில் ${st.done} நிறைவு`)}</div><div class="sub">${__t('A section is complete when you score 7/10 or better. It is mastered when you score 9 or 10 on two different days.', 'පරීක්ෂණයෙන් 7/10 හෝ වැඩියෙන් ලබා ගත් විට කොටස සම්පූර්ණ වේ. වෙනස් දින දෙකකදී 9 හෝ 10 ලබා ගත් විට එය ප්‍රගුණ වේ.', "பரீட்சையில் 7/10 அல்லது அதற்கு மேல் பெற்றால் பகுதி நிறைவுறும். வெவ்வேறு இரண்டு நாள்களில் 9 அல்லது 10 பெற்றால் அதில் தேர்ச்சி பெற்றதாகும்.")}</div></div></div>
        <div class="pcard"><b>${st.tests}</b><small>${__t('tests taken', 'පරීක්ෂණ කළා', "செய்த பரீட்சைகள்")}</small></div>
        <div class="pcard"><b>${st.tests ? st.avg.toFixed(1) : '–'}</b><small>${__t('average score / 10', 'සාමාන්‍ය ලකුණ / 10', "சராசரிப் புள்ளி / 10")}</small></div>
        <div class="pcard"><b>${cl.length}</b><small>${__t('cue cards revised (30 days)', 'පුනරීක්ෂණය කළ ඉඟි කාඩ්පත් (දින 30)', "மீட்டிய நினைவூட்டல் அட்டைகள் (30 நாள்)")}${cl.length ? ` · ${Math.round(cg / cl.length * 100)}% ${__t('remembered', 'මතක තිබුණි', "நினைவுகூரப்பட்டது")}` : ''}</small></div>
        <div class="pcard"><b>${st.streak}</b><small>${__t(`day streak · ${st.days} study day${st.days === 1 ? '' : 's'}`, `අඛණ්ඩ දින · අධ්‍යයන දින ${st.days}`, `தொடர் நாள்கள் · கற்ற நாள்கள் ${st.days}`)}</small></div></section>
      <section class="card mt"><div class="h3">${__t('Progress spider graph', 'ප්‍රගති මකුළු ප්‍රස්තාරය', 'முன்னேற்றச் சிலந்தி வரைபு')}</div><div id="rdrHost"></div></section>
      <a class="card mt rp-link" href="#report"><b>${__t('Progress report for a parent or teacher', 'දෙමාපියෙකුට හෝ ගුරුවරයෙකුට ප්‍රගති වාර්තාව', 'பெற்றோர் அல்லது ஆசிரியருக்கான முன்னேற்ற அறிக்கை')}</b><small>${__t('Print it, save as PDF or share it.', 'මුද්‍රණය කරන්න, PDF ලෙස සුරකින්න හෝ බෙදාගන්න.', 'அச்சிடுக, PDF ஆகச் சேமிக்க அல்லது பகிர்க.')}</small></a>
      ${ins.length ? `<section class="card mt"><div class="h3">${__t('What your progress shows', 'ඔබේ ප්‍රගතියෙන් පෙනෙන දේ', "உங்கள் முன்னேற்றம் காட்டுவது")}</div><ul class="insights">${ins.map(([k, t]) => `<li><i>${IIC[k]}</i><span>${esc(t)}</span></li>`).join('')}</ul></section>` : ''}
      <section class="card mt" id="plan"><div class="row sb"><div class="h3" style="margin:0">${__t('Your 3-day study plan', 'ඔබේ දින 3 අධ්‍යයන සැලැස්ම', "உங்கள் 3 நாள் கற்றல் திட்டம்")}</div><span class="chip br">✦ ${__t('Smart coach', 'ස්මාර්ට් උපදේශකයා', "நுண்ணறிவு ஆலோசகர்")}</span></div>${C.planHTML()}</section>
      <div class="charts">
        <section class="card chart"><div class="h3">${__t('Test scores over time', 'කාලයත් සමඟ පරීක්ෂණ ලකුණු', "காலப்போக்கில் பரீட்சைப் புள்ளிகள்")}</div>${at.length ? sc + `<div class="legend"><span><i class="md m3"></i>${__t('7 or more', '7 හෝ වැඩි', "7 அல்லது மேல்")}</span><span><i class="md m2"></i>4–6</span><span><b style="color:var(--brand)">—</b> ${__t('average of last 3', 'අවසන් 3 හි සාමාන්‍යය', "கடைசி 3 இன் சராசரி")}</span></div>` : `<p class="sub">${__t('No tests yet. Finish a section’s 10-question test to see your scores here.', 'තවම පරීක්ෂණ නැත. ඔබේ ලකුණු මෙහි දැකීමට කොටසක ප්‍රශ්න 10 පරීක්ෂණය නිම කරන්න.', "இன்னும் பரீட்சைகள் இல்லை. உங்கள் புள்ளிகளை இங்கே காண ஒரு பகுதியின் 10 வினாப் பரீட்சையை முடிக்க.")}</p>`}</section>
        <section class="card chart"><div class="h3">${__t('Sections complete, week by week', 'සතියෙන් සතියට සම්පූර්ණ කොටස්', "வாரவாரியாக நிறைவுற்ற பகுதிகள்")}</div>${gr}</section>
        <section class="card"><div class="h3">${__t('Study days · last 12 weeks', 'අධ්‍යයන දින · පසුගිය සති 12', "கற்ற நாள்கள் · கடந்த 12 வாரங்கள்")}</div><div class="heat" style="margin-top:10px">${cells.join('')}</div>
          <div class="legend"><span><i class="md" style="border-radius:3px;background:var(--line);border:0"></i>${__t('none', 'නැත', "இல்லை")}</span><span><i class="md" style="border-radius:3px;border:0;background:var(--green)"></i>${__t('a lot', 'බොහෝ', "அதிகம்")}</span></div></section>
        <section class="card"><div class="h3">${__t('Mastery of all sections', 'සියලු කොටස්වල ප්‍රගුණතාව', "எல்லாப் பகுதிகளினதும் தேர்ச்சி")}</div>
          <div class="mbar">${st.mcount.map((n, m) => n ? `<i style="width:${(n / LIST.length) * 100}%;background:${MC[m]}" title="${OL.MNAME()[m]}: ${n}"></i>` : '').join('')}</div>
          <div class="legend">${OL.MNAME().map((n, m) => `<span><i class="md m${m}"></i>${n} <b>${st.mcount[m]}</b></span>`).join('')}</div></section>
      </div>
      <section class="card mt"><div class="h3">${__t('Suggestions from your progress', 'ඔබේ ප්‍රගතිය අනුව යෝජනා', "உங்கள் முன்னேற்றத்திலிருந்து பரிந்துரைகள்")}</div>${coachBlock(6)}</section>
      <section class="card mt"><div class="h3">${__t('Estimated mastery by unit', 'පාඩම අනුව ඇස්තමේන්තුගත ප්‍රගුණතාව', "பாடவாரியாக மதிப்பிடப்பட்ட தேர்ச்சி")}</div>
        <p class="sub">${__t('Estimated on this device from all your answers, including cue cards, and lowered slowly over time if you do not practise.', 'ඉඟි කාඩ්පත් ද ඇතුළුව ඔබේ සියලු පිළිතුරු අනුව මෙම උපාංගයේම ඇස්තමේන්තු කෙරේ; ඔබ පුහුණු නොවන්නේ නම් කාලයත් සමඟ සෙමින් අඩු වේ.', "நினைவூட்டல் அட்டைகள் உட்பட உங்கள் எல்லா விடைகளையும் கொண்டு இச்சாதனத்திலேயே மதிப்பிடப்படுகிறது; பயிற்சி செய்யாவிடின் காலப்போக்கில் மெதுவாகக் குறையும்.")}</p>
        <div class="urows">${ub}</div></section>${paperTopicsCard()}`;
    OL.radar.mount($('#rdrHost'), { items: mathsItems() });
    document.title = __t(`My progress – Grade ${GN} Maths`, `මගේ ප්‍රගතිය – ${GN} ශ්‍රේණිය ගණිතය`, `எனது முன்னேற்றம் – தரம் ${GN} கணிதம்`);
    if (sub === 'plan') setTimeout(() => { const el = $('#plan'); if (el) el.scrollIntoView({ block: 'start' }); }, 30);
  }

  /* ---------------- settings ---------------- */
  const ACCENTS = { sky: '#2F67CF', teal: '#1F6F78', blue: '#2F5FA7', green: '#2E7D4F', purple: '#6A4CA8', rose: '#A8456A', brown: '#8A5A1E' };
  function applyLook() {
    const de = document.documentElement, th = OL.get('ol-theme', 'system');
    const dark = th === 'dark' || (th === 'system' && window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches);
    de.dataset.theme = th === 'sepia' ? 'sepia' : dark ? 'dark' : 'light';
    de.dataset.accent = OL.get('ol-accent', 'sky');
    de.dataset.size = OL.get('ol-size', 'm');
    const m = document.querySelector('meta[name=theme-color]:not([media])') || document.head.appendChild(Object.assign(document.createElement('meta'), { name: 'theme-color' }));
    m.content = getComputedStyle(de).getPropertyValue(de.dataset.theme === 'light' ? (de.dataset.accent === 'sky' ? '--sky' : '--brand') : '--bg').trim() || '#1F6F78';
  }
  function settings() {
    const th = OL.get('ol-theme', 'system'), mo = OL.get('ol-motion', 'auto'), goal = OL.get('ol-goal', '1'), ac = OL.get('ol-accent', 'sky'), sz = OL.get('ol-size', 'm');
    const seg = (name, cur, opts) => `<div class="seg" data-set="${name}">${opts.map(([v, t]) => `<button type="button" data-v="${v}" class="${v === cur ? 'on' : ''}">${t}</button>`).join('')}</div>`;
    const canI = OL.pwa && OL.pwa.canInstall();
    const THEMES = [['system', __t('Auto', 'ස්වයං', "தானியங்கி"), 'linear-gradient(90deg,#FCFCFB 50%,#1A222D 50%)'], ['light', __t('Soft light', 'මෘදු ආලෝක', "மென் ஒளி"), '#FCFCFB'], ['sepia', __t('Eye comfort', 'ඇස් සුවය', "கண் இதம்"), '#FBF6EC'], ['dark', __t('Dark', 'අඳුරු', "இருள்"), '#1A222D']];
    const me = OL.profile.cur(), nU = OL.profile.list().length;
    page.innerHTML = `<h1 class="title">${__t('Settings', 'සැකසීම්', "அமைப்புகள்")}</h1>
      <section class="card stu"><div class="row sb" style="gap:12px;flex-wrap:wrap">${me ? `<div class="lm-me">${OL.profile.avatar(me, true)}<div><b>${esc(me.name)}</b><small>${[OL.profile.gradeName(me.grade), me.cls, me.school, me.district].filter(Boolean).map(esc).join(' · ')}</small><small>${__t(`O/L exam ${me.examYear}`, `සා/පෙළ විභාගය ${me.examYear}`, `சா/த பரீட்சை ${me.examYear}`)}</small></div></div>` : `<div><b>${__t('No student profile yet', 'තවම සිසු පැතිකඩක් නැත', 'இன்னும் மாணவர் சுயவிவரம் இல்லை')}</b></div>`}
        <div class="row" style="gap:8px;flex-wrap:wrap">${me ? `<button type="button" class="btn sm" id="sMe">${__t('Edit my details', 'මගේ විස්තර සංස්කරණය', 'எனது விவரங்களைத் திருத்துக')}</button>` : `<button type="button" class="btn sm pri" id="sNew">${__t('Create my profile', 'මගේ පැතිකඩ සාදන්න', 'எனது சுயவிவரத்தை உருவாக்குக')}</button>`}
          ${me ? `<button type="button" class="btn sm" id="sAdd">${__t('Add a student', 'සිසුවෙකු එක් කරන්න', 'மாணவரைச் சேர்க்க')}</button>` : ''}${nU ? `<button type="button" class="btn sm ghost" id="sOut">${nU > 1 ? __t('Switch student', 'සිසුවා මාරු කරන්න', 'மாணவரை மாற்றுக') : __t('Log out', 'ඉවත් වන්න', 'வெளியேறுக')}</button>` : ''}</div></div>
        ${me && me.acct ? `<p class="sub acctline">${me.acct.p === 'apple' ? 'Apple' : me.acct.p === 'email' ? __t('Email', 'ඊමේල්', 'மின்னஞ்சல்') : 'Google'}${me.acct.email ? ' · ' + esc(me.acct.email) : ''}${OL.account.cloudOn() ? ' · ' + (OL.account.lastSync() ? __t(`backed up ${fmtD(new Date(OL.account.lastSync()))} ${new Date(OL.account.lastSync()).toTimeString().slice(0, 5)}`, `උපස්ථ කළේ ${fmtD(new Date(OL.account.lastSync()))} ${new Date(OL.account.lastSync()).toTimeString().slice(0, 5)}`, `காப்புப் பிரதி ${fmtD(new Date(OL.account.lastSync()))} ${new Date(OL.account.lastSync()).toTimeString().slice(0, 5)}`) : __t('waiting to back up', 'උපස්ථ කිරීමට රැඳී සිටී', 'காப்புப் பிரதிக்குக் காத்திருக்கிறது')) : ''}${OL.account.cloudOn() ? ` <button type="button" class="btn sm ghost" id="sSync">${__t('Sync now', 'දැන් සමමුහුර්ත කරන්න', 'இப்போது ஒத்திசைக்க')}</button>` : ''}</p>`
          : me && OL.account.enabled() ? `<div class="linkacct"><p class="sub">${OL.account.cloudOn() ? __t('Sign in to back up your progress and continue on another phone or computer.', 'ඔබේ ප්‍රගතිය උපස්ථ කර වෙනත් දුරකථනයක හෝ පරිගණකයක දිගටම කරගෙන යාමට පිවිසෙන්න.', 'உங்கள் முன்னேற்றத்தைக் காப்புப் பிரதி எடுத்து வேறு தொலைபேசியில் அல்லது கணினியில் தொடர உள்நுழைக.') : __t('Connect an account so you can log in with it.', 'එයින් පිවිසිය හැකි වන පරිදි ගිණුමක් සම්බන්ධ කරන්න.', 'அதனுடன் உள்நுழைய ஒரு கணக்கை இணைக்க.')}</p><div class="abox" id="sAcct"></div></div>` : ''}</section>
      <section class="card set mt">
        <div class="it"><span><b>${__t('Language', 'භාෂාව', "மொழி")}</b><small>English · සිංහල · தமிழ்</small></span>${seg('lang', LANG, [['en', 'English'], ['si', 'සිංහල'], ['ta', 'தமிழ்']])}</div>
        <div class="it"><span><b>${__t('Grade', 'ශ්‍රේණිය', "தரம்")}</b><small>${__t('Progress is kept separately for each grade.', 'එක් එක් ශ්‍රේණියේ ප්‍රගතිය වෙන වෙනම සුරැකේ.', "ஒவ்வொரு தரத்தினதும் முன்னேற்றம் தனித்தனியாகச் சேமிக்கப்படும்.")}</small></span>${seg('grade', String(GN), [['10', '10'], ['11', '11']])}</div>
      </section>
      <section class="card mt"><div class="h3">${__t('Appearance', 'පෙනුම', "தோற்றம்")}</div>
        <p class="sub">${__t('“Eye comfort” uses warm paper colours with less blue light, for long study sessions and evenings.', '“ඇස් සුවය” දිගු අධ්‍යයන කාලවලට සහ සවස් කාලයට, අඩු නිල් ආලෝකයක් සහිත උණුසුම් කඩදාසි වර්ණ භාවිත කරයි.', "“கண் இதம்” நீண்ட கற்றல் நேரங்களுக்கும் மாலை வேளைக்கும் ஏற்ற, குறைந்த நீல ஒளியுடைய வெதுவெதுப்பான காகித நிறங்களைப் பயன்படுத்தும்.")}</p>
        <div class="tprev" data-set="theme" style="margin-top:10px">${THEMES.map(([v, t, bg]) => `<button type="button" data-v="${v}" class="${v === th ? 'on' : ''}"><span style="background:${bg};border:1px solid var(--line2)"></span>${t}</button>`).join('')}</div>
        <div class="set">
        <div class="it"><span><b>${__t('Colour', 'වර්ණය', "நிறம்")}</b><small>${__t('Main colour for buttons and highlights.', 'බොත්තම් සහ ඉස්මතු කිරීම් සඳහා ප්‍රධාන වර්ණය.', "பொத்தான்களுக்கும் சிறப்புக் குறிப்புகளுக்குமான பிரதான நிறம்.")}</small></span><div class="sw" data-set="accent">${Object.entries(ACCENTS).map(([k, c]) => `<button type="button" data-v="${k}" class="${k === ac ? 'on' : ''}" style="background:${c}" aria-label="${k}"></button>`).join('')}</div></div>
        <div class="it"><span><b>${__t('Text size', 'අකුරු ප්‍රමාණය', "எழுத்தின் அளவு")}</b><small>${__t('Makes lessons, questions and buttons larger or smaller.', 'පාඩම්, ප්‍රශ්න සහ බොත්තම් විශාල හෝ කුඩා කරයි.', "பாடங்கள், வினாக்கள், பொத்தான்களைப் பெரிதாக்கும் அல்லது சிறிதாக்கும்.")}</small></span>${seg('size', sz, [['s', 'A−'], ['m', 'A'], ['l', 'A+'], ['xl', 'A++']])}</div>
        <div class="it"><span><b>${__t('Motion', 'චලනය', "அசைவு")}</b><small>${__t('“Calm” turns off moving effects. Lesson animations then show each step at once.', '“සන්සුන්” මගින් චලන ප්‍රයෝග අක්‍රිය කරයි. එවිට පාඩම් සජීවිකරණවල සෑම පියවරක්ම එකවර පෙන්වයි.', "“அமைதி” அசைவு விளைவுகளை நிறுத்தும். அப்போது பாட அசைவூட்டங்கள் ஒவ்வொரு படியையும் உடனே காட்டும்.")}</small></span>${seg('motion', mo, [['auto', __t('Auto', 'ස්වයං', "தானியங்கி")], ['full', __t('Full', 'සම්පූර්ණ', "முழுமை")], ['calm', __t('Calm', 'සන්සුන්', "அமைதி")]])}</div>
        <div class="it"><span><b>${__t('Daily goal', 'දෛනික ඉලක්කය', "நாளாந்த இலக்கு")}</b><small>${__t('Sections to practise each day.', 'දිනකට පුහුණු විය යුතු කොටස් ගණන.', "நாள்தோறும் பயிற்சி செய்ய வேண்டிய பகுதிகள்.")}</small></span>${seg('goal', goal, [['1', '1'], ['2', '2'], ['3', '3']])}</div></div>
      </section>
      <section class="card set mt">
        <div class="it"><span><b>${__t('Install the app', 'යෙදුම ස්ථාපනය කරන්න', "செயலியை நிறுவுக")}</b><small>${OL.pwa && OL.pwa.standalone() ? __t('Installed. It works without the internet.', 'ස්ථාපනය කර ඇත. අන්තර්ජාලය නොමැතිවද ක්‍රියා කරයි.', "நிறுவப்பட்டுள்ளது. இணையம் இல்லாமலும் இயங்கும்.") : __t('Add EduLab OL to your home screen and use it offline (Android, iPhone, computer).', 'EduLab OL මුල් තිරයට එක් කර අන්තර්ජාලය නොමැතිව භාවිත කරන්න (Android, iPhone, පරිගණක).')}</small></span>${canI ? `<button type="button" class="btn pri sm" id="sInst">${__t('Install', 'ස්ථාපනය', "நிறுவுக")}</button>` : ''}</div>
        <div class="it"><span><b>${__t('Introduction', 'හැඳින්වීම', "அறிமுகம்")}</b><small>${__t('See the welcome screens again.', 'පිළිගැනීමේ තිර නැවත බලන්න.', "வரவேற்புத் திரைகளை மீண்டும் பார்க்க.")}</small></span><button type="button" class="btn sm" id="sIntro">${__t('Show', 'පෙන්වන්න', "காட்டுக")}</button></div>
        <div class="it"><span><b>${__t('Clear my progress', 'මගේ ප්‍රගතිය මකන්න', "எனது முன்னேற்றத்தை அழிக்க")}</b><small>${__t(`Deletes Grade ${GN} scores, examples watched and review cards on this device. This cannot be undone.`, `මෙම උපාංගයේ ${GN} ශ්‍රේණියේ ලකුණු, නැරඹූ උදාහරණ සහ පුනරීක්ෂණ කාඩ්පත් මකා දමයි. මෙය ආපසු හැරවිය නොහැක.`, `இச்சாதனத்திலுள்ள தரம் ${GN} புள்ளிகள், பார்த்த உதாரணங்கள், மீட்டல் அட்டைகள் ஆகியவற்றை அழிக்கும். இதனை மீளப்பெற முடியாது.`)}</small></span><button type="button" class="btn sm danger" id="sReset">${__t('Clear', 'මකන්න', "அழிக்க")}</button></div>
      </section>
      <section class="card mt"><div class="h3">${__t('Your data and privacy', 'ඔබේ දත්ත සහ පෞද්ගලිකත්වය', 'உங்கள் தரவும் தனியுரிமையும்')}</div>
        <p class="sub">${__t('Your progress stays on this phone. Nothing is sent anywhere unless you turn on backup. No ads, no tracking, and your data is never sold.', 'ඔබේ ප්‍රගතිය මෙම දුරකථනයේම රැඳේ. ඔබ උපස්ථය සක්‍රිය නොකරන්නේ නම් කිසිවක් කොතැනකටවත් නොයවයි. දැන්වීම් නැත, ලුහුබැඳීම් නැත, ඔබේ දත්ත කිසිදා විකුණනු නොලැබේ.', 'உங்கள் முன்னேற்றம் இந்தத் தொலைபேசியிலேயே இருக்கும். காப்புப்பிரதியை இயக்காதவரை எதுவும் எங்கும் அனுப்பப்படாது. விளம்பரம் இல்லை, கண்காணிப்பு இல்லை, தரவு விற்கப்படாது.')}</p>
        <div class="row mt" style="gap:8px;flex-wrap:wrap"><a class="btn sm" href="#privacy">${__t('Privacy notice', 'පෞද්ගලිකත්ව දැනුම්දීම', 'தனியுரிமை அறிவிப்பு')}</a>
          <button type="button" class="btn sm" id="sExport">${__t('Download my data', 'මගේ දත්ත බාගන්න', 'எனது தரவைப் பதிவிறக்குக')}</button>
          ${me ? `<button type="button" class="btn sm ghost" id="sDelMe">${__t('Delete my data', 'මගේ දත්ත මකන්න', 'எனது தரவை நீக்குக')}</button>` : ''}</div>
      </section>
      <section class="card mt"><div class="h3">${__t('Moderator tools', 'මධ්‍යස්ථ මෙවලම්', 'நடுவர் கருவிகள்')}</div><p class="sub">${__t('For teachers: add past papers, term tests and model papers with answers for students.', 'ගුරුවරුන් සඳහා: සිසුන් සඳහා පිළිතුරු සහිත පසුගිය ප්‍රශ්න පත්‍ර, වාර පරීක්ෂණ සහ ආදර්ශ ප්‍රශ්න පත්‍ර එක් කරන්න.', 'ஆசிரியர்களுக்கு: மாணவர்களுக்காக விடைகளுடன் கடந்தகால, தவணை, மாதிரி வினாத்தாள்களைச் சேர்க்க.')}</p><a class="btn sm" href="#mod">✎ ${__t('Open moderator tools', 'මධ්‍යස්ථ මෙවලම් විවෘත කරන්න', 'நடுவர் கருவிகளைத் திறக்க')}</a></section>
      <section class="card mt"><div class="h3">${__t('About', 'පිළිබඳව', "பற்றி")}</div>
        <p class="sub">${__t('EduLab OL follows the Sri Lankan GCE O/L mathematics and science syllabuses for Grades 10 and 11. Lessons, examples, practicals and questions are written for this app; they are not copied from the textbooks or past papers. Your progress is stored only on this device.', 'EduLab OL 10 සහ 11 ශ්‍රේණි සඳහා ශ්‍රී ලංකා අ.පො.ස. සාමාන්‍ය පෙළ ගණිත සහ විද්‍යා විෂය නිර්දේශ අනුගමනය කරයි. පාඩම්, උදාහරණ, ප්‍රායෝගික සහ ප්‍රශ්න මෙම යෙදුම සඳහා ලියා ඇත; ඒවා පෙළපොත්වලින් හෝ පසුගිය ප්‍රශ්න පත්‍රවලින් පිටපත් කර නැත. ඔබේ ප්‍රගතිය සුරැකෙන්නේ මෙම උපාංගයේ පමණි.')}</p>
        <p class="sub">${__t('Tamil text without a translation yet is shown in English.', 'තවම පරිවර්තනය නොකළ දෙමළ පෙළ ඉංග්‍රීසියෙන් පෙන්වයි.', "இன்னும் மொழிபெயர்க்கப்படாத தமிழ் உரை ஆங்கிலத்தில் காட்டப்படும்.")}</p></section>
      ${tnote()}`;
    page.querySelectorAll('[data-set]').forEach(sg => sg.querySelectorAll('button').forEach(b => b.onclick = () => {
      const k = sg.dataset.set, v = b.dataset.v;
      if (k === 'lang') return setLang(v);
      if (k === 'grade') return setGrade(v);
      sg.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b));
      if (k === 'theme') OL.set('ol-theme', v);
      if (k === 'accent') OL.set('ol-accent', v);
      if (k === 'size') OL.set('ol-size', v);
      if (k === 'motion') { OL.set('ol-motion', v); const de = document.documentElement; de.classList.toggle('calm', v === 'calm'); de.classList.toggle('motion', v === 'full'); }
      if (k === 'goal') OL.set('ol-goal', v);
      applyLook();
    }));
    const si = $('#sInst'); if (si) si.onclick = () => OL.pwa.install().then(() => settings());
    $('#sIntro').onclick = () => OL.onboard.show({ again: true });
    const sMe = $('#sMe'); if (sMe) sMe.onclick = () => OL.profile.edit(() => { header(); settings(); });
    const sNew = $('#sNew'); if (sNew) sNew.onclick = () => OL.profile.form(null);
    const sAdd = $('#sAdd'); if (sAdd) sAdd.onclick = () => OL.profile.form(null, { back: () => {} });
    const sOut = $('#sOut'); if (sOut) sOut.onclick = () => OL.profile.signOut();
    const sSy = $('#sSync'); if (sSy) sSy.onclick = async () => { sSy.disabled = true; sSy.textContent = __t('Syncing…', 'සමමුහුර්ත වෙමින්…', 'ஒத்திசைக்கிறது…'); await OL.account.syncNow('button'); settings(); };
    const sA = $('#sAcct'); if (sA) OL.account.buttons(sA, (acct, x) => OL.account.onAccount(acct, Object.assign({ link: true }, x)).then(() => { header(); settings(); }));
    $('#sExport').onclick = () => {
      /* everything this student has on this phone, as one file they can keep or give to someone */
      const k = window.UK || '', me2 = OL.profile.cur(), data = {};
      ['g10maths-v2', 'g11maths-v1', 'ol-tt', 'ol-papers', 'ol-sci', 'ol-consent', 'ol-lang', 'ol-grade'].forEach(x => { const v = localStorage.getItem(x + (x === 'ol-lang' || x === 'ol-grade' ? '' : k)); if (v != null) { try { data[x] = JSON.parse(v); } catch (e) { data[x] = v; } } });
      const prof = me2 ? Object.assign({}, me2) : null; if (prof) { delete prof.pin; if (prof.acct) prof.acct = { p: prof.acct.p, email: prof.acct.email }; }
      const blob = new Blob([JSON.stringify({ app: 'EduLab OL', exported: new Date().toISOString(), student: prof, data }, null, 2)], { type: 'application/json' });
      const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `edulab-my-data-${new Date().toISOString().slice(0, 10)}.json`; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
    };
    const sDel = $('#sDelMe'); if (sDel) sDel.onclick = () => OL.profile.edit(() => { header(); settings(); });
    const rb = $('#sReset');
    rb.onclick = () => {
      if (rb.dataset.sure) { OL.reset(); ring(); buildTabbar('settings'); rb.textContent = __t('Cleared', 'මකා දැමිණි', "அழிக்கப்பட்டது"); rb.disabled = true; return; }
      rb.dataset.sure = 1; rb.textContent = __t('Tap again to confirm', 'තහවුරු කිරීමට නැවත ඔබන්න', "உறுதிப்படுத்த மீண்டும் தொடுக");
    };
    document.title = `${L.settings()} – OL`;
  }

  /* maths progress by unit and section (mastery from the coach model), for the spider graph and the report */
  function mathsItems() {
    const C = OL.coach, stu = new Set(C.studied().map(x => x.id)), strip = h => String(h || '').replace(/<[^>]+>/g, '');
    return UG.map(u => { const subs = u.subs.map((s, i) => { const id = `u${u.n}-${i + 1}`, on = stu.has(id); return { label: strip(s.t), short: `${u.n}.${i + 1}`, v: on ? C.model(id).p * 100 : 0, started: on, href: '#' + id }; });
      return { label: strip(u.t), short: String(u.n), v: subs.reduce((a, s) => a + s.v, 0) / Math.max(1, subs.length), started: subs.some(s => s.started), href: `#u${u.n}-1`, subs }; });
  }

  /* ---------------- progress report: for the student, a parent or a teacher ----------------
     Made on this phone. Print it (or save as PDF), share a short text, or give the teacher a small
     report file with only a nickname and topic percentages. Teachers open several files in the class view. */
  const rpct = it => it.started ? Math.round(it.v) + '%' : '–';
  function reportData() {
    const me = OL.profile.cur(), g = String(GN), days = (OL.sci && OL.sci.studyDays ? OL.sci.studyDays(30) : 0);
    const mdays = (() => { let c = 0; for (let i = 0; i < 30; i++) if (P().days[OL.dayKey(new Date(Date.now() - i * 864e5))]) c++; return c; })();
    const slim = items => items.map(u => ({ n: u.short, t: u.label, v: Math.round(u.v), s: u.started, subs: u.subs.map(x => ({ n: x.short, t: x.label, v: Math.round(x.v), s: x.started })) }));
    return { edulab: 'report', v: 1, name: me ? me.name.trim().split(/\s+/)[0] : '', grade: g, date: new Date().toISOString().slice(0, 10), days: Math.max(days, mdays),
      maths: slim(mathsItems()), sci: OL.sci && OL.sci.topicItems ? slim(OL.sci.topicItems(g, 'sci')) : [] };
  }
  function rsum(list) {
    const subs = list.flatMap(u => u.subs.length ? u.subs.map(x => Object.assign({ u: u.n }, x)) : [u]), st = subs.filter(x => x.s);
    return { avg: st.length ? Math.round(st.reduce((a, x) => a + x.v, 0) / st.length) : null, started: st.length, all: subs.length,
      strong: st.filter(x => x.v >= 70).sort((a, b) => b.v - a.v).slice(0, 3), weak: st.filter(x => x.v < 70).sort((a, b) => a.v - b.v).slice(0, 3) };
  }
  function reportHTML(d) {
    const block = (name, list) => { const r = rsum(list); return `<section class="card mt rp-sub"><div class="h3">${name}</div>
      <div class="pgrid"><div class="pcard"><b>${r.avg == null ? '–' : r.avg + '%'}</b><small>${__t('average in started sections', 'ආරම්භ කළ කොටස්වල සාමාන්‍යය', 'தொடங்கிய பகுதிகளின் சராசரி')}</small></div><div class="pcard"><b>${r.started}/${r.all}</b><small>${__t('sections started', 'ආරම්භ කළ කොටස්', 'தொடங்கிய பகுதிகள்')}</small></div></div>
      ${r.strong.length ? `<p class="sub"><b>${__t('Strong', 'ශක්තිමත්', 'வலுவானவை')}:</b> ${r.strong.map(x => `${esc(x.t)} (${x.v}%)`).join(' · ')}</p>` : ''}
      ${r.weak.length ? `<p class="sub"><b>${__t('To improve', 'වැඩිදියුණු කළ යුතු', 'மேம்படுத்த')}:</b> ${r.weak.map(x => `${esc(x.t)} (${x.v}%)`).join(' · ')}</p>` : ''}
      <table class="rp-t"><thead><tr><th>#</th><th>${__t('Topic', 'මාතෘකාව', 'தலைப்பு')}</th><th>${__t('Progress', 'ප්‍රගතිය', 'முன்னேற்றம்')}</th></tr></thead><tbody>${list.map(u => `<tr><td>${esc(u.n)}</td><td>${esc(u.t)}</td><td><span class="bar"><i style="width:${u.s ? Math.max(3, u.v) : 0}%"></i></span> ${u.s ? u.v + '%' : '–'}</td></tr>`).join('')}</tbody></table></section>`; };
    return `<div class="rp-head card"><div><b>${esc(d.name || __t('Student', 'සිසුවා', 'மாணவர்'))}</b><small>${__t(`Grade ${esc(d.grade)} · report of ${esc(d.date)} · studied on ${d.days} of the last 30 days`, `${esc(d.grade)} ශ්‍රේණිය · ${esc(d.date)} වාර්තාව · පසුගිය දින 30 න් දින ${d.days} ක් ඉගෙන ගත්තා`, `தரம் ${esc(d.grade)} · ${esc(d.date)} அறிக்கை · கடந்த 30 நாட்களில் ${d.days} நாட்கள் படித்தார்`)}</small></div><span class="rp-logo">EduLab OL</span></div>
      ${block(__t('Mathematics', 'ගණිතය', 'கணிதம்'), d.maths)}${d.sci.length ? block(__t('Science', 'විද්‍යාව', 'விஞ்ஞானம்'), d.sci) : ''}
      <p class="sub rp-note">${__t('Percentages compare the student with the syllabus, not with other students. Sections not yet started show –.', 'ප්‍රතිශත සිසුවා විෂය නිර්දේශය සමඟ සසඳයි, අනෙක් සිසුන් සමඟ නොවේ. තවම ආරම්භ නොකළ කොටස් – ලෙස පෙන්වයි.', 'சதவீதங்கள் மாணவரைப் பாடத்திட்டத்துடன் ஒப்பிடுகின்றன, மற்ற மாணவர்களுடன் அல்ல. தொடங்காத பகுதிகள் – எனக் காட்டப்படும்.')}</p>`;
  }
  function reportText(d) {
    const line = (n, l) => { const r = rsum(l); return `${n}: ${r.avg == null ? '–' : r.avg + '%'} (${r.started}/${r.all})${r.weak.length ? ' · ' + __t('to improve', 'වැඩිදියුණු කළ යුතු', 'மேம்படுத்த') + ': ' + r.weak.map(x => `${x.t} ${x.v}%`).join(', ') : ''}`; };
    return `EduLab OL · ${d.name} · ${__t('Grade', 'ශ්‍රේණිය', 'தரம்')} ${d.grade} · ${d.date}\n${line(__t('Maths', 'ගණිතය', 'கணிதம்'), d.maths)}\n${d.sci.length ? line(__t('Science', 'විද්‍යාව', 'விஞ்ஞானம்'), d.sci) : ''}`;
  }
  function reportPage(sub) {
    if (sub === 'class') return classPage();
    const d = reportData();
    page.innerHTML = `<h1 class="title">${__t('Progress report', 'ප්‍රගති වාර්තාව', 'முன்னேற்ற அறிக்கை')}</h1>
      <p class="sub noprint">${__t('For you, a parent or your teacher. It is made on this phone and goes only where you send it.', 'ඔබට, දෙමාපියෙකුට හෝ ඔබේ ගුරුවරයාට. එය මෙම දුරකථනයේ සාදන අතර ඔබ යවන තැනට පමණක් යයි.', 'உங்களுக்கு, பெற்றோருக்கு அல்லது ஆசிரியருக்கு. இது இந்தத் தொலைபேசியில் உருவாகி நீங்கள் அனுப்பும் இடத்துக்கு மட்டுமே செல்லும்.')}</p>
      <div class="row noprint" style="gap:8px;flex-wrap:wrap"><button type="button" class="btn pri sm" id="rpPrint">${__t('Print or save as PDF', 'මුද්‍රණය හෝ PDF ලෙස සුරකින්න', 'அச்சிடு அல்லது PDF ஆகச் சேமி')}</button>
        <button type="button" class="btn sm" id="rpShare">${__t('Share a short summary', 'කෙටි සාරාංශයක් බෙදාගන්න', 'சுருக்கத்தைப் பகிர்க')}</button>
        <button type="button" class="btn sm" id="rpFile">${__t('Report file for my teacher', 'ගුරුවරයාට වාර්තා ගොනුව', 'ஆசிரியருக்கான அறிக்கைக் கோப்பு')}</button>
        <a class="btn sm ghost" href="#report/class">${__t('Teacher: class view', 'ගුරු: පන්ති දර්ශනය', 'ஆசிரியர்: வகுப்புப் பார்வை')}</a></div>
      <div id="rpBody" class="mt">${reportHTML(d)}</div>`;
    $('#rpPrint').onclick = () => window.print();
    $('#rpShare').onclick = async () => { const t = reportText(d); try { if (navigator.share) { await navigator.share({ title: 'EduLab OL', text: t }); return; } } catch (e) { if (e && e.name === 'AbortError') return; }
      try { await navigator.clipboard.writeText(t); toast(__t('Summary copied.', 'සාරාංශය පිටපත් කළා.', 'சுருக்கம் நகலெடுக்கப்பட்டது.')); } catch (e) { toast(t); } };
    $('#rpFile').onclick = () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(d)], { type: 'application/json' })); a.download = `edulab-report-${(d.name || 'student').replace(/[^\w-]/g, '')}-${d.date}.json`; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000); };
    document.title = __t('Progress report', 'ප්‍රගති වාර්තාව', 'முன்னேற்ற அறிக்கை') + ' – EduLab OL';
  }
  /* a report file from someone else: keep only the expected fields, as plain numbers and short text */
  function cleanReport(j) {
    if (!j || j.edulab !== 'report') return null;
    const num = v => Math.max(0, Math.min(100, Math.round(+v) || 0)), str = (v, n) => String(v == null ? '' : v).slice(0, n);
    const list = a => (Array.isArray(a) ? a : []).slice(0, 60).map(u => ({ n: str(u.n, 8), t: str(u.t, 160), v: num(u.v), s: !!u.s, subs: (Array.isArray(u.subs) ? u.subs : []).slice(0, 30).map(x => ({ n: str(x.n, 8), t: str(x.t, 160), v: num(x.v), s: !!x.s })) }));
    return { edulab: 'report', name: str(j.name, 40), grade: ['10', '11'].includes(String(j.grade)) ? String(j.grade) : '', date: /^\d{4}-\d\d-\d\d$/.test(j.date) ? j.date : '', days: Math.max(0, Math.min(31, +j.days || 0)), maths: list(j.maths), sci: list(j.sci) };
  }
  let classList = [];
  function classPage() {
    const subjAvg = (l, key) => { const r = rsum(l[key]); return r.avg == null ? '–' : r.avg + '%'; };
    const topics = key => { const m = new Map(); classList.forEach(d => d[key].forEach(u => { if (!u.s) return; const k = u.n + ' ' + u.t, e = m.get(k) || { t: u.t, n: u.n, sum: 0, c: 0 }; e.sum += u.v; e.c++; m.set(k, e); })); return [...m.values()].map(e => Object.assign(e, { v: Math.round(e.sum / e.c) })).sort((a, b) => a.v - b.v); };
    const weakT = key => topics(key).filter(e => e.v < 70).slice(0, 5);
    page.innerHTML = `<h1 class="title">${__t('Class view', 'පන්ති දර්ශනය', 'வகுப்புப் பார்வை')}</h1>
      <p class="sub">${__t('For teachers: open the report files your students give you (on WhatsApp, email or a pen drive). Everything stays on this device; nothing is uploaded.', 'ගුරුවරුන් සඳහා: ඔබේ සිසුන් ලබා දෙන වාර්තා ගොනු විවෘත කරන්න (WhatsApp, ඊමේල් හෝ පෙන් ඩ්‍රයිව්). සියල්ල මෙම උපාංගයේම රැඳේ; කිසිවක් උඩුගත නොකෙරේ.', 'ஆசிரியர்களுக்கு: மாணவர்கள் தரும் அறிக்கைக் கோப்புகளைத் திறக்கவும் (WhatsApp, மின்னஞ்சல் அல்லது பென் டிரைவ்). எல்லாம் இந்தச் சாதனத்திலேயே; எதுவும் பதிவேற்றப்படாது.')}</p>
      <div class="row" style="gap:8px;flex-wrap:wrap"><label class="btn pri sm">${__t('Open report files', 'වාර්තා ගොනු විවෘත කරන්න', 'அறிக்கைக் கோப்புகளைத் திறக்க')}<input type="file" id="clFiles" accept=".json,application/json" multiple hidden></label>
        ${classList.length ? `<button type="button" class="btn sm ghost" id="clClear">${__t('Clear', 'ඉවත් කරන්න', 'அழி')}</button><button type="button" class="btn sm" id="clPrint">${__t('Print', 'මුද්‍රණය', 'அச்சிடு')}</button>` : ''}
        <a class="btn sm ghost" href="#report">← ${__t('My report', 'මගේ වාර්තාව', 'எனது அறிக்கை')}</a></div>
      ${classList.length ? `<section class="card mt"><div class="h3">${__t(`${classList.length} students`, `සිසුන් ${classList.length}`, `${classList.length} மாணவர்கள்`)}</div>
        <div class="rp-scroll"><table class="rp-t"><thead><tr><th>${__t('Student', 'සිසුවා', 'மாணவர்')}</th><th>${__t('Maths', 'ගණිතය', 'கணிதம்')}</th><th>${__t('Science', 'විද්‍යාව', 'விஞ்ஞானம்')}</th><th>${__t('Days', 'දින', 'நாட்கள்')}</th><th>${__t('Date', 'දිනය', 'தேதி')}</th></tr></thead>
        <tbody>${classList.map(d => `<tr><td>${esc(d.name || '?')}</td><td>${subjAvg(d, 'maths')}</td><td>${subjAvg(d, 'sci')}</td><td>${d.days}</td><td>${esc(d.date)}</td></tr>`).join('')}</tbody></table></div></section>
        ${[['maths', __t('Maths', 'ගණිතය', 'கணிதம்')], ['sci', __t('Science', 'විද්‍යාව', 'விஞ்ஞானம்')]].map(([k, n]) => { const w = weakT(k); return w.length ? `<section class="card mt"><div class="h3">${n}: ${__t('topics to teach again', 'නැවත ඉගැන්විය යුතු මාතෘකා', 'மீண்டும் கற்பிக்க வேண்டிய தலைப்புகள்')}</div>${w.map(e => `<div class="rdr-row"><span class="rdr-n">${esc(e.n)}</span><span class="rdr-t">${esc(e.t)}</span><span class="bar"><i style="width:${Math.max(3, e.v)}%"></i></span><b>${e.v}%</b><span>${e.c}</span></div>`).join('')}<p class="sub">${__t('Class average among students who started the topic; the last number is how many started it.', 'මාතෘකාව ආරම්භ කළ සිසුන් අතර පන්ති සාමාන්‍යය; අවසන් අංකය ආරම්භ කළ ගණනයි.', 'தலைப்பைத் தொடங்கிய மாணவர்களின் வகுப்புச் சராசரி; கடைசி எண் தொடங்கியோர் எண்ணிக்கை.')}</p></section>` : ''; }).join('')}` : ''}`;
    $('#clFiles').onchange = async e => { for (const f of [...e.target.files].slice(0, 200)) { if (f.size > 2e6) continue; try { const r = cleanReport(JSON.parse(await f.text())); if (r) classList.push(r); } catch (x) { /* not a report */ } } classPage(); };
    const cc = $('#clClear'); if (cc) cc.onclick = () => { classList = []; classPage(); };
    const cp = $('#clPrint'); if (cp) cp.onclick = () => window.print();
    document.title = __t('Class view', 'පන්ති දර්ශනය', 'வகுப்புப் பார்வை') + ' – EduLab OL';
  }

  /* ---------------- privacy notice (also at privacy.html for the app stores) ---------------- */
  function privacyPage() {
    const C = window.EDULAB_AUTH || {}, mail = (C.contact && C.contact.email) || '';
    const S = (h, p) => `<section class="card mt"><div class="h3">${h}</div>${p.map(x => `<p class="sub">${x}</p>`).join('')}</section>`;
    page.innerHTML = `<h1 class="title">${__t('Privacy notice', 'පෞද්ගලිකත්ව දැනුම්දීම', 'தனியுரிமை அறிவிப்பு')}</h1>
      ${S(__t('What the app keeps', 'යෙදුම තබා ගන්නා දේ', 'செயலி வைத்திருப்பவை'), [__t('Your name or nickname, grade, exam year, optional school and class, and your study progress (scores, lessons opened, cue cards, papers). It is kept on this phone, separately for each student, and a PIN can protect it.', 'ඔබේ නම හෝ අන්වර්ථ නාමය, ශ්‍රේණිය, විභාග වර්ෂය, අවශ්‍ය නම් පාසල සහ පන්තිය, සහ ඔබේ අධ්‍යයන ප්‍රගතිය. එය මෙම දුරකථනයේ, එක් එක් සිසුවාට වෙන වෙනම තබා ඇති අතර PIN අංකයකින් ආරක්ෂා කළ හැක.', 'உங்கள் பெயர் அல்லது புனைப்பெயர், தரம், பரீட்சை ஆண்டு, விரும்பினால் பள்ளி, வகுப்பு, உங்கள் படிப்பு முன்னேற்றம். இது இந்தத் தொலைபேசியில், ஒவ்வொரு மாணவருக்கும் தனியாக வைக்கப்படும்; PIN மூலம் பாதுகாக்கலாம்.')])}
      ${S(__t('Backup (only if you turn it on)', 'උපස්ථය (ඔබ සක්‍රිය කළහොත් පමණි)', 'காப்புப்பிரதி (நீங்கள் இயக்கினால் மட்டும்)'), [__t('If you sign in with Google, Apple or email, your email address and progress are stored in Google Firebase so you can continue on another phone. Students under 16 need a parent or guardian to agree first.', 'ඔබ Google, Apple හෝ ඊමේල් මගින් පිවිසෙන්නේ නම්, වෙනත් දුරකථනයක දිගටම කිරීමට ඔබේ ඊමේල් ලිපිනය සහ ප්‍රගතිය Google Firebase හි ගබඩා වේ. අවු. 16 ට අඩු සිසුන්ට පළමුව දෙමාපියෙකුගේ හෝ භාරකරුවෙකුගේ එකඟතාව අවශ්‍යයි.', 'Google, Apple அல்லது மின்னஞ்சல் மூலம் உள்நுழைந்தால், வேறு தொலைபேசியில் தொடர உங்கள் மின்னஞ்சலும் முன்னேற்றமும் Google Firebase இல் சேமிக்கப்படும். 16 வயதுக்குக் குறைந்தோருக்கு முதலில் பெற்றோர் அல்லது பாதுகாவலரின் ஒப்புதல் தேவை.')])}
      ${S(__t('What the app never does', 'යෙදුම කිසිදා නොකරන දේ', 'செயலி ஒருபோதும் செய்யாதவை'), [__t('No advertising, no tracking or analytics companies, no location, no contacts, no selling or sharing of your data. There is no chat with strangers.', 'දැන්වීම් නැත, ලුහුබැඳීම් හෝ විශ්ලේෂණ සමාගම් නැත, ස්ථානය නැත, සම්බන්ධතා නැත, ඔබේ දත්ත විකිණීම හෝ බෙදා ගැනීම නැත. නොදන්නන් සමඟ කතාබහක් නැත.', 'விளம்பரம் இல்லை, கண்காணிப்பு அல்லது பகுப்பாய்வு நிறுவனங்கள் இல்லை, இருப்பிடம் இல்லை, தொடர்புகள் இல்லை, தரவு விற்பனை அல்லது பகிர்வு இல்லை. அந்நியருடன் அரட்டை இல்லை.')])}
      ${S(__t('Your choices', 'ඔබේ තේරීම්', 'உங்கள் தேர்வுகள்'), [__t('In Settings you can download all your data, turn backup off, or delete your profile; deleting also deletes the backup and the sign-in record. Reports you share are made on your phone and only go where you send them.', 'සැකසීම්වලදී ඔබට ඔබේ සියලු දත්ත බාගත කිරීමට, උපස්ථය අක්‍රිය කිරීමට හෝ ඔබේ පැතිකඩ මකා දැමීමට හැක; මකා දැමීමෙන් උපස්ථය සහ පිවිසුම් වාර්තාවද මැකේ. ඔබ බෙදා ගන්නා වාර්තා ඔබේ දුරකථනයේ සාදන අතර ඔබ යවන තැනට පමණක් යයි.', 'அமைப்புகளில் உங்கள் எல்லாத் தரவையும் பதிவிறக்கலாம், காப்புப்பிரதியை நிறுத்தலாம், அல்லது சுயவிவரத்தை நீக்கலாம்; நீக்கினால் காப்புப்பிரதியும் உள்நுழைவுப் பதிவும் நீங்கும். நீங்கள் பகிரும் அறிக்கைகள் உங்கள் தொலைபேசியில் உருவாகி நீங்கள் அனுப்பும் இடத்துக்கு மட்டுமே செல்லும்.'),
        mail ? __t(`Questions or requests (also from parents): ${esc(mail)}`, `ප්‍රශ්න හෝ ඉල්ලීම් (දෙමාපියන්ගෙන්ද): ${esc(mail)}`, `கேள்விகள் அல்லது கோரிக்கைகள் (பெற்றோரிடமிருந்தும்): ${esc(mail)}`) : ''].filter(Boolean))}
      <p class="sub mt"><a href="privacy.html" target="_blank" rel="noopener">${__t('Full privacy policy and how to delete your data', 'සම්පූර්ණ පෞද්ගලිකත්ව ප්‍රතිපත්තිය සහ දත්ත මකන ආකාරය', 'முழுத் தனியுரிமைக் கொள்கையும் தரவை நீக்கும் முறையும்')}</a> · <a href="#settings">← ${__t('Settings', 'සැකසීම්', 'அமைப்புகள்')}</a></p>`;
    document.title = __t('Privacy notice', 'පෞද්ගලිකත්ව දැනුම්දීම', 'தனியுரிமை அறிவிப்பு') + ' – EduLab OL';
  }

  /* ---------------- routing ---------------- */
  /* the subject on screen: maths, or one of the subjects in js/sci (science, history, English) */
  const SUBJ = () => { if (OL.APP === 'maths') return 'maths'; const v = OL.get('ol-subj', 'maths'); return v !== 'maths' && OL.sci && OL.sci.SUB[v] ? v : 'maths'; };
  const subjOf = h => { if (OL.APP === 'maths') return null; if (OL.cardset && OL.cardset.subjectOf(h)) return OL.cardset.subjectOf(h); const k = h.replace('#', '').split('/')[0]; return OL.sci && OL.sci.SUB[k] ? k : null; };
  const settle = () => { page.classList.remove('enter', 'from-l', 'from-r'); void page.offsetWidth; page.classList.add('enter'); if (swipeDir) page.classList.add(swipeDir === 'left' ? 'from-r' : 'from-l'); swipeDir = ''; window.scrollTo(0, 0); ring(); };
  const mathsInfo = () => { const n = LIST.filter(x => OL.isDone(x.id)).length; let cont = ''; try { const p = P(), lo = Object.entries(p.viewed).sort((a, b) => b[1] - a[1]).map(e => byId[e[0]]).find(Boolean); if (lo) cont = `${lo.code} ${String(lo.s.t)}`.replace(/<[^>]+>/g, ''); } catch (e) { /* ignore */ } return { done: n, total: LIST.length, due: OL.dueCards().length + cueDueN(), cont }; };
  function route() {
    players.forEach(x => x.destroy()); players = []; mainPlayer = exPlayer = null;
    if (OL.sci) OL.sci.clean();
    if (OL.APP === 'maths') { OL.set('ol-subj', 'maths');
      /* the Maths app has no subjects hub and no Science, History or English pages */
      if (!location.hash || location.hash === '#' || location.hash === '#subjects' || /^#(sci|hist|eng)(\/|$)/.test(location.hash)) { location.replace('#home'); return; } }
    if (OL.APP === 'ms' && /^#(hist|eng)(\/|$)/.test(location.hash)) { location.replace('#subjects'); return; }
    if (!location.hash || location.hash === '#') { location.replace('#subjects'); return; }
    if (location.hash === '#subjects' && OL.sci) {
      OL.sci.hub(page, mathsInfo()); header();
      if (SUBJ() === 'maths') { buildSide('subjects', $('#search').value); buildTabbar('subjects'); } else { OL.sci.side(side, ''); OL.sci.tabbar(tabbar); }
      document.querySelectorAll('#tabbar a').forEach(a => a.classList.remove('cur'));
      settle(); return;
    }
    const hs = subjOf(location.hash);
    if (hs && hs !== SUBJ()) OL.set('ol-subj', hs);
    if (OL.sci && OL.sci.owns(location.hash)) {
      /* science, history, English, short notes, the study chat and 3D models live in js/sci/ */
      const sj = SUBJ();
      OL.sci.route(page, location.hash); header();
      if (sj !== 'maths') { OL.sci.side(side, $('#search').value); OL.sci.tabbar(tabbar); }
      else { const k = location.hash.replace('#', '').split('/')[0]; buildSide(k, $('#search').value); buildTabbar(k); }
      page.classList.remove('enter', 'from-l', 'from-r'); void page.offsetWidth; page.classList.add('enter'); if (swipeDir) page.classList.add(swipeDir === 'left' ? 'from-r' : 'from-l'); swipeDir = '';
      window.scrollTo(0, 0); ring();
      return;
    }
    const [id, sub] = location.hash.replace('#', '').split('/');
    /* the planner and settings belong to every subject; any other address here is maths */
    const shared = id === 'plan' || id === 'settings' || id === 'bank' || id === 'mod' || id === 'privacy' || id === 'report';
    if (!shared && SUBJ() !== 'maths') OL.set('ol-subj', 'maths');
    header();
    if (byId[id]) lesson(byId[id], sub);
    else if (id === 'topics') topics();
    else if (id === 'cards') cardsPage(sub, location.hash.split('/')[2]);
    else if (id === 'plan') planPage(sub);
    else if (id === 'papers') papersPage(sub);
    else if (id === 'review') review(sub, location.hash.split('/')[2]);
    else if (id === 'progress') progressPage(sub);
    else if (id === 'settings') settings();
    else if (id === 'privacy') privacyPage();
    else if (id === 'report') reportPage(sub);
    else if (id === 'bank' && OL.bank) OL.bank.page(page, sub, location.hash.split('/')[2]);
    else if (id === 'mod' && OL.bank) OL.bank.mod(page, sub, location.hash.split('/')[2]);
    else home();
    if (shared && SUBJ() !== 'maths') { OL.sci.side(side, $('#search').value); OL.sci.tabbar(tabbar); }
    else { buildSide(id, $('#search').value); buildTabbar(id); }
    page.classList.remove('enter', 'from-l', 'from-r'); void page.offsetWidth; page.classList.add('enter'); if (swipeDir) page.classList.add(swipeDir === 'left' ? 'from-r' : 'from-l'); swipeDir = '';
    if (!(id === 'progress' && sub)) window.scrollTo(0, 0);
    ring();
  }

  $('#search').addEventListener('input', e => { if (SUBJ() !== 'maths') { OL.sci.side(side, e.target.value); return; } const cur = location.hash.replace('#', '').split('/')[0]; buildSide(cur, e.target.value); });
  document.addEventListener('keydown', e => {
    if (!mainPlayer || /INPUT|SELECT|TEXTAREA|BUTTON/.test(document.activeElement.tagName)) return;
    const learn = document.querySelector('.panel[data-p=learn]');
    if (!learn || learn.hidden) return;
    if (e.key === ' ') { e.preventDefault(); mainPlayer.toggle(); }
    if (e.key === 'ArrowRight') mainPlayer.next();
    if (e.key === 'ArrowLeft') mainPlayer.prev();
  });
  if (window.matchMedia && matchMedia('(prefers-color-scheme: dark)').addEventListener) matchMedia('(prefers-color-scheme: dark)').addEventListener('change', applyLook);
  applyLook();
  /* screen changes animate with a View Transition where supported (see ui/fx.js) */
  let lastHash = location.hash;
  window.addEventListener('hashchange', () => {
    const was = lastHash; lastHash = location.hash;
    const depth = h => h.replace('#', '').split('/').filter(Boolean).length;
    const dir = swipeDir ? (swipeDir === 'left' ? 'fwd' : 'back') : depth(location.hash) > depth(was) ? 'fwd' : depth(location.hash) < depth(was) ? 'back' : '';
    if (OL.fx && !document.querySelector('.onb')) OL.fx.swap(route, dir); else route();
  });
  if (OL.pwa) OL.pwa.onChange(() => { const b = $('#instBan'); if (b && !OL.pwa.canInstall()) b.remove(); });
  /* swipe between screens: lesson tabs, planner tabs, or the bottom-bar screens */
  let swipeDir = '';
  OL.swipe.attach($('#main'), dir => {
    if (document.querySelector('.onb')) return;
    const id = location.hash.replace('#', '').split('/')[0];
    const seg = page.querySelector('[data-swipe]');
    if (seg) {
      const bs = [...seg.querySelectorAll('button')], k = bs.findIndex(b => b.classList.contains('on')) + (dir === 'left' ? 1 : -1);
      if (bs[k]) { page.classList.remove('nudge-l', 'nudge-r'); void page.offsetWidth; page.classList.add(dir === 'left' ? 'nudge-l' : 'nudge-r'); bs[k].click(); }
      return;
    }
    if (location.hash === '#subjects') return;
    if (SUBJ() !== 'maths' && OL.sci.owns(location.hash)) {
      const hh = location.hash; if (hh.split('/').length > 2) return;
      const NS = OL.sci.navList(), k = NS.indexOf(hh) + (dir === 'left' ? 1 : -1);
      if (NS.indexOf(hh) >= 0 && NS[k]) { swipeDir = dir; location.hash = NS[k]; }
      return;
    }
    if (location.hash.split('/').length > 1 && id !== 'progress') return;   // inside a session or test
    const k = NAV.indexOf(navCur(id)) + (dir === 'left' ? 1 : -1);
    if (NAV[k]) { swipeDir = dir; location.hash = '#' + NAV[k]; }
  });

  OL.onSynced = () => {
    OL.reload(); ring(); buildTabbar(location.hash.replace('#', '').split('/')[0]);
    const h = location.hash.replace('#', '');
    if (!h.includes('/') && !document.querySelector('.onb')) { header(); route(); }
    toast(__t('Updated with your work from another device', 'ඔබේ වෙනත් උපාංගයක වැඩ සමඟ යාවත්කාලීන විය', 'உங்கள் மற்றொரு சாதனத்தின் வேலையுடன் புதுப்பிக்கப்பட்டது'));
  };
  header();
  route();
  paperTimer();
  const gate = () => { if (OL.profile.needsLogin()) OL.profile.login(); else if (OL.profile.needsProfile()) (OL.account.enabled() ? OL.profile.login() : OL.profile.form(null)); else OL.account.syncNow('start'); };
  if (OL.onboard.needed()) OL.onboard.show({ onDone: () => { route(); gate(); } }); else gate();
})();
