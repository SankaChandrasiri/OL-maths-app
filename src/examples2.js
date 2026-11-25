/* Worked examples: Units 12–21 */

/* ---------- Unit 12 ---------- */
EX['u12-1'] = () => five([
  V('LCM of 4x²y and 6xy³.', 'chips', { rows: [{ label: '4x²y', f: ['2', '2', 'x', 'x', 'y'] }, { label: '6xy³', f: ['2', '3', 'x', 'y', 'y', 'y'] }], result: '12x²y³' }),
  V('LCM of 3a and 6a².', 'chips', { rows: [{ label: '3a', f: ['3', 'a'] }, { label: '6a²', f: ['2', '3', 'a', 'a'] }], result: '6a²' }),
  V('LCM of 8xy, 6x² and 4y².', 'chips', { rows: [{ label: '8xy', f: ['2', '2', '2', 'x', 'y'] }, { label: '6x²', f: ['2', '3', 'x', 'x'] }, { label: '4y²', f: ['2', '2', 'y', 'y'] }], result: '24x²y²' }),
  W('Find the LCM of 10p²q and 15pq³.', [L('10p²q = 2 × 5 × p² × q'), L('15pq³ = 3 × 5 × p × q³', 'Factorise both.'), L('take 2, 3, 5, p², q³', 'Highest power of each factor.'), L('LCM = 30p²q³', 'Multiply.', 1)]),
  W('Find the LCM of 12a³b, 18ab² and 8b³.', [L('12 = 2²·3, 18 = 2·3², 8 = 2³'), L('number part: 2³ × 3² = 72', 'Highest powers of 2 and 3.'), L('letters: a³, b³', 'Highest powers.'), L('LCM = 72a³b³', 'Multiply.', 1)])
]);
EX['u12-2'] = () => five([
  V('LCM of 2(x + 1) and 3(x + 1)².', 'chips', { rows: [{ label: '2(x + 1)', f: ['2', '(x+1)'] }, { label: '3(x + 1)²', f: ['3', '(x+1)', '(x+1)'] }], result: '6(x + 1)²' }),
  V('LCM of 4(x − 2) and 6(x − 2).', 'chips', { rows: [{ label: '4(x − 2)', f: ['2', '2', '(x−2)'] }, { label: '6(x − 2)', f: ['2', '3', '(x−2)'] }], result: '12(x − 2)' }),
  V('LCM of (x + 3) and (x − 1).', 'chips', { rows: [{ label: 'x + 3', f: ['(x+3)'] }, { label: 'x − 1', f: ['(x−1)'] }], result: '(x + 3)(x − 1)' }),
  W('Find the LCM of 5(a + b)² and 10(a + b).', [L('5(a + b)²,  2 × 5(a + b)'), L('number: 10', 'LCM of 5 and 10.'), L('bracket: (a + b)²', 'Highest power.'), L('LCM = 10(a + b)²', 'Multiply.', 1)]),
  W('Find the LCM of 3x(x + 2), 6(x + 2)² and 4x².', [L('numbers: 3, 6, 4 → 12'), L('x: highest power x²', 'From 4x².'), L('(x + 2): highest power 2', 'From 6(x + 2)².'), L('LCM = 12x²(x + 2)²', 'Multiply.', 1)])
]);
EX['u12-3'] = () => five([
  V('LCM of x² − 4 and x² + 5x + 6.', 'chips', { rows: [{ label: 'x² − 4', f: ['(x+2)', '(x−2)'] }, { label: 'x² + 5x + 6', f: ['(x+2)', '(x+3)'] }], result: '(x + 2)(x − 2)(x + 3)' }),
  W('Find the LCM of x² − 9 and x + 3.', [L('x² − 9 = (x + 3)(x − 3)'), L('x + 3 is already a factor', 'Nothing new to add.'), L('LCM = (x + 3)(x − 3)', '', 1)].map((l, i) => (i === 2 ? { ...l, n: 'LCM = x² − 9.' } : l))),
  W('Find the LCM of 2x + 4 and x² − 4.', [L('2x + 4 = 2(x + 2)'), L('x² − 4 = (x + 2)(x − 2)', 'Factorise both.'), L('LCM = 2(x + 2)(x − 2)', 'Each factor once.', 1)]),
  W('Find the LCM of x² + 3x + 2 and x² + 4x + 3.', [L('(x + 1)(x + 2)'), L('(x + 1)(x + 3)', 'Factorise each trinomial.'), L('LCM = (x + 1)(x + 2)(x + 3)', 'Common factor (x + 1) once.', 1)]),
  W('Find the LCM of x² − 1, x² + 2x + 1 and 3x − 3.', [L('x² − 1 = (x + 1)(x − 1)'), L('x² + 2x + 1 = (x + 1)²', 'Perfect square.'), L('3x − 3 = 3(x − 1)', 'Common factor.'), L('LCM = 3(x + 1)²(x − 1)', 'Highest powers.', 1)])
]);

