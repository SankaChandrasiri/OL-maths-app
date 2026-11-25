/* Grade 11 worked examples: 5 per subtopic, easy to hard. Uses the helpers L, W, V, five from examples1.js. */

const EX11 = {};
const Wb = (en, si, lines, fig, ta) => W(B(en, si, ta), lines, fig);
const Vb = (en, si, viz, p, ta) => V(B(en, si, ta), viz, p);
const n2 = B; // narration

/* ======================= Unit 1: Real numbers ======================= */
EX11['u1-1'] = () => five([
  Vb('Where do rational and irrational numbers sit on the number line?', 'සංඛ්‍යා රේඛාවේ පරිමේය සහ අපරිමේය සංඛ්‍යා පිහිටන්නේ කොහි ද?', 'realline', { mode: 'kinds' }),
  Vb('Locate √2 on the number line by construction.', 'නිර්මාණයෙන් සංඛ්‍යා රේඛාව මත √2 පිහිටුවන්න.', 'realline', { mode: 'sqrt2' }),
  Wb('Is 7/8 a finite or a recurring decimal?', '7/8 අන්ත දශමයක් ද සමාවර්ත දශමයක් ද?', [
    L('7/8 = 7 ÷ 8'),
    L('= 0.875', n2('The division ends.', 'බෙදීම අවසන් වේ.')),
    L(B('finite decimal', 'අන්ත දශමයකි'), n2('8 = 2³ has no prime factor other than 2 and 5, so the decimal ends.', '8 = 2³ හි 2 සහ 5 හැර වෙනත් ප්‍රථමක සාධක නැති බැවින් දශමය අවසන් වේ.'), 1)]),
  Wb('Write 5/11 as a decimal. Is it rational?', '5/11 දශමයක් ලෙස ලියන්න. එය පරිමේය ද?', [
    L('5 ÷ 11 = 0.454545…'),
    L('= 0.4̇5̇', n2('The digits 45 repeat for ever.', '45 ඉලක්කම් සදහටම පුනරාවර්තනය වේ.')),
    L(B('recurring decimal ⇒ rational', 'සමාවර්ත දශමය ⇒ පරිමේය'), n2('It is p/q with p = 5, q = 11, so it is rational.', 'එය p = 5, q = 11 වූ p/q ආකාරය බැවින් පරිමේය වේ.'), 1)]),
  Wb('Which of these are irrational: √16, √20, 0.3̇, π, 22/7?', 'මින් අපරිමේය ඒවා මොනවා ද: √16, √20, 0.3̇, π, 22/7?', [
    L('√16 = 4', n2('A whole number: rational.', 'පූර්ණ සංඛ්‍යාවකි: පරිමේය.')),
    L('0.3̇ = 1/3,  22/7', n2('A recurring decimal and a fraction: rational. (22/7 is only an approximation of π.)', 'සමාවර්ත දශමයක් සහ භාගයක්: පරිමේය. (22/7 යනු π හි ආසන්න අගයක් පමණි.)')),
    L(B('√20 and π are irrational', '√20 සහ π අපරිමේය වේ'), n2('20 is not a perfect square, and π never repeats.', '20 පූර්ණ වර්ගයක් නොවන අතර π කිසිදා පුනරාවර්තනය නොවේ.'), 1)])
]);
EX11['u1-2'] = () => five([
  Wb('Write 0.7̇ as a fraction.', '0.7̇ භාගයක් ලෙස ලියන්න.', [
    L('x = 0.777…'), L('10x = 7.777…', n2('One digit repeats: multiply by 10.', 'එක් ඉලක්කමක් පුනරාවර්තනය වේ: 10 න් ගුණ කරන්න.')),
    L('10x − x = 7', n2('Subtract.', 'අඩු කරන්න.')), L('x = 7/9', n2('0.7̇ = 7/9.', '0.7̇ = 7/9.'), 1)]),
  Wb('Write 0.3̇6̇ as a fraction.', '0.3̇6̇ භාගයක් ලෙස ලියන්න.', [
    L('x = 0.3636…'), L('100x = 36.3636…', n2('Two digits repeat: multiply by 100.', 'ඉලක්කම් දෙකක් පුනරාවර්තනය වේ: 100 න් ගුණ කරන්න.')),
    L('99x = 36'), L('x = 36/99 = 4/11', n2('Simplify by 9.', '9 න් සුළු කරන්න.'), 1)]),
  Wb('Write 0.1̇2̇3̇ as a fraction.', '0.1̇2̇3̇ භාගයක් ලෙස ලියන්න.', [
    L('x = 0.123123…'), L('1000x = 123.123…', n2('Three digits repeat.', 'ඉලක්කම් තුනක් පුනරාවර්තනය වේ.')),
    L('999x = 123'), L('x = 123/999 = 41/333', n2('Divide top and bottom by 3.', 'ලවය සහ හරය 3 න් බෙදන්න.'), 1)]),
  Wb('Write 0.16̇ (= 0.1666…) as a fraction.', '0.16̇ (= 0.1666…) භාගයක් ලෙස ලියන්න.', [
    L('x = 0.1666…'),
    L('10x = 1.666…', n2('Move the non-repeating digit to the left of the point.', 'පුනරාවර්තනය නොවන ඉලක්කම දශම තිතට වමට ගෙන යන්න.')),
    L('100x = 16.666…', n2('Multiply by 10 once more.', 'තවත් වරක් 10 න් ගුණ කරන්න.')),
    L('90x = 15'), L('x = 15/90 = 1/6', n2('0.1666… = 1/6.', '0.1666… = 1/6.'), 1)]),
  Wb('Write 2.4̇5̇ as a mixed number.', '2.4̇5̇ මිශ්‍ර සංඛ්‍යාවක් ලෙස ලියන්න.', [
    L('2.4545… = 2 + 0.4545…'), L('0.4545… = 45/99 = 5/11', n2('From the method above.', 'ඉහත ක්‍රමයෙන්.')),
    L('= 2 5/11', n2('So 2.4̇5̇ = 2 5/11 = 27/11.', 'එබැවින් 2.4̇5̇ = 2 5/11 = 27/11.'), 1)])
]);
EX11['u1-3'] = () => five([
  Vb('Simplify √18.', '√18 සුළු කරන්න.', 'surdarea', { a: 3, b: 2 }),
  Vb('Simplify √48.', '√48 සුළු කරන්න.', 'surdarea', { a: 4, b: 3 }),
  Wb('Simplify √75.', '√75 සුළු කරන්න.', [
    L('√75 = √(25 × 3)', n2('25 is the largest square factor of 75.', '75 හි විශාලතම වර්ග සාධකය 25 වේ.')),
    L('= √25 × √3'), L('= 5√3', n2('√25 = 5.', '√25 = 5.'), 1)]),
  Wb('Write 3√5 as an entire surd.', '3√5 අඛිල කරණියක් ලෙස ලියන්න.', [
    L('3√5 = √9 × √5', n2('3 = √9.', '3 = √9.')), L('= √(9 × 5)'), L('= √45', n2('3√5 = √45.', '3√5 = √45.'), 1)]),
  Wb('Which is larger, 4√3 or 3√5?', '4√3 සහ 3√5 අතරින් විශාල කුමක් ද?', [
    L('4√3 = √48'), L('3√5 = √45', n2('Write both as entire surds.', 'දෙකම අඛිල කරණි ලෙස ලියන්න.')),
    L('√48 > √45', n2('So 4√3 is larger.', 'එබැවින් 4√3 විශාල ය.'), 1)])
]);
EX11['u1-4'] = () => five([
  Wb('Simplify 3√2 + 5√2 − √2.', '3√2 + 5√2 − √2 සුළු කරන්න.', [
    L('(3 + 5 − 1)√2', n2('Like surds: add the numbers in front.', 'එකම වර්ගයේ කරණි: ඉදිරියේ ඇති සංඛ්‍යා එකතු කරන්න.')), L('= 7√2', '', 1)]),
  Wb('Simplify √12 + √27.', '√12 + √27 සුළු කරන්න.', [
    L('√12 = 2√3,  √27 = 3√3', n2('Simplify each surd first.', 'පළමුව එක් එක් කරණිය සුළු කරන්න.')), L('2√3 + 3√3 = 5√3', n2('Now they are like surds.', 'දැන් ඒවා එකම වර්ගයේ කරණි වේ.'), 1)]),
  Wb('Simplify 2√3 × 5√6.', '2√3 × 5√6 සුළු කරන්න.', [
    L('= 10√18', n2('Multiply the numbers and the surds separately.', 'සංඛ්‍යා සහ කරණි වෙන වෙනම ගුණ කරන්න.')),
    L('= 10 × 3√2', n2('√18 = 3√2.', '√18 = 3√2.')), L('= 30√2', '', 1)]),
  Wb('Rationalise the denominator of 10/√5.', '10/√5 හි හරය පරිමේය කරන්න.', [
    L([['/', '10', '√5'], ' × ', ['/', '√5', '√5']]), L(['= ', ['/', '10√5', '5']], n2('√5 × √5 = 5.', '√5 × √5 = 5.')), L('= 2√5', '', 1)]),
  Wb('Simplify 4/√2 + √8.', '4/√2 + √8 සුළු කරන්න.', [
    L('4/√2 = 4√2/2 = 2√2', n2('Rationalise the first term.', 'පළමු පදයේ හරය පරිමේය කරන්න.')),
    L('√8 = 2√2'), L('2√2 + 2√2 = 4√2', '', 1)])
]);

/* ======================= Unit 2: Indices and logarithms I ======================= */
EX11['u2-1'] = () => five([
  Wb('Find 25^(1/2).', '25^(1/2) සොයන්න.', [L('25^(1/2) = √25'), L('= 5', '', 1)]),
  Wb('Find 8^(2/3).', '8^(2/3) සොයන්න.', [L('= (∛8)²', n2('Cube root first, then square.', 'පළමුව ඝනමූලය, ඉන්පසු වර්ගය.')), L('= 2²'), L('= 4', '', 1)]),
  Wb('Find 32^(−3/5).', '32^(−3/5) සොයන්න.', [
    L('= 1 / 32^(3/5)', n2('A negative index gives the reciprocal.', 'සෘණ දර්ශකයකින් පරස්පරය ලැබේ.')),
    L('= 1 / (⁵√32)³', ''), L('= 1 / 2³'), L('= 1/8', '', 1)]),
  Wb('Find (27/64)^(2/3).', '(27/64)^(2/3) සොයන්න.', [
    L('= (∛27 / ∛64)²'), L('= (3/4)²'), L('= 9/16', '', 1)]),
  Wb('Simplify (x⁶)^(1/3) × x^(−1/2) × x^(1/2).', '(x⁶)^(1/3) × x^(−1/2) × x^(1/2) සුළු කරන්න.', [
    L('(x⁶)^(1/3) = x²', n2('Multiply the indices: 6 × ⅓ = 2.', 'දර්ශක ගුණ කරන්න: 6 × ⅓ = 2.')),
    L('x^(−1/2) × x^(1/2) = x⁰ = 1', n2('Add the indices: −½ + ½ = 0.', 'දර්ශක එකතු කරන්න: −½ + ½ = 0.')),
    L('= x²', '', 1)])
]);
EX11['u2-2'] = () => five([
  Wb('Solve 3ˣ = 81.', '3ˣ = 81 විසඳන්න.', [L('3ˣ = 3⁴'), L('x = 4', '', 1)]),
  Wb('Solve 2^(x − 1) = 16.', '2^(x − 1) = 16 විසඳන්න.', [L('2^(x − 1) = 2⁴'), L('x − 1 = 4', n2('Equate the indices.', 'දර්ශක සමාන කරන්න.')), L('x = 5', '', 1)]),
  Wb('Solve 5^(2x) = 1/125.', '5^(2x) = 1/125 විසඳන්න.', [L('1/125 = 5⁻³'), L('2x = −3'), L('x = −3/2', '', 1)]),
  Wb('Solve 4ˣ = 8.', '4ˣ = 8 විසඳන්න.', [L('(2²)ˣ = 2³', n2('Base 2 for both.', 'දෙකටම පාදය 2.')), L('2x = 3'), L('x = 3/2', '', 1)]),
  Wb('Solve 9ˣ × 3 = 27^(x − 1).', '9ˣ × 3 = 27^(x − 1) විසඳන්න.', [
    L('3^(2x) × 3¹ = 3^(3x − 3)'), L('2x + 1 = 3x − 3', n2('Add indices on the left, then equate.', 'වම් පස දර්ශක එකතු කර, ඉන්පසු සමාන කරන්න.')), L('x = 4', '', 1)])
]);
EX11['u2-3'] = () => five([
  Wb('Write 2⁵ = 32 in log form.', '2⁵ = 32 ලඝුගණක ආකාරයෙන් ලියන්න.', [L('aⁿ = b ⇔ logₐ b = n'), L('log₂ 32 = 5', '', 1)]),
  Wb('Find log₃ 81 + log₃ 1.', 'log₃ 81 + log₃ 1 සොයන්න.', [L('log₃ 81 = 4', n2('3⁴ = 81.', '3⁴ = 81.')), L('log₃ 1 = 0', n2('3⁰ = 1.', '3⁰ = 1.')), L('= 4', '', 1)]),
  Wb('Simplify lg 25 + lg 4.', 'lg 25 + lg 4 සුළු කරන්න.', [L('= lg (25 × 4)'), L('= lg 100'), L('= 2', n2('10² = 100.', '10² = 100.'), 1)]),
  Wb('Simplify 2 lg 5 + lg 8 − lg 2.', '2 lg 5 + lg 8 − lg 2 සුළු කරන්න.', [
    L('= lg 25 + lg 8 − lg 2', n2('2 lg 5 = lg 5² = lg 25.', '2 lg 5 = lg 5² = lg 25.')),
    L('= lg (25 × 8 ÷ 2)'), L('= lg 100 = 2', '', 1)]),
  Wb('Solve log₂ x + log₂ (x − 2) = 3.', 'log₂ x + log₂ (x − 2) = 3 විසඳන්න.', [
    L('log₂ x(x − 2) = 3'), L('x(x − 2) = 8', n2('2³ = 8.', '2³ = 8.')),
    L('x² − 2x − 8 = 0  ⇒  (x − 4)(x + 2) = 0'),
    L('x = 4', n2('x = −2 is rejected: the log of a negative number is not defined.', 'x = −2 ප්‍රතික්ෂේප වේ: සෘණ සංඛ්‍යාවක ලඝුගණකය අර්ථ දක්වා නැත.'), 1)])
]);

/* ======================= Unit 3: Indices and logarithms II ======================= */
EX11['u3-1'] = () => five([
  Vb('Find the logarithms of 5.432 × 10ⁿ for several n.', 'n හි අගයන් කිහිපයක් සඳහා 5.432 × 10ⁿ හි ලඝුගණක සොයන්න.', 'barlog', { m: '5.432', mant: '0.7350' }),
  Wb('Find the characteristic of lg 0.0372.', 'lg 0.0372 හි පූර්ණාංශය සොයන්න.', [
    L('0.0372 = 3.72 × 10⁻²'), L(B('characteristic = 2̄', 'පූර්ණාංශය = 2̄'), n2('One zero after the point: −(1 + 1) = −2.', 'තිතට පසු එක් ශුන්‍යයක්: −(1 + 1) = −2.'), 1)]),
  Wb('Find lg 0.256 (lg 2.56 = 0.4082).', 'lg 0.256 සොයන්න (lg 2.56 = 0.4082).', [
    L('0.256 = 2.56 × 10⁻¹'), L('lg 0.256 = 1̄.4082', n2('Same mantissa, characteristic −1.', 'එම දශමාංශයම, පූර්ණාංශය −1.'), 1)]),
  Wb('Find lg 0.00813 (lg 8.13 = 0.9101).', 'lg 0.00813 සොයන්න (lg 8.13 = 0.9101).', [
    L('0.00813 = 8.13 × 10⁻³'), L('lg 0.00813 = 3̄.9101', '', 1)]),
  Wb('Write 2̄.6021 as a negative decimal.', '2̄.6021 සෘණ දශමයක් ලෙස ලියන්න.', [
    L('2̄.6021 = −2 + 0.6021'), L('= −1.3979', n2('Only the characteristic is negative.', 'පූර්ණාංශය පමණක් සෘණ වේ.'), 1)])
]);
EX11['u3-2'] = () => five([
  Wb('Find antilog 0.4771.', 'ප්‍රතිලඝු 0.4771 සොයන්න.', [L(B('antilog 0.4771 = 3.000', 'ප්‍රතිලඝු 0.4771 = 3.000'), n2('From the table.', 'වගුවෙන්.')), L('= 3', '', 1)]),
  Wb('Find x if lg x = 2.4771.', 'lg x = 2.4771 නම් x සොයන්න.', [L('x = 3.000 × 10²'), L('x = 300', '', 1)]),
  Wb('Find x if lg x = 1̄.3010.', 'lg x = 1̄.3010 නම් x සොයන්න.', [L(B('antilog 0.3010 = 2.000', 'ප්‍රතිලඝු 0.3010 = 2.000')), L('x = 2 × 10⁻¹'), L('x = 0.2', '', 1)]),
  Wb('Find x if lg x = 3̄.8451.', 'lg x = 3̄.8451 නම් x සොයන්න.', [L(B('antilog 0.8451 = 7.000', 'ප්‍රතිලඝු 0.8451 = 7.000')), L('x = 7 × 10⁻³'), L('x = 0.007', '', 1)]),
  Wb('Find x if lg x = 2̄.5682 (antilog 0.5682 = 3.700).', 'lg x = 2̄.5682 නම් x සොයන්න (ප්‍රතිලඝු 0.5682 = 3.700).', [L('x = 3.700 × 10⁻²'), L('x = 0.037', '', 1)])
]);
EX11['u3-3'] = () => five([
  Wb('Simplify 2̄.4 + 1.3.', '2̄.4 + 1.3 සුළු කරන්න.', [L('(−2 + 1) + (0.4 + 0.3)'), L('= 1̄.7', '', 1)]),
  Wb('Simplify 1̄.6 + 2̄.7.', '1̄.6 + 2̄.7 සුළු කරන්න.', [L('0.6 + 0.7 = 1.3', n2('Carry 1.', '1 ක් ගෙන යන්න.')), L('−1 − 2 + 1 = −2'), L('= 2̄.3', '', 1)]),
  Wb('Simplify 1̄.2 − 2̄.5.', '1̄.2 − 2̄.5 සුළු කරන්න.', [
    L(B('0.2 − 0.5: borrow 1', '0.2 − 0.5: ණයට ගන්න 1'), n2('Make the mantissa 1.2.', 'දශමාංශය 1.2 කරන්න.')), L('1.2 − 0.5 = 0.7'), L('(−1 − 1) − (−2) = 0'), L('= 0.7', '', 1)]),
  Wb('Simplify 3̄.8 + 2.5 − 1̄.6.', '3̄.8 + 2.5 − 1̄.6 සුළු කරන්න.', [
    L('3̄.8 + 2.5 = (−3 + 2 + 1) + 0.3 = 0.3'), L('0.3 − 1̄.6 = (0 − 1 + 1) + (1.3 − 0.6)', n2('Borrow 1 from the characteristic.', 'පූර්ණාංශයෙන් 1 ක් ණයට ගන්න.')), L('= 0.7', '', 1)]),
  Wb('Find 0.42 × 0.035 using logarithms (lg 4.2 = 0.6232, lg 3.5 = 0.5441).', 'ලඝුගණක භාවිතයෙන් 0.42 × 0.035 සොයන්න (lg 4.2 = 0.6232, lg 3.5 = 0.5441).', [
    L('1̄.6232 + 2̄.5441'), L('= 2̄.1673', n2('0.6232 + 0.5441 = 1.1673: carry 1.', '0.6232 + 0.5441 = 1.1673: 1 ක් ගෙන යන්න.')),
    L(B('antilog 0.1673 = 1.470', 'ප්‍රතිලඝු 0.1673 = 1.470')), L('= 0.0147', '', 1)])
]);
EX11['u3-4'] = () => five([
  Wb('Simplify 2̄.3 × 2.', '2̄.3 × 2 සුළු කරන්න.', [L('= 4̄ + 0.6'), L('= 4̄.6', '', 1)]),
  Wb('Simplify 1̄.7 × 3.', '1̄.7 × 3 සුළු කරන්න.', [L('= 3̄ + 2.1'), L('= 1̄.1', n2('Carry 2: −3 + 2 = −1.', '2 ක් ගෙන යන්න: −3 + 2 = −1.'), 1)]),
  Wb('Simplify 3̄.6 ÷ 3.', '3̄.6 ÷ 3 සුළු කරන්න.', [L('3̄ ÷ 3 = 1̄,  0.6 ÷ 3 = 0.2'), L('= 1̄.2', '', 1)]),
  Wb('Simplify 1̄.4 ÷ 2.', '1̄.4 ÷ 2 සුළු කරන්න.', [
    L('= (2̄ + 1.4) ÷ 2', n2('Make the characteristic divisible by 2.', 'පූර්ණාංශය 2 න් බෙදිය හැකි කරන්න.')), L('= 1̄.7', '', 1)]),
  Wb('Find (0.25)³ using logarithms (lg 2.5 = 0.3979).', 'ලඝුගණක භාවිතයෙන් (0.25)³ සොයන්න (lg 2.5 = 0.3979).', [
    L('lg 0.25 = 1̄.3979'), L('× 3 = 3̄ + 1.1937 = 2̄.1937'), L(B('antilog 0.1937 = 1.562', 'ප්‍රතිලඝු 0.1937 = 1.562')), L('= 0.01562', '', 1)])
]);
EX11['u3-5'] = () => five([
  Wb('Use a calculator: find lg 0.035.', 'ගණක යන්ත්‍රය භාවිතයෙන් lg 0.035 සොයන්න.', [L('log 0.035 = −1.4559'), L('= 2̄.5441', n2('−1.4559 = −2 + 0.5441.', '−1.4559 = −2 + 0.5441.'), 1)]),
  Wb('Evaluate 6.4 × 0.5 using logarithms (lg 6.4 = 0.8062, lg 5 = 0.6990).', 'ලඝුගණක භාවිතයෙන් 6.4 × 0.5 අගයන්න (lg 6.4 = 0.8062, lg 5 = 0.6990).', [
    L('0.8062 + 1̄.6990 = 0.5052'), L(B('antilog 0.5052 = 3.200', 'ප්‍රතිලඝු 0.5052 = 3.200')), L('= 3.2', '', 1)]),
  Wb('Evaluate √0.81 using logarithms (lg 8.1 = 0.9085).', 'ලඝුගණක භාවිතයෙන් √0.81 අගයන්න (lg 8.1 = 0.9085).', [
    L('lg 0.81 = 1̄.9085'), L('÷ 2 = (2̄ + 1.9085) ÷ 2 = 1̄.9543'), L(B('antilog 1̄.9543 = 0.9', 'ප්‍රතිලඝු 1̄.9543 = 0.9'), '', 1)]),
  Wb('The mass of 1 cm³ of iron is 7.86 g. Find the mass of a block 54 cm × 36 cm × 22 cm.', 'යකඩ 1 cm³ ක ස්කන්ධය 7.86 g. 54 cm × 36 cm × 22 cm කුට්ටියක ස්කන්ධය සොයන්න.', [
    L(B('mass = 7.86 × 54 × 36 × 22', 'ස්කන්ධය = 7.86 × 54 × 36 × 22')),
    L('lg: 0.8954 + 1.7324 + 1.5563 + 1.3424 = 5.5265', n2('Add the four logarithms.', 'ලඝුගණක හතර එකතු කරන්න.')),
    L(B('antilog 5.5265 ≈ 3.362 × 10⁵', 'ප්‍රතිලඝු 5.5265 ≈ 3.362 × 10⁵')), L('≈ 336 200 g ≈ 336 kg', '', 1)]),
  Wb('Find ∛0.0512 using a calculator and check by cubing.', 'ගණක යන්ත්‍රය භාවිතයෙන් ∛0.0512 සොයා ඝන කිරීමෙන් පරීක්ෂා කරන්න.', [
    L('∛0.0512 = 0.37132…'), L(B('lg check: 2̄.7093 ÷ 3 = 1̄.5698', 'lg පරීක්ෂාව: 2̄.7093 ÷ 3 = 1̄.5698'), n2('(3̄ + 1.7093) ÷ 3.', '(3̄ + 1.7093) ÷ 3.')),
    L('≈ 0.3713', '', 1)])
]);

