/* Worked examples: 5 per subtopic, from easy to hard. Each one is an animation:
   either the subtopic's own visual with new numbers, or a step-by-step solution.
   Units 1–11 in this file. */

const EX = {};
const LV = ['Easy', 'Easy', 'Medium', 'Medium', 'Hard'];
/** a line of working: m = maths (string or tokens), n = narration, hi = final answer */
const L = (m, n, hi) => ({ m: Array.isArray(m) ? m : [m], n, hi });
/** step-by-step worked example */
const W = (q, lines, fig) => ({ q, v: { viz: 'steps', p: { intro: q, lines, fig }, sliders: [] } });
/** visual example: the subtopic's own animation with new values */
const V = (q, viz, p) => ({ q, v: { viz, p, sliders: [] } });
const five = arr => arr.map((e, i) => ({ lv: LV[i], ...e }));
const F2 = x => fmt(x, 2);

/* ---------- Unit 1 ---------- */
EX['u1-1'] = () => five([
  V('Find the arc length of a sector with r = 7 cm and θ = 90°.', 'sector', { mode: 'arc', r: 7, th: 90 }),
  V('Find the arc length of a sector with r = 14 cm and θ = 45°.', 'sector', { mode: 'arc', r: 14, th: 45 }),
  V('Find the arc length when r = 10.5 cm and θ = 120°.', 'sector', { mode: 'arc', r: 10.5, th: 120 }),
  W('A sector of radius 21 cm has an arc of 33 cm. Find its angle.', [
    L('θ/360 × 2 × 22/7 × 21 = 33'),
    L('θ/360 × 132 = 33', 'Work out 2 × 22/7 × 21 = 132 (the full circumference).'),
    L('θ = 33 × 360 ÷ 132', 'Multiply both sides by 360, then divide by 132.'),
    L('θ = 90°', 'The sector angle is 90°.', 1)]),
  W('A pendulum of length 28 cm swings through 36°. How far does its tip travel in one swing?', [
    L('arc = θ/360 × 2πr'),
    L('= 36/360 × 2 × 22/7 × 28', 'The tip moves along an arc of radius 28 cm.'),
    L('= 1/10 × 176', '36/360 = 1/10 and 2 × 22/7 × 28 = 176.'),
    L('= 17.6 cm', 'The tip travels 17.6 cm.', 1)])
]);
EX['u1-2'] = () => five([
  V('Find the perimeter of a sector with r = 7 cm and θ = 90°.', 'sector', { mode: 'perimeter', r: 7, th: 90 }),
  V('Find the perimeter of a sector with r = 14 cm and θ = 60°.', 'sector', { mode: 'perimeter', r: 14, th: 60 }),
  V('Find the perimeter of a sector with r = 21 cm and θ = 240°.', 'sector', { mode: 'perimeter', r: 21, th: 240 }),
  W('Find the perimeter of a semicircle of diameter 28 cm.', [
    L('r = 28 ÷ 2 = 14 cm'),
    L('arc = ½ × 2 × 22/7 × 14 = 44 cm', 'The curved part is half the circumference.'),
    L('perimeter = 44 + 28', 'Add the straight edge, which is the diameter.'),
    L('= 72 cm', 'The perimeter is 72 cm.', 1)]),
  W('A sector has radius 14 cm and perimeter 50 cm. Find its angle.', [
    L('arc + 2r = 50'),
    L('arc = 50 − 28 = 22 cm', 'Subtract the two radii.'),
    L('θ/360 × 2 × 22/7 × 14 = 22', 'Set the arc formula equal to 22.'),
    L('θ/360 × 88 = 22  ⇒  θ = 90°', '22 is a quarter of 88, so θ = 90°.', 1)])
]);
EX['u1-3'] = () => five([
  V('Find the perimeter: a 14 cm × 10 cm rectangle with a semicircle on top.', 'compound', { mode: 'perimeter', w: 14, h: 10 }),
  V('Same shape, 7 cm wide and 12 cm high.', 'compound', { mode: 'perimeter', w: 7, h: 12 }),
  W('Find the perimeter of a quadrant of radius 14 cm.', [
    L('arc = ¼ × 2 × 22/7 × 14'),
    L('= 22 cm', 'A quadrant is a quarter of a circle.'),
    L('perimeter = 22 + 14 + 14', 'Add the two straight radii.'),
    L('= 50 cm', 'The perimeter is 50 cm.', 1)]),
  W('A track has straights of 80 m and semicircular ends of diameter 42 m. Find its length.', [
    L('two semicircles = one circle'),
    L('circle = 22/7 × 42 = 132 m', 'Circumference = πd.'),
    L('straights = 2 × 80 = 160 m', 'There are two straight sides.'),
    L('perimeter = 132 + 160 = 292 m', 'Add them.', 1)]),
  W('A 28 cm square has a semicircle cut into one side. Find the perimeter of the shape.', [
    L('three straight sides = 3 × 28 = 84 cm'),
    L('semicircle arc = ½ × 22/7 × 28 = 44 cm', 'The cut side is replaced by the arc (diameter 28 cm).'),
    L('perimeter = 84 + 44', 'Outside edges only.'),
    L('= 128 cm', 'The perimeter is 128 cm.', 1)])
]);

