/* Grade 11 visualisations. Same contract as the Grade 10 ones:
   VIZ[name] = { params?, defaults?, caps(p), draw(t, p) }, canvas 640 × 400. */

/* ---------- small helpers ---------- */
const g11 = {
  /** isometric projection of a 3-D point (x right, y depth, z up) */
  iso: (o, x, y, z, s = 1) => [o[0] + (x - y) * 0.866 * s, o[1] + (x + y) * 0.5 * s - z * s],
  box(o, x, y, z, a, b, c, col, op = 1, s = 1) {
    const P3 = (i, j, k) => g11.iso(o, x + i, y + j, z + k, s);
    const top = [P3(0, 0, c), P3(a, 0, c), P3(a, b, c), P3(0, b, c)];
    const right = [P3(a, 0, 0), P3(a, b, 0), P3(a, b, c), P3(a, 0, c)];
    const left = [P3(0, b, 0), P3(a, b, 0), P3(a, b, c), P3(0, b, c)];
    const st = { stroke: C.ink, sw: 1.4, op };
    return S.poly(left, { fill: col[2], ...st }) + S.poly(right, { fill: col[1], ...st }) + S.poly(top, { fill: col[0], ...st });
  },
  label: (p, s, o = {}) => S.text(p[0], p[1], s, { size: 16, weight: 700, ...o }),
  boxRow(x, y, items, k = 1) {
    // a row of value boxes joined by arrows; items: [{t, v}]
    let s = '';
    const w = Math.min(170, 600 / items.length - 14), gap = (600 - w * items.length) / Math.max(1, items.length - 1);
    items.forEach((it, i) => {
      const X = 20 + i * (w + gap), kk = clamp(k * items.length - i);
      if (kk <= 0) return;
      s += S.rect(X, y, w, 70, { rx: 12, fill: it.fill || C.tealL, stroke: 'none', op: kk });
      s += S.text(X + w / 2, y + 22, it.t, { size: 12, fill: C.muted, op: kk });
      s += S.text(X + w / 2, y + 48, it.v, { size: 17, weight: 800, op: kk, fill: it.col || C.ink });
      if (i > 0) s += S.arrow([X - gap + 4, y + 35], [X - 4, y + 35], { stroke: C.muted, sw: 2, head: 8, op: kk });
    });
    return s;
  }
};
const SUP = n => String(n).split('').map(c => '⁰¹²³⁴⁵⁶⁷⁸⁹'['0123456789'.indexOf(c)] || (c === '-' ? '⁻' : c)).join('');
const BAR = n => String(Math.abs(n)) + '̄'; // "bar" over the characteristic, e.g. 2̄

/* ---------- 1. rational / irrational numbers on a number line ---------- */
VIZ.realline = {
  caps: p => p.mode === 'sqrt2' ? [
    B('Draw a number line and mark 0 and 1.', 'සංඛ්‍යා රේඛාවක් ඇඳ 0 සහ 1 ලකුණු කරන්න.', "ஓர் எண் கோட்டை வரைந்து 0, 1 ஐக் குறிக்க."),
    B('Build a square of side 1 on the segment from 0 to 1.', '0 සිට 1 දක්වා කොටස මත පැත්ත 1 වූ සමචතුරස්‍රයක් සාදන්න.', "0 இலிருந்து 1 வரையான துண்டத்தின் மீது பக்கம் 1 ஆகவுள்ள சதுரத்தை அமைக்க."),
    B('By Pythagoras, its diagonal is √(1² + 1²) = √2.', 'පයිතගරස් ප්‍රමේයය අනුව විකර්ණය √(1² + 1²) = √2 වේ.', "பைதகரசின்படி, அதன் மூலைவிட்டம் √(1² + 1²) = √2."),
    B('Swing the diagonal down onto the line with a compass. The point it reaches is √2 ≈ 1.414…', 'කවකටුවෙන් විකර්ණය රේඛාව මතට කරකවන්න. එය ළඟා වන ලක්ෂ්‍යය √2 ≈ 1.414… වේ.', "கவராயத்தால் மூலைவிட்டத்தைக் கோட்டின் மீது சுழற்றிக் கீழிறக்குக. அது அடையும் புள்ளி √2 ≈ 1.414…"),
    B('√2 is a real number but not a rational number: its decimal never ends and never repeats.', '√2 තාත්වික සංඛ්‍යාවකි, නමුත් පරිමේය සංඛ්‍යාවක් නොවේ: එහි දශම කිසිදා අවසන් නොවන අතර පුනරාවර්තනය ද නොවේ.', "√2 ஒரு மெய்யெண், ஆனால் விகிதமுறு எண் அல்ல: அதன் தசமம் முடிவுறுவதுமில்லை, மீள்வதுமில்லை.")
  ] : [
    B('Real numbers fill the whole number line.', 'තාත්වික සංඛ්‍යා මුළු සංඛ්‍යා රේඛාවම පුරවයි.', "மெய்யெண்கள் முழு எண் கோட்டையும் நிரப்புகின்றன."),
    B('Rational numbers can be written as p/q (q ≠ 0). Their decimals end or repeat: 3/4 = 0.75, 1/3 = 0.333…', 'පරිමේය සංඛ්‍යා p/q ලෙස ලිවිය හැක (q ≠ 0). ඒවායේ දශම අන්ත හෝ සමාවර්ත වේ: 3/4 = 0.75, 1/3 = 0.333…', "விகிதமுறு எண்களை p/q (q ≠ 0) என எழுதலாம். அவற்றின் தசமங்கள் முடிவுறும் அல்லது மீளும்: 3/4 = 0.75, 1/3 = 0.333…"),
    B('Irrational numbers cannot be written as p/q: √2, √3, π. Their decimals never end and never repeat.', 'අපරිමේය සංඛ්‍යා p/q ලෙස ලිවිය නොහැක: √2, √3, π. ඒවායේ දශම අනන්ත වන අතර සමාවර්ත නොවේ.', "விகிதமுறா எண்களை p/q என எழுத முடியாது: √2, √3, π. அவற்றின் தசமங்கள் முடிவுறுவதுமில்லை, மீள்வதுமில்லை."),
    B('Together, rational and irrational numbers make up the real numbers.', 'පරිමේය සහ අපරිමේය සංඛ්‍යා එකට තාත්වික සංඛ්‍යා සාදයි.', "விகிதமுறு எண்களும் விகிதமுறா எண்களும் சேர்ந்து மெய்யெண்களாகும்.")
  ],
  draw(t, p) {
    const X = v => 80 + v * 150;
    let s = S.line(40, 300, 620, 300, { sw: 2.5 });
    for (let v = -0; v <= 3; v++) s += S.line(X(v), 290, X(v), 310, { sw: 2 }) + S.text(X(v), 330, String(v), { math: true, size: 18 });
    if (p.mode === 'sqrt2') {
      const k1 = seg(t, 0, 1), k2 = seg(t, 1, 2), k3 = seg(t, 2, 3);
      const a = [X(0), 300], b = [X(1), 300], c = [X(1), 150], d = [X(0), 150];
      s += S.poly([a, b, mix(b, c, k1), mix(a, d, k1)], { fill: C.blueL, stroke: C.blue, sw: 2, op: k1 > 0 ? 1 : 0 });
      if (k2 > 0) s += S.partial(a, c, k2, { stroke: C.coral, sw: 3.5 }) + S.text(X(0.38), 210, '√2', { math: true, size: 22, fill: C.coral, op: k2 });
      if (k3 > 0) {
        const ang = lerp(45, 0, k3), tip = P(a[0], a[1], 150 * Math.SQRT2, ang);
        s += S.arc(a[0], a[1], 150 * Math.SQRT2, 45, ang, { stroke: C.muted, sw: 1.8, dash: '5 5' });
        s += S.seg(a, tip, { stroke: C.coral, sw: 3.5 }) + S.dot(tip, { r: 6, fill: C.coral });
      }
      if (t > 3) s += S.text(X(Math.SQRT2), 270, '√2', { math: true, size: 22, fill: C.coral, op: seg(t, 3, 3.6) }) +
        S.text(320, 60, '√2 = 1.41421356…', { math: true, size: 26, fill: C.teal, op: seg(t, 3.2, 4) });
      return s;
    }
    const pts = [[0.75, '3/4', C.blue, 1], [1 / 3, '1/3', C.blue, 1], [2.5, '5/2', C.blue, 1], [Math.SQRT2, '√2', C.coral, 2], [Math.sqrt(3), '√3', C.coral, 2], [Math.PI, 'π', C.coral, 2]];
    pts.forEach(([v, l, col, st], i) => {
      const k = seg(t, st - 1 + (i % 3) * 0.2, st - 0.4 + (i % 3) * 0.2);
      if (k <= 0) return;
      const y = st === 1 ? 255 : 345;
      s += S.dot([X(v), 300], { r: 6, fill: col, op: k }) + S.text(X(v), y + (st === 1 ? -(i % 2) * 24 : (i % 2) * 22), l, { math: true, size: 19, fill: col, op: k });
    });
    s += S.text(320, 70, B('rational', 'පරිමේය', "விகிதமுறு"), { size: 20, fill: C.blue, op: seg(t, 0.6, 1.2) });
    s += S.text(320, 110, B('irrational', 'අපරිමේය', "விகிதமுறா"), { size: 20, fill: C.coral, op: seg(t, 1.6, 2.2) });
    s += S.text(320, 160, B('rational + irrational = real numbers', 'පරිමේය + අපරිමේය = තාත්වික සංඛ්‍යා', "விகிதமுறு + விகிதமுறா = மெய்யெண்கள்"), { size: 20, fill: C.teal, op: seg(t, 2.4, 3) });
    return s;
  }
};

/* ---------- 2. surds as areas: √(a²b) = a√b ---------- */
VIZ.surdarea = {
  defaults: { a: 3, b: 2 },
  caps: p => [
    B(`A square has area ${p.a * p.a * p.b}. Its side is √${p.a * p.a * p.b}.`, `සමචතුරස්‍රයක වර්ගඵලය ${p.a * p.a * p.b}. එහි පැත්ත √${p.a * p.a * p.b} වේ.`, `ஒரு சதுரத்தின் பரப்பளவு ${p.a * p.a * p.b}. அதன் பக்கம் √${p.a * p.a * p.b}.`),
    B(`Split it into ${p.a} × ${p.a} = ${p.a * p.a} small squares, each of area ${p.b}.`, `එය වර්ගඵලය ${p.b} බැගින් වූ කුඩා සමචතුරස්‍ර ${p.a} × ${p.a} = ${p.a * p.a} කට බෙදන්න.`, `அதனை, ஒவ்வொன்றும் பரப்பளவு ${p.b} ஆகவுள்ள ${p.a} × ${p.a} = ${p.a * p.a} சிறிய சதுரங்களாகப் பிரிக்க.`),
    B(`Each small square has side √${p.b}, and ${p.a} of them fit along one side.`, `සෑම කුඩා සමචතුරස්‍රයකම පැත්ත √${p.b} වන අතර එක් පැත්තක් දිගේ ඒවා ${p.a} ක් ඇත.`, `ஒவ்வொரு சிறிய சதுரத்தின் பக்கமும் √${p.b}; ஒரு பக்கத்தில் அவற்றுள் ${p.a} பொருந்தும்.`),
    B(`So √${p.a * p.a * p.b} = ${p.a}√${p.b}. Take out the largest square factor.`, `එබැවින් √${p.a * p.a * p.b} = ${p.a}√${p.b}. විශාලතම වර්ග සාධකය පිටතට ගන්න.`, `எனவே √${p.a * p.a * p.b} = ${p.a}√${p.b}. மிகப் பெரிய வர்க்கக் காரணியை வெளியே எடுக்க.`)
  ],
  draw(t, p) {
    const n = p.a, side = 260, x0 = 190, y0 = 70, c = side / n;
    let s = S.rect(x0, y0, side, side, { fill: C.blueL, stroke: C.blue, sw: 2.5 });
    s += S.text(x0 + side / 2, y0 + side / 2, `${n * n * p.b}`, { math: true, size: 34, fill: C.blue, op: 1 - seg(t, 0.6, 1) });
    const k = seg(t, 0, 1);
    for (let i = 1; i < n; i++) {
      s += S.line(x0 + i * c, y0, x0 + i * c, y0 + side * k, { stroke: C.blue, sw: 1.6 });
      s += S.line(x0, y0 + i * c, x0 + side * k, y0 + i * c, { stroke: C.blue, sw: 1.6 });
    }
    if (k >= 1) for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) s += S.text(x0 + (i + 0.5) * c, y0 + (j + 0.5) * c, String(p.b), { math: true, size: 18, fill: C.blue, op: seg(t, 1, 1.5) });
    const k2 = seg(t, 1, 2);
    for (let i = 0; i < n; i++) s += S.text(x0 + (i + 0.5) * c, y0 + side + 24, `√${p.b}`, { math: true, size: 17, fill: C.coral, op: k2 });
    s += S.text(x0 - 20, y0 + side / 2, `√${n * n * p.b}`, { math: true, size: 20, anchor: 'end', op: 1 - seg(t, 2, 3) });
    s += S.text(x0 - 20, y0 + side / 2, `${n}√${p.b}`, { math: true, size: 24, anchor: 'end', fill: C.teal, op: seg(t, 2, 3) });
    s += S.text(320, 380, `√${n * n * p.b} = √(${n * n} × ${p.b}) = ${n}√${p.b}`, { math: true, size: 22, fill: C.teal, op: seg(t, 2.4, 3) });
    return s;
  }
};

/* ---------- 3. logarithms with negative characteristics ---------- */
VIZ.barlog = {
  defaults: { m: '5.432', mant: '0.7350' },
  caps: p => [
    B(`Write each number in scientific notation: m × 10ⁿ. The mantissa comes from the table for ${p.m}: ${p.mant}.`, `එක් එක් සංඛ්‍යාව විද්‍යාත්මක අංකනයෙන් m × 10ⁿ ලෙස ලියන්න. ${p.m} සඳහා දශමාංශය වගුවෙන් ලැබේ: ${p.mant}.`, `ஒவ்வோர் எண்ணையும் விஞ்ஞானமுறைக் குறிப்பீட்டில் எழுதுக: m × 10ⁿ. தசமக்கூறு ${p.m} இற்கான அட்டவணையிலிருந்து கிடைக்கும்: ${p.mant}.`),
    B('For numbers ≥ 1 the characteristic is the power n: 0, 1, 2, …', '1 හෝ ඊට වැඩි සංඛ්‍යා සඳහා පූර්ණාංශය n බලයයි: 0, 1, 2, …', "≥ 1 ஆகவுள்ள எண்களுக்குச் சிறப்பெண் வலு n ஆகும்: 0, 1, 2, …"),
    B('For numbers between 0 and 1 the power is negative, so the characteristic is negative.', '0 ත් 1 ත් අතර සංඛ්‍යා සඳහා බලය සෘණ බැවින් පූර්ණාංශය සෘණ වේ.', "0 இற்கும் 1 இற்கும் இடையிலுள்ள எண்களுக்கு வலு மறை; எனவே சிறப்பெண் மறை."),
    B(`We write the negative characteristic with a bar: ${BAR(2)}${p.mant.slice(1)} means −2 + ${p.mant}. The mantissa stays positive.`, `සෘණ පූර්ණාංශය වියුතියකින් ලියමු: ${BAR(2)}${p.mant.slice(1)} යනු −2 + ${p.mant} වේ. දශමාංශය ධන ලෙසම පවතී.`, `மறைச் சிறப்பெண்ணை ஒரு கோட்டுடன் எழுதுகிறோம்: ${BAR(2)}${p.mant.slice(1)} என்பது −2 + ${p.mant}. தசமக்கூறு நேராகவே இருக்கும்.`),
    B('Shortcut: characteristic = −(number of zeros after the decimal point + 1).', 'කෙටි ක්‍රමය: පූර්ණාංශය = −(දශම තිතට පසු ශුන්‍ය ගණන + 1).', "குறுக்குவழி: சிறப்பெண் = −(தசமப் புள்ளிக்குப் பின்னுள்ள பூச்சியங்களின் எண்ணிக்கை + 1).")
  ],
  draw(t, p) {
    const m = +p.m, d = p.m.replace('.', '');
    const rows = [[3, d.slice(0, 4)], [1, d.slice(0, 2) + '.' + d.slice(2)], [0, p.m], [-1, '0.' + d], [-2, '0.0' + d], [-3, '0.00' + d]];
    let s = S.text(130, 38, B('number', 'සංඛ්‍යාව', "எண்"), { size: 14, fill: C.muted }) + S.text(300, 38, B('scientific form', 'විද්‍යාත්මක අංකනය', "விஞ்ஞானமுறை வடிவம்"), { size: 14, fill: C.muted }) + S.text(500, 38, B('logarithm', 'ලඝුගණකය', "மடக்கை"), { size: 14, fill: C.muted });
    rows.forEach(([n, num], i) => {
      const y = 80 + i * 52, neg = n < 0;
      const k = neg ? seg(t, 1.6 + (i - 3) * 0.3, 2.2 + (i - 3) * 0.3) : seg(t, 0.3 + i * 0.2, 0.9 + i * 0.2);
      if (k <= 0) return;
      const ch = neg ? BAR(n) : String(n);
      s += S.rect(40, y - 22, 560, 44, { rx: 10, fill: neg ? C.orangeL : C.tealL, stroke: 'none', op: k * 0.8 });
      s += S.text(130, y, num, { math: true, size: 20, op: k });
      s += S.text(300, y, `${p.m} × 10${SUP(n)}`, { math: true, size: 20, op: k });
      const lg = ch + p.mant.slice(1);
      s += S.text(500, y, lg, { math: true, size: 22, op: k, fill: neg ? C.coral : C.teal, weight: 700 });
      if (neg && t > 3) s += S.text(600, y, `= ${n} + ${p.mant}`, { math: true, size: 14, anchor: 'end', fill: C.muted, op: seg(t, 3, 3.6) });
    });
    if (t > 3.4) s += S.text(320, 395, B('0.00543 → 2 zeros → characteristic −3', '0.00543 → ශුන්‍ය 2 → පූර්ණාංශය −3', "0.00543 → 2 பூச்சியங்கள் → சிறப்பெண் −3"), { size: 15, fill: C.teal, op: seg(t, 3.4, 4) });
    return s;
  }
};

