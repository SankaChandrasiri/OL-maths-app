/* Science 3D models, second edition (4.7). Every shape is computed here; there are no model files.
   Each model faces the student (view), is cut open where the lesson is about the inside, and has its
   names pointing at the part itself. Names, their order and the explanation text come from three3d.js;
   Play mode's routes use that order. Simplified and not to scale. */
(function () {
  const S = window.OL.sci, M = S.three.M, T = S.T, PI = Math.PI;
  const tri = (en, si, ta) => [en, si, ta];
  const RED = 0xd92f3a, BLUE = 0x2f5fd0, FLESH = 0xc4514b;

  /* ---------- shape helpers ---------- */
  function kit(c) {
    const TH = c.TH, V = p => new TH.Vector3(...p);
    const mat = (col, o = {}) => { const m = new TH.MeshPhysicalMaterial({ color: typeof col === 'function' ? 0xffffff : col, vertexColors: typeof col === 'function', roughness: o.rough == null ? 0.42 : o.rough, metalness: o.metal || 0, clearcoat: o.coat == null ? 0.45 : o.coat, clearcoatRoughness: 0.3, transparent: (o.op || 1) < 1, opacity: o.op || 1, side: o.two ? TH.DoubleSide : TH.FrontSide, depthWrite: (o.op || 1) >= 0.6, envMapIntensity: 0.75 }); if (o.glow) { m.emissive = new TH.Color(col); m.emissiveIntensity = o.glow; } m.userData.rl = 1; return m; };
    const put = (geo, col, o = {}) => { const m = c.add(new TH.Mesh(geo, mat(col, o))); m.castShadow = (o.op || 1) >= 0.6; m.receiveShadow = true; if (o.at) m.position.set(...o.at); if (o.rot) m.rotation.set(...o.rot); return m; };
    /* closed surface from a function of direction; shared vertices, so no seam. arc < 1 leaves an opening */
    function surf(f, col, o = {}) {
      const nu = o.nu || 72, nv = o.nv || 44, u0 = o.from || 0, arc = o.arc || 1, shut = arc === 1, P = [], I = [], C = [], tmp = new TH.Color(), cols = shut ? nu : nu + 1;
      for (let j = 0; j <= nv; j++) for (let i = 0; i < cols; i++) { const v = j / nv * PI, u = u0 + i / nu * 2 * PI * arc, d = [Math.sin(v) * Math.cos(u), Math.cos(v), Math.sin(v) * Math.sin(u)], p = f(d, u, v); P.push(...p); if (typeof col === 'function') { tmp.set(col(p, d)); C.push(tmp.r, tmp.g, tmp.b); } }
      for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const i2 = shut ? (i + 1) % nu : i + 1, a = j * cols + i, b = j * cols + i2, e = a + cols, g = b + cols; I.push(a, b, e, b, g, e); }
      const geo = new TH.BufferGeometry(); geo.setAttribute('position', new TH.Float32BufferAttribute(P, 3)); if (C.length) geo.setAttribute('color', new TH.Float32BufferAttribute(C, 3)); geo.setIndex(I); geo.computeVertexNormals(); return put(geo, col, o);
    }
    const egg = (r, at, sc, col, o = {}) => surf(d => { const n = o.lump ? 1 + o.lump * (Math.sin(d[0] * 7 + 1) * Math.sin(d[1] * 6) * Math.sin(d[2] * 7 + 2)) : 1; return d.map((x, i) => at[i] + x * r * sc[i] * n); }, col, Object.assign({ nu: 48, nv: 30 }, o));
    /* a tube whose thickness may change along it; the ends are rounded off when cap is set */
    function duct(pts, r, col, o = {}) {
      const cv = new TH.CatmullRomCurve3(pts.map(V), !!o.closed, 'centripetal'), n = o.n || Math.max(32, pts.length * 14), k = o.k || 18, fr = cv.computeFrenetFrames(n, !!o.closed), P = [], I = [];
      for (let j = 0; j <= n; j++) { const t = j / n, c0 = cv.getPointAt(t), e = o.cap ? Math.min(1, Math.sqrt(Math.max(0, Math.min(t, 1 - t) / o.cap))) : 1, q = (typeof r === 'function' ? r(t) : r) * e; for (let i = 0; i < k; i++) { const a = i / k * 2 * PI, x = Math.cos(a) * q, y = Math.sin(a) * q, N = fr.normals[j], B = fr.binormals[j]; P.push(c0.x + N.x * x + B.x * y, c0.y + N.y * x + B.y * y, c0.z + N.z * x + B.z * y); } }
      for (let j = 0; j < n; j++) for (let i = 0; i < k; i++) { const i2 = (i + 1) % k, a = j * k + i, b = j * k + i2; I.push(a, b, a + k, b, b + k, a + k); }
      const geo = new TH.BufferGeometry(); geo.setAttribute('position', new TH.Float32BufferAttribute(P, 3)); geo.setIndex(I); geo.computeVertexNormals(); const m = put(geo, col, Object.assign({ two: !o.cap }, o)); m._cv = cv; return m;
    }
    const outline = pts => { const s = new TH.Shape(), cv = new TH.CatmullRomCurve3(pts.map(p => new TH.Vector3(p[0], p[1], 0)), true, 'centripetal').getPoints(90).slice(0, -1); cv.forEach((p, i) => i ? s.lineTo(p.x, p.y) : s.moveTo(p.x, p.y)); return s; };
    const slab = (shape, z, depth, bev, col, o = {}) => { const g = new TH.ExtrudeGeometry(shape, { depth, bevelEnabled: bev > 0, bevelThickness: bev, bevelSize: bev * (o.grow == null ? 0.6 : o.grow), bevelSegments: 6, curveSegments: 40 }); g.translate(0, 0, z); return put(g, col, o); };
    const ring = (R, r, col, o) => put(new TH.TorusGeometry(R, r, 14, 48, (o && o.sweep) || 2 * PI), col, o);
    const flow = (pts, col, r = 0.13, sp = 0.09, n = 6) => { const cv = new TH.CatmullRomCurve3(pts.map(V), false, 'centripetal'); for (let j = 0; j < n; j++) { const b = put(new TH.SphereGeometry(r, 18, 12), col, { glow: 0.45, coat: 1 }); b.castShadow = false; c.anim(t => b.position.copy(cv.getPointAt((t * sp + j / n) % 1))); } };
    return { TH, V, mat, put, surf, egg, duct, outline, slab, ring, flow };
  }

  /* new shape, same names and text: the first edition is replayed with its drawing switched off */
  function redo(key, view, pos, build, zoom) {
    const old = M[key].build; M[key].text = old; M[key].view = view; if (zoom) M[key].zoom = zoom;
    M[key].build = c => {
      let k = 0; const TH = c.TH, dummy = () => new TH.Mesh(); build(c, kit(c));
      return old({ TH, add: m => m, anim() {}, blob: dummy, ball: dummy, tube: dummy, rod: dummy, line: dummy, ring: dummy, mover: dummy, pulse() {}, rndBall: c.rndBall, label: (p, t) => c.label(pos[k++] || p, t) });
    };
  }

  /* ---------- heart, cut open from the front ---------- */
  redo('heart', [0.25, 0.12, 1], [[-1.5, 1.0, -0.4], [-1.2, -1.1, -0.4], [1.45, 1.0, -0.4], [1.35, -1.3, -0.4], [1.0, 4.2, 0.2], [2.3, 2.95, 0.7], [-1.6, 3.5, 0.2], [3.5, 1.35, 0.1]], (c, K) => {
    const outer = K.outline([[-2.3, 1.7], [-2.75, 0.4], [-2.4, -1.2], [-1.1, -2.7], [0.6, -3.75], [1.6, -3.6], [2.65, -2.2], [3.0, -0.4], [2.75, 1.3], [1.6, 2.15], [0, 1.75], [-1.3, 2.15]]);
    const right = [[-1.55, 1.75], [-2.2, 1.3], [-2.15, 0.6], [-1.72, 0.12], [-1.98, -0.4], [-1.8, -1.3], [-0.8, -2.25], [0.25, -2.75], [-0.12, -1.5], [-0.6, -0.4], [-0.98, 0.12], [-0.78, 0.8], [-0.98, 1.5]], left = [[1.5, 1.65], [0.78, 1.35], [0.72, 0.65], [1.05, 0.12], [0.74, -0.4], [0.7, -1.5], [1.02, -2.7], [1.4, -2.7], [1.98, -1.4], [1.98, -0.4], [1.72, 0.12], [2.2, 0.7], [2.15, 1.3]];
    const back = K.outline([[-2.3, 1.7], [-2.75, 0.4], [-2.4, -1.2], [-1.1, -2.7], [0.6, -3.75], [1.6, -3.6], [2.65, -2.2], [3.0, -0.4], [2.75, 1.3], [1.6, 2.15], [0, 1.75], [-1.3, 2.15]]);
    outer.holes.push(K.outline(right), K.outline(left)); K.slab(outer, -0.85, 0.95, 0.14, FLESH, { grow: 0.35 }); K.slab(back, -1.35, 0.35, 0.55, 0xa83f3b, { grow: -0.35 });
    K.slab(K.outline(right), -0.95, 0.12, 0, 0x3d6fe0, { glow: 0.12 }); K.slab(K.outline(left), -0.95, 0.12, 0, 0xe2404a, { glow: 0.12 });
    /* valves */
    [[-1.35, 0.1], [1.38, 0.1]].forEach(([x, y]) => [-1, 1].forEach(s => K.duct([[x + s * 0.4, y, -0.35], [x + s * 0.24, y - 0.16, -0.32], [x + s * 0.06, y - 0.4, -0.3]], 0.055, 0xfff1dc, { cap: 0.1 })));
    /* great vessels */
    K.duct([[0.5, 0.6, -0.9], [0.35, 1.9, -0.5], [0.2, 3.2, -0.25], [0.95, 4.15, -0.35], [1.95, 3.6, -0.9], [2.1, 2.0, -1.7], [2.0, -1.5, -2.1], [1.9, -4.0, -2.0]], 0.42, RED, {});
    [[0.45, 3.85, -0.3, -0.1], [0.95, 4.15, -0.35, 0.12], [1.45, 4.05, -0.6, 0.5]].forEach(p => K.duct([[p[0], p[1], p[2]], [p[0] + p[3] * 0.4, p[1] + 0.6, p[2]], [p[0] + p[3], p[1] + 1.15, p[2]]], 0.15, RED));
    K.duct([[-0.55, -0.35, 0.05], [-0.5, 0.7, 0.45], [-0.3, 1.9, 0.6], [0.5, 2.75, 0.5], [1.6, 2.95, 0.35], [3.0, 2.75, 0.1]], t => 0.4 - 0.12 * t, BLUE, {}); K.duct([[0.3, 2.65, 0.5], [-0.6, 3.0, -0.1], [-1.6, 2.95, -0.8], [-3.0, 2.75, -0.9]], 0.27, BLUE);
    K.duct([[-1.6, 4.7, -0.3], [-1.6, 3.0, -0.3], [-1.55, 1.55, -0.5]], 0.38, 0x3a66cf); K.duct([[-1.9, -4.0, -1.5], [-1.95, -1.6, -1.75], [-1.7, 0.4, -1.2]], 0.36, 0x3a66cf);
    [[1.55, 0.1], [0.95, -0.35]].forEach(([y, z]) => K.duct([[4.1, y + 0.1, z], [3.2, y, z - 0.1], [2.3, y - 0.2, -0.55]], 0.21, 0xe0525b));
    /* coronary artery on the cut edge */
    K.duct([[0.2, -0.2, 0.18], [0.3, -1.2, 0.2], [0.6, -2.4, 0.2], [0.9, -3.3, 0.14]], t => 0.075 - 0.04 * t, 0xf3c14b, { cap: 0.05 });
    K.flow([[-1.6, 2.2, 0.15], [-1.5, 1.0, -0.25], [-1.35, 0.1, -0.25], [-1.35, -1.0, -0.2], [-0.75, -1.4, 0.0], [-0.55, -0.5, 0.5], [-0.5, 0.7, 0.98], [-0.3, 1.9, 1.12], [0.5, 2.75, 1.0], [1.6, 2.95, 0.8], [3.0, 2.75, 0.5]], 0x9cc0ff, 0.12, 0.08, 8);
    K.flow([[4.1, 1.65, 0.4], [3.2, 1.5, 0.3], [2.1, 1.2, -0.2], [1.4, 0.8, -0.25], [1.38, 0.1, -0.25], [1.35, -1.2, -0.2], [1.3, -2.2, -0.25]], 0xffc2c2, 0.12, 0.09, 6);
  }, 0.86);

  /* ---------- lungs ---------- */
  redo('lungs', [0.1, 0.1, 1], [[0, 3.0, 0.35], [0.75, 1.35, 0.2], [-2.0, 0.1, 0.4], [2.75, -1.35, 1.05], [0, -2.5, 1.3]], (c, K) => {
    const lobe = s => d => { const x = d[0], y = d[1], w = 1.28 * (1 - 0.34 * Math.max(0, y)) * (1 + 0.1 * Math.max(0, -y)), inner = x * s < 0 ? 0.62 : 1, notch = s > 0 && x < 0 ? 0.35 * Math.exp(-Math.pow((y + 0.35) * 3, 2)) : 0; return [s * 2.0 + x * w * inner + notch * 0.9, y * 2.35 + 0.25 - (y < -0.8 ? (y + 0.8) * 1.2 : 0), d[2] * 1.12 * (1 - 0.15 * Math.max(0, y))]; };
    const L = K.surf(lobe(-1), 0xf08a92, { op: 0.34 }), R = K.surf(lobe(1), 0xf08a92, { op: 0.34 });
    [L, R].forEach(m => c.anim(t => { const k = 0.5 - 0.5 * Math.cos(t * 1.3); m.scale.set(1 + 0.045 * k, 1 + 0.05 * k, 1 + 0.07 * k); }));
    K.duct([[0, 4.3, 0], [0, 3, 0], [0, 1.95, 0]], 0.3, 0xf3d9cf); for (let y = 2.15; y < 4.3; y += 0.24) K.ring(0.31, 0.055, 0xffffff, { at: [0, y, 0], rot: [PI / 2, 0, -PI / 4], sweep: PI * 1.5 });
    /* the bronchial tree divides again and again */
    const buds = []; let seed = 3; const rn = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const grow = (p, d, len, r, n) => { const q = p.map((x, i) => x + d[i] * len); K.duct([p, p.map((x, i) => x + d[i] * len * 0.5 + (rn() - 0.5) * 0.08), q], r, 0xe9b9a8, { n: 10, k: 8 }); if (!n) { buds.push(q); return; } for (let j = 0; j < 2; j++) { const a = (j ? 1 : -1) * (0.45 + rn() * 0.25), e = [d[0] * Math.cos(a) - d[1] * Math.sin(a), d[0] * Math.sin(a) + d[1] * Math.cos(a), d[2] + (rn() - 0.5) * 0.9], l = Math.hypot(...e); grow(q, e.map(x => x / l), len * 0.74, r * 0.66, n - 1); } };
    [-1, 1].forEach(s => { K.duct([[0, 2.0, 0], [s * 0.4, 1.6, 0], [s * 1.0, 1.15, 0], [s * 1.45, 0.85, 0]], 0.2, 0xf3d9cf); grow([s * 1.4, 0.88, 0], [s * 0.42, 0.9, 0], 0.62, 0.11, 2); grow([s * 1.4, 0.88, 0], [s * 0.35, -0.93, 0], 0.85, 0.13, 3); });
    buds.forEach(b => { for (let k = 0; k < 4; k++) K.egg(0.12, [b[0] + (rn() - 0.5) * 0.2, b[1] - 0.05 + (rn() - 0.5) * 0.2, b[2] + (rn() - 0.5) * 0.2], [1, 1, 1], 0xef5a70, { nu: 12, nv: 8 }); });
    /* one cluster of air sacs, enlarged, with its blood vessels */
    for (let k = 0; k < 14; k++) { const a = k * 2.4, y = 1 - k / 13 * 2, q = Math.sqrt(1 - y * y); K.egg(0.24, [2.75 + q * Math.cos(a) * 0.36, -1.35 + y * 0.36, 1.05 + q * Math.sin(a) * 0.36], [1, 1, 1], 0xf26d80, { nu: 20, nv: 14 }); }
    K.duct([[2.35, -0.9, 1.35], [2.8, -1.1, 1.65], [3.1, -1.5, 1.45], [2.9, -1.9, 1.3]], 0.05, RED); K.duct([[2.4, -1.75, 1.45], [2.75, -1.55, 1.72], [3.2, -1.2, 1.4]], 0.05, BLUE);
    const dia = K.surf((d, u, v) => [Math.sin(v * 0.5) * Math.cos(u) * 3.5, 0.75 * Math.cos(v * 0.5) * 1.4 - 0.75, Math.sin(v * 0.5) * Math.sin(u) * 1.7], 0xb5483f, { two: true }); c.anim(t => { const k = 0.5 - 0.5 * Math.cos(t * 1.3); dia.position.y = -2.75 - 0.22 * k; dia.scale.y = 1 - 0.35 * k; }); dia.position.y = -2.75;
    K.flow([[0, 4.3, 0.36], [0, 2.4, 0.36], [-0.5, 1.6, 0.3], [-1.4, 0.88, 0.3], [-1.7, 0, 0.3], [-2.0, -0.8, 0.3]], 0x7fd3ff, 0.09, 0.16, 5);
  }, 0.86);

  /* ---------- digestive system ---------- */
  redo('digestive', [0.1, 0.08, 1], [[0.1, 3.6, 0.2], [1.75, 1.35, 0.6], [-1.6, 2.0, 0.8], [-0.95, 0.95, 1.0], [0.9, 0.35, 0.3], [0.1, -1.9, 1.0], [-2.35, -1.2, 0.4]], (c, K) => {
    K.duct([[0, 5.2, 0], [0.05, 4.2, 0], [0.1, 3.2, -0.05], [0.45, 2.35, 0]], 0.2, 0xe79a90); const bol = K.egg(0.2, [0, 0, 0], [1, 1.3, 1], 0xc98a4b, { glow: 0.2 }); const pc = new K.TH.CatmullRomCurve3([[0, 5.2, 0.12], [0.05, 4.2, 0.12], [0.1, 3.2, 0.1], [0.45, 2.35, 0.1]].map(K.V)); c.anim(t => bol.position.copy(pc.getPointAt((t * 0.14) % 1)));
    K.duct([[0.35, 2.5, 0], [0.95, 2.35, 0.1], [1.75, 2.05, 0.15], [2.05, 1.2, 0.2], [1.6, 0.45, 0.25], [0.75, 0.25, 0.25], [0.15, 0.5, 0.15]], t => 0.24 + 0.55 * Math.pow(Math.sin(PI * Math.min(1, t * 1.02)), 1.1) * (1 - 0.28 * t), 0xe57368, { cap: 0.04, n: 90 });
    K.surf(d => { const x = d[0] * 2.05, y = d[1] * 0.95 * (1 - 0.42 * d[0]); return [x - 1.0, y + 2.05 + 0.16 * d[0], d[2] * 0.95 * (1 - 0.3 * d[0]) + 0.15]; }, 0x8e2f28, { coat: 0.8 });
    K.egg(0.3, [-0.95, 0.98, 0.85], [0.8, 1.35, 0.8], 0x5f9f3a, { coat: 0.9 }); K.duct([[-0.95, 1.2, 0.7], [-0.5, 0.95, 0.45], [-0.15, 0.4, 0.2]], 0.06, 0x7fb24a);
    K.duct([[-0.05, 0.15, -0.1], [0.6, 0.05, -0.05], [1.4, 0.3, -0.25], [2.2, 0.65, -0.4]], t => 0.27 - 0.13 * t + 0.035 * Math.sin(t * 60), 0xf0c26a, { cap: 0.06, n: 80 });
    K.duct([[0.15, 0.5, 0.15], [-0.35, 0.45, 0.1], [-0.6, 0.05, 0], [-0.45, -0.45, 0], [0.1, -0.6, 0.2]], 0.2, 0xf0a08c);
    /* small intestine: folded loops */
    const si = [[0.1, -0.6, 0.2]]; for (let k = 0; k < 6; k++) { const y = -0.85 - k * 0.4, s = k % 2 ? 1 : -1, w = 1.25 - Math.abs(k - 2.5) * 0.12; si.push([s * w * 0.5, y + 0.08, 0.55], [s * w, y - 0.08, 0.3 + 0.2 * (k % 3)], [s * w * 0.95, y - 0.3, 0.45], [0, y - 0.24, 0.7]); } si.push([-1.5, -2.95, 0.2], [-2.15, -2.7, 0]); K.duct(si, 0.24, 0xf3a593, { n: 260 });
    /* large intestine frames it, with its pouches */
    K.duct([[-2.3, -3.1, 0], [-2.4, -2.2, 0], [-2.35, -1.0, 0], [-2.3, 0.05, 0], [-1.6, 0.35, 0.05], [0, -0.05, 0.1], [1.7, 0.3, -0.1], [2.45, 0.1, -0.2], [2.5, -1.2, -0.1], [2.4, -2.5, 0], [1.6, -3.3, 0.1], [0.5, -3.25, 0], [0.1, -3.9, -0.1], [0, -4.7, -0.1]], t => (0.37 - 0.08 * t) * (1 + 0.13 * Math.abs(Math.sin(t * 95)) - 0.06), 0xc9776a, { n: 300, cap: 0.012 });
    K.duct([[-2.3, -3.1, 0.05], [-2.1, -3.5, 0.1], [-1.75, -3.6, 0.15]], 0.09, 0xc9776a, { cap: 0.15 });
  }, 0.84);

  /* ---------- kidneys and urinary system; the kidney on the right of the picture is cut open ---------- */
  redo('urinary', [0.12, 0.08, 1], [[-2.1, 2.2, 0.75], [0.75, 2.45, 0.1], [-0.75, 2.1, 0.1], [1.15, -0.3, 0.1], [0.1, -2.6, 0.95], [0, -4.0, 0.15]], (c, K) => {
    const bean = (s, z0) => d => { const y = d[1] * 1.35, b = 0.34 * Math.exp(-y * y * 2.2), x = d[0] * 0.82; return [s * (2.1 + x * (x < 0 ? 1 - 0.0 : 1) + (d[0] < 0 ? b * -d[0] * 1.4 : 0) - 0.12 * y * y), y + 2.2, z0(d[2]) * 0.62]; };
    K.surf(bean(-1, z => z), 0xa23a35, { coat: 0.8, two: true });
    K.surf(bean(1, z => Math.min(z, 0.12)), (p, d) => { if (d[2] < 0.12) return 0xa23a35; const dx = p[0] - 2.1, dy = p[1] - 2.2, r = Math.hypot(dx / 0.8, dy / 1.33); return r > 0.8 ? 0xc65a4c : r > 0.36 ? (Math.sin(Math.atan2(dy, dx) * 9) > -0.15 ? 0x9e3330 : 0xe39a86) : 0xf6e3b4; }, { two: true, nu: 180, nv: 110, coat: 0.3 });
    K.duct([[0.33, 5.0, 0], [0.33, 0, 0], [0.33, -1.6, 0]], 0.3, RED); K.duct([[-0.36, 5.0, 0], [-0.36, 0, 0], [-0.36, -1.6, 0]], 0.32, BLUE);
    [-1, 1].forEach(s => { K.duct([[0.33, 2.5, 0.1], [s * 0.9, 2.48, s > 0 ? 0.12 : 0.45], [s * 1.55, 2.4, 0.1]], 0.13, RED); K.duct([[-0.36, 2.05, 0.05], [s * 0.9, 2.05, s < 0 ? 0.1 : 0.45], [s * 1.55, 2.12, 0.12]], 0.15, BLUE); K.duct([[s * 1.65, 1.95, 0.1], [s * 1.35, 1.2, 0.12], [s * 1.15, -0.3, 0.1], [s * 0.95, -1.7, 0.1], [s * 0.55, -2.4, 0]], t => 0.16 - 0.07 * Math.min(1, t * 3), 0xf0cf6a, {}); });
    K.surf(d => [d[0] * 0.98, d[1] * 0.92 * (d[1] < 0 ? 1.15 : 0.92) - 2.65, d[2] * 0.8], 0xf2b8a0, { op: 0.62 }); const ur = K.surf(d => [d[0] * 0.8, Math.min(d[1] * 0.8, 0.12), d[2] * 0.64], 0xf4d048, { op: 0.85 }); ur.position.y = -2.72; c.anim(t => { const k = 0.8 + 0.2 * ((t * 0.08) % 1); ur.scale.set(1, k, 1); });
    K.duct([[0, -3.6, 0], [0, -4.1, 0], [0, -4.7, 0]], 0.13, 0xf0cf6a);
    K.flow([[0.33, 4.8, 0.36], [0.33, 2.6, 0.36], [0.9, 2.5, 0.32], [1.55, 2.4, 0.3]], 0xffb3b3, 0.09, 0.16, 5); [-1, 1].forEach(s => K.flow([[s * 1.6, 1.9, 0.3], [s * 1.35, 1.2, 0.28], [s * 1.15, -0.3, 0.26], [s * 0.95, -1.7, 0.26], [s * 0.6, -2.3, 0.2]], 0xffef9a, 0.075, 0.12, 4));
  }, 0.84);

  /* ---------- nephron ---------- */
  redo('nephron', [0.1, 0.06, 1], [[-2.75, 2.3, 0.75], [-0.75, 3.0, 0.35], [0.2, -3.5, 0.3], [1.95, 2.55, 0.35], [3.2, -2.4, 0.4]], (c, K) => {
    K.surf((d, u, v) => { const open = d[0] < -0.55; return [-2.75 + d[0] * (open ? 0.55 : 1.05), 2.3 + d[1] * 1.05, d[2] * 1.0]; }, 0xf6c667, { op: 0.38, two: true });
    const kn = []; for (let k = 0; k < 46; k++) { const a = k * 1.9, y = Math.sin(k * 0.83), q = Math.sqrt(1 - y * y * 0.8); kn.push([-2.8 + Math.cos(a) * q * 0.62, 2.3 + y * 0.64, Math.sin(a) * q * 0.62]); } K.duct([[-4.5, 3.0, 0], [-3.7, 2.75, 0]].concat(kn, [[-3.7, 1.95, 0], [-4.5, 1.6, 0]]), t => t < 0.06 || t > 0.94 ? 0.2 : 0.095, RED, { n: 420, k: 10 });
    K.duct([[-1.75, 2.3, 0], [-1.3, 2.7, 0.2], [-0.95, 3.2, 0], [-0.6, 2.7, -0.2], [-0.25, 3.15, 0], [0, 2.6, 0.2], [-0.25, 1.9, 0], [-0.3, 1.2, 0]], 0.25, 0xf2a93b);
    K.duct([[-0.3, 1.25, 0], [-0.3, -0.5, 0], [-0.28, -2.7, 0], [0.2, -3.4, 0], [0.68, -2.7, 0], [0.7, -0.5, 0], [0.7, 1.2, 0]], t => t < 0.45 ? 0.24 - 0.12 * Math.min(1, t * 4) : 0.12 + 0.12 * Math.min(1, (t - 0.45) * 4), 0x59b6d9, { n: 110 });
    K.duct([[0.7, 1.15, 0], [0.85, 2.0, 0.1], [1.3, 2.6, 0], [1.6, 2.0, -0.15], [2.0, 2.6, 0], [2.4, 2.15, 0.1], [2.9, 2.35, 0], [3.2, 2.3, 0]], 0.24, 0x7cc36a); K.duct([[3.2, 3.6, 0], [3.2, 1, 0], [3.2, -2, 0], [3.2, -4.3, 0]], t => 0.32 + 0.12 * t, 0xe8c640, { op: 0.72 });
    /* the capillary that takes useful substances back */
    K.duct([[-1.0, 1.7, 0.45], [-0.75, 0.6, 0.4], [-0.05, -0.4, 0.42], [-0.7, -1.4, 0.35], [0.15, -2.4, 0.42], [1.1, -1.4, 0.35], [0.3, -0.4, 0.42], [1.1, 0.8, 0.4], [1.6, 1.5, 0.4]], 0.07, 0xb8508f);
    K.flow([[-2.0, 2.3, 0.35], [-1.3, 2.7, 0.45], [-0.95, 3.2, 0.3], [-0.6, 2.7, 0.15], [-0.25, 3.15, 0.3], [0, 2.6, 0.45], [-0.3, 1.2, 0.28], [-0.28, -2.7, 0.2], [0.2, -3.4, 0.2], [0.68, -2.7, 0.2], [0.7, 1.2, 0.28], [1.3, 2.6, 0.3], [1.6, 2.0, 0.15], [2.0, 2.6, 0.3], [3.2, 2.2, 0.1], [3.2, -4.2, 0.1]], 0xfff3a0, 0.1, 0.05, 12);
  }, 0.86);

  /* ---------- eye, front quarter removed ---------- */
  redo('eye', [-0.25, 0.22, 1], [[-2.62, 0.55, 0.2], [-1.78, 1.05, 0.25], [-1.35, -0.1, 0.35], [1.35, 1.45, 0], [2.03, 0, 0.05], [3.4, -0.45, 0.2]], (c, K) => {
    const shell = (R, col, o) => K.surf(d => [d[0] * R, d[1] * R, d[2] * R], col, Object.assign({ two: true, arc: 0.5, from: PI, nu: 60 }, o));
    /* half shells behind the cutting plane: sclera, choroid, retina */
    shell(2.3, 0xf5f1ea); shell(2.2, 0x7b3b2e); shell(2.1, 0xf0925f, { rough: 0.6 });
    const edge = (a, b, col, z) => { const g = new K.TH.RingGeometry(a, b, 72); return K.put(g, col, { two: true, at: [0, 0, z] }); }; edge(2.2, 2.3, 0xf5f1ea, 0.004); edge(2.1, 2.2, 0x7b3b2e, 0.004);
    const gel = K.surf(d => [d[0] * 2.05, d[1] * 2.05, d[2] * 2.05], 0xcfeaf5, { op: 0.16 }); gel.castShadow = false;
    K.surf(d => [-1.55 - Math.max(0, -d[0]) * 1.15, d[1] * 1.32, d[2] * 1.32], 0xbfe6f7, { op: 0.42, coat: 1 });
    const iris = K.put(new K.TH.RingGeometry(0.42, 1.18, 64, 1), 0x3f7fb5, { two: true, at: [-1.78, 0, 0], rot: [0, PI / 2, 0] }); for (let k = 0; k < 36; k++) { const a = k / 36 * 2 * PI; K.duct([[-1.8, Math.cos(a) * 0.46, Math.sin(a) * 0.46], [-1.8, Math.cos(a) * 1.1, Math.sin(a) * 1.1]], 0.016, 0x274f73, { n: 2, k: 5 }); } c.anim(t => { const k = 1 + 0.03 * Math.sin(t); iris.scale.set(k, k, 1); });
    const lens = K.egg(0.9, [0, 0, 0], [0.42, 1, 1], 0xfff6cf, { op: 0.72, coat: 1 }); lens.position.x = -1.32; c.anim(t => { const k = 0.5 - 0.5 * Math.cos(t * 0.7); lens.scale.set(1 + 0.32 * k, 1 - 0.07 * k, 1 - 0.07 * k); });
    [-1, 1].forEach(s => { K.duct([[-1.32, s * 0.88, 0], [-1.4, s * 1.35, 0]], 0.05, 0xe7c9b4, { n: 4 }); K.egg(0.24, [-1.5, s * 1.5, 0], [0.9, 1, 1], 0xc4554b); });
    K.egg(0.13, [2.03, 0, 0], [0.5, 1, 1], 0xffd23d, { glow: 0.4 }); K.duct([[2.0, -0.45, 0], [2.7, -0.5, 0], [3.6, -0.6, 0], [4.4, -0.85, 0]], t => 0.36 - 0.06 * t, 0xf3cf8c); K.duct([[4.3, -0.82, 0.1], [2.9, -0.5, 0.05], [2.05, -0.4, 0.02], [1.75, 0.4, 0], [1.3, 1.3, 0]], t => 0.07 - 0.04 * t, RED, { cap: 0.03 });
    /* light from the top of an object meets at the bottom of the image */
    [[1, 0xffb300], [-1, 0xff7043]].forEach(([s, col]) => [[0.5], [0], [-0.5]].forEach(([y]) => K.duct([[-4.6, s * 1.1 + y * 0.5, 0], [-2.55, s * 0.28 + y * 0.8, 0], [-1.32, y * 0.75, 0], [2.02, -s * 0.38, 0]], 0.028, col, { n: 40, k: 6, glow: 0.6 })));
  }, 1.05);

  /* ---------- neuron ---------- */
  redo('neuron', [0.05, 0.3, 1], [[-3.6, 0.3, 0.75], [-4.9, 1.3, 0], [0.4, 0.1, 0.42], [4.75, 0.75, 0.1]], (c, K) => {
    K.surf(d => { const a = Math.atan2(d[1], d[0]), k = 1 + 0.22 * Math.pow(Math.abs(Math.cos(a * 2.5 + 0.4)), 6) * Math.sqrt(Math.max(0, 1 - d[2] * d[2])); return [-3.6 + d[0] * 0.95 * k, d[1] * 0.9 * k, d[2] * 0.7]; }, 0xb07be0, { op: 0.72 }); K.egg(0.36, [-3.6, 0, 0.1], [1, 1, 1], 0x5b2a9d);
    let seed = 7; const rn = () => (seed = (seed * 16807) % 2147483647) / 2147483647, br = (p, a, l, r, n) => { const q = [p[0] + Math.cos(a) * l, p[1] + Math.sin(a) * l, p[2] + (rn() - 0.5) * 0.7]; K.duct([p, [(p[0] + q[0]) / 2 + (rn() - 0.5) * 0.16, (p[1] + q[1]) / 2 + (rn() - 0.5) * 0.16, (p[2] + q[2]) / 2], q], t => r * (1 - 0.4 * t), 0xb07be0, { n: 10, k: 8 }); if (n) { br(q, a + 0.42, l * 0.68, r * 0.6, n - 1); br(q, a - 0.42, l * 0.68, r * 0.6, n - 1); } };
    for (let k = 0; k < 6; k++) { const a = PI * 0.42 + k * PI * 1.16 / 5; br([-3.6 + Math.cos(a) * 0.8, Math.sin(a) * 0.75, 0], a, 0.85, 0.15, 2); }
    K.duct([[-2.8, 0, 0], [-1, -0.12, 0], [1, 0.1, 0], [2.6, -0.05, 0], [4.0, 0, 0]], 0.11, 0x8e44c9); for (let k = 0; k < 5; k++) { const x = -2.3 + k * 1.2, y = v => -0.12 * Math.sin((v + 2.8) * 0.9) * 0.8; K.duct([[x, y(x), 0], [x + 0.5, y(x + 0.5), 0], [x + 1.0, y(x + 1.0), 0]], 0.33, 0xffe9b0, { cap: 0.16, n: 26 }); K.egg(0.1, [x + 0.5, 0.36, 0.05], [1.8, 0.7, 1], 0xe0a93a); }
    [-0.85, -0.3, 0.3, 0.85].forEach((a, k) => { const e = [5.1, Math.sin(a) * 1.35, (k % 2 ? 0.3 : -0.3)]; K.duct([[3.95, 0, 0], [4.5, e[1] * 0.45, e[2] * 0.4], e], 0.06, 0x8e44c9); K.egg(0.18, e, [1, 1, 1], 0xff8fb1); });
    K.flow([[-4.6, 1.3, 0.5], [-3.6, 0.2, 0.85], [-2.6, 0, 0.42], [-1, -0.1, 0.45], [1, 0.08, 0.45], [2.8, -0.03, 0.45], [4.0, 0, 0.3], [5.1, 0.4, 0.4]], 0xffe04a, 0.14, 0.22, 2);
  }, 1.12);

  /* ---------- flower, with the front petals and half the ovary taken away ---------- */
  redo('flower', [0.1, 0.42, 1], [[0, 2.65, 0.2], [0.08, 1.7, 0.1], [0, 0.35, 0.5], [1.12, 2.1, 0.15], [-2.4, 1.35, 0], [-1.05, -0.5, 0.25]], (c, K) => {
    const leaf = (a, tilt, len, wid, col, y0, cup) => { const n = 14, P = [], I = []; for (let i = 0; i <= n; i++) for (let j = 0; j <= 10; j++) { const t = i / n, s = j / 10 * 2 - 1, w = wid * Math.pow(Math.sin(PI * Math.min(0.97, 0.12 + t * 0.86)), 0.75), r = 0.35 + t * len * Math.cos(tilt), y = y0 + t * len * Math.sin(tilt) + cup * (s * s * w * 0.4 - t * t * 0.55), x = s * w; P.push(r * Math.cos(a) - x * Math.sin(a), y, r * Math.sin(a) + x * Math.cos(a)); if (i < n && j < 10) { const q = i * 11 + j; I.push(q, q + 1, q + 11, q + 1, q + 12, q + 11); } } const g = new K.TH.BufferGeometry(); g.setAttribute('position', new K.TH.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); return K.put(g, col, { two: true, coat: 0.15, rough: 0.55 }); };
    K.duct([[0, -4.0, 0], [0.12, -2.4, 0], [0, -0.7, 0]], 0.17, 0x5b9a35); K.egg(0.55, [0, -0.6, 0], [1, 0.6, 1], 0x6faf3d);
    [PI * 1.0, PI * 1.33, PI * 1.67, 0].forEach(a => leaf(a, 0.62, 2.7, 0.95, 0xf0569a, -0.45, 1)); [PI * 0.83, PI * 1.17, PI * 1.5, PI * 1.83, PI * 0.17].forEach(a => leaf(a, 0.05, 1.35, 0.36, 0x5b9a35, -0.55, 0.5));
    /* ovary cut in half, ovules inside */
    K.surf(d => [d[0] * 0.55, d[1] * 0.75 + 0.35, d[2] * 0.55], 0x8bc34a, { arc: 0.5, from: PI, two: true }); K.surf(d => [d[0] * 0.43, d[1] * 0.62 + 0.35, d[2] * 0.43], 0xdff0b5, { arc: 0.5, from: PI, two: true }); [[-0.18, 0.1], [0.18, 0.1], [-0.17, 0.5], [0.17, 0.5]].forEach(p => K.egg(0.14, [p[0], p[1], 0], [0.85, 1.1, 0.85], 0xfff7d6));
    K.duct([[0, 1.05, 0], [0.03, 1.8, 0], [0, 2.45, 0]], 0.1, 0xa8cf62); K.egg(0.26, [0, 2.55, 0], [1.15, 0.6, 1.15], 0xd7e36a, { lump: 0.12 });
    for (let k = 0; k < 7; k++) { const a = PI * 0.08 + k / 7 * 2 * PI, e = [Math.cos(a) * 1.1, 2.0 + (k % 2) * 0.12, Math.sin(a) * 0.95]; if (Math.sin(a) > 0.75) continue; K.duct([[Math.cos(a) * 0.4, -0.15, Math.sin(a) * 0.4], [Math.cos(a) * 0.7, 1.1, Math.sin(a) * 0.65], e], 0.045, 0xfdf3c4); K.egg(0.2, e, [0.7, 1.25, 0.7], 0xf4a81d); }
    K.flow([[1.12, 2.2, 0.2], [0.9, 3.0, 0.4], [0.35, 3.05, 0.35], [0, 2.75, 0.2]], 0xffd54f, 0.07, 0.16, 4);
  }, 0.84);

  /* ---------- cells ---------- */
  const mito = (K, p, a, s = 1) => { const m = K.surf(d => [d[0] * 0.5 * s, d[1] * 0.24 * s, d[2] * 0.24 * s], 0xf0743e, { nu: 28, nv: 18, at: p, rot: [0, a * 0.6, a] }), q = K.duct(Array.from({ length: 13 }, (_, i) => [(-0.36 + i * 0.06) * s, (i % 2 ? 0.13 : -0.13) * s, 0.2 * s]), 0.028 * s, 0xffd9a8, { n: 60, k: 6 }); q.position.set(...p); q.rotation.set(0, a * 0.6, a); return m; };
  const nucleus = (K, p, r) => { K.surf(d => d.map((x, i) => p[i] + x * r), 0x8557d6, { op: 0.62 }); K.egg(r * 0.34, [p[0] + r * 0.2, p[1] + r * 0.1, p[2] + r * 0.5], [1, 1, 1], 0x4a1f94); K.duct(Array.from({ length: 22 }, (_, i) => [p[0] + Math.cos(i * 1.7) * r * 0.55, p[1] + Math.sin(i * 1.1) * r * 0.6, p[2] + Math.sin(i * 2.3) * r * 0.4]), 0.035, 0xd9c6ff, { n: 160, k: 6 }); };
  const NAMES = { nuc: tri('nucleus', 'න්‍යෂ්ටිය', 'கரு'), nco: tri('nucleolus', 'න්‍යෂ්ටිකාව', 'புன்கரு'), mit: tri('mitochondria: respiration', 'මයිටොකොන්ඩ්‍රියා: ශ්වසනය', 'இழைமணிகள்: சுவாசம்'), rib: tri('ribosomes and cytoplasm', 'රයිබොසෝම සහ සෛලප්ලාස්මය', 'இரைபோசோம்களும் குழியவுருவும்') };
  const dots = (K, n, f) => { const g = new K.TH.SphereGeometry(0.05, 8, 6), m = new K.TH.InstancedMesh(g, K.mat(0x6b3f2a), n), x = new K.TH.Matrix4(); let seed = 11; const rn = () => (seed = (seed * 16807) % 2147483647) / 2147483647; for (let i = 0; i < n; i++) { x.setPosition(...f(rn)); m.setMatrixAt(i, x); } return m; };
  M.animalcell.view = [0.15, 0.35, 1]; M.animalcell.zoom = 0.86; M.animalcell.build = c => {
    const K = kit(c), R = (d, k) => [d[0] * 3.2 * k * (1 + 0.05 * Math.sin(d[1] * 5 + 1)), d[1] * 2.3 * k, d[2] * 2.2 * k];
    /* the front of the cell is lifted off along a slanted plane */
    K.surf(d => R(d, 1), 0xf0a35e, { arc: 0.5, from: PI, two: true }); K.surf(d => R(d, 0.955), 0xffe3bd, { arc: 0.5, from: PI, two: true, rough: 0.7 }); const f = K.surf(d => R(d, 1), 0xf6b877, { op: 0.14 }); f.castShadow = false;
    nucleus(K, [0.1, 0.1, 0], 1.0); mito(K, [-1.9, 0.8, 0.1], 0.5); mito(K, [1.75, -1.0, 0.2], -0.5); mito(K, [-1.2, -1.35, 0.2], 0.1); mito(K, [1.9, 0.85, 0], 1.0); mito(K, [0.3, 1.65, 0], 0.15);
    for (let k = 0; k < 4; k++) K.duct([[-1.35 - k * 0.2, -0.75 + k * 0.05, -0.1], [-1.5 - k * 0.24, 0, 0.05], [-1.25 - k * 0.2, 0.55, -0.1]], 0.055, 0xe58ab0, { cap: 0.1 });
    [[2.4, 0, 0.1], [-2.4, -0.4, 0.1], [0.9, -1.6, 0.1]].forEach(p => K.egg(0.17, p, [1, 1, 1], 0x8fd0f0, { op: 0.8 })); const all = dots(K, 90, r => { const a = r() * 6.28, q = 0.45 + r() * 0.42; return [Math.cos(a) * 3.1 * q, Math.sin(a) * 2.2 * q, 0.05 + r() * 0.25]; }); c.add(all);
    c.label([3.0, 0.75, 0], tri('cell membrane', 'සෛල පටලය', 'கலமென்சவ்வு')); c.label([-0.45, 0.6, 0.7], NAMES.nuc); c.label([0.3, 0.2, 0.8], NAMES.nco); c.label([-1.9, 0.8, 0.35], NAMES.mit); c.label([0.55, -1.25, 0.25], NAMES.rib); return {};
  };
  M.plantcell.view = [0.35, 0.35, 1]; M.plantcell.zoom = 0.88; M.plantcell.build = c => {
    const K = kit(c), sq = (d, a, b, e) => { const k = Math.pow(Math.pow(Math.abs(d[0]), 8) + Math.pow(Math.abs(d[1]), 8) + Math.pow(Math.abs(d[2]), 8), -1 / 8); return [d[0] * k * a, d[1] * k * b, d[2] * k * e]; };
    const wall = (a, b, e, col, o) => K.surf(d => sq(d, a, b, e), col, Object.assign({ arc: 0.5, from: PI, two: true, nu: 96, nv: 64 }, o)); wall(3.3, 2.35, 2.0, 0x6fae3e, { rough: 0.7 }); wall(3.12, 2.17, 1.85, 0xc9e59a); wall(3.04, 2.09, 1.78, 0xeef7d8, { rough: 0.7 }); const f = K.surf(d => sq(d, 3.3, 2.35, 1.2), 0x8fc65a, { op: 0.1 }); f.castShadow = false;
    K.surf(d => { const q = sq(d, 1.75, 1.35, 0.95); return [q[0] + 0.95 + (d[0] < 0 ? 0.25 * Math.sin(d[1] * 3) : 0), q[1] - 0.1, q[2] - 0.25]; }, 0x6fc4ec, { op: 0.6, coat: 1 }); nucleus(K, [-1.95, 0.85, 0], 0.8);
    [[-2.45, -0.75, 0.15, 0.3], [-1.5, -1.5, 0.2, -0.2], [0, 1.68, 0.1, 0.05], [1.7, 1.68, 0.1, -0.1], [0.3, -1.75, 0.2, 0.1], [2.1, -1.75, 0.15, 0]].forEach(p => { K.surf(d => [d[0] * 0.52, d[1] * 0.26, d[2] * 0.3], 0x3f9b2f, { nu: 28, nv: 18, at: p.slice(0, 3), rot: [0, 0, p[3]] }); [-0.22, 0, 0.22].forEach(x => K.put(new K.TH.CylinderGeometry(0.09, 0.09, 0.14, 16), 0x9be36b, { at: [p[0] + x, p[1] + x * p[3], p[2] + 0.27] })); });
    mito(K, [-0.95, -0.55, 0.25], 1.3, 0.8); mito(K, [-2.5, -1.6, 0.15], 0.2, 0.8); mito(K, [-0.75, 1.55, 0.15], -0.5, 0.75); c.add(dots(K, 60, r => { const s = r(); return s < 0.6 ? [-2.9 + r() * 1.9, -1.95 + r() * 1.7, 0.05 + r() * 0.2] : [-0.6 + r() * 3.4, (r() < 0.5 ? 1.4 : -1.6) + r() * 0.2, 0.1 + r() * 0.2]; }));
    c.label([3.2, 1.2, 0.05], tri('cell wall (cellulose)', 'සෛල බිත්තිය (සෙලියුලෝස්)', 'கலச்சுவர் (செலுலோசு)')); c.label([1.4, 0.2, 0.65], tri('large central vacuole', 'විශාල මධ්‍ය රික්තකය', 'பெரிய மையப் புன்வெற்றிடம்')); c.label([1.7, 1.68, 0.35], tri('chloroplast', 'හරිතලවය', 'பச்சையவுருமணி'));
    c.label([-2.35, 1.3, 0.45], NAMES.nuc); c.label([-1.8, 0.93, 0.65], NAMES.nco); c.label([-0.95, -0.55, 0.45], NAMES.mit); c.label([-2.0, -1.05, 0.2], NAMES.rib); return {};
  };

  /* ---------- DNA ---------- */
  redo('dna', [0.2, 0.1, 1], [[-0.52, 2.45, 1.14], [0, 0.18, 0.2]], (c, K) => {
    const n = 17, H = 8.2, R = 1.25, g = 2.35, turn = 1.65 * 2 * PI, at = (t, ph) => [R * Math.cos(t * turn + ph), (t - 0.5) * H, R * Math.sin(t * turn + ph)];
    [0, g].forEach((ph, k) => K.duct(Array.from({ length: 60 }, (_, i) => at(i / 59, ph)), 0.17, k ? 0xf2a33a : 0x3f7fd0, { n: 220, cap: 0.01 }));
    const col = { A: 0xe5484d, T: 0xf6c945, G: 0x2fa36b, C: 0x7e57c2 }, seq = 'ATGCCATGATCGGATCA', pr = { A: 'T', T: 'A', G: 'C', C: 'G' };
    for (let i = 0; i < n; i++) { const t = (i + 0.5) / n, a = at(t, 0), b = at(t, g), m = a.map((x, k) => (x + b[k]) / 2), s = seq[i]; [[a, s], [b, pr[s]]].forEach(([p, q]) => { K.duct([p, p.map((x, k) => x + (m[k] - x) * 0.94)], 0.13, col[q], { n: 3, k: 12 }); c.sym(p.map((x, k) => x + (m[k] - x) * 0.6), 0.2, q, q === 'T'); K.egg(0.24, p, [1, 1, 1], p === a ? 0x3f7fd0 : 0xf2a33a, { nu: 18, nv: 12 }); }); }
  }, 0.9);

  /* ---------- coil: copper wire, iron-free core space and a smooth field ---------- */
  redo('solenoid', [0.25, 0.4, 1], [[2.75, 0, 0], [-2.75, 0, 0]], (c, K) => {
    const N = 11, L = 4.6; K.duct([[-L / 2 - 0.1, -2.4, 1.2], [-L / 2 - 0.05, -1.4, 1.1]].concat(Array.from({ length: N * 14 + 1 }, (_, i) => { const a = i / 14 * 2 * PI; return [-L / 2 + i / (N * 14) * L, -Math.cos(a) * 1.15, Math.sin(a) * 1.15 + 0.0]; }), [[L / 2 + 0.05, -1.4, 1.1], [L / 2 + 0.1, -2.4, 1.2]]), 0.11, 0xd9803a, { n: 900, k: 10, coat: 0.9, metal: 0.45, rough: 0.3 });
    K.put(new K.TH.CylinderGeometry(0.98, 0.98, L + 0.5, 48, 1, true), 0xdfe8ee, { op: 0.28, two: true, rot: [0, 0, PI / 2] });
    /* two pole colours at the ends */
    [[1, RED], [-1, BLUE]].forEach(([s, col]) => K.put(new K.TH.RingGeometry(0.02, 0.98, 48), col, { op: 0.45, two: true, at: [s * (L / 2 + 0.25), 0, 0], rot: [0, PI / 2, 0] }));
    const line = (y0, W, Hh, tilt) => { const pts = Array.from({ length: 49 }, (_, i) => { const a = i / 48 * 2 * PI, e = Math.sin(a); return [W * Math.cos(a) * -1, y0 + (e > 0 ? e * Hh : 0) * 1 + (e < 0 ? 0 : 0), 0]; }).filter((_, i) => i <= 24), all = [[-W, y0, 0], [0, y0, 0]].concat(pts.slice().reverse().map(p => p)); const rot = p => [p[0], p[1] * Math.cos(tilt), p[1] * Math.sin(tilt)]; const q = [[-W + 0.35, y0, 0], [0, y0, 0], [W - 0.35, y0, 0]].concat(pts.slice().reverse()).map(rot); K.duct(q, 0.03, 0x2f80ed, { n: 160, k: 6, closed: true }); [0.25, 0.75].forEach((f, k) => { const cv = new K.TH.CatmullRomCurve3(q.map(K.V), true, 'centripetal'), b = K.put(new K.TH.ConeGeometry(0.12, 0.34, 14), 0x2f80ed, {}); c.anim(t => { const u = (t * 0.06 + f) % 1; b.position.copy(cv.getPointAt(u)); b.quaternion.setFromUnitVectors(new K.TH.Vector3(0, 1, 0), cv.getTangentAt(u)); }); }); };
    [0, PI].forEach(t => { line(0.28, 3.4, 1.75, t); line(0.62, 3.9, 2.7, t); });
  }, 0.86);

  /* ---------- salt crystal and atom ---------- */
  redo('nacl', [0.75, 0.5, 1], [[1.7, 1.7, 1.7], [1.7, 0, 1.7]], (c, K) => {
    const s = 1.7, na = new K.TH.SphereGeometry(0.5, 28, 20), cl = new K.TH.SphereGeometry(0.86, 32, 24); for (let x = -1; x <= 1; x++) for (let y = -1; y <= 1; y++) for (let z = -1; z <= 1; z++) { const o = (x + y + z + 3) % 2 === 0; K.put(o ? na : cl, o ? 0x9b4fd6 : 0x58b947, { at: [x * s, y * s, z * s], coat: 0.9, rough: 0.25 }).userData.atom = 1; c.sym([x * s, y * s, z * s], o ? 0.5 : 0.86, o ? 'Na⁺' : 'Cl⁻'); [[1, 0, 0], [0, 1, 0], [0, 0, 1]].forEach(d => { if (x + d[0] < 2 && y + d[1] < 2 && z + d[2] < 2) K.duct([[x * s, y * s, z * s], [(x + d[0]) * s, (y + d[1]) * s, (z + d[2]) * s]], 0.05, 0x8a97a3, { n: 2, k: 8 }); }); }
  }, 0.92);
  M.atom.view = [0.25, 0.45, 1]; M.atom.zoom = 0.92; M.atom.build = c => c.param([['Z', tri('atomic number', 'පරමාණුක ක්‍රමාංකය', 'அணுவெண்'), 1, 20, 11]], v => {
    c.clear(); const K = kit(c), Z = Math.round(v.Z), sh = S.chem.shells(Z), N = S.chem.MASS[Z - 1] - Z, A = Z + N, r = 0.27, g = new K.TH.SphereGeometry(r, 20, 14), pm = K.mat(RED, { coat: 1 }), nm = K.mat(0x9aa8b4, { coat: 1 });
    const kinds = Array.from({ length: A }, (_, k) => k < Z).sort((a, b) => 0), ord = kinds.map((q, k) => [q, (k * 7919) % A]).sort((a, b) => a[1] - b[1]); ord.forEach(([q], k) => { const m = c.add(new K.TH.Mesh(g, q ? pm : nm)), y = A === 1 ? 0 : 1 - 2 * (k + 0.5) / A, a = k * 2.39996, w = Math.sqrt(1 - y * y), R = A === 1 ? 0 : r * 1.0 * Math.cbrt(A) * (k % 4 === 0 ? 0.45 : 0.95); m.position.set(w * Math.cos(a) * R, y * R, w * Math.sin(a) * R); m.castShadow = true; });
    sh.forEach((n, j) => { const R = 1.9 + j * 0.95; const t = K.ring(R, 0.022, 0x7fa6d9, { rot: [PI / 2, 0, 0] }); t.castShadow = false; for (let k = 0; k < n; k++) { const last = j === sh.length - 1, e = K.put(new K.TH.SphereGeometry(0.17, 20, 14), last ? 0xffa726 : 0x2f80ed, { glow: 0.5, coat: 1 }); c.anim(q => { const a = k / n * 2 * PI + q * 0.7 / (j + 1); e.position.set(R * Math.cos(a), 0, R * Math.sin(a)); }); } });
    c.label([0, r * Math.cbrt(A), 0], tri('nucleus: protons + neutrons', 'න්‍යෂ්ටිය: ප්‍රෝටෝන + නියුට්‍රෝන', 'கரு: புரோத்தன்கள் + நியூத்திரன்கள்')); c.label([1.9 + (sh.length - 1) * 0.95, 0, 0], tri('electron shell', 'ඉලෙක්ට්‍රෝන කවචය', 'இலத்திரன் கூடு'));
    return { info: `${S.chem.EL[Z - 1]} · ${T(S.chem.NAMES[S.chem.EL[Z - 1]])} · ${sh.join(', ')}` };
  });
  /* ---------- molecules: a symbol on every atom, and a name tag for every atom ---------- */
  const AT = { H: [0xf4f6f8, 0.36, 1], C: [0x3b4654, 0.52], O: [0xe23b3b, 0.52], N: [0x2f67cf, 0.52], Cl: [0x3fae49, 0.62] };
  M.molecule.view = [0.62, 0.42, 1]; M.molecule.zoom = 0.72; M.molecule.build = c => {
    const { MOL, DOUBLE, TRIPLE } = S.three.mol, big = x => String(x).replace(/(\d)/g, d => '₀₁₂₃₄₅₆₇₈₉'[d]);
    return c.pick(Object.keys(MOL).filter(k => MOL[k]), 'H2O', k => {
      c.clear(); const K = kit(c), s = 1.75, at = MOL[k].map(([e, x, y, z]) => [e, [x * s, y * s, z * s]]), count = {}, seen = {}; at.forEach(([e]) => { count[e] = (count[e] || 0) + 1; });
      at.forEach(([e, p]) => { const [col, r, dark] = AT[e], m = K.put(new K.TH.SphereGeometry(r, 40, 28), col, { at: p, coat: 1, rough: 0.22 }); m.userData.atom = 1; c.sym(p, r, e, dark); });
      /* bonds: each half has the colour of its own atom; double and triple bonds are drawn as two and three rods */
      for (let i = 0; i < at.length; i++) for (let j = i + 1; j < at.length; j++) { const [a, p] = at[i], [b, q] = at[j], d = Math.hypot(...p.map((x, n) => x - q[n])) / s; if (d >= 1.7 || (a === 'H' && b === 'H')) continue;
        const has = (L, n) => (L[k] || []).some(x => x[0] === i && x[1] === j) ? n : 0, n = has(DOUBLE, 2) || has(TRIPLE, 3) || 1, dir = q.map((x, m) => x - p[m]), side = Math.abs(dir[0]) + Math.abs(dir[1]) < 0.01 ? [1, 0, 0] : [-dir[1], dir[0], 0], l = Math.hypot(...side), mid = p.map((x, m) => (x + q[m]) / 2);
        for (let w = 0; w < n; w++) { const o = side.map(x => x / l * (w - (n - 1) / 2) * 0.27), sh = v => v.map((x, m) => x + o[m]); K.duct([sh(p), sh(mid)], n > 1 ? 0.075 : 0.11, AT[a][0], { n: 2, k: 14, coat: 0.8 }); K.duct([sh(mid), sh(q)], n > 1 ? 0.075 : 0.11, AT[b][0], { n: 2, k: 14, coat: 0.8 }); } }
      at.forEach(([e, p]) => { const nm = S.chem.NAMES[e]; seen[e] = (seen[e] || 0) + 1; c.label(p, nm.map(x => count[e] > 1 ? `${x} ${seen[e]}` : x), AT[e][1]); });
      const parts = Object.keys(count).map(e => `${T(S.chem.NAMES[e])} (${e}) × ${count[e]}`).join(' · ');
      return { info: `${big(k)} · ${parts}` };
    });
  };
})();
