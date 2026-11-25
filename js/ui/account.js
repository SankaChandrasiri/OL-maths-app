/* Sign in with Google or Apple, and (optionally) back up each student's progress to their account.
   - Android and iOS apps use the native sign-in sheets (Capacitor plugin @capgo/capacitor-social-login).
   - The website uses Google Identity Services and Sign in with Apple JS.
   - Backup uses Firebase Authentication and Cloud Firestore through their REST APIs (no SDK to download).
   Everything is switched off until auth-config.js has the IDs. */
var OL = window.OL || {};
(function () {
  const C = () => window.EDULAB_AUTH || {};
  const native = () => !!(window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform());
  const platform = () => (window.Capacitor && window.Capacitor.getPlatform ? window.Capacitor.getPlatform() : 'web');
  const SL = () => native() && window.Capacitor.Plugins ? window.Capacitor.Plugins.SocialLogin : null;
  const googleOn = () => { const g = C().google || {}; return native() ? !!(SL() && g.webClientId && (platform() !== 'ios' || g.iOSClientId)) : !!g.webClientId; };
  const appleOn = () => { const a = C().apple || {}; return native() ? platform() === 'ios' && !!a.ios && !!SL() : !!(a.clientId && a.redirectUrl); };
  const cloudOn = () => { const f = C().firebase || {}; return !!(f.apiKey && f.projectId); };
  const UKx = () => window.UK || '';

  /* ---------- small helpers ---------- */
  const b64 = s => { s = s.replace(/-/g, '+').replace(/_/g, '/'); while (s.length % 4) s += '='; return decodeURIComponent([...atob(s)].map(c => '%' + c.charCodeAt(0).toString(16).padStart(2, '0')).join('')); };
  const jwt = t => { try { return JSON.parse(b64(String(t).split('.')[1])); } catch (e) { return {}; } };
  const rand = () => [...crypto.getRandomValues(new Uint8Array(16))].map(b => b.toString(16).padStart(2, '0')).join('');
  const sha = async s => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)))].map(x => x.toString(16).padStart(2, '0')).join('');
  const load = src => new Promise((ok, no) => {
    if (document.querySelector(`script[src="${src}"]`)) return ok();
    const s = document.createElement('script'); s.src = src; s.async = true; s.onload = ok; s.onerror = () => no(new Error('offline')); document.head.appendChild(s);
  });

  /* ---------- sign in: returns { p, sub, email, name, picture, idToken, rawNonce } ---------- */
  let nativeReady = false;
  async function initNative() {
    if (nativeReady) return;
    const g = C().google || {}, opt = {};
    if (g.webClientId) opt.google = { webClientId: g.webClientId, iOSClientId: g.iOSClientId || undefined, iOSServerClientId: g.webClientId, mode: 'online' };
    if (platform() === 'ios') opt.apple = { clientId: (C().apple || {}).clientId || 'lk.olapp.maths' };
    await SL().initialize(opt); nativeReady = true;
  }
  async function nativeSignIn(p) {
    await initNative();
    if (p === 'google') {
      const r = await SL().login({ provider: 'google', options: { scopes: ['email', 'profile'] } });
      const x = r.result || {}, pr = x.profile || {}, c = jwt(x.idToken);
      return { p, sub: pr.id || c.sub, email: pr.email || c.email || '', name: pr.name || c.name || '', picture: pr.imageUrl || c.picture || '', idToken: x.idToken };
    }
    const raw = rand();
    const r = await SL().login({ provider: 'apple', options: { scopes: ['email', 'name'], nonce: await sha(raw) } });
    const x = r.result || {}, pr = x.profile || {}, c = jwt(x.idToken);
    return { p, sub: pr.user || c.sub, email: pr.email || c.email || '', name: [pr.givenName, pr.familyName].filter(Boolean).join(' '), picture: '', idToken: x.idToken, rawNonce: raw };
  }
  /* website: Google draws its own button; this resolves when the student finishes signing in */
  function googleButton(host, done, fail) {
    load('https://accounts.google.com/gsi/client').then(() => {
      google.accounts.id.initialize({
        client_id: C().google.webClientId, ux_mode: 'popup', auto_select: false,
        callback: r => { const c = jwt(r.credential); done({ p: 'google', sub: c.sub, email: c.email || '', name: c.name || '', picture: c.picture || '', idToken: r.credential }); }
      });
      google.accounts.id.renderButton(host, { theme: 'outline', size: 'large', shape: 'pill', text: 'continue_with', width: Math.min(400, host.offsetWidth || 320), locale: window.LANG === 'si' ? 'si' : window.LANG === 'ta' ? 'ta' : 'en' });
    }).catch(fail);
  }
  async function webApple() {
    const a = C().apple;
    await load('https://appleid.cdn-apple.com/appleauth/static/jsapi/appleid/1/en_US/appleid.auth.js');
    const raw = rand();
    AppleID.auth.init({ clientId: a.clientId, scope: 'name email', redirectURI: a.redirectUrl, usePopup: true, nonce: await sha(raw) });
    const r = await AppleID.auth.signIn(), c = jwt(r.authorization.id_token), n = (r.user && r.user.name) || {};
    return { p: 'apple', sub: c.sub, email: c.email || '', name: [n.firstName, n.lastName].filter(Boolean).join(' '), picture: '', idToken: r.authorization.id_token, rawNonce: raw };
  }
  const signIn = p => native() ? nativeSignIn(p) : p === 'apple' ? webApple() : Promise.reject(new Error('use the Google button'));

  /* ---------- Firebase session (REST) ---------- */
  const CK = k => 'ol-cloud' + (k === undefined ? UKx() : k);
  const cGet = k => { try { return JSON.parse(OL.get(CK(k), 'null')); } catch (e) { return null; } };
  const cSet = (v, k) => OL.set(CK(k), v ? JSON.stringify(v) : '');
  async function fbSignIn(acct) {
    const f = C().firebase;
    const body = { postBody: `id_token=${acct.idToken}&providerId=${acct.p === 'apple' ? 'apple.com' : 'google.com'}${acct.rawNonce ? '&nonce=' + acct.rawNonce : ''}`, requestUri: location.origin.startsWith('http') ? location.origin : 'http://localhost', returnIdpCredential: true, returnSecureToken: true };
    const r = await fetch(`https://identitytoolkit.googleapis.com/v1/accounts:signInWithIdp?key=${f.apiKey}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    const j = await r.json(); if (!r.ok) throw new Error((j.error && j.error.message) || 'sign-in failed');
    return { uid: j.localId, id: j.idToken, refresh: j.refreshToken, exp: Date.now() + (+j.expiresIn - 60) * 1000 };
  }
  async function token() {
    const s = cGet(); if (!s) return null;
    if (s.exp > Date.now()) return s;
    const r = await fetch(`https://securetoken.googleapis.com/v1/token?key=${C().firebase.apiKey}`, { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: `grant_type=refresh_token&refresh_token=${encodeURIComponent(s.refresh)}` });
    const j = await r.json(); if (!r.ok) { if (r.status === 400) cSet(null); throw new Error('token'); }
    const n = { uid: j.user_id, id: j.id_token, refresh: j.refresh_token, exp: Date.now() + (+j.expires_in - 60) * 1000 }; cSet(n); return n;
  }
  const docUrl = uid => `https://firestore.googleapis.com/v1/projects/${C().firebase.projectId}/databases/(default)/documents/students/${uid}`;

  /* what is backed up: the student's details and every saved progress record */
  const KEYS = ['g10maths-v2', 'g11maths-v1', 'ol-tt', 'ol-papers'];
  function snapshot(u, k) {
    const d = {}; KEYS.forEach(x => { const v = OL.get(x + k, null); if (v) d[x] = v; });
    const pr = {}; ['name', 'grade', 'examYear', 'school', 'cls', 'district', 'lang', 'color'].forEach(x => { pr[x] = u[x]; });
    return { profile: pr, data: d };
  }
  async function pull(sess) {
    const r = await fetch(docUrl(sess.uid), { headers: { Authorization: 'Bearer ' + sess.id } });
    if (r.status === 404) return null;
    const j = await r.json(); if (!r.ok) throw new Error('read');
    const f = j.fields || {};
    return { saved: +((f.saved && f.saved.integerValue) || 0), body: JSON.parse((f.body && f.body.stringValue) || '{}') };
  }
  async function push(u, k, sess) {
    const snap = snapshot(u, k), saved = Date.now();
    const r = await fetch(docUrl(sess.uid), { method: 'PATCH', headers: { Authorization: 'Bearer ' + sess.id, 'Content-Type': 'application/json' }, body: JSON.stringify({ fields: { body: { stringValue: JSON.stringify(snap) }, saved: { integerValue: String(saved) } } }) });
    if (!r.ok) throw new Error('write');
    OL.set('ol-synced' + k, String(saved)); OL.set('ol-dirty' + k, '');
    return saved;
  }
  function apply(body, k) {
    KEYS.forEach(x => { try { if (body.data && body.data[x]) localStorage.setItem(x + k, body.data[x]); } catch (e) { /* ignore */ } });
  }

  /* ---------- keep the logged-in student backed up ---------- */
  let timer = null, busy = false;
  async function syncNow(reason) {
    const u = OL.profile.cur(); if (!cloudOn() || !u || !u.acct || busy || !navigator.onLine) return;
    busy = true;
    try {
      const k = UKx(), sess = await token(); if (!sess) return;
      if (reason === 'start') {
        const cloud = await pull(sess), mine = +OL.get('ol-synced' + k, '0'), dirty = OL.get('ol-dirty' + k, '') === '1';
        if (cloud && cloud.saved > mine && !dirty) { apply(cloud.body, k); OL.set('ol-synced' + k, String(cloud.saved)); busy = false; location.reload(); return; }
      }
      if (OL.get('ol-dirty' + k, '') === '1' || reason === 'start' || reason === 'link') await push(u, k, sess);
      OL.set('ol-sync-ok' + k, String(Date.now()));
    } catch (e) { OL.set('ol-sync-err' + UKx(), String(Date.now())); }
    busy = false;
  }
  function changed() {
    if (!cloudOn()) return;
    const u = OL.profile.cur(); if (!u || !u.acct) return;
    OL.set('ol-dirty' + UKx(), '1');
    clearTimeout(timer); timer = setTimeout(() => syncNow('save'), 5000);
  }
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden' && OL.get('ol-dirty' + UKx(), '') === '1') syncNow('hide'); });
  window.addEventListener('online', () => syncNow('online'));

  /* ---------- after Google or Apple says who it is ---------- */
  async function onAccount(acct, opts = {}) {
    if (!acct || !acct.sub) throw new Error('no account');
    const users = OL.profile.list(), same = users.find(u => u.acct && u.acct.p === acct.p && u.acct.sub === acct.sub);
    let sess = null, cloud = null;
    if (cloudOn()) { try { sess = await fbSignIn(acct); cloud = await pull(sess); } catch (e) { sess = null; } }
    const meta = { p: acct.p, sub: acct.sub, email: acct.email, picture: acct.picture };
    if (opts.link) {                                  // add the account to the student who is logged in
      const me = OL.profile.cur(); if (!me) return;
      if (same && same.id !== me.id) throw new Error('linked');
      OL.profile.update(me.id, { acct: meta });
      if (sess) {
        cSet(sess, me.k || '');
        if (cloud && cloud.saved && confirm(__t('This account already has saved progress. Use the progress from your account? (Cancel keeps the progress on this device.)', 'මෙම ගිණුමේ දැනටමත් සුරැකි ප්‍රගතියක් ඇත. ඔබේ ගිණුමේ ප්‍රගතිය භාවිත කරන්නද? (අවලංගු කිරීමෙන් මෙම උපාංගයේ ප්‍රගතිය තබා ගනී.)', 'இந்தக் கணக்கில் ஏற்கனவே சேமித்த முன்னேற்றம் உள்ளது. உங்கள் கணக்கின் முன்னேற்றத்தைப் பயன்படுத்தவா? (ரத்துசெய்தால் இந்தச் சாதனத்தின் முன்னேற்றம் பேணப்படும்.)'))) { apply(cloud.body, me.k || ''); OL.set('ol-synced' + (me.k || ''), String(cloud.saved)); location.reload(); return; }
        await syncNow('link');
      }
      return;
    }
    if (same) {                                       // this student has used this device before
      if (sess) cSet(sess, same.k || '');
      OL.profile.enterUser(same); return;
    }
    if (cloud && cloud.body && cloud.body.profile && cloud.body.profile.name) {   // progress saved from another device
      const rec = OL.profile.addFromCloud(cloud.body.profile, meta);
      apply(cloud.body, rec.k || ''); OL.set('ol-synced' + (rec.k || ''), String(cloud.saved));
      if (sess) cSet(sess, rec.k || '');
      OL.profile.enterUser(rec); return;
    }
    /* a new student: fill in the details, starting from the name the account gives */
    OL.set('ol-cloud-pending', sess ? JSON.stringify(Object.assign({ sub: acct.sub }, sess)) : '');
    OL.profile.form(null, { prefill: { name: acct.name }, acct: meta });
  }
  /* the new profile has been saved: move the pending session to it */
  function adoptPending(rec) {
    try { const p = JSON.parse(OL.get('ol-cloud-pending', 'null')); if (p && rec.acct && p.sub === rec.acct.sub) { delete p.sub; cSet(p, rec.k || ''); OL.set('ol-dirty' + (rec.k || ''), '1'); } } catch (e) { /* ignore */ }
    OL.set('ol-cloud-pending', '');
  }
  async function deleteCloud(u) {
    const k = u.k || '', s0 = cGet(k);
    if (s0 && cloudOn()) { const ukOld = window.UK; window.UK = k; try { const s = await token(); if (s) await fetch(docUrl(s.uid), { method: 'DELETE', headers: { Authorization: 'Bearer ' + s.id } }); } finally { window.UK = ukOld; } }
    cSet(null, k); ['ol-synced', 'ol-dirty', 'ol-sync-ok', 'ol-sync-err'].forEach(x => OL.set(x + k, ''));
    if (native() && SL()) { try { await SL().logout({ provider: u.acct.p }); } catch (e) { /* ignore */ } }
  }

  /* ---------- buttons for the login and settings screens ---------- */
  const gIcon = '<svg width="20" height="20" viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>';
  const aIcon = '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.4 12.6c0-2.4 2-3.6 2.1-3.7-1.1-1.7-2.9-1.9-3.5-1.9-1.5-.2-2.9.9-3.7.9-.8 0-1.9-.9-3.2-.8-1.6 0-3.1 1-4 2.4-1.7 3-.4 7.4 1.2 9.8.8 1.2 1.8 2.5 3 2.4 1.2 0 1.7-.8 3.2-.8s1.9.8 3.2.8c1.3 0 2.2-1.2 3-2.4.9-1.4 1.3-2.7 1.3-2.8-.1 0-2.6-1-2.6-3.9zM14 5.5c.7-.8 1.1-1.9 1-3-1 0-2.1.7-2.8 1.5-.6.7-1.2 1.8-1 2.9 1.1.1 2.1-.6 2.8-1.4z"/></svg>';
  /* draws the sign-in buttons into host; cb(acct) runs after a successful sign-in */
  function buttons(host, cb) {
    if (!googleOn() && !appleOn()) { host.hidden = true; return false; }
    const err = msg => { let e = host.querySelector('.aerr'); if (!e) { e = document.createElement('p'); e.className = 'aerr'; e.setAttribute('role', 'alert'); host.appendChild(e); } e.textContent = msg; };
    const fail = e => {
      const m = String(e && e.message || e);
      if (/cancel|1001|12501|popup_closed|user_cancel/i.test(m)) return;
      err(m === 'linked' ? __t('That account is already used by another student on this device.', 'එම ගිණුම මෙම උපාංගයේ වෙනත් සිසුවෙකු භාවිත කරයි.', 'அந்தக் கணக்கை இந்தச் சாதனத்தில் வேறொரு மாணவர் பயன்படுத்துகிறார்.')
        : /offline|Failed to fetch|network/i.test(m) ? __t('Could not reach the sign-in service. Check the internet connection and try again.', 'පිවිසුම් සේවාවට සම්බන්ධ විය නොහැකි විය. අන්තර්ජාල සම්බන්ධතාවය පරීක්ෂා කර නැවත උත්සාහ කරන්න.', 'உள்நுழைவுச் சேவையை அணுக முடியவில்லை. இணைய இணைப்பைச் சரிபார்த்து மீண்டும் முயல்க.')
        : __t('Sign-in did not work. Please try again.', 'පිවිසීම සාර්ථක නොවීය. කරුණාකර නැවත උත්සාහ කරන්න.', 'உள்நுழைவு வேலை செய்யவில்லை. மீண்டும் முயல்க.'));
    };
    const run = acct => Promise.resolve(cb(acct)).catch(fail);
    host.innerHTML = `${googleOn() ? (native() ? `<button type="button" class="abtn g" data-a="google">${gIcon}<span>${__t('Continue with Google', 'Google සමඟ ඉදිරියට', 'Google உடன் தொடர்க')}</span></button>` : '<div class="gbtn" id="gBtn"></div>') : ''}
      ${appleOn() ? `<button type="button" class="abtn a" data-a="apple">${aIcon}<span>${__t('Continue with Apple', 'Apple සමඟ ඉදිරියට', 'Apple உடன் தொடர்க')}</span></button>` : ''}`;
    host.querySelectorAll('[data-a]').forEach(b => b.onclick = () => { b.disabled = true; signIn(b.dataset.a).then(run).catch(fail).finally(() => { b.disabled = false; }); });
    const gb = host.querySelector('#gBtn'); if (gb) googleButton(gb, run, fail);
    return true;
  }

  /* timetable and paper results are backed up too */
  const set0 = OL.set;
  OL.set = (k, v) => { set0(k, v); if (/^ol-(tt|papers)(@|$)/.test(k)) changed(); };

  OL.account = { googleOn, appleOn, cloudOn, enabled: () => googleOn() || appleOn(), buttons, onAccount, adoptPending, changed, syncNow, deleteCloud, lastSync: () => +OL.get('ol-sync-ok' + UKx(), '0'), native };
})();
