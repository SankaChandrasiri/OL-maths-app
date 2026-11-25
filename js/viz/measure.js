/* Measurement, number and data visualisations */

/* ---------- sector of a circle: arc length, perimeter, area ---------- */
VIZ.sector = {
  params: [
    { key: 'r', label: __t('radius r (cm)', "අරය r (cm)", "ஆரை r (cm)"), min: 3, max: 14, step: 1, value: 7 },
    { key: 'th', label: __t('angle θ (°)', "කෝණය θ (°)", "கோணம் θ (°)"), min: 30, max: 330, step: 15, value: 90 }
  ],
  caps(p) {
    const { r, th } = p, L = (th / 360) * 2 * (22 / 7) * r, A = (th / 360) * (22 / 7) * r * r;
    if (p.mode === 'perimeter') return [
      __t(`A sector with radius ${r} cm and angle ${th}°.`, `අරය ${r} cm සහ කෝණය ${th}° වූ කේන්ද්‍රික ඛණ්ඩයක්.`, `ஆரை ${r} cm உம் கோணம் ${th}° உம் உடைய ஆரைச்சிறை.`),
      __t(`Arc length = ${th}/360 × 2 × 22/7 × ${r} = ${fmt(L)} cm.`, `චාප දිග = ${th}/360 × 2 × 22/7 × ${r} = ${fmt(L)} cm.`, `வில்லின் நீளம் = ${th}/360 × 2 × 22/7 × ${r} = ${fmt(L)} cm.`),
      __t(`Add the two radii: ${r} + ${r} = ${2 * r} cm.`, `අරය දෙක එකතු කරන්න: ${r} + ${r} = ${2 * r} cm.`, `இரண்டு ஆரைகளையும் கூட்டுக: ${r} + ${r} = ${2 * r} cm.`),
      __t(`Perimeter = ${fmt(L)} + ${2 * r} = ${fmt(L + 2 * r)} cm.`, `පරිමිතිය = ${fmt(L)} + ${2 * r} = ${fmt(L + 2 * r)} cm.`, `சுற்றளவு = ${fmt(L)} + ${2 * r} = ${fmt(L + 2 * r)} cm.`)
    ];
    if (p.mode === 'area') return [
      __t(`A circle of radius ${r} cm has area πr² = 22/7 × ${r}² = ${fmt((22 / 7) * r * r)} cm².`, `අරය ${r} cm වූ වෘත්තයක වර්ගඵලය πr² = 22/7 × ${r}² = ${fmt((22 / 7) * r * r)} cm².`, `ஆரை ${r} cm ஆகவுள்ள வட்டத்தின் பரப்பளவு πr² = 22/7 × ${r}² = ${fmt((22 / 7) * r * r)} cm².`),
      __t(`The sector takes ${th}° out of 360°, so it is ${th}/360 of the circle.`, `කේන්ද්‍රික ඛණ්ඩය 360° න් ${th}° ගන්නා බැවින් එය වෘත්තයෙන් ${th}/360 කි.`, `ஆரைச்சிறை 360° இல் ${th}° ஐ எடுக்கிறது; எனவே அது வட்டத்தின் ${th}/360 ஆகும்.`),
      __t(`Sector area = ${th}/360 × ${fmt((22 / 7) * r * r)} = ${fmt(A)} cm².`, `කේන්ද්‍රික ඛණ්ඩයේ වර්ගඵලය = ${th}/360 × ${fmt((22 / 7) * r * r)} = ${fmt(A)} cm².`, `ஆரைச்சிறையின் பரப்பளவு = ${th}/360 × ${fmt((22 / 7) * r * r)} = ${fmt(A)} cm².`)
    ];
    return [
      __t(`Circumference of the whole circle = 2πr = 2 × 22/7 × ${r} = ${fmt(2 * (22 / 7) * r)} cm.`, `මුළු වෘත්තයේ පරිධිය = 2πr = 2 × 22/7 × ${r} = ${fmt(2 * (22 / 7) * r)} cm.`, `முழு வட்டத்தின் பரிதி = 2πr = 2 × 22/7 × ${r} = ${fmt(2 * (22 / 7) * r)} cm.`),
      __t(`The sector angle is ${th}°. The arc is ${th}/360 of the full circle.`, `කේන්ද්‍රික ඛණ්ඩයේ කෝණය ${th}°. චාපය සම්පූර්ණ වෘත්තයෙන් ${th}/360 කි.`, `ஆரைச்சிறைக் கோணம் ${th}°. வில் முழு வட்டத்தின் ${th}/360 ஆகும்.`),
      __t(`Arc length = ${th}/360 × ${fmt(2 * (22 / 7) * r)} = ${fmt(L)} cm.`, `චාප දිග = ${th}/360 × ${fmt(2 * (22 / 7) * r)} = ${fmt(L)} cm.`, `வில்லின் நீளம் = ${th}/360 × ${fmt(2 * (22 / 7) * r)} = ${fmt(L)} cm.`)
    ];
  },
  draw(t, p) {
    const { r, th } = p, R = 60 + r * 8, cx = 220, cy = 205;
    let s = '';
    const area = p.mode === 'area';
    const k1 = seg(t, 0, 1), k2 = seg(t, 1, 2), k3 = seg(t, 2, 3);
    s += S.circle(cx, cy, R, { stroke: C.grid, sw: 2, dash: '5 5', fill: area ? C.soft : 'none' });
    if (area) {
      s += S.circle(cx, cy, R, { fill: C.blueL, stroke: 'none', op: 1 - k1 * 0.75 });
      s += S.sector(cx, cy, R, 0, th * k1 + (k1 === 0 ? 0 : 0), { fill: C.orange, fop: 0.85 });
    } else {
      s += S.sector(cx, cy, R, 0, th, { fill: C.orangeL, fop: 0.6 });
      const arcK = p.mode === 'perimeter' ? seg(t, 0, 1) : seg(t, 0.2, 1.2);
      s += S.arc(cx, cy, R, 0, th, { stroke: C.grid, sw: 2 });
      s += S.arc(cx, cy, R, 0, th * arcK, { stroke: C.coral, sw: 6 });
      if (p.mode === 'perimeter') {
        const e = P(cx, cy, R, th);
        s += S.partial([cx, cy], [cx + R, cy], k2, { stroke: C.teal, sw: 6 });
        s += S.partial([cx, cy], e, k2, { stroke: C.teal, sw: 6 });
      }
    }
    s += S.seg([cx, cy], [cx + R, cy], { sw: 2.5 });
    s += S.seg([cx, cy], P(cx, cy, R, th), { sw: 2.5 });
    s += S.dot([cx, cy]);
    s += S.angle([cx, cy], [cx + R, cy], P(cx, cy, R, th), 26, { stroke: C.ink });
    s += S.angleLabel([cx, cy], [cx + R, cy], P(cx, cy, R, th), 46, th + '°', { size: 14 });
    s += S.text(cx + R / 2, cy + 16, 'r = ' + r, { size: 14, math: true });
    // formula panel
    const x = 500;
    const L = (th / 360) * 2 * (22 / 7) * r, A = (th / 360) * (22 / 7) * r * r;
    if (area) {
      s += mathRow(x, 120, [['/', th, '360'], '× πr²'], { anchor: 'middle', size: 24 });
      s += S.g(mathRow(x, 200, ['= ' + fmt(A) + ' cm²'], { anchor: 'middle', size: 24, fill: C.teal }), { op: k2 });
    } else if (p.mode === 'perimeter') {
      s += S.g(mathRow(x, 110, [__t('arc = ', "චාපය =", "வில் =") + fmt(L)], { anchor: 'middle', size: 22, fill: C.coral }), { op: k1 });
      s += S.g(mathRow(x, 160, ['2r = ' + 2 * r], { anchor: 'middle', size: 22, fill: C.teal }), { op: k2 });
      s += S.g(mathRow(x, 230, ['P = ' + fmt(L + 2 * r) + ' cm'], { anchor: 'middle', size: 24 }), { op: k3 });
    } else {
      s += mathRow(x, 120, [['/', th, '360'], '× 2πr'], { anchor: 'middle', size: 24 });
      s += S.g(mathRow(x, 200, ['= ' + fmt(L) + ' cm'], { anchor: 'middle', size: 24, fill: C.coral }), { op: k2 });
    }
    return s;
  }
};