/* ---------- 4. solids: pyramid, cone, sphere (surface and volume) ---------- */
VIZ.solid3 = {
  defaults: { mode: 'pyrS', a: 10, l: 13, r: 7, h: 24 },
  caps(p) {
    const c = {
      pyrS: [
        B(`A square based right pyramid: base side a = ${p.a} cm, slant height l = ${p.l} cm (the height of each triangular face).`, `සමචතුරස්‍රාකාර පාදයක් සහිත ඍජු පිරමීඩයක්: පාදයේ පැත්ත a = ${p.a} cm, ඇල උස l = ${p.l} cm (එක් එක් ත්‍රිකෝණාකාර මුහුණතේ උස).`, `சதுர அடியுடைய செங்கூம்பகம்: அடிப் பக்கம் a = ${p.a} cm, சாய்வுயரம் l = ${p.l} cm (ஒவ்வொரு முக்கோண முகத்தினதும் உயரம்).`),
        B('Open it out into a net: one square and four equal triangles.', 'එය දැලක් ලෙස දිග හරින්න: සමචතුරස්‍රයක් සහ සමාන ත්‍රිකෝණ හතරක්.', "அதனை ஒரு விரிப்பாகத் திறக்க: ஒரு சதுரமும் சமமான நான்கு முக்கோணிகளும்."),
        B(`Each triangle: ½ × ${p.a} × ${p.l} = ${p.a * p.l / 2} cm². Four of them: ${2 * p.a * p.l} cm².`, `එක් ත්‍රිකෝණයක්: ½ × ${p.a} × ${p.l} = ${p.a * p.l / 2} cm². හතරම: ${2 * p.a * p.l} cm².`, `ஒவ்வொரு முக்கோணியும்: ½ × ${p.a} × ${p.l} = ${p.a * p.l / 2} cm². நான்கும்: ${2 * p.a * p.l} cm².`),
        B(`Add the base ${p.a}² = ${p.a * p.a} cm². Total surface area = a² + 2al = ${p.a * p.a + 2 * p.a * p.l} cm².`, `පාදය ${p.a}² = ${p.a * p.a} cm² එකතු කරන්න. මුළු පෘෂ්ඨ වර්ගඵලය = a² + 2al = ${p.a * p.a + 2 * p.a * p.l} cm².`, `அடி ${p.a}² = ${p.a * p.a} cm² ஐக் கூட்டுக. மொத்த மேற்பரப்பளவு = a² + 2al = ${p.a * p.a + 2 * p.a * p.l} cm².`)
      ],
      coneS: [
        B(`A right circular cone: radius r = ${p.r} cm, slant height l = ${p.l} cm.`, `ඍජු වෘත්ත කේතුවක්: අරය r = ${p.r} cm, ඇල උස l = ${p.l} cm.`, `செவ்வட்டக் கூம்பு: ஆரை r = ${p.r} cm, சாய்வுயரம் l = ${p.l} cm.`),
        B('Cut along a slant line and unroll the curved surface. It becomes a sector of radius l.', 'ඇල රේඛාවක් දිගේ කපා වක්‍ර පෘෂ්ඨය දිග හරින්න. එය අරය l වූ කේන්ද්‍රික ඛණ්ඩයක් වේ.', "ஒரு சாய்கோடு வழியே வெட்டி வளைபரப்பை விரிக்க. அது ஆரை l ஆகவுள்ள ஆரைச்சிறையாகும்."),
        B('The arc of the sector is the circumference of the base, 2πr. So the sector is the fraction r/l of a circle of radius l.', 'කේන්ද්‍රික ඛණ්ඩයේ චාපය පාදයේ පරිධිය 2πr වේ. එබැවින් ඛණ්ඩය අරය l වූ වෘත්තයෙන් r/l භාගයකි.', "ஆரைச்சிறையின் வில் அடியின் பரிதி 2πr ஆகும். எனவே ஆரைச்சிறை ஆரை l ஆகவுள்ள வட்டத்தின் r/l பின்னமாகும்."),
        B(`Curved surface area = r/l × πl² = πrl = ${fmt(22 / 7 * p.r * p.l, 2)} cm². Add the base πr² for the total.`, `වක්‍ර පෘෂ්ඨ වර්ගඵලය = r/l × πl² = πrl = ${fmt(22 / 7 * p.r * p.l, 2)} cm². මුළු වර්ගඵලයට පාදය πr² එකතු කරන්න.`, `வளைபரப்பின் பரப்பளவு = r/l × πl² = πrl = ${fmt(22 / 7 * p.r * p.l, 2)} cm². மொத்தத்துக்கு அடி πr² ஐக் கூட்டுக.`)
      ],
      sphS: [
        B(`A sphere of radius r = ${p.r} cm fits exactly inside a cylinder of radius r and height 2r.`, `අරය r = ${p.r} cm වූ ගෝලයක් අරය r සහ උස 2r වූ සිලින්ඩරයක් තුළ හරියටම පිහිටයි.`, `ஆரை r = ${p.r} cm ஆகவுள்ள கோளம், ஆரை r உம் உயரம் 2r உம் உடைய உருளைக்குள் சரியாகப் பொருந்தும்.`),
        B('The curved surface of that cylinder is 2πr × 2r = 4πr².', 'එම සිලින්ඩරයේ වක්‍ර පෘෂ්ඨය 2πr × 2r = 4πr² වේ.', "அவ்வுருளையின் வளைபரப்பு 2πr × 2r = 4πr²."),
        B('Archimedes showed that the sphere has the same surface area as this curved surface.', 'මෙම වක්‍ර පෘෂ්ඨයේ වර්ගඵලයම ගෝලයට ද ඇති බව ආකිමිඩීස් පෙන්වීය.', "கோளத்தின் மேற்பரப்பளவு இவ்வளைபரப்புக்குச் சமம் என ஆக்கிமிடீஸ் காட்டினார்."),
        B(`Surface area of a sphere = 4πr² = 4 × 22/7 × ${p.r}² = ${fmt(4 * 22 / 7 * p.r * p.r, 2)} cm².`, `ගෝලයක පෘෂ්ඨ වර්ගඵලය = 4πr² = 4 × 22/7 × ${p.r}² = ${fmt(4 * 22 / 7 * p.r * p.r, 2)} cm².`, `கோளத்தின் மேற்பரப்பளவு = 4πr² = 4 × 22/7 × ${p.r}² = ${fmt(4 * 22 / 7 * p.r * p.r, 2)} cm².`)
      ],
      pyrV: [
        B(`A prism (cuboid) and a pyramid have the same square base (side ${p.a} cm) and the same height (${p.h} cm).`, `ප්‍රිස්මයකට (ඝනකාභයකට) සහ පිරමීඩයකට එකම සමචතුරස්‍රාකාර පාදය (පැත්ත ${p.a} cm) සහ එකම උස (${p.h} cm) ඇත.`, `ஓர் அரியமும் (கனவுரு) ஒரு கூம்பகமும் ஒரே சதுர அடியையும் (பக்கம் ${p.a} cm) ஒரே உயரத்தையும் (${p.h} cm) கொண்டுள்ளன.`),
        B('Fill the pyramid with sand and pour it into the prism.', 'පිරමීඩය වැලිවලින් පුරවා ප්‍රිස්මයට දමන්න.', "கூம்பகத்தை மணலால் நிரப்பி அரியத்துக்குள் ஊற்றுக."),
        B('It takes exactly three pyramids to fill the prism.', 'ප්‍රිස්මය පිරවීමට හරියටම පිරමීඩ තුනක් අවශ්‍ය වේ.', "அரியத்தை நிரப்பச் சரியாக மூன்று கூம்பகங்கள் தேவை."),
        B(`So volume of the pyramid = ⅓ × base area × height = ⅓ × ${p.a}² × ${p.h} = ${fmt(p.a * p.a * p.h / 3, 2)} cm³.`, `එබැවින් පිරමීඩයේ පරිමාව = ⅓ × පාදයේ වර්ගඵලය × උස = ⅓ × ${p.a}² × ${p.h} = ${fmt(p.a * p.a * p.h / 3, 2)} cm³.`, `எனவே கூம்பகத்தின் கனவளவு = ⅓ × அடிப் பரப்பளவு × உயரம் = ⅓ × ${p.a}² × ${p.h} = ${fmt(p.a * p.a * p.h / 3, 2)} cm³.`)
      ],
      coneV: [
        B(`A cone and a cylinder have the same radius (${p.r} cm) and the same height (${p.h} cm).`, `කේතුවකට සහ සිලින්ඩරයකට එකම අරය (${p.r} cm) සහ එකම උස (${p.h} cm) ඇත.`, `ஒரு கூம்பும் ஓர் உருளையும் ஒரே ஆரையையும் (${p.r} cm) ஒரே உயரத்தையும் (${p.h} cm) கொண்டுள்ளன.`),
        B('Fill the cone with water and pour it into the cylinder.', 'කේතුව ජලයෙන් පුරවා සිලින්ඩරයට වත් කරන්න.', "கூம்பை நீரால் நிரப்பி உருளைக்குள் ஊற்றுக."),
        B('Three cones of water fill the cylinder exactly.', 'කේතු තුනක ජලයෙන් සිලින්ඩරය හරියටම පිරේ.', "மூன்று கூம்பு நீர் உருளையைச் சரியாக நிரப்பும்."),
        B(`Volume of a cone = ⅓πr²h = ⅓ × 22/7 × ${p.r}² × ${p.h} = ${fmt(22 / 7 * p.r * p.r * p.h / 3, 2)} cm³.`, `කේතුවක පරිමාව = ⅓πr²h = ⅓ × 22/7 × ${p.r}² × ${p.h} = ${fmt(22 / 7 * p.r * p.r * p.h / 3, 2)} cm³.`, `கூம்பின் கனவளவு = ⅓πr²h = ⅓ × 22/7 × ${p.r}² × ${p.h} = ${fmt(22 / 7 * p.r * p.r * p.h / 3, 2)} cm³.`)
      ],
      sphV: [
        B(`A sphere of radius ${p.r} cm sits inside a cylinder of radius r and height 2r.`, `අරය ${p.r} cm වූ ගෝලයක් අරය r සහ උස 2r වූ සිලින්ඩරයක් තුළ ඇත.`, `ஆரை ${p.r} cm ஆகவுள்ள கோளம் ஆரை r உம் உயரம் 2r உம் உடைய உருளைக்குள் உள்ளது.`),
        B('The cylinder holds πr² × 2r = 2πr³.', 'සිලින්ඩරයේ පරිමාව πr² × 2r = 2πr³ වේ.', "உருளை πr² × 2r = 2πr³ ஐக் கொள்ளும்."),
        B('The sphere fills exactly two thirds of the cylinder.', 'ගෝලය සිලින්ඩරයෙන් හරියටම තුනෙන් දෙකක් පුරවයි.', "கோளம் உருளையின் சரியாக மூன்றில் இரண்டை நிரப்பும்."),
        B(`Volume of a sphere = ⅔ × 2πr³ = 4/3 πr³ = ${fmt(4 / 3 * 22 / 7 * p.r ** 3, 2)} cm³.`, `ගෝලයක පරිමාව = ⅔ × 2πr³ = 4/3 πr³ = ${fmt(4 / 3 * 22 / 7 * p.r ** 3, 2)} cm³.`, `கோளத்தின் கனவளவு = ⅔ × 2πr³ = 4/3 πr³ = ${fmt(4 / 3 * 22 / 7 * p.r ** 3, 2)} cm³.`)
      ]
    };
    return c[p.mode];
  },
  draw(t, p) {
    let s = '';
    const mode = p.mode;
    if (mode === 'pyrS') {
      const k = seg(t, 1, 2), c = [320, 215], a = 110, L = 110 * p.l / p.a;
      // base square
      const sq = [[c[0] - a / 2, c[1] - a / 2], [c[0] + a / 2, c[1] - a / 2], [c[0] + a / 2, c[1] + a / 2], [c[0] - a / 2, c[1] + a / 2]];
      if (k <= 0) {
        // 3-D view
        const o = [320, 300], P3 = (x, y, z) => g11.iso(o, x, y, z, 1.4);
        const b = [P3(-40, -40, 0), P3(40, -40, 0), P3(40, 40, 0), P3(-40, 40, 0)], top = P3(0, 0, 120);
        s += S.poly([b[1], b[2], top], { fill: C.blueL, stroke: C.ink, sw: 2 }) + S.poly([b[2], b[3], top], { fill: '#C9D9F7', stroke: C.ink, sw: 2 });
        s += S.pline([b[3], b[0], b[1]], { stroke: C.ink, sw: 1.5, dash: '5 5' }) + S.seg(b[0], top, { stroke: C.ink, sw: 1.5, dash: '5 5' });
        const mid = mix(b[2], b[3], 0.5);
        s += S.seg(top, mid, { stroke: C.coral, sw: 2.5 }) + S.text(mid[0] - 30, (mid[1] + top[1]) / 2, `l = ${p.l}`, { math: true, size: 17, fill: C.coral });
        s += S.text((b[1][0] + b[2][0]) / 2 + 30, (b[1][1] + b[2][1]) / 2 + 10, `a = ${p.a}`, { math: true, size: 17 });
        return s;
      }
      s += S.poly(sq, { fill: C.orangeL, stroke: C.ink, sw: 2 });
      for (let i = 0; i < 4; i++) {
        const p1 = sq[i], p2 = sq[(i + 1) % 4], m = mix(p1, p2, 0.5), out = unit(c, m);
        const apexFlat = [m[0] + out[0] * L, m[1] + out[1] * L];
        const apexUp = [m[0] + out[0] * 10, m[1] + out[1] * 10];
        const ap = mix(apexUp, apexFlat, k);
        const hl = seg(t, 2, 2.5);
        s += S.poly([p1, p2, ap], { fill: hl > 0 ? C.blueL : C.paper, stroke: C.ink, sw: 2 });
        if (i === 1 && k >= 1) s += S.seg(m, ap, { stroke: C.coral, sw: 2.2, dash: '5 4' }) + S.text(mix(m, ap, 0.5)[0] + 18, mix(m, ap, 0.5)[1], 'l', { math: true, italic: true, size: 18, fill: C.coral });
      }
      s += S.text(c[0], c[1], 'a²', { math: true, size: 20, op: seg(t, 2.4, 3) });
      return s;
    }
    if (mode === 'coneS') {
      const k = seg(t, 1, 2.4), r = 60, L = 60 * p.l / p.r;
      if (k <= 0) {
        const apex = [200, 70], base = 320;
        s += S.path(`M${200 - r},${base} L${apex[0]},${apex[1]} L${200 + r},${base}`, { fill: C.blueL, stroke: C.ink });
        s += S.path(`M${200 - r},${base} A${r},${r * 0.32} 0 0 0 ${200 + r},${base}`, { fill: '#C9D9F7', stroke: C.ink, sw: 2 });
        s += S.path(`M${200 - r},${base} A${r},${r * 0.32} 0 0 1 ${200 + r},${base}`, { stroke: C.ink, sw: 1.5, dash: '5 5' });
        s += S.seg([200, base], [200 + r, base], { stroke: C.teal, sw: 2 }) + S.text(200 + r / 2, base + 16, `r = ${p.r}`, { math: true, size: 16, fill: C.teal });
        s += S.text(255, 180, `l = ${p.l}`, { math: true, size: 17, fill: C.coral });
        return s;
      }
      const sweep = 360 * p.r / p.l, apex = [400, 90];
      const th = lerp(10, sweep, k);
      s += S.sector(apex[0], apex[1], L, -90 - th / 2, -90 + th / 2, { fill: C.blueL, fop: 1 });
      s += S.arc(apex[0], apex[1], L, -90 - th / 2, -90 + th / 2, { stroke: C.coral, sw: 3 });
      s += S.seg(apex, P(apex[0], apex[1], L, -90 - th / 2), { sw: 2 }) + S.seg(apex, P(apex[0], apex[1], L, -90 + th / 2), { sw: 2 });
      s += S.text(apex[0] + 16, apex[1] + L / 2, 'l', { math: true, italic: true, size: 18 });
      s += S.circle(140, 300, r, { fill: '#C9D9F7', stroke: C.ink, sw: 2, op: seg(t, 1.5, 2.2) }) + S.text(140, 300, 'πr²', { math: true, size: 18, op: seg(t, 2.4, 3) });
      s += S.text(apex[0], apex[1] + L + 30, B('arc = 2πr', 'චාපය = 2πr', "வில் = 2πr"), { size: 16, fill: C.coral, op: seg(t, 2, 2.6) });
      s += S.text(apex[0], apex[1] + L / 2 + 40, 'πrl', { math: true, size: 24, fill: C.blue, op: seg(t, 2.4, 3) });
      return s;
    }
    if (mode === 'sphS' || mode === 'sphV') {
      const c = [320, 210], r = 120, k = seg(t, 1, 2);
      s += S.rect(c[0] - r, c[1] - r, 2 * r, 2 * r, { fill: mode === 'sphV' ? C.tealL : C.blueL, stroke: C.ink, sw: 2, op: 0.5 + 0.5 * k });
      s += S.path(`M${c[0] - r},${c[1] - r} A${r},${r * 0.25} 0 0 0 ${c[0] + r},${c[1] - r} A${r},${r * 0.25} 0 0 0 ${c[0] - r},${c[1] - r}`, { stroke: C.ink, sw: 1.8 });
      s += S.path(`M${c[0] - r},${c[1] + r} A${r},${r * 0.25} 0 0 0 ${c[0] + r},${c[1] + r}`, { stroke: C.ink, sw: 1.8 });
      const fillK = mode === 'sphV' ? seg(t, 2, 3) : 0;
      s += S.circle(c[0], c[1], r, { fill: mode === 'sphS' ? C.orangeL : '#F7C98A', stroke: C.ink, sw: 2.5, fop: 1 });
      s += S.path(`M${c[0] - r},${c[1]} A${r},${r * 0.28} 0 0 0 ${c[0] + r},${c[1]}`, { stroke: C.ink, sw: 1.4, dash: '5 5' });
      s += S.seg(c, [c[0] + r, c[1]], { stroke: C.coral, sw: 2.5 }) + S.text(c[0] + r / 2, c[1] - 14, 'r', { math: true, italic: true, size: 20, fill: C.coral });
      s += S.text(c[0] + r + 30, c[1], '2r', { math: true, size: 20, anchor: 'start', op: k });
      if (mode === 'sphS') {
        s += S.text(560, 120, '4πr²', { math: true, size: 26, fill: C.blue, op: seg(t, 1, 2) });
        s += S.text(320, 380, B('sphere = curved surface of the cylinder = 4πr²', 'ගෝලය = සිලින්ඩරයේ වක්‍ර පෘෂ්ඨය = 4πr²', "கோளம் = உருளையின் வளைபரப்பு = 4πr²"), { size: 16, fill: C.teal, op: seg(t, 2.4, 3) });
      } else {
        s += S.text(560, 120, '2πr³', { math: true, size: 26, fill: C.teal, op: k });
        s += S.text(320, 380, B('sphere = ⅔ of the cylinder = 4/3 πr³', 'ගෝලය = සිලින්ඩරයෙන් ⅔ = 4/3 πr³', "கோளம் = உருளையின் ⅔ = 4/3 πr³"), { size: 16, fill: C.teal, op: fillK });
      }
      return s;
    }
    // pyrV / coneV: container filled by thirds
    const cone = mode === 'coneV';
    const fill = seg(t, 1, 1.7) / 3 + seg(t, 2, 2.4) / 3 + seg(t, 2.4, 2.8) / 3;
    const cx = 420, top = 80, bot = 320, w = 150;
    if (cone) {
      s += S.rect(cx - w / 2, top, w, bot - top, { fill: C.paper, stroke: C.ink, sw: 2 });
      s += S.rect(cx - w / 2, bot - (bot - top) * fill, w, (bot - top) * fill, { fill: '#8FC7F2', stroke: 'none' });
      s += S.path(`M${cx - w / 2},${top} A${w / 2},14 0 0 0 ${cx + w / 2},${top} A${w / 2},14 0 0 0 ${cx - w / 2},${top}`, { stroke: C.ink, sw: 1.8 });
      s += S.path(`M${120},${bot} L${170},${top} L${220},${bot}`, { fill: '#8FC7F2', stroke: C.ink, sw: 2 });
    } else {
      s += S.rect(cx - w / 2, top, w, bot - top, { fill: C.paper, stroke: C.ink, sw: 2 });
      s += S.rect(cx - w / 2, bot - (bot - top) * fill, w, (bot - top) * fill, { fill: '#F2D08A', stroke: 'none' });
      s += S.poly([[120, bot], [220, bot], [170, top]], { fill: '#F2D08A', stroke: C.ink, sw: 2 });
    }
    for (let i = 1; i <= 2; i++) s += S.line(cx - w / 2 - 10, bot - (bot - top) * i / 3, cx + w / 2 + 10, bot - (bot - top) * i / 3, { stroke: C.muted, sw: 1, dash: '4 4', op: seg(t, 2, 3) });
    const pours = Math.round(fill * 3);
    s += S.text(cx, bot + 34, `${pours} × ${cone ? B('cone', 'කේතුව', "கூம்பு") : B('pyramid', 'පිරමීඩය', "கூம்பகம்")}`, { size: 17, fill: C.teal, op: seg(t, 1, 1.4) });
    s += S.arrow([235, 150], [cx - w / 2 - 14, 150], { stroke: C.muted, sw: 2, op: seg(t, 1, 1.3) * (t < 3 ? 1 : 0.3) });
    s += S.text(320, 385, cone ? 'V = ⅓πr²h' : 'V = ⅓ × a² × h', { math: true, size: 24, fill: C.teal, op: seg(t, 2.4, 3) });
    return s;
  }
};