/* ---------- Unit 13 ---------- */
EX['u13-1'] = () => five([
  W('Simplify x/2 + x/3.', [L([['/', 'x', '2'], ' + ', ['/', 'x', '3']]), L([['/', '3x', '6'], ' + ', ['/', '2x', '6']], 'LCM of 2 and 3 is 6.'), L([['/', '5x', '6']], 'Add the numerators.', 1)]),
  W('Simplify 3/a − 1/(2a).', [L([['/', '3', 'a'], ' − ', ['/', '1', '2a']]), L([['/', '6', '2a'], ' − ', ['/', '1', '2a']], 'LCM is 2a.'), L([['/', '5', '2a']], 'Subtract the numerators.', 1)]),
  W('Simplify 2/(3x) + 1/(2x).', [L([['/', '2', '3x'], ' + ', ['/', '1', '2x']]), L([['/', '4', '6x'], ' + ', ['/', '3', '6x']], 'LCM is 6x.'), L([['/', '7', '6x']], 'Add.', 1)]),
  W('Simplify 5/(4p) − 2/(3p²).', [L([['/', '5', '4p'], ' − ', ['/', '2', '3p²']]), L([['/', '15p', '12p²'], ' − ', ['/', '8', '12p²']], 'LCM is 12p².'), L([['/', '15p − 8', '12p²']], 'Subtract.', 1)]),
  W('Simplify a/(bc) + b/(ac) − c/(ab).', [L([['/', 'a', 'bc'], ' + ', ['/', 'b', 'ac'], ' − ', ['/', 'c', 'ab']]), L('LCM = abc', 'Each denominator is missing one letter.'), L([['/', 'a²', 'abc'], ' + ', ['/', 'b²', 'abc'], ' − ', ['/', 'c²', 'abc']], 'Multiply each by the missing letter.'), L([['/', 'a² + b² − c²', 'abc']], 'Combine.', 1)])
]);
EX['u13-2'] = () => five([
  W('Simplify 1/(x + 1) + 1/(x + 2).', [L([['/', '1', 'x + 1'], ' + ', ['/', '1', 'x + 2']]), L([['/', '(x + 2) + (x + 1)', '(x + 1)(x + 2)']], 'Common denominator.'), L([['/', '2x + 3', '(x + 1)(x + 2)']], 'Collect.', 1)]),
  W('Simplify 3/(x − 2) − 1/(x + 2).', [L([['/', '3', 'x − 2'], ' − ', ['/', '1', 'x + 2']]), L([['/', '3(x + 2) − (x − 2)', '(x − 2)(x + 2)']], BI('Use the common denominator (x − 2)(x + 2) and multiply each numerator by the other bracket.', 'පොදු හරය (x − 2)(x + 2) භාවිත කර එක් එක් ලවය අනෙක් වරහනෙන් ගුණ කරන්න.')), L([['/', '3x + 6 − x + 2', '(x − 2)(x + 2)']], 'Expand. The minus changes both signs.'), L([['/', '2x + 8', 'x² − 4']], 'Collect.', 1)]),
  W('Simplify 2/(x + 3) + 5/(x − 1).', [L([['/', '2', 'x + 3'], ' + ', ['/', '5', 'x − 1']]), L([['/', '2(x − 1) + 5(x + 3)', '(x + 3)(x − 1)']], BI('Use the common denominator (x + 3)(x − 1) and multiply each numerator by the other bracket.', 'පොදු හරය (x + 3)(x − 1) භාවිත කර එක් එක් ලවය අනෙක් වරහනෙන් ගුණ කරන්න.')), L([['/', '2x − 2 + 5x + 15', '(x + 3)(x − 1)']], 'Expand.'), L([['/', '7x + 13', '(x + 3)(x − 1)']], 'Collect.', 1)]),
  W('Simplify x/(x − 4) − 4/(x + 4).', [L([['/', 'x', 'x − 4'], ' − ', ['/', '4', 'x + 4']]), L([['/', 'x(x + 4) − 4(x − 4)', '(x − 4)(x + 4)']], BI('Use the common denominator (x − 4)(x + 4) and multiply each numerator by the other bracket.', 'පොදු හරය (x − 4)(x + 4) භාවිත කර එක් එක් ලවය අනෙක් වරහනෙන් ගුණ කරන්න.')), L([['/', 'x² + 4x − 4x + 16', 'x² − 16']], 'Expand.'), L([['/', 'x² + 16', 'x² − 16']], 'The x terms cancel.', 1)]),
  W('Simplify 3/(x² − 1) + 1/(x + 1).', [L([['/', '3', '(x + 1)(x − 1)'], ' + ', ['/', '1', 'x + 1']], 'Factorise x² − 1 first.'), L([['/', '3 + (x − 1)', '(x + 1)(x − 1)']], 'LCM is (x + 1)(x − 1).'), L([['/', 'x + 2', 'x² − 1']], 'Collect.', 1)])
]);

/* ---------- Unit 14 ---------- */
const taxEx = (rate, base, total, baseLabel, taxLabel, caps) => ({ rate, base, total, baseLabel, taxLabel, caps });
EX['u14-1'] = () => five([
  V('A TV costs Rs. 40 000 + 15% VAT.', 'tax', taxEx(15, 'Rs. 40 000', 'Price with VAT = Rs. 46 000', 'price before VAT', 'VAT Rs. 6 000',
    ['A TV costs Rs. 40 000 before VAT. VAT is 15%.', 'Each 10% block is Rs. 4 000.', 'VAT = 15% of 40 000 = Rs. 6 000.', 'Price with VAT = Rs. 46 000.'])),
  V('An imported phone valued at Rs. 80 000 pays 25% customs duty.', 'tax', taxEx(25, 'Rs. 80 000', 'Cost with duty = Rs. 100 000', 'value of the phone', 'duty Rs. 20 000',
    ['A phone is valued at Rs. 80 000. Customs duty is 25%.', 'Each 10% block is Rs. 8 000.', 'Duty = 25% of 80 000 = Rs. 20 000.', 'Cost with duty = Rs. 100 000.'])),
  W('A house has an annual value of Rs. 48 000. Rates are 6%. Find the quarterly payment.', [L('annual rates = 6/100 × 48 000'), L('= Rs. 2880', 'Rates for one year.'), L('per quarter = 2880 ÷ 4', 'A year has 4 quarters.'), L('= Rs. 720', 'Rs. 720 each quarter.', 1)]),
  W('A bill including 8% VAT is Rs. 5400. Find the price before VAT.', [L('108% = Rs. 5400'), L('1% = 5400 ÷ 108 = 50', 'The price with VAT is 108% of the original.'), L('100% = Rs. 5000', 'The price before VAT.', 1)]),
  W('A car is valued at Rs. 3 000 000. Duty is 60%, then 10% VAT is charged on (value + duty). Find the total.', [L('duty = 60% × 3 000 000 = 1 800 000'), L('value + duty = 4 800 000', 'Add the duty.'), L('VAT = 10% × 4 800 000 = 480 000', 'VAT is on the new amount.'), L('total = Rs. 5 280 000', 'Add everything.', 1)])
]);
EX['u14-2'] = () => five([
  V('Rs. 50 000 at 10% simple interest.', 'interest', { P: 50000, R: 10 }),
  V('Rs. 20 000 at 6% simple interest.', 'interest', { P: 20000, R: 6 }),
  W('Find the simple interest on Rs. 15 000 at 8% for 3 years.', [L('I = PRT/100'), L('= 15 000 × 8 × 3 ÷ 100', 'Substitute.'), L('= Rs. 3600', '', 1)].map((l, i) => (i === 2 ? { ...l, n: 'Interest = Rs. 3600.' } : l))),
  W('Rs. 40 000 earns Rs. 9600 in 2 years. Find the rate.', [L('R = 100I ÷ (PT)'), L('= 100 × 9600 ÷ (40 000 × 2)', 'Rearrange I = PRT/100.'), L('= 12%', 'The rate is 12% per year.', 1)]),
  W('How long will money take to double at 8% simple interest?', [L('interest needed = P'), L('P = P × 8 × T ÷ 100', 'Doubling means interest equals the principal.'), L('T = 100 ÷ 8 = 12.5', 'P cancels.'), L('12½ years', 'It takes 12½ years.', 1)])
]);