/* ---------- Unit 2 ---------- */
EX['u2-1'] = () => five([
  V('Find √49 using a square.', 'sqarea', { n: 7 }),
  V('Find √100.', 'sqarea', { n: 10 }),
  V('Between which whole numbers is √30?', 'sqest', { n: 30 }),
  W('Find √(64/81).', [L('√(64/81)'), L('= √64 / √81', 'Take the root of the top and the bottom.'), L('= 8/9', '8² = 64 and 9² = 81.', 1)]),
  W('Find √0.0144.', [L('√0.0144'), L('= √(144/10000)', 'Write the decimal as a fraction.'), L('= 12/100', '√144 = 12 and √10000 = 100.'), L('= 0.12', 'Check: 0.12 × 0.12 = 0.0144.', 1)])
]);
EX['u2-2'] = () => five([
  V('Estimate √20.', 'sqest', { n: 20 }),
  V('Estimate √55.', 'sqest', { n: 55 }),
  V('Estimate √90.', 'sqest', { n: 90 }),
  W('Find √13 to one decimal place.', [
    L('3² = 9, 4² = 16  ⇒  3 < √13 < 4'),
    L('3.6² = 12.96', 'Try 3.6: just under 13.'),
    L('3.7² = 13.69', 'Try 3.7: over 13.'),
    L('√13 ≈ 3.6', '12.96 is much closer to 13, so √13 ≈ 3.6.', 1)]),
  W('Find √150 to one decimal place.', [
    L('12² = 144, 13² = 169'),
    L('12.2² = 148.84', '150 is nearer 144, so try 12.2.'),
    L('12.3² = 151.29', 'Too big.'),
    L('150 − 148.84 = 1.16;  151.29 − 150 = 1.29', 'Which square is closer to 150?'),
    L('√150 ≈ 12.2', '148.84 is closer.', 1)])
]);
EX['u2-3'] = () => five([
  W('Find √576 by the division method.', [
    L('5 | 76'), L('2² = 4 ≤ 5, remainder 1', 'First pair 5: the first digit is 2.'),
    L('bring down 76 → 176', 'Bring down the next pair.'),
    L('4_ × _ : 44 × 4 = 176', 'Double 2 to get 4_, try digit 4.'),
    L('√576 = 24', 'Remainder 0.', 1)]),
  W('Find √1296.', [
    L('12 | 96'), L('3² = 9 ≤ 12, remainder 3', 'First pair 12: the first digit is 3.'),
    L('bring down 96 → 396', 'Bring down 96.'),
    L('6_ × _ : 66 × 6 = 396', 'Double 3 to get 6_, try 6.'),
    L('√1296 = 36', 'Remainder 0.', 1)]),
  W('Find √7056.', [
    L('70 | 56'), L('8² = 64 ≤ 70, remainder 6', 'First digit 8.'),
    L('bring down 56 → 656', 'Bring down 56.'),
    L('16_ × _ : 164 × 4 = 656', 'Double 8 to get 16_, try 4.'),
    L('√7056 = 84', 'Remainder 0.', 1)]),
  W('Find √15.21.', [
    L('15 . 21'), L('3² = 9, remainder 6', 'Pair digits from the decimal point: 15 | .21.'),
    L('bring down 21 → 621', 'The decimal point goes in the root now.'),
    L('6_ × _ : 69 × 9 = 621', 'Double 3 to get 6_, try 9.'),
    L('√15.21 = 3.9', 'Remainder 0.', 1)]),
  W('Find √21904.', [
    L('2 | 19 | 04'), L('1² = 1, remainder 1', 'First "pair" is just 2.'),
    L('119: 24 × 4 = 96, remainder 23', 'Bring down 19. Double 1 → 2_, try 4.'),
    L('2304: 288 × 8 = 2304', 'Bring down 04. Double 14 → 28_, try 8.'),
    L('√21904 = 148', 'Remainder 0.', 1)])
]);
EX['u2-4'] = () => five([
  V('A square tile has area 64 cm². Find its side.', 'sqarea', { n: 8 }),
  W('A square field has area 2500 m². Find its side.', [L('side = √2500'), L('= 50 m', '50 × 50 = 2500.', 1)]),
  W('A square plot of 1225 m² is fenced. How long is the fence?', [
    L('side = √1225 = 35 m'), L('fence = 4 × 35', 'The fence goes round all 4 sides.'), L('= 140 m', 'The fence is 140 m long.', 1)]),
  W('900 square tiles cover a square floor. How many tiles are in each row?', [L('tiles in a row = √900'), L('= 30', '30 rows of 30 tiles.', 1)]),
  W('A square garden of area 196 m² has a path 1 m wide around it. Find the outer side.', [
    L('garden side = √196 = 14 m'), L('outer side = 14 + 1 + 1', 'The path adds 1 m on each side.'), L('= 16 m', 'The outer square has side 16 m.', 1)])
]);

