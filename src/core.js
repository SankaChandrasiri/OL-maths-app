/* Core drawing helpers and the animation player.
   Every visualisation is registered in VIZ[name] = { params, caps(p), draw(t, p) }.
   t runs continuously from 0 to caps.length - 1; each whole number is one finished step. */

const VIZ = {};

const C = {
  ink: '#16213A', teal: '#1F4FBF', blue: '#2F6FDE', orange: '#F2A93B', coral: '#D2553A',
  green: '#1F9D63', purple: '#7A4FD8', grid: '#E3E7EF', muted: '#6A7590', paper: '#FFFFFF',
  blueL: '#DCE7FB', orangeL: '#FDEBCB', tealL: '#DCE7FB', greenL: '#D8F2E5', coralL: '#FBE0D9', purpleL: '#E9E1FA',
  soft: '#F4F6FA'
};

const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a, b, k) => a + (b - a) * k;
const ease = x => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
/** eased local progress of t inside [a, b] */
const seg = (t, a, b) => ease(clamp((t - a) / (b - a)));
const lin = (t, a, b) => clamp((t - a) / (b - a));
const rad = d => (d * Math.PI) / 180;
const deg = r => (r * 180) / Math.PI;
const r1 = x => Math.round(x * 10) / 10;
const r2 = x => Math.round(x * 100) / 100;
const fmt = (x, d = 2) => {
  const v = Math.round(x * Math.pow(10, d)) / Math.pow(10, d) + 0; // + 0 turns −0 into 0
  return v.toLocaleString('en-US', { maximumFractionDigits: d }).replace('-', '−');
};
/** point on a circle, angle in degrees measured anticlockwise from the +x direction */
const P = (cx, cy, r, a) => [cx + r * Math.cos(rad(a)), cy - r * Math.sin(rad(a))];
const mix = (p, q, k) => [lerp(p[0], q[0], k), lerp(p[1], q[1], k)];
const dist = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
const angOf = (p, q) => deg(Math.atan2(-(q[1] - p[1]), q[0] - p[0])); // anticlockwise degrees from p to q

