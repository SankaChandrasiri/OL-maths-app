/* Data, sets, probability, logarithms and solids */

/* ---------- grouped data: mid-values and the mean ---------- */
VIZ.hist = {
  defaults: {
    cls: [[0, 10, 3], [10, 20, 5], [20, 30, 8], [30, 40, 6], [40, 50, 3]]
  },
  caps(p) {
    const cls = p.cls, N = cls.reduce((a, c) => a + c[2], 0);
    const fx = cls.reduce((a, c) => a + c[2] * (c[0] + c[1]) / 2, 0);
    if (p.mode === 'mid') return [
      __t('A frequency distribution with class intervals of width 10.', "පන්ති ප්‍රාන්තරවල පළල 10 වූ සංඛ්‍යාත ව්‍යාප්තියක්.", "அகலம் 10 ஆகவுள்ள வகுப்பாயிடைகளுடைய மீடிறன் பரம்பல்."),
      __t('The mid-value of a class is half-way between its limits: (lower + upper) ÷ 2.', "පන්තියක මධ්‍ය අගය එහි සීමා දෙක අතර මැද ය: (පහළ + ඉහළ) ÷ 2.", "ஒரு வகுப்பின் நடுப்பெறுமானம் அதன் எல்லைகளுக்கு நடுவில் உள்ளது: (கீழ் + மேல்) ÷ 2."),
      __t('For 20 – 30 the mid-value is (20 + 30) ÷ 2 = 25. We treat every value in the class as 25.', "20 – 30 සඳහා මධ්‍ය අගය (20 + 30) ÷ 2 = 25. පන්තියේ සෑම අගයක්ම 25 ලෙස සලකමු.", "20 – 30 இற்கு நடுப்பெறுமானம் (20 + 30) ÷ 2 = 25. வகுப்பிலுள்ள ஒவ்வொரு பெறுமானத்தையும் 25 ஆகக் கருதுகிறோம்.")
    ];
    if (p.mode === 'assumed') {
      const A = 25, fd = cls.reduce((a, c) => a + c[2] * ((c[0] + c[1]) / 2 - A), 0);
      return [
        __t('Use an assumed mean A = 25 to make the numbers smaller.', "සංඛ්‍යා කුඩා කිරීමට උපකල්පිත මධ්‍යන්‍යය A = 25 භාවිත කරන්න.", "எண்களைச் சிறிதாக்க உத்தேச இடை A = 25 ஐப் பயன்படுத்துக."),
        __t('Find each deviation d = mid-value − 25.', "එක් එක් අපගමනය සොයන්න: d = මධ්‍ය අගය − 25.", "ஒவ்வொரு விலகல் d = நடுப்பெறுமானம் − 25 ஐயும் காண்க."),
        __t(`Multiply by the frequency and add: Σfd = ${fd}.`, `සංඛ්‍යාතයෙන් ගුණ කර එකතු කරන්න: Σfd = ${fd}.`, `மீடிறனால் பெருக்கிக் கூட்டுக: Σfd = ${fd}.`),
        __t(`Mean = A + Σfd ÷ Σf = 25 + ${fd} ÷ ${N} = ${fmt(A + fd / N, 2)}.`, `මධ්‍යන්‍යය = A + Σfd ÷ Σf = 25 + ${fd} ÷ ${N} = ${fmt(A + fd / N, 2)}.`, `இடை = A + Σfd ÷ Σf = 25 + ${fd} ÷ ${N} = ${fmt(A + fd / N, 2)}.`)
      ];
    }
    return [
      __t('Find the mean of this grouped data.', "මෙම සමූහිත දත්තවල මධ්‍යන්‍යය සොයන්න.", "இக்கூட்டமாக்கிய தரவுகளின் இடையைக் காண்க."),
      __t('Mark the mid-value x of each class.', "එක් එක් පන්තියේ මධ්‍ය අගය x ලකුණු කරන්න.", "ஒவ்வொரு வகுப்பினதும் நடுப்பெறுமானம் x ஐக் குறிக்க."),
      __t(`Multiply each mid-value by its frequency and add: Σfx = ${fx}.`, `එක් එක් මධ්‍ය අගය එහි සංඛ්‍යාතයෙන් ගුණ කර එකතු කරන්න: Σfx = ${fx}.`, `ஒவ்வொரு நடுப்பெறுமானத்தையும் அதன் மீடிறனால் பெருக்கிக் கூட்டுக: Σfx = ${fx}.`),
      __t(`Mean = Σfx ÷ Σf = ${fx} ÷ ${N} = ${fmt(fx / N, 2)}. It is the balance point of the histogram.`, `මධ්‍යන්‍යය = Σfx ÷ Σf = ${fx} ÷ ${N} = ${fmt(fx / N, 2)}. එය ජාල රේඛයේ තුලන ලක්ෂ්‍යයයි.`, `இடை = Σfx ÷ Σf = ${fx} ÷ ${N} = ${fmt(fx / N, 2)}. இது இடைவரைபின் சமநிலைப் புள்ளி.`)
    ];
  },
  draw(t, p) {
    const cls = p.cls, N = cls.reduce((a, c) => a + c[2], 0);
    const fx = cls.reduce((a, c) => a + c[2] * (c[0] + c[1]) / 2, 0), mean = fx / N;
    const A = axes({ xmin: 0, xmax: 50, ymin: 0, ymax: 9, x0: 50, y0: 40, w: 330, h: 290, step: 10, ystep: 1 });
    let s = A.grid;
    const k1 = seg(t, 0, 1), k2 = seg(t, 1, 2), k3 = seg(t, 2, 3);
    cls.forEach((c, i) => {
      const x = A.X(c[0]), w = A.X(c[1]) - A.X(c[0]), h = A.Y(0) - A.Y(c[2]);
      s += S.rect(x, A.Y(c[2]), w, h, { fill: C.blueL, stroke: C.blue, sw: 2 });
      const mx = A.X((c[0] + c[1]) / 2);
      s += S.dot([mx, A.Y(c[2])], { r: 5, fill: C.coral, op: k1 });
      s += S.line(mx, A.Y(c[2]), mx, A.Y(0), { stroke: C.coral, sw: 1.5, dash: '4 4', op: k1 });
    });
    s += S.text(385, A.Y(0) + 30, __t('class', 'පන්තිය', 'வகுப்பு'), { size: 12, fill: C.muted, anchor: 'end' });
    // table
    const tx = 400;
    const assumed = p.mode === 'assumed';
    const head = assumed ? ['class', 'f', 'x', 'd', 'fd'] : ['class', 'f', 'x', 'fx'];
    const cw = assumed ? [62, 30, 34, 36, 40] : [70, 36, 40, 54];
    let xx = tx;
    head.forEach((h, j) => { s += S.text(xx + cw[j] / 2, 52, h, { size: 13, fill: C.muted }); xx += cw[j]; });
    cls.forEach((c, i) => {
      const y = 82 + i * 30, mid = (c[0] + c[1]) / 2;
      const cells = assumed ? [`${c[0]}–${c[1]}`, c[2], mid, mid - 25, c[2] * (mid - 25)] : [`${c[0]}–${c[1]}`, c[2], mid, c[2] * mid];
      const ops = assumed ? [1, 1, k1, k1, k2] : [1, 1, k1, k2];
      let x2 = tx;
      cells.forEach((v, j) => { s += S.text(x2 + cw[j] / 2, y, String(v), { size: 14, op: ops[j], weight: 500 }); x2 += cw[j]; });
    });
    const ty = 82 + cls.length * 30 + 6;
    s += S.line(tx, ty - 10, 630, ty - 10, { stroke: C.grid, sw: 1.5 });
    if (p.mode !== 'mid') {
      const tot = assumed ? cls.reduce((a, c) => a + c[2] * ((c[0] + c[1]) / 2 - 25), 0) : fx;
      s += S.text(tx + cw[0] / 2, ty + 10, 'Σ', { size: 15 }) + S.text(tx + cw[0] + cw[1] / 2, ty + 10, String(N), { size: 14 });
      s += S.text(630 - cw[cw.length - 1] / 2, ty + 10, String(tot), { size: 14, op: k2, fill: C.teal });
      s += S.line(A.X(mean), 40, A.X(mean), A.Y(0), { stroke: C.teal, sw: 3, op: k3 });
      s += S.poly([[A.X(mean), A.Y(0)], [A.X(mean) - 12, A.Y(0) + 20], [A.X(mean) + 12, A.Y(0) + 20]], { fill: C.teal, stroke: 'none', op: k3 });
      s += S.pill(510, 360, __t('mean ≈ ', "මධ්‍යන්‍යය ≈", "இடை ≈") + fmt(mean, 2), { size: 18, w: 180, color: C.teal, op: k3 });
    } else {
      s += S.pill(510, 330, '(20 + 30) ÷ 2 = 25', { size: 16, w: 200, color: C.teal, op: k2 });
    }
    return s;
  }
};

