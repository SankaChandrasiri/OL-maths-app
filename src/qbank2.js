/* Question bank: Units 12–21 */

function mono(c, i, j) {
  const p = (v, k) => (k === 0 ? '' : k === 1 ? v : v + '⁰¹²³⁴⁵⁶'[k]);
  const s = p('x', i) + p('y', j);
  return (c === 1 && s ? '' : String(c)) + s;
}
const setS = a => (a.length ? `{${a.join(', ')}}` : '∅');

/* ======================= Unit 12: LCM ======================= */
QB['u12-1'] = () => T(10, () => {
  const c1 = ri(2, 12), c2 = ri(2, 12), i1 = ri(0, 3), i2 = ri(1, 3), j1 = ri(1, 3), j2 = ri(0, 3);
  const L = mono(lcm(c1, c2), Math.max(i1, i2), Math.max(j1, j2));
  return mc(`Find the LCM of ${mono(c1, i1, j1)} and ${mono(c2, i2, j2)}.`, L,
    [mono(c1 * c2, i1 + i2, j1 + j2), mono(gcd(c1, c2), Math.min(i1, i2), Math.min(j1, j2)), mono(lcm(c1, c2), Math.min(i1, i2), Math.min(j1, j2)), mono(c1 * c2, Math.max(i1, i2), Math.max(j1, j2))],
    [BI(`LCM of the numbers: LCM of ${c1} and ${c2} = ${lcm(c1, c2)}.`, `සංඛ්‍යාවල කු.පො.ගු.: ${c1} සහ ${c2} හි කු.පො.ගු. = ${lcm(c1, c2)}.`), BI(`For each letter take the highest power: x${Math.max(i1, i2) > 1 ? '⁰¹²³'[Math.max(i1, i2)] : ''} and y${Math.max(j1, j2) > 1 ? '⁰¹²³'[Math.max(j1, j2)] : ''}.`, `එක් එක් අක්ෂරයේ ඉහළම බලය ගන්න: x${Math.max(i1, i2) > 1 ? '⁰¹²³'[Math.max(i1, i2)] : ''} සහ y${Math.max(j1, j2) > 1 ? '⁰¹²³'[Math.max(j1, j2)] : ''}.`), `LCM = ${L}`]);
});
QB['u12-2'] = () => T(10, () => {
  const a = nz(-6, 6), c1 = ri(2, 9), c2 = ri(2, 9), i = ri(1, 2), j = ri(1, 3);
  const b = fac(1, a), pw = k => (k === 1 ? b : b + '⁰¹²³⁴⁵⁶'[k]), cf = c => (c === 1 ? '' : c);
  const L = `${lcm(c1, c2)}${pw(Math.max(i, j))}`;
  return mc(`Find the LCM of ${c1}${pw(i)} and ${c2}${pw(j)}.`, L, [`${c1 * c2}${pw(i + j)}`, `${cf(gcd(c1, c2))}${pw(Math.min(i, j))}`, `${lcm(c1, c2)}${pw(i + j)}`, `${c1 * c2}${pw(Math.max(i, j))}`],
    [BI(`LCM of ${c1} and ${c2} = ${lcm(c1, c2)}.`, `${c1} සහ ${c2} හි කු.පො.ගු. = ${lcm(c1, c2)}.`), BI(`Take the highest power of the bracket ${b}: power ${Math.max(i, j)}.`, `${b} වරහනේ ඉහළම බලය ගන්න: බලය ${Math.max(i, j)}.`), `LCM = ${L}`]);
});
QB['u12-3'] = () => T(10, i => {
  const a = ri(1, 9); let b; do { b = ri(1, 9); } while (b === a);
  const k = i % 4;
  if (k === 0) return mc(`Find the LCM of x² − ${a * a} and x + ${a}.`, `(x + ${a})(x − ${a})`, [`(x + ${a})²(x − ${a})`, `x + ${a}`, `(x² − ${a * a})(x + ${a})`], [BI('Factorise each expression first.', 'පළමුව එක් එක් ප්‍රකාශනය සාධකවලට වෙන් කරන්න.'), `x² − ${a * a} = (x + ${a})(x − ${a})`, BI(`x + ${a} is already one of these factors, so the LCM is (x + ${a})(x − ${a}).`, `x + ${a} දැනටමත් මෙම සාධකවලින් එකක් බැවින් කු.පො.ගු. (x + ${a})(x − ${a}).`)]);
  if (k === 1) return mc(`Find the LCM of ${poly([1, a + b, a * b])} and x + ${a}.`, `(x + ${a})(x + ${b})`, [`(x + ${a})²(x + ${b})`, `x + ${b}`, `(x + ${a})(x + ${a * b})`], [BI('Factorise the quadratic.', 'වර්ගජ ප්‍රකාශනය සාධකවලට වෙන් කරන්න.'), `${poly([1, a + b, a * b])} = (x + ${a})(x + ${b})`, BI(`It already contains x + ${a}, so the LCM is (x + ${a})(x + ${b}).`, `එහි දැනටමත් x + ${a} ඇති බැවින් කු.පො.ගු. (x + ${a})(x + ${b}).`)]);
  if (k === 2) return mc(`Find the LCM of 2x + ${2 * a} and x² − ${a * a}.`, `2(x + ${a})(x − ${a})`, [`(x + ${a})(x − ${a})`, `2(x + ${a})²(x − ${a})`, `2(x − ${a})`], [BI('Factorise both.', 'දෙකම සාධකවලට වෙන් කරන්න.'), `2x + ${2 * a} = 2(x + ${a}),  x² − ${a * a} = (x + ${a})(x − ${a})`, BI('Take every factor the highest number of times it appears: 2, (x + ' + a + ') and (x − ' + a + ').', 'සෑම සාධකයක්ම එය පෙනෙන වැඩිම වාර ගණනට ගන්න: 2, (x + ' + a + ') සහ (x − ' + a + ').', 'ஒவ்வொரு காரணியையும் அது தோன்றும் அதிகூடிய தடவைகள் எடுக்க: 2, (x + ' + a + '), (x − ' + a + ').'), `LCM = 2(x + ${a})(x − ${a})`]);
  return mc(`Find the LCM of x² − ${a * a} and ${poly([1, 2 * a, a * a])}.`, `(x + ${a})²(x − ${a})`, [`(x + ${a})(x − ${a})`, `(x + ${a})²(x − ${a})²`, `(x − ${a})²(x + ${a})`], [BI('Factorise both.', 'දෙකම සාධකවලට වෙන් කරන්න.'), `x² − ${a * a} = (x + ${a})(x − ${a}),  ${poly([1, 2 * a, a * a])} = (x + ${a})²`, BI(`(x + ${a}) appears at most twice and (x − ${a}) once.`, `(x + ${a}) උපරිම දෙවරක් ද (x − ${a}) එක් වරක් ද පෙනේ.`), `LCM = (x + ${a})²(x − ${a})`]);
});

/* ======================= Unit 13: Algebraic Fractions ======================= */
function fracX(n, d) { // n/(d x)
  const g = gcd(n, d); n /= g; d /= g;
  if (n === 0) return '0';
  return `${n < 0 ? '−' : ''}${Math.abs(n)}/${d === 1 ? 'x' : '(' + d + 'x)'}`;
}
QB['u13-1'] = () => T(10, i => {
  if (i % 3 === 2) {
    const p = ri(2, 6); let q; do { q = ri(2, 9); } while (q === p);
    const L = lcm(p, q), n = L / p - L / q, g = gcd(n, L);
    const res = n === 0 ? '0' : `${n / g === 1 ? '' : n / g === -1 ? '−' : n / g}a/${L / g}`.replace(/\/1$/, '');
    return mc(`Simplify a/${p} − a/${q}.`, res, [`0`, `a/${p * q}`, `a/${Math.abs(q - p) || 1}`, `${Math.abs(q - p)}a/${p + q}`], [BI(`Use the LCM of the denominators: LCM of ${p} and ${q} = ${L}.`, `හරවල කු.පො.ගු. භාවිත කරන්න: ${p} සහ ${q} හි කු.පො.ගු. = ${L}.`), `a/${p} = ${L / p}a/${L},  a/${q} = ${L / q}a/${L}`, `${L / p}a/${L} − ${L / q}a/${L} = ${L / p - L / q}a/${L} = ${res}`]);
  }
  let c1, c2, m1, m2;
  do { c1 = ri(1, 5); c2 = ri(1, 5); m1 = ri(2, 5); m2 = ri(2, 6); } while (m2 === m1 || gcd(c1, m1) > 1 || gcd(c2, m2) > 1);
  const plus = i % 2 === 0, L = lcm(m1, m2), n = c1 * L / m1 + (plus ? 1 : -1) * c2 * L / m2;
  return mc(`Simplify ${c1}/(${m1}x) ${plus ? '+' : '−'} ${c2}/(${m2}x).`, fracX(n, L), [fracX(c1 + (plus ? c2 : -c2), m1 + m2), fracX(c1 * m2 + (plus ? 1 : -1) * c2 * m1, m1 * m2 * 2), fracX(n, L * 2), fracX(c1 + (plus ? c2 : -c2), L)].filter(s => s !== fracX(n, L)),
    [BI(`LCM of the denominators ${m1}x and ${m2}x is ${L}x.`, `${m1}x සහ ${m2}x හරවල කු.පො.ගු. ${L}x වේ.`), `${c1}/(${m1}x) = ${c1 * L / m1}/(${L}x),  ${c2}/(${m2}x) = ${c2 * L / m2}/(${L}x)`, BI(`${plus ? 'Add' : 'Subtract'} the numerators: ${c1 * L / m1} ${plus ? '+' : '−'} ${c2 * L / m2} = ${n}.`, `ලව ${plus ? 'එකතු' : 'අඩු'} කරන්න: ${c1 * L / m1} ${plus ? '+' : '−'} ${c2 * L / m2} = ${n}.`), `= ${n}/(${L}x) = ${fracX(n, L)}`]);
});
QB['u13-2'] = () => T(10, i => {
  const plus = i % 2 === 0;
  let a, b, p, q; do { a = ri(1, 5); b = ri(1, 5); p = nz(-5, 5); q = nz(-5, 5); } while (q === p || (!plus && a === b));
  const B = plus ? b : -b;
  const den = fac(1, p) + fac(1, q);
  const fN = (c1, c0) => { const t = poly([c1, c0]); return /^−?\d*x$|^−?\d+$/.test(t) ? t : `(${t})`; };
  const num = fN(a + B, a * q + B * p);
  return mc(`Simplify ${a}/${fac(1, p)} ${plus ? '+' : '−'} ${b}/${fac(1, q)}.`, `${num}/${den}`,
    [`${a + B}/(2x${p + q ? sg(p + q) : ''})`, `${fN(a + B, a * p + B * q)}/${den}`, `${fN(a + B, a * q - B * p)}/${den}`, `${a + B}/${den}`],
    [BI(`The common denominator is ${den}.`, `පොදු හරය ${den} වේ.`), BI(`Multiply each numerator by the other bracket: ${a === 1 ? '' : a}${fac(1, q)} ${plus ? '+' : '−'} ${b === 1 ? '' : b}${fac(1, p)}.`, `එක් එක් ලවය අනෙක් වරහනෙන් ගුණ කරන්න: ${a === 1 ? '' : a}${fac(1, q)} ${plus ? '+' : '−'} ${b === 1 ? '' : b}${fac(1, p)}.`), BI(`Expand and collect: = ${num}.`, `ප්‍රසාරණය කර එකතු කරන්න: = ${num}.`), `= ${num}/${den}`]);
});

