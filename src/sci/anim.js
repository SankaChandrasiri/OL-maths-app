/* Science animations: a learner-paced player plus a library of scenes.
   Design follows multimedia-learning research: short segments the student steps through
   (segmenting), the part being explained is highlighted (signalling), labels sit on the
   picture next to what they name (spatial contiguity), and sliders let the student change a
   quantity and see what happens (guided exploration, as in PhET simulations). */
(function () {
  const OL = window.OL, S = OL.sci, T = S.T;
  const NS = 'http://www.w3.org/2000/svg';
  const calm = () => document.documentElement.classList.contains('calm') || (!document.documentElement.classList.contains('motion') && window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  const COL = { b: 'var(--brand)', a: '#E8A33D', g: '#2E9E5B', r: '#D9534F', p: '#7E57C2', k: 'var(--ink)', m: 'var(--muted)', y: '#F2C94C', bl: '#2F80ED', pk: '#E96BA8', br: '#9C6B3E', c: '#26A6B8', o: '#F2994A', w: '#fff', gr: '#9AA5A8' };
  const col = c => COL[c] || c || COL.b;

  /* ---------- tiny SVG helpers shared by every scene ---------- */
  function el(tag, at = {}, parent) {
    const e = document.createElementNS(NS, tag);
    for (const k in at) if (at[k] !== undefined && at[k] !== null) e.setAttribute(k, at[k]);
    if (parent) parent.appendChild(e);
    return e;
  }
  function text(parent, x, y, s, o = {}) {
    const t = el('text', { x, y, 'font-size': o.size || 12, 'text-anchor': o.anchor || 'middle', 'dominant-baseline': o.base || 'middle', fill: col(o.color || 'k'), 'font-weight': o.bold ? 700 : 500, class: o.cls || 'stx' }, parent);
    t.textContent = T(s);
    return t;
  }
  const ease = t => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  /* run fn(k) for k from 0 to 1; returns a stop function */
  function tween(fn, ms = 700) {
    if (calm()) { fn(1); return () => {}; }
    let stop = false; const t0 = performance.now();
    const f = now => { if (stop) return; const k = Math.min(1, (now - t0) / ms); fn(ease(k)); if (k < 1) requestAnimationFrame(f); };
    requestAnimationFrame(f);
    return () => { stop = true; };
  }
  /* a loop that runs while the scene is on screen */
  function loop(fn) {
    let on = true, last = performance.now();
    const f = now => { if (!on) return; const dt = Math.min(0.05, (now - last) / 1000); last = now; fn(dt, now / 1000); requestAnimationFrame(f); };
    requestAnimationFrame(f);
    return () => { on = false; };
  }
  function arrowHead(svg) {
    let d = svg.querySelector('defs'); if (!d) d = el('defs', {}, svg);
    if (!svg.querySelector('#ah')) {
      const m = el('marker', { id: 'ah', viewBox: '0 0 10 10', refX: 8, refY: 5, markerWidth: 6, markerHeight: 6, orient: 'auto-start-reverse' }, d);
      el('path', { d: 'M0 0L10 5L0 10z', fill: 'context-stroke' }, m);
    }
  }
  /* ---------- realistic shading for every picture ----------
     Flat fills become lit gradients (a soft highlight up and to the left, a darker edge below),
     faint fills get more body, and solid shapes cast a soft shadow. Works on any scene, also on
     shapes a scene adds or recolours later. Text, lines, arrows and dots are left alone. */
  const MIX = (() => { try { return CSS.supports('color', 'color-mix(in srgb, red 50%, white)'); } catch (e) { return false; } })();
  const SKIP = /^(none|transparent|currentcolor|var\(--(paper|bg|card|surface)\)|#fff(fff)?|white)$/i;
  let rfN = 0;
  function realify(svg) {
    if (svg._rf) return; const id = 'rf' + (++rfN), cache = {};
    let d = svg.querySelector('defs'); if (!d) d = el('defs', {}, svg); svg.insertBefore(d, svg.firstChild);
    const f = el('filter', { id: id + 's', x: '-20%', y: '-20%', width: '140%', height: '150%' }, d);
    el('feDropShadow', { dx: 0, dy: 1.6, stdDeviation: 1.8, 'flood-color': '#000', 'flood-opacity': 0.22 }, f);
    const vb = (svg.getAttribute('viewBox') || '0 0 400 250').split(/\s+/).map(Number);
    const stop = (g, o, c, mixW, mixK) => { const st = el('stop', { offset: o }, g); const v = MIX && mixW ? `color-mix(in srgb, ${c} ${100 - mixW}%, white)` : MIX && mixK ? `color-mix(in srgb, ${c} ${100 - mixK}%, black)` : c; st.setAttribute('style', `stop-color:${v}`); if (!MIX && mixW) st.setAttribute('stop-opacity', 0.75); };
    const grad = (c, round) => {
      const k = (round ? 'r' : 'l') + c; if (cache[k]) return cache[k];
      const gid = `${id}g${Object.keys(cache).length}`;
      const g = round ? el('radialGradient', { id: gid, cx: 0.45, cy: 0.42, r: 0.62, fx: 0.32, fy: 0.28 }, d) : el('linearGradient', { id: gid, x1: 0, y1: 0, x2: 0.25, y2: 1 }, d);
      if (round) { stop(g, 0, c, 70); stop(g, 0.3, c, 25); stop(g, 0.75, c); stop(g, 1, c, 0, 30); } else { stop(g, 0, c, 30); stop(g, 0.55, c); stop(g, 1, c, 0, 20); }
      return (cache[k] = `url(#${gid})`);
    };
    const one = e => {
      if (e.closest('defs,marker,pattern,mask,clipPath') || e.closest('.norf')) return;
      const fill = e.getAttribute('fill'); if (!fill || /^url\(/.test(fill) || SKIP.test(fill.trim())) return;
      const tag = e.tagName.toLowerCase(), round = tag === 'circle' || tag === 'ellipse';
      if (tag === 'circle' && +e.getAttribute('r') < 3) return;
      if (tag === 'rect') { const w = +e.getAttribute('width'), h = +e.getAttribute('height'); if (w >= vb[2] * 0.9 && h >= vb[3] * 0.8) return; if (w < 4 || h < 4) return; }
      e.setAttribute('fill', grad(fill, round));
      let op = e.getAttribute('fill-opacity'); op = op == null ? 1 : +op;
      if (op > 0 && op < 0.5) { op = Math.min(0.6, op * 2.4); e.setAttribute('fill-opacity', op); }
      const st = e.getAttribute('stroke'); if (MIX && st && st === fill && !/^url/.test(st)) e.setAttribute('stroke', `color-mix(in srgb, ${st} 78%, black)`);
      if (op >= 0.45 && !e.getAttribute('filter') && !e.closest('[filter]')) e.setAttribute('filter', `url(#${id}s)`);
    };
    const scan = root => { if (root.nodeType !== 1) return; if (/^(rect|circle|ellipse|path|polygon)$/i.test(root.tagName)) one(root); root.querySelectorAll && root.querySelectorAll('rect,circle,ellipse,path,polygon').forEach(one); };
    scan(svg); svg._rf = 1;
    if (window.MutationObserver) { const mo = new MutationObserver(list => list.forEach(r => r.type === 'childList' ? r.addedNodes.forEach(scan) : scan(r.target))); mo.observe(svg, { childList: true, subtree: true, attributes: true, attributeFilter: ['fill'] }); }
  }
  const lerp = (a, b, k) => a + (b - a) * k;
  const fmt = (v, dp = 2) => { const r = Math.round(v * Math.pow(10, dp)) / Math.pow(10, dp); return String(r).replace('-', '−'); };

  /* ---------- the player ---------- */
  const SCENES = {};
  function mount(host, spec) {
    const caps = spec.caps || [];
    host.classList.add('sanim');
    host.innerHTML = `<div class="sa-stage"><svg viewBox="0 0 ${spec.w || 400} ${spec.h || 250}" role="img" aria-label="${S.esc(T(spec.alt || caps[0] || ''))}"></svg></div>
      <div class="sa-ctrl"></div>
      <p class="sa-cap" aria-live="polite"></p>
      <div class="sa-bar"><button type="button" class="sa-b" data-a="prev" aria-label="${S.esc(__t('Back', 'පෙර', 'பின்'))}">‹</button>
        <button type="button" class="sa-b sa-play" data-a="play" aria-label="${S.esc(__t('Play', 'ධාවනය', 'இயக்கு'))}">▶</button>
        <span class="sa-dots"></span>
        <button type="button" class="sa-b" data-a="next" aria-label="${S.esc(__t('Next step', 'ඊළඟ පියවර', 'அடுத்த படி'))}">›</button></div>`;
    const svg = host.querySelector('svg'), capEl = host.querySelector('.sa-cap'), dots = host.querySelector('.sa-dots'), ctrl = host.querySelector('.sa-ctrl');
    arrowHead(svg);
    const make = SCENES[spec.s];
    if (!make) { capEl.textContent = 'Missing animation: ' + spec.s; return { destroy() {} }; }
    const sc = make(svg, spec.p || {}, { ctrl, caps, el, text, tween, loop, col, fmt, lerp, T, host }) || {};
    realify(svg);
    const n = Math.max(1, sc.n || caps.length || 1);
    dots.innerHTML = Array.from({ length: n }, (_, i) => `<button type="button" data-i="${i}" aria-label="${i + 1}"></button>`).join('');
    let i = -1, timer = 0, playing = false;
    function go(k, instant) {
      k = Math.max(0, Math.min(n - 1, k));
      if (k === i) return;
      i = k;
      if (sc.go) sc.go(i, instant);
      capEl.textContent = T(caps[i] || '');
      capEl.classList.remove('in'); void capEl.offsetWidth; capEl.classList.add('in');
      dots.querySelectorAll('button').forEach((b, j) => { b.classList.toggle('on', j === i); b.classList.toggle('past', j < i); });
    }
    function stopPlay() { playing = false; clearTimeout(timer); host.querySelector('.sa-play').textContent = '▶'; }
    function play() {
      if (playing) return stopPlay();
      playing = true; host.querySelector('.sa-play').textContent = '❚❚';
      if (i >= n - 1) go(0);
      const tick = () => { if (!playing) return; if (i >= n - 1) return stopPlay(); go(i + 1); timer = setTimeout(tick, calm() ? 5200 : 3600); };
      timer = setTimeout(tick, calm() ? 5200 : 3600);
    }
    host.querySelector('.sa-bar').onclick = e => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.i) { stopPlay(); go(+b.dataset.i); return; }
      if (b.dataset.a === 'prev') { stopPlay(); go(i - 1); }
      if (b.dataset.a === 'next') { stopPlay(); go(i + 1); }
      if (b.dataset.a === 'play') play();
    };
    host.tabIndex = 0;
    host.onkeydown = e => { if (e.target.closest('input')) return; if (e.key === 'ArrowRight') { stopPlay(); go(i + 1); } if (e.key === 'ArrowLeft') { stopPlay(); go(i - 1); } };
    /* the frame grows to hold the whole drawing, so no label is cut off at the edge */
    const grow = () => { try { const v = svg.viewBox.baseVal, b = svg.getBBox(), p = 6; if (!b.width) return; const x = Math.max(v.x - 90, Math.min(v.x, b.x - p)), y = Math.max(v.y - 60, Math.min(v.y, b.y - p)), X = Math.min(v.x + v.width + 90, Math.max(v.x + v.width, b.x + b.width + p)), Y = Math.min(v.y + v.height + 60, Math.max(v.y + v.height, b.y + b.height + p)); if (x < v.x || y < v.y || X > v.x + v.width || Y > v.y + v.height) svg.setAttribute('viewBox', [x, y, X - x, Y - y].map(q => q.toFixed(1)).join(' ')); } catch (e) { /* hidden for now */ } };
    if (svg.isConnected && n > 1) { go(n - 1, true); grow(); }
    go(0, true); grow();
    return { destroy() { stopPlay(); if (sc.destroy) sc.destroy(); }, go, get step() { return i; }, n };
  }
  /* sliders under the picture; onChange(values) */
  function sliders(ctx, defs, onChange) {
    const v = {};
    ctx.ctrl.innerHTML = defs.map(d => { v[d.k] = d.v; return `<label class="sa-sl"><span>${S.esc(T(d.l))}</span><input type="range" min="${d.min}" max="${d.max}" step="${d.st || 1}" value="${d.v}" data-k="${d.k}"><b data-o="${d.k}">${fmt(d.v, d.dp == null ? 2 : d.dp)}${d.u ? ' ' + d.u : ''}</b></label>`; }).join('');
    ctx.ctrl.querySelectorAll('input').forEach(inp => inp.addEventListener('input', () => {
      const d = defs.find(x => x.k === inp.dataset.k); v[d.k] = +inp.value;
      ctx.ctrl.querySelector(`[data-o="${d.k}"]`).textContent = fmt(v[d.k], d.dp == null ? 2 : d.dp) + (d.u ? ' ' + d.u : '');
      onChange(v, d.k);
    }));
    onChange(v, null);
    return { v, set(k, x) { const inp = ctx.ctrl.querySelector(`[data-k="${k}"]`); if (inp) { inp.value = x; inp.dispatchEvent(new Event('input')); } } };
  }
  function toggles(ctx, opts, cur, onPick) {
    const box = document.createElement('div'); box.className = 'seg sa-seg';
    box.innerHTML = opts.map(([k, l]) => `<button type="button" data-k="${k}" class="${k === cur ? 'on' : ''}">${S.esc(T(l))}</button>`).join('');
    box.onclick = e => { const b = e.target.closest('button'); if (!b) return; box.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b)); onPick(b.dataset.k); };
    ctx.ctrl.prepend(box);
    return box;
  }

  /* ================= generic scene 1: "draw" – a labelled diagram built up step by step =================
     items: [step, kind, ...args]. Items appear at their step; items of the current step glow.
       r x y w h fill [rx]         rectangle            c cx cy r fill        circle
       e cx cy rx ry fill          ellipse              p d fill [stroke] [sw] path
       l x1 y1 x2 y2 [colour] [w]  line                 a x1 y1 x2 y2 [colour] arrow
       t x y text [size] [colour] [anchor]               b x y w h text [colour]  box with text
       L px py tx ty text           label with a leader line from the point (px,py)
       d path colour [seconds]      a dot that travels along the path (flows) */
  SCENES.draw = (svg, p, ctx) => {
    const groups = [], flat = a => a.flatMap(x => Array.isArray(x) && Array.isArray(x[0]) ? flat(x) : [x]), items = flat(p.items || []);   // AP helpers return nested lists
    const stroke = p.stroke || 'var(--ink)';
    items.forEach(it => {
      const [st, kind, ...a] = it;
      const g = el('g', { class: 'sd', 'data-s': st }, svg);
      if (kind === 'r') el('rect', { x: a[0], y: a[1], width: a[2], height: a[3], rx: a[5] || 6, fill: col(a[4] || 'b'), 'fill-opacity': a[4] === 'none' ? 0 : 0.18, stroke: col(a[4] || 'b'), 'stroke-width': 1.6 }, g);
      else if (kind === 'c') el('circle', { cx: a[0], cy: a[1], r: a[2], fill: col(a[3] || 'b'), 'fill-opacity': a[4] == null ? 0.22 : a[4], stroke: col(a[3] || 'b'), 'stroke-width': 1.6 }, g);
      else if (kind === 'e') el('ellipse', { cx: a[0], cy: a[1], rx: a[2], ry: a[3], fill: col(a[4] || 'b'), 'fill-opacity': a[5] == null ? 0.2 : a[5], stroke: col(a[4] || 'b'), 'stroke-width': 1.6 }, g);
      else if (kind === 'p') el('path', { d: a[0], fill: a[1] === 'none' ? 'none' : col(a[1] || 'b'), 'fill-opacity': a[1] === 'none' ? 0 : (a[4] == null ? 0.2 : a[4]), stroke: col(a[2] || a[1] || 'k'), 'stroke-width': a[3] || 1.6, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }, g);
      else if (kind === 'l') el('line', { x1: a[0], y1: a[1], x2: a[2], y2: a[3], stroke: col(a[4] || 'k'), 'stroke-width': a[5] || 1.6, 'stroke-linecap': 'round', 'stroke-dasharray': a[6] || null }, g);
      else if (kind === 'a') el('line', { x1: a[0], y1: a[1], x2: a[2], y2: a[3], stroke: col(a[4] || 'k'), 'stroke-width': a[5] || 2, 'marker-end': 'url(#ah)' }, g);
      else if (kind === 't') text(g, a[0], a[1], a[2], { size: a[3] || 12, color: a[4], anchor: a[5], bold: a[6] });
      else if (kind === 'b') { el('rect', { x: a[0], y: a[1], width: a[2], height: a[3], rx: 8, fill: col(a[5] || 'b'), 'fill-opacity': 0.16, stroke: col(a[5] || 'b'), 'stroke-width': 1.6 }, g); wrap(g, a[0] + a[2] / 2, a[1] + a[3] / 2, a[4], a[2] - 8, a[6] || 11); }
      else if (kind === 'L') { el('line', { x1: a[0], y1: a[1], x2: a[2], y2: a[3], stroke: 'var(--muted)', 'stroke-width': 1 }, g); el('circle', { cx: a[0], cy: a[1], r: 2.4, fill: 'var(--ink)' }, g); text(g, a[2] + (a[2] >= a[0] ? 3 : -3), a[3], a[4], { size: a[5] || 11, anchor: a[2] >= a[0] ? 'start' : 'end', bold: true }); }
      else if (kind === 'd') { const path = el('path', { d: a[0], fill: 'none', stroke: 'none' }, g); g._dot = { path, c: el('circle', { r: 4, fill: col(a[1] || 'r') }, g), T: a[2] || 3 }; }
      groups.push(g);
    });
    function wrap(g, cx, cy, s, w, size) {
      const words = T(s).split(' '), lines = []; let cur = '';
      const max = Math.max(6, Math.floor(w / (size * 0.56)));
      words.forEach(wd => { if ((cur + ' ' + wd).trim().length > max && cur) { lines.push(cur); cur = wd; } else cur = (cur + ' ' + wd).trim(); });
      if (cur) lines.push(cur);
      lines.forEach((ln, k) => text(g, cx, cy + (k - (lines.length - 1) / 2) * (size + 2), ln, { size }));
    }
    const dotsG = groups.filter(g => g._dot);
    const stop = dotsG.length ? loop((dt, t) => dotsG.forEach(g => { if (g.style.opacity === '0') return; const L = g._dot.path.getTotalLength(); const k = ((t / g._dot.T) % 1); const pt = g._dot.path.getPointAtLength(k * L); g._dot.c.setAttribute('cx', pt.x); g._dot.c.setAttribute('cy', pt.y); })) : null;
    return {
      n: p.n,
      go(i, now) { groups.forEach(g => { const s = +g.dataset.s; g.style.opacity = s <= i ? 1 : 0; g.classList.toggle('hl', s === i && i > 0 && !p.noGlow); g.classList.toggle('pop', s === i && i > 0 && !g._dot && !now); g.classList.toggle('dim', !!p.dim && s < i); }); },
      destroy() { if (stop) stop(); }
    };
  };

  /* ================= generic scene 2: "calc" – a formula with sliders and a live picture ================= */
  SCENES.calc = (svg, p, ctx) => {
    const W = 400;
    const eq = text(svg, W / 2, 34, p.eq || '', { size: 20, bold: true });
    const res = text(svg, W / 2, 70, '', { size: 16, color: 'b', bold: true });
    const g = el('g', {}, svg), bars = {};
    const keys = (p.vars || []).map(v => v.k).concat(['__out']);
    keys.forEach((k, j) => {
      const y = 100 + j * 30;
      text(g, 12, y + 8, k === '__out' ? (p.out && p.out.s || '=') : (p.vars[j].s || k), { size: 13, anchor: 'start', bold: true });
      el('rect', { x: 60, y, width: 320, height: 16, rx: 8, fill: 'var(--line)' }, g);
      bars[k] = el('rect', { x: 60, y, width: 0, height: 16, rx: 8, fill: k === '__out' ? col('a') : col('b') }, g);
    });
    const f = OL.expr(p.f, (p.vars || []).map(v => v.k));
    sliders(ctx, p.vars || [], v => {
      const out = f(...(p.vars || []).map(d => v[d.k]));
      res.textContent = `${T(p.out.l)} = ${isFinite(out) ? fmt(out, p.out.dp == null ? 2 : p.out.dp) : '—'} ${p.out.u || ''}`;
      (p.vars || []).forEach(d => bars[d.k].setAttribute('width', 320 * (v[d.k] - d.min) / ((d.max - d.min) || 1)));
      bars.__out.setAttribute('width', Math.max(0, Math.min(320, 320 * out / (p.out.max || 1))));
    });
    return { n: (ctx.caps || []).length || 1, go() {} };
  };

  S.anim = { SCENES, mount, el, text, tween, loop, col, sliders, toggles, fmt, lerp, calm };
})();
