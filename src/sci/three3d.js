/* 3D models with three.js (MIT licence, vendor/three). Loaded only when a 3D view opens.
   Maths: solids whose size the student changes, with live volume and surface area, a "fill"
   animation and the net unfolding. Science: atom, plant and animal cells, DNA, molecules and
   a salt crystal, with labels that follow the model as it turns. */
(function () {
  const OL = window.OL, S = OL.sci, T = S.T, esc = S.esc;
  const tri = (en, si, ta) => [en, si, ta];
  let THREE = null, live = [];
  async function lib() {
    if (THREE) return THREE;
    THREE = await import(new URL('vendor/three/three.bundle.mjs', document.baseURI).href);
    return THREE;
  }
  const css = v => getComputedStyle(document.documentElement).getPropertyValue(v).trim() || '#0F5E6B';
  const PI = Math.PI;

  /* every model: { t: title, kind: 'maths' | 'sci', build(ctx) } – ctx gives scene helpers */
  const M = {};
  const solid = (t, f) => ({ t, kind: 'maths', build: f });

  /* ---------- maths solids ---------- */
  M.cuboid = solid(tri('Cuboid', 'ඝනකාභය', 'கனவுரு'), c => c.param([['a', 'l', 1, 6, 4], ['b', 'w', 1, 6, 3], ['h', 'h', 1, 6, 2]], v => {
    c.clear(); c.box(v.a, v.h, v.b);
    return { V: [`V = l × w × h = ${v.a} × ${v.b} × ${v.h}`, v.a * v.b * v.h], A: ['TSA = 2(lw + wh + lh)', 2 * (v.a * v.b + v.b * v.h + v.a * v.h)] };
  }, { fill: true, net: 'cuboid' }));
  M.prism = solid(tri('Triangular prism', 'ත්‍රිකෝණාකාර ප්‍රිස්මය', 'முக்கோண அரியம்'), c => c.param([['b', 'b', 1, 6, 4], ['h', tri('triangle height', 'ත්‍රිකෝණයේ උස', 'முக்கோண உயரம்'), 1, 6, 3], ['l', 'l', 1, 8, 5]], v => {
    c.clear(); c.triPrism(v.b, v.h, v.l);
    const s = Math.sqrt((v.b / 2) ** 2 + v.h ** 2);
    return { V: [`V = ½ b h × l = ½ × ${v.b} × ${v.h} × ${v.l}`, 0.5 * v.b * v.h * v.l], A: ['TSA = 2 × ½bh + (b + 2s) l', v.b * v.h + (v.b + 2 * s) * v.l] };
  }, { fill: true, net: 'prism' }));
  M.cylinder = solid(tri('Cylinder', 'සිලින්ඩරය', 'உருளை'), c => c.param([['r', 'r', 0.5, 4, 2], ['h', 'h', 1, 8, 5]], v => {
    c.clear(); c.cyl(v.r, v.h);
    return { V: [`V = πr²h = π × ${v.r}² × ${v.h}`, PI * v.r * v.r * v.h], A: ['TSA = 2πr² + 2πrh', 2 * PI * v.r * v.r + 2 * PI * v.r * v.h] };
  }, { fill: true, net: 'cyl' }));
  M.cone = solid(tri('Cone', 'කේතුව', 'கூம்பு'), c => c.param([['r', 'r', 0.5, 4, 2], ['h', 'h', 1, 8, 5]], v => {
    c.clear(); c.cone(v.r, v.h);
    const l = Math.sqrt(v.r * v.r + v.h * v.h);
    return { V: [`V = ⅓πr²h = ⅓ × π × ${v.r}² × ${v.h}`, PI * v.r * v.r * v.h / 3], A: [`TSA = πr² + πrl (l = ${l.toFixed(2)})`, PI * v.r * v.r + PI * v.r * l] };
  }, { fill: true, three: true }));
  M.pyramid = solid(tri('Square pyramid', 'සමචතුරස්‍ර පාද පිරමීඩය', 'சதுர அடிக் கூம்பகம்'), c => c.param([['a', 'a', 1, 6, 4], ['h', 'h', 1, 8, 5]], v => {
    c.clear(); c.pyr(v.a, v.h);
    const sl = Math.sqrt(v.h * v.h + (v.a / 2) ** 2);
    return { V: [`V = ⅓a²h = ⅓ × ${v.a}² × ${v.h}`, v.a * v.a * v.h / 3], A: [`TSA = a² + 4 × ½ a × ${sl.toFixed(2)}`, v.a * v.a + 2 * v.a * sl] };
  }, { fill: true, three: true }));
  M.sphere = solid(tri('Sphere', 'ගෝලය', 'கோளம்'), c => c.param([['r', 'r', 0.5, 4, 2.5]], v => {
    c.clear(); c.sphere(v.r);
    return { V: [`V = ⁴⁄₃πr³ = ⁴⁄₃ × π × ${v.r}³`, 4 / 3 * PI * v.r ** 3], A: ['A = 4πr²', 4 * PI * v.r * v.r] };
  }, { fill: true }));
  M.hemisphere = solid(tri('Hemisphere', 'අර්ධ ගෝලය', 'அரைக்கோளம்'), c => c.param([['r', 'r', 0.5, 4, 2.5]], v => {
    c.clear(); c.sphere(v.r, true);
    return { V: [`V = ⅔πr³`, 2 / 3 * PI * v.r ** 3], A: ['TSA = 3πr²', 3 * PI * v.r * v.r] };
  }, { fill: true }));
  M.composite = solid(tri('Cylinder with a cone on top', 'කේතුවක් සහිත සිලින්ඩරය', 'கூம்பு கொண்ட உருளை'), c => c.param([['r', 'r', 0.5, 3, 1.5], ['h', tri('cylinder h', 'සිලින්ඩර h', 'உருளை h'), 1, 6, 4], ['k', tri('cone h', 'කේතු h', 'கூம்பு h'), 1, 4, 2]], v => {
    c.clear(); c.cyl(v.r, v.h); c.cone(v.r, v.k, v.h);
    return { V: [`V = πr²h + ⅓πr²h₂`, PI * v.r * v.r * v.h + PI * v.r * v.r * v.k / 3], A: ['A = πr² + 2πrh + πrl', PI * v.r * v.r + 2 * PI * v.r * v.h + PI * v.r * Math.sqrt(v.r * v.r + v.k * v.k)] };
  }));

  /* ---------- science models ---------- */
  const sci = (t, f) => ({ t, kind: 'sci', build: f });
  M.atom = sci(tri('Atom (Bohr model)', 'පරමාණුව (බෝර් ආකෘතිය)', 'அணு (போர் மாதிரி)'), c => c.param([['Z', tri('atomic number', 'පරමාණුක ක්‍රමාංකය', 'அணுவெண்'), 1, 20, 11]], v => {
    c.clear(); const Z = Math.round(v.Z), sh = S.chem.shells(Z), N = S.chem.MASS[Z - 1] - Z;
    for (let k = 0; k < Z + N; k++) { const p = c.rndBall(0.55); c.ball(k < Z ? '#D9534F' : '#9AA5A8', 0.22, p); }
    sh.forEach((n, j) => { const R = 1.6 + j * 1.1, tilt = j * 0.7; c.ring(R, tilt); for (let k = 0; k < n; k++) c.orbiter('#2F80ED', 0.14, R, tilt, k / n * 2 * PI, 1.2 / (j + 1)); });
    c.label([0, 0.9, 0], tri('nucleus: protons + neutrons', 'න්‍යෂ්ටිය: ප්‍රෝටෝන + නියුට්‍රෝන', 'கரு: புரோத்தன்கள் + நியூத்திரன்கள்'));
    c.label([1.6, 0, 0], tri('electron shell', 'ඉලෙක්ට්‍රෝන කවචය', 'இலத்திரன் கூடு'));
    return { info: `${S.chem.EL[Z - 1]} · ${T(S.chem.NAMES[S.chem.EL[Z - 1]])} · ${sh.join(', ')}` };
  }));
  M.plantcell = sci(tri('Plant cell', 'ශාක සෛලය', 'தாவரக் கலம்'), c => { c.cell(true); return {}; });
  M.animalcell = sci(tri('Animal cell', 'සත්ත්ව සෛලය', 'விலங்குக் கலம்'), c => { c.cell(false); return {}; });
  M.dna = sci(tri('DNA double helix', 'DNA ද්විත්ව හෙලික්සය', 'DNA இரட்டைச் சுருளி'), c => {
    const pairs = [['#E53935', '#43A047'], ['#1E88E5', '#FDD835']];
    for (let k = 0; k < 24; k++) {
      const y = -4 + k * 0.34, a = k * 0.55, p1 = [Math.cos(a) * 1.3, y, Math.sin(a) * 1.3], p2 = [-Math.cos(a) * 1.3, y, -Math.sin(a) * 1.3];
      c.ball('#455A64', 0.16, p1); c.ball('#455A64', 0.16, p2); const pr = pairs[k % 2]; c.rod(p1, [p1[0] / 2.2, y, p1[2] / 2.2], pr[0], 0.07); c.rod([p2[0] / 2.2, y, p2[2] / 2.2], p2, pr[1], 0.07);
    }
    c.label([1.4, 3.4, 0], tri('sugar–phosphate backbone', 'සීනි–පොස්ෆේට් කොඳු නාරටිය', 'வெல்லம்–பொசுபேற்று முதுகெலும்பு'));
    c.label([0, 0, 0], tri('base pairs: A–T and C–G', 'භෂ්ම යුගල: A–T සහ C–G', 'மூலச் சோடிகள்: A–T, C–G'));
    return {};
  });
  const MOL = {
    H2O: [['O', 0, 0, 0], ['H', 0.76, 0.58, 0], ['H', -0.76, 0.58, 0]], CO2: [['C', 0, 0, 0], ['O', 1.16, 0, 0], ['O', -1.16, 0, 0]],
    CH4: [['C', 0, 0, 0], ['H', 0.63, 0.63, 0.63], ['H', -0.63, -0.63, 0.63], ['H', -0.63, 0.63, -0.63], ['H', 0.63, -0.63, -0.63]],
    NH3: [['N', 0, 0, 0], ['H', 0.94, -0.33, 0], ['H', -0.47, -0.33, 0.81], ['H', -0.47, -0.33, -0.81]],
    C2H4: [['C', 0.67, 0, 0], ['C', -0.67, 0, 0], ['H', 1.23, 0.92, 0], ['H', 1.23, -0.92, 0], ['H', -1.23, 0.92, 0], ['H', -1.23, -0.92, 0]],
    C2H6: [['C', 0.77, 0, 0], ['C', -0.77, 0, 0], ['H', 1.15, 1.0, 0], ['H', 1.15, -0.5, 0.87], ['H', 1.15, -0.5, -0.87], ['H', -1.15, -1.0, 0], ['H', -1.15, 0.5, 0.87], ['H', -1.15, 0.5, -0.87]],
    C3H8: [['C', 0, 0.4, 0], ['C', 1.27, -0.4, 0], ['C', -1.27, -0.4, 0], ['H', 0, 1.05, 0.88], ['H', 0, 1.05, -0.88], ['H', 2.15, 0.25, 0], ['H', 1.3, -1.05, 0.88], ['H', 1.3, -1.05, -0.88], ['H', -2.15, 0.25, 0], ['H', -1.3, -1.05, 0.88], ['H', -1.3, -1.05, -0.88]],
    C2H5OH: [['C', 0.77, 0, 0], ['C', -0.77, 0, 0], ['O', 1.35, 1.2, 0], ['H', 2.3, 1.15, 0], ['H', 1.15, -0.5, 0.87], ['H', 1.15, -0.5, -0.87], ['H', -1.15, -1.0, 0], ['H', -1.15, 0.5, 0.87], ['H', -1.15, 0.5, -0.87]],
    O2: [['O', 0.6, 0, 0], ['O', -0.6, 0, 0]], N2: [['N', 0.55, 0, 0], ['N', -0.55, 0, 0]], HCl: [['H', 0.64, 0, 0], ['Cl', -0.64, 0, 0]], C6H12O6: null
  };
  const ACOL = { H: '#ECEFF1', C: '#37474F', O: '#E53935', N: '#1E88E5', Cl: '#43A047', Na: '#8E24AA' }, ARAD = { H: 0.28, C: 0.42, O: 0.42, N: 0.42, Cl: 0.5, Na: 0.5 };
  const DOUBLE = { CO2: [[0, 1], [0, 2]], C2H4: [[0, 1]], O2: [[0, 1]] }, TRIPLE = { N2: [[0, 1]] };
  M.molecule = sci(tri('Molecules', 'අණු', 'மூலக்கூறுகள்'), c => c.pick(Object.keys(MOL).filter(k => MOL[k]), 'H2O', k => {
    c.clear(); const at = MOL[k];
    at.forEach(([e, x, y, z]) => c.ball(ACOL[e], ARAD[e], [x * 1.6, y * 1.6, z * 1.6]));
    for (let i = 0; i < at.length; i++) for (let j = i + 1; j < at.length; j++) { const d = Math.hypot(at[i][1] - at[j][1], at[i][2] - at[j][2], at[i][3] - at[j][3]); if (d < 1.7 && !(at[i][0] === 'H' && at[j][0] === 'H')) { const n = (DOUBLE[k] || []).some(p => p[0] === i && p[1] === j) ? 2 : (TRIPLE[k] || []).some(p => p[0] === i && p[1] === j) ? 3 : 1; for (let q = 0; q < n; q++) { const off = (q - (n - 1) / 2) * 0.16; c.rod([at[i][1] * 1.6, at[i][2] * 1.6 + off, at[i][3] * 1.6], [at[j][1] * 1.6, at[j][2] * 1.6 + off, at[j][3] * 1.6], '#90A4AE', 0.08); } } }
    return { info: `${k.replace(/(\d)/g, d => '₀₁₂₃₄₅₆₇₈₉'[d])} · ${T(tri('white H, grey C, red O, blue N, green Cl', 'සුදු H, අළු C, රතු O, නිල් N, කොළ Cl', 'வெள்ளை H, சாம்பல் C, சிவப்பு O, நீலம் N, பச்சை Cl'))}` };
  }));
  M.nacl = sci(tri('Sodium chloride crystal', 'සෝඩියම් ක්ලෝරයිඩ් ස්ඵටිකය', 'சோடியம் குளோரைட்டுப் பளிங்கு'), c => {
    for (let x = -1; x <= 1; x++) for (let y = -1; y <= 1; y++) for (let z = -1; z <= 1; z++) c.ball((x + y + z) & 1 ? '#8E24AA' : '#43A047', (x + y + z) & 1 ? 0.3 : 0.45, [x * 1.3, y * 1.3, z * 1.3]);
    for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) { c.rod([-1.3, a * 1.3, b * 1.3], [1.3, a * 1.3, b * 1.3], '#B0BEC5', 0.03); c.rod([a * 1.3, -1.3, b * 1.3], [a * 1.3, 1.3, b * 1.3], '#B0BEC5', 0.03); c.rod([a * 1.3, b * 1.3, -1.3], [a * 1.3, b * 1.3, 1.3], '#B0BEC5', 0.03); }
    c.label([1.3, 1.3, 1.3], tri('Na⁺ (purple)', 'Na⁺ (දම්)', 'Na⁺ (ஊதா)')); c.label([0, 0, 0], tri('Cl⁻ (green)', 'Cl⁻ (කොළ)', 'Cl⁻ (பச்சை)'));
    return { info: T(tri('Each ion is surrounded by 6 ions of the opposite charge', 'සෑම අයනයක්ම ප්‍රතිවිරුද්ධ ආරෝපිත අයන 6 කින් වට වී ඇත', 'ஒவ்வொரு அயனும் எதிர் ஏற்றமுள்ள 6 அயன்களால் சூழப்பட்டுள்ளது')) };
  });
  M.solenoid = sci(tri('Magnetic field of a coil', 'දඟරයක චුම්බක ක්ෂේත්‍රය', 'சுருளின் காந்தப்புலம்'), c => {
    for (let k = 0; k < 120; k++) { const a = k * 0.42, x = -3 + k * 0.05; c.ball('#F2994A', 0.07, [x, Math.cos(a) * 1, Math.sin(a) * 1]); }
    for (let j = 0; j < 6; j++) { const a = j / 6 * 2 * PI; const pts = []; for (let t = 0; t <= 1; t += 0.05) { const ang = t * 2 * PI; pts.push([3.4 * Math.cos(ang), (0.25 + 1.6 * Math.abs(Math.sin(ang))) * Math.cos(a) * (Math.sin(ang) >= 0 ? 1 : 1), (0.25 + 1.6 * Math.abs(Math.sin(ang))) * Math.sin(a)]); } c.line(pts, '#2F80ED'); }
    c.label([3.4, 0, 0], 'N'); c.label([-3.4, 0, 0], 'S');
    return { info: T(tri('Inside the coil the field is strong and uniform', 'දඟරය තුළ ක්ෂේත්‍රය ප්‍රබල හා ඒකාකාරයි', 'சுருளினுள் புலம் வலிமையானதும் சீரானதும்')) };
  });

  /* which 3D model a maths section opens */
  const MATHS = { '10:u29-1': 'cylinder', '10:u29-2': 'prism', '10:u29-3': 'cylinder', '10:u29-4': 'prism', '11:u4-1': 'pyramid', '11:u4-2': 'cone', '11:u4-3': 'sphere', '11:u5-1': 'pyramid', '11:u5-2': 'cone', '11:u5-3': 'sphere', '11:u5-4': 'composite' };
  const mathsModel = (g, id) => MATHS[`${g}:${id}`] || null;

  /* ---------- the viewer ---------- */
  async function mount(host, key, opt = {}) {
    const m = M[key]; if (!m) { host.textContent = key; return; }
    host.classList.add('three-host');
    host.innerHTML = `<div class="t3-stage"><canvas></canvas><div class="t3-labels"></div><p class="t3-msg">${esc(__t('Loading 3D…', '3D පූරණය වෙමින්…', '3D ஏற்றப்படுகிறது…'))}</p></div><div class="t3-info"></div><div class="t3-ctrl"></div>`;
    let TH;
    try { TH = await lib(); } catch (e) { host.querySelector('.t3-msg').textContent = __t('3D could not start on this device.', 'මෙම උපාංගයේ 3D ආරම්භ කළ නොහැකි විය.', 'இச்சாதனத்தில் 3D தொடங்க முடியவில்லை.'); return; }
    const stage = host.querySelector('.t3-stage'), canvas = stage.querySelector('canvas'), labelsEl = stage.querySelector('.t3-labels'), info = host.querySelector('.t3-info'), ctrl = host.querySelector('.t3-ctrl');
    let renderer;
    try { renderer = new TH.WebGLRenderer({ canvas, antialias: true, alpha: true }); } catch (e) { stage.querySelector('.t3-msg').textContent = __t('3D needs WebGL, which this browser has turned off.', '3D සඳහා WebGL අවශ්‍යයි, එය මෙම බ්‍රව්සරයේ අක්‍රියයි.', '3D க்கு WebGL தேவை; இந்த உலாவியில் அது முடக்கப்பட்டுள்ளது.'); return; }
    stage.querySelector('.t3-msg').remove();
    renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
    const scene = new TH.Scene(), cam = new TH.PerspectiveCamera(40, 1, 0.1, 200);
    cam.position.set(7, 6, 9);
    const controls = new TH.OrbitControls(cam, canvas); controls.enableDamping = true; controls.autoRotate = !S.anim.calm(); controls.autoRotateSpeed = 1.2;
    scene.add(new TH.HemisphereLight(0xffffff, 0x445566, 1.6)); const dl = new TH.DirectionalLight(0xffffff, 1.6); dl.position.set(5, 10, 7); scene.add(dl);
    const root = new TH.Group(); scene.add(root);
    const brand = new TH.Color(css('--brand') || '#0F5E6B');
    const matSolid = () => new TH.MeshStandardMaterial({ color: brand, transparent: true, opacity: 0.45, roughness: 0.5, side: TH.DoubleSide, depthWrite: false });
    const edges = (geo, mesh) => { const e = new TH.LineSegments(new TH.EdgesGeometry(geo, 25), new TH.LineBasicMaterial({ color: 0x1b2a33 })); mesh.add(e); };
    let anims = [], labels = [], fillMesh = null, fillT = 0, fillOn = false, netOn = false, curGeo = null;
    const add = (mesh, y0 = 0) => { root.add(mesh); return mesh; };
    const ctx = {
      clear() { root.clear(); anims = []; labels.forEach(l => l.el.remove()); labels = []; fillMesh = null; },
      box(a, h, b) { const g = new TH.BoxGeometry(a, h, b); const m = add(new TH.Mesh(g, matSolid())); m.position.y = h / 2; edges(g, m); curGeo = { kind: 'box', a, h, b }; ctx._h = h; },
      cyl(r, h, y0 = 0) { const g = new TH.CylinderGeometry(r, r, h, 48); const m = add(new TH.Mesh(g, matSolid())); m.position.y = y0 + h / 2; edges(g, m); curGeo = curGeo && y0 ? curGeo : { kind: 'cyl', r, h }; ctx._h = y0 + h; },
      cone(r, h, y0 = 0) { const g = new TH.ConeGeometry(r, h, 48); const m = add(new TH.Mesh(g, matSolid())); m.position.y = y0 + h / 2; edges(g, m); if (!y0) curGeo = { kind: 'cone', r, h }; ctx._h = y0 + h; },
      pyr(a, h) { const g = new TH.ConeGeometry(a / Math.SQRT2, h, 4); const m = add(new TH.Mesh(g, matSolid())); m.rotation.y = PI / 4; m.position.y = h / 2; edges(g, m); curGeo = { kind: 'pyr', a, h }; ctx._h = h; },
      sphere(r, half) { const g = new TH.SphereGeometry(r, 48, 32, 0, 2 * PI, 0, half ? PI / 2 : PI); const m = add(new TH.Mesh(g, matSolid())); m.position.y = half ? 0 : r; edges(new TH.SphereGeometry(r, 12, 8, 0, 2 * PI, 0, half ? PI / 2 : PI), m); curGeo = { kind: 'sph', r, half }; ctx._h = half ? r : 2 * r; },
      triPrism(b, h, l) { const sh = new TH.Shape(); sh.moveTo(-b / 2, 0); sh.lineTo(b / 2, 0); sh.lineTo(0, h); sh.lineTo(-b / 2, 0); const g = new TH.ExtrudeGeometry(sh, { depth: l, bevelEnabled: false }); g.translate(0, 0, -l / 2); const m = add(new TH.Mesh(g, matSolid())); edges(g, m); curGeo = { kind: 'tri', b, h, l }; ctx._h = h; },
      ball(c, r, p) { const m = add(new TH.Mesh(new TH.SphereGeometry(r, 20, 14), new TH.MeshStandardMaterial({ color: c, roughness: 0.4 }))); m.position.set(...p); return m; },
      rod(a, b, c, r = 0.06) { const A = new TH.Vector3(...a), B = new TH.Vector3(...b), d = B.clone().sub(A); const m = add(new TH.Mesh(new TH.CylinderGeometry(r, r, d.length(), 10), new TH.MeshStandardMaterial({ color: c }))); m.position.copy(A.clone().add(B).multiplyScalar(0.5)); m.quaternion.setFromUnitVectors(new TH.Vector3(0, 1, 0), d.normalize()); return m; },
      line(pts, c) { const g = new TH.BufferGeometry().setFromPoints(pts.map(p => new TH.Vector3(...p))); add(new TH.Line(g, new TH.LineBasicMaterial({ color: c }))); },
      ring(R, tilt) { const m = add(new TH.Mesh(new TH.TorusGeometry(R, 0.015, 8, 96), new TH.MeshBasicMaterial({ color: 0x90a4ae }))); m.rotation.x = PI / 2 + tilt * 0.3; m.rotation.y = tilt; },
      orbiter(c, r, R, tilt, a0, sp) { const m = ctx.ball(c, r, [R, 0, 0]); anims.push(t => { const a = a0 + t * sp; const p = new TH.Vector3(R * Math.cos(a), R * Math.sin(a), 0); p.applyEuler(new TH.Euler(PI / 2 + tilt * 0.3, tilt, 0)); m.position.copy(p); }); },
      rndBall(R) { let p; do { p = [Math.random() * 2 - 1, Math.random() * 2 - 1, Math.random() * 2 - 1]; } while (Math.hypot(...p) > 1); return p.map(v => v * R); },
      label(p, txt) { const el = document.createElement('span'); el.className = 't3-lab'; el.textContent = T(txt); labelsEl.appendChild(el); labels.push({ p: new TH.Vector3(...p), el }); },
      cell(plant) {
        const blob = (r, c, p, sx = 1, sy = 1, sz = 1, op = 0.35) => { const m = add(new TH.Mesh(new TH.SphereGeometry(r, 32, 20), new TH.MeshStandardMaterial({ color: c, transparent: true, opacity: op, roughness: 0.6 }))); m.position.set(...p); m.scale.set(sx, sy, sz); return m; };
        if (plant) { const w = add(new TH.Mesh(new TH.BoxGeometry(6, 4, 4), new TH.MeshStandardMaterial({ color: 0x7cb342, transparent: true, opacity: 0.18 }))); edges(new TH.BoxGeometry(6, 4, 4), w); ctx.label([3, 2, 2], tri('cell wall (cellulose)', 'සෛල බිත්තිය (සෙලියුලෝස්)', 'கலச்சுவர் (செலுலோசு)')); blob(1.4, 0x81d4fa, [0.6, 0, 0], 1.4, 1, 1, 0.45); ctx.label([0.6, 1.3, 0], tri('large central vacuole', 'විශාල මධ්‍ය රික්තකය', 'பெரிய மையப் புன்வெற்றிடம்'));
          for (let k = 0; k < 9; k++) { const m = blob(0.28, 0x2e7d32, [-2.4 + (k % 3) * 0.5, -1.4 + Math.floor(k / 3) * 1.3, 1.4 - (k % 2) * 2.6], 1.5, 0.8, 0.8, 0.95); m.rotation.z = k; } ctx.label([-2.4, -1.4, 1.4], tri('chloroplast', 'හරිතලවය', 'பச்சையவுருமணி')); }
        else { blob(2.6, 0xffcc80, [0, 0, 0], 1.25, 0.9, 1, 0.22); ctx.label([3.1, 0.8, 0], tri('cell membrane', 'සෛල පටලය', 'கலமென்சவ்வு')); }
        blob(0.9, 0x7e57c2, plant ? [-1.6, 0.6, 0] : [0, 0, 0], 1, 1, 1, 0.7); ctx.label(plant ? [-1.6, 1.5, 0] : [0, 0.95, 0], tri('nucleus', 'න්‍යෂ්ටිය', 'கரு'));
        blob(0.25, 0x4a148c, plant ? [-1.6, 0.6, 0.8] : [0.3, 0.2, 0.8], 1, 1, 1, 1); ctx.label(plant ? [-1.6, 0.6, 0.9] : [0.3, 0.2, 0.9], tri('nucleolus', 'න්‍යෂ්ටිකාව', 'புன்கரு'));
        for (let k = 0; k < 6; k++) { const m = blob(0.22, 0xef5350, [(k - 2.5) * 0.7, plant ? -1.4 : -1.4, plant ? -1.2 : 1.1], 2, 0.9, 0.9, 0.95); m.rotation.y = k; }
        ctx.label([-1.75, -1.4, plant ? -1.2 : 1.1], tri('mitochondria: respiration', 'මයිටොකොන්ඩ්‍රියා: ශ්වසනය', 'இழைமணிகள்: சுவாசம்'));
        for (let k = 0; k < 40; k++) ctx.ball('#5d4037', 0.05, ctx.rndBall(plant ? 1.8 : 2.4).map((v, j) => v * (j === 0 ? 1.3 : 0.9)));
        ctx.label(plant ? [1.6, -1.6, 1] : [1.8, -1.2, -0.8], tri('ribosomes and cytoplasm', 'රයිබොසෝම සහ සෛලප්ලාස්මය', 'இரைபோசோம்களும் குழியவுருவும்'));
      },
      param(defs, draw, opt2 = {}) {
        const v = {}; defs.forEach(d => v[d[0]] = d[4]);
        ctrl.innerHTML = defs.map(d => `<label class="sa-sl"><span>${esc(T(d[1]))}</span><input type="range" min="${d[2]}" max="${d[3]}" step="0.5" value="${d[4]}" data-k="${d[0]}"><b data-o="${d[0]}">${d[4]}</b></label>`).join('')
          + `<div class="row" style="gap:8px;flex-wrap:wrap;margin-top:8px">${opt2.fill ? `<button type="button" class="btn sm" data-x="fill">💧 ${esc(__t('Fill it', 'පුරවන්න', 'நிரப்பு'))}</button>` : ''}${opt2.three ? `<button type="button" class="btn sm" data-x="three">⅓ ${esc(__t('Why one third?', 'තුනෙන් එක ඇයි?', 'ஏன் மூன்றில் ஒன்று?'))}</button>` : ''}${opt2.net ? `<button type="button" class="btn sm" data-x="net">📐 ${esc(__t('Unfold the net', 'දැල දිග හරින්න', 'வலையை விரி'))}</button>` : ''}<button type="button" class="btn sm ghost" data-x="spin">⟳ ${esc(__t('Spin', 'කරකවන්න', 'சுழற்று'))}</button></div>`;
        const redraw = () => { const r = draw(v) || {}; fit(); info.innerHTML = r.V ? `<div class="vrow"><b>${esc(__t('Volume', 'පරිමාව', 'கனவளவு'))}</b> <span>${esc(r.V[0])}</span> = <b class="big">${r.V[1].toFixed(2)}</b> ${esc(__t('cubic units', 'ඝන ඒකක', 'கன அலகுகள்'))}</div><div class="vrow"><b>${esc(__t('Surface area', 'පෘෂ්ඨ වර්ගඵලය', 'மேற்பரப்பளவு'))}</b> <span>${esc(r.A[0])}</span> = <b>${r.A[1].toFixed(2)}</b> ${esc(__t('square units', 'වර්ග ඒකක', 'சதுர அலகுகள்'))}</div>` : (r.info ? `<p>${esc(r.info)}</p>` : ''); fillOn = false; netOn = false; };
        ctrl.querySelectorAll('input').forEach(inp => inp.oninput = () => { v[inp.dataset.k] = +inp.value; ctrl.querySelector(`[data-o="${inp.dataset.k}"]`).textContent = inp.value; redraw(); });
        ctrl.querySelectorAll('[data-x]').forEach(b => b.onclick = () => {
          if (b.dataset.x === 'spin') controls.autoRotate = !controls.autoRotate;
          if (b.dataset.x === 'fill') startFill();
          if (b.dataset.x === 'three') threeFills();
          if (b.dataset.x === 'net') unfold();
        });
        redraw();
      },
      pick(keys, cur, draw) {
        ctrl.innerHTML = `<div class="seg sa-seg mpick">${keys.map(k => `<button type="button" data-k="${k}" class="${k === cur ? 'on' : ''}">${k.replace(/(\d)/g, d => '₀₁₂₃₄₅₆₇₈₉'[d])}</button>`).join('')}</div>`;
        const go = k => { const r = draw(k) || {}; fit(); info.innerHTML = r.info ? `<p>${esc(r.info)}</p>` : ''; };
        ctrl.querySelectorAll('button').forEach(b => b.onclick = () => { ctrl.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b)); go(b.dataset.k); });
        go(cur);
      }
    };
    /* water rising inside the solid shows what volume means */
    function startFill() {
      if (!curGeo) return; if (fillMesh) root.remove(fillMesh);
      const mat = new TH.MeshStandardMaterial({ color: 0x29b6f6, transparent: true, opacity: 0.75 });
      fillMesh = new TH.Group(); root.add(fillMesh); fillT = 0; fillOn = true;
      fillMesh._mat = mat;
    }
    function fillFrame(k) {
      if (!fillMesh || !curGeo) return; fillMesh.clear(); const g = curGeo, H = (g.h || (g.half ? g.r : 2 * g.r)) * k;
      let geo;
      if (g.kind === 'box') { geo = new TH.BoxGeometry(g.a * 0.98, H, g.b * 0.98); geo.translate(0, H / 2, 0); }
      if (g.kind === 'cyl') { geo = new TH.CylinderGeometry(g.r * 0.98, g.r * 0.98, H, 40); geo.translate(0, H / 2, 0); }
      if (g.kind === 'cone') { const rt = g.r * (1 - k); geo = new TH.CylinderGeometry(rt * 0.97, g.r * 0.97, H, 40); geo.translate(0, H / 2, 0); }
      if (g.kind === 'pyr') { const rt = g.a / Math.SQRT2 * (1 - k); geo = new TH.CylinderGeometry(rt * 0.97, g.a / Math.SQRT2 * 0.97, H, 4); geo.rotateY(PI / 4); geo.translate(0, H / 2, 0); }
      if (g.kind === 'sph') { const th = g.half ? Math.acos(1 - Math.min(1, k)) : Math.acos(1 - 2 * k); geo = new TH.SphereGeometry(g.r * 0.98, 40, 24, 0, 2 * PI, g.half ? 0 : PI - th, g.half ? th : th); if (!g.half) geo.translate(0, g.r, 0); }
      if (g.kind === 'tri') { const sh = new TH.Shape(), w = g.b * (1 - k * H / g.h / Math.max(k, 1e-6) * 0); const top = H / g.h; sh.moveTo(-g.b / 2 * 0.98, 0); sh.lineTo(g.b / 2 * 0.98, 0); sh.lineTo(g.b / 2 * (1 - top) * 0.98, H); sh.lineTo(-g.b / 2 * (1 - top) * 0.98, H); geo = new TH.ExtrudeGeometry(sh, { depth: g.l * 0.98, bevelEnabled: false }); geo.translate(0, 0, -g.l * 0.49); }
      if (geo) fillMesh.add(new TH.Mesh(geo, fillMesh._mat));
    }
    /* a cone (or pyramid) of water poured three times fills the cylinder (or prism) */
    function threeFills() {
      if (!curGeo || !(curGeo.kind === 'cone' || curGeo.kind === 'pyr')) return;
      ctx.clear(); const g = curGeo;
      if (g.kind === 'cone') ctx.cyl(g.r, g.h); else ctx.box(g.a, g.h, g.a);
      const tall = g.h, mat = new TH.MeshStandardMaterial({ color: 0x29b6f6, transparent: true, opacity: 0.8 });
      const water = new TH.Mesh(new TH.BoxGeometry(0.01, 0.01, 0.01), mat); root.add(water);
      let n = 0;
      info.innerHTML = `<p>${esc(__t('Pour 1 cone of water…', 'ජල කේතු 1 ක් වත් කරන්න…', '1 கூம்பு நீரை ஊற்றுக…'))}</p>`;
      const pour = () => { n++; const H = tall * n / 3; water.geometry.dispose(); water.geometry = g.kind === 'cone' ? new TH.CylinderGeometry(g.r * 0.97, g.r * 0.97, H, 40).translate(0, H / 2, 0) : new TH.BoxGeometry(g.a * 0.97, H, g.a * 0.97).translate(0, H / 2, 0); info.innerHTML = `<p><b>${n}</b> ${esc(n < 3 ? __t('cone(s) of water poured…', 'ජල කේතු වත් කළා…', 'கூம்பு நீர் ஊற்றப்பட்டது…') : __t('3 cones fill it exactly: cone = ⅓ × cylinder', 'කේතු 3 කින් හරියටම පිරේ: කේතුව = ⅓ × සිලින්ඩරය', '3 கூம்புகள் சரியாக நிரப்பும்: கூம்பு = ⅓ × உருளை'))}</p>`; if (n < 3) setTimeout(pour, 1100); };
      setTimeout(pour, 600);
    }
    /* the net: faces swing flat */
    function unfold() {
      if (!curGeo) return; netOn = !netOn; ctx.clear(); const g = curGeo;
      const flat = new TH.MeshStandardMaterial({ color: brand, transparent: true, opacity: 0.6, side: TH.DoubleSide });
      const face = (w, h, x, z, rx = -PI / 2) => { const m = new TH.Mesh(new TH.PlaneGeometry(w, h), flat); m.rotation.x = rx; m.position.set(x, 0.01, z); root.add(m); edges(new TH.PlaneGeometry(w, h), m); return m; };
      if (g.kind === 'cyl') { face(2 * PI * g.r, g.h, 0, 0); [-1, 1].forEach(s => { const c = new TH.Mesh(new TH.CircleGeometry(g.r, 40), flat); c.rotation.x = -PI / 2; c.position.set(0, 0.01, s * (g.h / 2 + g.r)); root.add(c); }); info.innerHTML = `<p>${esc(__t('The curved surface opens into a rectangle 2πr long and h wide, plus two circles.', 'වක්‍ර පෘෂ්ඨය දිග 2πr සහ පළල h වූ සෘජුකෝණාස්‍රයක් ලෙස දිග හැරේ, සහ වෘත්ත දෙකක්.', 'வளைந்த மேற்பரப்பு 2πr நீளமும் h அகலமும் கொண்ட செவ்வகமாக விரிகிறது; இரண்டு வட்டங்களும்.'))}</p>`; }
      else if (g.kind === 'box') { face(g.a, g.b, 0, 0); face(g.a, g.h, 0, -(g.b + g.h) / 2); face(g.a, g.h, 0, (g.b + g.h) / 2); face(g.a, g.b, 0, g.b / 2 + g.h + g.b / 2); face(g.h, g.b, -(g.a + g.h) / 2, 0); face(g.h, g.b, (g.a + g.h) / 2, 0); }
      else if (g.kind === 'tri') { const s = Math.sqrt((g.b / 2) ** 2 + g.h ** 2); face(g.b, g.l, 0, 0); face(s, g.l, -(g.b + s) / 2, 0); face(s, g.l, (g.b + s) / 2, 0); [-1, 1].forEach(sg => { const sh = new TH.Shape(); sh.moveTo(-g.b / 2, 0); sh.lineTo(g.b / 2, 0); sh.lineTo(0, g.h); const m = new TH.Mesh(new TH.ShapeGeometry(sh), flat); m.rotation.x = -PI / 2 * sg; m.position.set(0, 0.01, sg * g.l / 2); if (sg < 0) m.rotation.x = PI / 2; root.add(m); }); }
      cam.position.set(0, 14, 0.01); controls.update();
    }
    const resize = () => { const w = stage.clientWidth, h = Math.max(240, Math.min(440, w * 0.72)); renderer.setSize(w, h, false); canvas.style.width = '100%'; canvas.style.height = h + 'px'; cam.aspect = w / h; cam.updateProjectionMatrix(); };
    const ro = new ResizeObserver(resize); ro.observe(stage); resize();
    /* keep the whole model in view: aim at its centre and step back to fit it */
    function fit() {
      const box = new TH.Box3().setFromObject(root); if (box.isEmpty()) return;
      const c = box.getCenter(new TH.Vector3()), sz = box.getSize(new TH.Vector3()).length();
      const dir = cam.position.clone().sub(controls.target).normalize();
      controls.target.copy(c); cam.position.copy(c.clone().add(dir.multiplyScalar(Math.max(4, sz * 1.25 / Math.tan(cam.fov * Math.PI / 360) * 0.55))));
      cam.near = 0.05; cam.far = sz * 20 + 50; cam.updateProjectionMatrix(); controls.update();
    }
    m.build(ctx); fit();
    let on = true; const t0 = performance.now();
    const frame = now => {
      if (!on) return;
      const t = (now - t0) / 1000;
      anims.forEach(f => f(t));
      if (fillOn) { fillT = Math.min(1, fillT + 0.006); fillFrame(fillT); if (fillT >= 1) fillOn = false; }
      controls.update(); renderer.render(scene, cam);
      const w = canvas.clientWidth, h = canvas.clientHeight;
      labels.forEach(l => { const p = l.p.clone().applyMatrix4(root.matrixWorld).project(cam); l.el.style.transform = `translate(${(p.x + 1) / 2 * w}px, ${(1 - p.y) / 2 * h}px)`; l.el.style.opacity = p.z < 1 ? 1 : 0; });
      requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
    const stop = () => { on = false; ro.disconnect(); renderer.dispose(); };
    live.push(stop);
    return { stop };
  }
  function stopAll() { live.forEach(f => f()); live = []; }

  function gallery(page, key) {
    if (key && M[key]) {
      page.innerHTML = `<div class="crumb"><a href="#3d">${esc(__t('3D models', '3D ආකෘති', '3D மாதிரிகள்'))}</a></div><h1 class="title">${esc(T(M[key].t))}</h1><div id="t3"></div>
        <p class="sub mt">${esc(__t('Drag to turn, pinch or scroll to zoom.', 'කරකවීමට අදින්න, විශාලනයට ඇඟිලි දෙකෙන් හෝ අනුචලනයෙන්.', 'சுழற்ற இழுக்கவும், பெரிதாக்க விரல்களால் கிள்ளவும் அல்லது உருட்டவும்.'))}</p>`;
      mount(document.getElementById('t3'), key);
      return;
    }
    const grp = k => Object.keys(M).filter(x => M[x].kind === k).map(x => `<a class="m3card" href="#3d/${x}"><span>${x === 'atom' ? '⚛️' : x.includes('cell') ? '🧫' : x === 'dna' ? '🧬' : x === 'molecule' || x === 'nacl' ? '🧪' : x === 'solenoid' ? '🧲' : '🔷'}</span><b>${esc(T(M[x].t))}</b></a>`).join('');
    page.innerHTML = `<h1 class="title">${esc(__t('3D models', '3D ආකෘති', '3D மாதிரிகள்'))}</h1><p class="sub">${esc(__t('Turn them, change their size and watch them fill. Seeing a solid from every side makes volume and surface area much easier.', 'ඒවා කරකවා, ප්‍රමාණය වෙනස් කර, පිරෙන අයුරු බලන්න. ඝන වස්තුවක් සෑම පැත්තකින්ම දැකීමෙන් පරිමාව සහ පෘෂ්ඨ වර්ගඵලය වඩා පහසු වේ.', 'அவற்றைச் சுழற்றி, அளவை மாற்றி, நிரம்புவதைப் பாருங்கள். திண்மத்தை எல்லாப் பக்கங்களிலிருந்தும் பார்ப்பது கனவளவையும் மேற்பரப்பையும் எளிதாக்கும்.'))}</p>
      <section class="card mt"><div class="h3">${esc(__t('Maths: solids and volume', 'ගණිතය: ඝන වස්තු සහ පරිමාව', 'கணிதம்: திண்மங்களும் கனவளவும்'))}</div><div class="m3grid">${grp('maths')}</div></section>
      <section class="card mt"><div class="h3">${esc(__t('Science', 'විද්‍යාව', 'விஞ்ஞானம்'))}</div><div class="m3grid">${grp('sci')}</div></section>`;
    document.title = `${__t('3D models', '3D ආකෘති', '3D மாதிரிகள்')} – EduLab OL`;
  }

  S.three = { mount, gallery, stopAll, mathsModel, M };
})();