/* ---------- Unit 15 ---------- */
EX['u15-1'] = () => five([
  V('Solve 2x + 3 = 11 on a balance.', 'balance', { a: 2, b: 3, c: 11 }),
  V('Solve 3x + 2 = 14 on a balance.', 'balance', { a: 3, b: 2, c: 14 }),
  W('Solve 5x − 7 = 18.', [L('5x − 7 = 18'), L('5x = 25', 'Add 7 to both sides.'), L('x = 5', 'Divide by 5.', 1)]),
  W('Solve 3(2x − 1) = 2(x + 5).', [L('6x − 3 = 2x + 10', 'Expand both sides.'), L('4x = 13', 'Collect x on the left, numbers on the right.'), L('x = 13/4 = 3¼', 'Divide by 4.', 1)]),
  W('Solve (x + 1)/3 − (x − 2)/4 = 2.', [L('4(x + 1) − 3(x − 2) = 24', 'Multiply every term by 12.'), L('4x + 4 − 3x + 6 = 24', 'Expand carefully.'), L('x + 10 = 24', 'Collect.'), L('x = 14', 'Subtract 10.', 1)])
]);
EX['u15-2'] = () => five([
  V('Solve x + y = 5 and 2x − y = 1 using a graph.', 'graph', { mode: 'simul' }),
  W('Solve x + y = 9 and x − y = 3.', [L('2x = 12', 'Add the equations: y cancels.'), L('x = 6', 'Divide by 2.'), L('y = 9 − 6 = 3', 'Substitute back.', 1)]),
  W('Solve 2x + y = 11 and x + y = 7.', [L('x = 4', 'Subtract the second from the first.'), L('4 + y = 7', 'Substitute.'), L('y = 3', 'So x = 4, y = 3.', 1)]),
  W('Solve 3x + 2y = 16 and 2x − y = 6.', [L('4x − 2y = 12', 'Multiply the second equation by 2.'), L('7x = 28', 'Add to the first: y cancels.'), L('x = 4', 'Divide by 7.'), L('y = 2(4) − 6 = 2', 'Substitute.', 1)]),
  W('2 pens and 3 books cost Rs. 480; 4 pens and 1 book cost Rs. 360. Find each price.', [L('2p + 3b = 480,  4p + b = 360'), L('4p + 6b = 960', 'Double the first.'), L('5b = 600  ⇒  b = 120', 'Subtract the second.'), L('4p = 240  ⇒  p = 60', 'Substitute.'), L('pen Rs. 60, book Rs. 120', '', 1)].map((l, i) => (i === 4 ? { ...l, n: 'A pen costs Rs. 60 and a book Rs. 120.' } : l)))
]);
EX['u15-3'] = () => five([
  V('Solve x² − x − 6 = 0 and see it on the graph.', 'graph', { mode: 'quad' }),
  W('Solve x² = 25.', [L('x² = 25'), L('x = ±5', 'Two square roots.', 1)]),
  W('Solve x² + 5x + 6 = 0.', [L('(x + 2)(x + 3) = 0', 'Factorise.'), L('x + 2 = 0 or x + 3 = 0', 'One factor must be 0.'), L('x = −2 or x = −3', '', 1)].map((l, i) => (i === 2 ? { ...l, n: 'Two solutions.' } : l))),
  W('Solve 2x² − 7x + 3 = 0.', [L('(2x − 1)(x − 3) = 0', 'Factorise (ac = 6: −1 and −6).'), L('2x − 1 = 0 or x − 3 = 0', BI('A product is 0 only when one of its factors is 0.', 'ගුණිතයක් 0 වන්නේ එහි සාධකයක් 0 වූ විට පමණි.')), L('x = ½ or x = 3', 'Solve each.', 1)]),
  W('A rectangle is 3 cm longer than it is wide. Its area is 40 cm². Find the width.', [L('x(x + 3) = 40'), L('x² + 3x − 40 = 0', 'Expand and rearrange.'), L('(x + 8)(x − 5) = 0', 'Factorise.'), L('x = 5 (x = −8 is impossible)', 'A length cannot be negative.'), L('width 5 cm, length 8 cm', '', 1)].map((l, i) => (i === 4 ? { ...l, n: 'Width 5 cm.' } : l)))
]);