/* ---------- Venn diagrams ---------- */
function venn(o = {}) {
  const U = [70, 60, 380, 280], A = [220, 200], B = [330, 200], r = 95;
  let s = S.rect(U[0], U[1], U[2], U[3], { fill: C.paper, stroke: C.ink, sw: 2.5, rx: 6 });
  s += S.text(U[0] + 16, U[1] + 20, 'ε', { math: true, size: 20 });
  if (o.shade) s += o.shade(A, B, r, U);
  s += S.circle(A[0], A[1], r, { stroke: C.blue, sw: 2.5 }) + S.circle(B[0], B[1], r, { stroke: C.orange, sw: 2.5 });
  s += S.text(A[0] - 70, A[1] - 90, 'A', { size: 20, fill: C.blue }) + S.text(B[0] + 70, B[1] - 90, 'B', { size: 20, fill: '#9A5B00' });
  return { s, A, B, r, U };
}
VIZ.venn = {
  caps(p) {
    if (p.mode === 'count') return [
      __t('A class: 18 study Science (A), 15 study Art (B) and 6 study both.', "පන්තියක: 18 දෙනෙක් විද්‍යාව (A), 15 දෙනෙක් චිත්‍ර (B) සහ 6 දෙනෙක් දෙකම හදාරති.", "ஒரு வகுப்பில்: 18 பேர் விஞ்ஞானம் (A), 15 பேர் சித்திரம் (B), 6 பேர் இரண்டையும் கற்கின்றனர்."),
      __t('Put the 6 who study both in the overlap A ∩ B first.', "දෙකම හදාරන 6 දෙනා පළමුව A ∩ B පොදු ප්‍රදේශයේ තබන්න.", "முதலில் இரண்டையும் கற்கும் 6 பேரையும் பொதுப் பகுதி A ∩ B இல் இடுக."),
      __t('Only Science: 18 − 6 = 12. Only Art: 15 − 6 = 9.', "විද්‍යාව පමණක්: 18 − 6 = 12. චිත්‍ර පමණක්: 15 − 6 = 9.", "விஞ்ஞானம் மாத்திரம்: 18 − 6 = 12. சித்திரம் மாத்திரம்: 15 − 6 = 9."),
      'n(A ∪ B) = 12 + 6 + 9 = 27 = n(A) + n(B) − n(A ∩ B) = 18 + 15 − 6.'
    ];
    return [
      __t('Two sets A and B inside the universal set ε.', "සර්වත්‍ර කුලකය ε තුළ A සහ B කුලක දෙකක්.", "அகிலத் தொடை ε இனுள் A, B ஆகிய இரண்டு தொடைகள்."),
      __t('A ∩ B (A intersection B): elements in both A and B.', "A ∩ B (A ඡේදනය B): A සහ B දෙකටම අයත් අවයව.", "A ∩ B (A இடைவெட்டு B): A இலும் B இலும் உள்ள மூலகங்கள்."),
      __t('A ∪ B (A union B): elements in A or B or both.', "A ∪ B (A මේලය B): A හෝ B හෝ දෙකටම අයත් අවයව.", "A ∪ B (A ஒன்றிப்பு B): A இலோ B இலோ இரண்டிலுமோ உள்ள மூலகங்கள்."),
      __t("A' (complement of A): elements of ε that are not in A.", "A' (A හි අනුපූරකය): A ට අයත් නොවන ε හි අවයව.", "A' (A இன் நிரப்பி): A இல் இல்லாத ε இன் மூலகங்கள்."),
      __t("A ∩ B': elements in A but not in B.", "A ∩ B': A ට අයත් නමුත් B ට අයත් නොවන අවයව.", "A ∩ B': A இல் உள்ள, ஆனால் B இல் இல்லாத மூலகங்கள்.")
    ];
  },
  draw(t, p) {
    if (p.mode === 'count') {
      const v = venn();
      let s = v.s;
      const k1 = seg(t, 0, 1), k2 = seg(t, 1, 2), k3 = seg(t, 2, 3);
      const dots = (cx, cy, n, col, op) => { let o = ''; for (let i = 0; i < n; i++) o += S.circle(cx + ((i % 3) - 1) * 16, cy + (Math.floor(i / 3) - (Math.ceil(n / 3) - 1) / 2) * 16, 5.5, { fill: col, stroke: 'none', op }); return o; };
      s += dots(275, 200, 6, C.purple, k1) + S.text(275, 270, '6', { size: 18, op: k1 });
      s += dots(175, 200, 12, C.blue, k2) + S.text(175, 270, '12', { size: 18, op: k2 });
      s += dots(375, 200, 9, '#C98612', k2) + S.text(375, 270, '9', { size: 18, op: k2 });
      s += S.pill(540, 160, 'n(A) = 18', { size: 15, w: 140 }) + S.pill(540, 200, 'n(B) = 15', { size: 15, w: 140 }) + S.pill(540, 240, 'n(A ∩ B) = 6', { size: 15, w: 140 });
      s += S.pill(320, 375, 'n(A ∪ B) = 18 + 15 − 6 = 27', { size: 17, w: 340, color: C.teal, op: k3 });
      return s;
    }
    const step = Math.min(4, Math.max(1, Math.ceil(t - 1e-6)));
    const k = seg(t, step - 1, step);
    const shade = (A, B, r, U) => {
      const cA = `<circle cx="${A[0]}" cy="${A[1]}" r="${r}"/>`, cB = `<circle cx="${B[0]}" cy="${B[1]}" r="${r}"/>`;
      const full = S.rect(U[0], U[1], U[2], U[3], { fill: C.teal, stroke: 'none', fop: 0.45 * k });
      if (t < 0.01) return '';
      if (step === 1) return clip(cA, clip(cB, full));
      if (step === 2) return clip(cA, full) + clip(cB, full);
      if (step === 3) return `<defs><mask id="mA"><rect x="0" y="0" width="640" height="400" fill="white"/><circle cx="${A[0]}" cy="${A[1]}" r="${r}" fill="black"/></mask></defs><g mask="url(#mA)">${full}</g>`;
      return `<defs><mask id="mB"><rect x="0" y="0" width="640" height="400" fill="white"/><circle cx="${B[0]}" cy="${B[1]}" r="${r}" fill="black"/></mask></defs><g mask="url(#mB)">${clip(cA, full)}</g>`;
    };
    const v = venn({ shade });
    const lab = ['', 'A ∩ B', 'A ∪ B', "A'", "A ∩ B'"][step];
    return v.s + S.pill(540, 200, lab, { size: 22, w: 140, color: C.teal, op: t > 0 ? 1 : 0 });
  }
};