/* ======================= Unit 4: Surface area ======================= */
EX11['u4-1'] = () => five([
  Vb('Surface area of a pyramid with a = 10 cm and l = 13 cm.', 'a = 10 cm සහ l = 13 cm වූ පිරමීඩයක පෘෂ්ඨ වර්ගඵලය.', 'solid3', { mode: 'pyrS', a: 10, l: 13 }),
  Vb('Surface area of a pyramid with a = 6 cm and l = 8 cm.', 'a = 6 cm සහ l = 8 cm වූ පිරමීඩයක පෘෂ්ඨ වර්ගඵලය.', 'solid3', { mode: 'pyrS', a: 6, l: 8 }),
  Wb('Find the area of the triangular faces only: a = 12 cm, l = 15 cm.', 'ත්‍රිකෝණාකාර මුහුණත්වල වර්ගඵලය පමණක් සොයන්න: a = 12 cm, l = 15 cm.', [
    L('4 × ½ × 12 × 15'), L('= 2al = 360 cm²', '', 1)]),
  Wb('A pyramid has base side 10 cm and perpendicular height 12 cm. Find its total surface area.', 'පිරමීඩයක පාදයේ පැත්ත 10 cm සහ ලම්බ උස 12 cm. එහි මුළු පෘෂ්ඨ වර්ගඵලය සොයන්න.', [
    L('l² = 12² + 5² = 169', n2('Half the base is 5 cm.', 'පාදයෙන් අඩ 5 cm.')), L('l = 13 cm'),
    L('A = 10² + 2 × 10 × 13'), L('= 100 + 260 = 360 cm²', '', 1)]),
  Wb('A pyramid has total surface area 224 cm² and base side 8 cm. Find the slant height.', 'පිරමීඩයක මුළු පෘෂ්ඨ වර්ගඵලය 224 cm² සහ පාදයේ පැත්ත 8 cm. ඇල උස සොයන්න.', [
    L('64 + 2 × 8 × l = 224'), L('16l = 160'), L('l = 10 cm', '', 1)])
]);
EX11['u4-2'] = () => five([
  Vb('Curved surface area of a cone with r = 7 cm, l = 15 cm.', 'r = 7 cm, l = 15 cm වූ කේතුවක වක්‍ර පෘෂ්ඨ වර්ගඵලය.', 'solid3', { mode: 'coneS', r: 7, l: 15 }),
  Wb('Find the curved surface area of a cone with r = 14 cm and l = 20 cm.', 'r = 14 cm සහ l = 20 cm වූ කේතුවක වක්‍ර පෘෂ්ඨ වර්ගඵලය සොයන්න.', [
    L('πrl = 22/7 × 14 × 20'), L('= 880 cm²', '', 1)]),
  Wb('Find the total surface area of a solid cone with r = 7 cm and l = 10 cm.', 'r = 7 cm සහ l = 10 cm වූ ඝන කේතුවක මුළු පෘෂ්ඨ වර්ගඵලය සොයන්න.', [
    L('πrl = 22/7 × 7 × 10 = 220'), L('πr² = 22/7 × 49 = 154'), L(B('total = 374 cm²', 'එකතුව = 374 cm²'), '', 1)]),
  Wb('A cone has r = 6 cm and height 8 cm. Find its curved surface area (π = 3.14).', 'කේතුවක r = 6 cm සහ උස 8 cm. එහි වක්‍ර පෘෂ්ඨ වර්ගඵලය සොයන්න (π = 3.14).', [
    L('l = √(6² + 8²) = 10 cm'), L('πrl = 3.14 × 6 × 10'), L('= 188.4 cm²', '', 1)]),
  Wb('A sector of radius 21 cm and angle 120° is folded into a cone. Find the radius of the cone.', 'අරය 21 cm සහ කෝණය 120° වූ කේන්ද්‍රික ඛණ්ඩයක් කේතුවක් ලෙස නවයි. කේතුවේ අරය සොයන්න.', [
    L(B('arc = 120/360 × 2 × 22/7 × 21 = 44 cm', 'චාපය = 120/360 × 2 × 22/7 × 21 = 44 cm')), L('2πr = 44', n2('The arc becomes the base circumference.', 'චාපය පාදයේ පරිධිය බවට පත් වේ.')), L('r = 7 cm', '', 1)])
]);
EX11['u4-3'] = () => five([
  Vb('Surface area of a sphere with r = 7 cm.', 'r = 7 cm වූ ගෝලයක පෘෂ්ඨ වර්ගඵලය.', 'solid3', { mode: 'sphS', r: 7 }),
  Wb('Find the surface area of a sphere of radius 14 cm.', 'අරය 14 cm වූ ගෝලයක පෘෂ්ඨ වර්ගඵලය සොයන්න.', [L('4πr² = 4 × 22/7 × 196'), L('= 2464 cm²', '', 1)]),
  Wb('Find the total surface area of a solid hemisphere of radius 7 cm.', 'අරය 7 cm වූ ඝන අර්ධ ගෝලයක මුළු පෘෂ්ඨ වර්ගඵලය සොයන්න.', [L('3πr² = 3 × 22/7 × 49'), L('= 462 cm²', '', 1)]),
  Wb('A sphere has surface area 616 cm². Find its radius.', 'ගෝලයක පෘෂ්ඨ වර්ගඵලය 616 cm². එහි අරය සොයන්න.', [
    L('4 × 22/7 × r² = 616'), L('r² = 49'), L('r = 7 cm', '', 1)]),
  Wb('A toy is a hemisphere of radius 7 cm with a cone of slant height 25 cm on top. Find its surface area.', 'සෙල්ලම් බඩුවක් අරය 7 cm වූ අර්ධ ගෝලයක් මත ඇල උස 25 cm වූ කේතුවකින් සමන්විත ය. එහි පෘෂ්ඨ වර්ගඵලය සොයන්න.', [
    L(B('hemisphere: 2πr² = 308', 'අර්ධ ගෝලය: 2πr² = 308')), L(B('cone: πrl = 22/7 × 7 × 25 = 550', 'කේතුව: πrl = 22/7 × 7 × 25 = 550')), L(B('total = 858 cm²', 'එකතුව = 858 cm²'), n2('The flat circles are inside the toy.', 'තල වෘත්ත සෙල්ලම් බඩුව තුළ ඇත.'), 1)])
]);

/* ======================= Unit 5: Volume ======================= */
EX11['u5-1'] = () => five([
  Vb('Volume of a pyramid with a = 6 cm and h = 10 cm.', 'a = 6 cm සහ h = 10 cm වූ පිරමීඩයක පරිමාව.', 'solid3', { mode: 'pyrV', a: 6, h: 10 }),
  Wb('Find the volume of a pyramid with base side 9 cm and height 10 cm.', 'පාදයේ පැත්ත 9 cm සහ උස 10 cm වූ පිරමීඩයක පරිමාව සොයන්න.', [L('⅓ × 81 × 10'), L('= 270 cm³', '', 1)]),
  Wb('A pyramid has volume 400 cm³ and base side 10 cm. Find its height.', 'පිරමීඩයක පරිමාව 400 cm³ සහ පාදයේ පැත්ත 10 cm. එහි උස සොයන්න.', [L('⅓ × 100 × h = 400'), L('h = 12 cm', '', 1)]),
  Wb('A pyramid has base side 16 cm and slant height 17 cm. Find its volume.', 'පිරමීඩයක පාදයේ පැත්ත 16 cm සහ ඇල උස 17 cm. එහි පරිමාව සොයන්න.', [
    L('h² = 17² − 8² = 225'), L('h = 15 cm'), L('V = ⅓ × 256 × 15 = 1280 cm³', '', 1)]),
  Wb('A cube of side 6 cm and a pyramid with the same base have equal volumes. Find the height of the pyramid.', 'පැත්ත 6 cm වූ ඝනකයක සහ එම පාදයම ඇති පිරමීඩයක පරිමා සමාන ය. පිරමීඩයේ උස සොයන්න.', [
    L('⅓ × 36 × h = 216'), L('h = 18 cm', n2('Three times the cube height.', 'ඝනකයේ උස මෙන් තුන් ගුණයකි.'), 1)])
]);
EX11['u5-2'] = () => five([
  Vb('Volume of a cone with r = 7 cm and h = 12 cm.', 'r = 7 cm සහ h = 12 cm වූ කේතුවක පරිමාව.', 'solid3', { mode: 'coneV', r: 7, h: 12 }),
  Wb('Find the volume of a cone with r = 3.5 cm and h = 6 cm.', 'r = 3.5 cm සහ h = 6 cm වූ කේතුවක පරිමාව සොයන්න.', [L('⅓ × 22/7 × 12.25 × 6'), L('= 77 cm³', '', 1)]),
  Wb('A cone has volume 308 cm³ and radius 7 cm. Find its height.', 'කේතුවක පරිමාව 308 cm³ සහ අරය 7 cm. එහි උස සොයන්න.', [L('⅓ × 154 × h = 308'), L('h = 6 cm', '', 1)]),
  Wb('A cone has r = 5 cm and l = 13 cm. Find its volume (π = 3.14).', 'කේතුවක r = 5 cm සහ l = 13 cm. එහි පරිමාව සොයන්න (π = 3.14).', [
    L('h = √(169 − 25) = 12 cm'), L('V = ⅓ × 3.14 × 25 × 12'), L('= 314 cm³', '', 1)]),
  Wb('How many cones of radius 3.5 cm and height 6 cm can be filled from a cylinder of radius 7 cm and height 12 cm?', 'අරය 7 cm සහ උස 12 cm වූ සිලින්ඩරයකින් අරය 3.5 cm සහ උස 6 cm වූ කේතු කීයක් පිරවිය හැකි ද?', [
    L(B('cylinder = 22/7 × 49 × 12 = 1848', 'සිලින්ඩරය = 22/7 × 49 × 12 = 1848')), L(B('cone = 77', 'කේතුව = 77'), n2('From the example above.', 'ඉහත උදාහරණයෙන්.')), L('1848 ÷ 77 = 24', '', 1)])
]);
EX11['u5-3'] = () => five([
  Vb('Volume of a sphere with r = 3 cm.', 'r = 3 cm වූ ගෝලයක පරිමාව.', 'solid3', { mode: 'sphV', r: 3 }),
  Wb('Find the volume of a sphere of radius 21 cm.', 'අරය 21 cm වූ ගෝලයක පරිමාව සොයන්න.', [L('4/3 × 22/7 × 21³'), L('= 38 808 cm³', '', 1)]),
  Wb('Find the volume of a hemisphere of radius 7 cm.', 'අරය 7 cm වූ අර්ධ ගෝලයක පරිමාව සොයන්න.', [L('2/3 × 22/7 × 343'), L('≈ 718.67 cm³', '', 1)]),
  Wb('A sphere has volume 113 1/7 cm³. Find its radius.', 'ගෝලයක පරිමාව 113 1/7 cm³. එහි අරය සොයන්න.', [
    L('4/3 × 22/7 × r³ = 792/7'), L('r³ = 27'), L('r = 3 cm', '', 1)]),
  Wb('A metal sphere of radius 6 cm is melted into a cylinder of radius 4 cm. Find the height of the cylinder.', 'අරය 6 cm වූ ලෝහ ගෝලයක් උණු කර අරය 4 cm වූ සිලින්ඩරයක් සාදයි. සිලින්ඩරයේ උස සොයන්න.', [
    L('4/3 π × 6³ = π × 4² × h'), L('288π = 16πh', n2('π cancels.', 'π කැපී යයි.')), L('h = 18 cm', '', 1)])
]);

/* ======================= Unit 6: Binomial expressions ======================= */
EX11['u6-1'] = () => five([
  Vb('See why (a + b)³ = a³ + 3a²b + 3ab² + b³.', '(a + b)³ = a³ + 3a²b + 3ab² + b³ වන්නේ ඇයි දැයි බලන්න.', 'cubebin', { sign: 1 }),
  Wb('Expand (x + 2)³.', '(x + 2)³ ප්‍රසාරණය කරන්න.', [L('x³ + 3x²(2) + 3x(2²) + 2³'), L('= x³ + 6x² + 12x + 8', '', 1)]),
  Wb('Expand (2x + 1)³.', '(2x + 1)³ ප්‍රසාරණය කරන්න.', [L('(2x)³ + 3(2x)²(1) + 3(2x)(1)² + 1'), L('= 8x³ + 12x² + 6x + 1', '', 1)]),
  Wb('Find 11³ using (a + b)³.', '(a + b)³ භාවිතයෙන් 11³ සොයන්න.', [L('(10 + 1)³ = 1000 + 300 + 30 + 1'), L('= 1331', '', 1)]),
  Wb('If a + b = 5 and ab = 6, find a³ + b³.', 'a + b = 5 සහ ab = 6 නම් a³ + b³ සොයන්න.', [
    L('(a + b)³ = a³ + b³ + 3ab(a + b)'), L('125 = a³ + b³ + 3 × 6 × 5'), L('a³ + b³ = 125 − 90 = 35', '', 1)])
]);
EX11['u6-2'] = () => five([
  Vb('The pattern for (a − b)³.', '(a − b)³ සඳහා රටාව.', 'cubebin', { sign: -1 }),
  Wb('Expand (x − 3)³.', '(x − 3)³ ප්‍රසාරණය කරන්න.', [L('x³ − 3x²(3) + 3x(3²) − 3³'), L('= x³ − 9x² + 27x − 27', '', 1)]),
  Wb('Expand (2a − b)³.', '(2a − b)³ ප්‍රසාරණය කරන්න.', [L('8a³ − 3(4a²)b + 3(2a)b² − b³'), L('= 8a³ − 12a²b + 6ab² − b³', '', 1)]),
  Wb('Find 99³.', '99³ සොයන්න.', [L('(100 − 1)³'), L('= 1 000 000 − 30 000 + 300 − 1'), L('= 970 299', '', 1)]),
  Wb('Simplify (x + 1)³ − (x − 1)³.', '(x + 1)³ − (x − 1)³ සුළු කරන්න.', [
    L('(x³ + 3x² + 3x + 1) − (x³ − 3x² + 3x − 1)'), L('= 6x² + 2', n2('x³ and 3x cancel.', 'x³ සහ 3x කැපී යයි.'), 1)])
]);

/* ======================= Unit 7: Algebraic fractions ======================= */
EX11['u7-1'] = () => five([
  Wb('Simplify 2a/3 × 9/(4a).', '2a/3 × 9/(4a) සුළු කරන්න.', [L('= 18a / 12a'), L('= 3/2', n2('Cancel 6a.', '6a කපා හරින්න.'), 1)]),
  Wb('Simplify x²/y × y³/x.', 'x²/y × y³/x සුළු කරන්න.', [L('= x²y³ / (xy)'), L('= xy²', '', 1)]),
  Wb('Simplify (x + 1)/4 × 8/(x + 1)².', '(x + 1)/4 × 8/(x + 1)² සුළු කරන්න.', [L('= 8(x + 1) / 4(x + 1)²'), L('= 2/(x + 1)', '', 1)]),
  Wb('Simplify (x² − 4)/x × 3x/(x + 2).', '(x² − 4)/x × 3x/(x + 2) සුළු කරන්න.', [L('= (x + 2)(x − 2) × 3x / (x(x + 2))'), L('= 3(x − 2)', '', 1)]),
  Wb('Simplify (x² + 5x + 6)/(x² − 9) × (x − 3)/(x + 2).', '(x² + 5x + 6)/(x² − 9) × (x − 3)/(x + 2) සුළු කරන්න.', [
    L('(x + 2)(x + 3) / ((x + 3)(x − 3)) × (x − 3)/(x + 2)'), L('= 1', n2('Every factor cancels.', 'සියලු සාධක කැපී යයි.'), 1)])
]);
EX11['u7-2'] = () => five([
  Wb('Simplify 3/x ÷ 6/x².', '3/x ÷ 6/x² සුළු කරන්න.', [L('3/x × x²/6'), L('= x/2', '', 1)]),
  Wb('Simplify 4a/5 ÷ 2a²/15.', '4a/5 ÷ 2a²/15 සුළු කරන්න.', [L('4a/5 × 15/(2a²)'), L('= 6/a', '', 1)]),
  Wb('Simplify (x − 1)/6 ÷ (x − 1)/3.', '(x − 1)/6 ÷ (x − 1)/3 සුළු කරන්න.', [L('(x − 1)/6 × 3/(x − 1)'), L('= 1/2', '', 1)]),
  Wb('Simplify (x² − 1)/(2x) ÷ (x + 1)/(4x²).', '(x² − 1)/(2x) ÷ (x + 1)/(4x²) සුළු කරන්න.', [L('(x + 1)(x − 1)/(2x) × 4x²/(x + 1)'), L('= 2x(x − 1)', '', 1)]),
  Wb('Simplify (a² − ab)/b² ÷ (a − b)/b.', '(a² − ab)/b² ÷ (a − b)/b සුළු කරන්න.', [L('a(a − b)/b² × b/(a − b)'), L('= a/b', '', 1)])
]);

