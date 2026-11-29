/* Science screens: home, chapters, lessons (Learn · 3D · Practical · Quiz), cue cards and the
   list of practicals. The maths app hands every "#sci…" address to OL.sci.route. */
(function () {
  const OL = window.OL, S = OL.sci, T = S.T, esc = S.esc;
  const $ = s => document.querySelector(s);
  const tri = (en, si, ta) => [en, si, ta];
  const G = () => String(window.GRADE || '10');
  const MN = () => [__t('Not started', 'ආරම්භ කර නැත', 'தொடங்கவில்லை'), __t('Started', 'ආරම්භ කළා', 'தொடங்கியது'), __t('Learning', 'ඉගෙන ගනිමින්', 'கற்கிறது'), __t('Good', 'හොඳයි', 'நன்று'), __t('Mastered', 'ප්‍රගුණ කළා', 'தேர்ச்சி')];
  const dot = id => { const m = S.mastery(id); return `<i class="md m${m}" title="${esc(MN()[m])}"></i>`; };
  const AREA_C = { bio: 'g', phy: 'bl', chem: 'o' };
  const areaChip = a => `<span class="achip a-${a}">${esc(T(S.AREAS[a]))}</span>`;
  let players = [];
  const clean = () => { players.forEach(p => p && p.destroy && p.destroy()); players = []; if (S.three) S.three.stopAll(); };

  const NAVS = ['sci', 'sci/topics', 'sci/labs', 'notes', 'ask'];
  const NAVL = { sci: tri('Home', 'මුල් පිටුව', 'முகப்பு'), 'sci/topics': tri('Topics', 'මාතෘකා', 'தலைப்புகள்'), 'sci/labs': tri('Practicals', 'ප්‍රායෝගික', 'செய்முறைகள்'), notes: tri('Notes', 'සටහන්', 'குறிப்புகள்'), ask: tri('Ask', 'අසන්න', 'கேள்'), '3d': tri('3D models', '3D ආකෘති', '3D மாதிரிகள்'), 'sci/cards': tri('Cue cards', 'සංකේත කාඩ්', 'குறிப்பு அட்டைகள்') };
  const NAVI = {
    sci: '<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
    'sci/topics': '<path d="M4 5h16M4 12h16M4 19h10"/>',
    'sci/labs': '<path d="M9 3h6M10 3v6L4.5 19a1.5 1.5 0 0 0 1.3 2h12.4a1.5 1.5 0 0 0 1.3-2L14 9V3"/><path d="M7 15h10"/>',
    notes: '<path d="M6 3h9l4 4v14H6z"/><path d="M9 11h7M9 15h7M9 7h3"/>',
    ask: '<path d="M4 5h16v11H9l-5 4z"/><path d="M9 10h.01M12 10h.01M15 10h.01"/>',
    '3d': '<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z"/><path d="M12 12l8-4.5M12 12v9M12 12L4 7.5"/>',
    'sci/cards': '<rect x="3" y="7" width="13" height="14" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2h-3"/>'
  };
  const ic = (k, s = 20) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${NAVI[k] || ''}</svg>`;
  function navCur(h) { const k = h.replace('#', ''); if (k.startsWith('sci/l/') || k === 'sci/topics') return 'sci/topics'; if (k.startsWith('sci/lab')) return 'sci/labs'; if (k.startsWith('notes')) return 'notes'; if (k.startsWith('ask')) return 'ask'; return 'sci'; }
  function tabbar(tb) {
    const cur = navCur(location.hash), due = S.cueDue().length;
    tb.innerHTML = NAVS.map(k => `<a href="#${k}" class="${cur === k ? 'cur' : ''}"${cur === k ? ' aria-current="page"' : ''}><span class="ic">${ic(k, 22)}</span>${esc(T(NAVL[k]))}${k === 'sci' && due ? `<span class="cnt">${due}</span>` : ''}</a>`).join('');
  }
  function side(sd, filter = '') {
    const f = filter.trim().toLowerCase(), cur = location.hash.replace('#', '');
    let h = `<div class="nav1">${[...NAVS, 'sci/cards', '3d'].filter(k => k !== 'sci/topics').map(k => `<a href="#${k}" class="${navCur('#' + k) === k && cur.startsWith(k) ? 'cur' : ''}">${ic(k, 19)}${esc(T(NAVL[k]))}</a>`).join('')}</div>`;
    S.ofGrade(G()).forEach(u => {
      const subs = u.s.filter(s => !f || (T(u.t) + ' ' + T(s.t)).toLowerCase().includes(f));
      if (!subs.length) return;
      const isCur = cur.startsWith(`sci/l/${u.id}-`), open = isCur || !!f, dn = u.s.filter(s => S.P().done[s.id]).length;
      h += `<div class="unit${open ? ' open' : ''}${isCur ? ' cur' : ''}"><button type="button" aria-expanded="${open}"><span class="num${dn === u.s.length ? ' full' : ''}">${u.n}</span><span>${esc(T(u.t))}</span><span class="ucount">${dn}/${u.s.length}</span>
        <svg class="chev" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></button>
        <div class="subs">${subs.map(s => `<a href="#sci/l/${s.id}" class="${cur.startsWith('sci/l/' + s.id) ? 'cur' : ''}">${dot(s.id)}<span>${s.code} ${esc(T(s.t))}</span></a>`).join('')}</div></div>`;
    });
    sd.innerHTML = h;
    sd.querySelectorAll('.unit>button').forEach(b => b.addEventListener('click', () => { const el = b.parentElement; el.classList.toggle('open'); b.setAttribute('aria-expanded', el.classList.contains('open')); }));
  }

  /* ---------- home ---------- */
  function home(page) {
    const P = S.P(), secs = S.secsOf(G()), done = secs.filter(s => P.done[s.id]).length;
    const last = Object.entries(P.viewed).sort((a, b) => b[1] - a[1]).map(e => S.byId[e[0]]).find(s => s && String(s.u.g) === G());
    const cont = last && !P.done[last.id] ? last : secs.find(s => !P.done[s.id]) || secs[0];
    const due = S.cueDue().length, weak = S.weak(G(), 3);
    const labsAll = S.labs ? S.labs.ofGrade(G()) : [], labsDone = labsAll.filter(l => P.labs[l.id]).length;
    const areas = ['bio', 'phy', 'chem'].map(a => { const ss = secs.filter(s => s.u.area === a); const d = ss.filter(s => P.done[s.id]).length; return { a, d, n: ss.length }; });
    page.innerHTML = `<div class="hello"><div><h1>${esc(__t(`Grade ${G()} Science`, `${G()} ශ්‍රේණිය විද්‍යාව`, `தரம் ${G()} விஞ்ஞானம்`))}</h1><p>${esc(__t(`${done} of ${secs.length} lessons complete`, `පාඩම් ${secs.length} න් ${done} ක් සම්පූර්ණයි`, `${secs.length} பாடங்களில் ${done} முடிந்தது`))}</p></div></div>
      ${cont ? `<section class="hero sci-hero"><div style="position:relative;z-index:1"><small>${esc(P.viewed[cont.id] ? __t('CONTINUE', 'දිගටම කරන්න', 'தொடர்க') : __t('START HERE', 'මෙතැනින් අරඹන්න', 'இங்கே தொடங்குக'))} · ${esc(T(cont.u.t))}</small>
        <h2>${cont.code} ${esc(T(cont.t))}</h2>${areaChip(cont.u.area)}</div><a class="btn amber" href="#sci/l/${cont.id}">${esc(P.viewed[cont.id] ? __t('Continue', 'දිගටම කරන්න', 'தொடர்க') : __t('Start', 'අරඹන්න', 'தொடங்கு'))} →</a></section>` : ''}
      <div class="sgrid mt">
        <a class="scard" href="#sci/cards">${ic('sci/cards', 26)}<b>${esc(T(NAVL['sci/cards']))}</b><small>${esc(due ? __t(`${due} due now`, `දැන් ${due} ක් නියමිතයි`, `இப்போது ${due} உள்ளன`) : __t('Nothing due', 'කිසිවක් නියමිත නැත', 'எதுவும் இல்லை'))}</small></a>
        <a class="scard" href="#sci/labs">${ic('sci/labs', 26)}<b>${esc(T(NAVL['sci/labs']))}</b><small>${labsDone}/${labsAll.length}</small></a>
        <a class="scard" href="#3d">${ic('3d', 26)}<b>${esc(T(NAVL['3d']))}</b><small>${esc(__t('Turn and explore', 'කරකවා ගවේෂණය කරන්න', 'சுழற்றி ஆராய்க'))}</small></a>
        <a class="scard" href="#notes">${ic('notes', 26)}<b>${esc(__t('Short notes', 'කෙටි සටහන්', 'சுருக்கக் குறிப்புகள்'))}</b><small>${esc(__t('Make and print', 'සාදා මුද්‍රණය කරන්න', 'உருவாக்கி அச்சிடுக'))}</small></a>
        <a class="scard" href="#ask">${ic('ask', 26)}<b>${esc(__t('Ask EduLab', 'EduLab ගෙන් අසන්න', 'EduLab இடம் கேள்'))}</b><small>${esc(__t('Works offline', 'අන්තර්ජාලය නොමැතිව ක්‍රියා කරයි', 'இணையம் இன்றி இயங்கும்'))}</small></a>
      </div>
      <section class="card mt"><div class="h3">${esc(__t('Your progress by area', 'ක්ෂේත්‍රය අනුව ප්‍රගතිය', 'துறைவாரியாக முன்னேற்றம்'))}</div>
        ${areas.map(x => `<div class="arow">${areaChip(x.a)}<div class="bar"><i style="width:${x.n ? x.d / x.n * 100 : 0}%"></i></div><b>${x.d}/${x.n}</b></div>`).join('')}</section>
      ${weak.length ? `<section class="card mt"><div class="h3">${esc(__t('Study these again', 'මේවා නැවත පාඩම් කරන්න', 'இவற்றை மீண்டும் படிக்கவும்'))}</div><div class="wlist">${weak.map(s => `<a href="#sci/l/${s.id}">${dot(s.id)}<span>${s.code} ${esc(T(s.t))}</span><small>${esc(T(s.u.t))}</small></a>`).join('')}</div></section>` : ''}
      <section class="card mt"><div class="h3">${esc(__t('Chapters', 'පරිච්ඡේද', 'அத்தியாயங்கள்'))}</div>${chapterList()}</section>`;
    document.title = `${__t('Science', 'විද්‍යාව', 'விஞ்ஞானம்')} – EduLab OL`;
  }
  function chapterList() {
    const P = S.P();
    return `<div class="clist">${S.ofGrade(G()).map(u => { const d = u.s.filter(s => P.done[s.id]).length; return `<a class="crow" href="#sci/l/${u.s[0].id}"><span class="num c-${u.area}">${u.n}</span><span class="ct"><b>${esc(T(u.t))}</b><small>${esc(T(S.AREAS[u.area]))} · ${d}/${u.s.length}</small></span><span class="bar sm"><i style="width:${d / u.s.length * 100}%"></i></span></a>`; }).join('')}</div>`;
  }
  function topics(page) {
    page.innerHTML = `<h1 class="title">${esc(__t(`Grade ${G()} Science`, `${G()} ශ්‍රේණිය විද්‍යාව`, `தரம் ${G()} விஞ்ஞானம்`))}</h1><p class="sub">${esc(__t('Chapters follow the order of the Science textbooks.', 'පරිච්ඡේද විද්‍යා පෙළපොත්වල අනුපිළිවෙළ අනුගමනය කරයි.', 'அத்தியாயங்கள் விஞ்ஞானப் பாடநூல்களின் வரிசையைப் பின்பற்றுகின்றன.'))}</p>
      ${S.ofGrade(G()).map(u => `<section class="card mt"><div class="row sb"><div class="h3">${u.n}. ${esc(T(u.t))}</div>${areaChip(u.area)}</div>
        <div class="slist">${u.s.map(s => `<a href="#sci/l/${s.id}">${dot(s.id)}<span>${s.code} ${esc(T(s.t))}</span>${s.m3 ? '<i class="tag3d">3D</i>' : ''}${(s.lab || []).length ? '<i class="taglab">🧪</i>' : ''}</a>`).join('')}</div></section>`).join('')}`;
  }

  /* ---------- a lesson ---------- */
  function lesson(page, s, tab) {
    S.view(s.id);
    const labs = (s.lab || []).map(id => S.labs && S.labs.byId[id]).filter(Boolean);
    const TABS = [['learn', tri('Learn', 'ඉගෙන ගන්න', 'கற்க')]].concat(s.m3 ? [['3d', tri('3D', '3D', '3D')]] : []).concat(labs.length ? [['lab', tri('Practical', 'ප්‍රායෝගික', 'செய்முறை')]] : []).concat([['quiz', tri('Quiz', 'ප්‍රශ්න', 'வினாடி வினா')]]);
    tab = TABS.some(t => t[0] === tab) ? tab : 'learn';
    const u = s.u, k = u.s.indexOf(s), prev = u.s[k - 1] || null, next = u.s[k + 1] || (S.ofGrade(G())[S.ofGrade(G()).indexOf(u) + 1] || {}).s && S.ofGrade(G())[S.ofGrade(G()).indexOf(u) + 1].s[0];
    page.innerHTML = `<div class="crumb"><a href="#sci">${esc(__t('Science', 'විද්‍යාව', 'விஞ்ஞானம்'))}</a> › <span>${u.n}. ${esc(T(u.t))}</span></div>
      <div class="row sb" style="gap:8px;align-items:flex-start"><h1 class="title">${s.code} ${esc(T(s.t))}</h1>${areaChip(u.area)}</div>
      <div class="seg ltabs" data-swipe role="tablist">${TABS.map(([t, l]) => `<button type="button" role="tab" data-t="${t}" class="${t === tab ? 'on' : ''}" aria-selected="${t === tab}">${esc(T(l))}</button>`).join('')}</div>
      <div id="sbody"></div>
      <div class="qnext">${prev ? `<a class="btn ghost" href="#sci/l/${prev.id}">‹ ${prev.code}</a>` : '<span></span>'}${next ? `<a class="btn" href="#sci/l/${next.id}">${next.code} ${esc(T(next.t))} ›</a>` : ''}</div>`;
    page.querySelectorAll('.ltabs button').forEach(b => b.onclick = () => { history.replaceState(null, '', `#sci/l/${s.id}/${b.dataset.t}`); clean(); lesson(page, s, b.dataset.t); });
    const body = $('#sbody');
    if (tab === 'learn') {
      body.innerHTML = `${s.a ? '<div class="sanimw" id="sanim"></div>' : ''}
        <section class="card mt sl-notes"><ul class="kpts">${(s.p || []).map(x => `<li>${T(x)}</li>`).join('')}</ul>
          ${s.k ? `<div class="kbox"><b>${esc(__t('Remember', 'මතක තබා ගන්න', 'நினைவில் கொள்க'))}</b><div>${T(s.k)}</div></div>` : ''}
          ${(s.w || []).length ? `<div class="kterms">${s.w.map(w => `<span title="${esc(T(w[1] || ''))}"><b>${esc(T(w[0]))}</b>${w[1] ? ' – ' + esc(T(w[1])) : ''}</span>`).join('')}</div>` : ''}</section>
        <div class="row mt" style="gap:8px;flex-wrap:wrap"><button type="button" class="btn sm" id="addNote">＋ ${esc(__t('Add to my short notes', 'මගේ කෙටි සටහන්වලට එක් කරන්න', 'என் சுருக்கக் குறிப்புகளில் சேர்க்க'))}</button>
          <a class="btn sm ghost" href="#ask/${s.id}">${esc(__t('Ask about this', 'මේ ගැන අසන්න', 'இதைப் பற்றிக் கேள்'))}</a>
          <a class="btn sm pri" href="#sci/l/${s.id}/quiz">${esc(__t('Check yourself', 'ඔබම පරීක්ෂා කරන්න', 'உங்களைச் சரிபார்க்கவும்'))} →</a></div>`;
      if (s.a) players.push(S.anim.mount($('#sanim'), s.a));
      $('#addNote').onclick = () => { if (S.notes) S.notes.addSection(s.id); toast(__t('Added to your notes', 'ඔබේ සටහන්වලට එක් කළා', 'உங்கள் குறிப்புகளில் சேர்க்கப்பட்டது')); };
    } else if (tab === '3d') {
      body.innerHTML = `<div class="three-host mt" id="t3"></div><p class="sub mt">${esc(__t('Drag to turn, pinch or scroll to zoom. Use the controls to change the model.', 'කරකවීමට අදින්න, විශාලනයට ඇඟිලි දෙකෙන් හෝ අනුචලනයෙන්. ආකෘතිය වෙනස් කිරීමට පාලක භාවිත කරන්න.', 'சுழற்ற இழுக்கவும், பெரிதாக்க விரல்களால் கிள்ளவும் அல்லது உருட்டவும்.'))}</p>`;
      S.three.mount($('#t3'), s.m3);
    } else if (tab === 'lab') {
      body.innerHTML = labs.map(l => `<a class="lrow mt" href="#sci/lab/${l.id}"><span class="lic">🧪</span><span><b>${esc(T(l.t))}</b><small>${esc(T(l.aim || ''))}</small></span>${S.P().labs[l.id] ? '<span class="chip ok">✓</span>' : ''}</a>`).join('');
    } else quiz(body, s);
    document.title = `${s.code} ${T(s.t)} – EduLab OL`;
  }

  /* ---------- quiz: one question at a time, feedback straight away ---------- */
  function quiz(host, s) {
    const qs = (s.q || []).map(q => { const o = q.o.map((x, i) => ({ x, ok: i === (q.a || 0) })); for (let i = o.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [o[i], o[j]] = [o[j], o[i]]; } return { q: q.q, o, e: q.e }; });
    if (!qs.length) { host.innerHTML = `<p class="sub mt">${esc(__t('Questions for this lesson are coming soon.', 'මෙම පාඩමේ ප්‍රශ්න ළඟදීම.', 'இப்பாடத்தின் வினாக்கள் விரைவில்.'))}</p>`; return; }
    let k = 0, right = 0;
    const show = () => {
      if (k >= qs.length) {
        const pc = Math.round(right / qs.length * 100); S.quiz(s.id, pc);
        host.innerHTML = `<section class="card mt qres"><div class="big">${pc}%</div><p>${esc(__t(`${right} of ${qs.length} correct`, `${qs.length} න් ${right} ක් නිවැරදියි`, `${qs.length} இல் ${right} சரி`))}</p>
          <p class="sub">${esc(pc >= 70 ? __t('Lesson complete. Its cue cards are now in your review deck.', 'පාඩම සම්පූර්ණයි. එහි සංකේත කාඩ් දැන් ඔබේ පුනරීක්ෂණ කට්ටලයේ ඇත.', 'பாடம் முடிந்தது. அதன் குறிப்பு அட்டைகள் இப்போது உங்கள் மீட்டல் தொகுப்பில் உள்ளன.') : __t('Read the notes and watch the animation again, then try once more.', 'සටහන් කියවා සජීවිකරණය නැවත බලා, නැවත උත්සාහ කරන්න.', 'குறிப்புகளை வாசித்து அசைவூட்டத்தை மீண்டும் பார்த்து, மறுபடி முயற்சிக்கவும்.'))}</p>
          <div class="row" style="gap:8px;justify-content:center"><button type="button" class="btn" id="qAgain">${esc(__t('Try again', 'නැවත උත්සාහ කරන්න', 'மீண்டும் முயல்க'))}</button><a class="btn pri" href="#sci/cards">${esc(T(NAVL['sci/cards']))}</a></div></section>`;
        $('#qAgain').onclick = () => quiz(host, s);
        return;
      }
      const q = qs[k];
      host.innerHTML = `<section class="card mt"><small class="qn">${k + 1} / ${qs.length}</small><p class="qq">${T(q.q)}</p><div class="opts">${q.o.map((o, i) => `<button type="button" class="opt" data-i="${i}">${T(o.x)}</button>`).join('')}</div><div id="qfb"></div></section>`;
      host.querySelectorAll('.opt').forEach(b => b.onclick = () => {
        const o = q.o[+b.dataset.i]; host.querySelectorAll('.opt').forEach((x, i) => { x.disabled = true; if (q.o[i].ok) x.classList.add('right'); }); if (!o.ok) b.classList.add('wrong');
        if (o.ok) right++; S.answer(s.id, o.ok);
        $('#qfb').innerHTML = `<div class="fb ${o.ok ? 'ok' : 'no'}"><b>${esc(o.ok ? __t('Correct!', 'නිවැරදියි!', 'சரி!') : __t('Not quite.', 'නිවැරදි නැත.', 'சரியில்லை.'))}</b> ${q.e ? T(q.e) : ''}</div><button type="button" class="btn pri mt" id="qNext">${esc(__t('Next', 'ඊළඟ', 'அடுத்து'))} →</button>`;
        $('#qNext').onclick = () => { k++; show(); };
      });
    };
    show();
  }

  /* ---------- cue cards: swipe right if you knew it, left if not ---------- */
  function cards(page) {
    const due = S.cueDue().filter(c => String(c.s.u.g) === G()).slice(0, 20);
    if (!due.length) { page.innerHTML = `<h1 class="title">${esc(T(NAVL['sci/cards']))}</h1><section class="card mt"><p>${esc(__t('No cards are due. Cards appear after you open a lesson, and come back just before you would forget them.', 'නියමිත කාඩ් නැත. ඔබ පාඩමක් විවෘත කළ පසු කාඩ් දිස් වන අතර ඔබ අමතක කිරීමට ආසන්න වන විට නැවත පැමිණේ.', 'அட்டைகள் எதுவும் இல்லை. பாடத்தைத் திறந்த பின் அட்டைகள் தோன்றி, மறக்கும் முன் மீண்டும் வரும்.'))}</p><a class="btn pri" href="#sci/topics">${esc(T(NAVL['sci/topics']))}</a></section>`; return; }
    let k = 0;
    const show = () => {
      if (k >= due.length) { page.innerHTML = `<h1 class="title">${esc(T(NAVL['sci/cards']))}</h1><section class="card mt qres"><div class="big">✓</div><p>${esc(__t('Session done!', 'සැසිය අවසන්!', 'அமர்வு முடிந்தது!'))}</p><a class="btn pri" href="#sci">${esc(T(NAVL.sci))}</a></section>`; return; }
      const c = due[k];
      page.innerHTML = `<h1 class="title">${esc(T(NAVL['sci/cards']))} <small class="sub">${k + 1}/${due.length}</small></h1>
        <div class="cue scue" tabindex="0" id="cue"><div class="cin"><div class="cf"><small>${esc(T(c.s.u.t))}</small><p>${T(c.c[0])}</p><span class="hint">${esc(__t('Tap to turn over', 'පෙරළීමට තට්ටු කරන්න', 'திருப்பத் தட்டவும்'))}</span></div><div class="cb"><p>${T(c.c[1])}</p></div></div></div>
        <div class="row mt" style="gap:10px;justify-content:center"><button type="button" class="btn" id="cNo">← ${esc(__t('Again', 'නැවත', 'மீண்டும்'))}</button><button type="button" class="btn pri" id="cYes">${esc(__t('I knew it', 'මම දැන සිටියා', 'எனக்குத் தெரியும்'))} →</button></div>`;
      const cue = $('#cue'); cue.onclick = () => cue.classList.toggle('flip');
      const rate = good => { S.cueRate(c.id, good); cue.classList.add(good ? 'go-r' : 'go-l'); setTimeout(() => { k++; show(); }, 260); };
      $('#cNo').onclick = () => rate(false); $('#cYes').onclick = () => rate(true);
      let x0 = null; cue.onpointerdown = e => { x0 = e.clientX; }; cue.onpointerup = e => { if (x0 == null) return; const dx = e.clientX - x0; x0 = null; if (Math.abs(dx) > 70) rate(dx > 0); };
    };
    show();
  }

  function toast(m) { document.querySelectorAll('.stoast').forEach(x => x.remove()); const t = document.createElement('div'); t.className = 'stoast'; t.textContent = m; document.body.appendChild(t); setTimeout(() => t.classList.add('in'), 10); setTimeout(() => { t.classList.remove('in'); setTimeout(() => t.remove(), 300); }, 2200); }

  /* ---------- router for science and shared tools ---------- */
  function route(page, h) {
    clean();
    const parts = h.replace('#', '').split('/');
    if (parts[0] === 'notes') return S.notes.page(page, parts[1]);
    if (parts[0] === 'ask') return S.ask.page(page, parts[1]);
    if (parts[0] === '3d') return S.three.gallery(page, parts[1]);
    if (parts[1] === 'topics') return topics(page);
    if (parts[1] === 'l' && S.byId[parts[2]]) return lesson(page, S.byId[parts[2]], parts[3]);
    if (parts[1] === 'cards') return cards(page);
    if (parts[1] === 'labs') return S.labs.list(page);
    if (parts[1] === 'lab' && S.labs.byId[parts[2]]) return S.labs.run(page, S.labs.byId[parts[2]]);
    return home(page);
  }
  const owns = h => /^#(sci|notes|ask|3d)(\/|$)/.test(h);
  Object.assign(S, { route, owns, tabbar, side, toast, NAVS, clean, dot, areaChip });
})();