/* ---------- set builder notation ---------- */
VIZ.setbuilder = {
  caps: () => [
    __t('Look at the whole numbers from 1 to 20.', "1 සිට 20 දක්වා පූර්ණ සංඛ්‍යා බලන්න.", "1 இலிருந்து 20 வரையான முழு எண்களைப் பார்க்க."),
    __t('Set builder notation describes a set by a rule: A = {x : x is a prime number, x < 20}.', "කුලක ජනක ස්වරූපය නීතියකින් කුලකයක් විස්තර කරයි: A = {x : x ප්‍රථමක සංඛ්‍යාවකි, x < 20}.", "விதிமுறைக் குறியீடு ஒரு தொடையை விதியால் விவரிக்கிறது: A = {x : x ஒரு முதன்மை எண், x < 20}."),
    __t('Pick out every number that follows the rule.', "නීතිය අනුගමනය කරන සෑම සංඛ්‍යාවක්ම තෝරන්න.", "விதியைப் பின்பற்றும் ஒவ்வோர் எண்ணையும் தெரிவுசெய்க."),
    __t('A = {2, 3, 5, 7, 11, 13, 17, 19}, so n(A) = 8.', "A = {2, 3, 5, 7, 11, 13, 17, 19}, එබැවින් n(A) = 8.", "A = {2, 3, 5, 7, 11, 13, 17, 19}; எனவே n(A) = 8.")
  ],
  draw(t) {
    const pr = [2, 3, 5, 7, 11, 13, 17, 19];
    let s = '';
    const k1 = seg(t, 0, 1), k2 = seg(t, 1, 2), k3 = seg(t, 2, 3);
    s += S.pill(320, 50, __t('A = { x : x is prime, x < 20 }', "A = { x : x ප්‍රථමකයකි, x < 20 }", "A = { x : x முதன்மை எண், x < 20 }"), { math: true, size: 20, w: 380, op: k1 });
    for (let i = 1; i <= 20; i++) {
      const col = (i - 1) % 10, row = Math.floor((i - 1) / 10);
      const x = 80 + col * 54, y = 130 + row * 70;
      const isP = pr.includes(i), on = isP ? lin(k2, pr.indexOf(i) / 8, (pr.indexOf(i) + 1) / 8) : 0;
      s += S.rect(x - 22, y - 22, 44, 44, { rx: 10, fill: on > 0 ? C.teal : C.soft, stroke: on > 0 ? C.teal : C.grid, sw: 1.5, fop: 0.2 + 0.8 * on });
      s += S.text(x, y + 1, String(i), { size: 17, fill: on > 0.5 ? C.paper : C.ink, op: isP || k2 < 1 ? 1 : 0.45 });
    }
    s += S.pill(320, 340, 'A = {2, 3, 5, 7, 11, 13, 17, 19}', { math: true, size: 19, w: 400, color: C.teal, op: k3 });
    return s;
  }
};