/* ======================= Unit 8: Areas between parallel lines ======================= */
EX11['u8-1'] = () => five([
  Vb('Two triangles on the same base between the same parallels.', 'එකම ආධාරකය මත එකම සමාන්තර රේඛා අතර ත්‍රිකෝණ දෙකක්.', 'shear', { mode: 'tris' }),
  Wb('Parallel lines are 6 cm apart. Find the area of a triangle with base 8 cm on one line and apex on the other.', 'සමාන්තර රේඛා දෙකක් අතර දුර 6 cm. එක් රේඛාවක ආධාරකය 8 cm ද අනෙක් රේඛාවේ ශීර්ෂය ද ඇති ත්‍රිකෝණයක වර්ගඵලය සොයන්න.', [L('½ × 8 × 6'), L('= 24 cm²', '', 1)]),
  Wb('A parallelogram between the same parallels has base 8 cm. Find its area.', 'එම සමාන්තර රේඛා අතර සමාන්තරාස්‍රයක ආධාරකය 8 cm. එහි වර්ගඵලය සොයන්න.', [L('8 × 6'), L('= 48 cm²', '', 1)]),
  Wb('Are triangles ABC and ABD on the same base AB between the same parallels if CD ∥ AB?', 'CD ∥ AB නම් ABC සහ ABD ත්‍රිකෝණ AB ආධාරකය මත එකම සමාන්තර රේඛා අතර පිහිටයි ද?', [
    L(B('common base AB', 'පොදු ආධාරකය AB')), L(B('C and D on a line ∥ AB', 'C සහ D, AB ට සමාන්තර රේඛාවක් මත')), L(B('Yes', 'ඔව්'), '', 1)]),
  Wb('A rectangle 10 cm × 4 cm and a parallelogram share a base of 10 cm between the same parallels. Find the parallelogram\'s area.', '10 cm × 4 cm ඍජුකෝණාස්‍රයක් සහ සමාන්තරාස්‍රයක් එකම සමාන්තර රේඛා අතර 10 cm ආධාරකය බෙදා ගනී. සමාන්තරාස්‍රයේ වර්ගඵලය සොයන්න.', [
    L(B('same height 4 cm', 'එකම උස 4 cm')), L('10 × 4 = 40 cm²', '', 1)])
]);
EX11['u8-2'] = () => five([
  Vb('Slide a parallelogram along its parallels.', 'සමාන්තරාස්‍රයක් එහි සමාන්තර රේඛා දිගේ ලිස්සා යවන්න.', 'shear', { mode: 'para' }),
  Wb('ABCD and ABEF are parallelograms on base AB = 9 cm. Area ABCD = 54 cm². Find area ABEF.', 'ABCD සහ ABEF සමාන්තරාස්‍ර AB = 9 cm ආධාරකය මත ඇත. ABCD වර්ගඵලය = 54 cm². ABEF වර්ගඵලය සොයන්න.', [
    L(B('same base, same parallels', 'එකම ආධාරකය, එකම සමාන්තර රේඛා')), L(B('area ABEF = 54 cm²', 'ABEF වර්ගඵලය = 54 cm²'), '', 1)]),
  Wb('In the same figure, find the distance between the parallels.', 'එම රූපයේම සමාන්තර රේඛා අතර දුර සොයන්න.', [L('9 × h = 54'), L('h = 6 cm', '', 1)]),
  Wb('A parallelogram has sides 12 cm and 7 cm, and height 5 cm on the 12 cm side. Find the height on the 7 cm side.', 'සමාන්තරාස්‍රයක පාද 12 cm සහ 7 cm වන අතර 12 cm පාදයට උස 5 cm. 7 cm පාදයට උස සොයන්න.', [
    L(B('area = 12 × 5 = 60', 'වර්ගඵලය = 12 × 5 = 60')), L('7 × h = 60'), L('h ≈ 8.57 cm', '', 1)]),
  Wb('Prove that parallelograms ABCD and ABEF (same base, between AB and line DE) have equal areas.', 'ABCD සහ ABEF සමාන්තරාස්‍ර (එකම ආධාරකය, AB සහ DE රේඛාව අතර) වර්ගඵලයෙන් සමාන බව සාධනය කරන්න.', [
    L('△ADF ≡ △BCE', n2('AD = BC, AF = BE and ∠DAF = ∠CBE (corresponding angles).', 'AD = BC, AF = BE සහ ∠DAF = ∠CBE (අනුරූප කෝණ).')),
    L('ABCD = ABED − △BCE', n2('Remove one triangle from the trapezium.', 'ත්‍රපීසියමෙන් එක් ත්‍රිකෝණයක් ඉවත් කරන්න.')),
    L('ABEF = ABED − △ADF'), L(B('area ABCD = area ABEF', 'වර්ගඵලය ABCD = වර්ගඵලය ABEF'), '', 1)])
]);
EX11['u8-3'] = () => five([
  Vb('A triangle is half the parallelogram.', 'ත්‍රිකෝණය සමාන්තරාස්‍රයෙන් අඩකි.', 'shear', { mode: 'tri' }),
  Wb('Parallelogram ABCD has area 60 cm². E is on DC. Find the area of △ABE.', 'ABCD සමාන්තරාස්‍රයේ වර්ගඵලය 60 cm². E, DC මත ඇත. △ABE හි වර්ගඵලය සොයන්න.', [L('△ABE = ½ × ABCD'), L('= 30 cm²', '', 1)]),
  Wb('△PQR has area 18 cm². A parallelogram on QR between the same parallels has what area?', '△PQR හි වර්ගඵලය 18 cm². QR මත එකම සමාන්තර රේඛා අතර ඇති සමාන්තරාස්‍රයක වර්ගඵලය කීය ද?', [L(B('parallelogram = 2 × 18', 'සමාන්තරාස්‍රය = 2 × 18')), L('= 36 cm²', '', 1)]),
  Wb('In parallelogram ABCD, find the ratio area △ABC : area ABCD.', 'ABCD සමාන්තරාස්‍රයේ △ABC වර්ගඵලය : ABCD වර්ගඵලය අනුපාතය සොයන්න.', [L(B('AC is a diagonal', 'AC විකර්ණයකි')), L('1 : 2', '', 1)]),
  Wb('P is any point inside parallelogram ABCD. Show that △PAB + △PCD = ½ ABCD.', 'P යනු ABCD සමාන්තරාස්‍රය තුළ ඕනෑම ලක්ෂ්‍යයකි. △PAB + △PCD = ½ ABCD බව පෙන්වන්න.', [
    L('△PAB = ½ × AB × h₁'), L('△PCD = ½ × DC × h₂'), L('= ½ × AB × (h₁ + h₂)', n2('AB = DC and h₁ + h₂ is the height of ABCD.', 'AB = DC සහ h₁ + h₂ යනු ABCD හි උසයි.')), L('= ½ ABCD', '', 1)])
]);
EX11['u8-4'] = () => five([
  Vb('Equal triangles on the same base.', 'එකම ආධාරකය මත සමාන ත්‍රිකෝණ.', 'shear', { mode: 'tris' }),
  Wb('△ABC has area 20 cm². D is on a line through C parallel to AB. Find area △ABD.', '△ABC හි වර්ගඵලය 20 cm². D, C හරහා AB ට සමාන්තර රේඛාවක් මත ඇත. △ABD හි වර්ගඵලය සොයන්න.', [L(B('same base AB, same parallels', 'එකම ආධාරකය AB, එකම සමාන්තර රේඛා')), L('= 20 cm²', '', 1)]),
  Wb('In trapezium ABCD (AB ∥ DC) the diagonals meet at O. Show that △AOD = △BOC.', 'ABCD ත්‍රපීසියමේ (AB ∥ DC) විකර්ණ O හිදී හමු වේ. △AOD = △BOC බව පෙන්වන්න.', [
    L('△ABD = △ABC', n2('Same base AB, between the parallels AB and DC.', 'එකම ආධාරකය AB, AB සහ DC සමාන්තර රේඛා අතර.')),
    L('△ABD − △AOB = △ABC − △AOB', n2('Subtract the common part.', 'පොදු කොටස අඩු කරන්න.')), L('△AOD = △BOC', '', 1)]),
  Wb('△ABC and △ABD are equal in area and on the same side of AB. What can you say about CD?', '△ABC සහ △ABD වර්ගඵලයෙන් සමාන වන අතර AB හි එකම පැත්තේ ඇත. CD ගැන කුමක් කිව හැකි ද?', [
    L(B('converse of the theorem', 'ප්‍රමේයයේ විලෝමය')), L('CD ∥ AB', '', 1)]),
  Wb('D is the mid-point of BC in △ABC. Show that AD divides the triangle into two equal areas.', '△ABC හි BC හි මධ්‍ය ලක්ෂ්‍යය D වේ. AD ත්‍රිකෝණය සමාන වර්ගඵල දෙකකට බෙදන බව පෙන්වන්න.', [
    L('BD = DC'), L(B('same height from A', 'A සිට එකම උස')), L('△ABD = △ADC', '', 1)])
]);

/* ======================= Unit 9: Percentages ======================= */
const loanEx = (P, n, yr) => {
  const m = yr / 12, per = P / n, unit = per * m / 100, mu = n * (n + 1) / 2, I = unit * mu;
  return [L(`${B('monthly rate', 'මාසික අනුපාතිකය')} = ${yr}% ÷ 12 = ${fmt(m, 2)}%`),
    L(`${B('per month', 'මාසයකට')} = ${P} ÷ ${n} = ${fmt(per, 2)}`, n2('The part of the loan repaid each month.', 'සෑම මාසයකම ගෙවන ණය කොටස.')),
    L(`${B('month units', 'මාස ඒකක')} = ${n}(${n + 1})/2 = ${mu}`),
    L(`${B('interest', 'පොලිය')} = ${fmt(per, 2)} × ${fmt(m, 2)}/100 × ${mu} = ${fmt(I, 2)}`),
    L(`${B('instalment', 'වාරිකය')} = (${P} + ${fmt(I, 2)}) ÷ ${n} = ${fmt((P + I) / n, 2)}`, '', 1)];
};
EX11['u9-1'] = () => five([
  Vb('Interest on a reducing balance, month by month.', 'මාසයෙන් මාසයට හීනවන ශේෂය මත පොලිය.', 'bars', CONTENT11('u9-1').p),
  Wb('Find the number of month units for a loan repaid in 10 instalments.', 'වාරික 10 කින් ගෙවන ණයක් සඳහා මාස ඒකක ගණන සොයන්න.', [L('10 + 9 + … + 1'), L('= 10 × 11 ÷ 2'), L('= 55', '', 1)]),
  Wb('Rs 12 000 at 18% a year, repaid in 12 months. Find the monthly instalment.', 'වසරකට 18% බැගින් රු. 12 000 ක් මාස 12 කින් ගෙවයි. මාසික වාරිකය සොයන්න.', loanEx(12000, 12, 18)),
  Wb('Rs 50 000 at 12% a year, repaid in 10 months. Find the instalment.', 'වසරකට 12% බැගින් රු. 50 000 ක් මාස 10 කින් ගෙවයි. වාරිකය සොයන්න.', loanEx(50000, 10, 12)),
  Wb('A loan of Rs 24 000 in 8 instalments costs Rs 1080 in interest. Find the annual rate.', 'වාරික 8 කින් ගෙවන රු. 24 000 ක ණයකට පොලිය රු. 1080 කි. වාර්ෂික පොලී අනුපාතිකය සොයන්න.', [
    L(B('per month = 3000,  month units = 36', 'මාසයකට = 3000,  මාස ඒකක = 36')), L('3000 × r/100 × 36 = 1080'), L(B('r = 1% a month', 'r = 1% මාසයකට')), L(B('= 12% a year', '= 12% වසරකට'), '', 1)])
]);
const ciEx = (P, r, n) => {
  const lines = [L(`${B('year', 'වසර')} 0: ${fmt(P, 2)}`)];
  let A = P;
  for (let y = 1; y <= n; y++) { const I = A * r / 100; A += I; lines.push(L(`${B('year', 'වසර')} ${y}: + ${fmt(I, 2)} → ${fmt(A, 2)}`)); }
  lines.push(L(`${B('compound interest', 'වැල් පොලිය')} = ${fmt(A - P, 2)}`, '', 1));
  return lines;
};
EX11['u9-2'] = () => five([
  Vb('Compound interest year by year.', 'වසරින් වසර වැල් පොලිය.', 'bars', CONTENT11('u9-2').p),
  Wb('Rs 5000 at 10% compound interest for 2 years. Find the amount.', 'රු. 5000 ක් 10% වැල් පොලියට වසර 2 කට. මුදල සොයන්න.', ciEx(5000, 10, 2)),
  Wb('Rs 8000 at 5% compound interest for 3 years. Find the interest.', 'රු. 8000 ක් 5% වැල් පොලියට වසර 3 කට. පොලිය සොයන්න.', ciEx(8000, 5, 3)),
  Wb('Rs 20 000 at 12% a year, compounded every 6 months, for 1 year. Find the amount.', 'මාස 6 කට වරක් පොලිය එකතු වන සේ වසරකට 12% බැගින් රු. 20 000 ක් වසර 1 කට. මුදල සොයන්න.', [
    L(B('6% per half year', '6% අර්ධ වර්ෂයකට'), n2('12% a year = 6% for each half year.', 'වසරකට 12% = සෑම අර්ධ වර්ෂයකටම 6%.')),
    L('20 000 → 21 200'), L('21 200 → 22 472'), L(B('amount = Rs 22 472', 'මුදල = රු. 22 472'), '', 1)]),
  Wb('Compare simple and compound interest on Rs 10 000 at 8% for 2 years.', 'රු. 10 000 ක් 8% බැගින් වසර 2 කට සුළු පොලිය සහ වැල් පොලිය සසඳන්න.', [
    L(B('simple = 10 000 × 8 × 2 / 100 = 1600', 'සුළු පොලිය = 10 000 × 8 × 2 / 100 = 1600')), L(B('compound: 10 800 → 11 664, interest 1664', 'වැල් පොලිය: 10 800 → 11 664, පොලිය 1664')), L(B('difference = Rs 64', 'වෙනස = රු. 64'), n2('Interest on the first year\'s interest: 8% of 800.', 'පළමු වසරේ පොලිය මත පොලිය: 800 න් 8%.'), 1)])
]);

/* ======================= Unit 10: Share market ======================= */
EX11['u10-1'] = () => five([
  Vb('Shares and dividends.', 'කොටස් හා ලාභාංශ.', 'flow', CONTENT11('u10-1').p),
  Wb('How many Rs 20 shares can Rs 40 000 buy?', 'රු. 40 000 කින් රු. 20 බැගින් වූ කොටස් කීයක් මිලදී ගත හැකි ද?', [L('40 000 ÷ 20'), L('= 2000', '', 1)]),
  Wb('An investor owns 1500 shares. The annual dividend is Rs 2.50 per share. Find the dividend income.', 'ආයෝජකයෙකුට කොටස් 1500 ක් ඇත. වාර්ෂික ලාභාංශය කොටසකට රු. 2.50 කි. ලාභාංශ ආදායම සොයන්න.', [L('1500 × 2.50'), L(B('= Rs 3750', '= රු. 3750'), '', 1)]),
  Wb('Rs 60 000 buys shares at Rs 30. The dividend is Rs 4.50 per share. Find the annual income and the percentage return.', 'රු. 60 000 කින් රු. 30 බැගින් කොටස් මිලදී ගනී. ලාභාංශය කොටසකට රු. 4.50 කි. වාර්ෂික ආදායම සහ ප්‍රතිලාභ ප්‍රතිශතය සොයන්න.', [
    L(B('shares = 2000', 'කොටස් = 2000')), L(B('income = 2000 × 4.50 = 9000', 'ආදායම = 2000 × 4.50 = 9000')), L('9000 ÷ 60 000 × 100 = 15%', '', 1)]),
  Wb('What amount must be invested in Rs 25 shares paying Rs 2 per share to earn Rs 8000 a year?', 'කොටසකට රු. 2 ලාභාංශ ගෙවන රු. 25 කොටස්වලින් වසරකට රු. 8000 ක් උපයා ගැනීමට කොපමණ මුදලක් ආයෝජනය කළ යුතු ද?', [
    L(B('shares = 8000 ÷ 2 = 4000', 'කොටස් = 8000 ÷ 2 = 4000')), L(B('investment = 4000 × 25', 'ආයෝජනය = 4000 × 25')), L(B('= Rs 100 000', '= රු. 100 000'), '', 1)])
]);
EX11['u10-2'] = () => five([
  Vb('Buying and selling at market price.', 'වෙළෙඳපොළ මිලට මිලදී ගැනීම හා විකිණීම.', 'flow', CONTENT11('u10-2').p),
  Wb('500 shares bought at Rs 40 are sold at Rs 46. Find the capital gain.', 'රු. 40 ට මිලදී ගත් කොටස් 500 ක් රු. 46 ට විකුණයි. ප්‍රාග්ධන ලාභය සොයන්න.', [L('(46 − 40) × 500'), L(B('= Rs 3000', '= රු. 3000'), '', 1)]),
  Wb('2000 shares bought at Rs 15 are sold at Rs 12. Find the capital loss.', 'රු. 15 ට මිලදී ගත් කොටස් 2000 ක් රු. 12 ට විකුණයි. ප්‍රාග්ධන අලාභය සොයන්න.', [L('(15 − 12) × 2000'), L(B('= Rs 6000 loss', '= රු. 6000 අලාභය'), '', 1)]),
  Wb('Rs 45 000 buys shares at Rs 18. After receiving a dividend of Rs 1.20 per share, they are sold at Rs 21. Find the total income.', 'රු. 45 000 කින් රු. 18 බැගින් කොටස් මිලදී ගනී. කොටසකට රු. 1.20 ලාභාංශ ලැබීමෙන් පසු ඒවා රු. 21 ට විකුණයි. මුළු ආදායම සොයන්න.', [
    L(B('shares = 2500', 'කොටස් = 2500')), L(B('dividend = 2500 × 1.20 = 3000', 'ලාභාංශය = 2500 × 1.20 = 3000')), L(B('gain = 2500 × 3 = 7500', 'ලාභය = 2500 × 3 = 7500')), L(B('total = Rs 10 500', 'එකතුව = රු. 10 500'), '', 1)]),
  Wb('Shares bought at Rs 50 must be sold at what price to make a 20% gain?', 'රු. 50 ට මිලදී ගත් කොටස් 20% ලාභයක් ලැබීමට කුමන මිලකට විකිණිය යුතු ද?', [L('50 × 1.2'), L(B('= Rs 60', '= රු. 60'), '', 1)])
]);