/* ---------- compound shape: rectangle with a semicircle ---------- */
VIZ.compound = {
  params: [
    { key: 'w', label: __t('width (cm)', "පළල (cm)", "அகலம் (cm)"), min: 7, max: 21, step: 7, value: 14 },
    { key: 'h', label: __t('height (cm)', "උස (cm)", "உயரம் (cm)"), min: 4, max: 16, step: 2, value: 10 }
  ],
  caps(p) {
    const { w, h } = p, semi = (22 / 7) * (w / 2), sa = 0.5 * (22 / 7) * (w / 2) * (w / 2);
    if (p.mode === 'area') return [
      __t(`A window: a ${w} cm × ${h} cm rectangle with a semicircle on top.`, `ජනේලයක්: ${w} cm × ${h} cm සෘජුකෝණාස්‍රයක් මත අර්ධ වෘත්තයක්.`, `ஒரு யன்னல்: ${w} cm × ${h} cm செவ்வகமும் அதன் மேல் ஓர் அரைவட்டமும்.`),
      __t(`Rectangle area = ${w} × ${h} = ${w * h} cm².`, `සෘජුකෝණාස්‍රයේ වර්ගඵලය = ${w} × ${h} = ${w * h} cm².`, `செவ்வகத்தின் பரப்பளவு = ${w} × ${h} = ${w * h} cm².`),
      __t(`Semicircle area = ½ × 22/7 × ${w / 2}² = ${fmt(sa)} cm².`, `අර්ධ වෘත්තයේ වර්ගඵලය = ½ × 22/7 × ${w / 2}² = ${fmt(sa)} cm².`, `அரைவட்டத்தின் பரப்பளவு = ½ × 22/7 × ${w / 2}² = ${fmt(sa)} cm².`),
      __t(`Total area = ${w * h} + ${fmt(sa)} = ${fmt(w * h + sa)} cm².`, `මුළු වර්ගඵලය = ${w * h} + ${fmt(sa)} = ${fmt(w * h + sa)} cm².`, `மொத்தப் பரப்பளவு = ${w * h} + ${fmt(sa)} = ${fmt(w * h + sa)} cm².`)
    ];
    return [
      __t(`A window: a ${w} cm × ${h} cm rectangle with a semicircle on top.`, `ජනේලයක්: ${w} cm × ${h} cm සෘජුකෝණාස්‍රයක් මත අර්ධ වෘත්තයක්.`, `ஒரு யன்னல்: ${w} cm × ${h} cm செவ்வகமும் அதன் மேல் ஓர் அரைவட்டமும்.`),
      __t(`Trace the straight edges: ${h} + ${w} + ${h} = ${2 * h + w} cm. The top edge is inside, so skip it.`, `සෘජු දාර දිගේ යන්න: ${h} + ${w} + ${h} = ${2 * h + w} cm. ඉහළ දාරය ඇතුළත ඇති බැවින් එය මඟහරින්න.`, `நேர் விளிம்புகளைப் பின்தொடர்க: ${h} + ${w} + ${h} = ${2 * h + w} cm. மேல் விளிம்பு உள்ளே இருப்பதால் அதனைத் தவிர்க்க.`),
      __t(`Semicircle arc = ½ × 2 × 22/7 × ${w / 2} = ${fmt(semi)} cm.`, `අර්ධ වෘත්ත චාපය = ½ × 2 × 22/7 × ${w / 2} = ${fmt(semi)} cm.`, `அரைவட்ட வில் = ½ × 2 × 22/7 × ${w / 2} = ${fmt(semi)} cm.`),
      __t(`Perimeter = ${2 * h + w} + ${fmt(semi)} = ${fmt(2 * h + w + semi)} cm.`, `පරිමිතිය = ${2 * h + w} + ${fmt(semi)} = ${fmt(2 * h + w + semi)} cm.`, `சுற்றளவு = ${2 * h + w} + ${fmt(semi)} = ${fmt(2 * h + w + semi)} cm.`)
    ];
  },
  draw(t, p) {
    const sc = 12, W = p.w * sc, H = p.h * sc, x0 = 220 - W / 2, yb = 360, yt = yb - H, R = W / 2;
    const k1 = seg(t, 0, 1), k2 = seg(t, 1, 2), k3 = seg(t, 2, 3);
    let s = '';
    if (p.mode === 'area') {
      s += S.rect(x0, yt, W, H, { fill: C.blueL, stroke: 'none', op: k1 });
      s += S.sector(x0 + R, yt, R, 0, 180, { fill: C.orangeL, op: k2 });
      s += S.text(x0 + R, yt + H / 2, `${p.w} × ${p.h}`, { math: true, size: 18, op: k1 });
      s += S.text(x0 + R, yt - R / 2, '½πr²', { math: true, size: 18, op: k2 });
    }
    s += S.rect(x0, yt, W, H, { stroke: C.ink, sw: 2 });
    s += S.arc(x0 + R, yt, R, 0, 180, { stroke: C.ink, sw: 2 });
    s += S.line(x0, yt, x0 + W, yt, { stroke: C.muted, sw: 1.5, dash: '5 5' });
    if (p.mode !== 'area') {
      const pts = [[x0 + W, yt], [x0 + W, yb], [x0, yb], [x0, yt]];
      const L = [H, W, H], tot = 2 * H + W;
      let d = k1 * tot, path = [pts[0]];
      for (let i = 0; i < 3 && d > 0; i++) { const k = Math.min(1, d / L[i]); path.push(mix(pts[i], pts[i + 1], k)); d -= L[i]; }
      if (path.length > 1) s += S.pline(path, { stroke: C.teal, sw: 6 });
      s += S.arc(x0 + R, yt, R, 180, 180 - 180 * k2, { stroke: C.coral, sw: 6 });
    }
    s += S.text(x0 + W / 2, yb + 20, p.w + ' cm', { size: 14 });
    s += S.text(x0 + W + 30, yt + H / 2, p.h + ' cm', { size: 14 });
    const semi = (22 / 7) * (p.w / 2), sa = 0.5 * (22 / 7) * (p.w / 2) ** 2;
    const tot = p.mode === 'area' ? fmt(p.w * p.h + sa) + ' cm²' : fmt(2 * p.h + p.w + semi) + ' cm';
    s += S.pill(510, 200, (p.mode === 'area' ? 'A = ' : 'P = ') + tot, { math: true, size: 22, w: 210, op: k3, color: C.teal });
    return s;
  }
};