/* ---------- Unit 16 ---------- */
EX['u16-1'] = () => five([
  V('Turn a parallelogram half a turn.', 'para', { mode: 'rotate' }),
  W('In parallelogram ABCD, ∠A = 65°. Find all the angles.', [L('∠C = ∠A = 65°', 'Opposite angles are equal.'), L('∠B = 180° − 65° = 115°', 'Adjacent angles are co-interior.'), L('∠D = ∠B = 115°', 'Opposite angles.', 1)]),
  W('Find the perimeter of parallelogram PQRS with PQ = 9 cm, QR = 6 cm.', [L('PQ = SR = 9, QR = PS = 6'), L('P = 2(9 + 6) = 30 cm', 'Opposite sides are equal.', 1)]),
  W('Opposite angles are (3x + 20)° and (5x − 10)°. Find x and the angles.', [L('3x + 20 = 5x − 10'), L('30 = 2x  ⇒  x = 15', 'Solve.'), L('angles: 65° and 115°', 'One pair is 65°; the other pair is 180° − 65°.', 1)]),
  W('In parallelogram ABCD, ∠A : ∠B = 2 : 3. Find ∠C.', [L('∠A + ∠B = 180°', 'Co-interior angles.'), L('5 parts = 180°  ⇒  1 part = 36°', BI('The ratio 2 : 3 has 5 parts, and together they make 180°.', '2 : 3 අනුපාතයේ කොටස් 5 ක් ඇති අතර ඒවා එක්ව 180° සාදයි.')), L('∠A = 72°', '2 parts.'), L('∠C = ∠A = 72°', 'Opposite angles.', 1)])
]);
EX['u16-2'] = () => five([
  V('The diagonals bisect each other.', 'para', { mode: 'diag' }),
  W('AC = 18 cm and BD = 12 cm. Find AO and BO.', [L('AO = 18 ÷ 2 = 9 cm'), L('BO = 12 ÷ 2 = 6 cm', 'O is the midpoint of both diagonals.', 1)]),
  W('AO = 7 cm, BO = 4 cm. Find AC + BD.', [L('AC = 14, BD = 8'), L('AC + BD = 22 cm', 'Double each.', 1)]),
  W('AO = 2x + 1 and OC = 3x − 4. Find AC.', [L('2x + 1 = 3x − 4', 'AO = OC.'), L('x = 5', BI('Collect x on one side: 1 + 4 = 3x − 2x.', 'x එක් පැත්තකට ගන්න: 1 + 4 = 3x − 2x.')), L('AO = 11  ⇒  AC = 22', 'Double AO.', 1)]),
  W('Prove that the diagonals of a parallelogram bisect each other.', [L('AB = DC', 'Opposite sides.'), L('∠OAB = ∠OCD, ∠OBA = ∠ODC', 'Alternate angles, AB ∥ DC.'), L('△AOB ≡ △COD (ASA)', BI('AB = CD (opposite sides) with the two pairs of equal alternate angles: ASA.', 'AB = CD (සම්මුඛ පාද) සහ සමාන ඒකාන්තර කෝණ යුගල දෙක: කෝ.පා.කෝ.')), L('AO = OC, BO = OD', 'Corresponding sides.', 1)])
]);

/* ---------- Unit 17 ---------- */
EX['u17-1'] = () => five([
  V('Opposite sides equal, or opposite angles equal.', 'para', { mode: 'cond', list: ['sides', 'angles'] }),
  W('Angles in order 70°, 110°, 70°, 110°. Is it a parallelogram?', [L('∠A = ∠C = 70°'), L('∠B = ∠D = 110°', 'Both pairs of opposite angles are equal.'), L('Yes, a parallelogram', '', 1)].map((l, i) => (i === 2 ? { ...l, n: 'It is a parallelogram.' } : l))),
  W('Sides in order 5, 8, 5, 8 cm. Is it a parallelogram?', [L('AB = CD = 5, BC = DA = 8'), L('Yes', 'Both pairs of opposite sides are equal.', 1)]),
  W('Angles in order 80°, 100°, 90°, 90°. Is it a parallelogram?', [L('∠A = 80°, ∠C = 90°'), L('opposite angles differ', '∠A ≠ ∠C.'), L('No', 'It is not a parallelogram.', 1)]),
  W('Prove: if both pairs of opposite sides are equal, ABCD is a parallelogram.', [L('AB = CD, BC = DA, AC common'), L('△ABC ≡ △CDA (SSS)'), L('∠BAC = ∠DCA', 'So AB ∥ DC (alternate angles).'), L('∠BCA = ∠DAC', 'So AD ∥ BC.'), L('ABCD is a parallelogram', '', 1)].map((l, i) => (i === 4 ? { ...l, n: 'Both pairs of opposite sides are parallel.' } : l)))
]);
EX['u17-2'] = () => five([
  V('Diagonals bisect, or one pair equal and parallel.', 'para', { mode: 'cond', list: ['diag', 'onepair'] }),
  W('The diagonals of PQRS meet at O with PO = OR and QO = OS. What is PQRS?', [L('PR is bisected at O'), L('QS is bisected at O', 'Both diagonals are bisected.'), L('PQRS is a parallelogram', '', 1)].map((l, i) => (i === 2 ? { ...l, n: 'It is a parallelogram.' } : l))),
  W('AB ∥ DC and AB = DC = 6 cm. What is ABCD?', [L('one pair equal and parallel'), L('ABCD is a parallelogram', 'That condition is enough.', 1)]),
  W('AB ∥ DC, AB = 3x − 2, DC = x + 6. Find x so ABCD is a parallelogram.', [L('3x − 2 = x + 6', 'Need AB = DC.'), L('2x = 8', BI('Subtract x and add 2 to both sides.', 'දෙපැත්තෙන්ම x අඩු කර 2 එකතු කරන්න.')), L('x = 4', 'Then AB = DC = 10.', 1)]),
  W('M is the midpoint of AC and BD in quadrilateral ABCD, and AC = BD. What is ABCD?', [L('diagonals bisect each other'), L('so ABCD is a parallelogram'), L('diagonals are also equal', 'A parallelogram with equal diagonals.'), L('ABCD is a rectangle', '', 1)].map((l, i) => (i === 3 ? { ...l, n: 'It is a rectangle.' } : l)))
]);

