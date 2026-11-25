/* Grade 11 question bank: a generator per subtopic. Uses rng helpers and mc() from qbank1.js.
   Every question, answer word and explanation is bilingual: B(English, Sinhala). */

const QB11 = {};
const RS = x => B('Rs ', 'රු. ') + N(x, 0);
const OR = B(' or ', ' හෝ ');
const YES = () => B('Yes', 'ඔව්'), NO = () => B('No', 'නැත');
const sq = n => n * n;
/** a graph figure for a test answer: y = f (and optionally g); show: 'turn','axis','roots','inter' */
function GF(f, g, show, xc) {
  const F = c => x => c[0] * x * x + c[1] * x + c[2];
  const c0 = xc !== undefined ? xc : (f[0] ? -f[1] / (2 * f[0]) : 0), D = f[1] * f[1] - 4 * f[0] * f[2];
  const xs = [c0 - 3, c0 + 3, ...(f[0] && D >= 0 ? [(-f[1] - Math.sqrt(D)) / (2 * f[0]) - 1, (-f[1] + Math.sqrt(D)) / (2 * f[0]) + 1] : [])];
  const xmin = Math.floor(Math.min(...xs)), xmax = Math.ceil(Math.max(...xs));
  let lo = 0, hi = 0;
  for (let x = xmin; x <= xmax; x += 0.5) [f, g].filter(Boolean).forEach(c => { const y = F(c)(x); if (Math.abs(y) < 40) { lo = Math.min(lo, y); hi = Math.max(hi, y); } });
  lo = Math.max(lo, -14); hi = Math.min(hi, 14);
  const ymin = Math.floor(lo) - 1, ymax = Math.ceil(hi) + 1, at = { pts: 9, curve: 0 };
  (show || []).forEach(k => { at[k] = 0; });
  if (g) at.g = 0;
  const lab = c => 'y = ' + (c[0] ? poly(c) : poly(c.slice(1)));
  return { viz: 'fgraph', p: { f, ...(g ? { g } : {}), range: [xmin, xmax, ymin, ymax], caps: ['', '', ''], at, pts: false, ystep: ymax - ymin > 16 ? 2 : 1, label: lab(f), ...(g ? { label2: lab(g) } : {}) } };
}
const VREG = { 'A ∩ B ∩ C': ['ABC'], 'A ∩ B ∩ C′': ['AB'], 'A ∩ B′ ∩ C′': ['A'], '(A ∪ B ∪ C)′': [''], 'A′ ∩ B ∩ C': ['BC'], 'A ∪ B': ['A', 'B', 'AB', 'AC', 'BC', 'ABC'], '(A ∪ B) ∩ C′': ['A', 'B', 'AB'], 'C′': ['', 'A', 'B', 'AB'] };
const VF = (regions, counts, label, three) => ({ viz: 'venn3', p: { regions, counts, label, three, caps: ['', '', ''] } });
/** tree diagram figure for two draws; p1 = [n, d], p2 = [[[n,d],[n,d]],[[n,d],[n,d]]], hl = highlighted path indexes */
const TF = (names, p1, p2, hl) => ({ viz: 'tree2', p: { names, p1, p2, hl, caps: ['', '', '', ''] } });
/** prime factorisation, e.g. 40 -> 2 × 2 × 2 × 5 */
const pfac = n => { const f = []; for (let d = 2; n > 1 && d <= n; d++) while (n % d === 0) { f.push(d); n /= d; } return f.join(' × '); };
const bar = n => (n < 0 ? String(-n) + '̄' : String(n));
const lg4b = x => (Math.log10(x)).toFixed(4);
const mant11 = x => { const v = Math.log10(x); return (v - Math.floor(v)).toFixed(4); };
/** logarithm in bar notation, e.g. 0.0372 -> 2̄.5705 */
const barLog = x => { const c = Math.floor(Math.log10(x)); return bar(c) + mant11(x).slice(1); };
const SQF = [[2, 2], [2, 3], [3, 2], [2, 5], [3, 3], [4, 2], [5, 2], [2, 6], [2, 7], [3, 5], [4, 3], [5, 3], [6, 2], [3, 6], [4, 5], [7, 2]]; // a√b with a>1, b squarefree

/* ======================= Unit 1 ======================= */
QB11['u1-1'] = () => [
  ...T(4, () => {
    const d = pick([2, 4, 5, 8, 10, 16, 20, 25]), n = pick([1, 3, 7, 9, 11].filter(v => gcd(v, d) === 1 && v < d * 2));
    return mc(B(`Is ${n}/${d} a finite or a recurring decimal?`, `${n}/${d} අන්ත දශමයක් ද සමාවර්ත දශමයක් ද?`), B('finite', 'අන්ත දශමයකි'), [B('recurring', 'සමාවර්ත දශමයකි'), B('irrational', 'අපරිමේය වේ'), B('neither', 'දෙකම නොවේ')],
      [B(`Write the fraction in its simplest form: ${n}/${d}.`, `භාගය සරලම ආකාරයෙන් ලියන්න: ${n}/${d}.`), B(`Factorise the denominator: ${d} = ${pfac(d)}. It has no prime factors other than 2 and 5.`, `හරය සාධකවලට වෙන් කරන්න: ${d} = ${pfac(d)}. එහි 2 සහ 5 හැර වෙනත් ප්‍රථමක සාධක නැත.`), B(`So the division ends: ${n} ÷ ${d} = ${N(n / d, 4)}. It is a finite decimal.`, `එබැවින් බෙදීම අවසන් වේ: ${n} ÷ ${d} = ${N(n / d, 4)}. එය අන්ත දශමයකි.`)]);
  }),
  ...T(3, () => {
    const d = pick([3, 6, 7, 9, 11, 12, 13]), n = pick([1, 2, 4, 5].filter(v => gcd(v, d) === 1));
    return mc(B(`Is ${n}/${d} a finite or a recurring decimal?`, `${n}/${d} අන්ත දශමයක් ද සමාවර්ත දශමයක් ද?`), B('recurring', 'සමාවර්ත දශමයකි'), [B('finite', 'අන්ත දශමයකි'), B('irrational', 'අපරිමේය වේ'), B('neither', 'දෙකම නොවේ')],
      [B(`Write the fraction in its simplest form: ${n}/${d}.`, `භාගය සරලම ආකාරයෙන් ලියන්න: ${n}/${d}.`), B(`Factorise the denominator: ${d} = ${pfac(d)}. It has a prime factor other than 2 and 5.`, `හරය සාධකවලට වෙන් කරන්න: ${d} = ${pfac(d)}. එහි 2 සහ 5 හැර වෙනත් ප්‍රථමක සාධකයක් ඇත.`), B(`So the division never ends and the digits repeat: ${n} ÷ ${d} = ${N(n / d, 6)}…`, `එබැවින් බෙදීම අවසන් නොවී ඉලක්කම් පුනරාවර්තනය වේ: ${n} ÷ ${d} = ${N(n / d, 6)}…`)]);
  }),
  ...T(3, () => {
    const irr = pick(['√2', '√3', '√5', '√7', '√10', 'π', '√12', '2 + √3']);
    const rat = shuffle(['√9', '0.3̇', '22/7', '√25', '1.25', '−4', '√(16/9)']).slice(0, 3);
    return mc(B('Which of these is irrational?', 'මින් අපරිමේය සංඛ්‍යාව කුමක් ද?'), irr, rat, [B('A rational number can be written as p/q, where p and q are integers and q ≠ 0.', 'පරිමේය සංඛ්‍යාවක් p/q ලෙස ලිවිය හැක; මෙහි p සහ q නිඛිල වන අතර q ≠ 0.'), B(`Check each option: ${rat.join(', ')} can all be written as p/q (finite or recurring decimals).`, `එක් එක් පිළිතුර පරීක්ෂා කරන්න: ${rat.join(', ')} සියල්ල p/q ලෙස ලිවිය හැක (අන්ත හෝ සමාවර්ත දශම).`), B(`${irr} has a decimal that never ends and never repeats, so it cannot be written as p/q. It is irrational.`, `${irr} හි දශම අනන්ත වන අතර සමාවර්ත නොවේ; එය p/q ලෙස ලිවිය නොහැක. එබැවින් එය අපරිමේය වේ.`)]);
  }),
  mc(B('Which statement is true?', 'සත්‍ය ප්‍රකාශය කුමක් ද?'), B('Every integer is a rational number', 'සෑම නිඛිලයක්ම පරිමේය සංඛ්‍යාවකි'), [B('Every real number is rational', 'සෑම තාත්වික සංඛ්‍යාවක්ම පරිමේය වේ'), B('√16 is irrational', '√16 අපරිමේය වේ'), B('22/7 is equal to π', '22/7, π ට සමාන වේ')], [B('Any integer n can be written as the fraction n/1, for example −3 = −3/1.', 'ඕනෑම n නිඛිලයක් n/1 භාගය ලෙස ලිවිය හැක; උදා. −3 = −3/1.'), B('So every integer is rational. The other statements are false: √16 = 4 is rational, and 22/7 is only an approximation of π.', 'එබැවින් සෑම නිඛිලයක්ම පරිමේය වේ. අනෙක් ප්‍රකාශ අසත්‍ය ය: √16 = 4 පරිමේය වන අතර 22/7 යනු π හි ආසන්න අගයක් පමණි.')]),
  mc(B('Which number is NOT a real number?', 'තාත්වික සංඛ්‍යාවක් නොවන්නේ කුමක් ද?'), '√(−4)', ['√4', '−√4', 'π'], [B('The square of any real number is 0 or positive: 2² = 4 and (−2)² = 4.', 'ඕනෑම තාත්වික සංඛ්‍යාවක වර්ගය 0 හෝ ධන වේ: 2² = 4 සහ (−2)² = 4.'), B('So no real number squared gives −4, and √(−4) is not a real number.', 'එබැවින් වර්ග කළ විට −4 ලැබෙන තාත්වික සංඛ්‍යාවක් නැත; √(−4) තාත්වික සංඛ්‍යාවක් නොවේ.')])
];
QB11['u1-2'] = () => [
  ...T(4, () => {
    const k = ri(1, 8), f = fr(k, 9);
    return mc(B(`Write 0.${k}̇ as a fraction in its simplest form.`, `0.${k}̇ සරලම ආකාරයෙන් භාගයක් ලෙස ලියන්න.`), f, [fr(k, 10), fr(k, 99), fr(k + 1, 9)],
      [B(`Let x = 0.${k}${k}${k}… (one digit repeats).`, `x = 0.${k}${k}${k}… ලෙස ගන්න (එක් ඉලක්කමක් පුනරාවර්තනය වේ).`), B(`Multiply by 10: 10x = ${k}.${k}${k}…`, `10 න් ගුණ කරන්න: 10x = ${k}.${k}${k}…`), B(`Subtract: 10x − x = ${k}, so 9x = ${k}.`, `අඩු කරන්න: 10x − x = ${k}, එබැවින් 9x = ${k}.`), B(`x = ${k}/9 = ${f} (simplest form).`, `x = ${k}/9 = ${f} (සරලම ආකාරය).`)]);
  }),
  ...T(4, () => {
    const k = ri(10, 98); if (k % 11 === 0) return null;
    const f = fr(k, 99), s = String(k);
    return mc(B(`Write 0.${s[0]}̇${s[1]}̇ (= 0.${s}${s}…) as a fraction.`, `0.${s[0]}̇${s[1]}̇ (= 0.${s}${s}…) භාගයක් ලෙස ලියන්න.`), f, [fr(k, 100), fr(k, 9), fr(k, 990)],
      [B(`Let x = 0.${s}${s}… (two digits repeat).`, `x = 0.${s}${s}… ලෙස ගන්න (ඉලක්කම් දෙකක් පුනරාවර්තනය වේ).`), B(`Multiply by 100: 100x = ${s}.${s}${s}…`, `100 න් ගුණ කරන්න: 100x = ${s}.${s}${s}…`), B(`Subtract: 100x − x = ${k}, so 99x = ${k}.`, `අඩු කරන්න: 100x − x = ${k}, එබැවින් 99x = ${k}.`), B(`x = ${k}/99 = ${f}.`, `x = ${k}/99 = ${f}.`)]);
  }).filter(Boolean),
  ...T(2, () => {
    const a = ri(1, 9), b = ri(1, 9); if (a === b) return null;
    const f = fr(10 * a + b - a, 90);
    return mc(B(`Write 0.${a}${b}̇ (= 0.${a}${b}${b}${b}…) as a fraction.`, `0.${a}${b}̇ (= 0.${a}${b}${b}${b}…) භාගයක් ලෙස ලියන්න.`), f, [fr(10 * a + b, 99), fr(10 * a + b, 90), fr(b, 9)],
      [B(`Let x = 0.${a}${b}${b}${b}… Only the ${b} repeats.`, `x = 0.${a}${b}${b}${b}… ලෙස ගන්න. ${b} පමණක් පුනරාවර්තනය වේ.`), B(`10x = ${a}.${b}${b}${b}… and 100x = ${a}${b}.${b}${b}…`, `10x = ${a}.${b}${b}${b}… සහ 100x = ${a}${b}.${b}${b}…`), B(`Subtract: 100x − 10x = ${10 * a + b} − ${a}, so 90x = ${9 * a + b}.`, `අඩු කරන්න: 100x − 10x = ${10 * a + b} − ${a}, එබැවින් 90x = ${9 * a + b}.`), B(`x = ${9 * a + b}/90 = ${f}.`, `x = ${9 * a + b}/90 = ${f}.`)]);
  }).filter(Boolean),
  mc(B('To turn 0.1̇2̇3̇ into a fraction, multiply x by…', '0.1̇2̇3̇ භාගයක් කිරීමට x ගුණ කළ යුත්තේ…'), '1000', ['10', '100', '99'], [B('In 0.1̇2̇3̇ three digits (123) repeat.', '0.1̇2̇3̇ හි ඉලක්කම් තුනක් (123) පුනරාවර්තනය වේ.'), B('Multiply by 10³ = 1000 so the repeating parts line up: 1000x = 123.123…', 'පුනරාවර්තන කොටස් පෙළගැසීමට 10³ = 1000 න් ගුණ කරන්න: 1000x = 123.123…'), B('Then 1000x − x = 123, so x = 123/999 = 41/333.', 'එවිට 1000x − x = 123, එබැවින් x = 123/999 = 41/333.')])
];
QB11['u1-3'] = () => [
  ...T(6, () => {
    const [a, b] = pick(SQF), n = a * a * b;
    return mc(B(`Simplify √${n}.`, `√${n} සුළු කරන්න.`), `${a}√${b}`, [`${b}√${a}`, `${a * a}√${b}`, `${a}√${b * a}`, `√${a + b}`],
      [B(`Find the largest square factor of ${n}: ${n} = ${a * a} × ${b}.`, `${n} හි විශාලතම වර්ග සාධකය සොයන්න: ${n} = ${a * a} × ${b}.`), B(`√${n} = √${a * a} × √${b}.`, `√${n} = √${a * a} × √${b}.`), B(`√${a * a} = ${a}, so √${n} = ${a}√${b}.`, `√${a * a} = ${a}, එබැවින් √${n} = ${a}√${b}.`)]);
  }),
  ...T(4, () => {
    const [a, b] = pick(SQF), n = a * a * b;
    return mc(B(`Write ${a}√${b} as an entire surd.`, `${a}√${b} අඛිල කරණියක් ලෙස ලියන්න.`), `√${n}`, [`√${a * b}`, `√${a + b}`, `√${a * b * b}`],
      [B(`Write the number outside as a square root: ${a} = √${a * a}.`, `පිටත ඇති සංඛ්‍යාව වර්ගමූලයක් ලෙස ලියන්න: ${a} = √${a * a}.`), B(`${a}√${b} = √${a * a} × √${b} = √(${a * a} × ${b}).`, `${a}√${b} = √${a * a} × √${b} = √(${a * a} × ${b}).`), B(`= √${n}.`, `= √${n}.`)]);
  }),
  (() => {
    const p = pick([[4, 3, 3, 5], [2, 7, 3, 3], [5, 2, 4, 3], [3, 6, 4, 3]]), x = p[0] * p[0] * p[1], y = p[2] * p[2] * p[3];
    const big = x > y ? `${p[0]}√${p[1]}` : `${p[2]}√${p[3]}`;
    return mc(B(`Which is larger: ${p[0]}√${p[1]} or ${p[2]}√${p[3]}?`, `විශාල කුමක් ද: ${p[0]}√${p[1]} ද ${p[2]}√${p[3]} ද?`), big, [x > y ? `${p[2]}√${p[3]}` : `${p[0]}√${p[1]}`, B('They are equal', 'ඒවා සමාන ය'), B('Cannot tell', 'කිව නොහැක')],
      [B(`Write both as entire surds: ${p[0]}√${p[1]} = √(${p[0] * p[0]} × ${p[1]}) = √${x}.`, `දෙකම අඛිල කරණි ලෙස ලියන්න: ${p[0]}√${p[1]} = √(${p[0] * p[0]} × ${p[1]}) = √${x}.`), B(`${p[2]}√${p[3]} = √(${p[2] * p[2]} × ${p[3]}) = √${y}.`, `${p[2]}√${p[3]} = √(${p[2] * p[2]} × ${p[3]}) = √${y}.`), B(`Compare the numbers under the root: ${Math.max(x, y)} > ${Math.min(x, y)}, so ${big} is larger.`, `මූලය යට ඇති සංඛ්‍යා සසඳන්න: ${Math.max(x, y)} > ${Math.min(x, y)}, එබැවින් ${big} විශාල ය.`)]);
  })()
];
QB11['u1-4'] = () => [
  ...T(3, () => {
    const b = pick([2, 3, 5, 7]), p = ri(2, 6), q = ri(1, 5), r = ri(1, 3);
    return mc(B(`Simplify ${p}√${b} + ${q}√${b} − ${r}√${b}.`, `${p}√${b} + ${q}√${b} − ${r}√${b} සුළු කරන්න.`), `${p + q - r}√${b}`, [`${p + q + r}√${b}`, `${p + q - r}√${3 * b}`, `${p * q}√${b}`],
      [B(`All three are like surds (each has √${b}), so treat √${b} like a letter.`, `තුනම එකම වර්ගයේ කරණි ය (සියල්ලේ √${b} ඇත); √${b} අක්ෂරයක් ලෙස සලකන්න.`), B(`Add and subtract the coefficients: ${p} + ${q} − ${r} = ${p + q - r}.`, `සංගුණක එකතු හා අඩු කරන්න: ${p} + ${q} − ${r} = ${p + q - r}.`), B(`So the answer is ${p + q - r}√${b}.`, `එබැවින් පිළිතුර ${p + q - r}√${b} වේ.`)]);
  }),
  ...T(3, () => {
    const b = pick([2, 3, 5]), a1 = ri(2, 3), a2 = ri(3, 5);
    return mc(B(`Simplify √${a1 * a1 * b} + √${a2 * a2 * b}.`, `√${a1 * a1 * b} + √${a2 * a2 * b} සුළු කරන්න.`), `${a1 + a2}√${b}`, [`√${(a1 * a1 + a2 * a2) * b}`, `${a1 * a2}√${b}`, `${a1 + a2}√${2 * b}`],
      [B(`Simplify each surd: √${a1 * a1 * b} = √(${a1 * a1} × ${b}) = ${a1}√${b}.`, `එක් එක් කරණිය සුළු කරන්න: √${a1 * a1 * b} = √(${a1 * a1} × ${b}) = ${a1}√${b}.`), B(`√${a2 * a2 * b} = √(${a2 * a2} × ${b}) = ${a2}√${b}.`, `√${a2 * a2 * b} = √(${a2 * a2} × ${b}) = ${a2}√${b}.`), B(`Now they are like surds: ${a1}√${b} + ${a2}√${b} = ${a1 + a2}√${b}.`, `දැන් ඒවා එකම වර්ගයේ කරණි ය: ${a1}√${b} + ${a2}√${b} = ${a1 + a2}√${b}.`)]);
  }),
  ...T(2, () => {
    const p = ri(2, 5), q = ri(2, 5), b = pick([2, 3, 5]);
    return mc(B(`Simplify ${p}√${b} × ${q}√${b}.`, `${p}√${b} × ${q}√${b} සුළු කරන්න.`), String(p * q * b), [`${p * q}√${b}`, String(p * q), `${p * q}√${2 * b}`],
      [B(`Multiply the numbers outside: ${p} × ${q} = ${p * q}.`, `පිටත ඇති සංඛ්‍යා ගුණ කරන්න: ${p} × ${q} = ${p * q}.`), B(`Multiply the surds: √${b} × √${b} = ${b}.`, `කරණි ගුණ කරන්න: √${b} × √${b} = ${b}.`), B(`${p * q} × ${b} = ${p * q * b}.`, `${p * q} × ${b} = ${p * q * b}.`)]);
  }),
  ...T(3, () => {
    const b = pick([2, 3, 5, 6, 7]), k = ri(1, 4), a = k * b;
    return mc(B(`Rationalise the denominator of ${a}/√${b}.`, `${a}/√${b} හි හරය පරිමේය කරන්න.`), k === 1 ? `√${b}` : `${k}√${b}`, [`${a}√${b}`, `${a}/${b}`, `${k * b}√${b}`],
      [B(`Multiply the numerator and denominator by √${b}: ${a}/√${b} × √${b}/√${b}.`, `ලවය සහ හරය √${b} න් ගුණ කරන්න: ${a}/√${b} × √${b}/√${b}.`), B(`= ${a}√${b}/${b}, because √${b} × √${b} = ${b}.`, `= ${a}√${b}/${b}, මන්ද √${b} × √${b} = ${b}.`), B(`Simplify: ${a} ÷ ${b} = ${k}, so the answer is ${k === 1 ? '' : k}√${b}.`, `සුළු කරන්න: ${a} ÷ ${b} = ${k}, එබැවින් පිළිතුර ${k === 1 ? '' : k}√${b}.`)]);
  })
];

/* ======================= Unit 2 ======================= */
const ROOTS = [[4, 2], [9, 2], [16, 2], [25, 2], [8, 3], [27, 3], [64, 3], [16, 4], [81, 4], [32, 5], [125, 3], [36, 2], [49, 2], [100, 2], [1000, 3]];
QB11['u2-1'] = () => [
  ...T(4, () => {
    const [n, r] = pick(ROOTS), b = Math.round(Math.pow(n, 1 / r));
    return mc(B(`Find ${n}^(1/${r}).`, `${n}^(1/${r}) සොයන්න.`), String(b), [String(n / r), String(b * b), String(n * r)], [B(`The index 1/${r} means the ${r === 2 ? 'square' : r === 3 ? 'cube' : r + 'th'} root.`, `1/${r} දර්ශකයෙන් ${r} වන මූලය අදහස් වේ.`), B(`${n} = ${b}${SUP(r)}.`, `${n} = ${b}${SUP(r)}.`), B(`So ${n}^(1/${r}) = ${b}.`, `එබැවින් ${n}^(1/${r}) = ${b}.`)]);
  }),
  ...T(4, () => {
    const [n, r] = pick(ROOTS), b = Math.round(Math.pow(n, 1 / r)), m = pick([2, 3]);
    return mc(B(`Find ${n}^(${m}/${r}).`, `${n}^(${m}/${r}) සොයන්න.`), String(b ** m), [String(b * m), String((n * m) / r), String(b ** (m + 1))], [B(`${n}^(${m}/${r}) = (${n}^(1/${r}))^${m}: take the root first, then the power.`, `${n}^(${m}/${r}) = (${n}^(1/${r}))^${m}: පළමුව මූලය ද ඉන්පසු බලය ද ගන්න.`), B(`${n}^(1/${r}) = ${b}, because ${b}${SUP(r)} = ${n}.`, `${n}^(1/${r}) = ${b}, මන්ද ${b}${SUP(r)} = ${n}.`), B(`${b}^${m} = ${b ** m}.`, `${b}^${m} = ${b ** m}.`)]);
  }),
  ...T(3, () => {
    const [n, r] = pick(ROOTS), b = Math.round(Math.pow(n, 1 / r));
    return mc(B(`Find ${n}^(−1/${r}).`, `${n}^(−1/${r}) සොයන්න.`), `1/${b}`, [`−${b}`, String(b), `−1/${b}`], [B(`A negative index means the reciprocal: ${n}^(−1/${r}) = 1/${n}^(1/${r}).`, `සෘණ දර්ශකයෙන් පරස්පරය අදහස් වේ: ${n}^(−1/${r}) = 1/${n}^(1/${r}).`), B(`${n}^(1/${r}) = ${b}.`, `${n}^(1/${r}) = ${b}.`), B(`So the answer is 1/${b}.`, `එබැවින් පිළිතුර 1/${b}.`)]);
  }),
  mc(B('Write ∛(x²) with an index.', '∛(x²) දර්ශකයක් සහිතව ලියන්න.'), 'x^(2/3)', ['x^(3/2)', 'x^(−2/3)', 'x⁶'], [B('In aᵐ/ⁿ the denominator n is the root and the numerator m is the power.', 'aᵐ/ⁿ හි හරය n මූලය ද ලවය m බලය ද වේ.'), B('∛ is the 3rd root and x² has power 2.', '∛ යනු 3 වන මූලය වන අතර x² හි බලය 2 කි.'), B('So ∛(x²) = x^(2/3).', 'එබැවින් ∛(x²) = x^(2/3).')])
];
QB11['u2-2'] = () => [
  ...T(4, () => {
    const a = pick([2, 3, 5]), n = ri(2, a === 2 ? 6 : 4), b = a ** n;
    return mc(B(`Solve ${a}ˣ = ${b}.`, `${a}ˣ = ${b} විසඳන්න.`), `x = ${n}`, [`x = ${n + 1}`, `x = ${b / a}`, `x = ${n - 1}`], [B(`Write ${b} as a power of ${a}: ${b} = ${a}^${n}.`, `${b}, ${a} හි බලයක් ලෙස ලියන්න: ${b} = ${a}^${n}.`), B(`${a}ˣ = ${a}^${n}. The bases are equal, so the indices are equal.`, `${a}ˣ = ${a}^${n}. පාද සමාන බැවින් දර්ශක ද සමාන වේ.`), B(`x = ${n}.`, `x = ${n}.`)]);
  }),
  ...T(3, () => {
    const a = pick([2, 3]), n = ri(2, 4), k = ri(1, 3), b = a ** n;
    return mc(B(`Solve ${a}^(x + ${k}) = ${b}.`, `${a}^(x + ${k}) = ${b} විසඳන්න.`), `x = ${n - k}`, [`x = ${n + k}`, `x = ${n}`, `x = ${k - n}`], [B(`Write ${b} as a power of ${a}: ${b} = ${a}^${n}.`, `${b}, ${a} හි බලයක් ලෙස ලියන්න: ${b} = ${a}^${n}.`), B(`Equate the indices: x + ${k} = ${n}.`, `දර්ශක සමාන කරන්න: x + ${k} = ${n}.`), B(`x = ${n} − ${k} = ${n - k}.`, `x = ${n} − ${k} = ${n - k}.`)]);
  }),
  ...T(3, () => {
    const [A, Bb, a, b] = pick([[4, 8, 2, 3], [9, 27, 2, 3], [8, 16, 3, 4], [25, 125, 2, 3], [27, 9, 3, 2]]);
    return mc(B(`Solve ${A}ˣ = ${Bb}.`, `${A}ˣ = ${Bb} විසඳන්න.`), `x = ${fr(b, a)}`, [`x = ${fr(a, b)}`, `x = ${b}`, `x = ${fr(b, 2 * a)}`], [B(`Write both numbers with the same base: ${A} = ${Math.round(Math.pow(A, 1 / a))}^${a} and ${Bb} = ${Math.round(Math.pow(A, 1 / a))}^${b}.`, `සංඛ්‍යා දෙකම එකම පාදයෙන් ලියන්න: ${A} = ${Math.round(Math.pow(A, 1 / a))}^${a} සහ ${Bb} = ${Math.round(Math.pow(A, 1 / a))}^${b}.`), B(`(${Math.round(Math.pow(A, 1 / a))}^${a})ˣ = ${Math.round(Math.pow(A, 1 / a))}^${b}, so ${a}x = ${b}.`, `(${Math.round(Math.pow(A, 1 / a))}^${a})ˣ = ${Math.round(Math.pow(A, 1 / a))}^${b}, එබැවින් ${a}x = ${b}.`), B(`x = ${b}/${a} = ${fr(b, a)}.`, `x = ${b}/${a} = ${fr(b, a)}.`)]);
  })
];
QB11['u2-3'] = () => [
  ...T(3, () => {
    const a = pick([2, 3, 5]), n = ri(2, 5);
    return mc(B(`Find log${['', '', '₂', '₃', '', '₅'][a]} ${a ** n}.`, `log${['', '', '₂', '₃', '', '₅'][a]} ${a ** n} සොයන්න.`), String(n), [String(n + 1), String(a ** n / a), String(n - 1)], [B(`logₐ N = n means aⁿ = N. Ask: ${a} to what power gives ${a ** n}?`, `logₐ N = n යන්නෙන් aⁿ = N අදහස් වේ. ${a} හි කුමන බලයෙන් ${a ** n} ලැබේ ද?`), B(`${a}^${n} = ${a ** n}.`, `${a}^${n} = ${a ** n}.`), B(`So the logarithm is ${n}.`, `එබැවින් ලඝුගණකය ${n} වේ.`)]);
  }),
  ...T(3, () => {
    const p = pick([[2, 50], [4, 25], [5, 20], [8, 125], [20, 50], [25, 40]]);
    const v = Math.round(Math.log10(p[0] * p[1]));
    return mc(B(`Simplify lg ${p[0]} + lg ${p[1]}.`, `lg ${p[0]} + lg ${p[1]} සුළු කරන්න.`), String(v), [`lg ${p[0] + p[1]}`, String(v + 1), String(v - 1)], [B('Use the law lg m + lg n = lg mn.', 'lg m + lg n = lg mn නීතිය භාවිත කරන්න.'), B(`lg ${p[0]} + lg ${p[1]} = lg (${p[0]} × ${p[1]}) = lg ${p[0] * p[1]}.`, `lg ${p[0]} + lg ${p[1]} = lg (${p[0]} × ${p[1]}) = lg ${p[0] * p[1]}.`), B(`${p[0] * p[1]} = 10^${v}, so lg ${p[0] * p[1]} = ${v}.`, `${p[0] * p[1]} = 10^${v}, එබැවින් lg ${p[0] * p[1]} = ${v}.`)]);
  }),
  ...T(2, () => {
    const p = pick([[500, 5], [300, 3], [2000, 2], [50, 5], [700, 7]]);
    const v = Math.round(Math.log10(p[0] / p[1]));
    return mc(B(`Simplify lg ${p[0]} − lg ${p[1]}.`, `lg ${p[0]} − lg ${p[1]} සුළු කරන්න.`), String(v), [`lg ${p[0] - p[1]}`, String(v + 1), String(v * 10)], [B('Use the law lg m − lg n = lg (m/n).', 'lg m − lg n = lg (m/n) නීතිය භාවිත කරන්න.'), B(`lg ${p[0]} − lg ${p[1]} = lg (${p[0]} ÷ ${p[1]}) = lg ${p[0] / p[1]}.`, `lg ${p[0]} − lg ${p[1]} = lg (${p[0]} ÷ ${p[1]}) = lg ${p[0] / p[1]}.`), B(`${p[0] / p[1]} = 10^${v}, so the answer is ${v}.`, `${p[0] / p[1]} = 10^${v}, එබැවින් පිළිතුර ${v}.`)]);
  }),
  mc(B('Which law is correct?', 'නිවැරදි නීතිය කුමක් ද?'), 'log mⁿ = n log m', ['log(m + n) = log m + log n', 'log(m/n) = log m ÷ log n', 'log mn = log m × log n'], [B('The three laws are: log mn = log m + log n, log (m/n) = log m − log n, log mⁿ = n log m.', 'නීති තුන: log mn = log m + log n, log (m/n) = log m − log n, log mⁿ = n log m.'), B('log(m + n) and log m × log n have no such laws, so only log mⁿ = n log m is correct.', 'log(m + n) සහ log m × log n සඳහා එවැනි නීති නැත; එබැවින් log mⁿ = n log m පමණක් නිවැරදි ය.')]),
  mc(B('Simplify 3 lg 2 + lg 125.', '3 lg 2 + lg 125 සුළු කරන්න.'), '3', ['2', 'lg 131', '5'], [B('Use n log m = log mⁿ: 3 lg 2 = lg 2³ = lg 8.', 'n log m = log mⁿ භාවිත කරන්න: 3 lg 2 = lg 2³ = lg 8.'), B('lg 8 + lg 125 = lg (8 × 125) = lg 1000.', 'lg 8 + lg 125 = lg (8 × 125) = lg 1000.'), B('1000 = 10³, so lg 1000 = 3.', '1000 = 10³, එබැවින් lg 1000 = 3.')])
];