/* ---------- square root as the side of a square ---------- */
VIZ.sqarea = {
  params: [{ key: 'n', label: 'side', min: 2, max: 12, step: 1, value: 6 }],
  caps: p => [
    __t(`A square is made of ${p.n * p.n} unit squares. Its area is ${p.n * p.n}.`, `සමචතුරස්‍රයක් ඒකක සමචතුරස්‍ර ${p.n * p.n} කින් සෑදී ඇත. එහි වර්ගඵලය ${p.n * p.n}.`, `ஒரு சதுரம் ${p.n * p.n} அலகுச் சதுரங்களால் ஆனது. அதன் பரப்பளவு ${p.n * p.n}.`),
    __t('Count along one side to find its length.', "එහි දිග සෙවීමට එක් පැත්තක් දිගේ ගණන් කරන්න.", "அதன் நீளத்தைக் காண ஒரு பக்கத்தின் வழியே எண்ணுக."),
    __t(`The side is ${p.n}, because ${p.n} × ${p.n} = ${p.n * p.n}. So √${p.n * p.n} = ${p.n}.`, `පැත්ත ${p.n}, මන්ද ${p.n} × ${p.n} = ${p.n * p.n}. එබැවින් √${p.n * p.n} = ${p.n}.`, `பக்கம் ${p.n}, ஏனெனில் ${p.n} × ${p.n} = ${p.n * p.n}. எனவே √${p.n * p.n} = ${p.n}.`)
  ],
  draw(t, p) {
    const n = p.n, u = Math.min(26, 300 / n), x0 = 60, y0 = 60;
    const k1 = seg(t, 0, 1), k2 = seg(t, 1, 2);
    let s = '';
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
      const idx = i * n + j, k = clamp(1.4 - idx / (n * n) * 0.9);
      s += S.rect(x0 + j * u, y0 + i * u, u - 2, u - 2, { rx: 3, fill: C.blueL, stroke: C.blue, sw: 1, op: k });
    }
    for (let j = 0; j < n; j++) {
      const on = lin(k1, j / n, (j + 1) / n);
      s += S.rect(x0 + j * u, y0 + n * u + 6, u - 2, 8, { rx: 3, fill: C.orange, stroke: 'none', op: on });
    }
    s += S.text(x0 + (n * u) / 2, y0 + n * u + 32, __t('side = ', "පැත්ත =", "பக்கம் =") + Math.round(n * k1 + (k1 > 0 ? 0 : 0)), { size: 16, op: k1 > 0 ? 1 : 0 });
    s += mathRow(480, 150, [__t('Area = ', "වර්ගඵලය =", "பரப்பளவு =") + n * n], { anchor: 'middle', size: 26 });
    s += S.g(mathRow(480, 230, ['√' + n * n + ' = ' + n], { anchor: 'middle', size: 30, fill: C.teal }), { op: k2 });
    return s;
  }
};