/* ======================= Unit 11: Midpoint theorem ======================= */
EX11['u11-1'] = () => five([
  Vb('The midpoint theorem.', 'මධ්‍ය ලක්ෂ්‍ය ප්‍රමේයය.', 'midpt', { mode: 'thm' }),
  Wb('D and E are mid-points of AB and AC. BC = 14 cm. Find DE.', 'D සහ E යනු AB සහ AC හි මධ්‍ය ලක්ෂ්‍ය වේ. BC = 14 cm. DE සොයන්න.', [L('DE = ½ BC'), L('= 7 cm', '', 1)]),
  Wb('DE = 4.5 cm joins the mid-points of PQ and PR. Find QR.', 'PQ සහ PR හි මධ්‍ය ලක්ෂ්‍ය යා කරන DE = 4.5 cm. QR සොයන්න.', [L('QR = 2 × DE'), L('= 9 cm', '', 1)]),
  Wb('The mid-points of the sides of a triangle with sides 8, 10 and 12 cm are joined. Find the perimeter of the new triangle.', 'පාද 8, 10 සහ 12 cm වූ ත්‍රිකෝණයක පාදවල මධ්‍ය ලක්ෂ්‍ය යා කරයි. නව ත්‍රිකෝණයේ පරිමිතිය සොයන්න.', [
    L(B('each side = half a side', 'සෑම පාදයක්ම පාදයකින් අඩකි')), L('4 + 5 + 6'), L('= 15 cm', '', 1)]),
  Wb('ABCD is a quadrilateral with AC = 16 cm and BD = 10 cm. Find the perimeter of the figure joining the mid-points of its sides.', 'ABCD චතුරස්‍රයේ AC = 16 cm සහ BD = 10 cm. එහි පාදවල මධ්‍ය ලක්ෂ්‍ය යා කළ රූපයේ පරිමිතිය සොයන්න.', [
    L(B('two sides = ½AC, two sides = ½BD', 'පාද දෙකක් = ½AC, පාද දෙකක් = ½BD')), L('8 + 8 + 5 + 5'), L('= 26 cm', '', 1)])
]);
EX11['u11-2'] = () => five([
  Vb('A proof using a parallelogram.', 'සමාන්තරාස්‍රයක් භාවිත කරන සාධනයක්.', 'midpt', { mode: 'proof' }),
  Wb('In the proof, why is △ADE ≡ △CFE?', 'සාධනයේදී △ADE ≡ △CFE වන්නේ ඇයි?', [L('AE = EC'), L('DE = EF'), L('∠AED = ∠CEF', n2('Vertically opposite angles.', 'ප්‍රතිමුඛ කෝණ.')), L(B('SAS', 'පා.කෝ.පා.'), '', 1)]),
  Wb('Why is CF ∥ AB in the proof?', 'සාධනයේදී CF ∥ AB වන්නේ ඇයි?', [L('∠DAE = ∠FCE'), L(B('equal alternate angles', 'සමාන ඒකාන්තර කෝණ')), L('CF ∥ AD', '', 1)]),
  Wb('Why is DBCF a parallelogram?', 'DBCF සමාන්තරාස්‍රයක් වන්නේ ඇයි?', [L('CF = AD = DB'), L('CF ∥ DB'), L(B('one pair of opposite sides equal and parallel', 'එක් සම්මුඛ පාද යුගලයක් සමාන හා සමාන්තර'), '', 1)]),
  Wb('Use the theorem: in △ABC, D, E, F are mid-points of AB, BC, CA. Show that ADEF is a parallelogram.', 'ප්‍රමේයය භාවිත කරන්න: △ABC හි D, E, F යනු AB, BC, CA හි මධ්‍ය ලක්ෂ්‍ය වේ. ADEF සමාන්තරාස්‍රයක් බව පෙන්වන්න.', [
    L('DE ∥ AC', n2('D, E are mid-points of AB, BC.', 'D, E යනු AB, BC හි මධ්‍ය ලක්ෂ්‍ය වේ.')),
    L('EF ∥ AB', n2('E, F are mid-points of BC, CA.', 'E, F යනු BC, CA හි මධ්‍ය ලක්ෂ්‍ය වේ.')),
    L(B('both pairs of opposite sides parallel', 'සම්මුඛ පාද යුගල දෙකම සමාන්තර')), L(B('ADEF is a parallelogram', 'ADEF සමාන්තරාස්‍රයකි'), '', 1)])
]);
EX11['u11-3'] = () => five([
  Vb('The converse of the midpoint theorem.', 'මධ්‍ය ලක්ෂ්‍ය ප්‍රමේයයේ විලෝමය.', 'midpt', { mode: 'conv' }),
  Wb('D is the mid-point of AB and DE ∥ BC meets AC at E. AC = 12 cm. Find AE.', 'D යනු AB හි මධ්‍ය ලක්ෂ්‍යය වන අතර DE ∥ BC, AC, E හිදී හමු වේ. AC = 12 cm. AE සොයන්න.', [L('AE = EC'), L('= 6 cm', '', 1)]),
  Wb('In the same figure, BC = 9 cm. Find DE.', 'එම රූපයේම BC = 9 cm. DE සොයන්න.', [L(B('E is the mid-point, so the theorem applies', 'E මධ්‍ය ලක්ෂ්‍යය බැවින් ප්‍රමේයය යෙදේ')), L('DE = 4.5 cm', '', 1)]),
  Wb('In trapezium ABCD (AB ∥ DC), E is the mid-point of AD. A line through E parallel to AB meets BC at F. AB = 10, DC = 6. Find EF.', 'ABCD ත්‍රපීසියමේ (AB ∥ DC) AD හි මධ්‍ය ලක්ෂ්‍යය E වේ. E හරහා AB ට සමාන්තර රේඛාවක් BC, F හිදී හමු වේ. AB = 10, DC = 6. EF සොයන්න.', [
    L(B('join DB; EF meets it at G', 'DB යා කරන්න; EF එය G හිදී හමු වේ')), L('EG = ½ AB = 5', n2('In △ABD.', '△ABD හි.')), L('GF = ½ DC = 3', n2('In △BCD; G is the mid-point of DB.', '△BCD හි; G යනු DB හි මධ්‍ය ලක්ෂ්‍යයයි.')), L('EF = 8', '', 1)]),
  Wb('Show that the line through the mid-point of one diagonal of a parallelogram, parallel to a side, passes through the mid-point of the opposite side.', 'සමාන්තරාස්‍රයක එක් විකර්ණයක මධ්‍ය ලක්ෂ්‍යය හරහා පාදයකට සමාන්තරව ඇඳි රේඛාව සම්මුඛ පාදයේ මධ්‍ය ලක්ෂ්‍යය හරහා යන බව පෙන්වන්න.', [
    L(B('the diagonals bisect each other at O', 'විකර්ණ O හිදී එකිනෙක සමච්ඡේදනය කරයි')), L(B('in the triangle formed, apply the converse', 'සෑදෙන ත්‍රිකෝණයේ විලෝමය යොදන්න')), L(B('the line bisects the side', 'රේඛාව පාදය සමච්ඡේදනය කරයි'), '', 1)])
]);

/* ======================= Unit 12: Graphs ======================= */
const FG = (f, range, caps, at, extra) => ({ viz: 'fgraph', p: { f, range, caps, at, ...(extra || {}) } });
EX11['u12-1'] = () => five([
  Vb('Solve y = 2x − 1 and y = −x + 5 graphically.', 'y = 2x − 1 සහ y = −x + 5 ප්‍රස්තාරිකව විසඳන්න.', 'fgraph', CONTENT11('u12-1').p),
  { q: B('Solve y = x + 1 and y = 3 − x graphically.', 'y = x + 1 සහ y = 3 − x ප්‍රස්තාරිකව විසඳන්න.'), v: FG([0, 1, 1], [-2, 4, -2, 5], [B('Draw y = x + 1.', 'y = x + 1 අඳින්න.'), B('Draw y = 3 − x.', 'y = 3 − x අඳින්න.'), B('They meet at (1, 2): x = 1, y = 2.', 'ඒවා (1, 2) හිදී හමු වේ: x = 1, y = 2.')], { curve: 0, g: 1, inter: 2 }, { g: [0, -1, 3], pts: false, label: 'y = x + 1', label2: 'y = 3 − x' }) },
  { q: B('Solve x + y = 4 and y = 2x + 1 graphically.', 'x + y = 4 සහ y = 2x + 1 ප්‍රස්තාරිකව විසඳන්න.'), v: FG([0, -1, 4], [-1, 4, -1, 6], [B('Draw x + y = 4, that is y = −x + 4.', 'x + y = 4, එනම් y = −x + 4 අඳින්න.'), B('Draw y = 2x + 1.', 'y = 2x + 1 අඳින්න.'), B('They meet at (1, 3).', 'ඒවා (1, 3) හිදී හමු වේ.')], { curve: 0, g: 1, inter: 2 }, { g: [0, 2, 1], pts: false, label: 'y = −x + 4', label2: 'y = 2x + 1' }) },
  { q: B('Where does y = x² − 1 meet y = x + 1?', 'y = x² − 1, y = x + 1 හමු වන්නේ කොහි ද?'), v: FG([1, 0, -1], [-2, 3, -2, 5], [B('Draw y = x² − 1.', 'y = x² − 1 අඳින්න.'), B('Draw y = x + 1.', 'y = x + 1 අඳින්න.'), B('They meet at (−1, 0) and (2, 3).', 'ඒවා (−1, 0) සහ (2, 3) හිදී හමු වේ.')], { curve: 0, g: 1, inter: 2 }, { g: [0, 1, 1], pts: false, label: 'y = x² − 1', label2: 'y = x + 1' }) },
  Wb('Check the solution (2, 3) of 3x − y = 3 and x + y = 5.', '3x − y = 3 සහ x + y = 5 හි විසඳුම (2, 3) සත්‍යාපනය කරන්න.', [L('3(2) − 3 = 3 ✓'), L('2 + 3 = 5 ✓'), L(B('(2, 3) satisfies both', '(2, 3) දෙකම තෘප්ත කරයි'), '', 1)])
]);
EX11['u12-2'] = () => five([
  Vb('Graph of y = x² − 2x − 3.', 'y = x² − 2x − 3 හි ප්‍රස්තාරය.', 'fgraph', CONTENT11('u12-2').p),
  { q: B('Draw y = x² + 2x − 3 and find its minimum point.', 'y = x² + 2x − 3 ඇඳ එහි අවම ලක්ෂ්‍යය සොයන්න.'), v: FG([1, 2, -3], [-4, 2, -5, 6], [B('Plot points.', 'ලක්ෂ්‍ය ලකුණු කරන්න.'), B('Draw the curve.', 'වක්‍රය අඳින්න.'), B('Axis x = −1, minimum point (−1, −4).', 'අක්ෂය x = −1, අවම ලක්ෂ්‍යය (−1, −4).'), B('Roots −3 and 1.', 'මූල −3 සහ 1.')], { pts: 0, curve: 1, axis: 2, turn: 2.5, roots: 3 }, { label: 'y = x² + 2x − 3' }) },
  { q: B('Draw y = −x² + 4x and find its maximum.', 'y = −x² + 4x ඇඳ එහි උපරිමය සොයන්න.'), v: FG([-1, 4, 0], [-1, 5, -5, 6], [B('Plot points.', 'ලක්ෂ්‍ය ලකුණු කරන්න.'), B('Draw the curve: it opens downwards.', 'වක්‍රය අඳින්න: එය පහළට විවෘත වේ.'), B('Axis x = 2, maximum point (2, 4).', 'අක්ෂය x = 2, උපරිම ලක්ෂ්‍යය (2, 4).')], { pts: 0, curve: 1, axis: 2, turn: 2.5 }, { label: 'y = −x² + 4x' }) },
  { q: B('Use the graph of y = 2x² − 4x − 1 to solve 2x² − 4x − 1 = 0.', 'y = 2x² − 4x − 1 හි ප්‍රස්තාරය භාවිතයෙන් 2x² − 4x − 1 = 0 විසඳන්න.'), v: FG([2, -4, -1], [-1, 3, -4, 7], [B('Plot points.', 'ලක්ෂ්‍ය ලකුණු කරන්න.'), B('Draw the curve.', 'වක්‍රය අඳින්න.'), B('Read where it meets the x-axis: x ≈ −0.22 and x ≈ 2.22.', 'එය x-අක්ෂය හමු වන තැන කියවන්න: x ≈ −0.22 සහ x ≈ 2.22.')], { pts: 0, curve: 1, roots: 2 }, { label: 'y = 2x² − 4x − 1' }) },
  Wb('Find the axis of symmetry and the turning point of y = 2x² − 8x + 5.', 'y = 2x² − 8x + 5 හි සමමිති අක්ෂය සහ හැරුම් ලක්ෂ්‍යය සොයන්න.', [
    L('x = −b/2a = 8/4 = 2'), L('y = 8 − 16 + 5 = −3'), L(B('minimum point (2, −3)', 'අවම ලක්ෂ්‍යය (2, −3)'), '', 1)])
]);
EX11['u12-3'] = () => five([
  Vb('Graph of y = −(x + 2)² + 3.', 'y = −(x + 2)² + 3 හි ප්‍රස්තාරය.', 'fgraph', CONTENT11('u12-3').p),
  { q: B('Sketch y = (x − 1)² − 4.', 'y = (x − 1)² − 4 හි දළ සටහන අඳින්න.'), v: FG([1, -2, -3], [-2, 4, -5, 6], [B('This is y = x² moved 1 right and 4 down.', 'මෙය y = x² ඒකක 1 ක් දකුණට සහ 4 ක් පහළට ගෙන ගිය ප්‍රස්තාරයයි.'), B('Draw the curve.', 'වක්‍රය අඳින්න.'), B('Turning point (1, −4), a minimum. Axis x = 1.', 'හැරුම් ලක්ෂ්‍යය (1, −4), අවම ලක්ෂ්‍යයකි. අක්ෂය x = 1.')], { pts: 0, curve: 1, axis: 2, turn: 2.5 }, { label: 'y = (x − 1)² − 4' }) },
  Wb('Write the turning point and axis of y = (x + 3)² + 2.', 'y = (x + 3)² + 2 හි හැරුම් ලක්ෂ්‍යය සහ අක්ෂය ලියන්න.', [L('b = 3, c = 2'), L(B('turning point (−3, 2), minimum', 'හැරුම් ලක්ෂ්‍යය (−3, 2), අවම')), L('x = −3', '', 1)]),
  Wb('Write the maximum value of y = −(x − 4)² + 7.', 'y = −(x − 4)² + 7 හි උපරිම අගය ලියන්න.', [L(B('the squared term is never negative', 'වර්ග පදය කිසිදා සෘණ නොවේ')), L(B('maximum when x = 4', 'x = 4 විට උපරිමය')), L(B('maximum value 7', 'උපරිම අගය 7'), '', 1)]),
  Wb('Find the roots of (x − 1)² − 9 = 0.', '(x − 1)² − 9 = 0 හි මූල සොයන්න.', [L('(x − 1)² = 9'), L('x − 1 = ±3'), L(B('x = 4  or  x = −2', 'x = 4  හෝ  x = −2'), '', 1)])
]);
EX11['u12-4'] = () => five([
  Vb('Graph of y = (x + 2)(x − 4).', 'y = (x + 2)(x − 4) හි ප්‍රස්තාරය.', 'fgraph', CONTENT11('u12-4').p),
  { q: B('Sketch y = (x − 1)(x − 5).', 'y = (x − 1)(x − 5) හි දළ සටහන අඳින්න.'), v: FG([1, -6, 5], [-1, 7, -5, 8], [B('Roots x = 1 and x = 5.', 'මූල x = 1 සහ x = 5.'), B('Draw the curve through them.', 'ඒවා හරහා වක්‍රය අඳින්න.'), B('Axis x = 3, minimum (3, −4).', 'අක්ෂය x = 3, අවම (3, −4).')], { pts: 0, roots: 0.5, curve: 1, axis: 2, turn: 2.5 }, { label: 'y = (x − 1)(x − 5)' }) },
  { q: B('Sketch y = −(x + 1)(x − 3).', 'y = −(x + 1)(x − 3) හි දළ සටහන අඳින්න.'), v: FG([-1, 2, 3], [-2, 4, -5, 6], [B('Roots x = −1 and x = 3.', 'මූල x = −1 සහ x = 3.'), B('Negative sign: the curve opens downwards.', 'සෘණ ලකුණ: වක්‍රය පහළට විවෘත වේ.'), B('Axis x = 1, maximum (1, 4).', 'අක්ෂය x = 1, උපරිම (1, 4).')], { pts: 0, roots: 0.5, curve: 1, axis: 2, turn: 2.5 }, { label: 'y = −(x + 1)(x − 3)' }) },
  Wb('For y = (x + 3)(x − 1), find the roots, axis and turning point.', 'y = (x + 3)(x − 1) සඳහා මූල, අක්ෂය සහ හැරුම් ලක්ෂ්‍යය සොයන්න.', [L(B('roots −3, 1', 'මූල −3, 1')), L('x = (−3 + 1)/2 = −1'), L('y = (2)(−2) = −4'), L(B('minimum (−1, −4)', 'අවම (−1, −4)'), '', 1)]),
  Wb('Find the y-intercept of y = (x − 2)(x + 5).', 'y = (x − 2)(x + 5) හි y-අන්තඃඛණ්ඩය සොයන්න.', [L('x = 0'), L('y = (−2)(5)'), L('= −10', '', 1)])
]);

/* ======================= Unit 13: Equations ======================= */
EX11['u13-1'] = () => five([
  Wb('Solve x/2 + y = 5 and x − y = 1.', 'x/2 + y = 5 සහ x − y = 1 විසඳන්න.', [L('x + 2y = 10', n2('× 2.', '× 2.')), L('x − y = 1'), L('3y = 9  ⇒  y = 3'), L('x = 4', '', 1)]),
  Wb('Solve x/3 + y/2 = 3 and x − y = 4.', 'x/3 + y/2 = 3 සහ x − y = 4 විසඳන්න.', [L('2x + 3y = 18', n2('× 6.', '× 6.')), L('2x − 2y = 8'), L('5y = 10  ⇒  y = 2'), L('x = 6', '', 1)]),
  Wb('Solve x/4 − y/3 = 1 and x/2 + y/3 = 5.', 'x/4 − y/3 = 1 සහ x/2 + y/3 = 5 විසඳන්න.', [L(B('add: 3x/4 = 6', 'එකතු කරන්න: 3x/4 = 6')), L('x = 8'), L('y/3 = 1  ⇒  y = 3', '', 1)]),
  Wb('Solve (x + y)/2 = 4 and (x − y)/3 = 1.', '(x + y)/2 = 4 සහ (x − y)/3 = 1 විසඳන්න.', [L('x + y = 8'), L('x − y = 3'), L('x = 5.5,  y = 2.5', '', 1)]),
  Wb('A number of Rs 2 and Rs 5 coins total 20 coins and Rs 55. How many of each?', 'රු. 2 සහ රු. 5 කාසි 20 ක මුළු වටිනාකම රු. 55 කි. එක් එක් වර්ගයේ කාසි කීයක් ද?', [
    L('x + y = 20'), L('2x + 5y = 55'), L('3y = 15  ⇒  y = 5'), L(B('15 two-rupee, 5 five-rupee coins', 'රු. 2 කාසි 15, රු. 5 කාසි 5'), '', 1)])
]);
EX11['u13-2'] = () => five([
  Wb('Solve x² − 5x + 6 = 0.', 'x² − 5x + 6 = 0 විසඳන්න.', [L('(x − 2)(x − 3) = 0'), L(B('x = 2  or  x = 3', 'x = 2  හෝ  x = 3'), '', 1)]),
  Wb('Solve x² + 4x = 0.', 'x² + 4x = 0 විසඳන්න.', [L('x(x + 4) = 0'), L(B('x = 0  or  x = −4', 'x = 0  හෝ  x = −4'), '', 1)]),
  Wb('Solve x² = 3x + 10.', 'x² = 3x + 10 විසඳන්න.', [L('x² − 3x − 10 = 0'), L('(x − 5)(x + 2) = 0'), L(B('x = 5  or  x = −2', 'x = 5  හෝ  x = −2'), '', 1)]),
  Wb('Solve 2x² − 7x + 3 = 0.', '2x² − 7x + 3 = 0 විසඳන්න.', [L('(2x − 1)(x − 3) = 0'), L(B('x = ½  or  x = 3', 'x = ½  හෝ  x = 3'), '', 1)]),
  Wb('The product of two consecutive positive integers is 132. Find them.', 'අනුයාත ධන නිඛිල දෙකක ගුණිතය 132 කි. ඒවා සොයන්න.', [L('x(x + 1) = 132'), L('x² + x − 132 = 0'), L('(x + 12)(x − 11) = 0'), L(B('11 and 12', '11 සහ 12'), '', 1)])
]);
EX11['u13-3'] = () => five([
  Vb('Complete the square on x² + 6x.', 'x² + 6x සඳහා වර්ග පූරණය කරන්න.', 'cmpsq', { b: 6 }),
  Vb('Complete the square on x² + 4x.', 'x² + 4x සඳහා වර්ග පූරණය කරන්න.', 'cmpsq', { b: 4 }),
  Wb('Solve x² + 6x + 5 = 0 by completing the square.', 'වර්ග පූරණයෙන් x² + 6x + 5 = 0 විසඳන්න.', [L('(x + 3)² − 9 + 5 = 0'), L('(x + 3)² = 4'), L('x + 3 = ±2'), L(B('x = −1  or  x = −5', 'x = −1  හෝ  x = −5'), '', 1)]),
  Wb('Solve x² − 4x − 1 = 0 by completing the square.', 'වර්ග පූරණයෙන් x² − 4x − 1 = 0 විසඳන්න.', [L('(x − 2)² − 4 − 1 = 0'), L('(x − 2)² = 5'), L('x = 2 ± √5'), L(B('x ≈ 4.24  or  x ≈ −0.24', 'x ≈ 4.24  හෝ  x ≈ −0.24'), '', 1)]),
  Wb('Solve 2x² + 8x − 3 = 0 by completing the square.', 'වර්ග පූරණයෙන් 2x² + 8x − 3 = 0 විසඳන්න.', [L('x² + 4x − 3/2 = 0', n2('Divide by 2 first.', 'පළමුව 2 න් බෙදන්න.')), L('(x + 2)² = 4 + 1.5 = 5.5'), L('x = −2 ± √5.5'), L(B('x ≈ 0.35  or  x ≈ −4.35', 'x ≈ 0.35  හෝ  x ≈ −4.35'), '', 1)])
]);
EX11['u13-4'] = () => five([
  Wb('Solve x² + 5x + 4 = 0 using the formula.', 'සූත්‍රය භාවිතයෙන් x² + 5x + 4 = 0 විසඳන්න.', [L('x = (−5 ± √(25 − 16))/2'), L('= (−5 ± 3)/2'), L(B('x = −1  or  x = −4', 'x = −1  හෝ  x = −4'), '', 1)]),
  Wb('Solve x² − 2x − 4 = 0.', 'x² − 2x − 4 = 0 විසඳන්න.', [L('x = (2 ± √(4 + 16))/2'), L('= 1 ± √5'), L(B('x ≈ 3.24  or  x ≈ −1.24', 'x ≈ 3.24  හෝ  x ≈ −1.24'), '', 1)]),
  Wb('Solve 3x² + x − 1 = 0.', '3x² + x − 1 = 0 විසඳන්න.', [L('b² − 4ac = 1 + 12 = 13'), L('x = (−1 ± √13)/6'), L(B('x ≈ 0.43  or  x ≈ −0.77', 'x ≈ 0.43  හෝ  x ≈ −0.77'), '', 1)]),
  Wb('Does x² + 2x + 5 = 0 have real solutions?', 'x² + 2x + 5 = 0 ට තාත්වික විසඳුම් තිබේ ද?', [L('b² − 4ac = 4 − 20 = −16'), L(B('negative under the root', 'මූලය යටතේ සෘණ')), L(B('no real solutions', 'තාත්වික විසඳුම් නැත'), '', 1)]),
  Wb('A rectangle has perimeter 20 cm and area 22 cm². Find its length.', 'ඍජුකෝණාස්‍රයක පරිමිතිය 20 cm සහ වර්ගඵලය 22 cm². එහි දිග සොයන්න.', [
    L('x(10 − x) = 22'), L('x² − 10x + 22 = 0'), L('x = 5 ± √3'), L('≈ 6.73 cm', n2('The other root, 3.27, is the width.', 'අනෙක් මූලය 3.27 පළලයි.'), 1)])
]);