/* ======================= Unit 3 ======================= */
const NUMS = [2.35, 4.08, 5.62, 7.3, 3.72, 8.13, 2.56, 6.4, 9.15, 1.87];
QB11['u3-1'] = () => [
  ...T(5, () => {
    const m = pick(NUMS), e = ri(1, 4), x = m / 10 ** e, xs = x.toFixed(e + 2).replace(/0+$/, '');
    return mc(B(`What is the characteristic of lg ${xs}?`, `lg ${xs} හි පූර්ණාංශය කුමක් ද?`), bar(-e), [bar(-e - 1), String(e), bar(1 - e === 0 ? -2 : -e + 1)].map(String),
      [B(`Write the number in scientific form: ${xs} = ${m} × 10⁻${e}.`, `සංඛ්‍යාව විද්‍යාත්මක අංකනයෙන් ලියන්න: ${xs} = ${m} × 10⁻${e}.`), B(`The power of 10 is −${e}; this is the characteristic.`, `10 හි බලය −${e} වේ; මෙය පූර්ණාංශයයි.`), B(`It is written with a bar: ${bar(-e)}.`, `එය වියුතියක් සහිතව ලියනු ලැබේ: ${bar(-e)}.`)]);
  }),
  ...T(4, () => {
    const m = pick(NUMS), e = ri(1, 3), x = m / 10 ** e, xs = x.toFixed(e + 2).replace(/0+$/, ''), mm = mant11(m);
    return mc(B(`lg ${m} = ${mm}. Find lg ${xs}.`, `lg ${m} = ${mm}. lg ${xs} සොයන්න.`), bar(-e) + mm.slice(1), [bar(-e - 1) + mm.slice(1), '−' + e + mm.slice(1), String(e) + mm.slice(1)],
      [B(`${xs} = ${m} × 10⁻${e}. The digits are the same as in ${m}, so the mantissa is the same: ${mm}.`, `${xs} = ${m} × 10⁻${e}. ඉලක්කම් ${m} හි ඇති ඒවාම බැවින් දශමාංශය එයම වේ: ${mm}.`), B(`The characteristic is the power of 10: ${bar(-e)}.`, `පූර්ණාංශය 10 හි බලයයි: ${bar(-e)}.`), B(`lg ${xs} = ${bar(-e) + mm.slice(1)}.`, `lg ${xs} = ${bar(-e) + mm.slice(1)}.`)]);
  }),
  mc(B('2̄.4 means…', '2̄.4 යනු…'), '−2 + 0.4', ['−2.4', '−2 − 0.4', '2 − 0.4'], [B('In bar notation the bar is only over the characteristic.', 'වියුති අංකනයේ වියුතිය ඇත්තේ පූර්ණාංශය මත පමණි.'), B('So 2̄.4 = −2 + 0.4 (the mantissa 0.4 stays positive), which equals −1.6.', 'එබැවින් 2̄.4 = −2 + 0.4 (දශමාංශය 0.4 ධන ලෙස පවතී); එය −1.6 ට සමාන වේ.')])
];
QB11['u3-2'] = () => [
  ...T(5, () => {
    const m = pick([2, 3, 5, 7, 4, 6, 8]), e = ri(-3, 3), mm = mant11(m), x = m * 10 ** e;
    const xs = e < 0 ? x.toFixed(-e) : String(x);
    return mc(B(`lg x = ${(e < 0 ? bar(e) : String(e)) + mm.slice(1)}. Find x.`, `lg x = ${(e < 0 ? bar(e) : String(e)) + mm.slice(1)}. x සොයන්න.`), xs,
      [e < 0 ? (m * 10 ** (e - 1)).toFixed(1 - e) : String(m * 10 ** (e + 1)), e < 0 ? (m * 10 ** (e + 1)).toFixed(Math.max(0, -e - 1)) : String(m * 10 ** Math.max(0, e - 1)), String(m + e)],
      [B(`Find the antilog of the mantissa from the table: antilog ${mm} = ${m}.`, `දශමාංශයේ ප්‍රතිලඝුගණකය වගුවෙන් සොයන්න: ප්‍රතිලඝුගණකය ${mm} = ${m}.`), B(`The characteristic ${e < 0 ? bar(e) : e} gives the power of 10: × 10${SUP(e)}.`, `${e < 0 ? bar(e) : e} පූර්ණාංශයෙන් 10 හි බලය ලැබේ: × 10${SUP(e)}.`), B(`x = ${m} × 10${SUP(e)} = ${xs}.`, `x = ${m} × 10${SUP(e)} = ${xs}.`)]);
  }),
  mc(B('The antilogarithm of a logarithm is…', 'ලඝුගණකයක ප්‍රතිලඝුගණකය…'), B('the original number', 'මුල් සංඛ්‍යාවයි'), [B('its reciprocal', 'එහි පරස්පරයයි'), B('always 10', 'සැමවිටම 10 යි'), B('zero', 'ශුන්‍යයයි')], [B('If lg x = y, then the antilog of y is 10ʸ = x.', 'lg x = y නම් y හි ප්‍රතිලඝුගණකය 10ʸ = x වේ.'), B('So taking the antilog undoes the logarithm and gives back the original number.', 'එබැවින් ප්‍රතිලඝුගණකය ගැනීමෙන් ලඝුගණකය අහෝසි වී මුල් සංඛ්‍යාව නැවත ලැබේ.')]),
  mc(B('Which calculator key gives the antilogarithm?', 'ප්‍රතිලඝුගණකය ලබා දෙන ගණක යන්ත්‍ර යතුර කුමක් ද?'), '10ˣ', ['log', 'x²', '√'], [B('lg x = y means 10ʸ = x.', 'lg x = y යනු 10ʸ = x යන්නයි.'), B('So the antilog of y is 10ʸ: use the 10ˣ key (SHIFT log).', 'එබැවින් y හි ප්‍රතිලඝුගණකය 10ʸ වේ: 10ˣ යතුර (SHIFT log) භාවිත කරන්න.')])
];
QB11['u3-3'] = () => [
  ...T(5, () => {
    const c1 = -ri(1, 3), c2 = -ri(1, 2), m1 = ri(1, 9) / 10, m2 = ri(1, 9) / 10;
    const tot = c1 + m1 + c2 + m2, c = Math.floor(tot + 1e-9), m = Math.round((tot - c) * 10) / 10;
    const show = (cc, mm) => (cc < 0 ? bar(cc) : String(cc)) + String(mm.toFixed(1)).slice(1);
    return mc(B(`Simplify ${show(c1, m1)} + ${show(c2, m2)}.`, `${show(c1, m1)} + ${show(c2, m2)} සුළු කරන්න.`), show(c, m), [show(c - 1, m), show(c1 + c2, (m1 + m2) % 1), show(c + 1, m)].filter(x => x !== show(c, m)),
      [B(`Add the mantissas (decimal parts): ${m1} + ${m2} = ${N(m1 + m2, 1)}.`, `දශමාංශ එකතු කරන්න: ${m1} + ${m2} = ${N(m1 + m2, 1)}.`), m1 + m2 >= 1 ? B(`This is more than 1, so carry 1 to the characteristics.`, `මෙය 1 ට වැඩි බැවින් පූර්ණාංශවලට 1 ක් ගෙන යන්න.`) : '', B(`Add the characteristics: ${c1} + ${c2}${m1 + m2 >= 1 ? ' + 1' : ''} = ${c}.`, `පූර්ණාංශ එකතු කරන්න: ${c1} + ${c2}${m1 + m2 >= 1 ? ' + 1' : ''} = ${c}.`), B(`Answer in bar notation: ${show(c, m)}.`, `වියුති අංකනයෙන් පිළිතුර: ${show(c, m)}.`)]);
  }),
  ...T(4, () => {
    const c1 = -ri(0, 2), c2 = -ri(1, 2), m1 = ri(1, 9) / 10, m2 = ri(1, 9) / 10;
    const tot = c1 + m1 - (c2 + m2), c = Math.floor(tot + 1e-9), m = Math.round((tot - c) * 10) / 10;
    const show = (cc, mm) => (cc < 0 ? bar(cc) : String(cc)) + String(mm.toFixed(1)).slice(1);
    return mc(B(`Simplify ${show(c1, m1)} − ${show(c2, m2)}.`, `${show(c1, m1)} − ${show(c2, m2)} සුළු කරන්න.`), show(c, m), [show(c - 1, m), show(c + 1, m), show(c1 - c2, Math.abs(m1 - m2))].filter(x => x !== show(c, m)),
      [B(`Write each as a number: ${show(c1, m1)} = ${c1} + ${m1} = ${N(c1 + m1, 1)} and ${show(c2, m2)} = ${c2} + ${m2} = ${N(c2 + m2, 1)}.`, `දෙකම සංඛ්‍යා ලෙස ලියන්න: ${show(c1, m1)} = ${c1} + ${m1} = ${N(c1 + m1, 1)} සහ ${show(c2, m2)} = ${c2} + ${m2} = ${N(c2 + m2, 1)}.`), B(`Subtract: ${N(c1 + m1, 1)} − (${N(c2 + m2, 1)}) = ${N(tot, 1)}.`, `අඩු කරන්න: ${N(c1 + m1, 1)} − (${N(c2 + m2, 1)}) = ${N(tot, 1)}.`), B(`Write with a positive mantissa: ${N(tot, 1)} = ${c} + ${m} = ${show(c, m)}.`, `ධන දශමාංශයක් සහිතව ලියන්න: ${N(tot, 1)} = ${c} + ${m} = ${show(c, m)}.`)]);
  })
];
QB11['u3-4'] = () => [
  ...T(4, () => {
    const c = -ri(1, 3), m = ri(1, 9) / 10, k = ri(2, 3), tot = (c + m) * k, cc = Math.floor(tot + 1e-9), mm = Math.round((tot - cc) * 10) / 10;
    const show = (a, b) => (a < 0 ? bar(a) : String(a)) + String(b.toFixed(1)).slice(1);
    return mc(B(`Simplify ${show(c, m)} × ${k}.`, `${show(c, m)} × ${k} සුළු කරන්න.`), show(cc, mm), [show(c * k, (m * k) % 1), show(cc + 1, mm), show(cc - 1, mm)].filter(x => x !== show(cc, mm)),
      [B(`Multiply the mantissa: ${k} × ${m} = ${N(k * m, 1)}.`, `දශමාංශය ගුණ කරන්න: ${k} × ${m} = ${N(k * m, 1)}.`), B(`Multiply the characteristic: ${k} × (${c}) = ${k * c}.`, `පූර්ණාංශය ගුණ කරන්න: ${k} × (${c}) = ${k * c}.`), B(`Add the whole-number part of ${N(k * m, 1)} to ${k * c}: ${k * c} + ${Math.floor(k * m + 1e-9)} = ${cc}, mantissa ${mm}. Answer ${show(cc, mm)}.`, `${N(k * m, 1)} හි පූර්ණ කොටස ${k * c} ට එකතු කරන්න: ${k * c} + ${Math.floor(k * m + 1e-9)} = ${cc}, දශමාංශය ${mm}. පිළිතුර ${show(cc, mm)}.`)]);
  }),
  ...T(4, () => {
    const k = pick([2, 3]), cc = -ri(1, 2), mm = ri(1, 9) / 10, tot = (cc + mm) * k, c = Math.floor(tot + 1e-9), m = Math.round((tot - c) * 10) / 10;
    const show = (a, b) => (a < 0 ? bar(a) : String(a)) + String(b.toFixed(1)).slice(1);
    return mc(B(`Simplify ${show(c, m)} ÷ ${k}.`, `${show(c, m)} ÷ ${k} සුළු කරන්න.`), show(cc, mm), [show(cc + 1, mm), show(cc - 1, mm), show(Math.round(c / k), Math.min(0.9, m / k))].filter(x => x !== show(cc, mm)),
      [B(`The characteristic ${c} must be a multiple of ${k}. Write ${show(c, m)} = ${k * cc} + ${N(c - k * cc + m, 1)}.`, `පූර්ණාංශය ${c}, ${k} හි ගුණාකාරයක් විය යුතු ය. ${show(c, m)} = ${k * cc} + ${N(c - k * cc + m, 1)} ලෙස ලියන්න.`), B(`Divide each part by ${k}: ${k * cc} ÷ ${k} = ${cc} and ${N(c - k * cc + m, 1)} ÷ ${k} = ${mm}.`, `එක් එක් කොටස ${k} න් බෙදන්න: ${k * cc} ÷ ${k} = ${cc} සහ ${N(c - k * cc + m, 1)} ÷ ${k} = ${mm}.`), B(`Answer: ${show(cc, mm)}.`, `පිළිතුර: ${show(cc, mm)}.`)]);
  })
];
QB11['u3-5'] = () => [
  ...T(4, () => {
    const a = pick([2, 3, 4, 5]), b = pick([2.5, 4, 5, 2]), p = a * b;
    return mc(B(`lg x = lg ${a} + lg ${b}. Find x.`, `lg x = lg ${a} + lg ${b}. x සොයන්න.`), N(p, 2), [N(a + b, 2), N(a / b, 2), N(p * 10, 2)], [B('Use lg a + lg b = lg (a × b).', 'lg a + lg b = lg (a × b) භාවිත කරන්න.'), B(`lg x = lg (${a} × ${b}) = lg ${N(p, 2)}.`, `lg x = lg (${a} × ${b}) = lg ${N(p, 2)}.`), B(`So x = ${N(p, 2)}.`, `එබැවින් x = ${N(p, 2)}.`)]);
  }),
  ...T(3, () => {
    const n = pick([4, 9, 16, 25, 64, 81]), r = Math.sqrt(n);
    return mc(B(`To find √${n / 100} with logs, the logarithm is…`, `ලඝු සමඟ √${n / 100} සෙවීමට ලඝුගණකය…`), B('divided by 2', '2 න් බෙදේ'), [B('multiplied by 2', '2 න් ගුණ වේ'), B('squared', 'වර්ග වේ'), B('halved only in the characteristic', 'පූර්ණාංශයේ පමණක් අඩක් වේ')], [B('√x = x^(1/2), and lg x^(1/2) = ½ lg x.', '√x = x^(1/2) වන අතර lg x^(1/2) = ½ lg x.'), B('So you find the logarithm and divide it by 2, then take the antilog.', 'එබැවින් ලඝුගණකය සොයා එය 2 න් බෙදා ප්‍රතිලඝුගණකය ගන්න.'), B(`Check: √${n / 100} = ${r / 10}.`, `පරීක්ෂාව: √${n / 100} = ${r / 10}.`)]);
  }),
  ...T(3, () => {
    const x = pick([3, 7, 12, 45, 0.5, 0.08, 250]);
    return mc(B(`What does a calculator show for log ${x} (4 decimal places)?`, `log ${x} සඳහා ගණක යන්ත්‍රය පෙන්වන්නේ කුමක් ද (දශමස්ථාන 4)?`), lg4b(x).replace('-', '−'), [(Math.log10(x) + 1).toFixed(4).replace('-', '−'), mant11(x), (Math.log(x)).toFixed(4).replace('-', '−')], [B(`Press: log ${x} =`, `ඔබන්න: log ${x} =`), B(`The display shows ${lg4b(x).replace('-', '−')} (to 4 decimal places).`, `තිරයේ ${lg4b(x).replace('-', '−')} පෙන්වයි (දශමස්ථාන 4 කට).`), x < 1 ? B('For a number less than 1 the calculator gives a negative logarithm (not bar notation).', '1 ට අඩු සංඛ්‍යාවක් සඳහා ගණක යන්ත්‍රය සෘණ ලඝුගණකයක් දෙයි (වියුති අංකනයෙන් නොවේ).') : '']);
  })
];

/* ======================= Unit 4 ======================= */
QB11['u4-1'] = () => [
  ...T(5, () => {
    const a = pick([6, 8, 10, 12, 14, 16]), l = a / 2 + ri(2, 9);
    return mc(B(`A square based pyramid has base side ${a} cm and slant height ${l} cm. Find its total surface area.`, `සමචතුරස්‍රාකාර පාදයක් සහිත පිරමීඩයක පාදයේ පැත්ත ${a} cm සහ ඇල උස ${l} cm. මුළු පෘෂ්ඨ වර්ගඵලය සොයන්න.`), U(a * a + 2 * a * l, 'cm²'),
      [U(2 * a * l, 'cm²'), U(a * a + 4 * a * l, 'cm²'), U(a * a + a * l, 'cm²')], [B(`Base area = a² = ${a}² = ${a * a} cm².`, `පාදයේ වර්ගඵලය = a² = ${a}² = ${a * a} cm².`), B(`Each triangular face = ½ × ${a} × ${l} = ${a * l / 2} cm². Four faces = 2al = ${2 * a * l} cm².`, `එක් ත්‍රිකෝණාකාර මුහුණතක් = ½ × ${a} × ${l} = ${a * l / 2} cm². මුහුණත් හතර = 2al = ${2 * a * l} cm².`), B(`Total = ${a * a} + ${2 * a * l} = ${a * a + 2 * a * l} cm².`, `මුළු එකතුව = ${a * a} + ${2 * a * l} = ${a * a + 2 * a * l} cm².`)], DG.pyr({ a: a + ' cm', l: l + ' cm' }));
  }),
  ...T(3, () => {
    const [h, half, l] = pick([[12, 5, 13], [4, 3, 5], [8, 6, 10], [15, 8, 17], [24, 7, 25]]), a = 2 * half;
    return mc(B(`A square based pyramid has base side ${a} cm and perpendicular height ${h} cm. Find the slant height.`, `සමචතුරස්‍රාකාර පාදයක් සහිත පිරමීඩයක පාදයේ පැත්ත ${a} cm සහ ලම්බ උස ${h} cm. ඇල උස සොයන්න.`), U(l, 'cm'), [U(h + half, 'cm'), U(Math.sqrt(h * h + a * a), 'cm'), U(h, 'cm')],
      [B(`The height h, half the base (${a} ÷ 2 = ${half}) and the slant height l make a right-angled triangle.`, `උස h, පාදයෙන් අඩක් (${a} ÷ 2 = ${half}) සහ ඇල උස l ඍජුකෝණික ත්‍රිකෝණයක් සාදයි.`), B(`Pythagoras: l² = ${h}² + ${half}² = ${h * h} + ${half * half} = ${l * l}.`, `පයිතගරස් ප්‍රමේයය: l² = ${h}² + ${half}² = ${h * h} + ${half * half} = ${l * l}.`), B(`l = √${l * l} = ${l} cm.`, `l = √${l * l} = ${l} cm.`)], DG.pyr({ a: a + ' cm', h: h + ' cm', l: 'l' }));
  }),
  mc(B('The slant height of a pyramid is…', 'පිරමීඩයක ඇල උස යනු…'), B('the height of a triangular face', 'ත්‍රිකෝණාකාර මුහුණතක උසයි'), [B('the height from apex to base', 'ශීර්ෂයේ සිට පාදයට උසයි'), B('a side of the base', 'පාදයේ පැත්තකි'), B('a slant edge', 'ඇල දාරයකි')], [B('The perpendicular height goes from the apex straight down to the centre of the base.', 'ලම්බ උස ශීර්ෂයේ සිට පාදයේ කේන්ද්‍රයට සෘජුවම පහළට යයි.'), B('The slant height goes from the apex down the middle of a triangular face to the base edge: it is the height of that face.', 'ඇල උස ශීර්ෂයේ සිට ත්‍රිකෝණාකාර මුහුණතක මැද දිගේ පාදයේ දාරයට යයි: එය එම මුහුණතේ උසයි.')], DG.pyr({ h: 'h', l: 'l' }))
];
QB11['u4-2'] = () => [
  ...T(5, () => {
    const r = pick([7, 14, 3.5, 21]), l = pick([10, 15, 20, 25, 12]);
    return mc(B(`Find the curved surface area of a cone with radius ${r} cm and slant height ${l} cm. (π = 22/7)`, `අරය ${r} cm සහ ඇල උස ${l} cm වූ කේතුවක වක්‍ර පෘෂ්ඨ වර්ගඵලය සොයන්න. (π = 22/7)`), U(PI * r * l, 'cm²'),
      [U(PI * r * r, 'cm²'), U(2 * PI * r * l, 'cm²'), U(PI * r * l + PI * r * r, 'cm²')], [B('Curved surface area of a cone = πrl.', 'කේතුවක වක්‍ර පෘෂ්ඨ වර්ගඵලය = πrl.'), B(`= 22/7 × ${r} × ${l}.`, `= 22/7 × ${r} × ${l}.`), B(`= ${N(PI * r * l)} cm².`, `= ${N(PI * r * l)} cm².`)], DG.cone({ r: r + ' cm', l: l + ' cm' }));
  }),
  ...T(3, () => {
    const r = pick([7, 14]), l = pick([10, 15, 20]);
    return mc(B(`Find the total surface area of a solid cone with r = ${r} cm and l = ${l} cm. (π = 22/7)`, `r = ${r} cm සහ l = ${l} cm වූ ඝන කේතුවක මුළු පෘෂ්ඨ වර්ගඵලය සොයන්න. (π = 22/7)`), U(PI * r * (l + r), 'cm²'),
      [U(PI * r * l, 'cm²'), U(PI * r * (l + 2 * r), 'cm²'), U(2 * PI * r * l, 'cm²')], [B('Total surface area of a solid cone = curved surface + circular base = πrl + πr².', 'ඝන කේතුවක මුළු පෘෂ්ඨ වර්ගඵලය = වක්‍ර පෘෂ්ඨය + වෘත්තාකාර පාදය = πrl + πr².'), B(`πrl = 22/7 × ${r} × ${l} = ${N(PI * r * l)} cm².`, `πrl = 22/7 × ${r} × ${l} = ${N(PI * r * l)} cm².`), B(`πr² = 22/7 × ${r}² = ${N(PI * r * r)} cm².`, `πr² = 22/7 × ${r}² = ${N(PI * r * r)} cm².`), B(`Total = ${N(PI * r * l)} + ${N(PI * r * r)} = ${N(PI * r * (l + r))} cm².`, `මුළු එකතුව = ${N(PI * r * l)} + ${N(PI * r * r)} = ${N(PI * r * (l + r))} cm².`)], DG.cone({ r: r + ' cm', l: l + ' cm' }));
  }),
  ...T(2, () => {
    const [r, h, l] = pick([[6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17]]);
    return mc(B(`A cone has radius ${r} cm and height ${h} cm. Find its slant height.`, `කේතුවක අරය ${r} cm සහ උස ${h} cm. එහි ඇල උස සොයන්න.`), U(l, 'cm'), [U(r + h, 'cm'), U(h - r, 'cm'), U(Math.sqrt(h * h - r * r), 'cm')], [B('The radius r, the height h and the slant height l form a right-angled triangle, with l as the hypotenuse.', 'අරය r, උස h සහ ඇල උස l ඍජුකෝණික ත්‍රිකෝණයක් සාදයි; l කර්ණය වේ.'), B(`l² = r² + h² = ${r}² + ${h}² = ${r * r} + ${h * h} = ${l * l}.`, `l² = r² + h² = ${r}² + ${h}² = ${r * r} + ${h * h} = ${l * l}.`), B(`l = √${l * l} = ${l} cm.`, `l = √${l * l} = ${l} cm.`)], DG.cone({ r: r + ' cm', h: h + ' cm', l: 'l' }));
  })
];
QB11['u4-3'] = () => [
  ...T(5, () => {
    const r = pick([7, 14, 3.5, 21, 10.5]);
    return mc(B(`Find the surface area of a sphere of radius ${r} cm. (π = 22/7)`, `අරය ${r} cm වූ ගෝලයක පෘෂ්ඨ වර්ගඵලය සොයන්න. (π = 22/7)`), U(4 * PI * r * r, 'cm²'), [U(PI * r * r, 'cm²'), U(2 * PI * r * r, 'cm²'), U(4 / 3 * PI * r ** 3, 'cm²')], [B('Surface area of a sphere = 4πr².', 'ගෝලයක පෘෂ්ඨ වර්ගඵලය = 4πr².'), B(`= 4 × 22/7 × ${r} × ${r}.`, `= 4 × 22/7 × ${r} × ${r}.`), B(`= ${N(4 * PI * r * r)} cm².`, `= ${N(4 * PI * r * r)} cm².`)], DG.sphere({ r: r + ' cm' }));
  }),
  ...T(3, () => {
    const r = pick([7, 14, 3.5]);
    return mc(B(`Find the total surface area of a solid hemisphere of radius ${r} cm. (π = 22/7)`, `අරය ${r} cm වූ ඝන අර්ධ ගෝලයක මුළු පෘෂ්ඨ වර්ගඵලය සොයන්න. (π = 22/7)`), U(3 * PI * r * r, 'cm²'), [U(2 * PI * r * r, 'cm²'), U(4 * PI * r * r, 'cm²'), U(PI * r * r, 'cm²')], [B('A solid hemisphere has a curved surface (half of 4πr² = 2πr²) and a flat circular face (πr²).', 'ඝන අර්ධ ගෝලයකට වක්‍ර පෘෂ්ඨයක් (4πr² න් අඩක් = 2πr²) සහ පැතලි වෘත්තාකාර මුහුණතක් (πr²) ඇත.'), B('Total = 2πr² + πr² = 3πr².', 'මුළු එකතුව = 2πr² + πr² = 3πr².'), B(`= 3 × 22/7 × ${r}² = ${N(3 * PI * r * r)} cm².`, `= 3 × 22/7 × ${r}² = ${N(3 * PI * r * r)} cm².`)], DG.sphere({ r: r + ' cm', hemi: true }));
  }),
  ...T(2, () => {
    const r = pick([7, 14, 21]), A = 4 * PI * r * r;
    return mc(B(`A sphere has surface area ${N(A)} cm². Find its radius. (π = 22/7)`, `ගෝලයක පෘෂ්ඨ වර්ගඵලය ${N(A)} cm². එහි අරය සොයන්න. (π = 22/7)`), U(r, 'cm'), [U(2 * r, 'cm'), U(r / 2, 'cm'), U(r * r, 'cm')], [B(`Use 4πr² = ${N(A)}.`, `4πr² = ${N(A)} භාවිත කරන්න.`), B(`4 × 22/7 = 88/7, so r² = ${N(A)} × 7/88 = ${r * r}.`, `4 × 22/7 = 88/7, එබැවින් r² = ${N(A)} × 7/88 = ${r * r}.`), B(`r = √${r * r} = ${r} cm.`, `r = √${r * r} = ${r} cm.`)], DG.sphere({ r: 'r' }));
  })
];

/* ======================= Unit 5 ======================= */
QB11['u5-1'] = () => [
  ...T(6, () => {
    const a = pick([3, 6, 9, 10, 12]), h = pick([5, 6, 8, 10, 12, 15]);
    return mc(B(`Find the volume of a square based pyramid with base side ${a} cm and height ${h} cm.`, `පාදයේ පැත්ත ${a} cm සහ උස ${h} cm වූ සමචතුරස්‍රාකාර පාදයක් සහිත පිරමීඩයක පරිමාව සොයන්න.`), U(a * a * h / 3, 'cm³'), [U(a * a * h, 'cm³'), U(a * a * h / 2, 'cm³'), U(a * h / 3, 'cm³')], [B('Volume of a pyramid = ⅓ × base area × height.', 'පිරමීඩයක පරිමාව = ⅓ × පාදයේ වර්ගඵලය × උස.'), B(`Base area = ${a}² = ${a * a} cm².`, `පාදයේ වර්ගඵලය = ${a}² = ${a * a} cm².`), B(`V = ⅓ × ${a * a} × ${h} = ${N(a * a * h / 3)} cm³.`, `V = ⅓ × ${a * a} × ${h} = ${N(a * a * h / 3)} cm³.`)], DG.pyr({ a: a + ' cm', h: h + ' cm' }));
  }),
  ...T(3, () => {
    const a = pick([6, 9, 12]), h = pick([4, 5, 10]), V = a * a * h / 3;
    return mc(B(`A pyramid of volume ${V} cm³ has a square base of side ${a} cm. Find its height.`, `පරිමාව ${V} cm³ වූ පිරමීඩයක සමචතුරස්‍රාකාර පාදයේ පැත්ත ${a} cm. එහි උස සොයන්න.`), U(h, 'cm'), [U(3 * h, 'cm'), U(h / 3, 'cm'), U(V / a, 'cm')], [B(`V = ⅓ × a² × h, so ${V} = ⅓ × ${a * a} × h.`, `V = ⅓ × a² × h, එබැවින් ${V} = ⅓ × ${a * a} × h.`), B(`Multiply both sides by 3: ${3 * V} = ${a * a} × h.`, `දෙපැත්තම 3 න් ගුණ කරන්න: ${3 * V} = ${a * a} × h.`), B(`h = ${3 * V} ÷ ${a * a} = ${h} cm.`, `h = ${3 * V} ÷ ${a * a} = ${h} cm.`)], DG.pyr({ a: a + ' cm', h: 'h' }));
  }),
  mc(B('A pyramid and a prism have the same base and height. The pyramid\'s volume is…', 'පිරමීඩයකට සහ ප්‍රිස්මයකට එකම පාදය සහ උස ඇත. පිරමීඩයේ පරිමාව…'), B('one third of the prism', 'ප්‍රිස්මයෙන් තුනෙන් එකකි'), [B('half of the prism', 'ප්‍රිස්මයෙන් අඩකි'), B('equal to the prism', 'ප්‍රිස්මයට සමාන ය'), B('two thirds of the prism', 'ප්‍රිස්මයෙන් තුනෙන් දෙකකි')], [B('Prism volume = base area × height.', 'ප්‍රිස්මයේ පරිමාව = පාදයේ වර්ගඵලය × උස.'), B('Pyramid volume = ⅓ × base area × height.', 'පිරමීඩයේ පරිමාව = ⅓ × පාදයේ වර්ගඵලය × උස.'), B('So with the same base and height, the pyramid holds one third of the prism.', 'එබැවින් එකම පාදය සහ උස ඇති විට පිරමීඩයේ ධාරිතාව ප්‍රිස්මයෙන් තුනෙන් එකකි.')])
];
QB11['u5-2'] = () => [
  ...T(6, () => {
    const r = pick([7, 14, 3.5]), h = pick([3, 6, 9, 12, 15]);
    return mc(B(`Find the volume of a cone with radius ${r} cm and height ${h} cm. (π = 22/7)`, `අරය ${r} cm සහ උස ${h} cm වූ කේතුවක පරිමාව සොයන්න. (π = 22/7)`), U(PI * r * r * h / 3, 'cm³'), [U(PI * r * r * h, 'cm³'), U(PI * r * h / 3, 'cm³'), U(PI * r * r * h / 2, 'cm³')], [B('Volume of a cone = ⅓πr²h.', 'කේතුවක පරිමාව = ⅓πr²h.'), B(`= ⅓ × 22/7 × ${r} × ${r} × ${h}.`, `= ⅓ × 22/7 × ${r} × ${r} × ${h}.`), B(`= ${N(PI * r * r * h / 3)} cm³.`, `= ${N(PI * r * r * h / 3)} cm³.`)], DG.cone({ r: r + ' cm', h: h + ' cm' }));
  }),
  ...T(2, () => {
    const [r, h, l] = pick([[6, 8, 10], [5, 12, 13], [9, 12, 15]]);
    return mc(B(`A cone has radius ${r} cm and slant height ${l} cm. Find its height.`, `කේතුවක අරය ${r} cm සහ ඇල උස ${l} cm. එහි උස සොයන්න.`), U(h, 'cm'), [U(l - r, 'cm'), U(l, 'cm'), U(r + l, 'cm')], [B('The height, radius and slant height form a right-angled triangle; l is the hypotenuse.', 'උස, අරය සහ ඇල උස ඍජුකෝණික ත්‍රිකෝණයක් සාදයි; l කර්ණයයි.'), B(`h² = l² − r² = ${l * l} − ${r * r} = ${h * h}.`, `h² = l² − r² = ${l * l} − ${r * r} = ${h * h}.`), B(`h = √${h * h} = ${h} cm.`, `h = √${h * h} = ${h} cm.`)], DG.cone({ r: r + ' cm', h: 'h', l: l + ' cm' }));
  }),
  mc(B('A cylinder holds 600 cm³. A cone with the same base and height holds…', 'සිලින්ඩරයක 600 cm³ ඇත. එකම පාදය සහ උස ඇති කේතුවක ඇත්තේ…'), '200 cm³', ['300 cm³', '400 cm³', '1800 cm³'], [B('Cylinder: V = πr²h. Cone with the same base and height: V = ⅓πr²h.', 'සිලින්ඩරය: V = πr²h. එකම පාදය සහ උස ඇති කේතුව: V = ⅓πr²h.'), B('So the cone holds ⅓ of 600 = 200 cm³.', 'එබැවින් කේතුවේ ධාරිතාව 600 න් ⅓ = 200 cm³.')])
];
QB11['u5-3'] = () => [
  ...T(5, () => {
    const r = pick([3, 6, 7, 21, 10.5]);
    return mc(B(`Find the volume of a sphere of radius ${r} cm. (π = 22/7)`, `අරය ${r} cm වූ ගෝලයක පරිමාව සොයන්න. (π = 22/7)`), U(4 / 3 * PI * r ** 3, 'cm³'), [U(4 * PI * r * r, 'cm³'), U(2 / 3 * PI * r ** 3, 'cm³'), U(PI * r ** 3, 'cm³')], [B('Volume of a sphere = 4/3 πr³.', 'ගෝලයක පරිමාව = 4/3 πr³.'), B(`${r}³ = ${r ** 3}.`, `${r}³ = ${r ** 3}.`), B(`V = 4/3 × 22/7 × ${r ** 3} = ${N(4 / 3 * PI * r ** 3)} cm³.`, `V = 4/3 × 22/7 × ${r ** 3} = ${N(4 / 3 * PI * r ** 3)} cm³.`)], DG.sphere({ r: r + ' cm' }));
  }),
  ...T(3, () => {
    const r = pick([3, 7, 21]);
    return mc(B(`Find the volume of a hemisphere of radius ${r} cm. (π = 22/7)`, `අරය ${r} cm වූ අර්ධ ගෝලයක පරිමාව සොයන්න. (π = 22/7)`), U(2 / 3 * PI * r ** 3, 'cm³'), [U(4 / 3 * PI * r ** 3, 'cm³'), U(2 * PI * r * r, 'cm³'), U(1 / 3 * PI * r ** 3, 'cm³')], [B('A hemisphere is half a sphere: V = ½ × 4/3 πr³ = ⅔πr³.', 'අර්ධ ගෝලයක් ගෝලයකින් අඩකි: V = ½ × 4/3 πr³ = ⅔πr³.'), B(`= ⅔ × 22/7 × ${r}³ = ⅔ × 22/7 × ${r ** 3}.`, `= ⅔ × 22/7 × ${r}³ = ⅔ × 22/7 × ${r ** 3}.`), B(`= ${N(2 / 3 * PI * r ** 3)} cm³.`, `= ${N(2 / 3 * PI * r ** 3)} cm³.`)], DG.sphere({ r: r + ' cm', hemi: true }));
  }),
  ...T(3, () => {
    const r = pick([3, 6, 7, 21]), V = 4 / 3 * PI * r ** 3;
    return mc(B(`A sphere has volume ${N(V)} cm³. Find its radius. (π = 22/7)`, `ගෝලයක පරිමාව ${N(V)} cm³. එහි අරය සොයන්න. (π = 22/7)`), U(r, 'cm'), [U(2 * r, 'cm'), U(r * r, 'cm'), U(r + 1, 'cm')], [B(`4/3 πr³ = ${N(V)}.`, `4/3 πr³ = ${N(V)}.`), B(`Divide by 4/3 × 22/7 = 88/21: r³ = ${N(V)} × 21/88 = ${r ** 3}.`, `4/3 × 22/7 = 88/21 න් බෙදන්න: r³ = ${N(V)} × 21/88 = ${r ** 3}.`), B(`r = ∛${r ** 3} = ${r} cm.`, `r = ∛${r ** 3} = ${r} cm.`)], DG.sphere({ r: 'r' }));
  }),
  mc(B('If the radius of a sphere is doubled, its volume becomes…', 'ගෝලයක අරය දෙගුණ කළ විට එහි පරිමාව…'), B('8 times', '8 ගුණයක් වේ'), [B('2 times', '2 ගුණයක් වේ'), B('4 times', '4 ගුණයක් වේ'), B('6 times', '6 ගුණයක් වේ')], [B('V = 4/3 πr³. Replace r by 2r.', 'V = 4/3 πr³. r වෙනුවට 2r ආදේශ කරන්න.'), B('4/3 π(2r)³ = 4/3 π × 8r³ = 8 × (4/3 πr³).', '4/3 π(2r)³ = 4/3 π × 8r³ = 8 × (4/3 πr³).'), B('So the volume becomes 8 times as large.', 'එබැවින් පරිමාව 8 ගුණයක් වේ.')])
];

/* ======================= Unit 6 ======================= */
QB11['u6-1'] = () => [
  ...T(5, () => {
    const k = ri(1, 5);
    return mc(B(`Expand (x + ${k})³.`, `(x + ${k})³ ප්‍රසාරණය කරන්න.`), poly([1, 3 * k, 3 * k * k, k ** 3]), [poly([1, 3 * k, 3 * k, k ** 3]), poly([1, k, k * k, k ** 3]), poly([1, 0, 0, k ** 3])], [B('Use (a + b)³ = a³ + 3a²b + 3ab² + b³ with a = x and b = ' + k + '.', '(a + b)³ = a³ + 3a²b + 3ab² + b³ හි a = x සහ b = ' + k + ' ආදේශ කරන්න.', 'a = x, b = ' + k + ' உடன் (a + b)³ = a³ + 3a²b + 3ab² + b³ ஐப் பயன்படுத்துக.'), `= x³ + 3 × x² × ${k} + 3 × x × ${k}² + ${k}³`, `= ${poly([1, 3 * k, 3 * k * k, k ** 3])}`]);
  }),
  ...T(3, () => {
    const m = ri(2, 3), k = ri(1, 3);
    return mc(B(`Expand (${m}x + ${k})³.`, `(${m}x + ${k})³ ප්‍රසාරණය කරන්න.`), poly([m ** 3, 3 * m * m * k, 3 * m * k * k, k ** 3]), [poly([m, 3 * m * k, 3 * m * k * k, k ** 3]), poly([m ** 3, m * m * k, m * k * k, k ** 3]), poly([m ** 3, 0, 0, k ** 3])], [B(`Use (a + b)³ = a³ + 3a²b + 3ab² + b³ with a = ${m}x and b = ${k}.`, `(a + b)³ = a³ + 3a²b + 3ab² + b³ හි a = ${m}x සහ b = ${k} ආදේශ කරන්න.`), `= (${m}x)³ + 3(${m}x)²(${k}) + 3(${m}x)(${k})² + ${k}³`, `= ${m ** 3}x³ + ${3 * m * m * k}x² + ${3 * m * k * k}x + ${k ** 3}`]);
  }),
  ...T(2, () => {
    const n = pick([11, 12, 21, 101, 102]), a = n > 100 ? 100 : n > 20 ? 20 : 10, b = n - a;
    return mc(B(`Find ${n}³ using (a + b)³.`, `(a + b)³ භාවිතයෙන් ${n}³ සොයන්න.`), N(n ** 3, 0), [N(n ** 3 + 10, 0), N(a ** 3 + b ** 3, 0), N(n ** 3 - 100, 0)], [B(`Write ${n} = ${a} + ${b} and use (a + b)³ = a³ + 3a²b + 3ab² + b³.`, `${n} = ${a} + ${b} ලෙස ලියා (a + b)³ = a³ + 3a²b + 3ab² + b³ භාවිත කරන්න.`), `= ${N(a ** 3, 0)} + ${N(3 * a * a * b, 0)} + ${N(3 * a * b * b, 0)} + ${N(b ** 3, 0)}`, `= ${N(n ** 3, 0)}`]);
  })
];
QB11['u6-2'] = () => [
  ...T(5, () => {
    const k = ri(1, 5);
    return mc(B(`Expand (x − ${k})³.`, `(x − ${k})³ ප්‍රසාරණය කරන්න.`), poly([1, -3 * k, 3 * k * k, -(k ** 3)]), [poly([1, 3 * k, 3 * k * k, k ** 3]), poly([1, -3 * k, -3 * k * k, -(k ** 3)]), poly([1, 0, 0, -(k ** 3)])], [B(`Use (a − b)³ = a³ − 3a²b + 3ab² − b³ with a = x and b = ${k}.`, `(a − b)³ = a³ − 3a²b + 3ab² − b³ හි a = x සහ b = ${k} ආදේශ කරන්න.`), `= x³ − 3 × x² × ${k} + 3 × x × ${k}² − ${k}³`, `= ${poly([1, -3 * k, 3 * k * k, -(k ** 3)])}`, B('The signs alternate: +, −, +, −.', 'ලකුණු මාරුවෙන් මාරුවට එයි: +, −, +, −.')]);
  }),
  ...T(3, () => {
    const m = ri(2, 3), k = ri(1, 3);
    return mc(B(`Expand (${m}x − ${k})³.`, `(${m}x − ${k})³ ප්‍රසාරණය කරන්න.`), poly([m ** 3, -3 * m * m * k, 3 * m * k * k, -(k ** 3)]), [poly([m ** 3, 3 * m * m * k, 3 * m * k * k, k ** 3]), poly([m ** 3, -3 * m * m * k, -3 * m * k * k, -(k ** 3)]), poly([m ** 3, 0, 0, -(k ** 3)])], [B(`Use (a − b)³ = a³ − 3a²b + 3ab² − b³ with a = ${m}x and b = ${k}.`, `(a − b)³ = a³ − 3a²b + 3ab² − b³ හි a = ${m}x සහ b = ${k} ආදේශ කරන්න.`), `= (${m}x)³ − 3(${m}x)²(${k}) + 3(${m}x)(${k})² − ${k}³`, `= ${m ** 3}x³ − ${3 * m * m * k}x² + ${3 * m * k * k}x − ${k ** 3}`]);
  }),
  ...T(2, () => {
    const n = pick([9, 19, 99, 98]), a = n > 90 ? 100 : n > 10 ? 20 : 10, b = a - n;
    return mc(B(`Find ${n}³ using (a − b)³.`, `(a − b)³ භාවිතයෙන් ${n}³ සොයන්න.`), N(n ** 3, 0), [N(a ** 3 - b ** 3, 0), N(n ** 3 + 100, 0), N(n ** 3 - 10, 0)], [B(`Write ${n} = ${a} − ${b} and use (a − b)³ = a³ − 3a²b + 3ab² − b³.`, `${n} = ${a} − ${b} ලෙස ලියා (a − b)³ = a³ − 3a²b + 3ab² − b³ භාවිත කරන්න.`), `= ${N(a ** 3, 0)} − ${N(3 * a * a * b, 0)} + ${N(3 * a * b * b, 0)} − ${N(b ** 3, 0)}`, `= ${N(n ** 3, 0)}`]);
  })
];