/* ---------- Unit 3 ---------- */
const fb = (a, b, whole, la, lb, caps, result) => ({ a, b, whole, la, lb, caps, result });
EX['u3-1'] = () => five([
  V('½ of a cake is eaten, then ½ of the rest. What is left?', 'fracbar', fb([1, 2], [1, 2], 'cake', '1/2 eaten', '1/2 of rest',
    ['A whole cake.', 'Half of it is eaten.', 'The remainder is 1/2.', 'Half of the remainder: 1/2 × 1/2 = 1/4.', 'Left: 1 − 1/2 − 1/4 = 1/4.'], 'Left: 1/4 of the cake.')),
  V('1/3 of land is given to a son and 1/4 of the rest to a daughter.', 'fracbar', fb([1, 3], [1, 4], 'land', '1/3 son', '1/4 of rest',
    ['The whole land.', '1/3 goes to the son.', 'The remainder is 2/3.', 'Daughter: 1/4 × 2/3 = 1/6.', 'Left: 1 − 1/3 − 1/6 = 1/2.'], 'Daughter 1/6, left 1/2.')),
  V('2/5 of a salary is spent on food and 1/3 of the rest on transport.', 'fracbar', fb([2, 5], [1, 3], 'salary', '2/5 food', '1/3 of rest',
    ['The whole salary.', '2/5 is spent on food.', 'The remainder is 3/5.', 'Transport: 1/3 × 3/5 = 1/5.', 'Left: 1 − 2/5 − 1/5 = 2/5.'], 'Transport 1/5, left 2/5.')),
  W('3/8 of a tank is used, then 2/5 of the rest. What fraction is left?', [
    L('remainder = 1 − 3/8 = 5/8'), L('used next = 2/5 × 5/8 = 1/4', 'Fraction of the remainder.'),
    L('left = 5/8 − 1/4', 'Subtract from the remainder.'), L('= 3/8', '5/8 − 2/8 = 3/8.', 1)]),
  W('A farmer plants 1/4 of his land with paddy, 2/3 of the rest with vegetables. What fraction is unused?', [
    L('rest = 3/4'), L('vegetables = 2/3 × 3/4 = 1/2', 'Two thirds of the rest.'),
    L('used = 1/4 + 1/2 = 3/4', 'Add the two parts.'), L('unused = 1 − 3/4 = 1/4', 'One quarter is unused.', 1)])
]);
EX['u3-2'] = () => five([
  W('1/4 of a sum is Rs. 500. Find the sum.', [L('1/4 of S = 500'), L('S = 500 × 4', 'Divide by 1/4, which means multiply by 4.'), L('S = Rs. 2000', '', 1)].map((l, i) => (i === 2 ? { ...l, n: 'The whole sum is Rs. 2000.' } : l))),
  W('3/5 of the students are girls. There are 36 girls. How many students?', [L('3/5 of N = 36'), L('1/5 of N = 12', 'Divide by 3.'), L('N = 60', 'Multiply by 5.', 1)]),
  V('2/5 of the water is used, then 1/3 of the rest. 400 l are left. Find the capacity.', 'fracbar', fb([2, 5], [1, 3], 'tank', '2/5 used', '1/3 of rest',
    ['A full tank.', '2/5 is used.', 'The remainder is 3/5.', '1/3 of it: 1/5 of the tank.', 'Left 2/5 = 400 l, so the tank holds 400 ÷ 2/5 = 1000 l.'], 'Capacity = 1000 litres.')),
  W('After spending 1/3 and then 1/4 of the rest, Kamal has Rs. 900. How much did he have?', [
    L('rest after first = 2/3'), L('second = 1/4 × 2/3 = 1/6', 'A quarter of the remainder.'),
    L('left = 1 − 1/3 − 1/6 = 1/2', 'Fraction still left.'), L('1/2 of M = 900  ⇒  M = Rs. 1800', 'Double 900.', 1)]),
  W('A man gives 2/7 of his land to A and 3/5 of the rest to B. B gets 3 acres. Find the land.', [
    L('rest = 5/7'), L('B = 3/5 × 5/7 = 3/7', 'B’s fraction of the whole.'),
    L('3/7 of land = 3 acres', 'Set it equal to 3.'), L('land = 7 acres', '1/7 is 1 acre.', 1)])
]);

/* ---------- Unit 4 ---------- */
EX['u4-1'] = () => five([
  V('Expand (x + 2)(x + 3).', 'area', { mode: 'product', a: 2, b: 3 }),
  V('Expand (x + 4)(x + 1).', 'area', { mode: 'product', a: 4, b: 1 }),
  W('Expand (x + 5)(x − 3).', [L('(x + 5)(x − 3)'), L('x² − 3x + 5x − 15', 'Multiply each term by each term.'), L('x² + 2x − 15', 'Collect: −3x + 5x = 2x.', 1)]),
  W('Expand (2x − 1)(x + 4).', [L('(2x − 1)(x + 4)'), L('2x² + 8x − x − 4', 'First, outer, inner, last.'), L('2x² + 7x − 4', 'Collect like terms.', 1)]),
  W('Expand (3x − 2)(2x − 5).', [L('(3x − 2)(2x − 5)'), L('6x² − 15x − 4x + 10', 'Watch the signs: (−2)(−5) = +10.'), L('6x² − 19x + 10', 'Collect like terms.', 1)])
]);
EX['u4-2'] = () => five([
  V('Expand (x + 2)².', 'area', { mode: 'square', a: 2 }),
  V('Expand (x + 5)².', 'area', { mode: 'square', a: 5 }),
  W('Expand (2x + 3)².', [L('(2x + 3)²'), L('(2x)² + 2(2x)(3) + 3²', 'Use (a + b)² = a² + 2ab + b².'), L('4x² + 12x + 9', 'Simplify each term.', 1)]),
  W('Find 102² using (a + b)².', [L('(100 + 2)²'), L('100² + 2 × 100 × 2 + 2²', 'a = 100, b = 2.'), L('10000 + 400 + 4', 'Work out each part.'), L('= 10404', '', 1)].map((l, i) => (i === 3 ? { ...l, n: 'So 102² = 10 404.' } : l))),
  W('If a + b = 7 and ab = 10, find a² + b².', [L('(a + b)² = a² + 2ab + b²'), L('49 = a² + b² + 20', 'Substitute a + b = 7 and ab = 10.'), L('a² + b² = 29', 'Subtract 20.', 1)])
]);
EX['u4-3'] = () => five([
  V('Expand (x − 1)².', 'area', { mode: 'diff', a: 1 }),
  V('Expand (x − 3)².', 'area', { mode: 'diff', a: 3 }),
  W('Expand (3x − 2)².', [L('(3x − 2)²'), L('(3x)² − 2(3x)(2) + 2²', 'Use (a − b)² = a² − 2ab + b².'), L('9x² − 12x + 4', 'The last term is always positive.', 1)]),
  W('Find 98² using (a − b)².', [L('(100 − 2)²'), L('10000 − 400 + 4', 'a² − 2ab + b² with a = 100, b = 2.'), L('= 9604', 'So 98² = 9604.', 1)]),
  W('Simplify (x + 4)² − (x − 4)².', [L('(x + 4)² − (x − 4)²'), L('(x² + 8x + 16) − (x² − 8x + 16)', 'Expand both squares.'), L('x² + 8x + 16 − x² + 8x − 16', 'Remove the brackets: the minus changes every sign.'), L('= 16x', 'Everything else cancels.', 1)])
]);

