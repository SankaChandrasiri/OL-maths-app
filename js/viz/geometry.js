/* Geometry visualisations */

function span(v, p, q) {
  let a0 = angOf(v, p), a1 = angOf(v, q), d = a1 - a0;
  while (d > 180) d -= 360;
  while (d < -180) d += 360;
  return d >= 0 ? [a0, a0 + d] : [a0 + d, a0];
}
const centroid = T => [(T[0][0] + T[1][0] + T[2][0]) / 3, (T[0][1] + T[1][1] + T[2][1]) / 3];
function rotPt(p, c, a) {
  const r = rad(-a), x = p[0] - c[0], y = p[1] - c[1];
  return [c[0] + x * Math.cos(r) - y * Math.sin(r), c[1] + x * Math.sin(r) + y * Math.cos(r)];
}
function labelOut(T, i, s, o = {}) {
  const g = centroid(T), u = unit(g, T[i]);
  return S.text(T[i][0] + u[0] * 18, T[i][1] + u[1] * 18, s, { size: 17, weight: 700, ...o });
}
const AC = [C.blue, C.orange, C.purple];
function mark(T, e, op = 1) {
  if (!e || op <= 0) return '';
  if (e.t === 'side') return S.g(S.seg(T[e.i], T[e.j], { stroke: AC[e.n - 1], sw: 5 }) + S.ticks(T[e.i], T[e.j], e.n, { stroke: AC[e.n - 1] }), { op });
  if (e.t === 'ang') {
    const o = [0, 1, 2].filter(k => k !== e.v);
    const [a0, a1] = span(T[e.v], T[o[0]], T[o[1]]);
    return S.g(S.sector(T[e.v][0], T[e.v][1], 26, a0, a1, { fill: AC[e.n - 1], fop: 0.55 }) + S.arc(T[e.v][0], T[e.v][1], 26, a0, a1, { stroke: AC[e.n - 1], sw: 2.5 }), { op });
  }
  if (e.t === 'right') {
    const o = [0, 1, 2].filter(k => k !== e.v);
    return S.g(S.right(T[e.v], T[o[0]], T[o[1]], 16, { stroke: C.coral }), { op });
  }
  return '';
}

/* ---------- congruent triangles ---------- */
VIZ.congruence = {
  cases: {
    SAS: { m: [{ t: 'side', i: 0, j: 1, n: 1 }, { t: 'ang', v: 0, n: 1 }, { t: 'side', i: 0, j: 2, n: 2 }], w: ['AB = PQ', __t('∠A = ∠P (the angle between the two sides)', "∠A = ∠P (පාද දෙක අතර කෝණය)", "∠A = ∠P (இரண்டு பக்கங்களுக்கும் இடையிலுள்ள கோணம்)"), 'AC = PR'] },
    ASA: { m: [{ t: 'ang', v: 1, n: 1 }, { t: 'side', i: 1, j: 2, n: 1 }, { t: 'ang', v: 2, n: 2 }], w: ['∠B = ∠Q', __t('BC = QR (the side between the two angles)', "BC = QR (කෝණ දෙක අතර පාදය)", "BC = QR (இரண்டு கோணங்களுக்கும் இடையிலுள்ள பக்கம்)"), '∠C = ∠R'] },
    AAS: { m: [{ t: 'ang', v: 0, n: 1 }, { t: 'ang', v: 1, n: 2 }, { t: 'side', i: 1, j: 2, n: 1 }], w: ['∠A = ∠P', '∠B = ∠Q', __t('BC = QR (a side not between the angles)', "BC = QR (කෝණ අතර නොවන පාදයක්)", "BC = QR (கோணங்களுக்கு இடையில் இல்லாத பக்கம்)")] },
    SSS: { m: [{ t: 'side', i: 0, j: 1, n: 1 }, { t: 'side', i: 1, j: 2, n: 2 }, { t: 'side', i: 2, j: 0, n: 3 }], w: ['AB = PQ', 'BC = QR', 'CA = RP'] },
    RHS: { m: [{ t: 'right', v: 1 }, { t: 'side', i: 0, j: 2, n: 1 }, { t: 'side', i: 0, j: 1, n: 2 }], w: ['∠B = ∠Q = 90°', __t('Hypotenuse AC = PR', "කර්ණය AC = PR", "செம்பக்கம் AC = PR"), 'AB = PQ'] }
  },
  caps(p) {
    const c = this.cases[p.case];
    return [
      __t(`Triangles ABC and PQR. Is the second a copy of the first? Case: ${p.case}.`, `ABC සහ PQR ත්‍රිකෝණ. දෙවැන්න පළමුවැන්නේ පිටපතක් ද? අවස්ථාව: ${({SAS:'පා.කෝ.පා.',ASA:'කෝ.පා.කෝ.',AAS:'කෝ.කෝ.පා.',SSS:'පා.පා.පා.',RHS:'කර්ණ.පා.'})[p.case]}.`, `ABC, PQR ஆகிய முக்கோணிகள். இரண்டாவது முதலாவதன் பிரதியா? சந்தர்ப்பம்: ${p.case}.`),
      c.w[0] + '.', c.w[1] + '.', c.w[2] + '.',
      __t(`Move PQR onto ABC: it fits exactly. △ABC ≡ △PQR (${p.case}). All the other sides and angles are equal too.`, `PQR, ABC මතට ගෙන යන්න: එය හරියටම සමපාත වේ. △ABC ≡ △PQR (${({SAS:'පා.කෝ.පා.',ASA:'කෝ.පා.කෝ.',AAS:'කෝ.කෝ.පා.',SSS:'පා.පා.පා.',RHS:'කර්ණ.පා.'})[p.case]}). අනෙක් සියලු පාද සහ කෝණ ද සමාන වේ.`, `PQR ஐ ABC மீது நகர்த்துக: அது சரியாகப் பொருந்துகிறது. △ABC ≡ △PQR (${p.case}). மற்றைய எல்லாப் பக்கங்களும் கோணங்களும் சமம்.`)
    ];
  },
  draw(t, p) {
    const c = this.cases[p.case];
    const T = p.case === 'RHS' ? [[110, 120], [110, 320], [270, 320]] : [[150, 110], [80, 320], [280, 320]];
    const g = centroid(T);
    const kM = seg(t, 3, 4);
    const T2 = T.map(q => {
      const rq = rotPt(q, g, -38 * (1 - kM));
      return [rq[0] + 300 * (1 - kM), rq[1] + 10 * (1 - kM)];
    });
    let s = '';
    s += S.poly(T, { fill: C.soft, sw: 2.5 });
    s += S.poly(T2, { fill: kM > 0.98 ? 'none' : C.paper, stroke: C.teal, sw: 2.5, dash: kM > 0 ? '7 5' : undefined, fop: 0.6 });
    c.m.forEach((e, i) => {
      const k = seg(t, i, i + 1);
      s += mark(T, e, k) + mark(T2, e, k * (1 - kM * 0.6));
    });
    ['A', 'B', 'C'].forEach((l, i) => { s += labelOut(T, i, l); });
    ['P', 'Q', 'R'].forEach((l, i) => { s += labelOut(T2, i, l, { fill: C.teal, op: 1 - kM }); });
    if (kM > 0) s += S.pill(470, 370, '△ABC ≡ △PQR', { size: 18, w: 220, op: kM, color: C.teal });
    return s;
  }
};