/* ---------- 5. cube of a binomial ---------- */
VIZ.cubebin = {
  defaults: { a: 3, b: 1.6, sign: 1 },
  caps: p => p.sign > 0 ? [
    B('A cube of side (a + b). Its volume is (a + b)³.', 'පැත්ත (a + b) වූ ඝනකයක්. එහි පරිමාව (a + b)³ වේ.', "பக்கம் (a + b) ஆகவுள்ள கனவுரு. அதன் கனவளவு (a + b)³."),
    B('Cut each edge into a and b. The cube splits into 8 blocks.', 'සෑම දාරයක්ම a සහ b ලෙස කපන්න. ඝනකය කොටස් 8 කට බෙදේ.', "ஒவ்வொரு விளிம்பையும் a, b ஆக வெட்டுக. கனவுரு 8 குற்றிகளாகப் பிரியும்."),
    B('One a³ cube and three a²b slabs.', 'a³ ඝනකයක් සහ a²b පුවරු තුනක්.', "ஒரு a³ கனவுருவும் மூன்று a²b பலகைகளும்."),
    B('Three ab² rods and one b³ cube.', 'ab² දඬු තුනක් සහ b³ ඝනකයක්.', "மூன்று ab² கோல்களும் ஒரு b³ கனவுருவும்."),
    B('(a + b)³ = a³ + 3a²b + 3ab² + b³', '(a + b)³ = a³ + 3a²b + 3ab² + b³', "(a + b)³ = a³ + 3a²b + 3ab² + b³")
  ] : [
    B('Write a − b as a + (−b) and use the same pattern.', 'a − b යන්න a + (−b) ලෙස ලියා එම රටාවම යොදන්න.', "a − b ஐ a + (−b) என எழுதி அதே கோலத்தைப் பயன்படுத்துக."),
    B('(a − b)³ = a³ + 3a²(−b) + 3a(−b)² + (−b)³', '(a − b)³ = a³ + 3a²(−b) + 3a(−b)² + (−b)³', "(a − b)³ = a³ + 3a²(−b) + 3a(−b)² + (−b)³"),
    B('Odd powers of −b are negative; even powers are positive.', '−b හි ඔත්තේ බල සෘණ වේ; ඉරට්ටේ බල ධන වේ.', "−b இன் ஒற்றை வலுக்கள் மறை; இரட்டை வலுக்கள் நேர்."),
    B('(a − b)³ = a³ − 3a²b + 3ab² − b³. The signs alternate.', '(a − b)³ = a³ − 3a²b + 3ab² − b³. ලකුණු මාරුවෙන් මාරුවට පැමිණේ.', "(a − b)³ = a³ − 3a²b + 3ab² − b³. குறிகள் மாறி மாறி வரும்.")
  ],
  draw(t, p) {
    if (p.sign < 0) {
      const L = [['(a − b)³'], ['= a³ + 3a²(−b) + 3a(−b)² + (−b)³'], ['= a³ − 3a²b + 3ab² − b³']];
      let s = '';
      L.forEach((l, i) => { const k = i === 0 ? 1 : seg(t, i, i + 1); s += S.g(mathRow(320, 110 + i * 80, l, { anchor: 'middle', size: 28, fill: i === 2 ? C.teal : C.ink }), { op: k }); });
      const signs = ['+', '−', '+', '−'];
      signs.forEach((sg2, i) => { s += S.pill(170 + i * 100, 360, sg2 + ' ', { op: seg(t, 2, 3), fill: sg2 === '−' ? C.coralL : C.greenL }); });
      return s;
    }
    const a = p.a, b = p.b, sc = 34, o = [300, 250];
    const ex = seg(t, 1, 2) * 1.3;
    const blue = ['#BFD3F7', '#9DBAF0', '#82A4E6'], org = ['#FBDDA6', '#F6C77A', '#EDB35A'], grn = ['#BFE8D2', '#9BD8B9', '#7CC6A0'], red = ['#F7C6BA', '#EFA693', '#E58B74'];
    const show = [1, seg(t, 2, 2.6), seg(t, 2, 2.6), seg(t, 2, 2.6), seg(t, 3, 3.6), seg(t, 3, 3.6), seg(t, 3, 3.6), seg(t, 3, 3.6)];
    const blocks = [];
    for (const i of [0, 1]) for (const j of [0, 1]) for (const k of [0, 1]) blocks.push([i, j, k]);
    // draw back to front: smaller x+y first, lower z first
    blocks.sort((u, v) => (u[0] + u[1] - u[2] * 0.01) - (v[0] + v[1] - v[2] * 0.01));
    let s = '';
    blocks.forEach(([i, j, k]) => {
      const nb = i + j + k;
      const col = nb === 0 ? blue : nb === 1 ? org : nb === 2 ? grn : red;
      const opk = t < 1 ? 1 : nb === 0 ? 1 : nb === 1 ? Math.max(0.25, show[1]) : nb === 2 ? Math.max(0.25, show[4]) : Math.max(0.25, show[7]);
      const x = i ? a + ex : 0, y = j ? a + ex : 0, z = k ? a + ex : 0;
      s += g11.box(o, x, y, z, i ? b : a, j ? b : a, k ? b : a, col, opk, sc);
    });
    s += S.text(560, 60, 'a³', { math: true, size: 22, fill: '#2F5FB8', op: seg(t, 2, 2.6) });
    s += S.text(560, 95, '3a²b', { math: true, size: 22, fill: '#B9791B', op: seg(t, 2, 2.6) });
    s += S.text(560, 130, '3ab²', { math: true, size: 22, fill: '#217A51', op: seg(t, 3, 3.6) });
    s += S.text(560, 165, 'b³', { math: true, size: 22, fill: '#B2462D', op: seg(t, 3, 3.6) });
    s += S.text(320, 385, '(a + b)³ = a³ + 3a²b + 3ab² + b³', { math: true, size: 24, fill: C.teal, op: seg(t, 3.4, 4) });
    return s;
  }
};

/* ---------- 6. areas between parallel lines ---------- */
VIZ.shear = {
  defaults: { mode: 'para' },
  caps(p) {
    if (p.mode === 'para') return [
      B('ABCD is a parallelogram on base AB, between the parallel lines AB and DC.', 'ABCD යනු AB ආධාරකය මත, AB සහ DC සමාන්තර රේඛා අතර ඇති සමාන්තරාස්‍රයකි.', "ABCD என்பது AB, DC ஆகிய சமாந்தரக் கோடுகளுக்கு இடையில், அடி AB இலுள்ள இணைகரம்."),
      B('Slide the top edge along the upper parallel line. ABEF is another parallelogram on the same base.', 'ඉහළ දාරය ඉහළ සමාන්තර රේඛාව දිගේ ලිස්සා යවන්න. ABEF එකම ආධාරකය මත ඇති තවත් සමාන්තරාස්‍රයකි.', "மேல் விளிம்பை மேலுள்ள சமாந்தரக் கோடு வழியே நகர்த்துக. ABEF அதே அடியிலுள்ள இன்னோர் இணைகரம்."),
      B('Both have the same base AB and the same perpendicular height h.', 'දෙකටම එකම ආධාරකය AB සහ එකම ලම්බ උස h ඇත.', "இரண்டுக்கும் ஒரே அடி AB உம் ஒரே செங்குத்துயரம் h உம் உண்டு."),
      B('Parallelograms on the same base and between the same parallels are equal in area: area = AB × h.', 'එකම ආධාරකය මත හා එකම සමාන්තර රේඛා යුගලයක් අතර පිහිටි සමාන්තරාස්‍ර වර්ගඵලයෙන් සමාන වේ: වර්ගඵලය = AB × h.', "ஒரே அடியிலும் ஒரே சமாந்தரக் கோடுகளுக்கு இடையிலும் உள்ள இணைகரங்கள் பரப்பளவில் சமம்: பரப்பளவு = AB × h.")
    ];
    if (p.mode === 'tri') return [
      B('A parallelogram ABCD and a triangle ABE share the base AB and lie between the same parallels.', 'ABCD සමාන්තරාස්‍රය සහ ABE ත්‍රිකෝණය AB ආධාරකය බෙදා ගන්නා අතර එකම සමාන්තර රේඛා අතර පිහිටයි.', "இணைகரம் ABCD உம் முக்கோணி ABE உம் அடி AB ஐப் பொதுவாகக் கொண்டு ஒரே சமாந்தரக் கோடுகளுக்கு இடையில் உள்ளன."),
      B('The diagonal AC cuts the parallelogram into two equal triangles.', 'AC විකර්ණය සමාන්තරාස්‍රය සමාන ත්‍රිකෝණ දෙකකට බෙදයි.', "மூலைவிட்டம் AC இணைகரத்தைச் சமமான இரண்டு முக்கோணிகளாகப் பிரிக்கும்."),
      B('Slide E along the parallel line: triangle ABE keeps the same base and height, so the same area as ABC.', 'E සමාන්තර රේඛාව දිගේ ගෙන යන්න: ABE ත්‍රිකෝණයට එම ආධාරකය සහ උස ඇති බැවින් එහි වර්ගඵලය ABC ට සමාන වේ.', "E ஐச் சமாந்தரக் கோடு வழியே நகர்த்துக: முக்கோணி ABE அதே அடியையும் உயரத்தையும் பேணுவதால், ABC இன் அதே பரப்பளவைக் கொண்டிருக்கும்."),
      B('So the triangle is half of the parallelogram: area of △ABE = ½ × area of ABCD.', 'එබැවින් ත්‍රිකෝණය සමාන්තරාස්‍රයෙන් අඩකි: △ABE හි වර්ගඵලය = ½ × ABCD හි වර්ගඵලය.', "எனவே முக்கோணி இணைகரத்தின் அரைவாசி: △ABE இன் பரப்பளவு = ½ × ABCD இன் பரப்பளவு.")
    ];
    return [
      B('Triangles ABP and ABQ have the same base AB.', 'ABP සහ ABQ ත්‍රිකෝණවලට එකම ආධාරකය AB ඇත.', "ABP, ABQ ஆகிய முக்கோணிகளுக்கு ஒரே அடி AB உண்டு."),
      B('P and Q lie on a line parallel to AB, so both triangles have the same height.', 'P සහ Q, AB ට සමාන්තර රේඛාවක් මත පිහිටන බැවින් ත්‍රිකෝණ දෙකටම එකම උස ඇත.', "P, Q ஆகியன AB இற்குச் சமாந்தரமான கோட்டில் உள்ளதால், இரண்டு முக்கோணிகளுக்கும் ஒரே உயரம் உண்டு."),
      B('Move the apex along the line: the area does not change.', 'ශීර්ෂය රේඛාව දිගේ ගෙන යන්න: වර්ගඵලය වෙනස් නොවේ.', "உச்சியைக் கோடு வழியே நகர்த்துக: பரப்பளவு மாறுவதில்லை."),
      B('Triangles on the same base and between the same parallels are equal in area. The converse is also true.', 'එකම ආධාරකය මත හා එකම සමාන්තර රේඛා අතර ඇති ත්‍රිකෝණ වර්ගඵලයෙන් සමාන වේ. එහි විලෝමය ද සත්‍ය වේ.', "ஒரே அடியிலும் ஒரே சமாந்தரக் கோடுகளுக்கு இடையிலும் உள்ள முக்கோணிகள் பரப்பளவில் சமம். மறுதலையும் உண்மை.")
    ];
  },
  draw(t, p) {
    const yT = 110, yB = 310, A = [150, yB], Bp = [390, yB];
    let s = S.line(40, yT, 610, yT, { stroke: C.muted, sw: 1.6 }) + S.line(40, yB, 610, yB, { stroke: C.muted, sw: 1.6 });
    s += S.text(620, yT, 'l', { math: true, italic: true, size: 16, fill: C.muted, anchor: 'start' }) + S.text(620, yB, 'm', { math: true, italic: true, size: 16, fill: C.muted, anchor: 'start' });
    const lab = (pt, l, dy) => S.text(pt[0], pt[1] + dy, l, { size: 17, weight: 800 });
    if (p.mode === 'para') {
      const D = [210, yT], Cc = [450, yT];
      s += S.poly([A, Bp, Cc, D], { fill: C.blueL, stroke: C.blue, sw: 2.5, op: 1 - 0.5 * seg(t, 1, 2) });
      const off = 180 * seg(t, 1, 2);
      const F = [D[0] + off, yT], E = [Cc[0] + off, yT];
      if (t > 1) s += S.poly([A, Bp, E, F], { fill: C.orangeL, stroke: C.orange, sw: 2.5, fop: 0.7 });
      s += lab(A, 'A', 22) + lab(Bp, 'B', 22) + lab(D, 'D', -18) + lab(Cc, 'C', -18);
      if (t > 1) s += lab(F, 'F', -18) + lab(E, 'E', -18);
      const kh = seg(t, 2, 3);
      if (kh > 0) s += S.line(560, yB, 560, lerp(yB, yT, kh), { stroke: C.coral, sw: 2.5, dash: '6 4' }) + S.text(574, 210, 'h', { math: true, italic: true, size: 20, fill: C.coral, op: kh });
      s += S.text(320, 370, B('area ABCD = area ABEF = AB × h', 'ABCD වර්ගඵලය = ABEF වර්ගඵලය = AB × h', "பரப்பளவு ABCD = பரப்பளவு ABEF = AB × h"), { size: 17, fill: C.teal, op: seg(t, 2.4, 3) });
      return s;
    }
    if (p.mode === 'tri') {
      const D = [210, yT], Cc = [450, yT];
      s += S.poly([A, Bp, Cc, D], { fill: C.blueL, stroke: C.blue, sw: 2.5 });
      const kd = seg(t, 1, 2);
      if (kd > 0) s += S.partial(A, Cc, kd, { stroke: C.blue, sw: 2.2 }) + S.poly([A, Bp, Cc], { fill: C.blue, stroke: 'none', fop: 0.18 * kd });
      const ex = lerp(Cc[0], 260, seg(t, 2, 3)), E = [ex, yT];
      if (t > 2) s += S.poly([A, Bp, E], { fill: C.orange, stroke: C.orange, sw: 2.5, fop: 0.35 }) + lab(E, 'E', -18);
      s += lab(A, 'A', 22) + lab(Bp, 'B', 22) + lab(D, 'D', -18) + lab(Cc, 'C', -18);
      s += S.text(320, 370, B('△ABE = ½ × ABCD', '△ABE = ½ × ABCD', "△ABE = ½ × ABCD"), { size: 18, fill: C.teal, op: seg(t, 2.4, 3) });
      return s;
    }
    const k = seg(t, 2, 3), Pp = [lerp(200, 520, k * 0.5 + 0.0), yT], Q = [lerp(470, 110, seg(t, 2, 3)), yT];
    s += S.poly([A, Bp, [220, yT]], { fill: C.blueL, stroke: C.blue, sw: 2.5, op: seg(t, 0, 0.5) || 1 });
    if (t > 0.5) s += S.poly([A, Bp, Pp], { fill: C.blue, stroke: C.blue, sw: 2.2, fop: 0.25 });
    s += S.poly([A, Bp, Q], { fill: C.orange, stroke: C.orange, sw: 2.5, fop: 0.3, op: seg(t, 0.4, 1) });
    s += lab(A, 'A', 22) + lab(Bp, 'B', 22) + lab(Pp, 'P', -18) + S.text(Q[0], Q[1] - 18, 'Q', { size: 17, weight: 800, op: seg(t, 0.4, 1) });
    const kh = seg(t, 1, 2);
    if (kh > 0) s += S.line(560, yB, 560, lerp(yB, yT, kh), { stroke: C.coral, sw: 2.5, dash: '6 4' }) + S.text(574, 210, 'h', { math: true, italic: true, size: 20, fill: C.coral, op: kh });
    s += S.text(320, 370, B('area △ABP = area △ABQ = ½ × AB × h', '△ABP වර්ගඵලය = △ABQ වර්ගඵලය = ½ × AB × h', "பரப்பளவு △ABP = பரப்பளவு △ABQ = ½ × AB × h"), { size: 17, fill: C.teal, op: seg(t, 2.4, 3) });
    return s;
  }
};

/* ---------- 7. a row of calculation boxes (loans, compound interest, shares) ---------- */
VIZ.flow = {
  caps: p => p.caps,
  draw(t, p) {
    let s = '';
    if (p.title) s += S.text(320, 30, p.title, { size: 15, fill: C.muted, weight: 700 });
    const rows = p.rows; // [[{t,v}...], ...] each row appears at step i+1
    rows.forEach((row, i) => {
      const k = i === 0 ? Math.max(0.35, seg(t, 0, 1)) : seg(t, i, i + 1);
      if (k <= 0) return;
      s += g11.boxRow(0, 60 + i * 96, row, k);
    });
    if (p.result) s += S.text(320, 385, p.result, { size: 18, fill: C.teal, weight: 800, op: seg(t, p.caps.length - 1.6, p.caps.length - 1) });
    return s;
  }
};
/* bars that change over time (reducing balance, compound growth, GP terms) */
VIZ.bars = {
  caps: p => p.caps,
  draw(t, p) {
    const n = p.vals.length, max = Math.max(...p.vals.map(v => Math.abs(v))), bw = Math.min(70, 540 / n - 10), H = 250;
    let s = S.line(40, 320, 610, 320, { stroke: C.muted, sw: 1.5 });
    p.vals.forEach((v, i) => {
      const k = seg(t, (p.at || [])[i] !== undefined ? p.at[i] : Math.min(p.caps.length - 2, 1 + i * (p.caps.length - 2) / n), ((p.at || [])[i] !== undefined ? p.at[i] : Math.min(p.caps.length - 2, 1 + i * (p.caps.length - 2) / n)) + 0.6);
      const x = 60 + i * (540 / n) + (540 / n - bw) / 2, h = H * v / max * k;
      s += S.rect(x, 320 - h, bw, h, { rx: 4, fill: (p.cols || [])[i] || C.blue, stroke: 'none', op: 0.85 });
      if (k > 0.6) s += S.text(x + bw / 2, 310 - h, p.lab ? p.lab[i] : fmt(v, 2), { size: n > 8 ? 10 : 13, fill: C.ink, op: k });
      s += S.text(x + bw / 2, 340, p.xs ? p.xs[i] : String(i + 1), { size: 12, fill: C.muted });
    });
    if (p.xt) s += S.text(325, 365, p.xt, { size: 13, fill: C.muted });
    if (p.result) s += S.text(320, 392, p.result, { size: 17, fill: C.teal, weight: 800, op: seg(t, p.caps.length - 1.6, p.caps.length - 1) });
    return s;
  }
};