/* ======================= Unit 14: Equiangular triangles ======================= */
EX11['u14-1'] = () => five([
  Vb('DE ∥ BC divides AB and AC in the same ratio.', 'DE ∥ BC, AB සහ AC එකම අනුපාතයට බෙදයි.', 'prop', { mode: 'par', k: 0.4 }),
  Vb('A line closer to the base.', 'පාදමට වඩා ළඟ රේඛාවක්.', 'prop', { mode: 'par', k: 0.7 }),
  Wb('DE ∥ BC, AD = 3, DB = 6, AE = 2. Find EC.', 'DE ∥ BC, AD = 3, DB = 6, AE = 2. EC සොයන්න.', [L('3/6 = 2/EC'), L('EC = 4', '', 1)]),
  Wb('DE ∥ BC, AD = 5, AB = 15, AC = 12. Find AE.', 'DE ∥ BC, AD = 5, AB = 15, AC = 12. AE සොයන්න.', [L('AD/AB = AE/AC'), L('5/15 = AE/12'), L('AE = 4', '', 1)]),
  Wb('DE ∥ BC, AD = x, DB = x + 2, AE = 3, EC = 5. Find x.', 'DE ∥ BC, AD = x, DB = x + 2, AE = 3, EC = 5. x සොයන්න.', [L('x/(x + 2) = 3/5'), L('5x = 3x + 6'), L('x = 3', '', 1)])
]);
EX11['u14-2'] = () => five([
  Wb('AD : DB = 2 : 3 and DE ∥ BC. AC = 20 cm. Find AE.', 'AD : DB = 2 : 3 සහ DE ∥ BC. AC = 20 cm. AE සොයන්න.', [L('AE : EC = 2 : 3'), L('AE = 2/5 × 20'), L('= 8 cm', '', 1)]),
  Wb('Three parallel lines cut one transversal into 4 cm and 6 cm. The other transversal has first part 6 cm. Find the second part.', 'සමාන්තර රේඛා තුනක් එක් තීර්යක් රේඛාවක් 4 cm සහ 6 cm ලෙස කපයි. අනෙක් තීර්යක් රේඛාවේ පළමු කොටස 6 cm. දෙවන කොටස සොයන්න.', [L('4/6 = 6/x'), L('x = 9 cm', '', 1)]),
  Wb('DE ∥ BC, AE = 6, EC = 4, DB = 3. Find AB.', 'DE ∥ BC, AE = 6, EC = 4, DB = 3. AB සොයන්න.', [L('AD/3 = 6/4'), L('AD = 4.5'), L('AB = 7.5', '', 1)]),
  Wb('In △PQR, ST ∥ QR with S on PQ. PS = 4, SQ = 2, PR = 9. Find TR.', '△PQR හි PQ මත S වන සේ ST ∥ QR. PS = 4, SQ = 2, PR = 9. TR සොයන්න.', [L('PT/TR = 4/2'), L('PT = 6, TR = 3', n2('Split 9 in the ratio 2 : 1.', '9, 2 : 1 අනුපාතයට බෙදන්න.'), 1)]),
  Wb('In △ABC, DE ∥ BC, AD = 6, AB = 15 and DE = 4. Find BC.', '△ABC හි DE ∥ BC, AD = 6, AB = 15 සහ DE = 4. BC සොයන්න.', [
    L('AD/AB = DE/BC', n2('DE ∥ BC gives equiangular triangles ADE and ABC.', 'DE ∥ BC බැවින් ADE සහ ABC ත්‍රිකෝණ සමකෝණික වේ.')), L('6/15 = 4/BC'), L('BC = 10', '', 1)])
]);
EX11['u14-3'] = () => five([
  Vb('Proportional division implies parallel.', 'සමානුපාතික බෙදීම සමාන්තර බව පෙන්වයි.', 'prop', { mode: 'par', k: 0.6 }),
  Wb('AD = 4, DB = 6, AE = 6, EC = 9. Is DE ∥ BC?', 'AD = 4, DB = 6, AE = 6, EC = 9. DE ∥ BC ද?', [L('4/6 = 2/3'), L('6/9 = 2/3'), L(B('equal ratios ⇒ DE ∥ BC', 'සමාන අනුපාත ⇒ DE ∥ BC'), '', 1)]),
  Wb('AD = 3, DB = 5, AE = 4, EC = 6. Is DE ∥ BC?', 'AD = 3, DB = 5, AE = 4, EC = 6. DE ∥ BC ද?', [L('3/5 = 0.6'), L('4/6 ≈ 0.67'), L(B('not equal ⇒ not parallel', 'සමාන නැත ⇒ සමාන්තර නැත'), '', 1)]),
  Wb('Find EC so that DE ∥ BC when AD = 2, DB = 5, AE = 3.', 'AD = 2, DB = 5, AE = 3 විට DE ∥ BC වන සේ EC සොයන්න.', [L('2/5 = 3/EC'), L('EC = 7.5', '', 1)]),
  Wb('Explain why the midpoint theorem is a special case of these results.', 'මධ්‍ය ලක්ෂ්‍ය ප්‍රමේයය මෙම ප්‍රතිඵලවල විශේෂ අවස්ථාවක් වන්නේ ඇයි දැයි පැහැදිලි කරන්න.', [L('AD : DB = 1 : 1'), L('AE : EC = 1 : 1'), L(B('ratio 1 : 1 gives the mid-points', '1 : 1 අනුපාතයෙන් මධ්‍ය ලක්ෂ්‍ය ලැබේ'), '', 1)])
]);
EX11['u14-4'] = () => five([
  Vb('Equiangular triangles have proportional sides.', 'සමකෝණික ත්‍රිකෝණවල පාද සමානුපාතික වේ.', 'prop', { mode: 'sim' }),
  Wb('△ABC and △PQR are equiangular. AB = 6, BC = 8, PQ = 9. Find QR.', '△ABC සහ △PQR සමකෝණික ය. AB = 6, BC = 8, PQ = 9. QR සොයන්න.', [L('9/6 = QR/8'), L('QR = 12', '', 1)]),
  Wb('Two triangles have angles 40°, 60°, 80° and 80°, 40°, 60°. Are they equiangular?', 'ත්‍රිකෝණ දෙකක කෝණ 40°, 60°, 80° සහ 80°, 40°, 60° වේ. ඒවා සමකෝණික ද?', [L(B('same three angles', 'එකම කෝණ තුන')), L(B('Yes', 'ඔව්'), '', 1)]),
  Wb('In equiangular triangles the sides 5 cm and 7.5 cm correspond. A third side in the small one is 4 cm. Find the matching side.', 'සමකෝණික ත්‍රිකෝණවල 5 cm සහ 7.5 cm පාද අනුරූප වේ. කුඩා ත්‍රිකෝණයේ තුන්වන පාදයක් 4 cm කි. අනුරූප පාදය සොයන්න.', [L(B('ratio = 7.5/5 = 1.5', 'අනුපාතය = 7.5/5 = 1.5')), L('4 × 1.5'), L('= 6 cm', '', 1)]),
  Wb('A photograph 10 cm × 15 cm is enlarged so that the shorter side is 25 cm. Find the longer side.', '10 cm × 15 cm ඡායාරූපයක කෙටි පැත්ත 25 cm වන සේ විශාල කරයි. දිගු පැත්ත සොයන්න.', [L(B('scale = 2.5', 'පරිමාණය = 2.5')), L('15 × 2.5'), L('= 37.5 cm', '', 1)])
]);
EX11['u14-5'] = () => five([
  Wb('In △ABC, DE ∥ BC. Prove △ADE and △ABC are equiangular.', '△ABC හි DE ∥ BC. △ADE සහ △ABC සමකෝණික බව සාධනය කරන්න.', [L(B('∠A common', '∠A පොදු')), L(B('∠ADE = ∠ABC (corresponding)', '∠ADE = ∠ABC (අනුරූප)')), L(B('∠AED = ∠ACB (corresponding)', '∠AED = ∠ACB (අනුරූප)'), '', 1)]),
  Wb('Chords AB and CD meet at X inside a circle. Show that AX × XB = CX × XD.', 'වෘත්තයක් තුළ AB සහ CD ජ්‍යා X හිදී හමු වේ. AX × XB = CX × XD බව පෙන්වන්න.', [
    L(B('△AXC and △DXB: ∠AXC = ∠DXB', '△AXC සහ △DXB: ∠AXC = ∠DXB'), n2('Vertically opposite angles.', 'ප්‍රතිමුඛ කෝණ.')),
    L('∠CAB = ∠CDB', n2('Angles in the same segment.', 'එකම වෘත්ත ඛණ්ඩයේ කෝණ.')),
    L('AX/DX = CX/BX'), L('AX × XB = CX × XD', '', 1)]),
  Vb('Using a shadow to find a height.', 'උසක් සෙවීමට සෙවණැල්ලක් භාවිතය.', 'steps', CONTENT11('u14-5').p),
  Wb('In right △ABC (∠B = 90°), BD ⊥ AC. Show that AB² = AD × AC.', 'ඍජුකෝණික △ABC හි (∠B = 90°) BD ⊥ AC. AB² = AD × AC බව පෙන්වන්න.', [
    L(B('△ABD and △ACB: ∠A common, ∠ADB = ∠ABC = 90°', '△ABD සහ △ACB: ∠A පොදු, ∠ADB = ∠ABC = 90°')), L('AB/AC = AD/AB'), L('AB² = AD × AC', '', 1)]),
  Wb('A 1.5 m tall boy stands 4 m from a lamp post and casts a 2 m shadow. Find the height of the lamp.', '1.5 m උස ළමයෙක් පහන් කණුවක සිට 4 m දුරින් සිට 2 m සෙවණැල්ලක් ඇති කරයි. පහනේ උස සොයන්න.', [
    L('h/1.5 = (4 + 2)/2'), L('h = 1.5 × 3'), L('= 4.5 m', '', 1)])
]);

/* ======================= Unit 15: Data ======================= */
const DS = (mode, edges, f, caps) => ({ viz: 'dist', p: { mode, edges, f, caps } });
EX11['u15-1'] = () => five([
  Vb('A histogram with one wide class.', 'පළල පන්තියක් සහිත ජාල රේඛයක්.', 'dist', CONTENT11('u15-1').p),
  { q: B('Draw a histogram for 0–5: 4, 5–10: 7, 10–15: 10, 15–20: 6.', '0–5: 4, 5–10: 7, 10–15: 10, 15–20: 6 සඳහා ජාල රේඛයක් අඳින්න.'), v: DS('hist', [0, 5, 10, 15, 20], [4, 7, 10, 6], [B('All classes have width 5.', 'සියලු පන්තිවල තරම 5 කි.'), B('Each bar height is the frequency.', 'එක් එක් තීරුවේ උස සංඛ්‍යාතයයි.'), B('The bars touch: the data are continuous.', 'තීරු එකිනෙක ස්පර්ශ වේ: දත්ත සන්තතික වේ.')]) },
  { q: B('Classes 0–10: 5, 10–20: 8, 20–40: 12. Draw the histogram.', 'පන්ති 0–10: 5, 10–20: 8, 20–40: 12. ජාල රේඛය අඳින්න.'), v: DS('hist', [0, 10, 20, 40], [5, 8, 12], [B('Two classes of width 10 and one of width 20.', 'තරම 10 වූ පන්ති දෙකක් සහ තරම 20 වූ පන්තියක්.'), B('Draw the width-10 classes with height = frequency.', 'තරම 10 පන්ති උස = සංඛ්‍යාතය ලෙස අඳින්න.'), B('20–40 is twice as wide: height 12 ÷ 2 = 6.', '20–40 දෙගුණයක් පළල ය: උස 12 ÷ 2 = 6.')]) },
  Wb('A class 30–45 has frequency 18 and the smallest width is 5. Find the bar height.', '30–45 පන්තියේ සංඛ්‍යාතය 18 වන අතර කුඩාම තරම 5 කි. තීරුවේ උස සොයන්න.', [L(B('width 15 = 3 × 5', 'තරම 15 = 3 × 5')), L('18 ÷ 3'), L('= 6', '', 1)]),
  Wb('A bar over 20–30 has height 9 (unit width 10). What is the frequency of 20–50 if its bar has height 4?', '20–30 තීරුවේ උස 9 කි (ඒකක තරම 10). 20–50 තීරුවේ උස 4 නම් එහි සංඛ්‍යාතය කීය ද?', [L(B('width 30 = 3 units', 'තරම 30 = ඒකක 3')), L('4 × 3'), L('= 12', '', 1)])
]);
EX11['u15-2'] = () => five([
  Vb('From histogram to frequency polygon.', 'ජාල රේඛයෙන් සංඛ්‍යාත බහු-අස්‍රයට.', 'dist', CONTENT11('u15-2').p),
  { q: B('Draw the frequency polygon for 10–20: 2, 20–30: 6, 30–40: 9, 40–50: 3.', '10–20: 2, 20–30: 6, 30–40: 9, 40–50: 3 සඳහා සංඛ්‍යාත බහු-අස්‍රය අඳින්න.'), v: DS('poly', [10, 20, 30, 40, 50], [2, 6, 9, 3], [B('Draw the histogram.', 'ජාල රේඛය අඳින්න.'), B('Mark the mid-points 15, 25, 35, 45 and zero points at 5 and 55.', '15, 25, 35, 45 මධ්‍ය ලක්ෂ්‍ය සහ 5 සහ 55 හි ශුන්‍ය ලක්ෂ්‍ය ලකුණු කරන්න.'), B('Join with straight lines.', 'සරල රේඛාවලින් යා කරන්න.')]) },
  Wb('Find the mid value of the class 45–55.', '45–55 පන්තියේ මධ්‍ය අගය සොයන්න.', [L('(45 + 55) ÷ 2'), L('= 50', '', 1)]),
  Wb('Classes have width 4, first class 0–4. Where does the polygon start?', 'පන්තිවල තරම 4 කි, පළමු පන්තිය 0–4. බහු-අස්‍රය ආරම්භ වන්නේ කොහි ද?', [L(B('a zero class −4–0', 'ශුන්‍ය පන්තියක් −4–0')), L(B('mid value −2', 'මධ්‍ය අගය −2')), L(B('at (−2, 0)', '(−2, 0) හිදී'), '', 1)]),
  Wb('Why is the area under the polygon equal to the area of the histogram?', 'බහු-අස්‍රයට යටින් ඇති වර්ගඵලය ජාල රේඛයේ වර්ගඵලයට සමාන වන්නේ ඇයි?', [L(B('each line cuts off a triangle', 'සෑම රේඛාවක්ම ත්‍රිකෝණයක් කපා ඉවත් කරයි')), L(B('and adds an equal triangle', 'සහ සමාන ත්‍රිකෝණයක් එකතු කරයි')), L(B('so the areas balance', 'එබැවින් වර්ගඵල සමතුලිත වේ'), '', 1)])
]);
EX11['u15-3'] = () => five([
  Vb('A cumulative frequency curve and its quartiles.', 'සමුච්චිත සංඛ්‍යාත වක්‍රයක් සහ එහි චතුර්ථක.', 'dist', CONTENT11('u15-3').p),
  { q: B('Draw the cumulative frequency curve for 0–20: 6, 20–40: 14, 40–60: 12, 60–80: 8.', '0–20: 6, 20–40: 14, 40–60: 12, 60–80: 8 සඳහා සමුච්චිත සංඛ්‍යාත වක්‍රය අඳින්න.'), v: DS('ogive', [0, 20, 40, 60, 80], [6, 14, 12, 8], [B('Cumulative: 6, 20, 32, 40.', 'සමුච්චිත: 6, 20, 32, 40.'), B('Join with a smooth curve.', 'සුමට වක්‍රයකින් යා කරන්න.'), B('Q₁ at 10.', 'Q₁, 10 හිදී.'), B('Q₃ at 30.', 'Q₃, 30 හිදී.')]) },
  Wb('Frequencies 3, 7, 12, 8 give cumulative frequencies…', '3, 7, 12, 8 සංඛ්‍යාත වලින් ලැබෙන සමුච්චිත සංඛ්‍යාත…', [L('3'), L('3 + 7 = 10'), L('10 + 12 = 22'), L('22 + 8 = 30', '', 1)]),
  Wb('n = 60. At what cumulative frequencies do you read Q₁, the median and Q₃?', 'n = 60. Q₁, මධ්‍යස්ථය සහ Q₃ කියවන්නේ කුමන සමුච්චිත සංඛ්‍යාතවලදී ද?', [L('Q₁: 60/4 = 15'), L(B('median: 30', 'මධ්‍යස්ථය: 30')), L('Q₃: 45', '', 1)]),
  Wb('From a curve, Q₁ = 23 and Q₃ = 41. Find the interquartile range.', 'වක්‍රයකින් Q₁ = 23 සහ Q₃ = 41. අන්තශ්චතුර්ථක පරාසය සොයන්න.', [L('41 − 23'), L('= 18', '', 1)])
]);
EX11['u15-4'] = () => five([
  Vb('Quartiles of 13 values.', 'අගයන් 13 ක චතුර්ථක.', 'quart', CONTENT11('u15-4').p),
  { q: B('Find the quartiles of 3, 5, 6, 8, 9, 11, 12, 15.', '3, 5, 6, 8, 9, 11, 12, 15 හි චතුර්ථක සොයන්න.'), v: { viz: 'quart', p: { data: [3, 5, 6, 8, 9, 11, 12, 15], caps: [B('8 values in order.', 'පිළිවෙළට අගයන් 8 ක්.'), B('Median = (8 + 9)/2 = 8.5.', 'මධ්‍යස්ථය = (8 + 9)/2 = 8.5.'), B('Lower half 3, 5, 6, 8: Q₁ = 5.5.', 'පහළ භාගය 3, 5, 6, 8: Q₁ = 5.5.'), B('Upper half 9, 11, 12, 15: Q₃ = 11.5.', 'ඉහළ භාගය 9, 11, 12, 15: Q₃ = 11.5.'), B('Interquartile range = 6.', 'අන්තශ්චතුර්ථක පරාසය = 6.')] } } },
  { q: B('Find the quartiles of 2, 4, 4, 5, 7, 8, 9, 10, 12.', '2, 4, 4, 5, 7, 8, 9, 10, 12 හි චතුර්ථක සොයන්න.'), v: { viz: 'quart', p: { data: [2, 4, 4, 5, 7, 8, 9, 10, 12], caps: [B('9 values in order.', 'පිළිවෙළට අගයන් 9 ක්.'), B('Median (5th) = 7.', 'මධ්‍යස්ථය (5 වන) = 7.'), B('Lower half 2, 4, 4, 5: Q₁ = 4.', 'පහළ භාගය 2, 4, 4, 5: Q₁ = 4.'), B('Upper half 8, 9, 10, 12: Q₃ = 9.5.', 'ඉහළ භාගය 8, 9, 10, 12: Q₃ = 9.5.'), B('Interquartile range = 5.5.', 'අන්තශ්චතුර්ථක පරාසය = 5.5.')] } } },
  Wb('Q₁ = 12 and the interquartile range is 15. Find Q₃.', 'Q₁ = 12 සහ අන්තශ්චතුර්ථක පරාසය 15 කි. Q₃ සොයන්න.', [L('Q₃ − 12 = 15'), L('Q₃ = 27', '', 1)]),
  Wb('Why is the interquartile range better than the range for 2, 3, 3, 4, 5, 6, 40?', '2, 3, 3, 4, 5, 6, 40 සඳහා පරාසයට වඩා අන්තශ්චතුර්ථක පරාසය හොඳ වන්නේ ඇයි?', [L(B('range = 38 (affected by 40)', 'පරාසය = 38 (40 නිසා බලපෑමට ලක් වේ)')), L('Q₁ = 3, Q₃ = 6'), L(B('IQR = 3: not affected by the extreme value', 'අන්තශ්චතුර්ථක පරාසය = 3: අන්ත අගයෙන් බලපෑමක් නැත'), '', 1)])
]);