/* ======================= Unit 7 ======================= */
QB11['u7-1'] = () => [
  ...T(4, () => {
    const a = ri(2, 6), b = ri(2, 6), c = ri(2, 6);
    const n = a * c, d = b * c;
    return mc(B(`Simplify ${a}x/${b} × ${c}/(${c}x).`, `${a}x/${b} × ${c}/(${c}x) සුළු කරන්න.`), fr(a, b), [fr(a * c, b), `${fr(a, b)}x`, fr(a, b * c)], [B('Multiply the numerators and the denominators.', 'ලව එකිනෙක ද හර එකිනෙක ද ගුණ කරන්න.'), `= (${a}x × ${c}) / (${b} × ${c}x)`, B(`Cancel the common factor ${c}x from top and bottom: = ${a}/${b} = ${fr(a, b)}.`, `උඩ සහ පහළ ඇති පොදු සාධකය ${c}x කපා හරින්න: = ${a}/${b} = ${fr(a, b)}.`)]);
  }),
  ...T(4, () => {
    const p = ri(1, 6), k = ri(2, 5);
    return mc(B(`Simplify (x² − ${p * p})/${k} × ${2 * k}/(x + ${p}).`, `(x² − ${p * p})/${k} × ${2 * k}/(x + ${p}) සුළු කරන්න.`), `2(x − ${p})`, [`2(x + ${p})`, `(x − ${p})/2`, `${2 * k}(x − ${p})`], [B(`Factorise: x² − ${p * p} = (x + ${p})(x − ${p}) (difference of two squares).`, `සාධකවලට වෙන් කරන්න: x² − ${p * p} = (x + ${p})(x − ${p}) (වර්ග දෙකක අන්තරය).`), `= (x + ${p})(x − ${p})/${k} × ${2 * k}/(x + ${p})`, B(`Cancel (x + ${p}), and ${2 * k} ÷ ${k} = 2.`, `(x + ${p}) කපා හරින්න; ${2 * k} ÷ ${k} = 2.`), `= 2(x − ${p})`]);
  }),
  ...T(2, () => {
    const p = ri(1, 4), q = ri(1, 4) + p;
    return mc(B(`Simplify (x + ${p})/(x + ${q}) × (x² + ${p + q}x + ${p * q})/(x + ${p})².`, `(x + ${p})/(x + ${q}) × (x² + ${p + q}x + ${p * q})/(x + ${p})² සුළු කරන්න.`), '1', [`x + ${p}`, `1/(x + ${q})`, `x + ${q}`], [B(`Factorise the quadratic: x² + ${p + q}x + ${p * q} = (x + ${p})(x + ${q}).`, `වර්ගජ ප්‍රකාශනය සාධකවලට වෙන් කරන්න: x² + ${p + q}x + ${p * q} = (x + ${p})(x + ${q}).`), `= (x + ${p})/(x + ${q}) × (x + ${p})(x + ${q})/((x + ${p})(x + ${p}))`, B('Every factor on top cancels with one below, so the answer is 1.', 'උඩ ඇති සෑම සාධකයක්ම පහළ ඇති සාධකයක් සමඟ කැපී යයි; එබැවින් පිළිතුර 1 වේ.')]);
  })
];
QB11['u7-2'] = () => [
  ...T(4, () => {
    const a = ri(2, 6), b = ri(2, 6);
    return mc(B(`Simplify ${a}/x ÷ ${b}/x².`, `${a}/x ÷ ${b}/x² සුළු කරන්න.`), `${fr(a, b)}x`, [fr(a, b), `${fr(b, a)}x`, `${fr(a * b, 1)}/x³`], [B(`To divide, multiply by the reciprocal of ${b}/x², which is x²/${b}.`, `බෙදීමට, ${b}/x² හි පරස්පරය වන x²/${b} න් ගුණ කරන්න.`), `= ${a}/x × x²/${b} = ${a}x²/(${b}x)`, B(`Cancel x: = ${fr(a, b)}x.`, `x කපා හරින්න: = ${fr(a, b)}x.`)]);
  }),
  ...T(4, () => {
    const p = ri(1, 5), k = ri(2, 4);
    return mc(B(`Simplify (x² − ${p * p})/(${k}x) ÷ (x − ${p})/x.`, `(x² − ${p * p})/(${k}x) ÷ (x − ${p})/x සුළු කරන්න.`), `(x + ${p})/${k}`, [`(x − ${p})/${k}`, `${k}(x + ${p})`, `(x + ${p})/(${k}x)`], [B(`Multiply by the reciprocal: ÷ (x − ${p})/x becomes × x/(x − ${p}).`, `පරස්පරයෙන් ගුණ කරන්න: ÷ (x − ${p})/x, × x/(x − ${p}) බවට පත් වේ.`), `= (x + ${p})(x − ${p})/(${k}x) × x/(x − ${p})`, B(`Cancel x and (x − ${p}): = (x + ${p})/${k}.`, `x සහ (x − ${p}) කපා හරින්න: = (x + ${p})/${k}.`)]);
  }),
  mc(B('To divide by a fraction you…', 'භාගයකින් බෙදීමට ඔබ…'), B('multiply by its reciprocal', 'එහි පරස්පරයෙන් ගුණ කරයි'), [B('divide the numerators only', 'ලව පමණක් බෙදයි'), B('subtract the fractions', 'භාග අඩු කරයි'), B('multiply by the same fraction', 'එම භාගයෙන්ම ගුණ කරයි')], [B('Dividing by c/d is the same as multiplying by its reciprocal d/c.', 'c/d න් බෙදීම එහි පරස්පරය වන d/c න් ගුණ කිරීමට සමාන ය.'), '(a/b) ÷ (c/d) = (a/b) × (d/c)', B('Example: 2/3 ÷ 4/5 = 2/3 × 5/4 = 5/6.', 'උදා: 2/3 ÷ 4/5 = 2/3 × 5/4 = 5/6.')])
];

/* ======================= Unit 8 ======================= */
QB11['u8-1'] = () => [
  ...T(5, () => {
    const b = ri(4, 15), h = ri(3, 12);
    return mc(B(`Parallel lines are ${h} cm apart. A triangle has base ${b} cm on one line and apex on the other. Find its area.`, `සමාන්තර රේඛා අතර දුර ${h} cm. ත්‍රිකෝණයක ${b} cm ආධාරකය එක් රේඛාවක ද ශීර්ෂය අනෙක් රේඛාවේ ද ඇත. එහි වර්ගඵලය සොයන්න.`), U(b * h / 2, 'cm²'), [U(b * h, 'cm²'), U(b + h, 'cm²'), U(b * h / 4, 'cm²')], [B('The height of the triangle is the distance between the parallel lines.', 'ත්‍රිකෝණයේ උස සමාන්තර රේඛා අතර දුරයි.'), B('Area of a triangle = ½ × base × height.', 'ත්‍රිකෝණයක වර්ගඵලය = ½ × ආධාරකය × උස.'), B(`= ½ × ${b} × ${h} = ${N(b * h / 2)} cm².`, `= ½ × ${b} × ${h} = ${N(b * h / 2)} cm².`)], DG.between({ tri: true, base: b + ' cm', h: h + ' cm' }));
  }),
  ...T(4, () => {
    const b = ri(4, 15), h = ri(3, 12);
    return mc(B(`A parallelogram has base ${b} cm between parallel lines ${h} cm apart. Find its area.`, `${h} cm දුරින් ඇති සමාන්තර රේඛා අතර සමාන්තරාස්‍රයක ආධාරකය ${b} cm. එහි වර්ගඵලය සොයන්න.`), U(b * h, 'cm²'), [U(b * h / 2, 'cm²'), U(2 * (b + h), 'cm²'), U(b * h * 2, 'cm²')], [B('The height of the parallelogram is the distance between the parallel lines.', 'සමාන්තරාස්‍රයේ උස සමාන්තර රේඛා අතර දුරයි.'), B('Area of a parallelogram = base × height.', 'සමාන්තරාස්‍රයක වර්ගඵලය = ආධාරකය × උස.'), B(`= ${b} × ${h} = ${b * h} cm².`, `= ${b} × ${h} = ${b * h} cm².`)], DG.between({ para: true, base: b + ' cm', h: h + ' cm' }));
  }),
  mc(B('All figures on the same base and between the same parallels have the same…', 'එකම ආධාරකය මත හා එකම සමාන්තර රේඛා අතර ඇති සියලු රූපවලට ඇත්තේ එකම…'), B('perpendicular height', 'ලම්බ උසයි'), [B('perimeter', 'පරිමිතියයි'), B('angles', 'කෝණයි'), B('shape', 'හැඩයයි')], [B('Every figure between the same two parallel lines reaches from one line to the other.', 'එකම සමාන්තර රේඛා දෙක අතර ඇති සෑම රූපයක්ම එක් රේඛාවක සිට අනෙක දක්වා විහිදේ.'), B('So they all have the same perpendicular height: the distance between the parallels.', 'එබැවින් සියල්ලටම එකම ලම්බ උස ඇත: සමාන්තර රේඛා අතර දුර.')], DG.between({ para: true, tri: true, h: 'h' }))
];
QB11['u8-2'] = () => [
  ...T(5, () => {
    const b = ri(5, 14), h = ri(3, 10), A = b * h;
    return mc(B(`ABCD and ABEF are parallelograms on the same base AB, between the same parallels. Area of ABCD = ${A} cm². Find the area of ABEF.`, `ABCD සහ ABEF සමාන්තරාස්‍ර එකම AB ආධාරකය මත එකම සමාන්තර රේඛා අතර ඇත. ABCD හි වර්ගඵලය = ${A} cm². ABEF හි වර්ගඵලය සොයන්න.`), U(A, 'cm²'), [U(A / 2, 'cm²'), U(2 * A, 'cm²'), U(A + b, 'cm²')], [B('Both parallelograms have the same base AB.', 'සමාන්තරාස්‍ර දෙකටම එකම ආධාරකය AB ඇත.'), B('They lie between the same parallels, so they have the same height.', 'ඒවා එකම සමාන්තර රේඛා අතර ඇති බැවින් උස ද සමාන ය.'), B(`Area = base × height is the same, so area of ABEF = ${A} cm².`, `වර්ගඵලය = ආධාරකය × උස සමාන බැවින් ABEF හි වර්ගඵලය = ${A} cm².`)]);
  }),
  ...T(4, () => {
    const b = ri(5, 14), h = ri(3, 10), A = b * h;
    return mc(B(`A parallelogram of area ${A} cm² has base ${b} cm. Find the distance between its parallel sides.`, `වර්ගඵලය ${A} cm² වූ සමාන්තරාස්‍රයක ආධාරකය ${b} cm. එහි සමාන්තර පාද අතර දුර සොයන්න.`), U(h, 'cm'), [U(2 * h, 'cm'), U(A - b, 'cm'), U(h / 2, 'cm')], [B('Area of a parallelogram = base × height.', 'සමාන්තරාස්‍රයක වර්ගඵලය = ආධාරකය × උස.'), B(`${A} = ${b} × h.`, `${A} = ${b} × h.`), B(`h = ${A} ÷ ${b} = ${h} cm.`, `h = ${A} ÷ ${b} = ${h} cm.`)], DG.between({ para: true, base: b + ' cm', h: 'h' }));
  })
];
QB11['u8-3'] = () => [
  ...T(5, () => {
    const A = 2 * ri(8, 40);
    return mc(B(`Parallelogram ABCD has area ${A} cm². E is a point on DC. Find the area of △ABE.`, `ABCD සමාන්තරාස්‍රයේ වර්ගඵලය ${A} cm². E යනු DC මත ලක්ෂ්‍යයකි. △ABE හි වර්ගඵලය සොයන්න.`), U(A / 2, 'cm²'), [U(A, 'cm²'), U(A / 4, 'cm²'), U(2 * A, 'cm²')], [B('△ABE and parallelogram ABCD have the same base AB.', '△ABE සහ ABCD සමාන්තරාස්‍රයට එකම ආධාරකය AB ඇත.'), B('E is on DC, so both lie between the parallels AB and DC.', 'E, DC මත ඇති බැවින් දෙකම AB සහ DC සමාන්තර රේඛා අතර ඇත.'), B(`So △ABE = ½ × parallelogram = ½ × ${A} = ${A / 2} cm².`, `එබැවින් △ABE = ½ × සමාන්තරාස්‍රය = ½ × ${A} = ${A / 2} cm².`)], DG.between({ para: true, tri: true }));
  }),
  ...T(4, () => {
    const A = ri(6, 40);
    return mc(B(`△PQR has area ${A} cm². Find the area of a parallelogram on base QR between the same parallels.`, `△PQR හි වර්ගඵලය ${A} cm². එකම සමාන්තර රේඛා අතර QR ආධාරකය මත ඇති සමාන්තරාස්‍රයක වර්ගඵලය සොයන්න.`), U(2 * A, 'cm²'), [U(A, 'cm²'), U(A / 2, 'cm²'), U(3 * A, 'cm²')], [B('A triangle is half of a parallelogram on the same base and between the same parallels.', 'එකම ආධාරකය මත හා එකම සමාන්තර රේඛා අතර ඇති ත්‍රිකෝණයක් සමාන්තරාස්‍රයෙන් අඩකි.'), B('So the parallelogram = 2 × triangle.', 'එබැවින් සමාන්තරාස්‍රය = 2 × ත්‍රිකෝණය.'), B(`= 2 × ${A} = ${2 * A} cm².`, `= 2 × ${A} = ${2 * A} cm².`)]);
  })
];
QB11['u8-4'] = () => [
  ...T(5, () => {
    const A = ri(6, 40);
    return mc(B(`△ABC has area ${A} cm². D lies on the line through C parallel to AB. Find the area of △ABD.`, `△ABC හි වර්ගඵලය ${A} cm². D පිහිටන්නේ C හරහා AB ට සමාන්තර රේඛාව මත ය. △ABD හි වර්ගඵලය සොයන්න.`), U(A, 'cm²'), [U(A / 2, 'cm²'), U(2 * A, 'cm²'), B('cannot be found', 'සෙවිය නොහැක')], [B('△ABC and △ABD have the same base AB.', '△ABC සහ △ABD ට එකම ආධාරකය AB ඇත.'), B('C and D are on a line parallel to AB, so both triangles have the same height.', 'C සහ D, AB ට සමාන්තර රේඛාවක් මත ඇති බැවින් ත්‍රිකෝණ දෙකටම එකම උස ඇත.'), B(`Same base and same height, so △ABD = ${A} cm².`, `එකම ආධාරකය සහ එකම උස බැවින් △ABD = ${A} cm².`)]);
  }),
  ...T(3, () => {
    const A = 2 * ri(5, 30);
    return mc(B(`D is the mid-point of BC in △ABC of area ${A} cm². Find the area of △ABD.`, `වර්ගඵලය ${A} cm² වූ △ABC හි BC හි මධ්‍ය ලක්ෂ්‍යය D වේ. △ABD හි වර්ගඵලය සොයන්න.`), U(A / 2, 'cm²'), [U(A, 'cm²'), U(A / 4, 'cm²'), U(A / 3, 'cm²')], [B('D is the mid-point of BC, so BD = DC.', 'D යනු BC හි මධ්‍ය ලක්ෂ්‍යය බැවින් BD = DC.'), B('△ABD and △ADC have equal bases and the same height (from A to BC).', '△ABD සහ △ADC ට සමාන ආධාරක සහ එකම උස (A සිට BC ට) ඇත.'), B(`So they share the area equally: △ABD = ${A} ÷ 2 = ${A / 2} cm².`, `එබැවින් වර්ගඵලය සමව බෙදේ: △ABD = ${A} ÷ 2 = ${A / 2} cm².`)]);
  }),
  mc(B('△ABC and △ABD are equal in area and on the same side of AB. Then…', '△ABC සහ △ABD වර්ගඵලයෙන් සමාන වන අතර AB හි එකම පැත්තේ ඇත. එවිට…'), 'CD ∥ AB', ['CD ⊥ AB', 'CD = AB', 'AC = BD'], [B('Equal areas on the same base AB means equal heights from C and D to AB.', 'එකම AB ආධාරකය මත සමාන වර්ගඵල යනු C සහ D සිට AB ට සමාන උස යන්නයි.'), B('Points on the same side of AB at the same distance from it lie on a line parallel to AB.', 'AB හි එකම පැත්තේ, එයින් සමාන දුරින් ඇති ලක්ෂ්‍ය AB ට සමාන්තර රේඛාවක් මත පිහිටයි.'), B('So CD ∥ AB (the converse of the theorem).', 'එබැවින් CD ∥ AB (ප්‍රමේයයේ විලෝමය).')])
];

/* ======================= Unit 9 ======================= */
QB11['u9-1'] = () => [
  ...T(3, () => {
    const n = ri(4, 24);
    return mc(B(`A loan is repaid in ${n} monthly instalments. Find the number of month units.`, `ණයක් මාසික වාරික ${n} කින් ගෙවයි. මාස ඒකක ගණන සොයන්න.`), String(n * (n + 1) / 2), [String(n * n), String(n * (n - 1) / 2), String(2 * n)], [B(`The first instalment carries ${n} months of interest, the next ${n - 1}, and so on down to 1.`, `පළමු වාරිකයට මාස ${n} ක පොලිය ද ඊළඟට ${n - 1} ක ද ආදී වශයෙන් 1 දක්වා ද අය වේ.`), `${n} + ${n - 1} + … + 1 = ${n} × ${n + 1} ÷ 2`, B(`= ${n * (n + 1) / 2} month units.`, `= මාස ඒකක ${n * (n + 1) / 2}.`)]);
  }),
  ...T(5, () => {
    const n = pick([4, 5, 6, 8, 10, 12]), per = pick([1000, 2000, 2500, 5000]), P = per * n, yr = pick([12, 18, 24]), m = yr / 12, mu = n * (n + 1) / 2, I = per * m / 100 * mu;
    return mc(B(`A loan of ${RS(P)} at ${yr}% a year is repaid in ${n} equal monthly instalments, with interest on the reducing balance. Find the total interest.`, `වසරකට ${yr}% පොලියට ගත් ${RS(P)} ක ණයක් සමාන මාසික වාරික ${n} කින් ගෙවයි; පොලිය හීනවන ශේෂය මත ගණනය කෙරේ. මුළු පොලිය සොයන්න.`), RS(I),
      [RS(P * yr / 100 * n / 12), RS(per * m / 100 * n * n), RS(I / 2)], [B(`Monthly rate = ${yr}% ÷ 12 = ${m}%. Each instalment pays ${RS(per)} of the loan.`, `මාසික පොලී අනුපාතිකය = ${yr}% ÷ 12 = ${m}%. සෑම වාරිකයකින්ම ණයෙන් ${RS(per)} ක් ගෙවේ.`), B(`Interest for one month unit = ${per} × ${m}/100 = ${RS(per * m / 100)}.`, `එක් මාස ඒකකයක පොලිය = ${per} × ${m}/100 = ${RS(per * m / 100)}.`), B(`Month units = ${n} + ${n - 1} + … + 1 = ${mu}.`, `මාස ඒකක = ${n} + ${n - 1} + … + 1 = ${mu}.`), B(`Total interest = ${N(per * m / 100)} × ${mu} = ${RS(I)}.`, `මුළු පොලිය = ${N(per * m / 100)} × ${mu} = ${RS(I)}.`)]);
  }),
  ...T(2, () => {
    const n = pick([5, 6, 10]), per = pick([2000, 3000]), P = per * n, m = 2, I = per * m / 100 * n * (n + 1) / 2;
    return mc(B(`${RS(P)} at 24% a year is repaid in ${n} equal monthly instalments (reducing balance). Find one instalment.`, `වසරකට 24% බැගින් ${RS(P)} ක් සමාන මාසික වාරික ${n} කින් ගෙවයි (හීනවන ශේෂය). එක් වාරිකයක් සොයන්න.`), RS((P + I) / n), [RS(P / n), RS((P + P * 0.24) / n), RS((P + I) / (n + 1))], [B(`Monthly rate = 24% ÷ 12 = 2%. Each instalment repays ${RS(per)} of the loan.`, `මාසික අනුපාතිකය = 24% ÷ 12 = 2%. සෑම වාරිකයකින්ම ණයෙන් ${RS(per)} ක් ගෙවේ.`), B(`Month units = ${n} × ${n + 1} ÷ 2 = ${n * (n + 1) / 2}; interest = ${per} × 2/100 × ${n * (n + 1) / 2} = ${RS(I)}.`, `මාස ඒකක = ${n} × ${n + 1} ÷ 2 = ${n * (n + 1) / 2}; පොලිය = ${per} × 2/100 × ${n * (n + 1) / 2} = ${RS(I)}.`), B(`Total to pay = ${N(P)} + ${N(I)} = ${RS(P + I)}.`, `ගෙවිය යුතු මුළු මුදල = ${N(P)} + ${N(I)} = ${RS(P + I)}.`), B(`One instalment = ${N(P + I)} ÷ ${n} = ${RS((P + I) / n)}.`, `එක් වාරිකයක් = ${N(P + I)} ÷ ${n} = ${RS((P + I) / n)}.`)]);
  })
];
QB11['u9-2'] = () => [
  ...T(6, () => {
    const P = pick([5000, 8000, 10000, 20000, 25000, 40000]), r = pick([5, 8, 10, 12]), n = pick([2, 3]);
    let A = P; for (let i = 0; i < n; i++) A += A * r / 100;
    return mc(B(`${RS(P)} is deposited at ${r}% compound interest per year. Find the amount after ${n} years.`, `${RS(P)} ක් වසරකට ${r}% වැල් පොලියට තැන්පත් කරයි. වසර ${n} කට පසු මුදල සොයන්න.`), RS(Math.round(A * 100) / 100),
      [RS(P + P * r * n / 100), RS(Math.round(A - P)), RS(Math.round(A * (1 + r / 100)))], [B(`Each year the amount grows by ${r}%, i.e. it is multiplied by ${1 + r / 100}.`, `සෑම වසරකම මුදල ${r}% කින් වැඩි වේ; එනම් ${1 + r / 100} න් ගුණ වේ.`), ...Array.from({ length: n }, (_, i) => B(`Year ${i + 1}: ${N(P * (1 + r / 100) ** i)} × ${1 + r / 100} = ${N(P * (1 + r / 100) ** (i + 1))}`, `${i + 1} වන වසර: ${N(P * (1 + r / 100) ** i)} × ${1 + r / 100} = ${N(P * (1 + r / 100) ** (i + 1))}`)), B(`Amount after ${n} years = ${RS(Math.round(A * 100) / 100)}.`, `වසර ${n} කට පසු මුදල = ${RS(Math.round(A * 100) / 100)}.`)]);
  }),
  ...T(3, () => {
    const P = pick([10000, 20000, 50000]), r = pick([10, 12]);
    const ci = P * ((1 + r / 100) ** 2 - 1), si = P * r * 2 / 100;
    return mc(B(`Find the difference between compound and simple interest on ${RS(P)} at ${r}% a year for 2 years.`, `වසරකට ${r}% බැගින් වසර 2 කට ${RS(P)} මත වැල් පොලිය සහ සුළු පොලිය අතර වෙනස සොයන්න.`), RS(Math.round(ci - si)), [RS(Math.round(ci)), RS(si), RS(Math.round((ci - si) * 2))], [B(`Simple interest = ${P} × ${r}/100 × 2 = ${RS(si)}.`, `සුළු පොලිය = ${P} × ${r}/100 × 2 = ${RS(si)}.`), B(`Compound: year 1 interest = ${RS(P * r / 100)}, year 2 interest = ${N(P * (1 + r / 100))} × ${r}/100 = ${RS(P * (1 + r / 100) * r / 100)}. Total ${RS(ci)}.`, `වැල් පොලිය: 1 වන වසරේ පොලිය = ${RS(P * r / 100)}, 2 වන වසරේ පොලිය = ${N(P * (1 + r / 100))} × ${r}/100 = ${RS(P * (1 + r / 100) * r / 100)}. මුළු එකතුව ${RS(ci)}.`), B(`Difference = ${N(ci)} − ${si} = ${RS(Math.round(ci - si))}.`, `වෙනස = ${N(ci)} − ${si} = ${RS(Math.round(ci - si))}.`)]);
  })
];

/* ======================= Unit 10 ======================= */
QB11['u10-1'] = () => [
  ...T(4, () => {
    const p = pick([10, 20, 25, 40, 50]), n = pick([500, 1000, 1500, 2000, 4000]);
    return mc(B(`How many shares priced at ${RS(p)} can be bought with ${RS(p * n)}?`, `${RS(p * n)} කින් ${RS(p)} බැගින් වූ කොටස් කීයක් මිලදී ගත හැකි ද?`), N(n, 0), [N(n * 2, 0), N(n / 2, 0), N(p * n / 100, 0)], [B('Number of shares = money invested ÷ price of one share.', 'කොටස් ගණන = ආයෝජනය කළ මුදල ÷ එක් කොටසක මිල.'), `= ${N(p * n, 0)} ÷ ${p}`, B(`= ${N(n, 0)} shares.`, `= කොටස් ${N(n, 0)}.`)]);
  }),
  ...T(4, () => {
    const n = pick([500, 1000, 1500, 2000, 3000]), d = pick([1.5, 2, 2.5, 3, 4]);
    return mc(B(`An investor owns ${n} shares. The annual dividend is ${RS(d).replace(/\.0+$/, '')} per share${d % 1 ? ' (' + d + ')' : ''}. Find the annual dividend income.`, `ආයෝජකයෙකුට කොටස් ${n} ක් ඇත. වාර්ෂික ලාභාංශය කොටසකට රු. ${d} කි. වාර්ෂික ලාභාංශ ආදායම සොයන්න.`), RS(n * d), [RS(n * d * 2), RS(n / d), RS(n + d)], [B('Annual dividend income = number of shares × dividend per share.', 'වාර්ෂික ලාභාංශ ආදායම = කොටස් ගණන × කොටසකට ලාභාංශය.'), `= ${n} × ${d}`, B(`= ${RS(n * d)}.`, `= ${RS(n * d)}.`)]);
  }),
  ...T(2, () => {
    const p = pick([20, 25, 40, 50]), d = pick([2, 3, 4, 5]), inv = p * 1000;
    return mc(B(`${RS(inv)} is invested in shares at ${RS(p)} each. The dividend is ${RS(d)} per share. Find the annual return as a percentage of the investment.`, `${RS(p)} බැගින් වූ කොටස්වල ${RS(inv)} ක් ආයෝජනය කරයි. ලාභාංශය කොටසකට ${RS(d)} කි. වාර්ෂික ප්‍රතිලාභය ආයෝජනයේ ප්‍රතිශතයක් ලෙස සොයන්න.`), N(d / p * 100, 2) + '%', [N(d, 0) + '%', N(d / p * 1000, 0) + '%', N(p / d, 2) + '%'], [B(`Number of shares = ${N(inv, 0)} ÷ ${p} = ${N(inv / p, 0)}.`, `කොටස් ගණන = ${N(inv, 0)} ÷ ${p} = ${N(inv / p, 0)}.`), B(`Annual dividend = ${N(inv / p, 0)} × ${d} = ${RS(inv / p * d)}.`, `වාර්ෂික ලාභාංශය = ${N(inv / p, 0)} × ${d} = ${RS(inv / p * d)}.`), B(`Return = ${N(inv / p * d, 0)} ÷ ${N(inv, 0)} × 100 = ${N(d / p * 100, 2)}%. (Shortcut: ${d} ÷ ${p} × 100.)`, `ප්‍රතිලාභය = ${N(inv / p * d, 0)} ÷ ${N(inv, 0)} × 100 = ${N(d / p * 100, 2)}%. (කෙටි ක්‍රමය: ${d} ÷ ${p} × 100.)`)]);
  })
];
QB11['u10-2'] = () => [
  ...T(5, () => {
    const n = pick([500, 1000, 2000, 2500]), b = ri(15, 40), s = b + ri(2, 10);
    return mc(B(`${n} shares bought at ${RS(b)} each are sold at ${RS(s)} each. Find the capital gain.`, `${RS(b)} බැගින් මිලදී ගත් කොටස් ${n} ක් ${RS(s)} බැගින් විකුණයි. ප්‍රාග්ධන ලාභය සොයන්න.`), RS((s - b) * n), [RS(s * n), RS((s + b) * n), RS(s - b)], [B(`Gain on one share = selling price − buying price = ${s} − ${b} = ${RS(s - b)}.`, `එක් කොටසක ලාභය = විකුණුම් මිල − මිලදී ගත් මිල = ${s} − ${b} = ${RS(s - b)}.`), B(`Capital gain = ${s - b} × ${n} = ${RS((s - b) * n)}.`, `ප්‍රාග්ධන ලාභය = ${s - b} × ${n} = ${RS((s - b) * n)}.`)]);
  }),
  ...T(3, () => {
    const n = pick([1000, 2000]), b = ri(20, 40), s = b - ri(2, 8);
    return mc(B(`${n} shares bought at ${RS(b)} are sold at ${RS(s)}. Find the capital loss.`, `${RS(b)} ට මිලදී ගත් කොටස් ${n} ක් ${RS(s)} ට විකුණයි. ප්‍රාග්ධන අලාභය සොයන්න.`), RS((b - s) * n), [RS(s * n), RS(b * n), RS(b - s)], [B(`Loss on one share = ${b} − ${s} = ${RS(b - s)}.`, `එක් කොටසක අලාභය = ${b} − ${s} = ${RS(b - s)}.`), B(`Capital loss = ${b - s} × ${n} = ${RS((b - s) * n)}.`, `ප්‍රාග්ධන අලාභය = ${b - s} × ${n} = ${RS((b - s) * n)}.`)]);
  }),
  ...T(2, () => {
    const b = pick([20, 25, 40, 50]), pc = pick([10, 20, 25]);
    return mc(B(`Shares bought at ${RS(b)} must be sold at what price to make a ${pc}% gain?`, `${RS(b)} ට මිලදී ගත් කොටස් ${pc}% ලාභයක් ලැබීමට කුමන මිලකට විකිණිය යුතු ද?`), RS(b * (1 + pc / 100)), [RS(b + pc), RS(b * pc / 100), RS(b * (1 - pc / 100))], [B(`A ${pc}% gain on ${RS(b)} is ${b} × ${pc}/100 = ${RS(b * pc / 100)}.`, `${RS(b)} මත ${pc}% ලාභයක් යනු ${b} × ${pc}/100 = ${RS(b * pc / 100)}.`), B(`Selling price = ${b} + ${N(b * pc / 100)} = ${RS(b * (1 + pc / 100))}.`, `විකුණුම් මිල = ${b} + ${N(b * pc / 100)} = ${RS(b * (1 + pc / 100))}.`)]);
  })
];

