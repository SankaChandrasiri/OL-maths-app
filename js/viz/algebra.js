/* Algebra visualisations */

/* ---------- maths row layout: tokens are strings or ['/', num, den] ---------- */
function tokW(tok, size) {
  if (Array.isArray(tok)) return Math.max(tokW(tok[1], size * 0.8), tokW(tok[2], size * 0.8)) + 10;
  return String(tok).replace(/<[^>]+>/g, '').length * size * 0.5;
}
function rowW(tokens, size) { return tokens.reduce((s, t) => s + tokW(t, size), 0); }
function mathRow(x, y, tokens, o = {}) {
  const size = o.size || 24;
  let cx = o.anchor === 'middle' ? x - rowW(tokens, size) / 2 : x;
  let s = '';
  for (const t of tokens) {
    const w = tokW(t, size);
    if (Array.isArray(t)) {
      const fs = size * 0.8;
      s += S.text(cx + w / 2, y - fs * 0.62, t[1], { math: true, size: fs, fill: o.fill, weight: 500 });
      s += S.line(cx + 2, y, cx + w - 2, y, { stroke: o.fill || C.ink, sw: 1.6 });
      s += S.text(cx + w / 2, y + fs * 0.7, t[2], { math: true, size: fs, fill: o.fill, weight: 500 });
    } else s += S.text(cx, y, t, { math: true, size, anchor: 'start', fill: o.fill, weight: 500 });
    cx += w;
  }
  return s;
}

/* ---------- step-by-step working ---------- */
VIZ.steps = {
  dur: 1.0,
  /* p.lines: [{ m, n, hi }]; p.intro: the question; p.fig: optional diagram { viz, p, t } drawn on the left */
  caps: p => [p.intro || __t('Here is the problem.', "මෙන්න ගැටලුව.", "இதோ பிரசினம்."), ...p.lines.slice(1).map(l => l.n || (__t('Next: ', 'ඊළඟට: ', "அடுத்து:") + l.m.map(t => (Array.isArray(t) ? `(${t[1]})/(${t[2]})` : t)).join('')))],
  draw(t, p) {
    const L = p.lines, n = L.length;
    let s = '';
    let cx = 320, avail = 580, top = 30, bottom = 380;
    if (p.fig && VIZ[p.fig.viz]) {
      const d = VIZ[p.fig.viz], fp = Object.assign({}, d.defaults || {}, p.fig.p || {});
      (d.params || []).forEach(q => { if (fp[q.key] === undefined) fp[q.key] = q.value; });
      const ft = p.fig.t !== undefined ? p.fig.t : d.caps(fp).length - 1;
      const sc = p.fig.scale || 0.56, fx = 4, fy = 200 - 200 * sc;
      s += S.rect(2, fy - 4, 640 * sc + 4, 400 * sc + 8, { rx: 14, fill: '#FBFCFE', stroke: C.grid, sw: 1.2 });
      s += `<g transform="translate(${fx},${fy}) scale(${sc})">${d.draw(ft, fp)}</g>`;
      const left = 640 * sc + 14;
      cx = left + (640 - left) / 2; avail = 640 - left - 8;
    }
    const widest = Math.max(...L.map(l => rowW(l.m, 24)));
    const size = p.size || Math.max(p.fig ? 10 : 13, Math.min(24, 24 * avail / Math.max(widest, 1)));
    const gap = Math.min(p.gap || 54, (bottom - top) / n);
    const y0 = 200 - ((n - 1) * gap) / 2;
    if (p.title) s += S.text(cx, 22, p.title, { size: 14, fill: C.muted, weight: 700 });
    L.forEach((l, i) => {
      const k = i === 0 ? 1 : seg(t, i - 1, i);
      if (k <= 0) return;
      const y = y0 + i * gap + (1 - k) * 18;
      const cur = Math.min(n - 1, Math.ceil(t - 1e-6)) === i;
      const w = Math.min(avail + 20, rowW(l.m, size) + 36);
      if (cur && i > 0) s += S.rect(cx - w / 2, y - gap / 2 + 4, w, gap - 8, { rx: 12, fill: l.hi ? C.greenL : C.tealL, stroke: 'none', op: k });
      if (i === 0) s += S.rect(cx - w / 2, y - gap / 2 + 4, w, gap - 8, { rx: 12, fill: C.paper, stroke: C.grid, sw: 1.5 });
      s += S.g(mathRow(cx, y, l.m, { anchor: 'middle', size, fill: l.hi ? C.green : C.ink }), { op: k });
      if (l.side) s += S.text(630, y, l.side, { anchor: 'end', size: 12, fill: C.muted, op: k, weight: 600 });
    });
    return s;
  }
};