/* ======================= Unit 16: Geometric progressions ======================= */
EX11['u16-1'] = () => five([
  Vb('The progression 3, 6, 12, 24, 48.', '3, 6, 12, 24, 48 ශ්‍රේඪීය.', 'bars', CONTENT11('u16-1').p),
  Wb('Find the common ratio of 5, 15, 45, …', '5, 15, 45, … හි පොදු අනුපාතය සොයන්න.', [L('15 ÷ 5 = 3'), L('45 ÷ 15 = 3'), L('r = 3', '', 1)]),
  Wb('Find the common ratio of 64, 32, 16, …', '64, 32, 16, … හි පොදු අනුපාතය සොයන්න.', [L('32 ÷ 64'), L('r = ½', '', 1)]),
  Wb('Is 2, 6, 12, 20 a geometric progression?', '2, 6, 12, 20 ගුණෝත්තර ශ්‍රේඪීයක් ද?', [L('6 ÷ 2 = 3'), L('12 ÷ 6 = 2'), L(B('ratios differ: No', 'අනුපාත වෙනස්: නැත'), '', 1)]),
  Wb('x, 12, 48 are consecutive terms of a GP. Find x.', 'x, 12, 48 ගුණෝත්තර ශ්‍රේඪීයක අනුයාත පද වේ. x සොයන්න.', [L('12/x = 48/12'), L('12/x = 4'), L('x = 3', '', 1)])
]);
EX11['u16-2'] = () => five([
  Wb('Find T₅ of 2, 4, 8, …', '2, 4, 8, … හි T₅ සොයන්න.', [L('T₅ = 2 × 2⁴'), L('= 32', '', 1)]),
  Wb('Find T₆ of 81, 27, 9, …', '81, 27, 9, … හි T₆ සොයන්න.', [L('r = ⅓'), L('T₆ = 81 × (⅓)⁵'), L('= 81/243 = ⅓', '', 1)]),
  Wb('Which term of 3, 6, 12, … is 384?', '3, 6, 12, … හි කී වන පදය 384 ද?', [L('3 × 2ⁿ⁻¹ = 384'), L('2ⁿ⁻¹ = 128 = 2⁷'), L('n = 8', '', 1)]),
  Wb('T₂ = 6 and T₅ = 48. Find a and r.', 'T₂ = 6 සහ T₅ = 48. a සහ r සොයන්න.', [L('ar = 6,  ar⁴ = 48'), L('r³ = 8  ⇒  r = 2'), L('a = 3', '', 1)]),
  Wb('Find T₄ of 1, −2, 4, …', '1, −2, 4, … හි T₄ සොයන්න.', [L('r = −2'), L('T₄ = 1 × (−2)³'), L('= −8', '', 1)])
]);
EX11['u16-3'] = () => five([
  Wb('Find the sum of the first 5 terms of 2, 4, 8, …', '2, 4, 8, … හි පළමු පද 5 හි ඓක්‍යය සොයන්න.', [L('S₅ = 2(2⁵ − 1)/(2 − 1)'), L('= 2 × 31'), L('= 62', '', 1)]),
  Wb('Find S₄ of 5, 15, 45, …', '5, 15, 45, … හි S₄ සොයන්න.', [L('S₄ = 5(3⁴ − 1)/2'), L('= 5 × 80 / 2'), L('= 200', '', 1)]),
  Wb('Find S₆ of 64, 32, 16, …', '64, 32, 16, … හි S₆ සොයන්න.', [L('S₆ = 64(1 − (½)⁶)/(1 − ½)'), L('= 128 × 63/64'), L('= 126', '', 1)]),
  Wb('How many terms of 1, 2, 4, … add up to 255?', '1, 2, 4, … හි පද කීයක එකතුව 255 වේ ද?', [L('2ⁿ − 1 = 255'), L('2ⁿ = 256'), L('n = 8', '', 1)]),
  Wb('Prove Sₙ = a(rⁿ − 1)/(r − 1).', 'Sₙ = a(rⁿ − 1)/(r − 1) බව සාධනය කරන්න.', [L('Sₙ = a + ar + … + arⁿ⁻¹'), L('rSₙ = ar + … + arⁿ'), L('rSₙ − Sₙ = arⁿ − a'), L('Sₙ = a(rⁿ − 1)/(r − 1)', '', 1)])
]);
EX11['u16-4'] = () => five([
  Vb('A bouncing ball.', 'පොළඹන බෝලයක්.', 'bars', CONTENT11('u16-4').p),
  Wb('A town of 10 000 people grows by 10% a year. Find the population after 3 years.', 'ජනගහනය 10 000 වූ නගරයක් වසරකට 10% කින් වර්ධනය වේ. වසර 3 කට පසු ජනගහනය සොයන්න.', [L('r = 1.1'), L('10 000 × 1.1³'), L('= 13 310', '', 1)]),
  Wb('A machine worth Rs 80 000 loses 25% of its value each year. Find its value after 2 years.', 'රු. 80 000 ක් වටිනා යන්ත්‍රයක් වසරකට එහි වටිනාකමෙන් 25% ක් අහිමි කරයි. වසර 2 කට පසු එහි වටිනාකම සොයන්න.', [L('r = 0.75'), L('80 000 × 0.75²'), L(B('= Rs 45 000', '= රු. 45 000'), '', 1)]),
  Wb('A girl saves Rs 10 in week 1 and doubles it each week. How much has she saved after 6 weeks?', 'ගැහැනු ළමයෙක් පළමු සතියේ රු. 10 ක් ඉතිරි කර සෑම සතියකම එය දෙගුණ කරයි. සති 6 කට පසු ඇය ඉතිරි කර ඇති මුදල කීය ද?', [L('S₆ = 10(2⁶ − 1)'), L('= 10 × 63'), L(B('= Rs 630', '= රු. 630'), '', 1)]),
  Wb('After how many years does Rs 1000 at 10% compound interest first exceed Rs 1500?', 'රු. 1000 ක් 10% වැල් පොලියට තැබූ විට පළමු වරට රු. 1500 ඉක්මවන්නේ වසර කීයකට පසු ද?', [L('1000 × 1.1ⁿ > 1500'), L('1.1⁴ = 1.4641,  1.1⁵ = 1.6105'), L(B('after 5 years', 'වසර 5 කට පසු'), '', 1)])
]);

/* ======================= Unit 17: Pythagoras ======================= */
EX11['u17-1'] = () => five([
  Vb('Squares on the sides: 3, 4, 5.', 'පාද මත සමචතුරස්‍ර: 3, 4, 5.', 'pyth', { a: 3, b: 4 }),
  Vb('Squares on the sides: 6, 8.', 'පාද මත සමචතුරස්‍ර: 6, 8.', 'pyth', { a: 6, b: 8 }),
  Wb('Find the hypotenuse when the other sides are 9 cm and 12 cm.', 'අනෙක් පාද 9 cm සහ 12 cm විට කර්ණය සොයන්න.', [L('c² = 81 + 144 = 225'), L('c = 15 cm', '', 1)]),
  Wb('The hypotenuse is 25 cm and one side is 7 cm. Find the other side.', 'කර්ණය 25 cm සහ එක් පාදයක් 7 cm. අනෙක් පාදය සොයන්න.', [L('b² = 625 − 49 = 576'), L('b = 24 cm', '', 1)]),
  Wb('The diagonals of a rhombus are 12 m and 16 m. Find a side.', 'රොම්බසයක විකර්ණ 12 m සහ 16 m. පාදයක් සොයන්න.', [L(B('diagonals bisect at right angles: halves 6 and 8', 'විකර්ණ ඍජුකෝණීව සමච්ඡේදනය වේ: අර්ධ 6 සහ 8')), L('s² = 36 + 64 = 100'), L('s = 10 m', '', 1)])
]);
EX11['u17-2'] = () => five([
  Vb('A perpendicular splits a triangle in two.', 'ලම්බයක් ත්‍රිකෝණය දෙකට බෙදයි.', 'pyth', { mode: 'perp' }),
  Wb('AD ⊥ BC, AB = 13, BD = 5, DC = 9. Find AC.', 'AD ⊥ BC, AB = 13, BD = 5, DC = 9. AC සොයන්න.', [L('AD² = 169 − 25 = 144'), L('AC² = 144 + 81 = 225'), L('AC = 15', '', 1)]),
  Wb('In equilateral △ABC of side 2a, AD ⊥ BC. Find AD.', 'පැත්ත 2a වූ සමපාද △ABC හි AD ⊥ BC. AD සොයන්න.', [L('BD = a'), L('AD² = 4a² − a² = 3a²'), L('AD = √3 a', '', 1)]),
  Wb('AD ⊥ BC. Show that AB² − AC² = BD² − DC².', 'AD ⊥ BC. AB² − AC² = BD² − DC² බව පෙන්වන්න.', [L('AB² = AD² + BD²'), L('AC² = AD² + DC²'), L('AB² − AC² = BD² − DC²', '', 1)]),
  Wb('A chord AB of a circle of radius 15 cm is 9 cm from the centre. Find AB.', 'අරය 15 cm වූ වෘත්තයක AB ජ්‍යාය කේන්ද්‍රයේ සිට 9 cm දුරින් ඇත. AB සොයන්න.', [L('½AB = √(225 − 81) = 12'), L('AB = 24 cm', '', 1)])
]);
EX11['u17-3'] = () => five([
  Vb('The triple (5, 12, 13).', '(5, 12, 13) ත්‍රිත්වය.', 'pyth', { a: 5, b: 12 }),
  Wb('Is (8, 15, 17) a Pythagorean triple?', '(8, 15, 17) පයිතගරස් ත්‍රිත්වයක් ද?', [L('64 + 225 = 289'), L('17² = 289'), L(B('Yes', 'ඔව්'), '', 1)]),
  Wb('Is (6, 9, 11) a Pythagorean triple?', '(6, 9, 11) පයිතගරස් ත්‍රිත්වයක් ද?', [L('36 + 81 = 117'), L('11² = 121'), L(B('No', 'නැත'), '', 1)]),
  Wb('Find the triple for m = 3, n = 2.', 'm = 3, n = 2 සඳහා ත්‍රිත්වය සොයන්න.', [L('m² − n² = 5'), L('2mn = 12'), L('m² + n² = 13'), L('(5, 12, 13)', '', 1)]),
  Wb('A triangle has sides 7.5, 10 and 12.5 cm. Is it right-angled?', 'ත්‍රිකෝණයක පාද 7.5, 10 සහ 12.5 cm. එය ඍජුකෝණික ද?', [L('56.25 + 100 = 156.25'), L('12.5² = 156.25'), L(B('Yes (a multiple of 3, 4, 5)', 'ඔව් (3, 4, 5 හි ගුණාකාරයක්)'), '', 1)])
]);

/* ======================= Unit 18: Trigonometry ======================= */
EX11['u18-1'] = () => five([
  Vb('Sides and ratios for 35°.', '35° සඳහා පාද සහ අනුපාත.', 'trig', { mode: 'ratio', ang: 35 }),
  Vb('Sides and ratios for 55°.', '55° සඳහා පාද සහ අනුපාත.', 'trig', { mode: 'ratio', ang: 55 }),
  Wb('In a right triangle, opposite = 3, adjacent = 4, hypotenuse = 5. Find sin θ, cos θ, tan θ.', 'ඍජුකෝණික ත්‍රිකෝණයක සම්මුඛ පාදය = 3, බද්ධ පාදය = 4, කර්ණය = 5. sin θ, cos θ, tan θ සොයන්න.', [L('sin θ = 3/5'), L('cos θ = 4/5'), L('tan θ = 3/4', '', 1)]),
  Wb('If sin θ = 5/13, find cos θ and tan θ.', 'sin θ = 5/13 නම් cos θ සහ tan θ සොයන්න.', [L(B('adjacent = √(169 − 25) = 12', 'බද්ධ පාදය = √(169 − 25) = 12')), L('cos θ = 12/13'), L('tan θ = 5/12', '', 1)]),
  Wb('Show that tan θ = sin θ ÷ cos θ.', 'tan θ = sin θ ÷ cos θ බව පෙන්වන්න.', [L('sin θ ÷ cos θ = (o/h) ÷ (a/h)'), L('= o/a'), L('= tan θ', '', 1)])
]);
EX11['u18-2'] = () => five([
  Vb('The special triangles.', 'විශේෂ ත්‍රිකෝණ.', 'trig', { mode: 'special' }),
  Wb('Find sin 30° + cos 60°.', 'sin 30° + cos 60° සොයන්න.', [L('½ + ½'), L('= 1', '', 1)]),
  Wb('Find tan 60° × tan 30°.', 'tan 60° × tan 30° සොයන්න.', [L('√3 × 1/√3'), L('= 1', '', 1)]),
  Wb('A ladder 8 m long makes 60° with the ground. How high up the wall does it reach?', '8 m දිග ඉණිමඟක් පොළොව සමඟ 60° සාදයි. එය බිත්තියේ කොපමණ උසකට ළඟා වේ ද?', [L('h = 8 sin 60°'), L('= 8 × √3/2'), L('= 4√3 ≈ 6.93 m', '', 1)]),
  Wb('Find the length of the diagonal of a square of side 5 cm using cos 45°.', 'cos 45° භාවිතයෙන් පැත්ත 5 cm වූ සමචතුරස්‍රයක විකර්ණයේ දිග සොයන්න.', [L('5/d = cos 45° = 1/√2'), L('d = 5√2'), L('≈ 7.07 cm', '', 1)])
]);
EX11['u18-3'] = () => five([
  Wb('Find tan 32° from the table.', 'වගුවෙන් tan 32° සොයන්න.', [L(B('row 32°, column 0′', 'පේළිය 32°, තීරුව 0′')), L('tan 32° = 0.6249', '', 1)]),
  Wb('Find cos 48°12′.', 'cos 48°12′ සොයන්න.', [L(B('row 48°, column 12′', 'පේළිය 48°, තීරුව 12′')), L('cos 48°12′ = 0.6665', '', 1)]),
  Wb('Find θ if sin θ = 0.5000.', 'sin θ = 0.5000 නම් θ සොයන්න.', [L(B('look for 0.5000 in the sine table', 'සයින වගුවේ 0.5000 සොයන්න')), L('θ = 30°', '', 1)]),
  Wb('Find θ if tan θ = 1.7321.', 'tan θ = 1.7321 නම් θ සොයන්න.', [L(B('from the tangent table', 'ටැංජන වගුවෙන්')), L('θ = 60°', '', 1)]),
  Wb('Convert 36.75° to degrees and minutes.', '36.75° අංශක හා මිනිත්තු බවට හරවන්න.', [L('0.75 × 60 = 45'), L('36°45′', '', 1)])
]);
EX11['u18-4'] = () => five([
  Wb('∠B = 90°, ∠C = 30°, AC = 10 cm. Find AB.', '∠B = 90°, ∠C = 30°, AC = 10 cm. AB සොයන්න.', [L('AB = 10 sin 30°'), L('= 5 cm', '', 1)]),
  Wb('∠B = 90°, ∠A = 50°, AB = 8 cm. Find BC.', '∠B = 90°, ∠A = 50°, AB = 8 cm. BC සොයන්න.', [L('BC = 8 tan 50°'), L('= 8 × 1.1918'), L('≈ 9.53 cm', '', 1)]),
  Wb('∠B = 90°, AB = 6 cm, BC = 8 cm. Find ∠A.', '∠B = 90°, AB = 6 cm, BC = 8 cm. ∠A සොයන්න.', [L('tan A = 8/6 = 1.3333'), L('A ≈ 53°8′', '', 1)]),
  Wb('A rectangle is 12 cm by 5 cm. Find the angle between the diagonal and the longer side.', 'ඍජුකෝණාස්‍රයක් 12 cm × 5 cm. විකර්ණය සහ දිගු පැත්ත අතර කෝණය සොයන්න.', [L('tan θ = 5/12 = 0.4167'), L('θ ≈ 22°37′', '', 1)]),
  Wb('A wire from the top of a 9 m post makes 40° with the ground. Find the length of the wire.', '9 m කණුවක මුදුනේ සිට ඇති කම්බියක් පොළොව සමඟ 40° සාදයි. කම්බියේ දිග සොයන්න.', [L('sin 40° = 9/w'), L('w = 9 ÷ 0.6428'), L('≈ 14.0 m', '', 1)])
]);
EX11['u18-5'] = () => five([
  Vb('Height of a tower from 50 m away at 32°.', '50 m දුර සිට 32° කෝණයකින් කුළුණක උස.', 'trig', { mode: 'elev', ang: 32, d: 50 }),
  Vb('Height from 40 m away at 45°.', '40 m දුර සිට 45° කෝණයකින් උස.', 'trig', { mode: 'elev', ang: 45, d: 40 }),
  Wb('From the top of a 30 m cliff, a boat is seen at an angle of depression of 25°. How far is the boat from the foot of the cliff?', '30 m කඳු බෑවුමක මුදුනේ සිට 25° අවරෝහණ කෝණයකින් බෝට්ටුවක් පෙනේ. බෝට්ටුව කඳු පාමුල සිට කොපමණ දුරින් ද?', [L(B('angle of elevation from the boat = 25°', 'බෝට්ටුවේ සිට ආරෝහණ කෝණය = 25°')), L('d = 30 ÷ tan 25°'), L('= 30 ÷ 0.4663 ≈ 64.3 m', '', 1)]),
  Wb('A kite string 60 m long makes 35° with the ground. Find the height of the kite.', '60 m දිග සරුංගල් නූලක් පොළොව සමඟ 35° සාදයි. සරුංගලයේ උස සොයන්න.', [L('h = 60 sin 35°'), L('= 60 × 0.5736'), L('≈ 34.4 m', '', 1)]),
  Wb('A boy 1.5 m tall sees the top of a tree at 30° from 20 m away. Find the height of the tree.', '1.5 m උස ළමයෙක් 20 m දුර සිට ගසක මුදුන 30° කෝණයකින් දකියි. ගසේ උස සොයන්න.', [L('20 tan 30° = 11.55'), L('+ 1.5'), L('≈ 13.05 m', '', 1)])
]);
EX11['u18-6'] = () => five([
  Vb('A bearing of 060°.', '060° දිගංශයක්.', 'trig', { mode: 'bearing', ang: 60, d: 10 }),
  Vb('A bearing of 130°.', '130° දිගංශයක්.', 'trig', { mode: 'bearing', ang: 130, d: 8 }),
  Wb('The bearing of B from A is 070°. Find the bearing of A from B.', 'A සිට B හි දිගංශය 070° කි. B සිට A හි දිගංශය සොයන්න.', [L('070° + 180°'), L('= 250°', '', 1)]),
  Wb('A ship sails 12 km on a bearing of 090° then 5 km on 180°. How far is it from the start?', 'නැවක් 090° දිගංශයකින් 12 km ද ඉන්පසු 180° දිගංශයකින් 5 km ද යයි. එය ආරම්භයේ සිට කොපමණ දුරින් ද?', [L('d² = 144 + 25'), L('d = 13 km', '', 1)]),
  Wb('B is 20 km from A on a bearing of 040°. How far east of A is B?', 'B පිහිටන්නේ A සිට 040° දිගංශයකින් 20 km දුරිනි. B, A ට නැගෙනහිරින් කොපමණ දුරින් ද?', [L('20 sin 40°'), L('= 20 × 0.6428'), L('≈ 12.86 km', '', 1)])
]);
EX11['u18-7'] = () => five([
  Wb('Find sin 47° with a calculator.', 'ගණක යන්ත්‍රයෙන් sin 47° සොයන්න.', [L('sin 47 ='), L('0.7314', '', 1)]),
  Wb('Find cos 23°30′.', 'cos 23°30′ සොයන්න.', [L('cos 23.5 ='), L('0.9171', '', 1)]),
  Wb('Find θ if cos θ = 0.6.', 'cos θ = 0.6 නම් θ සොයන්න.', [L('SHIFT cos 0.6 ='), L('θ ≈ 53.13°'), L('≈ 53°8′', '', 1)]),
  Wb('Find θ if sin θ = 0.25.', 'sin θ = 0.25 නම් θ සොයන්න.', [L('SHIFT sin 0.25 ='), L('θ ≈ 14.48°'), L('≈ 14°29′', '', 1)]),
  Vb('Find θ when tan θ = 0.75.', 'tan θ = 0.75 විට θ සොයන්න.', 'steps', CONTENT11('u18-7').p)
]);