/* ---------- triangle angle theorems ---------- */
VIZ.triangle = {
  caps(p) {
    if (p.mode === 'interior') return [
      __t('A triangle has three interior angles: a, b and c.', "ත්‍රිකෝණයකට අභ්‍යන්තර කෝණ තුනක් ඇත: a, b සහ c.", "முக்கோணிக்கு மூன்று அகக்கோணங்கள் உண்டு: a, b, c."),
      __t('Extend side BC beyond C. The angle formed outside is an exterior angle.', "BC පාදය C ඔබ්බට දික් කරන්න. පිටත සෑදෙන කෝණය බාහිර කෝණයකි.", "BC பக்கத்தை C இற்கு அப்பால் நீட்டுக. வெளியே அமையும் கோணம் ஒரு புறக்கோணம்."),
      __t('The exterior angle and the interior angle next to it lie on a straight line, so they add up to 180°.', "බාහිර කෝණය සහ ඊට යාබද අභ්‍යන්තර කෝණය සරල රේඛාවක පිහිටන බැවින් එකතුව 180° කි.", "புறக்கோணமும் அதன் அருகிலுள்ள அகக்கோணமும் ஒரு நேர்கோட்டில் அமைவதால், அவற்றின் கூட்டுத்தொகை 180°.")
    ];
    if (p.mode === 'exterior') return [
      __t('Extend side BC to D. ∠ACD is the exterior angle.', "BC පාදය D දක්වා දික් කරන්න. ∠ACD බාහිර කෝණයයි.", "BC ஐ D வரை நீட்டுக. ∠ACD புறக்கோணம்."),
      __t('Draw CE parallel to BA.', "BA ට සමාන්තරව CE අඳින්න.", "BA இற்குச் சமாந்தரமாக CE ஐ வரைக."),
      __t('∠ECD = ∠B: corresponding angles (CE ∥ BA).', "∠ECD = ∠B: අනුරූප කෝණ (CE ∥ BA).", "∠ECD = ∠B: ஒத்த கோணங்கள் (CE ∥ BA)."),
      __t('∠ACE = ∠A: alternate angles (CE ∥ BA).', "∠ACE = ∠A: ඒකාන්තර කෝණ (CE ∥ BA).", "∠ACE = ∠A: ஒன்றுவிட்ட கோணங்கள் (CE ∥ BA)."),
      __t('So the exterior angle ∠ACD = ∠A + ∠B, the two interior opposite angles.', "එබැවින් බාහිර කෝණය ∠ACD = ∠A + ∠B, එනම් අභ්‍යන්තර සම්මුඛ කෝණ දෙකේ එකතුවයි.", "எனவே புறக்கோணம் ∠ACD = ∠A + ∠B, இரண்டு அகத்தெதிர்க் கோணங்கள்.")
    ];
    if (p.mode === 'proof') return [
      __t('Triangle ABC. Draw the line XY through A, parallel to BC.', "ABC ත්‍රිකෝණය. A හරහා BC ට සමාන්තරව XY රේඛාව අඳින්න.", "முக்கோணி ABC. A இனூடாக BC இற்குச் சமாந்தரமாக XY கோட்டை வரைக."),
      __t('∠XAB = ∠B: alternate angles (XY ∥ BC).', "∠XAB = ∠B: ඒකාන්තර කෝණ (XY ∥ BC).", "∠XAB = ∠B: ஒன்றுவிட்ட கோணங்கள் (XY ∥ BC)."),
      __t('∠YAC = ∠C: alternate angles (XY ∥ BC).', "∠YAC = ∠C: ඒකාන්තර කෝණ (XY ∥ BC).", "∠YAC = ∠C: ஒன்றுவிட்ட கோணங்கள் (XY ∥ BC)."),
      __t('Angles on the straight line XY: ∠B + ∠A + ∠C = 180°.', "XY සරල රේඛාව මත කෝණ: ∠B + ∠A + ∠C = 180°.", "நேர்கோடு XY இலுள்ள கோணங்கள்: ∠B + ∠A + ∠C = 180°.")
    ];
    return [
      __t('Colour the three angles of a triangle.', "ත්‍රිකෝණයක කෝණ තුන පාට කරන්න.", "முக்கோணியின் மூன்று கோணங்களுக்கும் நிறமிடுக."),
      __t('Tear off angle B and move it next to angle A.', "B කෝණය ඉරා A කෝණය අසලට ගෙන යන්න.", "கோணம் B ஐக் கிழித்து கோணம் A இற்கு அருகில் நகர்த்துக."),
      __t('Tear off angle C and move it to the other side of angle A.', "C කෝණය ඉරා A කෝණයේ අනෙක් පසට ගෙන යන්න.", "கோணம் C ஐக் கிழித்து கோணம் A இன் மறுபக்கத்துக்கு நகர்த்துக."),
      __t('The three angles fill a straight line: a + b + c = 180°.', "කෝණ තුන සරල රේඛාවක් පුරවයි: a + b + c = 180°.", "மூன்று கோணங்களும் ஒரு நேர்கோட்டை நிரப்புகின்றன: a + b + c = 180°.")
    ];
  },
  draw(t, p) {
    const A = [250, 100], B = [110, 320], Cc = [400, 320];
    const T = [A, B, Cc];
    let s = '';
    const sec = (v, p1, p2, col, r = 34, op = 1, rot = 0, to = null, k = 0) => {
      const [a0, a1] = span(v, p1, p2);
      const c = to ? mix(v, to, k) : v;
      return S.sector(c[0], c[1], r, a0 + rot * k, a1 + rot * k, { fill: col, fop: 0.8 * op, stroke: C.paper, sw: 1 });
    };
    s += S.poly(T, { sw: 2.5 });
    ['A', 'B', 'C'].forEach((l, i) => { s += labelOut(T, i, l); });
    if (p.mode === 'interior') {
      const D = [560, 320], k1 = seg(t, 0, 1), k2 = seg(t, 1, 2);
      s += sec(A, B, Cc, C.blue) + sec(B, A, Cc, C.orange) + sec(Cc, A, B, C.purple);
      s += S.angleLabel(A, B, Cc, 52, 'a') + S.angleLabel(B, A, Cc, 52, 'b') + S.angleLabel(Cc, A, B, 52, 'c');
      s += S.partial(Cc, D, k1, { dash: '8 6' });
      s += S.text(570, 335, 'D', { size: 16, op: k1 });
      if (k1 > 0) s += sec(Cc, A, D, C.coral, 40, k1);
      s += S.angleLabel(Cc, A, D, 60, 'exterior', { op: k1, size: 13, fill: C.coral });
      s += S.pill(320, 375, __t('c + exterior angle = 180°', "c + බාහිර කෝණය = 180°", "c + புறக்கோணம் = 180°"), { size: 16, w: 300, op: k2, color: C.teal });
      return s;
    }
    if (p.mode === 'exterior') {
      const D = [580, 320], E = [Cc[0] + (A[0] - B[0]) * 0.9, Cc[1] + (A[1] - B[1]) * 0.9];
      const k1 = seg(t, 1, 2), k2 = seg(t, 2, 3), k3 = seg(t, 3, 4);
      s += S.line(Cc[0], Cc[1], D[0], D[1], { dash: '8 6' }) + S.text(590, 335, 'D', { size: 16 });
      s += sec(Cc, A, D, C.soft, 70, 1);
      s += S.arc(Cc[0], Cc[1], 70, ...span(Cc, D, A), { stroke: C.coral, sw: 2.5 });
      s += S.partial(Cc, E, seg(t, 0, 1), { stroke: C.teal, sw: 2.5 });
      s += S.text(E[0] + 10, E[1] - 8, 'E', { size: 16, fill: C.teal, op: seg(t, 0, 1) });
      s += sec(B, Cc, A, C.orange) + sec(A, B, Cc, C.blue);
      s += S.angleLabel(B, A, Cc, 52, 'B', { size: 13 }) + S.angleLabel(A, B, Cc, 52, 'A', { size: 13 });
      if (k1 > 0) s += sec(B, Cc, A, C.orange, 34, 1, 0, Cc, k1);
      if (k2 > 0) s += sec(A, B, Cc, C.blue, 34, 1, 180, Cc, k2);
      s += S.pill(470, 70, '∠ACD = ∠A + ∠B', { size: 17, w: 220, op: k3, color: C.teal });
      return s;
    }
    const X = [80, 100], Y = [440, 100];
    if (p.mode === 'proof') s += S.partial(X, Y, seg(t, 0, 1), { stroke: C.teal, sw: 2.5 });
    s += sec(A, B, Cc, C.blue) + sec(B, A, Cc, C.orange) + sec(Cc, A, B, C.purple);
    const kB = p.mode === 'proof' ? seg(t, 1, 2) : seg(t, 0, 1);
    const kC = p.mode === 'proof' ? seg(t, 2, 3) : seg(t, 1, 2);
    const kE = p.mode === 'proof' ? seg(t, 2.4, 3) : seg(t, 2, 3);
    if (kB > 0) s += sec(B, A, Cc, C.orange, 34, 1, 180, A, kB);
    if (kC > 0) s += sec(Cc, A, B, C.purple, 34, 1, 180, A, kC);
    if (p.mode !== 'proof') s += S.line(A[0] - 120, A[1], A[0] + 120, A[1], { stroke: C.teal, sw: 2.5, dash: '6 5', op: kE });
    else s += S.text(X[0] - 10, X[1], 'X', { size: 16, fill: C.teal }) + S.text(Y[0] + 12, Y[1], 'Y', { size: 16, fill: C.teal });
    s += S.pill(320, 376, '∠A + ∠B + ∠C = 180°', { size: 17, w: 240, op: kE, color: C.teal });
    return s;
  }
};