/* ---------- Unit 18 ---------- */
EX['u18-1'] = () => five([
  V('A = {x : x is prime, x < 20}.', 'setbuilder', {}),
  W('List A = {x : x is an odd number, 2 < x < 12}.', [L('odd numbers between 2 and 12'), L('A = {3, 5, 7, 9, 11}', 'Do not include 2 or 12.', 1)]),
  W('List B = {x : x is a factor of 18}.', [L('1 × 18, 2 × 9, 3 × 6'), L('B = {1, 2, 3, 6, 9, 18}', 'All the factors.', 1)]),
  W('Write {4, 8, 12, 16} in set builder notation.', [L('the numbers are multiples of 4'), L('they are less than 20', 'Stop before 20.'), L('{x : x is a multiple of 4, x < 20}', '', 1)].map((l, i) => (i === 2 ? { ...l, n: 'One correct description.' } : l))),
  W('C = {x : x is a whole number, x² < 30}. Find n(C).', [L('0² = 0, …, 5² = 25 < 30'), L('6² = 36 > 30', 'Stop at 5.'), L('C = {0, 1, 2, 3, 4, 5}'), L('n(C) = 6', '', 1)].map((l, i) => (i === 3 ? { ...l, n: 'C has 6 elements.' } : l)))
]);
EX['u18-2'] = () => five([
  V('Regions of a Venn diagram.', 'venn', { mode: 'regions' }),
  W('A = {1, 2, 3, 4}, B = {3, 4, 5}. Find A ∩ B and A ∪ B.', [L('A ∩ B = {3, 4}', 'In both.'), L('A ∪ B = {1, 2, 3, 4, 5}', 'In either.', 1)]),
  W('ε = {1, …, 8}, A = {2, 4, 6, 8}. Find A′.', [L('everything not in A'), L('A′ = {1, 3, 5, 7}', '', 1)].map((l, i) => (i === 1 ? { ...l, n: 'The complement of A.' } : l))),
  W('ε = {1, …, 10}, A = {1, 2, 3, 4, 5}, B = {4, 5, 6, 7}. Find A ∩ B′.', [L('B′ = {1, 2, 3, 8, 9, 10}'), L('A ∩ B′ = {1, 2, 3}', 'In A and not in B.', 1)]),
  W('ε = {1, …, 12}, A = multiples of 2, B = multiples of 3. Find (A ∪ B)′.', [L('A = {2, 4, 6, 8, 10, 12}'), L('B = {3, 6, 9, 12}', BI('List the multiples of 3 up to 12.', '12 දක්වා 3 හි ගුණාකාර ලියන්න.')), L('A ∪ B = {2, 3, 4, 6, 8, 9, 10, 12}', BI('Put together every element in A or B, writing each once.', 'A හෝ B හි ඇති සෑම අවයවයක්ම එක් වරක් ලියා එකතු කරන්න.')), L('(A ∪ B)′ = {1, 5, 7, 11}', 'Neither a multiple of 2 nor 3.', 1)])
]);
EX['u18-3'] = () => five([
  V('n(A ∪ B) = n(A) + n(B) − n(A ∩ B).', 'venn', { mode: 'count' }),
  W('n(A) = 12, n(B) = 9, n(A ∩ B) = 4. Find n(A ∪ B).', [L('12 + 9 − 4'), L('= 17', '', 1)].map((l, i) => (i === 1 ? { ...l, n: 'n(A ∪ B) = 17.' } : l))),
  W('n(A ∪ B) = 30, n(A) = 18, n(B) = 20. Find n(A ∩ B).', [L('30 = 18 + 20 − n(A ∩ B)'), L('n(A ∩ B) = 8', '38 − 30.', 1)]),
  W('40 students: 25 like tea, 20 like coffee, 8 like both. How many like neither?', [L('tea or coffee = 25 + 20 − 8 = 37'), L('neither = 40 − 37 = 3', '', 1)].map((l, i) => (i === 1 ? { ...l, n: '3 students like neither.' } : l))),
  W('In a class of 35, 20 play cricket, 18 play football and 5 play neither. How many play both?', [L('play at least one = 35 − 5 = 30'), L('30 = 20 + 18 − both', 'Use the formula.'), L('both = 8', '', 1)].map((l, i) => (i === 2 ? { ...l, n: '8 play both.' } : l)))
]);

/* ---------- Unit 19 ---------- */
EX['u19-1'] = () => five([
  V('Powers of 2 and logarithms.', 'log', { mode: 'index' }),
  W('Find log₂ 16.', [L('2 to what power is 16?'), L('2⁴ = 16'), L('log₂ 16 = 4', '', 1)].map((l, i) => (i === 2 ? { ...l, n: 'log₂ 16 = 4.' } : l))),
  W('Write 5³ = 125 in logarithm form.', [L('aⁿ = b ⇔ logₐ b = n'), L('log₅ 125 = 3', 'Base 5, number 125, index 3.', 1)]),
  W('Find x if log₃ x = 4.', [L('x = 3⁴'), L('x = 81', 'Change to index form.', 1)]),
  W('Find log₂ (1/8).', [L('1/8 = 2⁻³', '8 = 2³, and 1/8 is its reciprocal.'), L('log₂ (1/8) = −3', 'The index is negative.', 1)])
]);
EX['u19-2'] = () => five([
  V('Multiplying powers: add the indices.', 'log', { mode: 'laws' }),
  W('Simplify lg 4 + lg 25.', [L('lg (4 × 25)', 'Product law.'), L('= lg 100', BI('4 × 25 = 100.', '4 × 25 = 100.')), L('= 2', '10² = 100.', 1)]),
  W('Simplify lg 500 − lg 5.', [L('lg (500 ÷ 5)', 'Quotient law.'), L('= lg 100 = 2', '', 1)].map((l, i) => (i === 1 ? { ...l, n: 'It equals 2.' } : l))),
  W('Simplify 3 lg 2 + lg 125.', [L('lg 2³ + lg 125', 'Power law.'), L('= lg 8 + lg 125', BI('2³ = 8.', '2³ = 8.')), L('= lg 1000 = 3', 'Product law.', 1)]),
  W('Simplify 2 log₃ 6 − log₃ 4.', [L('log₃ 36 − log₃ 4', 'Power law.'), L('= log₃ 9', 'Quotient law.'), L('= 2', '3² = 9.', 1)])
]);

