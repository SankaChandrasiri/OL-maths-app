/* Physics scenes: motion, forces, moments, pressure, energy, waves, optics, circuits,
   magnetism, heat and electronics. Each scene builds its picture once, then go(step) moves
   it to the state for that step; sliders change the quantities live. */
(function () {
  const S = window.OL.sci, A = S.anim, { SCENES, el, text, tween, loop, col, sliders, toggles, fmt } = A, T = S.T;
  const W = 400, H = 250;
  const tri = (en, si, ta) => [en, si, ta];

  function axes(svg, x0, y0, w, h, xl, yl) {
    const g = el('g', {}, svg);
    el('line', { x1: x0, y1: y0, x2: x0 + w, y2: y0, stroke: 'var(--ink)', 'stroke-width': 1.5, 'marker-end': 'url(#ah)' }, g);
    el('line', { x1: x0, y1: y0, x2: x0, y2: y0 - h, stroke: 'var(--ink)', 'stroke-width': 1.5, 'marker-end': 'url(#ah)' }, g);
    text(g, x0 + w, y0 + 12, xl, { size: 11, anchor: 'end' });
    text(g, x0 + 4, y0 - h - 2, yl, { size: 11, anchor: 'start' });
    return g;
  }
  function car(g, x, y, c = 'b') {
    const k = el('g', { transform: `translate(${x},${y})` }, g);
    el('rect', { x: -18, y: -14, width: 36, height: 12, rx: 4, fill: col(c) }, k);
    el('rect', { x: -9, y: -21, width: 18, height: 9, rx: 3, fill: col(c), opacity: 0.8 }, k);
    el('circle', { cx: -10, cy: -2, r: 4, fill: '#333' }, k); el('circle', { cx: 10, cy: -2, r: 4, fill: '#333' }, k);
    return k;
  }

  /* ---------- motion in a straight line ---------- */
  SCENES.motion = (svg, p, ctx) => {
    const mode = p.mode || 'speed';
    if (mode === 'distance') {
      const g = el('g', {}, svg);
      const pts = [[60, 190], [60, 70], [200, 70], [200, 150], [330, 150]];
      const d = 'M' + pts.map(q => q.join(' ')).join(' L');
      const path = el('path', { d, fill: 'none', stroke: col('a'), 'stroke-width': 4, 'stroke-dasharray': '6 5', 'stroke-linecap': 'round' }, g);
      const disp = el('line', { x1: 60, y1: 190, x2: 330, y2: 150, stroke: col('b'), 'stroke-width': 4, 'marker-end': 'url(#ah)' }, g);
      text(g, 60, 205, tri('Start A', 'ආරම්භය A', 'தொடக்கம் A'), { size: 11 }); text(g, 330, 168, tri('End B', 'අවසානය B', 'முடிவு B'), { size: 11 });
      const lab1 = text(g, 130, 60, tri('distance = 120 + 140 + 80 + 130 = 470 m', 'දුර = 120 + 140 + 80 + 130 = 470 m', 'தூரம் = 120 + 140 + 80 + 130 = 470 m'), { size: 12, color: 'a', bold: true });
      const lab2 = text(g, 200, 222, tri('displacement ≈ 273 m towards B', 'විස්ථාපනය ≈ B දෙසට 273 m', 'இடப்பெயர்ச்சி ≈ B நோக்கி 273 m'), { size: 12, color: 'b', bold: true });
      const walker = el('circle', { r: 7, fill: col('r') }, g);
      let stop = null;
      return { n: 3, go(i) {
        if (stop) stop();
        path.style.opacity = i >= 0 ? 1 : 0; lab1.style.opacity = i >= 1 ? 1 : 0; disp.style.opacity = i >= 2 ? 1 : 0; lab2.style.opacity = i >= 2 ? 1 : 0;
        const L = path.getTotalLength();
        stop = tween(k => { const q = path.getPointAtLength(k * L); walker.setAttribute('cx', q.x); walker.setAttribute('cy', q.y); }, 2600);
      }, destroy() { if (stop) stop(); } };
    }
    if (mode === 'fall') {
      const g = el('g', {}, svg);
      el('line', { x1: 120, y1: 20, x2: 120, y2: 235, stroke: 'var(--line)', 'stroke-width': 2 }, g);
      for (let m = 0; m <= 4; m++) { el('line', { x1: 112, y1: 20 + m * 50, x2: 128, y2: 20 + m * 50, stroke: 'var(--muted)' }, g); text(g, 100, 20 + m * 50, `${m * 5} m`, { size: 10, anchor: 'end' }); }
      const ghosts = el('g', {}, g), ball = el('circle', { cx: 120, cy: 20, r: 9, fill: col('r') }, g);
      const info = text(g, 280, 60, '', { size: 13, bold: true }), info2 = text(g, 280, 90, '', { size: 12, color: 'b' });
      text(g, 280, 130, tri('g ≈ 10 m s⁻² downwards', 'g ≈ 10 m s⁻² පහළට', 'g ≈ 10 m s⁻² கீழ்நோக்கி'), { size: 12, color: 'a', bold: true });
      let stop = null;
      return { n: 3, go(i) {
        if (stop) stop(); ghosts.innerHTML = '';
        const tmax = 2;   // 0 → 20 m in 2 s
        let shown = -1;
        stop = A.loop(((t0) => (dt, now) => {
          const t = Math.min(tmax, (now - t0) * (A.calm() ? 99 : 0.9));
          const s = 5 * t * t; ball.setAttribute('cy', 20 + s * 10);
          info.textContent = `t = ${fmt(t, 1)} s   s = ${fmt(s, 1)} m`;
          info2.textContent = `v = g t = ${fmt(10 * t, 1)} m s⁻¹`;
          if (i >= 1) { const k = Math.floor(t / 0.4); if (k > shown) { shown = k; el('circle', { cx: 120, cy: 20 + 5 * (k * 0.4) ** 2 * 10, r: 9, fill: col('r'), opacity: 0.25 }, ghosts); } }
          if (t >= tmax && i < 2) { /* stays at the bottom */ }
        })(performance.now() / 1000));
        info2.style.opacity = i >= 2 ? 1 : 0.35;
      }, destroy() { if (stop) stop(); } };
    }
    if (mode === 'st' || mode === 'vt') {
      /* a car moves with chosen motion; the graph draws itself as it goes */
      const g = el('g', {}, svg), road = el('line', { x1: 20, y1: 60, x2: 380, y2: 60, stroke: 'var(--line)', 'stroke-width': 6, 'stroke-linecap': 'round' }, g);
      const c = car(g, 30, 56);
      axes(svg, 60, 230, 300, 140, tri('time / s', 'කාලය / s', 'நேரம் / s'), mode === 'st' ? tri('displacement / m', 'විස්ථාපනය / m', 'இடப்பெயர்ச்சி / m') : tri('velocity / m s⁻¹', 'ප්‍රවේගය / m s⁻¹', 'வேகம் / m s⁻¹'));
      const line = el('polyline', { fill: 'none', stroke: col('b'), 'stroke-width': 3 }, svg);
      const area = el('polygon', { fill: col('a'), 'fill-opacity': 0.25 }, svg);
      const note = text(svg, 220, 100, '', { size: 12, bold: true, color: 'a' });
      const kinds = p.kinds || ['rest', 'uniform', 'accel', 'decel'];
      const fn = { rest: t => [0.4, 0], uniform: t => [2 * t, 2], accel: t => [0.25 * t * t, 0.5 * t], decel: t => [5 * t - 0.25 * t * t, 5 - 0.5 * t] };
      let stop = null;
      return { n: kinds.length, go(i) {
        if (stop) stop();
        const k = kinds[i], f = fn[k]; const pts = [], ap = [];
        const lab = { rest: tri('At rest: the line is flat', 'නිශ්චලව: රේඛාව තිරස් ය', 'ஓய்வில்: கோடு கிடையானது'), uniform: tri('Uniform velocity: a straight sloping line', 'ඒකාකාර ප්‍රවේගය: සරල ආනත රේඛාවක්', 'சீரான வேகம்: நேரான சாய்வுக் கோடு'), accel: tri('Speeding up', 'වේගය වැඩි වේ', 'வேகம் கூடுகிறது'), decel: tri('Slowing down', 'වේගය අඩු වේ', 'வேகம் குறைகிறது') }[k];
        note.textContent = T(lab);
        const t0 = performance.now();
        stop = A.loop(() => {
          const t = Math.min(10, (performance.now() - t0) / 1000 * (A.calm() ? 100 : 2.5));
          const [s, v] = f(t);
          c.setAttribute('transform', `translate(${30 + Math.min(340, s * 13)},56)`);
          const y = mode === 'st' ? s : v;
          pts.push(`${60 + t * 30},${230 - y * (mode === 'st' ? 5 : 22)}`);
          line.setAttribute('points', pts.join(' '));
          if (mode === 'vt' && k !== 'rest') { area.setAttribute('points', `60,230 ${pts.join(' ')} ${60 + t * 30},230`); } else area.setAttribute('points', '');
          if (t >= 10 && stop) { stop(); stop = null; }
        });
      }, destroy() { if (stop) stop(); } };
    }
    /* speed / velocity / acceleration: a car with a dot left every second (like ticker tape) */
    const g = el('g', {}, svg);
    el('line', { x1: 10, y1: 150, x2: 390, y2: 150, stroke: 'var(--line)', 'stroke-width': 8, 'stroke-linecap': 'round' }, g);
    const marks = el('g', {}, g), c = car(g, 20, 146);
    const info = text(svg, 200, 40, '', { size: 14, bold: true }), info2 = text(svg, 200, 66, '', { size: 12, color: 'b' });
    const vArrow = el('line', { x1: 0, y1: 110, x2: 0, y2: 110, stroke: col('a'), 'stroke-width': 4, 'marker-end': 'url(#ah)' }, svg);
    let stop = null;
    const sl = mode === 'accel' ? [{ k: 'u', l: tri('start velocity u', 'ආරම්භක ප්‍රවේගය u', 'ஆரம்ப வேகம் u'), min: 0, max: 10, v: 2, u: 'm/s', dp: 0 }, { k: 'a', l: tri('acceleration a', 'ත්වරණය a', 'ஆர்முடுகல் a'), min: -2, max: 4, st: 0.5, v: 2, u: 'm/s²', dp: 1 }]
      : [{ k: 'u', l: tri('speed', 'වේගය', 'கதி'), min: 1, max: 15, v: 6, u: 'm/s', dp: 0 }];
    let V = {};
    const run = () => {
      if (stop) stop(); marks.innerHTML = '';
      const t0 = performance.now(); let last = -1;
      stop = A.loop(() => {
        const t = Math.min(8, (performance.now() - t0) / 1000 * (A.calm() ? 50 : 1.2));
        const a = mode === 'accel' ? V.a : 0, v = Math.max(0, V.u + a * t), s = V.u * t + 0.5 * a * t * t;
        const x = 20 + Math.min(360, Math.max(0, s) * 4.2);
        c.setAttribute('transform', `translate(${x},146)`);
        if (Math.floor(t) > last) { last = Math.floor(t); el('circle', { cx: x, cy: 170, r: 4, fill: col('r') }, marks); text(marks, x, 184, `${last}s`, { size: 9, color: 'm' }); }
        vArrow.setAttribute('x1', x); vArrow.setAttribute('x2', x + Math.min(80, v * 6));
        info.textContent = `t = ${fmt(t, 1)} s   ${T(tri('distance', 'දුර', 'தூரம்'))} = ${fmt(Math.max(0, s), 1)} m`;
        info2.textContent = mode === 'speed' ? `${T(tri('speed', 'වේගය', 'கதி'))} = ${T(tri('distance ÷ time', 'දුර ÷ කාලය', 'தூரம் ÷ நேரம்'))} = ${fmt(v, 1)} m s⁻¹`
          : mode === 'velocity' ? `${T(tri('velocity', 'ප්‍රවේගය', 'வேகம்'))} = ${fmt(v, 1)} m s⁻¹ ${T(tri('to the east →', 'නැගෙනහිරට →', 'கிழக்கு நோக்கி →'))}`
          : `v = u + a t = ${fmt(V.u, 1)} + ${fmt(a, 1)} × ${fmt(t, 1)} = ${fmt(v, 1)} m s⁻¹`;
        if (t >= 8 || x >= 380) { stop(); stop = null; }
      });
    };
    sliders(ctx, sl, v => { V = v; run(); });
    return { n: (ctx.caps || []).length || 2, go() { run(); }, destroy() { if (stop) stop(); } };
  };

  /* ---------- forces: resultant, Newton's laws, friction, momentum, weight ---------- */
  SCENES.forces = (svg, p, ctx) => {
    const mode = p.mode || 'collinear';
    const g = el('g', {}, svg);
    const arrow = (x1, y1, x2, y2, c, w = 4) => el('line', { x1, y1, x2, y2, stroke: col(c), 'stroke-width': w, 'marker-end': 'url(#ah)', 'stroke-linecap': 'round' }, g);
    if (mode === 'incline') {
      /* parallelogram law */
      const O = [120, 190];
      const a1 = arrow(...O, ...O, 'b'), a2 = arrow(...O, ...O, 'r'), ar = arrow(...O, ...O, 'a', 5);
      const d1 = el('line', { stroke: col('r'), 'stroke-dasharray': '5 4', 'stroke-width': 1.5 }, g), d2 = el('line', { stroke: col('b'), 'stroke-dasharray': '5 4', 'stroke-width': 1.5 }, g);
      const info = text(svg, 300, 40, '', { size: 13, bold: true });
      let V = {}, step = 0;
      const draw = () => {
        const s = 6, r = V.th * Math.PI / 180;
        const P1 = [O[0] + V.F1 * s, O[1]], P2 = [O[0] + V.F2 * s * Math.cos(r), O[1] - V.F2 * s * Math.sin(r)], R = [P1[0] + P2[0] - O[0], P1[1] + P2[1] - O[1]];
        a1.setAttribute('x2', P1[0]); a1.setAttribute('y2', P1[1]); a2.setAttribute('x2', P2[0]); a2.setAttribute('y2', P2[1]);
        [d1, d2].forEach(d => d.style.opacity = step >= 1 ? 1 : 0); ar.style.opacity = step >= 2 ? 1 : 0;
        d1.setAttribute('x1', P1[0]); d1.setAttribute('y1', P1[1]); d1.setAttribute('x2', R[0]); d1.setAttribute('y2', R[1]);
        d2.setAttribute('x1', P2[0]); d2.setAttribute('y1', P2[1]); d2.setAttribute('x2', R[0]); d2.setAttribute('y2', R[1]);
        ar.setAttribute('x2', R[0]); ar.setAttribute('y2', R[1]);
        const Rm = Math.sqrt(V.F1 ** 2 + V.F2 ** 2 + 2 * V.F1 * V.F2 * Math.cos(r));
        info.textContent = step >= 2 ? `R = ${fmt(Rm, 1)} N` : `${V.F1} N , ${V.F2} N , ${V.th}°`;
      };
      sliders(ctx, [{ k: 'F1', l: 'F₁ / N', min: 5, max: 25, v: 15, dp: 0 }, { k: 'F2', l: 'F₂ / N', min: 5, max: 25, v: 12, dp: 0 }, { k: 'th', l: tri('angle', 'කෝණය', 'கோணம்'), min: 0, max: 180, st: 5, v: 60, u: '°', dp: 0 }], v => { V = v; draw(); });
      return { n: 3, go(i) { step = i; draw(); } };
    }
    if (mode === 'parallel') {
      el('rect', { x: 60, y: 120, width: 280, height: 14, rx: 4, fill: col('br'), opacity: 0.7 }, g);
      const a1 = arrow(0, 0, 0, 0, 'b'), a2 = arrow(0, 0, 0, 0, 'b'), ar = arrow(0, 0, 0, 0, 'a', 5);
      const info = text(svg, 200, 40, '', { size: 13, bold: true });
      let V = {}, step = 0;
      const draw = () => {
        const x1 = 80, x2 = 320, R = V.F1 + V.F2, xr = (V.F1 * x1 + V.F2 * x2) / R;
        a1.setAttribute('x1', x1); a1.setAttribute('x2', x1); a1.setAttribute('y1', 120 - V.F1 * 4); a1.setAttribute('y2', 120);
        a2.setAttribute('x1', x2); a2.setAttribute('x2', x2); a2.setAttribute('y1', 120 - V.F2 * 4); a2.setAttribute('y2', 120);
        ar.setAttribute('x1', xr); ar.setAttribute('x2', xr); ar.setAttribute('y1', 134); ar.setAttribute('y2', 134 + R * 3);
        ar.style.opacity = step >= 1 ? 1 : 0;
        info.textContent = step >= 1 ? `R = F₁ + F₂ = ${R} N , ${T(tri('closer to the larger force', 'විශාල බලයට ආසන්නව', 'பெரிய விசைக்கு அருகில்'))}` : `F₁ = ${V.F1} N , F₂ = ${V.F2} N`;
      };
      sliders(ctx, [{ k: 'F1', l: 'F₁ / N', min: 2, max: 20, v: 6, dp: 0 }, { k: 'F2', l: 'F₂ / N', min: 2, max: 20, v: 12, dp: 0 }], v => { V = v; draw(); });
      return { n: 2, go(i) { step = i; draw(); } };
    }
    /* a block on a floor with forces along the line */
    el('line', { x1: 10, y1: 170, x2: 390, y2: 170, stroke: 'var(--ink)', 'stroke-width': 2 }, g);
    for (let x = 14; x < 390; x += 14) el('line', { x1: x, y1: 170, x2: x - 8, y2: 180, stroke: 'var(--muted)' }, g);
    const box = el('g', {}, g); el('rect', { x: -30, y: -50, width: 60, height: 50, rx: 4, fill: col('b'), opacity: 0.85 }, box);
    const mtxt = text(box, 0, -25, '', { size: 12, color: 'w', bold: true });
    const fR = arrow(0, 0, 0, 0, 'r'), fL = arrow(0, 0, 0, 0, 'g'), fRes = arrow(0, 0, 0, 0, 'a', 5);
    const info = text(svg, 200, 36, '', { size: 13, bold: true }), info2 = text(svg, 200, 60, '', { size: 12, color: 'b' });
    const graph = el('polyline', { fill: 'none', stroke: col('r'), 'stroke-width': 2.5 }, svg);
    let V = { F1: 20, F2: 8, m: 2 }, x = 200, v = 0, stop = null, step = 0;
    const defs = {
      collinear: [{ k: 'F1', l: tri('push to the right', 'දකුණට තල්ලුව', 'வலப்புறத் தள்ளல்'), min: 0, max: 30, v: 20, u: 'N', dp: 0 }, { k: 'F2', l: tri('push to the left', 'වමට තල්ලුව', 'இடப்புறத் தள்ளல்'), min: 0, max: 30, v: 8, u: 'N', dp: 0 }],
      newton2: [{ k: 'F1', l: tri('force F', 'බලය F', 'விசை F'), min: 0, max: 30, v: 12, u: 'N', dp: 0 }, { k: 'm', l: tri('mass m', 'ස්කන්ධය m', 'திணிவு m'), min: 1, max: 10, v: 3, u: 'kg', dp: 0 }],
      friction: [{ k: 'F1', l: tri('applied force', 'යොදන බලය', 'பிரயோகிக்கும் விசை'), min: 0, max: 30, v: 0, u: 'N', dp: 0 }],
      newton1: [], weight: [{ k: 'm', l: tri('mass m', 'ස්කන්ධය m', 'திணிவு m'), min: 1, max: 20, v: 5, u: 'kg', dp: 0 }], momentum: [{ k: 'm', l: tri('mass m', 'ස්කන්ධය m', 'திணிவு m'), min: 1, max: 10, v: 2, u: 'kg', dp: 0 }, { k: 'F2', l: tri('velocity v', 'ප්‍රවේගය v', 'வேகம் v'), min: 1, max: 12, v: 5, u: 'm/s', dp: 0 }]
    };
    const LIM = 12;   // limiting friction for the friction scene
    function frame() {
      let net = 0, note = '', note2 = '';
      if (mode === 'collinear') { net = V.F1 - V.F2; note = `R = ${V.F1} − ${V.F2} = ${Math.abs(net)} N ${net > 0 ? '→' : net < 0 ? '←' : ''}`; note2 = net === 0 ? T(tri('Balanced forces: no change in motion', 'තුලිත බල: චලිතයේ වෙනසක් නැත', 'சமநிலை விசைகள்: இயக்கத்தில் மாற்றமில்லை')) : T(tri('Unbalanced: the block accelerates', 'අසමතුලිතයි: කුට්ටිය ත්වරණය වේ', 'சமநிலையற்றது: குற்றி ஆர்முடுகுகிறது')); }
      if (mode === 'newton2') { net = V.F1; note = `a = F ÷ m = ${V.F1} ÷ ${V.m} = ${fmt(V.F1 / V.m, 2)} m s⁻²`; note2 = T(tri('Bigger force → bigger acceleration. Bigger mass → smaller acceleration.', 'බලය වැඩි නම් ත්වරණය වැඩියි. ස්කන්ධය වැඩි නම් ත්වරණය අඩුයි.', 'விசை கூடின் ஆர்முடுகல் கூடும். திணிவு கூடின் ஆர்முடுகல் குறையும்.')); }
      if (mode === 'friction') {
        const moving = V.F1 > LIM; const fr = moving ? 10 : Math.min(V.F1, LIM); net = V.F1 - fr;
        note = `${T(tri('friction', 'ඝර්ෂණය', 'உராய்வு'))} = ${fr} N  ${moving ? T(tri('(dynamic)', '(ගතික)', '(இயக்க)')) : V.F1 === LIM ? T(tri('(limiting)', '(සීමාකාරී)', '(எல்லை)')) : T(tri('(static)', '(ස්ථිතික)', '(நிலையியல்)'))}`;
        note2 = moving ? T(tri('Moving: dynamic friction is a little less than limiting friction', 'චලනය වේ: ගතික ඝර්ෂණය සීමාකාරී ඝර්ෂණයට වඩා මඳක් අඩුයි', 'இயங்குகிறது: இயக்க உராய்வு எல்லை உராய்வை விடச் சற்றுக் குறைவு')) : T(tri('Not moving: friction grows to match the push', 'චලනය නොවේ: ඝර්ෂණය තල්ලුවට සමාන වන තෙක් වැඩි වේ', 'இயங்கவில்லை: உராய்வு தள்ளலுக்குச் சமமாக அதிகரிக்கிறது'));
        fL.setAttribute('x1', x - 30); fL.setAttribute('y1', 160); fL.setAttribute('x2', x - 30 - fr * 4); fL.setAttribute('y2', 160);
      }
      if (mode === 'newton1') { net = 0; note = T(tri('No resultant force', 'සම්ප්‍රයුක්ත බලයක් නැත', 'விளையுள் விசை இல்லை')); note2 = T(tri('It keeps moving at the same velocity (inertia)', 'එකම ප්‍රවේගයෙන් දිගටම චලනය වේ (අවස්ථිතිය)', 'அதே வேகத்தில் தொடர்ந்து இயங்குகிறது (சடத்துவம்)')); }
      if (mode === 'weight') { note = `W = m g = ${V.m} × 10 = ${V.m * 10} N`; note2 = `${T(tri('on the Moon', 'චන්ද්‍රයා මත', 'சந்திரனில்'))}: W = ${V.m} × 1.6 = ${fmt(V.m * 1.6, 1)} N · ${T(tri('mass stays', 'ස්කන්ධය නොවෙනස්', 'திணிவு மாறாது'))} ${V.m} kg`; }
      if (mode === 'momentum') { note = `p = m v = ${V.m} × ${V.F2} = ${V.m * V.F2} kg m s⁻¹`; note2 = T(tri('Momentum depends on both mass and velocity', 'ගම්‍යතාව ස්කන්ධය සහ ප්‍රවේගය යන දෙකම මත රඳා පවතී', 'உந்தம் திணிவு, வேகம் இரண்டிலும் தங்கியுள்ளது')); }
      info.textContent = note; info2.textContent = note2;
      mtxt.textContent = mode === 'newton2' || mode === 'weight' || mode === 'momentum' ? `${V.m} kg` : '';
      fR.style.opacity = ['collinear', 'newton2', 'friction'].includes(mode) ? 1 : 0;
      fR.setAttribute('x1', x + 30); fR.setAttribute('y1', 140); fR.setAttribute('x2', x + 30 + (V.F1 || 0) * 4); fR.setAttribute('y2', 140);
      fL.style.opacity = mode === 'collinear' || mode === 'friction' ? 1 : 0;
      if (mode === 'collinear') { fL.setAttribute('x1', x - 30); fL.setAttribute('y1', 140); fL.setAttribute('x2', x - 30 - V.F2 * 4); fL.setAttribute('y2', 140); }
      fRes.style.opacity = step >= 1 && ['collinear', 'newton2'].includes(mode) && net ? 1 : 0;
      fRes.setAttribute('x1', x); fRes.setAttribute('y1', 95); fRes.setAttribute('x2', x + net * 4); fRes.setAttribute('y2', 95);
      return net;
    }
    function run() {
      if (stop) stop(); x = mode === 'newton1' ? 40 : 200; v = mode === 'newton1' ? 3 : mode === 'momentum' ? V.F2 * 0.6 : 0;
      if (mode === 'weight') { box.setAttribute('transform', 'translate(200,170)'); frame(); return; }
      stop = A.loop(dt => {
        const net = frame(); const m = mode === 'newton2' ? V.m : 3;
        v += (net / m) * dt * 3; if (mode === 'friction' && V.F1 <= LIM) v = 0;
        x += v * dt * 10; if (x > 360 || x < 40) { x = mode === 'newton1' || mode === 'momentum' ? 40 : 200; v = mode === 'newton1' ? 3 : mode === 'momentum' ? V.F2 * 0.6 : 0; }
        box.setAttribute('transform', `translate(${x},170)`);
      });
    }
    sliders(ctx, defs[mode] || [], vv => { Object.assign(V, vv); run(); });
    return { n: (ctx.caps || []).length || 2, go(i) { step = i; run(); }, destroy() { if (stop) stop(); } };
  };

  /* ---------- moments, couples and equilibrium of a beam ---------- */
  SCENES.lever = (svg, p, ctx) => {
    const mode = p.mode || 'moment';
    const g = el('g', {}, svg);
    const piv = [200, 160];
    el('path', { d: `M${piv[0] - 16} ${piv[1] + 26}L${piv[0]} ${piv[1]}L${piv[0] + 16} ${piv[1] + 26}Z`, fill: col('gr') }, g);
    const beam = el('g', {}, g);
    el('rect', { x: -170, y: -6, width: 340, height: 12, rx: 4, fill: col('br') }, beam);
    for (let k = -5; k <= 5; k++) if (k) text(beam, k * 30, 18, Math.abs(k * 0.5) + '', { size: 8, color: 'm' });
    const wl = el('g', {}, beam), wr = el('g', {}, beam);
    const box = (gg, c) => { el('line', { x1: 0, y1: 6, x2: 0, y2: 30, stroke: 'var(--ink)' }, gg); el('rect', { x: -14, y: 30, width: 28, height: 24, rx: 3, fill: col(c) }, gg); return text(gg, 0, 42, '', { size: 10, color: 'w', bold: true }); };
    const tl = box(wl, 'b'), tr = box(wr, 'r');
    const info = text(svg, 200, 30, '', { size: 13, bold: true }), info2 = text(svg, 200, 54, '', { size: 12 });
    if (mode === 'couple') {
      g.innerHTML = '';
      const wheel = el('g', { transform: 'translate(200,140)' }, g);
      el('circle', { r: 70, fill: 'none', stroke: col('k'), 'stroke-width': 8 }, wheel); el('line', { x1: -70, y1: 0, x2: 70, y2: 0, stroke: col('k'), 'stroke-width': 6 }, wheel); el('circle', { r: 10, fill: col('k') }, wheel);
      const f1 = el('line', { x1: -70, y1: 0, x2: -70, y2: 50, stroke: col('r'), 'stroke-width': 4, 'marker-end': 'url(#ah)' }, wheel), f2 = el('line', { x1: 70, y1: 0, x2: 70, y2: -50, stroke: col('r'), 'stroke-width': 4, 'marker-end': 'url(#ah)' }, wheel);
      let ang = 0, V = {}; const stop = A.loop(dt => { ang -= V.F * dt * 4; wheel.setAttribute('transform', `translate(200,140) rotate(${ang})`); });
      sliders(ctx, [{ k: 'F', l: tri('each force F', 'එක් එක් බලය F', 'ஒவ்வொரு விசை F'), min: 0, max: 20, v: 10, u: 'N', dp: 0 }], v => { V = v; info.textContent = `${T(tri('moment of couple', 'යුග්මයේ ඝූර්ණය', 'இணையின் திருப்புதிறன்'))} = F × d = ${v.F} × 0.4 = ${fmt(v.F * 0.4, 1)} N m`; info2.textContent = T(tri('Two equal, opposite, parallel forces turn it without moving it along', 'සමාන, ප්‍රතිවිරුද්ධ, සමාන්තර බල දෙකක් එය ගමන් නොකර කරකවයි', 'சமனான, எதிரான, சமாந்தர விசைகள் இரண்டு அதை நகர்த்தாமல் சுழற்றுகின்றன')); });
      return { n: 2, go() {}, destroy: stop };
    }
    let V = {}, ang = 0, stop = null;
    stop = A.loop(dt => {
      const Ml = V.w1 * V.d1, Mr = V.w2 * V.d2, target = Math.max(-14, Math.min(14, (Mr - Ml) * 0.6));
      ang += (target - ang) * Math.min(1, dt * 3);
      beam.setAttribute('transform', `translate(${piv[0]},${piv[1]}) rotate(${ang})`);
      wl.setAttribute('transform', `translate(${-V.d1 * 60},0) rotate(${-ang})`); wr.setAttribute('transform', `translate(${V.d2 * 60},0) rotate(${-ang})`);
    });
    sliders(ctx, [{ k: 'w1', l: tri('left weight', 'වම් බර', 'இடப் பாரம்'), min: 1, max: 10, v: 4, u: 'N', dp: 0 }, { k: 'd1', l: tri('left distance', 'වම් දුර', 'இடத் தூரம்'), min: 0.5, max: 2.5, st: 0.5, v: 1.5, u: 'm', dp: 1 }, { k: 'w2', l: tri('right weight', 'දකුණු බර', 'வலப் பாரம்'), min: 1, max: 10, v: 3, u: 'N', dp: 0 }, { k: 'd2', l: tri('right distance', 'දකුණු දුර', 'வலத் தூரம்'), min: 0.5, max: 2.5, st: 0.5, v: 2, u: 'm', dp: 1 }], v => {
      V = v; tl.textContent = v.w1; tr.textContent = v.w2;
      const Ml = v.w1 * v.d1, Mr = v.w2 * v.d2;
      info.textContent = `${T(tri('anticlockwise', 'වාමාවර්ත', 'இடஞ்சுழி'))} ${fmt(Ml, 1)} N m  |  ${T(tri('clockwise', 'දක්ෂිණාවර්ත', 'வலஞ்சுழி'))} ${fmt(Mr, 1)} N m`;
      info2.textContent = Ml === Mr ? T(tri('Moments balance: the beam is in equilibrium', 'ඝූර්ණ තුලනය වේ: දණ්ඩ සමතුලිතතාවයේ ඇත', 'திருப்புதிறன்கள் சமன்: சட்டம் சமநிலையில் உள்ளது')) : T(tri('Moments do not balance: the beam turns', 'ඝූර්ණ තුලනය නොවේ: දණ්ඩ කැරකේ', 'திருப்புதிறன்கள் சமனில்லை: சட்டம் சுழல்கிறது'));
    });
    return { n: (ctx.caps || []).length || 2, go() {}, destroy() { stop(); } };
  };

  /* ---------- pressure: solids, liquid depth, hydraulic press, air, floating ---------- */
  SCENES.pressure = (svg, p, ctx) => {
    const mode = p.mode || 'depth', g = el('g', {}, svg);
    const info = text(svg, 200, 24, '', { size: 13, bold: true }), info2 = text(svg, 200, 46, '', { size: 12, color: 'b' });
    if (mode === 'solid') {
      el('rect', { x: 40, y: 190, width: 320, height: 40, fill: col('y'), opacity: 0.5 }, g);
      const blk = el('rect', { fill: col('b') }, g);
      sliders(ctx, [{ k: 'F', l: tri('force (weight)', 'බලය (බර)', 'விசை (நிறை)'), min: 10, max: 100, st: 10, v: 60, u: 'N', dp: 0 }, { k: 'A', l: tri('area of contact', 'ස්පර්ශ වර්ගඵලය', 'தொடுகைப் பரப்பு'), min: 0.1, max: 1, st: 0.1, v: 0.5, u: 'm²', dp: 1 }], v => {
        const w = 40 + v.A * 200, P = v.F / v.A, sink = Math.min(30, P / 20);
        blk.setAttribute('x', 200 - w / 2); blk.setAttribute('width', w); blk.setAttribute('y', 190 - 70 + sink); blk.setAttribute('height', 70);
        info.textContent = `P = F ÷ A = ${v.F} ÷ ${fmt(v.A, 1)} = ${fmt(P, 0)} Pa`;
        info2.textContent = T(tri('Smaller area → bigger pressure → sinks deeper', 'වර්ගඵලය කුඩා නම් පීඩනය වැඩියි, වැඩියෙන් ගිලේ', 'பரப்பு சிறிதானால் அமுக்கம் கூடும், ஆழமாக அமிழும்'));
      });
      return { n: 2, go() {} };
    }
    if (mode === 'depth') {
      el('rect', { x: 120, y: 60, width: 110, height: 170, fill: 'none', stroke: 'var(--ink)', 'stroke-width': 3 }, g);
      const water = el('rect', { x: 122, y: 62, width: 106, height: 166, fill: col('bl'), opacity: 0.35 }, g);
      const jets = [0.25, 0.55, 0.85].map(k => ({ y: 62 + 166 * k, d: el('path', { fill: 'none', stroke: col('bl'), 'stroke-width': 4, 'stroke-linecap': 'round' }, g), h: k }));
      let V = {}, step = 0;
      const draw = () => jets.forEach((j, k) => {
        const depth = j.h * 166 * V.lvl, r = Math.sqrt(depth) * 7 * (V.rho / 1000);
        j.d.setAttribute('d', `M230 ${j.y} Q ${230 + r * 0.7} ${j.y} ${230 + r} ${Math.min(232, j.y + 60 + k * 10)}`); j.d.style.opacity = step >= 1 ? 1 : 0;
        water.setAttribute('y', 62 + 166 * (1 - V.lvl)); water.setAttribute('height', 166 * V.lvl);
      });
      sliders(ctx, [{ k: 'lvl', l: tri('water level', 'ජල මට්ටම', 'நீர் மட்டம்'), min: 0.9, max: 1, st: 0.01, v: 1, dp: 2 }, { k: 'rho', l: tri('density', 'ඝනත්වය', 'அடர்த்தி'), min: 800, max: 1300, st: 100, v: 1000, u: 'kg/m³', dp: 0 }], v => { V = v; draw(); info.textContent = `P = h ρ g`; info2.textContent = T(tri('Deeper hole → water spurts further', 'ගැඹුරු සිදුරෙන් ජලය වඩා දුරට විදී', 'ஆழமான துளையிலிருந்து நீர் அதிக தூரம் பீய்ச்சும்')); });
      return { n: 2, go(i) { step = i; draw(); } };
    }
    if (mode === 'hydraulic') {
      el('path', { d: 'M60 120 V210 H340 V90 M100 120 V180 H300 V90', fill: 'none', stroke: 'var(--ink)', 'stroke-width': 3 }, g);
      el('rect', { x: 62, y: 180, width: 276, height: 28, fill: col('o'), opacity: 0.35 }, g);
      const small = el('rect', { x: 62, y: 120, width: 36, height: 12, fill: col('k') }, g), big = el('rect', { x: 302, y: 90, width: 36, height: 12, fill: col('k') }, g);
      const fs = el('line', { x1: 80, y1: 70, x2: 80, y2: 115, stroke: col('r'), 'stroke-width': 4, 'marker-end': 'url(#ah)' }, g);
      sliders(ctx, [{ k: 'F', l: tri('small force', 'කුඩා බලය', 'சிறிய விசை'), min: 10, max: 100, st: 10, v: 50, u: 'N', dp: 0 }, { k: 'r', l: tri('area ratio A₂ : A₁', 'වර්ගඵල අනුපාතය A₂ : A₁', 'பரப்பு விகிதம் A₂ : A₁'), min: 2, max: 20, v: 10, dp: 0 }], v => {
        info.textContent = `F₂ = F₁ × A₂ ÷ A₁ = ${v.F} × ${v.r} = ${v.F * v.r} N`;
        info2.textContent = T(tri('Pressure is passed equally through the liquid (Pascal)', 'පීඩනය ද්‍රවය හරහා සමානව සම්ප්‍රේෂණය වේ (පැස්කල්)', 'அமுக்கம் திரவத்தினூடாகச் சமமாகக் கடத்தப்படுகிறது (பஸ்கால்)'));
      });
      return { n: 2, go() {} };
    }
    /* floating and sinking: an object in water on a spring balance */
    el('rect', { x: 150, y: 120, width: 200, height: 110, fill: col('bl'), opacity: 0.3 }, g);
    el('path', { d: 'M150 100 V230 H350 V100', fill: 'none', stroke: 'var(--ink)', 'stroke-width': 3 }, g);
    const obj = el('rect', { x: 225, width: 50, height: 50, rx: 4, fill: col('br') }, g);
    sliders(ctx, [{ k: 'rho', l: tri('density of object', 'වස්තුවේ ඝනත්වය', 'பொருளின் அடர்த்தி'), min: 200, max: 2000, st: 100, v: 600, u: 'kg/m³', dp: 0 }], v => {
      const k = v.rho / 1000, y = k < 1 ? 120 - 50 * (1 - k) : 180;
      tween(t => obj.setAttribute('y', 70 + (y - 70) * t), 800);
      info.textContent = k < 1 ? T(tri(`Floats with ${Math.round(k * 100)}% under water`, `${Math.round(k * 100)}% ක් ජලය යට සිටිමින් පාවේ`, `${Math.round(k * 100)}% நீருக்குள் இருந்து மிதக்கிறது`)) : k === 1 ? T(tri('Stays wherever it is put', 'තැබූ තැනම රැඳේ', 'வைத்த இடத்திலேயே நிற்கிறது')) : T(tri('Sinks', 'ගිලේ', 'அமிழ்கிறது'));
      info2.textContent = T(tri('Upthrust = weight of liquid pushed aside (Archimedes)', 'උඩුකුරු තෙරපුම = විස්ථාපිත ද්‍රවයේ බර (ආකිමිඩීස්)', 'மேலுதைப்பு = இடம்பெயர்ந்த திரவத்தின் நிறை (ஆக்கிமிடீஸ்)'));
    });
    return { n: 2, go() {} };
  };

  /* ---------- energy: a pendulum swaps potential and kinetic energy ---------- */
  SCENES.energy = (svg, p, ctx) => {
    const g = el('g', {}, svg), O = [150, 30], L = 150;
    el('line', { x1: 90, y1: 30, x2: 210, y2: 30, stroke: 'var(--ink)', 'stroke-width': 4 }, g);
    const str = el('line', { x1: O[0], y1: O[1], stroke: 'var(--ink)', 'stroke-width': 2 }, g), bob = el('circle', { r: 14, fill: col('a') }, g);
    const bars = [['PE', 'b'], ['KE', 'r'], ['E', 'g']].map(([l, c], k) => { text(g, 290 + k * 34, 228, l, { size: 11, bold: true }); return el('rect', { x: 280 + k * 34, width: 20, fill: col(c) }, g); });
    let th0 = 0.8, t = 0, V = {};
    const stop = A.loop(dt => {
      t += dt; const th = th0 * Math.cos(Math.sqrt(10 / 1.5) * t);
      const x = O[0] + L * Math.sin(th), y = O[1] + L * Math.cos(th);
      str.setAttribute('x2', x); str.setAttribute('y2', y); bob.setAttribute('cx', x); bob.setAttribute('cy', y);
      const h = (1 - Math.cos(th)) / (1 - Math.cos(th0)), E = 180;
      [h * E, (1 - h) * E, E].forEach((v, k) => { bars[k].setAttribute('y', 215 - v); bars[k].setAttribute('height', v); });
    });
    sliders(ctx, [{ k: 'a', l: tri('release angle', 'මුදාහරින කෝණය', 'விடுவிக்கும் கோணம்'), min: 10, max: 60, st: 5, v: 45, u: '°', dp: 0 }], v => { th0 = v.a * Math.PI / 180; t = 0; });
    return { n: (ctx.caps || []).length || 2, go() {}, destroy: stop };
  };

  /* ---------- waves ---------- */
  SCENES.wave = (svg, p, ctx) => {
    const mode = p.mode || 'trans', g = el('g', {}, svg);
    const info = text(svg, 200, 24, '', { size: 13, bold: true });
    if (mode === 'em') {
      const bands = [['γ', 'p'], ['X', 'bl'], ['UV', 'c'], [tri('light', 'ආලෝකය', 'ஒளி'), 'y'], ['IR', 'r'], [tri('micro', 'ක්ෂුද්‍ර', 'நுண்'), 'o'], [tri('radio', 'රේඩියෝ', 'வானொலி'), 'br']];
      bands.forEach(([l, c], k) => { const r = el('rect', { x: 20 + k * 52, y: 120, width: 50, height: 40, fill: col(c), opacity: 0.7, class: 'sd', 'data-s': k + 1 }, g); text(g, 45 + k * 52, 140, l, { size: 11, color: 'w', bold: true }).setAttribute('class', 'sd'); });
      const path = el('path', { fill: 'none', stroke: col('k'), 'stroke-width': 2 }, g);
      let d = 'M20 90'; for (let x = 20; x <= 384; x += 2) { const lam = 6 + (x - 20) / 364 * 70; d += ` L${x} ${90 + 14 * Math.sin((x - 20) / lam * 2 * Math.PI)}`; } path.setAttribute('d', d);
      text(g, 20, 180, tri('short wavelength, high energy', 'කෙටි තරංග ආයාමය, අධි ශක්තිය', 'குறுகிய அலைநீளம், உயர் சக்தி'), { size: 10, anchor: 'start' }); text(g, 384, 180, tri('long wavelength', 'දිගු තරංග ආයාමය', 'நீண்ட அலைநீளம்'), { size: 10, anchor: 'end' });
      info.textContent = T(tri('All travel at 3 × 10⁸ m s⁻¹ in a vacuum', 'රික්තයක සියල්ල 3 × 10⁸ m s⁻¹ වේගයෙන් ගමන් කරයි', 'வெற்றிடத்தில் எல்லாம் 3 × 10⁸ m s⁻¹ வேகத்தில் செல்கின்றன'));
      return { n: 1, go() {} };
    }
    const N = 26, parts = [];
    for (let k = 0; k < N; k++) parts.push(el('circle', { r: mode === 'long' ? 4 : 5, fill: k === 8 ? col('r') : col('b') }, g));
    const lam = el('g', {}, g), lamL = el('line', { stroke: col('a'), 'stroke-width': 2, 'marker-end': 'url(#ah)', 'marker-start': 'url(#ah)' }, lam), lamT = text(lam, 0, 0, 'λ', { size: 14, bold: true, color: 'a' });
    let V = { f: 1, A: 30, v: 120 }, t = 0, step = 0;
    const stop = A.loop(dt => {
      t += dt; const lamPx = V.v / V.f;
      parts.forEach((c, k) => {
        const x0 = 20 + k * 14, ph = 2 * Math.PI * (V.f * t - x0 / lamPx);
        if (mode === 'long') { c.setAttribute('cx', x0 + (V.A / 3) * Math.sin(ph)); c.setAttribute('cy', 140 + ((k * 7) % 5 - 2) * 9); }
        else { c.setAttribute('cx', x0); c.setAttribute('cy', 140 - V.A * Math.sin(ph)); }
      });
      lam.style.opacity = step >= 1 ? 1 : 0;
      lamL.setAttribute('x1', 40); lamL.setAttribute('x2', 40 + lamPx); lamL.setAttribute('y1', 210); lamL.setAttribute('y2', 210); lamT.setAttribute('x', 40 + lamPx / 2); lamT.setAttribute('y', 226);
    });
    sliders(ctx, [{ k: 'f', l: tri('frequency f', 'සංඛ්‍යාතය f', 'அதிர்வெண் f'), min: 0.5, max: 3, st: 0.25, v: 1, u: 'Hz', dp: 2 }, { k: 'A', l: tri('amplitude', 'විස්තාරය', 'வீச்சம்'), min: 5, max: 50, v: 30, dp: 0 }], v => { Object.assign(V, v); info.textContent = `v = f λ  →  λ = ${fmt(V.v / V.f / 40, 2)} m  (v = 3 m s⁻¹)`; });
    return { n: (ctx.caps || []).length || 2, go(i) { step = i; }, destroy: stop };
  };

  /* ---------- optics bench: mirrors, lenses, refraction ---------- */
  SCENES.ray = (svg, p, ctx) => {
    const mode = p.mode || 'lconvex', g = el('g', {}, svg), ax = 140;
    const info = text(svg, 200, 20, '', { size: 12, bold: true });
    const rays = el('g', {}, svg), objG = el('g', {}, svg), imgG = el('g', {}, svg);
    const ray = (pts, c, dash) => el('polyline', { points: pts.map(q => q.join(',')).join(' '), fill: 'none', stroke: col(c), 'stroke-width': 2, 'stroke-dasharray': dash ? '5 4' : null }, rays);
    if (mode === 'refract' || mode === 'tir') {
      el('rect', { x: 0, y: 130, width: 400, height: 120, fill: col('bl'), opacity: 0.18 }, g);
      el('line', { x1: 200, y1: 30, x2: 200, y2: 240, stroke: 'var(--muted)', 'stroke-dasharray': '4 4' }, g);
      text(g, 380, 120, mode === 'tir' ? tri('air', 'වාතය', 'வளி') : tri('air', 'වාතය', 'வளி'), { size: 11, anchor: 'end' }); text(g, 380, 145, mode === 'tir' ? tri('glass', 'වීදුරු', 'கண்ணாடி') : tri('water', 'ජලය', 'நீர்'), { size: 11, anchor: 'end' });
      const n = mode === 'tir' ? 1.5 : 1.33;
      sliders(ctx, [{ k: 'i', l: tri('angle of incidence', 'පතන කෝණය', 'படுகோணம்'), min: 0, max: 85, v: mode === 'tir' ? 30 : 40, u: '°', dp: 0 }], v => {
        rays.innerHTML = ''; const i = v.i * Math.PI / 180, L = 110;
        if (mode === 'refract') {
          const r = Math.asin(Math.sin(i) / n);
          ray([[200 - L * Math.sin(i), 130 - L * Math.cos(i)], [200, 130]], 'r'); ray([[200, 130], [200 + L * Math.sin(r), 130 + L * Math.cos(r)]], 'r');
          info.textContent = `${T(tri('bends towards the normal', 'අභිලම්බය දෙසට නැමේ', 'செவ்வனை நோக்கி வளைகிறது'))}: r = ${fmt(r * 180 / Math.PI, 0)}°`;
        } else {
          const c = Math.asin(1 / n), y0 = 130;
          ray([[200 - L * Math.sin(i), y0 + L * Math.cos(i)], [200, y0]], 'r');
          if (i < c) { const r = Math.asin(Math.sin(i) * n); ray([[200, y0], [200 + L * Math.sin(r), y0 - L * Math.cos(r)]], 'r'); ray([[200, y0], [200 + L * Math.sin(i), y0 + L * Math.cos(i)]], 'r', true); }
          else ray([[200, y0], [200 + L * Math.sin(i), y0 + L * Math.cos(i)]], 'r');
          info.textContent = i < c ? `${T(tri('critical angle', 'අවධි කෝණය', 'அவதிக் கோணம்'))} ≈ ${fmt(c * 180 / Math.PI, 0)}°` : T(tri('Total internal reflection!', 'පූර්ණ අභ්‍යන්තර පරාවර්තනය!', 'முழு அகத் தெறிப்பு!'));
        }
      });
      return { n: (ctx.caps || []).length || 2, go() {} };
    }
    el('line', { x1: 0, y1: ax, x2: 400, y2: ax, stroke: 'var(--muted)', 'stroke-width': 1 }, g);
    const X = 230, f = 60;
    const isLens = mode[0] === 'l', conv = mode === 'lconvex' || mode === 'concave';
    if (isLens) el('path', { d: conv ? `M${X} 50 Q${X + 16} ${ax} ${X} 230 Q${X - 16} ${ax} ${X} 50` : `M${X - 10} 50 L${X + 10} 50 Q${X} ${ax} ${X + 10} 230 L${X - 10} 230 Q${X} ${ax} ${X - 10} 50`, fill: col('c'), opacity: 0.4, stroke: col('c') }, g);
    else if (mode === 'plane') el('line', { x1: X, y1: 40, x2: X, y2: 240, stroke: col('k'), 'stroke-width': 4 }, g);
    else el('path', { d: mode === 'concave' ? `M${X - 14} 50 Q${X + 14} ${ax} ${X - 14} 230` : `M${X + 14} 50 Q${X - 14} ${ax} ${X + 14} 230`, fill: 'none', stroke: col('k'), 'stroke-width': 4 }, g);
    if (mode !== 'plane') { [-1, 1].forEach(s => { el('circle', { cx: X + s * f, cy: ax, r: 3, fill: col('k') }, g); text(g, X + s * f, ax + 12, 'F', { size: 10 }); el('circle', { cx: X + s * 2 * f, cy: ax, r: 2, fill: col('m') }, g); text(g, X + s * 2 * f, ax + 12, isLens ? '2F' : 'C', { size: 9, color: 'm' }); }); }
    sliders(ctx, [{ k: 'u', l: tri('object distance', 'වස්තු දුර', 'பொருள் தூரம்'), min: 20, max: 210, v: 150, dp: 0 }], v => {
      rays.innerHTML = ''; objG.innerHTML = ''; imgG.innerHTML = '';
      const u = v.u, h = 40, ox = X - u;
      el('line', { x1: ox, y1: ax, x2: ox, y2: ax - h, stroke: col('b'), 'stroke-width': 4, 'marker-end': 'url(#ah)' }, objG);
      if (mode === 'plane') {
        el('line', { x1: X + u, y1: ax, x2: X + u, y2: ax - h, stroke: col('b'), 'stroke-width': 3, 'stroke-dasharray': '5 4', 'marker-end': 'url(#ah)' }, imgG);
        ray([[ox, ax - h], [X, ax - h + 20], [ox - 40, ax - h + 40]], 'r'); ray([[X, ax - h + 20], [X + u, ax - h]], 'r', true);
        info.textContent = T(tri('Image: virtual, upright, same size, as far behind as the object is in front', 'ප්‍රතිබිම්බය: අතාත්වික, උඩුකුරු, සමාන ප්‍රමාණය, වස්තුව ඉදිරියෙන් ඇති දුරටම පිටුපසින්', 'விம்பம்: மாய, நிமிர்ந்த, சம அளவு, பொருள் முன்னால் உள்ள அதே தூரத்தில் பின்னால்'));
        return;
      }
      const F = conv ? f : -f;   // converging (+) or diverging (−)
      const vImg = 1 / (1 / F - 1 / u), m = -vImg / u;
      const ix = isLens ? X + vImg : X - vImg, ih = m * h;
      const real = vImg > 0;
      // ray 1: parallel to the axis, then through/away from F
      if (isLens) {
        ray([[ox, ax - h], [X, ax - h]], 'r');
        const far = 400, slope = (F > 0 ? h / F : -h / F) * (F > 0 ? 1 : -1);
        ray([[X, ax - h], [far, ax - h + (far - X) * h / F]], 'r');
        if (!real) ray([[X, ax - h], [ix, ax - ih]], 'r', true);
        ray([[ox, ax - h], [X, ax], [400, ax + (400 - X) * h / u]], 'g');
        if (!real) ray([[X, ax], [ix, ax - ih]], 'g', true);
      } else {
        ray([[ox, ax - h], [X, ax - h]], 'r');
        const back = 0; ray([[X, ax - h], [back, ax - h + (X - back) * h / F]], 'r');
        if (!real) ray([[X, ax - h], [ix, ax - ih]], 'r', true);
        ray([[ox, ax - h], [X, ax], [ox, ax + h]], 'g');
        if (!real) ray([[X, ax], [ix, ax - ih]], 'g', true);
      }
      if (isFinite(vImg) && Math.abs(vImg) < 600) el('line', { x1: ix, y1: ax, x2: ix, y2: ax - ih, stroke: col('p'), 'stroke-width': 4, 'stroke-dasharray': real ? null : '5 4', 'marker-end': 'url(#ah)' }, imgG);
      info.textContent = !isFinite(vImg) || Math.abs(u - F) < 2 ? T(tri('Object at F: the image is at infinity', 'වස්තුව F හි: ප්‍රතිබිම්බය අනන්තයේ', 'பொருள் F இல்: விம்பம் முடிவிலியில்'))
        : `${real ? T(tri('real, inverted', 'තාත්වික, යටිකුරු', 'உண்மை, தலைகீழ்')) : T(tri('virtual, upright', 'අතාත්වික, උඩුකුරු', 'மாய, நிமிர்ந்த'))}, ${Math.abs(m) > 1.05 ? T(tri('magnified', 'විශාලිත', 'உருப்பெருத்த')) : Math.abs(m) < 0.95 ? T(tri('diminished', 'කුඩා', 'சிறுத்த')) : T(tri('same size', 'සමාන ප්‍රමාණය', 'சம அளவு'))}`;
    });
    return { n: (ctx.caps || []).length || 2, go() {} };
  };

  /* ---------- electric circuits ---------- */
  SCENES.circuit = (svg, p, ctx) => {
    const mode = p.mode || 'ohm', g = el('g', {}, svg);
    const info = text(svg, 200, 4, '', { size: 13, bold: true }), info2 = text(svg, 200, 22, '', { size: 12, color: 'b' });
    const wire = d => el('path', { d, fill: 'none', stroke: 'var(--ink)', 'stroke-width': 3, 'stroke-linejoin': 'round' }, g);
    const resistor = (x, y, lab, vert) => { const r = el('rect', vert ? { x: x - 9, y: y - 24, width: 18, height: 48, rx: 3 } : { x: x - 24, y: y - 9, width: 48, height: 18, rx: 3 }, g); r.setAttribute('fill', 'var(--paper)'); r.setAttribute('stroke', 'var(--ink)'); r.setAttribute('stroke-width', 2.5); text(g, x + (vert ? 22 : 0), y + (vert ? 0 : -18), lab, { size: 11, bold: true }); return r; };
    const meter = (x, y, l) => { el('circle', { cx: x, cy: y, r: 13, fill: 'var(--paper)', stroke: 'var(--ink)', 'stroke-width': 2.5 }, g); text(g, x, y, l, { size: 12, bold: true }); return text(g, x, y + 24, '', { size: 11, color: 'a', bold: true }); };
    const cell = (x, y) => { el('line', { x1: x - 4, y1: y - 16, x2: x - 4, y2: y + 16, stroke: 'var(--ink)', 'stroke-width': 3 }, g); el('line', { x1: x + 4, y1: y - 8, x2: x + 4, y2: y + 8, stroke: 'var(--ink)', 'stroke-width': 6 }, g); };
    const bulb = (x, y) => { const c = el('circle', { cx: x, cy: y, r: 14, fill: col('y'), 'fill-opacity': 0.2, stroke: 'var(--ink)', 'stroke-width': 2.5 }, g); el('path', { d: `M${x - 9} ${y - 9}L${x + 9} ${y + 9}M${x + 9} ${y - 9}L${x - 9} ${y + 9}`, stroke: 'var(--ink)', 'stroke-width': 2 }, g); return c; };
    const elec = el('g', {}, svg); let paths = [], stop = null, speed = 1;
    const flow = (ds, cnt) => { elec.innerHTML = ''; paths = ds.map(d => { const pa = el('path', { d, fill: 'none' }, elec); const dots = Array.from({ length: cnt }, () => el('circle', { r: 3, fill: col('bl') }, elec)); return { pa, dots }; }); };
    stop = A.loop((dt, t) => paths.forEach((q, j) => { const L = q.pa.getTotalLength(); q.dots.forEach((c, k) => { const pt = q.pa.getPointAtLength(((k / q.dots.length + t * 0.12 * speed * (q.sp || 1)) % 1) * L); c.setAttribute('cx', pt.x); c.setAttribute('cy', pt.y); }); }));
    if (mode === 'series' || mode === 'parallel') {
      cell(60, 140);
      if (mode === 'series') { wire('M64 140 H60 V60 H340 V220 H60 V148'); const r1 = resistor(150, 60, 'R₁'), r2 = resistor(260, 60, 'R₂'); const am = meter(340, 140, 'A'); flow(['M60 140 V60 H340 V220 H60 Z'], 22);
        sliders(ctx, [{ k: 'V', l: tri('voltage', 'වෝල්ටීයතාව', 'வோல்ற்றளவு'), min: 1, max: 12, v: 6, u: 'V', dp: 0 }, { k: 'R1', l: 'R₁', min: 1, max: 20, v: 4, u: 'Ω', dp: 0 }, { k: 'R2', l: 'R₂', min: 1, max: 20, v: 8, u: 'Ω', dp: 0 }], v => { const R = v.R1 + v.R2, I = v.V / R; speed = I * 2; am.textContent = `${fmt(I, 2)} A`; info.textContent = `R = R₁ + R₂ = ${R} Ω`; info2.textContent = `I = V ÷ R = ${fmt(I, 2)} A · V₁ = ${fmt(I * v.R1, 1)} V , V₂ = ${fmt(I * v.R2, 1)} V`; });
      } else { wire('M64 140 H60 V60 H300 V220 H60 V148 M180 60 V220'); resistor(180, 140, 'R₁', true); resistor(300, 140, 'R₂', true); const am = meter(120, 60, 'A'); flow(['M60 140 V60 H180 V220 H60 Z', 'M180 60 H300 V220 H180'], 16);
        sliders(ctx, [{ k: 'V', l: tri('voltage', 'වෝල්ටීයතාව', 'வோல்ற்றளவு'), min: 1, max: 12, v: 6, u: 'V', dp: 0 }, { k: 'R1', l: 'R₁', min: 1, max: 20, v: 4, u: 'Ω', dp: 0 }, { k: 'R2', l: 'R₂', min: 1, max: 20, v: 12, u: 'Ω', dp: 0 }], v => { const R = 1 / (1 / v.R1 + 1 / v.R2), I = v.V / R; speed = I; paths.forEach((q, j) => { q.sp = j ? (v.V / v.R2) / I * 2 : 1; }); am.textContent = `${fmt(I, 2)} A`; info.textContent = `1/R = 1/R₁ + 1/R₂ → R = ${fmt(R, 2)} Ω`; info2.textContent = `I₁ = ${fmt(v.V / v.R1, 2)} A , I₂ = ${fmt(v.V / v.R2, 2)} A`; });
      }
      return { n: (ctx.caps || []).length || 2, go() {}, destroy: stop };
    }
    if (mode === 'wire') {
      wire('M64 140 H60 V60 H340 V220 H60 V148'); cell(60, 140); const wr = el('rect', { x: 120, y: 52, width: 160, height: 16, rx: 8, fill: col('o') }, g); const am = meter(340, 140, 'A'); flow(['M60 140 V60 H340 V220 H60 Z'], 18);
      sliders(ctx, [{ k: 'L', l: tri('length', 'දිග', 'நீளம்'), min: 0.5, max: 2, st: 0.25, v: 1, u: 'm', dp: 2 }, { k: 'A', l: tri('thickness (area)', 'ඝනකම (වර්ගඵලය)', 'தடிப்பு (பரப்பு)'), min: 0.5, max: 2, st: 0.25, v: 1, u: 'mm²', dp: 2 }], v => { const R = 2 * v.L / v.A, I = 3 / R; speed = I * 2; wr.setAttribute('height', 8 + v.A * 8); wr.setAttribute('y', 60 - (8 + v.A * 8) / 2); wr.setAttribute('width', 80 * v.L); am.textContent = `${fmt(I, 2)} A`; info.textContent = `R ∝ L ÷ A → R = ${fmt(R, 1)} Ω`; info2.textContent = T(tri('Longer wire → more resistance. Thicker wire → less resistance.', 'දිග කම්බියක ප්‍රතිරෝධය වැඩියි. ඝන කම්බියක ප්‍රතිරෝධය අඩුයි.', 'நீண்ட கம்பி → கூடிய தடை. தடித்த கம்பி → குறைந்த தடை.')); });
      return { n: 2, go() {}, destroy: stop };
    }
    /* Ohm's law: cell, bulb or resistor, ammeter and voltmeter, plus a V–I graph */
    wire('M64 140 H60 V60 H220 V220 H60 V148'); cell(60, 140); const lamp = mode === 'flow' ? bulb(220, 140) : resistor(220, 140, 'R', true); const am = meter(140, 60, 'A'); let vm = null;
    { el('path', { d: mode === 'flow' ? 'M220 100 H290 V180 H220' : 'M220 100 H262 V180 H220', fill: 'none', stroke: 'var(--muted)', 'stroke-width': 2, 'stroke-dasharray': '4 3' }, g); }
    vm = meter(mode === 'flow' ? 290 : 262, 140, 'V'); flow(['M60 140 V60 H220 V220 H60 Z'], 18);
    const gx = 302, gy = 220; if (mode === 'ohm') axes(svg, gx, gy, 90, 130, 'I / A', 'V / V');
    const pl = el('polyline', { fill: 'none', stroke: col('b'), 'stroke-width': 2.5 }, svg), pts = [];
    sliders(ctx, [{ k: 'V', l: tri('voltage', 'වෝල්ටීයතාව', 'வோல்ற்றளவு'), min: 0, max: 12, v: 6, u: 'V', dp: 0 }].concat(mode === 'ohm' ? [{ k: 'R', l: tri('resistance', 'ප්‍රතිරෝධය', 'தடை'), min: 2, max: 20, v: 6, u: 'Ω', dp: 0 }] : []), v => {
      const R = v.R || 6, I = v.V / R; speed = I * 2.5; am.textContent = `${fmt(I, 2)} A`; vm.textContent = `${v.V} V`;
      if (mode === 'flow') { lamp.setAttribute('fill-opacity', Math.min(1, I)); info.textContent = T(tri('Electrons flow from − to + ; conventional current flows from + to −', 'ඉලෙක්ට්‍රෝන − සිට + දක්වා ගලයි; සම්මත ධාරාව + සිට − දක්වා ගලයි', 'இலத்திரன்கள் − இலிருந்து + க்குப் பாய்கின்றன; வழக்கமான ஓட்டம் + இலிருந்து − க்கு')); info2.textContent = `I = ${fmt(I, 2)} A`; return; }
      info.textContent = `V = I R → I = ${v.V} ÷ ${R} = ${fmt(I, 2)} A`; info2.textContent = T(tri('The V–I graph is a straight line through the origin', 'V–I ප්‍රස්තාරය මූල ලක්ෂ්‍යය හරහා යන සරල රේඛාවකි', 'V–I வரைபு உற்பத்தி வழியாகச் செல்லும் நேர்கோடு'));
      pl.setAttribute('points', `${gx},${gy} ${gx + Math.min(110, 12 / R * 30)},${gy - 12 * 10}`.replace(/,(\d+)$/, ',$1'));
      pl.setAttribute('points', `${gx},${gy} ${gx + Math.min(88, (12 / R) * 14)},${gy - 120}`);
    });
    return { n: (ctx.caps || []).length || 2, go() {}, destroy: stop };
  };

  /* ---------- magnetism and electromagnetic induction ---------- */
  SCENES.magnet = (svg, p, ctx) => {
    const mode = p.mode || 'bar', g = el('g', {}, svg);
    const info = text(svg, 200, 20, '', { size: 12, bold: true });
    if (mode === 'bar') {
      for (let k = -4; k <= 4; k++) { if (!k) continue; const h = k * 22; el('path', { d: `M150 125 C 150 ${125 - h * 2}, 250 ${125 - h * 2}, 250 125`, fill: 'none', stroke: col('bl'), 'stroke-width': 1.4, 'marker-mid': 'url(#ah)' }, g); }
      el('rect', { x: 150, y: 110, width: 50, height: 30, fill: col('r') }, g); el('rect', { x: 200, y: 110, width: 50, height: 30, fill: col('bl') }, g);
      text(g, 175, 125, 'N', { size: 14, color: 'w', bold: true }); text(g, 225, 125, 'S', { size: 14, color: 'w', bold: true });
      info.textContent = T(tri('Field lines go from N to S outside the magnet', 'චුම්බකයෙන් පිටත ක්ෂේත්‍ර රේඛා N සිට S දක්වා යයි', 'காந்தத்திற்கு வெளியே புலக்கோடுகள் N இலிருந்து S க்குச் செல்கின்றன'));
      return { n: 1, go() {} };
    }
    if (mode === 'wire' || mode === 'solenoid') {
      if (mode === 'wire') {
        el('circle', { cx: 200, cy: 135, r: 10, fill: col('k') }, g); text(g, 200, 135, '•', { size: 16, color: 'w' });
        [30, 55, 80].forEach(r => el('circle', { cx: 200, cy: 135, r, fill: 'none', stroke: col('bl'), 'stroke-width': 1.6, 'stroke-dasharray': '10 6' }, g));
        const rot = el('g', {}, g); el('path', { d: 'M200 55 l8 -5 l0 10 z', fill: col('bl') }, rot);
        const stop = A.loop((dt, t) => rot.setAttribute('transform', `rotate(${-t * 40} 200 135)`));
        info.textContent = T(tri('Current out of the page: field lines are anticlockwise circles (right-hand grip rule)', 'පිටුවෙන් පිටතට ධාරාව: ක්ෂේත්‍ර රේඛා වාමාවර්ත වෘත්ත (දකුණු අත් ග්‍රහණ නීතිය)', 'பக்கத்திலிருந்து வெளியே மின்னோட்டம்: புலக்கோடுகள் இடஞ்சுழி வட்டங்கள் (வலக்கைப் பிடி விதி)'));
        return { n: 1, go() {}, destroy: stop };
      }
      for (let k = 0; k < 8; k++) el('ellipse', { cx: 120 + k * 22, cy: 135, rx: 8, ry: 34, fill: 'none', stroke: col('o'), 'stroke-width': 3 }, g);
      [-1, 1].forEach(s => el('path', { d: `M110 ${135 + s * 14} C 40 ${135 + s * 90}, 360 ${135 + s * 90}, 290 ${135 + s * 14}`, fill: 'none', stroke: col('bl'), 'stroke-width': 1.4 }, g));
      el('line', { x1: 110, y1: 135, x2: 290, y2: 135, stroke: col('bl'), 'stroke-width': 1.4, 'marker-end': 'url(#ah)' }, g);
      text(g, 95, 135, 'S', { size: 16, bold: true, color: 'bl' }); text(g, 305, 135, 'N', { size: 16, bold: true, color: 'r' });
      info.textContent = T(tri('A coil carrying current behaves like a bar magnet', 'ධාරාවක් ගෙන යන දඟරයක් දණ්ඩ චුම්බකයක් මෙන් හැසිරේ', 'மின்னோட்டம் செல்லும் சுருள் சட்டக் காந்தம் போல் நடந்துகொள்கிறது'));
      return { n: 1, go() {} };
    }
    if (mode === 'motor') {
      el('rect', { x: 60, y: 80, width: 50, height: 110, fill: col('r') }, g); el('rect', { x: 290, y: 80, width: 50, height: 110, fill: col('bl') }, g);
      text(g, 85, 135, 'N', { size: 16, color: 'w', bold: true }); text(g, 315, 135, 'S', { size: 16, color: 'w', bold: true });
      const coil = el('g', {}, g); const rect = el('rect', { x: -70, y: -40, width: 140, height: 80, fill: 'none', stroke: col('o'), 'stroke-width': 5 }, coil);
      let V = { I: 3 }, ang = 0;
      const stop = A.loop(dt => { ang += V.I * dt * 60; const c = Math.cos(ang * Math.PI / 180); coil.setAttribute('transform', `translate(200,135) scale(${Math.abs(c) < 0.05 ? 0.05 : c},1)`); });
      sliders(ctx, [{ k: 'I', l: tri('current', 'ධාරාව', 'மின்னோட்டம்'), min: 0, max: 6, v: 3, u: 'A', dp: 0 }], v => { V = v; info.textContent = T(tri('Force on the coil turns it (Fleming’s left-hand rule)', 'දඟරය මත බලය එය කරකවයි (ෆ්ලෙමින්ගේ වම් අත් නීතිය)', 'சுருளின் மீதான விசை அதைச் சுழற்றுகிறது (பிளெமிங்கின் இடக்கை விதி)')); });
      return { n: (ctx.caps || []).length || 1, go() {}, destroy: stop };
    }
    /* induction: move a magnet into a coil, the galvanometer needle swings */
    for (let k = 0; k < 7; k++) el('ellipse', { cx: 230 + k * 18, cy: 120, rx: 7, ry: 30, fill: 'none', stroke: col('o'), 'stroke-width': 3 }, g);
    el('path', { d: 'M230 150 V200 H300 M350 150 V200 H330', fill: 'none', stroke: 'var(--ink)', 'stroke-width': 2 }, g);
    el('circle', { cx: 315, cy: 200, r: 16, fill: 'var(--paper)', stroke: 'var(--ink)', 'stroke-width': 2 }, g); const needle = el('line', { x1: 315, y1: 210, x2: 315, y2: 188, stroke: col('r'), 'stroke-width': 2.5 }, g);
    const mag = el('g', {}, g); el('rect', { x: -60, y: -12, width: 30, height: 24, fill: col('r') }, mag); el('rect', { x: -30, y: -12, width: 30, height: 24, fill: col('bl') }, mag); text(mag, -45, 0, 'S', { size: 11, color: 'w', bold: true }); text(mag, -15, 0, 'N', { size: 11, color: 'w', bold: true });
    let x = 120, last = 120, V = { s: 2 };
    const stop = A.loop((dt, t) => { last = x; x = 150 + 70 * Math.sin(t * V.s); mag.setAttribute('transform', `translate(${x},120)`); const v = (x - last) / dt; needle.setAttribute('transform', `rotate(${Math.max(-60, Math.min(60, v * 0.35))} 315 210)`); });
    sliders(ctx, [{ k: 's', l: tri('speed of the magnet', 'චුම්බකයේ වේගය', 'காந்தத்தின் வேகம்'), min: 0, max: 5, st: 0.5, v: 2, dp: 1 }], v => { V = v; info.textContent = T(tri('A changing magnetic field induces a current; faster → bigger current', 'වෙනස් වන චුම්බක ක්ෂේත්‍රයක් ධාරාවක් ප්‍රේරණය කරයි; වේගය වැඩි නම් ධාරාව වැඩියි', 'மாறும் காந்தப்புலம் மின்னோட்டத்தைத் தூண்டுகிறது; வேகம் கூடின் மின்னோட்டம் கூடும்')); });
    return { n: (ctx.caps || []).length || 1, go() {}, destroy: stop };
  };

  /* ---------- heating curve ---------- */
  SCENES.heating = (svg, p, ctx) => {
    axes(svg, 50, 225, 320, 190, tri('time', 'කාලය', 'நேரம்'), tri('temperature / °C', 'උෂ්ණත්වය / °C', 'வெப்பநிலை / °C'));
    const pts = [[0, -20], [40, 0], [110, 0], [190, 100], [290, 100], [320, 130]];
    const X = t => 50 + t, Y = c => 225 - (c + 20) * 1.25;
    const line = el('polyline', { fill: 'none', stroke: col('r'), 'stroke-width': 3 }, svg);
    text(svg, X(75), Y(0) - 12, tri('melting (0 °C)', 'දියවීම (0 °C)', 'உருகுதல் (0 °C)'), { size: 10, color: 'b' }); text(svg, X(240), Y(100) - 12, tri('boiling (100 °C)', 'නැටීම (100 °C)', 'கொதித்தல் (100 °C)'), { size: 10, color: 'b' });
    const lab = text(svg, 250, 40, '', { size: 12, bold: true });
    const names = [tri('ice warms up', 'අයිස් රත් වේ', 'பனிக்கட்டி சூடாகிறது'), tri('ice melts: heat breaks bonds, temperature stays the same (latent heat)', 'අයිස් දිය වේ: තාපය බන්ධන බිඳියි, උෂ්ණත්වය නොවෙනස් (ගුප්ත තාපය)', 'பனிக்கட்டி உருகுகிறது: வெப்பம் பிணைப்புகளை உடைக்கிறது, வெப்பநிலை மாறாது (மறைவெப்பம்)'), tri('water warms up', 'ජලය රත් වේ', 'நீர் சூடாகிறது'), tri('water boils at 100 °C', 'ජලය 100 °C දී නටයි', 'நீர் 100 °C இல் கொதிக்கிறது'), tri('steam warms up', 'වාෂ්ප රත් වේ', 'நீராவி சூடாகிறது')];
    let stop = null;
    return { n: 5, go(i) {
      if (stop) stop();
      const seg = pts.slice(0, i + 2); lab.textContent = T(names[i]);
      stop = tween(k => { const a = pts[i], b = pts[i + 1]; const cur = seg.slice(0, -1).concat([[a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]]); line.setAttribute('points', cur.map(q => `${X(q[0])},${Y(q[1])}`).join(' ')); }, 1200);
    }, destroy() { if (stop) stop(); } };
  };

  /* ---------- electronics: diode and rectification ---------- */
  SCENES.rectify = (svg, p, ctx) => {
    const mode = p.mode || 'half';
    axes(svg, 30, 100, 350, 70, 't', tri('input', 'ආදානය', 'உள்ளீடு'));
    axes(svg, 30, 225, 350, 70, 't', tri('output', 'ප්‍රතිදානය', 'வெளியீடு'));
    const inp = el('path', { fill: 'none', stroke: col('b'), 'stroke-width': 2.5 }, svg), out = el('path', { fill: 'none', stroke: col('r'), 'stroke-width': 2.5 }, svg);
    let s = 'M30 100', o = 'M30 225';
    for (let x = 0; x <= 340; x += 2) { const v = Math.sin(x / 340 * 4 * Math.PI); s += ` L${30 + x} ${100 - v * 50}`; const w = mode === 'half' ? Math.max(0, v) : Math.abs(v); o += ` L${30 + x} ${225 - w * 50}`; }
    inp.setAttribute('d', s); out.setAttribute('d', o);
    const len = out.getTotalLength(); out.style.strokeDasharray = len; out.style.strokeDashoffset = len;
    return { n: 2, go(i) { tween(k => { out.style.strokeDashoffset = i >= 1 ? len * (1 - k) : len; }, 1600); } };
  };

  /* ---------- a generic graph with a tracer ---------- */
  SCENES.graph = (svg, p, ctx) => {
    axes(svg, 50, 220, 320, 180, p.xl || 'x', p.yl || 'y');
    const fns = (p.f || ['x']).map(src => OL.expr(src, ['x', 'k']));
    const lines = fns.map((_, j) => el('polyline', { fill: 'none', stroke: col(['b', 'r', 'g', 'a'][j]), 'stroke-width': 3 }, svg));
    (p.labels || []).forEach((l, j) => text(svg, 360, 40 + j * 18, l, { size: 11, anchor: 'end', color: ['b', 'r', 'g', 'a'][j], bold: true }));
    const draw = k => lines.forEach((ln, j) => { const pts = []; for (let x = 0; x <= 1.0001; x += 0.02) { const y = fns[j](x, k); if (y > 1.06) break; pts.push(`${50 + x * 300},${220 - Math.max(0, Math.min(1.05, y)) * 170}`); } ln.setAttribute('points', pts.join(' ')); });
    if (p.sl) sliders(ctx, [p.sl], v => draw(v[p.sl.k])); else draw(1);
    return { n: (ctx.caps || []).length || 1, go(i) { lines.forEach((ln, j) => { ln.style.opacity = j <= i || !p.stepLines ? 1 : 0; }); } };
  };
})();