/* ---------- isosceles triangles ---------- */
VIZ.isosceles = {
  caps(p) {
    if (p.mode === 'fold') return [
      __t('Triangle ABC with AB = AC.', "AB = AC වූ ABC ත්‍රිකෝණය.", "AB = AC ஆகவுள்ள முக்கோணி ABC."),
      __t('Draw AD, the bisector of angle A. It meets BC at D.', "A කෝණයේ සමච්ඡේදකය AD අඳින්න. එය BC, D හිදී හමු වේ.", "கோணம் A இன் இருசமகூறாக்கி AD ஐ வரைக. அது BC ஐ D இல் சந்திக்கிறது."),
      __t('Fold along AD. Triangle ABD lands exactly on ACD (SAS: AB = AC, ∠BAD = ∠CAD, AD common).', "AD දිගේ නවන්න. ABD ත්‍රිකෝණය ACD මත හරියටම වැටේ (පා.කෝ.පා.: AB = AC, ∠BAD = ∠CAD, AD පොදු).", "AD வழியே மடிக்க. முக்கோணி ABD, ACD மீது சரியாகப் பொருந்துகிறது (ப.கோ.ப.: AB = AC, ∠BAD = ∠CAD, AD பொது)."),
      __t('So ∠ABC = ∠ACB: the angles opposite the equal sides are equal.', "එබැවින් ∠ABC = ∠ACB: සමාන පාදවලට සම්මුඛ කෝණ සමාන වේ.", "எனவே ∠ABC = ∠ACB: சமமான பக்கங்களுக்கு எதிரேயுள்ள கோணங்கள் சமம்.")
    ];
    if (p.mode === 'converse') return [
      __t('Start with BC and draw equal angles at B and C.', "BC න් පටන් ගෙන B සහ C හි සමාන කෝණ අඳින්න.", "BC இலிருந்து தொடங்கி B இலும் C இலும் சமமான கோணங்களை வரைக."),
      __t('The two arms meet at A.', "බාහු දෙක A හිදී හමු වේ.", "இரண்டு புயங்களும் A இல் சந்திக்கின்றன."),
      __t('Measure AB and AC: they are equal. If two angles are equal, the sides opposite them are equal.', "AB සහ AC මනින්න: ඒවා සමාන ය. කෝණ දෙකක් සමාන නම් ඒවාට සම්මුඛ පාද සමාන වේ.", "AB, AC ஐ அளக்க: அவை சமம். இரண்டு கோணங்கள் சமமெனின், அவற்றுக்கு எதிரேயுள்ள பக்கங்கள் சமம்.")
    ];
    return [
      __t('An isosceles triangle has two equal sides: AB = AC.', "සමද්විපාද ත්‍රිකෝණයකට සමාන පාද දෙකක් ඇත: AB = AC.", "இருசமபக்க முக்கோணிக்குச் சமமான இரண்டு பக்கங்கள் உண்டு: AB = AC."),
      __t('The angles at the base, ∠B and ∠C, are equal.', "පාදමේ කෝණ ∠B සහ ∠C සමාන වේ.", "அடிக்கோணங்கள் ∠B, ∠C சமம்."),
      __t('The line from A to the midpoint of BC is an axis of symmetry.', "A සිට BC හි මධ්‍ය ලක්ෂ්‍යයට ඇති රේඛාව සමමිති අක්ෂයකි.", "A இலிருந்து BC இன் நடுப்புள்ளிக்கான கோடு ஒரு சமச்சீர் அச்சாகும்.")
    ];
  },
  draw(t, p) {
    const A = [320, 80], B = [190, 330], Cc = [450, 330], D = [320, 330];
    let s = '';
    if (p.mode === 'converse') {
      const k1 = seg(t, 0, 1), k2 = seg(t, 1, 2);
      s += S.seg(B, Cc) + S.text(B[0] - 14, B[1] + 10, 'B') + S.text(Cc[0] + 14, Cc[1] + 10, 'C');
      s += S.partial(B, A, k1, { stroke: C.blue }) + S.partial(Cc, A, k1, { stroke: C.blue });
      s += S.g(mark([A, B, Cc], { t: 'ang', v: 1, n: 2 }) + mark([A, B, Cc], { t: 'ang', v: 2, n: 2 }), { op: 1 });
      s += S.text(A[0], A[1] - 18, 'A', { op: k1 });
      s += S.g(S.ticks(A, B, 1, { stroke: C.coral }) + S.ticks(A, Cc, 1, { stroke: C.coral }), { op: k2 });
      s += S.pill(540, 200, 'AB = AC', { size: 18, w: 140, op: k2, color: C.teal });
      return s;
    }
    if (p.mode === 'fold') {
      const k1 = seg(t, 0, 1), k2 = seg(t, 1, 2), k3 = seg(t, 2, 3);
      s += S.poly([A, D, Cc], { fill: C.blueL, sw: 2.5 });
      const sx = Math.cos(Math.PI * (k2 - k3));
      s += `<g transform="translate(${D[0]},0) scale(${sx},1) translate(${-D[0]},0)">` + S.poly([A, B, D], { fill: C.orangeL, stroke: C.ink, sw: 2.5, fop: 0.85 }) + '</g>';
      s += S.partial(A, D, k1, { stroke: C.teal, dash: '7 5' }) + S.text(D[0], D[1] + 20, 'D', { op: k1 });
      s += S.g(S.ticks(A, B, 1) + S.ticks(A, Cc, 1), { op: 1 - k2 * 0.5 });
      s += mark([A, B, Cc], { t: 'ang', v: 1, n: 2 }, k3) + mark([A, B, Cc], { t: 'ang', v: 2, n: 2 }, k3);
      s += S.text(A[0], A[1] - 18, 'A') + S.text(B[0] - 14, B[1] + 10, 'B') + S.text(Cc[0] + 14, Cc[1] + 10, 'C');
      s += S.pill(540, 120, '∠B = ∠C', { size: 18, w: 140, op: k3, color: C.teal });
      return s;
    }
    const k1 = seg(t, 0, 1), k2 = seg(t, 1, 2);
    s += S.poly([A, B, Cc], { fill: C.soft, sw: 2.5 });
    s += S.ticks(A, B, 1, { stroke: C.coral }) + S.ticks(A, Cc, 1, { stroke: C.coral });
    s += mark([A, B, Cc], { t: 'ang', v: 1, n: 1 }, k1) + mark([A, B, Cc], { t: 'ang', v: 2, n: 1 }, k1);
    s += S.partial(A, D, k2, { stroke: C.teal, dash: '7 5' });
    s += S.text(A[0], A[1] - 18, 'A') + S.text(B[0] - 14, B[1] + 10, 'B') + S.text(Cc[0] + 14, Cc[1] + 10, 'C');
    return s;
  }
};

