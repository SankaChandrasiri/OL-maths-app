/* Cue-card deck used by Maths and Science.
   The session fills the phone screen between the header and the bottom bar: the card in the
   middle (its faces scroll if the text is long), and the action bar always in the same place
   under the thumb. Cards turn over in 3D, fly off when swiped, and the next card rises from the
   stack behind. Motion is switched off for calm mode and reduced motion. */
(function () {
  const OL = window.OL = window.OL || {};

  /**
   * opts: {
   *   cards: [{ front: html, back: html }],
   *   rates: [{ label, sub, cls }]   index 0 = "again"; swipe right uses opts.goodIndex,
   *   goodIndex, onRate(cardIndex, rateIndex), onDone(), motionOK(),
   *   text: { show, ask, hint, again, knew }
   * }
   */
  function mount(host, opts) {
    const cards = opts.cards.slice(), n0 = cards.length;
    let i = 0, flipped = false, busy = false, done = 0;
    host.innerHTML = `<div class="dk">
      <div class="dk-top"><div class="bar"><i></i></div><span class="qx"></span></div>
      <div class="dk-stage"><div class="dk-peek p2"></div><div class="dk-peek p1"></div></div>
      <div class="dk-act">
        <button type="button" class="btn pri block dk-show">${opts.text.show}</button>
        <div class="dk-rate" hidden><p class="dk-ask">${opts.text.ask}</p>
          <div class="dk-rates" style="grid-template-columns:repeat(${opts.rates.length},1fr)">${opts.rates.map((r, k) => `<button type="button" class="btn ${r.cls || ''}" data-r="${k}"><b>${r.label}</b>${r.sub ? `<small></small>` : ''}</button>`).join('')}</div></div>
        <p class="dk-hint">${opts.text.hint}</p>
      </div></div>`;
    const dk = host.querySelector('.dk'), stage = dk.querySelector('.dk-stage'), bShow = dk.querySelector('.dk-show'), rateBox = dk.querySelector('.dk-rate');
    const motion = () => !opts.motionOK || opts.motionOK();

    /* fit the deck to the space left on screen */
    function fit() {
      const tb = document.querySelector('.tabbar');
      const tbh = tb && getComputedStyle(tb).display !== 'none' ? tb.getBoundingClientRect().height : 0;
      const vh = window.visualViewport ? window.visualViewport.height : window.innerHeight;
      const top = dk.getBoundingClientRect().top + (window.scrollY || 0) - (window.scrollY || 0);
      const h = Math.max(380, Math.min(760, vh - Math.max(0, top) - tbh - 14));
      dk.style.height = h + 'px';
    }
    const onResize = () => fit();
    window.addEventListener('resize', onResize);
    if (window.visualViewport) window.visualViewport.addEventListener('resize', onResize);

    function progress() {
      dk.querySelector('.bar i').style.width = (done / Math.max(1, done + cards.length - i)) * 100 + '%';
      dk.querySelector('.qx').textContent = `${Math.min(i + 1, cards.length)}/${cards.length}`;
      dk.querySelectorAll('.dk-peek').forEach((p, k) => { p.style.visibility = cards.length - i - 1 > (1 - k) ? 'visible' : 'hidden'; });
    }
    function card(k, enter) {
      const c = cards[k];
      const el = document.createElement('div');
      el.className = 'dk-card' + (enter && motion() ? ' enter' : '');
      el.tabIndex = 0;
      el.innerHTML = `<span class="swl l">${opts.text.again}</span><span class="swl r">${opts.text.knew}</span>
        <div class="dk-in"><div class="dk-f">${c.front}</div><div class="dk-b" aria-hidden="true">${c.back}</div></div>`;
      stage.appendChild(el);
      if (enter && motion()) requestAnimationFrame(() => requestAnimationFrame(() => el.classList.remove('enter')));
      wire(el);
      return el;
    }
    function setRates() {
      const c = cards[i];
      opts.rates.forEach((r, k) => { const s = dk.querySelector(`[data-r="${k}"] small`); if (s && r.sub) s.textContent = r.sub(c); });
    }
    function flip() {
      if (flipped || busy) return; flipped = true;
      const el = stage.querySelector('.dk-card:not(.out)');
      el.classList.add('flipped'); el.querySelector('.dk-b').removeAttribute('aria-hidden'); el.querySelector('.dk-f').setAttribute('aria-hidden', 'true');
      bShow.hidden = true; rateBox.hidden = false; setRates();
      const b = rateBox.querySelector(`[data-r="${opts.goodIndex}"]`); if (b) b.focus({ preventScroll: true });
    }
    function rate(r, fly) {
      if (busy) return;
      if (!flipped && !fly) return;
      busy = true;
      const el = stage.querySelector('.dk-card:not(.out)');
      opts.onRate(cards[i], r);
      if (r === 0 && opts.requeue !== false) cards.push(cards[i]);   // "again" comes back later in this session
      done++;
      const after = () => {
        el.remove(); i++; flipped = false; busy = false;
        bShow.hidden = false; rateBox.hidden = true;
        if (i >= cards.length) { cleanup(); opts.onDone(); return; }
        progress(); card(i, true).focus({ preventScroll: true });
      };
      el.classList.add('out');
      if (motion()) {
        const d = fly || (r === 0 ? -1 : 1);
        el.style.transition = 'transform .32s cubic-bezier(.4,0,.8,.6), opacity .32s';
        el.style.transform = `translateX(${d * 125}%) rotate(${d * 14}deg)`; el.style.opacity = '0';
        setTimeout(after, 300);
      } else after();
    }
    function wire(el) {
      let sx = 0, sy = 0, dx = 0, drag = false, moved = false;
      el.addEventListener('pointerdown', e => {
        if (e.button > 0 || e.target.closest('a,button,details,summary')) return;
        drag = true; moved = false; sx = e.clientX; sy = e.clientY; dx = 0;
      });
      el.addEventListener('pointermove', e => {
        if (!drag) return;
        dx = e.clientX - sx;
        if (!moved && Math.abs(dx) < 8) return;
        if (!moved && Math.abs(e.clientY - sy) > Math.abs(dx)) { drag = false; return; }   // scrolling the card text
        if (!moved) { try { el.setPointerCapture(e.pointerId); } catch (er) { /* ignore */ } }
        moved = true; el.classList.add('drag');
        el.style.transform = `translateX(${dx}px) rotate(${dx / 24}deg)`;
        el.dataset.lean = dx > 50 ? 'r' : dx < -50 ? 'l' : '';
        const p = stage.querySelector('.dk-peek.p1'); if (p) p.style.transform = `translateY(${8 - Math.min(8, Math.abs(dx) / 20)}px) scale(${0.96 + Math.min(0.04, Math.abs(dx) / 4000)})`;
      });
      const release = () => {
        if (!drag) return; drag = false; el.classList.remove('drag');
        const p = stage.querySelector('.dk-peek.p1'); if (p) p.style.transform = '';
        if (moved && Math.abs(dx) > Math.min(110, el.offsetWidth * 0.28)) { rate(dx > 0 ? opts.goodIndex : 0, dx > 0 ? 1 : -1); return; }
        el.style.transform = ''; el.dataset.lean = '';
      };
      el.addEventListener('pointerup', release);
      el.addEventListener('pointercancel', () => { drag = false; el.classList.remove('drag'); el.style.transform = ''; el.dataset.lean = ''; });
      el.addEventListener('click', e => { if (moved) { moved = false; return; } if (!e.target.closest('a,button,details,summary')) flip(); });
    }
    const keys = e => {
      if (!document.body.contains(dk)) { cleanup(); return; }
      if (/INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName)) return;
      if (e.key === 'ArrowRight') rate(opts.goodIndex, 1);
      else if (e.key === 'ArrowLeft') rate(0, -1);
      else if ((e.key === ' ' || e.key === 'Enter') && !flipped && !e.target.closest('a,button')) { e.preventDefault(); flip(); }
      else if (flipped && /^[1-4]$/.test(e.key) && +e.key <= opts.rates.length) rate(+e.key - 1, 0);
    };
    document.addEventListener('keydown', keys);
    function cleanup() { document.removeEventListener('keydown', keys); window.removeEventListener('resize', onResize); if (window.visualViewport) window.visualViewport.removeEventListener('resize', onResize); }

    bShow.onclick = flip;
    rateBox.querySelectorAll('[data-r]').forEach(b => b.onclick = () => rate(+b.dataset.r, 0));
    progress(); card(0, false);
    requestAnimationFrame(fit);
    return { destroy: cleanup, flip, rate };
  }

  OL.deck = { mount };
})();