/* ---------- Unit 5 ---------- */
EX['u5-1'] = () => five([
  V('Are the triangles congruent? AB = PQ, ∠A = ∠P, AC = PR.', 'congruence', { case: 'SAS' }),
  W('In △ABC and △DEF, AB = DE = 5 cm, ∠B = ∠E = 50°, BC = EF = 7 cm. Are they congruent?', [L('AB = DE'), L('∠B = ∠E', '∠B is between AB and BC.'), L('BC = EF', 'Two sides and the included angle.'), L('△ABC ≡ △DEF (SAS)', 'Yes, by SAS.', 1)], { viz: 'congruence', p: { case: 'SAS' } }),
  W('O is the midpoint of AB and of CD. Show △AOC ≡ △BOD.', [L('AO = OB', 'O is the midpoint of AB.'), L('∠AOC = ∠BOD', 'Vertically opposite angles.'), L('CO = OD', 'O is the midpoint of CD.'), L('△AOC ≡ △BOD (SAS)', 'So AC = BD too.', 1)]),
  W('ABCD is a square. Show △ABD ≡ △CDB.', [L('AB = CD', 'Sides of a square.'), L('∠A = ∠C = 90°', 'Angles of a square.'), L('AD = CB', 'Sides of a square.'), L('△ABD ≡ △CDB (SAS)', 'Two sides and the included angle.', 1)]),
  W('In △PQR, PQ = PR and S is on QR with ∠QPS = ∠RPS. Show QS = SR.', [L('PQ = PR', 'Given.'), L('∠QPS = ∠RPS', 'Given: PS bisects ∠P.'), L('PS = PS', 'Common side.'), L('△PQS ≡ △PRS (SAS)', 'Included angle between the sides.'), L('QS = SR', 'Corresponding sides are equal.', 1)])
]);
EX['u5-2'] = () => five([
  V('ASA: ∠B = ∠Q, BC = QR, ∠C = ∠R.', 'congruence', { case: 'ASA' }),
  V('AAS: ∠A = ∠P, ∠B = ∠Q, BC = QR.', 'congruence', { case: 'AAS' }),
  W('∠A = ∠X = 40°, ∠B = ∠Y = 75°, AB = XY = 6 cm. Find ∠Z and decide.', [L('∠Z = 180° − 40° − 75° = 65°'), L('∠A = ∠X, AB = XY, ∠B = ∠Y', 'The side is between the two angles.'), L('△ABC ≡ △XYZ (ASA)', 'Congruent.', 1)]),
  W('AB ∥ CD and O is the midpoint of AD (with B, O, C on a line). Show △AOB ≡ △DOC.', [L('∠OAB = ∠ODC', 'Alternate angles, AB ∥ CD.'), L('AO = OD', 'O is the midpoint.'), L('∠AOB = ∠DOC', 'Vertically opposite.'), L('△AOB ≡ △DOC (ASA)', 'So AB = DC.', 1)]),
  W('In △ABC, the bisector of ∠A is perpendicular to BC at D. Show AB = AC.', [L('∠BAD = ∠CAD', 'AD bisects ∠A.'), L('AD = AD', 'Common side.'), L('∠ADB = ∠ADC = 90°', 'AD ⊥ BC.'), L('△ABD ≡ △ACD (ASA)', 'Angle, side, angle.'), L('AB = AC', 'Corresponding sides.', 1)])
]);
EX['u5-3'] = () => five([
  V('SSS: three pairs of equal sides.', 'congruence', { case: 'SSS' }),
  W('Sides 5, 6, 7 cm and 7, 5, 6 cm. Congruent?', [L('{5, 6, 7} and {5, 6, 7}'), L('the same three lengths', 'Match the sides in order of length.'), L('congruent (SSS)', 'Yes.', 1)]),
  W('ABCD is a kite with AB = AD and CB = CD. Show ∠ABC = ∠ADC.', [L('AB = AD', 'Given.'), L('CB = CD', 'Given.'), L('AC = AC', 'Common.'), L('△ABC ≡ △ADC (SSS)', BI('Three pairs of equal sides, so the triangles are congruent by SSS.', 'සමාන පාද යුගල තුනක් ඇති බැවින් පා.පා.පා. අනුව ත්‍රිකෝණ අංගසම වේ.')), L('∠ABC = ∠ADC', 'Corresponding angles.', 1)]),
  W('In parallelogram ABCD, show △ABC ≡ △CDA.', [L('AB = CD', 'Opposite sides of a parallelogram.'), L('BC = DA', 'Opposite sides.'), L('AC = CA', 'Common diagonal.'), L('△ABC ≡ △CDA (SSS)', 'Congruent.', 1)]),
  W('P is equidistant from A and B; M is the midpoint of AB. Show PM ⊥ AB.', [L('PA = PB', 'Given.'), L('AM = MB', 'M is the midpoint.'), L('PM = PM', 'Common.'), L('△PAM ≡ △PBM (SSS)', BI('Three pairs of equal sides: SSS.', 'සමාන පාද යුගල තුනක්: පා.පා.පා.')), L('∠PMA = ∠PMB = 90°', 'Equal angles on a straight line are 90° each.', 1)])
]);
EX['u5-4'] = () => five([
  V('RHS: right angle, hypotenuse, side.', 'congruence', { case: 'RHS' }),
  W('∠B = ∠E = 90°, AC = DF = 10 cm, AB = DE = 6 cm. Congruent?', [L('right angles at B and E'), L('hypotenuse AC = DF', 'Opposite the right angles.'), L('AB = DE', 'One more side.'), L('△ABC ≡ △DEF (RHS)', 'Yes.', 1)]),
  W('Using RHS, find BC if AC = 13 cm, AB = 5 cm, ∠B = 90°.', [L('BC² = AC² − AB²'), L('= 169 − 25 = 144', 'Pythagoras.'), L('BC = 12 cm', '', 1)].map((l, i) => (i === 2 ? { ...l, n: 'BC = 12 cm.' } : l))),
  W('AD ⊥ BC in △ABC with AB = AC. Show BD = DC.', [L('∠ADB = ∠ADC = 90°'), L('AB = AC', 'Hypotenuses, given equal.'), L('AD = AD', 'Common.'), L('△ABD ≡ △ACD (RHS)', BI('Right angles at D, equal hypotenuses AB = AC and a common side AD: RHS.', 'D හි ඍජුකෝණ, සමාන කර්ණ AB = AC සහ පොදු පාදය AD: කර්ණ.පා.')), L('BD = DC', 'Corresponding sides.', 1)]),
  W('P is inside ∠XOY with PA ⊥ OX, PB ⊥ OY and PA = PB. Show OP bisects ∠XOY.', [L('∠OAP = ∠OBP = 90°'), L('OP = OP', 'Common hypotenuse.'), L('PA = PB', 'Given.'), L('△OAP ≡ △OBP (RHS)', BI('Right angles at A and B, common hypotenuse OP and PA = PB: RHS.', 'A සහ B හි ඍජුකෝණ, පොදු කර්ණය OP සහ PA = PB: කර්ණ.පා.')), L('∠AOP = ∠BOP', 'So OP bisects the angle.', 1)])
]);