/* ---------- probability ---------- */
function dieFace(x, y, n, size = 54, o = {}) {
  const pips = { 1: [[0, 0]], 2: [[-1, -1], [1, 1]], 3: [[-1, -1], [0, 0], [1, 1]], 4: [[-1, -1], [1, -1], [-1, 1], [1, 1]], 5: [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]], 6: [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]] }[n];
  let s = S.rect(x - size / 2, y - size / 2, size, size, { rx: size * 0.18, fill: o.fill || C.paper, stroke: o.stroke || C.ink, sw: 2 });
  pips.forEach(([a, b]) => { s += S.circle(x + a * size * 0.26, y + b * size * 0.26, size * 0.08, { fill: o.pip || C.ink, stroke: 'none' }); });
  return s;
}
VIZ.prob = {
  caps(p) {
    switch (p.mode) {
      case 'die': return [
        __t('Roll a fair die. There are 6 equally likely outcomes. This is the sample space.', "නැඹුරු නොවූ දාදු කැටයක් පෙරළන්න. සමසේ භව්‍ය ප්‍රතිඵල 6 ක් ඇත. මෙය නියැදි අවකාශයයි.", "நியாயமான தாயக்கட்டையை உருட்டுக. சமவாய்ப்புள்ள 6 பேறுகள் உள்ளன. இதுவே மாதிரிவெளி."),
        __t('Event A: getting an even number. A = {2, 4, 6}.', "A සිද්ධිය: ඉරට්ටේ සංඛ්‍යාවක් ලැබීම. A = {2, 4, 6}.", "நிகழ்ச்சி A: இரட்டை எண் கிடைத்தல். A = {2, 4, 6}."),
        __t('P(A) = number of outcomes in A ÷ number in the sample space = 3/6 = 1/2.', "P(A) = A හි ප්‍රතිඵල ගණන ÷ නියැදි අවකාශයේ ප්‍රතිඵල ගණන = 3/6 = 1/2.", "P(A) = A இலுள்ள பேறுகளின் எண்ணிக்கை ÷ மாதிரிவெளியிலுள்ளவற்றின் எண்ணிக்கை = 3/6 = 1/2.")
      ];
      case 'events': return [
        __t('Roll a die. A = even number = {2, 4, 6}. B = number greater than 3 = {4, 5, 6}.', "දාදු කැටයක් පෙරළන්න. A = ඉරට්ටේ සංඛ්‍යාවක් = {2, 4, 6}. B = 3 ට වැඩි සංඛ්‍යාවක් = {4, 5, 6}.", "தாயக்கட்டையை உருட்டுக. A = இரட்டை எண் = {2, 4, 6}. B = 3 இலும் பெரிய எண் = {4, 5, 6}."),
        __t('A ∩ B = {4, 6}: both happen. P(A ∩ B) = 2/6 = 1/3.', "A ∩ B = {4, 6}: දෙකම සිදු වේ. P(A ∩ B) = 2/6 = 1/3.", "A ∩ B = {4, 6}: இரண்டும் நிகழும். P(A ∩ B) = 2/6 = 1/3."),
        __t('A ∪ B = {2, 4, 5, 6}: at least one happens. P(A ∪ B) = 4/6 = 2/3.', "A ∪ B = {2, 4, 5, 6}: අවම වශයෙන් එකක් සිදු වේ. P(A ∪ B) = 4/6 = 2/3.", "A ∪ B = {2, 4, 5, 6}: குறைந்தது ஒன்று நிகழும். P(A ∪ B) = 4/6 = 2/3."),
        __t('Check: P(A ∪ B) = P(A) + P(B) − P(A ∩ B) = 3/6 + 3/6 − 2/6 = 4/6.', "පරීක්ෂාව: P(A ∪ B) = P(A) + P(B) − P(A ∩ B) = 3/6 + 3/6 − 2/6 = 4/6.", "சரிபார்த்தல்: P(A ∪ B) = P(A) + P(B) − P(A ∩ B) = 3/6 + 3/6 − 2/6 = 4/6.")
      ];
      case 'grid': return [
        __t('Roll two dice. A grid shows all 6 × 6 = 36 equally likely outcomes.', "දාදු කැට දෙකක් පෙරළන්න. කොටු දැලක සමසේ භව්‍ය ප්‍රතිඵල 6 × 6 = 36 ම පෙන්වයි.", "இரண்டு தாயக்கட்டைகளை உருட்டுக. நெய்யரி சமவாய்ப்புள்ள 6 × 6 = 36 பேறுகளையும் காட்டும்."),
        __t('Event: the total is 7. Mark each square whose numbers add to 7.', "සිද්ධිය: එකතුව 7. සංඛ්‍යාවල එකතුව 7 වන සෑම කොටුවක්ම ලකුණු කරන්න.", "நிகழ்ச்சி: கூட்டுத்தொகை 7. எண்களின் கூட்டுத்தொகை 7 ஆகவுள்ள ஒவ்வொரு சதுரத்தையும் குறிக்க."),
        __t('There are 6 such squares. P(total = 7) = 6/36 = 1/6.', "එවැනි කොටු 6 ක් ඇත. P(එකතුව = 7) = 6/36 = 1/6.", "அத்தகைய 6 சதுரங்கள் உள்ளன. P(கூட்டுத்தொகை = 7) = 6/36 = 1/6.")
      ];
      case 'indep': return [
        __t('Toss a coin and roll a die. The coin result does not affect the die: they are independent events.', "කාසියක් උඩ දමා දාදු කැටයක් පෙරළන්න. කාසියේ ප්‍රතිඵලය දාදු කැටයට බල නොපායි: ඒවා ස්වායත්ත සිද්ධි ය.", "ஒரு நாணயத்தைச் சுண்டி ஒரு தாயக்கட்டையை உருட்டுக. நாணயப் பெறுபேறு தாயக்கட்டையைப் பாதிக்காது: அவை சாராத நிகழ்ச்சிகள்."),
        __t('The grid has 2 × 6 = 12 outcomes. Mark "head and 6".', "කොටු දැලේ ප්‍රතිඵල 2 × 6 = 12 ක් ඇත. \"සිරස සහ 6\" ලකුණු කරන්න.", "நெய்யரியில் 2 × 6 = 12 பேறுகள். \"தலையும் 6 உம்\" ஐக் குறிக்க."),
        __t('P(H and 6) = 1/12 = 1/2 × 1/6. For independent events, P(A ∩ B) = P(A) × P(B).', "P(H සහ 6) = 1/12 = 1/2 × 1/6. ස්වායත්ත සිද්ධි සඳහා P(A ∩ B) = P(A) × P(B).", "P(H உம் 6 உம்) = 1/12 = 1/2 × 1/6. சாராத நிகழ்ச்சிகளுக்கு P(A ∩ B) = P(A) × P(B).")
      ];
      case 'tree': return [
        __t('A bag has 3 red and 2 blue balls. Take one, put it back, then take another.', "බෑගයක රතු බෝල 3 ක් සහ නිල් බෝල 2 ක් ඇත. එකක් ගෙන ආපසු දමා, තවත් එකක් ගන්න.", "ஒரு பையில் 3 சிவப்பு, 2 நீலப் பந்துகள். ஒன்றை எடுத்து மீண்டும் வைத்து, பின்னர் இன்னொன்றை எடுக்க."),
        __t('First draw: P(red) = 3/5, P(blue) = 2/5.', "පළමු වර: P(රතු) = 3/5, P(නිල්) = 2/5.", "முதல் எடுப்பு: P(சிவப்பு) = 3/5, P(நீலம்) = 2/5."),
        __t('Second draw: the same probabilities, because the ball was put back.', "දෙවන වර: බෝලය ආපසු දැමූ බැවින් සම්භාවිතා එලෙසම ය.", "இரண்டாவது எடுப்பு: பந்து மீண்டும் வைக்கப்பட்டதால் அதே நிகழ்தகவுகள்."),
        __t('Multiply along each branch: P(red, red) = 3/5 × 3/5 = 9/25.', "එක් එක් අත්ත දිගේ ගුණ කරන්න: P(රතු, රතු) = 3/5 × 3/5 = 9/25.", "ஒவ்வொரு கிளை வழியேயும் பெருக்குக: P(சிவப்பு, சிவப்பு) = 3/5 × 3/5 = 9/25."),
        __t('The four outcomes add to 1: 9/25 + 6/25 + 6/25 + 4/25 = 25/25.', "ප්‍රතිඵල හතරේ එකතුව 1 කි: 9/25 + 6/25 + 6/25 + 4/25 = 25/25.", "நான்கு பேறுகளினதும் கூட்டுத்தொகை 1: 9/25 + 6/25 + 6/25 + 4/25 = 25/25.")
      ];
    }
  },
  draw(t, p) {
    let s = '';
    const k = i => seg(t, i, i + 1);
    if (p.mode === 'die' || p.mode === 'events') {
      const A = [2, 4, 6], B = [4, 5, 6];
      for (let n = 1; n <= 6; n++) {
        const x = 90 + (n - 1) * 92, y = 120;
        let fill = C.paper;
        if (p.mode === 'die' && A.includes(n) && t > 0) fill = C.tealL;
        if (p.mode === 'events') {
          const st = Math.ceil(t - 1e-6);
          if (st === 1 && A.includes(n) && B.includes(n)) fill = C.purpleL;
          if (st >= 2 && (A.includes(n) || B.includes(n))) fill = C.purpleL;
        }
        s += dieFace(x, y, n, 64, { fill });
      }
      if (p.mode === 'die') {
        s += S.pill(320, 240, 'A = {2, 4, 6}', { size: 20, w: 200, op: k(0) });
        s += S.pill(320, 310, 'P(A) = 3/6 = 1/2', { size: 22, w: 240, color: C.teal, op: k(1) });
      } else {
        s += S.text(90, 190, __t('A = even', "A = ඉරට්ටේ", "A = இரட்டை"), { anchor: 'start', size: 16, fill: C.blue }) + S.text(360, 190, __t('B = more than 3', "B = 3 ට වැඩි", "B = 3 இலும் கூடியது"), { anchor: 'start', size: 16, fill: '#9A5B00' });
        s += S.pill(320, 250, 'P(A ∩ B) = 2/6', { size: 19, w: 220, op: k(0) });
        s += S.pill(320, 300, 'P(A ∪ B) = 4/6', { size: 19, w: 220, op: k(1) });
        s += S.pill(320, 350, '3/6 + 3/6 − 2/6 = 4/6', { size: 19, w: 300, color: C.teal, op: k(2) });
      }
      return s;
    }
    if (p.mode === 'grid' || p.mode === 'indep') {
      const rows = p.mode === 'grid' ? 6 : 2, cell = 40, x0 = 120, y0 = 70;
      for (let c = 1; c <= 6; c++) s += S.text(x0 + (c - 0.5) * cell, y0 - 16, String(c), { size: 15, fill: C.orange });
      for (let r = 1; r <= rows; r++) {
        s += S.text(x0 - 18, y0 + (r - 0.5) * cell, p.mode === 'grid' ? String(r) : ['H', 'T'][r - 1], { size: 15, fill: C.blue });
        for (let c = 1; c <= 6; c++) {
          const hit = p.mode === 'grid' ? r + c === 7 : r === 1 && c === 6;
          const order = p.mode === 'grid' ? r - 1 : 0;
          const on = hit ? lin(t, 1 + order / 6 * 0.8, 1 + (order + 1) / 6 * 0.8) : 0;
          const appear = lin(t, ((r - 1) * 6 + c - 1) / (rows * 6) * 0.9, ((r - 1) * 6 + c) / (rows * 6) * 0.9 + 0.05);
          s += S.rect(x0 + (c - 1) * cell + 2, y0 + (r - 1) * cell + 2, cell - 4, cell - 4, { rx: 6, fill: on > 0 ? C.teal : C.soft, fop: 0.25 + 0.75 * on, stroke: C.grid, sw: 1, op: Math.max(appear, t >= 1 ? 1 : 0) });
          s += S.text(x0 + (c - 0.5) * cell, y0 + (r - 0.5) * cell + 1, p.mode === 'grid' ? `${r},${c}` : `${['H', 'T'][r - 1]}${c}`, { size: 11, weight: 500, fill: on > 0.5 ? C.paper : C.muted, op: Math.max(appear, t >= 1 ? 1 : 0) });
        }
      }
      s += S.text(x0 + 3 * cell, y0 - 40, p.mode === 'grid' ? __t('second die', "දෙවන දාදු කැටය", "இரண்டாவது தாயக்கட்டை") : __t('die', 'දාදු කැටය', "தாயக்கட்டை"), { size: 13, fill: C.muted });
      const res = p.mode === 'grid' ? __t('P(total 7) = 6/36 = 1/6', "P(එකතුව 7) = 6/36 = 1/6", "P(கூட்டுத்தொகை 7) = 6/36 = 1/6") : 'P(H, 6) = 1/12';
      s += S.pill(500, 200, res, { size: 18, w: 240, color: C.teal, op: k(1) });
      return s;
    }
    // tree diagram
    const R = C.coral, Bc = C.blue;
    const root = [60, 200], m1 = [[230, 110], [230, 290]], leaves = [[420, 60], [420, 160], [420, 240], [420, 340]];
    const pr = ['3/5', '2/5'];
    for (let i = 0; i < 2; i++) {
      s += S.partial(root, m1[i], k(0), { stroke: i ? Bc : R, sw: 3 });
      s += S.text((root[0] + m1[i][0]) / 2, (root[1] + m1[i][1]) / 2 + (i ? 16 : -16), pr[i], { size: 15, op: k(0) });
      s += S.circle(m1[i][0], m1[i][1], 14, { fill: i ? Bc : R, stroke: 'none', op: k(0) });
      for (let j = 0; j < 2; j++) {
        const L = leaves[i * 2 + j];
        s += S.partial(m1[i], L, k(1), { stroke: j ? Bc : R, sw: 3 });
        s += S.text((m1[i][0] + L[0]) / 2, (m1[i][1] + L[1]) / 2 + (j ? 14 : -14), pr[j], { size: 14, op: k(1) });
        s += S.circle(L[0], L[1], 12, { fill: j ? Bc : R, stroke: 'none', op: k(1) });
        const num = [9, 6, 6, 4][i * 2 + j];
        const show = i * 2 + j === 0 ? k(2) : k(3);
        s += S.text(445, L[1], `${pr[i]} × ${pr[j]} = ${num}/25`, { size: 15, anchor: 'start', op: show, fill: i * 2 + j === 0 ? C.teal : C.ink });
      }
    }
    s += S.dot(root, { r: 6 });
    return s;
  }
};