/* ======================= Unit 11 ======================= */
QB11['u11-1'] = () => [
  ...T(4, () => {
    const bc = 2 * ri(3, 15);
    return mc(B(`D and E are the mid-points of AB and AC of △ABC. BC = ${bc} cm. Find DE.`, `D සහ E යනු △ABC හි AB සහ AC හි මධ්‍ය ලක්ෂ්‍ය වේ. BC = ${bc} cm. DE සොයන්න.`), U(bc / 2, 'cm'), [U(bc, 'cm'), U(bc * 2, 'cm'), U(bc / 4, 'cm')], [B('By the midpoint theorem, the line joining the mid-points of two sides is parallel to the third side and half of it.', 'මධ්‍ය ලක්ෂ්‍ය ප්‍රමේයය අනුව පාද දෙකක මධ්‍ය ලක්ෂ්‍ය යා කරන රේඛාව තුන්වන පාදයට සමාන්තර වන අතර එයින් අඩකි.'), 'DE = ½ BC', B(`= ½ × ${bc} = ${bc / 2} cm.`, `= ½ × ${bc} = ${bc / 2} cm.`)], DG.mid({ seg: { BC: bc + ' cm', DE: '?' } }));
  }),
  ...T(3, () => {
    const de = ri(3, 12) + pick([0, 0.5]);
    return mc(B(`The line joining the mid-points of PQ and PR is ${de} cm long. Find QR.`, `PQ සහ PR හි මධ්‍ය ලක්ෂ්‍ය යා කරන රේඛාවේ දිග ${de} cm. QR සොයන්න.`), U(2 * de, 'cm'), [U(de, 'cm'), U(de / 2, 'cm'), U(3 * de, 'cm')], [B('The line joining the mid-points is half the third side (midpoint theorem).', 'මධ්‍ය ලක්ෂ්‍ය යා කරන රේඛාව තුන්වන පාදයෙන් අඩකි (මධ්‍ය ලක්ෂ්‍ය ප්‍රමේයය).'), B(`So QR = 2 × ${de} = ${2 * de} cm.`, `එබැවින් QR = 2 × ${de} = ${2 * de} cm.`)]);
  }),
  ...T(2, () => {
    const a = 2 * ri(3, 8), b = 2 * ri(3, 8), c = 2 * ri(3, 8);
    return mc(B(`A triangle has sides ${a}, ${b} and ${c} cm. The mid-points of its sides are joined. Find the perimeter of the new triangle.`, `ත්‍රිකෝණයක පාද ${a}, ${b} සහ ${c} cm. එහි පාදවල මධ්‍ය ලක්ෂ්‍ය යා කරයි. නව ත්‍රිකෝණයේ පරිමිතිය සොයන්න.`), U((a + b + c) / 2, 'cm'), [U(a + b + c, 'cm'), U((a + b + c) / 4, 'cm'), U((a + b + c) / 3, 'cm')], [B('Each side of the new triangle joins two mid-points, so it is half of the opposite side (midpoint theorem).', 'නව ත්‍රිකෝණයේ සෑම පාදයක්ම මධ්‍ය ලක්ෂ්‍ය දෙකක් යා කරන බැවින් එය සම්මුඛ පාදයෙන් අඩකි (මධ්‍ය ලක්ෂ්‍ය ප්‍රමේයය).'), B(`New sides: ${a / 2}, ${b / 2} and ${c / 2} cm.`, `නව පාද: ${a / 2}, ${b / 2} සහ ${c / 2} cm.`), B(`Perimeter = ${a / 2} + ${b / 2} + ${c / 2} = ${(a + b + c) / 2} cm (half the original perimeter).`, `පරිමිතිය = ${a / 2} + ${b / 2} + ${c / 2} = ${(a + b + c) / 2} cm (මුල් පරිමිතියෙන් අඩක්).`)]);
  }),
  mc(B('The line joining the mid-points of two sides of a triangle is…', 'ත්‍රිකෝණයක පාද දෙකක මධ්‍ය ලක්ෂ්‍ය යා කරන රේඛාව…'), B('parallel to the third side', 'තුන්වන පාදයට සමාන්තර වේ'), [B('perpendicular to the third side', 'තුන්වන පාදයට ලම්බ වේ'), B('equal to the third side', 'තුන්වන පාදයට සමාන වේ'), B('a median', 'මධ්‍යස්ථයකි')], [B('Midpoint theorem: the line joining the mid-points of two sides of a triangle is parallel to the third side and equal to half of it.', 'මධ්‍ය ලක්ෂ්‍ය ප්‍රමේයය: ත්‍රිකෝණයක පාද දෙකක මධ්‍ය ලක්ෂ්‍ය යා කරන රේඛාව තුන්වන පාදයට සමාන්තර වන අතර එයින් අඩකට සමාන වේ.')], DG.mid({}))
];
QB11['u11-2'] = () => [
  mc(B('In the proof, DE is produced to F so that…', 'සාධනයේදී DE, F දක්වා දික් කරන්නේ…'), 'DE = EF', ['DF = BC', 'EF = BC', 'DE = BC'], [B('We produce DE to F and make EF equal to DE.', 'DE, F දක්වා දික් කර EF = DE වන සේ සකසමු.'), B('Then E is the mid-point of DF as well as of AC, which lets us use congruent triangles.', 'එවිට E, AC හි මෙන්ම DF හි ද මධ්‍ය ලක්ෂ්‍යය වේ; එමඟින් අංගසම ත්‍රිකෝණ භාවිත කළ හැක.')], DG.F({ A: [300, 50], B: [100, 340], C: [540, 340], D: [200, 195], E: [420, 195], F: [600, 195] }, [['poly', 'ABC'], ['seg', 'DE', { stroke: C.blue }], ['seg', 'EF', { stroke: C.coral, dash: '6 5' }], ['seg', 'CF', { stroke: C.coral }], ['tick', 'DE', 1], ['tick', 'EF', 1], ['lab', 'ABCDEF']], [330, 230])),
  mc(B('△ADE ≡ △CFE by which case?', '△ADE ≡ △CFE කුමන අවස්ථාවෙන් ද?'), B('SAS', 'පා.කෝ.පා.'), [B('RHS', 'කර්ණ.පා.'), B('SSS', 'පා.පා.පා.'), B('AAS', 'කෝ.කෝ.පා.')], [B('In △ADE and △CFE: AE = CE (E is the mid-point of AC).', '△ADE සහ △CFE හි: AE = CE (E යනු AC හි මධ්‍ය ලක්ෂ්‍යයයි).'), B('DE = FE (by construction) and ∠AED = ∠CEF (vertically opposite angles).', 'DE = FE (නිර්මාණය අනුව) සහ ∠AED = ∠CEF (ප්‍රතිමුඛ කෝණ).'), B('Two sides and the included angle: SAS.', 'පාද දෙකක් සහ අන්තර්ගත කෝණය: පා.කෝ.පා.')]),
  mc(B('Why is CF ∥ AB?', 'CF ∥ AB වන්නේ ඇයි?'), B('equal alternate angles ∠DAE = ∠FCE', 'සමාන ඒකාන්තර කෝණ ∠DAE = ∠FCE'), [B('equal corresponding sides', 'සමාන අනුරූප පාද'), B('vertically opposite angles', 'ප්‍රතිමුඛ කෝණ'), B('CF = DB', 'CF = DB')], [B('From △ADE ≡ △CFE, the corresponding angles ∠DAE and ∠FCE are equal.', '△ADE ≡ △CFE න් අනුරූප කෝණ ∠DAE සහ ∠FCE සමාන වේ.'), B('These are alternate angles between AB and CF with transversal AC.', 'මේවා AC තීර්යක් රේඛාව සමඟ AB සහ CF අතර ඒකාන්තර කෝණ වේ.'), B('Equal alternate angles mean the lines are parallel: CF ∥ AB.', 'ඒකාන්තර කෝණ සමාන වීමෙන් රේඛා සමාන්තර වේ: CF ∥ AB.')]),
  mc(B('DBCF is a parallelogram because…', 'DBCF සමාන්තරාස්‍රයක් වන්නේ…'), B('DB and CF are equal and parallel', 'DB සහ CF සමාන හා සමාන්තර බැවිනි'), [B('its diagonals are equal', 'එහි විකර්ණ සමාන බැවිනි'), B('it has a right angle', 'එහි ඍජුකෝණයක් ඇති බැවිනි'), B('DB = BC', 'DB = BC බැවිනි')], [B('CF = AD (congruent triangles) and AD = DB (D is the mid-point), so CF = DB.', 'CF = AD (අංගසම ත්‍රිකෝණ) සහ AD = DB (D මධ්‍ය ලක්ෂ්‍යය) බැවින් CF = DB.'), B('Also CF ∥ DB.', 'තව ද CF ∥ DB.'), B('A quadrilateral with one pair of opposite sides equal and parallel is a parallelogram.', 'එක් සම්මුඛ පාද යුගලයක් සමාන හා සමාන්තර වන චතුරස්‍රයක් සමාන්තරාස්‍රයකි.')]),
  mc(B('From the parallelogram DBCF we get…', 'DBCF සමාන්තරාස්‍රයෙන් අපට ලැබෙන්නේ…'), 'DF = BC', ['DE = BC', 'EF = DB', 'DF = 2BC'], [B('In a parallelogram, opposite sides are equal and parallel.', 'සමාන්තරාස්‍රයක සම්මුඛ පාද සමාන හා සමාන්තර වේ.'), B('DF and BC are opposite sides of DBCF, so DF = BC and DF ∥ BC.', 'DF සහ BC, DBCF හි සම්මුඛ පාද බැවින් DF = BC සහ DF ∥ BC.'), B('Since DE = ½DF, this proves DE = ½BC.', 'DE = ½DF බැවින් මෙයින් DE = ½BC සාධනය වේ.')]),
  ...T(5, () => {
    const s = 2 * ri(3, 12);
    return mc(B(`D, E, F are the mid-points of BC, CA, AB of △ABC, and AB = ${s} cm. Find DE.`, `D, E, F යනු △ABC හි BC, CA, AB හි මධ්‍ය ලක්ෂ්‍ය වන අතර AB = ${s} cm. DE සොයන්න.`), U(s / 2, 'cm'), [U(s, 'cm'), U(s / 4, 'cm'), U(2 * s, 'cm')], [B('D is the mid-point of BC and E is the mid-point of CA, so DE joins the mid-points of two sides of △ABC.', 'D යනු BC හි ද E යනු CA හි ද මධ්‍ය ලක්ෂ්‍ය බැවින් DE, △ABC හි පාද දෙකක මධ්‍ය ලක්ෂ්‍ය යා කරයි.'), B('The third side is AB, so DE ∥ AB and DE = ½AB.', 'තුන්වන පාදය AB බැවින් DE ∥ AB සහ DE = ½AB.'), B(`DE = ½ × ${s} = ${s / 2} cm.`, `DE = ½ × ${s} = ${s / 2} cm.`)]);
  })
];
QB11['u11-3'] = () => [
  ...T(4, () => {
    const ac = 2 * ri(4, 15);
    return mc(B(`D is the mid-point of AB. A line through D parallel to BC meets AC at E. AC = ${ac} cm. Find AE.`, `D යනු AB හි මධ්‍ය ලක්ෂ්‍යයයි. D හරහා BC ට සමාන්තර රේඛාවක් AC, E හිදී හමු වේ. AC = ${ac} cm. AE සොයන්න.`), U(ac / 2, 'cm'), [U(ac, 'cm'), U(ac / 4, 'cm'), U(ac / 3, 'cm')], [B('By the converse of the midpoint theorem, a line through the mid-point of one side, parallel to a second side, bisects the third side.', 'මධ්‍ය ලක්ෂ්‍ය ප්‍රමේයයේ විලෝමය අනුව එක් පාදයක මධ්‍ය ලක්ෂ්‍යය හරහා තවත් පාදයකට සමාන්තරව ඇඳි රේඛාව තුන්වන පාදය සමච්ඡේදනය කරයි.'), B('So E is the mid-point of AC.', 'එබැවින් E යනු AC හි මධ්‍ය ලක්ෂ්‍යයයි.'), B(`AE = ½ × ${ac} = ${ac / 2} cm.`, `AE = ½ × ${ac} = ${ac / 2} cm.`)], DG.mid({ seg: { AC: ac + ' cm', AE: '?' } }));
  }),
  ...T(3, () => {
    const a = 2 * ri(3, 9), b = 2 * ri(1, 4) + 2;
    const ab = Math.max(a, b) + 4, dc = Math.min(a, b);
    return mc(B(`ABCD is a trapezium with AB ∥ DC, AB = ${ab} cm and DC = ${dc} cm. A line through the mid-point of AD parallel to AB meets BC at F. Find its length inside the trapezium.`, `ABCD ත්‍රපීසියමේ AB ∥ DC, AB = ${ab} cm සහ DC = ${dc} cm. AD හි මධ්‍ය ලක්ෂ්‍යය හරහා AB ට සමාන්තර රේඛාවක් BC, F හිදී හමු වේ. ත්‍රපීසියම තුළ එහි දිග සොයන්න.`), U((ab + dc) / 2, 'cm'), [U(ab - dc, 'cm'), U(ab + dc, 'cm'), U(ab / 2, 'cm')], [B('Draw the diagonal AC. Let the line through the mid-point E of AD meet AC at G and BC at F.', 'AC විකර්ණය අඳින්න. AD හි මධ්‍ය ලක්ෂ්‍යය E හරහා යන රේඛාව AC, G හිදී ද BC, F හිදී ද හමු වේ යැයි ගනිමු.'), B(`In △ADC, EG joins mid-points, so EG = ½DC = ${dc / 2} cm.`, `△ADC හි EG මධ්‍ය ලක්ෂ්‍ය යා කරන බැවින් EG = ½DC = ${dc / 2} cm.`), B(`In △ABC, G is the mid-point of AC and GF ∥ AB, so GF = ½AB = ${ab / 2} cm.`, `△ABC හි G, AC හි මධ්‍ය ලක්ෂ්‍යය වන අතර GF ∥ AB බැවින් GF = ½AB = ${ab / 2} cm.`), B(`EF = ${dc / 2} + ${ab / 2} = ${(ab + dc) / 2} cm.`, `EF = ${dc / 2} + ${ab / 2} = ${(ab + dc) / 2} cm.`)]);
  }),
  mc(B('The converse of the midpoint theorem says a line through the mid-point of one side, parallel to another side…', 'මධ්‍ය ලක්ෂ්‍ය ප්‍රමේයයේ විලෝමය අනුව එක් පාදයක මධ්‍ය ලක්ෂ්‍යය හරහා තවත් පාදයකට සමාන්තර රේඛාවක්…'), B('bisects the third side', 'තුන්වන පාදය සමච්ඡේදනය කරයි'), [B('is perpendicular to the third side', 'තුන්වන පාදයට ලම්බ වේ'), B('passes through a vertex', 'ශීර්ෂයක් හරහා යයි'), B('is equal to the third side', 'තුන්වන පාදයට සමාන වේ')], [B('Midpoint theorem: joining two mid-points gives a line parallel to the third side.', 'මධ්‍ය ලක්ෂ්‍ය ප්‍රමේයය: මධ්‍ය ලක්ෂ්‍ය දෙකක් යා කිරීමෙන් තුන්වන පාදයට සමාන්තර රේඛාවක් ලැබේ.'), B('Converse: a line through one mid-point, parallel to a second side, passes through the mid-point of the third side (it bisects it).', 'විලෝමය: එක් මධ්‍ය ලක්ෂ්‍යයක් හරහා තවත් පාදයකට සමාන්තරව ඇඳි රේඛාව තුන්වන පාදයේ මධ්‍ය ලක්ෂ්‍යය හරහා යයි (එය සමච්ඡේදනය කරයි).')])
];

/* ======================= Unit 12 ======================= */
QB11['u12-1'] = () => [
  ...T(6, () => {
    const x = ri(-2, 4), y = ri(-2, 5), m1 = pick([1, 2, 3]), m2 = -pick([1, 2]);
    const c1 = y - m1 * x, c2 = y - m2 * x;
    const ln = (m, c) => `y = ${m === 1 ? '' : m === -1 ? '−' : m}x${c ? sg(c) : ''}`;
    return mc(B(`The graphs of ${ln(m1, c1)} and ${ln(m2, c2)} are drawn. Where do they meet?`, `${ln(m1, c1)} සහ ${ln(m2, c2)} හි ප්‍රස්තාර අඳී. ඒවා හමු වන්නේ කොහි ද?`), `(${x}, ${y})`, [`(${y}, ${x})`, `(${x + 1}, ${y})`, `(0, ${c1})`, `(${x}, ${y + 1})`], [B('The graphs meet where both equations give the same y. Set them equal.', 'සමීකරණ දෙකෙන්ම එකම y ලැබෙන තැන ප්‍රස්තාර හමු වේ. ඒවා සමාන කරන්න.'), `${m1 === 1 ? '' : m1}x${c1 ? sg(c1) : ''} = ${m2 === -1 ? '−' : m2}x${c2 ? sg(c2) : ''}`, B(`${m1 - m2}x = ${c2 - c1}, so x = ${x}.`, `${m1 - m2}x = ${c2 - c1}, එබැවින් x = ${x}.`), B(`Substitute: y = ${m1 === 1 ? '' : m1}(${x})${c1 ? sg(c1) : ''} = ${y}. They meet at (${x}, ${y}).`, `ආදේශ කරන්න: y = ${m1 === 1 ? '' : m1}(${x})${c1 ? sg(c1) : ''} = ${y}. ඒවා (${x}, ${y}) හිදී හමු වේ.`)], GF([0, m1, c1], [0, m2, c2], ['inter'], x));
  }),
  ...T(3, () => {
    const a = ri(1, 3), b = ri(1, 3);
    return mc(B(`Lines meet at (${a}, ${b}). What is the solution of the simultaneous equations?`, `රේඛා (${a}, ${b}) හිදී හමු වේ. සමගාමී සමීකරණවල විසඳුම කුමක් ද?`), `x = ${a}, y = ${b}`, [`x = ${b}, y = ${a}`, `x = ${a + b}, y = 0`, `x = ${a}, y = ${-b}`], [B('The intersection point lies on both lines, so its coordinates satisfy both equations.', 'ඡේදන ලක්ෂ්‍යය රේඛා දෙකේම පිහිටන බැවින් එහි ඛණ්ඩාංක සමීකරණ දෙකම තෘප්ත කරයි.'), B(`The point (${a}, ${b}) gives x = ${a} and y = ${b}.`, `(${a}, ${b}) ලක්ෂ්‍යයෙන් x = ${a} සහ y = ${b} ලැබේ.`)]);
  }),
  mc(B('Two parallel lines represent equations that have…', 'සමාන්තර රේඛා දෙකකින් නිරූපණය වන සමීකරණවලට ඇත්තේ…'), B('no solution', 'විසඳුමක් නැත'), [B('one solution', 'එක් විසඳුමකි'), B('two solutions', 'විසඳුම් දෙකකි'), B('infinitely many solutions', 'අනන්ත විසඳුම් ගණනකි')], [B('The solution of simultaneous equations is where their graphs meet.', 'සමගාමී සමීකරණවල විසඳුම ඒවායේ ප්‍රස්තාර හමු වන ලක්ෂ්‍යයයි.'), B('Parallel lines never meet, so there is no solution.', 'සමාන්තර රේඛා කිසිදා හමු නොවන බැවින් විසඳුමක් නැත.')])
];
QB11['u12-2'] = () => [
  ...T(5, () => {
    const a = pick([1, 2, -1]), h = ri(-3, 3), k = ri(-5, 5), b = -2 * a * h, c = a * h * h + k;
    return mc(B(`Find the axis of symmetry of y = ${poly([a, b, c])}.`, `y = ${poly([a, b, c])} හි සමමිති අක්ෂය සොයන්න.`), `x = ${h}`, [`x = ${-h}`, `x = ${c}`, `x = ${b}`, `y = ${k}`], [B(`For y = ax² + bx + c the axis of symmetry is x = −b/2a. Here a = ${a}, b = ${b}.`, `y = ax² + bx + c සඳහා සමමිති අක්ෂය x = −b/2a වේ. මෙහි a = ${a}, b = ${b}.`), `x = −(${b}) / (2 × ${a}) = ${-b}/${2 * a}`, `x = ${h}`], GF([a, b, c], null, ['axis']));
  }),
  ...T(3, () => {
    const a = pick([1, 2, -1]), h = ri(-3, 3), k = ri(-5, 5), b = -2 * a * h, c = a * h * h + k;
    return mc(B(`Find the turning point of y = ${poly([a, b, c])}.`, `y = ${poly([a, b, c])} හි හැරුම් ලක්ෂ්‍යය සොයන්න.`), `(${h}, ${k})`, [`(${-h}, ${k})`, `(${h}, ${c})`, `(${k}, ${h})`], [B(`Axis of symmetry: x = −b/2a = ${-b}/${2 * a} = ${h}.`, `සමමිති අක්ෂය: x = −b/2a = ${-b}/${2 * a} = ${h}.`), B(`Substitute x = ${h}: y = ${a}(${h})² ${sg(b).trim()}(${h}) ${sg(c).trim()} = ${k}.`, `x = ${h} ආදේශ කරන්න: y = ${a}(${h})² ${sg(b).trim()}(${h}) ${sg(c).trim()} = ${k}.`), B(`The turning point is (${h}, ${k}).`, `හැරුම් ලක්ෂ්‍යය (${h}, ${k}) වේ.`)], GF([a, b, c], null, ['turn', 'axis']));
  }),
  ...T(2, () => {
    const a = pick([1, -1, 2, -3]);
    return mc(B(`y = ${poly([a, ri(-3, 3), ri(-5, 5)])}. The curve has a…`, `y = ${poly([a, ri(-3, 3), ri(-5, 5)])}. වක්‍රයට ඇත්තේ…`), a > 0 ? B('minimum point', 'අවම ලක්ෂ්‍යයකි') : B('maximum point', 'උපරිම ලක්ෂ්‍යයකි'), [a > 0 ? B('maximum point', 'උපරිම ලක්ෂ්‍යයකි') : B('minimum point', 'අවම ලක්ෂ්‍යයකි'), B('no turning point', 'හැරුම් ලක්ෂ්‍යයක් නැත'), B('two turning points', 'හැරුම් ලක්ෂ්‍ය දෙකකි')], [B(`Look at the coefficient of x²: it is ${a}.`, `x² හි සංගුණකය බලන්න: එය ${a} වේ.`), a > 0 ? B('It is positive, so the curve opens upwards (∪) and has a minimum point.', 'එය ධන බැවින් වක්‍රය ඉහළට විවෘත වේ (∪); එයට අවම ලක්ෂ්‍යයක් ඇත.') : B('It is negative, so the curve opens downwards (∩) and has a maximum point.', 'එය සෘණ බැවින් වක්‍රය පහළට විවෘත වේ (∩); එයට උපරිම ලක්ෂ්‍යයක් ඇත.')]);
  })
];
QB11['u12-3'] = () => [
  ...T(4, () => {
    const b = nz(-4, 4), c = ri(-5, 5), s = pick([1, -1]);
    return mc(B(`Find the turning point of y = ${s < 0 ? '−' : ''}(x ${sg(b).trim()})² ${sg(c).trim()}.`, `y = ${s < 0 ? '−' : ''}(x ${sg(b).trim()})² ${sg(c).trim()} හි හැරුම් ලක්ෂ්‍යය සොයන්න.`), `(${-b}, ${c})`, [`(${b}, ${c})`, `(${c}, ${-b})`, `(${-b}, ${-c})`], [B(`y = ${s < 0 ? '−' : ''}(x + b)² + c has its turning point where the bracket is 0.`, `y = ${s < 0 ? '−' : ''}(x + b)² + c හි හැරුම් ලක්ෂ්‍යය වරහන 0 වන තැනයි.`), B(`x ${sg(b).trim()} = 0 gives x = ${-b}.`, `x ${sg(b).trim()} = 0 න් x = ${-b} ලැබේ.`), B(`Then y = ${c}, so the turning point is (${-b}, ${c}).`, `එවිට y = ${c}; එබැවින් හැරුම් ලක්ෂ්‍යය (${-b}, ${c}).`)], GF([s, 2 * s * b, s * b * b + c], null, ['turn']));
  }),
  ...T(3, () => {
    const b = nz(-4, 4), c = ri(-5, 5);
    return mc(B(`Find the maximum value of y = −(x ${sg(b).trim()})² ${sg(c).trim()}.`, `y = −(x ${sg(b).trim()})² ${sg(c).trim()} හි උපරිම අගය සොයන්න.`), String(c), [String(-b), String(b), String(c + b * b)], [B(`(x ${sg(b).trim()})² is never negative, so −(x ${sg(b).trim()})² is never positive.`, `(x ${sg(b).trim()})² කිසිවිටක සෘණ නොවේ; එබැවින් −(x ${sg(b).trim()})² කිසිවිටක ධන නොවේ.`), B(`So y is largest when x = ${-b}, where the bracket is 0.`, `එබැවින් වරහන 0 වන x = ${-b} හිදී y විශාලතම වේ.`), B(`Maximum value of y = 0 ${sg(c).trim()} = ${c}.`, `y හි උපරිම අගය = 0 ${sg(c).trim()} = ${c}.`)], GF([-1, -2 * b, -b * b + c], null, ['turn']));
  }),
  ...T(3, () => {
    const b = nz(-4, 4), c = ri(-5, 5);
    return mc(B(`Find the axis of symmetry of y = (x ${sg(b).trim()})² ${sg(c).trim()}.`, `y = (x ${sg(b).trim()})² ${sg(c).trim()} හි සමමිති අක්ෂය සොයන්න.`), `x = ${-b}`, [`x = ${b}`, `x = ${c}`, `y = ${c}`], [B(`The curve is symmetric about the line where the bracket is 0.`, `වරහන 0 වන රේඛාව වටා වක්‍රය සමමිතික වේ.`), B(`x ${sg(b).trim()} = 0, so the axis of symmetry is x = ${-b}.`, `x ${sg(b).trim()} = 0, එබැවින් සමමිති අක්ෂය x = ${-b}.`)], GF([1, 2 * b, b * b + c], null, ['axis']));
  })
];
QB11['u12-4'] = () => [
  ...T(4, () => {
    const a = nz(-5, 5), b = nz(-5, 5); if (a === b) return null;
    return mc(B(`Where does y = (x ${sg(a).trim()})(x ${sg(b).trim()}) meet the x-axis?`, `y = (x ${sg(a).trim()})(x ${sg(b).trim()}), x-අක්ෂය හමු වන්නේ කොහි ද?`), `x = ${-a}${OR}x = ${-b}`, [`x = ${a}${OR}x = ${b}`, `x = ${-a}${OR}x = ${b}`, `x = ${a * b}`], [B('The curve meets the x-axis where y = 0.', 'y = 0 වන තැන වක්‍රය x-අක්ෂය හමු වේ.'), `(x ${sg(a).trim()})(x ${sg(b).trim()}) = 0`, B(`A product is 0 when a factor is 0: x ${sg(a).trim()} = 0 or x ${sg(b).trim()} = 0.`, `ගුණිතයක් 0 වන්නේ සාධකයක් 0 වූ විටය: x ${sg(a).trim()} = 0 හෝ x ${sg(b).trim()} = 0.`), B(`x = ${-a} or x = ${-b}.`, `x = ${-a} හෝ x = ${-b}.`)], GF([1, a + b, a * b], null, ['roots']));
  }).filter(Boolean),
  ...T(4, () => {
    const a = nz(-5, 5), b = nz(-5, 5); if (a === b || (a + b) % 2) return null;
    const h = -(a + b) / 2, k = (h + a) * (h + b);
    return mc(B(`Find the turning point of y = (x ${sg(a).trim()})(x ${sg(b).trim()}).`, `y = (x ${sg(a).trim()})(x ${sg(b).trim()}) හි හැරුම් ලක්ෂ්‍යය සොයන්න.`), `(${h}, ${k})`, [`(${-h}, ${k})`, `(${h}, ${-k})`, `(${h}, ${a * b})`], [B(`The roots are x = ${-a} and x = ${-b}. The axis of symmetry is halfway between them.`, `මූල x = ${-a} සහ x = ${-b} වේ. සමමිති අක්ෂය ඒවා අතර මැද ඇත.`), B(`x = (${-a} + ${-b}) ÷ 2 = ${h}.`, `x = (${-a} + ${-b}) ÷ 2 = ${h}.`), B(`y = (${h} ${sg(a).trim()})(${h} ${sg(b).trim()}) = (${h + a})(${h + b}) = ${k}.`, `y = (${h} ${sg(a).trim()})(${h} ${sg(b).trim()}) = (${h + a})(${h + b}) = ${k}.`), B(`Turning point (${h}, ${k}).`, `හැරුම් ලක්ෂ්‍යය (${h}, ${k}).`)], GF([1, a + b, a * b], null, ['turn', 'roots']));
  }).filter(Boolean),
  ...T(3, () => {
    const a = nz(-5, 5), b = nz(-5, 5);
    return mc(B(`Find the y-intercept of y = (x ${sg(a).trim()})(x ${sg(b).trim()}).`, `y = (x ${sg(a).trim()})(x ${sg(b).trim()}) හි y-අන්තඃඛණ්ඩය සොයන්න.`), String(a * b), [String(a + b), String(-a * b), String(-(a + b))], [B('The y-intercept is where x = 0.', 'x = 0 වන තැන y-අන්තඃඛණ්ඩයයි.'), `y = (0 ${sg(a).trim()})(0 ${sg(b).trim()}) = (${a})(${b})`, `y = ${a * b}`]);
  })
];

/* ======================= Unit 13 ======================= */
QB11['u13-1'] = () => [
  ...T(6, () => {
    const x = ri(1, 6) * 2, y = ri(1, 6) * 3, p = 2, q = 3, s1 = x / p + y / q, d = x - y;
    return mc(B(`Solve x/${p} + y/${q} = ${s1} and x − y = ${d}.`, `x/${p} + y/${q} = ${s1} සහ x − y = ${d} විසඳන්න.`), `x = ${x}, y = ${y}`, [`x = ${y}, y = ${x}`, `x = ${x + 1}, y = ${y + 1}`, `x = ${x / 2}, y = ${y / 3}`], [B(`Clear the fractions in the first equation: multiply by 6 (the LCM of 2 and 3).`, `පළමු සමීකරණයේ භාග ඉවත් කරන්න: 6 න් (2 සහ 3 හි කු.පො.ගු.) ගුණ කරන්න.`), `3x + 2y = ${6 * s1}   …(1)`, B(`From x − y = ${d}: multiply by 2 → 2x − 2y = ${2 * d}   …(2)`, `x − y = ${d} න්: 2 න් ගුණ කරන්න → 2x − 2y = ${2 * d}   …(2)`), B(`(1) + (2): 5x = ${6 * s1 + 2 * d}, so x = ${x}.`, `(1) + (2): 5x = ${6 * s1 + 2 * d}, එබැවින් x = ${x}.`), B(`y = x − ${d} = ${x} − ${d} = ${y}.`, `y = x − ${d} = ${x} − ${d} = ${y}.`)]);
  }),
  ...T(3, () => {
    const x = ri(1, 9), y = ri(1, 9), s = x + y, d = x - y;
    return mc(B(`Solve (x + y)/2 = ${s / 2} and (x − y)/3 = ${N(d / 3, 2)}.`, `(x + y)/2 = ${s / 2} සහ (x − y)/3 = ${N(d / 3, 2)} විසඳන්න.`), `x = ${x}, y = ${y}`, [`x = ${y}, y = ${x}`, `x = ${s}, y = ${d}`, `x = ${x + 1}, y = ${y - 1}`], [B('Multiply out each equation to remove the fractions.', 'භාග ඉවත් කිරීමට එක් එක් සමීකරණය ගුණ කරන්න.'), `x + y = ${s}   …(1)  x − y = ${d}   …(2)`, B(`(1) + (2): 2x = ${s + d}, so x = ${x}.`, `(1) + (2): 2x = ${s + d}, එබැවින් x = ${x}.`), B(`y = ${s} − ${x} = ${y}.`, `y = ${s} − ${x} = ${y}.`)]);
  }),
  mc(B('The first step to solve x/3 + y/4 = 2 is to multiply by…', 'x/3 + y/4 = 2 විසඳීමේ පළමු පියවර ලෙස ගුණ කළ යුත්තේ…'), '12', ['7', '3', '4'], [B('To remove both fractions, multiply by a number that 3 and 4 both divide into.', 'භාග දෙකම ඉවත් කිරීමට 3 සහ 4 දෙකෙන්ම බෙදිය හැකි සංඛ්‍යාවකින් ගුණ කරන්න.'), B('The LCM of 3 and 4 is 12: 4x + 3y = 24.', '3 සහ 4 හි කු.පො.ගු. 12: 4x + 3y = 24.')])
];
QB11['u13-2'] = () => [
  ...T(6, () => {
    const p = nz(-6, 6), q = nz(-6, 6); if (p === q) return null;
    return mc(B(`Solve x² ${sg(-(p + q)).trim() === '0' ? '' : (-(p + q) ? sg(-(p + q)) + 'x' : '')} ${sg(p * q).trim()} = 0.`.replace(/\s+/g, ' ').replace('x² + 0x', 'x²'), `x² ${-(p + q) ? sg(-(p + q)) + 'x' : ''} ${sg(p * q).trim()} = 0 විසඳන්න.`.replace(/\s+/g, ' '), `x² ${-(p + q) ? sg(-(p + q)) + 'x' : ''} ${sg(p * q).trim()} = 0 ஐத் தீர்க்க.`.replace(/\s+/g, ' ')), `x = ${Math.min(p, q)}${OR}x = ${Math.max(p, q)}`,
      [`x = ${-Math.min(p, q)}${OR}x = ${-Math.max(p, q)}`, `x = ${p * q}${OR}x = 1`, `x = ${Math.min(p, q)}${OR}x = ${-Math.max(p, q)}`], [B(`Find two numbers that multiply to ${p * q} and add to ${-(p + q)}: they are ${-p} and ${-q}.`, `ගුණිතය ${p * q} ද එකතුව ${-(p + q)} ද වන සංඛ්‍යා දෙක සොයන්න: ඒවා ${-p} සහ ${-q}.`), `(x ${sg(-p).trim()})(x ${sg(-q).trim()}) = 0`, B(`So x ${sg(-p).trim()} = 0 or x ${sg(-q).trim()} = 0.`, `එබැවින් x ${sg(-p).trim()} = 0 හෝ x ${sg(-q).trim()} = 0.`), B(`x = ${Math.min(p, q)} or x = ${Math.max(p, q)}.`, `x = ${Math.min(p, q)} හෝ x = ${Math.max(p, q)}.`)], GF([1, -(p + q), p * q], null, ['roots']));
  }).filter(Boolean),
  ...T(3, () => {
    const k = ri(2, 9);
    return mc(B(`Solve x² − ${k}x = 0.`, `x² − ${k}x = 0 විසඳන්න.`), `x = 0${OR}x = ${k}`, [`x = ${k}`, `x = 0${OR}x = ${-k}`, `x = ±${k}`], [B('Take out the common factor x.', 'පොදු සාධකය x පිටතට ගන්න.'), `x(x − ${k}) = 0`, B(`x = 0 or x − ${k} = 0, so x = 0 or x = ${k}.`, `x = 0 හෝ x − ${k} = 0; එබැවින් x = 0 හෝ x = ${k}.`)]);
  }),
  ...T(2, () => {
    const n = ri(5, 14);
    return mc(B(`The product of two consecutive positive integers is ${n * (n + 1)}. Find the smaller one.`, `අනුයාත ධන නිඛිල දෙකක ගුණිතය ${n * (n + 1)} කි. කුඩා සංඛ්‍යාව සොයන්න.`), String(n), [String(n + 1), String(n - 1), String(Math.round(Math.sqrt(n * (n + 1))) + 1)], [B('Let the smaller integer be x; the next one is x + 1.', 'කුඩා නිඛිලය x ලෙස ගන්න; ඊළඟ එක x + 1 වේ.'), `x(x + 1) = ${n * (n + 1)}  ⇒  x² + x − ${n * (n + 1)} = 0`, `(x − ${n})(x + ${n + 1}) = 0`, B(`x = ${n} or x = −${n + 1}. It must be positive, so x = ${n}.`, `x = ${n} හෝ x = −${n + 1}. එය ධන විය යුතු බැවින් x = ${n}.`)]);
  })
];
QB11['u13-3'] = () => [
  ...T(4, () => {
    const h = nz(-5, 5), b = 2 * h;
    return mc(B(`Complete the square: x² ${sg(b).trim()}x = (x ${sg(h).trim()})² − ?`, `වර්ග පූරණය කරන්න: x² ${sg(b).trim()}x = (x ${sg(h).trim()})² − ?`), String(h * h), [String(b), String(2 * h * h), String(Math.abs(h))], [B(`Halve the coefficient of x: ${b} ÷ 2 = ${h}.`, `x හි සංගුණකය අඩක් කරන්න: ${b} ÷ 2 = ${h}.`), B(`(x ${sg(h).trim()})² = x² ${sg(b).trim()}x + ${h * h}, which is ${h * h} too much.`, `(x ${sg(h).trim()})² = x² ${sg(b).trim()}x + ${h * h}; එය ${h * h} කින් වැඩි ය.`), B(`So x² ${sg(b).trim()}x = (x ${sg(h).trim()})² − ${h * h}.`, `එබැවින් x² ${sg(b).trim()}x = (x ${sg(h).trim()})² − ${h * h}.`)]);
  }),
  ...T(4, () => {
    const h = nz(-5, 5), r = ri(1, 4), c = h * h - r * r;
    return mc(B(`Solve x² ${sg(2 * h).trim()}x ${c ? sg(c).trim() : ''} = 0 by completing the square.`.replace(/\s+/g, ' '), `වර්ග පූරණයෙන් x² ${sg(2 * h).trim()}x ${c ? sg(c).trim() : ''} = 0 විසඳන්න.`.replace(/\s+/g, ' '), `வர்க்கத்தைப் பூரணப்படுத்தி x² ${sg(2 * h).trim()}x ${c ? sg(c).trim() : ''} = 0 ஐத் தீர்க்க.`.replace(/\s+/g, ' ')), `x = ${-h - r}${OR}x = ${-h + r}`, [`x = ${h - r}${OR}x = ${h + r}`, `x = ${-h}`, `x = ${-h - r * r}${OR}x = ${-h + r * r}`], [B(`Complete the square: x² ${sg(2 * h).trim()}x = (x ${sg(h).trim()})² − ${h * h}.`, `වර්ග පූරණය කරන්න: x² ${sg(2 * h).trim()}x = (x ${sg(h).trim()})² − ${h * h}.`), `(x ${sg(h).trim()})² − ${h * h}${c ? ' ' + sg(c).trim() : ''} = 0  ⇒  (x ${sg(h).trim()})² = ${r * r}`, B(`Take square roots: x ${sg(h).trim()} = ±${r}.`, `වර්ගමූල ගන්න: x ${sg(h).trim()} = ±${r}.`), B(`x = ${-h} + ${r} = ${-h + r} or x = ${-h} − ${r} = ${-h - r}.`, `x = ${-h} + ${r} = ${-h + r} හෝ x = ${-h} − ${r} = ${-h - r}.`)]);
  }),
  mc(B('Completing the square on x² + 10x gives…', 'x² + 10x සඳහා වර්ග පූරණයෙන් ලැබෙන්නේ…'), '(x + 5)² − 25', ['(x + 10)² − 100', '(x + 5)² + 25', '(x − 5)² − 25'], [B('Halve the coefficient of x: 10 ÷ 2 = 5.', 'x හි සංගුණකය අඩක් කරන්න: 10 ÷ 2 = 5.'), B('(x + 5)² = x² + 10x + 25, which has 25 extra.', '(x + 5)² = x² + 10x + 25; එහි 25 ක් අමතර ය.'), B('So x² + 10x = (x + 5)² − 25.', 'එබැවින් x² + 10x = (x + 5)² − 25.')])
];
QB11['u13-4'] = () => [
  ...T(5, () => {
    const a = pick([1, 2, 3]), b = ri(-7, 7), c = ri(-6, -1);
    const D = b * b - 4 * a * c, r1 = (-b + Math.sqrt(D)) / (2 * a), r2 = (-b - Math.sqrt(D)) / (2 * a);
    return mc(B(`Solve ${poly([a, b, c])} = 0, giving answers to two decimal places.`, `${poly([a, b, c])} = 0 විසඳන්න; පිළිතුරු දශමස්ථාන දෙකකට දෙන්න.`), `x = ${N(r1, 2)}${OR}x = ${N(r2, 2)}`,
      [`x = ${N(-r1, 2)}${OR}x = ${N(-r2, 2)}`, `x = ${N(r1 * 2, 2)}${OR}x = ${N(r2 * 2, 2)}`, `x = ${N(r1, 2)}`], [B(`a = ${a}, b = ${b}, c = ${c}.`, `a = ${a}, b = ${b}, c = ${c}.`), `b² − 4ac = (${b})² − 4(${a})(${c}) = ${D}`, `x = (${-b} ± √${D}) / ${2 * a} = (${-b} ± ${N(Math.sqrt(D), 3)}) / ${2 * a}`, B(`x = ${N(r1, 2)} or x = ${N(r2, 2)} (to 2 d.p.).`, `x = ${N(r1, 2)} හෝ x = ${N(r2, 2)} (දශමස්ථාන 2 කට).`)], GF([a, b, c], null, ['roots']));
  }),
  ...T(3, () => {
    const a = pick([1, 2]), b = ri(-3, 3), c = ri(5, 9);
    return mc(B(`How many real solutions does ${poly([a, b, c])} = 0 have?`, `${poly([a, b, c])} = 0 ට තාත්වික විසඳුම් කීයක් ඇත් ද?`), B('none', 'කිසිවක් නැත'), [B('one', 'එකක්'), B('two', 'දෙකක්'), B('three', 'තුනක්')], [B(`Work out the discriminant b² − 4ac with a = ${a}, b = ${b}, c = ${c}.`, `a = ${a}, b = ${b}, c = ${c} සමඟ b² − 4ac ගණනය කරන්න.`), `(${b})² − 4(${a})(${c}) = ${b * b} − ${4 * a * c} = ${b * b - 4 * a * c}`, B('It is negative, and a negative number has no real square root, so there are no real solutions (the curve does not meet the x-axis).', 'එය සෘණ ය; සෘණ සංඛ්‍යාවකට තාත්වික වර්ගමූලයක් නැති බැවින් තාත්වික විසඳුම් නැත (වක්‍රය x-අක්ෂය හමු නොවේ).')], GF([a, b, c], null, []));
  }),
  mc(B('In x = (−b ± √(b² − 4ac)) / 2a for 3x² − 5x + 1 = 0, the value of b² − 4ac is…', '3x² − 5x + 1 = 0 සඳහා x = (−b ± √(b² − 4ac)) / 2a හි b² − 4ac හි අගය…'), '13', ['37', '−13', '19'], [B('a = 3, b = −5, c = 1.', 'a = 3, b = −5, c = 1.'), 'b² − 4ac = (−5)² − 4 × 3 × 1', '= 25 − 12 = 13'])
];

