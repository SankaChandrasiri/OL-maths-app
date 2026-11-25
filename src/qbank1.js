/* Question bank: every subtopic has a generator that makes 10 questions.
   Numbers are random (seeded), and the correct answer is computed, so a new set can be made at any time.
   Units 1–11 in this file. */

const QB = {};
let _seed = 1;
function rng() { _seed = (_seed * 16807) % 2147483647; return (_seed - 1) / 2147483646; }
const ri = (a, b) => a + Math.floor(rng() * (b - a + 1));
const pick = a => a[Math.floor(rng() * a.length)];
const T = (n, f) => Array.from({ length: n }, (_, i) => f(i));
const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; };
const lcm = (a, b) => Math.abs(a * b) / gcd(a, b);
const nz = (a, b) => { let v = 0; while (v === 0) v = ri(a, b); return v; };
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const PI = 22 / 7;
const N = (x, d = 2) => fmt(x, d);
const U = (x, u, d = 2) => `${N(x, d)} ${u}`;

/** fraction string, simplified */
function fr(n, d = 1) {
  if (d < 0) { n = -n; d = -d; }
  const g = gcd(n, d); n /= g; d /= g;
  const s = d === 1 ? String(Math.abs(n)) : `${Math.abs(n)}/${d}`;
  return (n < 0 ? '−' : '') + s;
}
/** signed term helper: ' + 3' / ' − 3' */
const sg = (v, first = false) => (v < 0 ? (first ? '−' : ' − ') + Math.abs(v) : (first ? '' : ' + ') + v);
/** polynomial from coefficients (highest power first) */
function poly(c, v = 'x') {
  const deg = c.length - 1;
  let s = '';
  c.forEach((k, i) => {
    if (!k) return;
    const p = deg - i, abs = Math.abs(k);
    const coef = abs === 1 && p > 0 ? '' : String(abs);
    const term = coef + (p === 0 ? '' : p === 1 ? v : v + (p === 2 ? '²' : p === 3 ? '³' : '^' + p));
    s += s ? (k < 0 ? ' − ' : ' + ') + term : (k < 0 ? '−' : '') + term;
  });
  return s || '0';
}
/** linear factor (mx + p) */
const fac = (m, p, v = 'x') => `(${m === 1 ? '' : m === -1 ? '−' : m}${v}${p ? sg(p) : ''})`;

