/* Labelled diagrams for worked examples and test answers.
   VIZ.fig draws a list of items on named points; DG.* builds common textbook figures with the
   question's own numbers. Figures are shown at their final frame (one caption). */

const FS = 23; // label size (figures are drawn scaled down)
VIZ.fig = {
  caps: p => p.caps || [p.cap || ''],
  draw(t, p) {
    const pts = p.pts || {};
    const P_ = r => (Array.isArray(r) ? r : pts[r]);
    const names = s => (Array.isArray(s) ? s : String(s).split('')).map(P_);
    const all = Object.values(pts);
    const cen = p.cen || (all.length ? [all.reduce((a, q) => a + q[0], 0) / all.length, all.reduce((a, q) => a + q[1], 0) / all.length] : [320, 200]);
    const out = (q, d) => { const u = unit(cen, q); return (u[0] || u[1]) ? [q[0] + u[0] * d, q[1] + u[1] * d] : [q[0], q[1] - d]; };
    let s = '';
    for (const it of p.items || []) {
      const [ty, a, b, c] = it, o = (typeof it[it.length - 1] === 'object' && !Array.isArray(it[it.length - 1])) ? it[it.length - 1] : {};
      if (ty === 'poly') s += S.poly(names(a), { fill: o.fill || C.soft, stroke: o.stroke || C.ink, sw: o.sw || 2.6, fop: o.fop });
      else if (ty === 'pline') s += S.pline(names(a), { stroke: o.stroke || C.ink, sw: o.sw || 2.6, dash: o.dash });
      else if (ty === 'seg') { const [q1, q2] = names(a); s += S.seg(q1, q2, { stroke: o.stroke || C.ink, sw: o.sw || 2.6, dash: o.dash }); }
      else if (ty === 'line') { const [q1, q2] = names(a), u = unit(q1, q2), e = o.ext || 60; s += S.seg([q1[0] - u[0] * e, q1[1] - u[1] * e], [q2[0] + u[0] * e, q2[1] + u[1] * e], { stroke: o.stroke || C.ink, sw: o.sw || 2.2, dash: o.dash }); }
      else if (ty === 'circ') { const q = P_(a); s += S.circle(q[0], q[1], b, { stroke: o.stroke || C.ink, sw: o.sw || 2.6, fill: o.fill || 'none', dash: o.dash }); }
      else if (ty === 'dot') names(a).forEach(q => { s += S.dot(q, { r: o.r || 5, fill: o.fill || C.ink }); });
      else if (ty === 'lab') names(a).forEach((q, i) => {
        const nm = Array.isArray(a) ? (b || '') : (typeof b === 'string' && b ? b : String(a)[i]);
        const at = o.at ? [q[0] + o.at[0], q[1] + o.at[1]] : out(q, o.d || 22);
        s += S.text(at[0], at[1], nm, { size: o.size || FS, weight: 800, fill: o.fill || C.ink, italic: o.italic });
      });
      else if (ty === 'side') {
        const [q1, q2] = names(a), m = mix(q1, q2, 0.5), u = unit(q1, q2);
        let nv = [-u[1], u[0]];
        if ((m[0] + nv[0] - cen[0]) * nv[0] + (m[1] + nv[1] - cen[1]) * nv[1] < 0) nv = [u[1], -u[0]];
        if (o.in) nv = [-nv[0], -nv[1]];
        const d = o.d || 22;
        s += S.text(m[0] + nv[0] * d + (o.dx || 0), m[1] + nv[1] * d + (o.dy || 0), b, { size: o.size || FS - 3, fill: o.fill || C.blue, weight: 700, math: o.math !== false });
      }
      else if (ty === 'ang') {
        const [q1, v, q2] = names(a), r = o.r || 34;
        s += S.angle(v, q1, q2, r, { fill: o.fill || C.orangeL, stroke: o.stroke || C.orange });
        if (b) s += S.angleLabel(v, q1, q2, r + (o.lr || 24), b, { size: o.size || FS - 4, fill: o.lfill || '#9A5B00', weight: 700, math: true });
      }
      else if (ty === 'rt') { const [q1, v, q2] = names(a); s += S.right(v, q1, q2, o.s || 16); }
      else if (ty === 'tick') { const [q1, q2] = names(a); s += S.ticks(q1, q2, b || 1, { stroke: o.stroke }); }
      else if (ty === 'par') {
        const [q1, q2] = names(a), m = mix(q1, q2, o.at || 0.5), u = unit(q1, q2), k = b || 1;
        for (let i = 0; i < k; i++) {
          const c0 = [m[0] + u[0] * (i * 9 - (k - 1) * 4.5), m[1] + u[1] * (i * 9 - (k - 1) * 4.5)];
          const tip = [c0[0] + u[0] * 7, c0[1] + u[1] * 7];
          s += S.pline([[tip[0] - u[0] * 11 - u[1] * 7, tip[1] - u[1] * 11 + u[0] * 7], tip, [tip[0] - u[0] * 11 + u[1] * 7, tip[1] - u[1] * 11 - u[0] * 7]], { stroke: o.stroke || C.teal, sw: 2.4 });
        }
      }
      else if (ty === 'arrow') { const [q1, q2] = names(a); s += S.arrow(q1, q2, { stroke: o.stroke || C.ink, sw: o.sw || 2.4, dash: o.dash }); }
      else if (ty === 'dim') {
        const [q1, q2] = names(a), u = unit(q1, q2), off = o.off || 26; let nv = [-u[1], u[0]];
        if (o.flip) nv = [u[1], -u[0]];
        const d1 = [q1[0] + nv[0] * off, q1[1] + nv[1] * off], d2 = [q2[0] + nv[0] * off, q2[1] + nv[1] * off];
        s += S.arrow(mix(d1, d2, 0.5), d1, { stroke: o.stroke || C.coral, sw: 1.8, head: 8 }) + S.arrow(mix(d1, d2, 0.5), d2, { stroke: o.stroke || C.coral, sw: 1.8, head: 8 });
        const m = mix(d1, d2, 0.5);
        s += S.rect(m[0] - 4 - String(b).length * 6.2, m[1] - 14, 8 + String(b).length * 12.4, 28, { rx: 8, fill: '#fff', stroke: 'none' });
        s += S.text(m[0], m[1] + 1, b, { size: o.size || FS - 4, fill: o.stroke || C.coral, weight: 700, math: true });
      }
      else if (ty === 'txt') s += S.text(a, b, c, { size: o.size || FS - 3, fill: o.fill || C.ink, weight: o.weight || 700, math: o.math, anchor: o.anchor });
      else if (ty === 'arc') { const q = P_(a); s += S.arc(q[0], q[1], b, c, it[4], { stroke: o.stroke || C.ink, sw: o.sw || 2.4, dash: o.dash }); }
      else if (ty === 'ell') { const q = P_(a); s += `<ellipse cx="${q[0]}" cy="${q[1]}" rx="${b}" ry="${c}" fill="${o.fill || 'none'}" stroke="${o.stroke || C.ink}" stroke-width="${o.sw || 2.4}"${o.dash ? ` stroke-dasharray="${o.dash}"` : ''}/>`; }
      else if (ty === 'halfell') { const q = P_(a); s += S.path(`M${q[0] - b},${q[1]} A${b},${c} 0 0 ${o.top ? 1 : 0} ${q[0] + b},${q[1]}`, { stroke: o.stroke || C.ink, sw: o.sw || 2.4, dash: o.dash }); }
      else if (ty === 'raw') s += a;
    }
    return s;
  }
};

