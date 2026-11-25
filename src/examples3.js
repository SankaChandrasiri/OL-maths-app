/* Worked examples: Units 22–32 */

/* ---------- Unit 22 ---------- */
EX['u22-1'] = () => five([
  V('A car at a steady speed covers 120 km in 2 hours.', 'speed', {}),
  W('A bus travels 180 km in 3 hours. Find its speed.', [L('speed = distance ÷ time'), L('= 180 ÷ 3'), L('= 60 km/h', '', 1)].map((l, i) => (i === 2 ? { ...l, n: 'The speed is 60 km/h.' } : l))),
  W('How far does a cyclist go in 2½ hours at 16 km/h?', [L('distance = speed × time'), L('= 16 × 2.5'), L('= 40 km', '', 1)].map((l, i) => (i === 2 ? { ...l, n: '40 km.' } : l))),
  W('Convert 72 km/h to m/s.', [L('72 km/h = 72 000 m per 3600 s'), L('= 72 000 ÷ 3600', 'Change km to m and hours to seconds.'), L('= 20 m/s', 'Shortcut: multiply by 5/18.', 1)]),
  W('A train goes 150 km at 75 km/h, then 120 km at 60 km/h. Find the average speed.', [L('time 1 = 150 ÷ 75 = 2 h'), L('time 2 = 120 ÷ 60 = 2 h', BI('Time for the second part = distance ÷ speed.', 'දෙවන කොටසේ කාලය = දුර ÷ වේගය.')), L('total: 270 km in 4 h', 'Average speed = total distance ÷ total time.'), L('= 67.5 km/h', 'Not the average of 75 and 60.', 1)])
]);
EX['u22-2'] = () => five([
  V('Read a bus journey from a distance–time graph.', 'graph', { mode: 'dt' }),
  W('A line goes from (0 h, 0 km) to (3 h, 150 km). Find the speed.', [L('gradient = 150 ÷ 3'), L('= 50 km/h', '', 1)].map((l, i) => (i === 1 ? { ...l, n: 'Speed is the gradient.' } : l))),
  W('The graph is flat from 1 h to 1.5 h. What does that mean?', [L('distance does not change'), L('stopped for 30 minutes', '', 1)].map((l, i) => (i === 1 ? { ...l, n: 'The object is at rest.' } : l))),
  W('From (2 h, 80 km) to (4 h, 200 km). Find the speed.', [L('rise = 200 − 80 = 120 km'), L('run = 4 − 2 = 2 h'), L('speed = 60 km/h', '', 1)].map((l, i) => (i === 2 ? { ...l, n: '120 ÷ 2 = 60 km/h.' } : l))),
  W('A cyclist rides 30 km in 2 h, rests 1 h, then rides 20 km in 1 h. Find the average speed for the whole trip.', [L('total distance = 50 km'), L('total time = 2 + 1 + 1 = 4 h', 'Include the rest.'), L('average = 50 ÷ 4 = 12.5 km/h', '', 1)].map((l, i) => (i === 2 ? { ...l, n: 'Average speed 12.5 km/h.' } : l)))
]);
EX['u22-3'] = () => five([
  V('Fill a tank at a steady rate.', 'tank', {}),
  W('A tap fills 60 l in 12 minutes. Find the rate.', [L('rate = 60 ÷ 12'), L('= 5 l/min', '', 1)].map((l, i) => (i === 1 ? { ...l, n: '5 litres per minute.' } : l))),
  W('Water flows at 8 l/min. How long to fill 200 l?', [L('time = 200 ÷ 8'), L('= 25 minutes', '', 1)].map((l, i) => (i === 1 ? { ...l, n: '25 minutes.' } : l))),
  W('A tank of 1.5 m³ fills at 25 l/min. How long does it take?', [L('1.5 m³ = 1500 l', '1 m³ = 1000 litres.'), L('time = 1500 ÷ 25'), L('= 60 min = 1 hour', '', 1)].map((l, i) => (i === 2 ? { ...l, n: 'One hour.' } : l))),
  W('Two taps fill at 6 l/min and 9 l/min together. How long to fill 300 l?', [L('combined rate = 15 l/min'), L('time = 300 ÷ 15'), L('= 20 minutes', '', 1)].map((l, i) => (i === 2 ? { ...l, n: '20 minutes.' } : l)))
]);

/* ---------- Unit 23 ---------- */
EX['u23-1'] = () => five([
  W('Make x the subject of y = x + 5.', [L('y = x + 5'), L('x = y − 5', 'Subtract 5 from both sides.', 1)]),
  W('Make r the subject of C = 2πr.', [L('C = 2πr'), L([['/', 'C', '2π'], ' = r'], 'Divide both sides by 2π.'), L(['r = ', ['/', 'C', '2π']], '', 1)].map((l, i) => (i === 2 ? { ...l, n: 'r is the subject.' } : l))),
  W('Make t the subject of v = u + at.', [L('v = u + at'), L('v − u = at', 'Subtract u.'), L(['t = ', ['/', 'v − u', 'a']], 'Divide by a.', 1)]),
  W('Make r the subject of A = πr².', [L('A = πr²'), L([['/', 'A', 'π'], ' = r²'], 'Divide by π.'), L(['r = √', ['/', 'A', 'π']], 'Square root (r > 0).', 1)]),
  W('Make x the subject of y = (2x + 3)/(x − 1).', [L('y(x − 1) = 2x + 3', 'Multiply by (x − 1).'), L('xy − y = 2x + 3', 'Expand.'), L('xy − 2x = y + 3', 'Gather x terms on one side.'), L('x(y − 2) = y + 3', 'Factor out x.'), L(['x = ', ['/', 'y + 3', 'y − 2']], 'Divide.', 1)])
]);
EX['u23-2'] = () => five([
  W('A = lb. Find A when l = 12, b = 5.', [L('A = 12 × 5'), L('= 60', '', 1)].map((l, i) => (i === 1 ? { ...l, n: 'Substitute and multiply.' } : l))),
  W('v = u + at. Find v when u = 4, a = 3, t = 5.', [L('v = 4 + 3 × 5'), L('= 4 + 15 = 19', 'Multiply first.', 1)]),
  W('s = ut + ½at². Find s when u = 2, t = 4, a = 3.', [L('s = 2(4) + ½(3)(4²)'), L('= 8 + ½ × 3 × 16', 'Square t first.'), L('= 8 + 24 = 32', '', 1)].map((l, i) => (i === 2 ? { ...l, n: 's = 32.' } : l))),
  W('F = 9C/5 + 32. Find C when F = 77.', [L('77 = 9C/5 + 32'), L('45 = 9C/5', 'Subtract 32.'), L('C = 45 × 5 ÷ 9 = 25', '', 1)].map((l, i) => (i === 2 ? { ...l, n: 'C = 25°.' } : l))),
  W('V = πr²h. Find r when V = 1540 and h = 10. (π = 22/7)', [L('1540 = 22/7 × r² × 10'), L('r² = 1540 × 7 ÷ 220 = 49', 'Rearrange.'), L('r = 7', 'Positive root.', 1)])
]);

