/* Motion helpers: page transitions and milestone celebrations.
   Everything here is skipped when the student asks for reduced motion
   (unless they turned motion back on in Settings, which adds html.motion). */
(function () {
  const OL = window.OL = window.OL || {};
  const calm = () => !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) && !document.documentElement.classList.contains('motion');

  /* Same-document View Transition around a screen change.
     dir: 'fwd' | 'back' | '' — sets a class so the CSS can slide the right way.
     Falls back to a plain update where the API is missing (iOS < 18, old WebViews). */
  let busy = false;
  function swap(update, dir) {
    const root = document.documentElement;
    /* a second change while one is animating just renders: skipping the running transition would reject its promises */
    if (!document.startViewTransition || calm() || document.hidden || busy) { update(); return; }
    root.classList.add('vt'); if (dir) root.classList.add('vt-' + dir);
    let vt;
    try { vt = document.startViewTransition(update); } catch (e) { root.classList.remove('vt', 'vt-fwd', 'vt-back'); update(); return; }
    busy = true;
    const done = () => { busy = false; root.classList.remove('vt', 'vt-fwd', 'vt-back'); };
    /* an aborted transition (rotation, keyboard opening) still runs the update; swallow its rejections */
    vt.ready.catch(() => {}); if (vt.updateCallbackDone) vt.updateCallbackDone.catch(() => {});
    vt.finished.then(done, done);
  }

  /* Short confetti burst on one canvas: about 80 pieces, under 1.5 s. Milestones only. */
  function confetti() {
    if (calm() || document.querySelector('canvas.fx-confetti')) return;
    const c = document.createElement('canvas'); c.className = 'fx-confetti'; c.setAttribute('aria-hidden', 'true');
    const dpr = Math.min(2, window.devicePixelRatio || 1), W = innerWidth, H = innerHeight;
    c.width = W * dpr; c.height = H * dpr; document.body.appendChild(c);
    const x = c.getContext('2d'); x.scale(dpr, dpr);
    const cols = ['#2F6BFF', '#F5A524', '#2E9E5B', '#E5484D', '#8E4EC6', '#12A594'];
    const ps = Array.from({ length: 80 }, () => ({ x: W / 2 + (Math.random() - .5) * W * .3, y: H * .35, vx: (Math.random() - .5) * 9, vy: -Math.random() * 10 - 4, r: Math.random() * 6.28, vr: (Math.random() - .5) * .3, w: 6 + Math.random() * 5, h: 4 + Math.random() * 4, c: cols[Math.random() * cols.length | 0] }));
    const t0 = performance.now(), LIFE = 1400;
    (function frame(now) {
      const t = now - t0; x.clearRect(0, 0, W, H);
      if (t > LIFE) { c.remove(); return; }
      x.globalAlpha = t > LIFE - 400 ? (LIFE - t) / 400 : 1;
      ps.forEach(p => { p.vy += .35; p.vx *= .99; p.x += p.vx; p.y += p.vy; p.r += p.vr; x.save(); x.translate(p.x, p.y); x.rotate(p.r); x.fillStyle = p.c; x.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); x.restore(); });
      requestAnimationFrame(frame);
    })(t0);
  }

  /* Gentle pop on an element (e.g. a score), restarted each call. */
  function pop(el) { if (!el || calm()) return; el.classList.remove('fx-pop'); void el.offsetWidth; el.classList.add('fx-pop'); }

  OL.fx = { swap, confetti, pop, calm };
})();