/* ======================= Unit 14 ======================= */
QB11['u14-1'] = () => [
  ...T(6, () => {
    const ad = ri(2, 8), db = ri(2, 8), k = pick([1, 1.5, 2, 0.5]), ae = ad * k, ec = db * k;
    return mc(B(`In △ABC, DE ∥ BC. AD = ${ad} cm, DB = ${db} cm and AE = ${N(ae)} cm. Find EC.`, `△ABC හි DE ∥ BC. AD = ${ad} cm, DB = ${db} cm සහ AE = ${N(ae)} cm. EC සොයන්න.`), U(ec, 'cm'), [U(ae * ad / db, 'cm'), U(db, 'cm'), U(ae + db - ad, 'cm')], [B('A line parallel to one side divides the other two sides in the same ratio: AD/DB = AE/EC.', 'එක් පාදයකට සමාන්තර රේඛාවක් අනෙක් පාද දෙක එකම අනුපාතයට බෙදයි: AD/DB = AE/EC.'), `${ad}/${db} = ${N(ae)}/EC`, `EC = ${N(ae)} × ${db} ÷ ${ad}`, B(`EC = ${N(ec)} cm.`, `EC = ${N(ec)} cm.`)], DG.parTri({ k: ad / (ad + db), seg: { AD: String(ad), DB: String(db), AE: N(ae), EC: '?' } }));
  }),
  ...T(3, () => {
    const ad = ri(2, 6), ab = ad + ri(2, 8), ac = ab * pick([1, 2, 0.5, 1.5]);
    return mc(B(`DE ∥ BC, AD = ${ad}, AB = ${ab}, AC = ${N(ac)}. Find AE.`, `DE ∥ BC, AD = ${ad}, AB = ${ab}, AC = ${N(ac)}. AE සොයන්න.`), N(ad * ac / ab, 2), [N(ac - ad, 2), N(ab * ad / ac, 2), N(ac / 2, 2)], [B('DE ∥ BC, so AD/AB = AE/AC.', 'DE ∥ BC බැවින් AD/AB = AE/AC.'), `${ad}/${ab} = AE/${N(ac)}`, `AE = ${ad} × ${N(ac)} ÷ ${ab} = ${N(ad * ac / ab, 2)}`], DG.parTri({ k: ad / ab, seg: { AD: String(ad), AE: '?' } }));
  }),
  mc(B('If DE ∥ BC in △ABC, which is true?', '△ABC හි DE ∥ BC නම් සත්‍ය වන්නේ කුමක් ද?'), 'AD/DB = AE/EC', ['AD/DB = EC/AE', 'AD = AE', 'DE = BC'], [B('A line drawn parallel to one side of a triangle divides the other two sides proportionally.', 'ත්‍රිකෝණයක එක් පාදයකට සමාන්තරව ඇඳි රේඛාවක් අනෙක් පාද දෙක සමානුපාතිකව බෙදයි.'), B('So AD : DB = AE : EC, that is AD/DB = AE/EC.', 'එබැවින් AD : DB = AE : EC, එනම් AD/DB = AE/EC.')], DG.parTri({}))
];
QB11['u14-2'] = () => [
  ...T(5, () => {
    const m = ri(1, 4), n = ri(1, 5); if (m === n) return null;
    const ac = (m + n) * ri(2, 5);
    return mc(B(`DE ∥ BC and AD : DB = ${m} : ${n}. AC = ${ac} cm. Find AE.`, `DE ∥ BC සහ AD : DB = ${m} : ${n}. AC = ${ac} cm. AE සොයන්න.`), U(ac * m / (m + n), 'cm'), [U(ac * n / (m + n), 'cm'), U(ac * m / n, 'cm'), U(ac / 2, 'cm')], [B(`DE ∥ BC, so AC is divided in the same ratio: AE : EC = ${m} : ${n}.`, `DE ∥ BC බැවින් AC ද එකම අනුපාතයට බෙදේ: AE : EC = ${m} : ${n}.`), B(`AC has ${m} + ${n} = ${m + n} equal parts; AE is ${m} of them.`, `AC හි සමාන කොටස් ${m} + ${n} = ${m + n} ක් ඇත; AE ඉන් ${m} කි.`), B(`AE = ${m}/${m + n} × ${ac} = ${N(ac * m / (m + n))} cm.`, `AE = ${m}/${m + n} × ${ac} = ${N(ac * m / (m + n))} cm.`)], DG.parTri({ k: m / (m + n), seg: { AE: '?', EC: '' } }));
  }).filter(Boolean),
  ...T(4, () => {
    const a = ri(2, 6), b = ri(2, 6), k = pick([1.5, 2, 2.5]);
    return mc(B(`Three parallel lines cut one transversal into ${a} cm and ${b} cm. On a second transversal the first part is ${N(a * k)} cm. Find the second part.`, `සමාන්තර රේඛා තුනක් එක් තීර්යක් රේඛාවක් ${a} cm සහ ${b} cm ලෙස කපයි. දෙවන තීර්යක් රේඛාවේ පළමු කොටස ${N(a * k)} cm. දෙවන කොටස සොයන්න.`), U(b * k, 'cm'), [U(b, 'cm'), U(a * k + b - a, 'cm'), U(b * k * k, 'cm')], [B('Parallel lines cut transversals in the same ratio.', 'සමාන්තර රේඛා තීර්යක් රේඛා එකම අනුපාතයට කපයි.'), `${a}/${b} = ${N(a * k)}/x`, `x = ${N(a * k)} × ${b} ÷ ${a} = ${N(b * k)}`]);
  })
];
QB11['u14-3'] = () => [
  ...T(5, () => {
    const a = ri(2, 6), b = ri(2, 6), k = pick([1.5, 2, 3]), par = rng() < 0.6;
    const c = a * k, d = par ? b * k : b * k + 1;
    return mc(B(`AD = ${a}, DB = ${b}, AE = ${N(c)}, EC = ${N(d)}. Is DE ∥ BC?`, `AD = ${a}, DB = ${b}, AE = ${N(c)}, EC = ${N(d)}. DE ∥ BC ද?`), par ? YES() : NO(), [par ? NO() : YES(), B('Only if AB = AC', 'AB = AC නම් පමණි'), B('Cannot tell', 'කිව නොහැක')], [B('DE ∥ BC only if AD/DB = AE/EC.', 'DE ∥ BC වන්නේ AD/DB = AE/EC නම් පමණි.'), `${a}/${b} = ${N(a / b, 3)},  ${N(c)}/${N(d)} = ${N(c / d, 3)}`, par ? B('The ratios are equal, so DE ∥ BC (converse of the theorem).', 'අනුපාත සමාන බැවින් DE ∥ BC (ප්‍රමේයයේ විලෝමය).') : B('The ratios are not equal, so DE is not parallel to BC.', 'අනුපාත සමාන නොවන බැවින් DE, BC ට සමාන්තර නොවේ.')]);
  }),
  ...T(4, () => {
    const a = ri(2, 6), b = ri(2, 6), c = ri(2, 9);
    return mc(B(`AD = ${a}, DB = ${b}, AE = ${c}. Find EC so that DE ∥ BC.`, `AD = ${a}, DB = ${b}, AE = ${c}. DE ∥ BC වන සේ EC සොයන්න.`), N(b * c / a, 2), [N(a * c / b, 2), N(c + b - a, 2), N(b, 2)], [B('For DE ∥ BC we need AD/DB = AE/EC.', 'DE ∥ BC වීමට AD/DB = AE/EC විය යුතු ය.'), `${a}/${b} = ${c}/EC`, `EC = ${b} × ${c} ÷ ${a} = ${N(b * c / a, 2)}`], DG.parTri({ k: a / (a + b), seg: { AD: String(a), DB: String(b), AE: String(c), EC: '?' } }));
  })
];
QB11['u14-4'] = () => [
  ...T(6, () => {
    const ab = ri(3, 9), bc = ri(4, 12), k = pick([1.5, 2, 2.5, 3]);
    return mc(B(`△ABC and △PQR are equiangular (∠A = ∠P, ∠B = ∠Q). AB = ${ab}, BC = ${bc} and PQ = ${N(ab * k)}. Find QR.`, `△ABC සහ △PQR සමකෝණික ය (∠A = ∠P, ∠B = ∠Q). AB = ${ab}, BC = ${bc} සහ PQ = ${N(ab * k)}. QR සොයන්න.`), N(bc * k, 2), [N(bc + ab * k - ab, 2), N(bc / k, 2), N(bc, 2)], [B('In equiangular triangles the corresponding sides are proportional: PQ/AB = QR/BC.', 'සමකෝණික ත්‍රිකෝණවල අනුරූප පාද සමානුපාතික වේ: PQ/AB = QR/BC.'), B(`Scale factor = PQ/AB = ${N(ab * k)}/${ab} = ${k}.`, `පරිමාණ සාධකය = PQ/AB = ${N(ab * k)}/${ab} = ${k}.`), `QR = ${k} × ${bc} = ${N(bc * k, 2)}`], DG.equi({ k, sides: { AB: String(ab), BC: String(bc), PQ: N(ab * k), QR: '?' } }));
  }),
  ...T(2, () => {
    const a = ri(30, 70), b = ri(30, 70), c = 180 - a - b;
    return mc(B(`One triangle has angles ${a}° and ${b}°. Another has angles ${b}° and ${c}°. Are they equiangular?`, `එක් ත්‍රිකෝණයක කෝණ ${a}° සහ ${b}° වේ. තවත් එකක කෝණ ${b}° සහ ${c}° වේ. ඒවා සමකෝණික ද?`), YES(), [NO(), B('Only if they are congruent', 'අංගසම නම් පමණි'), B('Cannot tell', 'කිව නොහැක')], [B(`The angles of a triangle add to 180°, so the third angle of the first triangle is 180° − ${a}° − ${b}° = ${c}°.`, `ත්‍රිකෝණයක කෝණවල එකතුව 180° බැවින් පළමු ත්‍රිකෝණයේ තුන්වන කෝණය 180° − ${a}° − ${b}° = ${c}°.`), B(`Both triangles have angles ${a}°, ${b}° and ${c}°, so they are equiangular.`, `ත්‍රිකෝණ දෙකෙහිම කෝණ ${a}°, ${b}° සහ ${c}° බැවින් ඒවා සමකෝණික වේ.`)]);
  }),
  mc(B('In equiangular triangles, corresponding sides are…', 'සමකෝණික ත්‍රිකෝණවල අනුරූප පාද…'), B('proportional', 'සමානුපාතික වේ'), [B('always equal', 'සැමවිටම සමාන වේ'), B('perpendicular', 'ලම්බ වේ'), B('parallel', 'සමාන්තර වේ')], [B('Equiangular triangles have the same shape, one is an enlargement of the other.', 'සමකෝණික ත්‍රිකෝණවලට එකම හැඩය ඇත; එකක් අනෙකේ විශාලනයකි.'), B('So corresponding sides are in the same ratio: they are proportional.', 'එබැවින් අනුරූප පාද එකම අනුපාතයේ ඇත: ඒවා සමානුපාතික වේ.')], DG.equi({}))
];
QB11['u14-5'] = () => [
  ...T(5, () => {
    const pole = pick([1, 1.5, 2]), sh = pick([2, 3, 4]), tsh = sh * ri(3, 8);
    return mc(B(`A ${pole} m pole casts a ${sh} m shadow. At the same time a tree casts a ${tsh} m shadow. Find the height of the tree.`, `${pole} m කණුවක සෙවණැල්ල ${sh} m කි. එම මොහොතේම ගසක සෙවණැල්ල ${tsh} m කි. ගසේ උස සොයන්න.`), U(pole * tsh / sh, 'm'), [U(tsh * sh / pole, 'm'), U(tsh - sh + pole, 'm'), U(tsh, 'm')], [B('The sun\'s rays are parallel, so the pole and its shadow and the tree and its shadow form equiangular triangles.', 'හිරු කිරණ සමාන්තර බැවින් කණුව සහ එහි සෙවණැල්ල ද ගස සහ එහි සෙවණැල්ල ද සමකෝණික ත්‍රිකෝණ සාදයි.'), B('Corresponding sides are proportional: height of tree / height of pole = tree shadow / pole shadow.', 'අනුරූප පාද සමානුපාතික වේ: ගසේ උස / කණුවේ උස = ගසේ සෙවණැල්ල / කණුවේ සෙවණැල්ල.'), `h/${pole} = ${tsh}/${sh}`, `h = ${pole} × ${tsh} ÷ ${sh} = ${N(pole * tsh / sh)} m`], DG.shadows({ p: pole + ' m', s: sh + ' m', S: tsh + ' m' }));
  }),
  ...T(3, () => {
    const ad = ri(2, 5), k = pick([2, 3]), ac = ad * k * ad;
    return mc(B(`In right △ABC (∠B = 90°), BD ⊥ AC, AD = ${ad} cm and AC = ${ac / ad} cm. Find AB.`, `ඍජුකෝණික △ABC හි (∠B = 90°) BD ⊥ AC, AD = ${ad} cm සහ AC = ${ac / ad} cm. AB සොයන්න.`), U(Math.sqrt(ac), 'cm'), [U(ac, 'cm'), U(ac / ad - ad, 'cm'), U(Math.sqrt(ac) * 2, 'cm')], [B('△ABD and △ACB are equiangular: ∠A is common and ∠ADB = ∠ABC = 90°.', '△ABD සහ △ACB සමකෝණික ය: ∠A පොදු වන අතර ∠ADB = ∠ABC = 90°.'), B('So AD/AB = AB/AC, which gives AB² = AD × AC.', 'එබැවින් AD/AB = AB/AC; එයින් AB² = AD × AC ලැබේ.'), `AB² = ${ad} × ${ac / ad} = ${ac}`, `AB = √${ac} = ${N(Math.sqrt(ac))} cm`], DG.F({ A: [90, 320], C: [560, 320], B: [210, 80], D: [210, 320] }, [['poly', 'ABC'], ['seg', 'BD', { dash: '6 5', stroke: C.coral }], ['rt', 'ABC'], ['rt', 'BDC'], ['side', 'AD', ad + ' cm'], ['lab', 'ABCD']], [300, 240]));
  }),
  mc(B('To show two triangles are equiangular it is enough to show…', 'ත්‍රිකෝණ දෙකක් සමකෝණික බව පෙන්වීමට ප්‍රමාණවත් වන්නේ…'), B('two pairs of equal angles', 'සමාන කෝණ යුගල දෙකක්'), [B('one pair of equal sides', 'සමාන පාද යුගලයක්'), B('one pair of equal angles', 'සමාන කෝණ යුගලයක්'), B('equal perimeters', 'සමාන පරිමිති')], [B('The angles of every triangle add up to 180°.', 'සෑම ත්‍රිකෝණයකම කෝණවල එකතුව 180° වේ.'), B('If two pairs of angles are equal, the third angles are 180° minus the same total, so they are equal too.', 'කෝණ යුගල දෙකක් සමාන නම් තුන්වන කෝණ ද 180° න් එකම එකතුවක් අඩු කළ අගය බැවින් සමාන වේ.'), B('So two pairs of equal angles are enough.', 'එබැවින් සමාන කෝණ යුගල දෙකක් ප්‍රමාණවත් ය.')])
];

/* ======================= Unit 15 ======================= */
QB11['u15-1'] = () => [
  ...T(5, () => {
    const w = pick([5, 10]), m = pick([2, 3, 4]), f = m * ri(2, 9);
    return mc(B(`In a histogram the smallest class width is ${w}. A class of width ${w * m} has frequency ${f}. Find the height of its bar.`, `ජාල රේඛයක කුඩාම පන්ති තරම ${w} කි. තරම ${w * m} වූ පන්තියක සංඛ්‍යාතය ${f} කි. එහි තීරුවේ උස සොයන්න.`), String(f / m), [String(f), String(f * m), String(f / w)], [B(`Take the smallest width ${w} as one unit. This class is ${w * m} ÷ ${w} = ${m} units wide.`, `කුඩාම තරම ${w} එක් ඒකකයක් ලෙස ගන්න. මෙම පන්තිය ඒකක ${w * m} ÷ ${w} = ${m} ක් පළල ය.`), B('In a histogram the area of a bar shows the frequency, so height = frequency ÷ number of units.', 'ජාල රේඛයක තීරුවක වර්ගඵලයෙන් සංඛ්‍යාතය පෙන්වයි; එබැවින් උස = සංඛ්‍යාතය ÷ ඒකක ගණන.'), `${f} ÷ ${m} = ${f / m}`]);
  }),
  ...T(3, () => {
    const w = 10, m = pick([2, 3]), h = ri(2, 8);
    return mc(B(`The bar over a class of width ${w * m} has height ${h} (unit width ${w}). Find the frequency.`, `තරම ${w * m} වූ පන්තියක තීරුවේ උස ${h} කි (ඒකක තරම ${w}). සංඛ්‍යාතය සොයන්න.`), String(h * m), [String(h), String(h * w), String(h + m)], [B(`The class is ${w * m} ÷ ${w} = ${m} unit widths wide.`, `පන්තිය ඒකක තරම් ${w * m} ÷ ${w} = ${m} ක් පළල ය.`), B('Frequency = area of the bar = height × number of units.', 'සංඛ්‍යාතය = තීරුවේ වර්ගඵලය = උස × ඒකක ගණන.'), `${h} × ${m} = ${h * m}`]);
  }),
  mc(B('In a histogram, the frequency is shown by the…', 'ජාල රේඛයක සංඛ්‍යාතය පෙන්වන්නේ…'), B('area of the bar', 'තීරුවේ වර්ගඵලයෙනි'), [B('width of the bar', 'තීරුවේ පළලෙනි'), B('colour of the bar', 'තීරුවේ වර්ණයෙනි'), B('position of the bar', 'තීරුවේ පිහිටීමෙනි')], [B('When classes have different widths, a wide class would look too big if we used height alone.', 'පන්තිවල තරම් වෙනස් වන විට උස පමණක් ගත්තොත් පළල පන්තියක් ඉතා විශාල ලෙස පෙනේ.'), B('So in a histogram the area of each bar is proportional to the frequency.', 'එබැවින් ජාල රේඛයක එක් එක් තීරුවේ වර්ගඵලය සංඛ්‍යාතයට සමානුපාතික වේ.')])
];
QB11['u15-2'] = () => [
  ...T(5, () => {
    const lo = 5 * ri(1, 18), w = pick([5, 10, 20]);
    return mc(B(`Find the mid value of the class ${lo} – ${lo + w}.`, `${lo} – ${lo + w} පන්තියේ මධ්‍ය අගය සොයන්න.`), N(lo + w / 2, 1), [N(lo + w, 1), N(lo, 1), N(w / 2, 1)], [B('Mid value = (lower limit + upper limit) ÷ 2.', 'මධ්‍ය අගය = (පහළ සීමාව + ඉහළ සීමාව) ÷ 2.'), `(${lo} + ${lo + w}) ÷ 2 = ${lo + lo + w} ÷ 2 = ${N(lo + w / 2, 1)}`]);
  }),
  ...T(3, () => {
    const lo = 10 * ri(0, 5), w = 10;
    return mc(B(`The first class is ${lo} – ${lo + w}. At which point does the frequency polygon start on the x-axis?`, `පළමු පන්තිය ${lo} – ${lo + w} වේ. සංඛ්‍යාත බහු-අස්‍රය x-අක්ෂයෙන් ආරම්භ වන්නේ කුමන ලක්ෂ්‍යයෙන් ද?`), String(lo - w / 2), [String(lo), String(lo + w / 2), '0'], [B(`Imagine an empty class of the same width before the first class: ${lo - w} – ${lo}.`, `පළමු පන්තියට පෙර එම තරමේම හිස් පන්තියක් සිතන්න: ${lo - w} – ${lo}.`), B(`Its frequency is 0 and its mid value is (${lo - w} + ${lo}) ÷ 2 = ${lo - w / 2}.`, `එහි සංඛ්‍යාතය 0 වන අතර මධ්‍ය අගය (${lo - w} + ${lo}) ÷ 2 = ${lo - w / 2}.`), B(`So the polygon starts on the x-axis at ${lo - w / 2}.`, `එබැවින් බහු-අස්‍රය x-අක්ෂයේ ${lo - w / 2} සිට ආරම්භ වේ.`)]);
  }),
  mc(B('A frequency polygon joins the points (mid value, …)', 'සංඛ්‍යාත බහු-අස්‍රයක් යා කරන්නේ (මධ්‍ය අගය, …) ලක්ෂ්‍ය'), B('frequency', 'සංඛ්‍යාතය'), [B('cumulative frequency', 'සමුච්චිත සංඛ්‍යාතය'), B('upper boundary', 'ඉහළ මායිම'), B('class width', 'පන්තියේ තරම')], [B('A frequency polygon plots each class at its mid value.', 'සංඛ්‍යාත බහු-අස්‍රයක එක් එක් පන්තිය එහි මධ්‍ය අගයේදී ලකුණු කෙරේ.'), B('The height of each point is the frequency (or the bar height), and the points are joined with straight lines.', 'එක් එක් ලක්ෂ්‍යයේ උස සංඛ්‍යාතයයි (හෝ තීරුවේ උස); ලක්ෂ්‍ය සරල රේඛාවලින් යා කෙරේ.')])
];
QB11['u15-3'] = () => [
  ...T(4, () => {
    const f = T(4, () => ri(2, 12)), cf = []; f.reduce((a, v, i) => (cf[i] = a + v), 0);
    return mc(B(`Frequencies ${f.join(', ')}. Find the last cumulative frequency.`, `සංඛ්‍යාත ${f.join(', ')}. අවසාන සමුච්චිත සංඛ්‍යාතය සොයන්න.`), String(cf[3]), [String(cf[2]), String(f[3]), String(cf[3] + f[0])], [B('Cumulative frequency is a running total of the frequencies.', 'සමුච්චිත සංඛ්‍යාතය යනු සංඛ්‍යාතවල ක්‍රමයෙන් වැඩිවන එකතුවයි.'), `${f[0]}, ${f[0]} + ${f[1]} = ${cf[1]}, ${cf[1]} + ${f[2]} = ${cf[2]}, ${cf[2]} + ${f[3]} = ${cf[3]}`, B(`The last one is the total: ${cf[3]}.`, `අවසාන අගය මුළු එකතුවයි: ${cf[3]}.`)]);
  }),
  ...T(3, () => {
    const n = 4 * ri(8, 25);
    return mc(B(`A cumulative frequency curve has n = ${n}. At which cumulative frequency do you read the first quartile?`, `සමුච්චිත සංඛ්‍යාත වක්‍රයක n = ${n} කි. පළමු චතුර්ථකය කියවන්නේ කුමන සමුච්චිත සංඛ්‍යාතයේදී ද?`), String(n / 4), [String(n / 2), String(3 * n / 4), String(n / 4 + 1)], [B('The first quartile Q₁ is the value one quarter of the way through the data.', 'පළමු චතුර්ථකය Q₁ යනු දත්තවලින් හතරෙන් එකක් පසු කළ තැන ඇති අගයයි.'), `n/4 = ${n} ÷ 4 = ${n / 4}`, B(`Read across from ${n / 4} on the cumulative frequency axis to the curve, then down.`, `සමුච්චිත සංඛ්‍යාත අක්ෂයේ ${n / 4} සිට වක්‍රයට හරහට කියවා පහළට යන්න.`)]);
  }),
  ...T(2, () => {
    const q1 = ri(10, 30), q3 = q1 + ri(5, 25);
    return mc(B(`From a cumulative frequency curve, Q₁ = ${q1} and Q₃ = ${q3}. Find the interquartile range.`, `සමුච්චිත සංඛ්‍යාත වක්‍රයකින් Q₁ = ${q1} සහ Q₃ = ${q3}. අන්තශ්චතුර්ථක පරාසය සොයන්න.`), String(q3 - q1), [String(q3 + q1), String((q3 + q1) / 2), String(q3)], [B('Interquartile range = Q₃ − Q₁.', 'අන්තශ්චතුර්ථක පරාසය = Q₃ − Q₁.'), `${q3} − ${q1} = ${q3 - q1}`]);
  }),
  mc(B('Cumulative frequency is plotted against the…', 'සමුච්චිත සංඛ්‍යාතය ලකුණු කරන්නේ…'), B('upper class boundary', 'ඉහළ පන්ති මායිමට එදිරිව'), [B('mid value', 'මධ්‍ය අගයට එදිරිව'), B('lower class boundary', 'පහළ පන්ති මායිමට එදිරිව'), B('class width', 'පන්තියේ තරමට එදිරිව')], [B('Each cumulative frequency counts all the values up to the end of a class.', 'සෑම සමුච්චිත සංඛ්‍යාතයක්ම පන්තියක අවසානය දක්වා ඇති සියලු අගයන් ගණන් කරයි.'), B('So it is plotted against the upper class boundary.', 'එබැවින් එය ඉහළ පන්ති මායිමට එදිරිව ලකුණු කෙරේ.')])
];
QB11['u15-4'] = () => {
  const med = a => { const m = a.length; return m % 2 ? a[(m - 1) / 2] : (a[m / 2 - 1] + a[m / 2]) / 2; };
  const qs = d => { const h = Math.floor(d.length / 2); return [med(d.slice(0, h)), med(d), med(d.slice(d.length % 2 ? h + 1 : h))]; };
  return [
    ...T(4, () => {
      const d = T(pick([7, 9, 11]), () => ri(1, 40)).sort((a, b) => a - b), [q1] = qs(d);
      return mc(B(`Find the first quartile of ${d.join(', ')}.`, `${d.join(', ')} හි පළමු චතුර්ථකය සොයන්න.`), N(q1, 2), [N(med(d), 2), N(qs(d)[2], 2), N(d[0], 2)], [B(`The data are in order and there are ${d.length} values.`, `දත්ත පිළිවෙළට ඇති අතර අගයන් ${d.length} ක් ඇත.`), B(`The lower half (below the median ${N(med(d), 2)}) is ${d.slice(0, Math.floor(d.length / 2)).join(', ')}.`, `පහළ භාගය (මධ්‍යස්ථය ${N(med(d), 2)} ට පහළ) ${d.slice(0, Math.floor(d.length / 2)).join(', ')} වේ.`), B(`Q₁ is the median of the lower half: ${N(q1, 2)}.`, `Q₁ යනු පහළ භාගයේ මධ්‍යස්ථයයි: ${N(q1, 2)}.`)]);
    }),
    ...T(4, () => {
      const d = T(pick([8, 10, 12]), () => ri(1, 40)).sort((a, b) => a - b), [q1, , q3] = qs(d);
      return mc(B(`Find the interquartile range of ${d.join(', ')}.`, `${d.join(', ')} හි අන්තශ්චතුර්ථක පරාසය සොයන්න.`), N(q3 - q1, 2), [N(d[d.length - 1] - d[0], 2), N(q3 + q1, 2), N(q3, 2)], [B(`Lower half: ${d.slice(0, Math.floor(d.length / 2)).join(', ')} → Q₁ = ${N(q1, 2)}.`, `පහළ භාගය: ${d.slice(0, Math.floor(d.length / 2)).join(', ')} → Q₁ = ${N(q1, 2)}.`), B(`Upper half: ${d.slice(Math.ceil(d.length / 2)).join(', ')} → Q₃ = ${N(q3, 2)}.`, `ඉහළ භාගය: ${d.slice(Math.ceil(d.length / 2)).join(', ')} → Q₃ = ${N(q3, 2)}.`), `Q₃ − Q₁ = ${N(q3, 2)} − ${N(q1, 2)} = ${N(q3 - q1, 2)}`]);
    }),
    mc(B('The second quartile is the same as the…', 'දෙවන චතුර්ථකය සමාන වන්නේ…'), B('median', 'මධ්‍යස්ථයට'), [B('mean', 'මධ්‍යන්‍යයට'), B('mode', 'මාතයට'), B('range', 'පරාසයට')], [B('Q₁, Q₂, Q₃ split the ordered data into four equal parts.', 'Q₁, Q₂, Q₃ පිළිවෙළට සැකසූ දත්ත සමාන කොටස් හතරකට බෙදයි.'), B('Q₂ is in the middle, so it is the median.', 'Q₂ මැද ඇති බැවින් එය මධ්‍යස්ථයයි.')]),
    mc(B('Which is NOT affected by one very large value?', 'ඉතා විශාල අගයකින් බලපෑමට ලක් නොවන්නේ කුමක් ද?'), B('interquartile range', 'අන්තශ්චතුර්ථක පරාසය'), [B('range', 'පරාසය'), B('mean', 'මධ්‍යන්‍යය'), B('total', 'එකතුව')], [B('The range and the mean use the largest value, so one very large value changes them a lot.', 'පරාසය සහ මධ්‍යන්‍යය විශාලතම අගය භාවිත කරන බැවින් ඉතා විශාල අගයකින් ඒවා බොහෝ වෙනස් වේ.'), B('The interquartile range uses only the middle half of the data (Q₁ to Q₃), so it is hardly affected.', 'අන්තශ්චතුර්ථක පරාසය දත්තවල මැද භාගය (Q₁ සිට Q₃) පමණක් භාවිත කරන බැවින් එයට බලපෑමක් නැති තරම් ය.')])
  ];
};

/* ======================= Unit 16 ======================= */
QB11['u16-1'] = () => [
  ...T(5, () => {
    const a = ri(1, 6), r = pick([2, 3, 4, -2, 0.5]), t = [a, a * r, a * r * r];
    return mc(B(`Find the common ratio of ${t.map(x => N(x, 2)).join(', ')}, …`, `${t.map(x => N(x, 2)).join(', ')}, … හි පොදු අනුපාතය සොයන්න.`), r === 0.5 ? '1/2' : String(r), [String(a), r === 0.5 ? '2' : String(1 / r === Math.round(1 / r) ? 1 / r : r + 1), String(a * r - a)], [B('Common ratio r = any term ÷ the term before it.', 'පොදු අනුපාතය r = ඕනෑම පදයක් ÷ එයට පෙර පදය.'), `r = ${N(t[1], 2)} ÷ ${N(t[0], 2)} = ${r === 0.5 ? '1/2' : r}`, B(`Check: ${N(t[2], 2)} ÷ ${N(t[1], 2)} = ${r === 0.5 ? '1/2' : r} as well.`, `පරීක්ෂාව: ${N(t[2], 2)} ÷ ${N(t[1], 2)} = ${r === 0.5 ? '1/2' : r} ද වේ.`)]);
  }),
  ...T(3, () => {
    const a = ri(1, 5), r = pick([2, 3]), t = [a, a * r, a * r * r];
    return mc(B(`Find the next term of ${t.join(', ')}, …`, `${t.join(', ')}, … හි ඊළඟ පදය සොයන්න.`), String(a * r ** 3), [String(t[2] + (t[2] - t[1])), String(a * r ** 4), String(t[2] * 2 + 1)], [B(`Common ratio = ${t[1]} ÷ ${t[0]} = ${r}.`, `පොදු අනුපාතය = ${t[1]} ÷ ${t[0]} = ${r}.`), B(`Next term = last term × r = ${t[2]} × ${r} = ${a * r ** 3}.`, `ඊළඟ පදය = අවසාන පදය × r = ${t[2]} × ${r} = ${a * r ** 3}.`)]);
  }),
  ...T(2, () => {
    const isG = rng() < 0.5, s = isG ? [2, 6, 18, 54] : [2, 6, 10, 14];
    return mc(B(`Is ${s.join(', ')} a geometric progression?`, `${s.join(', ')} ගුණෝත්තර ශ්‍රේඪීයක් ද?`), isG ? YES() : NO(), [isG ? NO() : YES(), B('Only the first three terms', 'පළමු පද තුන පමණි'), B('Cannot tell', 'කිව නොහැක')], [B('Divide each term by the one before it.', 'එක් එක් පදය එයට පෙර පදයෙන් බෙදන්න.'), isG ? '6 ÷ 2 = 3,  18 ÷ 6 = 3,  54 ÷ 18 = 3' : '6 ÷ 2 = 3,  10 ÷ 6 = 1.67,  14 ÷ 10 = 1.4', isG ? B('The ratio is always 3, so it is a geometric progression.', 'අනුපාතය සැමවිටම 3 බැවින් එය ගුණෝත්තර ශ්‍රේඪීයකි.') : B('The ratios are not equal (it adds 4 each time instead), so it is not a geometric progression.', 'අනුපාත සමාන නොවේ (ඒ වෙනුවට සෑම විටම 4 ක් එකතු වේ); එබැවින් එය ගුණෝත්තර ශ්‍රේඪීයක් නොවේ.')]);
  })
];
QB11['u16-2'] = () => [
  ...T(5, () => {
    const a = ri(1, 5), r = pick([2, 3]), n = ri(4, 7);
    return mc(B(`Find the ${n}th term of ${a}, ${a * r}, ${a * r * r}, …`, `${a}, ${a * r}, ${a * r * r}, … හි ${n} වන පදය සොයන්න.`), N(a * r ** (n - 1), 0), [N(a * r ** n, 0), N(a * r ** (n - 2), 0), N(a * r * n, 0)], [B(`First term a = ${a}, common ratio r = ${a * r} ÷ ${a} = ${r}.`, `පළමු පදය a = ${a}, පොදු අනුපාතය r = ${a * r} ÷ ${a} = ${r}.`), B('The nth term of a geometric progression is Tₙ = arⁿ⁻¹.', 'ගුණෝත්තර ශ්‍රේඪීයක n වන පදය Tₙ = arⁿ⁻¹.'), `T${n} = ${a} × ${r}^${n - 1} = ${a} × ${N(r ** (n - 1), 0)} = ${N(a * r ** (n - 1), 0)}`]);
  }),
  ...T(3, () => {
    const a = ri(1, 5), r = 2, n = ri(5, 9), T_ = a * r ** (n - 1);
    return mc(B(`Which term of ${a}, ${a * 2}, ${a * 4}, … is ${T_}?`, `${a}, ${a * 2}, ${a * 4}, … හි කී වන පදය ${T_} ද?`), String(n), [String(n - 1), String(n + 1), String(T_ / a)], [B(`a = ${a}, r = 2, so Tₙ = ${a} × 2ⁿ⁻¹.`, `a = ${a}, r = 2, එබැවින් Tₙ = ${a} × 2ⁿ⁻¹.`), `${a} × 2ⁿ⁻¹ = ${T_}  ⇒  2ⁿ⁻¹ = ${T_ / a}`, B(`${T_ / a} = 2^${n - 1}, so n − 1 = ${n - 1} and n = ${n}.`, `${T_ / a} = 2^${n - 1}, එබැවින් n − 1 = ${n - 1} සහ n = ${n}.`)]);
  }),
  ...T(2, () => {
    const a = ri(1, 4), r = pick([2, 3]);
    return mc(B(`T₂ = ${a * r} and T₄ = ${a * r ** 3}. Find the common ratio r (r > 0).`, `T₂ = ${a * r} සහ T₄ = ${a * r ** 3}. පොදු අනුපාතය r සොයන්න (r > 0).`), String(r), [String(r * r), String(a), String(r + 1)], [B('T₂ = ar and T₄ = ar³.', 'T₂ = ar සහ T₄ = ar³.'), B(`Divide: T₄ ÷ T₂ = ar³ ÷ ar = r², so r² = ${a * r ** 3} ÷ ${a * r} = ${r * r}.`, `බෙදන්න: T₄ ÷ T₂ = ar³ ÷ ar = r²; එබැවින් r² = ${a * r ** 3} ÷ ${a * r} = ${r * r}.`), B(`r > 0, so r = √${r * r} = ${r}.`, `r > 0 බැවින් r = √${r * r} = ${r}.`)]);
  })
];
QB11['u16-3'] = () => [
  ...T(6, () => {
    const a = ri(1, 5), r = pick([2, 3]), n = ri(3, 6), S = a * (r ** n - 1) / (r - 1);
    return mc(B(`Find the sum of the first ${n} terms of ${a}, ${a * r}, ${a * r * r}, …`, `${a}, ${a * r}, ${a * r * r}, … හි පළමු පද ${n} හි ඓක්‍යය සොයන්න.`), N(S, 0), [N(a * r ** n, 0), N(a * (r ** (n - 1) - 1) / (r - 1), 0), N(S + a, 0)], [B(`a = ${a}, r = ${r}, n = ${n}.`, `a = ${a}, r = ${r}, n = ${n}.`), B('Sum of n terms: Sₙ = a(rⁿ − 1)/(r − 1).', 'පද n ක ඓක්‍යය: Sₙ = a(rⁿ − 1)/(r − 1).'), `S${n} = ${a}(${r}^${n} − 1)/(${r} − 1) = ${a} × ${r ** n - 1} ÷ ${r - 1}`, `= ${N(S, 0)}`]);
  }),
  ...T(3, () => {
    const n = ri(4, 9), S = 2 ** n - 1;
    return mc(B(`How many terms of 1, 2, 4, … add up to ${S}?`, `1, 2, 4, … හි පද කීයක එකතුව ${S} වේ ද?`), String(n), [String(n - 1), String(n + 1), String(S / 2 | 0)], [B('a = 1, r = 2, so Sₙ = 1(2ⁿ − 1)/(2 − 1) = 2ⁿ − 1.', 'a = 1, r = 2, එබැවින් Sₙ = 1(2ⁿ − 1)/(2 − 1) = 2ⁿ − 1.'), `2ⁿ − 1 = ${S}  ⇒  2ⁿ = ${S + 1}`, B(`${S + 1} = 2^${n}, so n = ${n}.`, `${S + 1} = 2^${n}, එබැවින් n = ${n}.`)]);
  })
];
QB11['u16-4'] = () => [
  ...T(4, () => {
    const P = pick([1000, 5000, 10000]), p = pick([10, 20]), n = ri(2, 3), A = P * (1 + p / 100) ** n;
    return mc(B(`A population of ${N(P, 0)} grows by ${p}% each year. Find it after ${n} years.`, `${N(P, 0)} ක ජනගහනයක් වසරකට ${p}% කින් වර්ධනය වේ. වසර ${n} කට පසු එය සොයන්න.`), N(A, 0), [N(P + P * p * n / 100, 0), N(A * (1 + p / 100), 0), N(P * p * n / 100, 0)], [B(`Growing by ${p}% means multiplying by ${1 + p / 100} each year: a geometric progression.`, `${p}% කින් වර්ධනය යනු සෑම වසරකම ${1 + p / 100} න් ගුණ වීමයි: ගුණෝත්තර ශ්‍රේඪීයකි.`), `${N(P, 0)} × ${1 + p / 100}^${n} = ${N(P, 0)} × ${N((1 + p / 100) ** n, 4)}`, `= ${N(A, 0)}`]);
  }),
  ...T(3, () => {
    const V = pick([40000, 80000, 100000]), p = pick([10, 20, 25]), n = 2, A = V * (1 - p / 100) ** n;
    return mc(B(`A machine worth ${RS(V)} loses ${p}% of its value each year. Find its value after 2 years.`, `${RS(V)} ක් වටිනා යන්ත්‍රයක් වසරකට එහි වටිනාකමෙන් ${p}% ක් අහිමි කරයි. වසර 2 කට පසු එහි වටිනාකම සොයන්න.`), RS(A), [RS(V - V * p * 2 / 100), RS(V * (1 - p / 100)), RS(A * (1 - p / 100))], [B(`Losing ${p}% each year means keeping ${100 - p}%: multiply by ${1 - p / 100}.`, `සෑම වසරකම ${p}% ක් අහිමි වීම යනු ${100 - p}% ක් ඉතිරි වීමයි: ${1 - p / 100} න් ගුණ කරන්න.`), B(`After 1 year: ${N(V, 0)} × ${1 - p / 100} = ${RS(V * (1 - p / 100))}.`, `වසර 1 කට පසු: ${N(V, 0)} × ${1 - p / 100} = ${RS(V * (1 - p / 100))}.`), B(`After 2 years: ${N(V * (1 - p / 100), 0)} × ${1 - p / 100} = ${RS(A)}.`, `වසර 2 කට පසු: ${N(V * (1 - p / 100), 0)} × ${1 - p / 100} = ${RS(A)}.`)]);
  }),
  ...T(3, () => {
    const a = pick([5, 10, 20]), n = ri(4, 7);
    return mc(B(`Someone saves ${RS(a)} in week 1 and doubles the amount each week. How much is saved in ${n} weeks altogether?`, `කෙනෙක් පළමු සතියේ ${RS(a)} ක් ඉතිරි කර සෑම සතියකම එය දෙගුණ කරයි. සති ${n} කින් මුළු ඉතිරිය කීය ද?`), RS(a * (2 ** n - 1)), [RS(a * 2 ** (n - 1)), RS(a * 2 ** n), RS(a * n * 2)], [B(`The weekly savings form a geometric progression with a = ${a} and r = 2.`, `සතිපතා ඉතිරි කිරීම් a = ${a} සහ r = 2 වූ ගුණෝත්තර ශ්‍රේඪීයක් සාදයි.`), `S${n} = a(rⁿ − 1)/(r − 1) = ${a}(2^${n} − 1)/1`, `= ${a} × ${2 ** n - 1} = ${a * (2 ** n - 1)}`]);
  })
];