/* ======================= Unit 14: Percentages ======================= */
QB['u14-1'] = () => T(10, i => {
  const k = i % 4;
  if (k === 0) { const P = ri(2, 40) * 1000, r = pick([8, 10, 12, 15, 18]), t = P * r / 100; return mc(`An item costs Rs. ${N(P, 0)} before VAT. VAT is ${r}%. Find the price including VAT.`, 'Rs. ' + N(P + t, 0), ['Rs. ' + N(t, 0), 'Rs. ' + N(P - t, 0), 'Rs. ' + N(P + r * 10, 0)], [BI(`VAT = ${r}% of the price = ${r}/100 × ${N(P, 0)}.`, `VAT = මිලෙන් ${r}% = ${r}/100 × ${N(P, 0)}.`), `= Rs. ${N(t, 0)}`, BI(`Price with VAT = ${N(P, 0)} + ${N(t, 0)} = Rs. ${N(P + t, 0)}.`, `VAT සහිත මිල = ${N(P, 0)} + ${N(t, 0)} = රු. ${N(P + t, 0)}.`)]); }
  if (k === 1) { const V = ri(2, 30) * 100000, r = pick([10, 15, 20, 25, 40, 60]), d = V * r / 100; return mc(`An imported item is valued at Rs. ${N(V, 0)}. Customs duty is ${r}%. How much duty is paid?`, 'Rs. ' + N(d, 0), ['Rs. ' + N(V + d, 0), 'Rs. ' + N(V / r, 0), 'Rs. ' + N(d / 10, 0)], [BI(`Customs duty = ${r}% of the value.`, `රේගු බද්ද = වටිනාකමෙන් ${r}%.`), `${r}/100 × ${N(V, 0)} = Rs. ${N(d, 0)}`]); }
  if (k === 2) { const A = ri(3, 20) * 10000, r = pick([4, 5, 6, 8, 10]), y = A * r / 100; return mc(`The annual value of a house is Rs. ${N(A, 0)} and the rate is ${r}%. How much is paid each quarter?`, 'Rs. ' + N(y / 4, 0), ['Rs. ' + N(y, 0), 'Rs. ' + N(y / 12, 0), 'Rs. ' + N(y / 2, 0)], [BI(`Annual rates = ${r}% of the annual value = ${r}/100 × ${N(A, 0)} = Rs. ${N(y, 0)}.`, `වාර්ෂික වරිපනම = වාර්ෂික වටිනාකමෙන් ${r}% = ${r}/100 × ${N(A, 0)} = රු. ${N(y, 0)}.`), BI('A year has 4 quarters.', 'වසරකට කාර්තු 4 කි.'), `${N(y, 0)} ÷ 4 = Rs. ${N(y / 4, 0)}`]); }
  const P = ri(2, 30) * 1000, r = pick([10, 20, 25]), tot = P * (100 + r) / 100; return mc(`The price of an item including ${r}% VAT is Rs. ${N(tot, 0)}. Find the price before VAT.`, 'Rs. ' + N(P, 0), ['Rs. ' + N(tot * (100 - r) / 100, 0), 'Rs. ' + N(tot - r * 100, 0), 'Rs. ' + N(tot / r, 0)], [BI(`The price with VAT is ${100 + r}% of the original price.`, `VAT සහිත මිල මුල් මිලෙන් ${100 + r}% කි.`), `${100 + r}% = ${N(tot, 0)}  ⇒  1% = ${N(tot, 0)} ÷ ${100 + r} = ${N(tot / (100 + r), 2)}`, `100% = ${N(tot / (100 + r), 2)} × 100 = Rs. ${N(P, 0)}`]);
});
QB['u14-2'] = () => T(10, i => {
  const P = ri(1, 20) * 5000, R = ri(2, 18), Tm = ri(1, 6), I = P * R * Tm / 100, k = i % 4;
  if (k === 0) return mc(`Find the simple interest on Rs. ${N(P, 0)} at ${R}% per year for ${Tm} year${Tm > 1 ? 's' : ''}.`, 'Rs. ' + N(I, 0), ['Rs. ' + N(P * R / 100, 0), 'Rs. ' + N(P + I, 0), 'Rs. ' + N(P * R * Tm, 0)], [BI('Simple interest I = P × R × T ÷ 100.', 'සුළු පොලිය I = P × R × T ÷ 100.'), `I = ${N(P, 0)} × ${R} × ${Tm} ÷ 100`, `= Rs. ${N(I, 0)}`]);
  if (k === 1) return mc(`Rs. ${N(P, 0)} is invested at ${R}% simple interest for ${Tm} years. What is the total amount at the end?`, 'Rs. ' + N(P + I, 0), ['Rs. ' + N(I, 0), 'Rs. ' + N(P + P * R / 100, 0), 'Rs. ' + N(P * (1 + R / 100) ** Tm, 0)], [BI(`Interest = ${N(P, 0)} × ${R} × ${Tm} ÷ 100 = Rs. ${N(I, 0)}.`, `පොලිය = ${N(P, 0)} × ${R} × ${Tm} ÷ 100 = රු. ${N(I, 0)}.`), BI('Amount = principal + interest.', 'මුදල = මූලික මුදල + පොලිය.'), `${N(P, 0)} + ${N(I, 0)} = Rs. ${N(P + I, 0)}`]);
  if (k === 2) return mc(`Rs. ${N(P, 0)} earns Rs. ${N(I, 0)} simple interest in ${Tm} years. Find the annual rate.`, R + '%', [R * Tm + '%', N(R / 2, 1) + '%', R + 1 + '%'], [BI('From I = PRT/100, R = 100I ÷ (P × T).', 'I = PRT/100 න් R = 100I ÷ (P × T).'), `R = 100 × ${N(I, 0)} ÷ (${N(P, 0)} × ${Tm})`, `= ${R}%`]);
  return mc(`How many years does it take Rs. ${N(P, 0)} to earn Rs. ${N(I, 0)} at ${R}% simple interest?`, String(Tm), [String(Tm + 1), String(Tm * 2), String(R)], [BI('From I = PRT/100, T = 100I ÷ (P × R).', 'I = PRT/100 න් T = 100I ÷ (P × R).'), `T = 100 × ${N(I, 0)} ÷ (${N(P, 0)} × ${R})`, BI(`= ${Tm} years`, `= වසර ${Tm}`)]);
});