function at(o = {}) {
  let s = '';
  const map = {
    fill: 'fill', stroke: 'stroke', sw: 'stroke-width', op: 'opacity', fop: 'fill-opacity',
    dash: 'stroke-dasharray', cap: 'stroke-linecap', join: 'stroke-linejoin', tf: 'transform'
  };
  for (const k in map) if (o[k] !== undefined) s += ` ${map[k]}="${o[k]}"`;
  return s;
}
const S = {
  line: (x1, y1, x2, y2, o = {}) =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"${at({ stroke: C.ink, sw: 2.5, cap: 'round', ...o })}/>`,
  seg: (p, q, o = {}) => S.line(p[0], p[1], q[0], q[1], o),
  partial: (p, q, k, o = {}) => (k <= 0 ? '' : S.seg(p, mix(p, q, k), o)),
  path: (d, o = {}) => `<path d="${d}"${at({ fill: 'none', stroke: C.ink, sw: 2.5, join: 'round', cap: 'round', ...o })}/>`,
  circle: (cx, cy, r, o = {}) => `<circle cx="${cx}" cy="${cy}" r="${Math.max(0, r)}"${at({ fill: 'none', stroke: C.ink, sw: 2.5, ...o })}/>`,
  dot: (p, o = {}) => S.circle(p[0], p[1], o.r || 5, { fill: o.fill || C.ink, stroke: 'none', op: o.op }),
  rect: (x, y, w, h, o = {}) =>
    `<rect x="${x}" y="${y}" width="${Math.max(0, w)}" height="${Math.max(0, h)}" rx="${o.rx || 0}"${at({ fill: 'none', stroke: C.ink, sw: 2, ...o })}/>`,
  poly: (pts, o = {}) =>
    `<polygon points="${pts.map(p => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' ')}"${at({ fill: 'none', stroke: C.ink, sw: 2.5, join: 'round', ...o })}/>`,
  pline: (pts, o = {}) =>
    `<polyline points="${pts.map(p => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' ')}"${at({ fill: 'none', stroke: C.ink, sw: 2.5, join: 'round', cap: 'round', ...o })}/>`,
  text: (x, y, s, o = {}) => {
    const fam = o.math ? `'Cambria Math','STIX Two Math',Georgia,serif` : `'Plus Jakarta Sans','Noto Sans Sinhala',system-ui,sans-serif`;
    return `<text x="${x}" y="${y}" font-family="${fam}" font-size="${o.size || 16}" font-weight="${o.weight || 600}"${o.italic ? ' font-style="italic"' : ''} text-anchor="${o.anchor || 'middle'}" dominant-baseline="${o.base || 'middle'}" fill="${o.fill || C.ink}"${o.op !== undefined ? ` opacity="${o.op}"` : ''}>${s}</text>`;
  },
  m: (x, y, s, o = {}) => S.text(x, y, s, { math: true, size: 20, ...o }),
  g: (inner, o = {}) => `<g${at(o)}>${inner}</g>`,
  /** arc path, degrees anticlockwise */
  arcD: (cx, cy, r, a0, a1) => {
    if (Math.abs(a1 - a0) < 0.01) return '';
    const [x0, y0] = P(cx, cy, r, a0), [x1, y1] = P(cx, cy, r, a1);
    const large = Math.abs(a1 - a0) > 180 ? 1 : 0, sweep = a1 > a0 ? 0 : 1;
    if (Math.abs(a1 - a0) >= 359.99) {
      const [xm, ym] = P(cx, cy, r, a0 + 180);
      return `M${x0},${y0} A${r},${r} 0 1 ${sweep} ${xm},${ym} A${r},${r} 0 1 ${sweep} ${x0},${y0}`;
    }
    return `M${x0.toFixed(2)},${y0.toFixed(2)} A${r},${r} 0 ${large} ${sweep} ${x1.toFixed(2)},${y1.toFixed(2)}`;
  },
  arc: (cx, cy, r, a0, a1, o = {}) => S.path(S.arcD(cx, cy, r, a0, a1), o),
  sector: (cx, cy, r, a0, a1, o = {}) => {
    if (Math.abs(a1 - a0) < 0.01) return '';
    if (Math.abs(a1 - a0) >= 359.99) return S.circle(cx, cy, r, { stroke: 'none', ...o });
    const [x0, y0] = P(cx, cy, r, a0);
    const d = `M${cx},${cy} L${x0.toFixed(2)},${y0.toFixed(2)} ` + S.arcD(cx, cy, r, a0, a1).replace(/^M[^A]*/, '') + ' Z';
    return S.path(d, { stroke: 'none', ...o });
  },
  /** angle marker at vertex v between rays to a and b (draws the smaller angle) */
  angle: (v, a, b, r = 28, o = {}) => {
    let a0 = angOf(v, a), a1 = angOf(v, b);
    let d = a1 - a0;
    while (d > 180) d -= 360;
    while (d < -180) d += 360;
    const k = o.k === undefined ? 1 : o.k;
    const out = (o.fill ? S.sector(v[0], v[1], r, a0, a0 + d * k, { fill: o.fill, fop: o.fop || 0.85 }) : '') +
      S.arc(v[0], v[1], r, a0, a0 + d * k, { stroke: o.stroke || C.ink, sw: o.sw || 2 });
    return out;
  },
  angleLabel: (v, a, b, r, s, o = {}) => {
    let a0 = angOf(v, a), a1 = angOf(v, b), d = a1 - a0;
    while (d > 180) d -= 360;
    while (d < -180) d += 360;
    const [x, y] = P(v[0], v[1], r, a0 + d / 2);
    return S.text(x, y, s, { size: 15, ...o });
  },
  right: (v, a, b, s = 14, o = {}) => {
    const ua = unit(v, a), ub = unit(v, b);
    const p1 = [v[0] + ua[0] * s, v[1] + ua[1] * s], p3 = [v[0] + ub[0] * s, v[1] + ub[1] * s];
    const p2 = [p1[0] + ub[0] * s, p1[1] + ub[1] * s];
    return S.pline([p1, p2, p3], { sw: 2, stroke: o.stroke || C.ink, op: o.op });
  },
  ticks: (p, q, n = 1, o = {}) => {
    const m = mix(p, q, 0.5), u = unit(p, q), nx = -u[1], ny = u[0];
    let s = '';
    for (let i = 0; i < n; i++) {
      const off = (i - (n - 1) / 2) * 6;
      const c = [m[0] + u[0] * off, m[1] + u[1] * off];
      s += S.line(c[0] - nx * 8, c[1] - ny * 8, c[0] + nx * 8, c[1] + ny * 8, { sw: 2.2, stroke: o.stroke || C.ink, op: o.op });
    }
    return s;
  },
  arrow: (p, q, o = {}) => {
    const u = unit(p, q), s = o.head || 10;
    const b = [q[0] - u[0] * s, q[1] - u[1] * s];
    const l = [b[0] - u[1] * s * 0.55, b[1] + u[0] * s * 0.55], r = [b[0] + u[1] * s * 0.55, b[1] - u[0] * s * 0.55];
    return S.seg(p, b, { stroke: o.stroke || C.ink, sw: o.sw || 2.5, op: o.op, dash: o.dash }) +
      S.poly([q, l, r], { fill: o.stroke || C.ink, stroke: 'none', op: o.op });
  },
  /** a compass-drawn arc: pencil arc plus the compass legs while drawing */
  compass: (c, r, a0, a1, k, o = {}) => {
    if (k <= 0) return '';
    const a = a0 + (a1 - a0) * k;
    let s = S.arc(c[0], c[1], r, a0, a, { stroke: o.stroke || C.muted, sw: 1.8 });
    if (k < 1) {
      const tip = P(c[0], c[1], r, a);
      const hinge = [(c[0] + tip[0]) / 2, Math.min(c[1], tip[1]) - r * 0.45];
      s += S.pline([c, hinge, tip], { stroke: C.purple, sw: 2.5, op: 0.8 }) + S.dot(hinge, { r: 4, fill: C.purple });
    }
    return s;
  },
  /** label in a rounded pill */
  pill: (x, y, s, o = {}) => {
    const w = o.w || Math.max(40, s.replace(/<[^>]+>/g, '').length * (o.size || 15) * 0.56 + 20);
    return S.rect(x - w / 2, y - 15, w, 30, { rx: 15, fill: o.fill || C.paper, stroke: o.stroke || C.grid, sw: 1.5, op: o.op }) +
      S.text(x, y + 1, s, { size: o.size || 15, fill: o.color || C.ink, op: o.op, math: o.math, weight: o.weight || 700 });
  }
};
function unit(p, q) {
  const d = dist(p, q) || 1;
  return [(q[0] - p[0]) / d, (q[1] - p[1]) / d];
}