/* ---------- estimating a square root on a number line ---------- */
VIZ.sqest = {
  params: [{ key: 'n', label: 'number', min: 2, max: 99, step: 1, value: 40 }],
  caps(p) {
    const lo = Math.floor(Math.sqrt(p.n)), hi = lo + 1;
    return [
      __t(`Find √${p.n} approximately.`, `√${p.n} ආසන්න වශයෙන් සොයන්න.`, `√${p.n} ஐ அண்ணளவாகக் காண்க.`),
      __t(`${lo}² = ${lo * lo} and ${hi}² = ${hi * hi}. ${p.n} lies between them.`, `${lo}² = ${lo * lo} සහ ${hi}² = ${hi * hi}. ${p.n} ඒවා අතර පිහිටයි.`, `${lo}² = ${lo * lo}, ${hi}² = ${hi * hi}. ${p.n} அவற்றுக்கு இடையில் உள்ளது.`),
      __t(`So √${p.n} lies between ${lo} and ${hi}. It is closer to ${p.n - lo * lo <= hi * hi - p.n ? lo : hi}.`, `එබැවින් √${p.n}, ${lo} ත් ${hi} ත් අතර පිහිටයි. එය ${p.n - lo * lo <= hi * hi - p.n ? lo : hi} ට වඩා ළඟ ය.`, `எனவே √${p.n}, ${lo} இற்கும் ${hi} இற்கும் இடையில் உள்ளது. அது ${p.n - lo * lo <= hi * hi - p.n ? lo : hi} இற்கு அருகில் உள்ளது.`),
      __t(`A calculator gives √${p.n} ≈ ${fmt(Math.sqrt(p.n), 2)}.`, `ගණක යන්ත්‍රයෙන් √${p.n} ≈ ${fmt(Math.sqrt(p.n), 2)}.`, `கணிகருவி √${p.n} ≈ ${fmt(Math.sqrt(p.n), 2)} எனத் தருகிறது.`)
    ];
  },
  draw(t, p) {
    const lo = Math.floor(Math.sqrt(p.n)), hi = lo + 1, sq = Math.sqrt(p.n);
    const k1 = seg(t, 0, 1), k2 = seg(t, 1, 2), k3 = seg(t, 2, 3);
    let s = '';
    // squares line
    const X1 = v => 60 + ((v - lo * lo) / (hi * hi - lo * lo)) * 520;
    s += S.text(320, 60, __t('squares', 'වර්ග', 'வர்க்கங்கள்'), { size: 13, fill: C.muted });
    s += S.line(50, 110, 590, 110, { sw: 2 });
    [lo * lo, hi * hi].forEach(v => { s += S.line(X1(v), 100, X1(v), 120) + S.text(X1(v), 140, String(v), { math: true, size: 18, op: k1 }); });
    s += S.dot([X1(p.n), 110], { r: 7, fill: C.coral });
    s += S.text(X1(p.n), 85, String(p.n), { math: true, size: 18, fill: C.coral });
    // roots line
    const X2 = v => 60 + (v - lo) * 520;
    s += S.text(320, 220, __t('square roots', "වර්ගමූල", "வர்க்கமூலங்கள்"), { size: 13, fill: C.muted, op: k2 });
    s += S.line(50, 270, 590, 270, { sw: 2, op: k2 });
    [lo, hi].forEach(v => { s += S.line(X2(v), 260, X2(v), 280, { op: k2 }) + S.text(X2(v), 300, String(v), { math: true, size: 20, op: k2 }); });
    for (let i = 1; i < 10; i++) s += S.line(X2(lo + i / 10), 264, X2(lo + i / 10), 276, { sw: 1, stroke: C.muted, op: k2 });
    s += S.arrow([X1(p.n), 118], [lerp(X1(p.n), X2(sq), k3), lerp(118, 262, k3)], { stroke: C.coral, op: k3 > 0 ? 1 : 0, dash: '5 4', sw: 2 });
    s += S.dot([X2(sq), 270], { r: 7, fill: C.teal, op: k3 });
    s += S.text(X2(sq), 330, '√' + p.n + ' ≈ ' + fmt(sq, 2), { math: true, size: 20, fill: C.teal, op: k3 });
    return s;
  }
};