/* ---------- area model for binomial products ---------- */
VIZ.area = {
  params: [
    { key: 'a', label: 'a', min: 1, max: 5, step: 1, value: 3 },
    { key: 'b', label: 'b', min: 1, max: 5, step: 1, value: 2 }
  ],
  caps(p) {
    const { a, b } = p;
    if (p.mode === 'square') return [
      __t(`A square has side (x + ${a}). Its area is (x + ${a})².`, `සමචතුරස්‍රයක පැත්ත (x + ${a}). එහි වර්ගඵලය (x + ${a})².`, `ஒரு சதுரத்தின் பக்கம் (x + ${a}). அதன் பரப்பளவு (x + ${a})².`),
      __t('Split each side into x and ', "එක් එක් පැත්ත x සහ", "ஒவ்வொரு பக்கத்தையும் x எனவும்") + a + __t('. The square breaks into four parts.', " ලෙස බෙදන්න. සමචතුරස්‍රය කොටස් හතරකට බෙදේ.", " எனவும் பிரிக்க. சதுரம் நான்கு பகுதிகளாகப் பிரியும்."),
      __t(`The parts are x², ${a}x, ${a}x and ${a * a}.`, `කොටස් වනුයේ x², ${a}x, ${a}x සහ ${a * a}.`, `பகுதிகள் x², ${a}x, ${a}x, ${a * a}.`),
      __t(`Add them: (x + ${a})² = x² + ${2 * a}x + ${a * a}. The middle term is 2 × ${a} × x.`, `ඒවා එකතු කරන්න: (x + ${a})² = x² + ${2 * a}x + ${a * a}. මැද පදය 2 × ${a} × x වේ.`, `அவற்றைக் கூட்டுக: (x + ${a})² = x² + ${2 * a}x + ${a * a}. நடு உறுப்பு 2 × ${a} × x.`)
    ];
    if (p.mode === 'diff') return [
      __t(`Start with a square of side x. We want the square of side (x − ${a}).`, `පැත්ත x වූ සමචතුරස්‍රයකින් පටන් ගන්න. අපට අවශ්‍ය පැත්ත (x − ${a}) වූ සමචතුරස්‍රයයි.`, `பக்கம் x ஆகவுள்ள சதுரத்திலிருந்து தொடங்குக. பக்கம் (x − ${a}) ஆகவுள்ள சதுரம் வேண்டும்.`),
      __t(`Mark a strip of width ${a} on the right and along the bottom.`, `දකුණු පසින් සහ පහළින් පළල ${a} වූ තීරු ලකුණු කරන්න.`, `வலப்புறத்திலும் கீழேயும் ${a} அகலமுள்ள ஒரு கீலத்தைக் குறிக்க.`),
      __t(`Remove both strips: x² − ${a}x − ${a}x. The corner square was removed twice.`, `තීරු දෙකම ඉවත් කරන්න: x² − ${a}x − ${a}x. කෙළවර සමචතුරස්‍රය දෙවරක් ඉවත් විය.`, `இரண்டு கீலங்களையும் அகற்றுக: x² − ${a}x − ${a}x. மூலைச் சதுரம் இரண்டு முறை அகற்றப்பட்டது.`),
      __t(`Add the corner back once: (x − ${a})² = x² − ${2 * a}x + ${a * a}.`, `කෙළවර එක් වරක් නැවත එකතු කරන්න: (x − ${a})² = x² − ${2 * a}x + ${a * a}.`, `மூலையை ஒரு முறை மீண்டும் சேர்க்க: (x − ${a})² = x² − ${2 * a}x + ${a * a}.`)
    ];
    return [
      __t(`A rectangle has sides (x + ${a}) and (x + ${b}). Its area is (x + ${a})(x + ${b}).`, `සෘජුකෝණාස්‍රයක පැති (x + ${a}) සහ (x + ${b}). එහි වර්ගඵලය (x + ${a})(x + ${b}).`, `ஒரு செவ்வகத்தின் பக்கங்கள் (x + ${a}), (x + ${b}). அதன் பரப்பளவு (x + ${a})(x + ${b}).`),
      __t('Split both sides. The rectangle breaks into four smaller rectangles.', "පැති දෙකම බෙදන්න. සෘජුකෝණාස්‍රය කුඩා සෘජුකෝණාස්‍ර හතරකට බෙදේ.", "இரண்டு பக்கங்களையும் பிரிக்க. செவ்வகம் நான்கு சிறிய செவ்வகங்களாகப் பிரியும்."),
      __t(`Their areas are x², ${a}x, ${b}x and ${a * b}.`, `ඒවායේ වර්ගඵල x², ${a}x, ${b}x සහ ${a * b}.`, `அவற்றின் பரப்பளவுகள் x², ${a}x, ${b}x, ${a * b}.`),
      __t(`Add the areas: x² + ${a + b}x + ${a * b}.`, `වර්ගඵල එකතු කරන්න: x² + ${a + b}x + ${a * b}.`, `பரப்பளவுகளைக் கூட்டுக: x² + ${a + b}x + ${a * b}.`)
    ];
  },
  draw(t, p) {
    const U = 26, X = 190, a = p.a, b = p.mode === 'product' || !p.mode ? p.b : p.a;
    const ox = 80, oy = 60;
    let s = '';
    if (p.mode === 'diff') {
      const W = X + 10, A = a * U;
      s += S.rect(ox, oy, W, W, { fill: C.blueL, stroke: C.ink, sw: 2.5 });
      s += S.text(ox + W / 2, oy - 16, 'x', { math: true, italic: true, size: 20 });
      s += S.text(ox - 18, oy + W / 2, 'x', { math: true, italic: true, size: 20 });
      const k1 = seg(t, 0, 1), k2 = seg(t, 1, 2), k3 = seg(t, 2, 3);
      if (k1 > 0) {
        s += S.rect(ox + W - A, oy, A, W, { fill: C.coralL, stroke: C.coral, sw: 2, op: k1 * (1 - 0.75 * k2), dash: '6 4' });
        s += S.rect(ox, oy + W - A, W, A, { fill: C.coralL, stroke: C.coral, sw: 2, op: k1 * (1 - 0.75 * k2), dash: '6 4' });
        s += S.text(ox + W - A / 2, oy - 16, String(a), { math: true, size: 18, fill: C.coral, op: k1 });
      }
      if (k3 > 0) s += S.rect(ox + W - A, oy + W - A, A, A, { fill: C.green, stroke: C.green, op: k3 * 0.8 });
      if (k2 > 0) s += S.rect(ox, oy, W - A, W - A, { fill: 'none', stroke: C.teal, sw: 4, op: k2 });
      s += S.text(ox + (W - A) / 2, oy + (W - A) / 2, `(x − ${a})²`, { math: true, size: 22, op: k2, fill: C.teal });
      s += S.g(mathRow(500, 140, ['x² − ' + a + 'x − ' + a + 'x'], { anchor: 'middle', size: 22 }), { op: k2 });
      s += S.g(mathRow(500, 190, ['+ ' + a * a], { anchor: 'middle', size: 22, fill: C.green }), { op: k3 });
      s += S.g(mathRow(500, 250, [`= x² − ${2 * a}x + ${a * a}`], { anchor: 'middle', size: 24, fill: C.teal }), { op: k3 });
      return s;
    }
    const A = a * U, B = b * U;
    const k1 = seg(t, 0, 1), k2 = seg(t, 1, 2), k3 = seg(t, 2, 3);
    const gap = 10 * k1;
    const cells = [
      [ox, oy, X, X, C.blueL, 'x²'],
      [ox + X + gap, oy, A, X, C.orangeL, a + 'x'],
      [ox, oy + X + gap, X, B, C.tealL, b + 'x'],
      [ox + X + gap, oy + X + gap, A, B, C.greenL, String(a * b)]
    ];
    if (k1 === 0) s += S.rect(ox, oy, X + A, X + B, { fill: C.soft, stroke: C.ink, sw: 2.5 });
    else cells.forEach(c => { s += S.rect(c[0], c[1], c[2], c[3], { fill: c[4], stroke: C.ink, sw: 2 }); });
    cells.forEach(c => { s += S.text(c[0] + c[2] / 2, c[1] + c[3] / 2, c[5], { math: true, size: c[2] < 60 || c[3] < 60 ? 16 : 24, op: k2 }); });
    s += S.text(ox + X / 2, oy - 16, 'x', { math: true, italic: true, size: 20 });
    s += S.text(ox + X + gap + A / 2, oy - 16, String(a), { math: true, size: 20, fill: C.orange });
    s += S.text(ox - 18, oy + X / 2, 'x', { math: true, italic: true, size: 20 });
    s += S.text(ox - 18, oy + X + gap + B / 2, String(b), { math: true, size: 20, fill: C.teal });
    const res = p.mode === 'square' ? `x² + ${2 * a}x + ${a * a}` : `x² + ${a + b}x + ${a * b}`;
    const lhs = p.mode === 'square' ? `(x + ${a})²` : `(x + ${a})(x + ${b})`;
    s += S.g(mathRow(520, 170, [lhs], { anchor: 'middle', size: 24 }));
    s += S.g(mathRow(520, 220, ['= ' + res], { anchor: 'middle', size: 24, fill: C.teal }), { op: k3 });
    return s;
  }
};