/* ---------- Unit 24 ---------- */
EX['u24-1'] = () => five([
  V('The AP 3, 5, 7, …: find T₆.', 'ap', { mode: 'nth', a: 3, d: 2 }),
  V('The AP 2, 5, 8, …', 'ap', { mode: 'nth', a: 2, d: 3 }),
  W('Find the 15th term of 4, 9, 14, …', [L('a = 4, d = 5'), L('T₁₅ = 4 + 14 × 5'), L('= 74', '', 1)].map((l, i) => (i === 2 ? { ...l, n: 'T₁₅ = 74.' } : l))),
  W('Which term of 7, 11, 15, … is 87?', [L('7 + (n − 1)4 = 87'), L('(n − 1)4 = 80', 'Subtract 7.'), L('n − 1 = 20  ⇒  n = 21', '87 is the 21st term.', 1)]),
  W('T₃ = 13 and T₈ = 33. Find a and d.', [L('a + 2d = 13,  a + 7d = 33'), L('5d = 20  ⇒  d = 4', 'Subtract the equations.'), L('a = 13 − 8 = 5', 'Substitute.', 1)])
]);
EX['u24-2'] = () => five([
  V('Sum of the first 6 terms of 3, 5, 7, …', 'ap', { mode: 'sum', a: 3, d: 2 }),
  V('Sum of the first 6 terms of 1, 4, 7, …', 'ap', { mode: 'sum', a: 1, d: 3 }),
  W('Find 1 + 2 + 3 + … + 50.', [L('S = n/2 (first + last)'), L('= 50/2 × (1 + 50)'), L('= 25 × 51 = 1275', '', 1)].map((l, i) => (i === 2 ? { ...l, n: 'The sum is 1275.' } : l))),
  W('Find the sum of the first 20 terms of 5, 8, 11, …', [L('a = 5, d = 3, n = 20'), L('S = 20/2 × (10 + 19 × 3)'), L('= 10 × 67 = 670', '', 1)].map((l, i) => (i === 2 ? { ...l, n: 'S₂₀ = 670.' } : l))),
  W('How many terms of 3, 7, 11, … add up to 210?', [L('n/2 (6 + (n − 1)4) = 210'), L('n(2n + 1) = 210', 'Simplify.'), L('2n² + n − 210 = 0', 'Rearrange.'), L('(n − 10)(2n + 21) = 0', 'Factorise.'), L('n = 10', 'n must be a positive whole number.', 1)])
]);

/* ---------- Unit 25 ---------- */
const nl = (lines, bound, dir, closed, min, max, caps, ints) => ({ lines, bound, dir, closed, min, max, caps, ints });
EX['u25-1'] = () => five([
  V('Solve x + 3 > 5.', 'numline', nl(['x + 3 > 5', 'x > 2'], 2, 1, false, -2, 8, ['Solve x + 3 > 5.', 'Subtract 3: x > 2.', 'Open circle at 2, arrow to the right.'])),
  V('Solve 2x − 1 ≤ 7.', 'numline', nl(['2x − 1 ≤ 7', '2x ≤ 8', 'x ≤ 4'], 4, -1, true, -2, 8, ['Solve 2x − 1 ≤ 7.', 'Add 1: 2x ≤ 8.', 'Divide by 2: x ≤ 4.', 'Filled circle at 4 (included), arrow to the left.'])),
  V('Solve −3x < 9.', 'numline', nl(['−3x < 9', 'x > −3'], -3, 1, false, -6, 4, ['Solve −3x < 9.', 'Divide by −3 and reverse the sign: x > −3.', 'Open circle at −3, arrow to the right.'])),
  V('Solve 5 − 2x ≥ −3.', 'numline', nl(['5 − 2x ≥ −3', '−2x ≥ −8', 'x ≤ 4'], 4, -1, true, -2, 8, ['Solve 5 − 2x ≥ −3.', 'Subtract 5: −2x ≥ −8.', 'Divide by −2 and reverse: x ≤ 4.', 'Filled circle at 4, arrow to the left.'])),
  V('Find the whole numbers with 3x + 2 < 14 and x ≥ 1.', 'numline', nl(['3x + 2 < 14', '3x < 12', 'x < 4'], 4, -1, false, -1, 8, ['Find whole numbers with 3x + 2 < 14 and x ≥ 1.', 'Subtract 2: 3x < 12.', 'Divide by 3: x < 4.', 'Open circle at 4.', 'With x ≥ 1, the whole numbers are 1, 2, 3.'], [1, 2, 3]))
]);
EX['u25-2'] = () => five([
  V('The region x > 2 and y ≤ 1.', 'graph', { mode: 'regionx' }),
  W('Is (3, 0) in the region x > 2, y ≤ 1?', [L('3 > 2 ✓'), L('0 ≤ 1 ✓'), L('Yes', '', 1)].map((l, i) => (i === 2 ? { ...l, n: 'Both conditions hold.' } : l))),
  W('Is (2, 1) in the region x > 2, y ≤ 1?', [L('2 > 2 ✗', '2 is not greater than 2.'), L('No', 'It lies on the broken boundary line, which is not included.', 1)]),
  W('Describe the region between x = −1 and x = 3, both included.', [L('x ≥ −1 and x ≤ 3'), L('−1 ≤ x ≤ 3', 'Solid lines at x = −1 and x = 3.', 1)]),
  W('Write inequalities for the rectangle with corners (1, 1) and (4, 3), boundary included.', [L('1 ≤ x ≤ 4'), L('1 ≤ y ≤ 3', 'Solid boundary lines.'), L('four inequalities describe it', '', 1)].map((l, i) => (i === 2 ? { ...l, n: 'x from 1 to 4 and y from 1 to 3.' } : l)))
]);
EX['u25-3'] = () => five([
  V('Shade y > x + 1.', 'graph', { mode: 'regionxy' }),
  W('Is (0, 0) in y < 2x + 3?', [L('0 < 2(0) + 3 = 3'), L('true: Yes', '', 1)].map((l, i) => (i === 1 ? { ...l, n: 'The origin is in the region.' } : l))),
  W('Is (1, 5) in y ≤ −x + 4?', [L('5 ≤ −1 + 4 = 3'), L('false: No', '', 1)].map((l, i) => (i === 1 ? { ...l, n: '(1, 5) is not in the region.' } : l))),
  W('Which side of y = 2x − 1 is y > 2x − 1?', [L('test (0, 0): 0 > −1 true', 'Use the origin.'), L('shade the side containing the origin', 'That is above the line.'), L('boundary drawn broken', '', 1)].map((l, i) => (i === 2 ? { ...l, n: 'Strict inequality, so a broken line.' } : l))),
  W('Find a point satisfying y > x + 1, x > 0 and y < 4.', [L('try (1, 3)'), L('3 > 1 + 1 ✓, 1 > 0 ✓, 3 < 4 ✓', 'Check all three.'), L('(1, 3) works', '', 1)].map((l, i) => (i === 2 ? { ...l, n: 'It is in all three regions.' } : l)))
]);