/* ---------- fraction of a remainder (bar model) ---------- */
VIZ.fracbar = {
  caps: p => p.caps,
  draw(t, p) {
    // p.a = [n,d] first part of whole, p.b = [n,d] fraction of the remainder
    const [an, ad] = p.a, [bn, bd] = p.b, x0 = 70, W = 500, y = 90, H = 60;
    const k1 = seg(t, 0, 1), k2 = seg(t, 1, 2), k3 = seg(t, 2, 3), k4 = seg(t, 3, 4);
    let s = '';
    s += S.text(x0, 50, p.whole || 'whole', { anchor: 'start', size: 15, fill: C.muted });
    for (let i = 0; i < ad; i++) s += S.line(x0 + (W * i) / ad, y, x0 + (W * i) / ad, y + H, { stroke: C.muted, sw: 1.5, op: k1 });
    s += S.rect(x0, y, (W * an * k1) / ad, H, { fill: C.blue, stroke: 'none', fop: 0.75 });
    s += S.rect(x0, y, W, H, { sw: 2.5 });
    s += S.text(x0 + (W * an) / ad / 2, y + H / 2, p.la || `${an}/${ad}`, { size: 18, fill: C.paper, op: k1 });
    // remainder strip drops down and gets split
    const rx = x0 + (W * an) / ad, RW = W - (W * an) / ad, ry = lerp(y, y + 120, k2);
    if (k2 > 0) {
      s += S.rect(rx, ry, RW, H, { fill: C.soft, stroke: C.ink, sw: 2, op: k2 });
      for (let i = 1; i < bd; i++) s += S.line(rx + (RW * i) / bd, ry, rx + (RW * i) / bd, ry + H, { stroke: C.muted, sw: 1.5, op: k3 });
      s += S.rect(rx, ry, (RW * bn * k3) / bd, H, { fill: C.orange, stroke: 'none', fop: 0.85 });
      s += S.text(rx + RW / 2, ry + H + 22, __t('remainder = ', "ඉතිරිය =", "மீதி =") + (ad - an) + '/' + ad, { size: 15, fill: C.muted, op: k2 });
      s += S.text(rx + (RW * bn) / bd / 2, ry + H / 2, p.lb || `${bn}/${bd}`, { size: 16, op: k3 });
      s += S.rect(rx, y, (RW * bn) / bd, H, { fill: C.orange, stroke: 'none', fop: 0.85 * k4 });
    }
    if (k4 > 0) {
      const part = (bn / bd) * ((ad - an) / ad), left = 1 - an / ad - part;
      s += S.pill(320, 350, p.result, { size: 16, w: 520, color: C.teal, op: k4 });
      s += S.rect(x0 + W - W * left, y, W * left, H, { fill: C.green, stroke: 'none', fop: 0.6 * k4 });
    }
    return s;
  }
};