/* ======================= Unit 15: Equations ======================= */
QB['u15-1'] = () => T(10, i => {
  const x = nz(-9, 12), a = ri(2, 9), b = nz(-15, 15), k = i % 3;
  if (k === 0) return mc(`Solve ${a}x ${sg(b).trim()} = ${a * x + b}.`, `x = ${N(x, 0)}`, [`x = ${N(x + 1, 0)}`, `x = ${N(-x, 0)}`, `x = ${N((a * x + b + b) / a, 2)}`], [BI(`${b > 0 ? 'Subtract ' + b + ' from' : 'Add ' + (-b) + ' to'} both sides.`, `${b > 0 ? 'දෙපැත්තෙන්ම ' + b + ' අඩු' : 'දෙපැත්තටම ' + (-b) + ' එකතු'} කරන්න.`), `${a}x = ${a * x + b} ${sg(-b).trim()} = ${a * x}`, BI(`Divide both sides by ${a}: x = ${x}.`, `දෙපැත්තම ${a} න් බෙදන්න: x = ${x}.`)]);
  if (k === 1) return mc(`Solve ${a}(x ${sg(b).trim()}) = ${a * (x + b)}.`, `x = ${N(x, 0)}`, [`x = ${N(x + 2 * b, 0)}`, `x = ${N(a * x, 0)}`, `x = ${N(-x, 0)}`], [BI(`Divide both sides by ${a}.`, `දෙපැත්තම ${a} න් බෙදන්න.`), `x ${sg(b).trim()} = ${x + b}`, `x = ${x + b} ${sg(-b).trim()} = ${x}`]);
  const m = ri(2, 6), X = m * x;
  return mc(`Solve x/${m} ${sg(b).trim()} = ${x + b}.`, `x = ${N(X, 0)}`, [`x = ${N(x, 0)}`, `x = ${N(X + b, 0)}`, `x = ${N(-X, 0)}`], [BI(`${b > 0 ? 'Subtract ' + b + ' from' : 'Add ' + (-b) + ' to'} both sides.`, `${b > 0 ? 'දෙපැත්තෙන්ම ' + b + ' අඩු' : 'දෙපැත්තටම ' + (-b) + ' එකතු'} කරන්න.`), `x/${m} = ${x}`, BI(`Multiply both sides by ${m}: x = ${X}.`, `දෙපැත්තම ${m} න් ගුණ කරන්න: x = ${X}.`)]);
});
QB['u15-2'] = () => T(10, () => {
  let x, y, a1, b1, a2, b2;
  do { x = nz(-6, 8); y = nz(-6, 8); a1 = nz(-4, 5); b1 = nz(-4, 5); a2 = nz(-4, 5); b2 = nz(-4, 5); } while (a1 * b2 - a2 * b1 === 0 || x === y);
  const eq = (a, b) => `${poly([a, 0]).replace(/x$/, 'x')} ${b < 0 ? '−' : '+'} ${Math.abs(b) === 1 ? '' : Math.abs(b)}y = ${a * x + b * y}`;
  return mc(`Solve the simultaneous equations ${eq(a1, b1)} and ${eq(a2, b2)}.`, `x = ${N(x, 0)}, y = ${N(y, 0)}`, [`x = ${N(y, 0)}, y = ${N(x, 0)}`, `x = ${N(-x, 0)}, y = ${N(y, 0)}`, `x = ${N(x, 0)}, y = ${N(-y, 0)}`, `x = ${N(x + 1, 0)}, y = ${N(y - 1, 0)}`],
    [BI(`Multiply the first equation by ${a2} and the second by ${a1} so the x terms match.`, `x පද ගැළපීමට පළමු සමීකරණය ${a2} න් ද දෙවැන්න ${a1} න් ද ගුණ කරන්න.`), BI(`Subtract to remove x: ${b1 * a2 - b2 * a1}y = ${(a1 * x + b1 * y) * a2 - (a2 * x + b2 * y) * a1}, so y = ${y}.`, `x ඉවත් කිරීමට අඩු කරන්න: ${b1 * a2 - b2 * a1}y = ${(a1 * x + b1 * y) * a2 - (a2 * x + b2 * y) * a1}, එබැවින් y = ${y}.`), BI(`Substitute y = ${y} into the first equation: ${a1}x ${sg(b1 * y).trim()} = ${a1 * x + b1 * y}, so x = ${x}.`, `පළමු සමීකරණයට y = ${y} ආදේශ කරන්න: ${a1}x ${sg(b1 * y).trim()} = ${a1 * x + b1 * y}, එබැවින් x = ${x}.`), BI(`Check in the second: ${a2}(${x}) + ${b2}(${y}) = ${a2 * x + b2 * y}. ✓`, `දෙවැන්නේ පරීක්ෂා කරන්න: ${a2}(${x}) + ${b2}(${y}) = ${a2 * x + b2 * y}. ✓`)]);
});
QB['u15-3'] = () => T(10, i => {
  if (i % 4 === 3) { const k = ri(2, 12); return mc(`Solve x² = ${k * k}.`, `x = ${k} or x = −${k}`, [`x = ${k}`, `x = ${k * k / 2}`, `x = −${k}`], [BI('Take the square root of both sides. Remember the negative root too.', 'දෙපැත්තේම වර්ගමූලය ගන්න. සෘණ මූලය ද අමතක නොකරන්න.'), `x = ±√${k * k} = ±${k}`, BI(`Check: ${k}² = ${k * k} and (−${k})² = ${k * k}.`, `පරීක්ෂාව: ${k}² = ${k * k} සහ (−${k})² = ${k * k}.`)]); }
  let p, q; do { p = nz(-9, 9); q = nz(-9, 9); } while (p === q || p + q === 0);
  const ex = poly([1, -(p + q), p * q]);
  const r = (u, v) => `x = ${N(u, 0)} or x = ${N(v, 0)}`;
  return mc(`Solve ${ex} = 0.`, r(Math.min(p, q), Math.max(p, q)), [r(Math.min(-p, -q), Math.max(-p, -q)), r(Math.min(p, -q), Math.max(p, -q)), `x = ${N(p * q, 0)}`],
    [BI(`Find two numbers with product ${p * q} and sum ${-(p + q)}: ${-p} and ${-q}.`, `ගුණිතය ${p * q} ද එකතුව ${-(p + q)} ද වන සංඛ්‍යා දෙක: ${-p} සහ ${-q}.`), `${ex} = ${fac(1, -p)}${fac(1, -q)} = 0`, BI(`One factor must be 0: x = ${p} or x = ${q}.`, `එක් සාධකයක් 0 විය යුතු ය: x = ${p} හෝ x = ${q}.`)]);
});