/* ---------- Unit 26 ---------- */
const cls2 = [[0, 10, 2], [10, 20, 6], [20, 30, 7], [30, 40, 4], [40, 50, 1]];
const cls3 = [[0, 10, 1], [10, 20, 3], [20, 30, 5], [30, 40, 8], [40, 50, 3]];
EX['u26-1'] = () => five([
  V('Mid-values of class intervals.', 'hist', { mode: 'mid' }),
  W('Find the mid-value of 10 – 20.', [L('(10 + 20) ÷ 2'), L('= 15', '', 1)].map((l, i) => (i === 1 ? { ...l, n: 'Mid-value 15.' } : l))),
  W('Find the mid-value of 25 – 30.', [L('(25 + 30) ÷ 2'), L('= 27.5', '', 1)].map((l, i) => (i === 1 ? { ...l, n: 'Mid-value 27.5.' } : l))),
  W('Classes 0–4, 5–9, 10–14 (whole numbers). Find the mid-value of 5–9.', [L('(5 + 9) ÷ 2'), L('= 7', 'Use the stated limits.', 1)]),
  W('The mid-value of a class of width 8 is 36. Find the class.', [L('half width = 4'), L('36 − 4 = 32,  36 + 4 = 40'), L('class 32 – 40', '', 1)].map((l, i) => (i === 2 ? { ...l, n: 'The class is 32 – 40.' } : l)))
]);
EX['u26-2'] = () => five([
  V('Mean of grouped data (example 1).', 'hist', { mode: 'mean' }),
  V('Mean of grouped data (example 2).', 'hist', { mode: 'mean', cls: cls2 }),
  V('Mean of grouped data (example 3).', 'hist', { mode: 'mean', cls: cls3 }),
  W('Σfx = 720, Σf = 30. Find the mean.', [L('mean = Σfx ÷ Σf'), L('= 720 ÷ 30 = 24', '', 1)].map((l, i) => (i === 1 ? { ...l, n: 'The mean is 24.' } : l))),
  W('Mid-values 5, 15, 25 with frequencies 4, x, 6. The mean is 16. Find x.', [L('Σfx = 20 + 15x + 150 = 170 + 15x'), L('Σf = 10 + x', BI('Add the frequencies.', 'සංඛ්‍යාත එකතු කරන්න.')), L('(170 + 15x) ÷ (10 + x) = 16', BI('Mean = Σfx ÷ Σf, and the mean is 16.', 'මධ්‍යන්‍යය = Σfx ÷ Σf; මධ්‍යන්‍යය 16 කි.')), L('170 + 15x = 160 + 16x', 'Multiply out.'), L('x = 10', 'Solve.', 1)])
]);
EX['u26-3'] = () => five([
  V('Mean with an assumed mean of 25.', 'hist', { mode: 'assumed' }),
  V('Assumed mean 25 (example 2).', 'hist', { mode: 'assumed', cls: cls2 }),
  W('A = 45, Σfd = 60, Σf = 30. Find the mean.', [L('mean = A + Σfd ÷ Σf'), L('= 45 + 2 = 47', '60 ÷ 30 = 2.', 1)]),
  W('A = 35, Σfd = −40, Σf = 50. Find the mean.', [L('35 + (−40 ÷ 50)'), L('= 35 − 0.8 = 34.2', '', 1)].map((l, i) => (i === 1 ? { ...l, n: 'The mean is 34.2.' } : l))),
  W('Why does any assumed mean give the same answer?', [L('d = x − A'), L('Σfd ÷ Σf = mean − A', 'The average deviation.'), L('A + (mean − A) = mean', 'A cancels out.', 1)])
]);

