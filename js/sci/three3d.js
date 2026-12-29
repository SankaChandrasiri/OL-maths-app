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
  M.tank = solid(tri('Filling a tank (volume and time)', 'ටැංකියක් පිරවීම (පරිමාව සහ කාලය)', 'தொட்டியை நிரப்புதல் (கனவளவும் நேரமும்)'), c => c.param([['a', 'l', 1, 6, 4], ['b', 'w', 1, 6, 3], ['h', 'h', 1, 6, 2], ['q', tri('flow (units³/min)', 'ගලනය (ඒකක³/මිනි)', 'பாய்ச்சல் (அலகு³/நிமி)'), 1, 8, 4]], v => {
    c.clear(); c.box(v.a, v.h, v.b); const V = v.a * v.b * v.h;
    return { V: [`V = ${v.a} × ${v.b} × ${v.h}`, V], A: [T(tri(`time to fill = V ÷ rate = ${V} ÷ ${v.q} (minutes)`, `පිරවීමට කාලය = V ÷ ශීඝ්‍රතාව = ${V} ÷ ${v.q} (මිනිත්තු)`, `நிரப்பும் நேரம் = V ÷ வீதம் = ${V} ÷ ${v.q} (நிமிடம்)`)), V / v.q] };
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
    NH3: [['N', 0, 0, 0], ['H', 0.8, -0.33, -0.5], ['H', -0.83, -0.33, -0.44], ['H', 0.03, -0.33, 0.94]],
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


  /* ---------- human body systems (Grade 10 ch 8, Grade 11 ch 6) ---------- */
  M.heart = sci(tri('Human heart', 'මිනිස් හදවත', 'மனித இதயம்'), c => {
    const RA = c.blob(1.0, 0x5c6bc0, [-1.05, 1.0, 0], 1, 0.9, 0.9), RV = c.blob(1.25, 0x3949ab, [-0.75, -0.75, 0.15], 1, 1.15, 0.9);
    const LA = c.blob(1.0, 0xe57373, [1.05, 1.05, -0.2], 1, 0.9, 0.9), LV = c.blob(1.35, 0xd32f2f, [0.75, -0.85, 0], 1, 1.25, 0.95);
    [RA, RV, LA, LV].forEach((m, j) => c.pulse(m, j % 2 ? 0.07 : 0.05, 6.5));
    c.rod([0, -0.2, 0.6], [0, -2.6, 0.2], '#f5f5f5', 0.08);
    c.tube([[0.4, 0.6, 0.2], [0.5, 2.6, 0.2], [-0.3, 3.4, 0], [-1.2, 3.0, 0], [-1.6, 2.2, -0.3]], 0.38, 0xc62828);
    c.tube([[-0.4, 0.2, 0.6], [-0.2, 2.2, 0.8], [0.7, 2.7, 0.9], [1.9, 2.5, 0.7]], 0.32, 0x1e88e5);
    c.tube([[-1.4, 4.2, 0], [-1.4, 2.6, 0], [-1.2, 1.4, 0]], 0.3, 0x283593); c.tube([[-1.3, -3.2, 0], [-1.3, -1.4, 0], [-1.2, 0.5, 0]], 0.3, 0x283593);
    c.tube([[2.9, 1.6, -0.3], [1.9, 1.4, -0.3], [1.3, 1.2, -0.2]], 0.22, 0xef5350);
    c.mover([[-1.4, 4.0, 0], [-1.2, 1.0, 0.3], [-0.8, -0.8, 0.6], [-0.3, 2.2, 0.9], [1.9, 2.5, 0.7]], '#1565C0', 0.12, 0.18, 4);
    c.mover([[2.9, 1.6, -0.1], [1.1, 1.0, 0.3], [0.8, -1.0, 0.6], [0.5, 2.6, 0.5], [-0.3, 3.4, 0.3], [-1.6, 2.2, 0]], '#E53935', 0.12, 0.18, 4);
    c.label([-2.6, 1.6, 0.8], tri('right atrium', 'දකුණු කර්ණිකාව', 'வலது சோணையறை')); c.label([-2.2, -1.8, 1.1], tri('right ventricle', 'දකුණු කෝෂිකාව', 'வலது இதயவறை'));
    c.label([2.6, 0.6, 0.6], tri('left atrium', 'වම් කර්ණිකාව', 'இடது சோணையறை')); c.label([1.6, -2.4, 1.2], tri('left ventricle (thickest wall)', 'වම් කෝෂිකාව (ඝනම බිත්තිය)', 'இடது இதயவறை (தடித்த சுவர்)'));
    c.label([0.2, 3.9, 0], tri('aorta: to the body', 'මහා ධමනිය: දේහයට', 'பெருநாடி: உடலுக்கு')); c.label([2.4, 2.9, 0.8], tri('pulmonary artery: to the lungs', 'පුප්ඵුසීය ධමනිය: පෙණහලුවලට', 'நுரையீரல் நாடி: நுரையீரலுக்கு'));
    c.label([-2.2, 4.4, 0], tri('vena cava', 'මහා ශිරාව', 'பெருநாளம்')); c.label([3.2, 1.4, -0.3], tri('pulmonary vein', 'පුප්ඵුසීය ශිරාව', 'நுரையீரல் நாளம்'));
    return { info: T(tri('Blue: blood low in oxygen (right side). Red: blood rich in oxygen (left side). Blood passes the heart twice in one round: double circulation.', 'නිල්: ඔක්සිජන් අඩු රුධිරය (දකුණු පැත්ත). රතු: ඔක්සිජන් බහුල රුධිරය (වම් පැත්ත). එක් වටයකදී රුධිරය හදවත හරහා දෙවරක් යයි: ද්විත්ව සංසරණය.', 'நீலம்: ஒட்சிசன் குறைந்த குருதி (வலப்புறம்). சிவப்பு: ஒட்சிசன் நிறைந்த குருதி (இடப்புறம்). ஒரு சுற்றில் குருதி இதயத்தை இருமுறை கடக்கிறது: இரட்டைச் சுற்றோட்டம்.')) };
  });
  M.lungs = sci(tri('Lungs and breathing', 'පෙණහලු සහ ආශ්වාසය', 'நுரையீரலும் சுவாசித்தலும்'), c => {
    const L = c.blob(1.6, 0xf48fb1, [-1.7, -0.3, 0], 0.85, 1.35, 0.8, 0.45), R = c.blob(1.6, 0xf48fb1, [1.7, -0.3, 0], 0.9, 1.35, 0.8, 0.45);
    c.tube([[0, 4.2, 0], [0, 2.0, 0]], 0.28, 0xb0bec5);
    for (let k = 0; k < 6; k++) c.rod([-0.32, 3.8 - k * 0.32, 0], [0.32, 3.8 - k * 0.32, 0], '#eceff1', 0.06);
    [-1, 1].forEach(sg => {
      c.tube([[0, 2.0, 0], [sg * 0.9, 1.4, 0], [sg * 1.5, 0.8, 0]], 0.18, 0x90a4ae);
      [[0.4, 0.3], [-0.2, -0.6], [0.5, -1.2], [-0.4, -1.7]].forEach(([dx, dy], j) => {
        const e = [sg * (1.6 + dx + 0.6), dy - 0.2, (j % 2 ? 0.3 : -0.3)];
        c.tube([[sg * 1.5, 0.8, 0], [sg * (1.5 + dx * 0.5), (0.8 + dy) / 2, 0], e], 0.07, 0x78909c);
        for (let a = 0; a < 5; a++) c.ball('#EC407A', 0.13, [e[0] + Math.cos(a * 1.3) * 0.2, e[1] + Math.sin(a * 1.3) * 0.2, e[2] + 0.1]);
      });
    });
    const D = c.blob(3.4, 0xa1887f, [0, -2.8, 0], 1.1, 0.25, 0.75, 0.6);
    const y0 = D.position.y; c.anim(t => { const b = Math.sin(t * 1.6); const k = 1 + 0.07 * b; L.scale.set(0.85 * k, 1.35 * k, 0.8 * k); R.scale.set(0.9 * k, 1.35 * k, 0.8 * k); D.position.y = y0 - 0.35 * b; });
    c.mover([[0, 4.6, 0], [0, 2.0, 0], [-1.5, 0.8, 0], [-2.2, -0.4, 0.3]], '#29B6F6', 0.1, 0.25, 3);
    c.label([0, 3.2, 0.3], tri('trachea (windpipe), with rings of cartilage', 'ශ්වාසනාලය, කාටිලේජ වළලු සමඟ', 'வாதனாளி, கசியிழைய வளையங்களுடன்')); c.label([1.0, 1.5, 0.2], tri('bronchus', 'ශ්වසනිකාව', 'சுவாசப்பை')); c.label([-2.6, 0.0, 0.3], tri('bronchioles', 'ශ්වාසනිකා', 'சுவாசச் சிறுகுழாய்கள்'));
    c.label([2.6, -1.7, 0.4], tri('alveoli: gas exchange', 'වායු ගෝණිකා: වායු හුවමාරුව', 'சிற்றறைகள்: வாயுப் பரிமாற்றம்')); c.label([0, -2.8, 0.9], tri('diaphragm', 'මහාප්‍රාචීරය', 'பிரிமென்றகடு'));
    return { info: T(tri('Breathing in: the diaphragm moves down and the ribs move up and out, the chest gets bigger and air flows in. Breathing out is the reverse.', 'ආශ්වාසය: මහා ප්‍රාචීරය පහළට ද ඉළ ඇට ඉහළට සහ පිටතට ද යයි; පපුව විශාල වී වාතය ඇතුළට ගලයි. ප්‍රශ්වාසය ප්‍රතිවිරුද්ධයි.', 'உட்சுவாசம்: பிரிமென்றகடு கீழிறங்கி விலா எலும்புகள் மேலும் வெளியும் நகர, மார்பு பெரிதாகி வளி உள்ளே வருகிறது. வெளிச்சுவாசம் இதன் மறுதலை.')) };
  });
  M.digestive = sci(tri('Digestive system', 'ආහාර ජීර්ණ පද්ධතිය', 'சமிபாட்டுத் தொகுதி'), c => {
    const path = [[0, 5.2, 0], [0, 3.0, 0], [0.2, 1.6, 0]];
    c.tube(path, 0.2, 0xef9a9a);
    const st = c.blob(1.0, 0xe57373, [0.9, 1.0, 0], 1.5, 0.9, 0.8, 0.8); st.rotation.z = -0.4;
    const liv = c.blob(1.2, 0x8d4b3b, [-1.3, 1.5, 0.2], 1.6, 0.75, 0.8, 0.85); liv.rotation.z = 0.3;
    c.blob(0.35, 0x66bb6a, [-1.0, 0.8, 0.8], 1, 1.3, 1, 0.9);
    c.blob(0.5, 0xffcc80, [0.6, 0.15, -0.4], 2.2, 0.5, 0.6, 0.9);
    const si = []; for (let k = 0; k <= 40; k++) { const a = k * 0.62, r = 0.6 + 0.5 * ((k % 8) / 8); si.push([Math.cos(a) * r, -0.9 - k * 0.055, Math.sin(a) * r * 0.7 + 0.3]); }
    c.tube([[1.9, 0.7, 0], [1.6, 0.0, 0.2], ...si], 0.16, 0xf8bbd0);
    const li = [[-0.6, -3.2, 0.3], [-1.9, -3.0, 0], [-2.1, -1.5, 0], [-2.0, 0.1, 0], [-0.5, 0.0, -0.4], [1.8, 0.0, -0.4], [2.1, -1.6, 0], [1.7, -3.3, 0], [0.4, -3.8, 0], [0.2, -4.6, 0]];
    c.tube(li, 0.3, 0xbcaaa4, 0.85);
    c.mover([...path, [1.4, 1.1, 0.4], [1.9, 0.7, 0], [1.6, 0.0, 0.2], ...si.filter((p, j) => j % 4 === 0), ...li], '#FFB300', 0.15, 0.04, 2);
    c.label([0, 3.6, 0.3], tri('oesophagus: peristalsis', 'ආහාර මාර්ගය: ක්‍රමාකුංචනය', 'களம்: குடற்சுற்றசைவு')); c.label([1.6, 1.4, 0.6], tri('stomach: acid and pepsin (protein)', 'ආමාශය: අම්ලය සහ පෙප්සින් (ප්‍රෝටීන)', 'இரைப்பை: அமிலமும் பெப்சினும் (புரதம்)'));
    c.label([-1.8, 2.1, 0.6], tri('liver: makes bile', 'අක්මාව: පිත නිපදවයි', 'ஈரல்: பித்தம் சுரக்கிறது')); c.label([-1.0, 0.8, 1.1], tri('gall bladder', 'පිත්තාශය', 'பித்தப்பை'));
    c.label([1.3, 0.15, -0.6], tri('pancreas: enzymes', 'අග්න්‍යාශය: එන්සයිම', 'சதையி: நொதியங்கள்')); c.label([0.3, -1.9, 1.0], tri('small intestine: digestion ends, food absorbed by villi', 'කුඩා අන්ත්‍රය: ජීර්ණය අවසන්, අංකුර මගින් අවශෝෂණය', 'சிறுகுடல்: சமிபாடு முடிந்து சடைமுளைகளால் அகத்துறிஞ்சல்'));
    c.label([-2.3, -1.5, 0.3], tri('large intestine: water absorbed', 'මහා අන්ත්‍රය: ජලය අවශෝෂණය', 'பெருங்குடல்: நீர் அகத்துறிஞ்சப்படுகிறது'));
    return { info: T(tri('Follow the yellow food: mouth → oesophagus → stomach → small intestine → large intestine → rectum.', 'කහ ආහාරය අනුගමනය කරන්න: මුඛය → ආහාර මාර්ගය → ආමාශය → කුඩා අන්ත්‍රය → මහා අන්ත්‍රය → ගුද මාර්ගය.', 'மஞ்சள் உணவைப் பின்தொடர்க: வாய் → களம் → இரைப்பை → சிறுகுடல் → பெருங்குடல் → நேர்குடல்.')) };
  });
  M.urinary = sci(tri('Kidneys and urinary system', 'වකුගඩු සහ මූත්‍ර පද්ධතිය', 'சிறுநீரகங்களும் சிறுநீர்த் தொகுதியும்'), c => {
    [-1, 1].forEach(sg => {
      const k = c.blob(0.9, 0x8e3b46, [sg * 1.7, 1.6, 0], 0.75, 1.3, 0.6, 0.95); k.rotation.z = sg * 0.2;
      c.tube([[sg * 1.4, 1.0, 0.2], [sg * 1.1, -0.5, 0.3], [sg * 0.5, -2.2, 0.3]], 0.09, 0xfdd835);
      c.tube([[sg * 0.25, 3.8, -0.4], [sg * 0.3, 1.8, -0.4], [sg * 1.2, 1.7, -0.2]], 0.12, 0xd32f2f);
      c.tube([[sg * 1.2, 1.4, -0.1], [sg * 0.5, 1.4, -0.6], [sg * 0.55, -1.0, -0.6]], 0.12, 0x3949ab);
      c.mover([[sg * 1.4, 1.0, 0.2], [sg * 1.1, -0.5, 0.3], [sg * 0.5, -2.2, 0.3]], '#FBC02D', 0.07, 0.3, 3);
    });
    c.rod([0.25, 4.2, -0.4], [0.25, -1.2, -0.4], '#d32f2f', 0.16); c.rod([-0.25, 4.2, -0.6], [-0.25, -1.2, -0.6], '#3949ab', 0.17);
    const b = c.blob(0.8, 0xfff176, [0, -2.7, 0.3], 1.1, 0.85, 0.9, 0.7); c.pulse(b, 0.06, 1.2); c.tube([[0, -3.4, 0.3], [0, -4.4, 0.3]], 0.09, 0xfdd835);
    c.label([-1.9, 2.8, 0], tri('kidney: filters the blood', 'වකුගඩුව: රුධිරය පෙරයි', 'சிறுநீரகம்: குருதியை வடிக்கிறது')); c.label([0.4, 3.6, -0.3], tri('renal artery (in)', 'වෘක්ක ධමනිය (ඇතුළට)', 'சிறுநீரக நாடி (உள்ளே)'));
    c.label([-0.7, 0.6, -0.6], tri('renal vein (out)', 'වෘක්ක ශිරාව (පිටතට)', 'சிறுநீரக நாளம் (வெளியே)')); c.label([1.1, -0.6, 0.4], tri('ureter', 'මුත්‍රවාහිනිය', 'சிறுநீர்க்கான்'));
    c.label([0.9, -2.7, 0.6], tri('urinary bladder', 'මුත්‍රාශය', 'சிறுநீர்ப்பை')); c.label([0, -4.3, 0.4], tri('urethra', 'මුත්‍ර මාර්ගය', 'சிறுநீர்வழி'));
    return { info: T(tri('Each kidney has about a million nephrons. Open the nephron model to see how urine is made.', 'සෑම වකුගඩුවකම වෘක්කාණු මිලියනයක් පමණ ඇත. මුත්‍රා සෑදෙන ආකාරය බැලීමට වෘක්කාණු ආකෘතිය විවෘත කරන්න.', 'ஒவ்வொரு சிறுநீரகத்திலும் சுமார் ஒரு மில்லியன் சிறுநீரகத்திகள் உள்ளன. சிறுநீர் உருவாவதைக் காண சிறுநீரகத்தி மாதிரியைத் திறக்கவும்.')) };
  });
  M.nephron = sci(tri('Nephron', 'වෘක්කාණුව', 'சிறுநீரகத்தி'), c => {
    const cap = c.blob(0.9, 0xffcdd2, [-2.6, 2.2, 0], 1, 1, 1, 0.35);
    for (let k = 0; k < 26; k++) { const a = k * 0.9, r = 0.45; c.ball('#C62828', 0.12, [-2.6 + Math.cos(a) * r * Math.sin(k), 2.2 + Math.sin(a) * r, Math.cos(k * 1.7) * r]); }
    c.tube([[-4.2, 2.6, 0], [-3.2, 2.4, 0], [-2.6, 2.2, 0]], 0.1, 0xc62828); c.tube([[-2.6, 2.2, 0], [-3.0, 3.2, 0], [-4.0, 3.6, 0]], 0.08, 0xd84315);
    const pct = [[-1.8, 2.0, 0], [-1.2, 2.6, 0.3], [-0.6, 1.9, -0.3], [0, 2.6, 0.3], [0.5, 2.0, -0.2], [0.9, 1.2, 0]];
    const loop = [[0.9, 1.2, 0], [0.9, -2.6, 0], [1.3, -3.2, 0], [1.7, -2.6, 0], [1.7, 1.0, 0]];
    const dct = [[1.7, 1.0, 0], [2.2, 1.7, 0.3], [2.7, 1.1, -0.3], [3.1, 1.7, 0.2], [3.5, 1.4, 0]];
    c.tube(pct, 0.16, 0xffb74d); c.tube(loop, 0.13, 0x4fc3f7); c.tube(dct, 0.15, 0xaed581); c.tube([[3.5, 3.4, 0], [3.5, 1.4, 0], [3.5, -3.8, 0]], 0.22, 0xfff176);
    c.mover([[-2.6, 2.2, 0], ...pct, ...loop.slice(1), ...dct.slice(1), [3.5, -3.8, 0]], '#F9A825', 0.1, 0.07, 3);
    c.label([-2.6, 3.3, 0.3], tri("glomerulus in Bowman's capsule: filtration", 'බෝමන් ප්‍රාවරයේ ගුච්ඡිකාව: පෙරීම', 'பௌமனின் உறையில் கலன் கோளம்: வடித்தல்'));
    c.label([0, 2.8, 0.4], tri('proximal tubule: useful substances reabsorbed', 'ආසන්න නාලිකාව: ප්‍රයෝජනවත් ද්‍රව්‍ය ප්‍රති අවශෝෂණය', 'அண்மை சிறுகுழாய்: பயனுள்ளவை மீள அகத்துறிஞ்சல்'));
    c.label([1.3, -3.4, 0.3], tri('loop of Henle: water saved', 'හෙන්ලේ පුඩුව: ජලය රැක ගනී', 'ஹென்லியின் தடம்: நீர் சேமிப்பு')); c.label([2.8, 2.0, 0.4], tri('distal tubule', 'දූරස්ථ නාලිකාව', 'சேய்மை சிறுகுழாய்'));
    c.label([3.6, -3.2, 0.3], tri('collecting duct: urine', 'එකතු කරන නාලය: මුත්‍රා', 'சேகரிப்புக் கான்: சிறுநீர்'));
    return { info: T(tri('Filtration → selective reabsorption → secretion. What is left in the collecting duct is urine.', 'පෙරීම → වරණීය ප්‍රති අවශෝෂණය → ස්‍රාවය. එකතු කරන නාලයේ ඉතිරි වන්නේ මුත්‍රා ය.', 'வடித்தல் → தேர்ந்து மீள அகத்துறிஞ்சல் → சுரத்தல். சேகரிப்புக் கானில் எஞ்சுவது சிறுநீர்.')) };
  });
  M.eye = sci(tri('Human eye', 'මිනිස් ඇස', 'மனிதக் கண்'), c => {
    c.blob(2.2, 0xfafafa, [0, 0, 0], 1, 1, 1, 0.25);
    const ret = c.add(new c.TH.Mesh(new c.TH.SphereGeometry(2.05, 40, 24, 0, 2 * PI, 0, PI * 0.62), new c.TH.MeshStandardMaterial({ color: 0xe57373, side: c.TH.DoubleSide, transparent: true, opacity: 0.5 }))); ret.rotation.z = PI / 2;
    c.blob(1.0, 0xb3e5fc, [-1.85, 0, 0], 0.45, 1, 1, 0.45);
    const lens = c.blob(0.85, 0xfff9c4, [-1.2, 0, 0], 0.42, 1, 1, 0.8);
    const iris = c.add(new c.TH.Mesh(new c.TH.TorusGeometry(0.75, 0.28, 12, 40), new c.TH.MeshStandardMaterial({ color: 0x6d4c41 }))); iris.rotation.y = PI / 2; iris.position.x = -1.55;
    c.tube([[2.0, 0, 0], [3.0, 0.2, 0], [4.0, 0.6, 0]], 0.3, 0xffe082); c.ball('#FFCA28', 0.2, [2.12, 0, 0]);
    [-0.6, 0, 0.6].forEach(y => c.line([[-3.8, y * 1.6, 0], [-1.25, y, 0], [2.05, 0, 0]], '#FFA000'));
    c.anim(t => { const k = 0.42 + 0.12 * (0.5 + 0.5 * Math.sin(t * 0.8)); lens.scale.x = k; });
    c.label([-2.3, 1.0, 0], tri('cornea', 'ස්වච්ඡ පටලය', 'விழிவெண்படலம்')); c.label([-1.6, 1.2, 0.2], tri('iris and pupil', 'තාරාමණ්ඩලය සහ කනීනිකාව', 'கதிராளியும் கண்மணியும்'));
    c.label([-1.2, -0.95, 0.2], tri('lens: changes shape to focus', 'කාචය: නාභිගත කිරීමට හැඩය වෙනස් කරයි', 'வில்லை: குவிக்க வடிவம் மாற்றுகிறது')); c.label([1.6, 1.4, 0.3], tri('retina: image forms here', 'දෘෂ්ටි විතානය: ප්‍රතිබිම්බය මෙහි සෑදේ', 'விழித்திரை: விம்பம் இங்கு தோன்றுகிறது'));
    c.label([2.12, 0, 0.3], tri('yellow spot', 'පීත බින්දුව', 'மஞ்சட்புள்ளி')); c.label([3.6, 0.5, 0.2], tri('optic nerve: to the brain', 'දෘෂ්ටි ස්නායුව: මොළයට', 'பார்வை நரம்பு: மூளைக்கு'));
    return { info: T(tri('Light is bent by the cornea and lens and focused on the retina. The image is upside down; the brain turns it the right way up.', 'ස්වච්ඡ පටලය හා කාචය මගින් ආලෝකය වර්තනය කර දෘෂ්ටි විතානය මත නාභිගත කරයි. ප්‍රතිබිම්බය උඩු යටිකුරු ය; මොළය එය නිවැරදි කරයි.', 'விழிவெண்படலமும் வில்லையும் ஒளியை முறித்து விழித்திரையில் குவிக்கின்றன. விம்பம் தலைகீழானது; மூளை அதைச் சரியாக்குகிறது.')) };
  });
  M.neuron = sci(tri('Neuron (nerve cell)', 'නියුරෝනය (ස්නායු සෛලය)', 'நியூரன் (நரம்புக் கலம்)'), c => {
    c.blob(0.9, 0xce93d8, [-4, 0, 0], 1, 0.9, 0.9, 0.85); c.ball('#6A1B9A', 0.35, [-4, 0, 0.3]);
    for (let k = 0; k < 7; k++) { const a = PI * 0.45 + k * PI * 1.1 / 6, e = [-4 + Math.cos(a) * 2.2, Math.sin(a) * 2.2, (k % 2 ? 0.4 : -0.4)]; c.tube([[-4 + Math.cos(a) * 0.8, Math.sin(a) * 0.8, 0], [-4 + Math.cos(a) * 1.5, Math.sin(a) * 1.5, 0], e], 0.07, 0xba68c8); c.tube([e, [e[0] + Math.cos(a + 0.5) * 0.6, e[1] + Math.sin(a + 0.5) * 0.6, e[2]]], 0.04, 0xba68c8); c.tube([e, [e[0] + Math.cos(a - 0.5) * 0.6, e[1] + Math.sin(a - 0.5) * 0.6, e[2]]], 0.04, 0xba68c8); }
    c.tube([[-3.1, 0, 0], [4.2, 0, 0]], 0.1, 0xab47bc);
    for (let k = 0; k < 6; k++) { const m = c.add(new c.TH.Mesh(new c.TH.CylinderGeometry(0.28, 0.28, 0.95, 20), new c.TH.MeshStandardMaterial({ color: 0xfff8e1, roughness: 0.4 }))); m.rotation.z = PI / 2; m.position.x = -2.4 + k * 1.15; }
    for (let k = 0; k < 4; k++) { const a = -0.6 + k * 0.4, e = [5.2, Math.sin(a) * 1.2, Math.cos(k) * 0.3]; c.tube([[4.2, 0, 0], e], 0.05, 0xab47bc); c.ball('#8E24AA', 0.16, e); }
    c.mover([[-3.1, 0, 0], [4.2, 0, 0], [5.2, 0, 0]], '#FFEB3B', 0.16, 0.35, 2);
    c.label([-4, 1.1, 0], tri('cell body with nucleus', 'න්‍යෂ්ටිය සහිත සෛල දේහය', 'கருவுடன் கலவுடல்')); c.label([-5.6, 1.4, 0], tri('dendrites: receive signals', 'ද්‍රැමාකෘතික: සංඥා ලබා ගනී', 'கிளைமுளைகள்: சைகைகளைப் பெறுகின்றன'));
    c.label([0, 0.5, 0], tri('axon with myelin sheath', 'මයලින් කොපුව සහිත අක්ෂය', 'மயலின் உறையுடன் நரம்புமுளை')); c.label([5.2, 1.0, 0], tri('axon endings: pass the signal on', 'අක්ෂ අග්‍ර: සංඥාව ඉදිරියට යවයි', 'நரம்புமுளை முனைகள்: சைகையைக் கடத்துகின்றன'));
    return { info: T(tri('The yellow pulse is a nerve impulse. It travels one way: dendrites → cell body → axon → the next neuron or a muscle.', 'කහ ස්පන්දනය ස්නායු ආවේගයකි. එය එක් දිශාවකට යයි: ද්‍රැමාකෘතික → සෛල දේහය → අක්ෂය → ඊළඟ නියුරෝනය හෝ පේශියක්.', 'மஞ்சள் துடிப்பு ஒரு நரம்புக் கணத்தாக்கம். அது ஒரே திசையில் செல்கிறது: கிளைமுளைகள் → கலவுடல் → நரம்புமுளை → அடுத்த நியூரன் அல்லது தசை.')) };
  });
  M.flower = sci(tri('Parts of a flower', 'පුෂ්පයක කොටස්', 'பூவின் பகுதிகள்'), c => {
    c.rod([0, -4, 0], [0, 0, 0], '#558B2F', 0.15); c.blob(0.6, 0x7cb342, [0, 0.1, 0], 1, 0.5, 1, 0.95);
    for (let k = 0; k < 5; k++) { const a = k / 5 * 2 * PI; const p = c.blob(0.9, 0xf06292, [Math.cos(a) * 1.3, 0.6, Math.sin(a) * 1.3], 1.4, 0.18, 0.75, 0.7); p.rotation.y = -a; p.rotation.z = 0.35; }
    for (let k = 0; k < 5; k++) { const a = (k + 0.5) / 5 * 2 * PI; const p = c.blob(0.6, 0x689f38, [Math.cos(a) * 0.9, 0.2, Math.sin(a) * 0.9], 1.3, 0.15, 0.6, 0.9); p.rotation.y = -a; p.rotation.z = 0.6; }
    c.blob(0.4, 0x9ccc65, [0, 0.7, 0], 1, 1.1, 1, 0.95); c.rod([0, 1.1, 0], [0, 2.4, 0], '#AED581', 0.08); c.ball('#C5E1A5', 0.22, [0, 2.5, 0]);
    for (let k = 0; k < 6; k++) { const a = k / 6 * 2 * PI, e = [Math.cos(a) * 0.65, 1.9, Math.sin(a) * 0.65]; c.rod([Math.cos(a) * 0.3, 0.6, Math.sin(a) * 0.3], e, '#FFF59D', 0.04); c.blob(0.14, 0xffb300, e, 1, 1.6, 1, 1); }
    for (let k = 0; k < 3; k++) c.ball('#2E7D32', 0.12, [0.12 * Math.cos(k * 2), 0.65, 0.12 * Math.sin(k * 2)]);
    c.mover([[2.5, 3.5, 0.6], [1.0, 3.0, 0.2], [0, 2.6, 0]], '#FFD54F', 0.06, 0.2, 4);
    c.label([0, 2.8, 0], tri('stigma: catches pollen', 'කලංකය: පරාග ලබා ගනී', 'சூலகமுடி: மகரந்தத்தைப் பிடிக்கிறது')); c.label([0.3, 1.7, 0.2], tri('style', 'කීලය', 'சூலகத்தண்டு'));
    c.label([0, 0.7, 0.6], tri('ovary with ovules', 'ඩිම්බ සහිත ඩිම්බකෝෂය', 'சூல்வித்துகளுடன் சூலகம்')); c.label([0.65, 2.1, 0.6], tri('anther (makes pollen) on a filament', 'සූත්‍රිකාව මත පරාගකෝෂය (පරාග සාදයි)', 'இழையில் மகரந்தக்கூடு (மகரந்தம் உருவாக்கும்)'));
    c.label([1.8, 0.8, 0.8], tri('petal', 'පෙත්ත', 'அல்லி')); c.label([1.0, -0.2, -1.0], tri('sepal', 'බාහිර දලය', 'புல்லி'));
    return { info: T(tri('Pollination: pollen moves from an anther to a stigma. Fertilisation: the ovule becomes a seed and the ovary becomes a fruit.', 'පරාගණය: පරාග පරාගකෝෂයේ සිට කලංකයට යයි. සංසේචනය: ඩිම්බය බීජයක් ද ඩිම්බකෝෂය ඵලයක් ද වේ.', 'மகரந்தச் சேர்க்கை: மகரந்தம் மகரந்தக்கூட்டிலிருந்து சூலகமுடிக்குச் செல்கிறது. கருக்கட்டல்: சூல்வித்து வித்தாகவும் சூலகம் பழமாகவும் மாறுகிறது.')) };
  });

  /* which 3D model a maths section opens */
  const MATHS = { '10:u29-1': 'cylinder', '10:u29-2': 'prism', '10:u29-3': 'cylinder', '10:u29-4': 'prism', '11:u4-1': 'pyramid', '11:u4-2': 'cone', '11:u4-3': 'sphere', '11:u5-1': 'pyramid', '11:u5-2': 'cone', '11:u5-3': 'sphere', '11:u5-4': 'composite', '10:u22-4': 'tank' };
  const mathsModel = (g, id) => MATHS[`${g}:${id}`] || null;

  /* ---------- the viewer ---------- */
  async function mount(host, key, opt = {}) {
    const m = M[key]; if (!m) { host.textContent = key; return; }
    host.classList.add('three-host');
    host.innerHTML = `<div class="t3-stage"><canvas></canvas><div class="t3-labels"></div><button type="button" class="t3-labbtn" aria-pressed="false"></button><p class="t3-msg">${esc(__t('Loading 3D…', '3D පූරණය වෙමින්…', '3D ஏற்றப்படுகிறது…'))}</p></div><div class="t3-info"></div><div class="t3-ctrl"></div>`;
    let TH;
    try { TH = await lib(); } catch (e) { host.querySelector('.t3-msg').textContent = __t('3D could not start on this device.', 'මෙම උපාංගයේ 3D ආරම්භ කළ නොහැකි විය.', 'இச்சாதனத்தில் 3D தொடங்க முடியவில்லை.'); return; }
    const stage = host.querySelector('.t3-stage'), canvas = stage.querySelector('canvas'), labelsEl = stage.querySelector('.t3-labels'), info = host.querySelector('.t3-info'), ctrl = host.querySelector('.t3-ctrl');
    /* names on the model: one button hides or shows them all; tapping a single name hides just that one */
    const labBtn = stage.querySelector('.t3-labbtn');
    const namesOn = () => localStorage.getItem('ol-3dnames') !== '0';
    const paintLab = () => {
      const on = namesOn(); stage.classList.toggle('nolab', !on); labBtn.setAttribute('aria-pressed', String(!on));
      labBtn.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h10M4 17h7"/>${on ? '' : '<path d="M3 3l18 18"/>'}</svg><span>${esc(on ? __t('Hide names', 'නම් සඟවන්න', 'பெயர்களை மறை') : __t('Show names', 'නම් පෙන්වන්න', 'பெயர்களைக் காட்டு'))}</span>`;
    };
    labBtn.onclick = e => { e.stopPropagation(); localStorage.setItem('ol-3dnames', namesOn() ? '0' : '1'); labelsEl.querySelectorAll('.t3-lab.off').forEach(x => x.classList.remove('off')); paintLab(); };
    labelsEl.addEventListener('click', e => { const l = e.target.closest('.t3-lab'); if (l && stage.classList.contains('gaming')) { if (game) game(labels.findIndex(x => x.el === l), l); return; } if (l) { l.classList.add('off'); if (!labelsEl.querySelector('.t3-lab:not(.off)')) { localStorage.setItem('ol-3dnames', '0'); labelsEl.querySelectorAll('.t3-lab.off').forEach(x => x.classList.remove('off')); paintLab(); } } });
    paintLab();
    /* pointer lines: each name sits outside the model with an arrow to the part it names */
    const lines = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); lines.setAttribute('class', 't3-lines'); lines.setAttribute('aria-hidden', 'true');
    lines.innerHTML = '<defs><marker id="t3ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="context-stroke"/></marker></defs>';
    labelsEl.prepend(lines);
    let ptrOn = localStorage.getItem('ol-3dptr') !== '0';
    const tier = S.three.tier();
    try { renderer = new TH.WebGLRenderer({ canvas, antialias: tier > 0, alpha: true, powerPreference: 'low-power' }); } catch (e) { stage.querySelector('.t3-msg').textContent = __t('3D needs WebGL, which this browser has turned off.', '3D සඳහා WebGL අවශ්‍යයි, එය මෙම බ්‍රව්සරයේ අක්‍රියයි.', '3D க்கு WebGL தேவை; இந்த உலாவியில் அது முடக்கப்பட்டுள்ளது.'); return; }
    stage.querySelector('.t3-msg').remove();
    renderer.debug.checkShaderErrors = false;   /* asking for errors makes the phone wait for every shader */
    let pr = Math.min(tier ? 2 : 1.25, window.devicePixelRatio || 1); renderer.setPixelRatio(pr);
    const scene = new TH.Scene(), cam = new TH.PerspectiveCamera(40, 1, 0.1, 200);
    cam.position.set(...(m.view ? m.view.map(x => x * 10) : [7, 6, 9]));
    const controls = new TH.OrbitControls(cam, canvas); controls.enableDamping = true; controls.autoRotate = false; controls.autoRotateSpeed = 1.2;   /* the model stays still until the student turns it */
    /* realistic look: filmic tone mapping, studio reflections, a key light with soft shadows and a rim light */
    renderer.toneMapping = TH.ACESFilmicToneMapping; renderer.toneMappingExposure = m.glow || (m.view ? 0.66 : 0.95);
    if (TH.SRGBColorSpace) renderer.outputColorSpace = TH.SRGBColorSpace;
    renderer.shadowMap.enabled = tier > 0; renderer.shadowMap.type = TH.PCFSoftShadowMap;
    try { const pm = new TH.PMREMGenerator(renderer); scene.environment = pm.fromScene(new TH.RoomEnvironment(), 0.04).texture; pm.dispose(); } catch (e) { /* no reflections */ }
    scene.add(new TH.HemisphereLight(0xffffff, 0x3a4652, 0.55));
    const dl = new TH.DirectionalLight(0xfff4e6, 2.4); dl.position.set(5, 10, 7); dl.castShadow = true; dl.shadow.mapSize.set(1024, 1024); dl.shadow.bias = -0.0004; dl.shadow.normalBias = 0.02; dl.shadow.radius = 4; scene.add(dl); scene.add(dl.target);
    const rim = new TH.DirectionalLight(0xcfe3ff, 0.9); rim.position.set(-6, 4, -8); scene.add(rim);
    const ground = new TH.Mesh(new TH.CircleGeometry(1, 64), new TH.ShadowMaterial({ opacity: 0.22 })); ground.rotation.x = -PI / 2; ground.receiveShadow = true; scene.add(ground);
    const root = new TH.Group(); scene.add(root);
    const brand = new TH.Color(css('--brand') || '#0F5E6B');
    const matSolid = () => new TH.MeshStandardMaterial({ color: brand, transparent: true, opacity: 0.45, roughness: 0.5, side: TH.DoubleSide, depthWrite: false });
    const edges = (geo, mesh) => { const e = new TH.LineSegments(new TH.EdgesGeometry(geo, 25), new TH.LineBasicMaterial({ color: 0x1b2a33, transparent: true, opacity: 0.7 })); mesh.add(e); };
    /* fine surface grain for living tissue (made once, no image files) */
    const grain = (() => { const n = 256, cv = document.createElement('canvas'); cv.width = cv.height = n; const g = cv.getContext('2d'), im = g.createImageData(n, n), v = new Float32Array(n * n);
      for (const [sc, amp] of [[32, 0.5], [16, 0.3], [6, 0.2]]) { const m = Math.ceil(n / sc) + 1, r = Array.from({ length: m * m }, () => Math.random());
        for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const gx = x / sc, gy = y / sc, ix = Math.floor(gx), iy = Math.floor(gy), fx = gx - ix, fy = gy - iy, sx = fx * fx * (3 - 2 * fx), sy = fy * fy * (3 - 2 * fy), at = (a, b) => r[((b % (m - 1)) * m) + (a % (m - 1))];
          v[y * n + x] += amp * ((at(ix, iy) * (1 - sx) + at(ix + 1, iy) * sx) * (1 - sy) + (at(ix, iy + 1) * (1 - sx) + at(ix + 1, iy + 1) * sx) * sy); } }
      for (let k = 0; k < n * n; k++) { const c = Math.round(v[k] * 255); im.data[k * 4] = im.data[k * 4 + 1] = im.data[k * 4 + 2] = c; im.data[k * 4 + 3] = 255; }
      g.putImageData(im, 0, 0); const t = new TH.CanvasTexture(cv); t.wrapS = t.wrapT = TH.RepeatWrapping; t.repeat.set(3, 3); return t; })();
    /* turn every plain material into a physically based one: glass-like solids for maths, moist tissue or glossy model-kit parts for science */
    const realize = () => root.traverse(o => {
      if (!o.isMesh || !o.material || o.material.userData.rl || !o.material.isMeshStandardMaterial) return;
      const a = o.material, look = o.userData.look || (m.kind === 'maths' ? 'glass' : 'tissue');
      if (!tier) { a.userData.rl = 1; if (look !== 'glass') a.roughness = Math.min(a.roughness, 0.45); return; }   /* weak phones keep the light material */
      const p = new TH.MeshPhysicalMaterial({ color: a.color, transparent: a.transparent, opacity: a.opacity, side: a.side, depthWrite: a.depthWrite, envMapIntensity: 1 });
      if (look === 'glass') Object.assign(p, { roughness: 0.12, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.08, envMapIntensity: 1.3 });
      else if (look === 'gloss') Object.assign(p, { roughness: 0.28, metalness: 0, clearcoat: 0.8, clearcoatRoughness: 0.15 });
      else Object.assign(p, { roughness: 0.48, metalness: 0, clearcoat: 0.35, clearcoatRoughness: 0.35, sheen: 0.3, sheenRoughness: 0.6, sheenColor: a.color.clone().lerp(new TH.Color(0xffffff), 0.3), bumpMap: grain, bumpScale: 1.2 });
      p.userData.rl = 1; o.material = p; a.dispose();
      const solid = !p.transparent || p.opacity >= 0.6 || look === 'glass'; o.castShadow = solid; o.receiveShadow = true;
    });
    let last = null, defsNow = [], valsNow = {}, game = null, trailOn = false;
    let anims = [], labels = [], fillMesh = null, fillT = 0, fillOn = false, netOn = false, curGeo = null;
    const add = (mesh, y0 = 0) => { root.add(mesh); return mesh; };
    const ctx = {
      TH, add, anim(f) { anims.push(f); },
      clear() { root.clear(); anims = []; labels.forEach(l => { l.el.remove(); l.ln && l.ln.remove(); }); labels = []; stage.classList.remove('haslab'); fillMesh = null; },
      box(a, h, b) { const g = new TH.BoxGeometry(a, h, b); const m = add(new TH.Mesh(g, matSolid())); m.position.y = h / 2; edges(g, m); curGeo = { kind: 'box', a, h, b }; ctx._h = h; },
      cyl(r, h, y0 = 0) { const g = new TH.CylinderGeometry(r, r, h, 48); const m = add(new TH.Mesh(g, matSolid())); m.position.y = y0 + h / 2; edges(g, m); curGeo = curGeo && y0 ? curGeo : { kind: 'cyl', r, h }; ctx._h = y0 + h; },
      cone(r, h, y0 = 0) { const g = new TH.ConeGeometry(r, h, 48); const m = add(new TH.Mesh(g, matSolid())); m.position.y = y0 + h / 2; edges(g, m); if (!y0) curGeo = { kind: 'cone', r, h }; ctx._h = y0 + h; },
      pyr(a, h) { const g = new TH.ConeGeometry(a / Math.SQRT2, h, 4); const m = add(new TH.Mesh(g, matSolid())); m.rotation.y = PI / 4; m.position.y = h / 2; edges(g, m); curGeo = { kind: 'pyr', a, h }; ctx._h = h; },
      sphere(r, half) { const g = new TH.SphereGeometry(r, 48, 32, 0, 2 * PI, 0, half ? PI / 2 : PI); const m = add(new TH.Mesh(g, matSolid())); m.position.y = half ? 0 : r; edges(new TH.SphereGeometry(r, 12, 8, 0, 2 * PI, 0, half ? PI / 2 : PI), m); curGeo = { kind: 'sph', r, half }; ctx._h = half ? r : 2 * r; },
      triPrism(b, h, l) { const sh = new TH.Shape(); sh.moveTo(-b / 2, 0); sh.lineTo(b / 2, 0); sh.lineTo(0, h); sh.lineTo(-b / 2, 0); const g = new TH.ExtrudeGeometry(sh, { depth: l, bevelEnabled: false }); g.translate(0, 0, -l / 2); const m = add(new TH.Mesh(g, matSolid())); edges(g, m); curGeo = { kind: 'tri', b, h, l }; ctx._h = h; },
      ball(c, r, p) { const m = add(new TH.Mesh(new TH.SphereGeometry(r, 32, 22), new TH.MeshStandardMaterial({ color: c, roughness: 0.4 }))); m.userData.look = 'gloss'; m.position.set(...p); return m; },
      rod(a, b, c, r = 0.06) { const A = new TH.Vector3(...a), B = new TH.Vector3(...b), d = B.clone().sub(A); const m = add(new TH.Mesh(new TH.CylinderGeometry(r, r, d.length(), 20), new TH.MeshStandardMaterial({ color: c }))); m.userData.look = 'gloss'; m.position.copy(A.clone().add(B).multiplyScalar(0.5)); m.quaternion.setFromUnitVectors(new TH.Vector3(0, 1, 0), d.normalize()); return m; },
      line(pts, c) { const g = new TH.BufferGeometry().setFromPoints(pts.map(p => new TH.Vector3(...p))); add(new TH.Line(g, new TH.LineBasicMaterial({ color: c }))); },
      ring(R, tilt) { const m = add(new TH.Mesh(new TH.TorusGeometry(R, 0.015, 8, 96), new TH.MeshBasicMaterial({ color: 0x90a4ae }))); m.rotation.x = PI / 2 + tilt * 0.3; m.rotation.y = tilt; },
      orbiter(c, r, R, tilt, a0, sp) { const m = ctx.ball(c, r, [R, 0, 0]); anims.push(t => { const a = a0 + t * sp; const p = new TH.Vector3(R * Math.cos(a), R * Math.sin(a), 0); p.applyEuler(new TH.Euler(PI / 2 + tilt * 0.3, tilt, 0)); m.position.copy(p); }); },
      rndBall(R) { let p; do { p = [Math.random() * 2 - 1, Math.random() * 2 - 1, Math.random() * 2 - 1]; } while (Math.hypot(...p) > 1); return p.map(v => v * R); },
      /* soft organ shape, tube along a curve, a dot travelling along a curve, a beating part */
      blob(r, c, p, sx = 1, sy = 1, sz = 1, op = 0.85) { const m = add(new TH.Mesh(new TH.SphereGeometry(r, 64, 40), new TH.MeshStandardMaterial({ color: c, transparent: op < 1, opacity: op, roughness: 0.55, depthWrite: op >= 0.6 }))); m.position.set(...p); m.scale.set(sx, sy, sz); return m; },
      tube(pts, r, c, op = 1) { const cv = new TH.CatmullRomCurve3(pts.map(p => new TH.Vector3(...p))); const m = add(new TH.Mesh(new TH.TubeGeometry(cv, Math.max(48, pts.length * 16), r, 20, false), new TH.MeshStandardMaterial({ color: c, roughness: 0.5, transparent: op < 1, opacity: op }))); m._cv = cv; return m; },
      mover(pts, c, r = 0.12, sp = 0.15, n = 1) { const cv = new TH.CatmullRomCurve3(pts.map(p => new TH.Vector3(...p))); for (let j = 0; j < n; j++) { const m = ctx.ball(c, r, [0, 0, 0]); anims.push(t => { m.position.copy(cv.getPointAt(((t * sp + j / n) % 1 + 1) % 1)); }); } },
      pulse(m, amp = 0.08, sp = 6) { const s0 = m.scale.clone(); anims.push(t => { const k = 1 + amp * Math.max(0, Math.sin(t * sp)); m.scale.set(s0.x * k, s0.y * k, s0.z * k); }); },
      label(p, txt, r = 0) { const el = document.createElement('span'); el.className = 't3-lab'; el.textContent = T(txt); labelsEl.appendChild(el); stage.classList.add('haslab'); el.title = __t('Tap to hide this name', 'මෙම නම සැඟවීමට තට්ටු කරන්න', 'இந்தப் பெயரை மறைக்கத் தட்டவும்'); const ln = document.createElementNS('http://www.w3.org/2000/svg', 'g'); ln.setAttribute('class', 't3-ptr'); ln.innerHTML = '<line marker-end="url(#t3ah)"/><circle r="5" class="t3-ring"/><circle r="2.6" class="t3-dot"/>'; lines.appendChild(ln); labels.push({ p: new TH.Vector3(...p), el, ln, txt: T(txt), r }); },
      turn(z) { root.rotation.z = z; root.updateMatrixWorld(true); },
      cell(plant) {
        const blob = (r, c, p, sx = 1, sy = 1, sz = 1, op = 0.35) => { const m = add(new TH.Mesh(new TH.SphereGeometry(r, 64, 40), new TH.MeshStandardMaterial({ color: c, transparent: true, opacity: op, roughness: 0.6 }))); m.position.set(...p); m.scale.set(sx, sy, sz); return m; };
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
      /* the chemical symbol printed on an atom or ion; it always faces the student */
      sym(p, r, txt, dark) {
        const cv = document.createElement('canvas'), g = cv.getContext('2d'); cv.width = cv.height = 128; g.font = `800 ${txt.length > 2 ? 48 : txt.length > 1 ? 62 : 82}px Jakarta, Arial, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = dark ? '#13203F' : '#fff'; g.fillText(txt, 64, 68);
        const t = new TH.CanvasTexture(cv); if (TH.SRGBColorSpace) t.colorSpace = TH.SRGBColorSpace; const s = new TH.Sprite(new TH.SpriteMaterial({ map: t, depthTest: false, transparent: true, toneMapped: false })), at = new TH.Vector3(...p), d = new TH.Vector3(); s.scale.setScalar(r * 1.7); s.renderOrder = 9; root.add(s);
        /* sit on the near side of the ball, and fade when another atom is in front */
        const ray = new TH.Raycaster(); let n = 0; anims.push(() => { d.copy(cam.position).sub(at).normalize(); s.position.copy(at).addScaledVector(d, r * 1.02); if (n++ % 12) return; const far = cam.position.distanceTo(at) - r * 1.1; ray.set(cam.position, d.clone().negate()); ray.far = Math.max(0.1, far); s.visible = !ray.intersectObjects(root.children.filter(o => o.isMesh && o.userData.atom), false).length; }); return s;
      },
      param(defs, draw, opt2 = {}) {
        const v = {}; defs.forEach(d => v[d[0]] = d[4]);
        ctrl.innerHTML = defs.map(d => `<label class="sa-sl"><span>${esc(T(d[1]))}</span><input type="range" min="${d[2]}" max="${d[3]}" step="0.5" value="${d[4]}" data-k="${d[0]}"><b data-o="${d[0]}">${d[4]}</b></label>`).join('')
          + `<div class="row" style="gap:8px;flex-wrap:wrap;margin-top:8px">${opt2.fill ? `<button type="button" class="btn sm" data-x="fill">💧 ${esc(__t('Fill it', 'පුරවන්න', 'நிரப்பு'))}</button>` : ''}${opt2.three ? `<button type="button" class="btn sm" data-x="three">⅓ ${esc(__t('Why one third?', 'තුනෙන් එක ඇයි?', 'ஏன் மூன்றில் ஒன்று?'))}</button>` : ''}${opt2.net ? `<button type="button" class="btn sm" data-x="net">📐 ${esc(__t('Unfold the net', 'දැල දිග හරින්න', 'வலையை விரி'))}</button>` : ''}<button type="button" class="btn sm ghost" data-x="spin">⟳ ${esc(__t('Spin', 'කරකවන්න', 'சுழற்று'))}</button></div>`;
        const redraw = () => { const r = draw(v) || {}; last = r; defsNow = defs; valsNow = v; fit(); info.innerHTML = r.V ? `<div class="vrow"><b>${esc(__t('Volume', 'පරිමාව', 'கனவளவு'))}</b> <span>${esc(r.V[0])}</span> = <b class="big">${r.V[1].toFixed(2)}</b> ${esc(__t('cubic units', 'ඝන ඒකක', 'கன அலகுகள்'))}</div><div class="vrow"><b>${esc(__t('Surface area', 'පෘෂ්ඨ වර්ගඵලය', 'மேற்பரப்பளவு'))}</b> <span>${esc(r.A[0])}</span> = <b>${r.A[1].toFixed(2)}</b> ${esc(__t('square units', 'වර්ග ඒකක', 'சதுர அலகுகள்'))}</div>` : (r.info ? `<p>${esc(r.info)}</p>` : ''); fillOn = false; netOn = false; };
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
      const mat = new TH.MeshPhysicalMaterial({ color: 0x29b6f6, transparent: true, opacity: 0.72, roughness: 0.05, clearcoat: 1, envMapIntensity: 1.4 }); mat.userData.rl = 1;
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
      const tall = g.h, mat = new TH.MeshPhysicalMaterial({ color: 0x29b6f6, transparent: true, opacity: 0.78, roughness: 0.05, clearcoat: 1, envMapIntensity: 1.4 }); mat.userData.rl = 1;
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
    const resize = () => { const w = stage.clientWidth, h = Math.max(240, Math.min(m.view ? 480 : 440, w * (m.view ? 0.92 : 0.72))); renderer.setSize(w, h, false); canvas.style.width = '100%'; canvas.style.height = h + 'px'; cam.aspect = w / h; cam.updateProjectionMatrix(); };
    const ro = new ResizeObserver(resize); ro.observe(stage); resize();
    /* keep the whole model in view: aim at its centre and step back to fit it */
    function fit() {
      const box = new TH.Box3().setFromObject(root); if (box.isEmpty()) return;
      const c = box.getCenter(new TH.Vector3()), sz = box.getSize(new TH.Vector3()).length();
      const dir = cam.position.clone().sub(controls.target).normalize();
      controls.target.copy(c); cam.position.copy(c.clone().add(dir.multiplyScalar(Math.max(4, m.kind === 'sci' ? sz / 2 / Math.sin(cam.fov * Math.PI / 360) : sz * 1.25 / Math.tan(cam.fov * Math.PI / 360) * 0.55))));
      if (m.view) {   /* fit what is really seen from this side, leaving room for the names */
        const s3 = box.getSize(new TH.Vector3()), tn = Math.tan(cam.fov * Math.PI / 360), a = Math.atan2(dir.x, dir.z), wide = Math.abs(s3.x * Math.cos(a)) + Math.abs(s3.z * Math.sin(a)), deep = Math.abs(s3.z * Math.cos(a)) + Math.abs(s3.x * Math.sin(a));
        const el = Math.asin(Math.min(1, dir.clone().normalize().y)), tall = s3.y * Math.cos(el) + deep * Math.abs(Math.sin(el));
        cam.position.copy(c.clone().add(dir.clone().normalize().multiplyScalar(Math.max(tall / 2 / tn, wide / 2 / tn / cam.aspect * 1.25) / (m.zoom || 0.85) + deep / 2)));
      }
      cam.near = 0.05; cam.far = sz * 20 + 50; cam.updateProjectionMatrix(); controls.update();
      ground.position.set(c.x, box.min.y - 0.01, c.z); ground.scale.setScalar(sz * 0.9);
      const sh = dl.shadow.camera, hs = sz * 0.8; sh.left = sh.bottom = -hs; sh.right = sh.top = hs; sh.near = 0.1; sh.far = sz * 6 + 20; sh.updateProjectionMatrix();
      dl.position.copy(c).add(new TH.Vector3(0.45, 1, 0.6).multiplyScalar(sz * 1.2)); dl.target.position.copy(c);
    }
    /* place each name a little way out from the model's centre, push overlapping names apart,
       keep them inside the picture and draw an arrow from the name to the exact point */
    const ctr = new TH.Vector3();
    function placeLabels(w, h) {
      new TH.Box3().setFromObject(root).getCenter(ctr); const c = ctr.clone().project(cam), cx = (c.x + 1) / 2 * w, cy = (1 - c.y) / 2 * h;
      lines.setAttribute('viewBox', `0 0 ${w} ${h}`); lines.setAttribute('width', w); lines.setAttribute('height', h);
      const L = labels.map(l => {
        const p = l.p.clone().applyMatrix4(root.matrixWorld).project(cam), ax = (p.x + 1) / 2 * w, ay = (1 - p.y) / 2 * h;
        if (!l.bw) { l.bw = l.el.offsetWidth || 80; l.bh = l.el.offsetHeight || 20; }
        let dx = ax - cx, dy = ay - cy, d = Math.hypot(dx, dy); if (d < 1) { dx = 1; dy = -0.4; d = Math.hypot(dx, dy); }
        const off = ptrOn ? (l.r ? 40 : 46) : 0, x = ax + dx / d * off, y = ay + dy / d * off;
        return { l, ax, ay, vis: p.z < 1, right: dx >= 0, x: ptrOn ? (dx >= 0 ? x : x - l.bw) : ax + 6, y: y - l.bh / 2 };
      });
      /* names push each other apart (and keep off the Hide names button), then stay inside the picture */
      const btn = labBtn.offsetWidth ? { x: w - labBtn.offsetWidth - 12, y: 0, bw: labBtn.offsetWidth + 12, bh: labBtn.offsetHeight + 12 } : null;
      const clamp = o => { o.x = Math.max(4, Math.min(w - o.l.bw - 4, o.x)); o.y = Math.max(4, Math.min(h - o.l.bh - 4, o.y)); };
      const hit = (A, aw, ah, B, bw, bh) => A.x < B.x + bw + 4 && B.x < A.x + aw + 4 && A.y < B.y + bh + 4 && B.y < A.y + ah + 4;
      if (ptrOn) for (let it = 0; it < 12; it++) {
        L.forEach(clamp);
        for (let i = 0; i < L.length; i++) {
          const A = L[i]; if (!A.vis) continue;
          if (btn && hit(A, A.l.bw, A.l.bh, btn, btn.bw, btn.bh)) A.y = btn.y + btn.bh + 2;
          for (let j = i + 1; j < L.length; j++) { const B = L[j]; if (!B.vis || !hit(A, A.l.bw, A.l.bh, B, B.l.bw, B.l.bh)) continue;
            const up = A.y + A.l.bh / 2 <= B.y + B.l.bh / 2, need = (up ? A.y + A.l.bh + 4 - B.y : B.y + B.l.bh + 4 - A.y) / 2 + 0.5;
            if (up) { A.y -= need; B.y += need; } else { A.y += need; B.y -= need; } }
        }
      }
      L.forEach(o => {
        clamp(o);
        o.l.el.style.margin = '0'; o.l.el.style.transform = `translate(${o.x}px, ${o.y}px)`; o.l.el.style.opacity = o.vis ? 1 : 0;
        const hide = !o.vis || !ptrOn || o.l.el.classList.contains('off'); o.l.ln.style.display = hide ? 'none' : '';
        if (hide) return;
        const ex = Math.max(o.x, Math.min(o.x + o.l.bw, o.ax)), ey = Math.max(o.y, Math.min(o.y + o.l.bh, o.ay)), [ln, ring, dot] = o.l.ln.children;
        /* on an atom the arrow stops at the edge of the ball, so its symbol stays readable */
        let tx = o.ax, ty = o.ay; if (o.l.r) { const q = o.l.p.clone().applyMatrix4(root.matrixWorld), k = h / (2 * Math.tan(cam.fov * PI / 360) * cam.position.distanceTo(q)), dx = ex - o.ax, dy = ey - o.ay, d = Math.hypot(dx, dy) || 1, R = Math.min(d, o.l.r * k + 1); tx += dx / d * R; ty += dy / d * R; }
        ring.style.display = dot.style.display = o.l.r ? 'none' : '';
        ln.setAttribute('x1', ex); ln.setAttribute('y1', ey); ln.setAttribute('x2', tx); ln.setAttribute('y2', ty);
        ring.setAttribute('cx', o.ax); ring.setAttribute('cy', o.ay); dot.setAttribute('cx', o.ax); dot.setAttribute('cy', o.ay);
      });
    }
    const first = m.build(ctx); if (first && first.info && !info.innerHTML) info.innerHTML = `<p>${esc(first.info)}</p>`;
    anims.forEach(f => f(0)); fit();
    let on = true, seenNow = true, lastT = 0, act = performance.now(), kids = -1, n = 0, sum = 0, cnt = 0, slow = 0; const t0 = performance.now();
    /* the model is drawn only while it can be seen, and rests when nothing moves: cooler phone, longer battery */
    const io = window.IntersectionObserver ? new IntersectionObserver(e => { seenNow = e[e.length - 1].isIntersecting; }) : null; if (io) io.observe(stage);
    const wake = () => { act = performance.now(); }; const EV = ['pointerdown', 'pointermove', 'wheel', 'input', 'click', 'keydown']; EV.forEach(k => document.addEventListener(k, wake, { passive: true })); controls.addEventListener('change', wake);
    const frame = now => {
      if (!on) return; requestAnimationFrame(frame);
      if (!seenNow || now - lastT < 10) { if (!seenNow) lastT = 0; return; }   /* 60 pictures a second are enough */
      if (!anims.length && !fillOn && !controls.autoRotate && now - act > 1500 && n > 90 && root.children.length === kids) { controls.update(); lastT = 0; return; }
      const dt = lastT ? now - lastT : 0; lastT = now; n++;
      const t = Math.max(0, now - t0) / 1000;   /* a frame can start before t0 */
      anims.forEach(f => f(t)); if (root.children.length !== kids || n % 15 === 0 || n < 5) { kids = root.children.length; realize(); }
      if (fillOn) { fillT = Math.min(1, fillT + 0.006); fillFrame(fillT); if (fillT >= 1) fillOn = false; }
      controls.update(); renderer.render(scene, cam);
      if (labels.length) placeLabels(canvas.clientWidth, canvas.clientHeight);
      /* a slow phone: first drop the shadows, then some sharpness */
      if (dt && dt < 250) { sum += dt; if (++cnt === 50) { const a = sum / 50; sum = cnt = 0; if (a > 34 && slow < 3) { slow++; if (dl.castShadow && tier) dl.castShadow = false; else { pr = Math.max(0.75, pr * 0.8); renderer.setPixelRatio(pr); resize(); } } } }
    };
    requestAnimationFrame(frame);
    const stop = () => { if (!on) return; on = false; EV.forEach(k => document.removeEventListener(k, wake)); ro.disconnect(); if (io) io.disconnect(); renderer.dispose(); renderer.forceContextLoss(); };
    live.push(stop);
    /* what Play mode may do with this model: numbered pins, covered answers, set sizes, trace a route */
    const face = (l, t, c) => { l.el.className = 't3-lab' + (c ? ' ' + c : ''); l.el.textContent = t; l.bw = 0; };
    const inp = k => ctrl.querySelector(`[data-k="${k}"]`);
    const api = {
      key, kind: m.kind, get labels() { return labels; }, defs: () => defsNow, result: () => last || {}, get: k => valsNow[k],
      set(k, x) { const e = inp(k); if (e) { e.value = x; e.dispatchEvent(new Event('input')); } if (stage.classList.contains('gaming')) labels.forEach(l => { l.el.style.visibility = l.ln.style.visibility = 'hidden'; }); },
      lock(ks) { ctrl.querySelectorAll('input').forEach(e => { e.disabled = ks.includes(e.dataset.k); e.closest('label').classList.toggle('lock', e.disabled); }); },
      cover(on) { stage.classList.add('gaming'); host.classList.toggle('covered', on); if (on) netOn = false; },
      fill: () => startFill(), picks: () => [...ctrl.querySelectorAll('.mpick button')].map(b => b.dataset.k), pick: k => { const b = ctrl.querySelector(`.mpick [data-k="${k}"]`); if (b) b.click(); },
      show(f) { stage.classList.add('gaming'); stage.classList.remove('nolab'); labels.forEach((l, j) => { const v = f(j); l.el.style.visibility = l.ln.style.visibility = v ? '' : 'hidden'; }); },
      pins(cb) { game = cb; api.show(() => !!cb); if (cb) labels.forEach((l, j) => { face(l, j + 1, 'pin'); l.el.setAttribute('role', 'button'); l.el.tabIndex = 0; l.el.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); cb(j, l.el); } }; }); },
      only(k) { game = null; api.show(j => j === k); face(labels[k], '?', 'pin ask'); },
      mark(k, t, c) { const l = labels[k]; l.el.style.visibility = l.ln.style.visibility = ''; face(l, t, 'pin ' + c); },
      names() { labels.forEach(l => { face(l, l.txt); l.el.style.visibility = l.ln.style.visibility = ''; }); },
      trail(r) { if (trailOn) return; trailOn = true; ctx.mover(r.map(j => labels[j].p.toArray()), '#FFB300', 0.2, 0.18, 2); },
      rest() { game = null; stage.classList.remove('gaming'); host.classList.remove('covered'); labels.forEach(l => { face(l, l.txt); l.el.style.visibility = l.ln.style.visibility = ''; l.el.removeAttribute('tabindex'); l.el.onkeydown = null; }); ctrl.querySelectorAll('input').forEach(e => { e.disabled = false; e.closest('label').classList.remove('lock'); }); paintLab(); }
    };
    return { stop, api };
  }
  function stopAll() { live.forEach(f => f()); live = []; }

  function gallery(page, key) {
    if (key && M[key]) {
      page.innerHTML = `<div class="crumb"><a href="#3d">${esc(__t('3D models', '3D ආකෘති', '3D மாதிரிகள்'))}</a></div><h1 class="title">${esc(T(M[key].t))}</h1><div id="t3"></div>
        <p class="sub mt">${esc(__t('Drag to turn, pinch or scroll to zoom.', 'කරකවීමට අදින්න, විශාලනයට ඇඟිලි දෙකෙන් හෝ අනුචලනයෙන්.', 'சுழற்ற இழுக்கவும், பெரிதாக்க விரல்களால் கிள்ளவும் அல்லது உருட்டவும்.'))}</p>`;
      S.show3d(document.getElementById('t3'), key);
      return;
    }
    const ICO = { atom: '⚛️', dna: '🧬', molecule: '🧪', nacl: '🧪', solenoid: '🧲', heart: '❤️', lungs: '🫁', digestive: '🍽️', urinary: '🫘', nephron: '🫘', eye: '👁️', neuron: '🧠', flower: '🌸' };
    const grp = (k, f) => Object.keys(M).filter(x => M[x].kind === k && (!f || f(x))).map(x => `<a class="m3card" href="#3d/${x}"><span>${ICO[x] || (x.includes('cell') ? '🧫' : '🔷')}</span><b>${esc(T(M[x].t))}</b></a>`).join('');
    const BODY = ['heart', 'lungs', 'digestive', 'urinary', 'nephron', 'eye', 'neuron'];
    const maths = OL.get ? OL.get('ol-subj', 'maths') === 'maths' : false;
    page.innerHTML = `<h1 class="title">${esc(__t('3D models', '3D ආකෘති', '3D மாதிரிகள்'))}</h1><p class="sub">${esc(__t('Turn them, change their size and watch them fill. Seeing a solid from every side makes volume and surface area much easier.', 'ඒවා කරකවා, ප්‍රමාණය වෙනස් කර, පිරෙන අයුරු බලන්න. ඝන වස්තුවක් සෑම පැත්තකින්ම දැකීමෙන් පරිමාව සහ පෘෂ්ඨ වර්ගඵලය වඩා පහසු වේ.', 'அவற்றைச் சுழற்றி, அளவை மாற்றி, நிரம்புவதைப் பாருங்கள். திண்மத்தை எல்லாப் பக்கங்களிலிருந்தும் பார்ப்பது கனவளவையும் மேற்பரப்பையும் எளிதாக்கும்.'))}</p>
      ${OL.cardset ? OL.cardset.xBtn() : ''}
      ${maths ? `<section class="card mt"><div class="h3">${esc(__t('Solids, surface area and volume', 'ඝන වස්තු, පෘෂ්ඨ වර්ගඵලය සහ පරිමාව', 'திண்மங்கள், மேற்பரப்பளவு, கனவளவு'))}</div><div class="m3grid">${grp('maths')}</div></section>`
        : `<section class="card mt"><div class="h3">${esc(__t('Human body systems', 'මිනිස් දේහ පද්ධති', 'மனித உடல் தொகுதிகள்'))}</div><div class="m3grid">${grp('sci', x => BODY.includes(x))}</div></section>
      <section class="card mt"><div class="h3">${esc(__t('Cells, atoms and molecules', 'සෛල, පරමාණු සහ අණු', 'கலங்கள், அணுக்கள், மூலக்கூறுகள்'))}</div><div class="m3grid">${grp('sci', x => !BODY.includes(x))}</div></section>`}`;
    document.title = `${__t('3D models', '3D ආකෘති', '3D மாதிரிகள்')} – EduLab OL`;
  }

  /* picture quality 0 to 2, from the graphics chip, memory and cores (the same rule as js/quest3d.js) */
  let TIER = -1;
  function tier() {
    if (TIER >= 0) return TIER; const f = /[?&]tier=(\d)/.exec(location.search); if (f) return TIER = +f[1];
    const ua = navigator.userAgent, ios = /iP(hone|ad|od)/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1); if (ios) { const v = /OS (\d+)_/.exec(ua); return TIER = v && +v[1] <= 16 ? 0 : 1; }
    let g = {}; try { g = JSON.parse(localStorage.getItem('ol-gfx') || '{}'); } catch (e) { /* ignore */ }
    if (g.gpu === undefined) { g.gpu = ''; try { const c = document.createElement('canvas').getContext('webgl'), x = c && c.getExtension('WEBGL_debug_renderer_info'); g.gpu = c ? String(c.getParameter(x ? x.UNMASKED_RENDERER_WEBGL : c.RENDERER)).slice(0, 90) : ''; const l = c && c.getExtension('WEBGL_lose_context'); if (l) l.loseContext(); localStorage.setItem('ol-gfx', JSON.stringify(g)); } catch (e) { /* no WebGL */ } }
    const m = navigator.deviceMemory || 4, c = navigator.hardwareConcurrency || 4, weak = /Mali-(4|T\d|G31|G5[12])|PowerVR|Adreno[^\d]*([345]\d\d|6[01]\d)|VideoCore|SwiftShader|llvmpipe|Basic Render/i.test(g.gpu);
    return TIER = weak || m <= 3 || c <= 4 ? 0 : m <= 4 ? 1 : 2;
  }
  S.three = { tier, mount, gallery, stopAll, mathsModel, M, mol: { MOL, DOUBLE, TRIPLE } };
})();