/* ======================= Unit 16–17: Parallelograms ======================= */
QB['u16-1'] = () => T(10, i => {
  const a = ri(40, 140), k = i % 4;
  if (k === 0) return mc(`In parallelogram ABCD, ∠A = ${a}°. Find ∠B.`, 180 - a + '°', [a + '°', 360 - a + '°', 90 - a / 2 + '°'], [BI('In a parallelogram, adjacent angles (co-interior angles between parallel sides) add up to 180°.', 'සමාන්තරාස්‍රයක යාබද කෝණවල (සමාන්තර පාද අතර මිත්‍ර කෝණ) එකතුව 180° වේ.'), `∠B = 180° − ${a}° = ${180 - a}°`], DG.F({ A: [120, 320], B: [420, 320], C: [530, 110], D: [230, 110] }, [['poly', 'ABCD'], ['ang', 'DAB', a + '°'], ['ang', 'ABC', '?', { fill: C.blueL, stroke: C.blue }], ['par', 'AB'], ['par', 'DC'], ['lab', 'ABCD']], [325, 215]));
  if (k === 1) return mc(`In parallelogram ABCD, ∠A = ${a}°. Find ∠C.`, a + '°', [180 - a + '°', 2 * a + '°', 360 - a + '°'], [BI('Opposite angles of a parallelogram are equal.', 'සමාන්තරාස්‍රයක සම්මුඛ කෝණ සමාන වේ.'), `∠C = ∠A = ${a}°`], DG.F({ A: [120, 320], B: [420, 320], C: [530, 110], D: [230, 110] }, [['poly', 'ABCD'], ['ang', 'DAB', a + '°'], ['ang', 'BCD', '?', { fill: C.blueL, stroke: C.blue }], ['lab', 'ABCD']], [325, 215]));
  if (k === 2) { const p = ri(4, 15), q = ri(4, 15); return mc(`Parallelogram PQRS has PQ = ${p} cm and QR = ${q} cm. Find its perimeter.`, 2 * (p + q) + ' cm', [p + q + ' cm', p * q + ' cm', 4 * p + ' cm'], [BI('Opposite sides of a parallelogram are equal: RS = PQ and SP = QR.', 'සමාන්තරාස්‍රයක සම්මුඛ පාද සමාන ය: RS = PQ සහ SP = QR.'), `2 × ${p} + 2 × ${q} = 2(${p} + ${q}) = ${2 * (p + q)} cm`]); }
  const x = ri(10, 30), d = ri(5, 40); return mc(`In a parallelogram, two opposite angles are (2x + ${d})° and (3x − ${x - d})°. Find x.`, String(x), [String(x + 5), String(2 * x), String(d)], [BI('Opposite angles of a parallelogram are equal.', 'සමාන්තරාස්‍රයක සම්මුඛ කෝණ සමාන වේ.'), `2x + ${d} = 3x − ${x - d}`, `${d} + ${x - d} = 3x − 2x  ⇒  x = ${x}`]);
});
QB['u16-2'] = () => T(10, i => {
  if (i % 2) { const d = 2 * ri(3, 15); return mc(`The diagonals of parallelogram ABCD meet at O. AC = ${d} cm. Find AO.`, d / 2 + ' cm', [d + ' cm', d * 2 + ' cm', d / 4 + ' cm'], [BI('The diagonals of a parallelogram bisect each other, so O is the mid-point of AC.', 'සමාන්තරාස්‍රයක විකර්ණ එකිනෙක සමච්ඡේදනය කරන බැවින් O යනු AC හි මධ්‍ය ලක්ෂ්‍යයයි.'), `AO = ${d} ÷ 2 = ${d / 2} cm`], DG.F({ A: [120, 320], B: [420, 320], C: [530, 110], D: [230, 110], O: [325, 215] }, [['poly', 'ABCD'], ['seg', 'AC', { stroke: C.coral }], ['seg', 'BD', { stroke: C.blue }], ['tick', 'AO', 1], ['tick', 'OC', 1], ['tick', 'BO', 2], ['tick', 'OD', 2], ['lab', 'ABCD'], ['lab', 'O', 'O', { at: [0, -22] }]], [325, 215])); }
  const x = ri(2, 9), k = ri(1, 9); return mc(`Diagonals of a parallelogram meet at O. AO = (2x + ${k}) cm and OC = (x + ${x + k}) cm. Find AC.`, 2 * (2 * x + k) + ' cm', [2 * x + k + ' cm', String(x) + ' cm', 4 * x + ' cm'], [BI('The diagonals bisect each other, so AO = OC.', 'විකර්ණ එකිනෙක සමච්ඡේදනය කරන බැවින් AO = OC.'), `2x + ${k} = x + ${x + k}  ⇒  x = ${x}`, BI(`AO = 2(${x}) + ${k} = ${2 * x + k} cm, so AC = 2 × ${2 * x + k} = ${2 * (2 * x + k)} cm.`, `AO = 2(${x}) + ${k} = ${2 * x + k} cm; එබැවින් AC = 2 × ${2 * x + k} = ${2 * (2 * x + k)} cm.`)]);
});
QB['u17-1'] = () => [
  ...T(6, i => {
    const a = ri(50, 130), isP = i % 2 === 0, b = isP ? 180 - a : 180 - a + ri(5, 20), c = isP ? a : a - (b - (180 - a)), d = 360 - a - b - c;
    return mc(`The angles of quadrilateral ABCD, in order, are ${a}°, ${b}°, ${c}° and ${d}°. Is it a parallelogram?`, isP ? 'Yes' : 'No', isP ? ['No', 'Only if it is a rectangle', 'Cannot tell'] : ['Yes', 'Only if it is a rectangle', 'Cannot tell'],
      [BI('A quadrilateral is a parallelogram if both pairs of opposite angles are equal.', 'සම්මුඛ කෝණ යුගල දෙකම සමාන නම් චතුරස්‍රය සමාන්තරාස්‍රයකි.'), BI(`Opposite angles: ∠A = ${a}° and ∠C = ${c}°; ∠B = ${b}° and ∠D = ${d}°.`, `සම්මුඛ කෝණ: ∠A = ${a}° සහ ∠C = ${c}°; ∠B = ${b}° සහ ∠D = ${d}°.`), isP ? BI('Both pairs are equal, so it is a parallelogram.', 'යුගල දෙකම සමාන බැවින් එය සමාන්තරාස්‍රයකි.') : BI('They are not both equal, so it is not a parallelogram.', 'ඒවා දෙකම සමාන නොවන බැවින් එය සමාන්තරාස්‍රයක් නොවේ.')]);
  }),
  mc('Which condition proves that a quadrilateral is a parallelogram?', 'Both pairs of opposite sides are equal', ['One pair of adjacent sides is equal', 'One angle is 90°', 'The diagonals are equal'], [BI('If both pairs of opposite sides of a quadrilateral are equal, it is a parallelogram.', 'චතුරස්‍රයක සම්මුඛ පාද යුගල දෙකම සමාන නම් එය සමාන්තරාස්‍රයකි.'), BI('Equal adjacent sides or equal diagonals alone are not enough.', 'යාබද පාද සමාන වීම හෝ විකර්ණ සමාන වීම පමණක් ප්‍රමාණවත් නොවේ.')]),
  mc('A quadrilateral has opposite sides 7 cm and 7 cm, and 5 cm and 5 cm. It is', 'a parallelogram', ['a trapezium only', 'a kite', 'not a quadrilateral'], [BI('Opposite sides 7 = 7 and 5 = 5: both pairs of opposite sides are equal.', 'සම්මුඛ පාද 7 = 7 සහ 5 = 5: සම්මුඛ පාද යුගල දෙකම සමාන ය.'), BI('So it is a parallelogram.', 'එබැවින් එය සමාන්තරාස්‍රයකි.')]),
  mc('Which of these is NOT always a parallelogram?', 'A kite', ['A rectangle', 'A rhombus', 'A square'], [BI('A rectangle, a square and a rhombus all have both pairs of opposite sides equal.', 'ඍජුකෝණාස්‍රයක, සමචතුරස්‍රයක සහ රොම්බසයක සම්මුඛ පාද යුගල දෙකම සමාන ය.'), BI('A kite has pairs of equal adjacent sides, not opposite sides, so it is not always a parallelogram.', 'සරුංගල හැඩයකට ඇත්තේ සමාන යාබද පාද යුගල මිස සම්මුඛ පාද නොවේ; එබැවින් එය සැමවිටම සමාන්තරාස්‍රයක් නොවේ.')]),
  mc('Opposite angles of a quadrilateral are 75° and 75°, and 105° and 105°. What can you conclude?', 'It is a parallelogram', ['It is a rectangle', 'It is a kite', 'Nothing'], [BI('Both pairs of opposite angles are equal (75° = 75° and 105° = 105°).', 'සම්මුඛ කෝණ යුගල දෙකම සමාන ය (75° = 75° සහ 105° = 105°).'), BI('So the quadrilateral is a parallelogram.', 'එබැවින් චතුරස්‍රය සමාන්තරාස්‍රයකි.')])
];
QB['u17-2'] = () => [
  ...T(4, i => { const a = ri(3, 9), b = ri(3, 9), yes = i % 2 === 0, c = yes ? a : a + ri(1, 3);
    return mc(`The diagonals of PQRS meet at O. PO = ${a} cm, OR = ${c} cm, QO = ${b} cm and OS = ${b} cm. Is PQRS a parallelogram?`, yes ? 'Yes' : 'No', yes ? ['No', 'Only if it is a square', 'Cannot tell'] : ['Yes', 'Only if it is a square', 'Cannot tell'],
      [BI('A quadrilateral is a parallelogram if its diagonals bisect each other.', 'විකර්ණ එකිනෙක සමච්ඡේදනය කරයි නම් චතුරස්‍රය සමාන්තරාස්‍රයකි.'), BI(`QO = OS = ${b} cm, so QS is bisected. PO = ${a} cm and OR = ${c} cm.`, `QO = OS = ${b} cm; එබැවින් QS සමච්ඡේදනය වේ. PO = ${a} cm සහ OR = ${c} cm.`), yes ? BI('PO = OR, so PR is bisected too: it is a parallelogram.', 'PO = OR බැවින් PR ද සමච්ඡේදනය වේ: එය සමාන්තරාස්‍රයකි.') : BI('PO ≠ OR, so PR is not bisected: it is not a parallelogram.', 'PO ≠ OR බැවින් PR සමච්ඡේදනය නොවේ: එය සමාන්තරාස්‍රයක් නොවේ.')]); }),
  mc('In ABCD, AB ∥ DC and AB = DC. What can you conclude?', 'ABCD is a parallelogram', ['ABCD is a trapezium only', 'ABCD is a rhombus', 'Nothing'], [BI('One pair of opposite sides (AB and DC) is both equal and parallel.', 'එක් සම්මුඛ පාද යුගලයක් (AB සහ DC) සමාන හා සමාන්තර ය.'), BI('That is enough to prove ABCD is a parallelogram.', 'ABCD සමාන්තරාස්‍රයක් බව සාධනයට එය ප්‍රමාණවත් ය.')]),
  mc('In ABCD, AB ∥ DC but AB ≠ DC. ABCD is a', 'trapezium', ['parallelogram', 'rhombus', 'rectangle'], [BI('Only one pair of sides is parallel, and those sides are not equal.', 'සමාන්තර වන්නේ එක් පාද යුගලයක් පමණක් වන අතර ඒවා සමාන නොවේ.'), BI('A quadrilateral with exactly one pair of parallel sides is a trapezium.', 'හරියටම එක් සමාන්තර පාද යුගලයක් ඇති චතුරස්‍රය ත්‍රපීසියමකි.')]),
  mc('The diagonals of a quadrilateral bisect each other. It must be a', 'parallelogram', ['kite', 'trapezium', 'square'], [BI('If the diagonals of a quadrilateral bisect each other, the quadrilateral is a parallelogram.', 'චතුරස්‍රයක විකර්ණ එකිනෙක සමච්ඡේදනය කරයි නම් එම චතුරස්‍රය සමාන්තරාස්‍රයකි.')]),
  mc('Which is enough to prove ABCD is a parallelogram?', 'AB = DC and AB ∥ DC', ['AB = BC', 'AC = BD', '∠A = 90°'], [BI('One pair of opposite sides that are both equal and parallel proves a parallelogram.', 'සමාන හා සමාන්තර වන එක් සම්මුඛ පාද යුගලයකින් සමාන්තරාස්‍රයක් සාධනය වේ.'), BI('AB = DC and AB ∥ DC is exactly that.', 'AB = DC සහ AB ∥ DC යනු හරියටම එයයි.')]),
  (() => { const x = ri(2, 8); return mc(`In ABCD, AB ∥ DC, AB = (3x − 1) cm and DC = (2x + ${x - 1}) cm. For which x is ABCD a parallelogram?`, String(x), [String(x + 1), String(x - 1 || 9), String(2 * x)], [BI('AB ∥ DC already. If also AB = DC, then ABCD is a parallelogram.', 'දැනටමත් AB ∥ DC. තව ද AB = DC නම් ABCD සමාන්තරාස්‍රයකි.'), `3x − 1 = 2x + ${x - 1}`, `3x − 2x = ${x - 1} + 1  ⇒  x = ${x}`]); })(),
  mc('A quadrilateral has one pair of opposite sides equal and the other pair parallel. Is it always a parallelogram?', 'No', ['Yes', 'Only if it has a right angle', 'Only if the diagonals bisect each other'], [BI('An isosceles trapezium has one pair of opposite sides equal (the slanting sides) and the other pair parallel.', 'සමද්විපාද ත්‍රපීසියමක එක් සම්මුඛ පාද යුගලයක් (ආනත පාද) සමාන වන අතර අනෙක් යුගලය සමාන්තර වේ.'), BI('But it is not a parallelogram, so the answer is no.', 'නමුත් එය සමාන්තරාස්‍රයක් නොවේ; එබැවින් පිළිතුර නැත.')])
];