/** Cartesian axes. Returns mapping functions and the drawn grid. */
function axes(o) {
  const { x0 = 60, y0 = 30, w = 520, h = 340, xmin, xmax, ymin, ymax, step = 1, ystep = step, labels = true } = o;
  const X = x => x0 + ((x - xmin) / (xmax - xmin)) * w;
  const Y = y => y0 + h - ((y - ymin) / (ymax - ymin)) * h;
  let s = '';
  for (let x = Math.ceil(xmin / step) * step; x <= xmax + 1e-9; x += step) s += S.line(X(x), y0, X(x), y0 + h, { stroke: C.grid, sw: 1 });
  for (let y = Math.ceil(ymin / ystep) * ystep; y <= ymax + 1e-9; y += ystep) s += S.line(x0, Y(y), x0 + w, Y(y), { stroke: C.grid, sw: 1 });
  const ax = clamp(0, xmin, xmax), ay = clamp(0, ymin, ymax);
  s += S.arrow([x0 - 6, Y(ay)], [x0 + w + 12, Y(ay)], { stroke: C.muted, sw: 1.8, head: 8 });
  s += S.arrow([X(ax), y0 + h + 6], [X(ax), y0 - 12], { stroke: C.muted, sw: 1.8, head: 8 });
  s += S.text(x0 + w + 20, Y(ay) + 2, 'x', { math: true, italic: true, size: 17, fill: C.muted });
  s += S.text(X(ax), y0 - 22, 'y', { math: true, italic: true, size: 17, fill: C.muted });
  if (labels) {
    for (let x = Math.ceil(xmin / step) * step; x <= xmax + 1e-9; x += step)
      if (Math.abs(x) > 1e-9) s += S.text(X(x), Y(ay) + 15, fmt(x, 2), { size: 11, fill: C.muted, weight: 500 });
    for (let y = Math.ceil(ymin / ystep) * ystep; y <= ymax + 1e-9; y += ystep)
      if (Math.abs(y) > 1e-9) s += S.text(X(ax) - 8, Y(y), fmt(y, 2), { size: 11, fill: C.muted, weight: 500, anchor: 'end' });
    s += S.text(X(ax) - 8, Y(ay) + 14, '0', { size: 11, fill: C.muted, weight: 500, anchor: 'end' });
  }
  const curve = (f, a, b, o2 = {}) => {
    const pts = [];
    const n = 160;
    for (let i = 0; i <= n; i++) {
      const x = a + ((b - a) * i) / n, y = f(x);
      if (y >= ymin - 50 && y <= ymax + 50) pts.push([X(x), Y(clamp(y, ymin - 2, ymax + 2))]);
    }
    return pts.length > 1 ? S.pline(pts, { stroke: C.blue, sw: 3, ...o2 }) : '';
  };
  return { X, Y, grid: s, curve, x0, y0, w, h };
}