/* ---------- parallelograms ---------- */
VIZ.para = {
  conds: {
    sides: [__t('Both pairs of opposite sides are equal: AB = DC and AD = BC.', "සම්මුඛ පාද යුගල දෙකම සමාන ය: AB = DC සහ AD = BC.", "எதிர்ப்பக்கச் சோடிகள் இரண்டும் சமம்: AB = DC, AD = BC."), s => s.sides],
    angles: [__t('Both pairs of opposite angles are equal: ∠A = ∠C and ∠B = ∠D.', "සම්මුඛ කෝණ යුගල දෙකම සමාන ය: ∠A = ∠C සහ ∠B = ∠D.", "எதிர்க்கோணச் சோடிகள் இரண்டும் சமம்: ∠A = ∠C, ∠B = ∠D."), s => s.angles],
    diag: [__t('The diagonals bisect each other: AO = OC and BO = OD.', "විකර්ණ එකිනෙක සමච්ඡේදනය කරයි: AO = OC සහ BO = OD.", "மூலைவிட்டங்கள் ஒன்றையொன்று இருசமகூறிடும்: AO = OC, BO = OD."), s => s.diag],
    onepair: [__t('One pair of opposite sides is equal and parallel: AB = DC and AB ∥ DC.', "එක් සම්මුඛ පාද යුගලයක් සමාන හා සමාන්තර ය: AB = DC සහ AB ∥ DC.", "ஒரு சோடி எதிர்ப்பக்கங்கள் சமமும் சமாந்தரமும்: AB = DC, AB ∥ DC."), s => s.onepair]
  },
  caps(p) {
    if (p.mode === 'rotate') return [
      __t('Parallelogram ABCD: AB ∥ DC and AD ∥ BC.', "ABCD සමාන්තරාස්‍රය: AB ∥ DC සහ AD ∥ BC.", "இணைகரம் ABCD: AB ∥ DC, AD ∥ BC."),
      __t('Make a copy and turn it half a turn (180°) about the centre O.', "පිටපතක් සාදා එය O කේන්ද්‍රය වටා අර්ධ භ්‍රමණයක් (180°) කරන්න.", "ஒரு பிரதியை எடுத்து மையம் O பற்றி அரைச்சுற்று (180°) திருப்புக."),
      __t('The copy lands on the original: A goes to C and B goes to D.', "පිටපත මුල් රූපය මත වැටේ: A, C ට ද B, D ට ද යයි.", "பிரதி மூலத்தின் மீது பொருந்துகிறது: A, C இற்கும் B, D இற்கும் செல்கின்றன."),
      __t('So opposite sides are equal (AB = DC, AD = BC) and opposite angles are equal (∠A = ∠C, ∠B = ∠D).', "එබැවින් සම්මුඛ පාද සමාන ය (AB = DC, AD = BC) සහ සම්මුඛ කෝණ සමාන ය (∠A = ∠C, ∠B = ∠D).", "எனவே எதிர்ப்பக்கங்கள் சமம் (AB = DC, AD = BC), எதிர்க்கோணங்கள் சமம் (∠A = ∠C, ∠B = ∠D).")
    ];
    if (p.mode === 'diag') return [
      __t('Parallelogram ABCD with its diagonals AC and BD meeting at O.', "AC සහ BD විකර්ණ O හිදී හමු වන ABCD සමාන්තරාස්‍රය.", "மூலைவிட்டங்கள் AC, BD, O இல் சந்திக்கும் இணைகரம் ABCD."),
      __t('Look at triangles AOB and COD: AB = DC, and the alternate angles are equal.', "AOB සහ COD ත්‍රිකෝණ බලන්න: AB = DC, සහ ඒකාන්තර කෝණ සමාන ය.", "AOB, COD ஆகிய முக்கோணிகளைப் பார்க்க: AB = DC; ஒன்றுவிட்ட கோணங்கள் சமம்."),
      __t('So △AOB ≡ △COD (ASA).', "එබැවින් △AOB ≡ △COD (කෝ.පා.කෝ.).", "எனவே △AOB ≡ △COD (கோ.ப.கோ.)."),
      __t('Therefore AO = OC and BO = OD: the diagonals bisect each other.', "එබැවින් AO = OC සහ BO = OD: විකර්ණ එකිනෙක සමච්ඡේදනය කරයි.", "ஆகவே AO = OC, BO = OD: மூலைவிட்டங்கள் ஒன்றையொன்று இருசமகூறிடும்.")
    ];
    return [__t('A quadrilateral ABCD is a parallelogram if any one of these is true:', "පහත ඕනෑම එකක් සත්‍ය නම් ABCD චතුරස්‍රය සමාන්තරාස්‍රයකි:", "பின்வருவனவற்றுள் ஏதேனும் ஒன்று உண்மையெனின் நாற்பக்கல் ABCD ஓர் இணைகரம்:"), ...p.list.map(k => this.conds[k][0]), __t('Any one of these conditions is enough to prove ABCD is a parallelogram.', "ABCD සමාන්තරාස්‍රයක් බව සාධනය කිරීමට මින් ඕනෑම එක් කොන්දේසියක් ප්‍රමාණවත් ය.", "ABCD ஓர் இணைகரம் என நிறுவ இந்நிபந்தனைகளுள் ஏதேனும் ஒன்று போதும்.")];
  },
  draw(t, p) {
    const A = [130, 300], B = [420, 300], Cc = [520, 110], D = [230, 110], O = mix(A, Cc, 0.5);
    const Q = [A, B, Cc, D];
    let s = S.poly(Q, { fill: C.soft, sw: 2.5 });
    const lab = () => S.text(A[0] - 14, A[1] + 14, 'A') + S.text(B[0] + 14, B[1] + 14, 'B') + S.text(Cc[0] + 14, Cc[1] - 10, 'C') + S.text(D[0] - 14, D[1] - 10, 'D');
    const arrows = op => {
      let x = '';
      [[A, B], [D, Cc]].forEach(([p1, p2]) => { const m = mix(p1, p2, 0.5); x += S.arrow([m[0] - 10, m[1]], [m[0] + 8, m[1]], { stroke: C.blue, sw: 2, head: 9, op }); });
      [[A, D], [B, Cc]].forEach(([p1, p2]) => { const m = mix(p1, p2, 0.5), u = unit(p1, p2); x += S.arrow([m[0] - u[0] * 12, m[1] - u[1] * 12], [m[0] + u[0] * 4, m[1] + u[1] * 4], { stroke: C.orange, sw: 2, head: 9, op }) + S.arrow([m[0] - u[0] * 2, m[1] - u[1] * 2], [m[0] + u[0] * 14, m[1] + u[1] * 14], { stroke: C.orange, sw: 2, head: 9, op }); });
      return x;
    };
    const angles = op => {
      const T1 = [A, B, D], T2 = [Cc, D, B];
      return S.g(mark([A, B, D], { t: 'ang', v: 0, n: 1 }) + mark([Cc, D, B], { t: 'ang', v: 0, n: 1 }) +
        mark([B, Cc, A], { t: 'ang', v: 0, n: 2 }) + mark([D, A, Cc], { t: 'ang', v: 0, n: 2 }), { op });
    };
    const sides = op => S.g(S.ticks(A, B, 1, { stroke: C.blue }) + S.ticks(D, Cc, 1, { stroke: C.blue }) + S.ticks(A, D, 2, { stroke: C.orange }) + S.ticks(B, Cc, 2, { stroke: C.orange }), { op });
    const diag = op => S.g(S.seg(A, Cc, { stroke: C.teal, sw: 2 }) + S.seg(B, D, { stroke: C.teal, sw: 2 }) + S.dot(O, { fill: C.teal }) + S.text(O[0], O[1] - 18, 'O', { fill: C.teal, size: 15 }) +
      S.ticks(A, O, 1, { stroke: C.coral }) + S.ticks(O, Cc, 1, { stroke: C.coral }) + S.ticks(B, O, 2, { stroke: C.purple }) + S.ticks(O, D, 2, { stroke: C.purple }), { op });
    if (p.mode === 'rotate') {
      const k1 = seg(t, 0, 1), k2 = seg(t, 1, 2), k3 = seg(t, 2, 3);
      s += arrows(1);
      if (k1 > 0) {
        const R = Q.map(q => rotPt(q, O, 180 * k1));
        s += S.poly(R, { stroke: C.teal, sw: 2.5, dash: '7 5', fill: C.tealL, fop: 0.35 * (1 - k3) });
        s += S.dot(O, { fill: C.teal });
      }
      s += sides(k3) + angles(k3);
      return s + lab();
    }
    if (p.mode === 'diag') {
      const k1 = seg(t, 0, 1), k2 = seg(t, 1, 2), k3 = seg(t, 2, 3);
      s += S.seg(A, Cc, { stroke: C.teal, sw: 2 }) + S.seg(B, D, { stroke: C.teal, sw: 2 }) + S.dot(O, { fill: C.teal }) + S.text(O[0], O[1] - 18, 'O', { fill: C.teal, size: 15 });
      s += S.poly([A, O, B], { fill: C.blue, stroke: 'none', fop: 0.35 * k1 }) + S.poly([Cc, O, D], { fill: C.orange, stroke: 'none', fop: 0.35 * k1 });
      s += S.g(S.ticks(A, B, 1) + S.ticks(D, Cc, 1), { op: k1 });
      s += S.pill(320, 370, '△AOB ≡ △COD', { size: 17, w: 200, op: k2 * (1 - k3) });
      s += S.g(S.ticks(A, O, 1, { stroke: C.coral }) + S.ticks(O, Cc, 1, { stroke: C.coral }) + S.ticks(B, O, 2, { stroke: C.purple }) + S.ticks(O, D, 2, { stroke: C.purple }), { op: k3 });
      return s + lab();
    }
    p.list.forEach((key, i) => {
      const k = seg(t, i, i + 1), fade = i < p.list.length - 1 ? 1 - seg(t, i + 1, i + 1.6) * 0.85 : 1;
      const op = k * fade;
      if (key === 'sides') s += sides(op);
      if (key === 'angles') s += angles(op);
      if (key === 'diag') s += diag(op);
      if (key === 'onepair') s += S.g(S.seg(A, B, { stroke: C.coral, sw: 5 }) + S.seg(D, Cc, { stroke: C.coral, sw: 5 }) + S.ticks(A, B, 1) + S.ticks(D, Cc, 1), { op }) + S.g(arrows(1), { op });
    });
    return s + lab();
  }
};