/* ---------- logarithms ---------- */
VIZ.log = {
  caps(p) {
    switch (p.mode) {
      case 'index': return [
        __t('Powers of 2: 2⁰ = 1, 2¹ = 2, 2² = 4, 2³ = 8, 2⁴ = 16, 2⁵ = 32.', "2 හි බල: 2⁰ = 1, 2¹ = 2, 2² = 4, 2³ = 8, 2⁴ = 16, 2⁵ = 32.", "2 இன் வலுக்கள்: 2⁰ = 1, 2¹ = 2, 2² = 4, 2³ = 8, 2⁴ = 16, 2⁵ = 32."),
        __t('Index form: 2⁵ = 32. The index (power) is 5.', "දර්ශක ආකාරය: 2⁵ = 32. දර්ශකය (බලය) 5 යි.", "சுட்டி வடிவம்: 2⁵ = 32. சுட்டி (வலு) 5."),
        __t('Logarithm form asks: what power of 2 gives 32? log₂ 32 = 5.', "ලඝුගණක ආකාරය අසන්නේ: 2 හි කුමන බලය 32 ද? log₂ 32 = 5.", "மடக்கை வடிவம் கேட்பது: 2 இன் எந்த வலு 32 ஐத் தரும்? log₂ 32 = 5."),
        __t('In general aⁿ = b  ⇔  logₐ b = n (a > 0, a ≠ 1).', "සාමාන්‍යයෙන් aⁿ = b  ⇔  logₐ b = n (a > 0, a ≠ 1).", "பொதுவாக aⁿ = b  ⇔  logₐ b = n (a > 0, a ≠ 1).")
      ];
      case 'laws': return [
        __t('Multiply 8 × 4 using powers of 2.', "2 හි බල භාවිතයෙන් 8 × 4 ගුණ කරන්න.", "2 இன் வலுக்களைப் பயன்படுத்தி 8 × 4 ஐப் பெருக்குக."),
        __t('8 = 2³ and 4 = 2². Multiplying powers: add the indices.', "8 = 2³ සහ 4 = 2². බල ගුණ කිරීමේදී දර්ශක එකතු කරන්න.", "8 = 2³, 4 = 2². வலுக்களைப் பெருக்கும்போது சுட்டிகளைக் கூட்டுக."),
        '8 × 4 = 2³⁺² = 2⁵ = 32.',
        __t('So log₂(8 × 4) = log₂ 8 + log₂ 4. In general log(mn) = log m + log n, log(m/n) = log m − log n, log mⁿ = n log m.', "එබැවින් log₂(8 × 4) = log₂ 8 + log₂ 4. සාමාන්‍යයෙන් log(mn) = log m + log n, log(m/n) = log m − log n, log mⁿ = n log m.", "எனவே log₂(8 × 4) = log₂ 8 + log₂ 4. பொதுவாக log(mn) = log m + log n, log(m/n) = log m − log n, log mⁿ = n log m.")
      ];
      case 'char': return [
        __t(`Find lg ${p.n}. Write it in scientific notation: ${p.sci}.`, `lg ${p.n} සොයන්න. එය විද්‍යාත්මක අංකනයෙන් ලියන්න: ${p.sci}.`, `lg ${p.n} ஐக் காண்க. அதனை விஞ்ஞானமுறைக் குறிப்பீட்டில் எழுதுக: ${p.sci}.`),
        __t(`It lies between 10^${p.c} and 10^${p.c + 1}, so lg ${p.n} is between ${p.c} and ${p.c + 1}. The whole-number part (characteristic) is ${p.c}.`, `එය 10^${p.c} ත් 10^${p.c + 1} ත් අතර පිහිටන බැවින් lg ${p.n}, ${p.c} ත් ${p.c + 1} ත් අතර ය. පූර්ණ කොටස (පූර්ණාංශය) ${p.c} යි.`, `அது 10^${p.c} இற்கும் 10^${p.c + 1} இற்கும் இடையில் உள்ளது; எனவே lg ${p.n}, ${p.c} இற்கும் ${p.c + 1} இற்கும் இடையில் உள்ளது. முழு எண் பகுதி (சிறப்பெண்) ${p.c}.`),
        __t(`The decimal part (mantissa) comes from the log table for ${p.digits}: 0.${p.mant}.`, `දශම කොටස (දශමාංශය) ${p.digits} සඳහා ලඝුගණක වගුවෙන් ලැබේ: 0.${p.mant}.`, `தசமப் பகுதி (தசமக்கூறு) ${p.digits} இற்கான மடக்கை அட்டவணையிலிருந்து கிடைக்கும்: 0.${p.mant}.`),
        `lg ${p.n} = ${p.c < 0 ? p.cbar : p.c}.${p.mant}`
      ];
    }
  },
  draw(t, p) {
    let s = '';
    const k = i => seg(t, i, i + 1);
    if (p.mode === 'index' || p.mode === 'laws') {
      const x0 = 70, yb = 340;
      for (let n = 0; n <= 5; n++) {
        const v = Math.pow(2, n), h = v * 8.5, x = 40 + n * 62;
        const hl = p.mode === 'index' ? (n === 5 ? k(0) : 0) : (n === 3 || n === 2 ? k(0) : 0) + (n === 5 ? k(1) : 0);
        s += S.rect(x, yb - h, 46, h, { fill: hl > 0.5 ? C.orange : C.blueL, stroke: C.blue, sw: 2 });
        s += S.text(x + 23, yb - h - 14, String(v), { size: 15, weight: 700 });
        s += S.text(x + 23, yb + 20, '2' + '⁰¹²³⁴⁵'[n], { math: true, size: 18 });
      }
      if (p.mode === 'index') {
        s += S.pill(520, 110, '2⁵ = 32', { math: true, size: 22, w: 160, op: k(0) });
        s += S.pill(520, 170, 'log₂ 32 = 5', { math: true, size: 22, w: 180, color: C.teal, op: k(1) });
        s += S.pill(520, 240, 'aⁿ = b ⇔ logₐ b = n', { math: true, size: 17, w: 220, op: k(2) });
      } else {
        s += S.pill(520, 110, '8 × 4 = 2³ × 2²', { math: true, size: 20, w: 210 });
        s += S.pill(520, 170, '= 2³⁺² = 2⁵ = 32', { math: true, size: 20, w: 210, op: k(1) });
        s += S.pill(520, 240, 'log mn = log m + log n', { math: true, size: 16, w: 220, color: C.teal, op: k(2) });
      }
      return s;
    }
    // characteristic on a log scale
    const X = e => 80 + (e - p.c + 1) * 160;
    s += S.line(60, 200, 600, 200, { sw: 2.5 });
    for (let e = p.c - 1; e <= p.c + 2; e++) {
      s += S.line(X(e), 188, X(e), 212, { sw: 2.5 });
      s += S.text(X(e), 236, '10' + (e < 0 ? '⁻' : '') + '⁰¹²³⁴⁵⁶⁷⁸⁹'[Math.abs(e)], { math: true, size: 18 });
      s += S.text(X(e), 168, e < 0 ? '−' + Math.abs(e) : String(e), { size: 14, fill: C.muted, op: k(0) });
    }
    const lv = p.c + p.mant / Math.pow(10, String(p.mant).length);
    s += S.rect(X(p.c), 192, X(p.c + 1) - X(p.c), 16, { fill: C.orange, stroke: 'none', op: k(0) * 0.6 });
    s += S.dot([X(lv), 200], { r: 8, fill: C.coral, op: k(1) });
    s += S.text(X(lv), 270, p.n, { math: true, size: 20, fill: C.coral, op: k(1) });
    s += S.pill(320, 70, p.sci, { math: true, size: 20, w: 220 });
    s += S.pill(320, 340, 'lg ' + p.n + ' = ' + (p.c < 0 ? p.cbar : p.c) + '.' + p.mant, { math: true, size: 22, w: 280, color: C.teal, op: k(2) });
    return s;
  }
};