/* ---------- pie chart: build and read ---------- */
VIZ.pie = {
  caps(p) {
    const tot = p.data.reduce((a, d) => a + d[1], 0);
    if (p.mode === 'read') {
      const d = p.data[p.pick];
      const ang = (d[1] / tot) * 360;
      return [
        __t(`The pie chart shows ${p.what}. The total is ${tot}.`, `වට ප්‍රස්තාරය මගින් ${p.what} පෙන්වයි. මුළු එකතුව ${tot}.`, `வட்ட வரைபு ${p.what} ஐக் காட்டுகிறது. மொத்தம் ${tot}.`),
        __t(`The sector for ${d[0]} has an angle of ${fmt(ang, 1)}°.`, `${d[0]} සඳහා කේන්ද්‍රික ඛණ්ඩයේ කෝණය ${fmt(ang, 1)}°.`, `${d[0]} இற்கான ஆரைச்சிறையின் கோணம் ${fmt(ang, 1)}°.`),
        `${d[0]} = ${fmt(ang, 1)}/360 × ${tot} = ${d[1]}.`
      ];
    }
    return [
      __t(`${p.what}: total = ${tot}. A full circle is 360°.`, `${p.what}: මුළු එකතුව = ${tot}. සම්පූර්ණ වෘත්තය 360° කි.`, `${p.what}: மொத்தம் = ${tot}. முழு வட்டம் 360°.`),
      ...p.data.map(d => `${d[0]}: ${d[1]}/${tot} × 360° = ${fmt((d[1] / tot) * 360, 1)}°`),
      __t('All the angles add up to 360°.', "සියලු කෝණවල එකතුව 360° කි.", "எல்லாக் கோணங்களினதும் கூட்டுத்தொகை 360°.")
    ];
  },
  draw(t, p) {
    const tot = p.data.reduce((a, d) => a + d[1], 0), cx = 210, cy = 200, R = 150;
    const cols = [C.blue, C.orange, C.teal, C.coral, C.purple, C.green];
    let s = '', a0 = 90;
    s += S.circle(cx, cy, R, { stroke: C.grid, sw: 2, dash: '5 5' });
    p.data.forEach((d, i) => {
      const ang = (d[1] / tot) * 360;
      const k = p.mode === 'read' ? 1 : seg(t, i, i + 1);
      const hi = p.mode === 'read' && i === p.pick ? seg(t, 0, 1) : 0;
      const mid = a0 - ang / 2, off = hi * 16;
      const ox = Math.cos(rad(mid)) * off, oy = -Math.sin(rad(mid)) * off;
      if (k > 0) {
        s += S.sector(cx + ox, cy + oy, R, a0 - ang * k, a0, { fill: cols[i % 6], fop: p.mode === 'read' && i !== p.pick ? 0.35 : 0.9, stroke: C.paper, sw: 2 });
        const [lx, ly] = P(cx + ox, cy + oy, R * 0.62, mid);
        s += S.text(lx, ly, fmt(ang, 0) + '°', { size: 14, fill: C.paper, op: k });
      }
      // legend
      const ly = 80 + i * 40;
      s += S.rect(420, ly - 10, 20, 20, { rx: 5, fill: cols[i % 6], stroke: 'none' });
      s += S.text(450, ly, `${d[0]} — ${d[1]}`, { anchor: 'start', size: 15 });
      a0 -= ang;
    });
    return s;
  }
};