/* ---------- Unit 6 ---------- */
EX['u6-1'] = () => five([
  V('Area of a sector: r = 7 cm, θ = 90°.', 'sector', { mode: 'area', r: 7, th: 90 }),
  V('Area of a sector: r = 14 cm, θ = 45°.', 'sector', { mode: 'area', r: 14, th: 45 }),
  V('Area of a sector: r = 21 cm, θ = 120°.', 'sector', { mode: 'area', r: 21, th: 120 }),
  W('A sector of radius 14 cm has area 77 cm². Find its angle.', [L('θ/360 × 22/7 × 14² = 77'), L('θ/360 × 616 = 77', '22/7 × 196 = 616.'), L('θ = 77 × 360 ÷ 616', 'Rearrange.'), L('θ = 45°', '', 1)].map((l, i) => (i === 3 ? { ...l, n: 'θ = 45°.' } : l))),
  W('A sector has arc length 22 cm and radius 14 cm. Find its area.', [L('θ/360 × 88 = 22  ⇒  θ = 90°', 'Find the angle from the arc first (2πr = 88).'), L('area = 90/360 × 22/7 × 196', 'Use the sector area formula.'), L('= ¼ × 616', '22/7 × 196 = 616.'), L('= 154 cm²', 'The area is 154 cm².', 1)])
]);
EX['u6-2'] = () => five([
  V('Area: a 14 cm × 10 cm rectangle with a semicircle on top.', 'compound', { mode: 'area', w: 14, h: 10 }),
  V('Area: 21 cm wide, 8 cm high, with a semicircle on top.', 'compound', { mode: 'area', w: 21, h: 8 }),
  W('A 14 cm square has a quarter circle of radius 14 cm removed. Find the area left.', [L('square = 14² = 196 cm²'), L('quarter circle = ¼ × 22/7 × 196 = 154 cm²', 'The part removed.'), L('left = 196 − 154 = 42 cm²', 'Subtract.', 1)]),
  W('Find the area of a ring between circles of radius 14 cm and 7 cm.', [L('big circle = 22/7 × 14² = 616'), L('small circle = 22/7 × 7² = 154', 'The hole.'), L('ring = 616 − 154 = 462 cm²', 'Subtract.', 1)]),
  W('A 28 cm × 14 cm rectangle has two semicircles of diameter 14 cm cut out of its short sides. Find the area left.', [
    L('rectangle = 28 × 14 = 392'), L('two semicircles = one circle of r = 7', 'Two halves make a whole.'),
    L('circle = 22/7 × 49 = 154', 'Area of the circle.'), L('left = 392 − 154 = 238 cm²', 'Subtract.', 1)])
]);