/* ======================= Unit 18: Sets ======================= */
QB['u18-1'] = () => T(10, i => {
  const k = i % 5;
  if (k === 0) { const a = ri(1, 6), b = a + ri(5, 9); const L = []; for (let x = a + 1; x < b; x++) if (x % 2 === 0) L.push(x);
    return mc(`List the set {x : x is an even number, ${a} < x < ${b}}.`, setS(L), [setS([...L, b % 2 === 0 ? b : b + 1]), setS(L.map(v => v - 1)), setS(L.slice(1))], [BI(`Go through the whole numbers between ${a} and ${b} (not including them) and keep the even ones.`, `${a} සහ ${b} අතර (ඒවා ඇතුළත් නොකර) පූර්ණ සංඛ්‍යා බලා ඉරට්ටේ ඒවා තබා ගන්න.`), setS(L)]); }
  if (k === 1) { const m = ri(3, 7), n = m * ri(3, 5); const L = []; for (let x = m; x < n; x += m) L.push(x);
    return mc(`List {x : x is a multiple of ${m}, x < ${n}}.`, setS(L), [setS([...L, n]), setS(L.slice(1)), setS(L.map(v => v + 1))], [BI(`Count in ${m}s and stop before reaching ${n}.`, `${m} බැගින් ගණන් කර ${n} ට ළඟා වීමට පෙර නවතින්න.`), setS(L)]); }
  if (k === 2) { const n = pick([12, 18, 20, 24, 30, 36]); const L = []; for (let x = 1; x <= n; x++) if (n % x === 0) L.push(x);
    return mc(`How many elements are in {x : x is a factor of ${n}}?`, String(L.length), [String(L.length - 1), String(L.length + 1), String(n / 2)], [BI(`List the factors of ${n} in pairs that multiply to ${n}.`, `ගුණිතය ${n} වන යුගල ලෙස ${n} හි සාධක ලියන්න.`), setS(L), BI(`Count them: ${L.length} elements.`, `ගණන් කරන්න: අවයව ${L.length}.`)]); }
  if (k === 3) { const n = pick([20, 30, 50, 70]); const L = []; for (let x = 1; x * x < n; x++) L.push(x * x);
    return mc(`List {x : x is a perfect square, x < ${n}}.`, setS(L), [setS(L.slice(1)), setS([...L, (L.length + 1) ** 2]), setS(L.map((v, j) => j + 1))], [BI(`Square the numbers 1, 2, 3, … and stop before reaching ${n}.`, `1, 2, 3, … වර්ග කර ${n} ට ළඟා වීමට පෙර නවතින්න.`), setS(L)]); }
  const n = pick([15, 20, 25, 30]); const L = []; for (let x = 2; x < n; x++) { let p = true; for (let d = 2; d * d <= x; d++) if (x % d === 0) p = false; if (p) L.push(x); }
  return mc(`Find n(A) where A = {x : x is a prime number, x < ${n}}.`, String(L.length), [String(L.length + 1), String(L.length - 1), String(Math.floor(n / 2))], [BI(`List the primes less than ${n} (numbers with exactly two factors; 1 is not prime).`, `${n} ට අඩු ප්‍රථමක සංඛ්‍යා ලියන්න (හරියටම සාධක දෙකක් ඇති සංඛ්‍යා; 1 ප්‍රථමක නොවේ).`), `A = ${setS(L)}`, BI(`n(A) = ${L.length}.`, `n(A) = ${L.length}.`)]);
});
QB['u18-2'] = () => T(10, i => {
  const E = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
  const A = shuffle(E.slice()).slice(0, ri(3, 6)).sort((x, y) => x - y), B = shuffle(E.slice()).slice(0, ri(3, 6)).sort((x, y) => x - y);
  const I = A.filter(x => B.includes(x)), Un = E.filter(x => A.includes(x) || B.includes(x)), Ac = E.filter(x => !A.includes(x)), AmB = A.filter(x => !B.includes(x)), BmA = B.filter(x => !A.includes(x));
  const intro = `ε = {1, 2, …, 10}, A = ${setS(A)}, B = ${setS(B)}.`;
  const k = i % 4;
  if (k === 0) return mc(`${intro} Find A ∩ B.`, setS(I), [setS(Un), setS(AmB), setS(BmA)], [BI('A ∩ B contains the elements that are in both A and B.', 'A ∩ B හි ඇත්තේ A සහ B දෙකෙහිම ඇති අවයවයි.'), BI(`Check each element of A: which are also in B? → ${setS(I)}.`, `A හි එක් එක් අවයවය පරීක්ෂා කරන්න: B හි ද ඇත්තේ කුමන ඒවා ද? → ${setS(I)}.`)], DG.venn2({ counts: { a: setS(A.filter(x => !B.includes(x))).replace(/[{}]/g, ''), ab: setS(I).replace(/[{}]/g, ''), b: setS(B.filter(x => !A.includes(x))).replace(/[{}]/g, '') } }));
  if (k === 1) return mc(`${intro} Find A ∪ B.`, setS(Un), [setS(I), setS(A), setS(B)], [BI('A ∪ B contains every element that is in A or in B (or both), written once.', 'A ∪ B හි A හෝ B (හෝ දෙකෙහිම) ඇති සෑම අවයවයක්ම එක් වරක් ලියනු ලැබේ.'), BI(`Combine the lists without repeating: ${setS(Un)}.`, `නැවත නොලියා ලැයිස්තු ඒකාබද්ධ කරන්න: ${setS(Un)}.`)], DG.venn2({ counts: { a: setS(A.filter(x => !B.includes(x))).replace(/[{}]/g, ''), ab: setS(I).replace(/[{}]/g, ''), b: setS(B.filter(x => !A.includes(x))).replace(/[{}]/g, '') } }));
  if (k === 2) return mc(`${intro} Find A′.`, setS(Ac), [setS(A), setS(B), setS(E.filter(x => !B.includes(x)))], [BI('A′ (the complement of A) contains the elements of ε that are not in A.', 'A′ (A හි අනුපූරකය) හි ε හි ඇති නමුත් A හි නැති අවයව ඇත.'), BI(`Remove ${setS(A)} from {1, 2, …, 10}: ${setS(Ac)}.`, `{1, 2, …, 10} න් ${setS(A)} ඉවත් කරන්න: ${setS(Ac)}.`)]);
  return mc(`${intro} Find A ∩ B′.`, setS(AmB), [setS(BmA), setS(I), setS(Ac)], [BI('A ∩ B′ means elements in A and not in B.', 'A ∩ B′ යනු A හි ඇති සහ B හි නැති අවයවයි.'), BI(`From A = ${setS(A)}, remove anything that is also in B: ${setS(AmB)}.`, `A = ${setS(A)} න් B හි ද ඇති ඒවා ඉවත් කරන්න: ${setS(AmB)}.`)], DG.venn2({ counts: { a: setS(AmB).replace(/[{}]/g, ''), ab: setS(I).replace(/[{}]/g, ''), b: setS(BmA).replace(/[{}]/g, '') } }));
});
QB['u18-3'] = () => T(10, i => {
  const nI = ri(2, 10), nA = nI + ri(3, 15), nB = nI + ri(3, 15), nU = nA + nB - nI, k = i % 3;
  if (k === 0) return mc(`n(A) = ${nA}, n(B) = ${nB} and n(A ∩ B) = ${nI}. Find n(A ∪ B).`, String(nU), [String(nA + nB), String(nA + nB + nI), String(nU - nI)], [BI('Adding n(A) and n(B) counts the elements of A ∩ B twice, so subtract them once.', 'n(A) සහ n(B) එකතු කිරීමේදී A ∩ B හි අවයව දෙවරක් ගණන් වේ; එබැවින් ඒවා එක් වරක් අඩු කරන්න.'), 'n(A ∪ B) = n(A) + n(B) − n(A ∩ B)', `= ${nA} + ${nB} − ${nI} = ${nU}`], DG.venn2({ counts: { a: nA - nI, ab: nI, b: nB - nI } }));
  if (k === 1) return mc(`n(A) = ${nA}, n(B) = ${nB} and n(A ∪ B) = ${nU}. Find n(A ∩ B).`, String(nI), [String(nA + nB), String(nU - nA), String(nI + 1)], [BI('Use n(A ∪ B) = n(A) + n(B) − n(A ∩ B) and rearrange.', 'n(A ∪ B) = n(A) + n(B) − n(A ∩ B) භාවිත කර ප්‍රතිසංවිධානය කරන්න.'), 'n(A ∩ B) = n(A) + n(B) − n(A ∪ B)', `= ${nA} + ${nB} − ${nU} = ${nI}`]);
  return mc(`In a class, ${nA} play cricket, ${nB} play volleyball and ${nI} play both. How many play only cricket?`, String(nA - nI), [String(nA), String(nB - nI), String(nU)], [BI(`${nA} play cricket, and ${nI} of them also play volleyball.`, `${nA} දෙනෙක් ක්‍රිකට් ක්‍රීඩා කරන අතර ඔවුන්ගෙන් ${nI} දෙනෙක් වොලිබෝල් ද ක්‍රීඩා කරයි.`), BI(`Only cricket = ${nA} − ${nI} = ${nA - nI}.`, `ක්‍රිකට් පමණක් = ${nA} − ${nI} = ${nA - nI}.`)], DG.venn2({ A: BI('Cricket', 'ක්‍රිකට්'), B: BI('Volleyball', 'වොලිබෝල්'), counts: { a: '?', ab: nI, b: nB - nI } }));
});