/* ---------- inverse proportion: rectangles with the same area ---------- */
VIZ.inverse = {
  defaults: { k: 24, unitA: 'workers', unitB: 'days' },
  caps: p => [
    __t(`A job needs ${p.k} worker-days. ${p.k} worker-days means 1 worker takes ${p.k} days.`, `වැඩකට මිනිස් දින ${p.k} ක් අවශ්‍ය ය. එනම් එක් කම්කරුවෙකුට දින ${p.k} ක් ගත වේ.`, `ஒரு வேலைக்கு ${p.k} ஆள்-நாள்கள் தேவை. ${p.k} ஆள்-நாள்கள் என்பது 1 வேலையாளுக்கு ${p.k} நாள்கள் எடுக்கும் என்பதாகும்.`),
    __t(`Double the workers and the days halve: 2 workers need ${p.k / 2} days.`, `කම්කරුවන් දෙගුණ කළ විට දින අඩක් වේ: කම්කරුවන් 2 දෙනෙකුට දින ${p.k / 2}.`, `வேலையாட்களை இருமடங்காக்கினால் நாள்கள் அரைவாசியாகும்: 2 வேலையாட்களுக்கு ${p.k / 2} நாள்கள்.`),
    __t(`With 4 workers it takes ${p.k / 4} days; with 6 workers, ${p.k / 6} days.`, `කම්කරුවන් 4 දෙනෙකුට දින ${p.k / 4}; 6 දෙනෙකුට දින ${p.k / 6}.`, `4 வேலையாட்களுடன் ${p.k / 4} நாள்கள்; 6 வேலையாட்களுடன் ${p.k / 6} நாள்கள்.`),
    __t(`workers × days = ${p.k} every time. That is an inverse proportion.`, `සැමවිටම කම්කරුවන් × දින = ${p.k}. එය ප්‍රතිලෝම සමානුපාතයකි.`, `எப்போதும் வேலையாட்கள் × நாள்கள் = ${p.k}. இதுவே நேர்மாறு விகிதசமன்.`)
  ],
  draw(t, p) {
    const k = p.k, list = [1, 2, 4, 6], u = 14;
    let s = '';
    const stage = Math.min(3, t);
    const idx = stage < 1 ? 0 : stage < 2 ? 1 : stage < 2.5 ? 2 : 3;
    const f = t < 1 ? 0 : t < 2 ? seg(t, 1, 2) : t < 3 ? seg(t, 2, 3) : 1;
    let w;
    if (t <= 1) w = 1; else if (t <= 2) w = lerp(1, 2, f); else w = lerp(2, 6, f);
    const W = w * u * 3, H = (k / w) * u * 0.9;
    const x0 = 80, yb = 360;
    s += S.rect(x0, yb - H, W, H, { fill: C.blueL, stroke: C.blue, sw: 2.5 });
    for (let i = 1; i < Math.floor(w + 1e-6); i++) s += S.line(x0 + i * u * 3, yb - H, x0 + i * u * 3, yb, { stroke: C.blue, sw: 1, op: 0.6 });
    s += S.text(x0 + W / 2, yb + 20, fmt(w, 1) + ' ' + p.unitA, { size: 14 });
    s += S.text(x0 - 10, yb - H / 2, fmt(k / w, 1) + ' ' + p.unitB, { size: 14, anchor: 'end' });
    // table
    s += S.text(470, 70, p.unitA + ' × ' + p.unitB, { size: 15, fill: C.muted });
    list.forEach((n, i) => {
      const show = i === 0 ? 1 : i === 1 ? seg(t, 1, 2) : seg(t, 2, 3);
      s += S.text(470, 110 + i * 44, `${n} × ${k / n} = ${k}`, { math: true, size: 22, op: show });
    });
    s += S.pill(470, 310, 'xy = ' + k, { math: true, size: 22, w: 160, op: seg(t, 3, 4) || (t >= 3 ? 1 : 0), color: C.teal });
    return s;
  }
};

/* ---------- tax on a price ---------- */
VIZ.tax = {
  caps: p => p.caps,
  draw(t, p) {
    const x0 = 70, W = 420, y = 150, H = 70;
    const k1 = seg(t, 0, 1), k2 = seg(t, 1, 2), k3 = seg(t, 2, 3);
    const tw = W * (p.rate / 100);
    let s = '';
    s += S.text(x0, y - 30, p.baseLabel, { anchor: 'start', size: 15, fill: C.muted });
    s += S.rect(x0, y, W, H, { fill: C.blueL, stroke: C.blue, sw: 2 });
    s += S.text(x0 + W / 2, y + H / 2, p.base, { size: 18 });
    for (let i = 1; i < 10; i++) s += S.line(x0 + (W * i) / 10, y + H, x0 + (W * i) / 10, y + H + 10 * k1, { stroke: C.muted, sw: 1.5 });
    s += S.text(x0 + W / 2, y + H + 30, __t('10% steps', "10% කොටස්", "10% படிகள்"), { size: 13, fill: C.muted, op: k1 });
    s += S.rect(x0 + W, y, tw * k2, H, { fill: C.orange, stroke: C.ink, sw: k2 > 0 ? 2 : 0 });
    s += S.text(x0 + W + tw / 2, y - 14, p.rate + '%', { size: 15, fill: C.orange, op: k2 });
    s += S.text(x0 + W + tw / 2, y + H + 30, p.taxLabel, { size: 14, op: k2 });
    if (k3 > 0) {
      s += S.path(`M${x0},${y + H + 60} v10 h${W + tw} v-10`, { stroke: C.teal, sw: 2.5, op: k3 });
      s += S.pill(x0 + (W + tw) / 2, y + H + 100, p.total, { size: 17, w: 380, color: C.teal, op: k3 });
    }
    return s;
  }
};