/* ---------- Unit 27 ---------- */
EX['u27-1'] = () => five([
  V('The perpendicular from the centre bisects a chord.', 'chord', { mode: 'perp', d: 70 }),
  V('A chord close to the centre.', 'chord', { mode: 'perp', d: 25 }),
  W('Chord AB = 10 cm, OM ⊥ AB. Find AM.', [L('AM = MB'), L('AM = 5 cm', 'Half of 10.', 1)]),
  W('OM ⊥ AB, AM = 3x + 1, MB = x + 7. Find AB.', [L('3x + 1 = x + 7'), L('x = 3'), L('AM = 10  ⇒  AB = 20', '', 1)].map((l, i) => (i === 2 ? { ...l, n: 'AB = 20.' } : l))),
  W('Two chords AB and CD are each 8 cm from the centre of the same circle. Compare them.', [L('half-chord² = r² − 8²', 'Same for both chords.'), L('equal halves', 'Same radius, same distance.'), L('AB = CD', 'Equal chords.', 1)])
]);
EX['u27-2'] = () => five([
  V('The proof uses congruent triangles OMA and OMB.', 'chord', { mode: 'perp', d: 50 }),
  W('Which facts give △OMA ≡ △OMB?', [L('OA = OB (radii)'), L('OM common'), L('∠OMA = ∠OMB = 90°'), L('RHS', '', 1)].map((l, i) => (i === 3 ? { ...l, n: 'Right angle, hypotenuse, side.' } : l))),
  W('Why must OA = OB?', [L('A and B are on the circle'), L('O is the centre'), L('OA and OB are radii', '', 1)].map((l, i) => (i === 2 ? { ...l, n: 'All radii are equal.' } : l))),
  W('After congruence, what else is equal besides AM = MB?', [L('∠AOM = ∠BOM'), L('OM bisects ∠AOB', '', 1)].map((l, i) => (i === 1 ? { ...l, n: 'Corresponding angles are equal too.' } : l))),
  W('Write the complete proof.', [L('Data: OM ⊥ AB'), L('OA = OB, OM common, ∠OMA = ∠OMB = 90°', 'The three facts.'), L('△OMA ≡ △OMB (RHS)', BI('Right angle, equal hypotenuses (radii) and a common side: RHS.', 'ඍජුකෝණය, සමාන කර්ණ (අරයන්) සහ පොදු පාදයක්: කර්ණ.පා.')), L('∴ AM = MB', 'So the perpendicular bisects the chord.', 1)])
]);
EX['u27-3'] = () => five([
  V('Find the centre from two chords.', 'chord', { mode: 'converse' }),
  W('M is the midpoint of chord AB. What is ∠OMB?', [L('OM joins the centre to the midpoint'), L('∠OMB = 90°', 'Converse theorem.', 1)]),
  W('A, B, C are on a circle. Where is its centre?', [L('draw the perpendicular bisector of AB'), L('draw the perpendicular bisector of BC'), L('the centre is where they meet', '', 1)].map((l, i) => (i === 2 ? { ...l, n: 'Both pass through the centre.' } : l))),
  W('Chord AB with midpoint M; O is the centre. If OM = 6 and OA = 10, find AB.', [L('∠OMA = 90°', 'Converse theorem.'), L('AM = √(100 − 36) = 8'), L('AB = 16', '', 1)].map((l, i) => (i === 2 ? { ...l, n: 'AB = 2 × 8 = 16.' } : l))),
  W('Prove: the line from the centre to the midpoint of a chord is perpendicular to it.', [L('OA = OB, AM = MB, OM common'), L('△OAM ≡ △OBM (SSS)', BI('Three pairs of equal sides: SSS.', 'සමාන පාද යුගල තුනක්: පා.පා.පා.')), L('∠OMA = ∠OMB', 'Corresponding angles.'), L('both are 90°', 'They make a straight angle.', 1)])
]);
EX['u27-4'] = () => five([
  V('Radius 13, distance 5: find the chord.', 'chord', { mode: 'calc' }),
  W('r = 5 cm, distance 3 cm. Find the chord.', [L('half = √(25 − 9) = 4'), L('chord = 8 cm', '', 1)].map((l, i) => (i === 1 ? { ...l, n: 'Double the half-chord.' } : l))),
  W('Chord 24 cm, distance 5 cm. Find r.', [L('r² = 12² + 5²'), L('= 169'), L('r = 13 cm', '', 1)].map((l, i) => (i === 2 ? { ...l, n: 'r = 13 cm.' } : l))),
  W('r = 17 cm, chord 30 cm. Find the distance from the centre.', [L('d² = 17² − 15²'), L('= 289 − 225 = 64'), L('d = 8 cm', '', 1)].map((l, i) => (i === 2 ? { ...l, n: 'd = 8 cm.' } : l))),
  W('Parallel chords of 16 cm and 30 cm are on opposite sides of the centre of a circle of radius 17 cm. Find the distance between them.', [L('d₁ = √(289 − 64) = 15'), L('d₂ = √(289 − 225) = 8', BI('For the 30 cm chord, half is 15: √(17² − 15²).', '30 cm ජ්‍යාය සඳහා අඩ 15 කි: √(17² − 15²).')), L('distance = 15 + 8 = 23 cm', 'Opposite sides: add.', 1)])
]);

