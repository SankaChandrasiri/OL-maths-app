/* Smart study coach – runs fully on this device (no internet, no outside AI service).
   1. Student model (Bayesian knowledge tracing with forgetting): for every section it
      estimates the chance that the student knows it, from every answer they gave
      (tests, mistake reviews, mixed practice, cue-card ratings) and from the time since.
   2. Suggestions: weakest sections first, then due cards, sections that are being
      forgotten, mixed practice and the next new section.
   3. A 3-day study plan built from those suggestions, plus short insights for the
      progress page. */
(function () {
  const { LIST, byId, PASS, DAY } = OL;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const strip = s => String(s).replace(/<[^>]+>/g, '');
  const P = () => OL.st.P;
  const M = { p0: 0.15, learn: 0.12, slip: 0.1, guess: 0.25, guessCue: 0.35 };

  /* ---------- student model ---------- */
  function observations(id) {
    const p = P();
    if (p.log[id] && p.log[id].length) return p.log[id];
    // older saved progress has only test scores: spread each score over 10 answers
    const out = [];
    p.attempts.filter(a => a.id === id).forEach(a => { for (let k = 0; k < 10; k++) out.push([a.t, k < a.s ? 1 : 0, 't']); });
    return out;
  }
  const memo = new Map(); let memoKey = '';
  function model(id) {
    const key = P().attempts.length + ':' + Object.keys(P().log).length + ':' + (P().cueLog || []).length + ':' + Math.floor(Date.now() / 3600000);
    if (key !== memoKey) { memo.clear(); memoKey = key; }
    if (memo.has(id)) return memo.get(id);
    const obs = observations(id), p = P();
    let k = M.p0 + Math.min(0.15, 0.03 * Object.keys(p.examples[id] || {}).length) + (p.viewed[id] ? 0.03 : 0);
    let peak = k, last = obs.length ? obs[0][0] : 0;
    const days = new Set();
    for (const [t, ok, src] of obs) {
      const stab = Math.min(120, 4 * Math.pow(1.8, days.size)); // memory lasts longer after practice on more separate days
      k = M.p0 + (k - M.p0) * Math.exp(-Math.max(0, t - last) / DAY / stab);
      const g = src === 'c' ? M.guessCue : M.guess;
      const post = ok ? k * (1 - M.slip) / (k * (1 - M.slip) + (1 - k) * g) : k * M.slip / (k * M.slip + (1 - k) * (1 - g));
      k = post + (1 - post) * M.learn;
      peak = Math.max(peak, k); last = t;
      days.add(new Date(t).toDateString());
    }
    const stab = Math.min(120, 4 * Math.pow(1.8, Math.max(0, days.size - 1)));
    const now = obs.length ? M.p0 + (k - M.p0) * Math.exp(-(Date.now() - last) / DAY / stab) : k;
    const recent = obs.slice(-10);
    const r = { p: now, peak, n: obs.length, last, stab, recentOk: recent.filter(o => o[1]).length, recentN: recent.length, predicted: 10 * (now * (1 - M.slip) + (1 - now) * M.guess) };
    memo.set(id, r);
    return r;
  }
  const studied = () => LIST.filter(x => P().best[x.id] !== undefined || P().cue[x.id] || (P().log[x.id] || []).length);
  const pct = v => Math.round(v * 100) + '%';
  const sec = x => `${x.code} ${strip(x.s.t)}`;

  /* ---------- suggestions ---------- */
  function tips(limit = 3) {
    const p = P(), now = Date.now(), out = [];
    studied().forEach(x => {
      const m = model(x.id), b = p.best[x.id], ex = Object.keys(p.examples[x.id] || {}).length;
      if (m.p < 0.6) {
        out.push({ kind: 'fix', id: x.id, pri: 95 - 40 * m.p, href: `#${x.id}/${ex < 3 ? 'examples' : 'practice'}`, title: sec(x),
          why: __t(`Estimated mastery ${pct(m.p)}`, `ඇස්තමේන්තුගත ප්‍රගුණතාව ${pct(m.p)}`, `மதிப்பிடப்பட்ட தேர்ச்சி ${pct(m.p)}`) + (m.recentN ? __t(` · last ${m.recentN} answers: ${m.recentOk} correct`, ` · අවසන් පිළිතුරු ${m.recentN} න් ${m.recentOk} ක් නිවැරදියි`, ` · கடைசி ${m.recentN} விடைகளில் ${m.recentOk} சரி`) : '') + '. ' +
            (ex < 3 ? __t('Watch the worked examples step by step, then take a new test.', 'විසඳූ උදාහරණ පියවරෙන් පියවර බලා, නව පරීක්ෂණයක් කරන්න.', "செய்து காட்டப்பட்ட உதாரணங்களைப் படிப்படியாகப் பார்த்து, பின்னர் புதிய பரீட்சையைச் செய்க.") : __t('Take a new set of questions and read each explanation.', 'නව ප්‍රශ්න කට්ටලයක් කර සෑම පැහැදිලි කිරීමක්ම කියවන්න.', "புதிய வினாத் தொகுதியைச் செய்து ஒவ்வொரு விளக்கத்தையும் வாசிக்க.")), m });
      } else if (m.peak >= 0.75 && m.peak - m.p > 0.12) {
        out.push({ kind: 'refresh', id: x.id, pri: 60 + 60 * (m.peak - m.p), href: `#${x.id}/practice`, title: sec(x),
          why: __t(`You are starting to forget this (${pct(m.peak)} → ${pct(m.p)}). A quick test now makes it last longer.`, `ඔබට මෙය අමතක වෙමින් පවතී (${pct(m.peak)} → ${pct(m.p)}). දැන් කෙටි පරීක්ෂණයක් කිරීමෙන් එය වැඩි කලක් මතක තබා ගත හැක.`, `இதனை நீங்கள் மறக்கத் தொடங்குகிறீர்கள் (${pct(m.peak)} → ${pct(m.p)}). இப்போது ஒரு சிறு பரீட்சை செய்தால் நீண்ட காலம் நினைவில் இருக்கும்.`), m });
      }
    });
    const dc = OL.dueCards().length;
    if (dc) out.push({ kind: 'review', pri: 85 + Math.min(10, dc), href: '#review/go', title: __t(`Review ${dc} saved mistake${dc > 1 ? 's' : ''}`, `සුරැකි වැරදි ${dc} ක් පුනරීක්ෂණය කරන්න`, `சேமித்த ${dc} தவறுகளை மீட்டுக`),
      why: __t('Questions you got wrong come back after 1, 3, 7… days, so they stick.', 'ඔබ වැරදි කළ ප්‍රශ්න දින 1, 3, 7… කට පසු නැවත පැමිණේ; එවිට ඒවා මතකයේ රැඳේ.', "நீங்கள் தவறிய வினாக்கள் 1, 3, 7… நாள்களின் பின்னர் மீண்டும் வரும்; அதனால் அவை நினைவில் நிலைக்கும்.") });
    const cd = cueDeck('auto').length;
    if (cd >= 3) out.push({ kind: 'cue', pri: 72 + Math.min(10, cd), href: '#cards/go/auto', title: __t(`Revise ${cd} cue cards`, `ඉඟි කාඩ්පත් ${cd} ක් පුනරීක්ෂණය කරන්න`, `நினைவூட்டல் அட்டைகள் ${cd} ஐ மீட்டுக`),
      why: __t('Recall the key rule of each section, then check. Chosen from your progress.', 'එක් එක් කොටසේ මූලික රීතිය මතකයෙන් කියා, පසුව පරීක්ෂා කරන්න. ඔබේ ප්‍රගතිය අනුව තෝරා ඇත.', "ஒவ்வொரு பகுதியினதும் முக்கிய விதியை நினைவுகூர்ந்து, பின்னர் சரிபார்க்க. உங்கள் முன்னேற்றத்திலிருந்து தெரிவுசெய்யப்பட்டவை.") });
    const tried = LIST.filter(x => p.best[x.id] !== undefined).length;
    const lastMix = p.mixed.length ? p.mixed[p.mixed.length - 1].t : 0;
    if (tried >= 3 && now - lastMix > 2 * DAY) out.push({ kind: 'mixed', pri: 58, href: '#review/mixed', title: __t('Mixed practice: 10 questions', 'මිශ්‍ර පුහුණුව: ප්‍රශ්න 10', "கலப்புப் பயிற்சி: 10 வினாக்கள்"),
      why: __t(`Questions from ${tried} sections you have studied, mixed together, like in the exam.`, `ඔබ අධ්‍යයනය කළ කොටස් ${tried} කින් ප්‍රශ්න, විභාගයේ මෙන් මිශ්‍ර කර.`, `நீங்கள் கற்ற ${tried} பகுதிகளிலிருந்து, பரீட்சையில் போலக் கலக்கப்பட்ட வினாக்கள்.`) });
    const nx = nextNew();
    if (nx) out.push({ kind: 'new', id: nx.id, pri: tried ? 50 : 99, href: `#${nx.id}`, title: sec(nx),
      why: tried ? __t('Next new section in textbook order.', 'පෙළපොතේ පිළිවෙළට ඊළඟ නව කොටස.', "பாடநூல் ஒழுங்கில் அடுத்த புதிய பகுதி.") : __t('Start here: read, watch the animation, then try the examples.', 'මෙතැනින් අරඹන්න: කියවා, සජීවිකරණය නරඹා, උදාහරණ උත්සාහ කරන්න.', "இங்கிருந்து தொடங்குக: வாசித்து, அசைவூட்டத்தைப் பார்த்து, பின்னர் உதாரணங்களைச் செய்க.") });
    out.sort((a, b) => b.pri - a.pri);
    const res = []; let fixes = 0;
    for (const t of out) { if (t.kind === 'fix' && ++fixes > 2 && out.length > limit) continue; res.push(t); if (res.length >= limit) break; }
    return res;
  }
  function nextNew() {
    const p = P();
    const lastOpen = Object.entries(p.viewed).sort((a, b) => b[1] - a[1])[0];
    const start = lastOpen && byId[lastOpen[0]] ? LIST.indexOf(byId[lastOpen[0]]) : 0;
    return LIST.slice(start).concat(LIST.slice(0, start)).find(x => p.best[x.id] === undefined);
  }

  /* ---------- cue-card deck chosen from progress ---------- */
  // mode: auto (due + weakest + recently learnt), weak, unit:<n>, all
  function cueDeck(mode = 'auto', size = 12) {
    const p = P();
    let pool = LIST.filter(x => p.viewed[x.id] || p.best[x.id] !== undefined || p.cue[x.id]);
    if (mode.startsWith('unit:')) { const n = +mode.slice(5); return LIST.filter(x => x.u.n === n); }
    if (mode === 'all') return pool;
    const score = x => {
      const m = model(x.id), c = p.cue[x.id];
      let s = (1 - m.p) * 60;                              // weaker sections first
      if (!c) s += 25; else if (c.due <= Date.now()) s += 30 + Math.min(20, (Date.now() - c.due) / DAY * 3); else s -= 60;
      if (p.viewed[x.id] && Date.now() - p.viewed[x.id] < 3 * DAY) s += 10;   // recently learnt
      return s;
    };
    if (mode === 'weak') pool = pool.filter(x => model(x.id).p < 0.6);
    return pool.map(x => [x, score(x)]).filter(e => mode === 'weak' || e[1] > 0).sort((a, b) => b[1] - a[1]).slice(0, size).map(e => e[0]);
  }

  /* ---------- 3-day plan ---------- */
  function plan() {
    const all = tips(12), days = [[], [], []], used = new Set();
    const add = (d, t) => { const k = t.id || t.kind; if (days[d].length < 3 && !used.has(k)) { days[d].push(t); used.add(k); } };
    const by = k => all.filter(t => t.kind === k);
    const fix = by('fix'), ref = by('refresh');
    if (by('review')[0]) add(0, by('review')[0]);
    if (fix[0]) add(0, fix[0]);
    if (by('cue')[0]) add(0, by('cue')[0]);
    if (by('new')[0]) add(0, by('new')[0]);
    if (fix[1]) add(1, fix[1]);
    if (ref[0]) add(1, ref[0]);
    if (by('mixed')[0]) add(1, by('mixed')[0]);
    // day 3: test the day-1 weak section again (spaced retest) and anything left
    if (fix[0]) days[2].push(Object.assign({}, fix[0], { kind: 'retest', href: `#${fix[0].id}/practice`, why: __t('Test it again two days later to check that it has stuck.', 'එය මතකයේ රැඳී ඇත්දැයි බැලීමට දින දෙකකට පසු නැවත පරීක්ෂා කරන්න.', "அது நினைவில் நிலைத்துள்ளதா என அறிய இரண்டு நாள்களின் பின்னர் மீண்டும் பரீட்சிக்க.") }));
    all.forEach(t => add(2, t));
    if (!days[1].length) all.forEach(t => add(1, t));
    const mins = { fix: 15, refresh: 8, review: 6, cue: 6, mixed: 10, new: 20, retest: 8 };
    return days.map(d => ({ items: d, mins: d.reduce((a, t) => a + (mins[t.kind] || 10), 0) }));
  }

  /* ---------- insights for the progress page ---------- */
  function insights() {
    const p = P(), out = [], at = p.attempts;
    if (at.length >= 4) {
      const n = Math.min(5, Math.floor(at.length / 2));
      const a = at.slice(-n).reduce((s, x) => s + x.s, 0) / n, b = at.slice(-2 * n, -n).reduce((s, x) => s + x.s, 0) / n;
      if (a - b >= 0.5) out.push(['up', __t(`Your last ${n} tests average ${a.toFixed(1)}, up from ${b.toFixed(1)}. Keep going!`, `ඔබේ අවසන් පරීක්ෂණ ${n} හි සාමාන්‍යය ${a.toFixed(1)} යි; පෙර ${b.toFixed(1)} විය. දිගටම කරන්න!`, `உங்கள் கடைசி ${n} பரீட்சைகளின் சராசரி ${a.toFixed(1)}; முன்னர் ${b.toFixed(1)}. தொடர்ந்து முயலுங்கள்!`)]);
      else if (b - a >= 0.5) out.push(['down', __t(`Your last ${n} tests average ${a.toFixed(1)}, down from ${b.toFixed(1)}. Slow down and use the worked examples first.`, `ඔබේ අවසන් පරීක්ෂණ ${n} හි සාමාන්‍යය ${a.toFixed(1)} යි; පෙර ${b.toFixed(1)} විය. සෙමින් කර, පළමුව විසඳූ උදාහරණ භාවිත කරන්න.`, `உங்கள் கடைசி ${n} பரீட்சைகளின் சராசரி ${a.toFixed(1)}; முன்னர் ${b.toFixed(1)}. நிதானமாகச் செய்து, முதலில் செய்து காட்டப்பட்ட உதாரணங்களைப் பயன்படுத்துக.`)]);
      else out.push(['flat', __t(`Your recent test average is steady at about ${a.toFixed(1)}.`, `ඔබේ මෑත පරීක්ෂණ සාමාන්‍යය ආසන්න වශයෙන් ${a.toFixed(1)} ක ස්ථාවරව පවතී.`, `உங்கள் அண்மைய பரீட்சைச் சராசரி ஏறத்தாழ ${a.toFixed(1)} இல் நிலையாக உள்ளது.`)]);
    }
    const units = unitModel().filter(u => u.n);
    if (units.length >= 2) {
      const s = units.slice().sort((a, b) => b.p - a.p);
      out.push(['best', __t(`Strongest unit: ${s[0].u.n} ${strip(s[0].u.t)} (${pct(s[0].p)}).`, `ශක්තිමත්ම පාඩම: ${s[0].u.n} ${strip(s[0].u.t)} (${pct(s[0].p)}).`, `மிகவும் வலுவான பாடம்: ${s[0].u.n} ${strip(s[0].u.t)} (${pct(s[0].p)}).`)]);
      const w = s[s.length - 1];
      out.push(['weak', __t(`Needs most work: ${w.u.n} ${strip(w.u.t)} (${pct(w.p)}).`, `වැඩිපුරම වැඩ කළ යුත්තේ: ${w.u.n} ${strip(w.u.t)} (${pct(w.p)}).`, `அதிக முயற்சி தேவையானது: ${w.u.n} ${strip(w.u.t)} (${pct(w.p)}).`)]);
    }
    const fading = studied().filter(x => { const m = model(x.id); return m.peak >= 0.75 && m.peak - m.p > 0.12; }).length;
    if (fading) out.push(['fade', __t(`${fading} section${fading > 1 ? 's are' : ' is'} starting to fade from memory. Short reviews keep them fresh.`, `කොටස් ${fading} ක් මතකයෙන් ගිලිහෙමින් පවතී. කෙටි පුනරීක්ෂණ මගින් ඒවා මතකයේ තබා ගන්න.`, `${fading} பகுதிகள் நினைவிலிருந்து மங்கத் தொடங்குகின்றன. சிறு மீட்டல்கள் அவற்றை நினைவில் வைத்திருக்கும்.`)]);
    return out;
  }
  function unitModel() {
    return OL.UG.map(u => {
      const ids = u.subs.map((s, i) => `u${u.n}-${i + 1}`).filter(id => studied().some(x => x.id === id));
      return { u, n: ids.length, tot: u.subs.length, p: ids.length ? ids.reduce((a, id) => a + model(id).p, 0) / ids.length : 0 };
    });
  }

  /* ---------- HTML ---------- */
  const ICON = { fix: '!', refresh: '↻', review: '★', cue: '❏', mixed: '⇄', new: '→', retest: '✓' };
  const LABEL = () => ({ fix: __t('Improve', 'වැඩිදියුණු කරන්න', "மேம்படுத்துக"), refresh: __t('Refresh', 'නැවත මතක් කරන්න', "மீள நினைவூட்டுக"), review: __t('Review', 'පුනරීක්ෂණය', "மீட்டல்"), cue: __t('Revise', 'පුනරීක්ෂණය', "மீட்டுக"), mixed: __t('Mix', 'මිශ්‍ර', "கலப்பு"), new: __t('Next', 'ඊළඟ', "அடுத்தது"), retest: __t('Retest', 'නැවත පරීක්ෂා', "மீள்பரீட்சை") });
  function tipsHTML(list) {
    const L = LABEL();
    return `<div class="coach">${list.map(t => `<a class="tip k-${t.kind}" href="${t.href}"><span class="ti" aria-hidden="true">${ICON[t.kind]}</span>
      <span class="tt"><b>${esc(t.title)}</b><small>${esc(t.why)}</small></span><span class="go"><span class="gl">${L[t.kind]} </span>→</span></a>`).join('')}</div>`;
  }
  function planHTML() {
    const d = plan(), names = [__t('Today', 'අද', "இன்று"), __t('Tomorrow', 'හෙට', "நாளை"), __t('Day 3', '3 වන දිනය', "3 ஆம் நாள்")];
    return `<div class="plan">${d.map((day, i) => `<div class="pday"><div class="row sb"><b>${names[i]}</b><span class="chip">${__t(`about ${day.mins} min`, `මිනිත්තු ${day.mins} ක් පමණ`, `ஏறத்தாழ ${day.mins} நிமிடம்`)}</span></div>
      ${day.items.length ? `<ol>${day.items.map(t => `<li><a href="${t.href}"><span class="pk k-${t.kind}">${ICON[t.kind]}</span><span><b>${esc(t.title)}</b><small>${esc(t.why)}</small></span></a></li>`).join('')}</ol>` : `<p class="sub">${__t('Rest day, or revise any cue cards.', 'විවේක දිනයකි, නැතහොත් ඕනෑම ඉඟි කාඩ්පතක් පුනරීක්ෂණය කරන්න.', "ஓய்வு நாள், அல்லது ஏதேனும் நினைவூட்டல் அட்டைகளை மீட்டுக.")}</p>`}</div>`).join('')}</div>
      <p class="sub">${__t('Made on this device from your answers. The coach estimates how well you know each section (knowledge tracing) and how much you may have forgotten since you last practised. Your teacher knows you best: show them this plan.', 'ඔබේ පිළිතුරු අනුව මෙම උපාංගයේම සාදන ලදී. එක් එක් කොටස ඔබ කොතරම් දන්නවාද යන්න සහ අවසන් වරට පුහුණු වූ දා සිට කොපමණ අමතක වී ඇත්දැයි උපදේශකයා ඇස්තමේන්තු කරයි. ඔබව හොඳින්ම දන්නේ ඔබේ ගුරුවරයායි: මෙම සැලැස්ම ඔවුන්ට පෙන්වන්න.', "உங்கள் விடைகளைக் கொண்டு இச்சாதனத்திலேயே தயாரிக்கப்பட்டது. ஒவ்வொரு பகுதியையும் நீங்கள் எவ்வளவு அறிவீர்கள் (அறிவுத் தடமறிதல்) என்பதையும், கடைசியாகப் பயிற்சி செய்ததிலிருந்து எவ்வளவு மறந்திருக்கலாம் என்பதையும் ஆலோசகர் மதிப்பிடுகிறது. உங்களை நன்கறிந்தவர் உங்கள் ஆசிரியரே: இத்திட்டத்தை அவருக்குக் காட்டுங்கள்.")}</p>`;
  }

  OL.coach = { model, tips, tipsHTML, plan, planHTML, insights, unitModel, cueDeck, studied };
})();