/* ---------- simple interest growth ---------- */
VIZ.interest = {
  params: [
    { key: 'P', label: __t('principal (Rs.)', "මූල මුදල (රු.)", "முதல் (ரூ.)"), min: 10000, max: 100000, step: 10000, value: 50000 },
    { key: 'R', label: __t('rate (% p.a.)', "පොලී අනුපාතිකය (වාර්ෂික %)", "வீதம் (ஆண்டுக்கு %)"), min: 2, max: 20, step: 1, value: 10 }
  ],
  caps: p => {
    const I = (p.P * p.R) / 100;
    return [
      __t(`Rs. ${fmt(p.P, 0)} is deposited at ${p.R}% simple interest per year.`, `රු. ${fmt(p.P, 0)} ක් වාර්ෂික ${p.R}% සුළු පොලියට තැන්පත් කරයි.`, `ரூ. ${fmt(p.P, 0)} ஆண்டுக்கு ${p.R}% தனிவட்டியில் வைப்பிலிடப்படுகிறது.`),
      __t(`Interest for one year = ${p.R}/100 × ${fmt(p.P, 0)} = Rs. ${fmt(I, 0)}.`, `එක් වසරක පොලිය = ${p.R}/100 × ${fmt(p.P, 0)} = රු. ${fmt(I, 0)}.`, `ஓர் ஆண்டுக்கான வட்டி = ${p.R}/100 × ${fmt(p.P, 0)} = ரூ. ${fmt(I, 0)}.`),
      __t(`Simple interest is the same every year, so it grows by Rs. ${fmt(I, 0)} each year.`, `සුළු පොලිය සෑම වසරකම සමාන බැවින් සෑම වසරකම රු. ${fmt(I, 0)} කින් වැඩි වේ.`, `தனிவட்டி ஒவ்வோர் ஆண்டும் ஒரே அளவு; எனவே அது ஒவ்வோர் ஆண்டும் ரூ. ${fmt(I, 0)} ஆல் அதிகரிக்கும்.`),
      __t(`After 3 years: interest = ${fmt(p.P, 0)} × ${p.R}/100 × 3 = Rs. ${fmt(3 * I, 0)}. Amount = Rs. ${fmt(p.P + 3 * I, 0)}.`, `වසර 3 කට පසු: පොලිය = ${fmt(p.P, 0)} × ${p.R}/100 × 3 = රු. ${fmt(3 * I, 0)}. මුළු මුදල = රු. ${fmt(p.P + 3 * I, 0)}.`, `3 ஆண்டுகளின் பின்: வட்டி = ${fmt(p.P, 0)} × ${p.R}/100 × 3 = ரூ. ${fmt(3 * I, 0)}. தொகை = ரூ. ${fmt(p.P + 3 * I, 0)}.`)
    ];
  },
  draw(t, p) {
    const I = (p.P * p.R) / 100, sc = 230 / (p.P * 1.6);
    let s = '';
    const yb = 340;
    for (let y = 0; y <= 3; y++) {
      const x = 90 + y * 130, show = y === 0 ? 1 : y === 1 ? seg(t, 0, 1) : seg(t, 1.5 + (y - 2) * 0.7, 2 + (y - 2) * 0.7);
      const ph = p.P * sc, ih = I * y * sc;
      s += S.rect(x, yb - ph, 80, ph, { fill: C.blueL, stroke: C.blue, sw: 2 });
      s += S.rect(x, yb - ph - ih * show, 80, ih * show, { fill: C.orange, stroke: show > 0 && y > 0 ? C.ink : 'none', sw: 1.5 });
      for (let j = 1; j < y; j++) s += S.line(x, yb - ph - I * j * sc, x + 80, yb - ph - I * j * sc, { stroke: C.ink, sw: 1, op: show });
      s += S.text(x + 40, yb + 20, y === 0 ? 'start' : 'year ' + y, { size: 13 });
      s += S.text(x + 40, yb - ph - ih - 14, __t('Rs. ', "රු.", "ரூ.") + fmt(p.P + I * y, 0), { size: 13, op: show });
    }
    s += S.text(95, 36, __t('principal', 'මුල් මුදල', 'முதல்'), { anchor: 'start', size: 13, fill: C.blue });
    s += S.text(175, 36, __t('interest', 'පොලිය', 'வட்டி'), { anchor: 'start', size: 13, fill: '#9A5B00' });
    s += S.pill(470, 40, 'I = PRT/100', { math: true, size: 18, w: 170, op: seg(t, 2, 3) });
    return s;
  }
};