/* ---------- Unit 7 ---------- */
EX['u7-1'] = () => five([
  V('Factorise x² + 5x + 6 with tiles.', 'tiles', { pq: [2, 3] }),
  V('Factorise x² + 6x + 8 with tiles.', 'tiles', { pq: [2, 4] }),
  W('Factorise x² + 2x − 15.', [L('x² + 2x − 15'), L('numbers: product −15, sum 2', 'We need two numbers.'), L('5 × (−3) = −15,  5 + (−3) = 2', 'Try factor pairs of 15.'), L('(x + 5)(x − 3)', 'Write the brackets.', 1)]),
  W('Factorise x² − 9x + 20.', [L('x² − 9x + 20'), L('product 20, sum −9', 'Both numbers are negative.'), L('(−4)(−5) = 20,  −4 − 5 = −9', BI('−4 and −5 multiply to 20 and add to −9.', '−4 සහ −5 හි ගුණිතය 20 ද එකතුව −9 ද වේ.')), L('(x − 4)(x − 5)', 'Factorised.', 1)]),
  W('Factorise x² − x − 42.', [L('x² − x − 42'), L('product −42, sum −1', 'One positive, one negative.'), L('6 × (−7) = −42,  6 − 7 = −1', BI('6 and −7 multiply to −42 and add to −1.', '6 සහ −7 හි ගුණිතය −42 ද එකතුව −1 ද වේ.')), L('(x + 6)(x − 7)', 'Check: x² − 7x + 6x − 42.', 1)])
]);
EX['u7-2'] = () => five([
  W('Factorise 2x² + 5x + 3.', [L('2x² + 5x + 3'), L('ac = 6: 2 × 3, 2 + 3 = 5', 'Product a × c, sum b.'), L('2x² + 2x + 3x + 3', 'Split the middle term.'), L('2x(x + 1) + 3(x + 1)', 'Factor each pair.'), L('(2x + 3)(x + 1)', 'Common bracket.', 1)]),
  W('Factorise 3x² + 7x + 2.', [L('3x² + 7x + 2'), L('ac = 6: 1 × 6, 1 + 6 = 7'), L('3x² + x + 6x + 2', 'Split 7x.'), L('x(3x + 1) + 2(3x + 1)'), L('(x + 2)(3x + 1)', '', 1)].map((l, i) => (i === 4 ? { ...l, n: 'Factorised.' } : l))),
  W('Factorise 2x² − 7x + 6.', [L('2x² − 7x + 6'), L('ac = 12: (−3)(−4), −3 − 4 = −7', BI('Multiply a and c: 2 × 6 = 12. Find two numbers with product 12 and sum −7: −3 and −4.', 'a සහ c ගුණ කරන්න: 2 × 6 = 12. ගුණිතය 12 ද එකතුව −7 ද වන සංඛ්‍යා: −3 සහ −4.')), L('2x² − 3x − 4x + 6', 'Split −7x.'), L('x(2x − 3) − 2(2x − 3)', 'Careful with the minus sign.'), L('(x − 2)(2x − 3)', 'Factorised.', 1)]),
  W('Factorise 6x² + x − 2.', [L('6x² + x − 2'), L('ac = −12: 4 × (−3), 4 − 3 = 1', BI('Multiply a and c: 6 × (−2) = −12. Two numbers with product −12 and sum 1: 4 and −3.', 'a සහ c ගුණ කරන්න: 6 × (−2) = −12. ගුණිතය −12 ද එකතුව 1 ද වන සංඛ්‍යා: 4 සහ −3.')), L('6x² + 4x − 3x − 2', 'Split x.'), L('2x(3x + 2) − 1(3x + 2)', BI('Group in pairs and take out the common factor of each pair.', 'යුගල වශයෙන් කාණ්ඩ කර එක් එක් යුගලයේ පොදු සාධකය පිටතට ගන්න.')), L('(2x − 1)(3x + 2)', 'Factorised.', 1)]),
  W('Factorise 12x² − 17x + 6.', [L('12x² − 17x + 6'), L('ac = 72: (−8)(−9), −8 − 9 = −17', BI('Multiply a and c: 12 × 6 = 72. Two numbers with product 72 and sum −17: −8 and −9.', 'a සහ c ගුණ කරන්න: 12 × 6 = 72. ගුණිතය 72 ද එකතුව −17 ද වන සංඛ්‍යා: −8 සහ −9.')), L('12x² − 8x − 9x + 6', 'Split −17x.'), L('4x(3x − 2) − 3(3x − 2)', BI('Group in pairs and take out the common factor of each pair.', 'යුගල වශයෙන් කාණ්ඩ කර එක් එක් යුගලයේ පොදු සාධකය පිටතට ගන්න.')), L('(4x − 3)(3x − 2)', 'Factorised.', 1)])
]);
EX['u7-3'] = () => five([
  V('Show a² − b² = (a + b)(a − b).', 'diffsq', {}),
  W('Factorise x² − 49.', [L('x² − 7²'), L('(x + 7)(x − 7)', 'a² − b² = (a + b)(a − b).', 1)]),
  W('Factorise 4x² − 25.', [L('(2x)² − 5²', 'Write each term as a square.'), L('(2x + 5)(2x − 5)', 'Difference of two squares.', 1)]),
  W('Factorise 9a² − 16b².', [L('(3a)² − (4b)²'), L('(3a + 4b)(3a − 4b)', 'a² − b² pattern.', 1)]),
  W('Factorise x⁴ − 81.', [L('(x²)² − 9²'), L('(x² + 9)(x² − 9)', 'First use a² − b².'), L('(x² + 9)(x + 3)(x − 3)', 'x² − 9 is also a difference of squares.', 1)])
]);
EX['u7-4'] = () => five([
  W('Factorise 3x² − 12.', [L('3(x² − 4)', 'Take out the common factor 3.'), L('3(x + 2)(x − 2)', 'Then a² − b².', 1)]),
  W('Find 57² − 43².', [L('(57 + 43)(57 − 43)'), L('100 × 14', 'Add and subtract.'), L('= 1400', '', 1)].map((l, i) => (i === 2 ? { ...l, n: 'So 57² − 43² = 1400.' } : l))),
  W('Factorise 5x³ − 20x.', [L('5x(x² − 4)', 'Common factor 5x.'), L('5x(x + 2)(x − 2)', 'Factorise completely.', 1)]),
  W('Find 8.5² − 1.5².', [L('(8.5 + 1.5)(8.5 − 1.5)'), L('10 × 7', 'Add and subtract.'), L('= 70', 'Much easier than squaring decimals.', 1)]),
  W('Factorise (x + 3)² − 16.', [L('(x + 3)² − 4²'), L('(x + 3 + 4)(x + 3 − 4)', 'a = x + 3, b = 4.'), L('(x + 7)(x − 1)', 'Simplify each bracket.', 1)])
]);

