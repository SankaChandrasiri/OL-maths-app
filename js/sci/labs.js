/* Virtual practicals: every textbook activity can be done in the app.
   Three kinds of practical:
   • steps – a guided procedure. Before each result the student predicts what will happen,
             then taps the action and sees it (predict → observe → explain).
   • sim   – an experiment with controls. The student changes a quantity, records readings in a
             table, and the app draws the graph from their own readings.
   • sort  – a grouping activity: tap each card, then tap the group it belongs to.
   Pictures use the "draw" scene language from anim.js, with ready-made apparatus below. */
(function () {
  const OL = window.OL, S = OL.sci, T = S.T, esc = S.esc;
  const $ = s => document.querySelector(s);
  const tri = (en, si, ta) => [en, si, ta];
  const all = [], byId = {};
  function add(arr) { arr.forEach(l => { byId[l.id] = l; all.push(l); }); }
  const ofGrade = g => all.filter(l => String(l.g) === String(g));

  /* ---------- apparatus: each returns "draw" items at a given step ---------- */
  const AP = {
    tube: (s, x, y = 70, liq = 'bl', lvl = 0.5, lab) => [[s, 'p', `M${x} ${y} V${y + 110} Q${x + 15} ${y + 128} ${x + 30} ${y + 110} V${y}`, 'none', 'k', 2], [s, 'p', `M${x + 1.5} ${y + 120 - 110 * lvl} V${y + 110} Q${x + 15} ${y + 126} ${x + 28.5} ${y + 110} V${y + 120 - 110 * lvl} Z`, liq, liq, 1, 0.45]].concat(lab ? [[s, 't', x + 15, y + 142, lab, 10]] : []),
    beaker: (s, x, y = 90, w = 110, liq = 'bl', lvl = 0.6, lab) => [[s, 'p', `M${x} ${y} V${y + 120} H${x + w} V${y}`, 'none', 'k', 2.5], [s, 'r', x + 2, y + 120 - 118 * lvl, w - 4, 118 * lvl - 2, liq, 2]].concat(lab ? [[s, 't', x + w / 2, y + 136, lab, 10]] : []),
    flask: (s, x, y = 80, liq = 'bl', lab) => [[s, 'p', `M${x + 40} ${y} V${y + 40} L${x} ${y + 130} H${x + 100} L${x + 60} ${y + 40} V${y}`, 'none', 'k', 2.5], [s, 'p', `M${x + 14} ${y + 100} L${x + 2} ${y + 128} H${x + 98} L${x + 86} ${y + 100} Z`, liq, liq, 1, 0.4]].concat(lab ? [[s, 't', x + 50, y + 146, lab, 10]] : []),
    burner: (s, x, y = 200) => [[s, 'r', x - 10, y, 20, 34, 'gr', 2], [s, 'r', x - 22, y + 30, 44, 8, 'gr', 2]],
    flame: (s, x, y = 200) => [[s, 'p', `M${x} ${y - 36} C${x + 14} ${y - 16} ${x + 10} ${y} ${x} ${y} C${x - 10} ${y} ${x - 14} ${y - 16} ${x} ${y - 36}`, 'o', 'r', 1.5, 0.75]],
    bubbles: (s, x, y, n = 5, c = 'w') => Array.from({ length: n }, (_, k) => [s, 'c', x + ((k * 7) % 18) - 9, y - k * 12, 3 + (k % 3), c, 0.9]),
    gasOut: (s, x1, y1, x2, y2, c = 'gr') => [[s, 'd', `M${x1} ${y1} L${x2} ${y2}`, c, 1.6]],
    jar: (s, x, y = 60, lab) => [[s, 'p', `M${x} ${y + 120} V${y + 10} Q${x} ${y} ${x + 10} ${y} H${x + 40} Q${x + 50} ${y} ${x + 50} ${y + 10} V${y + 120}`, 'none', 'k', 2]].concat(lab ? [[s, 't', x + 25, y - 8, lab, 10]] : []),
    trough: (s, x, y = 170, w = 160) => [[s, 'p', `M${x} ${y} V${y + 50} H${x + w} V${y}`, 'none', 'k', 2.5], [s, 'r', x + 2, y + 14, w - 4, 34, 'bl', 2]],
    stand: (s, x, y = 30) => [[s, 'l', x, y, x, 230, 'gr', 4], [s, 'l', x - 30, 232, x + 50, 232, 'gr', 6]],
    leaf: (s, x, y, c = 'g') => [[s, 'p', `M${x} ${y} C${x + 40} ${y - 40} ${x + 90} ${y - 20} ${x + 110} ${y} C${x + 90} ${y + 20} ${x + 40} ${y + 40} ${x} ${y}`, c, c, 1.6, 0.6], [s, 'l', x, y, x + 110, y, c, 1.4]],
    lamp: (s, x, y) => [[s, 'c', x, y, 14, 'y', 0.9], [s, 'l', x - 22, y, x - 34, y, 'y', 3], [s, 'l', x + 22, y, x + 34, y, 'y', 3], [s, 'l', x, y - 22, x, y - 34, 'y', 3]],
    scale: (s, x, y, val) => [[s, 'r', x, y, 70, 26, 'k', 4], [s, 't', x + 35, y + 13, val, 13, 'w']],
    arrow: (s, x1, y1, x2, y2, c = 'r') => [[s, 'a', x1, y1, x2, y2, c, 2.5]],
    label: (s, x, y, txt, c) => [[s, 't', x, y, txt, 11, c || 'k']]
  };

  function list(page) {
    const g = String(window.GRADE || '10'), P = S.P();
    const ls = ofGrade(g), byCh = {};
    ls.forEach(l => (byCh[l.ch] = byCh[l.ch] || []).push(l));
    const units = S.ofGrade(g);
    page.innerHTML = `<h1 class="title">${esc(__t('Practicals', 'ප්‍රායෝගික', 'செய்முறைகள்'))}</h1>
      <p class="sub">${esc(__t(`Every activity in the Grade ${g} Science textbooks, to do in the app. Predict first, then test. Doing them here prepares you; do the real practical with your teacher too.`, `${g} ශ්‍රේණියේ විද්‍යා පෙළපොත්වල සෑම ක්‍රියාකාරකමක්ම යෙදුමේ කළ හැකිය. මුලින් අනාවැකි පළ කර, ඉන්පසු පරීක්ෂා කරන්න. මෙය ඔබව සූදානම් කරයි; සැබෑ ප්‍රායෝගිකය ඔබේ ගුරුවරයා සමඟ ද කරන්න.`, `தரம் ${g} விஞ்ஞானப் பாடநூல்களின் ஒவ்வொரு செயற்பாட்டையும் செயலியில் செய்யலாம். முதலில் எதிர்வுகூறி, பின்னர் சோதிக்கவும். இது உங்களைத் தயார்ப்படுத்தும்; உண்மையான செய்முறையை உங்கள் ஆசிரியருடனும் செய்யுங்கள்.`))}</p>
      <p class="sub"><b>${ls.filter(l => P.labs[l.id]).length}/${ls.length}</b> ${esc(__t('done', 'කළා', 'செய்தது'))}</p>
      ${units.filter(u => byCh[u.n]).map(u => `<section class="card mt"><div class="row sb"><div class="h3">${u.n}. ${esc(T(u.t))}</div>${S.areaChip(u.area)}</div>
        ${byCh[u.n].map(l => `<a class="lrow" href="#sci/lab/${l.id}"><span class="lic">${l.kind === 'sim' ? '📈' : l.kind === 'sort' ? '🗂️' : '🧪'}</span><span><b>${esc(l.no ? __t(`Activity ${l.no}`, `ක්‍රියාකාරකම ${l.no}`, `செயற்பாடு ${l.no}`) + ' · ' : '')}${esc(T(l.t))}</b><small>${esc(T(l.aim || ''))}</small></span>${P.labs[l.id] ? '<span class="chip ok">✓</span>' : ''}</a>`).join('')}</section>`).join('')}`;
    document.title = `${__t('Practicals', 'ප්‍රායෝගික', 'செய்முறைகள்')} – EduLab OL`;
  }

  function header(page, l) {
    const u = S.ofGrade(l.g).find(x => x.n === l.ch);
    return `<div class="crumb"><a href="#sci/labs">${esc(__t('Practicals', 'ප්‍රායෝගික', 'செய்முறைகள்'))}</a>${u ? ` › <a href="#sci/l/${u.s[0].id}">${u.n}. ${esc(T(u.t))}</a>` : ''}</div>
      <h1 class="title">${l.no ? `<small class="sub">${esc(__t(`Activity ${l.no}`, `ක්‍රියාකාරකම ${l.no}`, `செயற்பாடு ${l.no}`))}</small><br>` : ''}${esc(T(l.t))}</h1>
      ${l.aim ? `<p class="sub"><b>${esc(__t('Aim', 'අරමුණ', 'நோக்கம்'))}:</b> ${esc(T(l.aim))}</p>` : ''}
      ${l.need ? `<details class="need"><summary>${esc(__t('You need', 'ඔබට අවශ්‍යයි', 'உங்களுக்குத் தேவை'))}</summary><p>${esc(T(l.need))}</p></details>` : ''}
      ${l.safe ? `<p class="safe">⚠️ ${esc(T(l.safe))}</p>` : ''}`;
  }

  function run(page, l) {
    if (l.kind === 'sim') return runSim(page, l);
    if (l.kind === 'sort') return runSort(page, l);
    return runSteps(page, l);
  }
  function finish(l, host) {
    S.lab(l.id);
    host.insertAdjacentHTML('beforeend', `<section class="card mt done-lab"><div class="h3">✓ ${esc(__t('Conclusion', 'නිගමනය', 'முடிவு'))}</div><p>${T(l.concl || '')}</p>
      ${(l.q || []).length ? `<p class="sub">${esc(__t('Now answer the lesson quiz to fix it in your memory.', 'දැන් එය මතකයේ තහවුරු කිරීමට පාඩමේ ප්‍රශ්නවලට පිළිතුරු දෙන්න.', 'இப்போது அதை நினைவில் நிறுத்தப் பாடத்தின் வினாக்களுக்கு விடையளிக்கவும்.'))}</p>` : ''}
      <div class="row" style="gap:8px;flex-wrap:wrap"><a class="btn" href="#sci/labs">${esc(__t('All practicals', 'සියලු ප්‍රායෝගික', 'எல்லாச் செய்முறைகளும்'))}</a>${l.sec ? `<a class="btn pri" href="#sci/l/${l.sec}/quiz">${esc(__t('Lesson quiz', 'පාඩම් ප්‍රශ්න', 'பாட வினாக்கள்'))}</a>` : ''}</div></section>`);
  }

  /* ---------- guided steps with a prediction before each result ---------- */
  function runSteps(page, l) {
    const steps = l.steps || [];
    /* base picture at step 0; whatever a step adds appears when that step is done */
    const flat = a => (a || []).reduce((o, x) => o.concat(Array.isArray(x[0]) ? x : [x]), []);
    const items = flat(l.base).map(it => [0].concat(it.slice(1)));
    steps.forEach((st, k) => flat(st.d).forEach(it => items.push([k + 1].concat(it.slice(1)))));
    page.innerHTML = header(page, l) + `<div class="sanimw labstage"><div class="sanim" id="lst"></div></div><section class="card mt" id="lstep"></section><div id="lend"></div>`;
    const spec = { s: 'draw', p: { items, noGlow: false }, caps: [''].concat(steps.map(() => '')) };
    const pl = S.anim.mount($('#lst'), spec);
    $('#lst').querySelector('.sa-bar').style.display = 'none';
    $('#lst').querySelector('.sa-cap').style.display = 'none';
    let k = 0; const obs = [];
    const show = () => {
      const st = steps[k], box = $('#lstep');
      if (!st) {
        box.innerHTML = `<div class="h3">${esc(__t('Your observations', 'ඔබේ නිරීක්ෂණ', 'உங்கள் அவதானிப்புகள்'))}</div><ol class="obs">${obs.map(o => `<li>${T(o)}</li>`).join('')}</ol>`;
        finish(l, $('#lend'));
        return;
      }
      box.innerHTML = `<small class="qn">${esc(__t('Step', 'පියවර', 'படி'))} ${k + 1}/${steps.length}</small><p class="qq">${T(st.do)}</p>
        ${st.ask ? `<p class="pred"><b>${esc(__t('Predict', 'අනාවැකිය', 'எதிர்வுகூறல்'))}:</b> ${T(st.ask[0])}</p><div class="opts">${st.ask[1].map((o, i) => `<button type="button" class="opt" data-i="${i}">${T(o)}</button>`).join('')}</div>` : ''}
        <div id="lres"></div>
        <button type="button" class="btn pri mt" id="lgo"${st.ask ? ' hidden' : ''}>${esc(T(st.btn || tri('Do it', 'කරන්න', 'செய்')))} →</button>`;
      const go = () => {
        pl.go(k + 1);
        $('#lres').innerHTML = `<div class="fb ok"><b>${esc(__t('Observation', 'නිරීක්ෂණය', 'அவதானிப்பு'))}:</b> ${T(st.see)}${st.why ? `<br><span class="sub">${T(st.why)}</span>` : ''}</div>`;
        obs.push(st.see);
        const b = $('#lgo'); b.hidden = false; b.textContent = k < steps.length - 1 ? __t('Next step', 'ඊළඟ පියවර', 'அடுத்த படி') + ' →' : __t('Finish', 'අවසන් කරන්න', 'முடிக்க') + ' →';
        b.onclick = () => { k++; show(); };
      };
      if (st.ask) page.querySelectorAll('#lstep .opt').forEach(b => b.onclick = () => {
        page.querySelectorAll('#lstep .opt').forEach((x, i) => { x.disabled = true; if (i === (st.ask[2] || 0)) x.classList.add('right'); });
        if (+b.dataset.i !== (st.ask[2] || 0)) b.classList.add('wrong');
        const g2 = $('#lgo'); g2.hidden = false; g2.onclick = go;
      });
      else $('#lgo').onclick = go;
    };
    show();
  }

  /* ---------- an experiment with controls, a results table and a graph ---------- */
  function runSim(page, l) {
    page.innerHTML = header(page, l) + `<div class="sanimw"><div class="sanim" id="lsim"></div></div>
      <section class="card mt"><div class="row sb"><div class="h3">${esc(__t('Results table', 'ප්‍රතිඵල වගුව', 'முடிவுகள் அட்டவணை'))}</div><button type="button" class="btn sm pri" id="rec">＋ ${esc(__t('Record reading', 'පාඨාංකය සටහන් කරන්න', 'வாசிப்பைப் பதிவுசெய்க'))}</button></div>
        <p class="sub">${T(l.how || tri('Change the controls, then record a reading. Take at least 4 readings.', 'පාලක වෙනස් කර පාඨාංකයක් සටහන් කරන්න. අවම වශයෙන් පාඨාංක 4 ක් ගන්න.', 'கட்டுப்பாடுகளை மாற்றி ஒரு வாசிப்பைப் பதிவுசெய்க. குறைந்தது 4 வாசிப்புகள் எடுக்கவும்.'))}</p>
        <table class="rtab"><thead><tr>${l.cols.map(c => `<th>${esc(T(c[1]))}</th>`).join('')}</tr></thead><tbody id="rows"></tbody></table>
        <svg id="rgraph" viewBox="0 0 320 180" class="rgraph"></svg></section><div id="lend"></div>`;
    const pl = S.anim.mount($('#lsim'), l.scene);
    const rows = [];
    const readings = () => { const v = {}; $('#lsim').querySelectorAll('.sa-ctrl input').forEach(i => v[i.dataset.k] = +i.value); return v; };
    const out = l.f ? new Function('v', 'return ' + l.f + ';') : () => 0;
    $('#rec').onclick = () => {
      const v = readings(); v.out = out(v);
      l.cols.forEach(c => { if (c[3]) v[c[0]] = new Function('v', 'return ' + c[3] + ';')(v); });   // worked-out columns
      if (rows.some(r => l.cols.every(c => r[c[0]] === v[c[0]]))) return S.toast(__t('You already recorded this one. Change a control first.', 'මෙය දැනටමත් සටහන් කර ඇත. පළමුව පාලකයක් වෙනස් කරන්න.', 'இதை ஏற்கனவே பதிவுசெய்துள்ளீர்கள். முதலில் ஒரு கட்டுப்பாட்டை மாற்றவும்.'));
      rows.push(v);
      $('#rows').innerHTML = rows.map(r => `<tr>${l.cols.map(c => `<td>${S.anim.fmt(r[c[0]], c[2] == null ? 2 : c[2])}</td>`).join('')}</tr>`).join('');
      graph();
      if (rows.length === 4) finish(l, $('#lend'));
    };
    function graph() {
      const sv = $('#rgraph'); sv.innerHTML = ''; const [xk, yk] = l.plot || [l.cols[0][0], l.cols[l.cols.length - 1][0]];
      const xs = rows.map(r => r[xk]), ys = rows.map(r => r[yk]), xm = Math.max(...xs, 1e-9) * 1.1, ym = Math.max(...ys, 1e-9) * 1.1;
      const el = S.anim.el; el('line', { x1: 30, y1: 160, x2: 310, y2: 160, stroke: 'var(--ink)' }, sv); el('line', { x1: 30, y1: 160, x2: 30, y2: 10, stroke: 'var(--ink)' }, sv);
      S.anim.text(sv, 310, 174, T(l.cols.find(c => c[0] === xk)[1]), { size: 10, anchor: 'end' }); S.anim.text(sv, 34, 12, T(l.cols.find(c => c[0] === yk)[1]), { size: 10, anchor: 'start' });
      const pts = rows.map(r => [30 + r[xk] / xm * 280, 160 - r[yk] / ym * 150]).sort((a, b) => a[0] - b[0]);
      if (pts.length > 1) el('polyline', { points: pts.map(q => q.join(',')).join(' '), fill: 'none', stroke: S.anim.col('b'), 'stroke-width': 2 }, sv);
      pts.forEach(q => el('circle', { cx: q[0], cy: q[1], r: 4, fill: S.anim.col('r') }, sv));
    }
  }

  /* ---------- sort cards into groups ---------- */
  function runSort(page, l) {
    const cards = l.items.map((it, k) => ({ k, t: it[0], g: it[1] })).sort(() => Math.random() - 0.5);
    let pick = null, placed = 0, wrong = 0;
    page.innerHTML = header(page, l) + `<p class="sub">${esc(__t('Tap a card, then tap the group it belongs to.', 'කාඩ්පතක් තට්ටු කර, එය අයත් කාණ්ඩය තට්ටු කරන්න.', 'ஓர் அட்டையைத் தட்டி, அது சேரும் குழுவைத் தட்டவும்.'))}</p>
      <div class="sortc" id="pool">${cards.map(c => `<button type="button" class="scc" data-k="${c.k}">${esc(T(c.t))}</button>`).join('')}</div>
      <div class="sortg">${l.groups.map((g, j) => `<div class="sgp" data-g="${j}"><b>${esc(T(g))}</b><div class="sgin"></div></div>`).join('')}</div><div id="lend"></div>`;
    page.querySelectorAll('.scc').forEach(b => b.onclick = () => { page.querySelectorAll('.scc').forEach(x => x.classList.remove('sel')); b.classList.add('sel'); pick = b; });
    page.querySelectorAll('.sgp').forEach(gp => gp.onclick = () => {
      if (!pick) return; const c = cards.find(x => x.k === +pick.dataset.k);
      if (c.g === +gp.dataset.g) { gp.querySelector('.sgin').appendChild(pick); pick.classList.remove('sel'); pick.classList.add('ok'); pick.disabled = true; pick = null; placed++; if (placed === cards.length) { S.toast(wrong ? __t(`Done with ${wrong} mistake${wrong > 1 ? 's' : ''}`, `වැරදි ${wrong} ක් සමඟ අවසන්`, `${wrong} தவறுகளுடன் முடிந்தது`) : __t('Perfect!', 'විශිෂ්ටයි!', 'மிகச் சரி!')); finish(l, $('#lend')); } }
      else { wrong++; gp.classList.add('shake'); setTimeout(() => gp.classList.remove('shake'), 400); if (l.hint) S.toast(T(l.hint)); }
    });
  }

  S.labs = { add, all, byId, ofGrade, list, run, AP };
})();