/* ---------- solids: surface area and volume ---------- */
VIZ.solid = {
  caps(p) {
    switch (p.mode) {
      case 'cylnet': return [
        __t('A closed cylinder with radius r = 7 cm and height h = 10 cm.', "අරය r = 7 cm සහ උස h = 10 cm වූ සංවෘත සිලින්ඩරයක්.", "ஆரை r = 7 cm உம் உயரம் h = 10 cm உம் உடைய மூடிய உருளை."),
        __t('Cut along the side and unroll the curved surface. It becomes a rectangle.', "පැත්ත දිගේ කපා වක්‍ර පෘෂ්ඨය දිග හරින්න. එය සෘජුකෝණාස්‍රයක් වේ.", "பக்கம் வழியே வெட்டி வளைபரப்பை விரிக்க. அது ஒரு செவ்வகமாகும்."),
        __t('The rectangle is as long as the circumference: 2πr = 44 cm. Area = 2πrh = 44 × 10 = 440 cm².', "සෘජුකෝණාස්‍රයේ දිග පරිධියට සමාන ය: 2πr = 44 cm. වර්ගඵලය = 2πrh = 44 × 10 = 440 cm².", "செவ்வகத்தின் நீளம் பரிதிக்குச் சமம்: 2πr = 44 cm. பரப்பளவு = 2πrh = 44 × 10 = 440 cm²."),
        __t('Add the two circles: 2πr² = 2 × 154 = 308 cm². Total surface area = 2πrh + 2πr² = 748 cm².', "වෘත්ත දෙක එකතු කරන්න: 2πr² = 2 × 154 = 308 cm². මුළු පෘෂ්ඨ වර්ගඵලය = 2πrh + 2πr² = 748 cm².", "இரண்டு வட்டங்களையும் கூட்டுக: 2πr² = 2 × 154 = 308 cm². மொத்த மேற்பரப்பளவு = 2πrh + 2πr² = 748 cm².")
      ];
      case 'prismnet': return [
        __t('A triangular prism: right-angled triangle ends with sides 3, 4, 5 cm and length 10 cm.', "ත්‍රිකෝණාකාර ප්‍රිස්මයක්: කෙළවර පාද 3, 4, 5 cm වූ සෘජුකෝණී ත්‍රිකෝණ, දිග 10 cm.", "ஒரு முக்கோண அரியம்: பக்கங்கள் 3, 4, 5 cm ஆகவுள்ள செங்கோண முக்கோண முனைகள், நீளம் 10 cm."),
        __t('Unfold it into a net: three rectangles and two triangles.', "එය දැලක් ලෙස දිග හරින්න: සෘජුකෝණාස්‍ර තුනක් සහ ත්‍රිකෝණ දෙකක්.", "அதனை விரிப்பாகத் திறக்க: மூன்று செவ்வகங்களும் இரண்டு முக்கோணிகளும்."),
        __t('Rectangles: 3 × 10 + 4 × 10 + 5 × 10 = 120 cm². Triangles: 2 × ½ × 3 × 4 = 12 cm².', "සෘජුකෝණාස්‍ර: 3 × 10 + 4 × 10 + 5 × 10 = 120 cm². ත්‍රිකෝණ: 2 × ½ × 3 × 4 = 12 cm².", "செவ்வகங்கள்: 3 × 10 + 4 × 10 + 5 × 10 = 120 cm². முக்கோணிகள்: 2 × ½ × 3 × 4 = 12 cm²."),
        __t('Total surface area = 120 + 12 = 132 cm².', "මුළු පෘෂ්ඨ වර්ගඵලය = 120 + 12 = 132 cm².", "மொத்த மேற்பரப்பளவு = 120 + 12 = 132 cm².")
      ];
      case 'cylvol': return [
        __t('Volume of a cylinder: build it from thin circular slices.', "සිලින්ඩරයක පරිමාව: එය තුනී වෘත්තාකාර පෙති වලින් ගොඩනගන්න.", "உருளையின் கனவளவு: மெல்லிய வட்டத் துண்டுகளால் அதனைக் கட்டியெழுப்புக."),
        __t('Each slice has the area of the base, πr².', "සෑම පෙත්තකම වර්ගඵලය පාදමේ වර්ගඵලය πr² ට සමාන ය.", "ஒவ்வொரு துண்டினதும் பரப்பளவு அடியின் பரப்பளவு πr²."),
        __t('Stack the slices up to height h.', "පෙති h උස දක්වා ගොඩ ගසන්න.", "துண்டுகளை உயரம் h வரை அடுக்குக."),
        __t('Volume = base area × height = πr²h. For r = 7, h = 10: 154 × 10 = 1540 cm³.', "පරිමාව = පාදමේ වර්ගඵලය × උස = πr²h. r = 7, h = 10 සඳහා: 154 × 10 = 1540 cm³.", "கனவளவு = அடிப் பரப்பளவு × உயரம் = πr²h. r = 7, h = 10 இற்கு: 154 × 10 = 1540 cm³.")
      ];
      case 'prismvol': return [
        __t('Any prism has the same cross-section all along its length.', "ඕනෑම ප්‍රිස්මයකට එහි දිග පුරා ඒකාකාර හරස්කඩක් ඇත.", "எந்த அரியத்துக்கும் அதன் நீளம் முழுவதும் ஒரே குறுக்குவெட்டு உண்டு."),
        __t('Take the triangle cross-section: area = ½ × 3 × 4 = 6 cm².', "ත්‍රිකෝණාකාර හරස්කඩ ගන්න: වර්ගඵලය = ½ × 3 × 4 = 6 cm².", "முக்கோணக் குறுக்குவெட்டை எடுக்க: பரப்பளவு = ½ × 3 × 4 = 6 cm²."),
        __t('Slide it along the length of 10 cm.', "එය 10 cm දිග දිගේ ලිස්සා යවන්න.", "அதனை 10 cm நீளம் வழியே நகர்த்துக."),
        __t('Volume = area of cross-section × length = 6 × 10 = 60 cm³.', "පරිමාව = හරස්කඩේ වර්ගඵලය × දිග = 6 × 10 = 60 cm³.", "கனவளவு = குறுக்குவெட்டுப் பரப்பளவு × நீளம் = 6 × 10 = 60 cm³.")
      ];
    }
  },
  draw(t, p) {
    let s = '';
    const k = i => seg(t, i, i + 1);
    if (p.mode === 'cylnet') {
      const rx = 60, ry = 18, h = 170, cx = 150, top = 100;
      const u = k(0);
      // cylinder fades as the net appears
      s += S.g(S.path(`M${cx - rx},${top} v${h} a${rx},${ry} 0 0 0 ${2 * rx},0 v${-h}`, { fill: C.blueL, stroke: C.ink, sw: 2 }) +
        `<ellipse cx="${cx}" cy="${top}" rx="${rx}" ry="${ry}" fill="${C.orangeL}" stroke="${C.ink}" stroke-width="2"/>`, { op: 1 - u * 0.75 });
      const W = lerp(2 * rx, 300, u), x0 = 300;
      s += S.rect(x0, top, W, h, { fill: C.blueL, stroke: C.ink, sw: 2, op: u });
      s += S.circle(x0 + W / 2, top - 46, 44, { fill: C.orangeL, stroke: C.ink, sw: 2, op: u });
      s += S.circle(x0 + W / 2, top + h + 46, 44, { fill: C.orangeL, stroke: C.ink, sw: 2, op: u });
      s += S.text(x0 + W / 2, top + h / 2, '2πrh = 440', { math: true, size: 18, op: k(1) });
      s += S.text(x0 + W / 2, top + h - 16, __t('length 2πr = 44', "දිග 2πr = 44", "நீளம் 2πr = 44"), { math: true, size: 14, op: k(1), fill: C.muted });
      s += S.text(x0 + W / 2, top - 46, 'πr²', { math: true, size: 15, op: k(2) }) + S.text(x0 + W / 2, top + h + 46, 'πr²', { math: true, size: 15, op: k(2) });
      s += S.pill(150, 370, 'A = 748 cm²', { size: 18, w: 170, color: C.teal, op: k(2) });
      return s;
    }
    if (p.mode === 'prismnet') {
      const u = k(0), sc = 22;
      const tri = (x, y, f) => S.poly([[x, y], [x + 4 * sc * f, y], [x, y - 3 * sc]], { fill: C.orangeL, stroke: C.ink, sw: 2 });
      // 3D prism
      const ox = 80, oy = 300, L = 140, dx = 60, dy = -40;
      const A = [ox, oy], B = [ox + 4 * sc, oy], Cc = [ox, oy - 3 * sc];
      const sh = q => [q[0] + dx + L * 0.6, q[1] + dy];
      s += S.g(S.poly([A, B, sh(B), sh(A)], { fill: C.blueL, stroke: C.ink, sw: 2 }) + S.poly([A, Cc, sh(Cc), sh(A)], { fill: C.tealL, stroke: C.ink, sw: 2 }) +
        S.poly([B, Cc, sh(Cc), sh(B)], { fill: C.purpleL, stroke: C.ink, sw: 2 }) + S.poly([A, B, Cc], { fill: C.orangeL, stroke: C.ink, sw: 2 }), { op: 1 - u * 0.8 });
      // net
      const nx = 300, ny = 60, len = 10 * 13;
      const rects = [[3, C.tealL], [4, C.blueL], [5, C.purpleL]];
      let y = ny;
      rects.forEach(([w, col], i) => {
        s += S.rect(nx, y, len, w * sc * 0.9, { fill: col, stroke: C.ink, sw: 2, op: seg(t, i / 3 * 0.9, i / 3 * 0.9 + 0.4) });
        s += S.text(nx + len / 2, y + (w * sc * 0.9) / 2, `${w} × 10`, { size: 14, op: k(1) });
        y += w * sc * 0.9;
      });
      s += S.poly([[nx, ny + 3 * sc * 0.9], [nx - 4 * sc * 0.9, ny + 3 * sc * 0.9], [nx, ny]], { fill: C.orangeL, stroke: C.ink, sw: 2, op: u });
      s += S.poly([[nx + len, ny + 3 * sc * 0.9], [nx + len + 4 * sc * 0.9, ny + 3 * sc * 0.9], [nx + len, ny]], { fill: C.orangeL, stroke: C.ink, sw: 2, op: u });
      s += S.pill(470, 370, 'A = 120 + 12 = 132 cm²', { size: 17, w: 260, color: C.teal, op: k(2) });
      return s;
    }
    if (p.mode === 'cylvol') {
      const rx = 90, ry = 26, cx = 220, yb = 330, n = 12, dh = 18;
      const shown = t < 1 ? 1 : 1 + Math.floor((n - 1) * seg(t, 1, 2.6) + 1e-6);
      s += `<ellipse cx="${cx}" cy="${yb}" rx="${rx}" ry="${ry}" fill="${C.orange}" fill-opacity="${0.3 + 0.5 * k(0)}" stroke="${C.ink}" stroke-width="2"/>`;
      for (let i = 1; i < shown; i++) {
        const y = yb - i * dh;
        s += S.path(`M${cx - rx},${y + dh} v${-dh} a${rx},${ry} 0 0 0 ${2 * rx},0 v${dh}`, { fill: C.blueL, stroke: C.blue, sw: 1.2 });
        s += `<ellipse cx="${cx}" cy="${y}" rx="${rx}" ry="${ry}" fill="${C.blueL}" stroke="${C.blue}" stroke-width="1.2"/>`;
      }
      s += S.text(cx, yb, 'πr²', { math: true, size: 18, op: k(0) });
      s += S.pill(480, 120, __t('base area = πr² = 154', "පාදමේ වර්ගඵලය = πr² = 154", "அடிப் பரப்பளவு = πr² = 154"), { size: 16, w: 240, op: k(0) });
      s += S.pill(480, 180, __t('height = 10', "උස = 10", "உயரம் = 10"), { size: 16, w: 240, op: k(1) });
      s += S.pill(480, 260, 'V = πr²h = 1540 cm³', { size: 18, w: 260, color: C.teal, op: k(2) });
      return s;
    }
    const sc = 26, ox = 90, oy = 300;
    const A = [ox, oy], B = [ox + 4 * sc, oy], Cc = [ox, oy - 3 * sc];
    const L = 220 * seg(t, 1, 2), dx = 0.8, dy = -0.45;
    const sh = q => [q[0] + L * dx, q[1] + L * dy];
    if (L > 1) s += S.poly([A, B, sh(B), sh(A)], { fill: C.blueL, stroke: C.ink, sw: 1.5 }) + S.poly([B, Cc, sh(Cc), sh(B)], { fill: C.purpleL, stroke: C.ink, sw: 1.5 }) + S.poly([A, Cc, sh(Cc), sh(A)], { fill: C.tealL, stroke: C.ink, sw: 1.5, fop: 0.6 });
    s += S.poly([sh(A), sh(B), sh(Cc)], { fill: C.orange, fop: 0.85, stroke: C.ink, sw: 2, op: k(0) });
    s += S.text((A[0] + B[0] + Cc[0]) / 3 + L * dx, (A[1] + B[1] + Cc[1]) / 3 + L * dy, '6', { size: 15, op: k(0) });
    s += S.pill(500, 300, 'V = 6 × 10 = 60 cm³', { size: 18, w: 230, color: C.teal, op: k(2) });
    return s;
  }
};
