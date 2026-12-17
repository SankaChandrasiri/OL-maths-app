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
  const KEYS = ['g10maths-v2', 'g11maths-v1', 'ol-tt', 'ol-papers', 'ol-sci'];
  const PROF = ['name', 'grade', 'examYear', 'school', 'cls', 'district', 'lang', 'color'];

  /* ---------- merge two copies of the same student's data, keeping everything from both ---------- */
  const maxMap = (x, y) => { const r = Object.assign({}, x || {}); for (const k in (y || {})) { const a = r[k], b = y[k]; r[k] = a === undefined ? b : (typeof a === 'number' && typeof b === 'number' ? Math.max(a, b) : (b || a)); } return r; };
  const union = (x, y, key, cap) => { const m = new Map(); [...(x || []), ...(y || [])].forEach(e => m.set(key(e), e)); const a = [...m.values()]; return cap ? a.slice(-cap) : a; };
  function mergeProgress(A, B) {
    if (!A || !A.best) return B; if (!B || !B.best) return A;
    const o = Object.assign({}, B, A);
    o.best = maxMap(A.best, B.best);
    o.viewed = maxMap(A.viewed, B.viewed);
    o.days = maxMap(A.days, B.days);
    o.examples = {}; new Set([...Object.keys(A.examples || {}), ...Object.keys(B.examples || {})]).forEach(id => { o.examples[id] = maxMap((A.examples || {})[id], (B.examples || {})[id]); });
    o.passDays = {}; new Set([...Object.keys(A.passDays || {}), ...Object.keys(B.passDays || {})]).forEach(id => { o.passDays[id] = [...new Set([...((A.passDays || {})[id] || []), ...((B.passDays || {})[id] || [])])].sort().slice(-8); });
    o.attempts = union(A.attempts, B.attempts, e => e.t + '|' + e.id).sort((a, b) => a.t - b.t).slice(-600);
    o.mixed = union(A.mixed, B.mixed, e => e.t + '|' + e.s).sort((a, b) => a.t - b.t).slice(-100);
    o.cueLog = union(A.cueLog, B.cueLog, e => e[0] + '|' + e[1]).sort((a, b) => a[0] - b[0]).slice(-800);
    o.log = {}; new Set([...Object.keys(A.log || {}), ...Object.keys(B.log || {})]).forEach(id => { o.log[id] = union((A.log || {})[id], (B.log || {})[id], e => e[0] + '|' + e[2]).sort((a, b) => a[0] - b[0]).slice(-60); });
    o.cue = {}; new Set([...Object.keys(A.cue || {}), ...Object.keys(B.cue || {})]).forEach(id => { const a = (A.cue || {})[id], b = (B.cue || {})[id]; o.cue[id] = !a ? b : !b ? a : ((a.last || 0) >= (b.last || 0) ? a : b); });
    const cards = new Map(); [...(B.cards || []), ...(A.cards || [])].forEach(c => { const o2 = cards.get(c.key); if (!o2 || (c.due || 0) > (o2.due || 0)) cards.set(c.key, c); });
    o.cards = [...cards.values()].slice(-200);
    o.grad = Math.max(A.grad || 0, B.grad || 0);
    return o;
  }
  const js = v => { try { return v ? JSON.parse(v) : null; } catch (e) { return null; } };
  /* merge the copy on this device (local, raw strings) with the copy in the account */
  function mergeData(local, cloud, ttFromLocal) {
    const out = {};
    ['g10maths-v2', 'g11maths-v1'].forEach(k => { const m = mergeProgress(js(local[k]), js(cloud[k])); if (m) out[k] = JSON.stringify(m); });
    const pa = union(js(local['ol-papers']), js(cloud['ol-papers']), e => String(e.t)).sort((a, b) => a.t - b.t).slice(-60);
    if (pa.length) out['ol-papers'] = JSON.stringify(pa);
    const sc = OL.sci && OL.sci.merge ? OL.sci.merge(js(local['ol-sci']), js(cloud['ol-sci'])) : (js(local['ol-sci']) || js(cloud['ol-sci'])); if (sc) out['ol-sci'] = JSON.stringify(sc);
    const tt = ttFromLocal ? (local['ol-tt'] || cloud['ol-tt']) : (cloud['ol-tt'] || local['ol-tt']); if (tt) out['ol-tt'] = tt;
    return out;
  }
  const localData = k => { const d = {}; KEYS.forEach(x => { const v = OL.get(x + k, null); if (v) d[x] = v; }); return d; };
  const profOf = u => { const p = {}; PROF.forEach(x => { p[x] = u[x]; }); return p; };

  async function pull(sess) {
    const r = await fetch(docUrl(sess.uid), { headers: { Authorization: 'Bearer ' + sess.id } });
    if (r.status === 404) return null;
    const j = await r.json(); if (!r.ok) throw new Error('read');
    const f = j.fields || {};
    return { saved: +((f.saved && f.saved.integerValue) || 0), body: JSON.parse((f.body && f.body.stringValue) || '{}'), ut: j.updateTime };
  }
  /* write only if nobody else wrote since we read (ut), so two devices saving at once cannot overwrite each other */
  async function write(sess, body, ut) {
    const saved = Date.now(), pre = ut ? `?currentDocument.updateTime=${encodeURIComponent(ut)}` : '?currentDocument.exists=false';
    const r = await fetch(docUrl(sess.uid) + pre, { method: 'PATCH', headers: { Authorization: 'Bearer ' + sess.id, 'Content-Type': 'application/json' }, body: JSON.stringify({ fields: { body: { stringValue: JSON.stringify(body) }, saved: { integerValue: String(saved) } } }) });
    if (r.status === 400 || r.status === 409 || r.status === 412) { const t = await r.text(); if (/FAILED_PRECONDITION|ALREADY_EXISTS|NOT_FOUND/.test(t)) throw new Error('conflict'); throw new Error('write'); }
    if (!r.ok) throw new Error('write');
    return saved;
  }
  function apply(body, k) {
    KEYS.forEach(x => { try { if (body.data && body.data[x]) localStorage.setItem(x + k, body.data[x]); } catch (e) { /* ignore */ } });
  }

  /* ---------- keep the logged-in student's data the same on every device ---------- */
  let timer = null, busy = false, again = false;
  async function syncNow(reason) {
    const u = OL.profile.cur(); if (!cloudOn() || !u || !u.acct || !navigator.onLine) return false;
    if (busy) { again = true; return false; }
    busy = true; setState('busy');
    let changedHere = false;
    try {
     for (let attempt = 0; ; attempt++) {
      const k = UKx(), sess = await token(); if (!sess) { setState('signin'); busy = false; return false; }
      const cloud = await pull(sess), cb = (cloud && cloud.body) || {};
      const local = localData(k), dirty = OL.get('ol-dirty' + k, '') === '1';
      const merged = mergeData(local, cb.data || {}, dirty || !cloud);
      /* update this device if the account had something new */
      for (const x of KEYS) if (merged[x] && merged[x] !== local[x]) { try { localStorage.setItem(x + k, merged[x]); changedHere = true; } catch (e) { /* full */ } }
      /* details: this device wins after an edit here, otherwise the account (edited on another device) */
      const pr = profOf(u);
      if (cb.profile && !dirty && reason !== 'link' && JSON.stringify(cb.profile) !== JSON.stringify(pr) && (cloud.saved > +OL.get('ol-synced' + k, '0'))) {
        OL.profile.update(u.id, cb.profile); changedHere = true;
      }
      const body = { profile: profOf(OL.profile.cur()), data: merged };
      try {
        if (!cloud || JSON.stringify(body) !== JSON.stringify(cb)) OL.set('ol-synced' + k, String(await write(sess, body, cloud && cloud.ut)));
        else OL.set('ol-synced' + k, String(cloud.saved));
      } catch (e) { if (e.message === 'conflict' && attempt < 4) continue; throw e; }   // another device saved first: merge again
      OL.set('ol-dirty' + k, ''); OL.set('ol-sync-ok' + k, String(Date.now()));
      setState('ok');
      break;
     }
    } catch (e) { OL.set('ol-sync-err' + UKx(), String(Date.now())); setState('error'); }
    busy = false;
    if (changedHere && OL.onSynced) OL.onSynced();
    if (again) { again = false; setTimeout(() => syncNow('again'), 500); }
    return changedHere;
  }
  /* a small status the app can show: busy, ok, error, signin */
  let state = '';
  const setState = s => { state = s; document.dispatchEvent(new CustomEvent('ol-sync', { detail: s })); };
  function changed() {
    if (!cloudOn()) return;
    const u = OL.profile.cur(); if (!u || !u.acct) return;
    OL.set('ol-dirty' + UKx(), '1');
    clearTimeout(timer); timer = setTimeout(() => syncNow('save'), 4000);
  }
  /* bring in work done on other devices when the app comes back to the front, and every few minutes while it is open */
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') { if (OL.get('ol-dirty' + UKx(), '') === '1') syncNow('hide'); } else syncNow('focus'); });
  window.addEventListener('online', () => syncNow('online'));
  setInterval(() => { if (document.visibilityState === 'visible') syncNow('tick'); }, 3 * 60000);

  /* ---------- email and password accounts (Firebase), no Google or Apple set-up needed ---------- */
  async function idt(path, body) {
    const r = await fetch(`https://identitytoolkit.googleapis.com/v1/accounts:${path}?key=${C().firebase.apiKey}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    const j = await r.json(); if (!r.ok) throw new Error((j.error && j.error.message) || 'failed'); return j;
  }
  async function emailAuth(email, password, create) {
    const j = await idt(create ? 'signUp' : 'signInWithPassword', { email, password, returnSecureToken: true });
    const sess = { uid: j.localId, id: j.idToken, refresh: j.refreshToken, exp: Date.now() + (+j.expiresIn - 60) * 1000 };
    return { acct: { p: 'email', sub: j.localId, email: j.email || email, name: '' }, sess };
  }
  const resetPassword = email => idt('sendOobCode', { requestType: 'PASSWORD_RESET', email });

  /* ---------- after Google or Apple says who it is ---------- */
  async function onAccount(acct, opts = {}) {
    if (!acct || !acct.sub) throw new Error('no account');
    const users = OL.profile.list(), same = users.find(u => u.acct && u.acct.p === acct.p && u.acct.sub === acct.sub);
    let sess = opts.sess || null, cloud = null;
    if (cloudOn()) { try { if (!sess) sess = await fbSignIn(acct); cloud = await pull(sess); } catch (e) { if (opts.sess) throw e; sess = null; } }
    const meta = { p: acct.p, sub: acct.sub, email: acct.email, picture: acct.picture || '' };
    if (opts.link) {                                  // add the account to the student who is logged in
      const me = OL.profile.cur(); if (!me) return;
      if (same && same.id !== me.id) throw new Error('linked');
      OL.profile.update(me.id, { acct: meta });
      if (sess) {
        cSet(sess, me.k || '');
        await syncNow('link');                      // both copies are merged; nothing is lost
      }
      return;
    }
    if (same) {                                       // this student has used this device before
      if (sess) cSet(sess, same.k || '');
      OL.profile.enterUser(same); return;
    }
    if (acct.p === 'email' && !acct.name && cloud && cloud.body && cloud.body.profile) acct.name = cloud.body.profile.name;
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
    if (s0 && cloudOn()) {
      const ukOld = window.UK; window.UK = k;
      try {
        const s = await token();
        if (s) { await fetch(docUrl(s.uid), { method: 'DELETE', headers: { Authorization: 'Bearer ' + s.id } }); try { await idt('delete', { idToken: s.id }); } catch (e) { OL.set('ol-del-err', 'relogin'); } }   /* removes the sign-in record too, for Google, Apple and email accounts */
      } finally { window.UK = ukOld; }
    }
    cSet(null, k); ['ol-synced', 'ol-dirty', 'ol-sync-ok', 'ol-sync-err'].forEach(x => OL.set(x + k, ''));
    if (native() && SL() && u.acct && u.acct.p !== 'email') { try { await SL().logout({ provider: u.acct.p }); } catch (e) { /* ignore */ } }
  }

  /* ---------- buttons for the login and settings screens ---------- */
  const gIcon = '<svg width="20" height="20" viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>';
  const mIcon = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>';
  const aIcon = '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.4 12.6c0-2.4 2-3.6 2.1-3.7-1.1-1.7-2.9-1.9-3.5-1.9-1.5-.2-2.9.9-3.7.9-.8 0-1.9-.9-3.2-.8-1.6 0-3.1 1-4 2.4-1.7 3-.4 7.4 1.2 9.8.8 1.2 1.8 2.5 3 2.4 1.2 0 1.7-.8 3.2-.8s1.9.8 3.2.8c1.3 0 2.2-1.2 3-2.4.9-1.4 1.3-2.7 1.3-2.8-.1 0-2.6-1-2.6-3.9zM14 5.5c.7-.8 1.1-1.9 1-3-1 0-2.1.7-2.8 1.5-.6.7-1.2 1.8-1 2.9 1.1.1 2.1-.6 2.8-1.4z"/></svg>';
  /* draws the sign-in buttons into host; cb(acct) runs after a successful sign-in */
  /* Before an account is used to back up progress: a neutral age question, and for students under 16
     a parent or guardian's agreement (Sri Lanka PDPA: under 16 is a child). Kept on this device. */
  function buttons(host, cb) {
    if (!googleOn() && !appleOn() && !cloudOn()) { host.hidden = true; return false; }
    if (OL.get('ol-consent' + (window.UK || ''), '')) return realButtons(host, cb);
    const what = __t('Backing up stores your email address and your study progress in your account (Google Firebase), so you can continue on another phone. It is never used for advertising and you can delete it at any time in Settings.',
      'උපස්ථ කිරීමේදී ඔබේ ඊමේල් ලිපිනය සහ අධ්‍යයන ප්‍රගතිය ඔබේ ගිණුමේ (Google Firebase) ගබඩා වේ, එවිට වෙනත් දුරකථනයක දිගටම කළ හැක. එය කිසිදා දැන්වීම් සඳහා භාවිත නොකරන අතර සැකසීම්වලදී ඕනෑම වේලාවක මකා දැමිය හැක.',
      'காப்புப்பிரதி உங்கள் மின்னஞ்சல் முகவரியையும் படிப்பு முன்னேற்றத்தையும் உங்கள் கணக்கில் (Google Firebase) சேமிக்கும்; வேறு தொலைபேசியில் தொடரலாம். இது ஒருபோதும் விளம்பரத்துக்குப் பயன்படாது; அமைப்புகளில் எப்போதும் நீக்கலாம்.');
    const ask = () => {
      host.hidden = false;
      host.innerHTML = `<div class="consent"><p class="sub">${what}</p><p><b>${__t('How old are you?', 'ඔබේ වයස කීයද?', 'உங்கள் வயது என்ன?')}</b></p>
        <div class="row" style="gap:8px;flex-wrap:wrap"><button type="button" class="btn sm" data-age="16">${__t('16 or older', 'අවු. 16 හෝ වැඩි', '16 அல்லது அதற்கு மேல்')}</button><button type="button" class="btn sm" data-age="15">${__t('Under 16', 'අවු. 16 ට අඩු', '16 க்குக் குறைவு')}</button></div></div>`;
      host.querySelectorAll('[data-age]').forEach(b => b.onclick = () => b.dataset.age === '16' ? ok('16+') : parent());
    };
    const parent = () => {
      host.innerHTML = `<div class="consent"><p class="sub">${__t('Please show this to your parent or guardian.', 'කරුණාකර මෙය ඔබේ මවට, පියාට හෝ භාරකරුට පෙන්වන්න.', 'இதை உங்கள் பெற்றோர் அல்லது பாதுகாவலரிடம் காட்டுக.')} ${what}</p>
        <label class="chk"><input type="checkbox" id="pcOk"> ${__t('I am the parent or guardian and I agree.', 'මම දෙමාපියා හෝ භාරකරු වන අතර මම එකඟ වෙමි.', 'நான் பெற்றோர் அல்லது பாதுகாவலர், நான் ஒப்புக்கொள்கிறேன்.')}</label>
        <div class="row mt" style="gap:8px"><button type="button" class="btn sm pri" id="pcGo" disabled>${__t('Continue', 'ඉදිරියට', 'தொடர்க')}</button><button type="button" class="btn sm ghost" id="pcNo">${__t('Not now', 'දැන් නොවේ', 'இப்போது வேண்டாம்')}</button></div>
        <p class="sub">${__t('Without backup, everything still works and your progress stays on this phone.', 'උපස්ථයක් නොමැතිව වුවද සියල්ල ක්‍රියා කරන අතර ඔබේ ප්‍රගතිය මෙම දුරකථනයේ රැඳේ.', 'காப்புப்பிரதி இல்லாமலும் எல்லாம் வேலை செய்யும்; முன்னேற்றம் இந்தத் தொலைபேசியில் இருக்கும்.')}</p></div>`;
      const c = host.querySelector('#pcOk'), go = host.querySelector('#pcGo'); c.onchange = () => { go.disabled = !c.checked; };
      go.onclick = () => ok('parent'); host.querySelector('#pcNo').onclick = ask;
    };
    const ok = how => { OL.set('ol-consent' + (window.UK || ''), JSON.stringify({ how, at: new Date().toISOString().slice(0, 10) })); host.innerHTML = ''; realButtons(host, cb); };
    ask(); return true;
  }
  function realButtons(host, cb) {
    const err = msg => { let e = host.querySelector('.aerr'); if (!e) { e = document.createElement('p'); e.className = 'aerr'; e.setAttribute('role', 'alert'); host.appendChild(e); } e.textContent = msg; };
    const fail = e => {
      const m = String(e && e.message || e);
      if (/cancel|1001|12501|popup_closed|user_cancel/i.test(m)) return;
      err(m === 'linked' ? __t('That account is already used by another student on this device.', 'එම ගිණුම මෙම උපාංගයේ වෙනත් සිසුවෙකු භාවිත කරයි.', 'அந்தக் கணக்கை இந்தச் சாதனத்தில் வேறொரு மாணவர் பயன்படுத்துகிறார்.')
        : /offline|Failed to fetch|network/i.test(m) ? __t('Could not reach the sign-in service. Check the internet connection and try again.', 'පිවිසුම් සේවාවට සම්බන්ධ විය නොහැකි විය. අන්තර්ජාල සම්බන්ධතාවය පරීක්ෂා කර නැවත උත්සාහ කරන්න.', 'உள்நுழைவுச் சேவையை அணுக முடியவில்லை. இணைய இணைப்பைச் சரிபார்த்து மீண்டும் முயல்க.')
        : __t('Sign-in did not work. Please try again.', 'පිවිසීම සාර්ථක නොවීය. කරුණාකර නැවත උත්සාහ කරන්න.', 'உள்நுழைவு வேலை செய்யவில்லை. மீண்டும் முயல்க.'));
    };
    const run = (acct, extra) => Promise.resolve(cb(acct, extra)).catch(fail);
    host.innerHTML = `${googleOn() ? (native() ? `<button type="button" class="abtn g" data-a="google">${gIcon}<span>${__t('Continue with Google', 'Google සමඟ ඉදිරියට', 'Google உடன் தொடர்க')}</span></button>` : '<div class="gbtn" id="gBtn"></div>') : ''}
      ${appleOn() ? `<button type="button" class="abtn a" data-a="apple">${aIcon}<span>${__t('Continue with Apple', 'Apple සමඟ ඉදිරියට', 'Apple உடன் தொடர்க')}</span></button>` : ''}
      ${cloudOn() ? `<button type="button" class="abtn e" id="eOpen">${mIcon}<span>${__t('Continue with email', 'ඊමේල් සමඟ ඉදිරියට', 'மின்னஞ்சலுடன் தொடர்க')}</span></button>
        <form class="eform" id="eForm" hidden novalidate>
          <label>${__t('Email', 'ඊමේල්', 'மின்னஞ்சல்')}<input name="email" type="email" autocomplete="email" inputmode="email" required></label>
          <label>${__t('Password (at least 6 characters)', 'මුරපදය (අවම අක්ෂර 6)', 'கடவுச்சொல் (குறைந்தது 6 எழுத்துகள்)')}<input name="pw" type="password" autocomplete="current-password" minlength="6" required></label>
          <div class="row" style="gap:8px;flex-wrap:wrap"><button class="btn pri" type="submit" data-mode="in">${__t('Log in', 'පිවිසෙන්න', 'உள்நுழைக')}</button><button class="btn" type="button" data-mode="new">${__t('Create account', 'ගිණුමක් සාදන්න', 'கணக்கை உருவாக்குக')}</button><button class="btn ghost sm" type="button" id="eForgot">${__t('Forgot password?', 'මුරපදය අමතකද?', 'கடவுச்சொல் மறந்ததா?')}</button></div>
          <p class="note eok" role="status"></p></form>` : ''}`;
    host.querySelectorAll('[data-a]').forEach(b => b.onclick = () => { b.disabled = true; signIn(b.dataset.a).then(run).catch(fail).finally(() => { b.disabled = false; }); });
    const gb = host.querySelector('#gBtn'); if (gb) googleButton(gb, run, fail);
    const eo = host.querySelector('#eOpen'), ef = host.querySelector('#eForm');
    if (eo) {
      eo.onclick = () => { eo.hidden = true; ef.hidden = false; ef.email.focus(); };
      const go = async create => {
        const em = ef.email.value.trim(), pw = ef.pw.value, e0 = host.querySelector('.aerr'); if (e0) e0.textContent = '';
        if (!/^\S+@\S+\.\S+$/.test(em)) return err(__t('Enter a valid email address.', 'වලංගු ඊමේල් ලිපිනයක් ඇතුළත් කරන්න.', 'சரியான மின்னஞ்சல் முகவரியை உள்ளிடுக.'));
        if (pw.length < 6) return err(__t('The password needs at least 6 characters.', 'මුරපදයට අවම වශයෙන් අක්ෂර 6 ක් අවශ්‍යයි.', 'கடவுச்சொல்லுக்குக் குறைந்தது 6 எழுத்துகள் தேவை.'));
        ef.querySelectorAll('button').forEach(b => { b.disabled = true; });
        try { const r = await emailAuth(em, pw, create); await run(r.acct, { sess: r.sess }); }
        catch (x) {
          const m = String(x && x.message || x);
          err(/EMAIL_EXISTS/.test(m) ? __t('An account with this email already exists. Use Log in.', 'මෙම ඊමේල් සමඟ ගිණුමක් දැනටමත් ඇත. පිවිසෙන්න භාවිත කරන්න.', 'இந்த மின்னஞ்சலுடன் ஏற்கனவே கணக்கு உள்ளது. உள்நுழைக என்பதைப் பயன்படுத்துக.')
            : /INVALID_LOGIN|INVALID_PASSWORD|EMAIL_NOT_FOUND|INVALID_EMAIL/.test(m) ? __t('The email or password is not right.', 'ඊමේල් හෝ මුරපදය නිවැරදි නැත.', 'மின்னஞ்சல் அல்லது கடவுச்சொல் சரியில்லை.')
            : /TOO_MANY/.test(m) ? __t('Too many tries. Wait a few minutes and try again.', 'උත්සාහයන් වැඩියි. මිනිත්තු කිහිපයක් රැඳී නැවත උත්සාහ කරන්න.', 'அதிக முயற்சிகள். சில நிமிடங்கள் காத்திருந்து மீண்டும் முயல்க.')
            : /OPERATION_NOT_ALLOWED|CONFIGURATION/.test(m) ? __t('Email accounts are not switched on for this app yet.', 'මෙම යෙදුම සඳහා ඊමේල් ගිණුම් තවම සක්‍රිය කර නැත.', 'இந்தச் செயலிக்கு மின்னஞ்சல் கணக்குகள் இன்னும் இயக்கப்படவில்லை.')
            : /fetch|network/i.test(m) ? __t('Could not reach the sign-in service. Check the internet connection and try again.', 'පිවිසුම් සේවාවට සම්බන්ධ විය නොහැකි විය. අන්තර්ජාල සම්බන්ධතාවය පරීක්ෂා කර නැවත උත්සාහ කරන්න.', 'உள்நுழைவுச் சேவையை அணுக முடியவில்லை. இணைய இணைப்பைச் சரிபார்த்து மீண்டும் முயல்க.')
            : __t('Sign-in did not work. Please try again.', 'පිවිසීම සාර්ථක නොවීය. කරුණාකර නැවත උත්සාහ කරන්න.', 'உள்நுழைவு வேலை செய்யவில்லை. மீண்டும் முயல்க.'));
        }
        ef.querySelectorAll('button').forEach(b => { b.disabled = false; });
      };
      ef.onsubmit = e => { e.preventDefault(); go(false); };
      ef.querySelector('[data-mode="new"]').onclick = () => go(true);
      ef.querySelector('#eForgot').onclick = async () => {
        const em = ef.email.value.trim();
        if (!/^\S+@\S+\.\S+$/.test(em)) return err(__t('Type your email first, then tap Forgot password.', 'පළමුව ඔබේ ඊමේල් ටයිප් කර, පසුව මුරපදය අමතකද ඔබන්න.', 'முதலில் மின்னஞ்சலைத் தட்டச்சு செய்து, பின்னர் கடவுச்சொல் மறந்ததா என்பதைத் தட்டுக.'));
        try { await resetPassword(em); ef.querySelector('.eok').textContent = __t('We sent a link to reset your password. Check your email.', 'ඔබේ මුරපදය යළි සැකසීමට සබැඳියක් එව්වා. ඔබේ ඊමේල් පරීක්ෂා කරන්න.', 'கடவுச்சொல்லை மீட்டமைக்க இணைப்பை அனுப்பினோம். உங்கள் மின்னஞ்சலைப் பாருங்கள்.'); }
        catch (x) { err(__t('Could not send the email. Check the address and try again.', 'ඊමේල් යැවිය නොහැකි විය. ලිපිනය පරීක්ෂා කර නැවත උත්සාහ කරන්න.', 'மின்னஞ்சலை அனுப்ப முடியவில்லை. முகவரியைச் சரிபார்த்து மீண்டும் முயல்க.')); }
      };
    }
    return true;
  }

  /* timetable and paper results are backed up too */
  const set0 = OL.set;
  OL.set = (k, v) => { set0(k, v); if (/^ol-(tt|papers)(@|$)/.test(k)) changed(); };

  OL.account = { token, appleOn, cloudOn, emailOn: cloudOn, enabled: () => googleOn() || appleOn() || cloudOn(), state: () => state, emailAuth, resetPassword, mergeProgress, buttons, onAccount, adoptPending, changed, syncNow, deleteCloud, lastSync: () => +OL.get('ol-sync-ok' + UKx(), '0'), native };
})();