/* ---------- Unit 28 ---------- */
EX['u28-1'] = () => five([
  V('Construct the perpendicular bisector of AB.', 'construct', { mode: 'perp' }),
  W('AB = 8 cm. How far is the midpoint from A?', [L('8 ÷ 2'), L('= 4 cm', '', 1)].map((l, i) => (i === 1 ? { ...l, n: 'The bisector meets AB at its midpoint.' } : l))),
  W('Describe the locus of points 3 cm from O.', [L('all points with OP = 3 cm'), L('a circle, centre O, radius 3 cm', '', 1)].map((l, i) => (i === 1 ? { ...l, n: 'A circle.' } : l))),
  W('Describe the locus of points equidistant from A and B.', [L('PA = PB'), L('the perpendicular bisector of AB', '', 1)].map((l, i) => (i === 1 ? { ...l, n: 'A straight line.' } : l))),
  W('Find points 3 cm from A that are also equidistant from A and B (AB = 4 cm).', [L('circle: centre A, radius 3'), L('perpendicular bisector of AB', BI('Points equidistant from A and B lie on the perpendicular bisector of AB.', 'A සහ B ට සම දුරින් ඇති ලක්ෂ්‍ය AB හි ලම්බ සමච්ඡේදකය මත පිහිටයි.')), L('they meet at 2 points', 'The answer is their intersections.', 1)])
]);
EX['u28-2'] = () => five([
  V('Bisect an angle with a compass.', 'construct', { mode: 'angle' }),
  W('Bisect 80°. Find each part.', [L('80° ÷ 2'), L('= 40°', '', 1)].map((l, i) => (i === 1 ? { ...l, n: 'Each half is 40°.' } : l))),
  W('How do you construct 30°?', [L('construct 60° (equilateral triangle)'), L('bisect it', '', 1)].map((l, i) => (i === 1 ? { ...l, n: '60° ÷ 2 = 30°.' } : l))),
  W('How do you construct 45°?', [L('construct 90° (perpendicular)'), L('bisect it', '', 1)].map((l, i) => (i === 1 ? { ...l, n: '90° ÷ 2 = 45°.' } : l))),
  W('How do you construct 75°?', [L('75° = 60° + 15°'), L('15° = half of 30°', 'Bisect 60° to get 30°, then bisect again.'), L('or 75° = 90° − 15°', 'Another way.'), L('copy the parts side by side', '', 1)].map((l, i) => (i === 3 ? { ...l, n: 'Combine the angles at one vertex.' } : l)))
]);
EX['u28-3'] = () => five([
  V('Construct △ABC with AB = 7, AC = 5, BC = 6 cm.', 'construct', { mode: 'triangle' }),
  W('Can you construct sides 4, 5, 6 cm?', [L('4 + 5 = 9 > 6'), L('Yes', 'Any two sides add to more than the third.', 1)]),
  W('Can you construct sides 3, 4, 8 cm?', [L('3 + 4 = 7 < 8'), L('No', 'The arcs would not meet.', 1)]),
  W('Construct △PQR with PQ = 6 cm, ∠P = 60°, PR = 4 cm. Order the steps.', [L('1. draw PQ = 6 cm'), L('2. construct 60° at P'), L('3. mark R 4 cm along the arm'), L('4. join QR', '', 1)].map((l, i) => (i === 3 ? { ...l, n: 'SAS construction.' } : l))),
  W('Construct a right triangle with hypotenuse 10 cm and one side 6 cm. Order the steps.', [L('1. draw AB = 6 cm'), L('2. construct 90° at B'), L('3. arc centre A, radius 10 cm, cuts the perpendicular at C'), L('4. join AC (BC = 8 cm)', '', 1)].map((l, i) => (i === 3 ? { ...l, n: 'RHS construction.' } : l)))
]);
EX['u28-4'] = () => five([
  V('Construct a line through P parallel to l.', 'construct', { mode: 'parallel' }),
  W('The transversal makes 65° with l. What angle must the new line make?', [L('corresponding angles equal'), L('65°', '', 1)].map((l, i) => (i === 1 ? { ...l, n: 'Copy the same angle.' } : l))),
  W('Why are two lines perpendicular to the same line parallel?', [L('both make 90° with it'), L('equal corresponding angles'), L('so they are parallel', '', 1)].map((l, i) => (i === 2 ? { ...l, n: 'Parallel.' } : l))),
  W('Co-interior angles are 70° and x. Find x for parallel lines.', [L('70° + x = 180°'), L('x = 110°', '', 1)].map((l, i) => (i === 1 ? { ...l, n: 'x = 110°.' } : l))),
  W('Construct a parallelogram with sides 6 cm and 4 cm and angle 60°. Order the steps.', [L('1. AB = 6 cm, 60° at A, AD = 4 cm'), L('2. through D, draw a parallel to AB'), L('3. through B, draw a parallel to AD'), L('4. they meet at C', '', 1)].map((l, i) => (i === 3 ? { ...l, n: 'ABCD is the parallelogram.' } : l)))
]);