/* ---------- 8. mid-point theorem ---------- */
VIZ.midpt = {
  defaults: { mode: 'thm' },
  caps(p) {
    if (p.mode === 'thm') return [
      B('Triangle ABC. Mark D, the mid-point of AB, and E, the mid-point of AC.', 'ABC ත්‍රිකෝණය. AB හි මධ්‍ය ලක්ෂ්‍යය D ද AC හි මධ්‍ය ලක්ෂ්‍යය E ද ලකුණු කරන්න.', "முக்கோணி ABC. AB இன் நடுப்புள்ளி D ஐயும் AC இன் நடுப்புள்ளி E ஐயும் குறிக்க."),
      B('Join DE.', 'DE යා කරන්න.', "DE ஐ இணைக்க."),
      B('DE is parallel to BC.', 'DE, BC ට සමාන්තර වේ.', "DE, BC இற்குச் சமாந்தரம்."),
      B('Slide DE down: two copies of DE fit exactly along BC, so DE = ½BC.', 'DE පහළට ගෙන යන්න: DE පිටපත් දෙකක් BC දිගේ හරියටම ගැළපේ, එබැවින් DE = ½BC.', "DE ஐக் கீழே நகர்த்துக: DE இன் இரண்டு பிரதிகள் BC வழியே சரியாகப் பொருந்தும்; எனவே DE = ½BC."),
      B('Mid-point theorem: the line joining the mid-points of two sides is parallel to the third side and equal to half of it.', 'මධ්‍ය ලක්ෂ්‍ය ප්‍රමේයය: ත්‍රිකෝණයක පාද දෙකක මධ්‍ය ලක්ෂ්‍ය යා කරන රේඛාව තුන්වන පාදයට සමාන්තර වන අතර එහි දිගින් අඩකට සමාන වේ.', "நடுப்புள்ளித் தேற்றம்: இரண்டு பக்கங்களின் நடுப்புள்ளிகளை இணைக்கும் கோடு மூன்றாவது பக்கத்துக்குச் சமாந்தரமாகவும் அதன் அரைவாசிக்குச் சமமாகவும் இருக்கும்.")
    ];
    if (p.mode === 'proof') return [
      B('D and E are the mid-points of AB and AC. Produce DE to F so that DE = EF.', 'D සහ E යනු AB සහ AC හි මධ්‍ය ලක්ෂ්‍ය වේ. DE = EF වන සේ DE, F දක්වා දික් කරන්න.', "D, E என்பன AB, AC இன் நடுப்புள்ளிகள். DE = EF ஆகுமாறு DE ஐ F வரை நீட்டுக."),
      B('Join CF. In △ADE and △CFE: AE = EC, DE = EF and the vertically opposite angles are equal.', 'CF යා කරන්න. △ADE සහ △CFE හි: AE = EC, DE = EF සහ ප්‍රතිමුඛ කෝණ සමාන වේ.', "CF ஐ இணைக்க. △ADE, △CFE இல்: AE = EC, DE = EF, குத்தெதிர்க் கோணங்கள் சமம்."),
      B('So △ADE ≡ △CFE (SAS). Hence CF = AD = DB and ∠DAE = ∠FCE, so CF ∥ BA.', 'එබැවින් △ADE ≡ △CFE (පා.කෝ.පා.). එනිසා CF = AD = DB සහ ∠DAE = ∠FCE, එබැවින් CF ∥ BA.', "எனவே △ADE ≡ △CFE (ப.கோ.ப.). ஆகவே CF = AD = DB, ∠DAE = ∠FCE; எனவே CF ∥ BA."),
      B('DBCF has a pair of opposite sides equal and parallel, so it is a parallelogram.', 'DBCF හි එක් සම්මුඛ පාද යුගලයක් සමාන හා සමාන්තර බැවින් එය සමාන්තරාස්‍රයකි.', "DBCF இற்கு ஒரு சோடி எதிர்ப்பக்கங்கள் சமமும் சமாந்தரமும்; எனவே அது ஓர் இணைகரம்."),
      B('So DF ∥ BC and DF = BC. Since DE = ½DF, we get DE ∥ BC and DE = ½BC.', 'එබැවින් DF ∥ BC සහ DF = BC. DE = ½DF බැවින් DE ∥ BC සහ DE = ½BC ලැබේ.', "எனவே DF ∥ BC, DF = BC. DE = ½DF ஆதலால் DE ∥ BC, DE = ½BC.")
    ];
    return [
      B('Triangle ABC. D is the mid-point of AB.', 'ABC ත්‍රිකෝණය. D යනු AB හි මධ්‍ය ලක්ෂ්‍යයයි.', "முக்கோணி ABC. D என்பது AB இன் நடுப்புள்ளி."),
      B('Draw a line through D parallel to BC. It meets AC at E.', 'D හරහා BC ට සමාන්තර රේඛාවක් අඳින්න. එය AC, E හිදී හමු වේ.', "D இனூடாக BC இற்குச் சமாந்தரமான கோட்டை வரைக. அது AC ஐ E இல் சந்திக்கிறது."),
      B('Measure AE and EC: they are equal.', 'AE සහ EC මනින්න: ඒවා සමාන වේ.', "AE, EC ஐ அளக்க: அவை சமம்."),
      B('Converse: the line through the mid-point of one side, parallel to another side, bisects the third side.', 'විලෝමය: ත්‍රිකෝණයක එක් පාදයක මධ්‍ය ලක්ෂ්‍යය හරහා තවත් පාදයකට සමාන්තරව අඳින රේඛාව තුන්වන පාදය සමච්ඡේදනය කරයි.', "மறுதலை: ஒரு பக்கத்தின் நடுப்புள்ளியினூடாக இன்னொரு பக்கத்துக்குச் சமாந்தரமாக வரையப்படும் கோடு மூன்றாவது பக்கத்தை இருசமகூறிடும்.")
    ];
  },
  draw(t, p) {
    const A = [250, 60], Bp = [110, 330], Cc = [520, 330], D = mix(A, Bp, 0.5), E = mix(A, Cc, 0.5);
    let s = S.poly([A, Bp, Cc], { fill: C.soft, stroke: C.ink, sw: 2.5 });
    const lab = (pt, l, dx, dy) => S.text(pt[0] + dx, pt[1] + dy, l, { size: 17, weight: 800 });
    s += lab(A, 'A', 0, -18) + lab(Bp, 'B', -14, 14) + lab(Cc, 'C', 14, 14);
    if (p.mode === 'conv') {
      s += S.dot(D, { r: 5 }) + lab(D, 'D', -18, 0) + S.ticks(A, D, 1) + S.ticks(D, Bp, 1);
      const k = seg(t, 1, 2), F = [D[0] + 360, D[1]];
      s += S.partial(D, F, k, { stroke: C.blue, sw: 2.5, dash: '7 5' });
      if (k >= 1) s += S.dot(E, { r: 5, fill: C.blue }) + lab(E, 'E', 18, 0);
      const k2 = seg(t, 2, 3);
      if (k2 > 0) s += S.ticks(A, E, 2, { stroke: C.coral, op: k2 }) + S.ticks(E, Cc, 2, { stroke: C.coral, op: k2 }) + S.text(320, 380, 'AE = EC', { math: true, size: 22, fill: C.teal, op: k2 });
      return s;
    }
    s += S.dot(D, { r: 5 }) + S.dot(E, { r: 5 }) + lab(D, 'D', -18, 0) + lab(E, 'E', 18, 0);
    s += S.ticks(A, D, 1) + S.ticks(D, Bp, 1) + S.ticks(A, E, 2) + S.ticks(E, Cc, 2);
    if (p.mode === 'thm') {
      s += S.partial(D, E, seg(t, 1, 2), { stroke: C.blue, sw: 3 });
      const k3 = seg(t, 2, 3);
      if (k3 > 0) s += S.text(mix(D, E, 0.5)[0], D[1] - 16, '›', { size: 26, fill: C.coral, op: k3 }) + S.text(320, Bp[1] - 12, '›', { size: 26, fill: C.coral, op: k3 });
      const k4 = seg(t, 3, 4);
      if (k4 > 0) {
        const dy = (Bp[1] - D[1]) * k4, w = E[0] - D[0];
        s += S.line(D[0] + (Bp[0] - D[0]) * k4, D[1] + dy, D[0] + (Bp[0] - D[0]) * k4 + w, D[1] + dy, { stroke: C.blue, sw: 5, op: 0.6 });
        s += S.line(D[0] + (Bp[0] - D[0]) * k4 + w, D[1] + dy, D[0] + (Bp[0] - D[0]) * k4 + 2 * w, D[1] + dy, { stroke: C.orange, sw: 5, op: 0.6 * k4 });
      }
      s += S.text(320, 385, 'DE ∥ BC,  DE = ½ BC', { math: true, size: 22, fill: C.teal, op: seg(t, 3.5, 4) });
      return s;
    }
    const F = [E[0] + (E[0] - D[0]), E[1]];
    s += S.seg(D, E, { stroke: C.blue, sw: 3 }) + S.partial(E, F, seg(t, 0, 0.8), { stroke: C.blue, sw: 3, dash: '7 5' });
    if (t > 0.6) s += S.dot(F, { r: 5, fill: C.blue }) + lab(F, 'F', 16, -6);
    s += S.partial(Cc, F, seg(t, 1, 1.6), { stroke: C.orange, sw: 3 });
    if (t > 1) s += S.poly([A, D, E], { fill: C.blue, stroke: 'none', fop: 0.2 * seg(t, 1, 2) }) + S.poly([Cc, F, E], { fill: C.orange, stroke: 'none', fop: 0.3 * seg(t, 1, 2) });
    if (t > 3) s += S.poly([D, Bp, Cc, F], { fill: C.green, stroke: C.green, sw: 2.5, fop: 0.15 * seg(t, 3, 3.6) });
    s += S.text(320, 385, 'DE ∥ BC,  DE = ½ BC', { math: true, size: 22, fill: C.teal, op: seg(t, 3.4, 4) });
    return s;
  }
};

/* ---------- 9. general function graphs (lines and quadratics) ---------- */
VIZ.fgraph = {
  /* p.f: [a,b,c] for y = ax² + bx + c; p.g: optional second [a,b,c]; p.range [xmin,xmax,ymin,ymax]
     p.show: list of features: 'pts','turn','axis','roots','inter','band' ; p.caps: captions; p.at: step at which each feature appears */
  caps: p => p.caps,
  draw(t, p) {
    const [xmin, xmax, ymin, ymax] = p.range;
    const A = axes({ xmin, xmax, ymin, ymax, x0: 70, y0: 30, w: 480, h: 340, step: p.step || 1, ystep: p.ystep || p.step || 1 });
    let s = A.grid;
    const F = c => x => c[0] * x * x + c[1] * x + c[2];
    const nn = p.caps.length - 1, at = {};
    Object.entries(p.at || {}).forEach(([k, v]) => { at[k] = Math.min(v, nn - 0.6); });
    const f = F(p.f);
    // table points
    const kp = seg(t, at.pts !== undefined ? at.pts : 0, (at.pts !== undefined ? at.pts : 0) + 0.8);
    if (p.pts !== false) for (let x = Math.ceil(xmin); x <= xmax; x++) {
      const y = f(x);
      if (y >= ymin && y <= ymax) s += S.dot([A.X(x), A.Y(y)], { r: 4.5, fill: C.ink, op: kp });
    }
    const kc = seg(t, at.curve !== undefined ? at.curve : 1, (at.curve !== undefined ? at.curve : 1) + 1);
    if (kc > 0) s += A.curve(f, xmin, lerp(xmin, xmax, kc), { stroke: C.blue });
    if (p.g) {
      const kg = seg(t, at.g !== undefined ? at.g : 1, (at.g !== undefined ? at.g : 1) + 1);
      if (kg > 0) s += A.curve(F(p.g), xmin, lerp(xmin, xmax, kg), { stroke: C.orange });
    }
    if (p.f[0] !== 0) {
      const xv = -p.f[1] / (2 * p.f[0]), yv = f(xv);
      if (at.axis !== undefined) {
        const k = seg(t, at.axis, at.axis + 0.8);
        s += S.line(A.X(xv), A.Y(ymin), A.X(xv), A.Y(ymin) + (A.Y(ymax) - A.Y(ymin)) * k, { stroke: C.purple, sw: 2, dash: '7 5' });
        if (k > 0.9) s += S.text(A.X(xv) + 8, 50, `x = ${fmt(xv, 2)}`, { math: true, size: 16, fill: C.purple, anchor: 'start' });
      }
      if (at.turn !== undefined) {
        const k = seg(t, at.turn, at.turn + 0.6);
        s += S.circle(A.X(xv), A.Y(yv), 9, { stroke: C.coral, sw: 3, op: k });
        s += S.pill(clamp(A.X(xv), 120, 520), clamp(A.Y(yv) + (p.f[0] > 0 ? 30 : -30), 50, 360), `(${fmt(xv, 2)}, ${fmt(yv, 2)})`, { op: k, color: C.coral, math: true });
      }
      if (at.roots !== undefined) {
        const D = p.f[1] ** 2 - 4 * p.f[0] * p.f[2];
        if (D >= 0) [(-p.f[1] - Math.sqrt(D)) / (2 * p.f[0]), (-p.f[1] + Math.sqrt(D)) / (2 * p.f[0])].forEach(r => {
          const k = seg(t, at.roots, at.roots + 0.6);
          s += S.dot([A.X(r), A.Y(0)], { r: 7, fill: C.green, op: k }) + S.text(A.X(r), A.Y(0) + 26, fmt(r, 2), { math: true, size: 16, fill: C.green, op: k, weight: 800 });
        });
      }
    }
    if (p.g && at.inter !== undefined) {
      const a = p.f[0] - p.g[0], b = p.f[1] - p.g[1], c = p.f[2] - p.g[2];
      const xs = a === 0 ? (b !== 0 ? [-c / b] : []) : (b * b - 4 * a * c >= 0 ? [(-b - Math.sqrt(b * b - 4 * a * c)) / (2 * a), (-b + Math.sqrt(b * b - 4 * a * c)) / (2 * a)] : []);
      xs.forEach(x => {
        const k = seg(t, at.inter, at.inter + 0.6), y = f(x);
        s += S.circle(A.X(x), A.Y(y), 9, { stroke: C.coral, sw: 3, op: k }) + S.pill(clamp(A.X(x) + 60, 110, 520), clamp(A.Y(y) - 26, 40, 360), `(${fmt(x, 2)}, ${fmt(y, 2)})`, { op: k, color: C.coral, math: true });
      });
    }
    if (p.band && at.band !== undefined) {
      const [y1, y2] = p.band, k = seg(t, at.band, at.band + 0.8);
      s += S.rect(A.x0, A.Y(y2), A.w, A.Y(y1) - A.Y(y2), { fill: C.orange, stroke: 'none', fop: 0.18 * k });
    }
    if (p.label) s += S.pill(470, 48, p.label, { math: true, color: C.blue, op: seg(t, 1, 1.6) });
    if (p.label2) s += S.pill(470, 84, p.label2, { math: true, color: '#B9791B', op: seg(t, 1, 1.6) });
    return s;
  }
};

/* ---------- 10. completing the square (area model) ---------- */
VIZ.cmpsq = {
  defaults: { b: 6, c: 5 },
  caps: p => [
    B(`Start with x² + ${p.b}x: a square x² and a strip ${p.b} by x.`, `x² + ${p.b}x න් පටන් ගන්න: x² සමචතුරස්‍රයක් සහ ${p.b} × x තීරුවක්.`, `x² + ${p.b}x இலிருந்து தொடங்குக: ஒரு சதுரம் x² உம் ${p.b} × x கீலமும்.`),
    B(`Cut the strip in half: two strips of ${p.b / 2} by x.`, `තීරුව දෙකට කපන්න: ${p.b / 2} × x තීරු දෙකක්.`, `கீலத்தை இரண்டாக வெட்டுக: ${p.b / 2} × x ஆகவுள்ள இரண்டு கீலங்கள்.`),
    B('Move one strip to the bottom. The shape is almost a square of side (x + ' + p.b / 2 + ').', 'එක් තීරුවක් පහළට ගෙන යන්න. හැඩය පැත්ත (x + ' + p.b / 2 + ') වූ සමචතුරස්‍රයකට ආසන්න ය.', 'ஒரு கீலத்தைக் கீழே நகர்த்துக. உரு பக்கம் (x + ' + p.b / 2 + ') ஆன சதுரத்துக்கு அண்ணளவாகிறது.'),
    B(`The missing corner is (${p.b / 2})² = ${p.b * p.b / 4}. Add it and take it away again.`, `නැති කෙළවර (${p.b / 2})² = ${p.b * p.b / 4} වේ. එය එකතු කර නැවත අඩු කරන්න.`, `இல்லாத மூலை (${p.b / 2})² = ${p.b * p.b / 4}. அதனைக் கூட்டி மீண்டும் கழிக்க.`),
    B(`x² + ${p.b}x = (x + ${p.b / 2})² − ${p.b * p.b / 4}. This is completing the square.`, `x² + ${p.b}x = (x + ${p.b / 2})² − ${p.b * p.b / 4}. මෙය වර්ග පූරණයයි.`, `x² + ${p.b}x = (x + ${p.b / 2})² − ${p.b * p.b / 4}. இதுவே வர்க்கத்தைப் பூரணப்படுத்தல்.`)
  ],
  draw(t, p) {
    const x = 170, u = 22, h = p.b / 2 * u, x0 = 160, y0 = 70;
    let s = S.rect(x0, y0, x, x, { fill: C.blueL, stroke: C.blue, sw: 2.5 }) + S.text(x0 + x / 2, y0 + x / 2, 'x²', { math: true, size: 28, fill: C.blue });
    const k1 = seg(t, 1, 2), k2 = seg(t, 2, 3);
    // first half strip stays on the right
    s += S.rect(x0 + x, y0, h, x, { fill: C.orangeL, stroke: C.orange, sw: 2 }) + S.text(x0 + x + h / 2, y0 + x / 2, `${p.b / 2}x`, { math: true, size: 16, fill: '#B9791B' });
    // second half: starts next to the first, then rotates under the square
    const sx = lerp(x0 + x + h, x0, k2), sy = lerp(y0, y0 + x, k2);
    const w2 = lerp(h, x, k2), h2 = lerp(x, h, k2);
    s += S.rect(sx + 6 * (1 - k1) * (1 - k2), sy, w2, h2, { fill: C.orangeL, stroke: C.orange, sw: 2, op: k1 > 0 ? 1 : 0 });
    if (k1 > 0) s += S.text(sx + w2 / 2, sy + h2 / 2, `${p.b / 2}x`, { math: true, size: 16, fill: '#B9791B', op: k1 });
    if (k1 <= 0) s += S.text(x0 + x + h, y0 + x / 2 + 40, `${p.b}x`, { math: true, size: 16, fill: '#B9791B' });
    const k3 = seg(t, 3, 4);
    s += S.rect(x0 + x, y0 + x, h, h, { fill: C.coralL, stroke: C.coral, sw: 2, dash: '5 4', op: k3 }) + S.text(x0 + x + h / 2, y0 + x + h / 2, `${p.b * p.b / 4}`, { math: true, size: 15, fill: C.coral, op: k3 });
    s += S.text(x0 + (x + h) / 2, y0 - 18, `x + ${p.b / 2}`, { math: true, size: 18, op: seg(t, 3, 3.6) });
    s += S.text(320, 385, `x² + ${p.b}x = (x + ${p.b / 2})² − ${p.b * p.b / 4}`, { math: true, size: 24, fill: C.teal, op: seg(t, 3.4, 4) });
    return s;
  }
};