/* ======================= Unit 17 ======================= */
const TRIP11 = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [6, 8, 10], [9, 12, 15], [20, 21, 29], [9, 40, 41], [12, 16, 20], [15, 20, 25]];
QB11['u17-1'] = () => [
  ...T(5, () => {
    const [a, b, c] = pick(TRIP11);
    return mc(B(`A right-angled triangle has sides ${a} cm and ${b} cm next to the right angle. Find the hypotenuse.`, `ඍජුකෝණික ත්‍රිකෝණයක ඍජුකෝණයට යාබද පාද ${a} cm සහ ${b} cm. කර්ණය සොයන්න.`), U(c, 'cm'), [U(a + b, 'cm'), U(Math.sqrt(b * b - a * a), 'cm'), U(c + 1, 'cm')], [B('Pythagoras: hypotenuse² = sum of the squares of the other two sides.', 'පයිතගරස් ප්‍රමේයය: කර්ණය² = අනෙක් පාද දෙකේ වර්ගවල එකතුව.'), `c² = ${a}² + ${b}² = ${a * a} + ${b * b} = ${c * c}`, `c = √${c * c} = ${c} cm`], DG.tri({ right: 'B', sides: { AB: a + ' cm', BC: b + ' cm', CA: '?' } }));
  }),
  ...T(4, () => {
    const [a, b, c] = pick(TRIP11);
    return mc(B(`The hypotenuse is ${c} cm and one side is ${a} cm. Find the other side.`, `කර්ණය ${c} cm සහ එක් පාදයක් ${a} cm. අනෙක් පාදය සොයන්න.`), U(b, 'cm'), [U(c - a, 'cm'), U(Math.sqrt(c * c + a * a), 'cm'), U(b + 1, 'cm')], [B('Pythagoras: other side² = hypotenuse² − known side².', 'පයිතගරස් ප්‍රමේයය: අනෙක් පාදය² = කර්ණය² − දන්නා පාදය².'), `x² = ${c}² − ${a}² = ${c * c} − ${a * a} = ${b * b}`, `x = √${b * b} = ${b} cm`], DG.tri({ right: 'B', sides: { AB: a + ' cm', BC: '?', CA: c + ' cm' } }));
  }),
  (() => {
    const [a, b, c] = pick([[6, 8, 10], [10, 24, 26], [12, 16, 20]]);
    return mc(B(`The diagonals of a rhombus are ${2 * a} cm and ${2 * b} cm. Find a side.`, `රොම්බසයක විකර්ණ ${2 * a} cm සහ ${2 * b} cm. පාදයක් සොයන්න.`), U(c, 'cm'), [U(a + b, 'cm'), U(2 * c, 'cm'), U(c / 2, 'cm')], [B(`The diagonals of a rhombus bisect each other at right angles, giving halves of ${a} cm and ${b} cm.`, `රොම්බසයක විකර්ණ එකිනෙක ඍජුකෝණීව සමච්ඡේදනය කරයි; අර්ධ ${a} cm සහ ${b} cm ලැබේ.`), B('Each side is the hypotenuse of a right-angled triangle with these halves.', 'සෑම පාදයක්ම මෙම අර්ධ සහිත ඍජුකෝණික ත්‍රිකෝණයක කර්ණයයි.'), `side = √(${a}² + ${b}²) = √${a * a + b * b} = ${c} cm`], DG.F({ A: [320, 50], B: [560, 200], C: [320, 350], D: [80, 200], O: [320, 200] }, [['poly', 'ABCD', { fill: C.soft }], ['seg', 'AC', { dash: '6 5' }], ['seg', 'BD', { dash: '6 5' }], ['rt', 'AOB'], ['side', 'OB', a + ' cm', { in: true }], ['side', 'AO', b + ' cm', { in: true }], ['side', 'AB', '?'], ['lab', 'ABCD']], [320, 200]));
  })()
];
QB11['u17-2'] = () => [
  ...T(5, () => {
    const [p, q, h] = pick([[5, 9, 12], [9, 5, 12], [16, 5, 12], [6, 15, 8], [7, 9, 24]]), ab = Math.sqrt(p * p + h * h), ac = Math.sqrt(q * q + h * h);
    return mc(B(`In △ABC, AD ⊥ BC, AB = ${N(ab)}, BD = ${p} and DC = ${q}. Find AC.`, `△ABC හි AD ⊥ BC, AB = ${N(ab)}, BD = ${p} සහ DC = ${q}. AC සොයන්න.`), N(ac, 2), [N(ab, 2), N(ab + q - p, 2), N(h, 2)], [B('In right-angled △ABD: AD² = AB² − BD².', 'ඍජුකෝණික △ABD හි: AD² = AB² − BD².'), `AD² = ${N(ab * ab)} − ${p * p} = ${h * h}`, B('In right-angled △ADC: AC² = AD² + DC².', 'ඍජුකෝණික △ADC හි: AC² = AD² + DC².'), `AC² = ${h * h} + ${q * q} = ${h * h + q * q},  AC = ${N(ac, 2)}`], DG.perp({ ax: 90 + 450 * p / (p + q), sides: { AB: N(ab), BD: String(p), DC: String(q), CA: '?' } }));
  }),
  ...T(3, () => {
    const [d, half, r] = pick([[9, 12, 15], [5, 12, 13], [8, 15, 17], [6, 8, 10]]);
    return mc(B(`A chord of a circle of radius ${r} cm is ${d} cm from the centre. Find the length of the chord.`, `අරය ${r} cm වූ වෘත්තයක ජ්‍යායක් කේන්ද්‍රයේ සිට ${d} cm දුරින් ඇත. ජ්‍යායේ දිග සොයන්න.`), U(2 * half, 'cm'), [U(half, 'cm'), U(2 * r, 'cm'), U(r + d, 'cm')], [B('The perpendicular from the centre to a chord bisects the chord, making a right-angled triangle with the radius as hypotenuse.', 'කේන්ද්‍රයේ සිට ජ්‍යායට ලම්බය ජ්‍යාය සමච්ඡේදනය කරයි; අරය කර්ණය ලෙස ඇති ඍජුකෝණික ත්‍රිකෝණයක් සෑදේ.'), `half-chord = √(${r}² − ${d}²) = √${r * r - d * d} = ${half}`, B(`Chord = 2 × ${half} = ${2 * half} cm.`, `ජ්‍යාය = 2 × ${half} = ${2 * half} cm.`)], DG.chord({ r: r + ' cm', d: d + ' cm', half: '?' }));
  }),
  mc(B('If AD ⊥ BC in △ABC, which is true?', '△ABC හි AD ⊥ BC නම් සත්‍ය වන්නේ කුමක් ද?'), 'AB² − BD² = AC² − DC²', ['AB² + BD² = AC² + DC²', 'AB = AC', 'AB² − AC² = BD² + DC²'], [B('In right-angled △ABD: AD² = AB² − BD².', 'ඍජුකෝණික △ABD හි: AD² = AB² − BD².'), B('In right-angled △ADC: AD² = AC² − DC².', 'ඍජුකෝණික △ADC හි: AD² = AC² − DC².'), B('Both equal AD², so AB² − BD² = AC² − DC².', 'දෙකම AD² ට සමාන බැවින් AB² − BD² = AC² − DC².')], DG.perp({}))
];
QB11['u17-3'] = () => [
  ...T(5, () => {
    const t = pick(TRIP11), isT = rng() < 0.55, s = isT ? t : [t[0], t[1], t[2] + 1];
    return mc(B(`Is (${s.join(', ')}) a Pythagorean triple?`, `(${s.join(', ')}) පයිතගරස් ත්‍රිත්වයක් ද?`), isT ? YES() : NO(), [isT ? NO() : YES(), B('Only if multiplied by 2', '2 න් ගුණ කළහොත් පමණි'), B('Cannot tell', 'කිව නොහැක')], [B('Check whether the sum of the squares of the two smaller numbers equals the square of the largest.', 'කුඩා සංඛ්‍යා දෙකේ වර්ගවල එකතුව විශාලතම සංඛ්‍යාවේ වර්ගයට සමාන දැයි පරීක්ෂා කරන්න.'), `${s[0]}² + ${s[1]}² = ${s[0] ** 2} + ${s[1] ** 2} = ${s[0] ** 2 + s[1] ** 2}`, `${s[2]}² = ${s[2] ** 2}`, isT ? B('They are equal, so it is a Pythagorean triple.', 'ඒවා සමාන බැවින් එය පයිතගරස් ත්‍රිත්වයකි.') : B('They are not equal, so it is not a Pythagorean triple.', 'ඒවා සමාන නොවන බැවින් එය පයිතගරස් ත්‍රිත්වයක් නොවේ.')]);
  }),
  ...T(4, () => {
    const m = ri(2, 6), n = ri(1, m - 1);
    return mc(B(`Find the Pythagorean triple given by m = ${m}, n = ${n} in (m² − n², 2mn, m² + n²).`, `(m² − n², 2mn, m² + n²) හි m = ${m}, n = ${n} මගින් ලැබෙන පයිතගරස් ත්‍රිත්වය සොයන්න.`), `(${m * m - n * n}, ${2 * m * n}, ${m * m + n * n})`, [`(${m * m + n * n}, ${2 * m * n}, ${m * m - n * n})`, `(${m * m - n * n}, ${m * n}, ${m * m + n * n})`, `(${m - n}, ${m * n}, ${m + n})`], [B(`Substitute m = ${m} and n = ${n}.`, `m = ${m} සහ n = ${n} ආදේශ කරන්න.`), `m² − n² = ${m * m} − ${n * n} = ${m * m - n * n},  2mn = 2 × ${m} × ${n} = ${2 * m * n},  m² + n² = ${m * m + n * n}`, B(`Check: ${m * m - n * n}² + ${2 * m * n}² = ${(m * m - n * n) ** 2 + (2 * m * n) ** 2} = ${m * m + n * n}².`, `පරීක්ෂාව: ${m * m - n * n}² + ${2 * m * n}² = ${(m * m - n * n) ** 2 + (2 * m * n) ** 2} = ${m * m + n * n}².`)]);
  })
];

/* ======================= Unit 18 ======================= */
const TR3 = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29]];
const ANG = [20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70];
QB11['u18-1'] = () => [
  ...T(6, () => {
    const [o, a, h] = pick(TR3), w = pick(['sin', 'cos', 'tan']);
    const ans = w === 'sin' ? `${o}/${h}` : w === 'cos' ? `${a}/${h}` : `${o}/${a}`;
    return mc(B(`In a right-angled triangle, the side opposite θ is ${o}, the adjacent side is ${a} and the hypotenuse is ${h}. Find ${w} θ.`, `ඍජුකෝණික ත්‍රිකෝණයක θ ට සම්මුඛ පාදය ${o}, බද්ධ පාදය ${a} සහ කර්ණය ${h} වේ. ${w} θ සොයන්න.`), ans, [`${o}/${h}`, `${a}/${h}`, `${o}/${a}`, `${a}/${o}`, `${h}/${o}`].filter(x => x !== ans), [B('sin θ = opposite/hypotenuse, cos θ = adjacent/hypotenuse, tan θ = opposite/adjacent.', 'sin θ = සම්මුඛ පාදය/කර්ණය, cos θ = බද්ධ පාදය/කර්ණය, tan θ = සම්මුඛ පාදය/බද්ධ පාදය.'), w === 'sin' ? `sin θ = ${o}/${h}` : w === 'cos' ? `cos θ = ${a}/${h}` : `tan θ = ${o}/${a}`], DG.rtri({ ang: 'θ', opp: String(o), adj: String(a), hyp: String(h) }));
  }),
  ...T(3, () => {
    const [o, a, h] = pick(TR3);
    return mc(B(`sin θ = ${o}/${h}. Find tan θ.`, `sin θ = ${o}/${h}. tan θ සොයන්න.`), `${o}/${a}`, [`${a}/${o}`, `${a}/${h}`, `${h}/${a}`], [B(`sin θ = opposite/hypotenuse, so opposite = ${o} and hypotenuse = ${h}.`, `sin θ = සම්මුඛ/කර්ණය; එබැවින් සම්මුඛ පාදය = ${o} සහ කර්ණය = ${h}.`), `adjacent = √(${h}² − ${o}²) = √${h * h - o * o} = ${a}`, `tan θ = opposite/adjacent = ${o}/${a}`], DG.rtri({ ang: 'θ', opp: String(o), adj: '?', hyp: String(h) }));
  }),
  mc(B('Which side is opposite the right angle?', 'ඍජුකෝණයට සම්මුඛ පාදය කුමක් ද?'), B('the hypotenuse', 'කර්ණය'), [B('the opposite side', 'සම්මුඛ පාදය'), B('the adjacent side', 'බද්ධ පාදය'), B('the base', 'පාදම')], [B('The hypotenuse is the side opposite the right angle; it is always the longest side.', 'කර්ණය යනු ඍජුකෝණයට සම්මුඛ පාදයයි; එය සැමවිටම දිගම පාදයයි.')], DG.rtri({ ang: 'θ', hyp: B('hypotenuse', 'කර්ණය'), opp: B('opposite', 'සම්මුඛ'), adj: B('adjacent', 'බද්ධ') }))
];
QB11['u18-2'] = () => [
  ...T(7, () => {
    const L = [['sin 30°', '1/2'], ['cos 60°', '1/2'], ['sin 60°', '√3/2'], ['cos 30°', '√3/2'], ['tan 45°', '1'], ['tan 60°', '√3'], ['tan 30°', '1/√3'], ['sin 45°', '1/√2'], ['cos 45°', '1/√2']];
    const [q, a] = pick(L);
    return mc(B(`Find the exact value of ${q}.`, `${q} හි නිශ්චිත අගය සොයන්න.`), a, ['1/2', '√3/2', '1', '√3', '1/√3', '1/√2'].filter(x => x !== a).slice(0, 3), [/45/.test(q) ? B('Use the 45°–45°–90° triangle with sides 1, 1 and √2.', '1, 1 සහ √2 පාද ඇති 45°–45°–90° ත්‍රිකෝණය භාවිත කරන්න.') : B('Use half of an equilateral triangle of side 2: sides 1, √3 and 2, angles 30°, 60°, 90°.', 'පැත්ත 2 වූ සමපාද ත්‍රිකෝණයකින් අඩක් භාවිත කරන්න: පාද 1, √3 සහ 2, කෝණ 30°, 60°, 90°.'), B('Then use sin = opposite/hypotenuse, cos = adjacent/hypotenuse, tan = opposite/adjacent.', 'ඉන්පසු sin = සම්මුඛ/කර්ණය, cos = බද්ධ/කර්ණය, tan = සම්මුඛ/බද්ධ භාවිත කරන්න.'), `${q} = ${a}`], /45/.test(q) ? DG.rtri({ ang: '45°', opp: '1', adj: '1', hyp: '√2', w: 240, h: 240 }) : DG.rtri({ ang: '30°', angC: '60°', opp: '1', adj: '√3', hyp: '2', w: 360, h: 208 }));
  }),
  ...T(3, () => {
    const l = pick([4, 6, 8, 10, 12]);
    return mc(B(`A ladder ${l} m long makes 30° with the ground. How high up the wall does it reach?`, `${l} m දිග ඉණිමඟක් පොළොව සමඟ 30° සාදයි. එය බිත්තියේ කොපමණ උසකට ළඟා වේ ද?`), U(l / 2, 'm'), [U(l, 'm'), U(l * Math.sqrt(3) / 2, 'm'), U(l / Math.sqrt(3), 'm')], [B('The ladder is the hypotenuse; the height up the wall is opposite the 30° angle.', 'ඉණිමඟ කර්ණයයි; බිත්තියේ උස 30° කෝණයට සම්මුඛ ය.'), B('sin 30° = height/ladder, so height = ladder × sin 30°.', 'sin 30° = උස/ඉණිමඟ; එබැවින් උස = ඉණිමඟ × sin 30°.'), `= ${l} × ½ = ${l / 2} m`], DG.ladder({ ang: '30°', l: l + ' m', h: '?' }));
  })
];
QB11['u18-3'] = () => [
  ...T(6, () => {
    const a = pick(ANG) + pick([0, 0, 0.5, 0.2]), w = pick(['sin', 'cos', 'tan']), f = { sin: Math.sin, cos: Math.cos, tan: Math.tan }[w], v = f(rad(a)).toFixed(4);
    const am = `${Math.floor(a)}°${Math.round((a % 1) * 60) ? Math.round((a % 1) * 60) + '′' : ''}`;
    const alt = { sin: Math.cos, cos: Math.sin, tan: x => 1 / Math.tan(x) }[w](rad(a)).toFixed(4);
    return mc(B(`Use the tables (or a calculator) to find ${w} ${am}.`, `වගු (හෝ ගණක යන්ත්‍රය) භාවිතයෙන් ${w} ${am} සොයන්න.`), v, [alt, f(rad(a + 1)).toFixed(4), f(rad(a - 1)).toFixed(4)], [B(`Look up ${am} in the ${w === 'sin' ? 'sine' : w === 'cos' ? 'cosine' : 'tangent'} table (or press ${w} ${am} on a calculator in degree mode).`, `${w === 'sin' ? 'සයින' : w === 'cos' ? 'කෝසයින' : 'ටැංජන'} වගුවේ ${am} සොයන්න (හෝ අංශක ප්‍රකාරයේ ඇති ගණක යන්ත්‍රයේ ${w} ${am} ඔබන්න).`), `${w} ${am} = ${v}`]);
  }),
  ...T(3, () => {
    const a = pick([20, 30, 35, 40, 50, 60]), v = Math.tan(rad(a)).toFixed(4);
    return mc(B(`tan θ = ${v}. Find θ.`, `tan θ = ${v}. θ සොයන්න.`), a + '°', [a + 5 + '°', a - 5 + '°', 90 - a + '°'], [B(`Find ${v} inside the tangent table and read the angle at the side of that row and column.`, `ටැංජන වගුව තුළ ${v} සොයා එම පේළියේ සහ තීරුවේ කෝණය කියවන්න.`), B(`(On a calculator: SHIFT tan ${v} =.)`, `(ගණක යන්ත්‍රයෙන්: SHIFT tan ${v} =.)`), `θ = ${a}°`]);
  }),
  mc(B('Convert 24°36′ to degrees.', '24°36′ අංශකවලට හරවන්න.'), '24.6°', ['24.36°', '24.06°', '25.0°'], [B('There are 60 minutes in one degree.', 'එක් අංශකයක මිනිත්තු 60 ක් ඇත.'), '36′ = 36 ÷ 60 = 0.6°', '24°36′ = 24 + 0.6 = 24.6°'])
];
QB11['u18-4'] = () => [
  ...T(5, () => {
    const a = pick(ANG), h = pick([5, 8, 10, 12, 15, 20]);
    return mc(B(`In △ABC, ∠B = 90°, ∠A = ${a}° and AC = ${h} cm. Find BC.`, `△ABC හි ∠B = 90°, ∠A = ${a}° සහ AC = ${h} cm. BC සොයන්න.`), U(h * Math.sin(rad(a)), 'cm'), [U(h * Math.cos(rad(a)), 'cm'), U(h * Math.tan(rad(a)), 'cm'), U(h / Math.sin(rad(a)), 'cm')], [B('AC is the hypotenuse and BC is opposite ∠A.', 'AC කර්ණය වන අතර BC, ∠A ට සම්මුඛ ය.'), B('opposite/hypotenuse is sine: sin A = BC/AC.', 'සම්මුඛ/කර්ණය යනු සයින් ය: sin A = BC/AC.'), `BC = ${h} × sin ${a}° = ${h} × ${Math.sin(rad(a)).toFixed(4)}`, `= ${N(h * Math.sin(rad(a)), 2)} cm`], DG.rtri({ ang: a + '°', hyp: h + ' cm', opp: '?' }));
  }),
  ...T(3, () => {
    const a = pick(ANG), b = pick([5, 8, 10, 12]);
    return mc(B(`In △ABC, ∠B = 90°, ∠A = ${a}° and AB = ${b} cm. Find BC.`, `△ABC හි ∠B = 90°, ∠A = ${a}° සහ AB = ${b} cm. BC සොයන්න.`), U(b * Math.tan(rad(a)), 'cm'), [U(b * Math.sin(rad(a)), 'cm'), U(b / Math.tan(rad(a)), 'cm'), U(b * Math.cos(rad(a)), 'cm')], [B('AB is adjacent to ∠A and BC is opposite it.', 'AB, ∠A ට බද්ධ වන අතර BC එයට සම්මුඛ ය.'), B('opposite/adjacent is tangent: tan A = BC/AB.', 'සම්මුඛ/බද්ධ යනු ටැංජනය: tan A = BC/AB.'), `BC = ${b} × tan ${a}° = ${b} × ${Math.tan(rad(a)).toFixed(4)}`, `= ${N(b * Math.tan(rad(a)), 2)} cm`], DG.rtri({ ang: a + '°', adj: b + ' cm', opp: '?' }));
  }),
  ...T(2, () => {
    const [o, a, h] = pick(TR3), th = deg(Math.atan(o / a));
    return mc(B(`In a right-angled triangle the opposite side is ${o} and the adjacent side is ${a}. Find θ to the nearest degree.`, `ඍජුකෝණික ත්‍රිකෝණයක සම්මුඛ පාදය ${o} සහ බද්ධ පාදය ${a}. θ ආසන්න අංශකයට සොයන්න.`), Math.round(th) + '°', [Math.round(90 - th) + '°', Math.round(th) + 5 + '°', Math.round(deg(Math.asin(o / h))) + 1 + '°'], [B('You know the opposite and adjacent sides, so use tangent.', 'සම්මුඛ සහ බද්ධ පාද දන්නා බැවින් ටැංජනය භාවිත කරන්න.'), `tan θ = ${o}/${a} = ${(o / a).toFixed(4)}`, B(`From the tangent table (or SHIFT tan): θ ≈ ${N(th, 1)}° ≈ ${Math.round(th)}°.`, `ටැංජන වගුවෙන් (හෝ SHIFT tan): θ ≈ ${N(th, 1)}° ≈ ${Math.round(th)}°.`)], DG.rtri({ ang: 'θ', opp: String(o), adj: String(a) }));
  })
];
QB11['u18-5'] = () => [
  ...T(5, () => {
    const a = pick([25, 30, 35, 40, 45, 50, 55]), d = pick([20, 30, 40, 50, 60, 80]);
    return mc(B(`From a point ${d} m from the foot of a tower, the angle of elevation of the top is ${a}°. Find the height of the tower.`, `කුළුණක පාමුල සිට ${d} m දුරින් ඇති ලක්ෂ්‍යයක සිට මුදුනේ ආරෝහණ කෝණය ${a}° වේ. කුළුණේ උස සොයන්න.`), U(d * Math.tan(rad(a)), 'm', 1), [U(d * Math.sin(rad(a)), 'm', 1), U(d / Math.tan(rad(a)), 'm', 1), U(d * Math.cos(rad(a)), 'm', 1)], [B('The height is opposite the angle of elevation and the distance along the ground is adjacent.', 'උස ආරෝහණ කෝණයට සම්මුඛ වන අතර පොළොව දිගේ දුර බද්ධ වේ.'), B(`tan ${a}° = h/${d}, so h = ${d} × tan ${a}°.`, `tan ${a}° = h/${d}, එබැවින් h = ${d} × tan ${a}°.`), `h = ${d} × ${Math.tan(rad(a)).toFixed(4)} = ${N(d * Math.tan(rad(a)), 1)} m`], DG.elev({ ang: a + '°', d: d + ' m', h: 'h' }));
  }),
  ...T(3, () => {
    const a = pick([20, 25, 30, 35, 40]), h = pick([20, 30, 40, 50]);
    return mc(B(`From the top of a ${h} m cliff, the angle of depression of a boat is ${a}°. How far is the boat from the foot of the cliff?`, `${h} m උස කඳු බෑවුමක මුදුනේ සිට බෝට්ටුවක අවරෝහණ කෝණය ${a}° වේ. බෝට්ටුව කඳු පාමුල සිට කොපමණ දුරින් ද?`), U(h / Math.tan(rad(a)), 'm', 1), [U(h * Math.tan(rad(a)), 'm', 1), U(h / Math.sin(rad(a)), 'm', 1), U(h * Math.cos(rad(a)), 'm', 1)], [B('The angle of depression from the top equals the angle of elevation from the boat (alternate angles).', 'මුදුනේ සිට අවරෝහණ කෝණය බෝට්ටුවේ සිට ආරෝහණ කෝණයට සමාන වේ (ඒකාන්තර කෝණ).'), B(`tan ${a}° = ${h}/d, so d = ${h} ÷ tan ${a}°.`, `tan ${a}° = ${h}/d, එබැවින් d = ${h} ÷ tan ${a}°.`), `d = ${h} ÷ ${Math.tan(rad(a)).toFixed(4)} = ${N(h / Math.tan(rad(a)), 1)} m`], DG.elev({ ang: a + '°', dep: true, h: h + ' m', d: 'd' }));
  }),
  mc(B('The angle of depression from A to B equals…', 'A සිට B ට අවරෝහණ කෝණය සමාන වන්නේ…'), B('the angle of elevation from B to A', 'B සිට A ට ආරෝහණ කෝණයට'), [B('90° minus the elevation', '90° න් ආරෝහණය අඩු කළ අගයට'), B('twice the elevation', 'ආරෝහණය මෙන් දෙගුණයකට'), B('180° minus the elevation', '180° න් ආරෝහණය අඩු කළ අගයට')], [B('The horizontal line at A and the horizontal line at B are parallel.', 'A හි තිරස් රේඛාව සහ B හි තිරස් රේඛාව සමාන්තර වේ.'), B('The line of sight AB cuts both, so the angle of depression at A and the angle of elevation at B are alternate angles, which are equal.', 'AB දර්ශන රේඛාව දෙකම කපන බැවින් A හි අවරෝහණ කෝණය සහ B හි ආරෝහණ කෝණය ඒකාන්තර කෝණ වේ; ඒවා සමාන ය.')], DG.elev({ ang: 'θ', dep: true }))
];
QB11['u18-6'] = () => [
  ...T(4, () => {
    const b = ri(1, 35) * 10, back = (b + 180) % 360;
    return mc(B(`The bearing of B from A is ${String(b).padStart(3, '0')}°. Find the bearing of A from B.`, `A සිට B හි දිගංශය ${String(b).padStart(3, '0')}° වේ. B සිට A හි දිගංශය සොයන්න.`), String(back).padStart(3, '0') + '°', [String(360 - b).padStart(3, '0') + '°', String((b + 90) % 360).padStart(3, '0') + '°', String(b).padStart(3, '0') + '°'], [B('The bearing back is in the exact opposite direction, which differs by 180°.', 'ආපසු දිගංශය හරියටම ප්‍රතිවිරුද්ධ දිශාවේ ඇති බැවින් 180° කින් වෙනස් වේ.'), b < 180 ? B(`${b} is less than 180, so add 180: ${b} + 180 = ${back}.`, `${b}, 180 ට අඩු බැවින් 180 එකතු කරන්න: ${b} + 180 = ${back}.`) : B(`${b} is 180 or more, so subtract 180: ${b} − 180 = ${back}.`, `${b}, 180 හෝ ඊට වැඩි බැවින් 180 අඩු කරන්න: ${b} − 180 = ${back}.`), B(`Write it with three figures: ${String(back).padStart(3, '0')}°.`, `ඉලක්කම් තුනකින් ලියන්න: ${String(back).padStart(3, '0')}°.`)], DG.bearing({ deg: b }));
  }),
  ...T(3, () => {
    const d = pick([10, 15, 20, 25]), a = pick([30, 40, 50, 60]);
    return mc(B(`B is ${d} km from A on a bearing of ${String(a).padStart(3, '0')}°. How far east of A is B?`, `B පිහිටන්නේ A සිට ${String(a).padStart(3, '0')}° දිගංශයකින් ${d} km දුරිනි. B, A ට නැගෙනහිරින් කොපමණ දුරින් ද?`), U(d * Math.sin(rad(a)), 'km'), [U(d * Math.cos(rad(a)), 'km'), U(d * Math.tan(rad(a)), 'km'), U(d, 'km')], [B(`The bearing ${String(a).padStart(3, '0')}° is the angle from north. The east distance is opposite this angle in the right-angled triangle.`, `${String(a).padStart(3, '0')}° දිගංශය උතුරේ සිට කෝණයයි. ඍජුකෝණික ත්‍රිකෝණයේ නැගෙනහිර දුර මෙම කෝණයට සම්මුඛ වේ.`), B(`East distance = ${d} × sin ${a}°.`, `නැගෙනහිර දුර = ${d} × sin ${a}°.`), `= ${d} × ${Math.sin(rad(a)).toFixed(4)} = ${N(d * Math.sin(rad(a)), 2)} km`], DG.bearing({ deg: a, dist: d + ' km' }));
  }),
  ...T(2, () => {
    const [a, b, c] = pick([[6, 8, 10], [5, 12, 13], [9, 12, 15]]);
    return mc(B(`A ship sails ${a} km on a bearing of 090° and then ${b} km on 180°. How far is it from the start?`, `නැවක් 090° දිගංශයකින් ${a} km ද ඉන්පසු 180° දිගංශයකින් ${b} km ද යයි. එය ආරම්භයේ සිට කොපමණ දුරින් ද?`), U(c, 'km'), [U(a + b, 'km'), U(b - a, 'km'), U(c + 2, 'km')], [B(`090° is due east and 180° is due south, so the two legs are at right angles.`, `090° යනු නැගෙනහිර ද 180° යනු දකුණ ද බැවින් ගමන් කොටස් දෙක ඍජුකෝණීව ඇත.`), B('The distance from the start is the hypotenuse.', 'ආරම්භයේ සිට දුර කර්ණයයි.'), `√(${a}² + ${b}²) = √${a * a + b * b} = ${c} km`], DG.F({ S: [120, 90], T: [480, 90], E: [480, 330] }, [['seg', 'ST', { stroke: C.blue, sw: 3 }], ['seg', 'TE', { stroke: C.blue, sw: 3 }], ['seg', 'SE', { stroke: C.coral, dash: '6 5' }], ['rt', 'STE'], ['side', 'ST', a + ' km'], ['side', 'TE', b + ' km'], ['side', 'SE', '?']], [300, 170]));
  }),
  mc(B('Bearings are measured from…', 'දිගංශ මනිනු ලබන්නේ…'), B('north, clockwise', 'උතුරේ සිට, දක්ෂිණාවර්තව'), [B('north, anticlockwise', 'උතුරේ සිට, වාමාවර්තව'), B('east, clockwise', 'නැගෙනහිරේ සිට, දක්ෂිණාවර්තව'), B('south, clockwise', 'දකුණේ සිට, දක්ෂිණාවර්තව')], [B('A bearing is measured from north, turning clockwise.', 'දිගංශයක් උතුරේ සිට දක්ෂිණාවර්තව මනිනු ලැබේ.'), B('It is written with three figures, e.g. east is 090° and south-west is 225°.', 'එය ඉලක්කම් තුනකින් ලියනු ලැබේ; උදා. නැගෙනහිර 090° සහ නිරිත දිග 225°.')])
];
QB11['u18-7'] = () => [
  ...T(5, () => {
    const a = ri(10, 80), w = pick(['sin', 'cos', 'tan']), f = { sin: Math.sin, cos: Math.cos, tan: Math.tan }[w];
    return mc(B(`A calculator in degree mode shows ${w} ${a}° = ?`, `අංශක ප්‍රකාරයේ ඇති ගණක යන්ත්‍රයක් ${w} ${a}° = ? පෙන්වයි`), f(rad(a)).toFixed(4), [f(a).toFixed(4).replace('-', '−'), f(rad(90 - a)).toFixed(4), f(rad(a + 10)).toFixed(4)], [B('Make sure the calculator is in degree mode (D on the screen).', 'ගණක යන්ත්‍රය අංශක ප්‍රකාරයේ ඇති බව තහවුරු කරන්න (තිරයේ D).'), B(`Press ${w} ${a} =.`, `${w} ${a} = ඔබන්න.`), `${w} ${a}° = ${f(rad(a)).toFixed(4)}`]);
  }),
  ...T(3, () => {
    const v = pick([0.25, 0.4, 0.6, 0.75, 0.8]), w = pick(['sin', 'cos']), th = deg(w === 'sin' ? Math.asin(v) : Math.acos(v));
    return mc(B(`${w} θ = ${v}. Find θ to two decimal places.`, `${w} θ = ${v}. θ දශමස්ථාන දෙකකට සොයන්න.`), N(th, 2) + '°', [N(90 - th, 2) + '°', N(th + 1, 2) + '°', N(v * 90, 2) + '°'], [B(`To find the angle from its ${w === 'sin' ? 'sine' : 'cosine'}, use the inverse key: SHIFT ${w} (${w}⁻¹).`, `${w === 'sin' ? 'සයිනයෙන්' : 'කෝසයිනයෙන්'} කෝණය සෙවීමට ප්‍රතිලෝම යතුර භාවිත කරන්න: SHIFT ${w} (${w}⁻¹).`), B(`Press SHIFT ${w} ${v} =.`, `SHIFT ${w} ${v} = ඔබන්න.`), `θ = ${N(th, 2)}°`]);
  }),
  mc(B('Before finding sin 30° on a calculator, check that it is in…', 'ගණක යන්ත්‍රයෙන් sin 30° සෙවීමට පෙර එය ඇත්තේ කුමන ප්‍රකාරයේ දැයි පරීක්ෂා කරන්න…'), B('degree mode (D)', 'අංශක ප්‍රකාරය (D)'), [B('radian mode (R)', 'රේඩියන් ප්‍රකාරය (R)'), B('statistics mode', 'සංඛ්‍යාන ප්‍රකාරය'), B('any mode', 'ඕනෑම ප්‍රකාරයක්')], [B('A calculator can measure angles in degrees or in radians.', 'ගණක යන්ත්‍රයකට කෝණ අංශකවලින් හෝ රේඩියන්වලින් මැනිය හැක.'), B('Our angles are in degrees, so it must be in degree mode (D); otherwise sin 30 is taken as 30 radians and the answer is wrong.', 'අපගේ කෝණ අංශකවලින් බැවින් එය අංශක ප්‍රකාරයේ (D) විය යුතු ය; නැතහොත් sin 30, රේඩියන් 30 ලෙස ගෙන වැරදි පිළිතුරක් ලැබේ.')])
];