/* ---------- chords of a circle ---------- */
VIZ.chord = {
  params: [{ key: 'd', label: __t('distance OM', "OM දුර", "தூரம் OM"), min: 0, max: 120, step: 5, value: 70 }],
  caps(p) {
    if (p.mode === 'converse') return [
      __t('A chord AB of a circle with centre O.', "O කේන්ද්‍රය වූ වෘත්තයක AB ජ්‍යාය.", "மையம் O உடைய வட்டத்தின் நாண் AB."),
      __t('Construct the perpendicular bisector of AB. It passes through O.', "AB හි ලම්බ සමච්ඡේදකය නිර්මාණය කරන්න. එය O හරහා යයි.", "AB இன் செங்குத்து இருசமகூறாக்கியை அமைக்க. அது O இனூடாகச் செல்கிறது."),
      __t('Do the same for a second chord CD.', "දෙවන CD ජ්‍යාය සඳහා ද එසේම කරන්න.", "இரண்டாவது நாண் CD இற்கும் அவ்வாறே செய்க."),
      __t('The two perpendicular bisectors meet at the centre O. This is how to find the centre of a circle.', "ලම්බ සමච්ඡේදක දෙක O කේන්ද්‍රයේදී හමු වේ. වෘත්තයක කේන්ද්‍රය සොයන්නේ මෙසේ ය.", "இரண்டு செங்குத்து இருசமகூறாக்கிகளும் மையம் O இல் சந்திக்கின்றன. வட்டத்தின் மையத்தை இவ்வாறு காணலாம்.")
    ];
    if (p.mode === 'calc') return [
      __t('A circle with radius 13 cm has a chord 5 cm from the centre.', "අරය 13 cm වූ වෘත්තයක කේන්ද්‍රයේ සිට 5 cm දුරින් ජ්‍යායක් ඇත.", "ஆரை 13 cm ஆகவுள்ள வட்டத்தில் மையத்திலிருந்து 5 cm தூரத்தில் ஒரு நாண் உள்ளது."),
      __t('The perpendicular OM bisects the chord. Triangle OMA has a right angle at M.', "OM ලම්බය ජ්‍යාය සමච්ඡේදනය කරයි. OMA ත්‍රිකෝණයේ M හි සෘජුකෝණයක් ඇත.", "செங்குத்து OM நாணை இருசமகூறிடும். முக்கோணி OMA க்கு M இல் செங்கோணம் உண்டு."),
      __t('Pythagoras: AM² = 13² − 5² = 169 − 25 = 144, so AM = 12 cm.', "පයිතගරස්: AM² = 13² − 5² = 169 − 25 = 144, එබැවින් AM = 12 cm.", "பைதகரசு: AM² = 13² − 5² = 169 − 25 = 144; எனவே AM = 12 cm."),
      __t('The chord AB = 2 × 12 = 24 cm.', "AB ජ්‍යාය = 2 × 12 = 24 cm.", "நாண் AB = 2 × 12 = 24 cm.")
    ];
    return [
      __t('A circle with centre O and a chord AB.', "O කේන්ද්‍රය සහ AB ජ්‍යාය ඇති වෘත්තයක්.", "மையம் O உம் நாண் AB உம் உடைய வட்டம்."),
      __t('Draw OM perpendicular to AB.', "AB ට ලම්බව OM අඳින්න.", "AB இற்குச் செங்குத்தாக OM ஐ வரைக."),
      __t('Join OA and OB. They are radii, so OA = OB. OM is common, and ∠OMA = ∠OMB = 90°.', "OA සහ OB යා කරන්න. ඒවා අරය බැවින් OA = OB. OM පොදු ය, සහ ∠OMA = ∠OMB = 90°.", "OA, OB ஐ இணைக்க. அவை ஆரைகளாதலால் OA = OB. OM பொது; ∠OMA = ∠OMB = 90°."),
      __t('△OMA ≡ △OMB (RHS), so AM = MB. The perpendicular from the centre bisects the chord.', "△OMA ≡ △OMB (කර්ණ.පා.), එබැවින් AM = MB. කේන්ද්‍රයේ සිට ලම්බය ජ්‍යාය සමච්ඡේදනය කරයි.", "△OMA ≡ △OMB (செ.செ.ப.); எனவே AM = MB. மையத்திலிருந்தான செங்குத்து நாணை இருசமகூறிடும்.")
    ];
  },
  draw(t, p) {
    const O = [280, 200], R = 150;
    let s = S.circle(O[0], O[1], R, { sw: 2.5 }) + S.dot(O) + S.text(O[0] - 14, O[1] - 12, 'O', { size: 16 });
    if (p.mode === 'converse') {
      const ch = [[200, 330], [430, 160]], ch2 = [[140, 120], [330, 52]];
      const A = P(O[0], O[1], R, 235), B = P(O[0], O[1], R, -25), Cc = P(O[0], O[1], R, 150), D = P(O[0], O[1], R, 80);
      const k1 = seg(t, 0, 1), k2 = seg(t, 1, 2), k3 = seg(t, 2, 3);
      const bis = (p1, p2, k, col) => {
        const m = mix(p1, p2, 0.5), u = unit(p1, p2), n = [-u[1], u[0]];
        const e1 = [m[0] + n[0] * 230, m[1] + n[1] * 230], e2 = [m[0] - n[0] * 230, m[1] - n[1] * 230];
        return S.partial(m, e1, k, { stroke: col, sw: 2, dash: '7 5' }) + S.partial(m, e2, k, { stroke: col, sw: 2, dash: '7 5' }) + S.right(m, p2, e1, 12, { stroke: col, op: k }) + S.ticks(p1, m, 1, { stroke: col, op: k }) + S.ticks(m, p2, 1, { stroke: col, op: k });
      };
      s += S.seg(A, B, { stroke: C.blue, sw: 3 }) + bis(A, B, k1, C.blue);
      s += S.seg(Cc, D, { stroke: C.orange, sw: 3, op: k2 }) + bis(Cc, D, k2, C.orange);
      s += S.circle(O[0], O[1], 12, { stroke: C.coral, sw: 3, op: k3 });
      return s;
    }
    const d = p.mode === 'calc' ? 5 * 11.5 : p.d;
    const Rr = p.mode === 'calc' ? 13 * 11.5 : R;
    if (p.mode === 'calc') s = S.circle(O[0], O[1], Rr, { sw: 2.5 }) + S.dot(O) + S.text(O[0] - 14, O[1] - 12, 'O', { size: 16 });
    const half = Math.sqrt(Rr * Rr - d * d), M = [O[0], O[1] + d], A = [O[0] - half, O[1] + d], B = [O[0] + half, O[1] + d];
    const k1 = seg(t, 0, 1), k2 = seg(t, 1, 2), k3 = seg(t, 2, 3);
    s += S.seg(A, B, { stroke: C.blue, sw: 3 }) + S.text(A[0] - 14, A[1] + 6, 'A') + S.text(B[0] + 14, B[1] + 6, 'B');
    s += S.partial(O, M, k1, { stroke: C.teal }) + S.right(M, O, B, 12, { stroke: C.teal, op: k1 }) + S.text(M[0] + 10, M[1] + 18, 'M', { size: 15, op: k1 });
    if (p.mode === 'calc') {
      s += S.poly([O, M, A], { fill: C.orange, stroke: 'none', fop: 0.3 * k1 });
      s += S.partial(O, A, k1, { stroke: C.orange });
      s += S.text((O[0] + A[0]) / 2 - 16, (O[1] + A[1]) / 2 - 8, '13', { size: 15, op: k1 });
      s += S.text(O[0] + 14, (O[1] + M[1]) / 2, '5', { size: 15, op: k1 });
      s += S.text((A[0] + M[0]) / 2, M[1] - 14, '12', { size: 16, fill: C.coral, op: k2 });
      s += S.pill(540, 360, 'AB = 24 cm', { size: 17, w: 150, op: k3, color: C.teal });
      return s;
    }
    s += S.partial(O, A, k2, { stroke: C.orange }) + S.partial(O, B, k2, { stroke: C.orange });
    s += S.g(S.ticks(O, A, 2, { stroke: C.orange }) + S.ticks(O, B, 2, { stroke: C.orange }), { op: k2 });
    s += S.g(S.ticks(A, M, 1, { stroke: C.coral }) + S.ticks(M, B, 1, { stroke: C.coral }), { op: k3 });
    s += S.pill(540, 360, 'AM = MB', { size: 17, w: 130, op: k3, color: C.teal });
    return s;
  }
};