/* ======================= Unit 19: Matrices ======================= */
const MX = (op, A, Bm, k, caps) => ({ viz: 'matrix', p: { op, A, B: Bm, k, caps } });
EX11['u19-1'] = () => five([
  Wb('Write the order of a matrix with 2 rows and 3 columns.', 'පේළි 2 ක් සහ තීරු 3 ක් ඇති න්‍යාසයක ගණය ලියන්න.', [L(B('rows × columns', 'පේළි × තීරු')), L('2 × 3', '', 1)]),
  Wb('Classify (3 1 7): row, column or square?', '(3 1 7) පේළි, තීර හෝ සමචතුරස්‍ර න්‍යාසයක් ද?', [L(B('one row, three columns', 'එක් පේළියක්, තීරු තුනක්')), L(B('row matrix, order 1 × 3', 'පේළි න්‍යාසය, ගණය 1 × 3'), '', 1)]),
  Wb('Write the 2 × 2 identity matrix.', '2 × 2 ඒකක න්‍යාසය ලියන්න.', [L(B('1 on the leading diagonal, 0 elsewhere', 'ප්‍රධාන විකර්ණයේ 1, අනෙක් තැන්වල 0')), L('(1 0; 0 1)', '', 1)]),
  Wb('Sarath bought 2 oranges and 3 mangoes; Kamal 4 oranges and 1 mango. Write this as a matrix.', 'සරත් දොඩම් 2 ක් සහ අඹ 3 ක් ද කමල් දොඩම් 4 ක් සහ අඹ 1 ක් ද මිලදී ගත්හ. මෙය න්‍යාසයක් ලෙස ලියන්න.', [L(B('rows: people, columns: fruits', 'පේළි: පුද්ගලයන්, තීරු: පලතුරු')), L('(2 3; 4 1)', '', 1)]),
  Wb('A matrix has 12 elements and 3 rows. Find its order.', 'න්‍යාසයක අවයව 12 ක් සහ පේළි 3 ක් ඇත. එහි ගණය සොයන්න.', [L('12 ÷ 3 = 4'), L('3 × 4', '', 1)])
]);
EX11['u19-2'] = () => five([
  { q: B('Add the matrices.', 'න්‍යාස එකතු කරන්න.'), v: MX('add', [[1, 4], [2, 0]], [[3, 1], [5, 2]], 0, [B('Same order: they can be added.', 'එකම ගණය: එකතු කළ හැක.'), B('Add position by position.', 'ස්ථානයෙන් ස්ථානයට එකතු කරන්න.'), B('Continue.', 'දිගටම කරන්න.'), B('Done.', 'අවසන්.')]) },
  { q: B('Subtract the matrices.', 'න්‍යාස අඩු කරන්න.'), v: MX('sub', [[7, 5], [3, 8]], [[2, 6], [1, 4]], 0, [B('Subtract position by position.', 'ස්ථානයෙන් ස්ථානයට අඩු කරන්න.'), B('7 − 2 = 5, and so on.', '7 − 2 = 5, ආදී ලෙස.'), B('Watch the signs.', 'ලකුණු ගැන සැලකිලිමත් වන්න.'), B('Done.', 'අවසන්.')]) },
  { q: B('Add two 3 × 1 matrices.', '3 × 1 න්‍යාස දෙකක් එකතු කරන්න.'), v: MX('add', [[2], [-1], [4]], [[3], [5], [-2]], 0, [B('Column matrices of the same order.', 'එකම ගණයේ තීර න්‍යාස.'), B('Add each element.', 'සෑම අවයවයක්ම එකතු කරන්න.'), B('Continue.', 'දිගටම කරන්න.'), B('Done.', 'අවසන්.')]) },
  Wb('Can a 2 × 3 matrix be added to a 3 × 2 matrix?', '2 × 3 න්‍යාසයක් 3 × 2 න්‍යාසයකට එකතු කළ හැකි ද?', [L(B('orders differ', 'ගණ වෙනස් ය')), L(B('No', 'නැත'), '', 1)]),
  Wb('Find x and y if (x 3) + (2 y) = (5 7).', '(x 3) + (2 y) = (5 7) නම් x සහ y සොයන්න.', [L('x + 2 = 5'), L('3 + y = 7'), L('x = 3, y = 4', '', 1)])
]);
EX11['u19-3'] = () => five([
  { q: B('Find 2A.', '2A සොයන්න.'), v: MX('scal', [[1, 3], [4, 2]], null, 2, [B('Multiply every element by 2.', 'සෑම අවයවයක්ම 2 න් ගුණ කරන්න.'), B('Element by element.', 'අවයවයෙන් අවයවයට.'), B('Continue.', 'දිගටම කරන්න.'), B('Done.', 'අවසන්.')]) },
  { q: B('Find −3A.', '−3A සොයන්න.'), v: MX('scal', [[2, -1], [0, 5]], null, -3, [B('Multiply every element by −3.', 'සෑම අවයවයක්ම −3 න් ගුණ කරන්න.'), B('Watch the signs.', 'ලකුණු ගැන සැලකිලිමත් වන්න.'), B('Continue.', 'දිගටම කරන්න.'), B('Done.', 'අවසන්.')]) },
  Wb('A = (2 1; 0 3), B = (1 1; 2 0). Find 2A + B.', 'A = (2 1; 0 3), B = (1 1; 2 0). 2A + B සොයන්න.', [L('2A = (4 2; 0 6)'), L('(4 + 1  2 + 1; 0 + 2  6 + 0)'), L('= (5 3; 2 6)', '', 1)]),
  Wb('Find ½ of (6 4; 8 2).', '(6 4; 8 2) න් ½ සොයන්න.', [L('(3 2; 4 1)', '', 1)]),
  Wb('Solve 2X = (4 6; 2 8) for the matrix X.', 'X න්‍යාසය සඳහා 2X = (4 6; 2 8) විසඳන්න.', [L('X = ½ (4 6; 2 8)'), L('= (2 3; 1 4)', '', 1)])
]);
EX11['u19-4'] = () => five([
  { q: B('Multiply a 2 × 2 by a 2 × 2.', '2 × 2 න්‍යාසයක් 2 × 2 න්‍යාසයකින් ගුණ කරන්න.'), v: MX('mul', [[2, 1], [0, 3]], [[1, 4], [2, 1]], 0, [B('Row × column for each element.', 'සෑම අවයවයකටම පේළිය × තීරුව.'), B('Row 1 × column 1.', '1 වන පේළිය × 1 වන තීරුව.'), B('Row 1 × column 2.', '1 වන පේළිය × 2 වන තීරුව.'), B('Row 2.', '2 වන පේළිය.'), B('Done.', 'අවසන්.')]) },
  { q: B('Multiply a 1 × 2 by a 2 × 1.', '1 × 2 න්‍යාසයක් 2 × 1 න්‍යාසයකින් ගුණ කරන්න.'), v: MX('mul', [[3, 2]], [[4], [5]], 0, [B('The result is 1 × 1.', 'ප්‍රතිඵලය 1 × 1 වේ.'), B('3 × 4 + 2 × 5 = 22.', '3 × 4 + 2 × 5 = 22.'), B('Done.', 'අවසන්.')]) },
  { q: B('Multiply a 2 × 2 by a 2 × 1.', '2 × 2 න්‍යාසයක් 2 × 1 න්‍යාසයකින් ගුණ කරන්න.'), v: MX('mul', [[1, 2], [3, 1]], [[2], [4]], 0, [B('A 2 × 1 result.', '2 × 1 ප්‍රතිඵලයක්.'), B('Row 1: 1×2 + 2×4 = 10.', '1 වන පේළිය: 1×2 + 2×4 = 10.'), B('Row 2: 3×2 + 1×4 = 10.', '2 වන පේළිය: 3×2 + 1×4 = 10.'), B('Done.', 'අවසන්.')]) },
  Wb('Can a 2 × 3 matrix be multiplied by a 2 × 3 matrix?', '2 × 3 න්‍යාසයක් 2 × 3 න්‍යාසයකින් ගුණ කළ හැකි ද?', [L(B('columns of A = 3, rows of B = 2', 'A හි තීරු = 3, B හි පේළි = 2')), L(B('No', 'නැත'), '', 1)]),
  Wb('Show that AB ≠ BA for A = (1 1; 0 1), B = (1 0; 1 1).', 'A = (1 1; 0 1), B = (1 0; 1 1) සඳහා AB ≠ BA බව පෙන්වන්න.', [L('AB = (2 1; 1 1)'), L('BA = (1 1; 1 2)'), L('AB ≠ BA', '', 1)])
]);

/* ======================= Unit 20: Inequalities ======================= */
const IL = (lines, lo, hi, loIn, hiIn, min, max, caps, ints) => ({ viz: 'iline', p: { lines, lo, hi, loIn, hiIn, min, max, caps, ints } });
EX11['u20-1'] = () => five([
  Vb('Solve 3x − 2 > x + 4.', '3x − 2 > x + 4 විසඳන්න.', 'iline', CONTENT11('u20-1').p),
  { q: B('Solve 2x + 5 ≤ 11.', '2x + 5 ≤ 11 විසඳන්න.'), v: IL(['2x + 5 ≤ 11', '2x ≤ 6', 'x ≤ 3'], null, 3, false, true, -2, 6, [B('Solve 2x + 5 ≤ 11.', '2x + 5 ≤ 11 විසඳන්න.'), B('Subtract 5.', '5 අඩු කරන්න.'), B('Divide by 2.', '2 න් බෙදන්න.'), B('Closed circle at 3, arrow to the left.', '3 හි පිරවූ රවුමක්, වමට ඊතලයක්.')]) },
  { q: B('Solve 5 − 2x < 1.', '5 − 2x < 1 විසඳන්න.'), v: IL(['5 − 2x < 1', '−2x < −4', 'x > 2'], 2, null, false, false, -1, 6, [B('Solve 5 − 2x < 1.', '5 − 2x < 1 විසඳන්න.'), B('Subtract 5.', '5 අඩු කරන්න.'), B('Divide by −2 and reverse the sign.', '−2 න් බෙදා ලකුණ මාරු කරන්න.'), B('Open circle at 2, arrow to the right.', '2 හි හිස් රවුමක්, දකුණට ඊතලයක්.')]) },
  { q: B('Find the integers with 4x − 1 ≥ 2x + 3 and x < 5.', '4x − 1 ≥ 2x + 3 සහ x < 5 වන නිඛිල සොයන්න.'), v: IL(['4x − 1 ≥ 2x + 3', '2x ≥ 4', 'x ≥ 2'], 2, 5, true, false, 0, 7, [B('Solve the first inequality.', 'පළමු අසමානතාව විසඳන්න.'), B('Collect terms.', 'පද එකතු කරන්න.'), B('x ≥ 2.', 'x ≥ 2.'), B('With x < 5: the region 2 ≤ x < 5.', 'x < 5 සමඟ: 2 ≤ x < 5 ප්‍රදේශය.'), B('Integers: 2, 3, 4.', 'නිඛිල: 2, 3, 4.')], [2, 3, 4]) },
  Wb('Solve (x + 1)/3 > 2.', '(x + 1)/3 > 2 විසඳන්න.', [L('x + 1 > 6'), L('x > 5', '', 1)])
]);
EX11['u20-2'] = () => five([
  Vb('How many books fit in the bag?', 'බෑගයට පොත් කීයක් ඇතුළු කළ හැකි ද?', 'iline', CONTENT11('u20-2').p),
  Wb('A taxi charges Rs 100 plus Rs 60 per km. With Rs 1000, how far can you go?', 'කුලී රථයක් රු. 100 ක් සහ කිලෝමීටරයකට රු. 60 ක් අය කරයි. රු. 1000 කින් කොපමණ දුරක් යා හැකි ද?', [L('100 + 60x ≤ 1000'), L('x ≤ 15'), L(B('at most 15 km', 'වැඩිම වශයෙන් 15 km'), '', 1)]),
  Wb('Three times a number minus 4 is at least 11. Find the smallest such integer.', 'සංඛ්‍යාවක් මෙන් තුන් ගුණයකින් 4 ක් අඩු කළ විට අවම වශයෙන් 11 වේ. එවැනි කුඩාම නිඛිලය සොයන්න.', [L('3x − 4 ≥ 11'), L('x ≥ 5'), L('5', '', 1)]),
  Wb('A rectangle has length 8 cm and perimeter less than 26 cm. Find the possible widths.', 'ඍජුකෝණාස්‍රයක දිග 8 cm වන අතර පරිමිතිය 26 cm ට අඩු ය. හැකි පළල සොයන්න.', [L('2(8 + w) < 26'), L('w < 5'), L('0 < w < 5 cm', '', 1)]),
  Wb('Tickets cost Rs 150 for adults and Rs 80 for children. A group with 4 adults has Rs 1500. How many children can go?', 'වැඩිහිටියන්ට ප්‍රවේශ පත්‍රයක් රු. 150 ක් ද ළමයින්ට රු. 80 ක් ද වේ. වැඩිහිටියන් 4 දෙනෙකු සිටින කණ්ඩායමකට රු. 1500 ක් ඇත. ළමයින් කී දෙනෙකුට යා හැකි ද?', [L('600 + 80c ≤ 1500'), L('c ≤ 11.25'), L(B('at most 11 children', 'වැඩිම වශයෙන් ළමයින් 11'), '', 1)])
]);

/* ======================= Unit 21: Cyclic quadrilaterals ======================= */
EX11['u21-1'] = () => five([
  Vb('Opposite angles add up to 180°.', 'සම්මුඛ කෝණවල එකතුව 180° කි.', 'circ11', { mode: 'cyclic' }),
  Wb('In cyclic quadrilateral ABCD, ∠A = 75°. Find ∠C.', 'ABCD වෘත්ත චතුරස්‍රයේ ∠A = 75°. ∠C සොයන්න.', [L('∠C = 180° − 75°'), L('= 105°', '', 1)]),
  Wb('∠B = 2x and ∠D = x + 30° in a cyclic quadrilateral. Find x.', 'වෘත්ත චතුරස්‍රයක ∠B = 2x සහ ∠D = x + 30°. x සොයන්න.', [L('2x + x + 30 = 180'), L('3x = 150'), L('x = 50°', '', 1)]),
  Wb('ABCD is cyclic with ∠A = 3∠C. Find ∠A.', 'ABCD වෘත්ත චතුරස්‍රයක් වන අතර ∠A = 3∠C. ∠A සොයන්න.', [L('4∠C = 180°'), L('∠C = 45°'), L('∠A = 135°', '', 1)]),
  Wb('Prove that a cyclic parallelogram is a rectangle.', 'වෘත්ත චතුරස්‍රයක් වන සමාන්තරාස්‍රයක් ඍජුකෝණාස්‍රයක් බව සාධනය කරන්න.', [L(B('opposite angles equal (parallelogram)', 'සම්මුඛ කෝණ සමාන (සමාන්තරාස්‍රය)')), L(B('opposite angles sum to 180° (cyclic)', 'සම්මුඛ කෝණවල එකතුව 180° (වෘත්ත චතුරස්‍රය)')), L(B('each angle = 90°', 'සෑම කෝණයක්ම = 90°'), '', 1)])
]);
EX11['u21-2'] = () => five([
  Wb('A quadrilateral has angles 70°, 95°, 110°, 85° in order. Is it cyclic?', 'චතුරස්‍රයක කෝණ පිළිවෙළින් 70°, 95°, 110°, 85° වේ. එය වෘත්ත චතුරස්‍රයක් ද?', [L('70 + 110 = 180'), L('95 + 85 = 180'), L(B('Yes', 'ඔව්'), '', 1)]),
  Wb('Angles 80°, 90°, 110°, 80° in order. Is it cyclic?', 'කෝණ පිළිවෙළින් 80°, 90°, 110°, 80°. එය වෘත්ත චතුරස්‍රයක් ද?', [L('80 + 110 = 190'), L(B('not 180°: No', '180° නොවේ: නැත'), '', 1)]),
  Wb('Is every rectangle cyclic?', 'සෑම ඍජුකෝණාස්‍රයක්ම වෘත්ත චතුරස්‍රයක් ද?', [L('90° + 90° = 180°'), L(B('Yes', 'ඔව්'), '', 1)]),
  Wb('Is every rhombus cyclic?', 'සෑම රොම්බසයක්ම වෘත්ත චතුරස්‍රයක් ද?', [L(B('opposite angles are equal, not supplementary in general', 'සම්මුඛ කෝණ සමාන ය; සාමාන්‍යයෙන් පරිපූරක නොවේ')), L(B('No, only a square', 'නැත, සමචතුරස්‍රයක් පමණි'), '', 1)]),
  Vb('Moving one vertex: the sum stays 180°.', 'එක් ශීර්ෂයක් ගෙන යාම: එකතුව 180° ලෙසම පවතී.', 'circ11', { mode: 'cyclic' })
]);
EX11['u21-3'] = () => five([
  Vb('Exterior angle = interior opposite angle.', 'බාහිර කෝණය = අභ්‍යන්තර සම්මුඛ කෝණය.', 'circ11', { mode: 'ext' }),
  Wb('BC of cyclic ABCD is produced to E. ∠DCE = 80°. Find ∠BAD.', 'ABCD වෘත්ත චතුරස්‍රයේ BC, E දක්වා දික් කර ඇත. ∠DCE = 80°. ∠BAD සොයන්න.', [L('∠BAD = ∠DCE'), L('= 80°', '', 1)]),
  Wb('∠BAD = 65°. Find ∠BCD and ∠DCE.', '∠BAD = 65°. ∠BCD සහ ∠DCE සොයන්න.', [L('∠BCD = 115°'), L('∠DCE = 65°', '', 1)]),
  Wb('∠DCE = 3x and ∠BAD = x + 40°. Find x.', '∠DCE = 3x සහ ∠BAD = x + 40°. x සොයන්න.', [L('3x = x + 40'), L('x = 20°', '', 1)]),
  Wb('Prove the exterior angle theorem.', 'බාහිර කෝණ ප්‍රමේයය සාධනය කරන්න.', [L('∠DCE + ∠BCD = 180°'), L('∠BAD + ∠BCD = 180°'), L('∠DCE = ∠BAD', '', 1)])
]);

