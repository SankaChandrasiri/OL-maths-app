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

  const NAVS = ['sci', 'sci/topics', 'sci/practice', 'ask', 'sci/progress'];   // same five places as Maths
  const NAVL = { sci: tri('Home', 'මුල් පිටුව', 'முகப்பு'), 'sci/topics': tri('Learn', 'ඉගෙනීම', 'கற்க'), 'sci/practice': tri('Practice', 'පුහුණුව', 'பயிற்சி'), 'sci/progress': tri('Progress', 'ප්‍රගතිය', 'முன்னேற்றம்'), 'sci/labs': tri('Practicals', 'ප්‍රායෝගික', 'செய்முறைகள்'), notes: tri('Notes', 'සටහන්', 'குறிப்புகள்'), ask: tri('Ask', 'අසන්න', 'கேள்'), '3d': tri('3D models', '3D ආකෘති', '3D மாதிரிகள்'), 'sci/cards': tri('Cue cards', 'ඉඟි කාඩ්පත්', 'நினைவூட்டல் அட்டைகள்') };
  const NAVI = {
    sci: '<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
    'sci/topics': '<path d="M4 5h16M4 12h16M4 19h10"/>',
    'sci/practice': '<path d="M12 3l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.4 6.8 19.1l1-5.8L3.5 9.2l5.9-.9z"/>',
    'sci/progress': '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    'sci/labs': '<path d="M9 3h6M10 3v6L4.5 19a1.5 1.5 0 0 0 1.3 2h12.4a1.5 1.5 0 0 0 1.3-2L14 9V3"/><path d="M7 15h10"/>',
    notes: '<path d="M6 3h9l4 4v14H6z"/><path d="M9 11h7M9 15h7M9 7h3"/>',
    ask: '<path d="M4 5h16v11H9l-5 4z"/><path d="M9 10h.01M12 10h.01M15 10h.01"/>',
    '3d': '<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z"/><path d="M12 12l8-4.5M12 12v9M12 12L4 7.5"/>',
    'sci/cards': '<rect x="3" y="7" width="13" height="14" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2h-3"/>'
  };
  const ic = (k, s = 20) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${NAVI[k] || ''}</svg>`;
  function navCur(h) { const k = h.replace('#', ''); if (k.startsWith('sci/l/') || k === 'sci/topics') return 'sci/topics'; if (/^(sci\/(practice|cards|lab|mix)|notes|3d)/.test(k)) return 'sci/practice'; if (k.startsWith('sci/progress')) return 'sci/progress'; if (k.startsWith('ask')) return 'ask'; return 'sci'; }
  function tabbar(tb) {
    const cur = navCur(location.hash), due = S.cueDue().length;
    tb.innerHTML = NAVS.map(k => `<a href="#${k}" class="${cur === k ? 'cur' : ''}"${cur === k ? ' aria-current="page"' : ''}><span class="ic">${ic(k, 22)}</span>${esc(T(NAVL[k]))}${k === 'sci/practice' && due ? `<span class="cnt">${due}</span>` : ''}</a>`).join('');
  }
  function side(sd, filter = '') {
    const f = filter.trim().toLowerCase(), cur = location.hash.replace('#', '');
    let h = `<div class="nav1">${[...NAVS, 'sci/cards', 'sci/labs', 'notes', '3d'].filter(k => k !== 'sci/topics').map(k => `<a href="#${k}" class="${cur === k || cur.startsWith(k + '/') ? 'cur' : ''}">${ic(k, 19)}${esc(T(NAVL[k]))}</a>`).join('')}</div>`;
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
      ${todayPlan(cont, due)}
      <section class="card mt"><div class="h3">${esc(__t('Your progress by area', 'ක්ෂේත්‍රය අනුව ප්‍රගතිය', 'துறைவாரியாக முன்னேற்றம்'))}</div>
        ${areas.map(x => `<div class="arow">${areaChip(x.a)}<div class="bar"><i style="width:${x.n ? x.d / x.n * 100 : 0}%"></i></div><b>${x.d}/${x.n}</b></div>`).join('')}</section>
      ${weak.length ? `<section class="card mt"><div class="h3">${esc(__t('Study these again', 'මේවා නැවත පාඩම් කරන්න', 'இவற்றை மீண்டும் படிக்கவும்'))}</div><div class="wlist">${weak.map(s => `<a href="#sci/l/${s.id}">${dot(s.id)}<span>${s.code} ${esc(T(s.t))}</span><small>${esc(T(s.u.t))}</small></a>`).join('')}</div></section>` : ''}
`;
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
    const qs = (s.q || []).map(q => { const o = q.o.map((x, i) => ({ x, ok: i === (q.a || 0) })); for (let i = o.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [o[i], o[j]] = [o[j], o[i]]; } return { q: q.q, o, e: q.e, sid: q.sid, tag: q.tag }; });
    if (!qs.length) { host.innerHTML = `<p class="sub mt">${esc(__t('Questions for this lesson are coming soon.', 'මෙම පාඩමේ ප්‍රශ්න ළඟදීම.', 'இப்பாடத்தின் வினாக்கள் விரைவில்.'))}</p>`; return; }
    let k = 0, right = 0;
    const show = () => {
      if (k >= qs.length) {
        const pc = Math.round(right / qs.length * 100);
        if (s.mix) {
          const P = S.P(); P.mixDay = new Date().toDateString(); S.save();
          host.innerHTML = `<section class="card mt qres"><div class="big">${pc}%</div><p>${esc(__t(`${right} of ${qs.length} correct`, `${qs.length} න් ${right} ක් නිවැරදියි`, `${qs.length} இல் ${right} சரி`))}</p>
            <p class="sub">${esc(pc >= 70 ? __t('Great mixing. Come back tomorrow for a new set.', 'ඉතා හොඳයි. නව කට්ටලයක් සඳහා හෙට නැවත එන්න.', 'சிறப்பு. நாளை புதிய தொகுப்புக்கு வாருங்கள்.') : __t('Look again at the lessons you missed; they will come up more often.', 'ඔබට වැරදුණු පාඩම් නැවත බලන්න; ඒවා වැඩි වාර ගණනක් පැමිණේ.', 'தவறிய பாடங்களை மீண்டும் பாருங்கள்; அவை அடிக்கடி வரும்.'))}</p>
            <div class="row" style="gap:8px;justify-content:center"><a class="btn pri" href="#sci/practice">${esc(__t('Done', 'අවසන්', 'முடிந்தது'))}</a><button type="button" class="btn" id="qAgain">${esc(__t('Another mix', 'තවත් මිශ්‍රණයක්', 'மற்றொரு கலவை'))}</button></div></section>`;
          $('#qAgain').onclick = () => quiz(host, { id: null, mix: true, q: mixItems(8) });
          return;
        }
        S.quiz(s.id, pc);
        host.innerHTML = `<section class="card mt qres"><div class="big">${pc}%</div><p>${esc(__t(`${right} of ${qs.length} correct`, `${qs.length} න් ${right} ක් නිවැරදියි`, `${qs.length} இல் ${right} சரி`))}</p>
          <p class="sub">${esc(pc >= 70 ? __t('Lesson complete. Its cue cards are now in your review deck.', 'පාඩම සම්පූර්ණයි. එහි සංකේත කාඩ් දැන් ඔබේ පුනරීක්ෂණ කට්ටලයේ ඇත.', 'பாடம் முடிந்தது. அதன் குறிப்பு அட்டைகள் இப்போது உங்கள் மீட்டல் தொகுப்பில் உள்ளன.') : __t('Read the notes and watch the animation again, then try once more.', 'සටහන් කියවා සජීවිකරණය නැවත බලා, නැවත උත්සාහ කරන්න.', 'குறிப்புகளை வாசித்து அசைவூட்டத்தை மீண்டும் பார்த்து, மறுபடி முயற்சிக்கவும்.'))}</p>
          <div class="row" style="gap:8px;justify-content:center"><button type="button" class="btn" id="qAgain">${esc(__t('Try again', 'නැවත උත්සාහ කරන්න', 'மீண்டும் முயல்க'))}</button><a class="btn pri" href="#sci/cards">${esc(T(NAVL['sci/cards']))}</a></div></section>`;
        $('#qAgain').onclick = () => quiz(host, s);
        return;
      }
      const q = qs[k];
      host.innerHTML = `<section class="card mt"><small class="qn">${k + 1} / ${qs.length}${q.tag ? ` · ${esc(q.tag)}` : ''}</small><p class="qq">${T(q.q)}</p><div class="opts">${q.o.map((o, i) => `<button type="button" class="opt" data-i="${i}">${T(o.x)}</button>`).join('')}</div><div id="qfb"></div></section>`;
      host.querySelectorAll('.opt').forEach(b => b.onclick = () => {
        const o = q.o[+b.dataset.i]; host.querySelectorAll('.opt').forEach((x, i) => { x.disabled = true; if (q.o[i].ok) x.classList.add('right'); }); if (!o.ok) b.classList.add('wrong');
        if (o.ok) right++; S.answer(q.sid || s.id, o.ok);
        $('#qfb').innerHTML = `<div class="fb ${o.ok ? 'ok' : 'no'}"><b>${esc(o.ok ? __t('Correct!', 'නිවැරදියි!', 'சரி!') : __t('Not quite.', 'නිවැරදි නැත.', 'சரியில்லை.'))}</b> ${q.e ? T(q.e) : ''}</div><button type="button" class="btn pri mt" id="qNext">${esc(__t('Next', 'ඊළඟ', 'அடுத்து'))} →</button>`;
        $('#qNext').onclick = () => { k++; show(); };
      });
    };
    show();
  }

  /* ---------- today's plan: remember (spaced cards), learn (next lesson), mix (interleaved questions) ---------- */
  const todayStr = () => new Date().toDateString();
  function todayPlan(cont, due) {
    const P = S.P(), mixed = P.mixDay === todayStr();
    const it = (ok, href, t, sub) => `<a class="titem${ok ? ' ok' : ''}" href="${href}"><span class="tck">${ok ? '✓' : ''}</span><span><b>${esc(t)}</b><small>${esc(sub)}</small></span><span class="tgo">→</span></a>`;
    return `<section class="card mt tplan"><div class="row sb"><div class="h3" style="margin:0">${esc(__t("Today's plan", 'අද සැලසුම', 'இன்றைய திட்டம்'))}</div><span class="chip">${esc(__t('about 20 min', 'විනාඩි 20 ක් පමණ', 'சுமார் 20 நிமி.'))}</span></div>
      ${it(!due, '#sci/cards', __t('1. Remember', '1. මතක් කරන්න', '1. நினைவுகூர்'), due ? __t(`${due} cue cards are due`, `ඉඟි කාඩ්පත් ${due} ක් නියමිතයි`, `${due} அட்டைகள் உரியவை`) : __t('Nothing due. Well done!', 'නියමිත කිසිවක් නැත. ඉතා හොඳයි!', 'உரியது எதுவுமில்லை. சிறப்பு!'))}
      ${cont ? it(!!P.done[cont.id], '#sci/l/' + cont.id, __t('2. Learn', '2. ඉගෙන ගන්න', '2. கற்க'), `${cont.code} ${T(cont.t)}`) : ''}
      ${it(mixed, '#sci/mix', __t('3. Mix it up', '3. මිශ්‍ර කරන්න', '3. கலந்து பயிற்சி'), __t('Questions from different lessons, like in the exam', 'විභාගයේ මෙන් විවිධ පාඩම්වලින් ප්‍රශ්න', 'தேர்வில் போல வெவ்வேறு பாடங்களிலிருந்து வினாக்கள்'))}
    </section>`;
  }
  /* questions from lessons already opened, weaker ones more often, never the same lesson twice in a row */
  function mixItems(n) {
    const P = S.P(), pool = S.secsOf(G()).filter(s => (P.viewed[s.id] || P.best[s.id] !== undefined) && (s.q || []).length);
    if (!pool.length) return [];
    const w = pool.map(s => 5 - S.mastery(s.id)), tot = w.reduce((a, b) => a + b, 0);
    const pick = () => { let r = Math.random() * tot; for (let i = 0; i < pool.length; i++) { r -= w[i]; if (r <= 0) return pool[i]; } return pool[pool.length - 1]; };
    const out = [], used = new Set();
    for (let t = 0; out.length < n && t < 300; t++) {
      const sec = pick();
      if (pool.length > 1 && out.length && out[out.length - 1].sid === sec.id) continue;
      const q = sec.q[Math.floor(Math.random() * sec.q.length)], key = sec.id + JSON.stringify(q.q);
      if (used.has(key)) continue; used.add(key);
      out.push(Object.assign({}, q, { sid: sec.id, tag: sec.code }));
    }
    return out;
  }
  function mix(page) {
    const items = mixItems(8);
    page.innerHTML = `<div class="crumb"><a href="#sci/practice">${esc(T(NAVL['sci/practice']))}</a><span>›</span><span>${esc(__t("Today's mix", 'අද මිශ්‍රණය', 'இன்றைய கலவை'))}</span></div>
      <h1 class="title">${esc(__t("Today's mixed practice", 'අද මිශ්‍ර පුහුණුව', 'இன்றைய கலப்புப் பயிற்சி'))}</h1>
      <p class="sub" style="margin-top:-6px">${esc(__t('Questions from different lessons you have opened. Mixing them is harder, but it helps you remember and choose the right idea in the exam.', 'ඔබ විවෘත කළ විවිධ පාඩම්වලින් ප්‍රශ්න. මිශ්‍ර කිරීම අපහසු වුවත්, එය මතක තබා ගැනීමට සහ විභාගයේදී නිවැරදි අදහස තෝරා ගැනීමට උපකාරී වේ.', 'நீங்கள் திறந்த வெவ்வேறு பாடங்களின் வினாக்கள். கலப்பது கடினம், ஆனால் நினைவில் வைக்கவும் தேர்வில் சரியான கருத்தைத் தெரியவும் உதவும்.'))}</p><div id="mixq"></div>`;
    if (!items.length) { $('#mixq').innerHTML = `<section class="card mt"><p>${esc(__t('Open a few lessons first. Then a mixed set appears here every day.', 'පළමුව පාඩම් කිහිපයක් විවෘත කරන්න. ඉන්පසු සෑම දිනකම මිශ්‍ර කට්ටලයක් මෙහි දිස් වේ.', 'முதலில் சில பாடங்களைத் திறக்கவும். பின் ஒவ்வொரு நாளும் கலப்புத் தொகுப்பு இங்கு தோன்றும்.'))}</p><a class="btn pri" href="#sci/topics">${esc(T(NAVL['sci/topics']))}</a></section>`; return; }
    quiz($('#mixq'), { id: null, q: items, mix: true });
  }
  function practice(page) {
    const P = S.P(), due = S.cueDue().filter(c => String(c.s.u.g) === G()).length, today = P.mixDay === todayStr();
    const opened = S.secsOf(G()).filter(s => P.viewed[s.id]).length;
    const labsAll = S.labs ? S.labs.ofGrade(G()) : [], labsDone = labsAll.filter(l => P.labs[l.id]).length;
    page.innerHTML = `<h1 class="title">${esc(T(NAVL['sci/practice']))}</h1>
      <section class="dhero${today ? ' done' : ''}"><div><small>${esc(__t('TODAY · ABOUT 10 MINUTES', 'අද · විනාඩි 10 ක් පමණ', 'இன்று · சுமார் 10 நிமிடம்'))}</small>
        <h2>${esc(today ? __t("Today's mix is done ✓", 'අද මිශ්‍රණය අවසන් ✓', 'இன்றைய கலவை முடிந்தது ✓') : __t("Today's mixed practice", 'අද මිශ්‍ර පුහුණුව', 'இன்றைய கலப்புப் பயிற்சி'))}</h2>
        <p>${esc(opened ? __t('8 questions from different lessons you have opened. Mixing topics and spacing practice over days helps you remember until the exam.', 'ඔබ විවෘත කළ විවිධ පාඩම්වලින් ප්‍රශ්න 8 ක්. මාතෘකා මිශ්‍ර කිරීම සහ දින ගණනක් පුරා පුහුණුව බෙදීම විභාගය දක්වා මතකය රැක ගැනීමට උපකාරී වේ.', 'நீங்கள் திறந்த வெவ்வேறு பாடங்களின் 8 வினாக்கள். தலைப்புகளைக் கலந்து நாள்களுக்கு இடைவெளி விட்டுப் பயிற்சி செய்வது தேர்வு வரை நினைவில் வைக்க உதவும்.') : __t('Open a lesson first. Then a short mixed session appears here every day.', 'පළමුව පාඩමක් විවෘත කරන්න. ඉන්පසු සෑම දිනකම කෙටි මිශ්‍ර සැසියක් මෙහි දිස් වේ.', 'முதலில் ஒரு பாடத்தைத் திறக்கவும். பின் ஒவ்வொரு நாளும் குறுகிய கலப்பு அமர்வு இங்கு தோன்றும்.'))}</p></div>
        <a class="btn amber" href="${opened ? '#sci/mix' : '#sci/topics'}">${esc(opened ? (today ? __t('Another mix', 'තවත් මිශ්‍රණයක්', 'மற்றொரு கலவை') : __t('Start', 'අරඹන්න', 'தொடங்கு')) : T(NAVL['sci/topics']))} →</a></section>
      <div class="ptiles">
        <a href="#sci/cards">${ic('sci/cards', 22)}<span><b>${esc(T(NAVL['sci/cards']))}${due ? ` <span class="cnt in">${due}</span>` : ''}</b><small>${esc(due ? __t(`${due} due now`, `දැන් ${due} ක් නියමිතයි`, `இப்போது ${due} உள்ளன`) : __t('Nothing due now', 'දැන් නියමිත කිසිවක් නැත', 'இப்போது எதுவுமில்லை'))}</small></span></a>
        <a href="#sci/labs">${ic('sci/labs', 22)}<span><b>${esc(T(NAVL['sci/labs']))}</b><small>${labsDone}/${labsAll.length} ${esc(__t('done', 'අවසන්', 'முடிந்தது'))}</small></span></a>
        <a href="#notes">${ic('notes', 22)}<span><b>${esc(__t('Short notes', 'කෙටි සටහන්', 'சுருக்கக் குறிப்புகள்'))}</b><small>${esc(__t('Make revision notes to print', 'මුද්‍රණය සඳහා පුනරීක්ෂණ සටහන් සාදන්න', 'அச்சிட மீள்பார்வைக் குறிப்புகள்'))}</small></span></a>
        <a href="#3d">${ic('3d', 22)}<span><b>${esc(T(NAVL['3d']))}</b><small>${esc(__t('Turn and explore', 'කරකවා ගවේෂණය කරන්න', 'சுழற்றி ஆராய்க'))}</small></span></a>
      </div>
      <section class="card"><div class="h3">${esc(__t('How to practise well', 'හොඳින් පුහුණු වන ආකාරය', 'நன்றாகப் பயிற்சி செய்வது எப்படி'))}</div>
        <ul class="plist"><li>${esc(__t('Test yourself instead of rereading: try to remember first, then check.', 'නැවත කියවීම වෙනුවට ඔබම පරීක්ෂා කරන්න: පළමුව මතක් කිරීමට උත්සාහ කර, ඉන්පසු පරීක්ෂා කරන්න.', 'மீண்டும் வாசிப்பதற்குப் பதில் உங்களைச் சோதியுங்கள்: முதலில் நினைவுகூர முயன்று பின் சரிபாருங்கள்.'))}</li>
        <li>${esc(__t('A little every day beats a lot in one night. Cards come back just before you would forget them.', 'එක් රැයක බොහෝ දේට වඩා සෑම දිනකම ටිකක් හොඳයි. ඔබ අමතක කිරීමට ආසන්න වන විට කාඩ් නැවත පැමිණේ.', 'ஒரே இரவில் அதிகத்தை விட ஒவ்வொரு நாளும் கொஞ்சம் சிறந்தது. மறக்கும் முன் அட்டைகள் மீண்டும் வரும்.'))}</li>
        <li>${esc(__t('Mix topics: the exam does not tell you which lesson a question comes from.', 'මාතෘකා මිශ්‍ර කරන්න: ප්‍රශ්නයක් කුමන පාඩමෙන් දැයි විභාගය නොකියයි.', 'தலைப்புகளைக் கலந்திடுங்கள்: வினா எந்தப் பாடத்திலிருந்து என்று தேர்வு சொல்லாது.'))}</li></ul></section>`;
    document.title = `${T(NAVL['sci/practice'])} – EduLab OL`;
  }
  function progress(page) {
    const P = S.P(), secs = S.secsOf(G()), done = secs.filter(s => P.done[s.id]).length;
    const scores = secs.filter(s => P.best[s.id] !== undefined).map(s => P.best[s.id]);
    const avg = scores.length ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : null;
    const labsAll = S.labs ? S.labs.ofGrade(G()) : [], labsDone = labsAll.filter(l => P.labs[l.id]).length;
    const areas = ['bio', 'phy', 'chem'].map(a => { const ss = secs.filter(s => s.u.area === a); return { a, d: ss.filter(s => P.done[s.id]).length, n: ss.length }; });
    const weak = S.weak(G(), 5);
    page.innerHTML = `<h1 class="title">${esc(T(NAVL['sci/progress']))}</h1>
      <div class="stats"><div class="stat"><b>${Math.round(done / Math.max(1, secs.length) * 100)}%</b><small>${esc(__t('lessons complete', 'පාඩම් සම්පූර්ණයි', 'பாடங்கள் முடிந்தன'))}</small></div>
        <div class="stat"><b>${avg === null ? '–' : avg + '%'}</b><small>${esc(__t('average quiz score', 'සාමාන්‍ය ප්‍රශ්නාවලි ලකුණ', 'சராசரி வினாடிவினா மதிப்பெண்'))}</small></div>
        <div class="stat"><b>${labsDone}/${labsAll.length}</b><small>${esc(__t('practicals done', 'කළ ප්‍රායෝගික', 'செய்த செய்முறைகள்'))}</small></div>
        <div class="stat"><b>${S.cueDue().length}</b><small>${esc(__t('cards due', 'නියමිත කාඩ්', 'உரிய அட்டைகள்'))}</small></div></div>
      <section class="card mt"><div class="h3">${esc(__t('Your progress by area', 'ක්ෂේත්‍රය අනුව ප්‍රගතිය', 'துறைவாரியாக முன்னேற்றம்'))}</div>
        ${areas.map(x => `<div class="arow">${areaChip(x.a)}<div class="bar"><i style="width:${x.n ? x.d / x.n * 100 : 0}%"></i></div><b>${x.d}/${x.n}</b></div>`).join('')}</section>
      ${weak.length ? `<section class="card mt"><div class="h3">${esc(__t('Study these again', 'මේවා නැවත පාඩම් කරන්න', 'இவற்றை மீண்டும் படிக்கவும்'))}</div><div class="clist">${weak.map(s => `<a class="crow" href="#sci/l/${s.id}">${dot(s.id)}<span class="ct"><b>${s.code} ${esc(T(s.t))}</b><small>${esc(T(s.u.t))}</small></span></a>`).join('')}</div></section>` : ''}
      <section class="card mt"><div class="h3">${esc(__t('Chapters', 'පරිච්ඡේද', 'அத்தியாயங்கள்'))}</div>${chapterList()}</section>`;
    document.title = `${T(NAVL['sci/progress'])} – EduLab OL`;
  }

  /* ---------- cue cards: swipe right if you knew it, left if not ---------- */
  function cards(page) {
    const due = S.cueDue().filter(c => String(c.s.u.g) === G()).slice(0, 20);
    if (!due.length) { page.innerHTML = `<h1 class="title">${esc(T(NAVL['sci/cards']))}</h1><section class="card mt"><p>${esc(__t('No cards are due. Cards appear after you open a lesson, and come back just before you would forget them.', 'නියමිත කාඩ් නැත. ඔබ පාඩමක් විවෘත කළ පසු කාඩ් දිස් වන අතර ඔබ අමතක කිරීමට ආසන්න වන විට නැවත පැමිණේ.', 'அட்டைகள் எதுவும் இல்லை. பாடத்தைத் திறந்த பின் அட்டைகள் தோன்றி, மறக்கும் முன் மீண்டும் வரும்.'))}</p><a class="btn pri" href="#sci/topics">${esc(T(NAVL['sci/topics']))}</a></section>`; return; }
    const done = () => { page.innerHTML = `<h1 class="title">${esc(T(NAVL['sci/cards']))}</h1><section class="card mt qres"><div class="big">✓</div><p>${esc(__t('Session done! Cards you knew come back later; the others come back soon.', 'සැසිය අවසන්! ඔබ දැන සිටි කාඩ් පසුව ද, අනෙක් ඒවා ඉක්මනින් ද නැවත පැමිණේ.', 'அமர்வு முடிந்தது! தெரிந்த அட்டைகள் பின்னரும் மற்றவை விரைவிலும் வரும்.'))}</p><div class="row" style="gap:8px;justify-content:center"><a class="btn pri" href="#sci/practice">${esc(__t('More practice', 'තවත් පුහුණුව', 'மேலும் பயிற்சி'))}</a><a class="btn" href="#sci">${esc(T(NAVL.sci))}</a></div></section>`; };
    page.innerHTML = `<div class="crumb"><a href="#sci/practice">${esc(__t('Practice', 'පුහුණුව', 'பயிற்சி'))}</a><span>›</span><span>${esc(T(NAVL['sci/cards']))}</span></div><div id="deckHost"></div>`;
    OL.deck.mount(page.querySelector('#deckHost'), {
      cards: due.map(c => ({ c, front: `<div class="row sb"><span class="chip br">${esc(c.s.code || '')}</span>${S.areaChip ? '' : ''}</div><div class="cue-u">${esc(T(c.s.u.t))}</div><h2>${T(c.c[0])}</h2><p class="dk-tap">${esc(__t('Tap the card to turn it over', 'පෙරළීමට කාඩ්පත තට්ටු කරන්න', 'திருப்ப அட்டையைத் தட்டுக'))}</p>`, back: `<span class="chip br">${esc(T(c.s.t))}</span><p class="cue-p">${T(c.c[0])}</p><div class="key"><span>${T(c.c[1])}</span></div><a class="btn sm ghost" href="#sci/l/${c.s.id}">${esc(__t('Open the lesson', 'පාඩම විවෘත කරන්න', 'பாடத்தைத் திற'))} →</a>` })),
      goodIndex: 1, motionOK: () => !document.documentElement.classList.contains('calm') && !(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches && !document.documentElement.classList.contains('motion')),
      rates: [{ label: __t('Again', 'නැවත', 'மீண்டும்'), cls: 'r0' }, { label: __t('I knew it', 'මම දැන සිටියා', 'எனக்குத் தெரியும்'), cls: 'r2' }],
      onRate: (x, r) => S.cueRate(x.c.id, r === 1), onDone: done,
      text: { show: __t('Show answer', 'පිළිතුර පෙන්වන්න', 'விடையைக் காட்டு'), ask: __t('Did you know it?', 'ඔබ එය දැන සිටියාද?', 'உங்களுக்குத் தெரிந்ததா?'), hint: __t('Swipe right if you knew it, left to see it again soon.', 'දැන සිටියා නම් දකුණට, ඉක්මනින් නැවත බැලීමට වමට ස්වයිප් කරන්න.', 'தெரிந்திருந்தால் வலப்புறம், விரைவில் மீண்டும் பார்க்க இடப்புறம் தள்ளுங்கள்.'), again: __t('Again', 'නැවත', 'மீண்டும்'), knew: __t('Knew it', 'දැන සිටියා', 'தெரிந்தது') }
    });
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
    if (parts[1] === 'practice') return practice(page);
    if (parts[1] === 'progress') return progress(page);
    if (parts[1] === 'mix') return mix(page);
    if (parts[1] === 'labs') return S.labs.list(page);
    if (parts[1] === 'lab' && S.labs.byId[parts[2]]) return S.labs.run(page, S.labs.byId[parts[2]]);
    return home(page);
  }
  const owns = h => /^#(sci|notes|ask|3d)(\/|$)/.test(h);
  Object.assign(S, { route, owns, tabbar, side, toast, NAVS, clean, dot, areaChip });
})();