/* ---------- algebra tiles: factorising x² + bx + c ---------- */
VIZ.tiles = {
  params: [{ key: 'ex', label: __t('Example', "උදාහරණය", "உதாரணம்"), min: 1, max: 4, step: 1, value: 1 }],
  pq: [[2, 3], [1, 4], [3, 3], [2, 5]],
  caps(p) {
    const [a, b] = p.pq || this.pq[p.ex - 1];
    return [
      __t(`Tiles for x² + ${a + b}x + ${a * b}: one x² square, ${a + b} x-strips and ${a * b} unit squares.`, `x² + ${a + b}x + ${a * b} සඳහා උළු: x² සමචතුරස්‍ර එකක්, x-තීරු ${a + b} ක් සහ ඒකක සමචතුරස්‍ර ${a * b} ක්.`, `x² + ${a + b}x + ${a * b} இற்கான ஓடுகள்: ஒரு x² சதுரம், ${a + b} x-கீலங்கள், ${a * b} அலகுச் சதுரங்கள்.`),
      __t('Place the x² square first.', "පළමුව x² සමචතුරස්‍රය තබන්න.", "முதலில் x² சதுரத்தை வைக்க."),
      __t(`Put ${a} strips down the side and ${b} strips along the bottom.`, `පැත්තේ තීරු ${a} ක් සහ පහළින් තීරු ${b} ක් තබන්න.`, `பக்கத்தில் ${a} கீலங்களையும் கீழே ${b} கீலங்களையும் வைக்க.`),
      __t(`The ${a * b} unit squares fill the corner exactly, making a rectangle.`, `ඒකක සමචතුරස්‍ර ${a * b} කෙළවර හරියටම පුරවා සෘජුකෝණාස්‍රයක් සාදයි.`, `${a * b} அலகுச் சதுரங்கள் மூலையைச் சரியாக நிரப்பி ஒரு செவ்வகத்தை அமைக்கின்றன.`),
      __t(`The sides are (x + ${a}) and (x + ${b}), so x² + ${a + b}x + ${a * b} = (x + ${a})(x + ${b}).`, `පැති (x + ${a}) සහ (x + ${b}) බැවින් x² + ${a + b}x + ${a * b} = (x + ${a})(x + ${b}).`, `பக்கங்கள் (x + ${a}), (x + ${b}); எனவே x² + ${a + b}x + ${a * b} = (x + ${a})(x + ${b}).`)
    ];
  },
  draw(t, p) {
    const [a, b] = p.pq || this.pq[p.ex - 1], X = 120, u = 26;
    const fx = 120, fy = 70;
    let s = '';
    const pos = [];
    // start positions (tray at right) and final positions
    pos.push({ w: X, h: X, s: [400, 40], f: [fx, fy], c: C.blueL, l: 'x²', st: 0 });
    for (let i = 0; i < a; i++) pos.push({ w: u, h: X, s: [540 + (i % 3) * 30, 40 + Math.floor(i / 3) * 130], f: [fx + X + i * u, fy], c: C.orangeL, l: 'x', st: 1 });
    for (let j = 0; j < b; j++) pos.push({ w: X, h: u, s: [400, 180 + j * 30], f: [fx, fy + X + j * u], c: C.orangeL, l: 'x', st: 1 });
    for (let i = 0; i < a; i++) for (let j = 0; j < b; j++)
      pos.push({ w: u, h: u, s: [540 + ((i * b + j) % 3) * 30, 300 + Math.floor((i * b + j) / 3) * 30 - (a * b > 9 ? 40 : 0)], f: [fx + X + i * u, fy + X + j * u], c: C.greenL, l: '1', st: 2 });
    pos.forEach(o => {
      const k = seg(t, o.st, o.st + 1);
      const [x, y] = mix(o.s, o.f, k);
      s += S.rect(x, y, o.w, o.h, { fill: o.c, stroke: C.ink, sw: 1.6, rx: 3 });
      s += S.text(x + o.w / 2, y + o.h / 2, o.l, { math: true, size: o.w > 60 && o.h > 60 ? 24 : 13 });
    });
    const k4 = seg(t, 3, 4);
    if (k4 > 0) {
      const W = X + a * u, H = X + b * u;
      s += S.rect(fx, fy, W, H, { stroke: C.teal, sw: 4, op: k4 });
      s += S.text(fx + W / 2, fy - 18, `x + ${a}`, { math: true, size: 20, fill: C.teal, op: k4 });
      s += S.text(fx - 34, fy + H / 2, `x + ${b}`, { math: true, size: 20, fill: C.teal, op: k4 });
      s += S.g(mathRow(470, 360, [`(x + ${a})(x + ${b})`], { anchor: 'middle', size: 24, fill: C.teal }), { op: k4 });
    }
    return s;
  }
};