/** Clip region helper: unique ids per frame are fine because the svg is redrawn whole. */
let clipN = 0;
function clip(shapeSvg, inner) {
  const id = 'c' + (++clipN % 100000);
  return `<defs><clipPath id="${id}">${shapeSvg}</clipPath></defs><g clip-path="url(#${id})">${inner}</g>`;
}

/* ------------------------------------------------------------------ */
/* Player: drives one visualisation inside a host element              */
/* ------------------------------------------------------------------ */
class Player {
  constructor(host, spec, ui) {
    this.host = host;
    this.ui = ui;
    this.def = VIZ[spec.viz];
    if (!this.def) throw new Error('Unknown visualisation ' + spec.viz);
    this.p = Object.assign({}, this.def.defaults || {}, spec.p || {});
    (this.def.params || []).forEach(q => { if (this.p[q.key] === undefined) this.p[q.key] = q.value; });
    (spec.sliders || []).forEach(q => { if (this.p[q.key] === undefined) this.p[q.key] = q.value; });
    this.sliders = spec.sliders || this.def.params || [];
    this.t = 0;
    this.target = 0;
    this.playing = false;
    this.speed = 1;
    this.raf = null;
    this.hold = 0;
    this.svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    this.svg.setAttribute('viewBox', '0 0 640 400');
    this.svg.setAttribute('role', 'img');
    host.appendChild(this.svg);
    const de = document.documentElement;
    this.reduce = de.classList.contains('calm') || (!de.classList.contains('motion') && !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches));
    this.render();
  }
  get caps() { return this.def.caps(this.p); }
  get n() { return this.caps.length - 1; }
  render() {
    let out = '';
    try { const b = Math.floor(this.t), k = this.t - b; out = this.def.draw(b + k * k * (3 - 2 * k), this.p); /* each step starts and stops gently */ } catch (e) { out = S.text(320, 200, 'Drawing error: ' + e.message, { fill: C.coral }); console.error(e); }
    this.svg.innerHTML = out;
    const caps = this.caps;
    const i = Math.min(caps.length - 1, Math.ceil(this.t - 1e-6));
    this.svg.setAttribute('aria-label', caps[i].replace(/<[^>]+>/g, ''));
    if (this.ui) this.ui(i, caps.length - 1, caps[i], this.playing);
  }
  loop(ts) {
    if (!this.last) this.last = ts;
    const dt = Math.min(64, ts - this.last) / 1000;
    this.last = ts;
    const dur = (this.def.dur || 1.4) / this.speed;
    if (this.t < this.target) {
      this.t = Math.min(this.target, this.t + (this.reduce ? 1 : dt / dur));
    } else if (this.t > this.target) {
      this.t = Math.max(this.target, this.t - dt / 0.35);
    } else if (this.playing) {
      this.hold += dt;
      if (this.hold > 1.3 / this.speed) {
        this.hold = 0;
        if (this.target < this.n) this.target++;
        else this.playing = false;
      }
    }
    this.render();
    if (this.t !== this.target || this.playing) this.raf = requestAnimationFrame(x => this.loop(x));
    else { this.raf = null; this.last = 0; }
  }
  kick() { if (!this.raf) { this.last = 0; this.raf = requestAnimationFrame(x => this.loop(x)); } }
  play() {
    if (this.target >= this.n && this.t >= this.n) { this.t = 0; this.target = 0; }
    this.playing = true; this.hold = 99; this.kick(); this.render();
  }
  pause() { this.playing = false; this.render(); }
  toggle() { this.playing ? this.pause() : this.play(); }
  next() { this.playing = false; this.target = Math.min(this.n, Math.floor(this.t + 1e-6) + 1); this.kick(); }
  prev() { this.playing = false; this.target = Math.max(0, Math.ceil(this.t - 1e-6) - 1); this.kick(); }
  go(i) { this.playing = false; this.target = clamp(i, 0, this.n); this.kick(); }
  restart() { this.t = 0; this.target = 0; this.play(); }
  set(key, v) { this.p[key] = v; this.render(); }
  destroy() { if (this.raf) cancelAnimationFrame(this.raf); this.raf = null; this.playing = false; }
}