/* ---------- Unit 8 ---------- */
EX['u8-1'] = () => five([
  V('Interior and exterior angles of a triangle.', 'triangle', { mode: 'interior' }),
  W('An interior angle is 70°. Find the exterior angle next to it.', [L('interior + exterior = 180°'), L('exterior = 180° − 70°', 'They form a straight line.'), L('= 110°', '', 1)].map((l, i) => (i === 2 ? { ...l, n: 'The exterior angle is 110°.' } : l))),
  W('Two angles of a triangle are 50° and 60°. Find the exterior angle at the third vertex.', [L('third = 180° − 50° − 60° = 70°'), L('exterior = 180° − 70°', 'Straight line.'), L('= 110°', 'The exterior angle is 110°.', 1)]),
  W('The exterior angle at C is 4 times the interior angle at C. Find ∠C.', [L('x + 4x = 180°', 'They are on a straight line.'), L('5x = 180°  ⇒  x = 36°', 'Solve.'), L('∠C = 36°', 'Exterior angle = 144°.', 1)]),
  W('Find the sum of the three exterior angles of a triangle (one at each vertex).', [L('each pair: interior + exterior = 180°'), L('three pairs: 540°', '3 × 180°.'), L('interiors add to 180°', 'Angle sum of a triangle.'), L('exteriors = 540° − 180° = 360°', 'Always 360°.', 1)])
]);
EX['u8-2'] = () => five([
  V('Exterior angle = sum of the interior opposite angles.', 'triangle', { mode: 'exterior' }),
  W('Interior opposite angles are 45° and 65°. Find the exterior angle.', [L('exterior = 45° + 65°'), L('= 110°', 'Exterior angle theorem.', 1)]),
  W('An exterior angle is 130° and one opposite angle is 55°. Find the other.', [L('55° + x = 130°'), L('x = 75°', 'Subtract 55°.', 1)]),
  W('Exterior angle (3x + 10)°, opposite angles x° and (x + 30)°. Find x.', [L('3x + 10 = x + x + 30'), L('3x + 10 = 2x + 30', 'Collect the right side.'), L('x = 20', 'Subtract 2x and 10.', 1)]),
  W('In △ABC, BC is produced to D. ∠ACD = 120° and ∠A = 2∠B. Find ∠A and ∠B.', [L('∠A + ∠B = 120°'), L('2∠B + ∠B = 120°', 'Substitute ∠A = 2∠B.'), L('∠B = 40°', 'Divide by 3.'), L('∠A = 80°', 'Double 40°.', 1)])
]);
EX['u8-3'] = () => five([
  V('Tear off the corners: they make a straight line.', 'triangle', { mode: 'sum' }),
  W('Two angles are 60° and 80°. Find the third.', [L('180° − 60° − 80°'), L('= 40°', 'Angle sum is 180°.', 1)]),
  W('A right triangle has one angle of 35°. Find the other acute angle.', [L('90° + 35° + x = 180°'), L('x = 55°', 'The two acute angles add to 90°.', 1)]),
  W('The angles are in the ratio 2 : 3 : 4. Find them.', [L('2 + 3 + 4 = 9 parts = 180°'), L('1 part = 20°', 'Divide by 9.'), L('40°, 60°, 80°', 'Multiply each ratio number by 20°.', 1)]),
  W('The angles of a triangle are x, 2x − 10 and x + 30. Find each angle.', [L('x + 2x − 10 + x + 30 = 180'), L('4x + 20 = 180', 'Collect like terms.'), L('x = 40', 'Solve.'), L('40°, 70°, 70°', 'Substitute back.', 1)])
]);
EX['u8-4'] = () => five([
  V('Formal proof with a parallel line through A.', 'triangle', { mode: 'proof' }),
  W('XY ∥ BC through A. ∠XAB = 50°, ∠YAC = 60°. Find ∠BAC.', [L('50° + ∠BAC + 60° = 180°', 'Angles on the straight line XY.'), L('∠BAC = 70°', '', 1)].map((l, i) => (i === 1 ? { ...l, n: '∠BAC = 70°.' } : l))),
  W('XY ∥ BC through A. ∠ABC = 55°. Find ∠XAB.', [L('∠XAB = ∠ABC', 'Alternate angles, XY ∥ BC.'), L('= 55°', '', 1)].map((l, i) => (i === 1 ? { ...l, n: '∠XAB = 55°.' } : l))),
  W('Prove: the angle sum of a triangle is 180°.', [L('Draw XY through A, XY ∥ BC'), L('∠XAB = ∠B', 'Alternate angles.'), L('∠YAC = ∠C', 'Alternate angles.'), L('∠XAB + ∠A + ∠YAC = 180°', 'Angles on a straight line.'), L('∠A + ∠B + ∠C = 180°', 'Substitute.', 1)]),
  W('Use the proof to show that a quadrilateral’s angles add to 360°.', [L('draw a diagonal'), L('two triangles', 'The diagonal splits it in two.'), L('2 × 180° = 360°', 'Each triangle gives 180°.', 1)])
]);

/* ---------- Unit 9 ---------- */
EX['u9-1'] = () => five([
  V('An isosceles triangle and its symmetry.', 'isosceles', { mode: 'basic' }),
  W('The apex angle is 40°. Find each base angle.', [L('(180° − 40°) ÷ 2'), L('= 70°', 'The two base angles are equal.', 1)]),
  W('A base angle is 65°. Find the apex angle.', [L('180° − 2 × 65°'), L('= 50°', 'Subtract both base angles.', 1)]),
  W('An isosceles triangle has perimeter 32 cm and base 10 cm. Find each equal side.', [L('2s + 10 = 32'), L('2s = 22', 'Subtract 10.'), L('s = 11 cm', 'Each equal side.', 1)]),
  W('One angle of an isosceles triangle is 100°. Find the others.', [L('100° must be the apex', 'Two angles of 100° would be more than 180°.'), L('(180° − 100°) ÷ 2', 'The base angles share the rest.'), L('40° and 40°', 'The other angles.', 1)])
]);
EX['u9-2'] = () => five([
  V('Fold along the bisector: base angles are equal.', 'isosceles', { mode: 'fold' }),
  W('AB = AC and ∠B = 72°. Find ∠A.', [L('∠C = ∠B = 72°', 'Base angles theorem.'), L('∠A = 180° − 144° = 36°', '', 1)].map((l, i) => (i === 1 ? { ...l, n: '∠A = 36°.' } : l))),
  W('AB = AC, BC produced to D, ∠ACD = 115°. Find ∠A.', [L('∠ACB = 180° − 115° = 65°'), L('∠ABC = 65°', 'Base angles are equal.'), L('∠A = 180° − 130° = 50°', 'Angle sum.', 1)]),
  W('PQ = PR = QR. Prove each angle is 60°.', [L('PQ = PR  ⇒  ∠Q = ∠R'), L('PQ = QR  ⇒  ∠R = ∠P', 'Use the theorem twice.'), L('∠P = ∠Q = ∠R', 'All equal.'), L('each = 180° ÷ 3 = 60°', '', 1)].map((l, i) => (i === 3 ? { ...l, n: 'Each angle is 60°.' } : l))),
  W('In △ABC, AB = AC and D on BC with AD = BD. ∠B = 40°. Find ∠DAC.', [L('∠BAD = ∠B = 40°', 'AD = BD, so △ABD is isosceles.'), L('∠BAC = 180° − 40° − 40° = 100°', '∠C = ∠B = 40°.'), L('∠DAC = 100° − 40° = 60°', 'Subtract.', 1)])
]);
EX['u9-3'] = () => five([
  V('Equal base angles make equal sides.', 'isosceles', { mode: 'converse' }),
  W('∠B = ∠C = 50° and AB = 7 cm. Find AC.', [L('∠B = ∠C'), L('AC = AB = 7 cm', 'Sides opposite equal angles.', 1)]),
  W('∠P = 70°, ∠Q = 40°. Which sides are equal?', [L('∠R = 180° − 110° = 70°'), L('∠P = ∠R', 'Find the equal angles.'), L('QR = PQ', 'The sides opposite P and R.', 1)]),
  W('∠B = ∠C, AB = 3x + 1, AC = 2x + 6. Find x and AB.', [L('3x + 1 = 2x + 6', 'AB = AC.'), L('x = 5', 'Solve.'), L('AB = 16', 'Substitute.', 1)]),
  W('In △ABC, the exterior angle at A is twice ∠B. Show that AB = AC.', [L('exterior at A = ∠B + ∠C', 'Exterior angle theorem.'), L('2∠B = ∠B + ∠C', 'Given.'), L('∠B = ∠C', 'Subtract ∠B.'), L('AC = AB', 'Sides opposite equal angles are equal (converse theorem).', 1)])
]);