/* ---------- Unit 20 ---------- */
EX['u20-1'] = () => five([
  V('Find lg 5.62.', 'log', { mode: 'char', n: '5.62', sci: '5.62 × 10⁰', c: 0, digits: '5.62', mant: '7497' }),
  V('Find lg 2.35.', 'log', { mode: 'char', n: '2.35', sci: '2.35 × 10⁰', c: 0, digits: '2.35', mant: '3711' }),
  W('Find lg 4.08 from the table.', [L('characteristic 0', '1 ≤ 4.08 < 10.'), L('row 40, column 8 → 6107', 'Mantissa from the table.'), L('lg 4.08 = 0.6107', '', 1)].map((l, i) => (i === 2 ? { ...l, n: 'lg 4.08 = 0.6107.' } : l))),
  W('Find lg 7.3.', [L('7.3 = 7.30'), L('row 73, column 0 → 8633', BI('Look along row 73 to column 0 in the log table.', 'ලඝුගණක වගුවේ 73 පේළිය දිගේ 0 තීරුවට යන්න.')), L('lg 7.3 = 0.8633', 'Characteristic 0.', 1)]),
  W('Which is larger: lg 3.2 + lg 2.5 or lg 9?', [L('lg 3.2 + lg 2.5 = lg 8', 'Product law: 3.2 × 2.5 = 8.'), L('lg 8 < lg 9', 'lg increases with the number.'), L('lg 9 is larger', '', 1)].map((l, i) => (i === 2 ? { ...l, n: 'lg 9 is larger.' } : l)))
]);
EX['u20-2'] = () => five([
  W('Find lg 3.476.', [L('row 34, col 7 → 5403'), L('mean difference for 6 → 7'), L('5403 + 7 = 5410'), L('lg 3.476 = 0.5410', '', 1)].map((l, i) => (i === 3 ? { ...l, n: 'lg 3.476 = 0.5410.' } : l))),
  W('Find lg 1.234.', [L('row 12, col 3 → 0899'), L('mean difference for 4 → 14', BI('The 4th digit is 4: read the mean difference in column 4.', '4 වන ඉලක්කම 4 කි: මධ්‍යන්‍ය අන්තර 4 තීරුවේ අගය කියවන්න.')), L('0899 + 14 = 0913', BI('Add the mean difference to the table value.', 'මධ්‍යන්‍ය අන්තරය වගු අගයට එකතු කරන්න.')), L('lg 1.234 = 0.0913', 'Characteristic 0.', 1)]),
  W('Find lg 6.785.', [L('row 67, col 8 → 8312'), L('mean difference for 5 → 3'), L('8312 + 3 = 8315'), L('lg 6.785 = 0.8315', '', 1)].map((l, i) => (i === 3 ? { ...l, n: 'lg 6.785 = 0.8315.' } : l))),
  W('Find lg 9.999.', [L('row 99, col 9 → 9996'), L('mean difference for 9 → 4', BI('The 4th digit is 9: read the mean difference in column 9 and add it.', '4 වන ඉලක්කම 9 කි: මධ්‍යන්‍ය අන්තර 9 තීරුවේ අගය කියවා එකතු කරන්න.')), L('9996 + 4 = 10000 → 0.9999…', 'It is very close to 1.'), L('lg 9.999 ≈ 1.0000', 'Just below lg 10 = 1.', 1)]),
  W('Why add the mean difference instead of looking up 4 figures directly?', [L('the table lists 3 figures'), L('the mean difference adds the 4th', 'It is the average change for that digit.'), L('so mantissa = table + mean difference', '', 1)].map((l, i) => (i === 2 ? { ...l, n: 'That is how the 4th figure is handled.' } : l)))
]);
EX['u20-3'] = () => five([
  V('Find lg 562.', 'log', { mode: 'char', n: '562', sci: '5.62 × 10²', c: 2, digits: '5.62', mant: '7497' }),
  V('Find lg 23.5.', 'log', { mode: 'char', n: '23.5', sci: '2.35 × 10¹', c: 1, digits: '2.35', mant: '3711' }),
  W('Find lg 408.', [L('408 = 4.08 × 10²'), L('characteristic 2'), L('mantissa 0.6107'), L('lg 408 = 2.6107', '', 1)].map((l, i) => (i === 3 ? { ...l, n: 'lg 408 = 2.6107.' } : l))),
  W('Find lg 73 000.', [L('73 000 = 7.3 × 10⁴'), L('characteristic 4', BI('The power of 10 is 4, so the characteristic is 4.', '10 හි බලය 4 බැවින් පූර්ණාංශය 4 වේ.')), L('lg 73 000 = 4.8633', 'Mantissa of 7.3 is 0.8633.', 1)]),
  W('lg 2 = 0.3010. Find lg 2000 and lg 2 000 000.', [L('2000 = 2 × 10³'), L('lg 2000 = 3.3010', 'Characteristic 3.'), L('2 000 000 = 2 × 10⁶', 'Count the places: 6.'), L('lg 2 000 000 = 6.3010', 'Same mantissa, characteristic 6.', 1)])
]);
EX['u20-4'] = () => five([
  W('Find x if lg x = 0.7497.', [L('antilog 0.7497 = 5.62'), L('characteristic 0 → × 10⁰'), L('x = 5.62', '', 1)].map((l, i) => (i === 2 ? { ...l, n: 'x = 5.62.' } : l))),
  W('Find x if lg x = 1.7497.', [L('antilog 0.7497 = 5.62'), L('× 10¹', BI('The characteristic 1 means multiply by 10¹.', 'පූර්ණාංශය 1 යනු 10¹ න් ගුණ කිරීමයි.')), L('x = 56.2', 'Move the point one place.', 1)]),
  W('Find x if lg x = 2.3010.', [L('antilog 0.3010 = 2.000'), L('× 10²'), L('x = 200', '', 1)].map((l, i) => (i === 2 ? { ...l, n: 'x = 200.' } : l))),
  W('Find x if lg x = 3.6107.', [L('antilog 0.6107 = 4.08'), L('× 10³'), L('x = 4080', '', 1)].map((l, i) => (i === 2 ? { ...l, n: 'x = 4080.' } : l))),
  W('lg x = 0.5 × lg 49. Find x.', [L('lg x = lg 49^½', 'Power law.'), L('lg x = lg 7', BI('49^½ = √49 = 7.', '49^½ = √49 = 7.')), L('x = 7', 'Equal logs mean equal numbers.', 1)])
]);
EX['u20-5'] = () => five([
  W('Find 23.4 × 5.6 using logarithms.', [L('lg 23.4 + lg 5.6'), L('1.3692 + 0.7482 = 2.1174', 'Add the logs.'), L('antilog 2.1174 = 131.0', 'Characteristic 2: three digits before the point.', 1)]),
  W('Find 84.5 ÷ 6.5 using logarithms.', [L('lg 84.5 − lg 6.5'), L('1.9269 − 0.8129 = 1.1140', 'Subtract.'), L('antilog 1.1140 = 13.0', 'Check: 84.5 ÷ 6.5 = 13.', 1)]),
  W('Find 3.2 × 4.5 × 2.5.', [L('0.5051 + 0.6532 + 0.3979'), L('= 1.5562', 'Add three logs.'), L('antilog → 36.0', 'Check: 3.2 × 4.5 × 2.5 = 36.', 1)]),
  W('Find 6.4² using logarithms.', [L('2 × lg 6.4'), L('2 × 0.8062 = 1.6124', 'Power law.'), L('antilog → 40.96', '6.4² = 40.96.', 1)]),
  W('Find √56.25 using logarithms.', [L('½ × lg 56.25'), L('½ × 1.7501 = 0.8751', 'A square root halves the log.'), L('antilog → 7.50', '7.5² = 56.25.', 1)])
]);
EX['u20-6'] = () => five([
  W('Use a calculator to find lg 75.', [L('log  7 5  ='), L('1.875061…', 'Read the display.'), L('lg 75 ≈ 1.8751', '', 1)].map((l, i) => (i === 2 ? { ...l, n: 'Round to 4 decimal places.' } : l))),
  W('Use a calculator to find antilog 1.5.', [L('SHIFT  log  1 . 5  ='), L('31.622…', '10^1.5.'), L('≈ 31.62', '', 1)].map((l, i) => (i === 2 ? { ...l, n: 'Round to 2 decimal places.' } : l))),
  W('Check 23.4 × 5.6 with a calculator.', [L('23.4 × 5.6 = 131.04'), L('table answer 131.0', 'From the log method.'), L('they agree', '', 1)].map((l, i) => (i === 2 ? { ...l, n: 'Tables give about 4 significant figures.' } : l))),
  W('Find lg 2 + lg 3 and lg 6 on a calculator.', [L('0.3010 + 0.4771 = 0.7781'), L('lg 6 = 0.7782', 'Rounding causes the last-digit difference.'), L('product law checked', '', 1)].map((l, i) => (i === 2 ? { ...l, n: 'lg 2 + lg 3 = lg 6.' } : l))),
  W('Solve 10ˣ = 50 with a calculator.', [L('x = lg 50'), L('log  5 0  =  1.69897…', 'Take lg of both sides.'), L('x ≈ 1.699', '', 1)].map((l, i) => (i === 2 ? { ...l, n: 'x ≈ 1.699.' } : l)))
]);

