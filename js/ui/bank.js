/* Paper bank: past papers, term test papers and model papers added by moderators.
   - Moderators (Settings → Moderator tools) write papers question by question: text, an optional
     picture, the answer (text and/or picture), marks and the syllabus topic of each question.
   - Papers are kept on the device (IndexedDB). A moderator can export a paper as a file that
     students import, or publish it to the cloud (Firestore) when auth-config.js has a Firebase
     project; Firestore rules decide who may publish (docs/moderators.md).
   - Students open #bank, write a paper (MCQs are marked by the app, written answers are
     self-marked against the moderator's answers) and see their results by topic. */
(function () {
  const OL = window.OL = window.OL || {};
  const $ = (s, r) => (r || document).querySelector(s);
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const UK = () => window.UK || '';
  const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
  const nl = s => esc(s).replace(/\n/g, '<br>');

  /* ---------------- storage: IndexedDB (papers and pictures) ---------------- */
  const DB = 'edulab-bank';
  let dbp = null;
  const db = () => dbp || (dbp = new Promise((ok, no) => {
    const r = indexedDB.open(DB, 1);
    r.onupgradeneeded = () => { const d = r.result; if (!d.objectStoreNames.contains('papers')) d.createObjectStore('papers', { keyPath: 'id' }); if (!d.objectStoreNames.contains('imgs')) d.createObjectStore('imgs', { keyPath: 'k' }); };
    r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error);
  }));
  const tx = async (st, mode, fn) => { const d = await db(); return new Promise((ok, no) => { const t = d.transaction(st, mode), s = t.objectStore(st); const r = fn(s); t.oncomplete = () => ok(r && 'result' in r ? r.result : undefined); t.onerror = () => no(t.error); }); };
  /* every paper is cleaned before it is shown: a paper file or a cloud record can hold anything, so
     numbers become numbers, choices come from fixed lists, ids keep safe characters and text is
     limited in length (text is also escaped wherever it is shown) */
  const SAFEID = /^[\w-]{1,80}$/, num = (v, lo, hi, d) => { const n = +v; return Number.isFinite(n) ? Math.min(hi, Math.max(lo, n)) : d; };
  const str = (v, n) => typeof v === 'string' ? v.slice(0, n) : v == null ? '' : String(v).slice(0, n);
  const pick = (v, list, d) => list.includes(v) ? v : d;
  function clean(p, outside) {
    if (!p || typeof p !== 'object') return null;
    const o = { id: SAFEID.test(p.id) ? p.id : uid(), v: num(p.v, 0, 1e6, 1), subj: pick(p.subj, ['maths', 'sci', 'hist', 'eng'], 'maths'), kind: pick(p.kind, ['past', 'term', 'model'], 'model'),
      g: pick(String(p.g), ['10', '11'], '11'), y: p.y === '' || p.y == null ? '' : num(p.y, 1990, 2100, ''), term: pick(String(p.term || ''), ['', '1', '2', '3'], ''), part: pick(String(p.part || ''), ['', 'I', 'II'], ''),
      medium: pick(p.medium, ['en', 'si', 'ta'], 'en'), mins: num(p.mins, 0, 600, 0), src: str(p.src, 200), title: str(p.title, 200), rights: str(p.rights, 400), note: str(p.note, 2000),
      status: pick(p.status, ['draft', 'file', 'pub', 'live'], 'draft'), mine: outside ? false : !!p.mine, builtin: outside ? false : !!p.builtin, cloud: !!p.cloud, pub: p.pub ? num(p.pub, 0, 1e15, 0) : undefined,
      imported: p.imported ? num(p.imported, 0, 1e15, 0) : undefined, qs: [] };
    const seen = new Set();
    for (const q of (Array.isArray(p.qs) ? p.qs : []).slice(0, 300)) {
      if (!q || typeof q !== 'object') continue;
      let id = SAFEID.test(q.id) ? q.id : uid(); if (seen.has(id)) id = uid(); seen.add(id);
      const type = pick(q.type, ['mcq', 'write'], 'write'), opts = (Array.isArray(q.opts) ? q.opts : []).slice(0, 6).map(x => str(x, 1000));
      o.qs.push({ id, n: str(q.n, 12), m: num(q.m, 0, 100, 1), type, text: str(q.text, 8000), img: !!q.img, opts, ok: num(q.ok, 0, Math.max(0, opts.length - 1), 0), ans: str(q.ans, 8000), aimg: !!q.aimg,
        ex: str(q.ex, 8000), topic: str(q.topic, 40).replace(/[^\w:-]/g, ''), sub: str(q.sub, 40).replace(/[^\w:-]/g, ''), pts: str(q.pts, 4000), mins: num(q.mins, 0, 180, 0) });
    }
    return o;
  }
  const all = () => tx('papers', 'readonly', s => s.getAll()).then(a => (a || []).map(p => clean(p)).filter(Boolean));
  const get = id => tx('papers', 'readonly', s => s.get(id)).then(p => p ? clean(p) : p);
  const put = p => tx('papers', 'readwrite', s => s.put(p));
  const imgGet = k => tx('imgs', 'readonly', s => s.get(k)).then(r => r ? r.d : '');
  const imgPut = (k, d) => tx('imgs', 'readwrite', s => s.put({ k, d }));
  const imgDel = k => tx('imgs', 'readwrite', s => s.delete(k));
  async function del(p) { for (const k of imgKeys(p)) await imgDel(k); await tx('papers', 'readwrite', s => s.delete(p.id)); }
  const ik = (pid, qid, w) => `${pid}__${qid}__${w}`;
  const imgKeys = p => (p.qs || []).flatMap(q => [q.img ? ik(p.id, q.id, 'q') : null, q.aimg ? ik(p.id, q.id, 'a') : null]).filter(Boolean);

  /* results: { paperId: [{ t, got, max, mins, topics: { key: [got, max] } }] } */
  const RK = () => 'ol-bank-res' + UK();
  const resAll = () => { try { return JSON.parse(OL.get(RK(), '{}')) || {}; } catch (e) { return {}; } };
  const resAdd = (id, r) => { const a = resAll(); (a[id] = a[id] || []).push(r); OL.set(RK(), JSON.stringify(a)); };
  const RUN = () => 'ol-bank-run' + UK();
  const runGet = () => { try { return JSON.parse(OL.get(RUN(), 'null')); } catch (e) { return null; } };
  const runSet = r => OL.set(RUN(), r ? JSON.stringify(r) : '');

  const modOn = () => OL.get('ol-mod', '') === '1';
  const subj = () => { if (OL.APP === 'maths') return 'maths'; const s = OL.get('ol-subj', 'maths'); return (OL.APP === 'ms' ? ['maths', 'sci'] : ['maths', 'sci', 'hist', 'eng']).includes(s) ? s : 'maths'; };
  const toast = m => { document.querySelectorAll('.stoast').forEach(x => x.remove()); const t = document.createElement('div'); t.className = 'stoast'; t.textContent = m; document.body.appendChild(t); setTimeout(() => t.classList.add('in'), 10); setTimeout(() => { t.classList.remove('in'); setTimeout(() => t.remove(), 300); }, 2600); };

  /* ---------------- words ---------------- */
  const SUBJ = () => ({ maths: __t('Mathematics', 'ගණිතය', 'கணிதம்'), sci: __t('Science', 'විද්‍යාව', 'விஞ்ஞானம்'), hist: __t('History', 'ඉතිහාසය', 'வரலாறு'), eng: __t('English', 'ඉංග්‍රීසි', 'ஆங்கிலம்') });
  const KIND = () => ({ past: __t('Past papers', 'පසුගිය ප්‍රශ්න පත්‍ර', 'கடந்தகால வினாத்தாள்கள்'), term: __t('Term tests', 'වාර පරීක්ෂණ', 'தவணைப் பரீட்சைகள்'), model: __t('Model papers', 'ආදර්ශ ප්‍රශ්න පත්‍ර', 'மாதிரி வினாத்தாள்கள்') });
  const KIND1 = () => ({ past: __t('Past paper', 'පසුගිය ප්‍රශ්න පත්‍රය', 'கடந்தகால வினாத்தாள்'), term: __t('Term test', 'වාර පරීක්ෂණය', 'தவணைப் பரீட்சை'), model: __t('Model paper', 'ආදර්ශ ප්‍රශ්න පත්‍රය', 'மாதிரி வினாத்தாள்') });
  const MED = () => ({ si: __t('Sinhala medium', 'සිංහල මාධ්‍යය', 'சிங்கள மொழிமூலம்'), ta: __t('Tamil medium', 'දෙමළ මාධ්‍යය', 'தமிழ் மொழிமூலம்'), en: __t('English medium', 'ඉංග්‍රීසි මාධ්‍යය', 'ஆங்கில மொழிமூலம்') });
  const termName = n => [__t('First term', 'පළමු වාරය', 'முதலாம் தவணை'), __t('Second term', 'දෙවන වාරය', 'இரண்டாம் தவணை'), __t('Third term', 'තෙවන වාරය', 'மூன்றாம் தவணை')][n - 1] || '';
  const gName = g => __t(`Grade ${g}`, `${g} ශ්‍රේණිය`, `தரம் ${g}`);
  function autoTitle(p) {
    const K = KIND1()[p.kind] || '', part = p.part ? ' – ' + __t(`Paper ${p.part}`, `${p.part} පත්‍රය`, `பகுதி ${p.part}`) : '';
    if (p.kind === 'past') return `${__t('O/L', 'සා/පෙළ', 'சா/த')} ${p.y || ''} ${SUBJ()[p.subj]}${part}`;
    if (p.kind === 'term') return `${termName(+p.term)} ${p.y || ''} · ${gName(p.g)} ${SUBJ()[p.subj]}${part}`;
    return `${K} · ${gName(p.g)} ${SUBJ()[p.subj]}${part}`;
  }
  /* marking points of a written answer: one per line, marks in brackets at the end, e.g. "Correct formula (1)" */
  const ptsOf = q => String(q.pts || '').split('\n').map(l => l.trim()).filter(Boolean).map(l => { const m = /\((\d+)\)\s*$/.exec(l); return { t: m ? l.slice(0, m.index).trim() : l, m: m ? +m[1] : 1 }; });
  const titleOf = p => (p.title || '').trim() || autoTitle(p);
  const marksOf = p => (p.qs || []).reduce((a, q) => a + (+q.m || 0), 0);

  /* ---------------- topics of a subject ---------------- */
  const strip = s => String(s).replace(/<[^>]+>/g, '');
  function topics(sj, g) {
    const gs = g === '10' ? ['10'] : ['10', '11'];
    if (sj === 'maths') {
      const U = gg => gg === '11' ? (typeof UNITS11 !== 'undefined' ? UNITS11 : []) : (typeof UNITS !== 'undefined' ? UNITS : []);
      return gs.map(gg => ({ label: gName(gg), opts: U(gg).map(u => [`${gg}:${u.n}`, `${u.n}. ${strip(u.t)}`]) }));
    }
    const S = OL.sci; if (!S) return [];
    return gs.flatMap(gg => S.ofGrade(gg, sj).map(u => ({ label: `${gName(gg)} · ${u.n}. ${S.T(u.t)}`, opts: u.s.map((s, i) => [s.id, `${u.n}.${i + 1} ${S.T(s.t)}`]) })));
  }
  /* sub-topics of a Maths unit "g:n": [["g:n:i", "n.i title"], …] */
  function subsOf(sj, key) {
    if (sj !== 'maths' || !key) return [];
    const [g, n] = key.split(':'), U = g === '11' ? (typeof UNITS11 !== 'undefined' ? UNITS11 : []) : (typeof UNITS !== 'undefined' ? UNITS : []);
    const u = U.find(x => String(x.n) === n); return u ? (u.subs || []).map((s, i) => [`${key}:${i + 1}`, `${n}.${i + 1} ${strip(s.t)}`]) : [];
  }
  const subName = (sj, q) => { const s = subsOf(sj, q.topic).find(x => x[0] === q.sub); return s ? s[1] : ''; };
  function topicName(sj, key) {
    if (!key) return __t('No topic', 'මාතෘකාවක් නැත', 'தலைப்பு இல்லை');
    for (const grp of topics(sj, '11')) for (const [k, l] of grp.opts) if (k === key) return sj === 'maths' ? `${gName(key.split(':')[0])} · ${l}` : l;
    return key;
  }
  const topicHref = (sj, key) => sj !== 'maths' && OL.sci && OL.sci.byId && OL.sci.byId[key] ? `#${OL.sci.SUB[sj].pre === 's' ? 'sci' : sj}/l/${key}/learn` : '';
  const topicSel = (sj, g, cur, attr) => `<select ${attr}><option value="">${__t('Topic…', 'මාතෘකාව…', 'தலைப்பு…')}</option>${topics(sj, g).map(grp => `<optgroup label="${esc(grp.label)}">${grp.opts.map(([k, l]) => `<option value="${esc(k)}"${k === cur ? ' selected' : ''}>${esc(l)}</option>`).join('')}</optgroup>`).join('')}</select>`;

  /* ---------------- pictures: shrink before keeping (long side 1400 px) ---------------- */
  const pickImage = () => new Promise(ok => { const i = document.createElement('input'); i.type = 'file'; i.accept = 'image/*'; i.onchange = () => ok(i.files && i.files[0] || null); i.click(); });
  async function shrink(file) {
    const url = URL.createObjectURL(file);
    try {
      const im = await new Promise((ok, no) => { const x = new Image(); x.onload = () => ok(x); x.onerror = no; x.src = url; });
      const k = Math.min(1, 1400 / Math.max(im.naturalWidth, im.naturalHeight)), c = document.createElement('canvas');
      c.width = Math.round(im.naturalWidth * k); c.height = Math.round(im.naturalHeight * k);
      const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(im, 0, 0, c.width, c.height);
      let d = c.toDataURL('image/webp', 0.82); if (!d.startsWith('data:image/webp')) d = c.toDataURL('image/jpeg', 0.82);
      return d;
    } finally { URL.revokeObjectURL(url); }
  }

  /* ---------------- cloud (Firestore REST), only when a Firebase project is set ---------------- */
  const cfg = () => (window.EDULAB_AUTH || {}).firebase || {};
  const cloudOn = () => !!(cfg().apiKey && cfg().projectId);
  const FS = () => `https://firestore.googleapis.com/v1/projects/${cfg().projectId}/databases/(default)/documents`;
  const bare = p => { const o = JSON.parse(JSON.stringify(p)); delete o.mine; delete o.cloud; delete o.status; return o; };
  async function authH() {
    const t = OL.account && OL.account.token ? await OL.account.token() : null;
    if (!t) throw new Error('signin');
    return { Authorization: 'Bearer ' + t.id, 'Content-Type': 'application/json' };
  }
  async function cloudPublish(p) {
    const h = await authH(), me = (OL.profile && OL.profile.cur() && OL.profile.cur().acct) || {};
    const body = bare(p); body.by = me.email || ''; body.pub = Date.now();
    let r = await fetch(`${FS()}/bank/${p.id}`, { method: 'PATCH', headers: h, body: JSON.stringify({ fields: { body: { stringValue: JSON.stringify(body) }, subj: { stringValue: p.subj }, updated: { integerValue: String(body.pub) } } }) });
    if (r.status === 403) throw new Error('denied'); if (!r.ok) throw new Error('net');
    for (const k of imgKeys(p)) {
      const d = await imgGet(k); if (!d) continue;
      r = await fetch(`${FS()}/bankimg/${k}`, { method: 'PATCH', headers: h, body: JSON.stringify({ fields: { d: { stringValue: d } } }) });
      if (!r.ok) throw new Error(r.status === 403 ? 'denied' : 'net');
    }
    return body.pub;
  }
  async function cloudRemove(p) {
    const h = await authH();
    const r = await fetch(`${FS()}/bank/${p.id}`, { method: 'DELETE', headers: h }); if (r.status === 403) throw new Error('denied');
    for (const k of imgKeys(p)) await fetch(`${FS()}/bankimg/${k}`, { method: 'DELETE', headers: h }).catch(() => {});
  }
  let pulled = 0;
  async function cloudPull(force) {
    if (!cloudOn() || !navigator.onLine || (!force && Date.now() - pulled < 5 * 60000)) return false;
    pulled = Date.now();
    const r = await fetch(`${FS()}/bank?pageSize=300`); if (!r.ok) return false;
    const j = await r.json(), seen = new Set(), mine = await all();
    for (const d of j.documents || []) {
      try {
        const p = clean(JSON.parse(d.fields.body.stringValue), true); if (!p) continue; seen.add(p.id);
        const old = mine.find(x => x.id === p.id);
        if (old && old.mine) { if (old.pub !== p.pub) { old.status = 'pub'; await put(old); } continue; }   // a moderator's own paper stays editable
        p.cloud = true; p.status = 'pub'; await put(p);
      } catch (e) { /* skip a broken record */ }
    }
    for (const p of mine) if (p.cloud && !p.mine && !p.builtin && !seen.has(p.id)) await del(p);   // withdrawn by a moderator
    return true;
  }
  async function img(p, q, w) {
    if (!(w === 'q' ? q.img : q.aimg)) return '';
    const k = ik(p.id, q.id, w); let d = await imgGet(k);
    if (!d && p.cloud && cloudOn()) {
      try { const r = await fetch(`${FS()}/bankimg/${k}`); if (r.ok) { d = (await r.json()).fields.d.stringValue; if (typeof d === 'string' && /^data:image\/(png|jpeg|webp|gif);base64,[A-Za-z0-9+/=]+$/.test(d)) await imgPut(k, d); else d = ''; } } catch (e) { /* offline */ }
    }
    return typeof d === 'string' && /^data:image\/(png|jpeg|webp|gif);base64,/.test(d) ? d : '';
  }
  async function fillImgs(host, p) {
    for (const el of host.querySelectorAll('[data-img]')) {
      const [qid, w] = el.dataset.img.split('|'), q = p.qs.find(x => x.id === qid); if (!q) continue;
      const d = await img(p, q, w);
      el.innerHTML = d ? `<img src="${d}" alt="${esc(w === 'q' ? __t('Picture for this question', 'මෙම ප්‍රශ්නයේ රූපය', 'இவ்வினாவுக்கான படம்') : __t('Picture of the answer', 'පිළිතුරේ රූපය', 'விடையின் படம்'))}" loading="lazy">` : (p.cloud ? `<small class="sub">${__t('Picture not downloaded yet (offline)', 'රූපය තවම බාගත කර නැත (නොබැඳි)', 'படம் இன்னும் பதிவிறக்கப்படவில்லை (இணைப்பில்லை)')}</small>` : '');
      el.hidden = !d && !p.cloud;
    }
  }

  /* ---------------- files: export and import ---------------- */
  async function exportPaper(p) {
    const imgs = {}; for (const k of imgKeys(p)) imgs[k] = await imgGet(k);
    const blob = new Blob([JSON.stringify({ edulab: 'paper', v: 1, paper: bare(p), imgs })], { type: 'application/json' });
    const name = titleOf(p).replace(/[^\w඀-෿஀-௿ -]+/g, '').trim().replace(/\s+/g, '-').slice(0, 60) + '.edulab.json';
    const file = new File([blob], name, { type: 'application/json' });
    if (navigator.canShare && navigator.canShare({ files: [file] })) { try { await navigator.share({ files: [file], title: titleOf(p) }); return; } catch (e) { if (e.name === 'AbortError') return; } }
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
  }
  async function importFile() {
    const f = await new Promise(ok => { const i = document.createElement('input'); i.type = 'file'; i.accept = '.json,application/json'; i.onchange = () => ok(i.files && i.files[0]); i.click(); });
    if (!f) return null;
    let j; try { j = JSON.parse(await f.text()); } catch (e) { j = null; }
    if (!j || j.edulab !== 'paper' || !j.paper || !Array.isArray(j.paper.qs)) { toast(__t('This is not an EduLab paper file.', 'මෙය EduLab ප්‍රශ්න පත්‍ර ගොනුවක් නොවේ.', 'இது EduLab வினாத்தாள் கோப்பு அல்ல.')); return null; }
    if (f.size > 25e6) { toast(__t('This file is too large.', 'මෙම ගොනුව ඉතා විශාලයි.', 'இந்தக் கோப்பு மிகப் பெரியது.')); return null; }
    const raw = j.paper, p = clean(raw, true); p.imported = Date.now(); p.status = 'file';
    const old = await get(p.id); if (old && (old.mine || old.builtin || p.id !== raw.id)) { p.id = uid(); const map = {}; Object.entries(j.imgs || {}).forEach(([k, d]) => { map[k.replace(/^[^_]+__/, p.id + '__')] = d; }); j.imgs = map; }
    for (const [k, d] of Object.entries(j.imgs || {}).slice(0, 600)) if (typeof d === 'string' && d.length < 3e6 && /^data:image\/(png|jpeg|webp|gif);base64,[A-Za-z0-9+/=]+$/.test(d) && imgKeys(p).includes(k.replace(/^[^_]+__/, p.id + '__'))) await imgPut(k.replace(/^[^_]+__/, p.id + '__'), d);
    await put(p); toast(__t('Paper added', 'ප්‍රශ්න පත්‍රය එක් කළා', 'வினாத்தாள் சேர்க்கப்பட்டது'));
    return p;
  }

  /* built-in papers shipped with the app (e.g. js/sci/model2010.js): added or refreshed when their version changes */
  let seeded = null;
  const seed = () => seeded || (seeded = (async () => {
    for (const sp of OL.seedPapers || []) {
      const old = await get(sp.id); if (old && (old.v || 0) >= sp.v) continue;
      const p = Object.assign({}, sp); delete p.imgs;
      for (const [k, d] of Object.entries(sp.imgs || {})) await imgPut(k, d);
      await put(p);
    }
  })().catch(() => {}));

  /* plain-text copy of a paper, with or without the answers and marking points */
  function asText(p, withAns) {
    const L = [titleOf(p), p.note || '', ''];
    p.qs.forEach((q, i) => { L.push(`${q.n || i + 1}. ${q.text}${q.img ? ' [' + __t('figure', 'රූපය', 'உரு') + ']' : ''}  (${q.m})`); if (q.type === 'mcq') q.opts.forEach((o, k) => o && L.push(`   (${k + 1}) ${o}`)); L.push(''); });
    if (withAns) {
      L.push('', '— ' + __t('Answers', 'පිළිතුරු', 'விடைகள்') + ' —', '');
      p.qs.forEach((q, i) => { L.push(`${q.n || i + 1}. ${q.type === 'mcq' ? `(${+q.ok + 1}) ${q.opts[+q.ok] || ''}` : q.ans}`); ptsOf(q).forEach(pt => L.push(`   • ${pt.t} (${pt.m})`)); if (q.ex) L.push('   ' + q.ex); });
    }
    return L.join('\n');
  }
  async function copyText(txt) {
    try { await navigator.clipboard.writeText(txt); }
    catch (e) { const a = document.createElement('textarea'); a.value = txt; a.style.position = 'fixed'; a.style.opacity = '0'; document.body.appendChild(a); a.select(); try { document.execCommand('copy'); } catch (x) { /* ignore */ } a.remove(); }
    toast(__t('Copied. Paste it anywhere.', 'පිටපත් කළා. ඕනෑම තැනක අලවන්න.', 'பிரதி எடுக்கப்பட்டது. எங்கும் ஒட்டலாம்.'));
  }

  /* ---------------- student: list of papers ---------------- */
  const shell = (title, crumb, inner) => `${crumb ? `<div class="crumb">${crumb}</div>` : ''}<h1 class="title">${title}</h1>${inner}`;
  async function bankPage(page, sub, rest) {
    await seed();
    if (sub === 'p') return paperPage(page, rest);
    const sj = subj(), kind = ['past', 'term', 'model'].includes(sub) ? sub : (OL.get('ol-bank-k', 'past'));
    OL.set('ol-bank-k', kind);
    const draw = async () => {
      const ps = (await all()).filter(p => p.subj === sj && p.kind === kind && (!p.builtin || p.medium === (window.LANG || 'en')) && (p.status !== 'draft' || modOn()) && (p.qs || []).length);
      ps.sort((a, b) => (+b.y || 0) - (+a.y || 0) || (+b.term || 0) - (+a.term || 0) || titleOf(a).localeCompare(titleOf(b)));
      const R = resAll();
      const card = p => { const rs = R[p.id] || [], best = rs.length ? Math.max(...rs.map(r => Math.round(r.got / r.max * 100))) : null;
        return `<a class="bk-card" href="#bank/p/${p.id}"><div class="bk-top"><b>${esc(titleOf(p))}</b>${best !== null ? `<span class="bk-best">${best}%</span>` : ''}</div>
          <small>${[gName(p.g), p.medium ? MED()[p.medium] : '', p.src].filter(Boolean).map(esc).join(' · ')}</small>
          <small>${p.qs.length} ${__t('questions', 'ප්‍රශ්න', 'வினாக்கள்')} · ${marksOf(p)} ${__t('marks', 'ලකුණු', 'புள்ளிகள்')}${p.mins ? ` · ${p.mins} ${__t('min', 'මිනි.', 'நிமி.')}` : ''}${p.status === 'draft' ? ` · <em>${__t('Draft', 'කෙටුම්පත', 'வரைவு')}</em>` : ''}</small></a>`; };
      const byG = g => ps.filter(p => String(p.g) === g);
      page.innerHTML = shell(`${esc(KIND()[kind])} · ${esc(SUBJ()[sj])}`, `<a href="#papers">${__t('Papers', 'ප්‍රශ්න පත්‍ර', 'வினாத்தாள்கள்')}</a>`,
        `<p class="sub">${__t('Papers added by your teachers and moderators, with answers. Questions with choices are marked by the app; for the others you compare with the answer and give yourself the marks.', 'ඔබේ ගුරුවරුන් සහ මධ්‍යස්ථයන් එක් කළ, පිළිතුරු සහිත ප්‍රශ්න පත්‍ර. තේරීම් සහිත ප්‍රශ්න යෙදුම ලකුණු කරයි; අනෙක් ඒවා පිළිතුර සමඟ සසඳා ඔබම ලකුණු දෙන්න.', 'உங்கள் ஆசிரியர்களும் நடுவர்களும் சேர்த்த, விடைகளுடனான வினாத்தாள்கள். தெரிவு வினாக்களைச் செயலி புள்ளியிடும்; மற்றவற்றை விடையுடன் ஒப்பிட்டு நீங்களே புள்ளியிடுக.')}</p>
        <div class="seg ptabs mt" role="tablist">${Object.entries(KIND()).map(([k, l]) => `<a role="tab" href="#bank/${k}" class="${k === kind ? 'on' : ''}" aria-selected="${k === kind}">${esc(l)}</a>`).join('')}</div>
        ${ps.length ? ['11', '10'].map(g => byG(g).length ? `<section class="mt"><div class="h3">${esc(gName(g))}</div><div class="bk-list">${byG(g).map(card).join('')}</div></section>` : '').join('')
          : `<section class="card mt bk-empty"><p class="sub">${__t('No papers here yet. When a moderator shares a paper, it appears here. You can also add a paper file you received.', 'තවම මෙහි ප්‍රශ්න පත්‍ර නැත. මධ්‍යස්ථයෙකු ප්‍රශ්න පත්‍රයක් බෙදා ගත් විට එය මෙහි දිස් වේ. ඔබට ලැබුණු ප්‍රශ්න පත්‍ර ගොනුවක් ද එක් කළ හැක.', 'இங்கு இன்னும் வினாத்தாள்கள் இல்லை. நடுவர் ஒருவர் பகிர்ந்தால் இங்கே தோன்றும். நீங்கள் பெற்ற வினாத்தாள் கோப்பையும் சேர்க்கலாம்.')}</p></section>`}
        <div class="row mt" style="gap:8px;flex-wrap:wrap"><button type="button" class="btn sm" id="bkImp">${__t('Add a paper file', 'ප්‍රශ්න පත්‍ර ගොනුවක් එක් කරන්න', 'வினாத்தாள் கோப்பைச் சேர்க்க')}</button>${cloudOn() ? `<button type="button" class="btn sm ghost" id="bkSync">↻ ${__t('Check for new papers', 'නව ප්‍රශ්න පත්‍ර පරීක්ෂා කරන්න', 'புதிய வினாத்தாள்களைப் பார்க்க')}</button>` : ''}${modOn() ? `<a class="btn sm ghost" href="#mod">✎ ${__t('Moderator tools', 'මධ්‍යස්ථ මෙවලම්', 'நடுவர் கருவிகள்')}</a>` : ''}</div>`);
      $('#bkImp').onclick = async () => { const p = await importFile(); if (p) { if (p.subj !== sj) OL.set('ol-subj', p.subj); location.hash = '#bank/p/' + p.id; } };
      const sy = $('#bkSync'); if (sy) sy.onclick = async () => { sy.disabled = true; const ok = await cloudPull(true).catch(() => false); if (!ok) toast(__t('Could not reach the server. Check the internet connection.', 'සේවාදායකයට සම්බන්ධ විය නොහැක. අන්තර්ජාල සම්බන්ධතාව පරීක්ෂා කරන්න.', 'சேவையகத்தை அடைய முடியவில்லை. இணைய இணைப்பைச் சரிபார்க்க.')); draw(); };
    };
    await draw();
    cloudPull(false).then(ch => { if (ch && location.hash.startsWith('#bank') && !location.hash.startsWith('#bank/p')) draw(); }).catch(() => {});
  }

  /* ---------------- student: writing and marking a paper ---------------- */
  const qHTML = (p, q, i, mode, run) => {
    const mcq = q.type === 'mcq', pick = run && run.ans ? run.ans[q.id] : undefined;
    const right = mcq && pick === +q.ok;
    const opts = mcq ? `<div class="opts bk-opts">${(q.opts || []).map((o, k) => o === '' ? '' : `<button type="button" class="opt${pick === k ? ' sel' : ''}${mode !== 'write' && k === +q.ok ? ' right' : ''}${mode !== 'write' && pick === k && k !== +q.ok ? ' wrong' : ''}" data-q="${q.id}" data-k="${k}"${mode !== 'write' ? ' disabled' : ''} aria-pressed="${pick === k}"><span class="k">(${k + 1})</span><span>${esc(o)}</span></button>`).join('')}</div>` : '';
    const ansBox = mode === 'write' ? '' : `<div class="bk-ans"><div class="pa-a"><span>${__t('Answer', 'පිළිතුර', 'விடை')}</span>${mcq ? `<b>(${+q.ok + 1}) ${esc((q.opts || [])[+q.ok] || '')}</b>` : q.ans ? `<b>${nl(q.ans)}</b>` : ''}</div>
      ${q.aimg ? `<div class="bk-img" data-img="${q.id}|a"></div>` : ''}${q.ex ? `<p class="bk-ex">${nl(q.ex)}</p>` : ''}${mode !== 'mark' && ptsOf(q).length ? `<ul class="bk-ptl">${ptsOf(q).map(pt => `<li>${esc(pt.t)} <b>(${pt.m})</b></li>`).join('')}</ul>` : ''}
      ${mode === 'mark' ? (mcq ? `<p class="bk-auto ${right ? 'ok' : 'no'}">${right ? '✓ ' + __t('Correct', 'නිවැරදියි', 'சரி') : pick === undefined ? '– ' + __t('Not answered', 'පිළිතුරු දී නැත', 'விடையளிக்கவில்லை') : '✗ ' + __t('Not correct', 'නිවැරදි නැත', 'சரியல்ல')} · ${right ? q.m : 0}/${q.m}</p>`
        : ptsOf(q).length ? `<fieldset class="bk-pts"><legend>${__t('Tick each point your answer has', 'ඔබේ පිළිතුරේ ඇති සෑම කරුණක්ම සලකුණු කරන්න', 'உங்கள் விடையிலுள்ள ஒவ்வொரு கருத்தையும் குறிக்க')}</legend>${ptsOf(q).map((pt, j) => `<label><input type="checkbox" data-pt="${q.id}" data-j="${j}"${(run.tick && run.tick[q.id] || []).includes(j) ? ' checked' : ''}><span>${esc(pt.t)}</span><b>${pt.m}</b></label>`).join('')}<small class="sub">${__t('Your marks', 'ඔබේ ලකුණු', 'உங்கள் புள்ளிகள்')}: <b data-ptot="${q.id}">${run.got[q.id] || 0}</b>/${q.m}</small></fieldset>`
        : `<label class="bk-mk">${__t('Your marks', 'ඔබේ ලකුණු', 'உங்கள் புள்ளிகள்')} <input type="number" min="0" max="${q.m}" step="1" inputmode="numeric" data-mk="${q.id}" value="${run.got[q.id] == null ? '' : run.got[q.id]}" placeholder="–"> <small>/ ${q.m}</small></label>`)
        : mode === 'read' ? '' : `<p class="bk-auto">${__t('Marks', 'ලකුණු', 'புள்ளிகள்')}: ${mcq ? (right ? q.m : 0) : (run && run.got[q.id] != null ? run.got[q.id] : '–')}/${q.m}</p>`}
      <small class="sub">${esc(topicName(p.subj, q.topic))}${subName(p.subj, q) ? ' › ' + esc(subName(p.subj, q)) : ''}</small></div>`;
    return `<article class="card bk-q mt" id="q-${q.id}"><div class="bk-qh"><b>${esc(q.n || i + 1)}</b>${+q.mins ? `<span class="bk-qt">⏱ ${q.mins} ${__t('min', 'මිනි.', 'நிமி.')}</span>` : ''}<small>${q.m} ${q.m === 1 ? __t('mark', 'ලකුණ', 'புள்ளி') : __t('marks', 'ලකුණු', 'புள்ளிகள்')}</small></div>
      ${q.text ? `<div class="bk-text">${nl(q.text)}</div>` : ''}${q.img ? `<div class="bk-img" data-img="${q.id}|q"></div>` : ''}${opts}
      ${!mcq && mode === 'write' ? `<p class="bk-hint">✎ ${__t('Write this answer on paper.', 'මෙම පිළිතුර කඩදාසියක ලියන්න.', 'இந்த விடையைத் தாளில் எழுதுக.')}</p>` : ''}${ansBox}</article>`;
  };
  let tick = null;
  async function paperPage(page, id) {
    clearInterval(tick);
    const p = await get(id);
    if (!p) { page.innerHTML = shell(__t('Paper not found', 'ප්‍රශ්න පත්‍රය හමු නොවීය', 'வினாத்தாள் கிடைக்கவில்லை'), `<a href="#bank">${__t('Papers', 'ප්‍රශ්න පත්‍ර', 'வினாத்தாள்கள்')}</a>`, `<p class="sub">${__t('It may have been removed by the moderator.', 'මධ්‍යස්ථයා එය ඉවත් කර ඇති විය හැක.', 'நடுவர் அதை நீக்கியிருக்கலாம்.')}</p>`); return; }
    if (p.subj !== subj()) OL.set('ol-subj', p.subj);
    let run = runGet(); if (run && run.id !== id) run = null;
    const crumb = `<a href="#bank/${p.kind}">${esc(KIND()[p.kind])}</a>`, max = marksOf(p);
    const meta = [SUBJ()[p.subj], gName(p.g), p.medium ? MED()[p.medium] : '', p.src].filter(Boolean).map(esc).join(' · ');
    const rs = resAll()[p.id] || [];
    if (!run) {
      page.innerHTML = shell(esc(titleOf(p)), crumb, `<p class="sub">${meta}</p>${p.note ? `<p class="pnote bk-note">${esc(p.note)}</p>` : ''}
        <section class="card mt"><div class="tnums"><div><b>${p.qs.length}</b><span>${__t('questions', 'ප්‍රශ්න', 'வினாக்கள்')}</span></div><div><b>${max}</b><span>${__t('marks', 'ලකුණු', 'புள்ளிகள்')}</span></div>${p.mins ? `<div><b>${p.mins}</b><span>${__t('minutes', 'මිනිත්තු', 'நிமிடங்கள்')}</span></div>` : ''}</div>
          ${rs.length ? `<p class="sub mt">${__t('Your results', 'ඔබේ ප්‍රතිඵල', 'உங்கள் முடிவுகள்')}: ${rs.slice(-5).map(r => `${Math.round(r.got / r.max * 100)}%`).join(' · ')}</p>` : ''}
          <div class="row mt" style="gap:8px;flex-wrap:wrap"><button type="button" class="btn pri" id="bkGo">⏱ ${__t('Write the paper', 'ප්‍රශ්න පත්‍රය ලියන්න', 'வினாத்தாளை எழுதுக')}</button>${p.qs.some(q => +q.mins) ? `<button type="button" class="btn" id="bkOne">⏱ ${__t('One question at a time, timed', 'වරකට එක් ප්‍රශ්නයක්, කාලය සමඟ', 'ஒரு நேரத்தில் ஒரு வினா, நேரத்துடன்')}</button>` : ''}<button type="button" class="btn" id="bkRead">${__t('Read with answers', 'පිළිතුරු සමඟ කියවන්න', 'விடைகளுடன் வாசிக்க')}</button></div>
          <div class="row mt bk-share" style="gap:8px;flex-wrap:wrap"><button type="button" class="btn sm ghost" id="bkCopyQ">⧉ ${__t('Copy the paper', 'ප්‍රශ්න පත්‍රය පිටපත් කරන්න', 'வினாத்தாளைப் பிரதி எடுக்க')}</button><button type="button" class="btn sm ghost" id="bkCopyA">⧉ ${__t('Copy with answers', 'පිළිතුරු සමඟ පිටපත් කරන්න', 'விடைகளுடன் பிரதி எடுக்க')}</button><button type="button" class="btn sm ghost" id="bkPrint">🖨 ${__t('Print with answers', 'පිළිතුරු සමඟ මුද්‍රණය', 'விடைகளுடன் அச்சிடுக')}</button></div>
          ${p.mine && modOn() ? `<a class="btn sm ghost mt" href="#mod/e/${p.id}">✎ ${__t('Edit this paper', 'මෙම ප්‍රශ්න පත්‍රය සංස්කරණය කරන්න', 'இவ்வினாத்தாளைத் திருத்துக')}</a>` : ''}</section>`);
      { const one = $('#bkOne'); if (one) one.onclick = () => { runSet({ id, start: Date.now(), ans: {}, got: {}, phase: 'write', one: true, i: 0, qStart: Date.now() }); paperPage(page, id); window.scrollTo(0, 0); }; }
      $('#bkGo').onclick = () => { runSet({ id, start: Date.now(), ans: {}, got: {}, phase: 'write' }); paperPage(page, id); window.scrollTo(0, 0); };
      const readAll = () => { page.innerHTML = shell(esc(titleOf(p)), crumb, `<p class="sub">${meta}</p>${p.note ? `<p class="pnote bk-note">${esc(p.note)}</p>` : ''}${p.qs.map((q, i) => qHTML(p, q, i, 'read', { ans: {}, got: {} })).join('')}`); window.scrollTo(0, 0); return fillImgs(page, p); };
      $('#bkRead').onclick = readAll;
      $('#bkCopyQ').onclick = () => copyText(asText(p, false));
      $('#bkCopyA').onclick = () => copyText(asText(p, true));
      $('#bkPrint').onclick = async () => { await readAll(); document.body.classList.add('print-bank'); setTimeout(() => { window.print(); setTimeout(() => document.body.classList.remove('print-bank'), 500); }, 300); };
      return;
    }
    const save = () => runSet(run);
    if (run.phase === 'write' && run.one) {
      /* one question at a time: each question has its own countdown; when it runs out the next one opens */
      const q = p.qs[run.i], qms = (+q.mins || 0) * 60000, qleft = () => qms ? qms - (Date.now() - run.qStart) : null;
      const fmt = l => { const s2 = Math.max(0, Math.ceil(l / 1000)); return `${Math.floor(s2 / 60)}:${String(s2 % 60).padStart(2, '0')}`; };
      const go = k => { clearInterval(tick); if (k >= p.qs.length) { run.phase = 'mark'; run.used = Math.round((Date.now() - run.start) / 60000); save(); paperPage(page, id); window.scrollTo(0, 0); return; } run.i = k; run.qStart = Date.now(); save(); paperPage(page, id); window.scrollTo(0, 0); };
      page.innerHTML = shell(esc(titleOf(p)), crumb, `<div class="bk-bar"><span id="bkQClock">${qms ? fmt(qleft()) : '–'}</span><small class="bk-qof">${__t(`Question ${run.i + 1} of ${p.qs.length}`, `ප්‍රශ්න ${p.qs.length} න් ${run.i + 1}`, `வினா ${run.i + 1} / ${p.qs.length}`)}</small><button type="button" class="btn sm pri" id="bkNextQ">${run.i < p.qs.length - 1 ? __t('Next question', 'ඊළඟ ප්‍රශ්නය', 'அடுத்த வினா') + ' →' : __t('Finish and mark', 'අවසන් කර ලකුණු කරන්න', 'முடித்துப் புள்ளியிடுக')}</button></div>
        <div class="bar mt" aria-hidden="true"><i style="width:${Math.round(run.i / p.qs.length * 100)}%"></i></div>
        ${qHTML(p, q, run.i, 'write', run)}`);
      fillImgs(page, p);
      page.querySelectorAll('.opt[data-q]').forEach(b => b.onclick = () => { run.ans[b.dataset.q] = +b.dataset.k; save(); page.querySelectorAll(`.opt[data-q="${b.dataset.q}"]`).forEach(o => { const on = o === b; o.classList.toggle('sel', on); o.setAttribute('aria-pressed', String(on)); }); });
      $('#bkNextQ').onclick = () => go(run.i + 1);
      if (qms) tick = setInterval(() => { const c = $('#bkQClock'); if (!c || !document.body.contains(c)) { clearInterval(tick); return; } const l = qleft(); c.textContent = fmt(l); c.classList.toggle('low', l < 30000); if (l <= 0) { toast(__t('Time for this question is up.', 'මෙම ප්‍රශ්නයේ කාලය අවසන්.', 'இவ்வினாவின் நேரம் முடிந்தது.')); go(run.i + 1); } }, 1000);
      return;
    }
    if (run.phase === 'write') {
      const left = () => p.mins ? p.mins * 60000 - (Date.now() - run.start) : null;
      const clock = () => { const l = left(); if (l === null) return ''; const s = Math.max(0, Math.ceil(l / 1000)); return `${Math.floor(s / 3600) ? Math.floor(s / 3600) + ':' : ''}${String(Math.floor(s % 3600 / 60)).padStart(Math.floor(s / 3600) ? 2 : 1, '0')}:${String(s % 60).padStart(2, '0')}`; };
      page.innerHTML = shell(esc(titleOf(p)), crumb, `<div class="bk-bar"><span id="bkClock">${clock()}</span><button type="button" class="btn sm pri" id="bkFin">${__t('Finish and mark', 'අවසන් කර ලකුණු කරන්න', 'முடித்துப் புள்ளியிடுக')}</button></div>
        ${p.qs.map((q, i) => qHTML(p, q, i, 'write', run)).join('')}
        <button type="button" class="btn pri mt" id="bkFin2">${__t('Finish and mark', 'අවසන් කර ලකුණු කරන්න', 'முடித்துப் புள்ளியிடுக')}</button>
        <button type="button" class="btn ghost mt" id="bkQuit">${__t('Stop without saving', 'සුරැකීමෙන් තොරව නවත්වන්න', 'சேமிக்காமல் நிறுத்துக')}</button>`);
      fillImgs(page, p);
      page.querySelectorAll('.opt[data-q]').forEach(b => b.onclick = () => { run.ans[b.dataset.q] = +b.dataset.k; save(); page.querySelectorAll(`.opt[data-q="${b.dataset.q}"]`).forEach(o => { const on = o === b; o.classList.toggle('sel', on); o.setAttribute('aria-pressed', String(on)); }); });
      const fin = () => { clearInterval(tick); run.phase = 'mark'; run.used = Math.round((Date.now() - run.start) / 60000); save(); paperPage(page, id); window.scrollTo(0, 0); };
      $('#bkFin').onclick = fin; $('#bkFin2').onclick = fin;
      $('#bkQuit').onclick = () => { if (confirm(__t('Stop this paper? Your answers will not be saved.', 'මෙම ප්‍රශ්න පත්‍රය නවත්වන්නද? ඔබේ පිළිතුරු සුරැකෙන්නේ නැත.', 'இவ்வினாத்தாளை நிறுத்தவா? உங்கள் விடைகள் சேமிக்கப்படாது.'))) { clearInterval(tick); runSet(null); paperPage(page, id); } };
      if (p.mins) tick = setInterval(() => { const c = $('#bkClock'); if (!c || !document.body.contains(c)) { clearInterval(tick); return; } c.textContent = clock(); if (left() <= 0) { toast(__t('Time is up. Pens down!', 'කාලය අවසන්. පෑන් පහත තබන්න!', 'நேரம் முடிந்தது. பேனாக்களை வையுங்கள்!')); fin(); } }, 1000);
      return;
    }
    if (run.phase === 'mark') {
      const total = () => p.qs.reduce((a, q) => a + (q.type === 'mcq' ? (run.ans[q.id] === +q.ok ? +q.m : 0) : (+run.got[q.id] || 0)), 0);
      page.innerHTML = shell(esc(titleOf(p)), crumb, `<section class="card mt"><div class="h3">${__t('Mark your answers', 'ඔබේ පිළිතුරු ලකුණු කරන්න', 'உங்கள் விடைகளைப் புள்ளியிடுக')}</div>
          <p class="sub">${__t('Questions with choices are already marked. For each written answer, compare with the answer below and enter your marks.', 'තේරීම් සහිත ප්‍රශ්න දැනටමත් ලකුණු කර ඇත. ලිඛිත පිළිතුරු එකිනෙක පහත පිළිතුර සමඟ සසඳා ඔබේ ලකුණු ඇතුළත් කරන්න.', 'தெரிவு வினாக்கள் ஏற்கனவே புள்ளியிடப்பட்டுள்ளன. ஒவ்வொரு எழுத்து விடையையும் கீழுள்ள விடையுடன் ஒப்பிட்டுப் புள்ளிகளை உள்ளிடுக.')}</p>
          <div class="tnums"><div><b id="bkTot">${total()}/${max}</b><span>${__t('Total so far', 'මෙතෙක් එකතුව', 'இதுவரை மொத்தம்')}</span></div></div></section>
        ${p.qs.map((q, i) => qHTML(p, q, i, 'mark', run)).join('')}
        <button type="button" class="btn pri mt" id="bkSave">${__t('Save result', 'ප්‍රතිඵලය සුරකින්න', 'முடிவைச் சேமிக்க')}</button>`);
      fillImgs(page, p);
      page.querySelectorAll('[data-pt]').forEach(c => c.onchange = () => { const q = p.qs.find(x => x.id === c.dataset.pt), P = ptsOf(q); run.tick = run.tick || {};
        run.tick[q.id] = [...page.querySelectorAll(`[data-pt="${q.id}"]`)].filter(x => x.checked).map(x => +x.dataset.j);
        run.got[q.id] = Math.min(+q.m, run.tick[q.id].reduce((t, j) => t + P[j].m, 0)); save(); page.querySelector(`[data-ptot="${q.id}"]`).textContent = run.got[q.id]; $('#bkTot').textContent = `${total()}/${max}`; });
      page.querySelectorAll('[data-mk]').forEach(e => e.oninput = () => { const q = p.qs.find(x => x.id === e.dataset.mk); run.got[q.id] = e.value === '' ? null : Math.max(0, Math.min(+q.m, Math.round(+e.value) || 0)); save(); $('#bkTot').textContent = `${total()}/${max}`; });
      $('#bkSave').onclick = () => {
        const tp = {}; p.qs.forEach(q => { const g = q.type === 'mcq' ? (run.ans[q.id] === +q.ok ? +q.m : 0) : (+run.got[q.id] || 0); const k = q.topic || ''; tp[k] = tp[k] || [0, 0]; tp[k][0] += g; tp[k][1] += +q.m; });
        const r = { t: Date.now(), got: total(), max, mins: run.used || 0, topics: tp, ans: run.ans, gotQ: run.got };
        resAdd(p.id, r); runSet(null);
        if (OL.fx && max && r.got / max >= 0.75) setTimeout(OL.fx.confetti, 250);
        resultPage(page, p, r);
      };
      return;
    }
  }
  function resultPage(page, p, r) {
    const pc = r.max ? Math.round(r.got / r.max * 100) : 0;
    const rows = Object.entries(r.topics).map(([k, v]) => ({ k, pc: v[1] ? Math.round(v[0] / v[1] * 100) : 0, v })).sort((a, b) => a.pc - b.pc);
    page.innerHTML = shell(esc(titleOf(p)), `<a href="#bank/${p.kind}">${esc(KIND()[p.kind])}</a>`, `<section class="card mt bk-res"><div class="bk-score"><b>${r.got}/${r.max}</b><span>${pc}%</span></div>
        <p class="sub">${r.mins ? __t(`Written in ${r.mins} minutes.`, `මිනිත්තු ${r.mins} කින් ලියා ඇත.`, `${r.mins} நிமிடங்களில் எழுதப்பட்டது.`) : ''}</p></section>
      <section class="card mt"><div class="h3">${__t('By topic, weakest first', 'මාතෘකා අනුව, දුර්වලම ඒවා මුලින්', 'தலைப்பு வாரியாக, பலவீனமானவை முதலில்')}</div>
        ${rows.map(x => { const h = topicHref(p.subj, x.k); return `<div class="bk-trow"><span>${h ? `<a href="${h}">${esc(topicName(p.subj, x.k))}</a>` : esc(topicName(p.subj, x.k))}</span><span class="bar"><i style="width:${x.pc}%"></i></span><b>${x.v[0]}/${x.v[1]}</b></div>`; }).join('')}</section>
      <div class="row mt" style="gap:8px;flex-wrap:wrap"><button type="button" class="btn" id="bkRev">${__t('See the answers', 'පිළිතුරු බලන්න', 'விடைகளைப் பார்க்க')}</button><a class="btn ghost" href="#bank/${p.kind}">${__t('More papers', 'තවත් ප්‍රශ්න පත්‍ර', 'மேலும் வினாத்தாள்கள்')}</a></div>`);
    $('#bkRev').onclick = () => { page.innerHTML = shell(esc(titleOf(p)), `<a href="#bank/${p.kind}">${esc(KIND()[p.kind])}</a>`, p.qs.map((q, i) => qHTML(p, q, i, 'review', { ans: r.ans || {}, got: r.gotQ || {} })).join('')); fillImgs(page, p); window.scrollTo(0, 0); };
    window.scrollTo(0, 0);
  }

  /* ---------------- moderator ---------------- */
  const newPaper = () => ({ id: uid(), v: 1, mine: true, status: 'draft', subj: subj(), kind: 'past', g: '11', y: new Date().getFullYear() - 1, term: 1, part: 'I', medium: (window.LANG || 'en'), mins: 120, src: '', title: '', rights: false, qs: [], updated: Date.now() });
  const newQ = (p, type) => { const n = p.qs.length + 1; return { id: uid(), n: String(n), m: type === 'mcq' ? 1 : 2, type, text: '', img: false, opts: type === 'mcq' ? ['', '', '', ''] : [], ok: 0, ans: '', aimg: false, ex: '', topic: (p.qs[p.qs.length - 1] || {}).topic || '' }; };
  const ERR = e => e && e.message === 'denied' ? __t('Your account is not allowed to publish. Ask the app owner to add your email to the moderators list.', 'ඔබේ ගිණුමට ප්‍රකාශ කිරීමට අවසර නැත. ඔබේ ඊමේල් ලිපිනය මධ්‍යස්ථ ලැයිස්තුවට එක් කරන ලෙස යෙදුමේ හිමිකරුගෙන් ඉල්ලන්න.', 'உங்கள் கணக்கு வெளியிட அனுமதிக்கப்படவில்லை. உங்கள் மின்னஞ்சலை நடுவர் பட்டியலில் சேர்க்கச் செயலி உரிமையாளரிடம் கேளுங்கள்.')
    : e && e.message === 'signin' ? __t('Sign in first (Settings → Profiles) to publish.', 'ප්‍රකාශ කිරීමට පළමුව පුරනය වන්න (සැකසීම් → පැතිකඩ).', 'வெளியிட முதலில் உள்நுழைக (அமைப்புகள் → சுயவிவரங்கள்).')
      : __t('Could not reach the server. Check the internet connection.', 'සේවාදායකයට සම්බන්ධ විය නොහැක. අන්තර්ජාල සම්බන්ධතාව පරීක්ෂා කරන්න.', 'சேவையகத்தை அடைய முடியவில்லை. இணைய இணைப்பைச் சரிபார்க்க.');

  async function modPage(page, sub, rest) {
    if (!modOn()) {
      page.innerHTML = shell(__t('Moderator tools', 'මධ්‍යස්ථ මෙවලම්', 'நடுவர் கருவிகள்'), '', `<section class="card mt"><p class="sub">${__t('For teachers who add past papers, term test papers and model papers with answers for their students. Turn this on only on a teacher’s device.', 'තම සිසුන් සඳහා පිළිතුරු සහිතව පසුගිය ප්‍රශ්න පත්‍ර, වාර පරීක්ෂණ සහ ආදර්ශ ප්‍රශ්න පත්‍ර එක් කරන ගුරුවරුන් සඳහා. මෙය ගුරුවරයෙකුගේ උපාංගයක පමණක් සක්‍රිය කරන්න.', 'தம் மாணவர்களுக்காக விடைகளுடன் கடந்தகால, தவணை, மாதிரி வினாத்தாள்களைச் சேர்க்கும் ஆசிரியர்களுக்கு. ஆசிரியரின் சாதனத்தில் மட்டும் இயக்குக.')}</p>
        <button type="button" class="btn pri" id="mdOn">${__t('Turn on moderator tools', 'මධ්‍යස්ථ මෙවලම් සක්‍රිය කරන්න', 'நடுவர் கருவிகளை இயக்குக')}</button></section>`);
      $('#mdOn').onclick = () => { OL.set('ol-mod', '1'); modPage(page, sub, rest); };
      return;
    }
    if (sub === 'e') return editor(page, rest);
    const mine = (await all()).filter(p => p.mine).sort((a, b) => b.updated - a.updated);
    const me = OL.profile && OL.profile.cur() && OL.profile.cur().acct;
    const st = p => p.status === 'pub' ? `<span class="bk-st pub">${__t('Published', 'ප්‍රකාශිතයි', 'வெளியிடப்பட்டது')}</span>` : `<span class="bk-st">${__t('Draft', 'කෙටුම්පත', 'வரைவு')}</span>`;
    page.innerHTML = shell(__t('Moderator tools', 'මධ්‍යස්ථ මෙවලම්', 'நடுவர் கருவிகள்'), `<a href="#bank">${__t('Papers', 'ප්‍රශ්න පත්‍ර', 'வினாத்தாள்கள்')}</a>`,
      `<p class="sub">${__t('Add a paper, then add its questions one by one with a picture if needed, the answer, the marks and the topic. Share it with students as a file, or publish it to everyone using the app.', 'ප්‍රශ්න පත්‍රයක් එක් කර, පසුව අවශ්‍ය නම් රූපයක්, පිළිතුර, ලකුණු සහ මාතෘකාව සමඟ ප්‍රශ්න එකින් එක එක් කරන්න. එය ගොනුවක් ලෙස සිසුන් සමඟ බෙදා ගන්න, නැතහොත් යෙදුම භාවිත කරන සියලු දෙනාට ප්‍රකාශ කරන්න.', 'வினாத்தாளைச் சேர்த்து, அதன் வினாக்களைத் தேவையெனில் படம், விடை, புள்ளிகள், தலைப்புடன் ஒவ்வொன்றாகச் சேர்க்க. கோப்பாக மாணவருடன் பகிரலாம், அல்லது செயலியைப் பயன்படுத்தும் அனைவருக்கும் வெளியிடலாம்.')}</p>
      <div class="row mt" style="gap:8px;flex-wrap:wrap"><button type="button" class="btn pri" id="mdNew">+ ${__t('New paper', 'නව ප්‍රශ්න පත්‍රයක්', 'புதிய வினாத்தாள்')}</button><button type="button" class="btn" id="mdImp">${__t('Open a paper file', 'ප්‍රශ්න පත්‍ර ගොනුවක් විවෘත කරන්න', 'வினாத்தாள் கோப்பைத் திறக்க')}</button></div>
      <section class="card mt"><div class="h3">${__t('My papers', 'මගේ ප්‍රශ්න පත්‍ර', 'எனது வினாத்தாள்கள்')}</div>
        ${mine.length ? `<div class="bk-list">${mine.map(p => `<a class="bk-card" href="#mod/e/${p.id}"><div class="bk-top"><b>${esc(titleOf(p))}</b>${st(p)}</div><small>${esc(SUBJ()[p.subj])} · ${esc(KIND1()[p.kind])} · ${p.qs.length} ${__t('questions', 'ප්‍රශ්න', 'வினாக்கள்')} · ${marksOf(p)} ${__t('marks', 'ලකුණු', 'புள்ளிகள்')}</small></a>`).join('')}</div>` : `<p class="sub">${__t('No papers yet.', 'තවම ප්‍රශ්න පත්‍ර නැත.', 'இன்னும் வினாத்தாள்கள் இல்லை.')}</p>`}</section>
      <section class="card mt"><div class="h3">${__t('Publishing', 'ප්‍රකාශ කිරීම', 'வெளியிடுதல்')}</div>
        <p class="sub">${cloudOn() ? (me && me.email ? __t(`Signed in as ${me.email}. Only emails on the app owner’s moderators list can publish.`, `${me.email} ලෙස පුරනය වී ඇත. ප්‍රකාශ කළ හැක්කේ යෙදුමේ හිමිකරුගේ මධ්‍යස්ථ ලැයිස්තුවේ ඇති ඊමේල්වලට පමණි.`, `${me.email} ஆக உள்நுழைந்துள்ளீர்கள். செயலி உரிமையாளரின் நடுவர் பட்டியலிலுள்ள மின்னஞ்சல்கள் மட்டுமே வெளியிடலாம்.`) : __t('Sign in with your teacher account (Settings → Profiles) to publish.', 'ප්‍රකාශ කිරීමට ඔබේ ගුරු ගිණුමෙන් පුරනය වන්න (සැකසීම් → පැතිකඩ).', 'வெளியிட உங்கள் ஆசிரியர் கணக்கில் உள்நுழைக (அமைப்புகள் → சுயவிவரங்கள்).'))
          : __t('Online publishing is not set up in this copy of the app. Share papers as files: students add them in Papers → Paper bank.', 'මෙම යෙදුම් පිටපතේ මාර්ගගත ප්‍රකාශනය සකසා නැත. ප්‍රශ්න පත්‍ර ගොනු ලෙස බෙදා ගන්න: සිසුන් ඒවා ප්‍රශ්න පත්‍ර → ප්‍රශ්න පත්‍ර බැංකුවේ එක් කරයි.', 'இச்செயலிப் பிரதியில் இணைய வெளியீடு அமைக்கப்படவில்லை. வினாத்தாள்களைக் கோப்புகளாகப் பகிர்க: மாணவர்கள் வினாத்தாள்கள் → வினாத்தாள் வங்கியில் சேர்ப்பர்.')}</p>
        <p class="sub">${__t('Publish real past papers and term papers only when you have permission from whoever owns them (for example the Department of Examinations, the province or the school).', 'සැබෑ පසුගිය ප්‍රශ්න පත්‍ර සහ වාර ප්‍රශ්න පත්‍ර ප්‍රකාශ කරන්න ඒවායේ හිමිකරුගේ (උදා: විභාග දෙපාර්තමේන්තුව, පළාත හෝ පාසල) අවසරය ඇති විට පමණි.', 'உண்மையான கடந்தகால, தவணை வினாத்தாள்களை அவற்றின் உரிமையாளரின் (உ-ம்: பரீட்சைத் திணைக்களம், மாகாணம், பாடசாலை) அனுமதி இருந்தால் மட்டுமே வெளியிடுக.')}</p>
        <button type="button" class="btn sm ghost" id="mdOff">${__t('Turn off moderator tools', 'මධ්‍යස්ථ මෙවලම් අක්‍රිය කරන්න', 'நடுவர் கருவிகளை அணைக்க')}</button></section>`);
    $('#mdNew').onclick = async () => { const p = newPaper(); await put(p); location.hash = '#mod/e/' + p.id; };
    $('#mdImp').onclick = async () => { const p = await importFile(); if (p) { p.mine = true; p.status = 'draft'; await put(p); location.hash = '#mod/e/' + p.id; } };
    $('#mdOff').onclick = () => { OL.set('ol-mod', ''); location.hash = '#bank'; };
  }

  async function editor(page, id) {
    const p = await get(id);
    if (!p || !p.mine) { location.replace('#mod'); return; }
    let timer = null;
    const save = (now) => { p.updated = Date.now(); clearTimeout(timer); const go = () => put(p).then(() => { const s = $('#mdSaved'); if (s) s.textContent = __t('Saved on this device', 'මෙම උපාංගයේ සුරැකිණි', 'இச்சாதனத்தில் சேமிக்கப்பட்டது'); }); if (now) return go(); timer = setTimeout(go, 400); };
    const opt = (cur, list) => list.map(([v, l]) => `<option value="${v}"${String(cur) === String(v) ? ' selected' : ''}>${esc(l)}</option>`).join('');
    const yrs = []; for (let y = new Date().getFullYear(); y >= 2000; y--) yrs.push([y, y]);
    const metaHTML = () => `<section class="card mt md-meta"><div class="h3">${__t('About the paper', 'ප්‍රශ්න පත්‍රය ගැන', 'வினாத்தாள் பற்றி')}</div>
      <div class="md-grid">
        ${OL.APP === 'maths' ? '' : `<label>${__t('Subject', 'විෂය', 'பாடம்')}<select data-m="subj">${opt(p.subj, Object.entries(SUBJ()).filter(([k]) => OL.APP !== 'ms' || k === 'maths' || k === 'sci'))}</select></label>`}
        <label>${__t('Type', 'වර්ගය', 'வகை')}<select data-m="kind">${opt(p.kind, Object.entries(KIND1()))}</select></label>
        <label>${__t('Grade', 'ශ්‍රේණිය', 'தரம்')}<select data-m="g">${opt(p.g, [['10', gName('10')], ['11', gName('11')]])}</select></label>
        <label>${__t('Year', 'වර්ෂය', 'ஆண்டு')}<select data-m="y">${opt(p.y, yrs)}</select></label>
        ${p.kind === 'term' ? `<label>${__t('Term', 'වාරය', 'தவணை')}<select data-m="term">${opt(p.term, [[1, termName(1)], [2, termName(2)], [3, termName(3)]])}</select></label>` : ''}
        <label>${__t('Paper', 'පත්‍රය', 'பகுதி')}<select data-m="part">${opt(p.part, [['', '—'], ['I', 'I'], ['II', 'II'], ['III', 'III']])}</select></label>
        <label>${__t('Medium', 'මාධ්‍යය', 'மொழிமூலம்')}<select data-m="medium">${opt(p.medium, Object.entries(MED()))}</select></label>
        <label>${__t('Time (minutes)', 'කාලය (මිනිත්තු)', 'நேரம் (நிமிடம்)')}<input type="number" min="0" max="300" inputmode="numeric" data-m="mins" value="${p.mins || ''}"></label>
      </div>
      <label class="md-wide">${__t('School, province or source', 'පාසල, පළාත හෝ මූලාශ්‍රය', 'பாடசாலை, மாகாணம் அல்லது மூலம்')}<input type="text" data-m="src" value="${esc(p.src)}" placeholder="${__t('e.g. Western Province', 'උදා: බස්නාහිර පළාත', 'உ-ம்: மேல் மாகாணம்')}"></label>
      <label class="md-wide">${__t('Title (leave empty for an automatic title)', 'මාතෘකාව (ස්වයංක්‍රීය මාතෘකාවකට හිස්ව තබන්න)', 'தலைப்பு (தானியங்கித் தலைப்புக்கு வெறுமையாக விடுக)')}<input type="text" data-m="title" value="${esc(p.title)}" placeholder="${esc(autoTitle(p))}"></label>
      ${(() => { const pr = OL.exams && OL.exams[p.subj] && OL.exams[p.subj][p.part === 'II' ? 2 : p.part === 'I' ? 1 : 0]; if (!pr) return ''; const T = x => Array.isArray(x) ? (window.LANG === 'si' ? x[1] : window.LANG === 'ta' ? x[2] : x[0]) : x;
        return `<p class="md-fmt"><b>${__t('Real O/L format', 'සැබෑ සා/පෙළ ආකෘතිය', 'உண்மையான சா/த அமைப்பு')}:</b> ${esc(T(pr.d))}${pr.sure ? '' : ` <em>(${__t('not fully confirmed', 'සම්පූර්ණයෙන් තහවුරු නොවූ', 'முழுமையாக உறுதிசெய்யப்படவில்லை')})</em>`} ${+p.mins !== pr.mins + pr.read ? `<button type="button" class="btn sm ghost" id="mdFmt">${__t(`Use ${pr.mins + pr.read} minutes`, `මිනිත්තු ${pr.mins + pr.read} භාවිත කරන්න`, `${pr.mins + pr.read} நிமிடம் பயன்படுத்துக`)}</button>` : ''}</p>`; })()}
      <label class="md-check"><input type="checkbox" data-m="rights"${p.rights ? ' checked' : ''}> ${__t('I wrote this paper, or I have permission to share it.', 'මම මෙම ප්‍රශ්න පත්‍රය ලිව්වෙමි, නැතහොත් එය බෙදා ගැනීමට මට අවසර ඇත.', 'இவ்வினாத்தாளை நான் எழுதினேன், அல்லது பகிர எனக்கு அனுமதி உண்டு.')}</label></section>`;
    const qEd = (q, i) => `<article class="card mt md-q" data-qi="${q.id}">
      <div class="md-qh"><input type="text" class="md-n" data-f="n" value="${esc(q.n)}" aria-label="${__t('Question number', 'ප්‍රශ්න අංකය', 'வினா எண்')}">
        <select data-f="type" aria-label="${__t('Answer type', 'පිළිතුරු වර්ගය', 'விடை வகை')}">${opt(q.type, [['mcq', __t('Choices', 'තේරීම්', 'தெரிவுகள்')], ['write', __t('Written answer', 'ලිඛිත පිළිතුර', 'எழுத்து விடை')]])}</select>
        <label class="md-m"><input type="number" min="0" max="100" inputmode="numeric" data-f="m" value="${q.m}"> ${__t('marks', 'ලකුණු', 'புள்ளிகள்')}</label>
        <label class="md-m"><input type="number" min="0" max="180" step="0.5" inputmode="decimal" data-f="mins" value="${q.mins || ''}" placeholder="–"> ${__t('min', 'මිනි.', 'நிமி.')}</label>
        <span class="md-tools"><button type="button" class="btn sm ghost" data-mv="-1" aria-label="${__t('Move up', 'ඉහළට', 'மேலே')}"${i ? '' : ' disabled'}>↑</button><button type="button" class="btn sm ghost" data-mv="1" aria-label="${__t('Move down', 'පහළට', 'கீழே')}"${i < p.qs.length - 1 ? '' : ' disabled'}>↓</button><button type="button" class="btn sm ghost" data-del aria-label="${__t('Delete question', 'ප්‍රශ්නය මකන්න', 'வினாவை நீக்குக')}">🗑</button></span></div>
      <label class="md-wide">${__t('Question', 'ප්‍රශ්නය', 'வினா')}<textarea rows="3" data-f="text">${esc(q.text)}</textarea></label>
      <div class="md-pic">${picBox(q, 'q')}</div>
      ${q.type === 'mcq' ? `<fieldset class="md-opts"><legend>${__t('Choices (tick the right one)', 'තේරීම් (නිවැරදි එක සලකුණු කරන්න)', 'தெரிவுகள் (சரியானதைக் குறிக்க)')}</legend>${[0, 1, 2, 3, 4].map(k => k < 4 || (q.opts[4] || '') ? `<label class="md-o"><input type="radio" name="ok-${q.id}" value="${k}" data-ok${+q.ok === k ? ' checked' : ''} aria-label="${__t('Right answer', 'නිවැරදි පිළිතුර', 'சரியான விடை')} (${k + 1})"><b>(${k + 1})</b><input type="text" data-o="${k}" value="${esc(q.opts[k] || '')}"></label>` : '').join('')}</fieldset>`
        : `<label class="md-wide">${__t('Answer', 'පිළිතුර', 'விடை')}<textarea rows="3" data-f="ans">${esc(q.ans)}</textarea></label>
          <label class="md-wide">${__t('Marking points (optional): one per line, marks in brackets', 'ලකුණු දීමේ කරුණු (අවශ්‍ය නම්): පේළියකට එකක්, ලකුණු වරහන් තුළ', 'புள்ளியிடல் கருத்துகள் (விரும்பினால்): வரிக்கு ஒன்று, புள்ளிகள் அடைப்பில்')}<textarea rows="3" data-f="pts" placeholder="${__t('Correct formula (1)\nCorrect substitution (1)\nAnswer with unit (1)', 'නිවැරදි සූත්‍රය (1)\nනිවැරදි ආදේශය (1)\nඒකකය සමඟ පිළිතුර (1)', 'சரியான சூத்திரம் (1)\nசரியான பிரதியீடு (1)\nஅலகுடன் விடை (1)')}">${esc(q.pts || '')}</textarea>
            ${ptsOf(q).length && ptsOf(q).reduce((t, x) => t + x.m, 0) !== +q.m ? `<small class="err">${__t(`The points add up to ${ptsOf(q).reduce((t, x) => t + x.m, 0)}, but the question is worth ${q.m}.`, `කරුණුවල එකතුව ${ptsOf(q).reduce((t, x) => t + x.m, 0)}, නමුත් ප්‍රශ්නයේ ලකුණු ${q.m}.`, `கருத்துகளின் கூட்டு ${ptsOf(q).reduce((t, x) => t + x.m, 0)}, ஆனால் வினாவின் புள்ளிகள் ${q.m}.`)}</small>` : ''}</label>`}
      <div class="md-pic">${picBox(q, 'a')}</div>
      <label class="md-wide">${__t('Explanation or marking notes (optional)', 'පැහැදිලි කිරීම හෝ ලකුණු දීමේ සටහන් (අවශ්‍ය නම්)', 'விளக்கம் அல்லது புள்ளியிடல் குறிப்புகள் (விரும்பினால்)')}<textarea rows="2" data-f="ex">${esc(q.ex)}</textarea></label>
      <div class="md-tp"><label class="md-wide">${__t('Topic', 'මාතෘකාව', 'தலைப்பு')}${topicSel(p.subj, p.g, q.topic, 'data-f="topic"')}</label>
      ${subsOf(p.subj, q.topic).length ? `<label class="md-wide">${__t('Sub-topic', 'උප මාතෘකාව', 'உபதலைப்பு')}<select data-f="sub"><option value="">${__t('Sub-topic…', 'උප මාතෘකාව…', 'உபதலைப்பு…')}</option>${subsOf(p.subj, q.topic).map(([k, l]) => `<option value="${esc(k)}"${k === q.sub ? ' selected' : ''}>${esc(l)}</option>`).join('')}</select></label>` : ''}</div></article>`;
    const picBox = (q, w) => { const has = w === 'q' ? q.img : q.aimg; return `<div class="md-img" data-img="${q.id}|${w}"${has ? '' : ' hidden'}></div><button type="button" class="btn sm" data-pic="${w}">📷 ${has ? (w === 'q' ? __t('Change question picture', 'ප්‍රශ්න රූපය වෙනස් කරන්න', 'வினாப் படத்தை மாற்றுக') : __t('Change answer picture', 'පිළිතුරු රූපය වෙනස් කරන්න', 'விடைப் படத்தை மாற்றுக')) : (w === 'q' ? __t('Add question picture', 'ප්‍රශ්න රූපයක් එක් කරන්න', 'வினாப் படம் சேர்க்க') : __t('Add answer picture', 'පිළිතුරු රූපයක් එක් කරන්න', 'விடைப் படம் சேர்க்க'))}</button>${has ? `<button type="button" class="btn sm ghost" data-unpic="${w}">${__t('Remove picture', 'රූපය ඉවත් කරන්න', 'படத்தை நீக்குக')}</button>` : ''}`; };
    const draw = () => {
      page.innerHTML = shell(esc(titleOf(p)), `<a href="#mod">${__t('Moderator tools', 'මධ්‍යස්ථ මෙවලම්', 'நடுவர் கருவிகள்')}</a>`, `<p class="sub md-status"><span>${p.status === 'pub' ? '● ' + __t('Published', 'ප්‍රකාශිතයි', 'வெளியிடப்பட்டது') : '○ ' + __t('Draft', 'කෙටුම්පත', 'வரைவு')}</span> · <span id="mdSaved">${__t('Saved on this device', 'මෙම උපාංගයේ සුරැකිණි', 'இச்சாதனத்தில் சேமிக்கப்பட்டது')}</span></p>
        ${metaHTML()}
        <div class="h3 mt">${__t('Questions', 'ප්‍රශ්න', 'வினாக்கள்')} <small class="sub">· ${p.qs.length} · ${marksOf(p)} ${__t('marks', 'ලකුණු', 'புள்ளிகள்')}</small></div>
        <div class="seg mdview mt" role="group">${[['one', __t('One by one', 'එකින් එක', 'ஒவ்வொன்றாக')], ['all', __t('All questions', 'සියලු ප්‍රශ්න', 'எல்லா வினாக்களும்')]].map(([k, l]) => `<button type="button" data-view="${k}" class="${view() === k ? 'on' : ''}" aria-pressed="${view() === k}">${l}</button>`).join('')}</div>
        ${tsum() ? `<p class="md-fmt">${__t(`Question times add up to ${tsum()} minutes; the paper time is ${p.mins || 0}.`, `ප්‍රශ්න කාලවල එකතුව මිනිත්තු ${tsum()}; ප්‍රශ්න පත්‍ර කාලය ${p.mins || 0}.`, `வினா நேரங்களின் கூட்டு ${tsum()} நிமிடம்; வினாத்தாள் நேரம் ${p.mins || 0}.`)} ${Math.ceil(tsum()) !== +p.mins ? `<button type="button" class="btn sm ghost" id="mdTsum">${__t(`Use ${Math.ceil(tsum())} minutes`, `මිනිත්තු ${Math.ceil(tsum())} භාවිත කරන්න`, `${Math.ceil(tsum())} நிமிடம் பயன்படுத்துக`)}</button>` : ''}</p>` : ''}
        ${view() === 'one' && p.qs.length ? `<div class="md-step"><button type="button" class="btn sm ghost" id="mdPrev"${cur ? '' : ' disabled'}>← ${__t('Previous', 'පෙර', 'முந்தைய')}</button><b>${__t(`Question ${cur + 1} of ${p.qs.length}`, `ප්‍රශ්න ${p.qs.length} න් ${cur + 1}`, `வினா ${cur + 1} / ${p.qs.length}`)}</b><button type="button" class="btn sm ghost" id="mdNextQ"${cur < p.qs.length - 1 ? '' : ' disabled'}>${__t('Next', 'ඊළඟ', 'அடுத்து')} →</button></div>
          <div id="mdQs">${qEd(p.qs[cur], cur)}</div>
          <div class="md-jump">${p.qs.map((q, i) => `<button type="button" data-jump="${i}" class="${i === cur ? 'on' : ''}${(q.text || q.img) && (q.ans || q.aimg || q.type === 'mcq') ? ' ok' : ''}">${esc(q.n || i + 1)}</button>`).join('')}</div>`
        : `<div id="mdQs">${p.qs.map(qEd).join('')}</div>`}
        <div class="row mt" style="gap:8px;flex-wrap:wrap">${view() === 'one' && p.qs.length ? `<span class="md-addh">${__t('Save and add the next question:', 'සුරකා ඊළඟ ප්‍රශ්නය එක් කරන්න:', 'சேமித்து அடுத்த வினாவைச் சேர்க்க:')}</span>` : ''}<button type="button" class="btn" data-addq="mcq">+ ${__t('Question with choices', 'තේරීම් සහිත ප්‍රශ්නයක්', 'தெரிவு வினா')}</button><button type="button" class="btn" data-addq="write">+ ${__t('Written question', 'ලිඛිත ප්‍රශ්නයක්', 'எழுத்து வினா')}</button></div>
        <section class="card mt md-act"><div class="h3">${__t('Share', 'බෙදා ගන්න', 'பகிர்க')}</div><p class="err" id="mdErr"></p>
          <div class="row" style="gap:8px;flex-wrap:wrap"><a class="btn" href="#bank/p/${p.id}">👁 ${__t('Try it as a student', 'සිසුවෙකු ලෙස උත්සාහ කරන්න', 'மாணவராக முயல்க')}</a><button type="button" class="btn" id="mdExp">⇩ ${__t('Save as a file', 'ගොනුවක් ලෙස සුරකින්න', 'கோப்பாகச் சேமிக்க')}</button>
            ${cloudOn() ? `<button type="button" class="btn pri" id="mdPub">${p.status === 'pub' ? '↻ ' + __t('Update for everyone', 'සියලු දෙනාට යාවත්කාලීන කරන්න', 'அனைவருக்கும் புதுப்பிக்க') : '⇪ ' + __t('Publish to everyone', 'සියලු දෙනාට ප්‍රකාශ කරන්න', 'அனைவருக்கும் வெளியிடுக')}</button>${p.status === 'pub' ? `<button type="button" class="btn ghost" id="mdUnpub">${__t('Withdraw', 'ඉවත් කර ගන්න', 'மீளப்பெறுக')}</button>` : ''}` : ''}
            <button type="button" class="btn ghost" id="mdDel">🗑 ${__t('Delete paper', 'ප්‍රශ්න පත්‍රය මකන්න', 'வினாத்தாளை நீக்குக')}</button></div></section>`);
      fillImgs(page, p); wire();
    };
    const view = () => OL.get('ol-mdview', 'one') === 'all' ? 'all' : 'one';
    const tsum = () => Math.round(p.qs.reduce((t, q) => t + (+q.mins || 0), 0) * 10) / 10;
    let cur = Math.max(0, p.qs.length - 1);
    const check = () => {
      if (!p.qs.length) return __t('Add at least one question.', 'අවම වශයෙන් එක් ප්‍රශ්නයක් එක් කරන්න.', 'குறைந்தது ஒரு வினாவைச் சேர்க்க.');
      if (!p.rights) return __t('Tick the box to confirm you may share this paper.', 'මෙම ප්‍රශ්න පත්‍රය බෙදා ගැනීමට ඔබට අවසර ඇති බව තහවුරු කිරීමට කොටුව සලකුණු කරන්න.', 'இவ்வினாத்தாளைப் பகிர உங்களுக்கு அனுமதி உண்டு என உறுதிப்படுத்தப் பெட்டியைக் குறிக்க.');
      const bad = p.qs.find(q => (!q.text && !q.img) || (q.type === 'mcq' ? q.opts.filter(o => o !== '').length < 2 || !(q.opts[+q.ok] || '') : (!q.ans && !q.aimg)));
      if (bad) return __t(`Question ${bad.n} needs its text or picture and its answer.`, `${bad.n} ප්‍රශ්නයට එහි පෙළ හෝ රූපය සහ පිළිතුර අවශ්‍යයි.`, `வினா ${bad.n} இற்கு உரை அல்லது படமும் விடையும் தேவை.`);
      return '';
    };
    const wire = () => {
      const fm = $('#mdFmt'); if (fm) fm.onclick = () => { const pr = OL.exams[p.subj][p.part === 'II' ? 2 : 1]; p.mins = pr.mins + pr.read; save(true); draw(); };
      page.querySelectorAll('[data-m]').forEach(e => e.onchange = e.oninput = ev => {
        const k = e.dataset.m, v = e.type === 'checkbox' ? e.checked : e.value;
        p[k] = k === 'mins' ? (+v || 0) : k === 'y' || k === 'term' ? +v : v; save();
        if (ev.type === 'change' && ['subj', 'kind', 'g', 'part'].includes(k)) { if (k === 'subj') p.qs.forEach(q => { q.topic = ''; }); save(true); draw(); }
      });
      page.querySelectorAll('.md-q').forEach(card => {
        const q = p.qs.find(x => x.id === card.dataset.qi), i = p.qs.indexOf(q);
        card.querySelectorAll('[data-f]').forEach(e => e.onchange = e.oninput = ev => { const k = e.dataset.f; q[k] = k === 'm' ? Math.max(0, +e.value || 0) : k === 'mins' ? Math.max(0, +e.value || 0) : e.value; save(); if (k === 'topic' && ev.type === 'change') { q.sub = ''; save(true); draw(); return; } if (k === 'type' && ev.type === 'change') { if (q.type === 'mcq' && (!q.opts || q.opts.length < 4)) q.opts = ['', '', '', '']; save(true); draw(); } });
        card.querySelectorAll('[data-o]').forEach(e => e.oninput = () => { q.opts[+e.dataset.o] = e.value; save(); });
        card.querySelectorAll('[data-ok]').forEach(e => e.onchange = () => { q.ok = +e.value; save(); });
        card.querySelectorAll('[data-mv]').forEach(b => b.onclick = () => { const j = i + +b.dataset.mv; [p.qs[i], p.qs[j]] = [p.qs[j], p.qs[i]]; if (view() === 'one') cur = j; save(true); draw(); });
        card.querySelector('[data-del]').onclick = async () => { if (!confirm(__t('Delete this question?', 'මෙම ප්‍රශ්නය මකන්නද?', 'இவ்வினாவை நீக்கவா?'))) return; if (q.img) await imgDel(ik(p.id, q.id, 'q')); if (q.aimg) await imgDel(ik(p.id, q.id, 'a')); p.qs.splice(i, 1); cur = Math.min(cur, Math.max(0, p.qs.length - 1)); save(true); draw(); };
        card.querySelectorAll('[data-pic]').forEach(b => b.onclick = async () => {
          const f = await pickImage(); if (!f) return; b.disabled = true;
          try { const d = await shrink(f); await imgPut(ik(p.id, q.id, b.dataset.pic), d); if (b.dataset.pic === 'q') q.img = true; else q.aimg = true; await save(true); draw(); }
          catch (e) { toast(__t('This picture could not be opened.', 'මෙම රූපය විවෘත කළ නොහැකි විය.', 'இப்படத்தைத் திறக்க முடியவில்லை.')); b.disabled = false; }
        });
        card.querySelectorAll('[data-unpic]').forEach(b => b.onclick = async () => { await imgDel(ik(p.id, q.id, b.dataset.unpic)); if (b.dataset.unpic === 'q') q.img = false; else q.aimg = false; await save(true); draw(); });
      });
      page.querySelectorAll('[data-view]').forEach(b => b.onclick = () => { OL.set('ol-mdview', b.dataset.view); draw(); });
      page.querySelectorAll('[data-jump]').forEach(b => b.onclick = () => { cur = +b.dataset.jump; draw(); });
      const pv = $('#mdPrev'), nx = $('#mdNextQ'), ts = $('#mdTsum');
      if (pv) pv.onclick = () => { cur = Math.max(0, cur - 1); draw(); };
      if (nx) nx.onclick = () => { cur = Math.min(p.qs.length - 1, cur + 1); draw(); };
      if (ts) ts.onclick = () => { p.mins = Math.ceil(tsum()); save(true); draw(); };
      page.querySelectorAll('[data-addq]').forEach(b => b.onclick = async () => { const last = p.qs[p.qs.length - 1], q = newQ(p, b.dataset.addq); if (last) { q.mins = last.mins || 0; q.sub = ''; } p.qs.push(q); cur = p.qs.length - 1; await save(true); draw(); const el = page.querySelector(`[data-qi="${q.id}"] textarea`); if (el) { el.scrollIntoView({ block: 'center' }); el.focus({ preventScroll: true }); } });
      $('#mdExp').onclick = async () => { const m = check(); $('#mdErr').textContent = m; if (m) return; await save(true); exportPaper(p); };
      const pub = $('#mdPub'); if (pub) pub.onclick = async () => {
        const m = check(); $('#mdErr').textContent = m; if (m) return; pub.disabled = true;
        try { await save(true); p.pub = await cloudPublish(p); p.status = 'pub'; await save(true); toast(__t('Published. Students will see it the next time they open Papers.', 'ප්‍රකාශ කළා. සිසුන් ඊළඟ වතාවේ ප්‍රශ්න පත්‍ර විවෘත කරන විට එය දකිනු ඇත.', 'வெளியிடப்பட்டது. மாணவர்கள் அடுத்த முறை வினாத்தாள்களைத் திறக்கும்போது காண்பர்.')); draw(); }
        catch (e) { $('#mdErr').textContent = ERR(e); pub.disabled = false; }
      };
      const un = $('#mdUnpub'); if (un) un.onclick = async () => { if (!confirm(__t('Withdraw this paper from all students?', 'මෙම ප්‍රශ්න පත්‍රය සියලු සිසුන්ගෙන් ඉවත් කර ගන්නද?', 'இவ்வினாத்தாளை எல்லா மாணவர்களிடமிருந்தும் மீளப்பெறவா?'))) return; try { await cloudRemove(p); p.status = 'draft'; await save(true); draw(); } catch (e) { $('#mdErr').textContent = ERR(e); } };
      $('#mdDel').onclick = async () => {
        if (!confirm(__t('Delete this paper and all its questions from this device? This cannot be undone.', 'මෙම ප්‍රශ්න පත්‍රය සහ එහි සියලු ප්‍රශ්න මෙම උපාංගයෙන් මකන්නද? මෙය අහෝසි කළ නොහැක.', 'இவ்வினாத்தாளையும் அதன் எல்லா வினாக்களையும் இச்சாதனத்திலிருந்து நீக்கவா? இதை மீளமைக்க முடியாது.'))) return;
        if (p.status === 'pub' && cloudOn()) { try { await cloudRemove(p); } catch (e) { $('#mdErr').textContent = ERR(e); return; } }
        await del(p); location.hash = '#mod';
      };
    };
    draw();
  }

  OL.bank = { page: bankPage, mod: modPage, modOn, all, cloudPull, importFile, _put: put, _imgPut: imgPut };
})();