/* ---------- Unit 29 ---------- */
EX['u29-1'] = () => five([
  V('Unroll a cylinder: r = 7, h = 10.', 'solid', { mode: 'cylnet' }),
  W('Curved surface area: r = 7 cm, h = 5 cm.', [L('2πrh = 2 × 22/7 × 7 × 5'), L('= 220 cm²', '', 1)].map((l, i) => (i === 1 ? { ...l, n: '220 cm².' } : l))),
  W('Total surface area: r = 14 cm, h = 10 cm.', [L('2πrh = 880'), L('2πr² = 1232'), L('total = 2112 cm²', '', 1)].map((l, i) => (i === 2 ? { ...l, n: 'Add the curved surface and the two circles.' } : l))),
  W('An open tank: r = 7 m, h = 3 m. Find the area to paint (side + base).', [L('side = 2 × 22/7 × 7 × 3 = 132'), L('base = 22/7 × 49 = 154'), L('total = 286 m²', '', 1)].map((l, i) => (i === 2 ? { ...l, n: 'No top.' } : l))),
  W('Curved area is 440 cm² and r = 7 cm. Find h.', [L('2 × 22/7 × 7 × h = 440'), L('44h = 440'), L('h = 10 cm', '', 1)].map((l, i) => (i === 2 ? { ...l, n: 'h = 10 cm.' } : l)))
]);
EX['u29-2'] = () => five([
  V('Net of a triangular prism (3, 4, 5 and 10 cm).', 'solid', { mode: 'prismnet' }),
  W('Triangle ends 6, 8, 10 cm (right angle); length 12 cm. Rectangles?', [L('(6 + 8 + 10) × 12'), L('= 288 cm²', '', 1)].map((l, i) => (i === 1 ? { ...l, n: 'Perimeter × length.' } : l))),
  W('Same prism: total surface area.', [L('two triangles = 2 × ½ × 6 × 8 = 48'), L('rectangles = 288'), L('total = 336 cm²', '', 1)].map((l, i) => (i === 2 ? { ...l, n: 'Add them.' } : l))),
  W('Equilateral ends of side 4 cm (height ≈ 3.46 cm), length 10 cm. Find the total area.', [L('rectangles = 3 × 4 × 10 = 120'), L('triangles = 2 × ½ × 4 × 3.46 = 13.84'), L('total ≈ 133.8 cm²', '', 1)].map((l, i) => (i === 2 ? { ...l, n: 'About 133.8 cm².' } : l))),
  W('A tent is a prism with isosceles ends (base 4 m, slant 2.5 m, height 1.5 m) and length 6 m. Find the canvas for the two sloping sides and the ends.', [L('sloping sides = 2 × 2.5 × 6 = 30'), L('ends = 2 × ½ × 4 × 1.5 = 6'), L('canvas = 36 m²', '', 1)].map((l, i) => (i === 2 ? { ...l, n: 'The floor is not canvas.' } : l)))
]);
EX['u29-3'] = () => five([
  V('Stack discs to build a cylinder.', 'solid', { mode: 'cylvol' }),
  W('Volume: r = 7 cm, h = 4 cm.', [L('πr²h = 22/7 × 49 × 4'), L('= 616 cm³', '', 1)].map((l, i) => (i === 1 ? { ...l, n: '616 cm³.' } : l))),
  W('Volume: r = 3.5 cm, h = 8 cm.', [L('22/7 × 12.25 × 8'), L('= 308 cm³', '', 1)].map((l, i) => (i === 1 ? { ...l, n: '308 cm³.' } : l))),
  W('A cylinder holds 1.54 litres and r = 7 cm. Find h.', [L('1.54 l = 1540 cm³'), L('154 × h = 1540'), L('h = 10 cm', '', 1)].map((l, i) => (i === 2 ? { ...l, n: 'h = 10 cm.' } : l))),
  W('Water from a 14 cm radius, 10 cm tall cylinder is poured into one of radius 7 cm. How high does it rise?', [L('V = 22/7 × 196 × 10 = 6160'), L('22/7 × 49 × h = 6160', BI('The volume of water stays the same in the new cylinder.', 'නව සිලින්ඩරයේ ජල පරිමාව එසේම පවතී.')), L('154h = 6160  ⇒  h = 40 cm', 'Half the radius means four times the height.', 1)])
]);
EX['u29-4'] = () => five([
  V('Slide a cross-section along the length.', 'solid', { mode: 'prismvol' }),
  W('Cross-section 15 cm², length 8 cm. Find the volume.', [L('15 × 8'), L('= 120 cm³', '', 1)].map((l, i) => (i === 1 ? { ...l, n: 'Area × length.' } : l))),
  W('Triangle base 6, height 4, length 10. Find the volume.', [L('area = ½ × 6 × 4 = 12'), L('volume = 12 × 10 = 120 cm³', '', 1)].map((l, i) => (i === 1 ? { ...l, n: '120 cm³.' } : l))),
  W('A prism of volume 360 cm³ has length 15 cm. Find the cross-section area.', [L('A = 360 ÷ 15'), L('= 24 cm²', '', 1)].map((l, i) => (i === 1 ? { ...l, n: '24 cm².' } : l))),
  W('A trapezium cross-section (parallel sides 4 and 6 cm, height 5 cm), length 20 cm. Find the volume.', [L('area = ½ × (4 + 6) × 5 = 25'), L('volume = 25 × 20'), L('= 500 cm³', '', 1)].map((l, i) => (i === 2 ? { ...l, n: '500 cm³.' } : l)))
]);

/* ---------- Unit 30 ---------- */
EX['u30-1'] = () => five([
  V('Roll a die: P(even).', 'prob', { mode: 'die' }),
  W('P(a number less than 5) on a die.', [L('{1, 2, 3, 4}'), L('P = 4/6 = 2/3', '', 1)].map((l, i) => (i === 1 ? { ...l, n: '4 out of 6.' } : l))),
  W('A bag has 3 red and 5 blue balls. Find P(red).', [L('8 balls in total'), L('P(red) = 3/8', '', 1)].map((l, i) => (i === 1 ? { ...l, n: '3 out of 8.' } : l))),
  W('A card is drawn from cards numbered 1 to 20. Find P(a multiple of 3).', [L('{3, 6, 9, 12, 15, 18}'), L('P = 6/20 = 3/10', '', 1)].map((l, i) => (i === 1 ? { ...l, n: '6 out of 20.' } : l))),
  W('P(red) = 2/5 for a bag with 10 red balls. How many balls are there?', [L('2/5 × N = 10'), L('N = 25', '', 1)].map((l, i) => (i === 1 ? { ...l, n: '25 balls in total.' } : l)))
]);
EX['u30-2'] = () => five([
  V('A = even, B = more than 3 on a die.', 'prob', { mode: 'events' }),
  W('A = {1, 2}, B = {2, 3, 4} on a die. Find P(A ∩ B).', [L('A ∩ B = {2}'), L('P = 1/6', '', 1)].map((l, i) => (i === 1 ? { ...l, n: 'Only 2 is in both.' } : l))),
  W('Same events. Find P(A ∪ B).', [L('A ∪ B = {1, 2, 3, 4}'), L('P = 4/6 = 2/3', '', 1)].map((l, i) => (i === 1 ? { ...l, n: '4 outcomes.' } : l))),
  W('P(A) = 0.5, P(B) = 0.3, A and B mutually exclusive. Find P(A ∪ B).', [L('P(A ∩ B) = 0'), L('P(A ∪ B) = 0.5 + 0.3 = 0.8', '', 1)].map((l, i) => (i === 1 ? { ...l, n: 'They cannot happen together.' } : l))),
  W('P(A) = 0.6, P(A ∪ B) = 0.8, P(A ∩ B) = 0.2. Find P(B).', [L('0.8 = 0.6 + P(B) − 0.2'), L('P(B) = 0.4', '', 1)].map((l, i) => (i === 1 ? { ...l, n: 'Rearrange the formula.' } : l)))
]);
EX['u30-3'] = () => five([
  V('Two dice: P(total = 7).', 'prob', { mode: 'grid' }),
  W('Two dice: P(total = 2).', [L('only (1, 1)'), L('P = 1/36', '', 1)].map((l, i) => (i === 1 ? { ...l, n: '1 out of 36.' } : l))),
  W('Two dice: P(total = 10).', [L('(4, 6), (5, 5), (6, 4)'), L('P = 3/36 = 1/12', '', 1)].map((l, i) => (i === 1 ? { ...l, n: '3 out of 36.' } : l))),
  W('Two dice: P(at least one 6).', [L('row 6: 6 squares, column 6: 6 squares'), L('(6, 6) counted twice: 6 + 6 − 1 = 11'), L('P = 11/36', '', 1)].map((l, i) => (i === 2 ? { ...l, n: '11 out of 36.' } : l))),
  W('Two dice: P(product is even).', [L('odd × odd is the only odd product'), L('P(both odd) = 9/36', '3 × 3 squares.'), L('P(even) = 1 − 9/36 = 27/36 = 3/4', '', 1)].map((l, i) => (i === 2 ? { ...l, n: 'Use the complement.' } : l)))
]);
EX['u30-4'] = () => five([
  V('Coin and die: P(H and 6).', 'prob', { mode: 'indep' }),
  W('Coin and die: P(T and an even number).', [L('1/2 × 3/6'), L('= 1/4', '', 1)].map((l, i) => (i === 1 ? { ...l, n: 'Multiply.' } : l))),
  W('Two coins: P(two heads).', [L('1/2 × 1/2'), L('= 1/4', '', 1)].map((l, i) => (i === 1 ? { ...l, n: 'Independent tosses.' } : l))),
  W('P(rain) = 0.3 each day, independently. Find P(rain on both of two days).', [L('0.3 × 0.3'), L('= 0.09', '', 1)].map((l, i) => (i === 1 ? { ...l, n: 'Multiply.' } : l))),
  W('A and B are independent, P(A) = 0.4, P(B) = 0.5. Find P(A ∪ B).', [L('P(A ∩ B) = 0.4 × 0.5 = 0.2'), L('P(A ∪ B) = 0.4 + 0.5 − 0.2'), L('= 0.7', '', 1)].map((l, i) => (i === 2 ? { ...l, n: 'P(A ∪ B) = 0.7.' } : l)))
]);
EX['u30-5'] = () => five([
  V('Tree diagram: 3 red, 2 blue, with replacement.', 'prob', { mode: 'tree' }),
  W('Two coins: draw the tree and find P(one head).', [L('HT: 1/4,  TH: 1/4'), L('P = 1/4 + 1/4 = 1/2', '', 1)].map((l, i) => (i === 1 ? { ...l, n: 'Add the two paths.' } : l))),
  W('Bag 2 red, 3 blue, with replacement. P(both blue).', [L('3/5 × 3/5'), L('= 9/25', '', 1)].map((l, i) => (i === 1 ? { ...l, n: 'Multiply along the branch.' } : l))),
  W('Same bag. P(different colours).', [L('RB: 2/5 × 3/5 = 6/25'), L('BR: 3/5 × 2/5 = 6/25'), L('P = 12/25', '', 1)].map((l, i) => (i === 2 ? { ...l, n: 'Add the two paths.' } : l))),
  W('P(pass maths) = 0.8, P(pass science) = 0.7, independent. Find P(pass at least one).', [L('P(fail both) = 0.2 × 0.3 = 0.06'), L('P(at least one) = 1 − 0.06'), L('= 0.94', '', 1)].map((l, i) => (i === 2 ? { ...l, n: 'Use the complement.' } : l)))
]);

