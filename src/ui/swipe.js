/* Swipe left or right to move between screens (touch screens only).
   A swipe is ignored when it starts on something that uses its own gestures or scrolls sideways:
   animations, the cue card, form fields, sliders and wide tables. */
var OL = window.OL || {};
(function () {
  const SKIP = 'input,select,textarea,svg,canvas,.player,.stage,.cue,.no-swipe,[contenteditable],.tablewrap,.ttgrid,.extabs,.heat,.onb';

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