/* ---------- difference of two squares ---------- */
VIZ.diffsq = {
  caps: () => [
    __t('A square of side a with a small square of side b cut from the corner. The area left is a² − b².', "පැත්ත a වූ සමචතුරස්‍රයක කෙළවරින් පැත්ත b වූ කුඩා සමචතුරස්‍රයක් කපා ඇත. ඉතිරි වර්ගඵලය a² − b².", "பக்கம் a ஆகவுள்ள சதுரத்தின் மூலையிலிருந்து பக்கம் b ஆகவுள்ள சிறிய சதுரம் வெட்டப்பட்டுள்ளது. எஞ்சிய பரப்பளவு a² − b²."),
    __t('Cut the remaining L-shape into two rectangles.', "ඉතිරි L-හැඩය සෘජුකෝණාස්‍ර දෙකකට කපන්න.", "எஞ்சிய L வடிவத்தை இரண்டு செவ்வகங்களாக வெட்டுக."),
    __t('Turn the lower rectangle and slide it to the right of the upper one.', "පහළ සෘජුකෝණාස්‍රය හරවා ඉහළ එකෙහි දකුණු පසට ලිස්සා යවන්න.", "கீழுள்ள செவ்வகத்தைத் திருப்பி மேலுள்ளதன் வலப்புறத்துக்கு நகர்த்துக."),
    __t('The new rectangle has sides (a + b) and (a − b). So a² − b² = (a + b)(a − b).', "නව සෘජුකෝණාස්‍රයේ පැති (a + b) සහ (a − b). එබැවින් a² − b² = (a + b)(a − b).", "புதிய செவ்வகத்தின் பக்கங்கள் (a + b), (a − b). எனவே a² − b² = (a + b)(a − b).")
  ],
  draw(t) {
    const A = 200, B = 80, ox = 70, oy = 80, D = A - B;
    let s = '';
    const k1 = seg(t, 0, 1), k2 = seg(t, 1, 2), k3 = seg(t, 2, 3);
    // removed corner
    s += S.rect(ox + D, oy + D, B, B, { fill: 'none', stroke: C.coral, sw: 2, dash: '6 5', op: 1 - k2 });
    s += S.text(ox + D + B / 2, oy + D + B / 2, 'b²', { math: true, size: 18, fill: C.coral, op: 1 - k2 });
    // top piece a × (a−b)
    s += S.rect(ox, oy, A, D, { fill: C.blueL, stroke: C.ink, sw: 2 });
    // bottom piece (a−b) wide × b tall, moves and rotates
    const c0 = [ox + D / 2, oy + D + B / 2];
    const c1 = [ox + A + B / 2 + 10 * (1 - k3) * k2, oy + D / 2];
    const c = mix(c0, c1, k2);
    const rot = 90 * k2;
    s += `<g transform="translate(${c[0]},${c[1]}) rotate(${rot})">` +
      S.rect(-D / 2, -B / 2, D, B, { fill: C.orangeL, stroke: C.ink, sw: 2 }) + '</g>';
    if (k1 < 1) s += S.line(ox, oy + D, ox + D, oy + D, { stroke: C.coral, sw: 3, dash: '8 6', op: k1 });
    if (k1 === 0) s += S.pline([[ox + A, oy + D], [ox + A, oy], [ox, oy], [ox, oy + A], [ox + D, oy + A]], { op: 0 });
    s += S.text(ox + A / 2, oy - 18, 'a', { math: true, italic: true, size: 20, op: 1 - k3 });
    s += S.text(ox - 18, oy + A / 2, 'a', { math: true, italic: true, size: 20, op: 1 - k2 });
    s += S.text(ox + D + B / 2, oy + A + 20, 'b', { math: true, italic: true, size: 18, fill: C.coral, op: 1 - k2 });
    if (k3 > 0) {
      s += S.rect(ox, oy, A + B, D, { stroke: C.teal, sw: 4, op: k3 });
      s += S.text(ox + (A + B) / 2, oy - 18, 'a + b', { math: true, size: 20, fill: C.teal, op: k3 });
      s += S.text(ox - 34, oy + D / 2, 'a − b', { math: true, size: 20, fill: C.teal, op: k3 });
      s += S.g(mathRow(470, 330, ['a² − b² = (a + b)(a − b)'], { anchor: 'middle', size: 24, fill: C.teal }), { op: k3 });
    } else s += S.g(mathRow(470, 330, [__t('area = a² − b²', "වර්ගඵලය = a² − b²", "பரப்பளவு = a² − b²")], { anchor: 'middle', size: 22 }), { op: 1 - k3 });
    return s;
  }
};