/* ======================= Unit 19 ======================= */
const mstr = M => '(' + M.map(r => r.map(v => N(v, 0)).join(' ')).join('; ') + ')';
QB11['u19-1'] = () => [
  ...T(5, () => {
    const r = ri(1, 4), c = ri(1, 4);
    const M = T(r, () => T(c, () => ri(0, 9)));
    return mc(B(`What is the order of the matrix ${mstr(M)}?`, `${mstr(M)} න්‍යාසයේ ගණය කුමක් ද?`), `${r} × ${c}`, [`${c} × ${r}`, `${r * c}`, `${r + 1} × ${c}`].filter(x => x !== `${r} × ${c}`), [B('The order of a matrix is (number of rows) × (number of columns).', 'න්‍යාසයක ගණය = (පේළි ගණන) × (තීරු ගණන).'), B(`Rows are separated by ";": there are ${r} row${r > 1 ? 's' : ''}. Each row has ${c} element${c > 1 ? 's' : ''}, so there are ${c} column${c > 1 ? 's' : ''}.`, `පේළි ";" මගින් වෙන් කර ඇත: පේළි ${r} ක් ඇත. සෑම පේළියකම අවයව ${c} ක් ඇති බැවින් තීරු ${c} ක් ඇත.`), `${r} × ${c}`], { viz: 'matrix', p: { op: 'show', A: M, caps: ['', '', ''], orders: B(`order ${r} × ${c}`, `ගණය ${r} × ${c}`) } });
  }),
  ...T(3, () => {
    const M = T(2, () => T(3, () => ri(1, 9))), i = ri(1, 2), j = ri(1, 3);
    return mc(B(`For A = ${mstr(M)}, find the element in row ${i}, column ${j}.`, `A = ${mstr(M)} සඳහා ${i} වන පේළියේ ${j} වන තීරුවේ අවයවය සොයන්න.`), String(M[i - 1][j - 1]), [String(M[i % 2][j - 1]), String(M[i - 1][j % 3]), String(M[i - 1][j - 1] + 1)], [B(`Go down to row ${i}: (${M[i - 1].join(' ')}).`, `${i} වන පේළියට පහළට යන්න: (${M[i - 1].join(' ')}).`), B(`Go across to column ${j}: the element is ${M[i - 1][j - 1]}.`, `${j} වන තීරුවට හරහට යන්න: අවයවය ${M[i - 1][j - 1]} වේ.`)], { viz: 'matrix', p: { op: 'show', A: M, caps: ['', '', ''] } });
  }),
  mc(B('A matrix with the same number of rows and columns is a…', 'පේළි සහ තීරු ගණන සමාන න්‍යාසයක් යනු…'), B('square matrix', 'සමචතුරස්‍ර න්‍යාසයකි'), [B('row matrix', 'පේළි න්‍යාසයකි'), B('column matrix', 'තීර න්‍යාසයකි'), B('zero matrix', 'ශුන්‍ය න්‍යාසයකි')], [B('A square matrix has the same number of rows and columns, e.g. 2 × 2 or 3 × 3.', 'සමචතුරස්‍ර න්‍යාසයක පේළි සහ තීරු ගණන සමාන වේ; උදා. 2 × 2 හෝ 3 × 3.'), B('A row matrix has one row and a column matrix has one column.', 'පේළි න්‍යාසයකට එක් පේළියක් ද තීර න්‍යාසයකට එක් තීරුවක් ද ඇත.')])
];
QB11['u19-2'] = () => [
  ...T(6, () => {
    const A = T(2, () => T(2, () => ri(-5, 9))), Bm = T(2, () => T(2, () => ri(-5, 9))), sub = rng() < 0.4;
    const R = A.map((r, i) => r.map((v, j) => sub ? v - Bm[i][j] : v + Bm[i][j]));
    const W1 = A.map((r, i) => r.map((v, j) => sub ? Bm[i][j] - v : v - Bm[i][j]));
    return mc(B(`Find ${mstr(A)} ${sub ? '−' : '+'} ${mstr(Bm)}.`, `${mstr(A)} ${sub ? '−' : '+'} ${mstr(Bm)} සොයන්න.`), mstr(R), [mstr(W1), mstr(R.map(r => r.map(v => v + 1))), mstr([R[1], R[0]])], [B(`Both matrices have order 2 × 2, so they can be ${sub ? 'subtracted' : 'added'}.`, `න්‍යාස දෙකෙහිම ගණය 2 × 2 බැවින් ඒවා ${sub ? 'අඩු' : 'එකතු'} කළ හැක.`), B(`${sub ? 'Subtract' : 'Add'} the elements in the same positions:`, `එකම ස්ථානවල ඇති අවයව ${sub ? 'අඩු' : 'එකතු'} කරන්න:`), `${A[0][0]} ${sub ? '−' : '+'} ${Bm[0][0]} = ${R[0][0]},  ${A[0][1]} ${sub ? '−' : '+'} ${Bm[0][1]} = ${R[0][1]},  ${A[1][0]} ${sub ? '−' : '+'} ${Bm[1][0]} = ${R[1][0]},  ${A[1][1]} ${sub ? '−' : '+'} ${Bm[1][1]} = ${R[1][1]}`, `= ${mstr(R)}`], { viz: 'matrix', p: { op: sub ? 'sub' : 'add', A, B: Bm, caps: ['', '', ''] } });
  }),
  ...T(3, () => {
    const x = ri(1, 9), y = ri(1, 9), a = ri(1, 9), b = ri(1, 9);
    return mc(B(`(x ${a}) + (${b} y) = (${x + b} ${a + y}). Find x and y.`, `(x ${a}) + (${b} y) = (${x + b} ${a + y}). x සහ y සොයන්න.`), `x = ${x}, y = ${y}`, [`x = ${y}, y = ${x}`, `x = ${x + b}, y = ${a + y}`, `x = ${x + 1}, y = ${y - 1}`], [B('Add the matrices on the left: (x + ' + b + '  ' + a + ' + y).', 'වම් පස න්‍යාස එකතු කරන්න: (x + ' + b + '  ' + a + ' + y).', 'இடப்பக்கத் தாயங்களைக் கூட்டுக: (x + ' + b + '  ' + a + ' + y).'), B('Equal matrices have equal elements in the same positions.', 'සමාන න්‍යාසවල එකම ස්ථානවල අවයව සමාන වේ.'), `x + ${b} = ${x + b} ⇒ x = ${x};  ${a} + y = ${a + y} ⇒ y = ${y}`]);
  })
];
QB11['u19-3'] = () => [
  ...T(6, () => {
    const k = pick([2, 3, -2, 4, -1]), A = T(2, () => T(2, () => ri(-4, 6)));
    return mc(B(`Find ${k} × ${mstr(A)}.`, `${k} × ${mstr(A)} සොයන්න.`), mstr(A.map(r => r.map(v => k * v))), [mstr(A.map(r => r.map(v => k + v))), mstr(A.map((r, i) => r.map((v, j) => (i === 0 ? k * v : v)))), mstr(A.map(r => r.map(v => -k * v)))], [B(`Multiply every element by ${k}.`, `සෑම අවයවයක්ම ${k} න් ගුණ කරන්න.`), `${k} × ${A[0][0]} = ${k * A[0][0]},  ${k} × ${A[0][1]} = ${k * A[0][1]},  ${k} × ${A[1][0]} = ${k * A[1][0]},  ${k} × ${A[1][1]} = ${k * A[1][1]}`, `= ${mstr(A.map(r => r.map(v => k * v)))}`], { viz: 'matrix', p: { op: 'scal', k, A, caps: ['', '', ''] } });
  }),
  ...T(3, () => {
    const A = T(2, () => T(2, () => ri(0, 5))), Bm = T(2, () => T(2, () => ri(0, 5)));
    return mc(B(`A = ${mstr(A)}, B = ${mstr(Bm)}. Find 2A + B.`, `A = ${mstr(A)}, B = ${mstr(Bm)}. 2A + B සොයන්න.`), mstr(A.map((r, i) => r.map((v, j) => 2 * v + Bm[i][j]))), [mstr(A.map((r, i) => r.map((v, j) => 2 * (v + Bm[i][j])))), mstr(A.map((r, i) => r.map((v, j) => v + 2 * Bm[i][j]))), mstr(A.map((r, i) => r.map((v, j) => v + Bm[i][j])))], [B('First multiply every element of A by 2.', 'පළමුව A හි සෑම අවයවයක්ම 2 න් ගුණ කරන්න.'), `2A = ${mstr(A.map(r => r.map(v => 2 * v)))}`, B('Then add B element by element.', 'ඉන්පසු B, අවයවයෙන් අවයවයට එකතු කරන්න.'), `2A + B = ${mstr(A.map((r, i) => r.map((v, j) => 2 * v + Bm[i][j])))}`]);
  })
];
QB11['u19-4'] = () => [
  ...T(6, () => {
    const A = T(2, () => T(2, () => ri(-2, 5))), Bm = T(2, () => T(2, () => ri(-2, 5)));
    const P = A.map(r => Bm[0].map((_, j) => r[0] * Bm[0][j] + r[1] * Bm[1][j]));
    const Q = Bm.map(r => A[0].map((_, j) => r[0] * A[0][j] + r[1] * A[1][j]));
    const E = A.map((r, i) => r.map((v, j) => v * Bm[i][j]));
    return mc(B(`Find ${mstr(A)} × ${mstr(Bm)}.`, `${mstr(A)} × ${mstr(Bm)} සොයන්න.`), mstr(P), [mstr(Q), mstr(E), mstr(P.map(r => r.map(v => v + 1)))], [B('Each element of the answer = (row of the first matrix) × (column of the second): multiply in pairs and add.', 'පිළිතුරේ සෑම අවයවයක්ම = (පළමු න්‍යාසයේ පේළිය) × (දෙවැන්නේ තීරුව): යුගල වශයෙන් ගුණ කර එකතු කරන්න.'), `row 1 × col 1: ${A[0][0]}×${Bm[0][0]} + ${A[0][1]}×${Bm[1][0]} = ${P[0][0]};  row 1 × col 2: ${A[0][0]}×${Bm[0][1]} + ${A[0][1]}×${Bm[1][1]} = ${P[0][1]}`, `row 2 × col 1: ${A[1][0]}×${Bm[0][0]} + ${A[1][1]}×${Bm[1][0]} = ${P[1][0]};  row 2 × col 2: ${A[1][0]}×${Bm[0][1]} + ${A[1][1]}×${Bm[1][1]} = ${P[1][1]}`, `= ${mstr(P)}`], { viz: 'matrix', p: { op: 'mul', A, B: Bm, caps: ['', '', ''] } });
  }),
  ...T(2, () => {
    const a = ri(1, 5), b = ri(1, 5), c = ri(1, 5), d = ri(1, 5);
    return mc(B(`Find (${a} ${b}) × (${c}; ${d}).`, `(${a} ${b}) × (${c}; ${d}) සොයන්න.`), `(${a * c + b * d})`, [`(${a * c} ${b * d})`, `(${a + c} ${b + d})`, `(${a * d + b * c})`], [B('A 1 × 2 matrix times a 2 × 1 matrix gives a 1 × 1 matrix.', '1 × 2 න්‍යාසයක් 2 × 1 න්‍යාසයකින් ගුණ කළ විට 1 × 1 න්‍යාසයක් ලැබේ.'), B('Multiply the row by the column: first × first + second × second.', 'පේළිය තීරුවෙන් ගුණ කරන්න: පළමු × පළමු + දෙවැනි × දෙවැනි.'), `${a} × ${c} + ${b} × ${d} = ${a * c} + ${b * d} = ${a * c + b * d}`]);
  }),
  ...T(2, () => {
    const [m, n, p] = [ri(1, 3), ri(1, 4), ri(1, 3)];
    return mc(B(`A has order ${m} × ${n} and B has order ${n} × ${p}. What is the order of AB?`, `A හි ගණය ${m} × ${n} ද B හි ගණය ${n} × ${p} ද වේ. AB හි ගණය කුමක් ද?`), `${m} × ${p}`, [`${n} × ${n}`, `${p} × ${m}`, `${m} × ${n}`].filter(x => x !== `${m} × ${p}`), [B(`AB can be found because the columns of A (${n}) equal the rows of B (${n}).`, `A හි තීරු ගණන (${n}) B හි පේළි ගණනට (${n}) සමාන බැවින් AB සෙවිය හැක.`), B('The answer has the rows of A and the columns of B: (m × n)(n × p) = m × p.', 'පිළිතුරට A හි පේළි ද B හි තීරු ද ඇත: (m × n)(n × p) = m × p.'), `${m} × ${p}`]);
  })
];

/* ======================= Unit 20 ======================= */
QB11['u20-1'] = () => [
  ...T(6, () => {
    const x0 = ri(-3, 6), a = ri(2, 5), c = ri(1, a - 1), b = nz(-6, 6), d = (a - c) * x0 + b, op = pick(['>', '<', '≥', '≤']);
    const L_ = poly([a, b]), R_ = poly([c, d]), ac = a - c;
    return mc(B(`Solve ${L_} ${op} ${R_}.`, `${L_} ${op} ${R_} විසඳන්න.`), `x ${op} ${x0}`,
      [`x ${{ '>': '<', '<': '>', '≥': '≤', '≤': '≥' }[op]} ${x0}`, `x ${op} ${-x0}`, `x ${op} ${x0 + 1}`],
      [B(`Collect the x terms on the left: subtract ${c === 1 ? '' : c}x from both sides.`, `x පද වම් පසට ගන්න: දෙපැත්තෙන්ම ${c === 1 ? '' : c}x අඩු කරන්න.`), `${poly([ac, b])} ${op} ${d}`,
        B(`${b > 0 ? 'Subtract ' + b + ' from' : 'Add ' + (-b) + ' to'} both sides.`, `${b > 0 ? 'දෙපැත්තෙන්ම ' + b + ' අඩු' : 'දෙපැත්තටම ' + (-b) + ' එකතු'} කරන්න.`), `${poly([ac, 0])} ${op} ${d - b}`,
        ac === 1 ? '' : B(`Divide both sides by ${ac}. It is positive, so the sign stays the same.`, `දෙපැත්තම ${ac} න් බෙදන්න. එය ධන බැවින් ලකුණ වෙනස් නොවේ.`), `x ${op} ${x0}`],
      { viz: 'iline', p: { lines: [mn(`x ${op} ${x0}`)], ...(op === '>' || op === '≥' ? { lo: x0, loIn: op === '≥' } : { hi: x0, hiIn: op === '≤' }), min: x0 - 5, max: x0 + 5, caps: ['', '', ''] } });
  }),
  ...T(3, () => {
    const x0 = ri(-2, 5), a = ri(2, 4), b = ri(1, 9), op = pick(['>', '<']), rhs = b - a * x0;
    return mc(B(`Solve ${b} − ${a}x ${op} ${rhs}.`, `${b} − ${a}x ${op} ${rhs} විසඳන්න.`), `x ${op === '>' ? '<' : '>'} ${x0}`, [`x ${op} ${x0}`, `x ${op === '>' ? '<' : '>'} ${-x0}`, `x ${op} ${-x0}`], [B(`Subtract ${b} from both sides: −${a}x ${op} ${rhs - b}.`, `දෙපැත්තෙන්ම ${b} අඩු කරන්න: −${a}x ${op} ${rhs - b}.`), B(`Divide by −${a}. Dividing by a negative number reverses the inequality sign.`, `−${a} න් බෙදන්න. සෘණ සංඛ්‍යාවකින් බෙදීමේදී අසමානතා ලකුණ මාරු වේ.`), `x ${op === '>' ? '<' : '>'} ${x0}`]);
  }),
  (() => {
    const lo = ri(-2, 2), hi = lo + ri(2, 4), ints = []; for (let i = lo; i < hi; i++) ints.push(i);
    return mc(B(`List the integers that satisfy ${lo} ≤ x < ${hi}.`, `${lo} ≤ x < ${hi} තෘප්ත කරන නිඛිල ලියන්න.`), ints.join(', '), [[...ints, hi].join(', '), ints.slice(1).join(', ') || '∅', [...ints.slice(1), hi].join(', ')], [B(`≤ means ${lo} is included; < means ${hi} is not included.`, `≤ යනු ${lo} ඇතුළත් බවයි; < යනු ${hi} ඇතුළත් නොවන බවයි.`), B(`So the integers are ${ints.join(', ')}.`, `එබැවින් නිඛිල ${ints.join(', ')} වේ.`)], { viz: 'iline', p: { lines: [mn(`${lo} ≤ x < ${hi}`)], lo, hi, loIn: true, hiIn: false, min: lo - 3, max: hi + 3, ints, caps: ['', '', ''] } });
  })()
];
QB11['u20-2'] = () => [
  ...T(4, () => {
    const f = pick([50, 100, 150]), r = pick([40, 50, 60]), M = f + r * ri(5, 20) + ri(0, r - 1), k = Math.floor((M - f) / r);
    return mc(B(`A taxi charges ${RS(f)} plus ${RS(r)} per km. With ${RS(M)}, what is the greatest whole number of km you can travel?`, `කුලී රථයක් ${RS(f)} ක් සහ කිලෝමීටරයකට ${RS(r)} ක් අය කරයි. ${RS(M)} කින් යා හැකි උපරිම පූර්ණ කිලෝමීටර ගණන කීය ද?`), `${k} km`, [`${k + 1} km`, `${k - 1} km`, `${Math.round(M / r)} km`], [B('Let x be the number of km. Cost = fixed charge + charge per km × x, and it must not exceed the money.', 'කිලෝමීටර ගණන x ලෙස ගන්න. වියදම = ස්ථාවර ගාස්තුව + කිලෝමීටරයකට ගාස්තුව × x; එය ඇති මුදල ඉක්මවිය නොහැක.'), `${f} + ${r}x ≤ ${M}  ⇒  ${r}x ≤ ${M - f}  ⇒  x ≤ ${N((M - f) / r, 2)}`, B(`The greatest whole number is ${k}.`, `විශාලතම පූර්ණ සංඛ්‍යාව ${k} වේ.`)]);
  }),
  ...T(3, () => {
    const a = ri(2, 5), b = ri(1, 9), c = a * ri(3, 9) + b;
    return mc(B(`${a} times a number minus ${b} is at least ${c}. Find the smallest such integer.`, `සංඛ්‍යාවක් මෙන් ${a} ගුණයකින් ${b} ක් අඩු කළ විට අවම වශයෙන් ${c} වේ. එවැනි කුඩාම නිඛිලය සොයන්න.`), String(Math.ceil((c + b) / a)), [String(Math.ceil((c + b) / a) + 1), String(Math.ceil((c - b) / a)), String(Math.ceil((c + b) / a) - 1)], [B('Let the number be x. "At least" means ≥.', 'සංඛ්‍යාව x ලෙස ගන්න. "අවම වශයෙන්" යනු ≥ වේ.'), `${a}x − ${b} ≥ ${c}  ⇒  ${a}x ≥ ${c + b}  ⇒  x ≥ ${N((c + b) / a, 2)}`, B(`The smallest integer that is ${N((c + b) / a, 2)} or more is ${Math.ceil((c + b) / a)}.`, `${N((c + b) / a, 2)} හෝ ඊට වැඩි කුඩාම නිඛිලය ${Math.ceil((c + b) / a)} වේ.`)]);
  }),
  ...T(3, () => {
    const l = ri(5, 12), P = 2 * l + 2 * ri(2, 6);
    return mc(B(`A rectangle has length ${l} cm and perimeter less than ${P} cm. Which is true for its width w?`, `ඍජුකෝණාස්‍රයක දිග ${l} cm වන අතර පරිමිතිය ${P} cm ට අඩු ය. එහි පළල w සඳහා සත්‍ය වන්නේ කුමක් ද?`), `0 < w < ${P / 2 - l}`, [`w < ${P - l}`, `w > ${P / 2 - l}`, `w < ${P / 2}`], [B('Perimeter = 2(length + width).', 'පරිමිතිය = 2(දිග + පළල).'), `2(${l} + w) < ${P}  ⇒  ${l} + w < ${P / 2}  ⇒  w < ${P / 2 - l}`, B('A width must also be positive, so 0 < w < ' + (P / 2 - l) + '.', 'පළල ධන ද විය යුතු බැවින් 0 < w < ' + (P / 2 - l) + '.', 'அகலம் நேராகவும் இருக்க வேண்டும்; எனவே 0 < w < ' + (P / 2 - l) + '.')]);
  })
];

/* ======================= Unit 21 ======================= */
QB11['u21-1'] = () => [
  ...T(5, () => {
    const a = ri(50, 130);
    return mc(B(`ABCD is a cyclic quadrilateral with ∠A = ${a}°. Find ∠C.`, `ABCD වෘත්ත චතුරස්‍රයක් වන අතර ∠A = ${a}°. ∠C සොයන්න.`), (180 - a) + '°', [a + '°', (360 - a) + '°', (90 - a / 2) + '°'], [B('Opposite angles of a cyclic quadrilateral add up to 180° (they are supplementary).', 'වෘත්ත චතුරස්‍රයක සම්මුඛ කෝණවල එකතුව 180° වේ (ඒවා පරිපූරක ය).'), '∠A + ∠C = 180°', `∠C = 180° − ${a}° = ${180 - a}°`], DG.cyclic({ angles: { A: a + '°', C: '?' } }));
  }),
  ...T(4, () => {
    const x = 5 * ri(6, 20), k = ri(10, 40), m = pick([2, 3]); const tot = m * x + x + k; if (tot !== 180) {
      const xx = (180 - k) / (m + 1); if (xx % 1) return null;
      return mc(B(`In a cyclic quadrilateral, ∠B = ${m}x and ∠D = x + ${k}°. Find x.`, `වෘත්ත චතුරස්‍රයක ∠B = ${m}x සහ ∠D = x + ${k}°. x සොයන්න.`), xx + '°', [xx + 10 + '°', (180 + k) / (m + 1) + '°', (180 - k) / m + '°'], [B('∠B and ∠D are opposite angles of a cyclic quadrilateral, so they add up to 180°.', '∠B සහ ∠D වෘත්ත චතුරස්‍රයක සම්මුඛ කෝණ බැවින් ඒවායේ එකතුව 180° වේ.'), `${m}x + x + ${k} = 180  ⇒  ${m + 1}x = ${180 - k}`, `x = ${180 - k} ÷ ${m + 1} = ${xx}°`], DG.cyclic({ angles: { B: m + 'x', D: 'x + ' + k + '°' } }));
    }
    return null;
  }).filter(Boolean),
  mc(B('A parallelogram that is cyclic must be a…', 'වෘත්ත චතුරස්‍රයක් වන සමාන්තරාස්‍රයක් අනිවාර්යයෙන්ම…'), B('rectangle', 'ඍජුකෝණාස්‍රයකි'), [B('rhombus', 'රොම්බසයකි'), B('trapezium', 'ත්‍රපීසියමකි'), B('kite', 'සරුංගල හැඩයකි')], [B('In a parallelogram, opposite angles are equal.', 'සමාන්තරාස්‍රයක සම්මුඛ කෝණ සමාන වේ.'), B('In a cyclic quadrilateral, opposite angles add up to 180°.', 'වෘත්ත චතුරස්‍රයක සම්මුඛ කෝණවල එකතුව 180° වේ.'), B('Equal angles that add to 180° are each 90°, so it is a rectangle.', 'එකතුව 180° වන සමාන කෝණ එක එකක් 90° වේ; එබැවින් එය ඍජුකෝණාස්‍රයකි.')])
];
QB11['u21-2'] = () => [
  ...T(6, () => {
    const a = ri(60, 120), b = ri(60, 120), cyc = rng() < 0.55, c = cyc ? 180 - a : 180 - a + pick([10, -10, 20]), d = 360 - a - b - c;
    return mc(B(`A quadrilateral has angles ${a}°, ${b}°, ${c}°, ${d}° in order. Is it cyclic?`, `චතුරස්‍රයක කෝණ පිළිවෙළින් ${a}°, ${b}°, ${c}°, ${d}° වේ. එය වෘත්ත චතුරස්‍රයක් ද?`), cyc ? YES() : NO(), [cyc ? NO() : YES(), B('Only if it is a square', 'සමචතුරස්‍රයක් නම් පමණි'), B('Cannot tell', 'කිව නොහැක')], [B('A quadrilateral is cyclic if a pair of opposite angles add up to 180°.', 'සම්මුඛ කෝණ යුගලයක එකතුව 180° නම් චතුරස්‍රය වෘත්ත චතුරස්‍රයකි.'), B(`Opposite angles: ${a}° + ${c}° = ${a + c}°.`, `සම්මුඛ කෝණ: ${a}° + ${c}° = ${a + c}°.`), cyc ? B('This is 180°, so it is cyclic.', 'මෙය 180° බැවින් එය වෘත්ත චතුරස්‍රයකි.') : B('This is not 180°, so it is not cyclic.', 'මෙය 180° නොවන බැවින් එය වෘත්ත චතුරස්‍රයක් නොවේ.')]);
  }),
  mc(B('Which quadrilateral is always cyclic?', 'සැමවිටම වෘත්ත චතුරස්‍රයක් වන්නේ කුමක් ද?'), B('rectangle', 'ඍජුකෝණාස්‍රය'), [B('rhombus', 'රොම්බසය'), B('parallelogram', 'සමාන්තරාස්‍රය'), B('kite', 'සරුංගල හැඩය')], [B('Every angle of a rectangle is 90°.', 'ඍජුකෝණාස්‍රයක සෑම කෝණයක්ම 90° වේ.'), B('So each pair of opposite angles adds to 90° + 90° = 180°, and a rectangle is always cyclic.', 'එබැවින් සෑම සම්මුඛ කෝණ යුගලයකම එකතුව 90° + 90° = 180° වන අතර ඍජුකෝණාස්‍රයක් සැමවිටම වෘත්ත චතුරස්‍රයකි.')]),
  mc(B('If a pair of opposite angles of a quadrilateral add up to 180°, the quadrilateral is…', 'චතුරස්‍රයක සම්මුඛ කෝණ යුගලයක එකතුව 180° නම් එම චතුරස්‍රය…'), B('cyclic', 'වෘත්ත චතුරස්‍රයකි'), [B('a parallelogram', 'සමාන්තරාස්‍රයකි'), B('a square', 'සමචතුරස්‍රයකි'), B('a trapezium', 'ත්‍රපීසියමකි')], [B('Theorem: opposite angles of a cyclic quadrilateral are supplementary.', 'ප්‍රමේයය: වෘත්ත චතුරස්‍රයක සම්මුඛ කෝණ පරිපූරක වේ.'), B('Converse: if a pair of opposite angles are supplementary, the four vertices lie on a circle, so the quadrilateral is cyclic.', 'විලෝමය: සම්මුඛ කෝණ යුගලයක් පරිපූරක නම් ශීර්ෂ හතර වෘත්තයක් මත පිහිටයි; එබැවින් චතුරස්‍රය වෘත්ත චතුරස්‍රයකි.')])
];
QB11['u21-3'] = () => [
  ...T(5, () => {
    const a = ri(50, 130);
    return mc(B(`BC of cyclic quadrilateral ABCD is produced to E. ∠DCE = ${a}°. Find ∠BAD.`, `ABCD වෘත්ත චතුරස්‍රයේ BC, E දක්වා දික් කර ඇත. ∠DCE = ${a}°. ∠BAD සොයන්න.`), a + '°', [(180 - a) + '°', (90 - a / 2) + '°', 2 * a + '°'], [B('∠BCD + ∠DCE = 180° (angles on a straight line).', '∠BCD + ∠DCE = 180° (සරල රේඛාවක් මත කෝණ).'), B('∠BCD + ∠BAD = 180° (opposite angles of a cyclic quadrilateral).', '∠BCD + ∠BAD = 180° (වෘත්ත චතුරස්‍රයක සම්මුඛ කෝණ).'), B(`So ∠BAD = ∠DCE = ${a}°: the exterior angle equals the interior opposite angle.`, `එබැවින් ∠BAD = ∠DCE = ${a}°: බාහිර කෝණය අභ්‍යන්තර සම්මුඛ කෝණයට සමාන වේ.`)], DG.cyclic({ angles: { A: '?' }, ext: a + '°' }));
  }),
  ...T(4, () => {
    const a = ri(50, 130);
    return mc(B(`In cyclic quadrilateral ABCD, ∠BAD = ${a}°. BC is produced to E. Find ∠BCD.`, `ABCD වෘත්ත චතුරස්‍රයේ ∠BAD = ${a}°. BC, E දක්වා දික් කර ඇත. ∠BCD සොයන්න.`), (180 - a) + '°', [a + '°', (360 - a) + '°', (90 + a / 2) + '°'], [B('∠BAD and ∠BCD are opposite angles of the cyclic quadrilateral.', '∠BAD සහ ∠BCD වෘත්ත චතුරස්‍රයේ සම්මුඛ කෝණ වේ.'), '∠BCD = 180° − ∠BAD', `= 180° − ${a}° = ${180 - a}°`], DG.cyclic({ angles: { A: a + '°', C: '?' }, ext: '' }));
  })
];

/* ======================= Unit 22 ======================= */
QB11['u22-1'] = () => [
  ...T(5, () => {
    const [r, t, d] = pick([[5, 12, 13], [7, 24, 25], [8, 15, 17], [6, 8, 10], [9, 12, 15]]);
    return mc(B(`A circle has radius ${r} cm. A tangent is drawn from a point P that is ${d} cm from the centre. Find the length of the tangent.`, `වෘත්තයක අරය ${r} cm. කේන්ද්‍රයේ සිට ${d} cm දුරින් ඇති P ලක්ෂ්‍යයක සිට ස්පර්ශකයක් අඳී. ස්පර්ශකයේ දිග සොයන්න.`), U(t, 'cm'), [U(d - r, 'cm'), U(d + r, 'cm'), U(Math.sqrt(d * d + r * r), 'cm')], [B('The tangent is perpendicular to the radius at the point of contact, so OA, AP and OP form a right-angled triangle.', 'ස්පර්ශකය ස්පර්ශ ලක්ෂ්‍යයේදී අරයට ලම්බ බැවින් OA, AP සහ OP ඍජුකෝණික ත්‍රිකෝණයක් සාදයි.'), B('OP is the hypotenuse: AP² = OP² − OA².', 'OP කර්ණයයි: AP² = OP² − OA².'), `AP² = ${d}² − ${r}² = ${d * d} − ${r * r} = ${t * t}`, `AP = ${t} cm`], DG.tangents({ r: r + ' cm', d: d + ' cm', t: '?', two: false }));
  }),
  ...T(4, () => {
    const a = ri(20, 70);
    return mc(B(`PA is a tangent at A and O is the centre. ∠OPA = ${a}°. Find ∠AOP.`, `PA යනු A හිදී ස්පර්ශකයක් වන අතර O කේන්ද්‍රයයි. ∠OPA = ${a}°. ∠AOP සොයන්න.`), (90 - a) + '°', [a + '°', (180 - a) + '°', (90 + a) + '°'], [B('The radius OA is perpendicular to the tangent, so ∠OAP = 90°.', 'OA අරය ස්පර්ශකයට ලම්බ බැවින් ∠OAP = 90°.'), B('Angles in △OAP add to 180°.', '△OAP හි කෝණවල එකතුව 180° වේ.'), `∠AOP = 180° − 90° − ${a}° = ${90 - a}°`], DG.tangents({ angP: a + '°', two: false }));
  }),
  mc(B('The tangent to a circle at a point is…', 'ලක්ෂ්‍යයකදී වෘත්තයකට ස්පර්ශකය…'), B('perpendicular to the radius there', 'එම ලක්ෂ්‍යයේ අරයට ලම්බ වේ'), [B('parallel to the radius', 'අරයට සමාන්තර වේ'), B('equal to the radius', 'අරයට සමාන වේ'), B('through the centre', 'කේන්ද්‍රය හරහා යයි')], [B('The tangent at a point on a circle is perpendicular to the radius drawn to that point.', 'වෘත්තයක් මත ලක්ෂ්‍යයකදී ඇඳි ස්පර්ශකය එම ලක්ෂ්‍යයට ඇඳි අරයට ලම්බ වේ.')], DG.tangents({ two: false }))
];
QB11['u22-2'] = () => [
  ...T(3, () => {
    const t = ri(4, 20);
    return mc(B(`PA and PB are tangents from P. PA = ${t} cm. Find PB.`, `PA සහ PB, P සිට ඇඳි ස්පර්ශක වේ. PA = ${t} cm. PB සොයන්න.`), U(t, 'cm'), [U(2 * t, 'cm'), U(t / 2, 'cm'), B('cannot be found', 'සෙවිය නොහැක')], [B('The two tangents drawn from an external point to a circle are equal in length.', 'බාහිර ලක්ෂ්‍යයක සිට වෘත්තයකට ඇඳි ස්පර්ශක දෙක දිගින් සමාන වේ.'), `PB = PA = ${t} cm`], DG.tangents({ t: t + ' cm' }));
  }),
  ...T(4, () => {
    const a = 2 * ri(15, 50);
    return mc(B(`PA and PB are tangents and ∠APB = ${a}°. Find ∠AOB, where O is the centre.`, `PA සහ PB ස්පර්ශක වන අතර ∠APB = ${a}°. O කේන්ද්‍රය නම් ∠AOB සොයන්න.`), (180 - a) + '°', [a + '°', 2 * a + '°', (90 - a / 2) + '°'], [B('∠OAP = ∠OBP = 90° (tangent ⊥ radius).', '∠OAP = ∠OBP = 90° (ස්පර්ශකය ⊥ අරය).'), B('The angles of quadrilateral OAPB add up to 360°.', 'OAPB චතුරස්‍රයේ කෝණවල එකතුව 360° වේ.'), `∠AOB = 360° − 90° − 90° − ${a}° = ${180 - a}°`], DG.tangents({ angAPB: a + '°', angO: '?' }));
  }),
  ...T(3, () => {
    const a = 2 * ri(15, 50);
    return mc(B(`PA and PB are tangents and ∠APB = ${a}°. Find ∠APO.`, `PA සහ PB ස්පර්ශක වන අතර ∠APB = ${a}°. ∠APO සොයන්න.`), a / 2 + '°', [a + '°', (90 - a / 2) + '°', (180 - a) + '°'], [B('△OAP ≡ △OBP (RHS: OA = OB, OP common, right angles at A and B).', '△OAP ≡ △OBP (කර්ණ.පා.: OA = OB, OP පොදු, A සහ B හි ඍජුකෝණ).'), B('So OP bisects ∠APB.', 'එබැවින් OP, ∠APB සමච්ඡේදනය කරයි.'), `∠APO = ${a}° ÷ 2 = ${a / 2}°`], DG.tangents({ angAPB: a + '°' }));
  })
];
QB11['u22-3'] = () => [
  ...T(5, () => {
    const a = ri(30, 80);
    return mc(B(`TA is a tangent at A and AB is a chord. ∠TAB = ${a}°. C is a point on the circle in the alternate segment. Find ∠ACB.`, `TA යනු A හිදී ස්පර්ශකයක් වන අතර AB ජ්‍යායකි. ∠TAB = ${a}°. C යනු ඒකාන්තර වෘත්ත ඛණ්ඩයේ වෘත්තය මත ලක්ෂ්‍යයකි. ∠ACB සොයන්න.`), a + '°', [(180 - a) + '°', (90 - a) + '°', 2 * a + '°'], [B('Alternate segment theorem: the angle between a tangent and a chord equals the angle in the alternate segment.', 'ඒකාන්තර වෘත්ත ඛණ්ඩ ප්‍රමේයය: ස්පර්ශකයක් සහ ජ්‍යායක් අතර කෝණය ඒකාන්තර වෘත්ත ඛණ්ඩයේ කෝණයට සමාන වේ.'), `∠ACB = ∠TAB = ${a}°`], DG.altseg({ angT: a + '°', angC: '?' }));
  }),
  ...T(4, () => {
    const x = ri(40, 75), y = ri(40, 75);
    return mc(B(`The tangent at A makes ${x}° with chord AB and ${y}° with chord AC on the other side. Find ∠BAC.`, `A හිදී ස්පර්ශකය AB ජ්‍යාය සමඟ ${x}° ද අනෙක් පැත්තේ AC ජ්‍යාය සමඟ ${y}° ද සාදයි. ∠BAC සොයන්න.`), (180 - x - y) + '°', [(x + y) + '°', Math.abs(x - y) + '°', (90 - x) + '°'], [B('The tangent is a straight line through A, so the three angles at A on one side of it add to 180°.', 'ස්පර්ශකය A හරහා යන සරල රේඛාවක් බැවින් A හි එක් පැත්තක ඇති කෝණ තුනේ එකතුව 180° වේ.'), `∠BAC = 180° − ${x}° − ${y}° = ${180 - x - y}°`]);
  })
];