/* ---------- Unit 21 ---------- */
EX['u21-1'] = () => five([
  V('Gradient of y = x + 1.', 'graph', { mode: 'gradient', m: 1, c: 1 }),
  V('Gradient of y = 2x − 1.', 'graph', { mode: 'gradient', m: 2, c: -1 }),
  V('Gradient of y = −1.5x + 2.', 'graph', { mode: 'gradient', m: -1.5, c: 2 }),
  W('Find the gradient through (1, 2) and (4, 11).', [L('rise = 11 − 2 = 9'), L('run = 4 − 1 = 3'), L('m = 9 ÷ 3 = 3', '', 1)].map((l, i) => (i === 2 ? { ...l, n: 'Gradient 3.' } : l))),
  W('Find the gradient through (−2, 5) and (3, −5).', [L('rise = −5 − 5 = −10'), L('run = 3 − (−2) = 5', 'Careful with negatives.'), L('m = −10 ÷ 5 = −2', 'The line falls.', 1)])
]);
EX['u21-2'] = () => five([
  V('Draw y = 2x − 1 from m and c.', 'graph', { mode: 'mc', m: 2, c: -1 }),
  V('Draw y = −x + 3.', 'graph', { mode: 'mc', m: -1, c: 3 }),
  V('Draw y = 0.5x − 2.', 'graph', { mode: 'mc', m: 0.5, c: -2 }),
  W('Write the equation of the line with m = −3 and c = 4.', [L('y = mx + c'), L('y = −3x + 4', '', 1)].map((l, i) => (i === 1 ? { ...l, n: 'Substitute m and c.' } : l))),
  W('Rearrange 2y − 6x = 8 and find m and c.', [L('2y = 6x + 8'), L('y = 3x + 4', 'Divide by 2.'), L('m = 3, c = 4', '', 1)].map((l, i) => (i === 2 ? { ...l, n: 'Gradient 3, intercept 4.' } : l)))
]);
EX['u21-3'] = () => five([
  V('Line through (1, 3) and (4, 9).', 'graph', { mode: 'twopts' }),
  W('Line through (0, 2) and (2, 6).', [L('m = (6 − 2) ÷ 2 = 2'), L('c = 2', 'It passes through (0, 2).'), L('y = 2x + 2', '', 1)].map((l, i) => (i === 2 ? { ...l, n: 'The equation.' } : l))),
  W('Line through (1, 5) and (3, 9).', [L('m = 4 ÷ 2 = 2'), L('5 = 2(1) + c  ⇒  c = 3'), L('y = 2x + 3', '', 1)].map((l, i) => (i === 2 ? { ...l, n: 'The equation.' } : l))),
  W('Line through (2, 1) and (6, −7).', [L('m = −8 ÷ 4 = −2'), L('1 = −2(2) + c  ⇒  c = 5'), L('y = −2x + 5', '', 1)].map((l, i) => (i === 2 ? { ...l, n: 'The equation.' } : l))),
  W('Does (5, 12) lie on the line through (1, 4) and (3, 8)?', [L('m = 4 ÷ 2 = 2, c = 2', 'y = 2x + 2.'), L('x = 5: y = 2(5) + 2 = 12', 'Substitute.'), L('Yes, it lies on the line', '', 1)].map((l, i) => (i === 2 ? { ...l, n: 'Yes.' } : l)))
]);
EX['u21-4'] = () => five([
  V('Graph of y = x².', 'graph', { mode: 'ax2', a: 1 }),
  V('Graph of y = 2x².', 'graph', { mode: 'ax2', a: 2 }),
  V('Graph of y = −x².', 'graph', { mode: 'ax2', a: -1 }),
  V('Graph of y = 0.5x².', 'graph', { mode: 'ax2', a: 0.5 }),
  W('For y = −2x², find y at x = −3, 0, 3 and describe the graph.', [L('x = −3: y = −18'), L('x = 0: y = 0'), L('x = 3: y = −18', 'Same as x = −3 (symmetry).'), L('opens down, maximum (0, 0)', '', 1)].map((l, i) => (i === 3 ? { ...l, n: 'a < 0, so a maximum at the origin.' } : l)))
]);
EX['u21-5'] = () => five([
  V('Graph of y = x² − 3.', 'graph', { mode: 'ax2b', a: 1, b: -3 }),
  V('Graph of y = x² + 2.', 'graph', { mode: 'ax2b', a: 1, b: 2 }),
  V('Graph of y = −x² + 4.', 'graph', { mode: 'ax2b', a: -1, b: 4 }),
  V('Graph of y = 2x² − 4.', 'graph', { mode: 'ax2b', a: 2, b: -4 }),
  W('Find the turning point, maximum value and axis of y = 5 − 2x².', [L('y = −2x² + 5'), L('turning point (0, 5)', 'b = 5.'), L('maximum value 5', 'a < 0.'), L('axis x = 0', '', 1)].map((l, i) => (i === 3 ? { ...l, n: 'Axis of symmetry.' } : l)))
]);
EX['u21-6'] = () => five([
  V('y = x² − 1: which x give 0 ≤ y ≤ 3?', 'graph', { mode: 'interval' }),
  W('For y = x², which x give y ≤ 4?', [L('x² ≤ 4'), L('−2 ≤ x ≤ 2', 'Between the two roots of x² = 4.', 1)]),
  W('For y = x² − 9, which x give y < 0?', [L('x² − 9 < 0'), L('x² < 9'), L('−3 < x < 3', '', 1)].map((l, i) => (i === 2 ? { ...l, n: 'The curve is below the x-axis there.' } : l))),
  W('For y = x² + 1, which x give y ≥ 10?', [L('x² ≥ 9'), L('x ≤ −3 or x ≥ 3', 'Outside the two values.', 1)]),
  W('For y = 4 − x², which x give y ≥ 0?', [L('4 − x² ≥ 0'), L('x² ≤ 4'), L('−2 ≤ x ≤ 2', '', 1)].map((l, i) => (i === 2 ? { ...l, n: 'The curve is on or above the x-axis.' } : l)))
]);
EX['u21-7'] = () => five([
  V('Roots of x² − 4 = 0 from a graph.', 'graph', { mode: 'roots' }),
  W('Roots of x² − 16 = 0.', [L('x² = 16'), L('x = ±4', 'The curve crosses at x = −4 and 4.', 1)]),
  W('Roots of 2x² − 18 = 0.', [L('2x² = 18'), L('x² = 9'), L('x = ±3', '', 1)].map((l, i) => (i === 2 ? { ...l, n: 'Two roots.' } : l))),
  W('Does x² + 4 = 0 have real roots?', [L('turning point (0, 4)'), L('the curve is always above the x-axis', 'It never reaches y = 0.'), L('no real roots', '', 1)].map((l, i) => (i === 2 ? { ...l, n: 'No real roots.' } : l))),
  W('Use the graph of y = x² − 5 to estimate its roots.', [L('x² = 5'), L('x = ±√5'), L('x ≈ ±2.2', '', 1)].map((l, i) => (i === 2 ? { ...l, n: 'Read where the curve crosses the axis.' } : l)))
]);
EX['u21-8'] = () => five([
  V('Move y = x² up 3 units.', 'graph', { mode: 'shift', b: 3 }),
  V('Move y = x² down 2 units.', 'graph', { mode: 'shift', b: -2 }),
  V('Move y = x² up 1 unit.', 'graph', { mode: 'shift', b: 1 }),
  W('y = x² is moved down 4. Write its equation and turning point.', [L('y = x² − 4'), L('turning point (0, −4)', '', 1)].map((l, i) => (i === 1 ? { ...l, n: 'The vertex moves down too.' } : l))),
  W('How must y = 2x² + 3 move to become y = 2x² − 5?', [L('3 → −5'), L('change = −8'), L('move down 8 units', '', 1)].map((l, i) => (i === 2 ? { ...l, n: 'Down 8.' } : l)))
]);