/** inline bilingual text for step-by-step explanations */
const BI = (en, si, ta) => __t(en, si, ta);
const mn = t => String(t).replace(/(^|[\s(,=\[{:÷×+])-(\d)/g, '$1−$2');
/** build a multiple-choice question; options are made unique and shuffled */
function mc(q, ans, ds, why, fig) {
  const A = mn(ans), pos = /^\d/.test(A);
  const pf = A.match(/^(\d+)\/(\d+)$/), proper = pf && +pf[1] < +pf[2];
  const opts = [A];
  (ds || []).forEach(d => {
    const s = mn(d);
    if (!s || opts.includes(s) || opts.length >= 4 || /NaN|undefined|Infinity/.test(s)) return;
    if (pos && /^−\d/.test(s)) return; // no negative distractors for a positive quantity
    const sf = s.match(/^(\d+)\/(\d+)$/);
    if (proper && sf && +sf[1] >= +sf[2]) return; // keep fraction options below 1 when the answer is
    opts.push(s);
  });
  const fm = A.match(/^(\d+)\/(\d+)$/);
  if (fm) {
    const n = +fm[1], d = +fm[2];
    [[n, d + 1], [n + 1, d + 1], [n, 2 * d], [n + 1, d + 2], [Math.max(1, n - 1), d + 1], [n + 2, d + 3]].forEach(([a, b]) => {
      const t = fr(a, b); if (opts.length < 4 && a < b && !opts.includes(t)) opts.push(t);
    });
  }
  let k = 1;
  while (opts.length < 4 && k < 80) {
    const m = A.match(/^(.*?)(−?)(\d[\d,]*(?:\.\d+)?)(.*)$/);
    if (!m) { const t = /^[^<]{1,24}$/.test(A) && !/[a-zA-Z]{3}|[\u0D80-\u0DFF]/.test(A) ? A + (k % 2 ? ' + ' : ' − ') + Math.ceil(k / 2) : A + ' (' + k + ')'; if (!opts.includes(t)) opts.push(t); k++; continue; }
    const val = (m[2] ? -1 : 1) * parseFloat(m[3].replace(/,/g, ''));
    const dec = (m[3].split('.')[1] || '').length;
    const step = dec ? Math.pow(10, -dec) : Math.max(1, Math.round(Math.abs(val) / 10));
    const nv = val + (k % 2 ? 1 : -1) * Math.ceil(k / 2) * step;
    k++;
    if (pos && nv < 0) continue;
    let ns = dec ? nv.toFixed(dec).replace('-', '−') : N(nv, 0);
    if (!m[3].includes(',')) ns = ns.replace(/,/g, '');
    const t = m[1] + ns + m[4];
    if (!opts.includes(t)) opts.push(t);
  }
  shuffle(opts);
  return { q: mn(q), o: opts, a: opts.indexOf(A), why: Array.isArray(why) ? why.filter(Boolean).map(mn) : mn(why), fig };
}
/** distractors for a factorised answer: keep only forms that are NOT equal to the answer when expanded */
function facOpts(ans, cands) {
  const ex = f => [f[0] * f[2], f[0] * f[3] + f[1] * f[2], f[1] * f[3]].join();
  const seen = new Set([ex(ans)]), out = [];
  cands.forEach(c => { const e = ex(c); if (!seen.has(e)) { seen.add(e); out.push(fac(c[0], c[1]) + fac(c[2], c[3])); } });
  return out;
}
/** generate 10 different questions for a subtopic id like 'u7-3' */
function makeQuestions(id, seed, bank) {
  _seed = (seed % 2147483646) + 1;
  const g = (bank || QB)[id];
  if (!g) return [];
  const out = [], seen = new Set();
  for (let tries = 0; tries < 8 && out.length < 10; tries++)
    for (const q of g()) { if (out.length >= 10) break; if (!seen.has(q.q)) { seen.add(q.q); out.push(q); } }
  return out;
}

/* ======================= Unit 1: Perimeter ======================= */
const R7 = [7, 14, 21, 28, 35, 3.5, 10.5];
const TH = [30, 45, 60, 72, 90, 120, 135, 144, 180, 210, 240, 270, 300];
QB['u1-1'] = () => [
  ...T(6, () => {
    const r = pick(R7), th = pick(TH), L = (th / 360) * 2 * PI * r;
    return mc(`Find the arc length of a sector with radius ${r} cm and centre angle ${th}°. (π = 22/7)`, U(L, 'cm'),
      [U(L * 2, 'cm'), U((th / 360) * PI * r * r, 'cm'), U(L + 2 * r, 'cm'), U(2 * PI * r, 'cm')],
      [BI('Arc length = θ/360 × 2πr.', 'චාපයේ දිග = θ/360 × 2πr.'), `= ${th}/360 × 2 × 22/7 × ${r}`, BI(`The full circumference is 2 × 22/7 × ${r} = ${N(2 * PI * r)} cm, and ${th}/360 of it is ${N(L)} cm.`, `සම්පූර්ණ පරිධිය 2 × 22/7 × ${r} = ${N(2 * PI * r)} cm; එයින් ${th}/360 ක් ${N(L)} cm.`)], DG.sector({ r: r + ' cm', th, arc: '?' }));
  }),
  ...T(2, () => {
    const r = pick([7, 14, 21]), th = pick([45, 60, 90, 120, 180]), L = (th / 360) * 2 * PI * r;
    return mc(`A sector of radius ${r} cm has an arc length of ${N(L)} cm. Find the angle at the centre.`, th + '°',
      [th / 2 + '°', th * 2 + '°', 360 - th + '°'], [BI('Use arc length = θ/360 × 2πr.', 'චාපයේ දිග = θ/360 × 2πr භාවිත කරන්න.'), `θ/360 × ${N(2 * PI * r)} = ${N(L)}`, BI(`Multiply by 360 and divide by ${N(2 * PI * r)}:`, `360 න් ගුණ කර ${N(2 * PI * r)} න් බෙදන්න:`), `θ = ${N(L)} × 360 ÷ ${N(2 * PI * r)} = ${th}°`], DG.sector({ r: r + ' cm', th, angL: 'θ', arc: N(L) + ' cm' }));
  }),
  mc('The centre angle of a sector is doubled and the radius stays the same. What happens to the arc length?', 'It doubles',
    ['It stays the same', 'It halves', 'It becomes four times'], [BI('Arc length = θ/360 × 2πr: with r fixed, it is proportional to θ.', 'චාපයේ දිග = θ/360 × 2πr: r නියත විට එය θ ට සමානුපාතික වේ.'), BI('So doubling θ doubles the arc length.', 'එබැවින් θ දෙගුණ කළ විට චාපයේ දිග ද දෙගුණ වේ.')]),
  mc('A semicircle has radius r. What is the length of its curved edge?', 'πr', ['2πr', 'πr²', '½πr²'], [BI('The circumference of a full circle is 2πr.', 'සම්පූර්ණ වෘත්තයක පරිධිය 2πr වේ.'), BI('A semicircle is half a circle, so its curved edge is ½ × 2πr = πr.', 'අර්ධ වෘත්තයක් වෘත්තයෙන් අඩක් බැවින් එහි වක්‍ර දාරය ½ × 2πr = πr.')])
];
QB['u1-2'] = () => [
  ...T(7, () => {
    const r = pick(R7), th = pick(TH), L = (th / 360) * 2 * PI * r;
    return mc(`Find the perimeter of a sector with radius ${r} cm and angle ${th}°. (π = 22/7)`, U(L + 2 * r, 'cm'),
      [U(L, 'cm'), U(L + r, 'cm'), U((th / 360) * PI * r * r, 'cm')], [BI(`Arc = ${th}/360 × 2 × 22/7 × ${r} = ${N(L)} cm.`, `චාපය = ${th}/360 × 2 × 22/7 × ${r} = ${N(L)} cm.`), BI('The perimeter of a sector is the arc plus two radii.', 'කේන්ද්‍රික ඛණ්ඩයක පරිමිතිය = චාපය + අරය දෙක.'), `${N(L)} + 2 × ${r} = ${N(L + 2 * r)} cm`], DG.sector({ r: r + ' cm', th }));
  }),
  ...T(2, () => {
    const r = pick([7, 14, 21, 28]), P = PI * r + 2 * r;
    return mc(`Find the perimeter of a semicircle of radius ${r} cm.`, U(P, 'cm'), [U(PI * r, 'cm'), U(2 * PI * r, 'cm'), U(PI * r + r, 'cm')],
      [BI(`Curved part = ½ × 2πr = πr = 22/7 × ${r} = ${N(PI * r)} cm.`, `වක්‍ර කොටස = ½ × 2πr = πr = 22/7 × ${r} = ${N(PI * r)} cm.`), BI(`Straight part = the diameter = 2 × ${r} = ${2 * r} cm.`, `සරල කොටස = විෂ්කම්භය = 2 × ${r} = ${2 * r} cm.`), `${N(PI * r)} + ${2 * r} = ${N(P)} cm`], DG.sector({ r: r + ' cm', th: 180 }));
  }),
  mc('The perimeter of a sector is made of', 'one arc and two radii', ['one arc only', 'two arcs and one radius', 'the whole circumference'], [BI('A sector is cut out of a circle by two radii.', 'අරය දෙකකින් වෘත්තයකින් කපා ගත් කොටස කේන්ද්‍රික ඛණ්ඩයකි.'), BI('Its boundary is the arc and the two radii.', 'එහි මායිම චාපය සහ අරය දෙකයි.')], DG.sector({ th: 100, r: 'r', arc: 'l' }))
];
QB['u1-3'] = () => T(10, i => {
  const kind = i % 3;
  if (kind === 0) {
    const w = pick([14, 28, 42]), h = ri(5, 20), arc = PI * w / 2, P = 2 * h + w + arc;
    return mc(`A shape is a ${w} cm × ${h} cm rectangle with a semicircle on one ${w} cm side. Find its perimeter.`, U(P, 'cm'),
      [U(2 * h + 2 * w + arc, 'cm'), U(2 * h + w, 'cm'), U(2 * h + w + 2 * arc, 'cm')], [BI(`Outer straight edges: two sides of ${h} cm and the bottom ${w} cm: ${h} + ${w} + ${h} = ${2 * h + w} cm.`, `පිටත සරල දාර: ${h} cm පාද දෙක සහ පහළ ${w} cm: ${h} + ${w} + ${h} = ${2 * h + w} cm.`), BI(`The top ${w} cm side is inside the shape, so it is not counted. The semicircle has diameter ${w} cm.`, `ඉහළ ${w} cm පාදය රූපය තුළ ඇති බැවින් එය ගණන් නොකෙරේ. අර්ධ වෘත්තයේ විෂ්කම්භය ${w} cm.`), BI(`Arc = ½ × 22/7 × ${w} = ${N(arc)} cm.`, `චාපය = ½ × 22/7 × ${w} = ${N(arc)} cm.`), `${2 * h + w} + ${N(arc)} = ${N(P)} cm`], DG.F({ A: [180, 340], B: [460, 340], C: [460, 200], D: [180, 200] }, [['raw', S.path('M180,200 A140,140 0 0 1 460,200', { fill: C.blueL, stroke: C.coral, sw: 3 })], ['pline', 'DABC', { sw: 3 }], ['seg', 'DC', { dash: '6 5', stroke: C.muted }], ['side', 'AB', w + ' cm'], ['side', 'BC', h + ' cm']], [320, 260]));
  }
  if (kind === 1) {
    const d = pick([14, 21, 28, 42]), l = ri(20, 80), P = 2 * l + PI * d;
    return mc(`A running track has two straight sides of ${l} m and a semicircle of diameter ${d} m at each end. Find its perimeter.`, U(P, 'm'),
      [U(2 * l + PI * d / 2, 'm'), U(2 * l + 2 * d, 'm'), U(l + PI * d, 'm')], [BI(`The two semicircles at the ends make one full circle of diameter ${d} m.`, `දෙකෙළවරේ ඇති අර්ධ වෘත්ත දෙකෙන් විෂ්කම්භය ${d} m වූ සම්පූර්ණ වෘත්තයක් සෑදේ.`), BI(`Circle: πd = 22/7 × ${d} = ${N(PI * d)} m.`, `වෘත්තය: πd = 22/7 × ${d} = ${N(PI * d)} m.`), BI(`Add the two straight sides: 2 × ${l} = ${2 * l} m.`, `සරල පාද දෙක එකතු කරන්න: 2 × ${l} = ${2 * l} m.`), `${N(PI * d)} + ${2 * l} = ${N(P)} m`], DG.F({ A: [180, 120], B: [460, 120], C: [460, 280], D: [180, 280] }, [['raw', S.path('M180,120 L460,120 A80,80 0 0 1 460,280 L180,280 A80,80 0 0 1 180,120', { fill: '#E6F6EE', stroke: C.ink, sw: 3 })], ['side', 'AB', l + ' m', { in: false, d: 20, dy: -40 }], ['seg', 'BC', { dash: '6 5', stroke: C.coral }], ['side', 'BC', d + ' m', { in: true }]], [320, 200]));
  }
  const r = pick([7, 14, 21, 28]), P = 2 * r + PI * r / 2;
  return mc(`Find the perimeter of a quadrant (quarter circle) of radius ${r} cm.`, U(P, 'cm'), [U(PI * r / 2, 'cm'), U(r + PI * r / 2, 'cm'), U(2 * r + PI * r, 'cm')],
    [BI(`Arc = ¼ of the circumference = ¼ × 2 × 22/7 × ${r} = ${N(PI * r / 2)} cm.`, `චාපය = පරිධියෙන් ¼ = ¼ × 2 × 22/7 × ${r} = ${N(PI * r / 2)} cm.`), BI(`Two radii: 2 × ${r} = ${2 * r} cm.`, `අරය දෙක: 2 × ${r} = ${2 * r} cm.`), `${N(PI * r / 2)} + ${2 * r} = ${N(P)} cm`], DG.sector({ r: r + ' cm', th: 90 }));
});

/* ======================= Unit 2: Square Root ======================= */
QB['u2-1'] = () => [
  ...T(3, () => { const k = ri(11, 30); return mc(`Find √${k * k}.`, k, [k + 1, k - 1, k * 2], [BI('The square root is the number that multiplied by itself gives the number.', 'වර්ගමූලය යනු තමා විසින්ම ගුණ කළ විට දී ඇති සංඛ්‍යාව ලැබෙන සංඛ්‍යාවයි.'), `${k} × ${k} = ${k * k}`, `√${k * k} = ${k}`]); }),
  ...T(3, () => {
    let n; do { n = ri(5, 150); } while (Number.isInteger(Math.sqrt(n)));
    const a = Math.floor(Math.sqrt(n));
    return mc(`√${n} lies between which two consecutive whole numbers?`, `${a} and ${a + 1}`, [`${a - 1} and ${a}`, `${a + 1} and ${a + 2}`, `${a * a} and ${(a + 1) * (a + 1)}`], [BI('Find the square numbers just below and just above ' + n + '.', n + ' ට මදක් පහළින් සහ මදක් ඉහළින් ඇති වර්ග සංඛ්‍යා සොයන්න.', n + ' இற்குச் சற்றுக் கீழும் சற்று மேலுமுள்ள வர்க்க எண்களைக் காண்க.'), `${a}² = ${a * a}  and  ${a + 1}² = ${(a + 1) * (a + 1)}`, `${a * a} < ${n} < ${(a + 1) * (a + 1)}  ⇒  ${a} < √${n} < ${a + 1}`]);
  }),
  ...T(2, () => { const a = ri(2, 12); let b; do { b = ri(2, 12); } while (b === a); return mc(`Find √(${a * a}/${b * b}).`, fr(a, b), [fr(a * a, b), fr(a, b * b), fr(b, a)], [BI('The square root of a fraction = √numerator / √denominator.', 'භාගයක වර්ගමූලය = √ලවය / √හරය.'), `√${a * a} = ${a},  √${b * b} = ${b}`, `√(${a * a}/${b * b}) = ${fr(a, b)}`]); }),
  (() => { const k = pick([2, 3, 4, 5, 6, 7, 8, 9]); return mc(`Find √0.${String(k * k).padStart(2, '0')}.`, '0.' + k, ['0.0' + k, String(k), '0.' + k * k], [BI(`0.${String(k * k).padStart(2, '0')} = ${k * k}/100.`, `0.${String(k * k).padStart(2, '0')} = ${k * k}/100.`), `√(${k * k}/100) = ${k}/10 = 0.${k}`, BI(`Check: 0.${k} × 0.${k} = 0.${String(k * k).padStart(2, '0')}.`, `පරීක්ෂාව: 0.${k} × 0.${k} = 0.${String(k * k).padStart(2, '0')}.`)]); })(),
  mc('Which of these is a perfect square?', '225', ['220', '250', '200'], [BI('A perfect square is a whole number times itself.', 'පූර්ණ වර්ගයක් යනු පූර්ණ සංඛ්‍යාවක් තමා විසින්ම ගුණ කළ විට ලැබෙන සංඛ්‍යාවයි.'), '15 × 15 = 225', BI('So 225 = 15² is a perfect square.', 'එබැවින් 225 = 15² පූර්ණ වර්ගයකි.')])
];
QB['u2-2'] = () => T(10, i => {
  let n; do { n = ri(2, 99) + (i > 6 ? 0.5 * ri(0, 1) : 0); } while (Number.isInteger(Math.sqrt(n)));
  const r = Math.round(Math.sqrt(n) * 10) / 10;
  if (i % 4 === 3) {
    const a = Math.floor(Math.sqrt(n));
    return mc(`Which perfect square is closest to ${n}?`, String(Math.abs(n - a * a) <= Math.abs((a + 1) ** 2 - n) ? a * a : (a + 1) ** 2), [String(a * a), String((a + 1) ** 2), String((a - 1) ** 2), String((a + 2) ** 2)],
      [BI(`The squares on either side of ${n} are ${a}² = ${a * a} and ${a + 1}² = ${(a + 1) ** 2}.`, `${n} හි දෙපැත්තේ ඇති වර්ග ${a}² = ${a * a} සහ ${a + 1}² = ${(a + 1) ** 2} වේ.`), `${n} − ${a * a} = ${n - a * a},  ${(a + 1) ** 2} − ${n} = ${(a + 1) ** 2 - n}`, BI(`The smaller difference shows the closest square: ${Math.abs(n - a * a) <= Math.abs((a + 1) ** 2 - n) ? a * a : (a + 1) ** 2}.`, `කුඩා වෙනසෙන් ආසන්නතම වර්ගය පෙන්වයි: ${Math.abs(n - a * a) <= Math.abs((a + 1) ** 2 - n) ? a * a : (a + 1) ** 2}.`)]);
  }
  return mc(`Find the value of √${n} to one decimal place.`, r.toFixed(1), [(r + 0.1).toFixed(1), (r - 0.1).toFixed(1), (r + 0.2).toFixed(1)],
    [BI(`√${n} is between ${Math.floor(Math.sqrt(n))} and ${Math.floor(Math.sqrt(n)) + 1}. Try values to one decimal place.`, `√${n}, ${Math.floor(Math.sqrt(n))} සහ ${Math.floor(Math.sqrt(n)) + 1} අතර ඇත. දශමස්ථාන එකක අගයන් උත්සාහ කරන්න.`), `${(r - 0.1).toFixed(1)}² = ${N((r - 0.1) ** 2, 2)},  ${r.toFixed(1)}² = ${N(r * r, 2)},  ${(r + 0.1).toFixed(1)}² = ${N((r + 0.1) ** 2, 2)}`, BI(`${r.toFixed(1)}² is closest to ${n}, so √${n} ≈ ${r.toFixed(1)}.`, `${r.toFixed(1)}², ${n} ට ආසන්නතම බැවින් √${n} ≈ ${r.toFixed(1)}.`)]);
});
QB['u2-3'] = () => [
  ...T(5, () => { const k = ri(32, 99); return mc(`Use the division method to find √${k * k}.`, k, [k + 1, k - 1, k + 10], [BI(`Pair the digits from the right: ${String(k * k).replace(/(?=(\d{2})+$)/g, ' ').trim()}.`, `දකුණේ සිට ඉලක්කම් යුගල කරන්න: ${String(k * k).replace(/(?=(\d{2})+$)/g, ' ').trim()}.`), BI(`Each pair gives one digit of the root, so √${k * k} has ${String(k).length} digits.`, `සෑම යුගලයකින්ම මූලයේ එක් ඉලක්කමක් ලැබේ; එබැවින් √${k * k} හි ඉලක්කම් ${String(k).length} ක් ඇත.`), `${k} × ${k} = ${k * k},  √${k * k} = ${k}`]); }),
  ...T(2, () => { const k = ri(101, 320); return mc(`Find √${k * k} using the division method.`, k, [k + 1, k - 1, k + 10], [BI(`Pair the digits from the right: ${String(k * k).replace(/(?=(\d{2})+$)/g, ' ').trim()}.`, `දකුණේ සිට ඉලක්කම් යුගල කරන්න: ${String(k * k).replace(/(?=(\d{2})+$)/g, ' ').trim()}.`), BI(`The first digit is the largest number whose square fits the first pair: ${Math.floor(k / 10)}.`, `පළමු ඉලක්කම පළමු යුගලයට ගැළපෙන වර්ගය ඇති විශාලතම සංඛ්‍යාවයි: ${Math.floor(k / 10)}.`), `${k} × ${k} = ${k * k}  ⇒  √${k * k} = ${k}`]); }),
  ...T(2, () => { const k = ri(11, 99); return mc(`Find √${N(k * k / 100, 2)}.`, N(k / 10, 1), [N(k / 100, 2), String(k), N(k / 10 + 0.1, 1)], [BI('Pair the digits outwards from the decimal point.', 'දශම තිතේ සිට පිටතට ඉලක්කම් යුගල කරන්න.'), BI(`Ignoring the point, √${k * k} = ${k}; there is one pair after the point, so one decimal place.`, `තිත නොසලකා √${k * k} = ${k}; තිතෙන් පසු එක් යුගලයක් ඇති බැවින් දශමස්ථාන එකකි.`), `${N(k / 10, 1)} × ${N(k / 10, 1)} = ${N(k * k / 100, 2)}`]); }),
  (() => { const k = ri(32, 99), n = k * k; const s = String(n); const first = s.length % 2 ? s.slice(0, 1) : s.slice(0, 2);
    return mc(`In finding √${n} by the division method, what is the first digit of the root?`, String(Math.floor(Math.sqrt(+first))), [String(Math.floor(Math.sqrt(+first)) + 1), String(Math.floor(Math.sqrt(+first)) - 1), first],
      [BI(`Pair the digits from the right; the first (left) pair is ${first}.`, `දකුණේ සිට ඉලක්කම් යුගල කරන්න; පළමු (වම්) යුගලය ${first} වේ.`), BI(`The largest square not more than ${first} is ${Math.floor(Math.sqrt(+first)) ** 2} = ${Math.floor(Math.sqrt(+first))}².`, `${first} ට වඩා වැඩි නොවන විශාලතම වර්ගය ${Math.floor(Math.sqrt(+first)) ** 2} = ${Math.floor(Math.sqrt(+first))}².`), BI(`So the first digit of the root is ${Math.floor(Math.sqrt(+first))}.`, `එබැවින් මූලයේ පළමු ඉලක්කම ${Math.floor(Math.sqrt(+first))}.`)]); })()
];
QB['u2-4'] = () => T(10, i => {
  const k = ri(6, 40), A = k * k;
  if (i % 3 === 0) return mc(`A square field has an area of ${A} m². Find the length of one side.`, U(k, 'm', 0), [U(A / 4, 'm'), U(k * 2, 'm', 0), U(k + 1, 'm', 0)], [BI('Area of a square = side × side, so side = √area.', 'සමචතුරස්‍රයක වර්ගඵලය = පැත්ත × පැත්ත; එබැවින් පැත්ත = √වර්ගඵලය.'), `√${A} = ${k}  (${k} × ${k} = ${A})`, BI(`Side = ${k} m.`, `පැත්ත = ${k} m.`)], DG.rect({ w: '?', h: '', wpx: 220, hpx: 220 }));
  if (i % 3 === 1) return mc(`A square plot has an area of ${A} m². How long is a fence around it?`, U(4 * k, 'm', 0), [U(k, 'm', 0), U(2 * k, 'm', 0), U(A / 4, 'm')], [BI(`Side = √${A} = ${k} m, because ${k} × ${k} = ${A}.`, `පැත්ත = √${A} = ${k} m, මන්ද ${k} × ${k} = ${A}.`), BI('The fence goes round all four sides.', 'වැට පාද හතර වටාම යයි.'), `4 × ${k} = ${4 * k} m`]);
  const t = pick([20, 25, 50]), side = k * t;
  return mc(`A square floor of area ${N(side * side / 10000, 2)} m² is covered with square tiles of side ${t} cm. How many tiles fit along one side?`, String(k), [String(k * k), String(k + 1), String(2 * k)],
    [BI(`Side of the floor = √${N(side * side / 10000, 2)} = ${N(side / 100, 2)} m = ${side} cm.`, `බිමේ පැත්ත = √${N(side * side / 10000, 2)} = ${N(side / 100, 2)} m = ${side} cm.`), BI(`Tiles along one side = ${side} ÷ ${t}.`, `එක් පැත්තක් දිගේ ටයිල් = ${side} ÷ ${t}.`), `= ${k}`]);
});

/* ======================= Unit 3: Fractions ======================= */
const FR = [[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [1, 5], [2, 5], [3, 5], [1, 6], [5, 6], [3, 8]];
QB['u3-1'] = () => T(10, i => {
  const [a, b] = pick(FR); let c, d; do { [c, d] = pick(FR); } while (c === a && d === b);
  const second = [c * (b - a), d * b], left = [b * d - a * d - c * (b - a), b * d];
  const who = pick([['land', 'gives', 'to his son', 'to his daughter', 'is given to his daughter'], ['salary', 'spends', 'on food', 'on transport', 'is spent on transport'], ['money', 'puts', 'in a bank', 'into books', 'is spent on books']]);
  if (i % 2 === 0) return mc(`Of his ${who[0]}, Sunil ${who[1]} ${a}/${b} ${who[2]} and ${c}/${d} of the remainder ${who[3]}. What fraction of the whole ${who[4]}?`,
    fr(...second), [fr(c, d), fr(c, d * b), fr(c * a, d * b), fr(a + c, b + d)], [BI(`Remainder after the first part: 1 − ${a}/${b} = ${fr(b - a, b)}.`, `පළමු කොටසෙන් පසු ඉතිරිය: 1 − ${a}/${b} = ${fr(b - a, b)}.`), BI(`"${c}/${d} of the remainder" means ${c}/${d} × ${fr(b - a, b)}.`, `"ඉතිරියෙන් ${c}/${d}" යනු ${c}/${d} × ${fr(b - a, b)}.`), `${c}/${d} × ${fr(b - a, b)} = ${fr(...second)}`], { viz: 'fracbar', p: { a: [a, b], b: [c, d], caps: ['', '', '', '', ''], result: `${c}/${d} × ${fr(b - a, b)} = ${fr(...second)}`, whole: BI('whole', 'මුළු එකතුව') } });
  return mc(`A tank is full. ${a}/${b} of the water is used, then ${c}/${d} of the remaining water is used. What fraction of the tank is left?`,
    fr(...left), [fr(b - a, b), fr(d - c, d), fr(...second), fr(b * d - a * d - c * d, b * d)], [BI(`After the first use, ${fr(b - a, b)} of the tank is left (1 − ${a}/${b}).`, `පළමු භාවිතයෙන් පසු ටැංකියෙන් ${fr(b - a, b)} ඉතිරි වේ (1 − ${a}/${b}).`), BI(`Second use: ${c}/${d} of ${fr(b - a, b)} = ${fr(...second)} of the tank.`, `දෙවන භාවිතය: ${fr(b - a, b)} න් ${c}/${d} = ටැංකියෙන් ${fr(...second)}.`), `1 − ${a}/${b} − ${fr(...second)} = ${fr(...left)}`]);
});
QB['u3-2'] = () => T(10, i => {
  const [a, b] = pick(FR); const [c, d] = pick(FR);
  const leftN = b * d - a * d - c * (b - a), leftD = b * d;
  const g = gcd(leftN, leftD), ln = leftN / g, ld = leftD / g;
  if (ln <= 0) { const k = ri(2, 9) * 100; return mc(`After spending 3/4 of her money, Nimali has Rs. ${k} left. How much did she have?`, 'Rs. ' + N(4 * k, 0), ['Rs. ' + N(k * 3, 0), 'Rs. ' + N(k / 4, 0), 'Rs. ' + N(k * 4 / 3, 0)], [BI('She spent 3/4, so 1 − 3/4 = 1/4 of her money is left.', 'ඇය 3/4 ක් වියදම් කළ බැවින් මුදලින් 1 − 3/4 = 1/4 ක් ඉතිරි වේ.'), BI(`1/4 of the money = Rs. ${k}.`, `මුදලින් 1/4 = රු. ${k}.`), `4 × ${k} = Rs. ${N(4 * k, 0)}`]); }
  const whole = ld * ri(2, 9) * (i % 2 ? 10 : 100), rem = whole * ln / ld;
  if (i % 3 === 2) return mc(`A man gives ${a}/${b} of his money to his wife and ${c}/${d} of the rest to his son. He has Rs. ${N(rem, 0)} left. How much money did he have?`,
    'Rs. ' + N(whole, 0), ['Rs. ' + N(rem * ld, 0), 'Rs. ' + N(rem * b / (b - a), 0), 'Rs. ' + N(whole / 2, 0)], [BI(`To the wife: ${a}/${b}. Rest: ${fr(b - a, b)}. To the son: ${c}/${d} × ${fr(b - a, b)} = ${fr(c * (b - a), d * b)}.`, `බිරිඳට: ${a}/${b}. ඉතිරිය: ${fr(b - a, b)}. පුතාට: ${c}/${d} × ${fr(b - a, b)} = ${fr(c * (b - a), d * b)}.`), BI(`Fraction left = 1 − ${a}/${b} − ${fr(c * (b - a), d * b)} = ${fr(ln, ld)}.`, `ඉතිරි භාගය = 1 − ${a}/${b} − ${fr(c * (b - a), d * b)} = ${fr(ln, ld)}.`), BI(`${fr(ln, ld)} of the money is Rs. ${N(rem, 0)}, so the whole = ${N(rem, 0)} ÷ ${fr(ln, ld)}.`, `මුදලින් ${fr(ln, ld)} ක් රු. ${N(rem, 0)} බැවින් මුළු මුදල = ${N(rem, 0)} ÷ ${fr(ln, ld)}.`), `= ${N(rem, 0)} × ${ld}/${ln} = Rs. ${N(whole, 0)}`]);
  const part = whole * a / b;
  return mc(`${a}/${b} of a sum of money is Rs. ${N(part, 0)}. Find the whole sum.`, 'Rs. ' + N(whole, 0), ['Rs. ' + N(part * a / b, 0), 'Rs. ' + N(part * b, 0), 'Rs. ' + N(part + whole / b, 0)],
    [BI(`${a}/${b} of the whole = Rs. ${N(part, 0)}, so 1/${b} of the whole = ${N(part, 0)} ÷ ${a} = ${N(part / a, 0)}.`, `මුළු මුදලින් ${a}/${b} = රු. ${N(part, 0)}; එබැවින් 1/${b} = ${N(part, 0)} ÷ ${a} = ${N(part / a, 0)}.`), `whole = ${b} × ${N(part / a, 0)} = Rs. ${N(whole, 0)}`]);
});

/* ======================= Unit 4: Binomial Expressions ======================= */
QB['u4-1'] = () => [
  ...T(7, () => {
    const a = nz(-9, 9), b = nz(-9, 9);
    return mc(`Expand ${fac(1, a)}${fac(1, b)}.`, poly([1, a + b, a * b]), [poly([1, a - b, a * b]), poly([1, a + b, -a * b]), poly([1, 0, a * b]), poly([1, a * b, a + b])],
      [BI('Multiply each term of the first bracket by each term of the second.', 'පළමු වරහනේ සෑම පදයක්ම දෙවන වරහනේ සෑම පදයකින්ම ගුණ කරන්න.'), `x × x = x²,  x × (${b}) = ${poly([b, 0])},  (${a}) × x = ${poly([a, 0])},  (${a}) × (${b}) = ${a * b}`, BI(`Collect the x terms: ${poly([a, 0])} ${sg(b)}x = ${poly([a + b, 0]) || '0'}.`, `x පද එකතු කරන්න: ${poly([a, 0])} ${sg(b)}x = ${poly([a + b, 0]) || '0'}.`), `= ${poly([1, a + b, a * b])}`], { viz: 'area', p: a > 0 && b > 0 ? { mode: 'product', a, b } : { mode: 'product', a: 3, b: 2 } });
  }),
  ...T(3, () => {
    const m = ri(2, 4), a = nz(-6, 6), b = nz(-6, 6);
    return mc(`Expand ${fac(m, a)}${fac(1, b)}.`, poly([m, m * b + a, a * b]), [poly([m, m * a + b, a * b]), poly([m, a + b, a * b]), poly([m * m, m * b + a, a * b])],
      [BI('Multiply each term of the first bracket by each term of the second.', 'පළමු වරහනේ සෑම පදයක්ම දෙවන වරහනේ සෑම පදයකින්ම ගුණ කරන්න.'), `${m}x × x = ${m}x²,  ${m}x × (${b}) = ${poly([m * b, 0])},  (${a}) × x = ${poly([a, 0])},  (${a}) × (${b}) = ${a * b}`, `= ${poly([m, m * b + a, a * b])}`]);
  })
];
QB['u4-2'] = () => [
  ...T(6, () => { const a = ri(1, 12); return mc(`Expand (x + ${a})².`, poly([1, 2 * a, a * a]), [poly([1, 0, a * a]), poly([1, a, a * a]), poly([1, 2 * a, 2 * a])], [BI('Use (a + b)² = a² + 2ab + b².', '(a + b)² = a² + 2ab + b² භාවිත කරන්න.'), `(x + ${a})² = x² + 2 × x × ${a} + ${a}²`, `= ${poly([1, 2 * a, a * a])}`], { viz: 'area', p: { mode: 'square', a: Math.min(a, 6), b: 2 } }); }),
  ...T(2, () => { const m = ri(2, 5), a = ri(1, 6); return mc(`Expand (${m}x + ${a})².`, poly([m * m, 2 * m * a, a * a]), [poly([m * m, m * a, a * a]), poly([m, 2 * m * a, a * a]), poly([m * m, 0, a * a])], [BI(`Use (a + b)² = a² + 2ab + b² with a = ${m}x and b = ${a}.`, `(a + b)² = a² + 2ab + b² හි a = ${m}x සහ b = ${a} ආදේශ කරන්න.`), `(${m}x)² + 2(${m}x)(${a}) + ${a}²`, `= ${poly([m * m, 2 * m * a, a * a])}`]); }),
  ...T(2, () => { const n = pick([21, 31, 41, 51, 61, 102, 103]), base = Math.floor(n / 10) * 10, e = n - base; return mc(`Use (a + b)² to find ${n}².`, N(n * n, 0), [N(base * base + e * e, 0), N(n * n + 10, 0), N(base * base + base * e + e * e, 0)], [BI(`Write ${n} = ${base} + ${e}.`, `${n} = ${base} + ${e} ලෙස ලියන්න.`), `(${base} + ${e})² = ${base}² + 2 × ${base} × ${e} + ${e}²`, `= ${base * base} + ${2 * base * e} + ${e * e} = ${N(n * n, 0)}`]); })
];
QB['u4-3'] = () => [
  ...T(6, () => { const a = ri(1, 12); return mc(`Expand (x − ${a})².`, poly([1, -2 * a, a * a]), [poly([1, 0, -a * a]), poly([1, -2 * a, -a * a]), poly([1, 2 * a, a * a])], [BI('Use (a − b)² = a² − 2ab + b².', '(a − b)² = a² − 2ab + b² භාවිත කරන්න.'), `(x − ${a})² = x² − 2 × x × ${a} + ${a}²`, `= ${poly([1, -2 * a, a * a])}`]); }),
  ...T(2, () => { const m = ri(2, 5), a = ri(1, 6); return mc(`Expand (${m}x − ${a})².`, poly([m * m, -2 * m * a, a * a]), [poly([m * m, 0, -a * a]), poly([m * m, -m * a, a * a]), poly([m * m, 2 * m * a, a * a])], [BI(`Use (a − b)² = a² − 2ab + b² with a = ${m}x and b = ${a}.`, `(a − b)² = a² − 2ab + b² හි a = ${m}x සහ b = ${a} ආදේශ කරන්න.`), `(${m}x)² − 2(${m}x)(${a}) + ${a}²`, `= ${poly([m * m, -2 * m * a, a * a])}`]); }),
  ...T(2, () => { const n = pick([99, 98, 49, 39, 29, 19, 97]), base = Math.ceil(n / 10) * 10, e = base - n; return mc(`Use (a − b)² to find ${n}².`, N(n * n, 0), [N(base * base - e * e, 0), N(n * n - 100, 0), N(base * base + 2 * base * e + e * e, 0)], [BI(`Write ${n} = ${base} − ${e}.`, `${n} = ${base} − ${e} ලෙස ලියන්න.`), `(${base} − ${e})² = ${base}² − 2 × ${base} × ${e} + ${e}²`, `= ${base * base} − ${2 * base * e} + ${e * e} = ${N(n * n, 0)}`]); })
];

/* ======================= Unit 5: Congruence ======================= */
const CASE_TXT = {
  SAS: ['AB = PQ, ∠A = ∠P, AC = PR', 'BC = QR, ∠B = ∠Q, AB = PQ', 'CA = RP, ∠C = ∠R, CB = RQ'],
  ASA: ['∠B = ∠Q, BC = QR, ∠C = ∠R', '∠A = ∠P, AB = PQ, ∠B = ∠Q'],
  AAS: ['∠A = ∠P, ∠B = ∠Q, BC = QR', '∠B = ∠Q, ∠C = ∠R, AB = PQ'],
  SSS: ['AB = PQ, BC = QR, CA = RP'],
  RHS: ['∠B = ∠Q = 90°, AC = PR, AB = PQ', '∠C = ∠R = 90°, AB = PQ, BC = QR'],
  none: ['∠A = ∠P, ∠B = ∠Q, ∠C = ∠R', 'AB = PQ, AC = PR, ∠B = ∠Q (not between the sides)']
};
const CASE_ANS = { SAS: 'SAS', ASA: 'ASA', AAS: 'AAS', SSS: 'SSS', RHS: 'RHS', none: 'Not enough to prove congruence' };
function caseQ(cs) {
  const txt = pick(CASE_TXT[cs]);
  const all = ['SAS', 'ASA', 'AAS', 'SSS', 'RHS', 'Not enough to prove congruence'].filter(x => x !== CASE_ANS[cs]);
  return mc(`In △ABC and △PQR: ${txt}. Which case shows the triangles are congruent?`, CASE_ANS[cs], shuffle(all).slice(0, 3),
    cs === 'none' ? [BI('Look at what is given: ' + txt + '.', 'දී ඇති දේ බලන්න: ' + txt + '.', 'தரப்பட்டவற்றைப் பார்க்க: ' + txt + '.'), BI('Three equal angles (AAA) only give the same shape, and two sides with an angle that is not between them (SSA) can give two different triangles.', 'සමාන කෝණ තුනකින් (කෝ.කෝ.කෝ.) ලැබෙන්නේ එකම හැඩය පමණි; පාද දෙකක් සහ ඒවා අතර නොවන කෝණයකින් (පා.පා.කෝ.) වෙනස් ත්‍රිකෝණ දෙකක් ලැබිය හැක.'), BI('So this is not enough to prove congruence.', 'එබැවින් අංගසමතාව සාධනයට මෙය ප්‍රමාණවත් නොවේ.')] : [BI('List what is equal: ' + txt + '.', 'සමාන දේ ලැයිස්තුගත කරන්න: ' + txt + '.', 'சமமானவற்றை எழுதுக: ' + txt + '.'), { SAS: BI('Two sides and the angle between them (the included angle): SAS.', 'පාද දෙකක් සහ ඒවා අතර කෝණය (අන්තර්ගත කෝණය): පා.කෝ.පා.'), ASA: BI('Two angles and the side between them: ASA.', 'කෝණ දෙකක් සහ ඒවා අතර පාදය: කෝ.පා.කෝ.'), AAS: BI('Two angles and a side that is not between them: AAS.', 'කෝණ දෙකක් සහ ඒවා අතර නොවන පාදයක්: කෝ.කෝ.පා.'), SSS: BI('All three pairs of sides: SSS.', 'පාද යුගල තුනම: පා.පා.පා.'), RHS: BI('A right angle, the hypotenuse and one other side: RHS.', 'ඍජුකෝණයක්, කර්ණය සහ තවත් පාදයක්: කර්ණ.පා.') }[cs]], { viz: 'congruence', p: { case: cs === 'none' ? 'SAS' : cs }, t: 0.6 });
}
QB['u5-1'] = () => [
  ...T(5, () => caseQ('SAS')), caseQ(pick(['ASA', 'SSS'])), caseQ('none'),
  mc('Congruent triangles always have', 'equal corresponding sides and angles', ['equal angles but different sides', 'the same area but different shapes', 'only one equal side'], [BI('Congruent triangles are exactly the same shape and size: one fits exactly on the other.', 'අංගසම ත්‍රිකෝණ හැඩයෙන් හා ප්‍රමාණයෙන් සමාන ය: එකක් අනෙක මත හරියටම ගැළපේ.'), BI('So all corresponding sides and all corresponding angles are equal.', 'එබැවින් සියලු අනුරූප පාද සහ සියලු අනුරූප කෝණ සමාන වේ.')]),
  mc('In SAS, the angle must be', 'between the two given sides', ['opposite one of the sides', 'a right angle', 'any angle'], [BI('In SAS the angle must be the included angle, the one formed by the two given sides.', 'පා.කෝ.පා. හි කෝණය අන්තර්ගත කෝණය විය යුතු ය; එනම් දී ඇති පාද දෙකෙන් සෑදෙන කෝණයයි.'), BI('An angle that is not between the sides (SSA) does not fix the triangle.', 'පාද අතර නොවන කෝණයකින් (පා.පා.කෝ.) ත්‍රිකෝණය නිශ්චිත නොවේ.')]),
  mc('If △ABC ≡ △PQR, which side equals BC?', 'QR', ['PQ', 'PR', 'AB'], [BI('The order of letters shows which vertices match: A ↔ P, B ↔ Q, C ↔ R.', 'අක්ෂරවල පිළිවෙළින් ගැළපෙන ශීර්ෂ පෙන්වයි: A ↔ P, B ↔ Q, C ↔ R.'), BI('So side BC matches side QR.', 'එබැවින් BC පාදය QR පාදයට ගැළපේ.')])
];
QB['u5-2'] = () => [
  ...T(3, () => caseQ('ASA')), ...T(3, () => caseQ('AAS')), caseQ('none'),
  mc('Why does AAS work as well as ASA?', 'If two angles are equal, the third angles are equal too', ['Because all triangles are similar', 'Because the sides are parallel', 'It only works for right triangles'], [BI('The angles of a triangle add to 180°.', 'ත්‍රිකෝණයක කෝණවල එකතුව 180° වේ.'), BI('If two pairs of angles are equal, the third pair is equal too.', 'කෝණ යුගල දෙකක් සමාන නම් තුන්වන යුගලය ද සමාන වේ.'), BI('Then the given side lies between two equal angles, so AAS becomes ASA.', 'එවිට දී ඇති පාදය සමාන කෝණ දෙකක් අතර පිහිටන බැවින් කෝ.කෝ.පා., කෝ.පා.කෝ. බවට පත් වේ.')]),
  mc('Two triangles have all three angles equal. They must be', 'the same shape, but not necessarily the same size', ['congruent', 'right-angled', 'isosceles'], [BI('Equal angles fix the shape of a triangle but not its size.', 'සමාන කෝණවලින් ත්‍රිකෝණයක හැඩය නිශ්චිත වන නමුත් ප්‍රමාණය නොවේ.'), BI('A small and a large triangle can have the same angles, so they are not always congruent.', 'කුඩා සහ විශාල ත්‍රිකෝණයකට එකම කෝණ තිබිය හැකි බැවින් ඒවා සැමවිටම අංගසම නොවේ.')]),
  (() => { const a = ri(35, 70), b = ri(40, 75); return mc(`In △ABC and △PQR, ∠A = ∠P = ${a}°, ∠B = ∠Q = ${b}° and AB = PQ. Find ∠R.`, 180 - a - b + '°', [a + b + '°', 180 - a + '°', 90 - a + '°'], [BI('The triangles are congruent (ASA), so ∠R = ∠C.', 'ත්‍රිකෝණ අංගසම ය (කෝ.පා.කෝ.); එබැවින් ∠R = ∠C.'), BI('Angles in a triangle add to 180°.', 'ත්‍රිකෝණයක කෝණවල එකතුව 180° වේ.'), `∠R = 180° − ${a}° − ${b}° = ${180 - a - b}°`]); })()
];
QB['u5-3'] = () => [
  ...T(4, () => caseQ('SSS')), caseQ(pick(['SAS', 'AAS'])), caseQ('none'),
  mc('ABCD is a rhombus. Which triangles are congruent by SSS?', '△ABC and △ADC', ['△ABD and △ACD', '△ABC and △ABD', 'none'], [BI('All sides of a rhombus are equal: AB = AD and BC = DC.', 'රොම්බසයක සියලු පාද සමාන ය: AB = AD සහ BC = DC.'), BI('AC is a common side of △ABC and △ADC.', 'AC, △ABC සහ △ADC යන දෙකටම පොදු පාදයකි.'), BI('Three pairs of equal sides: SSS.', 'සමාන පාද යුගල තුනක්: පා.පා.පා.')], DG.F({ A: [320, 50], B: [540, 200], C: [320, 350], D: [100, 200] }, [['poly', 'ABCD'], ['seg', 'AC', { stroke: C.coral, sw: 3 }], ['tick', 'AB', 1], ['tick', 'BC', 1], ['tick', 'CD', 1], ['tick', 'DA', 1], ['lab', 'ABCD']], [320, 200])),
  mc('Why is a triangular frame rigid while a square frame is not?', 'Three sides fix a triangle (SSS)', ['Triangles are smaller', 'Squares have right angles', 'Triangles have equal angles'], [BI('Three side lengths fix exactly one triangle (SSS), so a triangular frame cannot change shape.', 'පාද දිග තුනකින් හරියටම එක් ත්‍රිකෝණයක් නිශ්චිත වේ (පා.පා.පා.); එබැවින් ත්‍රිකෝණාකාර රාමුවක හැඩය වෙනස් කළ නොහැක.'), BI('Four sides do not fix a quadrilateral: a square can be pushed into a rhombus.', 'පාද හතරකින් චතුරස්‍රයක් නිශ්චිත නොවේ: සමචතුරස්‍රයක් රොම්බසයක් බවට තල්ලු කළ හැක.')]),
  (() => { const s = [ri(4, 9), ri(5, 10), ri(6, 11)]; return mc(`△ABC ≡ △PQR (SSS) with AB = ${s[0]} cm, BC = ${s[1]} cm, CA = ${s[2]} cm. Find QR.`, s[1] + ' cm', [s[0] + ' cm', s[2] + ' cm', s[0] + s[1] + ' cm'], [BI('In △ABC ≡ △PQR, B ↔ Q and C ↔ R.', '△ABC ≡ △PQR හි B ↔ Q සහ C ↔ R.'), BI(`So QR = BC = ${s[1]} cm.`, `එබැවින් QR = BC = ${s[1]} cm.`)]); })(),
  mc('In the SSS case, how many pairs of equal sides are needed?', '3', ['1', '2', '4'], [BI('SSS means side, side, side: all three pairs of sides must be equal.', 'පා.පා.පා. යනු පාදය, පාදය, පාදය: පාද යුගල තුනම සමාන විය යුතු ය.')])
];
QB['u5-4'] = () => [
  ...T(4, () => caseQ('RHS')), caseQ('SAS'),
  mc('In RHS, H stands for', 'Hypotenuse', ['Height', 'Half', 'Horizontal'], [BI('R = right angle, H = hypotenuse, S = side.', 'ඍජුකෝණය, කර්ණය සහ පාදය.'), BI('The hypotenuse is the side opposite the right angle.', 'කර්ණය යනු ඍජුකෝණයට සම්මුඛ පාදයයි.')]),
  mc('RHS can only be used when', 'both triangles have a right angle', ['both triangles are isosceles', 'all sides are equal', 'the triangles are equilateral'], [BI('RHS uses a right angle and the hypotenuse.', 'කර්ණ.පා. අවස්ථාවේදී ඍජුකෝණයක් සහ කර්ණය භාවිත වේ.'), BI('So both triangles must be right-angled.', 'එබැවින් ත්‍රිකෝණ දෙකම ඍජුකෝණික විය යුතු ය.')]),
  mc('In right triangle ABC (∠B = 90°), the hypotenuse is', 'AC', ['AB', 'BC', 'none'], [BI('The hypotenuse is the side opposite the right angle.', 'කර්ණය යනු ඍජුකෝණයට සම්මුඛ පාදයයි.'), BI('The right angle is at B, and the side opposite B is AC.', 'ඍජුකෝණය B හි ඇති අතර B ට සම්මුඛ පාදය AC වේ.')], DG.tri({ right: 'B', sides: { CA: BI('hypotenuse', 'කර්ණය') } })),
  (() => { const k = pick([[3, 4, 5], [5, 12, 13], [6, 8, 10]]); return mc(`△ABC ≡ △PQR (RHS), ∠B = ∠Q = 90°, AB = ${k[0]} cm and AC = ${k[2]} cm. Find QR.`, k[1] + ' cm', [k[0] + ' cm', k[2] + ' cm', k[0] + k[2] + ' cm'], [BI('The triangles are congruent (RHS), so QR = BC.', 'ත්‍රිකෝණ අංගසම ය (කර්ණ.පා.); එබැවින් QR = BC.'), BI('Find BC with Pythagoras in △ABC (AC is the hypotenuse).', '△ABC හි පයිතගරස් ප්‍රමේයයෙන් BC සොයන්න (AC කර්ණයයි).'), `BC = √(${k[2]}² − ${k[0]}²) = √${k[2] ** 2 - k[0] ** 2} = ${k[1]} cm`], DG.tri({ right: 'B', sides: { AB: k[0] + ' cm', CA: k[2] + ' cm', BC: '?' } })); })(),
  mc('AD is perpendicular to BC in isosceles △ABC (AB = AC). Which case shows △ABD ≡ △ACD?', 'RHS', ['SSS', 'AAS', 'Not enough'], [BI('AD ⊥ BC, so ∠ADB = ∠ADC = 90° (R).', 'AD ⊥ BC බැවින් ∠ADB = ∠ADC = 90° (ඍජුකෝණය).'), BI('The hypotenuses are AB = AC (H), and AD is a common side (S).', 'කර්ණ AB = AC වන අතර AD පොදු පාදයකි.'), BI('So △ABD ≡ △ACD by RHS.', 'එබැවින් කර්ණ.පා. අවස්ථාවෙන් △ABD ≡ △ACD.')], DG.perp({ ax: 315, sides: {} }))
];

/* ======================= Unit 6: Area ======================= */
QB['u6-1'] = () => [
  ...T(7, () => { const r = pick([7, 14, 21, 28, 3.5]), th = pick(TH), A = (th / 360) * PI * r * r;
    return mc(`Find the area of a sector with radius ${r} cm and angle ${th}°. (π = 22/7)`, U(A, 'cm²'), [U((th / 360) * 2 * PI * r, 'cm²'), U(A * 2, 'cm²'), U(PI * r * r, 'cm²')], [BI('Area of a sector = θ/360 × πr².', 'කේන්ද්‍රික ඛණ්ඩයක වර්ගඵලය = θ/360 × πr².'), `= ${th}/360 × 22/7 × ${r} × ${r}`, BI(`The whole circle is ${N(PI * r * r)} cm², and ${th}/360 of it is ${N(A)} cm².`, `සම්පූර්ණ වෘත්තය ${N(PI * r * r)} cm²; එයින් ${th}/360 ක් ${N(A)} cm².`)], DG.sector({ r: r + ' cm', th })); }),
  ...T(2, () => { const r = pick([7, 14]), th = pick([45, 90, 120, 180]), A = (th / 360) * PI * r * r;
    return mc(`A sector of radius ${r} cm has area ${N(A)} cm². Find its angle.`, th + '°', [th * 2 + '°', th / 2 + '°', 360 - th + '°'], [BI(`Area of the whole circle = 22/7 × ${r}² = ${N(PI * r * r)} cm².`, `සම්පූර්ණ වෘත්තයේ වර්ගඵලය = 22/7 × ${r}² = ${N(PI * r * r)} cm².`), BI(`The sector is ${N(A)} ÷ ${N(PI * r * r)} of the circle.`, `කේන්ද්‍රික ඛණ්ඩය වෘත්තයෙන් ${N(A)} ÷ ${N(PI * r * r)} කි.`), `θ = ${N(A)} ÷ ${N(PI * r * r)} × 360 = ${th}°`], DG.sector({ r: r + ' cm', th, angL: 'θ' })); }),
  mc('A sector has angle 90°. What fraction of the circle is it?', '1/4', ['1/2', '1/3', '1/90'], [BI('A full turn is 360°.', 'සම්පූර්ණ භ්‍රමණයක් 360° වේ.'), '90/360 = 1/4'], DG.sector({ th: 90 }))
];
QB['u6-2'] = () => T(10, i => {
  const k = i % 4;
  if (k === 0) { const a = pick([14, 28]), A = a * a - PI * a * a / 4; return mc(`A quarter circle of radius ${a} cm is cut from a ${a} cm square. Find the area left.`, U(A, 'cm²'), [U(PI * a * a / 4, 'cm²'), U(a * a, 'cm²'), U(a * a - PI * a * a / 2, 'cm²')], [BI(`Area of the square = ${a} × ${a} = ${a * a} cm².`, `සමචතුරස්‍රයේ වර්ගඵලය = ${a} × ${a} = ${a * a} cm².`), BI(`Quarter circle = ¼ × 22/7 × ${a}² = ${N(PI * a * a / 4)} cm².`, `වෘත්ත පාදකය = ¼ × 22/7 × ${a}² = ${N(PI * a * a / 4)} cm².`), `${a * a} − ${N(PI * a * a / 4)} = ${N(A)} cm²`], DG.F({ A: [180, 340], B: [440, 340], C: [440, 80], D: [180, 80] }, [['poly', 'ABCD', { fill: C.greenL }], ['raw', S.sector(180, 340, 260, 0, 90, { fill: '#fff' })], ['arc', 'A', 260, 0, 90, { stroke: C.coral }], ['side', 'AB', a + ' cm']], [310, 210])); }
  if (k === 1) { const w = pick([14, 28]), h = ri(5, 20), A = w * h + PI * (w / 2) ** 2 / 2; return mc(`A ${w} cm × ${h} cm rectangle has a semicircle on one ${w} cm side. Find the total area.`, U(A, 'cm²'), [U(w * h, 'cm²'), U(w * h + PI * (w / 2) ** 2, 'cm²'), U(w * h - PI * (w / 2) ** 2 / 2, 'cm²')], [BI(`Rectangle: ${w} × ${h} = ${w * h} cm².`, `ඍජුකෝණාස්‍රය: ${w} × ${h} = ${w * h} cm².`), BI(`Semicircle: radius = ${w} ÷ 2 = ${w / 2} cm, area = ½ × 22/7 × ${w / 2}² = ${N(PI * (w / 2) ** 2 / 2)} cm².`, `අර්ධ වෘත්තය: අරය = ${w} ÷ 2 = ${w / 2} cm, වර්ගඵලය = ½ × 22/7 × ${w / 2}² = ${N(PI * (w / 2) ** 2 / 2)} cm².`), `${w * h} + ${N(PI * (w / 2) ** 2 / 2)} = ${N(A)} cm²`], DG.F({ A: [180, 340], B: [460, 340], C: [460, 200], D: [180, 200] }, [['raw', S.path('M180,200 A140,140 0 0 1 460,200', { fill: C.blueL, stroke: C.ink, sw: 2.6 })], ['poly', 'ABCD', { fill: '#F3F6FB' }], ['side', 'AB', w + ' cm'], ['side', 'BC', h + ' cm']], [320, 260])); }
  if (k === 2) { const R = pick([14, 21, 28]), r = 7, A = PI * (R * R - r * r); return mc(`Find the area of the ring between circles of radius ${R} cm and ${r} cm.`, U(A, 'cm²'), [U(PI * (R - r) ** 2, 'cm²'), U(PI * R * R, 'cm²'), U(2 * PI * (R - r), 'cm²')], [BI('Ring = big circle − small circle.', 'වළල්ල = විශාල වෘත්තය − කුඩා වෘත්තය.'), `22/7 × ${R}² − 22/7 × ${r}² = 22/7 × (${R * R} − ${r * r})`, `= 22/7 × ${R * R - r * r} = ${N(A)} cm²`], DG.F({ O: [320, 200], P: [320 + 160, 200], Q: [320, 200 - 90] }, [['circ', 'O', 160, { fill: C.blueL }], ['circ', 'O', 90, { fill: '#fff' }], ['seg', 'OP', { stroke: C.coral }], ['seg', 'OQ', { stroke: C.blue }], ['side', 'OP', R + ' cm', { in: true, d: 14 }], ['side', 'OQ', r + ' cm', { d: 30 }], ['dot', 'O']], [320, 200])); }
  const w = pick([14, 28]), h = ri(15, 30), A = w * h - PI * (w / 2) ** 2 / 2; return mc(`A semicircle of diameter ${w} cm is cut out of a ${w} cm × ${h} cm rectangle. Find the remaining area.`, U(A, 'cm²'), [U(w * h, 'cm²'), U(w * h - PI * (w / 2) ** 2, 'cm²'), U(w * h + PI * (w / 2) ** 2 / 2, 'cm²')], [BI(`Rectangle: ${w} × ${h} = ${w * h} cm².`, `ඍජුකෝණාස්‍රය: ${w} × ${h} = ${w * h} cm².`), BI(`Semicircle cut out: radius ${w / 2} cm, area = ½ × 22/7 × ${w / 2}² = ${N(PI * (w / 2) ** 2 / 2)} cm².`, `කපා ඉවත් කළ අර්ධ වෘත්තය: අරය ${w / 2} cm, වර්ගඵලය = ½ × 22/7 × ${w / 2}² = ${N(PI * (w / 2) ** 2 / 2)} cm².`), `${w * h} − ${N(PI * (w / 2) ** 2 / 2)} = ${N(A)} cm²`]);
});

/* ======================= Unit 7: Factors ======================= */
QB['u7-1'] = () => T(10, () => {
  let p, q; do { p = nz(-9, 9); q = nz(-9, 9); } while (p + q === 0);
  return mc(`Factorise ${poly([1, p + q, p * q])}.`, fac(1, p) + fac(1, q), facOpts([1, p, 1, q], [[1, -p, 1, -q], [1, p, 1, -q], [1, -p, 1, q], [1, p * q, 1, 1], [1, p + q, 1, 1], [1, p + 1, 1, q - 1]]),
    [BI(`Find two numbers whose product is ${p * q} and whose sum is ${p + q}.`, `ගුණිතය ${p * q} ද එකතුව ${p + q} ද වන සංඛ්‍යා දෙකක් සොයන්න.`), BI(`They are ${p} and ${q}: ${p} × ${q} = ${p * q} and ${p} + ${q} = ${p + q}.`, `ඒවා ${p} සහ ${q}: ${p} × ${q} = ${p * q} සහ ${p} + ${q} = ${p + q}.`), `${poly([1, p + q, p * q])} = ${fac(1, p)}${fac(1, q)}`]);
});
QB['u7-2'] = () => T(10, () => {
  let m, n, p, q;
  do { m = ri(1, 4); n = ri(2, 4); p = nz(-7, 7); q = nz(-7, 7); } while (gcd(m, p) > 1 || gcd(n, q) > 1);
  const ex = poly([m * n, m * q + n * p, p * q]);
  return mc(`Factorise ${ex}.`, fac(m, p) + fac(n, q), facOpts([m, p, n, q], [[m, q, n, p], [m, -p, n, -q], [m * n, p, 1, q], [m, p, n, -q], [m, -p, n, q], [m, q, n, -p], [1, p, m * n, q]]),
    [BI(`Multiply the first and last coefficients: ${m * n} × ${p * q} = ${m * n * p * q}.`, `පළමු සහ අවසාන සංගුණක ගුණ කරන්න: ${m * n} × ${p * q} = ${m * n * p * q}.`), BI(`Find two numbers with product ${m * n * p * q} and sum ${m * q + n * p}: ${m * q} and ${n * p}. Split the middle term with them.`, `ගුණිතය ${m * n * p * q} ද එකතුව ${m * q + n * p} ද වන සංඛ්‍යා දෙක සොයන්න: ${m * q} සහ ${n * p}. ඒවායෙන් මැද පදය බෙදන්න.`), BI('Group in pairs and take out common factors.', 'යුගල වශයෙන් කාණ්ඩ කර පොදු සාධක පිටතට ගන්න.'), `${ex} = ${fac(m, p)}${fac(n, q)}`]);
});
QB['u7-3'] = () => T(10, () => {
  const k = ri(1, 7), m = ri(1, 12), kx = k === 1 ? 'x' : k + 'x';
  return mc(`Factorise ${k * k === 1 ? '' : k * k}x² − ${m * m}.`, fac(k, m) + fac(k, -m), facOpts([k, m, k, -m], [[k, -m, k, -m], [k, m, k, m], [k * k, m, 1, -m], [k, m * m, k, -1], [k, m, 1, -m * k]]),
    [BI('This is a difference of two squares: a² − b² = (a + b)(a − b).', 'මෙය වර්ග දෙකක අන්තරයකි: a² − b² = (a + b)(a − b).'), `${k * k === 1 ? '' : k * k}x² = (${kx})²,  ${m * m} = ${m}²`, `= (${kx} + ${m})(${kx} − ${m})`]);
});
QB['u7-4'] = () => [
  ...T(5, () => { const c = ri(2, 7), m = ri(1, 9); return mc(`Factorise completely: ${c}x² − ${c * m * m}.`, `${c}(x + ${m})(x − ${m})`, [`${c}(x² − ${m * m})`, `${c}(x − ${m})²`, `(${c}x + ${m})(x − ${c * m})`], [BI(`First take out the common factor ${c}.`, `පළමුව පොදු සාධකය ${c} පිටතට ගන්න.`), `${c}x² − ${c * m * m} = ${c}(x² − ${m * m})`, BI(`x² − ${m * m} is a difference of two squares: (x + ${m})(x − ${m}).`, `x² − ${m * m} වර්ග දෙකක අන්තරයකි: (x + ${m})(x − ${m}).`), `= ${c}(x + ${m})(x − ${m})`]); }),
  ...T(5, () => { const a = ri(51, 99), b = a - 2 * ri(1, 10); return mc(`Find ${a}² − ${b}² without a calculator.`, N(a * a - b * b, 0), [N((a - b) ** 2, 0), N(a * a + b * b, 0), N((a + b) * (a - b) + 10, 0)], [BI('Use a² − b² = (a + b)(a − b).', 'a² − b² = (a + b)(a − b) භාවිත කරන්න.'), `${a}² − ${b}² = (${a} + ${b})(${a} − ${b})`, `= ${a + b} × ${a - b} = ${N(a * a - b * b, 0)}`]); })
];

/* ======================= Unit 8: Triangles I ======================= */
QB['u8-1'] = () => T(10, i => {
  if (i % 2) { const a = ri(20, 160); return mc(`An interior angle of a triangle is ${a}°. Find the exterior angle next to it.`, 180 - a + '°', [a + '°', 360 - a + '°', 90 - a / 2 + '°'], [BI('The interior angle and the exterior angle next to it lie on a straight line.', 'අභ්‍යන්තර කෝණය සහ එයට යාබද බාහිර කෝණය සරල රේඛාවක් මත පිහිටයි.'), BI('So they add up to 180°.', 'එබැවින් ඒවායේ එකතුව 180° වේ.'), `180° − ${a}° = ${180 - a}°`]); }
  const a = ri(30, 80), b = ri(30, 80), c = 180 - a - b;
  return mc(`Two angles of a triangle are ${a}° and ${b}°. Find the exterior angle at the third vertex.`, 180 - c + '°', [c + '°', 360 - a - b + '°', Math.abs(a - b) + '°'], [BI(`Third angle = 180° − ${a}° − ${b}° = ${c}°.`, `තුන්වන කෝණය = 180° − ${a}° − ${b}° = ${c}°.`), BI('The exterior angle at that vertex is on a straight line with it.', 'එම ශීර්ෂයේ බාහිර කෝණය එය සමඟ සරල රේඛාවක් මත ඇත.'), `180° − ${c}° = ${180 - c}°`, BI(`Check: it equals the sum of the other two angles, ${a}° + ${b}° = ${a + b}°.`, `පරීක්ෂාව: එය අනෙක් කෝණ දෙකේ එකතුවට සමාන ය, ${a}° + ${b}° = ${a + b}°.`)], DG.tri({ angles: { A: a + '°', B: b + '°' }, extra: [['seg', [[520, 330], [620, 330]]]] }));
});
QB['u8-2'] = () => T(10, i => {
  const a = ri(25, 75), b = ri(25, 75);
  if (i % 3 === 0) return mc(`The interior opposite angles are ${a}° and ${b}°. Find the exterior angle.`, a + b + '°', [180 - a - b + '°', Math.abs(a - b) + '°', 360 - a - b + '°'], [BI('An exterior angle of a triangle equals the sum of the two interior opposite angles.', 'ත්‍රිකෝණයක බාහිර කෝණයක් අභ්‍යන්තර සම්මුඛ කෝණ දෙකේ එකතුවට සමාන වේ.'), `${a}° + ${b}° = ${a + b}°`], DG.tri({ angles: { A: a + '°', B: b + '°' }, extra: [['seg', [[520, 330], [620, 330]]], ['txt', 560, 300, '?', { fill: C.blue }]] }));
  if (i % 3 === 1) return mc(`An exterior angle of a triangle is ${a + b}°. One interior opposite angle is ${a}°. Find the other.`, b + '°', [a + b + '°', 180 - a - b + '°', 180 - b + '°'], [BI('Exterior angle = sum of the two interior opposite angles.', 'බාහිර කෝණය = අභ්‍යන්තර සම්මුඛ කෝණ දෙකේ එකතුව.'), `${a + b}° = ${a}° + ?`, `? = ${a + b}° − ${a}° = ${b}°`]);
  const x = ri(15, 35), k = ri(5, 20);
  return mc(`An exterior angle is 3x°. The interior opposite angles are x° and (x + ${k})°. Find x.`, String(k), [String(x), String(2 * k), String(3 * k)], [BI('Exterior angle = sum of the two interior opposite angles.', 'බාහිර කෝණය = අභ්‍යන්තර සම්මුඛ කෝණ දෙකේ එකතුව.'), `3x = x + (x + ${k})  ⇒  3x = 2x + ${k}`, `x = ${k}`]);
});
QB['u8-3'] = () => T(10, i => {
  if (i % 3 === 2) { const [p, q, r] = pick([[1, 2, 3], [2, 3, 4], [1, 1, 2], [3, 4, 5], [2, 3, 5], [1, 3, 5], [4, 5, 9]]), k = 180 / (p + q + r);
    return mc(`The angles of a triangle are in the ratio ${p} : ${q} : ${r}. Find the largest angle.`, N(r * k, 1) + '°', [N(q * k, 1) + '°', N(p * k, 1) + '°', N(r * 20, 1) + '°'], [BI(`Total parts = ${p} + ${q} + ${r} = ${p + q + r}; they share 180°.`, `මුළු කොටස් = ${p} + ${q} + ${r} = ${p + q + r}; ඒවා 180° බෙදා ගනී.`), `1 part = 180° ÷ ${p + q + r} = ${N(k, 2)}°`, BI(`Largest angle = ${r} parts = ${r} × ${N(k, 2)} = ${N(r * k, 1)}°.`, `විශාලතම කෝණය = කොටස් ${r} = ${r} × ${N(k, 2)} = ${N(r * k, 1)}°.`)]); }
  const a = ri(20, 90), b = ri(20, 160 - a);
  return mc(`Two angles of a triangle are ${a}° and ${b}°. Find the third.`, 180 - a - b + '°', [a + b + '°', 360 - a - b + '°', 90 - a + b + '°'], [BI('The angles of a triangle add up to 180°.', 'ත්‍රිකෝණයක කෝණවල එකතුව 180° වේ.'), `180° − ${a}° − ${b}° = ${180 - a - b}°`], DG.tri({ angles: { A: a + '°', B: b + '°', C: '?' } }));
});
QB['u8-4'] = () => [
  ...T(5, () => { const b = ri(35, 75), c = ri(35, 75); return mc(`XY is drawn through A parallel to BC. ∠XAB = ${b}° and ∠YAC = ${c}°. Find ∠BAC.`, 180 - b - c + '°', [b + c + '°', b + '°', 180 - b + '°'], [BI('The three angles at A lie along the straight line XY, so they add up to 180°.', 'A හි ඇති කෝණ තුන XY සරල රේඛාව දිගේ පිහිටන බැවින් ඒවායේ එකතුව 180° වේ.'), `${b}° + ∠BAC + ${c}° = 180°`, `∠BAC = 180° − ${b}° − ${c}° = ${180 - b - c}°`], DG.F({ A: [300, 90], B: [120, 330], C: [520, 330], X: [80, 90], Y: [560, 90] }, [['seg', 'XY', { stroke: C.teal }], ['poly', 'ABC'], ['ang', 'XAB', b + '°', { r: 40 }], ['ang', 'YAC', c + '°', { r: 40, fill: C.blueL, stroke: C.blue }], ['ang', 'BAC', '?', { r: 30, fill: C.greenL, stroke: C.green }], ['par', 'XY'], ['par', 'BC'], ['lab', 'ABCXY']], [320, 230])); }),
  ...T(2, () => { const b = ri(35, 75); return mc(`XY ∥ BC through A. ∠ABC = ${b}°. Find ∠XAB (X on the same side as B).`, b + '°', [180 - b + '°', 90 - b / 2 + '°', 2 * b + '°'], [BI('XY ∥ BC and AB is a transversal.', 'XY ∥ BC වන අතර AB තීර්යක් රේඛාවකි.'), BI('∠XAB and ∠ABC are alternate angles, which are equal.', '∠XAB සහ ∠ABC ඒකාන්තර කෝණ වේ; ඒවා සමාන ය.'), `∠XAB = ∠ABC = ${b}°`], DG.F({ A: [300, 90], B: [120, 330], C: [520, 330], X: [80, 90], Y: [560, 90] }, [['seg', 'XY', { stroke: C.teal }], ['poly', 'ABC'], ['ang', 'XAB', '?', { r: 40 }], ['ang', 'ABC', b + '°', { r: 40 }], ['par', 'XY'], ['par', 'BC'], ['lab', 'ABCXY']], [320, 230])); }),
  mc('Which fact is used to show ∠XAB = ∠ABC in the proof?', 'Alternate angles between parallel lines are equal', ['Vertically opposite angles are equal', 'The base angles of an isosceles triangle are equal', 'Corresponding sides are equal'], [BI('XY is drawn through A parallel to BC, and AB is a transversal.', 'A හරහා BC ට සමාන්තරව XY අඳින අතර AB තීර්යක් රේඛාවකි.'), BI('Alternate angles between parallel lines are equal, so ∠XAB = ∠ABC.', 'සමාන්තර රේඛා අතර ඒකාන්තර කෝණ සමාන බැවින් ∠XAB = ∠ABC.')]),
  mc('In the proof, the three angles at A are shown to', 'lie on a straight line (sum 180°)', ['form a right angle', 'make a full turn (360°)', 'be equal'], [BI('∠XAB, ∠BAC and ∠CAY sit side by side along the straight line XY.', '∠XAB, ∠BAC සහ ∠CAY, XY සරල රේඛාව දිගේ එක ළඟ පිහිටයි.'), BI('Angles on a straight line add to 180°, and they equal ∠B, ∠A, ∠C, so ∠A + ∠B + ∠C = 180°.', 'සරල රේඛාවක් මත කෝණවල එකතුව 180° වන අතර ඒවා ∠B, ∠A, ∠C ට සමාන බැවින් ∠A + ∠B + ∠C = 180°.')]),
  mc('Which line is drawn in the formal proof of the angle sum theorem?', 'A line through one vertex parallel to the opposite side', ['A perpendicular bisector', 'A circle through the vertices', 'A median'], [BI('A line XY is drawn through A parallel to the opposite side BC.', 'A හරහා සම්මුඛ පාදය BC ට සමාන්තරව XY රේඛාවක් අඳිනු ලැබේ.'), BI('This creates alternate angles equal to ∠B and ∠C at A.', 'මෙමඟින් A හිදී ∠B සහ ∠C ට සමාන ඒකාන්තර කෝණ සෑදේ.')])
];

/* ======================= Unit 9: Triangles II ======================= */
QB['u9-1'] = () => T(10, i => {
  if (i % 3 === 0) { const a = 2 * ri(10, 70); return mc(`In an isosceles triangle the angle between the equal sides is ${a}°. Find each base angle.`, (180 - a) / 2 + '°', [a + '°', 180 - a + '°', a / 2 + '°'], [BI('The two base angles of an isosceles triangle are equal.', 'සමද්විපාද ත්‍රිකෝණයක ආධාරක කෝණ දෙක සමාන වේ.'), BI(`They share what is left of 180°: 180° − ${a}° = ${180 - a}°.`, `180° න් ඉතිරි කොටස ඒවා බෙදා ගනී: 180° − ${a}° = ${180 - a}°.`), `${180 - a}° ÷ 2 = ${(180 - a) / 2}°`], DG.tri({ shape: 'iso', angles: { A: a + '°', B: '?', C: '?' }, extra: [['tick', 'AB', 1], ['tick', 'AC', 1]] })); }
  if (i % 3 === 1) { const b = ri(25, 85); return mc(`Each base angle of an isosceles triangle is ${b}°. Find the third angle.`, 180 - 2 * b + '°', [b + '°', 180 - b + '°', 90 - b + '°'], [BI(`Both base angles are ${b}°.`, `ආධාරක කෝණ දෙකම ${b}° වේ.`), `180° − ${b}° − ${b}° = ${180 - 2 * b}°`], DG.tri({ shape: 'iso', angles: { A: '?', B: b + '°', C: b + '°' }, extra: [['tick', 'AB', 1], ['tick', 'AC', 1]] })); }
  const s = ri(5, 15), base = ri(3, 2 * s - 1); return mc(`An isosceles triangle has equal sides of ${s} cm and a base of ${base} cm. Find its perimeter.`, 2 * s + base + ' cm', [s + 2 * base + ' cm', s + base + ' cm', 3 * s + ' cm'], [BI('An isosceles triangle has two equal sides.', 'සමද්විපාද ත්‍රිකෝණයකට සමාන පාද දෙකක් ඇත.'), `${s} + ${s} + ${base} = ${2 * s + base} cm`]);
});
QB['u9-2'] = () => [
  ...T(7, i => {
    const b = ri(30, 80);
    if (i % 2) return mc(`In △ABC, AB = AC and ∠ABC = ${b}°. Find ∠BAC.`, 180 - 2 * b + '°', [b + '°', 180 - b + '°', 2 * b + '°'], [BI('AB = AC, so the angles opposite them are equal: ∠ACB = ∠ABC.', 'AB = AC බැවින් ඒවාට සම්මුඛ කෝණ සමාන වේ: ∠ACB = ∠ABC.'), `∠ACB = ${b}°`, `∠BAC = 180° − ${b}° − ${b}° = ${180 - 2 * b}°`], DG.tri({ shape: 'iso', angles: { A: '?', B: b + '°' }, extra: [['tick', 'AB', 1], ['tick', 'AC', 1]] }));
    return mc(`In △PQR, PQ = PR and ∠QPR = ${180 - 2 * b}°. Find ∠PQR.`, b + '°', [180 - 2 * b + '°', 2 * b + '°', 90 + '°'], [BI('PQ = PR, so ∠PQR = ∠PRQ.', 'PQ = PR බැවින් ∠PQR = ∠PRQ.'), BI(`The two equal angles share 180° − ${180 - 2 * b}° = ${2 * b}°.`, `සමාන කෝණ දෙක 180° − ${180 - 2 * b}° = ${2 * b}° බෙදා ගනී.`), `∠PQR = ${2 * b}° ÷ 2 = ${b}°`]);
  }),
  (() => { const b = ri(40, 75); return mc(`AB = AC and BC is produced to D. ∠ABC = ${b}°. Find ∠ACD.`, 180 - b + '°', [b + '°', 2 * b + '°', 180 - 2 * b + '°'], [BI('AB = AC, so ∠ACB = ∠ABC = ' + b + '°.', 'AB = AC බැවින් ∠ACB = ∠ABC = ' + b + '°.', 'AB = AC; எனவே ∠ACB = ∠ABC = ' + b + '°.'), BI('∠ACB and ∠ACD are on the straight line BD.', '∠ACB සහ ∠ACD, BD සරල රේඛාව මත ඇත.'), `∠ACD = 180° − ${b}° = ${180 - b}°`], DG.tri({ shape: 'iso', angles: { B: b + '°' }, extra: [['tick', 'AB', 1], ['tick', 'AC', 1], ['seg', [[490, 330], [600, 330]]], ['txt', 600, 352, 'D', { size: 22 }], ['txt', 530, 305, '?', { fill: C.blue }]] })); })(),
  mc('The base angles theorem says: if two sides of a triangle are equal, then', 'the angles opposite them are equal', ['the triangle is right-angled', 'all angles are 60°', 'the third side is the longest'], [BI('If two sides of a triangle are equal, the angles opposite those sides are equal.', 'ත්‍රිකෝණයක පාද දෙකක් සමාන නම් එම පාදවලට සම්මුඛ කෝණ සමාන වේ.')]),
  mc('In an equilateral triangle each angle is', '60°', ['90°', '45°', '120°'], [BI('All three sides are equal, so all three angles are equal.', 'පාද තුනම සමාන බැවින් කෝණ තුනම සමාන වේ.'), '180° ÷ 3 = 60°'])
];
QB['u9-3'] = () => T(10, i => {
  if (i % 3 === 0) { const s = ri(4, 15), a = ri(30, 75); return mc(`In △PQR, ∠Q = ∠R = ${a}° and PQ = ${s} cm. Find PR.`, s + ' cm', [s * 2 + ' cm', a + ' cm', 'Cannot tell'], [BI('If two angles of a triangle are equal, the sides opposite them are equal.', 'ත්‍රිකෝණයක කෝණ දෙකක් සමාන නම් ඒවාට සම්මුඛ පාද සමාන වේ.'), BI('∠Q is opposite PR and ∠R is opposite PQ.', '∠Q, PR ට ද ∠R, PQ ට ද සම්මුඛ වේ.'), `PR = PQ = ${s} cm`]); }
  if (i % 3 === 1) { const x = ri(2, 9), k = ri(1, 5); return mc(`In △ABC, ∠B = ∠C, AB = (2x + ${k}) cm and AC = (x + ${x + k}) cm. Find x.`, String(x), [String(x + 1), String(2 * x), String(k)], [BI('∠B = ∠C, so the opposite sides are equal: AC = AB.', '∠B = ∠C බැවින් සම්මුඛ පාද සමාන වේ: AC = AB.'), `2x + ${k} = x + ${x + k}`, `2x − x = ${x + k} − ${k}  ⇒  x = ${x}`]); }
  const a = ri(35, 70); return mc(`In △XYZ, ∠X = ${a}° and ∠Y = ${180 - 2 * a}°. Which two sides are equal?`, 'XY and YZ', ['XZ and YZ', 'XY and XZ', 'none'], [BI('Find the third angle first.', 'පළමුව තුන්වන කෝණය සොයන්න.'), `∠Z = 180° − ${a}° − ${180 - 2 * a}° = ${a}°`, BI('∠X = ∠Z, so the sides opposite them are equal: the side opposite X is YZ and the side opposite Z is XY.', '∠X = ∠Z බැවින් ඒවාට සම්මුඛ පාද සමාන වේ: X ට සම්මුඛ YZ ද Z ට සම්මුඛ XY ද වේ.')]);
});

/* ======================= Unit 10: Inverse Proportions ======================= */
const divs = (n, lo, hi, not) => { const d = []; for (let k = lo; k <= hi; k++) if (n % k === 0 && k !== not) d.push(k); return d.length ? d : [not * 2]; };
QB['u10-1'] = () => T(10, i => {
  const k = i % 3;
  if (k === 0) { const w1 = pick([4, 6, 8, 10, 12, 15]), d1 = pick([6, 8, 10, 12, 15, 20]), W = w1 * d1; const w2 = pick(divs(W, 2, 30, w1)); return mc(`${w1} workers can finish a job in ${d1} days. How many days will ${w2} workers take?`, String(W / w2), [N(d1 * w2 / w1, 1), String(W), String(d1 + w1 - w2)], [BI('More workers take fewer days: inverse proportion. The total work stays the same.', 'කම්කරුවන් වැඩි වන විට දින අඩු වේ: ප්‍රතිලෝම සමානුපාතය. මුළු වැඩ ප්‍රමාණය එසේම පවතී.'), `${w1} × ${d1} = ${W} ${BI('worker-days', 'කම්කරු-දින')}`, `${W} ÷ ${w2} = ${W / w2} ${BI('days', 'දින')}`]); }
  if (k === 1) { const s1 = pick([40, 50, 60, 80]), t1 = pick([3, 4, 5, 6]), D = s1 * t1; const s2 = pick(divs(D, 20, 120, s1)); return mc(`At ${s1} km/h a journey takes ${t1} hours. How long does it take at ${s2} km/h?`, D / s2 + ' hours', [N(t1 * s2 / s1, 1) + ' hours', t1 + ' hours', N(D / s1, 1) + ' hours'], [BI('Faster speed means less time: inverse proportion. The distance stays the same.', 'වේගය වැඩි වන විට කාලය අඩු වේ: ප්‍රතිලෝම සමානුපාතය. දුර එසේම පවතී.'), BI(`Distance = ${s1} × ${t1} = ${D} km.`, `දුර = ${s1} × ${t1} = ${D} km.`), BI(`Time = ${D} ÷ ${s2} = ${D / s2} hours.`, `කාලය = ${D} ÷ ${s2} = පැය ${D / s2}.`)]); }
  const f = pick([20, 30, 40, 60]), dd = pick([10, 12, 15]), A = f * dd; const f2 = pick(divs(A, 10, 80, f)); return mc(`Food for ${f} animals lasts ${dd} days. How long does it last for ${f2} animals?`, A / f2 + ' days', [N(dd * f2 / f, 1) + ' days', dd + ' days', A + ' days'], [BI('More animals make the food last fewer days: inverse proportion.', 'සතුන් වැඩි වන විට ආහාර අඩු දින ගණනක් පවතී: ප්‍රතිලෝම සමානුපාතය.'), `${f} × ${dd} = ${A} ${BI('animal-days', 'සත්ව-දින')}`, `${A} ÷ ${f2} = ${A / f2} ${BI('days', 'දින')}`]);
});
QB['u10-2'] = () => [
  ...T(6, () => { const x1 = ri(2, 8), y1 = ri(2, 12), k = x1 * y1; let x2; do { x2 = pick([1, 2, 3, 4, 6, 8, 12, 16, 24]); } while (k % x2 || x2 === x1); return mc(`y is inversely proportional to x, and y = ${y1} when x = ${x1}. Find y when x = ${x2}.`, String(k / x2), [N(y1 * x2 / x1, 2), String(k), String(y1)], [BI('Inverse proportion: xy = k (a constant).', 'ප්‍රතිලෝම සමානුපාතය: xy = k (නියතයක්).'), `k = ${x1} × ${y1} = ${k}`, `y = k ÷ x = ${k} ÷ ${x2} = ${k / x2}`]); }),
  ...T(2, () => { const x1 = ri(2, 6), y1 = ri(2, 10); return mc(`y ∝ 1/x and y = ${y1} when x = ${x1}. Write y in terms of x.`, `y = ${x1 * y1}/x`, [`y = ${y1}x`, `y = x/${x1 * y1}`, `y = ${fr(y1, x1)}x`], [BI('y ∝ 1/x means y = k/x, so k = xy.', 'y ∝ 1/x යනු y = k/x; එබැවින් k = xy.'), `k = ${x1} × ${y1} = ${x1 * y1}`, `y = ${x1 * y1}/x`]); }),
  mc('Which table shows inverse proportion?', 'x: 2, 4, 8 and y: 12, 6, 3', ['x: 2, 4, 8 and y: 3, 6, 12', 'x: 1, 2, 3 and y: 5, 6, 7', 'x: 2, 4, 6 and y: 10, 8, 6'], [BI('In inverse proportion the product xy is the same for every pair.', 'ප්‍රතිලෝම සමානුපාතයේ සෑම යුගලයකම xy ගුණිතය සමාන වේ.'), '2 × 12 = 24,  4 × 6 = 24,  8 × 3 = 24', BI('So this table shows inverse proportion.', 'එබැවින් මෙම වගුව ප්‍රතිලෝම සමානුපාතය පෙන්වයි.')]),
  mc('The graph of y = k/x (k > 0, x > 0) is', 'a curve that gets closer to both axes', ['a straight line through the origin', 'a parabola', 'a horizontal line'], [BI('As x gets bigger, y = k/x gets smaller but never reaches 0; as x gets close to 0, y gets very large.', 'x විශාල වන විට y = k/x කුඩා වන නමුත් කිසිවිටක 0 නොවේ; x, 0 ට ළං වන විට y ඉතා විශාල වේ.'), BI('So the curve gets closer and closer to both axes.', 'එබැවින් වක්‍රය අක්ෂ දෙකටම වඩ වඩාත් ළං වේ.')])
];

/* ======================= Unit 11: Data Representation ======================= */
QB['u11-1'] = () => T(10, i => {
  const total = pick([36, 40, 60, 72, 90, 120, 180, 360]);
  const divs = [1, 2, 3, 4, 5, 6, 8, 9, 10, 12].map(d => total / d).filter(v => Number.isInteger(v) && v < total);
  const v = pick(divs.length ? divs : [total / 2]), ang = (v / total) * 360;
  if (i % 3 === 2) return mc(`In a pie chart of ${total} students, what angle represents 1 student?`, N(360 / total, 2) + '°', [N(total / 360, 2) + '°', '1°', N(360 / total * 2, 2) + '°'], [BI(`The whole circle (360°) represents all ${total} students.`, `සම්පූර්ණ වෘත්තය (360°) සිසුන් ${total} දෙනාම නිරූපණය කරයි.`), `360° ÷ ${total} = ${N(360 / total, 2)}° ${BI('per student', 'සිසුවෙකුට')}`]);
  return mc(`Out of ${total} people, ${v} chose tea. What sector angle represents tea in a pie chart?`, N(ang, 1) + '°', [N(v, 1) + '°', N(ang / 2, 1) + '°', N((v / 100) * 360, 1) + '°'], [BI('Sector angle = (part ÷ total) × 360°.', 'කේන්ද්‍රික කෝණය = (කොටස ÷ මුළු එකතුව) × 360°.'), `${v}/${total} × 360°`, `= ${N(ang, 1)}°`]);
});
QB['u11-2'] = () => T(10, i => {
  const total = pick([3600, 7200, 18000, 36000, 72000, 720, 180]), ang = pick([20, 30, 40, 45, 60, 72, 90, 120, 135, 150]);
  const v = (ang / 360) * total;
  if (i % 3 === 2) { const a2 = pick([60, 90, 120]); return mc(`In a pie chart, the sector for buses is ${a2}° and represents ${a2 / 3} students. How many students are there altogether?`, String(360 / 3), [String(a2), String(a2 / 3 * 2), '360'], [BI(`${a2}° represents ${a2 / 3} students, so 1 student = ${a2} ÷ ${a2 / 3} = 3°.`, `${a2}° මගින් සිසුන් ${a2 / 3} ක් නිරූපණය වේ; එබැවින් සිසුවෙක් = ${a2} ÷ ${a2 / 3} = 3°.`), `360° ÷ 3° = 120`]); }
  return mc(`A pie chart shows ${N(total, 0)} items in total. A sector has an angle of ${ang}°. How many items does it represent?`, N(v, 0), [N(ang, 0), N(total / ang, 0), N((ang / 100) * total, 0)], [BI(`The sector is ${ang}/360 of the circle, so it represents ${ang}/360 of the total.`, `කේන්ද්‍රික ඛණ්ඩය වෘත්තයෙන් ${ang}/360 ක් බැවින් එය මුළු එකතුවෙන් ${ang}/360 ක් නිරූපණය කරයි.`), `${ang}/360 × ${N(total, 0)} = ${N(v, 0)}`]);
});
