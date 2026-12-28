/* Student login: profiles on this device, each with its own progress, details and an optional PIN.
   Nothing leaves the device. The PIN keeps brothers and sisters out of each other's progress;
   it is not a password for an online account. */
var OL = window.OL || {};
(function () {
  const USERS = 'ol-users', CUR = 'ol-user';
  const COLORS = ['#2F67CF', '#0F5E6B', '#1C9461', '#7A4FD8', '#C2416B', '#8A5A2B', '#D07A12'];
  const DISTRICTS = ['Ampara', 'Anuradhapura', 'Badulla', 'Batticaloa', 'Colombo', 'Galle', 'Gampaha', 'Hambantota', 'Jaffna', 'Kalutara', 'Kandy', 'Kegalle', 'Kilinochchi', 'Kurunegala', 'Mannar', 'Matale', 'Matara', 'Monaragala', 'Mullaitivu', 'Nuwara Eliya', 'Polonnaruwa', 'Puttalam', 'Ratnapura', 'Trincomalee', 'Vavuniya'];
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  const list = () => { try { const a = JSON.parse(localStorage.getItem(USERS) || '[]'); return Array.isArray(a) ? a : []; } catch (e) { return []; } };
  const saveList = a => OL.set(USERS, JSON.stringify(a));
  const cur = () => list().find(u => u.id === OL.get(CUR, '')) || null;
  const initials = n => (String(n || '?').trim().split(/\s+/).map(w => [...w][0] || '').join('').slice(0, 2) || '?').toUpperCase();
  const avatar = (u, big) => `<span class="av${big ? ' big' : ''}" style="background:${u.color}">${esc(initials(u.name))}</span>`;
  const gradeName = g => __t(`Grade ${g}`, `${g} ශ්‍රේණිය`, `தரம் ${g}`);

  async function hash(pin, salt) {
    const text = `${salt}:${pin}:edulab`;
    try {
      const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
      return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('');
    } catch (e) {                      // very old WebView: simple fallback
      let h = 2166136261; for (const c of text) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return 'f' + (h >>> 0).toString(16);
    }
  }

  /* full-screen layer, reusing the onboarding layout */
  function layer(cls) {
    const el = document.createElement('div');
    el.className = `onb prof ${cls || ''}`;
    if (/^form/.test(cls)) document.querySelectorAll('.onb.prof').forEach(x => { if (x.close) x.close(); else x.remove(); }); el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true');
    document.body.appendChild(el); document.body.style.overflow = 'hidden';
    el.close = () => { el.remove(); document.body.style.overflow = ''; };
    return el;
  }

  /* the picture beside (computer) or above (phone) the login: islands, logo and one line about the app */
  const side = () => `<aside class="lg-side">${OL.lagoon.scene()}<div class="lg-hi">${OL.lagoon.mark()}<p>${__t('Maths and Science for the GCE O/L, Grades 10 and 11', 'අ.පො.ස. සාමාන්‍ය පෙළ ගණිතය සහ විද්‍යාව, 10 සහ 11 ශ්‍රේණි', 'க.பொ.த. சாதாரண தர கணிதமும் விஞ்ஞானமும், தரம் 10, 11')}</p></div></aside>`;

  function enter(u) {
    OL.set(CUR, u.id);
    const g = u.grade === '11' ? '11' : '10';
    OL.set('ol-grade', g);
    if (u.lang) OL.set('ol-lang', u.lang);
    location.hash = '#home'; location.reload();
  }

  /* ---------- login: choose who is studying ---------- */
  function login() {
    const el = layer('login'), users = list();
    el.setAttribute('aria-label', __t('Log in', 'පිවිසෙන්න', 'உள்நுழைக'));
    el.innerHTML = side() + `<div class="obody"><div class="lhead"><h1>${users.length ? __t('Who is studying today?', 'අද ඉගෙන ගන්නේ කවුද?', 'இன்று படிப்பவர் யார்?') : __t('Sign in to keep your progress safe', 'ඔබේ ප්‍රගතිය ආරක්ෂිතව තබා ගැනීමට පිවිසෙන්න', 'உங்கள் முன்னேற்றத்தைப் பாதுகாக்க உள்நுழைக')}</h1></div>
      <div class="abox" id="aBox"></div>
      <div class="ulist">${users.map(u => `<button type="button" class="ubtn" data-u="${u.id}">${avatar(u)}<span><b>${esc(u.name)}</b><small>${gradeName(u.grade)}${u.school ? ' · ' + esc(u.school) : ''}</small></span>${u.pin ? `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-label="PIN"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>` : ''}</button>`).join('')}
        <button type="button" class="ubtn add" id="uAdd"><span class="av plus">+</span><span><b>${__t('Add a student', 'සිසුවෙකු එක් කරන්න', 'மாணவரைச் சேர்க்க')}</b><small>${__t('Each student has their own progress', 'සෑම සිසුවෙකුටම තමන්ගේම ප්‍රගතියක්', 'ஒவ்வொரு மாணவருக்கும் தனி முன்னேற்றம்')}</small></span></button></div>
      <p class="note">${OL.account && OL.account.cloudOn() ? __t('Students who log in with an account have their progress saved online and can open it on any phone or computer. Other profiles stay only on this device.', 'ගිණුමකින් පිවිසෙන සිසුන්ගේ ප්‍රගතිය මාර්ගගතව සුරැකෙන අතර ඕනෑම දුරකථනයක හෝ පරිගණකයක විවෘත කළ හැක. අනෙක් පැතිකඩ මෙම උපාංගයේ පමණක් පවතී.', 'கணக்குடன் உள்நுழையும் மாணவர்களின் முன்னேற்றம் இணையத்தில் சேமிக்கப்பட்டு எந்தத் தொலைபேசியிலும் கணினியிலும் திறக்கலாம். ஏனைய சுயவிவரங்கள் இந்தச் சாதனத்தில் மாத்திரமே இருக்கும்.') : __t('Profiles and progress are saved only on this device.', 'පැතිකඩ සහ ප්‍රගතිය සුරැකෙන්නේ මෙම උපාංගයේ පමණි.', 'சுயவிவரங்களும் முன்னேற்றமும் இந்தச் சாதனத்தில் மாத்திரமே சேமிக்கப்படும்.')}</p></div>`;
    el.querySelectorAll('[data-u]').forEach(b => b.onclick = () => {
      const u = list().find(x => x.id === b.dataset.u);
      if (u.pin) pinPad(u, () => enter(u)); else enter(u);
    });
    el.querySelector('#uAdd').onclick = () => { el.close(); form(null, { back: login }); };
    const ab = el.querySelector('#aBox');
    if (OL.account && OL.account.buttons(ab, (acct, x) => OL.account.onAccount(acct, x)))
      ab.insertAdjacentHTML('beforeend', `<div class="or"><span>${__t('or choose a student on this device', 'නැතහොත් මෙම උපාංගයේ සිසුවෙකු තෝරන්න', 'அல்லது இந்தச் சாதனத்திலுள்ள மாணவரைத் தெரிவுசெய்க')}</span></div>`);
    const f = el.querySelector('.ubtn'); if (f) f.focus();
  }

  /* ---------- PIN pad ---------- */
  function pinPad(u, ok) {
    const el = layer('pin'); let v = '', tries = 0;
    el.innerHTML = side() + `<div class="obody"><div class="lhead">${avatar(u, true)}<h1>${esc(u.name)}</h1><p class="sub" id="pMsg">${__t('Enter your 4-digit PIN', 'ඔබේ ඉලක්කම් 4 PIN අංකය ඇතුළත් කරන්න', 'உங்கள் 4 இலக்க PIN ஐ உள்ளிடுக')}</p></div>
      <div class="dots" aria-hidden="true">${'<i></i>'.repeat(4)}</div>
      <div class="pad">${[1, 2, 3, 4, 5, 6, 7, 8, 9, '', 0, '⌫'].map(k => k === '' ? '<span></span>' : `<button type="button" data-k="${k}" aria-label="${k === '⌫' ? __t('Delete', 'මකන්න', 'அழிக்க') : k}">${k}</button>`).join('')}</div>
      <div class="row" style="justify-content:center;gap:10px;margin-top:14px"><button type="button" class="btn ghost" id="pBack">${__t('Back', 'ආපසු', 'பின்செல்க')}</button><button type="button" class="btn ghost" id="pForgot">${__t('Forgot PIN?', 'PIN අමතකද?', 'PIN மறந்துவிட்டதா?')}</button></div></div>`;
    const dots = el.querySelectorAll('.dots i'), msg = el.querySelector('#pMsg');
    const draw = () => dots.forEach((d, i) => d.classList.toggle('on', i < v.length));
    const key = async k => {
      if (k === '⌫') v = v.slice(0, -1); else if (v.length < 4) v += k;
      draw();
      if (v.length === 4) {
        if (await hash(v, u.id) === u.pin) { el.close(); ok(); return; }
        tries++; v = ''; el.querySelector('.dots').classList.add('shake'); setTimeout(() => { el.querySelector('.dots').classList.remove('shake'); draw(); }, 420);
        msg.textContent = __t('Wrong PIN. Try again.', 'වැරදි PIN අංකයකි. නැවත උත්සාහ කරන්න.', 'தவறான PIN. மீண்டும் முயல்க.');
      }
    };
    el.querySelectorAll('[data-k]').forEach(b => b.onclick = () => key(b.dataset.k));
    el.addEventListener('keydown', e => { if (/^\d$/.test(e.key)) key(e.key); if (e.key === 'Backspace') key('⌫'); if (e.key === 'Escape') el.close(); });
    el.tabIndex = -1; el.focus();
    el.querySelector('#pBack').onclick = () => el.close();
    el.querySelector('#pForgot').onclick = () => {
      const name = prompt(__t(`To remove the PIN, type the student's name exactly (${u.name.length} letters). Progress is kept.`, `PIN අංකය ඉවත් කිරීමට සිසුවාගේ නම නිවැරදිව ටයිප් කරන්න. ප්‍රගතිය ඉතිරි වේ.`, `PIN ஐ நீக்க மாணவரின் பெயரைச் சரியாகத் தட்டச்சு செய்க. முன்னேற்றம் பேணப்படும்.`));
      if (name && name.trim().toLowerCase() === u.name.trim().toLowerCase()) { update(u.id, { pin: '' }); el.close(); ok(); }
    };
  }

  function update(id, patch) { const a = list(); const i = a.findIndex(u => u.id === id); if (i >= 0) { Object.assign(a[i], patch); saveList(a); return a[i]; } return null; }

  /* ---------- student details (create or edit) ---------- */
  function form(u, opts = {}) {
    const isNew = !u, first = !list().length;
    const g0 = u ? u.grade : (OL.get('ol-grade', '10') === '11' ? '11' : '10');
    const d = u || { name: (opts.prefill && opts.prefill.name) || '', grade: g0, examYear: OL.terms.defaultExamYear(g0), school: '', cls: '', district: '', lang: OL.get('ol-lang', 'en'), color: COLORS[list().length % COLORS.length], pin: '' };
    const years = [0, 1, 2, 3].map(k => OL.terms.defaultExamYear('11') + k - 1);
    const el = layer("form" + (first && isNew ? " first" : ""));
    const T = (en, si, ta) => __t(en, si, ta);
    el.innerHTML = side() + `<div class="obody"><div class="lhead"><h1>${isNew ? (first ? T('Create your student profile', 'ඔබේ සිසු පැතිකඩ සාදන්න', 'உங்கள் மாணவர் சுயவிவரத்தை உருவாக்குக') : T('Add a student', 'සිසුවෙකු එක් කරන්න', 'மாணவரைச் சேர்க்க')) : T('My details', 'මගේ විස්තර', 'எனது விவரங்கள்')}</h1>
        <p class="sub">${first && isNew ? T('Your progress so far will be kept in this profile. Only your name is needed; the rest helps plan your study year.', 'මෙතෙක් ඔබේ ප්‍රගතිය මෙම පැතිකඩේ ඉතිරි වේ. අවශ්‍ය වන්නේ ඔබේ නම පමණි; ඉතිරි විස්තර ඔබේ අධ්‍යයන වර්ෂය සැලසුම් කිරීමට උපකාරී වේ.', 'இதுவரையான உங்கள் முன்னேற்றம் இந்தச் சுயவிவரத்தில் பேணப்படும். உங்கள் பெயர் மாத்திரமே தேவை; ஏனையவை கற்றல் ஆண்டைத் திட்டமிட உதவும்.') : T('Only the name is needed. Everything is saved only on this device.', 'අවශ්‍ය වන්නේ නම පමණි. සියල්ල සුරැකෙන්නේ මෙම උපාංගයේ පමණි.', 'பெயர் மாத்திரமே தேவை. அனைத்தும் இந்தச் சாதனத்தில் மாத்திரமே சேமிக்கப்படும்.')}</p></div>
      <form class="pform" novalidate>
        <label>${T('Name', 'නම', 'பெயர்')} *<input name="name" required maxlength="40" autocomplete="given-name" value="${esc(d.name)}"></label>
        <div class="two"><label>${T('Grade', 'ශ්‍රේණිය', 'தரம்')}<select name="grade">${['10', '11'].map(g => `<option value="${g}"${d.grade === g ? ' selected' : ''}>${gradeName(g)}</option>`).join('')}</select></label>
          <label>${T('Study language', 'අධ්‍යයන මාධ්‍යය', 'கற்கை மொழி')}<select name="lang">${[['en', 'English'], ['si', 'සිංහල'], ['ta', 'தமிழ்']].map(([v, n]) => `<option value="${v}"${d.lang === v ? ' selected' : ''}>${n}</option>`).join('')}</select></label></div>
        <div class="lab">${T('Colour', 'වර්ණය', 'நிறம்')}</div><div class="swrow">${COLORS.map(c => `<button type="button" class="sw2${c === d.color ? ' on' : ''}" data-c="${c}" style="background:${c}" aria-label="${c}"></button>`).join('')}</div>
        <details class="moref"${isNew ? '' : ' open'}><summary>${T('More details (optional)', 'තවත් විස්තර (අත්‍යවශ්‍ය නොවේ)', 'மேலும் விவரங்கள் (விருப்பத்தேர்வு)')}</summary><div class="pform">
          <label>${T('O/L exam year', 'සා/පෙළ විභාග වර්ෂය', 'சா/த பரீட்சை ஆண்டு')}<select name="examYear">${years.map(y => `<option${+d.examYear === y ? ' selected' : ''}>${y}</option>`).join('')}</select></label>
        <label>${T('School', 'පාසල', 'பாடசாலை')}<input name="school" maxlength="60" value="${esc(d.school)}"></label>
        <div class="two"><label>${T('Class', 'පන්තිය', 'வகுப்பு')}<input name="cls" maxlength="10" placeholder="${T('e.g. 10-A', 'උදා: 10-A', 'உ-ம்: 10-A')}" value="${esc(d.cls)}"></label>
          <label>${T('District', 'දිස්ත්‍රික්කය', 'மாவட்டம்')}<select name="district"><option value="">–</option>${DISTRICTS.map(x => `<option${d.district === x ? ' selected' : ''}>${x}</option>`).join('')}</select></label></div>
        <fieldset><legend>${T('PIN (optional)', 'PIN අංකය (අත්‍යවශ්‍ය නොවේ)', 'PIN (விருப்பத்தேர்வு)')}</legend>
          <p class="note" style="margin:0 0 8px">${T('A 4-digit PIN stops others on this phone opening your profile.', 'ඉලක්කම් 4 ක PIN අංකයක් මෙම දුරකථනයේ අනෙක් අයට ඔබේ පැතිකඩ විවෘත කිරීම වළක්වයි.', '4 இலக்க PIN இந்தத் தொலைபேசியிலுள்ள மற்றவர்கள் உங்கள் சுயவிவரத்தைத் திறப்பதைத் தடுக்கும்.')}</p>
          ${u && u.pin ? `<label class="chk"><input type="checkbox" name="clearPin"> ${T('Remove my PIN', 'මගේ PIN අංකය ඉවත් කරන්න', 'எனது PIN ஐ நீக்குக')}</label>` : ''}
          <div class="two"><label>${u && u.pin ? T('New PIN', 'නව PIN', 'புதிய PIN') : 'PIN'}<input name="pin" inputmode="numeric" pattern="\\d{4}" maxlength="4" autocomplete="new-password" type="password"></label>
          <label>${T('Repeat PIN', 'PIN නැවත', 'PIN மீண்டும்')}<input name="pin2" inputmode="numeric" maxlength="4" autocomplete="new-password" type="password"></label></div></fieldset>
        </div></details>
        ${u && u.acct ? `<div class="acctrow"><span>${u.acct.p === 'apple' ? 'Apple' : u.acct.p === 'email' ? T('Email', 'ඊමේල්', 'மின்னஞ்சல்') : 'Google'}${u.acct.email ? ' · ' + esc(u.acct.email) : ''}</span><button type="button" class="btn sm ghost" id="fUnlink">${T('Disconnect', 'විසන්ධි කරන්න', 'துண்டிக்க')}</button></div>
          <p class="note" style="margin:-4px 0 0;text-align:left">${OL.account && OL.account.cloudOn() ? T(u.acct.p === 'email' ? 'Disconnecting deletes your email account and the copy of your progress saved in it. The progress on this device stays.' : 'Disconnecting also deletes the copy of your progress saved in your account. The progress on this device stays.', 'විසන්ධි කිරීමෙන් ඔබේ ගිණුමේ සුරැකි ප්‍රගතියේ පිටපත ද මැකේ. මෙම උපාංගයේ ප්‍රගතිය ඉතිරි වේ.', 'துண்டிப்பது உங்கள் கணக்கில் சேமித்த முன்னேற்றப் பிரதியையும் நீக்கும். இந்தச் சாதனத்திலுள்ள முன்னேற்றம் பேணப்படும்.') : ''}</p>` : ''}
        <p class="err" id="fErr" role="alert"></p>
        <div class="row" style="gap:10px;flex-wrap:wrap">${opts.back || !first ? `<button type="button" class="btn" id="fBack">${T('Cancel', 'අවලංගු කරන්න', 'ரத்துசெய்க')}</button>` : ''}<button class="btn pri" type="submit">${isNew ? T('Save and start', 'සුරකින්න සහ අරඹන්න', 'சேமித்துத் தொடங்குக') : T('Save', 'සුරකින්න', 'சேமிக்க')}</button></div>
        ${isNew && first ? `<button type="button" class="btn ghost" id="fSkip">${T('Study without a profile', 'පැතිකඩක් නැතිව ඉගෙන ගන්න', 'சுயவிவரம் இல்லாமல் படிக்க')}</button>` : ''}
        ${u ? `<div class="danger"><button type="button" class="btn ghost" id="fDel">${T('Delete this profile and its progress', 'මෙම පැතිකඩ සහ එහි ප්‍රගතිය මකන්න', 'இந்தச் சுயவிவரத்தையும் அதன் முன்னேற்றத்தையும் நீக்குக')}</button></div>` : ''}
      </form></div>`;
    const fm = el.querySelector('form');
    let color = d.color;
    el.querySelectorAll('[data-c]').forEach(b => b.onclick = () => { color = b.dataset.c; el.querySelectorAll('[data-c]').forEach(x => x.classList.toggle('on', x === b)); });
    fm.grade.onchange = () => { fm.examYear.value = OL.terms.defaultExamYear(fm.grade.value); };
    const sk = el.querySelector('#fSkip'); if (sk) sk.onclick = () => { OL.set('ol-noprof', '1'); el.close(); };   // progress is still saved on this device
    const bk = el.querySelector('#fBack'); if (bk) bk.onclick = () => { el.close(); if (opts.back) opts.back(); };
    fm.onsubmit = async e => {
      e.preventDefault();
      const err = el.querySelector('#fErr'), name = fm.name.value.trim();
      if (!name) { err.textContent = T('Please enter a name.', 'කරුණාකර නමක් ඇතුළත් කරන්න.', 'தயவுசெய்து ஒரு பெயரை உள்ளிடுக.'); fm.name.focus(); return; }
      const p1 = fm.pin.value, p2 = fm.pin2.value;
      if (p1 || p2) {
        if (!/^\d{4}$/.test(p1)) { err.textContent = T('The PIN must be 4 digits.', 'PIN අංකය ඉලක්කම් 4 ක් විය යුතුය.', 'PIN 4 இலக்கங்களாக இருக்க வேண்டும்.'); fm.pin.focus(); return; }
        if (p1 !== p2) { err.textContent = T('The two PINs are different.', 'PIN අංක දෙක වෙනස් ය.', 'இரண்டு PIN களும் வேறுபடுகின்றன.'); fm.pin2.focus(); return; }
      }
      const a = list();
      const id = u ? u.id : 'p' + Date.now().toString(36);
      const rec = Object.assign({}, d, {
        id, name, grade: fm.grade.value, examYear: +fm.examYear.value, school: fm.school.value.trim(), cls: fm.cls.value.trim(),
        district: fm.district.value, lang: fm.lang.value, color,
        k: u ? u.k : (a.length ? '@' + id : ''),    // the first profile keeps the progress already on this device
        created: u ? u.created : new Date().toISOString(),
        acct: u ? u.acct : (opts.acct || undefined)
      });
      if (p1) rec.pin = await hash(p1, id); else if (fm.clearPin && fm.clearPin.checked) rec.pin = '';
      if (u) a[a.findIndex(x => x.id === id)] = rec; else a.push(rec);
      saveList(a);
      if (!u && OL.account) OL.account.adoptPending(rec);
      // a new student, or a change of grade or language, starts the app again for that student
      if (!u || (u.id === OL.get(CUR, '') && (rec.grade !== (window.GRADE || '10') || rec.lang !== OL.get('ol-lang', 'en')))) { el.close(); enter(rec); return; }
      el.close(); if (opts.done) opts.done(rec);
    };
    const ul = el.querySelector('#fUnlink');
    if (ul) ul.onclick = async () => {
      if (!confirm(T('Disconnect this account from the profile?', 'මෙම ගිණුම පැතිකඩෙන් විසන්ධි කරන්නද?', 'இந்தக் கணக்கைச் சுயவிவரத்திலிருந்து துண்டிக்கவா?'))) return;
      ul.disabled = true; try { await OL.account.deleteCloud(u); } catch (e) { /* offline: the backup stays until next time */ }
      const a = list(), i = a.findIndex(x => x.id === u.id); if (i >= 0) { delete a[i].acct; saveList(a); }
      el.close(); if (opts.done) opts.done(); };
    const del = el.querySelector('#fDel');
    if (del) del.onclick = () => {
      if (!del.dataset.sure) { del.dataset.sure = 1; del.textContent = T('Tap again to delete for ever', 'සදහටම මැකීමට නැවත ඔබන්න', 'நிரந்தரமாக நீக்க மீண்டும் தட்டுக'); return; }
      if (u.acct && OL.account) OL.account.deleteCloud(u).catch(() => {});
      ['g10maths-v2', 'g11maths-v1', 'ol-tt', 'ol-papers', 'ol-paper', 'ol-cloud'].forEach(k => { try { localStorage.removeItem(k + u.k); } catch (e) { /* ignore */ } });
      if (!u.k) ['g10maths-v2', 'g11maths-v1'].forEach(k => { try { localStorage.removeItem(k); } catch (e) { /* ignore */ } });
      saveList(list().filter(x => x.id !== u.id));
      if (u.id === OL.get(CUR, '')) OL.set(CUR, '');
      el.close(); location.reload();
    };
    setTimeout(() => fm.name.focus(), 50);
  }

  /* a student whose details come from their account backup on another device */
  function addFromCloud(pr, acct) {
    const a = list(), id = 'p' + Date.now().toString(36);
    const rec = Object.assign({ name: 'Student', grade: '10', examYear: OL.terms.defaultExamYear('10'), school: '', cls: '', district: '', lang: 'en', color: COLORS[a.length % COLORS.length], pin: '' }, pr, { id, acct, k: a.length ? '@' + id : '', created: new Date().toISOString() });
    a.push(rec); saveList(a); return rec;
  }
  function signOut() { OL.set(CUR, ''); location.hash = '#home'; location.reload(); }
  function setGrade(g) {
    const u = cur();
    if (u) update(u.id, { grade: g, examYear: u.grade === g ? u.examYear : OL.terms.defaultExamYear(g) });
    OL.set('ol-grade', g); location.hash = '#home'; location.reload();
  }

  OL.profile = {
    list, cur, avatar, esc, gradeName, form, login, signOut, setGrade, update, addFromCloud, enterUser: enter,
    needsLogin: () => list().length > 0 && !cur(),
    needsProfile: () => !list().length && OL.get('ol-noprof', '') !== '1',
    edit: done => { const u = cur(); if (u) form(u, { done }); }
  };
})();