/* ======================= Unit 22: Tangents ======================= */
EX11['u22-1'] = () => five([
  Vb('The tangent is perpendicular to the radius.', 'ස්පර්ශකය අරයට ලම්බ වේ.', 'circ11', { mode: 'tan' }),
  Wb('OA = 5 cm is a radius, PA is a tangent, OP = 13 cm. Find PA.', 'OA = 5 cm අරයක් වන අතර PA ස්පර්ශකයකි, OP = 13 cm. PA සොයන්න.', [L('∠OAP = 90°'), L('PA² = 169 − 25'), L('PA = 12 cm', '', 1)]),
  Wb('PA = 24 cm is a tangent and the radius is 7 cm. Find OP.', 'PA = 24 cm ස්පර්ශකයක් වන අතර අරය 7 cm. OP සොයන්න.', [L('OP² = 576 + 49'), L('OP = 25 cm', '', 1)]),
  Wb('A tangent at A makes ∠OPA = 35°. Find ∠AOP.', 'A හිදී ස්පර්ශකයක් ∠OPA = 35° සාදයි. ∠AOP සොයන්න.', [L('180° − 90° − 35°'), L('= 55°', '', 1)]),
  Wb('How many tangents can be drawn at one point on a circle?', 'වෘත්තයක් මත එක් ලක්ෂ්‍යයකදී ස්පර්ශක කීයක් ඇඳිය හැකි ද?', [L(B('only one line is perpendicular to OA at A', 'A හිදී OA ට ලම්බ රේඛාව එකක් පමණි')), L(B('one', 'එකක්'), '', 1)])
]);
EX11['u22-2'] = () => five([
  Vb('Two tangents from an external point.', 'බාහිර ලක්ෂ්‍යයක සිට ස්පර්ශක දෙකක්.', 'circ11', { mode: 'two' }),
  Wb('PA and PB are tangents, PA = 9 cm. Find PB.', 'PA සහ PB ස්පර්ශක වේ, PA = 9 cm. PB සොයන්න.', [L('PA = PB'), L('= 9 cm', '', 1)]),
  Wb('∠APB = 60°. Find ∠APO.', '∠APB = 60°. ∠APO සොයන්න.', [L(B('OP bisects ∠APB', 'OP සමච්ඡේදනය කරයි ∠APB')), L('= 30°', '', 1)]),
  Wb('∠APB = 50°. Find ∠AOB.', '∠APB = 50°. ∠AOB සොයන්න.', [L(B('angles of quadrilateral OAPB: 90 + 90 + 50 + ∠AOB = 360', 'OAPB චතුරස්‍රයේ කෝණ: 90 + 90 + 50 + ∠AOB = 360')), L('∠AOB = 130°', '', 1)]),
  Wb('A circle touches all sides of quadrilateral ABCD. Show AB + CD = AD + BC.', 'වෘත්තයක් ABCD චතුරස්‍රයේ සියලු පාද ස්පර්ශ කරයි. AB + CD = AD + BC බව පෙන්වන්න.', [L(B('equal tangents from each vertex', 'සෑම ශීර්ෂයකින්ම සමාන ස්පර්ශක')), L('AB + CD = (a + b) + (c + d)'), L('AD + BC = (a + d) + (b + c)'), L(B('equal', 'සමාන'), '', 1)])
]);
EX11['u22-3'] = () => five([
  Vb('The alternate segment theorem.', 'ඒකාන්තර වෘත්ත ඛණ්ඩ ප්‍රමේයය.', 'circ11', { mode: 'alt' }),
  Wb('TA is a tangent, ∠TAB = 70°. C is in the alternate segment. Find ∠ACB.', 'TA ස්පර්ශකයකි, ∠TAB = 70°. C ඒකාන්තර වෘත්ත ඛණ්ඩයේ ඇත. ∠ACB සොයන්න.', [L('∠ACB = ∠TAB'), L('= 70°', '', 1)]),
  Wb('∠ACB = 48°. Find the angle between the tangent at A and the chord AB.', '∠ACB = 48°. A හිදී ස්පර්ශකය සහ AB ජ්‍යාය අතර කෝණය සොයන්න.', [L(B('alternate segment theorem', 'ඒකාන්තර වෘත්ත ඛණ්ඩ ප්‍රමේයය')), L('48°', '', 1)]),
  Wb('The tangent at A makes 65° with AB and 50° with AC (other side). Find ∠BAC.', 'A හිදී ස්පර්ශකය AB සමඟ 65° ද AC සමඟ 50° ද (අනෙක් පැත්තේ) සාදයි. ∠BAC සොයන්න.', [L('180° − 65° − 50°'), L('= 65°', '', 1)]),
  Wb('In the same figure find ∠ABC and ∠ACB.', 'එම රූපයේම ∠ABC සහ ∠ACB සොයන්න.', [L(B('∠ACB = 65° (alternate segment)', '∠ACB = 65° (ඒකාන්තර වෘත්ත ඛණ්ඩය)')), L(B('∠ABC = 50° (alternate segment)', '∠ABC = 50° (ඒකාන්තර වෘත්ත ඛණ්ඩය)'), '', 1)])
]);

/* ======================= Unit 23: Constructions ======================= */
EX11['u23-1'] = () => five([
  Vb('Bisect an angle.', 'කෝණයක් සමච්ඡේදනය කරන්න.', 'construct', { mode: 'angle' }),
  Vb('Construct a line through a point parallel to a line.', 'ලක්ෂ්‍යයක් හරහා රේඛාවකට සමාන්තර රේඛාවක් නිර්මාණය කරන්න.', 'construct', { mode: 'parallel' }),
  Vb('Construct a triangle from three sides.', 'පාද තුනකින් ත්‍රිකෝණයක් නිර්මාණය කරන්න.', 'construct', { mode: 'triangle' }),
  Wb('How do you construct an angle of 45°?', '45° කෝණයක් නිර්මාණය කරන්නේ කෙසේ ද?', [L(B('construct 90° (a perpendicular)', '90° නිර්මාණය කරන්න (ලම්බයක්)')), L(B('bisect it', 'එය සමච්ඡේදනය කරන්න'), '', 1)]),
  Wb('Find the locus of points equidistant from two intersecting lines.', 'ඡේදනය වන රේඛා දෙකකට සම දුරින් ඇති ලක්ෂ්‍යවල පථය සොයන්න.', [L(B('the angle bisectors', 'කෝණ සමච්ඡේදක'), '', 1)])
]);
EX11['u23-2'] = () => five([
  Vb('Construct the circumcircle.', 'පරිවෘත්තය නිර්මාණය කරන්න.', 'cons11', { mode: 'circum' }),
  Vb('Construct the incircle.', 'අන්තර්වෘත්තය නිර්මාණය කරන්න.', 'cons11', { mode: 'incircle' }),
  Wb('Where is the circumcentre of a right-angled triangle?', 'ඍජුකෝණික ත්‍රිකෝණයක පරිවෘත්ත කේන්ද්‍රය කොහි ද?', [L(B('the hypotenuse is a diameter', 'කර්ණය විෂ්කම්භයකි')), L(B('at the mid-point of the hypotenuse', 'කර්ණයේ මධ්‍ය ලක්ෂ්‍යයේ'), '', 1)]),
  Wb('Why are two perpendicular bisectors enough?', 'ලම්බ සමච්ඡේදක දෙකක් ප්‍රමාණවත් වන්නේ ඇයි?', [L(B('O is equidistant from A, B and from B, C', 'O ලක්ෂ්‍යය A, B ට සහ B, C ට සම දුරින් ඇත')), L(B('so OA = OB = OC', 'එබැවින් OA = OB = OC'), '', 1)]),
  Wb('The incircle of a triangle with sides 6, 8, 10 cm has radius r. Find r (area = ½ × r × perimeter).', 'පාද 6, 8, 10 cm වූ ත්‍රිකෝණයක අන්තර්වෘත්තයේ අරය r. r සොයන්න (වර්ගඵලය = ½ × r × පරිමිතිය).', [L(B('area = ½ × 6 × 8 = 24', 'වර්ගඵලය = ½ × 6 × 8 = 24')), L('24 = ½ × r × 24'), L('r = 2 cm', '', 1)])
]);
EX11['u23-3'] = () => five([
  Vb('Tangents from an external point.', 'බාහිර ලක්ෂ්‍යයක සිට ස්පර්ශක.', 'cons11', { mode: 'tanext' }),
  Vb('The tangent at a point on the circle.', 'වෘත්තය මත ලක්ෂ්‍යයකදී ස්පර්ශකය.', 'cons11', { mode: 'tanpt' }),
  Wb('Why is ∠OAP = 90° in the external-point construction?', 'බාහිර ලක්ෂ්‍ය නිර්මාණයේදී ∠OAP = 90° වන්නේ ඇයි?', [L(B('A lies on the circle with diameter OP', 'A පිහිටන්නේ OP විෂ්කම්භය වූ වෘත්තය මත ය')), L(B('angle in a semicircle', 'අර්ධ වෘත්තයේ කෝණය'), '', 1)]),
  Wb('Radius 3 cm, OP = 5 cm. Find the length of each tangent.', 'අරය 3 cm, OP = 5 cm. එක් එක් ස්පර්ශකයේ දිග සොයන්න.', [L('√(25 − 9)'), L('= 4 cm', '', 1)]),
  Wb('List the steps to construct the tangent at A.', 'A හිදී ස්පර්ශකය නිර්මාණය කිරීමේ පියවර ලියන්න.', [L(B('1. draw OA and produce it', '1. OA ඇඳ දික් කරන්න')), L(B('2. construct the perpendicular at A', '2. A හිදී ලම්බය නිර්මාණය කරන්න')), L(B('3. that line is the tangent', '3. එම රේඛාව ස්පර්ශකයයි'), '', 1)])
]);

/* ======================= Unit 24: Sets ======================= */
const VN = (regions, label, caps, counts, three) => ({ viz: 'venn3', p: { regions, label, caps, counts, three } });
EX11['u24-1'] = () => five([
  { q: B('Shade A ∩ B ∩ C.', 'A ∩ B ∩ C අඳුරු කරන්න.'), v: VN(['ABC'], 'A ∩ B ∩ C', [B('Three sets.', 'කුලක තුනක්.'), B('Shade the part common to all three.', 'තුනටම පොදු කොටස අඳුරු කරන්න.'), B('A ∩ B ∩ C.', 'A ∩ B ∩ C.')]) },
  { q: B('Shade A′ ∩ B.', 'A′ ∩ B අඳුරු කරන්න.'), v: VN(['B', 'BC'], 'A′ ∩ B', [B('Three sets.', 'කුලක තුනක්.'), B('Shade B but not A.', 'B හි ඇති නමුත් A හි නැති කොටස අඳුරු කරන්න.'), B('A′ ∩ B.', 'A′ ∩ B.')]) },
  { q: B('Shade (A ∪ B) ∩ C′.', '(A ∪ B) ∩ C′ අඳුරු කරන්න.'), v: VN(['A', 'B', 'AB'], '(A ∪ B) ∩ C′', [B('Three sets.', 'කුලක තුනක්.'), B('Shade A or B, but outside C.', 'A හෝ B, නමුත් C ට පිටතින් ඇති කොටස අඳුරු කරන්න.'), B('(A ∪ B) ∩ C′.', '(A ∪ B) ∩ C′.')]) },
  { q: B('Shade (A ∪ B ∪ C)′.', '(A ∪ B ∪ C)′ අඳුරු කරන්න.'), v: VN([''], '(A ∪ B ∪ C)′', [B('Three sets.', 'කුලක තුනක්.'), B('Shade the region outside all three.', 'තුනටම පිටතින් ඇති ප්‍රදේශය අඳුරු කරන්න.'), B('(A ∪ B ∪ C)′.', '(A ∪ B ∪ C)′.')]) },
  { q: B('Describe the shaded region: in A only.', 'අඳුරු කළ ප්‍රදේශය විස්තර කරන්න: A හි පමණි.'), v: VN(['A'], 'A ∩ B′ ∩ C′', [B('Three sets.', 'කුලක තුනක්.'), B('The region in A but in neither B nor C.', 'A හි ඇති නමුත් B හෝ C හි නැති ප්‍රදේශය.'), B('A ∩ B′ ∩ C′, that is A ∩ (B ∪ C)′.', 'A ∩ B′ ∩ C′, එනම් A ∩ (B ∪ C)′.')]) }
]);
EX11['u24-2'] = () => five([
  Vb('Fill a three-set Venn diagram.', 'කුලක තුනක වෙන් රූපයක් පුරවන්න.', 'venn3', CONTENT11('u24-2').p),
  Wb('n(A) = 20, n(B) = 15, n(A ∩ B) = 6. Find n(A ∪ B).', 'n(A) = 20, n(B) = 15, n(A ∩ B) = 6. n(A ∪ B) සොයන්න.', [L('20 + 15 − 6'), L('= 29', '', 1)]),
  Wb('In a class of 40, 25 like tea, 18 like coffee and 7 like neither. How many like both?', '40 දෙනෙකුගේ පන්තියක 25 දෙනෙක් තේ ද, 18 දෙනෙක් කෝපි ද කැමති අතර 7 දෙනෙක් දෙකටම අකමැති ය. දෙකටම කැමති කී දෙනෙක් ද?', [L('n(T ∪ C) = 33'), L('25 + 18 − x = 33'), L('x = 10', '', 1)]),
  Wb('60 students: 30 play cricket, 25 football, 20 volleyball; 10 play C & F, 8 F & V, 7 C & V, 3 all three. How many play none?', 'සිසුන් 60: 30 ක්‍රිකට්, 25 පාපන්දු, 20 වොලිබෝල්; 10 ක්‍රිකට් සහ පාපන්දු, 8 පාපන්දු සහ වොලිබෝල්, 7 ක්‍රිකට් සහ වොලිබෝල්, 3 තුනම. කිසිවක් ක්‍රීඩා නොකරන්නේ කී දෙනෙක් ද?', [
    L('30 + 25 + 20 − 10 − 8 − 7 + 3 = 53', n2('Add the singles, subtract the pairs, add back the triple.', 'තනි කුලක එකතු කර, යුගල අඩු කර, තුනම ඇති කොටස නැවත එකතු කරන්න.')), L('60 − 53'), L('= 7', '', 1)]),
  Wb('n(ε) = 60, n(A) = 35, n(B) = 30, n(A′ ∩ B′) = 5. Find n(A ∩ B).', 'n(ε) = 60, n(A) = 35, n(B) = 30, n(A′ ∩ B′) = 5. n(A ∩ B) සොයන්න.', [L('n(A ∪ B) = 55'), L('35 + 30 − x = 55'), L('x = 10', '', 1)])
]);

/* ======================= Unit 25: Probability ======================= */
const TR = (names, p1, p2, hl, result, caps) => ({ viz: 'tree2', p: { names, p1, p2, hl, result, caps } });
EX11['u25-1'] = () => five([
  Vb('Two draws without replacement.', 'ආපසු නොදමා ඇදීම් දෙකක්.', 'tree2', CONTENT11('u25-1').p),
  Wb('A coin is tossed twice. Are the tosses independent? Find P(two heads).', 'කාසියක් දෙවරක් උඩ දමයි. උඩ දැමීම් ස්වායත්ත ද? P(සිරස් දෙකක්) සොයන්න.', [L(B('the first toss does not affect the second', 'පළමු උඩ දැමීම දෙවැන්නට බල නොපායි')), L('½ × ½'), L('= ¼', '', 1)]),
  Wb('A bag has 4 red and 6 blue. Two are taken without replacement. Find P(both blue).', 'බෑගයක රතු 4 ක් සහ නිල් 6 ක් ඇත. ආපසු නොදමා දෙකක් ගනී. P(දෙකම නිල්) සොයන්න.', [L('6/10 × 5/9'), L('= 30/90'), L('= 1/3', '', 1)]),
  Wb('Same bag, with replacement. Find P(both blue).', 'එම බෑගයම, ආපසු දමමින්. P(දෙකම නිල්) සොයන්න.', [L('6/10 × 6/10'), L('= 9/25', '', 1)]),
  Wb('P(A) = 0.4, P(B) = 0.5 and P(A ∩ B) = 0.2. Are A and B independent?', 'P(A) = 0.4, P(B) = 0.5 සහ P(A ∩ B) = 0.2. A සහ B ස්වායත්ත ද?', [L('P(A) × P(B) = 0.2'), L('= P(A ∩ B)'), L(B('Yes', 'ඔව්'), '', 1)])
]);
EX11['u25-2'] = () => five([
  Vb('Two dice: P(total 7).', 'දාදු කැට දෙකක්: P(එකතුව 7).', 'prob', { mode: 'grid' }),
  Vb('A coin and a die.', 'කාසියක් සහ දාදු කැටයක්.', 'prob', { mode: 'indep' }),
  Wb('Two dice: find P(both even).', 'දාදු කැට දෙකක්: P(දෙකම ඉරට්ටේ) සොයන්න.', [L(B('3 × 3 = 9 cells', 'කොටු 3 × 3 = 9')), L('9/36'), L('= ¼', '', 1)]),
  Wb('Two dice: find P(total greater than 9).', 'දාදු කැට දෙකක්: P(එකතුව 9 ට වැඩි) සොයන්න.', [L(B('totals 10: 3, 11: 2, 12: 1', 'එකතුව 10: 3, 11: 2, 12: 1')), L('6/36'), L('= 1/6', '', 1)]),
  Wb('Box A has cards numbered 1, 2, 3 and box B has cards numbered 1, 2. One card is taken from each box. Find P(product is even).', 'A පෙට්ටියේ 1, 2, 3 ලෙස අංක කළ කාඩ්පත් ද B පෙට්ටියේ 1, 2 ලෙස අංක කළ කාඩ්පත් ද ඇත. එක් එක් පෙට්ටියෙන් කාඩ්පතක් බැගින් ගනී. P(ගුණිතය ඉරට්ටේ) සොයන්න.', [L(B('6 outcomes; odd products: (1,1), (3,1)', 'ප්‍රතිඵල 6; ඔත්තේ ගුණිත: (1,1), (3,1)')), L('1 − 2/6'), L('= 2/3', '', 1)])
]);
EX11['u25-3'] = () => five([
  Vb('A tree diagram for two exams.', 'විභාග දෙකක් සඳහා රුක් සටහනක්.', 'tree2', CONTENT11('u25-3').p),
  { q: B('A bag has 2 red and 3 blue balls. Two are drawn with replacement. Find P(one of each colour).', 'බෑගයක රතු බෝල 2 ක් සහ නිල් බෝල 3 ක් ඇත. ආපසු දමමින් දෙකක් ඇදී. P(එක් එක් පාටින් එකක්) සොයන්න.'), v: TR([B('red', 'රතු'), B('blue', 'නිල්')], [2, 5], [[[2, 5], [3, 5]], [[2, 5], [3, 5]]], [1, 2], B('P = 6/25 + 6/25 = 12/25', 'P = 6/25 + 6/25 = 12/25'), [B('First draw: red 2/5, blue 3/5.', 'පළමු වර: රතු 2/5, නිල් 3/5.'), B('With replacement the second draw is the same.', 'ආපසු දමන බැවින් දෙවන වර එලෙසම ය.'), B('Multiply along the paths.', 'මාර්ග දිගේ ගුණ කරන්න.'), B('Add red–blue and blue–red: 12/25.', 'රතු–නිල් සහ නිල්–රතු එකතු කරන්න: 12/25.')]) },
  { q: B('Same bag without replacement. Find P(both red).', 'එම බෑගයම ආපසු නොදමා. P(දෙකම රතු) සොයන්න.'), v: TR([B('red', 'රතු'), B('blue', 'නිල්')], [2, 5], [[[1, 4], [3, 4]], [[2, 4], [2, 4]]], [0], B('P(red, red) = 2/20 = 1/10', 'P(රතු, රතු) = 2/20 = 1/10'), [B('First draw: red 2/5.', 'පළමු වර: රතු 2/5.'), B('After a red: 1 red of 4 left.', 'රතු එකකට පසු: ඉතිරි 4 න් රතු 1 ක්.'), B('Multiply: 2/5 × 1/4.', 'ගුණ කරන්න: 2/5 × 1/4.'), B('= 1/10.', '= 1/10.')]) },
  Wb('P(rain) = 0.3 on each of two days, independently. Find P(rain on at least one day).', 'දින දෙකේ එක් එක් දිනයේ P(වැසි) = 0.3, ස්වායත්තව. P(අවම වශයෙන් එක් දිනයක වැසි) සොයන්න.', [L(B('P(no rain both days) = 0.7 × 0.7 = 0.49', 'P(දින දෙකෙහිම වැසි නැත) = 0.7 × 0.7 = 0.49')), L('1 − 0.49'), L('= 0.51', '', 1)]),
  Wb('A box has 3 good and 2 faulty bulbs. Two are tested without replacement. Find P(exactly one faulty).', 'පෙට්ටියක හොඳ බල්බ 3 ක් සහ දෝෂ සහිත බල්බ 2 ක් ඇත. ආපසු නොදමා දෙකක් පරීක්ෂා කරයි. P(හරියටම එකක් දෝෂ සහිත) සොයන්න.', [L('3/5 × 2/4 = 6/20'), L('2/5 × 3/4 = 6/20'), L('= 12/20 = 3/5', '', 1)])
]);

/** look up the main animation spec of a Grade 11 subtopic (used to reuse it as an example) */
function CONTENT11(id) {
  const m = id.match(/^u(\d+)-(\d+)$/);
  const u = UNITS11.find(x => x.n === +m[1]);
  return u.subs[+m[2] - 1].v;
}
