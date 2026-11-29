/* Chemistry and biology scenes: atoms, the periodic table, bonding, particles and reaction
   rate, equations, polymers, electrochemistry, pH, genetics crosses, cell division and
   photosynthesis rate. */
(function () {
  const S = window.OL.sci, A = S.anim, { SCENES, el, text, tween, loop, col, sliders, toggles, fmt } = A, T = S.T;
  const tri = (en, si, ta) => [en, si, ta];
  const EL = 'H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca'.split(' ');
  const NAMES = {
    H: tri('hydrogen', 'හයිඩ්‍රජන්', 'ஐதரசன்'), He: tri('helium', 'හීලියම්', 'ஈலியம்'), Li: tri('lithium', 'ලිතියම්', 'இலிதியம்'), Be: tri('beryllium', 'බෙරිලියම්', 'பெரிலியம்'), B: tri('boron', 'බෝරෝන්', 'போரன்'), C: tri('carbon', 'කාබන්', 'காபன்'), N: tri('nitrogen', 'නයිට්‍රජන්', 'நைதரசன்'), O: tri('oxygen', 'ඔක්සිජන්', 'ஒட்சிசன்'), F: tri('fluorine', 'ෆ්ලුවොරීන්', 'புளோரின்'), Ne: tri('neon', 'නියොන්', 'நியோன்'),
    Na: tri('sodium', 'සෝඩියම්', 'சோடியம்'), Mg: tri('magnesium', 'මැග්නීසියම්', 'மகனீசியம்'), Al: tri('aluminium', 'ඇලුමිනියම්', 'அலுமினியம்'), Si: tri('silicon', 'සිලිකන්', 'சிலிக்கன்'), P: tri('phosphorus', 'පොස්පරස්', 'பொசுபரசு'), S: tri('sulfur', 'සල්ෆර්', 'கந்தகம்'), Cl: tri('chlorine', 'ක්ලෝරීන්', 'குளோரின்'), Ar: tri('argon', 'ආගන්', 'ஆகன்'), K: tri('potassium', 'පොටෑසියම්', 'பொற்றாசியம்'), Ca: tri('calcium', 'කැල්සියම්', 'கல்சியம்')
  };
  const MASS = [1, 4, 7, 9, 11, 12, 14, 16, 19, 20, 23, 24, 27, 28, 31, 32, 35, 40, 39, 40];
  const shells = Z => { const r = []; let z = Z; [2, 8, 8, 2].forEach(c => { if (z > 0) { r.push(Math.min(c, z)); z -= c; } }); return r; };
  S.chem = { EL, NAMES, MASS, shells };

  /* ---------- Bohr (planetary) model of an atom ---------- */
  SCENES.atom = (svg, p, ctx) => {
    const g = el('g', {}, svg), C = [150, 128];
    const nuc = el('g', {}, g), sh = el('g', {}, g), es = el('g', {}, g);
    const info = text(svg, 318, 54, '', { size: 14, bold: true }), info2 = text(svg, 318, 80, '', { size: 11, color: 'b' }), info2b = text(svg, 318, 98, '', { size: 11, color: 'b' }), info3 = text(svg, 318, 124, '', { size: 12, color: 'a', bold: true });
    let Z = p.Z || 11, N = (p.N != null ? p.N : MASS[Z - 1] - Z), step = 0, stop = null;
    function build() {
      nuc.innerHTML = ''; sh.innerHTML = ''; es.innerHTML = '';
      const tot = Z + N;
      for (let k = 0; k < tot; k++) { const a = k * 2.4, r = 3 * Math.sqrt(k); el('circle', { cx: C[0] + r * Math.cos(a), cy: C[1] + r * Math.sin(a), r: 4.2, fill: k % 2 === 0 && k / 2 < Z || (k % 2 === 1 && Math.floor(k / 2) >= N) ? col('r') : col('gr') }, nuc); }
      const sc = shells(Z);
      sc.forEach((n, j) => {
        const R = 38 + j * 28;
        el('circle', { cx: C[0], cy: C[1], r: R, fill: 'none', stroke: 'var(--line)', 'stroke-width': 1.5, class: 'sd', 'data-s': j + 1 }, sh);
        for (let k = 0; k < n; k++) { const e = el('circle', { r: 5, fill: col('bl'), class: 'sd', 'data-s': j + 1 }, es); e._R = R; e._a = (k / n) * Math.PI * 2; e._sh = j; }
      });
      info.textContent = `${EL[Z - 1]} · ${T(NAMES[EL[Z - 1]])}`;
      info2.textContent = `${T(tri('protons', 'ප්‍රෝටෝන', 'புரோத்தன்கள்'))} ${Z} · ${T(tri('neutrons', 'නියුට්‍රෝන', 'நியூத்திரன்கள்'))} ${N}`;
      info2b.textContent = `${T(tri('electrons', 'ඉලෙක්ට්‍රෝන', 'இலத்திரன்கள்'))} ${Z} · A = ${Z + N}`;
      info3.textContent = `${T(tri('arrangement', 'වින්‍යාසය', 'நிலையமைப்பு'))}: ${sc.join(', ')}`;
      show();
    }
    function show() {
      const last = shells(Z).length;
      [...sh.children, ...es.children].forEach(e => { const s = +e.getAttribute('data-s'); e.style.opacity = s <= step ? 1 : 0; });
      info3.style.opacity = step >= last ? 1 : 0;
      es.querySelectorAll('circle').forEach(e => { e.setAttribute('fill', e._sh === last - 1 && step >= last + 1 ? col('a') : col('bl')); });
    }
    stop = loop((dt, t) => es.querySelectorAll('circle').forEach(e => { const a = e._a + t * (0.9 / (e._sh + 1)); e.setAttribute('cx', C[0] + e._R * Math.cos(a)); e.setAttribute('cy', C[1] + e._R * Math.sin(a)); }));
    if (p.pick !== false) sliders(ctx, [{ k: 'Z', l: tri('atomic number Z', 'පරමාණුක ක්‍රමාංකය Z', 'அணுவெண் Z'), min: 1, max: 20, v: Z, dp: 0 }].concat(p.iso ? [{ k: 'N', l: tri('neutrons', 'නියුට්‍රෝන', 'நியூத்திரன்கள்'), min: 0, max: 22, v: N, dp: 0 }] : []), (v, k) => { Z = v.Z; N = p.iso ? (k === 'Z' ? MASS[Z - 1] - Z : v.N) : MASS[Z - 1] - Z; build(); });
    else build();
    return { n: (ctx.caps || []).length || 5, go(i) { step = p.all ? 9 : i + (p.from || 0); show(); }, destroy: stop };
  };

  /* ---------- periodic table (elements 1–20) ---------- */
  SCENES.ptable = (svg, p, ctx) => {
    const g = el('g', {}, svg);
    const pos = Z => { if (Z === 1) return [0, 0]; if (Z === 2) return [7, 0]; const per = Z <= 10 ? 1 : Z <= 18 ? 2 : 3; const first = [0, 3, 11, 19][per]; let k = Z - first; let grp = k; if (per < 3 && k >= 2) grp = k + 0; if (per === 3) grp = k; return [grp, per]; };
    const kind = Z => [2, 10, 18].includes(Z) ? 'nob' : [1, 6, 7, 8, 9, 15, 16, 17].includes(Z) ? 'non' : [5, 14].includes(Z) ? 'mid' : 'met';
    const cells = [];
    for (let Z = 1; Z <= 20; Z++) {
      const [c, r] = pos(Z), x = 20 + c * 46, y = 30 + r * 50;
      const cg = el('g', { transform: `translate(${x},${y})` }, g);
      const rect = el('rect', { width: 42, height: 46, rx: 5, fill: 'var(--paper)', stroke: 'var(--line)', 'stroke-width': 1.5 }, cg);
      text(cg, 6, 9, Z, { size: 9, anchor: 'start', color: 'm' }); text(cg, 21, 26, EL[Z - 1], { size: 16, bold: true }); text(cg, 21, 40, MASS[Z - 1], { size: 8, color: 'm' });
      cells.push({ Z, c, r, rect, cg });
    }
    ['1', '2', '13', '14', '15', '16', '17', '18'].forEach((l, k) => text(g, 41 + k * 46, 22, l, { size: 9, color: 'm' }));
    const info = text(svg, 200, 240, '', { size: 12, bold: true });
    const C = { g1: 'r', g2: 'o', g17: 'g', g18: 'p', met: 'bl', non: 'g', mid: 'a', nob: 'p' };
    const steps = p.steps || ['all', 'per', 'grp', 'met'];
    return { n: steps.length, go(i) {
      const s = steps[i];
      cells.forEach(o => {
        let on = false, c = 'b';
        if (s === 'all') on = false;
        if (s === 'per') { on = o.r === 2; c = 'b'; }
        if (s === 'grp') { on = o.c === 0 && o.Z !== 1 || o.c === 6; c = o.c === 0 ? 'r' : 'g'; }
        if (s === 'g1') { on = o.c === 0 && o.Z !== 1; c = 'r'; } if (s === 'g2') { on = o.c === 1; c = 'o'; } if (s === 'g17') { on = o.c === 6; c = 'g'; } if (s === 'g18') { on = o.c === 7; c = 'p'; }
        if (s === 'met') { on = true; c = C[kind(o.Z)]; }
        if (s === 'size') { on = true; c = 'b'; o.rect.setAttribute('fill-opacity', 0.1 + (o.c / 8) * 0.0); }
        o.rect.setAttribute('fill', on ? col(c) : 'var(--paper)'); o.rect.setAttribute('fill-opacity', on ? 0.35 : 1);
      });
      info.textContent = T({ all: tri('Elements in order of atomic number', 'පරමාණුක ක්‍රමාංක අනුපිළිවෙළට මූලද්‍රව්‍ය', 'அணுவெண் வரிசையில் மூலகங்கள்'), per: tri('A period (row): the same number of electron shells', 'ආවර්තයක් (පේළිය): ඉලෙක්ට්‍රෝන කවච ගණන සමානයි', 'ஆவர்த்தனம் (நிரை): இலத்திரன் கூடுகளின் எண்ணிக்கை சமம்'), grp: tri('A group (column): the same number of outer electrons', 'කාණ්ඩයක් (තීරුව): බාහිර ඉලෙක්ට්‍රෝන ගණන සමානයි', 'கூட்டம் (நிரல்): வெளி இலத்திரன்களின் எண்ணிக்கை சமம்'), met: tri('Blue metals · green non-metals · amber metalloids · purple noble gases', 'නිල් ලෝහ · කොළ අලෝහ · ඇම්බර් ලෝහාලෝහ · දම් උච්ච වායු', 'நீலம் உலோகங்கள் · பச்சை அல்லுலோகங்கள் · அம்பர் உலோகப்போலிகள் · ஊதா சடத்துவ வாயுக்கள்'), g1: tri('Group 1: alkali metals, very reactive', '1 කාණ්ඩය: ක්ෂාර ලෝහ, ඉතා ප්‍රතික්‍රියාශීලී', 'கூட்டம் 1: காரவுலோகங்கள், மிகத் தாக்கமுள்ளவை'), g2: tri('Group 2: alkaline earth metals', '2 කාණ්ඩය: ක්ෂාරීය පාංශු ලෝහ', 'கூட்டம் 2: காரமண் உலோகங்கள்'), g17: tri('Group 17: halogens', '17 කාණ්ඩය: හැලජන', 'கூட்டம் 17: அலசன்கள்'), g18: tri('Group 18: noble gases, full outer shells', '18 කාණ්ඩය: උච්ච වායු, පූර්ණ බාහිර කවච', 'கூட்டம் 18: சடத்துவ வாயுக்கள், நிறைந்த வெளிக்கூடுகள்') }[s] || '');
    } };
  };

  /* ---------- ionic and covalent bonding (electron dot pictures) ---------- */
  SCENES.bond = (svg, p, ctx) => {
    const g = el('g', {}, svg), info = text(svg, 200, 226, '', { size: 12, bold: true });
    const atom = (x, y, sym, n, c) => { const a = el('g', { transform: `translate(${x},${y})` }, g); el('circle', { r: 34, fill: col(c), 'fill-opacity': 0.15, stroke: col(c), 'stroke-width': 1.5 }, a); text(a, 0, 0, sym, { size: 18, bold: true }); const es = []; for (let k = 0; k < n; k++) { const ang = (k / Math.max(n, 1)) * Math.PI * 2 - Math.PI / 2; es.push(el('circle', { cx: 34 * Math.cos(ang), cy: 34 * Math.sin(ang), r: 5, fill: col(c) }, a)); } a._es = es; return a; };
    if ((p.kind || 'ionic') === 'ionic') {
      const [m, nm] = p.pair || ['Na', 'Cl'], ve = { Na: 1, Mg: 2, K: 1, Ca: 2, Li: 1, Al: 3 }[m] || 1, vn = { Cl: 7, O: 6, F: 7, S: 6, N: 5 }[nm] || 7;
      const A1 = atom(110, 110, m, ve, 'b'), A2 = atom(290, 110, nm, vn, 'g');
      const ch1 = text(g, 145, 70, '', { size: 14, bold: true, color: 'b' }), ch2 = text(g, 325, 70, '', { size: 14, bold: true, color: 'g' });
      return { n: 3, go(i) {
        A1._es.forEach((e, k) => { const ang = (k / ve) * Math.PI * 2 - Math.PI / 2; tween(t => { const x0 = 34 * Math.cos(ang), y0 = 34 * Math.sin(ang), x1 = 180 + 34 * Math.cos(Math.PI + k * 0.5) - 110, y1 = 34 * Math.sin(Math.PI + k * 0.5); const kk = i >= 1 ? t : 0; e.setAttribute('cx', x0 + (x1 - x0) * kk); e.setAttribute('cy', y0 + (y1 - y0) * kk); e.setAttribute('fill', i >= 1 ? col('r') : col('b')); }, 1000); });
        ch1.textContent = i >= 2 ? `${m}${ve > 1 ? ve : ''}+` : ''; ch2.textContent = i >= 2 ? `${nm}${ve > 1 ? ve : ''}−` : '';
        info.textContent = T([tri(`${m} has ${ve} outer electron${ve > 1 ? 's' : ''}; ${nm} has ${vn}`, `${m} හි බාහිර ඉලෙක්ට්‍රෝන ${ve}; ${nm} හි ${vn}`, `${m} இல் ${ve} வெளி இலத்திரன்; ${nm} இல் ${vn}`), tri(`${m} gives electron${ve > 1 ? 's' : ''} to ${nm}`, `${m} ඉලෙක්ට්‍රෝන ${nm} ට ලබා දෙයි`, `${m} இலத்திரனை ${nm} க்குக் கொடுக்கிறது`), tri('Opposite ions attract: an ionic bond', 'ප්‍රතිවිරුද්ධ අයන ආකර්ෂණය වේ: අයනික බන්ධනයක්', 'எதிர் அயன்கள் கவர்கின்றன: அயன் பிணைப்பு')][i]);
      } };
    }
    const mol = { H2: [['H', 1], ['H', 1]], Cl2: [['Cl', 7], ['Cl', 7]], O2: [['O', 6], ['O', 6]], N2: [['N', 5], ['N', 5]], HCl: [['H', 1], ['Cl', 7]], H2O: [['O', 6], ['H', 1], ['H', 1]], CH4: [['C', 4], ['H', 1], ['H', 1], ['H', 1], ['H', 1]], NH3: [['N', 5], ['H', 1], ['H', 1], ['H', 1]], CO2: [['C', 4], ['O', 6], ['O', 6]] }[p.mol || 'H2O'];
    const pairs = { H2: 1, Cl2: 1, O2: 2, N2: 3, HCl: 1, H2O: 2, CH4: 4, NH3: 3, CO2: 4 }[p.mol || 'H2O'];
    const center = [200, 115], atoms = mol.map(([s, n], k) => { const a = k === 0 && mol.length > 2 ? [0, 0] : mol.length === 2 ? [k ? 50 : -50, 0] : [Math.cos(k / (mol.length - 1) * Math.PI * 2) * 76, Math.sin(k / (mol.length - 1) * Math.PI * 2) * 76]; return { s, n, a, g: atom(center[0] + a[0] * 1.8, center[1] + a[1] * 1.4, s, n, ['b', 'g', 'o', 'p', 'c'][k % 5]) }; });
    return { n: 3, go(i) {
      atoms.forEach(o => { const tx = center[0] + o.a[0] * (i >= 1 ? 1 : 1.8), ty = center[1] + o.a[1] * (i >= 1 ? 1 : 1.4); const cur = o.g.getAttribute('transform').match(/[-\d.]+/g).map(Number); tween(k => o.g.setAttribute('transform', `translate(${cur[0] + (tx - cur[0]) * k},${cur[1] + (ty - cur[1]) * k})`), 900); });
      info.textContent = T([tri('Each atom has outer electrons but not a full shell', 'සෑම පරමාණුවකටම බාහිර ඉලෙක්ට්‍රෝන ඇති නමුත් පූර්ණ කවචයක් නැත', 'ஒவ்வோர் அணுவிலும் வெளி இலத்திரன்கள் உள்ளன, ஆனால் நிறைந்த கூடு இல்லை'), tri('The atoms move together and share electron pairs', 'පරමාණු එකට පැමිණ ඉලෙක්ට්‍රෝන යුගල හවුලේ තබා ගනී', 'அணுக்கள் ஒன்றுசேர்ந்து இலத்திரன் சோடிகளைப் பகிர்கின்றன'), tri(`${pairs} shared pair${pairs > 1 ? 's' : ''}: covalent bonds; every atom now has a full outer shell`, `හවුල් යුගල ${pairs}: සහසංයුජ බන්ධන; දැන් සෑම පරමාණුවකටම පූර්ණ බාහිර කවචයක් ඇත`, `${pairs} பகிர்ந்த சோடி: பங்கீட்டுவலுப் பிணைப்புகள்; இப்போது ஒவ்வோர் அணுவுக்கும் நிறைந்த வெளிக்கூடு உண்டு`)][i]);
    } };
  };

  /* ---------- particles: reaction rate, states of matter, diffusion ---------- */
  SCENES.particles = (svg, p, ctx) => {
    const mode = p.mode || 'rate', g = el('g', {}, svg), W = 260, H = 200, X0 = 10, Y0 = 30;
    el('rect', { x: X0, y: Y0, width: W, height: H, rx: 8, fill: 'none', stroke: 'var(--ink)', 'stroke-width': 2 }, g);
    const info = text(svg, 330, 50, '', { size: 12, bold: true }), info2 = text(svg, 330, 76, '', { size: 11, color: 'b' });
    let P = [], V = { T: 40, c: 12, cat: 0, s: 1 }, prod = 0, stop = null, flash = el('g', {}, g);
    const mk = (n, c, R = 6) => Array.from({ length: n }, () => ({ x: X0 + 10 + Math.random() * (W - 20), y: Y0 + 10 + Math.random() * (H - 20), vx: Math.random() - 0.5, vy: Math.random() - 0.5, c, R, e: el('circle', { r: R, fill: col(c) }, g) }));
    function reset() {
      P.forEach(q => q.e.remove()); P = []; prod = 0;
      if (mode === 'rate') { P = mk(V.c, 'b').concat(mk(V.c, 'r')); }
      else if (mode === 'states') P = mk(24, 'b', 7);
      else if (mode === 'diffuse') { P = mk(30, 'gr', 4).concat(Array.from({ length: 16 }, (_, k) => ({ x: X0 + 12 + (k % 4) * 8, y: Y0 + 90 + Math.floor(k / 4) * 8, vx: 0, vy: 0, c: 'p', R: 4, e: el('circle', { r: 4, fill: col('p') }, g) }))); }
    }
    let ticks = 0, hits = 0;
    stop = loop(dt => {
      const sp = mode === 'states' ? [0.4, 3, 9][V.s] : Math.sqrt(V.T + 20) * 0.9;
      ticks += dt;
      P.forEach((q, k) => {
        if (mode === 'states' && V.s === 0) { const col0 = k % 6, row = Math.floor(k / 6); const hx = X0 + 50 + col0 * 32, hy = Y0 + 200 - 30 - row * 32; q.x += (hx - q.x) * 0.1 + (Math.random() - 0.5) * 1.2; q.y += (hy - q.y) * 0.1 + (Math.random() - 0.5) * 1.2; }
        else { q.x += q.vx * sp * dt * 30; q.y += q.vy * sp * dt * 30; if (mode === 'states' && V.s === 1) q.vy += dt * 0.5; }
        if (q.x < X0 + q.R || q.x > X0 + W - q.R) q.vx *= -1; if (q.y < Y0 + q.R || q.y > Y0 + H - q.R) q.vy *= -1;
        q.x = Math.max(X0 + q.R, Math.min(X0 + W - q.R, q.x)); q.y = Math.max(Y0 + q.R, Math.min(Y0 + H - q.R, q.y));
        if (mode === 'states' && V.s === 1) q.y = Math.max(q.y, Y0 + 90);
        q.e.setAttribute('cx', q.x); q.e.setAttribute('cy', q.y);
      });
      if (mode === 'rate') {
        const A1 = P.filter(q => q.c === 'b'), B1 = P.filter(q => q.c === 'r');
        A1.forEach(a => B1.forEach(b => { if (a.c !== 'b' || b.c !== 'r') return; const d = Math.hypot(a.x - b.x, a.y - b.y); if (d < 12) { hits++; const Ea = V.cat ? 40 : 75, chance = Math.min(0.95, (V.T + 20) / (Ea + 60)) * (V.cat ? 1.4 : 1) * 0.08 * V.s; if (Math.random() < chance) { a.c = b.c = 'g'; a.e.setAttribute('fill', col('g')); b.e.setAttribute('fill', col('g')); prod++; const f = el('circle', { cx: (a.x + b.x) / 2, cy: (a.y + b.y) / 2, r: 4, fill: 'none', stroke: col('a'), 'stroke-width': 2 }, flash); tween(k => { f.setAttribute('r', 4 + k * 14); f.setAttribute('opacity', 1 - k); }, 500); setTimeout(() => f.remove(), 520); } } }));
        info.textContent = `${T(tri('product particles', 'ඵල අංශු', 'விளைவுத் துணிக்கைகள்'))}: ${prod}`;
        info2.textContent = T(tri('Only collisions with enough energy react', 'ප්‍රමාණවත් ශක්තියක් සහිත ගැටුම් පමණක් ප්‍රතික්‍රියා කරයි', 'போதிய சக்தியுள்ள மோதல்கள் மட்டுமே தாக்கமடைகின்றன'));
      }
    });
    const defs = mode === 'rate' ? [{ k: 'T', l: tri('temperature', 'උෂ්ණත්වය', 'வெப்பநிலை'), min: 10, max: 90, st: 10, v: 40, u: '°C', dp: 0 }, { k: 'c', l: tri('concentration', 'සාන්ද්‍රණය', 'செறிவு'), min: 4, max: 20, st: 2, v: 10, dp: 0 }, { k: 'cat', l: tri('catalyst (0 = no, 1 = yes)', 'උත්ප්‍රේරකය (0 = නැත, 1 = ඇත)', 'ஊக்கி (0 = இல்லை, 1 = உண்டு)'), min: 0, max: 1, v: 0, dp: 0 }]
      : mode === 'states' ? [{ k: 's', l: tri('0 solid · 1 liquid · 2 gas', '0 ඝන · 1 ද්‍රව · 2 වායු', '0 திண்மம் · 1 திரவம் · 2 வாயு'), min: 0, max: 2, v: 0, dp: 0 }]
        : [{ k: 'T', l: tri('temperature', 'උෂ්ණත්වය', 'வெப்பநிலை'), min: 10, max: 90, st: 10, v: 30, u: '°C', dp: 0 }];
    sliders(ctx, defs, (v, k) => { Object.assign(V, v); if (k === 'c' || k === null) reset(); if (mode === 'states') { info.textContent = T([tri('Solid: particles vibrate in fixed places', 'ඝන: අංශු නියත ස්ථානවල කම්පනය වේ', 'திண்மம்: துணிக்கைகள் நிலையான இடங்களில் அதிர்கின்றன'), tri('Liquid: particles slide past each other', 'ද්‍රව: අංශු එකිනෙක පසුකර ලිස්සා යයි', 'திரவம்: துணிக்கைகள் ஒன்றையொன்று கடந்து வழுக்குகின்றன'), tri('Gas: particles move fast and fill the space', 'වායු: අංශු වේගයෙන් චලනය වී අවකාශය පුරවයි', 'வாயு: துணிக்கைகள் வேகமாக இயங்கி இடத்தை நிரப்புகின்றன')][V.s]); info2.textContent = ''; } if (mode === 'diffuse') { info.textContent = T(tri('Particles spread from high to low concentration', 'අංශු අධි සාන්ද්‍රණයේ සිට අඩු සාන්ද්‍රණයට පැතිරේ', 'துணிக்கைகள் உயர் செறிவிலிருந்து குறைந்த செறிவுக்குப் பரவுகின்றன')); info2.textContent = T(tri('Warmer → faster spreading', 'උණුසුම් නම් වේගයෙන් පැතිරේ', 'வெப்பம் கூடின் வேகமாகப் பரவும்')); } });
    return { n: (ctx.caps || []).length || 2, go() {}, destroy() { stop(); } };
  };

  /* ---------- balancing a chemical equation, atom by atom ---------- */
  SCENES.eqn = (svg, p, ctx) => {
    /* p.steps: [{ eq: 'H₂ + O₂ → H₂O', note: [..], count: 'H: 2 | 2   O: 2 | 1' }, …] */
    const steps = p.steps || [];
    const eq = text(svg, 200, 90, '', { size: 24, bold: true }), cnt = text(svg, 200, 140, '', { size: 14, color: 'b' }), ok = text(svg, 200, 185, '', { size: 14, color: 'g', bold: true });
    return { n: steps.length, go(i) { const s = steps[i]; eq.textContent = T(s.eq); cnt.textContent = T(s.count || ''); ok.textContent = s.ok ? '✓ ' + T(tri('balanced', 'තුලිතයි', 'சமன்செய்யப்பட்டது')) : ''; [eq, cnt].forEach(e => { e.classList.remove('pop'); void e.getBBox(); e.classList.add('pop'); }); } };
  };

  /* ---------- monomers joining into a polymer ---------- */
  SCENES.polymer = (svg, p, ctx) => {
    const g = el('g', {}, svg), n = p.n || 6, c = p.c || 'b', shapes = [];
    for (let k = 0; k < n; k++) { const s = el('g', {}, g); if (p.shape === 'hex') el('path', { d: 'M-14 -8 L0 -16 L14 -8 L14 8 L0 16 L-14 8 Z', fill: col(Array.isArray(c) ? c[k % c.length] : c), 'fill-opacity': 0.8 }, s); else el('circle', { r: 13, fill: col(Array.isArray(c) ? c[k % c.length] : c) }, s); text(s, 0, 0, p.lab ? p.lab[k % p.lab.length] : '', { size: 9, color: 'w', bold: true }); s._x0 = 30 + Math.random() * 340; s._y0 = 40 + Math.random() * 90; shapes.push(s); }
    const bonds = el('g', {}, g), info = text(svg, 200, 225, '', { size: 12, bold: true }), water = el('g', {}, g);
    return { n: 3, go(i) {
      shapes.forEach((s, k) => { const tx = i >= 1 ? 70 + k * (260 / (n - 1)) : s._x0, ty = i >= 1 ? 160 + (p.fold && i >= 2 ? 30 * Math.sin(k) : 0) : s._y0; const cur = (s.getAttribute('transform') || `translate(${s._x0},${s._y0})`).match(/[-\d.]+/g).map(Number); tween(t => s.setAttribute('transform', `translate(${cur[0] + (tx - cur[0]) * t},${cur[1] + (ty - cur[1]) * t})`), 1000); });
      bonds.innerHTML = ''; water.innerHTML = '';
      if (i >= 1) setTimeout(() => { for (let k = 0; k < n - 1; k++) { const x = 70 + k * (260 / (n - 1)) + 130 / (n - 1); el('line', { x1: x - 8, y1: 160, x2: x + 8, y2: 160, stroke: 'var(--ink)', 'stroke-width': 3 }, bonds); if (p.water) { const w = text(water, x, 145, 'H₂O', { size: 9, color: 'bl' }); tween(t => w.setAttribute('y', 145 - t * 60), 1400); } } }, 900);
      info.textContent = T((p.caps2 || [])[i] || '');
    } };
  };

  /* ---------- electrochemical cell, electrolysis, rusting ---------- */
  SCENES.echem = (svg, p, ctx) => {
    const mode = p.mode || 'cell', g = el('g', {}, svg), info = text(svg, 200, 20, '', { size: 12, bold: true });
    const beaker = (x, w) => { el('path', { d: `M${x} 90 V220 H${x + w} V90`, fill: 'none', stroke: 'var(--ink)', 'stroke-width': 2.5 }, g); el('rect', { x: x + 2, y: 120, width: w - 4, height: 98, fill: col('bl'), opacity: 0.2 }, g); };
    const ions = el('g', {}, svg), elec = el('g', {}, svg); let stop = null;
    if (mode === 'cell') {
      beaker(60, 280); el('rect', { x: 100, y: 70, width: 18, height: 130, fill: col('gr') }, g); el('rect', { x: 282, y: 70, width: 18, height: 130, fill: col('o') }, g);
      text(g, 109, 60, 'Zn (−)', { size: 12, bold: true }); text(g, 291, 60, 'Cu (+)', { size: 12, bold: true });
      el('path', { d: 'M109 70 V40 H291 V70', fill: 'none', stroke: 'var(--ink)', 'stroke-width': 2 }, g); el('circle', { cx: 200, cy: 40, r: 12, fill: col('y'), stroke: 'var(--ink)' }, g);
      const path = el('path', { d: 'M109 70 V40 H291 V70', fill: 'none' }, elec); const dots = Array.from({ length: 8 }, () => el('circle', { r: 3.5, fill: col('bl') }, elec));
      const zn = Array.from({ length: 6 }, (_, k) => ({ e: text(ions, 0, 0, 'Zn²⁺', { size: 9, color: 'gr', bold: true }), k }));
      stop = loop((dt, t) => { const L = path.getTotalLength(); dots.forEach((d, k) => { const pt = path.getPointAtLength(((k / 8 + t * 0.15) % 1) * L); d.setAttribute('cx', pt.x); d.setAttribute('cy', pt.y); }); zn.forEach(z => { const ph = (t * 0.2 + z.k / 6) % 1; z.e.setAttribute('x', 125 + ph * 60); z.e.setAttribute('y', 140 + z.k * 12); z.e.setAttribute('opacity', 1 - ph); }); });
      info.textContent = T(tri('Zinc loses electrons (oxidised); electrons flow to copper', 'සින්ක් ඉලෙක්ට්‍රෝන ලබා දෙයි (ඔක්සිකරණය); ඉලෙක්ට්‍රෝන තඹ වෙත ගලයි', 'நாகம் இலத்திரன்களை இழக்கிறது (ஒட்சியேற்றம்); இலத்திரன்கள் செப்புக்குப் பாய்கின்றன'));
      return { n: 1, go() {}, destroy: stop };
    }
    if (mode === 'electrolysis') {
      beaker(80, 240); el('rect', { x: 120, y: 70, width: 14, height: 130, fill: col('k') }, g); el('rect', { x: 266, y: 70, width: 14, height: 130, fill: col('k') }, g);
      text(g, 127, 60, tri('cathode (−)', 'කැතෝඩය (−)', 'கதோட்டு (−)'), { size: 11, bold: true }); text(g, 273, 60, tri('anode (+)', 'ඇනෝඩය (+)', 'அனோட்டு (+)'), { size: 11, bold: true });
      const lab = p.ions || ['Cu²⁺', 'Cl⁻'];
      const pos = Array.from({ length: 6 }, (_, k) => ({ e: text(ions, 0, 0, lab[0], { size: 10, color: 'r', bold: true }), x: 150 + Math.random() * 100, y: 130 + k * 13 })), neg = Array.from({ length: 6 }, (_, k) => ({ e: text(ions, 0, 0, lab[1], { size: 10, color: 'bl', bold: true }), x: 150 + Math.random() * 100, y: 135 + k * 13 }));
      stop = loop(dt => { pos.forEach(q => { q.x -= dt * 14; if (q.x < 138) q.x = 250; q.e.setAttribute('x', q.x); q.e.setAttribute('y', q.y); }); neg.forEach(q => { q.x += dt * 14; if (q.x > 262) q.x = 150; q.e.setAttribute('x', q.x); q.e.setAttribute('y', q.y); }); });
      info.textContent = T(tri('Positive ions move to the cathode, negative ions to the anode', 'ධන අයන කැතෝඩය දෙසට ද සෘණ අයන ඇනෝඩය දෙසට ද ගමන් කරයි', 'நேர் அயன்கள் கதோட்டை நோக்கியும் மறை அயன்கள் அனோட்டை நோக்கியும் செல்கின்றன'));
      return { n: 1, go() {}, destroy: stop };
    }
    /* rusting: three test tubes */
    const tubes = [[tri('air + water', 'වාතය + ජලය', 'வளி + நீர்'), true], [tri('dry air only', 'වියළි වාතය පමණි', 'உலர் வளி மட்டும்'), false], [tri('boiled water (no air)', 'තැම්බූ ජලය (වාතය නැත)', 'கொதித்தாறிய நீர் (வளி இல்லை)'), false]];
    tubes.forEach(([l, rust], k) => { const x = 70 + k * 120; el('path', { d: `M${x} 60 V200 Q${x + 20} 220 ${x + 40} 200 V60`, fill: 'none', stroke: 'var(--ink)', 'stroke-width': 2 }, g); if (k !== 1) el('rect', { x: x + 2, y: 140, width: 36, height: 66, fill: col('bl'), opacity: 0.25 }, g); const nail = el('rect', { x: x + 16, y: 90, width: 8, height: 100, rx: 2, fill: col('gr'), class: rust ? 'rusty' : '' }, g); nail._rust = rust; text(g, x + 20, 235, l, { size: 9 }); });
    return { n: 2, go(i) { g.querySelectorAll('rect[class]').forEach(n => n.setAttribute('fill', i >= 1 && n._rust ? col('br') : col('gr'))); info.textContent = i >= 1 ? T(tri('Iron rusts only when both water and oxygen are present', 'ජලය සහ ඔක්සිජන් යන දෙකම ඇති විට පමණක් යකඩ මලකඩ කයි', 'நீரும் ஒட்சிசனும் இருக்கும்போது மட்டுமே இரும்பு துருப்பிடிக்கிறது')) : T(tri('Leave the nails for a few days', 'ඇණ දින කිහිපයක් තබන්න', 'ஆணிகளைச் சில நாள்கள் வைக்கவும்')); } };
  };

  /* ---------- pH scale and neutralisation ---------- */
  SCENES.ph = (svg, p, ctx) => {
    const g = el('g', {}, svg), C = ['#E53935', '#F4511E', '#FB8C00', '#FDD835', '#C0CA33', '#7CB342', '#43A047', '#00897B', '#039BE5', '#1E88E5', '#3949AB', '#5E35B1', '#8E24AA', '#6A1B9A', '#4A148C'];
    C.forEach((c, k) => { el('rect', { x: 20 + k * 24, y: 60, width: 24, height: 34, fill: c }, g); text(g, 32 + k * 24, 104, k, { size: 9 }); });
    text(g, 60, 50, tri('acidic', 'ආම්ලික', 'அமிலம்'), { size: 12, bold: true, color: 'r' }); text(g, 188, 50, tri('neutral', 'උදාසීන', 'நடுநிலை'), { size: 12, bold: true, color: 'g' }); text(g, 320, 50, tri('basic (alkaline)', 'භාස්මික', 'காரம்'), { size: 12, bold: true, color: 'p' });
    const ptr = el('path', { d: 'M0 0 l-7 -12 h14 z', fill: 'var(--ink)' }, g);
    el('path', { d: 'M150 130 V220 H250 V130', fill: 'none', stroke: 'var(--ink)', 'stroke-width': 2.5 }, g); const liq = el('rect', { x: 152, y: 160, width: 96, height: 58 }, g);
    const info = text(svg, 200, 240, '', { size: 12, bold: true });
    sliders(ctx, [{ k: 'b', l: tri('base added (drops)', 'එක් කළ භස්මය (බිඳු)', 'சேர்த்த காரம் (துளிகள்)'), min: 0, max: 40, v: 0, dp: 0 }], v => {
      const ph = Math.max(1, Math.min(13, v.b < 19 ? 1 + v.b * 0.25 : v.b > 21 ? 13 - (40 - v.b) * 0.25 : 7));
      ptr.setAttribute('transform', `translate(${20 + ph * 24 + 12},58)`); liq.setAttribute('fill', C[Math.round(ph)]); liq.setAttribute('opacity', 0.6);
      info.textContent = `pH ≈ ${fmt(ph, 1)} · ${ph < 6.5 ? T(tri('acid left over', 'අම්ලය ඉතිරියි', 'அமிலம் மீதியுள்ளது')) : ph > 7.5 ? T(tri('base in excess', 'භස්මය අතිරික්තයි', 'காரம் மிகையாக உள்ளது')) : T(tri('neutralised: salt + water', 'උදාසීන විය: ලවණය + ජලය', 'நடுநிலையாக்கப்பட்டது: உப்பு + நீர்'))}`;
    });
    return { n: (ctx.caps || []).length || 2, go() {} };
  };

  /* ---------- genetics: a Punnett square ---------- */
  SCENES.punnett = (svg, p, ctx) => {
    const g = el('g', {}, svg), P1 = p.p1 || 'Tt', P2 = p.p2 || 'Tt', X0 = 150, Y0 = 70, s = 60;
    const info = text(svg, 200, 24, '', { size: 12, bold: true }), info2 = text(svg, 200, 236, '', { size: 12, color: 'b', bold: true });
    const gam1 = [P1[0], P1[1]], gam2 = [P2[0], P2[1]];
    const head = [], cells = [];
    gam1.forEach((a, k) => head.push(text(g, X0 + s / 2 + k * s, Y0 - 14, a, { size: 18, bold: true, color: 'b' })));
    gam2.forEach((a, k) => head.push(text(g, X0 - 18, Y0 + s / 2 + k * s, a, { size: 18, bold: true, color: 'r' })));
    text(g, 70, Y0 - 14, T(tri('parent 1 →', 'දෙමාපිය 1 →', 'பெற்றோர் 1 →')), { size: 10, color: 'b' }); text(g, 70, Y0 + s * 2 + 14, T(tri('parent 2 ↑', 'දෙමාපිය 2 ↑', 'பெற்றோர் 2 ↑')), { size: 10, color: 'r' });
    const domL = p.dom || tri('tall', 'උස', 'உயரம்'), recL = p.rec || tri('dwarf', 'මිටි', 'குட்டை');
    for (let r = 0; r < 2; r++) for (let c = 0; c < 2; c++) {
      const geno = [gam1[c], gam2[r]].sort((a, b) => (a === a.toUpperCase() ? 0 : 1) - (b === b.toUpperCase() ? 0 : 1) || a.localeCompare(b)).join('');
      const cg = el('g', {}, g); const rect = el('rect', { x: X0 + c * s, y: Y0 + r * s, width: s, height: s, fill: 'var(--paper)', stroke: 'var(--ink)', 'stroke-width': 2 }, cg);
      const t = text(cg, X0 + c * s + s / 2, Y0 + r * s + s / 2, p.sex ? geno.replace(/(.)(.)/, '$1$2') : geno, { size: 18, bold: true });
      cells.push({ cg, rect, geno, t });
    }
    const dom = cells.filter(c => /[A-Z]/.test(p.sex ? 'x' : c.geno) && !p.sex).length;
    return { n: 3, go(i) {
      head.forEach(h => h.style.opacity = i >= 0 ? 1 : 0);
      cells.forEach(c => { c.cg.style.opacity = i >= 1 ? 1 : 0; const isDom = p.sex ? c.geno.includes('Y') : /[A-Z]/.test(c.geno); c.rect.setAttribute('fill', i >= 2 ? (isDom ? col(p.sex ? 'bl' : 'g') : col(p.sex ? 'pk' : 'a')) : 'var(--paper)'); c.rect.setAttribute('fill-opacity', i >= 2 ? 0.35 : 1); });
      info.textContent = i === 0 ? T(tri('Each parent gives one allele in each gamete', 'සෑම දෙමාපියෙකුම සෑම ජන්මාණුවකටම එක් ඇලීලයක් ලබා දෙයි', 'ஒவ்வொரு பெற்றோரும் ஒவ்வொரு புணரியிலும் ஒரு எதிருருவைக் கொடுக்கின்றனர்')) : i === 1 ? T(tri('Combine the gametes in every way', 'ජන්මාණු සියලු ආකාරයෙන් සංයෝජනය කරන්න', 'புணரிகளை எல்லா வழிகளிலும் சேர்க்கவும்')) : '';
      info2.textContent = i >= 2 ? (p.sex ? T(tri('1 boy : 1 girl (50% each)', 'පිරිමි 1 : ගැහැනු 1 (50% බැගින්)', '1 ஆண் : 1 பெண் (ஒவ்வொன்றும் 50%)')) : `${dom} ${T(domL)} : ${4 - dom} ${T(recL)}`) : '';
    } };
  };

  /* ---------- mitosis ---------- */
  SCENES.mitosis = (svg, p, ctx) => {
    const g = el('g', {}, svg), info = text(svg, 200, 236, '', { size: 12, bold: true });
    const cellA = el('ellipse', { cx: 200, cy: 120, rx: 90, ry: 70, fill: col('g'), 'fill-opacity': 0.12, stroke: col('g'), 'stroke-width': 2 }, g);
    const nuc = el('circle', { cx: 200, cy: 120, r: 40, fill: col('p'), 'fill-opacity': 0.15, stroke: col('p'), 'stroke-dasharray': '4 3' }, g);
    const chr = [0, 1, 2, 3].map(k => { const c = el('g', {}, g); el('rect', { x: -3, y: -16, width: 6, height: 32, rx: 3, fill: col(['r', 'bl', 'r', 'bl'][k]) }, c); el('rect', { x: 3, y: -16, width: 6, height: 32, rx: 3, fill: col(['r', 'bl', 'r', 'bl'][k]), class: 'twin' }, c); return c; });
    const names = [tri('Interphase: DNA copies itself', 'අන්තර් අවධිය: DNA පිටපත් වේ', 'இடைநிலை: DNA தன்னைப் பிரதிசெய்கிறது'), tri('Prophase: chromosomes coil up and become visible', 'පුරාවස්ථාව: වර්ණදේහ ඝන වී පෙනේ', 'முன்னவத்தை: நிறமூர்த்தங்கள் சுருண்டு தெரிகின்றன'), tri('Metaphase: chromosomes line up in the middle', 'මධ්‍යාවස්ථාව: වර්ණදේහ මැද පේළි ගැසේ', 'அனுவவத்தை: நிறமூர்த்தங்கள் நடுவில் வரிசைப்படுகின்றன'), tri('Anaphase: copies are pulled to opposite ends', 'පශ්චාවස්ථාව: පිටපත් ප්‍රතිවිරුද්ධ කෙළවරවලට ඇදේ', 'மேன்முகவவத்தை: பிரதிகள் எதிர் முனைகளுக்கு இழுக்கப்படுகின்றன'), tri('Telophase: two new nuclei, the cell divides into two identical cells', 'අන්ත්‍යාවස්ථාව: නව න්‍යෂ්ටි දෙකක්, සෛලය සමාන සෛල දෙකකට බෙදේ', 'ஈற்றவத்தை: இரு புதிய கருக்கள், கலம் இரு ஒத்த கலங்களாகப் பிரிகிறது')];
    const place = (c, x, y, r, split) => { const cur = (c.getAttribute('transform') || 'translate(200,120)').match(/[-\d.]+/g).map(Number); tween(k => c.setAttribute('transform', `translate(${cur[0] + (x - cur[0]) * k},${cur[1] + (y - cur[1]) * k}) rotate(${r})`), 900); c.querySelector('.twin').style.opacity = split ? 0 : 1; };
    return { n: 5, go(i) {
      info.textContent = T(names[i]);
      nuc.style.opacity = i === 0 || i === 4 ? 1 : 0;
      cellA.setAttribute('rx', i === 4 ? 120 : 90);
      chr.forEach((c, k) => {
        if (i === 0) place(c, 185 + k * 10, 120, 20 * k, false);
        if (i === 1) place(c, 175 + (k % 2) * 40, 100 + Math.floor(k / 2) * 40, 30 + k * 20, false);
        if (i === 2) place(c, 200, 75 + k * 30, 90, false);
        if (i >= 3) { place(c, i === 3 ? 130 : 110, 75 + k * 30, 90, true); }
      });
      g.querySelectorAll('.clone').forEach(e => e.remove());
      if (i >= 3) chr.forEach((c, k) => { const cl = c.cloneNode(true); cl.classList.add('clone'); g.appendChild(cl); cl.querySelector('.twin').style.opacity = 0; tween(t => cl.setAttribute('transform', `translate(${200 + t * (i === 3 ? 70 : 90)},${75 + k * 30}) rotate(90)`), 900); });
    } };
  };

  /* ---------- photosynthesis rate: oxygen bubbles from a water plant ---------- */
  SCENES.photo = (svg, p, ctx) => {
    const g = el('g', {}, svg);
    el('path', { d: 'M90 60 V220 H230 V60', fill: 'none', stroke: 'var(--ink)', 'stroke-width': 2.5 }, g); el('rect', { x: 92, y: 80, width: 136, height: 138, fill: col('bl'), opacity: 0.2 }, g);
    el('path', { d: 'M160 210 C 150 170, 175 150, 160 110 M160 170 l-18 -14 M160 150 l18 -12 M160 130 l-16 -10', fill: 'none', stroke: col('g'), 'stroke-width': 4, 'stroke-linecap': 'round' }, g);
    const lamp = el('circle', { cx: 40, cy: 130, r: 16, fill: col('y') }, g), bub = el('g', {}, g);
    const info = text(svg, 310, 60, '', { size: 13, bold: true }), info2 = text(svg, 310, 86, '', { size: 11, color: 'b' });
    let V = { L: 50, C: 50, T: 25 }, acc = 0, bs = [];
    const rate = () => Math.min(V.L / 100, V.C / 100, Math.max(0, 1 - Math.abs(V.T - 30) / 25)) * 12;
    const stop = loop(dt => { acc += rate() * dt; while (acc > 1) { acc--; bs.push({ e: el('circle', { cx: 160 + (Math.random() - 0.5) * 8, cy: 110, r: 3 + Math.random() * 2, fill: 'none', stroke: col('bl'), 'stroke-width': 1.5 }, bub), y: 110 }); } bs = bs.filter(b => { b.y -= dt * 40; b.e.setAttribute('cy', b.y); if (b.y < 82) { b.e.remove(); return false; } return true; }); });
    const lim = () => { const r = { L: V.L / 100, C: V.C / 100, T: Math.max(0, 1 - Math.abs(V.T - 30) / 25) }; const m = Math.min(r.L, r.C, r.T); return m === r.L ? tri('light intensity', 'ආලෝක තීව්‍රතාව', 'ஒளிச்செறிவு') : m === r.C ? tri('carbon dioxide', 'කාබන් ඩයොක්සයිඩ්', 'காபனீரொட்சைட்டு') : tri('temperature', 'උෂ්ණත්වය', 'வெப்பநிலை'); };
    sliders(ctx, [{ k: 'L', l: tri('light', 'ආලෝකය', 'ஒளி'), min: 0, max: 100, st: 10, v: 50, u: '%', dp: 0 }, { k: 'C', l: 'CO₂', min: 0, max: 100, st: 10, v: 60, u: '%', dp: 0 }, { k: 'T', l: tri('temperature', 'උෂ්ණත්වය', 'வெப்பநிலை'), min: 5, max: 55, st: 5, v: 25, u: '°C', dp: 0 }], v => {
      V = v; lamp.setAttribute('opacity', 0.2 + v.L / 125); lamp.setAttribute('r', 10 + v.L / 10);
      info.textContent = `${T(tri('bubbles per minute', 'විනාඩියකට බුබුළු', 'நிமிடத்துக்குக் குமிழ்கள்'))}: ${Math.round(rate() * 6)}`;
      info2.textContent = `${T(tri('limiting factor', 'සීමාකාරී සාධකය', 'எல்லைப்படுத்தும் காரணி'))}: ${T(lim())}`;
    });
    return { n: (ctx.caps || []).length || 2, go() {}, destroy: stop };
  };
})();