/* ======================= Unit 19: Logarithms I ======================= */
const subN = n => String(n).split('').map(d => '₀₁₂₃₄₅₆₇₈₉'[+d]).join('');
QB['u19-1'] = () => T(10, i => {
  const a = pick([2, 3, 4, 5, 10]), n = ri(0, a === 10 ? 4 : a === 2 ? 6 : 3), b = Math.pow(a, n), k = i % 3, L = 'log' + subN(a);
  if (k === 0) return mc(`Find ${L} ${N(b, 0)}.`, String(n), [String(n + 1), String(b / a), String(a * n)], [BI(`${L} ${N(b, 0)} asks: ${a} to what power gives ${N(b, 0)}?`, `${L} ${N(b, 0)} යනු: ${a} හි කුමන බලයෙන් ${N(b, 0)} ලැබේ ද?`), `${a}${'⁰¹²³⁴⁵⁶'[n]} = ${N(b, 0)}`, BI(`So the logarithm is ${n}.`, `එබැවින් ලඝුගණකය ${n} වේ.`)]);
  if (k === 1) return mc(`Write ${a}${'⁰¹²³⁴⁵⁶'[n]} = ${N(b, 0)} in logarithm form.`, `${L} ${N(b, 0)} = ${n}`, [`${L} ${n} = ${N(b, 0)}`, `log${subN(n)} ${a} = ${N(b, 0)}`, `log${subN(b)} ${a} = ${n}`], [BI('aⁿ = b is the same as logₐ b = n (the base stays the base, the power becomes the answer).', 'aⁿ = b යනු logₐ b = n ට සමාන ය (පාදය පාදයම වන අතර බලය පිළිතුර වේ).'), `${a}${'⁰¹²³⁴⁵⁶'[n]} = ${N(b, 0)}  ⇔  ${L} ${N(b, 0)} = ${n}`]);
  return mc(`If ${L} x = ${n}, find x.`, N(b, 0), [String(a * n), String(n ** a), String(a + n)], [BI('Change to index form: logₐ x = n means x = aⁿ.', 'දර්ශක ආකාරයට හරවන්න: logₐ x = n යනු x = aⁿ.'), `x = ${a}${'⁰¹²³⁴⁵⁶'[n]} = ${N(b, 0)}`]);
});
QB['u19-2'] = () => T(10, i => {
  const k = i % 5;
  if (k === 0) { const p = pick([[2, 5], [4, 25], [20, 5], [50, 2], [25, 40], [8, 125]]); return mc(`Simplify lg ${p[0]} + lg ${p[1]}.`, String(Math.log10(p[0] * p[1])), [`lg ${p[0] + p[1]}`, String(p[0] * p[1]), '1'].filter(x => x !== String(Math.log10(p[0] * p[1]))), [BI('Use lg m + lg n = lg mn.', 'lg m + lg n = lg mn භාවිත කරන්න.'), `lg ${p[0]} + lg ${p[1]} = lg (${p[0]} × ${p[1]}) = lg ${p[0] * p[1]}`, BI(`${p[0] * p[1]} = 10^${Math.log10(p[0] * p[1])}, so the answer is ${Math.log10(p[0] * p[1])}.`, `${p[0] * p[1]} = 10^${Math.log10(p[0] * p[1])}, එබැවින් පිළිතුර ${Math.log10(p[0] * p[1])}.`)]); }
  if (k === 1) { const p = pick([[200, 2], [500, 5], [3000, 3], [70, 7], [800, 8]]); return mc(`Simplify lg ${p[0]} − lg ${p[1]}.`, String(Math.log10(p[0] / p[1])), [`lg ${p[0] - p[1]}`, String(p[0] / p[1]), String(Math.log10(p[0] / p[1]) + 1)], [BI('Use lg m − lg n = lg (m ÷ n).', 'lg m − lg n = lg (m ÷ n) භාවිත කරන්න.'), `lg (${p[0]} ÷ ${p[1]}) = lg ${p[0] / p[1]}`, BI(`${p[0] / p[1]} = 10^${Math.log10(p[0] / p[1])}, so the answer is ${Math.log10(p[0] / p[1])}.`, `${p[0] / p[1]} = 10^${Math.log10(p[0] / p[1])}, එබැවින් පිළිතුර ${Math.log10(p[0] / p[1])}.`)]); }
  if (k === 2) { const a = pick([2, 3, 5]), m = ri(2, 4), n = ri(1, 3); return mc(`Find log${subN(a)} ${a ** m} + log${subN(a)} ${a ** n}.`, String(m + n), [String(m * n), String(a ** (m + n)), String(m + n + 1)], [BI(`log${subN(a)} ${a ** m} = ${m} because ${a}^${m} = ${a ** m}.`, `log${subN(a)} ${a ** m} = ${m}, මන්ද ${a}^${m} = ${a ** m}.`), BI(`log${subN(a)} ${a ** n} = ${n} because ${a}^${n} = ${a ** n}.`, `log${subN(a)} ${a ** n} = ${n}, මන්ද ${a}^${n} = ${a ** n}.`), `${m} + ${n} = ${m + n}`]); }
  if (k === 3) { const n = ri(2, 5); return mc(`Write lg x${'⁰¹²³⁴⁵'[n]} in terms of lg x.`, `${n} lg x`, [`lg ${n}x`, `(lg x)${'⁰¹²³⁴⁵'[n]}`, `lg x + ${n}`], [BI('The power comes to the front: log mⁿ = n log m.', 'බලය ඉදිරියට පැමිණේ: log mⁿ = n log m.'), `lg x${'⁰¹²³⁴⁵'[n]} = ${n} lg x`]); }
  return mc('Which is correct?', 'log(mn) = log m + log n', ['log(m + n) = log m + log n', 'log(mn) = log m × log n', 'log(m/n) = log m / log n'], [BI('The logarithm of a product is the sum of the logarithms: log(mn) = log m + log n.', 'ගුණිතයක ලඝුගණකය ලඝුගණකවල එකතුවයි: log(mn) = log m + log n.'), BI('log(m + n) cannot be split, and log m × log n is not a law.', 'log(m + n) වෙන් කළ නොහැකි අතර log m × log n නීතියක් නොවේ.')]);
});

/* ======================= Unit 20: Logarithms II ======================= */
const lg4 = x => (Math.round(Math.log10(x) * 10000) / 10000).toFixed(4);
const mant = x => lg4(x).split('.')[1];
QB['u20-1'] = () => T(10, i => {
  const x = ri(100, 999) / 100, k = i % 3;
  if (k === 0) return mc(`What is the characteristic of lg ${x.toFixed(2)}?`, '0', ['1', '−1', String(Math.floor(x))], [BI('Write the number in scientific notation.', 'සංඛ්‍යාව විද්‍යාත්මක අංකනයෙන් ලියන්න.'), `${x.toFixed(2)} = ${x.toFixed(2)} × 10⁰`, BI('The power of 10 is 0, so the characteristic is 0 (numbers from 1 to 9.99…).', '10 හි බලය 0 බැවින් පූර්ණාංශය 0 වේ (1 සිට 9.99… දක්වා සංඛ්‍යා).')]);
  if (k === 1) return mc(`Using the log table, lg ${x.toFixed(2)} =`, lg4(x), [lg4(x + 0.01), lg4(x * 10), lg4(x - 0.02 > 1 ? x - 0.02 : x + 0.03)], [BI(`The characteristic is 0 because ${x.toFixed(2)} is between 1 and 10.`, `${x.toFixed(2)}, 1 සහ 10 අතර ඇති බැවින් පූර්ණාංශය 0 වේ.`), BI(`In the table, find row ${x.toFixed(2).replace('.', '').slice(0, 2)} and column ${x.toFixed(2).slice(-1)}: the mantissa is ${mant(x)}.`, `වගුවේ ${x.toFixed(2).replace('.', '').slice(0, 2)} පේළිය සහ ${x.toFixed(2).slice(-1)} තීරුව සොයන්න: දශමාංශය ${mant(x)}.`), `lg ${x.toFixed(2)} = 0.${mant(x)}`]);
  return mc(`lg ${x.toFixed(2)} = ${lg4(x)}. Find lg ${(x * 10).toFixed(1)}.`, (1 + +lg4(x)).toFixed(4), [lg4(x), (2 + +lg4(x)).toFixed(4), (+lg4(x) * 10).toFixed(4)], [BI(`${(x * 10).toFixed(1)} = ${x.toFixed(2)} × 10¹.`, `${(x * 10).toFixed(1)} = ${x.toFixed(2)} × 10¹.`), BI('The digits are the same, so the mantissa is the same; the characteristic becomes 1.', 'ඉලක්කම් එකම බැවින් දශමාංශය එයම වේ; පූර්ණාංශය 1 වේ.'), `lg ${(x * 10).toFixed(1)} = 1 + ${lg4(x)} = ${(1 + +lg4(x)).toFixed(4)}`]);
});
QB['u20-2'] = () => T(10, () => {
  const x = ri(1000, 9999) / 1000;
  return mc(`Using the log table (with mean differences), lg ${x.toFixed(3)} ≈`, lg4(x), [lg4(x + 0.01), lg4(Math.floor(x * 100) / 100), (+lg4(x) + 1).toFixed(4)].filter(v => v !== lg4(x)),
    [BI(`Look up ${x.toFixed(2).slice(0, 4)} in the table.`, `වගුවේ ${x.toFixed(2).slice(0, 4)} සොයන්න.`), BI(`Add the mean difference in the column for the last digit ${x.toFixed(3).slice(-1)}.`, `අවසාන ඉලක්කම ${x.toFixed(3).slice(-1)} සඳහා මධ්‍යන්‍ය අන්තර තීරුවේ අගය එකතු කරන්න.`), `lg ${x.toFixed(3)} ≈ ${lg4(x)}`]);
});
QB['u20-3'] = () => T(10, i => {
  const e = ri(1, 4), a = ri(100, 999) / 100, x = a * Math.pow(10, e), xs = N(x, 2).replace(/,/g, '');
  if (i % 2) return mc(`What is the characteristic of lg ${xs}?`, String(e), [String(e + 1), String(e - 1), String(xs.split('.')[0].length)], [BI('Write the number in scientific notation.', 'සංඛ්‍යාව විද්‍යාත්මක අංකනයෙන් ලියන්න.'), `${xs} = ${a.toFixed(2)} × 10^${e}`, BI(`The characteristic is the power of 10: ${e}.`, `පූර්ණාංශය 10 හි බලයයි: ${e}.`)]);
  return mc(`lg ${a.toFixed(2)} = ${lg4(a)}. Find lg ${xs}.`, (e + +lg4(a)).toFixed(4), [lg4(a), (e + 1 + +lg4(a)).toFixed(4), (e - 1 + +lg4(a)).toFixed(4)], [`${xs} = ${a.toFixed(2)} × 10^${e}`, BI(`lg ${xs} = lg ${a.toFixed(2)} + lg 10^${e} = ${lg4(a)} + ${e}.`, `lg ${xs} = lg ${a.toFixed(2)} + lg 10^${e} = ${lg4(a)} + ${e}.`), `= ${(e + +lg4(a)).toFixed(4)}`]);
});
QB['u20-4'] = () => T(10, () => {
  const a = ri(100, 999) / 100, e = ri(0, 3), x = a * Math.pow(10, e), m = lg4(a);
  return mc(`lg x = ${e}.${m.split('.')[1]} and antilog 0.${m.split('.')[1]} = ${a.toFixed(2)}. Find x.`, N(x, 2).replace(/,/g, ''), [N(a * Math.pow(10, e + 1), 2).replace(/,/g, ''), N(a * Math.pow(10, Math.max(0, e - 1)), 3).replace(/,/g, ''), N(a + e, 2)],
    [BI(`The mantissa 0.${m.split('.')[1]} gives the digits: antilog = ${a.toFixed(2)}.`, `දශමාංශය 0.${m.split('.')[1]} න් ඉලක්කම් ලැබේ: ප්‍රතිලඝුගණකය = ${a.toFixed(2)}.`), BI(`The characteristic ${e} gives the power of 10.`, `පූර්ණාංශය ${e} න් 10 හි බලය ලැබේ.`), `x = ${a.toFixed(2)} × 10^${e} = ${N(x, 2).replace(/,/g, '')}`]);
});
QB['u20-5'] = () => T(10, i => {
  let a = ri(11, 99) / 10 * pick([1, 10]), b = ri(11, 99) / 10;
  if (a < b) [a, b] = [b, a];
  const la = Math.log10(a), lb = Math.log10(b);
  if (i % 3 === 0) { const p = +(la + lb).toFixed(4); return mc(`lg a = ${la.toFixed(4)} and lg b = ${lb.toFixed(4)}. Find lg(a × b).`, p.toFixed(4), [(la * lb).toFixed(4), (la - lb).toFixed(4), (p + 1).toFixed(4)], [BI('lg(a × b) = lg a + lg b.', 'lg(a × b) = lg a + lg b.'), `${la.toFixed(4)} + ${lb.toFixed(4)} = ${p.toFixed(4)}`]); }
  if (i % 3 === 1) { const q = la - lb; return mc(`lg a = ${la.toFixed(4)} and lg b = ${lb.toFixed(4)}. Find lg(a ÷ b).`, q.toFixed(4), [(la + lb).toFixed(4), (la / lb).toFixed(4), (q + 1).toFixed(4)], [BI('lg(a ÷ b) = lg a − lg b.', 'lg(a ÷ b) = lg a − lg b.'), `${la.toFixed(4)} − ${lb.toFixed(4)} = ${q.toFixed(4)}`]); }
  const prod = a * b; return mc(`Using logarithms, ${a} × ${b} ≈`, N(prod, 1), [N(prod * 10, 1), N(prod / 10, 2), N(a + b, 1)], [BI(`Find the logarithms: lg ${a} = ${la.toFixed(4)}, lg ${b} = ${lb.toFixed(4)}.`, `ලඝුගණක සොයන්න: lg ${a} = ${la.toFixed(4)}, lg ${b} = ${lb.toFixed(4)}.`), BI(`Add them (multiplying becomes adding): ${(la + lb).toFixed(4)}.`, `ඒවා එකතු කරන්න (ගුණ කිරීම එකතු කිරීම බවට පත් වේ): ${(la + lb).toFixed(4)}.`), BI(`Take the antilog: ≈ ${N(prod, 1)}.`, `ප්‍රතිලඝුගණකය ගන්න: ≈ ${N(prod, 1)}.`)]);
});
QB['u20-6'] = () => [
  ...T(5, () => { const x = ri(11, 999) / 10; return mc(`A calculator shows log ${x} = ? (to 4 decimal places)`, lg4(x), [lg4(x * 10), lg4(x + 1), (+lg4(x) - 1).toFixed(4)], [BI(`Press log ${x} = on the calculator.`, `ගණක යන්ත්‍රයේ log ${x} = ඔබන්න.`), `log ${x} = ${lg4(x)}`]); }),
  ...T(3, () => { const y = ri(1000, 29999) / 10000; return mc(`Using the 10ˣ key, find antilog ${y.toFixed(4)} (to 2 decimal places).`, N(Math.pow(10, y), 2), [N(Math.pow(10, y) * 10, 2), N(y * 10, 2), N(Math.pow(10, y) + 1, 2)], [BI('antilog y = 10ʸ, so press SHIFT log (10ˣ).', 'ප්‍රතිලඝුගණකය y = 10ʸ; එබැවින් SHIFT log (10ˣ) ඔබන්න.'), `10^${y.toFixed(4)} = ${N(Math.pow(10, y), 3)} ≈ ${N(Math.pow(10, y), 2)}`]); }),
  mc('Which key gives the antilogarithm on a scientific calculator?', '10ˣ (SHIFT + log)', ['log', 'ln', 'x²'], [BI('If lg x = y then x = 10ʸ.', 'lg x = y නම් x = 10ʸ.'), BI('So the antilog is found with the 10ˣ key (SHIFT + log).', 'එබැවින් ප්‍රතිලඝුගණකය 10ˣ යතුරෙන් (SHIFT + log) සොයනු ලැබේ.')]),
  mc('What does a calculator give for log 1000?', '3', ['1000', '0.001', '30'], [BI('log 1000 asks: 10 to what power gives 1000?', 'log 1000 යනු: 10 හි කුමන බලයෙන් 1000 ලැබේ ද?'), '10³ = 1000, so log 1000 = 3'])
];