/* ======================= Unit 23 ======================= */
QB11['u23-1'] = () => [
  mc(B('The locus of points equidistant from two fixed points A and B is…', 'A සහ B අචල ලක්ෂ්‍ය දෙකට සම දුරින් ඇති ලක්ෂ්‍යවල පථය…'), B('the perpendicular bisector of AB', 'AB හි ලම්බ සමච්ඡේදකයයි'), [B('a circle with centre A', 'A කේන්ද්‍රය වූ වෘත්තයකි'), B('the line AB', 'AB රේඛාවයි'), B('an angle bisector', 'කෝණ සමච්ඡේදකයකි')], [B('Any point P on the perpendicular bisector of AB makes two congruent triangles, so PA = PB.', 'AB හි ලම්බ සමච්ඡේදකය මත ඕනෑම P ලක්ෂ්‍යයක් අංගසම ත්‍රිකෝණ දෙකක් සාදන බැවින් PA = PB.'), B('So the locus of points equidistant from A and B is the perpendicular bisector of AB.', 'එබැවින් A සහ B ට සම දුරින් ඇති ලක්ෂ්‍යවල පථය AB හි ලම්බ සමච්ඡේදකයයි.')], DG.F({ A: [140, 280], B: [500, 280], M: [320, 280], P: [320, 90] }, [['seg', 'AB'], ['line', [[320, 60], [320, 360]], { stroke: C.teal, dash: '7 5', ext: 0 }], ['seg', 'PA', { stroke: C.coral }], ['seg', 'PB', { stroke: C.coral }], ['tick', 'PA', 2], ['tick', 'PB', 2], ['tick', 'AM', 1], ['tick', 'MB', 1], ['rt', 'AMP'], ['dot', 'ABP'], ['lab', 'ABP']], [320, 220])),
  mc(B('The locus of points equidistant from the two arms of an angle is…', 'කෝණයක බාහු දෙකට සම දුරින් ඇති ලක්ෂ්‍යවල පථය…'), B('the angle bisector', 'කෝණ සමච්ඡේදකයයි'), [B('a perpendicular bisector', 'ලම්බ සමච්ඡේදකයකි'), B('a circle', 'වෘත්තයකි'), B('a parallel line', 'සමාන්තර රේඛාවකි')], [B('Any point on the bisector of an angle is the same perpendicular distance from both arms.', 'කෝණයක සමච්ඡේදකය මත ඕනෑම ලක්ෂ්‍යයක් බාහු දෙකටම එකම ලම්බ දුරින් ඇත.'), B('So the locus is the angle bisector.', 'එබැවින් පථය කෝණ සමච්ඡේදකයයි.')]),
  mc(B('To construct 30° you can…', '30° නිර්මාණය කිරීමට ඔබට…'), B('construct 60° and bisect it', '60° නිර්මාණය කර සමච්ඡේදනය කළ හැක'), [B('bisect 90° twice', '90° දෙවරක් සමච්ඡේදනය කළ හැක'), B('bisect 45°', '45° සමච්ඡේදනය කළ හැක'), B('double 60°', '60° දෙගුණ කළ හැක')], [B('60° is easy to construct (the angle of an equilateral triangle).', '60° පහසුවෙන් නිර්මාණය කළ හැක (සමපාද ත්‍රිකෝණයක කෝණය).'), B('Bisecting 60° gives 30°.', '60° සමච්ඡේදනය කිරීමෙන් 30° ලැබේ.')]),
  mc(B('To construct 45° you can…', '45° නිර්මාණය කිරීමට ඔබට…'), B('construct 90° and bisect it', '90° නිර්මාණය කර සමච්ඡේදනය කළ හැක'), [B('bisect 60°', '60° සමච්ඡේදනය කළ හැක'), B('bisect 30°', '30° සමච්ඡේදනය කළ හැක'), B('add 30° and 30°', '30° සහ 30° එකතු කළ හැක')], [B('Construct a perpendicular to get 90°.', '90° ලබා ගැනීමට ලම්බයක් නිර්මාණය කරන්න.'), B('Bisecting 90° gives 45°.', '90° සමච්ඡේදනය කිරීමෙන් 45° ලැබේ.')]),
  mc(B('Constructing a perpendicular bisector of AB, the compass radius must be…', 'AB හි ලම්බ සමච්ඡේදකය නිර්මාණයේදී කවකටුවේ අරය විය යුත්තේ…'), B('more than half of AB', 'AB න් අඩකට වඩා වැඩි'), [B('less than half of AB', 'AB න් අඩකට වඩා අඩු'), B('exactly AB', 'හරියටම AB'), B('any size', 'ඕනෑම ප්‍රමාණයක්')], [B('Arcs drawn from A and B must meet above and below AB.', 'A සහ B සිට ඇඳි චාප AB ට ඉහළින් හා පහළින් හමු විය යුතු ය.'), B('If the radius were half of AB or less, the arcs would not cross, so it must be more than half of AB.', 'අරය AB න් අඩක් හෝ ඊට අඩු නම් චාප එකිනෙක නොකැපේ; එබැවින් එය AB න් අඩකට වඩා වැඩි විය යුතු ය.')]),
  mc(B('The instruments used in these constructions are…', 'මෙම නිර්මාණවලදී භාවිත කරන උපකරණ…'), B('a straight edge and compasses', 'සරල දාරය සහ කවකටුව'), [B('a protractor only', 'කෝණමානය පමණි'), B('a set square only', 'විහිත චතුරස්‍රය පමණි'), B('a calculator', 'ගණක යන්ත්‍රය')], [B('Geometric constructions use only a straight edge (ruler) and a pair of compasses; angles are not measured with a protractor.', 'ජ්‍යාමිතික නිර්මාණවලදී සරල දාරය (කෝදුව) සහ කවකටුව පමණක් භාවිත කෙරේ; කෝණ කෝණමානයෙන් මනිනු නොලැබේ.')]),
  mc(B('To construct 60° you…', '60° නිර්මාණය කිරීමට ඔබ…'), B('draw an arc and step the same radius along it', 'චාපයක් ඇඳ එම අරයම එය දිගේ මනියි'), [B('bisect 90°', '90° සමච්ඡේදනය කරයි'), B('bisect a straight line', 'සරල රේඛාවක් සමච්ඡේදනය කරයි'), B('draw a perpendicular', 'ලම්බයක් අඳියි')], [B('With the compass point at the vertex, draw an arc cutting the arm.', 'කවකටුවේ තුඩ ශීර්ෂයේ තබා බාහුව කපන චාපයක් අඳින්න.'), B('Keeping the same radius, move the point to where the arc cuts the arm and mark the arc again.', 'එම අරයම තබා ගෙන චාපය බාහුව කපන තැනට තුඩ ගෙන ගොස් චාපය නැවත ලකුණු කරන්න.'), B('The three points make an equilateral triangle, so the angle is 60°.', 'ලක්ෂ්‍ය තුනෙන් සමපාද ත්‍රිකෝණයක් සෑදෙන බැවින් කෝණය 60° වේ.')]),
  mc(B('The locus of points 3 cm from a fixed point O is…', 'O අචල ලක්ෂ්‍යයක සිට 3 cm දුරින් ඇති ලක්ෂ්‍යවල පථය…'), B('a circle with centre O and radius 3 cm', 'O කේන්ද්‍රය සහ අරය 3 cm වූ වෘත්තයකි'), [B('a line 3 cm long', '3 cm දිග රේඛාවකි'), B('two parallel lines', 'සමාන්තර රේඛා දෙකකි'), B('a square', 'සමචතුරස්‍රයකි')], [B('All points at a fixed distance from a fixed point lie on a circle.', 'අචල ලක්ෂ්‍යයක සිට නියත දුරින් ඇති සියලු ලක්ෂ්‍ය වෘත්තයක් මත පිහිටයි.'), B('The centre is O and the radius is 3 cm.', 'කේන්ද්‍රය O වන අතර අරය 3 cm වේ.')]),
  mc(B('The locus of points 2 cm from a straight line is…', 'සරල රේඛාවක සිට 2 cm දුරින් ඇති ලක්ෂ්‍යවල පථය…'), B('two lines parallel to it, 2 cm away', 'ඊට 2 cm දුරින් වූ සමාන්තර රේඛා දෙකකි'), [B('a circle', 'වෘත්තයකි'), B('one perpendicular line', 'එක් ලම්බ රේඛාවකි'), B('a single point', 'තනි ලක්ෂ්‍යයකි')], [B('Points 2 cm from a straight line can be on either side of it.', 'සරල රේඛාවක සිට 2 cm දුරින් ඇති ලක්ෂ්‍ය එහි ඕනෑම පැත්තක තිබිය හැක.'), B('So the locus is two lines parallel to it, one on each side, 2 cm away.', 'එබැවින් පථය එයට 2 cm දුරින්, දෙපැත්තේ එක බැගින් වූ සමාන්තර රේඛා දෙකකි.')]),
  mc(B('A line through P parallel to l is constructed by copying…', 'P හරහා l ට සමාන්තර රේඛාවක් නිර්මාණය කරන්නේ පිටපත් කිරීමෙන්…'), B('the angle a transversal makes with l', 'තීර්යක් රේඛාවක් l සමඟ සාදන කෝණය'), [B('the length of l', 'l හි දිග'), B('a right angle', 'ඍජුකෝණයක්'), B('the distance to l', 'l ට ඇති දුර')], [B('Draw a line through P that cuts l (a transversal).', 'l කපන P හරහා රේඛාවක් (තීර්යක් රේඛාවක්) අඳින්න.'), B('Copy the angle it makes with l at P, in the corresponding position.', 'එය l සමඟ සාදන කෝණය P හිදී අනුරූප ස්ථානයේ පිටපත් කරන්න.'), B('Equal corresponding angles give parallel lines.', 'සමාන අනුරූප කෝණවලින් සමාන්තර රේඛා ලැබේ.')])
];
QB11['u23-2'] = () => [
  mc(B('The centre of the circumcircle is where these meet:', 'පරිවෘත්තයේ කේන්ද්‍රය මේවා හමු වන ලක්ෂ්‍යයයි:'), B('perpendicular bisectors of the sides', 'පාදවල ලම්බ සමච්ඡේදක'), [B('angle bisectors', 'කෝණ සමච්ඡේදක'), B('medians', 'මධ්‍යස්ථ'), B('altitudes', 'උච්ච රේඛා')], [B('The circumcentre must be the same distance from A, B and C.', 'පරිවෘත්ත කේන්ද්‍රය A, B සහ C ට සමාන දුරින් විය යුතු ය.'), B('Points equidistant from two vertices lie on the perpendicular bisector of that side, so the centre is where the perpendicular bisectors meet.', 'ශීර්ෂ දෙකකට සම දුරින් ඇති ලක්ෂ්‍ය එම පාදයේ ලම්බ සමච්ඡේදකය මත පිහිටන බැවින් කේන්ද්‍රය ලම්බ සමච්ඡේදක හමු වන ලක්ෂ්‍යයයි.')], { viz: 'cons11', p: { mode: 'circum' } }),
  mc(B('The centre of the incircle is where these meet:', 'අන්තර්වෘත්තයේ කේන්ද්‍රය මේවා හමු වන ලක්ෂ්‍යයයි:'), B('angle bisectors', 'කෝණ සමච්ඡේදක'), [B('perpendicular bisectors of the sides', 'පාදවල ලම්බ සමච්ඡේදක'), B('medians', 'මධ්‍යස්ථ'), B('altitudes', 'උච්ච රේඛා')], [B('The incentre must be the same distance from all three sides.', 'අන්තර්වෘත්ත කේන්ද්‍රය පාද තුනටම සමාන දුරින් විය යුතු ය.'), B('Points equidistant from two sides lie on the bisector of the angle between them, so the centre is where the angle bisectors meet.', 'පාද දෙකකට සම දුරින් ඇති ලක්ෂ්‍ය ඒවා අතර කෝණයේ සමච්ඡේදකය මත පිහිටන බැවින් කේන්ද්‍රය කෝණ සමච්ඡේදක හමු වන ලක්ෂ්‍යයයි.')], { viz: 'cons11', p: { mode: 'incircle' } }),
  mc(B('The circumcircle passes through…', 'පරිවෘත්තය ගමන් කරන්නේ…'), B('all three vertices', 'ශීර්ෂ තුනම හරහා'), [B('the mid-points of the sides', 'පාදවල මධ්‍ය ලක්ෂ්‍ය හරහා'), B('the incentre', 'අන්තර්වෘත්ත කේන්ද්‍රය හරහා'), B('one vertex only', 'එක් ශීර්ෂයක් පමණක් හරහා')], [B('The circumcircle is the circle drawn around the triangle: its centre is equidistant from the vertices, so it passes through all three vertices.', 'පරිවෘත්තය ත්‍රිකෝණය වටා ඇඳි වෘත්තයයි: එහි කේන්ද්‍රය ශීර්ෂවලට සම දුරින් ඇති බැවින් එය ශීර්ෂ තුනම හරහා යයි.')], { viz: 'cons11', p: { mode: 'circum' } }),
  mc(B('The incircle…', 'අන්තර්වෘත්තය…'), B('touches all three sides', 'පාද තුනම ස්පර්ශ කරයි'), [B('passes through the vertices', 'ශීර්ෂ හරහා යයි'), B('lies outside the triangle', 'ත්‍රිකෝණයෙන් පිටත ඇත'), B('touches one side only', 'එක් පාදයක් පමණක් ස්පර්ශ කරයි')], [B('The incircle is drawn inside the triangle: its centre is equidistant from the sides, so it touches all three sides.', 'අන්තර්වෘත්තය ත්‍රිකෝණය තුළ අඳිනු ලැබේ: එහි කේන්ද්‍රය පාදවලට සම දුරින් ඇති බැවින් එය පාද තුනම ස්පර්ශ කරයි.')], { viz: 'cons11', p: { mode: 'incircle' } }),
  mc(B('For a right-angled triangle, the circumcentre lies…', 'ඍජුකෝණික ත්‍රිකෝණයක පරිවෘත්ත කේන්ද්‍රය පිහිටන්නේ…'), B('at the mid-point of the hypotenuse', 'කර්ණයේ මධ්‍ය ලක්ෂ්‍යයේ'), [B('at the right-angled vertex', 'ඍජුකෝණික ශීර්ෂයේ'), B('outside the triangle', 'ත්‍රිකෝණයෙන් පිටත'), B('at the incentre', 'අන්තර්වෘත්ත කේන්ද්‍රයේ')], [B('The angle in a semicircle is 90°, so a right angle at C means AB (the hypotenuse) is a diameter.', 'අර්ධ වෘත්තයේ කෝණය 90° බැවින් C හි ඍජුකෝණයක් යනු AB (කර්ණය) විෂ්කම්භයක් බවයි.'), B('The centre of a circle is the mid-point of a diameter, so the circumcentre is the mid-point of the hypotenuse.', 'වෘත්තයක කේන්ද්‍රය විෂ්කම්භයක මධ්‍ය ලක්ෂ්‍යය බැවින් පරිවෘත්ත කේන්ද්‍රය කර්ණයේ මධ්‍ය ලක්ෂ්‍යයයි.')]),
  mc(B('The radius of the incircle is found by drawing…', 'අන්තර්වෘත්තයේ අරය සොයන්නේ ඇඳීමෙනි…'), B('a perpendicular from the incentre to a side', 'අන්තර්වෘත්ත කේන්ද්‍රයේ සිට පාදයකට ලම්බයක්'), [B('a line to a vertex', 'ශීර්ෂයකට රේඛාවක්'), B('a median', 'මධ්‍යස්ථයක්'), B('a tangent', 'ස්පර්ශකයක්')], [B('The incircle touches each side at one point, where the radius is perpendicular to the side.', 'අන්තර්වෘත්තය සෑම පාදයක්ම එක් ලක්ෂ්‍යයකදී ස්පර්ශ කරයි; එහිදී අරය පාදයට ලම්බ වේ.'), B('So draw a perpendicular from the incentre to a side; its length is the radius.', 'එබැවින් අන්තර්වෘත්ත කේන්ද්‍රයේ සිට පාදයකට ලම්බයක් අඳින්න; එහි දිග අරයයි.')], { viz: 'cons11', p: { mode: 'incircle' } }),
  ...T(4, () => {
    const [a, b, c] = pick([[6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15]]);
    return mc(B(`A right-angled triangle has hypotenuse ${c} cm. Find the radius of its circumcircle.`, `ඍජුකෝණික ත්‍රිකෝණයක කර්ණය ${c} cm. එහි පරිවෘත්තයේ අරය සොයන්න.`), U(c / 2, 'cm'), [U(c, 'cm'), U((a + b) / 2, 'cm'), U(c / 3, 'cm')], [B('In a right-angled triangle the hypotenuse is a diameter of the circumcircle (angle in a semicircle).', 'ඍජුකෝණික ත්‍රිකෝණයක කර්ණය පරිවෘත්තයේ විෂ්කම්භයකි (අර්ධ වෘත්තයේ කෝණය).'), `radius = ${c} ÷ 2 = ${c / 2} cm`], DG.F({ A: [150, 280], B: [490, 280], C: [230, 128], O: [320, 280] }, [['circ', 'O', 170, { stroke: C.teal }], ['poly', 'ABC'], ['rt', 'ACB'], ['dot', 'O'], ['txt', 400, 305, c + ' cm', { fill: C.blue, math: true }], ['lab', 'ABC'], ['lab', 'O', 'O', { at: [0, 24] }]], [320, 220]));
  })
];
QB11['u23-3'] = () => [
  mc(B('To construct the tangent at a point A on a circle, you construct…', 'වෘත්තයක් මත A ලක්ෂ්‍යයකදී ස්පර්ශකය නිර්මාණය කිරීමට ඔබ නිර්මාණය කරන්නේ…'), B('the perpendicular to OA at A', 'A හිදී OA ට ලම්බය'), [B('the bisector of OA', 'OA හි සමච්ඡේදකය'), B('a line parallel to OA', 'OA ට සමාන්තර රේඛාවක්'), B('a chord through A', 'A හරහා ජ්‍යායක්')], [B('The tangent at A is perpendicular to the radius OA.', 'A හිදී ස්පර්ශකය OA අරයට ලම්බ වේ.'), B('So construct the perpendicular to OA at A (extend OA beyond A first).', 'එබැවින් A හිදී OA ට ලම්බය නිර්මාණය කරන්න (පළමුව OA, A ට ඔබ්බට දික් කරන්න).')], DG.tangents({ two: false })),
  mc(B('For tangents from an external point P, you first draw a circle on…', 'P බාහිර ලක්ෂ්‍යයක සිට ස්පර්ශක සඳහා පළමුව වෘත්තයක් අඳින්නේ…'), B('OP as diameter', 'OP විෂ්කම්භය ලෙස'), [B('OP as radius', 'OP අරය ලෙස'), B('PA as diameter', 'PA විෂ්කම්භය ලෙස'), B('the radius as diameter', 'අරය විෂ්කම්භය ලෙස')], [B('Find M, the mid-point of OP, and draw the circle with centre M and radius MO (OP as diameter).', 'OP හි මධ්‍ය ලක්ෂ්‍යය M සොයා M කේන්ද්‍රය සහ MO අරය ඇතිව වෘත්තය අඳින්න (OP විෂ්කම්භය ලෙස).'), B('Where it cuts the given circle are the points of contact A and B.', 'එය දී ඇති වෘත්තය කපන ලක්ෂ්‍ය ස්පර්ශ ලක්ෂ්‍ය A සහ B වේ.')], { viz: 'cons11', p: { mode: 'tanext' } }),
  mc(B('Why is ∠OAP = 90° in that construction?', 'එම නිර්මාණයේදී ∠OAP = 90° වන්නේ ඇයි?'), B('angle in a semicircle', 'අර්ධ වෘත්තයේ කෝණය'), [B('alternate angles', 'ඒකාන්තර කෝණ'), B('vertically opposite angles', 'ප්‍රතිමුඛ කෝණ'), B('angles in the same segment', 'එකම ඛණ්ඩයේ කෝණ')], [B('A lies on the circle with OP as diameter.', 'A පිහිටන්නේ OP විෂ්කම්භය වූ වෘත්තය මත ය.'), B('The angle in a semicircle is 90°, so ∠OAP = 90°: PA is perpendicular to the radius OA and is therefore a tangent.', 'අර්ධ වෘත්තයේ කෝණය 90° බැවින් ∠OAP = 90°: PA, OA අරයට ලම්බ බැවින් එය ස්පර්ශකයකි.')], { viz: 'cons11', p: { mode: 'tanext' } }),
  mc(B('Which instrument draws the circle on OP as diameter?', 'OP විෂ්කම්භය වූ වෘත්තය අඳින්නේ කුමන උපකරණයෙන් ද?'), B('compasses', 'කවකටුව'), [B('protractor', 'කෝණමානය'), B('set square', 'විහිත චතුරස්‍රය'), B('ruler only', 'කෝදුව පමණි')], [B('Bisect OP to find its mid-point M.', 'OP හි මධ්‍ය ලක්ෂ්‍යය M සෙවීමට එය සමච්ඡේදනය කරන්න.'), B('Put the compass point at M with radius MO and draw the circle.', 'කවකටුවේ තුඩ M හි තබා MO අරයෙන් වෘත්තය අඳින්න.')]),
  mc(B('How many tangents can be drawn from an external point?', 'බාහිර ලක්ෂ්‍යයක සිට ස්පර්ශක කීයක් ඇඳිය හැකි ද?'), '2', ['1', '3', '0'], [B('The circle on OP as diameter cuts the given circle at two points.', 'OP විෂ්කම්භය වූ වෘත්තය දී ඇති වෘත්තය ලක්ෂ්‍ය දෙකකදී කපයි.'), B('So there are two tangents from an external point, and they are equal in length.', 'එබැවින් බාහිර ලක්ෂ්‍යයක සිට ස්පර්ශක දෙකක් ඇති අතර ඒවා දිගින් සමාන වේ.')], DG.tangents({})),
  ...T(6, () => {
    const [r, t, d] = pick([[3, 4, 5], [5, 12, 13], [6, 8, 10], [8, 15, 17], [7, 24, 25]]);
    return mc(B(`A circle has radius ${r} cm and P is ${d} cm from the centre. Find the length of each tangent from P.`, `වෘත්තයක අරය ${r} cm වන අතර P කේන්ද්‍රයේ සිට ${d} cm දුරින් ඇත. P සිට එක් එක් ස්පර්ශකයේ දිග සොයන්න.`), U(t, 'cm'), [U(d - r, 'cm'), U(d + r, 'cm'), U(d, 'cm')], [B('Each tangent is perpendicular to the radius at its point of contact, so OA, AP, OP form a right-angled triangle.', 'සෑම ස්පර්ශකයක්ම එහි ස්පර්ශ ලක්ෂ්‍යයේදී අරයට ලම්බ බැවින් OA, AP, OP ඍජුකෝණික ත්‍රිකෝණයක් සාදයි.'), `AP² = OP² − OA² = ${d}² − ${r}² = ${d * d - r * r}`, `AP = √${d * d - r * r} = ${t} cm`], DG.tangents({ r: r + ' cm', d: d + ' cm', t: '?' }));
  })
];

/* ======================= Unit 24 ======================= */
QB11['u24-1'] = () => {
  const R = [['A ∩ B ∩ C', B('in all three sets', 'කුලක තුනෙහිම')], ['A ∩ B ∩ C′', B('in A and B but not in C', 'A සහ B හි ඇති නමුත් C හි නැති')], ['A ∩ B′ ∩ C′', B('in A only', 'A හි පමණක්')], ['(A ∪ B ∪ C)′', B('in none of the sets', 'කිසිදු කුලකයක නැති')], ['A′ ∩ B ∩ C', B('in B and C but not in A', 'B සහ C හි ඇති නමුත් A හි නැති')], ['A ∪ B', B('in A or B (or both)', 'A හෝ B (හෝ දෙකෙහිම)')], ['(A ∪ B) ∩ C′', B('in A or B but not in C', 'A හෝ B හි ඇති නමුත් C හි නැති')], ['C′', B('not in C', 'C හි නැති')]];
  return [
    ...T(5, () => { const [s, d] = pick(R); return mc(B(`Which set describes the elements ${d.toString()}?`, `${d} අවයව විස්තර කරන කුලකය කුමක් ද?`), s, shuffle(R.filter(r => r[0] !== s)).slice(0, 3).map(r => r[0]), [B('∩ means "and" (in both), ∪ means "or" (in at least one), and ′ means "not in".', '∩ යනු "සහ" (දෙකෙහිම), ∪ යනු "හෝ" (අවම වශයෙන් එකක), ′ යනු "හි නැති" යන්නයි.'), B(`So the elements ${d} are described by ${s}.`, `එබැවින් ${d} අවයව ${s} මගින් විස්තර වේ.`)], VF(VREG[s], undefined, s)); }),
    ...T(5, () => { const [s, d] = pick(R); return mc(B(`The set ${s} contains the elements…`, `${s} කුලකයේ අඩංගු වන්නේ…`), d, shuffle(R.filter(r => r[0] !== s)).slice(0, 3).map(r => r[1]), [B('∩ means "and" (in both), ∪ means "or" (in at least one), and ′ means "not in".', '∩ යනු "සහ" (දෙකෙහිම), ∪ යනු "හෝ" (අවම වශයෙන් එකක), ′ යනු "හි නැති" යන්නයි.'), B(`Read ${s} with these meanings: it is the elements ${d}.`, `${s} මෙම අර්ථ සමඟ කියවන්න: එය ${d} අවයවයි.`)], VF(VREG[s], undefined, s)); })
  ];
};
QB11['u24-2'] = () => [
  ...T(4, () => {
    const i = ri(2, 10), a = i + ri(3, 15), b = i + ri(3, 15);
    return mc(B(`n(A) = ${a}, n(B) = ${b} and n(A ∩ B) = ${i}. Find n(A ∪ B).`, `n(A) = ${a}, n(B) = ${b} සහ n(A ∩ B) = ${i}. n(A ∪ B) සොයන්න.`), String(a + b - i), [String(a + b), String(a + b + i), String(a + b - 2 * i)], [B('Adding n(A) and n(B) counts the elements in A ∩ B twice.', 'n(A) සහ n(B) එකතු කිරීමේදී A ∩ B හි අවයව දෙවරක් ගණන් වේ.'), 'n(A ∪ B) = n(A) + n(B) − n(A ∩ B)', `= ${a} + ${b} − ${i} = ${a + b - i}`], DG.venn2({ counts: { a: a - i, ab: i, b: b - i } }));
  }),
  ...T(3, () => {
    const both = ri(3, 10), t = both + ri(5, 15), c = both + ri(5, 15), none = ri(1, 8), n = t + c - both + none;
    return mc(B(`In a class of ${n}, ${t} like tea, ${c} like coffee and ${none} like neither. How many like both?`, `${n} දෙනෙකුගේ පන්තියක ${t} දෙනෙක් තේ ද ${c} දෙනෙක් කෝපි ද කැමති අතර ${none} දෙනෙක් දෙකටම අකමැති ය. දෙකටම කැමති කී දෙනෙක් ද?`), String(both), [String(both + none), String(t + c - n), String(n - t)], [B(`Those who like tea or coffee: n(T ∪ C) = ${n} − ${none} = ${n - none}.`, `තේ හෝ කෝපි කැමති අය: n(T ∪ C) = ${n} − ${none} = ${n - none}.`), 'n(T ∪ C) = n(T) + n(C) − n(T ∩ C)', `${n - none} = ${t} + ${c} − n(T ∩ C)  ⇒  n(T ∩ C) = ${t + c} − ${n - none} = ${both}`], DG.venn2({ A: 'T', B: 'C', counts: { a: t - both, ab: both, b: c - both, none } }));
  }),
  ...T(3, () => {
    const abc = ri(1, 4), ab = abc + ri(2, 6), ac = abc + ri(1, 5), bc = abc + ri(1, 5), a = ab + ac - abc + ri(3, 10), b = ab + bc - abc + ri(3, 10), c = ac + bc - abc + ri(3, 10);
    const U_ = a + b + c - ab - ac - bc + abc, none = ri(1, 6);
    return mc(B(`n(A) = ${a}, n(B) = ${b}, n(C) = ${c}, n(A∩B) = ${ab}, n(A∩C) = ${ac}, n(B∩C) = ${bc}, n(A∩B∩C) = ${abc} and n(ε) = ${U_ + none}. How many elements are in none of the sets?`, `n(A) = ${a}, n(B) = ${b}, n(C) = ${c}, n(A∩B) = ${ab}, n(A∩C) = ${ac}, n(B∩C) = ${bc}, n(A∩B∩C) = ${abc} සහ n(ε) = ${U_ + none}. කිසිදු කුලකයක නැති අවයව කීයක් ද?`), String(none), [String(none + abc), String(U_ - none), String(none + 1)], [B('n(A ∪ B ∪ C) = n(A) + n(B) + n(C) − n(A∩B) − n(A∩C) − n(B∩C) + n(A∩B∩C).', 'n(A ∪ B ∪ C) = n(A) + n(B) + n(C) − n(A∩B) − n(A∩C) − n(B∩C) + n(A∩B∩C).'), `= ${a} + ${b} + ${c} − ${ab} − ${ac} − ${bc} + ${abc} = ${U_}`, B(`None of the sets: ${U_ + none} − ${U_} = ${none}.`, `කිසිදු කුලකයක නැති: ${U_ + none} − ${U_} = ${none}.`)], VF([''], { ABC: abc, AB: ab - abc, AC: ac - abc, BC: bc - abc, A: a - ab - ac + abc, B: b - ab - bc + abc, C: c - ac - bc + abc, '': none }));
  })
];

/* ======================= Unit 25 ======================= */
QB11['u25-1'] = () => [
  ...T(4, () => {
    const r = ri(2, 6), b = ri(2, 6), t = r + b;
    return mc(B(`A bag has ${r} red and ${b} blue balls. Two are taken without replacement. Find P(both red).`, `බෑගයක රතු බෝල ${r} ක් සහ නිල් බෝල ${b} ක් ඇත. ආපසු නොදමා දෙකක් ගනී. P(දෙකම රතු) සොයන්න.`), fr(r * (r - 1), t * (t - 1)), [fr(r * r, t * t), fr(r, t), fr(r * (r - 1), t * t)], [B(`First ball red: ${r} red out of ${t}, so ${r}/${t}.`, `පළමු බෝලය රතු: ${t} න් රතු ${r} ක්; එබැවින් ${r}/${t}.`), B(`It is not put back, so ${r - 1} red are left out of ${t - 1}: ${r - 1}/${t - 1}.`, `එය ආපසු නොදමන බැවින් ${t - 1} න් රතු ${r - 1} ක් ඉතිරි වේ: ${r - 1}/${t - 1}.`), `P(both red) = ${r}/${t} × ${r - 1}/${t - 1} = ${r * (r - 1)}/${t * (t - 1)} = ${fr(r * (r - 1), t * (t - 1))}`], TF([B('red', 'රතු'), B('blue', 'නිල්')], [r, t], [[[r - 1, t - 1], [b, t - 1]], [[r, t - 1], [b - 1, t - 1]]], [0]));
  }),
  ...T(3, () => {
    const r = ri(2, 6), b = ri(2, 6), t = r + b;
    return mc(B(`A bag has ${r} red and ${b} blue balls. Two are taken with replacement. Find P(both blue).`, `බෑගයක රතු බෝල ${r} ක් සහ නිල් බෝල ${b} ක් ඇත. ආපසු දමමින් දෙකක් ගනී. P(දෙකම නිල්) සොයන්න.`), fr(b * b, t * t), [fr(b * (b - 1), t * (t - 1)), fr(b, t), fr(2 * b, t)], [B(`Each draw: P(blue) = ${b}/${t}. The ball is put back, so the second draw is the same.`, `සෑම ඇදීමකම: P(නිල්) = ${b}/${t}. බෝලය ආපසු දමන බැවින් දෙවන ඇදීම ද එසේම ය.`), `P(both blue) = ${b}/${t} × ${b}/${t} = ${b * b}/${t * t}`, `= ${fr(b * b, t * t)}`], TF([B('red', 'රතු'), B('blue', 'නිල්')], [r, t], [[[r, t], [b, t]], [[r, t], [b, t]]], [3]));
  }),
  ...T(3, () => {
    const pa = pick([0.2, 0.4, 0.5, 0.6]), pb = pick([0.3, 0.5, 0.7]), ind = rng() < 0.5, pi = ind ? pa * pb : pa * pb + 0.1;
    return mc(B(`P(A) = ${pa}, P(B) = ${pb} and P(A ∩ B) = ${N(pi, 2)}. Are A and B independent?`, `P(A) = ${pa}, P(B) = ${pb} සහ P(A ∩ B) = ${N(pi, 2)}. A සහ B ස්වායත්ත ද?`), ind ? YES() : NO(), [ind ? NO() : YES(), B('Only if P(A) = P(B)', 'P(A) = P(B) නම් පමණි'), B('Cannot tell', 'කිව නොහැක')], [B('A and B are independent if P(A ∩ B) = P(A) × P(B).', 'P(A ∩ B) = P(A) × P(B) නම් A සහ B ස්වායත්ත වේ.'), `P(A) × P(B) = ${pa} × ${pb} = ${N(pa * pb, 2)}`, ind ? B(`This equals P(A ∩ B) = ${N(pi, 2)}, so they are independent.`, `මෙය P(A ∩ B) = ${N(pi, 2)} ට සමාන බැවින් ඒවා ස්වායත්ත ය.`) : B(`This is not equal to P(A ∩ B) = ${N(pi, 2)}, so they are not independent.`, `මෙය P(A ∩ B) = ${N(pi, 2)} ට සමාන නොවන බැවින් ඒවා ස්වායත්ත නොවේ.`)]);
  })
];
QB11['u25-2'] = () => [
  ...T(5, () => {
    const s = ri(2, 12), n = 6 - Math.abs(7 - s);
    return mc(B(`Two dice are rolled. Find P(total = ${s}).`, `දාදු කැට දෙකක් පෙරළයි. P(එකතුව = ${s}) සොයන්න.`), fr(n, 36), [fr(n + 1, 36), fr(1, 12), fr(n, 12)], [B('Two dice give 6 × 6 = 36 equally likely outcomes (a grid of 36 cells).', 'දාදු කැට දෙකකින් සමසේ සිදුවිය හැකි ප්‍රතිඵල 6 × 6 = 36 ක් ලැබේ (කොටු 36 ක දැලක්).'), B(`Count the cells with total ${s}: there are ${n}.`, `එකතුව ${s} වන කොටු ගණන් කරන්න: ${n} ක් ඇත.`), `P = ${n}/36 = ${fr(n, 36)}`], { viz: 'fig', p: { items: (() => { const it = []; for (let i = 1; i <= 6; i++) for (let j = 1; j <= 6; j++) { const on = i + j === s; it.push(['raw', S.rect(170 + (j - 1) * 50, 60 + (i - 1) * 50, 46, 46, { rx: 7, fill: on ? C.teal : C.soft, stroke: C.grid, sw: 1 })], ['txt', 193 + (j - 1) * 50, 83 + (i - 1) * 50, `${i},${j}`, { size: 15, fill: on ? '#fff' : C.muted }]); } for (let k = 1; k <= 6; k++) it.push(['txt', 193 + (k - 1) * 50, 40, String(k), { fill: C.orange }], ['txt', 150, 83 + (k - 1) * 50, String(k), { fill: C.blue }]); return it; })() } });
  }),
  ...T(3, () => {
    const w = pick([[B('both even', 'දෙකම ඉරට්ටේ'), 9], [B('both the same', 'දෙකම එකම සංඛ්‍යාව'), 6], [B('at least one 6', 'අවම වශයෙන් එක් 6 ක්'), 11], [B('total greater than 9', 'එකතුව 9 ට වැඩි'), 6]]);
    return mc(B(`Two dice are rolled. Find P(${w[0]}).`, `දාදු කැට දෙකක් පෙරළයි. P(${w[0]}) සොයන්න.`), fr(w[1], 36), [fr(w[1] + 1, 36), fr(w[1] - 1, 36), fr(w[1], 12)], [B('Two dice give 36 equally likely outcomes.', 'දාදු කැට දෙකකින් සමසේ සිදුවිය හැකි ප්‍රතිඵල 36 ක් ලැබේ.'), B(`Count the cells on the grid that match "${w[0]}": there are ${w[1]}.`, `"${w[0]}" ට ගැළපෙන කොටු ගණන් කරන්න: ${w[1]} ක් ඇත.`), `P = ${w[1]}/36 = ${fr(w[1], 36)}`]);
  }),
  ...T(2, () => {
    const k = ri(1, 6);
    return mc(B(`A coin is tossed and a die is rolled. Find P(head and ${k}).`, `කාසියක් උඩ දමා දාදු කැටයක් පෙරළයි. P(සිරස සහ ${k}) සොයන්න.`), '1/12', ['1/6', '1/2', '2/12'].filter(x => x !== '1/12'), [B('The coin and the die do not affect each other: the events are independent.', 'කාසිය සහ දාදු කැටය එකිනෙකට බලපාන්නේ නැත: සිද්ධි ස්වායත්ත ය.'), B('P(head) = 1/2 and P(' + k + ') = 1/6.', 'P(සිරස) = 1/2 සහ P(' + k + ') = 1/6.', 'P(தலை) = 1/2, P(' + k + ') = 1/6.'), '1/2 × 1/6 = 1/12']);
  })
];
QB11['u25-3'] = () => [
  ...T(4, () => {
    const p = pick([[4, 5], [3, 4], [2, 3], [3, 5]]), q = pick([[7, 10], [1, 2], [3, 5], [2, 5]]);
    const one = fr(p[0] * (q[1] - q[0]) + (p[1] - p[0]) * q[0], p[1] * q[1]);
    return mc(B(`P(A) = ${p[0]}/${p[1]} and P(B) = ${q[0]}/${q[1]}, independently. Find P(exactly one of A and B).`, `P(A) = ${p[0]}/${p[1]} සහ P(B) = ${q[0]}/${q[1]}, ස්වායත්තව. P(A සහ B න් හරියටම එකක්) සොයන්න.`), one, [fr(p[0] * q[0], p[1] * q[1]), fr((p[1] - p[0]) * (q[1] - q[0]), p[1] * q[1]), fr(p[0] * (q[1] - q[0]), p[1] * q[1])], [B('"Exactly one" happens in two ways: A happens and B does not, or B happens and A does not.', '"හරියටම එකක්" ආකාර දෙකකින් සිදු වේ: A සිදු වී B සිදු නොවීම, හෝ B සිදු වී A සිදු නොවීම.'), `P(A, not B) = ${p[0]}/${p[1]} × ${q[1] - q[0]}/${q[1]} = ${p[0] * (q[1] - q[0])}/${p[1] * q[1]}`, `P(not A, B) = ${p[1] - p[0]}/${p[1]} × ${q[0]}/${q[1]} = ${(p[1] - p[0]) * q[0]}/${p[1] * q[1]}`, B(`Add the two paths: ${p[0] * (q[1] - q[0]) + (p[1] - p[0]) * q[0]}/${p[1] * q[1]} = ${one}.`, `මාර්ග දෙක එකතු කරන්න: ${p[0] * (q[1] - q[0]) + (p[1] - p[0]) * q[0]}/${p[1] * q[1]} = ${one}.`)], TF(['A', 'B'], [p[0], p[1]], [[[q[0], q[1]], [q[1] - q[0], q[1]]], [[q[0], q[1]], [q[1] - q[0], q[1]]]], [1, 2]));
  }),
  ...T(3, () => {
    const p = pick([0.1, 0.2, 0.3, 0.4]);
    return mc(B(`P(rain) = ${p} on each of two days, independently. Find P(rain on at least one day).`, `දින දෙකේ එක් එක් දිනයේ P(වැසි) = ${p}, ස්වායත්තව. P(අවම වශයෙන් එක් දිනයක වැසි) සොයන්න.`), N(1 - (1 - p) ** 2, 2), [N(2 * p, 2), N(p * p, 2), N((1 - p) ** 2, 2)], [B('"At least one day" is everything except "no rain on either day".', '"අවම වශයෙන් එක් දිනයක්" යනු "දින දෙකේම වැසි නැත" හැර අනෙක් සියල්ලයි.'), `P(no rain on both days) = ${N(1 - p, 1)} × ${N(1 - p, 1)} = ${N((1 - p) ** 2, 2)}`, `P(at least one) = 1 − ${N((1 - p) ** 2, 2)} = ${N(1 - (1 - p) ** 2, 2)}`]);
  }),
  ...T(3, () => {
    const g = ri(2, 5), f = ri(1, 3), t = g + f;
    return mc(B(`A box has ${g} good and ${f} faulty bulbs. Two are taken without replacement. Find P(exactly one faulty).`, `පෙට්ටියක හොඳ බල්බ ${g} ක් සහ දෝෂ සහිත බල්බ ${f} ක් ඇත. ආපසු නොදමා දෙකක් ගනී. P(හරියටම එකක් දෝෂ සහිත) සොයන්න.`), fr(2 * g * f, t * (t - 1)), [fr(g * f, t * (t - 1)), fr(2 * g * f, t * t), fr(f, t)], [B('Exactly one faulty can happen as good then faulty, or faulty then good.', 'හරියටම එකක් දෝෂ සහිත වීම හොඳ ඉන්පසු දෝෂ සහිත, හෝ දෝෂ සහිත ඉන්පසු හොඳ ලෙස සිදු විය හැක.'), `P(good, faulty) = ${g}/${t} × ${f}/${t - 1} = ${g * f}/${t * (t - 1)}`, `P(faulty, good) = ${f}/${t} × ${g}/${t - 1} = ${g * f}/${t * (t - 1)}`, B(`Total = ${2 * g * f}/${t * (t - 1)} = ${fr(2 * g * f, t * (t - 1))}.`, `එකතුව = ${2 * g * f}/${t * (t - 1)} = ${fr(2 * g * f, t * (t - 1))}.`)], TF([B('good', 'හොඳ'), B('faulty', 'දෝෂ')], [g, t], [[[g - 1, t - 1], [f, t - 1]], [[g, t - 1], [f - 1, t - 1]]], [1, 2]));
  })
];