/* ---------- factor chips: LCM of algebraic expressions ---------- */
VIZ.chips = {
  caps: p => [
    __t('Find the LCM of ', "කු.පො.ගු. සොයන්න:", "பொ.ம.சி. காண்க:") + p.rows.map(r => r.label).join(', ') + '.',
    __t('Write each expression as a product of its factors.', "එක් එක් ප්‍රකාශනය එහි සාධකවල ගුණිතයක් ලෙස ලියන්න.", "ஒவ்வொரு கோவையையும் அதன் காரணிகளின் பெருக்கமாக எழுதுக."),
    __t('Line up matching factors in columns.', "සමාන සාධක තීරුවලට පෙළගස්වන්න.", "ஒத்த காரணிகளை நிரல்களாக ஒழுங்குபடுத்துக."),
    __t('Take every column once. That keeps the highest power of each factor.', "සෑම තීරුවකින්ම එක් වරක් ගන්න. එවිට සෑම සාධකයකම ඉහළම බලය ලැබේ.", "ஒவ்வொரு நிரலையும் ஒரு முறை எடுக்க. இது ஒவ்வொரு காரணியினதும் அதியுயர் வலுவைப் பேணும்."),
    __t('Multiply them: LCM = ', "ඒවා ගුණ කරන්න: කු.පො.ගු. =", "அவற்றைப் பெருக்குக: பொ.ம.சி. =") + p.result + '.'
  ],
  draw(t, p) {
    const rows = p.rows;
    // columns: each distinct factor with occurrence index
    const cols = [];
    const need = {};
    rows.forEach(r => {
      const cnt = {};
      r.f.forEach(f => { cnt[f] = (cnt[f] || 0) + 1; });
      for (const f in cnt) need[f] = Math.max(need[f] || 0, cnt[f]);
    });
    const order = [];
    rows.forEach(r => r.f.forEach(f => { if (!order.includes(f)) order.push(f); }));
    order.forEach(f => { for (let i = 0; i < need[f]; i++) cols.push(f + '#' + i); });
    const cw = Math.min(64, 440 / cols.length), x0 = 170;
    const rowY = i => 70 + i * 70;
    let s = '';
    const k1 = seg(t, 0, 1), k2 = seg(t, 1, 2), k3 = seg(t, 2, 3), k4 = seg(t, 3, 4);
    rows.forEach((r, ri) => {
      s += S.text(110, rowY(ri), r.label, { math: true, size: 22, anchor: 'end' });
      const seen = {};
      r.f.forEach((f, fi) => {
        const occ = seen[f] = (seen[f] || 0) + 1;
        const ci = cols.indexOf(f + '#' + (occ - 1));
        const xs = x0 + fi * (cw + 4), xf = x0 + ci * cw;
        const x = lerp(xs, xf, k2);
        const w = Math.max(cw - 8, tokW(f, 18) + 12);
        s += S.rect(x, rowY(ri) - 18, w, 36, { rx: 10, fill: C.blueL, stroke: C.blue, sw: 1.5, op: k1 });
        s += S.text(x + w / 2, rowY(ri) + 1, f, { math: true, size: 18, op: k1 });
      });
    });
    const yL = rowY(rows.length) + 20;
    if (k3 > 0) {
      cols.forEach((c, ci) => {
        const x = x0 + ci * cw;
        s += S.rect(x - 3, 46, cw - 2, yL - 40, { rx: 10, fill: 'none', stroke: C.orange, sw: 2, dash: '5 4', op: k3 * (1 - k4 * 0.6) });
        const f = c.split('#')[0], w = Math.max(cw - 8, tokW(f, 18) + 12);
        const y = lerp(rowY(0), yL, k3);
        s += S.rect(x, y - 18, w, 36, { rx: 10, fill: C.orangeL, stroke: C.orange, sw: 1.5, op: k3 });
        s += S.text(x + w / 2, y + 1, f, { math: true, size: 18, op: k3 });
      });
      s += S.text(110, yL, 'LCM', { size: 18, anchor: 'end', fill: C.orange, op: k3, weight: 800 });
    }
    if (k4 > 0) s += S.g(mathRow(320, yL + 62, [__t('LCM = ', "කු.පො.ගු. =", "பொ.ம.சி. =") + p.result], { anchor: 'middle', size: 24, fill: C.teal }), { op: k4 });
    return s;
  }
};