/* ======================= Unit 21: Graphs ======================= */
const lineS = (m, c) => `y = ${m === 1 ? '' : m === -1 ? '−' : N(m, 2)}x${c === 0 ? '' : sg(c)}`;
QB['u21-1'] = () => T(10, i => {
  if (i % 2) { const m = nz(-6, 6), c = ri(-9, 9); return mc(`What is the gradient of ${lineS(m, c)}?`, N(m, 0), [N(c, 0), N(-m, 0), fr(1, m)], [BI('Compare with y = mx + c: the number multiplying x is the gradient m.', 'y = mx + c සමඟ සසඳන්න: x ගුණ කරන සංඛ්‍යාව අනුක්‍රමණය m වේ.'), `${lineS(m, c)}  ⇒  m = ${N(m, 0)}`], GF([0, m, c], null, [], 0)); }
  const x1 = ri(-4, 4), y1 = ri(-5, 5), dx = nz(-5, 5), m = nz(-3, 3), x2 = x1 + dx, y2 = y1 + m * dx;
  return mc(`Find the gradient of the line through (${x1}, ${y1}) and (${x2}, ${y2}).`, N(m, 0), [N(-m, 0), fr(dx, m * dx), N(y2 - y1, 0)], [BI('Gradient = change in y ÷ change in x.', 'අනුක්‍රමණය = y හි වෙනස ÷ x හි වෙනස.'), `m = (${y2} − ${y1}) ÷ (${x2} − ${x1}) = ${y2 - y1} ÷ ${dx}`, `m = ${m}`]);
});
QB['u21-2'] = () => T(10, i => {
  const m = nz(-5, 5), c = ri(-8, 8);
  if (i % 3 === 0) return mc(`A line has gradient ${m} and y-intercept ${c}. What is its equation?`, lineS(m, c), [lineS(c || 1, m), lineS(-m, c), lineS(m, -c)].filter(s => s !== lineS(m, c)), [BI('The equation of a straight line is y = mx + c, where m is the gradient and c is the y-intercept.', 'සරල රේඛාවක සමීකරණය y = mx + c; මෙහි m අනුක්‍රමණය ද c, y-අන්තඃඛණ්ඩය ද වේ.'), BI(`Put m = ${m} and c = ${c}: ${lineS(m, c)}.`, `m = ${m} සහ c = ${c} ආදේශ කරන්න: ${lineS(m, c)}.`)]);
  if (i % 3 === 1) return mc(`Where does ${lineS(m, c)} cut the y-axis?`, `(0, ${N(c, 0)})`, [`(${N(c, 0)}, 0)`, `(0, ${N(m, 0)})`, `(0, ${N(-c, 0)})`].filter(s => s !== `(0, ${N(c, 0)})`), [BI('A line cuts the y-axis where x = 0.', 'x = 0 වන තැන රේඛාව y-අක්ෂය කපයි.'), BI(`Put x = 0: y = ${m} × 0 ${sg(c).trim()} = ${c}.`, `x = 0 ආදේශ කරන්න: y = ${m} × 0 ${sg(c).trim()} = ${c}.`), `(0, ${N(c, 0)})`], GF([0, m, c], null, [], 0));
  const x = ri(-4, 4); return mc(`Find y when x = ${x} on the line ${lineS(m, c)}.`, N(m * x + c, 0), [N(m * x - c, 0), N(m + x + c, 0), N(m * c + x, 0)], [BI(`Substitute x = ${x} into ${lineS(m, c)}.`, `${lineS(m, c)} ට x = ${x} ආදේශ කරන්න.`), `y = ${m} × ${x} ${sg(c).trim()} = ${m * x} ${sg(c).trim()} = ${m * x + c}`]);
});
QB['u21-3'] = () => T(10, i => {
  const m = nz(-4, 4), c = ri(-6, 6), x1 = ri(-3, 2), x2 = x1 + ri(1, 4), y1 = m * x1 + c, y2 = m * x2 + c;
  if (i % 2) return mc(`Find the equation of the line through (${x1}, ${y1}) and (${x2}, ${y2}).`, lineS(m, c), [lineS(m, c + 1), lineS(-m, c), lineS(m, y1)].filter(s => s !== lineS(m, c)), [BI('First find the gradient.', 'පළමුව අනුක්‍රමණය සොයන්න.'), `m = (${y2} − ${y1}) ÷ (${x2} − ${x1}) = ${m}`, BI(`Substitute (${x1}, ${y1}) into y = ${m}x + c: ${y1} = ${m * x1} + c, so c = ${c}.`, `(${x1}, ${y1}), y = ${m}x + c ට ආදේශ කරන්න: ${y1} = ${m * x1} + c, එබැවින් c = ${c}.`), lineS(m, c)], GF([0, m, c], null, [], (x1 + x2) / 2));
  return mc(`A line with gradient ${m} passes through (${x1}, ${y1}). Find c in y = mx + c.`, N(c, 0), [N(y1, 0), N(c + m, 0), N(-c, 0)], [BI(`Substitute the point (${x1}, ${y1}) and m = ${m} into y = mx + c.`, `(${x1}, ${y1}) ලක්ෂ්‍යය සහ m = ${m}, y = mx + c ට ආදේශ කරන්න.`), `${y1} = ${m} × ${x1} + c = ${m * x1} + c`, `c = ${y1} − ${m * x1} = ${c}`]);
});
QB['u21-4'] = () => T(10, i => {
  const a = pick([-3, -2, -1, -0.5, 0.5, 1, 2, 3]), k = i % 3, A = a === 1 ? '' : a === -1 ? '−' : N(a, 1);
  if (k === 0) { const x = nz(-3, 3); return mc(`For y = ${A}x², find y when x = ${x}.`, N(a * x * x, 1), [N(-a * x * x, 1), N(a * x * 2, 1), N((a * x) ** 2, 1)], [BI(`Substitute x = ${x}.`, `x = ${x} ආදේශ කරන්න.`), `y = ${N(a, 1)} × (${x})² = ${N(a, 1)} × ${x * x}`, `= ${N(a * x * x, 1)}`]); }
  if (k === 1) return mc(`The graph of y = ${A}x² has`, a > 0 ? 'a minimum point at (0, 0)' : 'a maximum point at (0, 0)', [a > 0 ? 'a maximum point at (0, 0)' : 'a minimum point at (0, 0)', `a turning point at (0, ${N(a, 1)})`, 'no turning point'], [BI(`For y = ax², the coefficient here is a = ${A}.`, `y = ax² සඳහා මෙහි සංගුණකය a = ${A}.`), a > 0 ? BI('a > 0, so the curve opens upward (∪) and (0, 0) is a minimum point.', 'a > 0 බැවින් වක්‍රය ඉහළට විවෘත වේ (∪); (0, 0) අවම ලක්ෂ්‍යයකි.') : BI('a < 0, so the curve opens downward (∩) and (0, 0) is a maximum point.', 'a < 0 බැවින් වක්‍රය පහළට විවෘත වේ (∩); (0, 0) උපරිම ලක්ෂ්‍යයකි.')], GF([a, 0, 0], null, ['turn']));
  return mc('Which graph is narrowest?', 'y = 3x²', ['y = x²', 'y = ½x²', 'y = 2x²'], [BI('In y = ax², a bigger |a| makes y grow faster, so the curve is narrower.', 'y = ax² හි |a| විශාල වන විට y වේගයෙන් වැඩි වේ; එබැවින් වක්‍රය පටු වේ.'), BI('3 is the largest value of a here, so y = 3x² is narrowest.', 'මෙහි විශාලතම a අගය 3 බැවින් y = 3x² පටුම වේ.')]);
});
QB['u21-5'] = () => T(10, i => {
  const a = pick([-2, -1, 1, 2]), b = nz(-6, 6), k = i % 3, A = a === 1 ? '' : a === -1 ? '−' : a;
  if (k === 0) return mc(`What is the turning point of y = ${A}x² ${sg(b).trim()}?`, `(0, ${N(b, 0)})`, [`(${N(b, 0)}, 0)`, `(0, ${N(-b, 0)})`, '(0, 0)'], [BI('y = ax² + b is y = ax² moved up or down by b.', 'y = ax² + b යනු y = ax², b කින් ඉහළට හෝ පහළට ගෙන ගිය වක්‍රයයි.'), BI(`The turning point (0, 0) moves to (0, ${b}).`, `හැරුම් ලක්ෂ්‍යය (0, 0), (0, ${b}) වෙත ගමන් කරයි.`)], GF([a, 0, b], null, ['turn']));
  if (k === 1) return mc(`What is the ${a > 0 ? 'minimum' : 'maximum'} value of y = ${A}x² ${sg(b).trim()}?`, N(b, 0), [N(-b, 0), '0', N(a + b, 0)], [BI(`ax² is ${a > 0 ? 'never negative' : 'never positive'}, and it is 0 when x = 0.`, `ax², ${a > 0 ? 'කිසිවිටක සෘණ නොවේ' : 'කිසිවිටක ධන නොවේ'}; x = 0 විට එය 0 වේ.`), BI(`So the ${a > 0 ? 'minimum' : 'maximum'} is at x = 0: y = 0 ${sg(b).trim()} = ${b}.`, `එබැවින් ${a > 0 ? 'අවමය' : 'උපරිමය'} x = 0 හිදී ය: y = 0 ${sg(b).trim()} = ${b}.`)], GF([a, 0, b], null, ['turn']));
  const x = nz(-3, 3); return mc(`For y = ${A}x² ${sg(b).trim()}, find y when x = ${x}.`, N(a * x * x + b, 0), [N(a * x * x - b, 0), N(a * x + b, 0), N((a * x) ** 2 + b, 0)].filter(s => s !== N(a * x * x + b, 0)), [BI(`Substitute x = ${x}: x² = ${x * x}.`, `x = ${x} ආදේශ කරන්න: x² = ${x * x}.`), `y = ${a} × ${x * x} ${sg(b).trim()} = ${a * x * x} ${sg(b).trim()} = ${a * x * x + b}`]);
});
QB['u21-6'] = () => T(10, i => {
  const b = ri(-9, 0), k = ri(1, 5) ** 2 + b;
  const r = Math.sqrt(k - b);
  if (i % 2) return mc(`For y = x² ${b ? sg(b).trim() : ''}, which values of x give y ≤ ${k}?`, `−${r} ≤ x ≤ ${r}`, [`x ≤ ${r}`, `0 ≤ x ≤ ${r}`, `x ≥ ${r}`], [`x² ${b ? sg(b).trim() : ''} ≤ ${k}  ⇒  x² ≤ ${k - b}`, BI(`x² ≤ ${r * r} when x is between −${r} and ${r}.`, `x, −${r} සහ ${r} අතර විට x² ≤ ${r * r}.`), `−${r} ≤ x ≤ ${r}`], GF([1, 0, b], null, []));
  return mc(`For y = x² ${b ? sg(b).trim() : ''}, which values of x give y ≥ ${k}?`, `x ≤ −${r} or x ≥ ${r}`, [`−${r} ≤ x ≤ ${r}`, `x ≥ ${r} only`, `x ≥ ${k}`], [`x² ${b ? sg(b).trim() : ''} ≥ ${k}  ⇒  x² ≥ ${k - b}`, BI(`x² ≥ ${r * r} when x is at least ${r} or at most −${r}.`, `x අවම වශයෙන් ${r} හෝ උපරිම වශයෙන් −${r} විට x² ≥ ${r * r}.`), `x ≤ −${r}  or  x ≥ ${r}`], GF([1, 0, b], null, []));
});
QB['u21-7'] = () => T(10, i => {
  const a = pick([1, 1, 2, 3]), r = ri(1, 6), b = -a * r * r, A = a === 1 ? '' : a;
  if (i % 4 === 3) { const bb = ri(1, 9); return mc(`How many real roots does x² + ${bb} = 0 have?`, 'None', ['One', 'Two', 'Three'], [BI(`x² is never negative, so x² + ${bb} is at least ${bb}; it can never be 0.`, `x² කිසිවිටක සෘණ නොවේ; එබැවින් x² + ${bb} අවම වශයෙන් ${bb} වේ; එය කිසිදා 0 විය නොහැක.`), BI(`The graph's lowest point is (0, ${bb}), above the x-axis, so there are no real roots.`, `ප්‍රස්තාරයේ පහළම ලක්ෂ්‍යය (0, ${bb}), x-අක්ෂයට ඉහළින් ඇත; එබැවින් තාත්වික මූල නැත.`)], GF([1, 0, bb], null, ['turn'])); }
  return mc(`The graph of y = ${A}x² ${sg(b).trim()} meets the x-axis at which x-values?`, `x = ±${r}`, [`x = ${r} only`, `x = ±${r * r}`, `x = ${-b}`], [BI('The graph meets the x-axis where y = 0.', 'y = 0 වන තැන ප්‍රස්තාරය x-අක්ෂය හමු වේ.'), `${A}x² ${sg(b).trim()} = 0  ⇒  ${A}x² = ${-b}  ⇒  x² = ${r * r}`, `x = ±${r}`], GF([a, 0, b], null, ['roots']));
});
QB['u21-8'] = () => T(10, i => {
  const b = nz(-6, 6), k = i % 3, n = Math.abs(b), un = n === 1 ? 'unit' : 'units', dir = b > 0 ? 'up' : 'down', other = b > 0 ? 'down' : 'up';
  if (k === 0) return mc(`How is y = x² ${sg(b).trim()} obtained from y = x²?`, `Move it ${n} ${un} ${dir}`, [`Move it ${n} ${un} ${other}`, `Move it ${n} ${un} to the right`, 'Make it narrower'], [BI(`In y = x² ${sg(b).trim()}, every y-value is ${Math.abs(b)} ${b > 0 ? 'more' : 'less'} than for y = x².`, `y = x² ${sg(b).trim()} හි සෑම y අගයක්ම y = x² ට වඩා ${Math.abs(b)} කින් ${b > 0 ? 'වැඩි' : 'අඩු'} ය.`), BI(`So the graph moves ${n} ${un} ${dir}.`, `එබැවින් ප්‍රස්තාරය ඒකක ${n} ක් ${b > 0 ? 'ඉහළට' : 'පහළට'} ගමන් කරයි.`)], GF([1, 0, b], [1, 0, 0], []));
  if (k === 1) return mc(`The graph of y = x² is moved ${n} ${un} ${dir}. What is the new equation?`, `y = x² ${sg(b).trim()}`, [`y = x² ${sg(-b).trim()}`, `y = (x ${sg(b).trim()})²`, `y = ${n === 1 ? 2 : n}x²`], [BI('Moving a graph up or down adds that amount to every y-value.', 'ප්‍රස්තාරයක් ඉහළට හෝ පහළට ගෙන යාමෙන් සෑම y අගයකටම එම ප්‍රමාණය එකතු වේ.'), `y = x² ${sg(b).trim()}`]);
  return mc(`The turning point of y = 2x² ${sg(b).trim()} is`, `(0, ${N(b, 0)})`, ['(0, 0)', `(0, ${N(2 * b, 0)})`, `(${N(b, 0)}, 0)`], [BI('y = 2x² has its turning point at (0, 0).', 'y = 2x² හි හැරුම් ලක්ෂ්‍යය (0, 0) වේ.'), BI(`Adding ${b} moves it vertically to (0, ${b}).`, `${b} එකතු කිරීමෙන් එය සිරස්ව (0, ${b}) වෙත ගමන් කරයි.`)]);
});