/* ---------- Unit 31 ---------- */
EX['u31-1'] = () => five([
  V('Compare the angle at the centre and on the circle.', 'circang', { mode: 'centre' }),
  W('∠AOB = 100°. Find ∠APB.', [L('½ × 100°'), L('= 50°', '', 1)].map((l, i) => (i === 1 ? { ...l, n: 'Half the angle at the centre.' } : l))),
  W('∠APB = 35°. Find ∠AOB.', [L('2 × 35°'), L('= 70°', '', 1)].map((l, i) => (i === 1 ? { ...l, n: 'Twice the angle on the circle.' } : l))),
  W('∠AOB = 3x and ∠APB = x + 20 (same arc). Find x and both angles.', [L('3x = 2(x + 20)', 'The centre angle is twice the angle on the circle.'), L('3x = 2x + 40  ⇒  x = 40', BI('Expand the bracket and collect x.', 'වරහන ප්‍රසාරණය කර x එකතු කරන්න.')), L('∠AOB = 120°, ∠APB = 60°', 'Check: 120 = 2 × 60.', 1)]),
  W('∠AOB = 140° (reflex side 220°). P is on the minor arc. Find ∠APB.', [L('P sees the reflex angle 220°'), L('∠APB = ½ × 220°'), L('= 110°', '', 1)].map((l, i) => (i === 2 ? { ...l, n: 'Use the angle at the centre on P’s side.' } : l)))
]);
EX['u31-2'] = () => five([
  V('Proof using the diameter through P.', 'circang', { mode: 'proof' }),
  W('In △OAP, OA = OP. ∠OAP = 25°. Find ∠AOD (exterior).', [L('∠OPA = 25°', 'Isosceles.'), L('∠AOD = 25° + 25° = 50°', 'Exterior angle.', 1)]),
  W('∠APO = 20° and ∠BPO = 30°. Find ∠AOB.', [L('∠AOB = 2(20° + 30°)'), L('= 100°', '', 1)].map((l, i) => (i === 1 ? { ...l, n: 'Twice ∠APB.' } : l))),
  W('∠AOB = 120°. Find ∠OAB.', [L('OA = OB  ⇒  isosceles'), L('∠OAB = (180° − 120°) ÷ 2'), L('= 30°', '', 1)].map((l, i) => (i === 2 ? { ...l, n: '30°.' } : l))),
  W('∠ABC = 55° with A, B, C on a circle, centre O. Find ∠OAC.', [L('∠AOC = 2 × 55° = 110°'), L('OA = OC'), L('∠OAC = (180° − 110°) ÷ 2 = 35°', '', 1)].map((l, i) => (i === 2 ? { ...l, n: '35°.' } : l)))
]);
EX['u31-3'] = () => five([
  V('Move P: the angle stays the same.', 'circang', { mode: 'segment' }),
  W('∠ACB = 42° and D is in the same segment. Find ∠ADB.', [L('same segment'), L('∠ADB = 42°', '', 1)].map((l, i) => (i === 1 ? { ...l, n: 'Equal angles.' } : l))),
  W('ABCD is cyclic with ∠BAC = 30°. Find ∠BDC.', [L('both stand on arc BC'), L('∠BDC = 30°', '', 1)].map((l, i) => (i === 1 ? { ...l, n: 'Same segment.' } : l))),
  W('Chords AC and BD meet at X. ∠BAC = 40° and ∠AXB = 85°. Find ∠BDC and ∠ABD.', [L('∠BDC = ∠BAC = 40°', 'Same segment (both stand on arc BC).'), L('in △ABX: ∠ABX = 180° − 40° − 85°', 'Angle sum.'), L('∠ABD = 55°', 'X lies on BD.', 1)]),
  W('∠ADB = 3x − 10 and ∠ACB = x + 30 (same segment). Find x.', [L('3x − 10 = x + 30'), L('2x = 40  ⇒  x = 20'), L('each angle is 50°', '', 1)].map((l, i) => (i === 2 ? { ...l, n: 'Both are 50°.' } : l)))
]);
EX['u31-4'] = () => five([
  V('The angle in a semicircle is 90°.', 'circang', { mode: 'semi' }),
  W('AB is a diameter. ∠PAB = 40°. Find ∠PBA.', [L('∠APB = 90°'), L('∠PBA = 180° − 90° − 40° = 50°', '', 1)].map((l, i) => (i === 1 ? { ...l, n: '50°.' } : l))),
  W('AB = 10 cm is a diameter and AP = 6 cm. Find BP.', [L('∠APB = 90°'), L('BP = √(100 − 36) = 8 cm', '', 1)].map((l, i) => (i === 1 ? { ...l, n: 'Pythagoras.' } : l))),
  W('AB is a diameter, ∠PAB = 2x, ∠PBA = 3x. Find x.', [L('2x + 3x = 90°'), L('x = 18°', '', 1)].map((l, i) => (i === 1 ? { ...l, n: 'The other two angles add to 90°.' } : l))),
  W('A right triangle has hypotenuse 26 cm. Find the radius of the circle through its vertices.', [L('the hypotenuse is a diameter', 'Converse of the semicircle theorem.'), L('r = 26 ÷ 2'), L('= 13 cm', '', 1)].map((l, i) => (i === 2 ? { ...l, n: 'r = 13 cm.' } : l)))
]);