/* ---------- 11. proportional division and equiangular (similar) triangles ---------- */
VIZ.prop = {
  defaults: { mode: 'par', k: 0.4 },
  caps(p) {
    if (p.mode === 'par') return [
      B('Triangle ABC. Draw DE parallel to BC, with D on AB and E on AC.', 'ABC ත්‍රිකෝණය. AB මත D ද AC මත E ද වන සේ BC ට සමාන්තරව DE අඳින්න.', "முக்கோணி ABC. D, AB இலும் E, AC இலும் இருக்குமாறு BC இற்குச் சமாந்தரமாக DE ஐ வரைக."),
      B('Measure the parts of AB: AD and DB.', 'AB හි කොටස් මනින්න: AD සහ DB.', "AB இன் பகுதிகளை அளக்க: AD, DB."),
      B('Measure the parts of AC: AE and EC.', 'AC හි කොටස් මනින්න: AE සහ EC.', "AC இன் பகுதிகளை அளக்க: AE, EC."),
      B('The two sides are divided in the same ratio: AD : DB = AE : EC.', 'පාද දෙකම එකම අනුපාතයට බෙදේ: AD : DB = AE : EC.', "இரண்டு பக்கங்களும் ஒரே விகிதத்தில் பிரிக்கப்பட்டுள்ளன: AD : DB = AE : EC."),
      B('A line drawn parallel to one side of a triangle divides the other two sides proportionally. The converse is also true.', 'ත්‍රිකෝණයක එක් පාදයකට සමාන්තරව අඳින රේඛාවක් අනෙක් පාද දෙක සමානුපාතිකව බෙදයි. එහි විලෝමය ද සත්‍ය වේ.', "முக்கோணியின் ஒரு பக்கத்துக்குச் சமாந்தரமாக வரையப்படும் கோடு மற்றைய இரண்டு பக்கங்களையும் விகிதசமமாகப் பிரிக்கும். மறுதலையும் உண்மை.")
    ];
    return [
      B('Triangles ABC and PQR are equiangular: ∠A = ∠P, ∠B = ∠Q, ∠C = ∠R.', 'ABC සහ PQR ත්‍රිකෝණ සමකෝණික වේ: ∠A = ∠P, ∠B = ∠Q, ∠C = ∠R.', "ABC, PQR ஆகிய முக்கோணிகள் சமகோணமானவை: ∠A = ∠P, ∠B = ∠Q, ∠C = ∠R."),
      B('Move the small triangle onto the large one so that the equal angles at A and P match.', 'A සහ P හි සමාන කෝණ ගැළපෙන සේ කුඩා ත්‍රිකෝණය විශාල ත්‍රිකෝණය මතට ගෙන යන්න.', "A, P இலுள்ள சமமான கோணங்கள் பொருந்துமாறு சிறிய முக்கோணியைப் பெரியதன் மீது நகர்த்துக."),
      B('QR lies parallel to BC (equal corresponding angles).', 'QR, BC ට සමාන්තරව පිහිටයි (සමාන අනුරූප කෝණ).', "QR, BC இற்குச் சமாந்தரமாக அமைகிறது (சமமான ஒத்த கோணங்கள்)."),
      B('So the corresponding sides are in the same ratio: AB/PQ = BC/QR = AC/PR.', 'එබැවින් අනුරූප පාද එකම අනුපාතයෙන් ඇත: AB/PQ = BC/QR = AC/PR.', "எனவே ஒத்த பக்கங்கள் ஒரே விகிதத்தில் உள்ளன: AB/PQ = BC/QR = AC/PR."),
      B('Equiangular triangles have their corresponding sides proportional.', 'සමකෝණික ත්‍රිකෝණවල අනුරූප පාද සමානුපාතික වේ.', "சமகோண முக்கோணிகளின் ஒத்த பக்கங்கள் விகிதசமமானவை.")
    ];
  },
  draw(t, p) {
    const A = [260, 50], Bp = [90, 330], Cc = [540, 330];
    const lab = (pt, l, dx, dy, o = {}) => S.text(pt[0] + dx, pt[1] + dy, l, { size: 17, weight: 800, ...o });
    let s = '';
    if (p.mode === 'par') {
      const k = p.k, D = mix(A, Bp, k), E = mix(A, Cc, k);
      s += S.poly([A, Bp, Cc], { fill: C.soft, stroke: C.ink, sw: 2.5 }) + lab(A, 'A', 0, -18) + lab(Bp, 'B', -14, 14) + lab(Cc, 'C', 14, 14);
      s += S.partial(D, E, seg(t, 0, 0.8), { stroke: C.blue, sw: 3 }) + lab(D, 'D', -18, 0) + lab(E, 'E', 18, 0);
      const k1 = seg(t, 1, 1.6), k2 = seg(t, 2, 2.6);
      s += S.seg(A, D, { stroke: C.orange, sw: 6, op: 0.7 * k1 }) + S.seg(D, Bp, { stroke: C.purple, sw: 6, op: 0.6 * k1 });
      s += S.seg(A, E, { stroke: C.orange, sw: 6, op: 0.7 * k2 }) + S.seg(E, Cc, { stroke: C.purple, sw: 6, op: 0.6 * k2 });
      const r = fmt(k / (1 - k), 2);
      s += S.text(320, 375, `AD : DB = AE : EC  ( = ${fmt(k * 10, 1)} : ${fmt((1 - k) * 10, 1)} )`, { math: true, size: 20, fill: C.teal, op: seg(t, 3, 3.6) });
      return s + S.text(0, 0, '', { op: 0 }) + (r ? '' : '');
    }
    s += S.poly([A, Bp, Cc], { fill: C.blueL, stroke: C.blue, sw: 2.5 }) + lab(A, 'A', 0, -18) + lab(Bp, 'B', -14, 14) + lab(Cc, 'C', 14, 14);
    const sc = 0.55, k = seg(t, 1, 2);
    const off0 = [370, 110], off1 = A;
    const base = mix(off0, off1, k);
    const tr = q => [base[0] + (q[0] - A[0]) * sc, base[1] + (q[1] - A[1]) * sc];
    const Pp = tr(A), Q = tr(Bp), R = tr(Cc);
    s += S.poly([Pp, Q, R], { fill: C.orange, stroke: C.orange, sw: 2.5, fop: 0.35 }) + lab(Pp, 'P', 16, 0) + lab(Q, 'Q', -16, 4) + lab(R, 'R', 16, 4);
    s += S.angle(Bp, A, Cc, 26, { fill: C.greenL }) + S.angle(Cc, A, Bp, 26, { fill: C.purpleL });
    s += S.angle(Q, Pp, R, 18, { fill: C.greenL, k: k < 1 ? 1 : 1 }) + S.angle(R, Pp, Q, 18, { fill: C.purpleL });
    if (t > 2) s += S.seg(Q, R, { stroke: C.coral, sw: 3, op: seg(t, 2, 2.6) });
    s += S.text(320, 380, 'AB/PQ = BC/QR = AC/PR', { math: true, size: 22, fill: C.teal, op: seg(t, 3, 3.6) });
    return s;
  }
};

/* ---------- 12. data: histogram (unequal widths), frequency polygon, ogive ---------- */
VIZ.dist = {
  /* p.edges: class boundaries; p.f: frequencies; p.mode: 'hist' | 'poly' | 'ogive' */
  caps: p => p.caps,
  draw(t, p) {
    const e = p.edges, f = p.f, n = f.length;
    let s = '';
    if (p.mode === 'ogive') {
      const cf = []; f.reduce((a, v, i) => (cf[i] = a + v), 0);
      const N = cf[n - 1];
      const A = axes({ xmin: e[0], xmax: e[n], ymin: 0, ymax: Math.ceil(N / 10) * 10, x0: 70, y0: 30, w: 480, h: 320, step: e[1] - e[0], ystep: Math.ceil(N / 10) * 10 / 5 });
      s += A.grid;
      const pts = [[e[0], 0], ...cf.map((c, i) => [e[i + 1], c])];
      const kp = seg(t, 0.4, 1.2);
      pts.forEach(([x, y], i) => { s += S.dot([A.X(x), A.Y(y)], { r: 5, fill: C.ink, op: seg(t, 0.4 + i * 0.1, 0.6 + i * 0.1) }); });
      const kc = seg(t, 1, 2);
      if (kc > 0) {
        // smooth monotone curve through points
        const sm = [];
        for (let i = 0; i < pts.length - 1; i++) for (let j = 0; j < 12; j++) {
          const u = j / 12, a = pts[i], b = pts[i + 1], h = u * u * (3 - 2 * u);
          sm.push([A.X(lerp(a[0], b[0], u)), A.Y(lerp(a[1], b[1], h))]);
        }
        sm.push([A.X(pts[pts.length - 1][0]), A.Y(pts[pts.length - 1][1])]);
        s += S.pline(sm.slice(0, Math.max(2, Math.round(sm.length * kc))), { stroke: C.blue, sw: 3 });
      }
      const quart = (q, step, col, lab) => {
        const k = seg(t, step, step + 0.8);
        if (k <= 0) return '';
        const target = N * q;
        let x = e[n];
        for (let i = 0; i < pts.length - 1; i++) if (pts[i + 1][1] >= target) {
          const a = pts[i], b = pts[i + 1], r = (target - a[1]) / (b[1] - a[1] || 1);
          // invert smoothstep
          let lo = 0, hi = 1; for (let it = 0; it < 30; it++) { const m = (lo + hi) / 2; if (m * m * (3 - 2 * m) < r) lo = m; else hi = m; }
          x = lerp(a[0], b[0], lo); break;
        }
        return S.line(A.X(e[0]), A.Y(target), lerp(A.X(e[0]), A.X(x), k), A.Y(target), { stroke: col, sw: 2, dash: '6 4' }) +
          S.line(A.X(x), A.Y(target), A.X(x), lerp(A.Y(target), A.Y(0), k), { stroke: col, sw: 2, dash: '6 4' }) +
          S.text(A.X(x), A.Y(0) - 12, lab, { size: 14, fill: col, op: k, weight: 800 }) + S.text(A.X(x), A.Y(0) + 32, fmt(x, 1), { size: 13, fill: col, op: k, weight: 800 });
      };
      const nn = p.caps.length - 1;
      s += quart(0.25, nn - 1.6, C.green, 'Q₁') + quart(0.75, nn - 0.8, C.coral, 'Q₃');
      s += S.text(330, 395, B('cumulative frequency against upper class boundary', 'ඉහළ පන්ති මායිමට එදිරිව සමුච්චිත සංඛ්‍යාතය', "மேல் வகுப்பெல்லைக்கு எதிராகத் திரள் மீடிறன்"), { size: 13, fill: C.muted });
      return s;
    }
    const widths = f.map((_, i) => e[i + 1] - e[i]), wmin = Math.min(...widths);
    const dens = f.map((v, i) => v * wmin / widths[i]);
    const top = Math.max(...dens) * 1.25;
    const A = axes({ xmin: e[0] - (p.mode === 'poly' ? wmin : 0), xmax: e[n] + (p.mode === 'poly' ? wmin : 0), ymin: 0, ymax: Math.ceil(top), x0: 70, y0: 30, w: 480, h: 320, step: wmin, ystep: Math.max(1, Math.ceil(top / 6)) });
    s += A.grid;
    f.forEach((v, i) => {
      const k = seg(t, 0.3 + i * 0.15, 0.8 + i * 0.15), h = dens[i] * k;
      s += S.rect(A.X(e[i]), A.Y(h), A.X(e[i + 1]) - A.X(e[i]), A.Y(0) - A.Y(h), { fill: widths[i] !== wmin ? C.orangeL : C.blueL, stroke: C.blue, sw: 1.8, op: p.mode === 'poly' ? 1 - 0.5 * seg(t, 1.2, 2) : 1 });
      if (widths[i] !== wmin && p.mode === 'hist') s += S.text((A.X(e[i]) + A.X(e[i + 1])) / 2, A.Y(dens[i]) - 14, `${v} ÷ ${widths[i] / wmin} = ${fmt(dens[i], 1)}`, { size: 12, fill: C.coral, op: seg(t, 1.4, 2), weight: 700 });
    });
    if (p.mode === 'poly') {
      const mids = [[e[0] - wmin / 2, 0], ...f.map((v, i) => [(e[i] + e[i + 1]) / 2, dens[i]]), [e[n] + wmin / 2, 0]];
      mids.forEach(([x, y], i) => { s += S.dot([A.X(x), A.Y(y)], { r: 5, fill: C.coral, op: seg(t, 0.8, 1.2) }); });
      const k = seg(t, 1.2, 2);
      if (k > 0) s += S.pline(mids.slice(0, Math.max(2, Math.round(mids.length * k))).map(([x, y]) => [A.X(x), A.Y(y)]), { stroke: C.coral, sw: 3 });
    }
    s += S.text(330, 395, p.mode === 'hist' ? B('height = frequency ÷ (class width ÷ smallest width)', 'උස = සංඛ්‍යාතය ÷ (පන්තියේ තරම ÷ කුඩාම තරම)', "உயரம் = மீடிறன் ÷ (வகுப்பு அகலம் ÷ மிகச் சிறிய அகலம்)") : B('join the mid-points of the tops of the bars', 'තීරුවල මුදුන්වල මධ්‍ය ලක්ෂ්‍ය යා කරන්න', "சலாகைகளின் மேற்பக்க நடுப்புள்ளிகளை இணைக்க"), { size: 13, fill: C.muted, op: seg(t, 1, 2) });
    return s;
  }
};
/* quartiles of an ordered list */
VIZ.quart = {
  caps: p => p.caps,
  draw(t, p) {
    const d = p.data, n = d.length, w = Math.min(36, 600 / n);
    const x0 = 320 - (w * n) / 2;
    const med = arr => { const m = arr.length; return m % 2 ? arr[(m - 1) / 2] : (arr[m / 2 - 1] + arr[m / 2]) / 2; };
    const half = Math.floor(n / 2);
    const lo = d.slice(0, half), hi = d.slice(n % 2 ? half + 1 : half);
    let s = '';
    d.forEach((v, i) => {
      const x = x0 + i * w;
      let fill = C.paper;
      if (t > 1 && n % 2 && i === half) fill = C.tealL;
      if (t > 2 && i < half) fill = C.greenL;
      if (t > 3 && i >= n - hi.length) fill = C.coralL;
      s += S.rect(x + 2, 170, w - 4, 46, { rx: 8, fill, stroke: C.grid, sw: 1.5 }) + S.text(x + w / 2, 194, String(v), { math: true, size: w > 30 ? 17 : 13 });
    });
    const mark = (pos, lab, col, k) => {
      const x = x0 + pos * w;
      return S.arrow([x, 120], [x, 162], { stroke: col, sw: 2.5, head: 9, op: k }) + S.text(x, 104, lab, { size: 16, fill: col, op: k, weight: 800 });
    };
    const posMed = arr => (arr.length - 1) / 2;
    s += mark(half + (n % 2 ? 0.5 : 0), `Q₂ = ${fmt(med(d), 2)}`, C.teal, seg(t, 1, 1.6));
    s += mark(posMed(lo) + 0.5, `Q₁ = ${fmt(med(lo), 2)}`, C.green, seg(t, 2, 2.6));
    s += mark(n - hi.length + posMed(hi) + 0.5, `Q₃ = ${fmt(med(hi), 2)}`, C.coral, seg(t, 3, 3.6));
    s += S.text(320, 300, `${B('interquartile range', 'අන්තශ්චතුර්ථක පරාසය', "ஆயிடைக் கால்மான வீச்சு")} = Q₃ − Q₁ = ${fmt(med(hi), 2)} − ${fmt(med(lo), 2)} = ${fmt(med(hi) - med(lo), 2)}`, { size: 18, fill: C.teal, op: seg(t, 3.4, 4), weight: 800 });
    return s;
  }
};

/* ---------- 13. Pythagoras ---------- */
VIZ.pyth = {
  defaults: { a: 3, b: 4, mode: 'sq' },
  caps(p) {
    const c = Math.sqrt(p.a * p.a + p.b * p.b);
    if (p.mode === 'perp') return [
      B('In triangle ABC, AD is perpendicular to BC.', 'ABC ත්‍රිකෝණයේ AD, BC ට ලම්බ වේ.', "முக்கோணி ABC இல், AD, BC இற்குச் செங்குத்து."),
      B('In right triangle ABD: AB² = AD² + BD².', 'ABD ඍජුකෝණික ත්‍රිකෝණයේ: AB² = AD² + BD².', "செங்கோண முக்கோணி ABD இல்: AB² = AD² + BD²."),
      B('In right triangle ACD: AC² = AD² + DC².', 'ACD ඍජුකෝණික ත්‍රිකෝණයේ: AC² = AD² + DC².', "செங்கோண முக்கோணி ACD இல்: AC² = AD² + DC²."),
      B('Subtract to remove AD²: AB² − BD² = AC² − DC² (= AD²).', 'AD² ඉවත් කිරීමට අඩු කරන්න: AB² − BD² = AC² − DC² (= AD²).', "AD² ஐ நீக்கக் கழிக்க: AB² − BD² = AC² − DC² (= AD²).")
    ];
    return [
      B(`A right-angled triangle with sides ${p.a} and ${p.b} next to the right angle.`, `ඍජුකෝණයට යාබද පාද ${p.a} සහ ${p.b} වූ ඍජුකෝණික ත්‍රිකෝණයක්.`, `செங்கோணத்துக்கு அருகில் பக்கங்கள் ${p.a}, ${p.b} ஆகவுள்ள செங்கோண முக்கோணி.`),
      B(`Build squares on the two shorter sides: ${p.a}² = ${p.a * p.a} and ${p.b}² = ${p.b * p.b}.`, `කෙටි පාද දෙක මත සමචතුරස්‍ර සාදන්න: ${p.a}² = ${p.a * p.a} සහ ${p.b}² = ${p.b * p.b}.`, `இரண்டு சிறிய பக்கங்களின் மீதும் சதுரங்களை அமைக்க: ${p.a}² = ${p.a * p.a}, ${p.b}² = ${p.b * p.b}.`),
      B(`Build a square on the hypotenuse. Its area is ${p.a * p.a} + ${p.b * p.b} = ${p.a * p.a + p.b * p.b}.`, `කර්ණය මත සමචතුරස්‍රයක් සාදන්න. එහි වර්ගඵලය ${p.a * p.a} + ${p.b * p.b} = ${p.a * p.a + p.b * p.b} වේ.`, `செம்பக்கத்தின் மீது ஒரு சதுரத்தை அமைக்க. அதன் பரப்பளவு ${p.a * p.a} + ${p.b * p.b} = ${p.a * p.a + p.b * p.b}.`),
      B(`Pythagoras' theorem: (hypotenuse)² = sum of the squares of the other two sides. Hypotenuse = √${p.a * p.a + p.b * p.b} = ${fmt(c, 2)}.`, `පයිතගරස් ප්‍රමේයය: (කර්ණය)² = අනෙක් පාද දෙකේ වර්ගවල එකතුව. කර්ණය = √${p.a * p.a + p.b * p.b} = ${fmt(c, 2)}.`, `பைதகரசின் தேற்றம்: (செம்பக்கம்)² = மற்றைய இரண்டு பக்கங்களினதும் வர்க்கங்களின் கூட்டுத்தொகை. செம்பக்கம் = √${p.a * p.a + p.b * p.b} = ${fmt(c, 2)}.`)
    ];
  },
  draw(t, p) {
    let s = '';
    if (p.mode === 'perp') {
      const A = [250, 60], Bp = [90, 320], Cc = [560, 320], D = [250, 320];
      s += S.poly([A, Bp, Cc], { fill: C.soft, stroke: C.ink, sw: 2.5 }) + S.seg(A, D, { stroke: C.ink, sw: 2, dash: '6 4' }) + S.right(D, A, Cc, 14);
      s += S.poly([A, Bp, D], { fill: C.blue, stroke: 'none', fop: 0.22 * seg(t, 1, 1.6) }) + S.poly([A, Cc, D], { fill: C.orange, stroke: 'none', fop: 0.3 * seg(t, 2, 2.6) });
      [['A', A, 0, -18], ['B', Bp, -16, 12], ['C', Cc, 16, 12], ['D', D, 0, 22]].forEach(([l, pt, dx, dy]) => { s += S.text(pt[0] + dx, pt[1] + dy, l, { size: 17, weight: 800 }); });
      s += S.text(320, 375, 'AB² − BD² = AC² − DC²', { math: true, size: 22, fill: C.teal, op: seg(t, 2.4, 3) });
      return s;
    }
    const u = Math.min(36, 150 / Math.max(p.a, p.b)), O = [250, 260];
    const Bp = [O[0] + p.b * u, O[1]], A = [O[0], O[1] - p.a * u];
    s += S.poly([O, Bp, A], { fill: C.paper, stroke: C.ink, sw: 2.5 }) + S.right(O, A, Bp, 14);
    const k1 = seg(t, 1, 2), k2 = seg(t, 2, 3);
    const sqA = [O, A, [A[0] - p.a * u * k1, A[1]], [O[0] - p.a * u * k1, O[1]]];
    const sqB = [O, Bp, [Bp[0], Bp[1] + p.b * u * k1], [O[0], O[1] + p.b * u * k1]];
    s += S.poly(sqA, { fill: C.blueL, stroke: C.blue, sw: 2, op: k1 > 0 ? 1 : 0 }) + S.poly(sqB, { fill: C.orangeL, stroke: C.orange, sw: 2, op: k1 > 0 ? 1 : 0 });
    if (k1 > 0.5) s += S.text(O[0] - p.a * u / 2, O[1] - p.a * u / 2, `${p.a * p.a}`, { math: true, size: 20, fill: C.blue }) + S.text(O[0] + p.b * u / 2, O[1] + p.b * u / 2, `${p.b * p.b}`, { math: true, size: 20, fill: '#B9791B' });
    const v = [Bp[0] - A[0], Bp[1] - A[1]], nrm = [v[1], -v[0]];
    const Q1 = [Bp[0] + nrm[0] * k2, Bp[1] + nrm[1] * k2], Q2 = [A[0] + nrm[0] * k2, A[1] + nrm[1] * k2];
    if (k2 > 0) s += S.poly([A, Bp, Q1, Q2], { fill: C.greenL, stroke: C.green, sw: 2 }) + S.text((A[0] + Q1[0]) / 2, (A[1] + Q1[1]) / 2, `${p.a * p.a + p.b * p.b}`, { math: true, size: 22, fill: C.green, op: k2 });
    s += S.text(O[0] - 14, (O[1] + A[1]) / 2, String(p.a), { math: true, size: 17, anchor: 'end', op: 1 - k1 });
    s += S.text((O[0] + Bp[0]) / 2, O[1] + 18, String(p.b), { math: true, size: 17, op: 1 - k1 });
    return s;
  }
};