/* ---------- angles in a circle ---------- */
VIZ.circang = {
  caps(p) {
    if (p.mode === 'segment') return [
      __t('Points A and B on a circle. P is a point on the major arc.', "වෘත්තයක් මත A සහ B ලක්ෂ්‍ය. P යනු දීර්ඝ චාපය මත ලක්ෂ්‍යයකි.", "வட்டத்தின் மீது A, B புள்ளிகள். P பேரிவில்லிலுள்ள ஒரு புள்ளி."),
      __t('Move P along the arc. Watch the angle APB.', "P චාපය දිගේ ගෙන යන්න. APB කෝණය බලන්න.", "P ஐ வில் வழியே நகர்த்துக. கோணம் APB ஐ அவதானிக்க."),
      __t('It does not change. Angles in the same segment are equal.', "එය වෙනස් නොවේ. එකම ඛණ්ඩයේ කෝණ සමාන වේ.", "அது மாறுவதில்லை. ஒரே துண்டத்திலுள்ள கோணங்கள் சமம்.")
    ];
    if (p.mode === 'semi') return [
      __t('AB is a diameter. P is any point on the circle.', "AB විෂ්කම්භයකි. P යනු වෘත්තය මත ඕනෑම ලක්ෂ්‍යයකි.", "AB ஒரு விட்டம். P வட்டத்தின் மீதுள்ள ஏதேனும் ஒரு புள்ளி."),
      __t('Move P around the circle and watch the angle APB.', "P වෘත්තය වටා ගෙන යමින් APB කෝණය බලන්න.", "P ஐ வட்டத்தைச் சுற்றி நகர்த்தி கோணம் APB ஐ அவதானிக்க."),
      __t('It is always 90°. The angle in a semicircle is a right angle.', "එය සැමවිට 90° කි. අර්ධ වෘත්තයේ කෝණය සෘජුකෝණයකි.", "அது எப்போதும் 90°. அரைவட்டத்திலுள்ள கோணம் செங்கோணமாகும்.")
    ];
    if (p.mode === 'proof') return [
      __t('Arc AB subtends ∠AOB at the centre and ∠APB at P.', "AB චාපය කේන්ද්‍රයේ ∠AOB ද P හි ∠APB ද ආපාතනය කරයි.", "வில் AB மையத்தில் ∠AOB ஐயும் P இல் ∠APB ஐயும் எதிரமைக்கிறது."),
      __t('Join PO and extend it to D. OA = OP = OB (radii).', "PO යා කර D දක්වා දික් කරන්න. OA = OP = OB (අරය).", "PO ஐ இணைத்து D வரை நீட்டுக. OA = OP = OB (ஆரைகள்)."),
      __t('In isosceles △OAP, the exterior angle ∠AOD = 2∠APO. In △OBP, ∠BOD = 2∠BPO.', "සමද්විපාද △OAP හි බාහිර කෝණය ∠AOD = 2∠APO. △OBP හි ∠BOD = 2∠BPO.", "இருசமபக்க △OAP இல், புறக்கோணம் ∠AOD = 2∠APO. △OBP இல், ∠BOD = 2∠BPO."),
      __t('Add them: ∠AOB = 2(∠APO + ∠BPO) = 2∠APB.', "ඒවා එකතු කරන්න: ∠AOB = 2(∠APO + ∠BPO) = 2∠APB.", "அவற்றைக் கூட்டுக: ∠AOB = 2(∠APO + ∠BPO) = 2∠APB.")
    ];
    return [
      __t('Arc AB subtends ∠AOB at the centre O and ∠APB at P on the circle.', "AB චාපය O කේන්ද්‍රයේ ∠AOB ද වෘත්තය මත P හි ∠APB ද ආපාතනය කරයි.", "வில் AB மையம் O இல் ∠AOB ஐயும் வட்டத்தின் மீதுள்ள P இல் ∠APB ஐயும் எதிரமைக்கிறது."),
      __t('Move P along the arc. Compare the two angles.', "P චාපය දිගේ ගෙන යන්න. කෝණ දෙක සංසන්දනය කරන්න.", "P ஐ வில் வழியே நகர்த்துக. இரண்டு கோணங்களையும் ஒப்பிடுக."),
      __t('The angle at the centre is always twice the angle on the circle: ∠AOB = 2∠APB.', "කේන්ද්‍රයේ කෝණය සැමවිට වෘත්තය මත කෝණය මෙන් දෙගුණයකි: ∠AOB = 2∠APB.", "மையத்திலுள்ள கோணம் எப்போதும் வட்டத்தின் மீதுள்ள கோணத்தின் இருமடங்கு: ∠AOB = 2∠APB.")
    ];
  },
  draw(t, p) {
    const O = [250, 205], R = 155;
    let aA = 215, aB = 325;
    if (p.mode === 'semi') { aA = 180; aB = 360; }
    const A = P(O[0], O[1], R, aA), B = P(O[0], O[1], R, aB);
    const aP = p.mode === 'semi' ? 30 + 120 * seg(t, 0.3, 2) : p.mode === 'proof' ? 100 : 45 + 100 * seg(t, 0.3, 2);
    const Pp = P(O[0], O[1], R, aP);
    let s = S.circle(O[0], O[1], R, { sw: 2.5 }) + S.dot(O, { r: 4 });
    s += S.arc(O[0], O[1], R, aA, aB, { stroke: C.coral, sw: 5 });
    s += S.seg(Pp, A, { stroke: C.blue }) + S.seg(Pp, B, { stroke: C.blue });
    const angP = Math.abs(span(Pp, A, B)[1] - span(Pp, A, B)[0]);
    s += S.angle(Pp, A, B, 30, { fill: C.blue, fop: 0.35, stroke: C.blue });
    if (p.mode === 'semi') s += S.seg(A, B, { stroke: C.muted, sw: 2 });
    if (p.mode === 'centre' || p.mode === 'proof') {
      s += S.seg(O, A, { stroke: C.orange }) + S.seg(O, B, { stroke: C.orange });
      s += S.sector(O[0], O[1], 34, aA, aB, { fill: C.orange, fop: 0.4 }) + S.arc(O[0], O[1], 34, aA, aB, { stroke: C.orange });
    }
    if (p.mode === 'proof') {
      const Dd = P(O[0], O[1], R, aP + 180), k1 = seg(t, 0, 1), k2 = seg(t, 1, 2);
      s += S.partial(Pp, Dd, k1, { stroke: C.teal, dash: '7 5' }) + S.text(Dd[0], Dd[1] + 18, 'D', { size: 15, op: k1 });
      s += S.poly([O, A, Pp], { fill: C.purple, stroke: 'none', fop: 0.15 * k2 }) + S.poly([O, B, Pp], { fill: C.green, stroke: 'none', fop: 0.15 * k2 });
      s += S.g(S.ticks(O, A, 1) + S.ticks(O, B, 1) + S.ticks(O, Pp, 1), { op: k1 });
    }
    s += S.text(A[0] - 16, A[1] + 12, 'A') + S.text(B[0] + 16, B[1] + 12, 'B') + S.text(Pp[0], Pp[1] - 18, 'P');
    s += S.text(O[0] + 10, O[1] - 14, 'O', { size: 15 });
    const x = 545;
    s += S.text(x, 120, '∠APB = ' + Math.round(angP) + '°', { size: 20, fill: C.blue });
    if (p.mode === 'centre' || p.mode === 'proof') {
      s += S.text(x, 170, '∠AOB = ' + Math.round(aB - aA) + '°', { size: 20, fill: C.orange });
      s += S.pill(x, 240, '∠AOB = 2∠APB', { size: 16, w: 170, op: seg(t, p.mode === 'proof' ? 3 : 2, p.mode === 'proof' ? 4 : 3) || (t >= (p.mode === 'proof' ? 3 : 2) ? 1 : 0), color: C.teal });
    }
    return s;
  }
};
/* ---------- constructions with compass and straight edge ---------- */
VIZ.construct = {
  caps(p) {
    if (p.mode === 'angle') return [
      __t('Bisect the angle XOY.', "XOY කෝණය සමච්ඡේදනය කරන්න.", "கோணம் XOY ஐ இருசமகூறிடுக."),
      __t('With centre O, draw an arc cutting OX at P and OY at Q.', "O කේන්ද්‍රය කර, OX, P හිදී ද OY, Q හිදී ද ඡේදනය වන චාපයක් අඳින්න.", "O ஐ மையமாகக் கொண்டு OX ஐ P இலும் OY ஐ Q இலும் வெட்டும் ஒரு வில்லை வரைக."),
      __t('With centres P and Q and the same radius, draw two arcs that meet at R.', "P සහ Q කේන්ද්‍ර කර එකම අරයෙන් R හිදී හමු වන චාප දෙකක් අඳින්න.", "P, Q ஐ மையங்களாகவும் ஒரே ஆரையுடனும் R இல் சந்திக்கும் இரண்டு விற்களை வரைக."),
      __t('Join OR. It bisects the angle: ∠XOR = ∠ROY.', "OR යා කරන්න. එය කෝණය සමච්ඡේදනය කරයි: ∠XOR = ∠ROY.", "OR ஐ இணைக்க. அது கோணத்தை இருசமகூறிடும்: ∠XOR = ∠ROY.")
    ];
    if (p.mode === 'triangle') return [
      __t('Construct triangle ABC with AB = 7 cm, AC = 5 cm and BC = 6 cm.', "AB = 7 cm, AC = 5 cm සහ BC = 6 cm වූ ABC ත්‍රිකෝණය නිර්මාණය කරන්න.", "AB = 7 cm, AC = 5 cm, BC = 6 cm ஆகவுள்ள முக்கோணி ABC ஐ அமைக்க."),
      __t('Draw AB = 7 cm.', "AB = 7 cm අඳින්න.", "AB = 7 cm ஐ வரைக."),
      __t('With centre A and radius 5 cm, draw an arc.', "A කේන්ද්‍රය කර 5 cm අරයෙන් චාපයක් අඳින්න.", "A ஐ மையமாகவும் ஆரை 5 cm ஆகவும் கொண்டு ஒரு வில்லை வரைக."),
      __t('With centre B and radius 6 cm, draw an arc. The arcs meet at C.', "B කේන්ද්‍රය කර 6 cm අරයෙන් චාපයක් අඳින්න. චාප C හිදී හමු වේ.", "B ஐ மையமாகவும் ஆரை 6 cm ஆகவும் கொண்டு ஒரு வில்லை வரைக. விற்கள் C இல் சந்திக்கின்றன."),
      __t('Join AC and BC to finish the triangle.', "ත්‍රිකෝණය සම්පූර්ණ කිරීමට AC සහ BC යා කරන්න.", "முக்கோணியை முடிக்க AC, BC ஐ இணைக்க.")
    ];
    if (p.mode === 'parallel') return [
      __t('Draw a line through P parallel to the line l.', "P හරහා l රේඛාවට සමාන්තර රේඛාවක් අඳින්න.", "P இனூடாகக் கோடு l இற்குச் சமாந்தரமான கோட்டை வரைக."),
      __t('Draw a line from P to any point Q on l.', "P සිට l මත ඕනෑම Q ලක්ෂ්‍යයකට රේඛාවක් අඳින්න.", "P இலிருந்து l இலுள்ள ஏதேனும் ஒரு புள்ளி Q இற்கு ஒரு கோட்டை வரைக."),
      __t('Copy the angle at Q to the point P: arcs of equal radius from Q and from P.', "Q හි කෝණය P ට පිටපත් කරන්න: Q සහ P සිට සමාන අරයෙන් චාප.", "Q இலுள்ள கோணத்தை P இற்குப் பிரதிசெய்க: Q இலிருந்தும் P இலிருந்தும் சம ஆரையுடைய விற்கள்."),
      __t('Set the compass to the width of the angle at Q and mark it from P.', "කවකටුව Q හි කෝණයේ පළලට සකසා P සිට ලකුණු කරන්න.", "Q இலுள்ள கோணத்தின் அகலத்துக்குக் கவராயத்தை அமைத்து அதனை P இலிருந்து குறிக்க."),
      __t('Join P to the mark. The corresponding angles are equal, so the new line is parallel to l.', "P ලකුණට යා කරන්න. අනුරූප කෝණ සමාන බැවින් නව රේඛාව l ට සමාන්තර වේ.", "P ஐக் குறியுடன் இணைக்க. ஒத்த கோணங்கள் சமமாதலால் புதிய கோடு l இற்குச் சமாந்தரமாகும்.")
    ];
    return [
      __t('Construct the perpendicular bisector of AB.', "AB හි ලම්බ සමච්ඡේදකය නිර්මාණය කරන්න.", "AB இன் செங்குத்து இருசமகூறாக்கியை அமைக்க."),
      __t('With centre A and a radius more than half of AB, draw arcs above and below AB.', "A කේන්ද්‍රය කර AB න් අඩකට වඩා වැඩි අරයකින් AB ට ඉහළින් සහ පහළින් චාප අඳින්න.", "A ஐ மையமாகவும் AB இன் அரைவாசியிலும் கூடிய ஆரையுடனும் AB இற்கு மேலும் கீழும் விற்களை வரைக."),
      __t('With centre B and the same radius, draw arcs that cut the first ones.', "B කේන්ද්‍රය කර එම අරයෙන්ම පළමු චාප ඡේදනය වන චාප අඳින්න.", "B ஐ மையமாகவும் அதே ஆரையுடனும் முதல் விற்களை வெட்டும் விற்களை வரைக."),
      __t('Join the two points where the arcs meet. This line is perpendicular to AB and bisects it.', "චාප හමු වන ලක්ෂ්‍ය දෙක යා කරන්න. මෙම රේඛාව AB ට ලම්බ වන අතර එය සමච්ඡේදනය කරයි.", "விற்கள் சந்திக்கும் இரண்டு புள்ளிகளையும் இணைக்க. இக்கோடு AB இற்குச் செங்குத்தாகவும் அதனை இருசமகூறிடுவதாகவும் உள்ளது.")
    ];
  },
  draw(t, p) {
    let s = '';
    const k = i => seg(t, i, i + 1);
    if (p.mode === 'angle') {
      const O = [120, 320], X = [560, 320], Y = P(O[0], O[1], 460, 50), r = 170;
      const Pp = P(O[0], O[1], r, 0), Q = P(O[0], O[1], r, 50);
      const Rp = P(O[0], O[1], r * 2 * Math.cos(rad(25)) * 0.92, 25);
      s += S.seg(O, X) + S.seg(O, Y) + S.text(O[0] - 14, O[1] + 10, 'O') + S.text(X[0] + 10, X[1] + 10, 'X') + S.text(Y[0] + 10, Y[1], 'Y');
      s += S.compass(O, r, -8, 58, k(0));
      s += S.dot(Pp, { r: 4, op: k(0) }) + S.dot(Q, { r: 4, op: k(0) }) + S.text(Pp[0] + 8, Pp[1] + 18, 'P', { size: 15, op: k(0) }) + S.text(Q[0] - 14, Q[1] - 6, 'Q', { size: 15, op: k(0) });
      const rr = dist(Pp, Rp);
      const aP = angOf(Pp, Rp), aQ = angOf(Q, Rp);
      s += S.compass(Pp, rr, aP - 14, aP + 14, seg(t, 1, 1.5)) + S.compass(Q, rr, aQ - 14, aQ + 14, seg(t, 1.5, 2));
      s += S.dot(Rp, { r: 4, op: k(1) }) + S.text(Rp[0] + 12, Rp[1] - 8, 'R', { size: 15, op: k(1) });
      s += S.partial(O, mix(O, Rp, 1.25), k(2), { stroke: C.teal, sw: 3 });
      return s;
    }
    if (p.mode === 'triangle') {
      const u = 50, A = [150, 320], B = [150 + 7 * u, 320];
      // C from AC = 5, BC = 6
      const x = (25 - 36 + 49) / 14, y = Math.sqrt(25 - x * x);
      const Cc = [A[0] + x * u, A[1] - y * u];
      s += S.partial(A, B, k(0)) + S.text(A[0] - 14, A[1] + 10, 'A', { op: k(0) }) + S.text(B[0] + 14, B[1] + 10, 'B', { op: k(0) });
      s += S.text((A[0] + B[0]) / 2, 345, '7 cm', { size: 14, op: k(0) });
      const aA = angOf(A, Cc), aB = angOf(B, Cc);
      s += S.compass(A, 5 * u, aA - 18, aA + 18, k(1));
      s += S.compass(B, 6 * u, aB + 18, aB - 18, k(2));
      s += S.dot(Cc, { r: 4, op: k(2) }) + S.text(Cc[0], Cc[1] - 20, 'C', { op: k(2) });
      s += S.partial(A, Cc, k(3), { stroke: C.teal }) + S.partial(B, Cc, k(3), { stroke: C.teal });
      s += S.text((A[0] + Cc[0]) / 2 - 26, (A[1] + Cc[1]) / 2, '5 cm', { size: 14, op: k(3) }) + S.text((B[0] + Cc[0]) / 2 + 30, (B[1] + Cc[1]) / 2, '6 cm', { size: 14, op: k(3) });
      return s;
    }
    if (p.mode === 'parallel') {
      const L1 = [60, 310], L2 = [590, 310], Q = [220, 310], Pp = [360, 120], r = 70;
      const aT = angOf(Q, Pp);
      s += S.seg(L1, L2) + S.text(600, 310, 'l', { math: true, italic: true }) + S.dot(Pp) + S.text(Pp[0] + 12, Pp[1] - 12, 'P');
      s += S.partial(Q, mix(Q, Pp, 1.35), k(0), { stroke: C.muted, sw: 2 }) + S.dot(Q, { op: k(0) }) + S.text(Q[0] - 6, Q[1] + 20, 'Q', { op: k(0) });
      s += S.compass(Q, r, -5, aT + 10, seg(t, 1, 1.5)) + S.compass(Pp, r, -5, aT + 10, seg(t, 1.5, 2));
      const X1 = P(Q[0], Q[1], r, 0), Y1 = P(Q[0], Q[1], r, aT), X2 = P(Pp[0], Pp[1], r, 0), Y2 = P(Pp[0], Pp[1], r, aT);
      const w = dist(X1, Y1);
      s += S.seg(X1, Y1, { stroke: C.purple, sw: 2, dash: '4 4', op: seg(t, 2, 2.4) * (1 - seg(t, 2.6, 3)) });
      s += S.compass(Y2, w, angOf(Y2, X2) - 15, angOf(Y2, X2) + 15, seg(t, 2.4, 3));
      s += S.dot(X2, { r: 4, op: k(2) });
      s += S.partial([Pp[0] - 220, Pp[1]], [Pp[0] + 220, Pp[1]], k(3), { stroke: C.teal, sw: 3 });
      return s;
    }
    const A = [170, 230], B = [470, 230], r = 190;
    s += S.seg(A, B) + S.dot(A) + S.dot(B) + S.text(A[0] - 16, A[1] + 4, 'A') + S.text(B[0] + 16, B[1] + 4, 'B');
    const h = Math.sqrt(r * r - 150 * 150), T1 = [320, 230 - h], T2 = [320, 230 + h];
    const a1 = angOf(A, T1), a2 = angOf(A, T2), b1 = angOf(B, T1), b2 = angOf(B, T2);
    s += S.compass(A, r, a1 - 14, a1 + 14, seg(t, 0, 0.5)) + S.compass(A, r, a2 + 14, a2 - 14, seg(t, 0.5, 1));
    s += S.compass(B, r, b1 + 14, b1 - 14, seg(t, 1, 1.5)) + S.compass(B, r, b2 - 14, b2 + 14, seg(t, 1.5, 2));
    s += S.partial(mix(T1, T2, -0.15), mix(T1, T2, 1.15), k(2), { stroke: C.teal, sw: 3 });
    s += S.g(S.right([320, 230], B, T1, 13, { stroke: C.teal }) + S.ticks(A, [320, 230], 1, { stroke: C.coral }) + S.ticks([320, 230], B, 1, { stroke: C.coral }), { op: k(2) });
    return s;
  }
};