/* ---------- balance scale for linear equations ---------- */
VIZ.balance = {
  defaults: { a: 2, b: 3, c: 11 },
  caps: p => [
    __t(`The scale balances: ${p.a}x + ${p.b} = ${p.c}. Each box is x, each disc is 1.`, `තරාදිය සමතුලිතයි: ${p.a}x + ${p.b} = ${p.c}. සෑම පෙට්ටියක්ම x ද, සෑම තැටියක්ම 1 ද වේ.`, `தராசு சமநிலையில் உள்ளது: ${p.a}x + ${p.b} = ${p.c}. ஒவ்வொரு பெட்டியும் x, ஒவ்வொரு வட்டத்தட்டும் 1.`),
    __t(`Take ${p.b} discs off both sides. It still balances: ${p.a}x = ${p.c - p.b}.`, `දෙපැත්තෙන්ම තැටි ${p.b} ක් ඉවත් කරන්න. තවමත් සමතුලිතයි: ${p.a}x = ${p.c - p.b}.`, `இரு பக்கங்களிலிருந்தும் ${p.b} வட்டத்தட்டுகளை அகற்றுக. இன்னும் சமநிலையில்: ${p.a}x = ${p.c - p.b}.`),
    __t(`Share both sides into ${p.a} equal groups: x = ${p.c - p.b} ÷ ${p.a}.`, `දෙපැත්තම සමාන කාණ්ඩ ${p.a} කට බෙදන්න: x = ${p.c - p.b} ÷ ${p.a}.`, `இரு பக்கங்களையும் ${p.a} சம கூட்டங்களாகப் பிரிக்க: x = ${p.c - p.b} ÷ ${p.a}.`),
    __t(`So x = ${(p.c - p.b) / p.a}. Check: ${p.a} × ${(p.c - p.b) / p.a} + ${p.b} = ${p.c}.`, `එබැවින් x = ${(p.c - p.b) / p.a}. පරීක්ෂාව: ${p.a} × ${(p.c - p.b) / p.a} + ${p.b} = ${p.c}.`, `எனவே x = ${(p.c - p.b) / p.a}. சரிபார்த்தல்: ${p.a} × ${(p.c - p.b) / p.a} + ${p.b} = ${p.c}.`)
  ],
  draw(t, p) {
    const { a, b, c } = p, x = (c - b) / a;
    const k1 = seg(t, 0, 1), k2 = seg(t, 1, 2), k3 = seg(t, 2, 3);
    let s = '';
    s += S.poly([[320, 330], [300, 370], [340, 370]], { fill: C.ink, stroke: 'none' });
    s += S.line(320, 330, 320, 150, { sw: 6, stroke: C.ink });
    s += S.line(110, 150, 530, 150, { sw: 7, stroke: C.ink });
    [170, 470].forEach(px => {
      s += S.line(px - 60, 150, px - 75, 280, { sw: 1.5, stroke: C.muted }) + S.line(px + 60, 150, px + 75, 280, { sw: 1.5, stroke: C.muted });
      s += S.path(`M${px - 95},280 Q${px},320 ${px + 95},280 Z`, { fill: C.soft, stroke: C.ink, sw: 2 });
    });
    // left pan: a boxes + b discs; right: c discs
    for (let i = 0; i < a; i++) {
      const gx = lerp(0, (i - (a - 1) / 2) * 16, k2);
      const bx = 110 + i * 46 + gx - (a > 2 ? 20 : 0), by = 236;
      const show = i === 0 || k3 < 1 ? 1 : 1 - k3;
      s += S.rect(bx, by, 40, 40, { rx: 6, fill: C.blueL, stroke: C.blue, sw: 2, op: show });
      s += S.text(bx + 20, by + 21, 'x', { math: true, italic: true, size: 20, op: show });
    }
    for (let j = 0; j < b; j++) {
      const dx = 210 + (j % 2) * 26, dy = 262 - Math.floor(j / 2) * 26 - k1 * 120;
      s += S.circle(dx, dy, 12, { fill: C.orange, stroke: C.ink, sw: 1.5, op: 1 - k1 });
    }
    const per = Math.ceil(c / 2);
    for (let j = 0; j < c; j++) {
      const removed = j >= c - b;
      let dx = 410 + (j % per) * 22 - (per > 5 ? 20 : 0), dy = 266 - Math.floor(j / per) * 26;
      if (!removed && k2 > 0) {
        const grp = Math.floor(j / ((c - b) / a));
        dx += (grp - (a - 1) / 2) * 14 * k2;
      }
      const op = removed ? 1 - k1 : (k3 > 0 && Math.floor(j / ((c - b) / a)) > 0 ? 1 - k3 : 1);
      s += S.circle(dx, removed ? dy - k1 * 120 : dy, 10, { fill: C.orange, stroke: C.ink, sw: 1.5, op });
    }
    const eq = k3 > 0 ? `x = ${x}` : k1 > 0.5 ? `${a}x = ${c - b}` : `${a}x + ${b} = ${c}`;
    s += S.pill(320, 60, eq, { math: true, size: 24, w: 220, color: k3 > 0 ? C.teal : C.ink });
    return s;
  }
};