/* ---------- 14. trigonometry ---------- */
VIZ.trig = {
  defaults: { mode: 'ratio', ang: 35 },
  caps(p) {
    const m = p.mode;
    if (m === 'ratio') return [
      B(`A right-angled triangle with an acute angle θ = ${p.ang}°.`, `සුළු කෝණය θ = ${p.ang}° වූ ඍජුකෝණික ත්‍රිකෝණයක්.`, `கூர்ங்கோணம் θ = ${p.ang}° ஆகவுள்ள செங்கோண முக்கோணி.`),
      B('Name the sides from θ: the hypotenuse is opposite the right angle.', 'θ අනුව පාද නම් කරන්න: ඍජුකෝණයට සම්මුඛ පාදය කර්ණයයි.', "θ இலிருந்து பக்கங்களைப் பெயரிடுக: செம்பக்கம் செங்கோணத்துக்கு எதிரே உள்ளது."),
      B('The opposite side faces θ; the adjacent side is next to θ (not the hypotenuse).', 'සම්මුඛ පාදය θ ට මුහුණලා ඇත; බද්ධ පාදය θ අසල ඇත (කර්ණය නොවේ).', "எதிர்ப்பக்கம் θ ஐ நோக்கியுள்ளது; அயற்பக்கம் θ இற்கு அருகில் உள்ளது (செம்பக்கமல்ல)."),
      B('sin θ = opposite / hypotenuse, cos θ = adjacent / hypotenuse, tan θ = opposite / adjacent.', 'sin θ = සම්මුඛ පාදය / කර්ණය, cos θ = බද්ධ පාදය / කර්ණය, tan θ = සම්මුඛ පාදය / බද්ධ පාදය.', "sin θ = எதிர்ப்பக்கம் / செம்பக்கம், cos θ = அயற்பக்கம் / செம்பக்கம், tan θ = எதிர்ப்பக்கம் / அயற்பக்கம்."),
      B('Enlarge the triangle: the sides grow but the ratios stay the same. They depend only on θ.', 'ත්‍රිකෝණය විශාල කරන්න: පාද වැඩි වුවත් අනුපාත වෙනස් නොවේ. ඒවා θ මත පමණක් රඳා පවතී.', "முக்கோணியைப் பெரிதாக்குக: பக்கங்கள் வளர்கின்றன, ஆனால் விகிதங்கள் மாறுவதில்லை. அவை θ இல் மாத்திரம் தங்கியுள்ளன.")
    ];
    if (m === 'special') return [
      B('Take an equilateral triangle of side 2. All its angles are 60°.', 'පැත්ත 2 වූ සමපාද ත්‍රිකෝණයක් ගන්න. එහි සියලු කෝණ 60° වේ.', "பக்கம் 2 ஆகவுள்ள சமபக்க முக்கோணியை எடுக்க. அதன் எல்லாக் கோணங்களும் 60°."),
      B('Drop the perpendicular from the top. It bisects the base and the top angle: 30°, 60°, 90°.', 'ඉහළ සිට ලම්බය අඳින්න. එය පාදය සහ ඉහළ කෝණය සමච්ඡේදනය කරයි: 30°, 60°, 90°.', "உச்சியிலிருந்து செங்குத்தை இறக்குக. அது அடியையும் உச்சிக் கோணத்தையும் இருசமகூறிடும்: 30°, 60°, 90°."),
      B('The sides are 1, √3 and 2 (by Pythagoras).', 'පාද 1, √3 සහ 2 වේ (පයිතගරස් අනුව).', "பக்கங்கள் 1, √3, 2 (பைதகரசின்படி)."),
      B('sin 30° = ½, cos 30° = √3/2, tan 30° = 1/√3; sin 60° = √3/2, cos 60° = ½, tan 60° = √3.', 'sin 30° = ½, cos 30° = √3/2, tan 30° = 1/√3; sin 60° = √3/2, cos 60° = ½, tan 60° = √3.', "sin 30° = ½, cos 30° = √3/2, tan 30° = 1/√3; sin 60° = √3/2, cos 60° = ½, tan 60° = √3."),
      B('Half a unit square gives 45°: sides 1, 1, √2. So sin 45° = cos 45° = 1/√2 and tan 45° = 1.', 'ඒකක සමචතුරස්‍රයකින් අඩක් 45° ලබා දෙයි: පාද 1, 1, √2. එබැවින් sin 45° = cos 45° = 1/√2 සහ tan 45° = 1.', "அலகுச் சதுரத்தின் அரைவாசி 45° ஐத் தரும்: பக்கங்கள் 1, 1, √2. எனவே sin 45° = cos 45° = 1/√2, tan 45° = 1.")
    ];
    if (m === 'elev') return [
      B(`An observer looks at the top of a tower ${p.d} m away. The ground is horizontal.`, `නිරීක්ෂකයෙක් ${p.d} m දුරින් ඇති කුළුණක මුදුන දෙස බලයි. පොළොව තිරස් ය.`, `ஓர் அவதானிப்பவர் ${p.d} m தூரத்திலுள்ள கோபுரத்தின் உச்சியைப் பார்க்கிறார். நிலம் கிடையானது.`),
      B(`The angle between the horizontal and the line of sight upwards is the angle of elevation: ${p.ang}°.`, `තිරසට ඉහළින් දෘෂ්ටි රේඛාව සාදන කෝණය ආරෝහණ කෝණයයි: ${p.ang}°.`, `கிடைக்கும் மேல்நோக்கிய பார்வைக் கோட்டுக்கும் இடையிலான கோணம் ஏற்றக்கோணம்: ${p.ang}°.`),
      B(`tan ${p.ang}° = height / ${p.d}, so height = ${p.d} × tan ${p.ang}°.`, `tan ${p.ang}° = උස / ${p.d}, එබැවින් උස = ${p.d} × tan ${p.ang}°.`, `tan ${p.ang}° = உயரம் / ${p.d}; எனவே உயரம் = ${p.d} × tan ${p.ang}°.`),
      B(`Height = ${p.d} × ${fmt(Math.tan(rad(p.ang)), 4)} ≈ ${fmt(p.d * Math.tan(rad(p.ang)), 1)} m.`, `උස = ${p.d} × ${fmt(Math.tan(rad(p.ang)), 4)} ≈ ${fmt(p.d * Math.tan(rad(p.ang)), 1)} m.`, `உயரம் = ${p.d} × ${fmt(Math.tan(rad(p.ang)), 4)} ≈ ${fmt(p.d * Math.tan(rad(p.ang)), 1)} m.`),
      B('From the top, looking down at the observer, the angle below the horizontal is the angle of depression. It equals the angle of elevation (alternate angles).', 'මුදුනේ සිට නිරීක්ෂකයා දෙස පහළට බලන විට තිරසට පහළින් ඇති කෝණය අවරෝහණ කෝණයයි. එය ආරෝහණ කෝණයට සමාන වේ (ඒකාන්තර කෝණ).', "உச்சியிலிருந்து அவதானிப்பவரைக் கீழே பார்க்கும்போது கிடைக்குக் கீழுள்ள கோணம் இறக்கக்கோணம். அது ஏற்றக்கோணத்துக்குச் சமம் (ஒன்றுவிட்ட கோணங்கள்).")
    ];
    return [
      B('A bearing is measured from the north, clockwise, and written with three digits.', 'දිගංශය උතුරු දිශාවේ සිට දක්ෂිණාවර්තව මනින අතර ඉලක්කම් තුනකින් ලියනු ලැබේ.', "திசைகோள் வடக்கிலிருந்து வலஞ்சுழியாக அளக்கப்பட்டு மூன்று இலக்கங்களால் எழுதப்படும்."),
      B(`Turn clockwise from north through ${p.ang}°.`, `උතුරේ සිට දක්ෂිණාවර්තව ${p.ang}° ක් හැරෙන්න.`, `வடக்கிலிருந்து ${p.ang}° வலஞ்சுழியாகத் திரும்புக.`),
      B(`B is ${p.d} km from A on a bearing of ${String(p.ang).padStart(3, '0')}°.`, `B පිහිටන්නේ A සිට ${String(p.ang).padStart(3, '0')}° දිගංශයකින් ${p.d} km දුරිනි.`, `B, A இலிருந்து ${String(p.ang).padStart(3, '0')}° திசைகோளில் ${p.d} km தூரத்தில் உள்ளது.`),
      B(`Distance east = ${p.d} sin ${p.ang}° ≈ ${fmt(p.d * Math.sin(rad(p.ang)), 2)} km; distance north = ${p.d} cos ${p.ang}° ≈ ${fmt(p.d * Math.cos(rad(p.ang)), 2)} km.`, `නැගෙනහිරට දුර = ${p.d} sin ${p.ang}° ≈ ${fmt(p.d * Math.sin(rad(p.ang)), 2)} km; උතුරට දුර = ${p.d} cos ${p.ang}° ≈ ${fmt(p.d * Math.cos(rad(p.ang)), 2)} km.`, `கிழக்கு நோக்கிய தூரம் = ${p.d} sin ${p.ang}° ≈ ${fmt(p.d * Math.sin(rad(p.ang)), 2)} km; வடக்கு நோக்கிய தூரம் = ${p.d} cos ${p.ang}° ≈ ${fmt(p.d * Math.cos(rad(p.ang)), 2)} km.`)
    ];
  },
  draw(t, p) {
    let s = '';
    const m = p.mode;
    if (m === 'ratio') {
      const sc = 1 + 0.35 * seg(t, 3.2, 4), O = [130, 320], L = 300 * sc / 1.35;
      const Bp = [O[0] + L * Math.cos(rad(p.ang)) * 1.0, O[1]], A = [Bp[0], O[1] - L * Math.sin(rad(p.ang))];
      const hyp = L;
      s += S.poly([O, Bp, A], { fill: C.soft, stroke: C.ink, sw: 2.5 }) + S.right(Bp, O, A, 14) + S.angle(O, Bp, A, 40, { fill: C.orangeL }) + S.text(O[0] + 56, O[1] - 14, 'θ', { math: true, italic: true, size: 20 });
      const k1 = seg(t, 1, 1.6), k2 = seg(t, 2, 2.6);
      s += S.seg(O, A, { stroke: C.purple, sw: 5, op: 0.8 * k1 }) + S.text((O[0] + A[0]) / 2 - 30, (O[1] + A[1]) / 2 - 12, B('hypotenuse', 'කර්ණය', "செம்பக்கம்"), { size: 15, fill: C.purple, op: k1 });
      s += S.seg(Bp, A, { stroke: C.coral, sw: 5, op: 0.8 * k2 }) + S.text(Bp[0] + 12, (Bp[1] + A[1]) / 2, B('opposite', 'සම්මුඛ', "எதிர்ப்பக்கம்"), { size: 15, fill: C.coral, op: k2, anchor: 'start' });
      s += S.seg(O, Bp, { stroke: C.blue, sw: 5, op: 0.8 * k2 }) + S.text((O[0] + Bp[0]) / 2, O[1] + 22, B('adjacent', 'බද්ධ', "அயற்பக்கம்"), { size: 15, fill: C.blue, op: k2 });
      const k3 = seg(t, 3, 3.6);
      s += S.text(470, 60, `sin ${p.ang}° = ${fmt(Math.sin(rad(p.ang)), 4)}`, { math: true, size: 18, fill: C.coral, op: k3 });
      s += S.text(470, 90, `cos ${p.ang}° = ${fmt(Math.cos(rad(p.ang)), 4)}`, { math: true, size: 18, fill: C.blue, op: k3 });
      s += S.text(470, 120, `tan ${p.ang}° = ${fmt(Math.tan(rad(p.ang)), 4)}`, { math: true, size: 18, fill: C.ink, op: k3 });
      return s + (hyp ? '' : '');
    }
    if (m === 'special') {
      const k5 = seg(t, 3.3, 4);
      if (k5 <= 0) {
        const u = 130, Bp = [190, 330], Cc = [190 + 2 * u, 330], A = [190 + u, 330 - Math.sqrt(3) * u], D = [190 + u, 330];
        s += S.poly([A, Bp, Cc], { fill: C.soft, stroke: C.ink, sw: 2.5 });
        const k1 = seg(t, 1, 2);
        if (k1 > 0) s += S.partial(A, D, k1, { stroke: C.coral, sw: 2.5, dash: '6 4' }) + S.right(D, Bp, A, 12, { op: k1 }) + S.poly([A, Bp, D], { fill: C.blue, stroke: 'none', fop: 0.2 * k1 });
        s += S.text(Bp[0] + 44, Bp[1] - 14, '60°', { size: 15 }) + S.text(A[0] - 18, A[1] + 52, '30°', { size: 15, op: k1 });
        const k2 = seg(t, 2, 3);
        s += S.text((A[0] + Bp[0]) / 2 - 24, (A[1] + Bp[1]) / 2, '2', { math: true, size: 20, op: k2 }) + S.text((Bp[0] + D[0]) / 2, D[1] + 20, '1', { math: true, size: 20, op: k2 }) + S.text(D[0] + 24, (A[1] + D[1]) / 2, '√3', { math: true, size: 20, op: k2, anchor: 'start', fill: C.coral });
        const k3 = seg(t, 3, 3.6);
        s += S.text(560, 120, 'sin 30° = ½', { math: true, size: 16, op: k3 }) + S.text(560, 150, 'cos 30° = √3/2', { math: true, size: 16, op: k3 }) + S.text(560, 180, 'tan 30° = 1/√3', { math: true, size: 16, op: k3 });
        s += S.text(560, 220, 'sin 60° = √3/2', { math: true, size: 16, op: k3 }) + S.text(560, 250, 'cos 60° = ½', { math: true, size: 16, op: k3 }) + S.text(560, 280, 'tan 60° = √3', { math: true, size: 16, op: k3 });
        return s;
      }
      const u = 200, O = [180, 330], Bp = [O[0] + u, O[1]], A = [O[0] + u, O[1] - u];
      s += S.rect(O[0], O[1] - u, u, u, { stroke: C.grid, sw: 1.5, dash: '5 5', op: k5 }) + S.poly([O, Bp, A], { fill: C.greenL, stroke: C.ink, sw: 2.5, op: k5 }) + S.right(Bp, O, A, 14);
      s += S.text(O[0] + 60, O[1] - 18, '45°', { size: 15, op: k5 }) + S.text((O[0] + A[0]) / 2 - 20, (O[1] + A[1]) / 2 - 10, '√2', { math: true, size: 20, fill: C.coral, op: k5 });
      s += S.text((O[0] + Bp[0]) / 2, O[1] + 20, '1', { math: true, size: 20, op: k5 }) + S.text(Bp[0] + 16, (Bp[1] + A[1]) / 2, '1', { math: true, size: 20, op: k5 });
      s += S.text(520, 150, 'sin 45° = 1/√2', { math: true, size: 17, op: k5 }) + S.text(520, 180, 'cos 45° = 1/√2', { math: true, size: 17, op: k5 }) + S.text(520, 210, 'tan 45° = 1', { math: true, size: 17, op: k5 });
      return s;
    }
    if (m === 'elev') {
      const O = [110, 330], T0 = [520, 330], H = Math.min(260, 410 * Math.tan(rad(p.ang))), T1 = [520, 330 - H];
      s += S.line(40, 330, 610, 330, { stroke: C.muted, sw: 2 }) + S.rect(505, 330 - H, 30, H, { fill: C.blueL, stroke: C.blue, sw: 2 });
      s += S.dot(O, { r: 6 }) + S.text(O[0], O[1] + 20, B('observer', 'නිරීක්ෂකයා', "அவதானிப்பவர்"), { size: 13, fill: C.muted });
      s += S.text((O[0] + T0[0]) / 2, 352, `${p.d} m`, { math: true, size: 17 });
      const k1 = seg(t, 1, 2);
      s += S.line(O[0], O[1], O[0] + 200, O[1], { stroke: C.ink, sw: 1.8, dash: '6 4', op: k1 }) + S.partial(O, T1, k1, { stroke: C.coral, sw: 2.5 });
      if (k1 > 0.8) s += S.angle(O, T0, T1, 50, { fill: C.orangeL }) + S.text(O[0] + 74, O[1] - 18, `${p.ang}°`, { size: 15 });
      s += S.text(560, 330 - H / 2, 'h', { math: true, italic: true, size: 22, fill: C.blue, op: seg(t, 2, 2.6) });
      s += S.text(320, 40, `h = ${p.d} × tan ${p.ang}° ≈ ${fmt(p.d * Math.tan(rad(p.ang)), 1)} m`, { math: true, size: 20, fill: C.teal, op: seg(t, 3, 3.6) });
      const k4 = seg(t, 3.3, 4);
      if (k4 > 0) s += S.line(T1[0], T1[1], T1[0] - 220, T1[1], { stroke: C.ink, sw: 1.8, dash: '6 4', op: k4 }) + S.angle(T1, [T1[0] - 100, T1[1]], O, 46, { fill: C.purpleL, k: k4 }) + S.text(T1[0] - 80, T1[1] + 22, `${p.ang}°`, { size: 15, fill: C.purple, op: k4 });
      return s;
    }
    // bearing
    const A = [230, 280], R = 170;
    s += S.arrow([A[0], A[1] + 40], [A[0], A[1] - 220], { stroke: C.ink, sw: 2, head: 10 }) + S.text(A[0], A[1] - 236, B('N', 'උ', "வ"), { size: 18, weight: 800 });
    const ka = seg(t, 1, 2), ang = p.ang * ka;
    if (ka > 0) s += S.arc(A[0], A[1], 60, 90, 90 - ang, { stroke: C.coral, sw: 2.5 }) + S.text(A[0] + 70 * Math.sin(rad(ang / 2)) + 16, A[1] - 74 * Math.cos(rad(ang / 2)), `${Math.round(ang)}°`, { size: 15, fill: C.coral, anchor: 'start' });
    const Bp = [A[0] + R * Math.sin(rad(ang)), A[1] - R * Math.cos(rad(ang))];
    s += S.dot(A) + S.text(A[0] - 16, A[1] + 6, 'A', { size: 17, weight: 800 });
    if (t > 1.5) s += S.partial(A, Bp, seg(t, 1.5, 2.2), { stroke: C.blue, sw: 3 }) + S.dot(Bp, { fill: C.blue, op: seg(t, 2, 2.4) }) + S.text(Bp[0] + 16, Bp[1], 'B', { size: 17, weight: 800, op: seg(t, 2, 2.4) });
    const k3 = seg(t, 2.4, 3);
    if (k3 > 0) s += S.line(A[0], Bp[1], Bp[0], Bp[1], { stroke: C.orange, sw: 2, dash: '6 4', op: k3 }) + S.line(Bp[0], Bp[1], Bp[0], A[1], { stroke: C.green, sw: 2, dash: '6 4', op: k3 }) +
      S.line(A[0], A[1], Bp[0], A[1], { stroke: C.green, sw: 2.5, op: k3 });
    s += S.text(470, 380, `${B('bearing', 'දිගංශය', "திசைகோள்")} ${String(p.ang).padStart(3, '0')}°`, { size: 20, fill: C.teal, op: seg(t, 2, 2.6), weight: 800 });
    return s;
  }
};