/* ---------- Unit 32 ---------- */
EX['u32-1'] = () => five([
  V('Draw a 60 m × 40 m field at 1 : 1000.', 'scale', { mode: 'plan' }),
  W('Scale 1 : 100. A wall is 4.5 m. How long on paper?', [L('4.5 m = 450 cm'), L('450 ÷ 100 = 4.5 cm', '', 1)].map((l, i) => (i === 1 ? { ...l, n: '4.5 cm.' } : l))),
  W('Scale 1 : 500. A drawing measures 7 cm. Real length?', [L('7 × 500 = 3500 cm'), L('= 35 m', '', 1)].map((l, i) => (i === 1 ? { ...l, n: '35 m.' } : l))),
  W('A 30 m road is drawn as 6 cm. Find the scale.', [L('6 cm : 3000 cm'), L('1 : 500', '', 1)].map((l, i) => (i === 1 ? { ...l, n: 'Divide both by 6.' } : l))),
  W('A plot is 8 cm × 5 cm at 1 : 2000. Find its real area in m².', [L('8 cm → 160 m, 5 cm → 100 m'), L('area = 160 × 100'), L('= 16 000 m²', '', 1)].map((l, i) => (i === 2 ? { ...l, n: 'Scale the lengths first, then multiply.' } : l)))
]);
EX['u32-2'] = () => five([
  V('Measure an angle of elevation with a clinometer.', 'scale', { mode: 'clinometer' }),
  W('From A, the elevation of B is 30°. What is the depression of A from B?', [L('alternate angles'), L('30°', '', 1)].map((l, i) => (i === 1 ? { ...l, n: 'They are equal.' } : l))),
  W('The plumb line reads 55° on the scale. What is the elevation?', [L('90° − 55°'), L('= 35°', '', 1)].map((l, i) => (i === 1 ? { ...l, n: 'On a protractor clinometer, elevation = 90° − reading.' } : l))),
  W('You walk closer to a tower. What happens to the elevation?', [L('the horizontal distance decreases'), L('the angle increases', '', 1)].map((l, i) => (i === 1 ? { ...l, n: 'You look up more steeply.' } : l))),
  W('At 45° elevation, 20 m from a pole (eye height 1.5 m). Find the pole height.', [L('at 45°, rise = run'), L('rise = 20 m'), L('height = 20 + 1.5 = 21.5 m', '', 1)].map((l, i) => (i === 2 ? { ...l, n: 'Add the eye height.' } : l)))
]);
EX['u32-3'] = () => five([
  V('Find a tree height with a scale drawing.', 'scale', { mode: 'vertical' }),
  W('Scale 1 cm : 5 m. A drawn height measures 4 cm. Real height?', [L('4 × 5'), L('= 20 m', '', 1)].map((l, i) => (i === 1 ? { ...l, n: '20 m.' } : l))),
  W('Scale 1 cm : 10 m. A distance of 45 m is drawn as?', [L('45 ÷ 10'), L('= 4.5 cm', '', 1)].map((l, i) => (i === 1 ? { ...l, n: '4.5 cm.' } : l))),
  W('Drawn height 3.2 cm at 1 cm : 5 m; eye height 1.6 m. Real height?', [L('3.2 × 5 = 16 m'), L('16 + 1.6 = 17.6 m', '', 1)].map((l, i) => (i === 1 ? { ...l, n: 'Add the eye height.' } : l))),
  W('From 40 m away, the elevation of a building top is 30°. Using a 1 cm : 10 m drawing, the height measures 2.3 cm. Eye height 1.5 m. Find the height.', [L('base: 40 m → 4 cm'), L('drawn height 2.3 cm → 23 m', '× 10.'), L('height ≈ 23 + 1.5 = 24.5 m', '', 1)].map((l, i) => (i === 2 ? { ...l, n: 'About 24.5 m.' } : l)))
]);