/* ---------- builders ---------- */
const DG = {
  F: (pts, items, cen) => ({ viz: 'fig', p: { pts, items, cen } }),
  /** general triangle: o.sides {AB:'5 cm'}, o.angles {A:'50°'}, o.right:'B', o.shape: 'acute'|'right'|'obtuse'|'iso' */
  tri(o = {}) {
    const n = o.names || 'ABC', [a, b, c] = n.split('');
    const sh = { acute: [[250, 60], [110, 330], [520, 330]], right: [[150, 60], [150, 330], [500, 330]], iso: [[320, 55], [150, 330], [490, 330]], obtuse: [[200, 90], [110, 330], [540, 330]] }[o.shape || (o.right ? 'right' : 'acute')];
    const pts = { [a]: sh[0], [b]: sh[1], [c]: sh[2], ...(o.pts || {}) };
    const it = [['poly', n]];
    if (o.right) { const v = o.right, others = n.replace(v, '').split(''); it.push(['rt', others[0] + v + others[1]]); }
    Object.entries(o.angles || {}).forEach(([v, txt]) => { const others = n.replace(v, '').split(''); it.push(['ang', others[0] + v + others[1], txt]); });
    Object.entries(o.sides || {}).forEach(([sd, txt]) => it.push(['side', sd, txt]));
    (o.extra || []).forEach(x => it.push(x));
    it.push(['lab', Object.keys(pts).join('')]);
    return DG.F(pts, it);
  },
  /** right-angled triangle for trigonometry: angle θ at A, right angle at B (base AB, height BC) */
  rtri(o = {}) {
    const n = o.names || 'ABC', [A, B_, C_] = n.split('');
    const w = o.w || 380, h = o.h || 230;
    const pts = { [A]: [130, 330], [B_]: [130 + w, 330], [C_]: [130 + w, 330 - h] };
    const it = [['poly', n, { fill: '#F3F6FB' }], ['rt', A + B_ + C_]];
    if (o.ang) it.push(['ang', B_ + A + C_, o.ang, { r: 44 }]);
    if (o.adj) it.push(['side', A + B_, o.adj]);
    if (o.opp) it.push(['side', B_ + C_, o.opp]);
    if (o.hyp) it.push(['side', A + C_, o.hyp]);
    if (o.angC) it.push(['ang', A + C_ + B_, o.angC, { r: 36 }]);
    it.push(['lab', n]);
    return DG.F(pts, it);
  },
  /** angle of elevation (dep=false) or depression from the top of a height h */
  elev(o = {}) {
    const pts = { O: [90, 330], F: [520, 330], T: [520, 90] };
    const it = [['seg', 'OF'], ['seg', 'FT', { stroke: C.blue, sw: 5 }], ['seg', 'OT', { dash: '7 5', stroke: C.coral }], ['rt', 'OFT']];
    if (o.dep) {
      pts.H = [140, 90];
      it.push(['seg', 'TH', { dash: '4 6', stroke: C.muted }], ['ang', 'HTO', o.ang, { r: 52 }]);
    } else it.push(['ang', 'FOT', o.ang, { r: 52 }]);
    if (o.d) it.push(['side', 'OF', o.d]);
    if (o.h) it.push(['side', 'FT', o.h]);
    if (o.l) it.push(['side', 'OT', o.l]);
    it.push(['txt', 70, 362, o.from || (o.dep ? '' : __t('observer', 'නිරීක්ෂකයා', "அவதானிப்பவர்")), { size: 17, fill: C.muted }]);
    it.push(['txt', 560, 60, o.top || '', { size: 17, fill: C.muted }]);
    return DG.F(pts, it, [300, 250]);
  },
  /** bearing: from A go dist on bearing deg (clockwise from north) to B */
  bearing(o = {}) {
    const A = [250, 250], L = 170, r = rad(90 - o.deg), B_ = [A[0] + Math.cos(r) * L, A[1] - Math.sin(r) * L];
    const pts = { A, B: B_, N: [250, 60] };
    const it = [['arrow', 'AN', { stroke: C.muted }], ['txt', 250, 42, __t('N', 'උ', "வ"), { size: 22, fill: C.muted }], ['seg', 'AB', { stroke: C.blue, sw: 3 }],
      ['arc', 'A', 46, 90, 90 - o.deg, { stroke: C.coral, sw: 2.6 }],
      ['txt', A[0] + Math.cos(rad(90 - o.deg / 2)) * 74, A[1] - Math.sin(rad(90 - o.deg / 2)) * 74, String(o.deg).padStart(3, '0') + '°', { fill: C.coral, size: 20, math: true }],
      ['dot', 'AB'], ['lab', 'A', 'A', { at: [-20, 18] }], ['lab', 'B', 'B', { at: [16, -14] }]];
    if (o.dist) it.push(['side', 'AB', o.dist, { d: 26 }]);
    return DG.F(pts, it, [250, 250]);
  },
  /** circle centre O radius r with tangents from P touching at A and B */
  tangents(o = {}) {
    const O = [210, 200], R = 105, P0 = [530, 200], d = P0[0] - O[0], a = Math.acos(R / d);
    const A = [O[0] + R * Math.cos(a), O[1] - R * Math.sin(a)], B_ = [O[0] + R * Math.cos(a), O[1] + R * Math.sin(a)];
    const pts = { O, P: P0, A, B: B_ };
    const it = [['circ', 'O', R], ['seg', 'PA', { stroke: C.coral }], ['seg', 'OA', { stroke: C.blue }], ['rt', 'OAP'], ['seg', 'OP', { dash: '6 5' }]];
    if (o.two !== false) it.push(['seg', 'PB', { stroke: C.coral }], ['seg', 'OB', { stroke: C.blue }], ['rt', 'OBP']);
    if (o.r) it.push(['side', 'OA', o.r, { in: true }]);
    if (o.t) it.push(['side', 'AP', o.t]);
    if (o.d) it.push(['side', 'OP', o.d, { in: true, d: 18 }]);
    if (o.angP) it.push(['ang', 'APO', o.angP, { r: 54 }]);
    if (o.angAPB) it.push(['ang', 'APB', o.angAPB, { r: 54 }]);
    if (o.angO) it.push(['ang', 'AOB', o.angO, { r: 30 }]);
    it.push(['dot', 'O'], ['lab', o.two !== false ? 'OPAB' : 'OPA']);
    if (o.two === false) delete pts.B;
    return DG.F(pts, it, O);
  },
  /** tangent at A with chord AB and point C (alternate segment) */
  altseg(o = {}) {
    const O = [320, 180], R = 130, at = ag => [O[0] + R * Math.cos(rad(ag)), O[1] - R * Math.sin(rad(ag))];
    const A = at(-90), B_ = at(20), C_ = at(150), T = [A[0] + 200, A[1]], T2 = [A[0] - 200, A[1]];
    const pts = { A, B: B_, C: C_, T };
    const it = [['circ', O, R], ['seg', [T2, T], { stroke: C.coral }], ['poly', 'ABC', { fill: 'none' }], ['ang', 'TAB', o.angT, { r: 40 }], ['ang', 'ACB', o.angC, { r: 34, fill: C.blueL, stroke: C.blue }], ['lab', 'ABCT']];
    return DG.F(pts, it, O);
  },
  /** cyclic quadrilateral ABCD; o.angles {A:'x'}; o.ext: label of the exterior angle at C (BC produced to E) */
  cyclic(o = {}) {
    const O = [300, 200], R = 150, at = ag => [O[0] + R * Math.cos(rad(ag)), O[1] - R * Math.sin(rad(ag))];
    const pts = { A: at(150), B: at(225), C: at(-40), D: at(60) };
    const it = [['circ', O, R], ['poly', 'ABCD']];
    Object.entries(o.angles || {}).forEach(([v, txt]) => { const nb = { A: 'DAB', B: 'ABC', C: 'BCD', D: 'CDA' }[v]; it.push(['ang', nb, txt, { r: 32 }]); });
    if (o.ext) { const B_ = pts.B, C_ = pts.C; pts.E = [C_[0] + (C_[0] - B_[0]) * 0.55, C_[1] + (C_[1] - B_[1]) * 0.55]; it.push(['seg', 'CE'], ['ang', 'DCE', o.ext, { r: 30, fill: C.blueL, stroke: C.blue, lfill: C.blue }]); }
    it.push(['lab', Object.keys(pts).join('')]);
    return DG.F(pts, it, O);
  },
  /** triangle ABC with D on AB, E on AC and DE ∥ BC; o.seg {AD:'6', DB:'4', AE, EC, DE, BC}; o.k = AD/AB */
  parTri(o = {}) {
    const k = o.k || 0.45, A = [300, 50], B_ = [100, 340], C_ = [540, 340];
    const D = mix(A, B_, k), E = mix(A, C_, k);
    const pts = { A, B: B_, C: C_, D, E };
    const it = [['poly', 'ABC'], ['seg', 'DE', { stroke: C.blue, sw: 3 }], ['par', 'DE'], ['par', 'BC']];
    if (o.mid) it.push(['tick', 'AD', 1], ['tick', 'DB', 1], ['tick', 'AE', 2], ['tick', 'EC', 2]);
    Object.entries(o.seg || {}).forEach(([sd, txt]) => it.push(['side', sd, txt, sd === 'DE' ? { in: true, d: 18 } : {}]));
    it.push(['lab', 'ABCDE']);
    return DG.F(pts, it, [320, 230]);
  },
  /** two equiangular triangles side by side */
  equi(o = {}) {
    const k = Math.min(1.45, Math.max(0.8, o.k || 1.45)), pts = { A: [120, 120], B: [40, 300], C: [230, 300] };
    const s0 = [360, 340]; pts.P = [s0[0] + (120 - 40) * k * 0.8, 340 - 180 * k * 0.8]; pts.Q = [s0[0], 340]; pts.R = [s0[0] + 190 * k * 0.8, 340];
    const it = [['poly', 'ABC'], ['poly', 'PQR', { fill: C.blueL }], ['ang', 'CBA', '', { r: 26 }], ['ang', 'RQP', '', { r: 26 }], ['ang', 'BCA', '', { r: 22, fill: C.greenL, stroke: C.green }], ['ang', 'QRP', '', { r: 22, fill: C.greenL, stroke: C.green }]];
    Object.entries(o.sides || {}).forEach(([sd, txt]) => it.push(['side', sd, txt]));
    it.push(['lab', 'ABC', '', { d: 20 }], ['lab', 'PQR']);
    return DG.F(pts, it, [320, 230]);
  },
  /** figures between parallel lines l and m, height h */
  between(o = {}) {
    const pts = { A: [150, 320], B: [370, 320], D: [230, 110], C: [450, 110], E: [300, 110] };
    const it = [['seg', [[40, 110], [600, 110]], { stroke: C.muted, sw: 1.8 }], ['seg', [[40, 320], [600, 320]], { stroke: C.muted, sw: 1.8 }], ['txt', 612, 110, 'l', { size: 18, fill: C.muted, math: true }], ['txt', 612, 320, 'm', { size: 18, fill: C.muted, math: true }]];
    if (o.para) it.push(['poly', 'ABCD', { fill: C.blueL }]);
    if (o.tri) it.push(['poly', 'ABE', { fill: '#FCE3C2', fop: 0.8 }]);
    pts.H = [560, 110]; pts.K = [560, 320];
    it.push(['seg', 'HK', { dash: '6 5', stroke: C.coral }], ['rt', 'BKH', { s: 12 }]);
    if (o.h) it.push(['side', 'HK', o.h, { dx: 8 }]);
    if (o.base) it.push(['side', 'AB', o.base]);
    it.push(['lab', (o.para ? 'ABCD' : 'AB') + (o.tri ? 'E' : '')]);
    return DG.F(pts, it, [320, 215]);
  },
  /** right cone with radius, height and slant labels */
  cone(o = {}) {
    const pts = { V: [320, 50], O: [320, 320], A: [470, 320], L: [170, 320] };
    const it = [['ell', 'O', 150, 38, { fill: C.blueL }], ['seg', 'VA'], ['seg', 'VL'], ['seg', 'VO', { dash: '6 5', stroke: C.coral }], ['seg', 'OA', { stroke: C.blue }], ['rt', 'VOA', { s: 13 }], ['dot', 'O']];
    if (o.h) it.push(['side', 'VO', o.h, { d: 0, dx: -42 }]);
    if (o.r) it.push(['side', 'OA', o.r, { d: 18, in: true }]);
    if (o.l) it.push(['side', 'VA', o.l, { d: 26 }]);
    return DG.F(pts, it, [320, 250]);
  },
  /** square based pyramid, base side a, height h, slant height l */
  pyr(o = {}) {
    const pts = { A: [150, 330], B: [430, 330], C: [530, 250], D: [250, 250], V: [340, 50], O: [340, 290], M: [480, 290] };
    const it = [['poly', 'ABCD', { fill: '#FFF3DC' }], ['seg', 'DA', { dash: '6 5' }], ['seg', 'DC', { dash: '6 5' }], ['seg', 'VA'], ['seg', 'VB'], ['seg', 'VC'], ['seg', 'VD', { dash: '6 5' }],
      ['seg', 'VO', { dash: '6 5', stroke: C.coral }], ['seg', 'VM', { stroke: C.blue, sw: 2.4 }], ['dot', 'O'], ['seg', 'OM', { dash: '4 4', stroke: C.muted }]];
    if (o.a) it.push(['side', 'AB', o.a]);
    if (o.h) it.push(['side', 'VO', o.h, { in: true, d: 28 }]);
    if (o.l) it.push(['side', 'VM', o.l, { d: 26 }]);
    return DG.F(pts, it, [340, 250]);
  },
  /** sphere (or hemisphere) of radius r */
  sphere(o = {}) {
    const pts = { O: [320, 210], A: [460, 210] };
    const it = o.hemi ? [['raw', S.path('M180,210 A140,140 0 0 0 460,210', { fill: C.blueL })], ['ell', 'O', 140, 34, { fill: '#EAF1FC' }], ['seg', 'OA', { stroke: C.coral }], ['dot', 'O']]
      : [['circ', 'O', 140, { fill: C.blueL }], ['halfell', 'O', 140, 34, { dash: '6 5' }], ['halfell', 'O', 140, 34, { top: true }], ['seg', 'OA', { stroke: C.coral }], ['dot', 'O']];
    if (o.hemi) pts.O = [320, 150], pts.A = [460, 150], it.splice(0, 2, ['raw', S.path('M180,150 A140,140 0 0 0 460,150', { fill: C.blueL })], ['ell', 'O', 140, 34, { fill: '#EAF1FC' }]);
    if (o.r) it.push(['side', 'OA', o.r, { d: 20, dy: -8 }]);
    return DG.F(pts, it, pts.O);
  },
  cyl(o = {}) {
    const pts = { T: [320, 80], O: [320, 320], A: [450, 320], X: [450, 80] };
    const it = [['ell', 'O', 130, 32, { fill: C.blueL }], ['seg', [[190, 80], [190, 320]]], ['seg', 'AX'], ['ell', 'T', 130, 32, { fill: '#EAF1FC' }], ['seg', 'OA', { stroke: C.coral }], ['dot', 'O']];
    if (o.r) it.push(['side', 'OA', o.r, { in: true, d: 16 }]);
    if (o.h) it.push(['side', 'AX', o.h, { d: 26 }]);
    return DG.F(pts, it, [320, 200]);
  },
  /** circle with a chord at distance d from the centre */
  chord(o = {}) {
    const O = [320, 180], R = 150, y = 180 + 85, hw = Math.sqrt(R * R - 85 * 85);
    const pts = { O, A: [320 - hw, y], B: [320 + hw, y], M: [320, y] };
    const it = [['circ', 'O', R], ['seg', 'AB', { stroke: C.blue, sw: 3 }], ['seg', 'OM', { stroke: C.coral, dash: '6 5' }], ['seg', 'OB', { stroke: C.green }], ['rt', 'OMB'], ['dot', 'O']];
    if (o.d) it.push(['side', 'OM', o.d, { d: 22, dx: -6 }]);
    if (o.r) it.push(['side', 'OB', o.r, { d: 22 }]);
    if (o.half) it.push(['side', 'MB', o.half, { d: 22 }]);
    it.push(['lab', 'OABM']);
    return DG.F(pts, it, O);
  },
  /** Venn diagram with two sets: counts {a: only A, b: only B, ab, none} */
  venn2(o = {}) {
    const it = [['raw', S.rect(70, 40, 500, 320, { rx: 14, fill: '#fff', stroke: C.ink, sw: 2 })], ['txt', 92, 66, 'ε', { size: 22, math: true }],
      ['circ', [260, 205], 120, { stroke: C.blue, fill: 'rgba(47,111,222,0.08)' }], ['circ', [390, 205], 120, { stroke: C.coral, fill: 'rgba(200,67,42,0.08)' }],
      ['txt', 190, 80, o.A || 'A', { size: 22, fill: C.blue }], ['txt', 460, 80, o.B || 'B', { size: 22, fill: C.coral }]];
    const c = o.counts || {};
    if (c.a !== undefined) it.push(['txt', 205, 205, String(c.a), { size: 24, math: true }]);
    if (c.ab !== undefined) it.push(['txt', 325, 205, String(c.ab), { size: 24, math: true, fill: C.teal }]);
    if (c.b !== undefined) it.push(['txt', 445, 205, String(c.b), { size: 24, math: true }]);
    if (c.none !== undefined) it.push(['txt', 110, 330, String(c.none), { size: 24, math: true }]);
    return DG.F({}, it);
  },
  /** sector of radius r and angle th (degrees) */
  sector(o = {}) {
    const O = [320, 300], R = 210, th = o.th || 90, a0 = 90 - th / 2, a1 = 90 + th / 2;
    const A = [O[0] + R * Math.cos(rad(a0)), O[1] - R * Math.sin(rad(a0))], B_ = [O[0] + R * Math.cos(rad(a1)), O[1] - R * Math.sin(rad(a1))];
    const it = [['raw', S.sector(O[0], O[1], R, a0, a1, { fill: C.blueL })], ['seg', [O, A]], ['seg', [O, B_]], ['arc', O, R, a0, a1, { stroke: C.coral, sw: 3.5 }], ['ang', [A, O, B_], o.angL || (th + '°'), { r: 40 }], ['dot', [O]]];
    if (o.r) it.push(['side', [O, A], o.r, { d: 22 }]);
    if (o.arc) it.push(['txt', O[0], O[1] - R - 22, o.arc, { fill: C.coral, size: 20, math: true }]);
    return DG.F({}, it, O);
  },
  /** rectangle / square with labels; o.diag adds a diagonal */
  rect(o = {}) {
    const w = o.wpx || 360, h = o.hpx || 200, x = 320 - w / 2, y = 200 - h / 2;
    const pts = { A: [x, y + h], B: [x + w, y + h], C: [x + w, y], D: [x, y] };
    const it = [['poly', 'ABCD', { fill: '#F3F6FB' }], ['rt', 'DAB', { s: 12 }]];
    if (o.diag) it.push(['seg', 'AC', { stroke: C.coral, dash: '6 5' }], ['side', 'AC', o.diag, { in: true, d: 18 }]);
    if (o.w) it.push(['side', 'AB', o.w]);
    if (o.h) it.push(['side', 'BC', o.h]);
    it.push(['lab', 'ABCD']);
    return DG.F(pts, it, [320, 200]);
  },
  /** perpendicular AD from A to BC in triangle ABC */
  perp(o = {}) {
    const pts = { A: [o.ax || 250, 60], B: [90, 330], C: [540, 330], D: [o.ax || 250, 330] };
    const it = [['poly', 'ABC'], ['seg', 'AD', { dash: '6 5', stroke: C.coral }], ['rt', 'ADC']];
    Object.entries(o.sides || {}).forEach(([sd, txt]) => it.push(['side', sd, txt]));
    it.push(['lab', 'ABCD']);
    return DG.F(pts, it, [320, 230]);
  },
  /** triangle with mid-points D (AB) and E (AC) */
  mid(o = {}) { return DG.parTri({ k: 0.5, mid: true, seg: o.seg }); },
  /** ladder against a wall: length l, foot distance d, height h, angle with ground */
  ladder(o = {}) {
    const pts = { W: [470, 70], F: [470, 330], G: [170, 330] };
    const it = [['seg', [[470, 40], [470, 340]], { stroke: C.muted, sw: 6 }], ['seg', [[90, 330], [560, 330]], { stroke: C.muted }], ['seg', 'GW', { stroke: '#9A5B00', sw: 5 }], ['rt', 'GFW']];
    if (o.ang) it.push(['ang', 'FGW', o.ang, { r: 50 }]);
    if (o.l) it.push(['side', 'GW', o.l, { d: 24 }]);
    if (o.d) it.push(['side', 'GF', o.d]);
    if (o.h) it.push(['side', 'FW', o.h, { d: 30 }]);
    return DG.F(pts, it, [380, 260]);
  },
  /** angle at the centre (AOB) and at the circumference (P, and optionally Q) on the major arc */
  centre(o = {}) {
    const O = [320, 200], R = 150, at = ag => [O[0] + R * Math.cos(rad(ag)), O[1] - R * Math.sin(rad(ag))];
    const pts = { O, A: at(-145), B: at(-35), P: at(100) };
    const it = [['circ', 'O', R], ['seg', 'OA', { stroke: C.blue }], ['seg', 'OB', { stroke: C.blue }], ['seg', 'PA'], ['seg', 'PB'], ['dot', 'O']];
    if (o.q) { pts.Q = at(150); it.push(['seg', 'QA', { stroke: C.green }], ['seg', 'QB', { stroke: C.green }], ['ang', 'AQB', o.q, { r: 30, fill: C.greenL, stroke: C.green }]); }
    if (o.atO !== undefined) it.push(['ang', 'AOB', o.atO, { r: 30, fill: C.blueL, stroke: C.blue }]);
    if (o.atP !== undefined) it.push(['ang', 'APB', o.atP, { r: 34 }]);
    if (o.base) it.push(['seg', 'AB', { dash: '6 5', stroke: C.muted }], ['ang', 'BAO', o.base, { r: 30, fill: C.greenL, stroke: C.green }]);
    it.push(['lab', Object.keys(pts).join('')]);
    return DG.F(pts, it, O);
  },
  /** angle in a semicircle: AB diameter, P on the circle */
  semi(o = {}) {
    const O = [320, 210], R = 160, P = [O[0] + R * Math.cos(rad(60)), O[1] - R * Math.sin(rad(60))];
    const pts = { A: [O[0] - R, O[1]], B: [O[0] + R, O[1]], P, O };
    const it = [['circ', 'O', R], ['seg', 'AB'], ['poly', 'APB', { fill: C.soft }], ['rt', 'APB'], ['dot', 'O']];
    if (o.a) it.push(['ang', 'PAB', o.a, { r: 40 }]);
    if (o.b) it.push(['ang', 'ABP', o.b, { r: 32, fill: C.blueL, stroke: C.blue }]);
    it.push(['lab', 'ABPO']);
    return DG.F(pts, it, O);
  },
  /** shadow and object (similar triangles): pole p with shadow s, tree with shadow S */
  shadows(o = {}) {
    const it = [['seg', [[30, 330], [610, 330]], { stroke: C.muted }],
      ['seg', [[110, 330], [110, 250]], { stroke: C.blue, sw: 5 }], ['seg', [[110, 250], [210, 330]], { dash: '6 5', stroke: C.orange }],
      ['seg', [[350, 330], [350, 90]], { stroke: C.green, sw: 7 }], ['seg', [[350, 90], [600, 330]], { dash: '6 5', stroke: C.orange }],
      ['txt', 70, 290, o.p || '', { fill: C.blue, math: true }], ['txt', 160, 360, o.s || '', { fill: C.orange, math: true }],
      ['txt', 305, 210, o.h || 'h', { fill: C.green, math: true }], ['txt', 475, 360, o.S || '', { fill: C.orange, math: true }]];
    return DG.F({}, it);
  }
};