/* ---------- 15. matrices ---------- */
VIZ.matrix = {
  /* p.op: 'add' | 'sub' | 'scal' | 'mul'; p.A, p.B (2-D arrays), p.k for scalar */
  caps: p => p.caps,
  draw(t, p) {
    if (p.op === 'show') {
      const M = p.A, R = M.length, Cn = M[0].length, cell = 56, w = Cn * cell, h = R * cell, x = 320 - w / 2, y = 70;
      const nsteps = p.caps.length - 1, kr = seg(t, 1, Math.min(2, nsteps)), kc = seg(t, Math.min(2, nsteps - 0.5), nsteps);
      let s = S.path(`M${x + 9},${y} L${x},${y} L${x},${y + h} L${x + 9},${y + h}`, { sw: 2.4 }) + S.path(`M${x + w - 9},${y} L${x + w},${y} L${x + w},${y + h} L${x + w - 9},${y + h}`, { sw: 2.4 });
      M.forEach((r, i) => {
        if (kr > 0) s += S.rect(x + 3, y + i * cell + 5, w - 6, cell - 10, { rx: 10, fill: C.orangeL, stroke: 'none', op: kr * (1 - kc) * 0.9 });
        s += S.text(x - 34, y + i * cell + cell / 2, String(i + 1), { size: 15, fill: C.orange, weight: 800, op: kr });
      });
      for (let j = 0; j < Cn; j++) {
        if (kc > 0) s += S.rect(x + j * cell + 5, y + 3, cell - 10, h - 6, { rx: 10, fill: C.blueL, stroke: 'none', op: kc * 0.9 });
        s += S.text(x + j * cell + cell / 2, y - 18, String(j + 1), { size: 15, fill: C.blue, weight: 800, op: kc });
      }
      M.forEach((r, i) => r.forEach((v, j) => { s += S.text(x + j * cell + cell / 2, y + i * cell + cell / 2 + 1, fmt(v, 2), { math: true, size: 21 }); }));
      if (p.orders) s += S.text(320, y + h + 46, p.orders, { size: 17, fill: C.teal, weight: 800, op: seg(t, nsteps - 0.6, nsteps) });
      return s;
    }
    const res = (() => {
      if (p.op === 'scal') return p.A.map(r => r.map(v => p.k * v));
      if (p.op === 'add') return p.A.map((r, i) => r.map((v, j) => v + p.B[i][j]));
      if (p.op === 'sub') return p.A.map((r, i) => r.map((v, j) => v - p.B[i][j]));
      return p.A.map(r => p.B[0].map((_, j) => r.reduce((a, v, k) => a + v * p.B[k][j], 0)));
    })();
    const cell = 46;
    const mat = (M, x, y, hl, col) => {
      const R = M.length, Cn = M[0].length, w = Cn * cell, h = R * cell;
      let s = S.path(`M${x + 8},${y} L${x},${y} L${x},${y + h} L${x + 8},${y + h}`, { sw: 2.2 }) + S.path(`M${x + w - 8},${y} L${x + w},${y} L${x + w},${y + h} L${x + w - 8},${y + h}`, { sw: 2.2 });
      M.forEach((r, i) => r.forEach((v, j) => {
        const on = hl && hl(i, j);
        if (on) s += S.rect(x + j * cell + 4, y + i * cell + 4, cell - 8, cell - 8, { rx: 8, fill: col || C.orangeL, stroke: 'none', op: on });
        s += S.text(x + j * cell + cell / 2, y + i * cell + cell / 2 + 1, fmt(v, 2), { math: true, size: 19 });
      }));
      return { s, w, h };
    };
    const sym = p.op === 'add' ? '+' : p.op === 'sub' ? '−' : '×';
    const nsteps = p.caps.length - 1;
    const R = res.length, Cn = res[0].length, total = R * Cn;
    const cur = Math.floor(clamp((t - 1) / Math.max(0.0001, nsteps - 1) * total, 0, total - 0.0001));
    const ci = Math.floor(cur / Cn), cj = cur % Cn, active = t > 1 && t < nsteps;
    const parts = [];
    if (p.op === 'scal') parts.push({ txt: String(p.k) });
    parts.push({ M: p.A, hl: (i, j) => active ? (p.op === 'mul' ? (i === ci ? 1 : 0) : (i === ci && j === cj ? 1 : 0)) : 0 });
    if (p.op !== 'scal') parts.push({ txt: sym }, { M: p.B, hl: (i, j) => active ? (p.op === 'mul' ? (j === cj ? 1 : 0) : (i === ci && j === cj ? 1 : 0)) : 0, col: C.blueL });
    parts.push({ txt: '=' });
    const filled = (i, j) => (t >= nsteps ? 1 : (i * Cn + j < cur || (i * Cn + j === cur && active && (t - 1) % 1 > 0.5)) ? 1 : 0);
    // layout
    let widths = parts.map(q => q.M ? q.M[0].length * cell : 34);
    widths.push(Cn * cell);
    const totalW = widths.reduce((a, b) => a + b, 0) + 14 * widths.length;
    let x = 320 - totalW / 2, s = '';
    const y0 = 90;
    parts.forEach((q, i) => {
      if (q.M) { const m = mat(q.M, x, y0, q.hl, q.col); s += m.s; } else s += S.text(x + 17, y0 + 50, q.txt, { math: true, size: 26 });
      x += widths[i] + 14;
    });
    const Rm = res.map((r, i) => r.map((v, j) => filled(i, j) ? v : ''));
    const rx = x, h = R * cell;
    s += S.path(`M${rx + 8},${y0} L${rx},${y0} L${rx},${y0 + h} L${rx + 8},${y0 + h}`, { sw: 2.2 }) + S.path(`M${rx + Cn * cell - 8},${y0} L${rx + Cn * cell},${y0} L${rx + Cn * cell},${y0 + h} L${rx + Cn * cell - 8},${y0 + h}`, { sw: 2.2 });
    Rm.forEach((r, i) => r.forEach((v, j) => { if (v !== '') s += S.text(rx + j * cell + cell / 2, y0 + i * cell + cell / 2 + 1, fmt(v, 2), { math: true, size: 19, fill: C.teal, weight: 800 }); }));
    if (active) {
      let work = '';
      if (p.op === 'mul') work = p.A[ci].map((v, k) => `${fmt(v, 2)}×${fmt(p.B[k][cj], 2)}`).join(' + ') + ` = ${fmt(res[ci][cj], 2)}`;
      else if (p.op === 'scal') work = `${p.k} × ${fmt(p.A[ci][cj], 2)} = ${fmt(res[ci][cj], 2)}`;
      else work = `${fmt(p.A[ci][cj], 2)} ${sym} ${fmt(p.B[ci][cj], 2)} = ${fmt(res[ci][cj], 2)}`;
      s += S.pill(320, 330, work, { math: true, color: C.teal });
    }
    if (p.orders) s += S.text(320, 380, p.orders, { size: 15, fill: C.muted, op: seg(t, 0, 0.6) });
    return s;
  }
};

/* ---------- 16. inequality on a number line ---------- */
VIZ.iline = {
  /* p.lines: working; p.lo/p.hi bounds (null = open-ended), p.loIn/p.hiIn inclusive, p.min/p.max range, p.ints: integers to mark */
  caps: p => p.caps,
  draw(t, p) {
    const X = v => 60 + (v - p.min) * (520 / (p.max - p.min));
    let s = S.line(40, 300, 600, 300, { sw: 2.5 });
    for (let v = p.min; v <= p.max; v++) s += S.line(X(v), 290, X(v), 310, { sw: 2 }) + S.text(X(v), 330, String(v).replace('-', '−'), { math: true, size: 16 });
    const L = p.lines, n = L.length;
    L.forEach((l, i) => { const k = i === 0 ? 1 : seg(t, i - 1, i); s += S.g(mathRow(320, 50 + i * 44, [l], { anchor: 'middle', size: 24, fill: i === n - 1 ? C.teal : C.ink }), { op: k }); });
    const kr = seg(t, n - 1, n);
    const a = p.lo == null ? 40 : X(p.lo), b = p.hi == null ? 600 : X(p.hi);
    if (kr > 0) s += S.line(a, 300, lerp(a, b, kr), 300, { stroke: C.teal, sw: 7 });
    if (p.lo != null) s += S.circle(X(p.lo), 300, 9, { fill: p.loIn ? C.teal : C.paper, stroke: C.teal, sw: 3, op: kr > 0 ? 1 : 0 });
    if (p.hi != null) s += S.circle(X(p.hi), 300, 9, { fill: p.hiIn ? C.teal : C.paper, stroke: C.teal, sw: 3, op: kr > 0.95 ? 1 : 0 });
    if (p.ints) p.ints.forEach(v => { s += S.dot([X(v), 270], { r: 6, fill: C.coral, op: seg(t, Math.min(n, p.caps.length - 1.6), Math.min(n, p.caps.length - 1.6) + 0.6) }); });
    return s;
  }
};

/* ---------- 17. circle theorems: cyclic quadrilaterals and tangents ---------- */
VIZ.circ11 = {
  defaults: { mode: 'cyclic' },
  caps(p) {
    const c = {
      cyclic: [
        B('ABCD is a cyclic quadrilateral: all four vertices lie on the circle.', 'ABCD වෘත්ත චතුරස්‍රයකි: ශීර්ෂ හතරම වෘත්තය මත පිහිටයි.', "ABCD ஒரு வட்ட நாற்பக்கல்: நான்கு உச்சிகளும் வட்டத்தின் மீது உள்ளன."),
        B('Look at the opposite angles A and C.', 'සම්මුඛ කෝණ A සහ C බලන්න.', "எதிர்க்கோணங்கள் A, C ஐப் பார்க்க."),
        B('Move D around the circle: the angles change, but A + C stays 180°.', 'D වෘත්තය වටා ගෙන යන්න: කෝණ වෙනස් වුවත් A + C, 180° ලෙසම පවතී.', "D ஐ வட்டத்தைச் சுற்றி நகர்த்துக: கோணங்கள் மாறுகின்றன, ஆனால் A + C, 180° ஆகவே இருக்கும்."),
        B('The opposite angles of a cyclic quadrilateral are supplementary: A + C = 180°, B + D = 180°.', 'වෘත්ත චතුරස්‍රයක සම්මුඛ කෝණ පරිපූරක වේ: A + C = 180°, B + D = 180°.', "வட்ட நாற்பக்கலின் எதிர்க்கோணங்கள் மிகைநிரப்புக் கோணங்கள்: A + C = 180°, B + D = 180°.")
      ],
      ext: [
        B('ABCD is a cyclic quadrilateral. Produce BC to E.', 'ABCD වෘත්ත චතුරස්‍රයකි. BC, E දක්වා දික් කරන්න.', "ABCD ஒரு வட்ட நாற்பக்கல். BC ஐ E வரை நீட்டுக."),
        B('∠DCE is an exterior angle. ∠DCE + ∠BCD = 180° (straight line).', '∠DCE බාහිර කෝණයකි. ∠DCE + ∠BCD = 180° (සරල රේඛාව).', "∠DCE ஒரு புறக்கோணம். ∠DCE + ∠BCD = 180° (நேர்கோடு)."),
        B('Also ∠BAD + ∠BCD = 180° (opposite angles of a cyclic quadrilateral).', 'එමෙන්ම ∠BAD + ∠BCD = 180° (වෘත්ත චතුරස්‍රයක සම්මුඛ කෝණ).', "மேலும் ∠BAD + ∠BCD = 180° (வட்ட நாற்பக்கலின் எதிர்க்கோணங்கள்)."),
        B('So the exterior angle equals the interior opposite angle: ∠DCE = ∠BAD.', 'එබැවින් බාහිර කෝණය අභ්‍යන්තර සම්මුඛ කෝණයට සමාන වේ: ∠DCE = ∠BAD.', "எனவே புறக்கோணம் அகத்தெதிர்க் கோணத்துக்குச் சமம்: ∠DCE = ∠BAD.")
      ],
      tan: [
        B('A circle with centre O and a point A on it. Draw the radius OA.', 'O කේන්ද්‍රය වූ වෘත්තයක් සහ එය මත A ලක්ෂ්‍යයක්. OA අරය අඳින්න.', "மையம் O உம் அதன் மீது ஒரு புள்ளி A உம் உடைய வட்டம். ஆரை OA ஐ வரைக."),
        B('A line that touches the circle at only one point is a tangent. A is the point of contact.', 'වෘත්තය එක් ලක්ෂ්‍යයකදී පමණක් ස්පර්ශ කරන රේඛාවක් ස්පර්ශකයකි. A ස්පර්ශ ලක්ෂ්‍යයයි.', "வட்டத்தை ஒரே ஒரு புள்ளியில் தொடும் கோடு தொடலி. A தொடுபுள்ளி."),
        B('The tangent is perpendicular to the radius at the point of contact: ∠OAT = 90°.', 'ස්පර්ශ ලක්ෂ්‍යයේදී ස්පර්ශකය අරයට ලම්බ වේ: ∠OAT = 90°.', "தொடுபுள்ளியில் தொடலி ஆரைக்குச் செங்குத்து: ∠OAT = 90°.")
      ],
      two: [
        B('From an external point P, draw two tangents PA and PB to the circle.', 'බාහිර ලක්ෂ්‍යයක් වූ P සිට වෘත්තයට PA සහ PB ස්පර්ශක දෙක අඳින්න.', "வெளிப்புள்ளி P இலிருந்து வட்டத்துக்கு PA, PB ஆகிய இரண்டு தொடலிகளை வரைக."),
        B('Join OA, OB and OP. ∠OAP = ∠OBP = 90°, OA = OB and OP is common.', 'OA, OB සහ OP යා කරන්න. ∠OAP = ∠OBP = 90°, OA = OB සහ OP පොදු වේ.', "OA, OB, OP ஐ இணைக்க. ∠OAP = ∠OBP = 90°, OA = OB, OP பொது."),
        B('So △OAP ≡ △OBP (RHS).', 'එබැවින් △OAP ≡ △OBP (කර්ණ.පා.).', "எனவே △OAP ≡ △OBP (செ.செ.ப.)."),
        B('Hence PA = PB, the tangents subtend equal angles at the centre (∠AOP = ∠BOP), and OP bisects ∠APB.', 'එනිසා PA = PB වේ, ස්පර්ශක කේන්ද්‍රයේ සමාන කෝණ ආපාතනය කරයි (∠AOP = ∠BOP), සහ OP, ∠APB සමච්ඡේදනය කරයි.', "ஆகவே PA = PB; தொடலிகள் மையத்தில் சமமான கோணங்களை எதிரமைக்கின்றன (∠AOP = ∠BOP); OP, ∠APB ஐ இருசமகூறிடும்.")
      ],
      alt: [
        B('TA is a tangent at A, and AB is a chord.', 'TA යනු A හිදී ස්පර්ශකයක් වන අතර AB ජ්‍යායකි.', "TA என்பது A இலுள்ள தொடலி; AB ஒரு நாண்."),
        B('Mark the angle between the tangent and the chord: ∠TAB.', 'ස්පර්ශකය සහ ජ්‍යාය අතර කෝණය ලකුණු කරන්න: ∠TAB.', "தொடலிக்கும் நாணுக்கும் இடையிலான கோணத்தைக் குறிக்க: ∠TAB."),
        B('Take a point C on the circle in the other (alternate) segment and join CA and CB.', 'අනෙක් (ඒකාන්තර) වෘත්ත ඛණ්ඩයේ වෘත්තය මත C ලක්ෂ්‍යයක් ගෙන CA සහ CB යා කරන්න.', "மற்றைய (ஒன்றுவிட்ட) துண்டத்தில் வட்டத்தின் மீது ஒரு புள்ளி C ஐ எடுத்து CA, CB ஐ இணைக்க."),
        B('Move C around that segment: ∠ACB always equals ∠TAB.', 'C එම ඛණ්ඩය තුළ ගෙන යන්න: ∠ACB සැමවිටම ∠TAB ට සමාන වේ.', "C ஐ அத்துண்டத்தில் நகர்த்துக: ∠ACB எப்போதும் ∠TAB இற்குச் சமம்."),
        B('Alternate segment theorem: the angle between a tangent and a chord equals the angle in the alternate segment.', 'ඒකාන්තර වෘත්ත ඛණ්ඩ ප්‍රමේයය: ස්පර්ශකයක් සහ ජ්‍යායක් අතර කෝණය ඒකාන්තර වෘත්ත ඛණ්ඩයේ කෝණයට සමාන වේ.', "ஒன்றுவிட்ட துண்டத் தேற்றம்: தொடலிக்கும் நாணுக்கும் இடையிலான கோணம் ஒன்றுவிட்ட துண்டத்திலுள்ள கோணத்துக்குச் சமம்.")
      ]
    };
    return c[p.mode];
  },
  draw(t, p) {
    const O = [300, 200], R = 140;
    let s = S.circle(O[0], O[1], R, { sw: 2.5 });
    const pt = a => P(O[0], O[1], R, a);
    const lab = (q, l, d = 18) => { const u = unit(O, q); return S.text(q[0] + u[0] * d, q[1] + u[1] * d, l, { size: 17, weight: 800 }); };
    const angDeg = (v, a, b) => { const u = unit(v, a), w = unit(v, b); return deg(Math.acos(clamp(u[0] * w[0] + u[1] * w[1], -1, 1))); };
    if (p.mode === 'cyclic' || p.mode === 'ext') {
      const dA = p.mode === 'cyclic' ? lerp(60, 20, seg(t, 2, 3)) : 60;
      const A = pt(150), Bp = pt(220), Cc = pt(320), D = pt(dA);
      s += S.poly([A, Bp, Cc, D], { fill: C.soft, stroke: C.ink, sw: 2.5 });
      s += lab(A, 'A') + lab(Bp, 'B') + lab(Cc, 'C') + lab(D, 'D');
      if (p.mode === 'cyclic') {
        const k = seg(t, 1, 1.6);
        s += S.angle(A, Bp, D, 30, { fill: C.orangeL, k }) + S.angle(Cc, D, Bp, 30, { fill: C.blueL, k });
        const a = angDeg(A, Bp, D), c = angDeg(Cc, D, Bp);
        s += S.text(560, 60, `∠A = ${Math.round(a)}°`, { size: 18, fill: '#B9791B', op: k }) + S.text(560, 90, `∠C = ${Math.round(c)}°`, { size: 18, fill: C.blue, op: k });
        s += S.text(560, 125, `∠A + ∠C = ${Math.round(a + c)}°`, { size: 18, fill: C.teal, op: seg(t, 2, 2.4), weight: 800 });
        return s;
      }
      const E = [Cc[0] + (Cc[0] - Bp[0]) * 0.8, Cc[1] + (Cc[1] - Bp[1]) * 0.8];
      s += S.partial(Cc, E, seg(t, 0, 0.8), { sw: 2.5 }) + S.text(E[0] + 12, E[1], 'E', { size: 17, weight: 800, op: seg(t, 0.5, 1) });
      s += S.angle(Cc, D, E, 30, { fill: C.coralL, k: seg(t, 1, 1.6) }) + S.angle(A, Bp, D, 30, { fill: C.coralL, k: seg(t, 2.4, 3) });
      s += S.angle(Cc, Bp, D, 22, { fill: C.blueL, k: seg(t, 1.5, 2.2) });
      s += S.text(320, 385, '∠DCE = ∠BAD', { math: true, size: 22, fill: C.teal, op: seg(t, 2.4, 3) });
      return s;
    }
    if (p.mode === 'tan') {
      const A = pt(-60), u = unit(O, A), tv = [-u[1], u[0]];
      s += S.dot(O) + S.text(O[0] - 14, O[1] - 10, 'O', { size: 17, weight: 800 }) + S.seg(O, A, { stroke: C.blue, sw: 2.5 }) + S.dot(A) + lab(A, 'A');
      const k = seg(t, 1, 2);
      s += S.line(A[0] - tv[0] * 200 * k, A[1] - tv[1] * 200 * k, A[0] + tv[0] * 200 * k, A[1] + tv[1] * 200 * k, { stroke: C.coral, sw: 3 });
      if (k > 0.9) s += S.text(A[0] + tv[0] * 190, A[1] + tv[1] * 190 - 14, 'T', { size: 17, weight: 800 });
      s += S.right(A, O, [A[0] + tv[0] * 50, A[1] + tv[1] * 50], 16, { op: seg(t, 1.4, 2) });
      return s;
    }
    if (p.mode === 'two') {
      const Pp = [600, 200], d = Pp[0] - O[0], a = deg(Math.acos(R / d));
      const A = pt(a), Bp = pt(-a);
      const k = seg(t, 0, 1);
      s += S.dot(O) + S.text(O[0] - 14, O[1] - 10, 'O', { size: 17, weight: 800 }) + S.dot(Pp) + S.text(Pp[0] + 14, Pp[1], 'P', { size: 17, weight: 800 });
      s += S.partial(Pp, A, k, { stroke: C.coral, sw: 3 }) + S.partial(Pp, Bp, k, { stroke: C.coral, sw: 3 });
      s += S.dot(A, { op: k }) + S.dot(Bp, { op: k }) + S.text(A[0], A[1] - 18, 'A', { size: 17, weight: 800, op: k }) + S.text(Bp[0], Bp[1] + 22, 'B', { size: 17, weight: 800, op: k });
      const k1 = seg(t, 1, 1.8);
      s += S.seg(O, A, { stroke: C.blue, sw: 2.2, op: k1 }) + S.seg(O, Bp, { stroke: C.blue, sw: 2.2, op: k1 }) + S.seg(O, Pp, { stroke: C.ink, sw: 2, dash: '6 4', op: k1 });
      s += S.right(A, O, Pp, 13, { op: k1 }) + S.right(Bp, O, Pp, 13, { op: k1 });
      const k2 = seg(t, 2, 2.6);
      s += S.poly([O, A, Pp], { fill: C.blue, stroke: 'none', fop: 0.15 * k2 }) + S.poly([O, Bp, Pp], { fill: C.orange, stroke: 'none', fop: 0.2 * k2 });
      const k3 = seg(t, 2.4, 3);
      s += S.ticks(Pp, A, 2, { stroke: C.coral, op: k3 }) + S.ticks(Pp, Bp, 2, { stroke: C.coral, op: k3 });
      s += S.text(320, 385, 'PA = PB', { math: true, size: 22, fill: C.teal, op: k3 });
      return s;
    }
    // alternate segment
    const A = pt(-90), Bp = pt(10), u = unit(O, A), tv = [-u[1], u[0]];
    const Tp = [A[0] + tv[0] * 220, A[1] + tv[1] * 220], T2 = [A[0] - tv[0] * 220, A[1] - tv[1] * 220];
    s += S.seg(T2, Tp, { stroke: C.coral, sw: 3 }) + S.text(Tp[0], Tp[1] - 14, 'T', { size: 17, weight: 800 }) + S.seg(A, Bp, { stroke: C.blue, sw: 2.5 });
    s += S.dot(A) + lab(A, 'A') + S.dot(Bp) + lab(Bp, 'B');
    const k1 = seg(t, 1, 1.6);
    s += S.angle(A, Tp, Bp, 40, { fill: C.orangeL, k: k1 });
    const cA = lerp(130, 200, seg(t, 3, 4)), Cc = pt(cA), k2 = seg(t, 2, 2.6);
    if (k2 > 0) s += S.seg(Cc, A, { sw: 2, op: k2 }) + S.seg(Cc, Bp, { sw: 2, op: k2 }) + S.dot(Cc, { op: k2 }) + S.text(Cc[0] + unit(O, Cc)[0] * 18, Cc[1] + unit(O, Cc)[1] * 18, 'C', { size: 17, weight: 800, op: k2 }) + S.angle(Cc, A, Bp, 30, { fill: C.orangeL, k: k2 });
    const ta = angDeg(A, Tp, Bp);
    s += S.text(540, 70, `∠TAB = ${Math.round(ta)}°`, { size: 17, op: k1 }) + S.text(540, 100, `∠ACB = ${Math.round(angDeg(Cc, A, Bp))}°`, { size: 17, op: k2 });
    return s;
  }
};

