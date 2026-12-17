/* The real paper inside the app.
   The student downloads a past paper (PDF) from the Ministry of Education (e-thaksalawa) or the
   Department of Examinations, and opens it here. The file stays on this device only (IndexedDB),
   so it is ready the next time they write that paper. Pages are drawn with PDF.js (Apache 2.0,
   in vendor/pdfjs), which works in the Android app too, where the web view cannot show PDFs. */
(function () {
  const DB = 'edulab-pdf', ST = 'papers';
  const uk = () => window.UK || '';
  function db() {
    return new Promise((ok, no) => {
      if (!window.indexedDB) return no(new Error('no indexedDB'));
      const r = indexedDB.open(DB, 1);
      r.onupgradeneeded = () => r.result.createObjectStore(ST);
      r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error);
    });
  }
  async function tx(mode, fn) {
    const d = await db();
    return new Promise((ok, no) => { const t = d.transaction(ST, mode), q = fn(t.objectStore(ST)); t.oncomplete = () => ok(q && q.result); t.onerror = () => no(t.error); });
  }
  const save = (key, file) => tx('readwrite', s => s.put({ blob: file, name: file.name || 'paper.pdf', size: file.size, t: Date.now() }, key + uk()));
  const get = key => tx('readonly', s => s.get(key + uk())).catch(() => null);
  const del = key => tx('readwrite', s => s.delete(key + uk()));
  const keys = () => tx('readonly', s => s.getAllKeys()).then(ks => (ks || []).filter(k => String(k).endsWith(uk()) && (uk() || !String(k).includes('@'))).map(k => uk() ? String(k).slice(0, -uk().length) : String(k))).catch(() => []);

  let lib = null;
  async function pdfjs() {
    if (lib) return lib;
    const base = new URL('vendor/pdfjs/', document.baseURI).href;
    lib = await import(base + 'pdf.min.mjs');
    lib.GlobalWorkerOptions.workerSrc = base + 'pdf.worker.min.mjs';
    lib.__base = base;
    return lib;
  }

  /* full-screen reader: pages drawn as the student scrolls, zoom buttons, close */
  async function view(blob, title) {
    const T = (en, si, ta) => __t(en, si, ta);
    const el = document.createElement('div');
    el.className = 'pdfv'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', title || '');
    el.innerHTML = `<div class="pv-top"><b>${String(title || '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]))}</b>
      <span class="pv-z"><button type="button" class="btn sm ghost" data-z="-1" aria-label="${T('Smaller', 'කුඩා කරන්න', 'சிறிதாக்கு')}">−</button><span class="pv-pg"></span><button type="button" class="btn sm ghost" data-z="1" aria-label="${T('Larger', 'විශාල කරන්න', 'பெரிதாக்கு')}">+</button></span>
      <button type="button" class="btn sm pri" data-close>${T('Close', 'වසන්න', 'மூடுக')}</button></div>
      <div class="pv-body"><p class="pv-msg">${T('Opening the paper…', 'ප්‍රශ්න පත්‍රය විවෘත කරමින්…', 'வினாத்தாளைத் திறக்கிறது…')}</p></div>`;
    document.body.appendChild(el); document.body.style.overflow = 'hidden';
    const body = el.querySelector('.pv-body'), pgLab = el.querySelector('.pv-pg');
    let zoom = 1, doc = null, io = null, closed = false;
    const close = () => { closed = true; el.remove(); document.body.style.overflow = ''; document.removeEventListener('keydown', key); try { if (io) io.disconnect(); if (doc) doc.destroy(); } catch (e) { /* already closed */ } };
    const key = e => { if (e.key === 'Escape') close(); };
    document.addEventListener('keydown', key);
    el.querySelector('[data-close]').onclick = close;
    try {
      const P = await pdfjs();
      doc = await P.getDocument({ isEvalSupported: false, enableScripting: false, data: new Uint8Array(await blob.arrayBuffer()), cMapUrl: P.__base + 'cmaps/', cMapPacked: true, standardFontDataUrl: P.__base + 'standard_fonts/', iccUrl: P.__base + 'iccs/' }).promise;
      if (closed) return;
      const first = await doc.getPage(1), vp1 = first.getViewport({ scale: 1 });
      const layout = () => {
        if (io) io.disconnect();
        const w = Math.min(body.clientWidth - 16, 1100) * zoom, scale = w / vp1.width, dpr = Math.min(window.devicePixelRatio || 1, 2.5);
        body.innerHTML = '';
        io = new IntersectionObserver(es => es.forEach(async e => {
          if (!e.isIntersecting || e.target.dataset.done) return;
          e.target.dataset.done = 1;
          const page = await doc.getPage(+e.target.dataset.p), vp = page.getViewport({ scale: scale * dpr }), c = document.createElement('canvas');
          c.width = vp.width; c.height = vp.height; c.style.width = '100%'; c.style.height = '100%';
          e.target.appendChild(c);
          await page.render({ canvasContext: c.getContext('2d'), viewport: vp }).promise.catch(() => {});
        }), { root: body, rootMargin: '600px 0px' });
        for (let i = 1; i <= doc.numPages; i++) {
          const d = document.createElement('div'); d.className = 'pv-page'; d.dataset.p = i;
          d.style.width = w + 'px'; d.style.height = (w * vp1.height / vp1.width) + 'px';
          body.appendChild(d); io.observe(d);
        }
        pgLab.textContent = T(`${doc.numPages} pages`, `පිටු ${doc.numPages}`, `${doc.numPages} பக்கங்கள்`);
      };
      layout();
      el.querySelectorAll('[data-z]').forEach(b => b.onclick = () => { const top = body.scrollTop / Math.max(1, body.scrollHeight); zoom = Math.max(0.6, Math.min(3, zoom * (b.dataset.z === '1' ? 1.25 : 0.8))); layout(); body.scrollTop = top * body.scrollHeight; });
    } catch (e) {
      body.innerHTML = `<p class="pv-msg">${T('This file could not be opened. Choose the PDF of the paper again.', 'මෙම ගොනුව විවෘත කළ නොහැකි විය. ප්‍රශ්න පත්‍රයේ PDF ගොනුව නැවත තෝරන්න.', 'இக்கோப்பைத் திறக்க முடியவில்லை. வினாத்தாளின் PDF கோப்பை மீண்டும் தெரிவுசெய்க.')}</p>`;
    }
    return { close };
  }

  /* ask for a PDF; resolves with the File or null */
  function pick() {
    return new Promise(ok => {
      const i = document.createElement('input'); i.type = 'file'; i.accept = 'application/pdf,.pdf'; i.style.display = 'none';
      i.onchange = () => { const f = i.files && i.files[0]; i.remove(); ok(f && (/pdf$/i.test(f.type) || /\.pdf$/i.test(f.name)) ? f : null); };
      document.body.appendChild(i); i.click();
    });
  }

  window.OL = window.OL || {};
  OL.pdf = { save, get, del, keys, view, pick };
})();