/* ---------- Unit 10 ---------- */
EX['u10-1'] = () => five([
  V('24 worker-days: more workers, fewer days.', 'inverse', { k: 24 }),
  V('A field takes 36 worker-hours.', 'inverse', { k: 36, unitA: 'workers', unitB: 'hours' }),
  W('8 workers take 15 days. How long for 12 workers?', [L('work = 8 × 15 = 120 worker-days'), L('days = 120 ÷ 12', 'Share the work among 12.'), L('= 10 days', '', 1)].map((l, i) => (i === 2 ? { ...l, n: '10 days.' } : l))),
  W('At 60 km/h a trip takes 4 h. What speed makes it 3 h?', [L('distance = 60 × 4 = 240 km'), L('speed = 240 ÷ 3', 'Speed and time are inversely proportional.'), L('= 80 km/h', '', 1)].map((l, i) => (i === 2 ? { ...l, n: '80 km/h.' } : l))),
  W('Food lasts 50 people for 12 days. After 2 days, 10 more join. How long does the rest last?', [L('left = 50 × 10 = 500 person-days', '10 days of food left for 50 people.'), L('people now = 60'), L('days = 500 ÷ 60 ≈ 8.3', 'Share among 60.'), L('about 8 more days', '', 1)].map((l, i) => (i === 3 ? { ...l, n: 'It lasts about 8⅓ more days.' } : l)))
]);
EX['u10-2'] = () => five([
  V('y = 12/x: the area xy stays the same.', 'graph', { mode: 'hyper' }),
  W('y ∝ 1/x, y = 6 when x = 4. Find k.', [L('k = xy'), L('= 4 × 6 = 24', '', 1)].map((l, i) => (i === 1 ? { ...l, n: 'k = 24.' } : l))),
  W('y ∝ 1/x, y = 6 when x = 4. Find y when x = 8.', [L('k = 24'), L('y = 24 ÷ 8 = 3', 'Double x, halve y.', 1)]),
  W('y ∝ 1/x, y = 10 when x = 3. Find x when y = 5.', [L('k = 30'), L('x = 30 ÷ 5 = 6', 'x = k ÷ y.', 1)]),
  W('p is inversely proportional to q. When q increases by 25%, what happens to p?', [L('new q = 1.25q = 5q/4'), L('new p = k ÷ (5q/4) = 4/5 × p', 'p is multiplied by 4/5.'), L('p decreases by 20%', '1 − 4/5 = 1/5.', 1)])
]);

/* ---------- Unit 11 ---------- */
EX['u11-1'] = () => five([
  V('Pie chart of 60 students’ sports.', 'pie', { mode: 'build', what: 'Sports of 60 students', data: [['Cricket', 24], ['Volleyball', 15], ['Football', 12], ['Netball', 9]] }),
  V('Pie chart of 36 votes.', 'pie', { mode: 'build', what: '36 votes for class leader', data: [['Amal', 18], ['Nimal', 12], ['Saman', 6]] }),
  V('Pie chart of 120 vehicles.', 'pie', { mode: 'build', what: '120 vehicles passing a school', data: [['Cars', 50], ['Buses', 20], ['Three-wheelers', 30], ['Bikes', 20]] }),
  W('Out of 90 students, 25 walk. Find the angle for walking.', [L('25/90 × 360°'), L('= 100°', '', 1)].map((l, i) => (i === 1 ? { ...l, n: 'The sector angle is 100°.' } : l))),
  W('Angles are 2x, 3x, 4x and 3x. Find x and the largest angle.', [L('2x + 3x + 4x + 3x = 360°'), L('12x = 360°  ⇒  x = 30°', 'Angles round a point.'), L('largest = 4x = 120°', '', 1)].map((l, i) => (i === 2 ? { ...l, n: 'The largest angle is 120°.' } : l)))
]);
EX['u11-2'] = () => five([
  V('Read the education sector from a spending chart.', 'pie', { mode: 'read', pick: 1, what: 'monthly spending of Rs. 72 000', data: [['Food', 30000], ['Education', 18000], ['Transport', 12000], ['Savings', 12000]] }),
  V('Read the buses sector.', 'pie', { mode: 'read', pick: 1, what: '120 vehicles', data: [['Cars', 50], ['Buses', 20], ['Three-wheelers', 30], ['Bikes', 20]] }),
  W('A 60° sector of a Rs. 36 000 budget. How much is it?', [L('60/360 × 36 000'), L('= Rs. 6000', '', 1)].map((l, i) => (i === 1 ? { ...l, n: 'Rs. 6000.' } : l))),
  W('A 45° sector represents 15 students. How many students in total?', [L('45° ↔ 15 students'), L('1° ↔ 1/3 student', 'Divide by 45.'), L('360° ↔ 120 students', 'Multiply by 360.', 1)]),
  W('Two sectors are 90° and 135°. The 90° one is 300 kg. Find the 135° one.', [L('90° ↔ 300 kg'), L('1° ↔ 300/90 kg', BI('Find what 1° stands for by dividing by 90.', '90 න් බෙදා 1° කින් නිරූපණය වන ප්‍රමාණය සොයන්න.')), L('135° ↔ 135 × 300/90 = 450 kg', 'Values are proportional to angles.', 1)])
]);