/* ---------- 18. constructions: circles of a triangle, tangents ---------- */
VIZ.cons11 = {
  defaults: { mode: 'circum' },
  caps(p) {
    const c = {
      circum: [
        B('Triangle ABC.', 'ABC ත්‍රිකෝණය.', "முக்கோணி ABC."),
        B('Construct the perpendicular bisector of AB.', 'AB හි ලම්බ සමච්ඡේදකය නිර්මාණය කරන්න.', "AB இன் செங்குத்து இருசமகூறாக்கியை அமைக்க."),
        B('Construct the perpendicular bisector of BC. The bisectors meet at O.', 'BC හි ලම්බ සමච්ඡේදකය නිර්මාණය කරන්න. සමච්ඡේදක O හිදී හමු වේ.', "BC இன் செங்குத்து இருசமகூறாக்கியை அமைக்க. இருசமகூறாக்கிகள் O இல் சந்திக்கின்றன."),
        B('O is equidistant from A, B and C. Draw the circle with centre O through A: this is the circumcircle.', 'O ලක්ෂ්‍යය A, B සහ C ට සම දුරින් ඇත. O කේන්ද්‍රය කර A හරහා වෘත්තය අඳින්න: මෙය පරිවෘත්තයයි.', "O, A, B, C இலிருந்து சம தூரத்தில் உள்ளது. O ஐ மையமாகக் கொண்டு A இனூடாக வட்டத்தை வரைக: இதுவே சுற்றுவட்டம்.")
      ],
      incircle: [
        B('Triangle ABC.', 'ABC ත්‍රිකෝණය.', "முக்கோணி ABC."),
        B('Construct the bisector of angle B.', 'B කෝණයේ සමච්ඡේදකය නිර්මාණය කරන්න.', "கோணம் B இன் இருசமகூறாக்கியை அமைக்க."),
        B('Construct the bisector of angle C. The bisectors meet at I.', 'C කෝණයේ සමච්ඡේදකය නිර්මාණය කරන්න. සමච්ඡේදක I හිදී හමු වේ.', "கோணம் C இன் இருசமகூறாக்கியை அமைக்க. இருசமகூறாக்கிகள் I இல் சந்திக்கின்றன."),
        B('I is equidistant from all three sides. Draw the perpendicular from I to BC to get the radius.', 'I ලක්ෂ්‍යය පාද තුනටම සම දුරින් ඇත. අරය ලබා ගැනීමට I සිට BC ට ලම්බය අඳින්න.', "I, மூன்று பக்கங்களிலிருந்தும் சம தூரத்தில் உள்ளது. ஆரையைப் பெற I இலிருந்து BC இற்குச் செங்குத்தை வரைக."),
        B('Draw the circle: it touches all three sides. This is the inscribed circle (incircle).', 'වෘත්තය අඳින්න: එය පාද තුනම ස්පර්ශ කරයි. මෙය අන්තර්වෘත්තයයි.', "வட்டத்தை வரைக: அது மூன்று பக்கங்களையும் தொடும். இதுவே உள்வட்டம்.")
      ],
      tanpt: [
        B('A circle with centre O and a point A on it.', 'O කේන්ද්‍රය වූ වෘත්තයක් සහ එය මත A ලක්ෂ්‍යයක්.', "மையம் O உம் அதன் மீது ஒரு புள்ளி A உம் உடைய வட்டம்."),
        B('Draw OA and produce it beyond A.', 'OA ඇඳ A ඔබ්බට දික් කරන්න.', "OA ஐ வரைந்து A இற்கு அப்பால் நீட்டுக."),
        B('At A, construct the perpendicular to OA.', 'A හිදී OA ට ලම්බය නිර්මාණය කරන්න.', "A இல் OA இற்குச் செங்குத்தை அமைக்க."),
        B('That perpendicular is the tangent at A.', 'එම ලම්බය A හිදී ස්පර්ශකයයි.', "அச்செங்குத்தே A இலுள்ள தொடலி.")
      ],
      tanext: [
        B('A circle with centre O and an external point P.', 'O කේන්ද්‍රය වූ වෘත්තයක් සහ P බාහිර ලක්ෂ්‍යයක්.', "மையம் O உம் வெளிப்புள்ளி P உம் உடைய வட்டம்."),
        B('Join OP and find its mid-point M (perpendicular bisector).', 'OP යා කර එහි මධ්‍ය ලක්ෂ්‍යය M සොයන්න (ලම්බ සමච්ඡේදකය).', "OP ஐ இணைத்து அதன் நடுப்புள்ளி M ஐக் காண்க (செங்குத்து இருசமகூறாக்கி)."),
        B('Draw the circle with diameter OP (centre M). It cuts the first circle at A and B.', 'OP විෂ්කම්භය වූ වෘත්තය (කේන්ද්‍රය M) අඳින්න. එය පළමු වෘත්තය A සහ B හිදී ඡේදනය කරයි.', "OP ஐ விட்டமாகக் கொண்ட வட்டத்தை வரைக (மையம் M). அது முதல் வட்டத்தை A, B இல் வெட்டுகிறது."),
        B('Join PA and PB. ∠OAP = ∠OBP = 90° (angle in a semicircle), so PA and PB are the tangents.', 'PA සහ PB යා කරන්න. ∠OAP = ∠OBP = 90° (අර්ධ වෘත්තයේ කෝණය), එබැවින් PA සහ PB ස්පර්ශක වේ.', "PA, PB ஐ இணைக்க. ∠OAP = ∠OBP = 90° (அரைவட்டத்திலுள்ள கோணம்); எனவே PA, PB தொடலிகள்.")
      ]
    };
    return c[p.mode];
  },
  draw(t, p) {
    let s = '';
    const A = [250, 70], Bp = [110, 320], Cc = [520, 320];
    const lab = (q, l, dx, dy) => S.text(q[0] + dx, q[1] + dy, l, { size: 17, weight: 800 });
    const line = (p1, p2, ext, k, o) => { const u = unit(p1, p2); const a = [p1[0] - u[0] * ext, p1[1] - u[1] * ext], b = [p2[0] + u[0] * ext, p2[1] + u[1] * ext]; return S.partial(a, b, k, o); };
    if (p.mode === 'circum' || p.mode === 'incircle') {
      s += S.poly([A, Bp, Cc], { fill: C.soft, stroke: C.ink, sw: 2.5 }) + lab(A, 'A', 0, -18) + lab(Bp, 'B', -16, 12) + lab(Cc, 'C', 16, 12);
      if (p.mode === 'circum') {
        const perp = (p1, p2) => { const m = mix(p1, p2, 0.5), u = unit(p1, p2); return [[m[0] - u[1] * 220, m[1] + u[0] * 220], [m[0] + u[1] * 220, m[1] - u[0] * 220]]; };
        // circumcentre
        const ax = A[0], ay = A[1], bx = Bp[0], by = Bp[1], cx = Cc[0], cy = Cc[1];
        const d = 2 * (ax * (by - cy) + bx * (cy - ay) + cx * (ay - by));
        const ux = ((ax * ax + ay * ay) * (by - cy) + (bx * bx + by * by) * (cy - ay) + (cx * cx + cy * cy) * (ay - by)) / d;
        const uy = ((ax * ax + ay * ay) * (cx - bx) + (bx * bx + by * by) * (ax - cx) + (cx * cx + cy * cy) * (bx - ax)) / d;
        const O = [ux, uy], r = dist(O, A);
        const [p1, p2] = perp(A, Bp), [q1, q2] = perp(Bp, Cc);
        s += S.partial(p1, p2, seg(t, 0.2, 1), { stroke: C.purple, sw: 1.8, dash: '6 4' }) + S.partial(q1, q2, seg(t, 1.2, 2), { stroke: C.purple, sw: 1.8, dash: '6 4' });
        if (t > 1.9) s += S.dot(O, { fill: C.coral }) + lab(O, 'O', 14, -8);
        const k = seg(t, 2.1, 3);
        if (k > 0) s += S.arc(O[0], O[1], r, angOf(O, A), angOf(O, A) + 360 * k, { stroke: C.coral, sw: 2.5 });
        return s;
      }
      const a = dist(Bp, Cc), b = dist(A, Cc), c = dist(A, Bp);
      const I = [(a * A[0] + b * Bp[0] + c * Cc[0]) / (a + b + c), (a * A[1] + b * Bp[1] + c * Cc[1]) / (a + b + c)];
      const r = I[1] < Cc[1] ? Cc[1] - I[1] : 0;
      const ext = (v, q) => { const u = unit(v, q); return [v[0] + u[0] * 330, v[1] + u[1] * 330]; };
      s += S.partial(Bp, ext(Bp, I), seg(t, 1, 2), { stroke: C.purple, sw: 1.8, dash: '6 4' }) + S.partial(Cc, ext(Cc, I), seg(t, 2, 3), { stroke: C.purple, sw: 1.8, dash: '6 4' });
      if (t > 2.6) s += S.dot(I, { fill: C.coral }) + lab(I, 'I', 14, -8);
      const k3 = seg(t, 2.6, 3.2);
      if (k3 > 0) s += S.partial(I, [I[0], Cc[1]], k3, { stroke: C.coral, sw: 2 }) + S.right([I[0], Cc[1]], I, Cc, 10, { op: k3 });
      const k4 = seg(t, 3.2, 4);
      if (k4 > 0) s += S.arc(I[0], I[1], r, -90, -90 + 360 * k4, { stroke: C.coral, sw: 2.5 });
      return s;
    }
    const O = [230, 210], R = 110;
    s += S.circle(O[0], O[1], R, { sw: 2.5 }) + S.dot(O) + lab(O, 'O', -14, -10);
    if (p.mode === 'tanpt') {
      const Ap = P(O[0], O[1], R, 20), u = unit(O, Ap), E = [Ap[0] + u[0] * 120, Ap[1] + u[1] * 120];
      s += S.dot(Ap) + lab(Ap, 'A', 10, -16);
      s += S.partial(O, E, seg(t, 1, 2), { stroke: C.blue, sw: 2.2 });
      const k = seg(t, 2, 3), tv = [-u[1], u[0]];
      // compass marks
      if (k > 0) {
        const m1 = [Ap[0] + u[0] * 50, Ap[1] + u[1] * 50], m2 = [Ap[0] - u[0] * 50, Ap[1] - u[1] * 50];
        s += S.compass(m1, 80, angOf(m1, Ap) + 40, angOf(m1, Ap) + 80, seg(t, 2, 2.4)) + S.compass(m2, 80, angOf(m2, Ap) - 40, angOf(m2, Ap) - 80, seg(t, 2.3, 2.7));
        s += S.line(Ap[0] - tv[0] * 180 * k, Ap[1] - tv[1] * 180 * k, Ap[0] + tv[0] * 180 * k, Ap[1] + tv[1] * 180 * k, { stroke: C.coral, sw: 3 });
        s += S.right(Ap, O, [Ap[0] + tv[0] * 30, Ap[1] + tv[1] * 30], 14, { op: seg(t, 2.5, 3) });
      }
      return s;
    }
    const Pp = [540, 210], M = mix(O, Pp, 0.5), rr = dist(O, Pp) / 2;
    s += S.dot(Pp) + lab(Pp, 'P', 16, 0);
    s += S.partial(O, Pp, seg(t, 1, 1.5), { sw: 2 });
    if (t > 1.5) s += S.dot(M, { op: seg(t, 1.5, 2), fill: C.purple }) + S.text(M[0], M[1] + 22, 'M', { size: 16, weight: 800, op: seg(t, 1.5, 2) });
    const k2 = seg(t, 2, 3);
    if (k2 > 0) s += S.arc(M[0], M[1], rr, 180, 180 - 360 * k2, { stroke: C.purple, sw: 1.8, dash: '6 4' });
    const a = deg(Math.acos(R / dist(O, Pp))), A1 = P(O[0], O[1], R, a), B1 = P(O[0], O[1], R, -a);
    if (k2 >= 1) s += S.dot(A1, { fill: C.coral }) + S.dot(B1, { fill: C.coral }) + S.text(A1[0], A1[1] - 16, 'A', { size: 17, weight: 800 }) + S.text(B1[0], B1[1] + 22, 'B', { size: 17, weight: 800 });
    const k3 = seg(t, 2.3, 3);
    if (k3 > 0) s += S.partial(Pp, A1, k3, { stroke: C.coral, sw: 3 }) + S.partial(Pp, B1, k3, { stroke: C.coral, sw: 3 }) + S.seg(O, A1, { stroke: C.blue, sw: 2, op: k3 }) + S.right(A1, O, Pp, 12, { op: k3 });
    return s;
  }
};

/* ---------- 19. Venn diagrams with three sets ---------- */
VIZ.venn3 = {
  /* p.regions: list of region codes to shade, e.g. ['A','AB','ABC'] (letters = sets the region is in; '' = outside all)
     p.counts: optional {code: number}; p.caps */
  caps: p => p.caps,
  draw(t, p) {
    const cA = [250, 160], cB = [390, 160], cC = [320, 270], r = 105;
    const inA = (x, y) => Math.hypot(x - cA[0], y - cA[1]) < r, inB = (x, y) => Math.hypot(x - cB[0], y - cB[1]) < r, inC = (x, y) => Math.hypot(x - cC[0], y - cC[1]) < r;
    const code = (x, y) => (inA(x, y) ? 'A' : '') + (inB(x, y) ? 'B' : '') + (p.three === false ? '' : inC(x, y) ? 'C' : '');
    let s = S.rect(60, 30, 520, 360, { rx: 10, fill: C.paper, stroke: C.ink, sw: 2 }) + S.text(80, 52, 'ε', { math: true, size: 20 });
    const k = seg(t, 1, 2);
    if (k > 0 && p.regions) {
      // shade by sampling a grid of small squares
      const st = 6;
      let d = '';
      for (let x = 62; x < 578; x += st) for (let y = 32; y < 388; y += st) {
        if (p.regions.includes(code(x + st / 2, y + st / 2))) d += `M${x},${y}h${st}v${st}h${-st}z`;
      }
      s += `<path d="${d}" fill="${C.orange}" fill-opacity="${0.45 * k}" stroke="none"/>`;
    }
    s += S.circle(cA[0], cA[1], r, { stroke: C.blue, sw: 2.5 }) + S.circle(cB[0], cB[1], r, { stroke: C.coral, sw: 2.5 });
    if (p.three !== false) s += S.circle(cC[0], cC[1], r, { stroke: C.green, sw: 2.5 }) + S.text(cC[0] + r * 0.78, cC[1] + r * 0.78 + 4, 'C', { size: 18, weight: 800, fill: C.green });
    s += S.text(cA[0] - r + 4, cA[1] - r + 6, 'A', { size: 18, weight: 800, fill: C.blue }) + S.text(cB[0] + r - 4, cB[1] - r + 6, 'B', { size: 18, weight: 800, fill: C.coral });
    if (p.counts) {
      const pos = p.three === false ? { A: [205, 165], AB: [320, 165], B: [435, 165], '': [110, 350] } : { A: [200, 130], B: [440, 130], C: [320, 330], AB: [320, 120], AC: [255, 235], BC: [385, 235], ABC: [320, 200], '': [110, 360] };
      Object.entries(p.counts).forEach(([c, v]) => { if (pos[c]) s += S.text(pos[c][0], pos[c][1], String(v), { math: true, size: 20, op: seg(t, 0.2, 0.8) }); });
    }
    if (p.label) s += S.pill(320, 18, p.label, { math: true, color: C.teal, op: seg(t, p.caps.length - 1.6, p.caps.length - 1) });
    return s;
  }
};

/* ---------- 20. probability: tree diagrams and grids ---------- */
VIZ.tree2 = {
  /* p.a: [name1, name2]; p.p1: [num,den] for first event; p.p2: [[n,d],[n,d]] second stage after each first outcome (dependent) or same; p.caps; p.hl: index of the path to highlight */
  caps: p => p.caps,
  draw(t, p) {
    const fr2 = (n, d) => `${n}/${d}`;
    const root = [70, 200], l1 = [[250, 110], [250, 290]];
    const l2 = [[[460, 60], [460, 160]], [[460, 240], [460, 340]]];
    const N = p.names;
    let s = '';
    const k1 = seg(t, 0, 1), k2 = seg(t, 1, 2);
    const first = [p.p1, [p.p1[1] - p.p1[0], p.p1[1]]];
    l1.forEach((q, i) => {
      s += S.partial(root, q, k1, { stroke: C.ink, sw: 2.2 }) + S.text(q[0] + 30, q[1], N[i], { size: 16, weight: 800, op: k1, fill: i ? C.blue : C.coral });
      s += S.text((root[0] + q[0]) / 2 - 8, (root[1] + q[1]) / 2 + (i ? 16 : -16), fr2(...first[i]), { math: true, size: 16, op: k1, fill: C.muted, weight: 700 });
      l2[i].forEach((r, j) => {
        const pr = p.p2[i][j];
        const from = [q[0] + 60, q[1]];
        s += S.partial(from, r, k2, { stroke: C.ink, sw: 2.2 }) + S.text(r[0] + 26, r[1], N[j], { size: 15, weight: 800, op: k2, fill: j ? C.blue : C.coral });
        s += S.text((from[0] + r[0]) / 2, (from[1] + r[1]) / 2 + (j ? 14 : -14), fr2(...pr), { math: true, size: 15, op: k2, fill: C.muted, weight: 700 });
        const k3 = seg(t, 1.6, 2.4);
        const pn = first[i][0] * pr[0], pd = first[i][1] * pr[1];
        const hl = p.hl && p.hl.includes(i * 2 + j);
        if (hl) s += S.rect(545, r[1] - 15, 90, 30, { rx: 10, fill: C.tealL, stroke: 'none', op: seg(t, 2.4, 3) });
        s += S.text(590, r[1], `${pn}/${pd}`, { math: true, size: 15, op: k3, fill: hl ? C.teal : C.ink, weight: hl ? 800 : 600 });
      });
    });
    s = s.replace(/^/, '');
    if (p.result) s += S.text(320, 392, p.result, { size: 17, fill: C.teal, weight: 800, op: seg(t, 2.4, 3) });
    return s;
  }
};