/* ---------- scale diagrams ---------- */
VIZ.scale = {
  caps(p) {
    if (p.mode === 'clinometer') return [
      __t('A clinometer measures the angle of elevation of the top of an object.', "ආනති මානයක් වස්තුවක මුදුනේ ආරෝහණ කෝණය මනියි.", "சாய்வுமானி ஒரு பொருளின் உச்சியின் ஏற்றக்கோணத்தை அளக்கும்."),
      __t('Look at the top of the tree along the straight edge.', "සෘජු දාරය දිගේ ගසේ මුදුන දෙස බලන්න.", "நேர் விளிம்பு வழியே மரத்தின் உச்சியைப் பார்க்க."),
      __t('The plumb line hangs straight down. Read the angle it makes on the scale.', "ලම්බ නූල කෙළින්ම පහළට එල්ලේ. එය පරිමාණයේ සාදන කෝණය කියවන්න.", "தூக்குநூல் நேராகக் கீழே தொங்கும். அது அளவுகோலில் அமைக்கும் கோணத்தை வாசிக்க."),
      __t('The angle of elevation here is 35°.', "මෙහි ආරෝහණ කෝණය 35° කි.", "இங்கு ஏற்றக்கோணம் 35°.")
    ];
    if (p.mode === 'vertical') return [
      __t('A girl stands 30 m from a tree. The angle of elevation of the top is 35°. Her eye is 1.5 m above the ground.', "ගැහැනු ළමයෙක් ගසක සිට 30 m දුරින් සිටී. මුදුනේ ආරෝහණ කෝණය 35°. ඇගේ ඇස බිම සිට 1.5 m ඉහළින් ඇත.", "ஒரு சிறுமி மரத்திலிருந்து 30 m தூரத்தில் நிற்கிறாள். உச்சியின் ஏற்றக்கோணம் 35°. அவளுடைய கண் நிலத்திலிருந்து 1.5 m உயரத்தில் உள்ளது."),
      __t('Choose a scale: 1 cm represents 5 m. So 30 m becomes 6 cm.', "පරිමාණයක් තෝරන්න: 1 cm මගින් 5 m නිරූපණය වේ. එබැවින් 30 m, 6 cm වේ.", "அளவிடையைத் தெரிவுசெய்க: 1 cm, 5 m ஐக் குறிக்கும். எனவே 30 m, 6 cm ஆகும்."),
      __t('Draw the 35° angle and measure the vertical side: about 4.2 cm, which is 21 m.', "35° කෝණය ඇඳ සිරස් පාදය මනින්න: 4.2 cm පමණ, එනම් 21 m.", "35° கோணத்தை வரைந்து நிலைக்குத்துப் பக்கத்தை அளக்க: ஏறத்தாழ 4.2 cm, அதாவது 21 m."),
      __t('Height of the tree ≈ 21 + 1.5 = 22.5 m.', "ගසේ උස ≈ 21 + 1.5 = 22.5 m.", "மரத்தின் உயரம் ≈ 21 + 1.5 = 22.5 m.")
    ];
    return [
      __t('A rectangular field is 60 m long and 40 m wide.', "සෘජුකෝණාස්‍රාකාර පිට්ටනියක දිග 60 m සහ පළල 40 m.", "ஒரு செவ்வக வடிவ வயல் 60 m நீளமும் 40 m அகலமும் உடையது."),
      __t('Scale 1 : 1000 means 1 cm on paper is 1000 cm = 10 m on the ground.', "1 : 1000 පරිමාණය යනු කඩදාසියේ 1 cm බිම 1000 cm = 10 m බවයි.", "1 : 1000 என்ற அளவிடை, தாளிலுள்ள 1 cm நிலத்தில் 1000 cm = 10 m எனப் பொருள்படும்."),
      __t('So the drawing is 6 cm long and 4 cm wide.', "එබැවින් ඇඳීම 6 cm දිග සහ 4 cm පළල ය.", "எனவே படம் 6 cm நீளமும் 4 cm அகலமும் உடையது."),
      __t('Measure on the drawing and multiply by 10 to get real lengths in metres. The diagonal measures 7.2 cm → 72 m.', "ඇඳීමේ මැන 10 න් ගුණ කළ විට සැබෑ දිග මීටරවලින් ලැබේ. විකර්ණය 7.2 cm → 72 m.", "படத்தில் அளந்து 10 ஆல் பெருக்கி உண்மை நீளங்களை மீற்றரில் பெறுக. மூலைவிட்டம் 7.2 cm → 72 m.")
    ];
  },
  draw(t, p) {
    let s = '';
    const k1 = seg(t, 0, 1), k2 = seg(t, 1, 2), k3 = seg(t, 2, 3);
    if (p.mode === 'clinometer') {
      const E = [170, 300], top = [520, 80], a = angOf(E, top);
      s += S.line(40, 340, 600, 340, { stroke: C.green, sw: 3 });
      s += S.rect(510, 140, 20, 200, { fill: '#8B5E34', stroke: 'none' }) + S.circle(520, 120, 60, { fill: C.green, stroke: 'none', fop: 0.8 });
      s += S.line(120, 340, 150, 300, { sw: 3 }) + S.circle(160, 290, 14, { fill: C.paper });
      const rot = a * k1;
      s += `<g transform="translate(${E[0]},${E[1]}) rotate(${-rot})">` + S.path('M-60,0 A60,60 0 0 1 60,0 Z', { fill: C.blueL, stroke: C.blue, sw: 2 }) +
        Array.from({ length: 9 }, (_, i) => S.line(...P(0, 0, 60, i * 20 + 10 - 10), ...P(0, 0, 50, i * 20)).replace('x1', 'x1') ).join('') + '</g>';
      s += S.partial(E, top, k2, { stroke: C.coral, sw: 2, dash: '7 5' });
      s += S.line(E[0], E[1], E[0], E[1] + 70 * k3, { stroke: C.ink, sw: 2 }) + S.dot([E[0], E[1] + 70 * k3], { r: 5, op: k3 });
      s += S.angle(E, [E[0] + 100, E[1]], top, 70, { stroke: C.coral, k: k3 });
      s += S.pill(470, 370, __t('angle of elevation = 35°', "ආරෝහණ කෝණය = 35°", "ஏற்றக்கோணம் = 35°"), { size: 15, w: 240, op: k3, color: C.teal });
      return s;
    }
    if (p.mode === 'vertical') {
      const u = 50, G = [120, 330], eye = 0.3 * u, base = 6 * u, h = 4.2 * u;
      const E = [G[0], G[1] - eye], T = [G[0] + base, G[1] - eye - h];
      s += S.line(60, G[1], 600, G[1], { stroke: C.green, sw: 3 });
      s += S.line(G[0], G[1], G[0], E[1], { sw: 3 });
      s += S.seg(E, [G[0] + base, E[1]], { stroke: C.muted, dash: '6 5' });
      s += S.text(G[0] + base / 2, E[1] + 18, '6 cm (30 m)', { size: 14, op: k1 });
      s += S.partial(E, T, k2, { stroke: C.coral });
      s += S.angle(E, [G[0] + base, E[1]], T, 50, { stroke: C.coral, k: k2 });
      s += S.text(E[0] + 70, E[1] - 16, '35°', { size: 14, op: k2 });
      s += S.partial([G[0] + base, E[1]], T, k2, { stroke: C.teal, sw: 4 });
      s += S.text(T[0] + 50, (T[1] + E[1]) / 2, '4.2 cm', { size: 14, op: k2, fill: C.teal });
      s += S.line(G[0] + base, G[1], G[0] + base, E[1], { stroke: C.teal, sw: 4, op: k3 });
      s += S.pill(320, 50, __t('height ≈ 22.5 m', "උස ≈ 22.5 m", "உயரம் ≈ 22.5 m"), { size: 17, w: 200, op: k3, color: C.teal });
      return s;
    }
    const W0 = 480, H0 = 320, W1 = 240, H1 = 160;
    const W = lerp(W0, W1, k2), H = lerp(H0, H1, k2), x0 = 320 - W / 2, y0 = 200 - H / 2;
    s += S.rect(x0, y0, W, H, { fill: lerp(0, 1, k2) > 0.5 ? C.paper : C.greenL, stroke: C.ink, sw: 2.5 });
    s += S.text(320, y0 - 14, k2 < 0.5 ? '60 m' : '6 cm', { size: 16 });
    s += S.text(x0 - 12, 200, k2 < 0.5 ? '40 m' : '4 cm', { size: 16, anchor: 'end' });
    s += S.pill(320, 30, __t('scale 1 : 1000', "පරිමාණය 1 : 1000", "அளவிடை 1 : 1000"), { size: 15, w: 160, op: k1 });
    s += S.partial([x0, y0 + H], [x0 + W, y0], k3, { stroke: C.coral, dash: '7 5' });
    s += S.text(320, y0 + H + 26, __t('diagonal 7.2 cm → 72 m', "විකර්ණය 7.2 cm → 72 m", "மூலைவிட்டம் 7.2 cm → 72 m"), { size: 15, fill: C.coral, op: k3 });
    return s;
  }
};
