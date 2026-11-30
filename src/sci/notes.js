/* Short note generator: the student picks chapters (or only their weak topics) and a style,
   and the app writes compact revision notes from the lessons. Notes can be printed or saved
   as PDF, copied, shared, and kept for later. Works for Maths and Science. */
(function () {
  const OL = window.OL, S = OL.sci, T = S.T, esc = S.esc;
  const $ = s => document.querySelector(s);
  const tri = (en, si, ta) => [en, si, ta];
  const strip = s => String(s || '').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
  const firstSentence = s => { const t = strip(s); const m = t.match(/^(.{20,180}?[.!?।])(\s|$)/); return m ? m[1] : t.slice(0, 180); };
  const G = () => String(window.GRADE || '10');

  /* the same shape for both subjects: [{ id, code, unit, title, key, points, terms, cards, mastery }] */
  function mathsSections() {
    return (OL.UG || []).flatMap(u => u.subs.map((s, i) => ({ subj: 'maths', id: `u${u.n}-${i + 1}`, unit: `${u.n}. ${strip(u.t)}`, un: u.n, code: `${u.n}.${i + 1}`, title: strip(s.t), key: strip(s.k), points: (s.b || []).map(strip), terms: [], cards: [], m: OL.mastery ? OL.mastery(`u${u.n}-${i + 1}`) : 0 })));
  }
  function sciSections(sj) {
    return S.secsOf(G(), sj || 'sci').map(s => ({ subj: sj || 'sci', id: s.id, unit: `${s.u.n}. ${T(s.u.t)}`, un: s.u.n, code: s.code, title: T(s.t), key: strip(T(s.k)), points: (s.p || []).map(x => strip(T(x))), terms: (s.w || []).map(w => [T(w[0]), T(w[1] || '')]), cards: (s.c || []).map(c => [strip(T(c[0])), strip(T(c[1]))]), m: S.mastery(s.id) }));
  }
  const STYLES = [['brief', tri('Key points', 'ප්‍රධාන කරුණු', 'முக்கிய குறிப்புகள்')], ['formula', tri('Formulas and rules only', 'සූත්‍ර සහ නීති පමණි', 'சூத்திரங்களும் விதிகளும் மட்டும்')], ['qa', tri('Question and answer', 'ප්‍රශ්න සහ පිළිතුරු', 'வினா விடை')], ['full', tri('Full summary', 'සම්පූර්ණ සාරාංශය', 'முழுச் சுருக்கம்')]];

  function make(secs, style) {
    const byU = {}; secs.forEach(s => (byU[s.unit] = byU[s.unit] || []).push(s));
    return Object.entries(byU).map(([u, ss]) => {
      const body = ss.map(s => {
        if (style === 'formula') return s.key ? `<li><b>${esc(s.code)} ${esc(s.title)}</b>: ${esc(s.key)}</li>` : '';
        if (style === 'qa') { const qa = s.cards.length ? s.cards : s.key ? [[`${s.title}?`, s.key]] : []; return qa.map(c => `<li><b>Q.</b> ${esc(c[0])}<br><b>A.</b> ${esc(c[1])}</li>`).join(''); }
        const pts = style === 'full' ? s.points : s.points.slice(0, 3).map(firstSentence);
        return `<li><b>${esc(s.code)} ${esc(s.title)}</b>${pts.length ? `<ul>${pts.map(p => `<li>${esc(p)}</li>`).join('')}</ul>` : ''}${s.key ? `<div class="nkey">★ ${esc(s.key)}</div>` : ''}${style === 'full' && s.terms.length ? `<div class="nterm">${s.terms.map(t => `<span><b>${esc(t[0])}</b>${t[1] ? ': ' + esc(t[1]) : ''}</span>`).join(' · ')}</div>` : ''}</li>`;
      }).join('');
      return body ? `<section class="nsec"><h3>${esc(u)}</h3><ul class="nlist">${body}</ul></section>` : '';
    }).join('');
  }

  function page(pg, arg) {
    const P = S.P();
    let subj = S.SUB[OL.get('ol-subj', 'maths')] ? OL.get('ol-subj', 'maths') : 'maths', style = 'brief', only = 'all';
    const draw = () => {
      const secs = subj === 'maths' ? mathsSections() : sciSections(subj);
      const units = [...new Map(secs.map(s => [s.un, s.unit])).entries()];
      const mine = (P.notes || []).filter(n => n.mine);
      pg.innerHTML = `<h1 class="title">${esc(__t('Short note generator', 'කෙටි සටහන් සාදනය', 'சுருக்கக் குறிப்பு உருவாக்கி'))}</h1>
        <p class="sub">${esc(__t('Choose what to revise and how. The notes are made from the app’s lessons and can be printed or saved as a PDF.', 'පුනරීක්ෂණය කළ යුතු දේ සහ ආකාරය තෝරන්න. සටහන් යෙදුමේ පාඩම්වලින් සාදා ඇති අතර මුද්‍රණය කිරීමට හෝ PDF ලෙස සුරැකීමට හැකිය.', 'எதை மீட்க வேண்டும், எப்படி என்பதைத் தெரிவுசெய்க. குறிப்புகள் செயலியின் பாடங்களிலிருந்து உருவாக்கப்படுகின்றன; அச்சிடலாம் அல்லது PDF ஆகச் சேமிக்கலாம்.'))}</p>
        <section class="card mt nform">
          <div class="seg nsubj"><button type="button" data-sj="maths" class="${subj === 'maths' ? 'on' : ''}">${esc(__t('Maths', 'ගණිතය', 'கணிதம்'))}</button>${Object.keys(S.SUB).map(k => `<button type="button" data-sj="${k}" class="${subj === k ? 'on' : ''}">${esc(T(S.SUB[k].t))}</button>`).join('')}</div>
          <div class="h3 mt">${esc(__t('Topics', 'මාතෘකා', 'தலைப்புகள்'))}</div>
          <div class="seg nonly"><button type="button" data-o="all" class="${only === 'all' ? 'on' : ''}">${esc(__t('Chapters I pick', 'මා තෝරන පරිච්ඡේද', 'நான் தெரிவுசெய்யும் அத்தியாயங்கள்'))}</button><button type="button" data-o="weak" class="${only === 'weak' ? 'on' : ''}">${esc(__t('Only my weak topics', 'මගේ දුර්වල මාතෘකා පමණි', 'என் பலவீனமான தலைப்புகள் மட்டும்'))}</button>${subj === 'sci' ? `<button type="button" data-o="mine" class="${only === 'mine' ? 'on' : ''}">${esc(__t('Sections I saved', 'මා සුරැකි කොටස්', 'நான் சேமித்த பகுதிகள்'))} (${(P.notes || []).filter(n => n.sec).length})</button>` : ''}</div>
          ${only === 'all' ? `<div class="nunits">${units.map(([n, u]) => `<label><input type="checkbox" value="${n}"> ${esc(u)}</label>`).join('')}</div><button type="button" class="btn sm ghost" id="nAll">${esc(__t('Select all', 'සියල්ල තෝරන්න', 'எல்லாம் தெரிவுசெய்க'))}</button>` : ''}
          <div class="h3 mt">${esc(__t('Style', 'ආකාරය', 'பாணி'))}</div>
          <div class="seg nstyle">${STYLES.map(([k, l]) => `<button type="button" data-st="${k}" class="${style === k ? 'on' : ''}">${esc(T(l))}</button>`).join('')}</div>
          <button type="button" class="btn pri mt" id="nGo">✨ ${esc(__t('Make my notes', 'මගේ සටහන් සාදන්න', 'என் குறிப்புகளை உருவாக்கு'))}</button></section>
        <div id="nOut"></div>`;
      pg.querySelectorAll('[data-sj]').forEach(b => b.onclick = () => { subj = b.dataset.sj; if (subj === 'maths' && only === 'mine') only = 'all'; draw(); });
      pg.querySelectorAll('[data-o]').forEach(b => b.onclick = () => { only = b.dataset.o; draw(); });
      pg.querySelectorAll('[data-st]').forEach(b => b.onclick = () => { style = b.dataset.st; pg.querySelectorAll('[data-st]').forEach(x => x.classList.toggle('on', x === b)); });
      const all = $('#nAll'); if (all) all.onclick = () => pg.querySelectorAll('.nunits input').forEach(i => i.checked = true);
      $('#nGo').onclick = () => {
        let pick;
        if (only === 'weak') pick = secs.filter(s => s.m > 0 && s.m < 3);
        else if (only === 'mine') { const ids = new Set((P.notes || []).filter(n => n.sec).map(n => n.sec)); pick = secs.filter(s => ids.has(s.id)); }
        else { const us = new Set([...pg.querySelectorAll('.nunits input:checked')].map(i => +i.value)); pick = secs.filter(s => us.has(s.un)); }
        if (!pick.length) { $('#nOut').innerHTML = `<p class="sub mt">${esc(only === 'weak' ? __t('No weak topics yet. Do some quizzes first, or pick chapters.', 'තවම දුර්වල මාතෘකා නැත. පළමුව ප්‍රශ්න කිහිපයක් කරන්න, නැතහොත් පරිච්ඡේද තෝරන්න.', 'இன்னும் பலவீனமான தலைப்புகள் இல்லை. முதலில் சில வினாக்களைச் செய்யுங்கள், அல்லது அத்தியாயங்களைத் தெரிவுசெய்க.') : __t('Pick at least one chapter.', 'අවම වශයෙන් එක් පරිච්ඡේදයක් තෝරන්න.', 'குறைந்தது ஓர் அத்தியாயத்தைத் தெரிவுசெய்க.'))}</p>`; return; }
        const title = `${subj !== 'maths' ? T(S.SUB[subj].t) : __t('Maths', 'ගණිතය', 'கணிதம்')} · ${__t(`Grade ${G()}`, `${G()} ශ්‍රේණිය`, `தரம் ${G()}`)} · ${T(STYLES.find(s => s[0] === style)[1])}`;
        const html = make(pick, style);
        $('#nOut').innerHTML = `<section class="card mt notes-sheet" id="nSheet"><div class="nhead"><b>EduLab OL</b> · ${esc(title)}<small>${new Date().toLocaleDateString()}</small></div>${html}</section>
          <div class="row mt noprint" style="gap:8px;flex-wrap:wrap"><button type="button" class="btn pri" id="nPrint">🖨 ${esc(__t('Print or save as PDF', 'මුද්‍රණය හෝ PDF ලෙස සුරකින්න', 'அச்சிடு அல்லது PDF ஆகச் சேமி'))}</button><button type="button" class="btn" id="nCopy">${esc(__t('Copy text', 'පෙළ පිටපත් කරන්න', 'உரையை நகலெடு'))}</button>${navigator.share ? `<button type="button" class="btn" id="nShare">${esc(__t('Share', 'බෙදාගන්න', 'பகிர்'))}</button>` : ''}</div>`;
        $('#nPrint').onclick = () => { document.body.classList.add('print-notes'); window.print(); setTimeout(() => document.body.classList.remove('print-notes'), 500); };
        const txt = () => $('#nSheet').innerText;
        $('#nCopy').onclick = () => { navigator.clipboard && navigator.clipboard.writeText(txt()).then(() => S.toast(__t('Copied', 'පිටපත් කළා', 'நகலெடுக்கப்பட்டது'))); };
        const sh = $('#nShare'); if (sh) sh.onclick = () => navigator.share({ title: 'EduLab OL – ' + title, text: txt() }).catch(() => {});
        $('#nOut').scrollIntoView({ behavior: 'smooth', block: 'start' });
      };
    };
    draw();
    if (arg && S.byId[arg]) { subj = S.byId[arg].u.subj; only = 'mine'; draw(); }
    document.title = `${__t('Short notes', 'කෙටි සටහන්', 'சுருக்கக் குறிப்புகள்')} – EduLab OL`;
  }
  function addSection(id) {
    const P = S.P(); P.notes = (P.notes || []).filter(n => n.sec !== id); P.notes.push({ t: Date.now(), sec: id }); S.save();
  }
  S.notes = { page, addSection, make, sciSections, mathsSections };
})();
