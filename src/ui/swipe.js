/* Swipe left or right to move between screens (touch screens only).
   A swipe is ignored when it starts on something that uses its own gestures or scrolls sideways:
   animations, the cue card, form fields, sliders and wide tables. */
var OL = window.OL || {};
(function () {
  const SKIP = 'input,select,textarea,svg,canvas,.player,.stage,.cue,.dk,.no-swipe,[contenteditable],.tablewrap,.ttgrid,.extabs,.heat,.onb';

  function scrollsSideways(el) {
    for (let n = el; n && n !== document.body; n = n.parentElement) {
      if (n.scrollWidth > n.clientWidth + 4) { const o = getComputedStyle(n).overflowX; if (o === 'auto' || o === 'scroll') return true; }
    }
    return false;
  }

  /* calls handler('left' | 'right') after a quick, mostly horizontal swipe on root */
  function attach(root, handler) {
    let x0 = 0, y0 = 0, t0 = 0, on = false;
    root.addEventListener('touchstart', e => {
      if (e.touches.length !== 1) { on = false; return; }
      const t = e.target;
      on = !(t.closest && t.closest(SKIP)) && !scrollsSideways(t);
      if (!on) return;
      x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; t0 = Date.now();
    }, { passive: true });
    root.addEventListener('touchend', e => {
      if (!on) return; on = false;
      const p = e.changedTouches[0], dx = p.clientX - x0, dy = p.clientY - y0, dt = Date.now() - t0;
      if (dt > 650 || Math.abs(dx) < 70 || Math.abs(dy) > Math.abs(dx) * 0.55) return;
      if (window.getSelection && String(window.getSelection())) return;
      handler(dx < 0 ? 'left' : 'right');
    }, { passive: true });
  }

  OL.swipe = { attach };
})();

/* On-screen keyboard: on phones the keyboard can cover the page instead of shrinking it
   (Android edge-to-edge, iOS). Measure it, pad the screen by its height and bring the
   field being typed in to the middle of what is still visible. */
(function () {
  const vv = window.visualViewport, root = document.documentElement;
  const isField = el => el && (el.tagName === 'INPUT' || el.tagName === 'SELECT' || el.tagName === 'TEXTAREA') && !['checkbox', 'radio', 'button', 'submit', 'range'].includes(el.type);
  function measure() {
    if (!vv) return;
    // the part of the page the keyboard covers (0 when the page itself shrinks for the keyboard)
    const kb = Math.max(0, Math.round(window.innerHeight - vv.height - vv.offsetTop));
    const open = kb > 80;
    root.style.setProperty('--kb', open ? kb + 'px' : '0px');
    document.body.classList.toggle('kb-open', open);
  }
  /* scroll only the nearest scrolling box (never the fixed overlay itself) so the field sits in the middle of the visible area */
  function reveal(el) {
    const go = () => {
      let box = el.parentElement;
      while (box && box !== document.body) { const o = getComputedStyle(box).overflowY; if ((o === 'auto' || o === 'scroll') && box.scrollHeight > box.clientHeight) break; box = box.parentElement; }
      const r = el.getBoundingClientRect(), visTop = 0, visBot = vv ? vv.height + vv.offsetTop : window.innerHeight;
      if (r.top >= visTop + 8 && r.bottom <= visBot - 8) return;
      const dy = r.top + r.height / 2 - (visTop + visBot) / 2;
      if (box && box !== document.body) box.scrollBy({ top: dy, behavior: 'smooth' }); else window.scrollBy({ top: dy, behavior: 'smooth' });
    };
    setTimeout(go, 60); setTimeout(() => { measure(); go(); }, 400);
  }
  if (vv) { vv.addEventListener('resize', measure); vv.addEventListener('scroll', measure); }
  window.addEventListener('resize', measure);
  document.addEventListener('focusin', e => { if (isField(e.target)) reveal(e.target); });
  document.addEventListener('focusout', () => setTimeout(measure, 120));
})();
