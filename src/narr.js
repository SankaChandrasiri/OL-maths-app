/* Extra step explanations for worked examples whose lines were built without one.
   NARR[id][example][line] = text. applyNarr() fills only lines that have no explanation yet. */

function applyNarr(EXo, N) {
  Object.keys(N).forEach(id => {
    const f = EXo[id];
    if (!f) return;
    EXo[id] = () => {
      const ex = f();
      Object.entries(N[id]).forEach(([k, m]) => {
        const e = ex[+k];
        if (!e || e.v.viz !== 'steps') return;
        Object.entries(m).forEach(([j, n]) => { const l = e.v.p.lines[+j]; if (l && !l.n) l.n = n; });
      });
      return ex;
    };
  });
}

const NARR10 = {
  'u7-2': { 1: { 1: BI('Multiply a and c: 3 × 2 = 6. Two numbers with product 6 and sum 7: 1 and 6.', 'a සහ c ගුණ කරන්න: 3 × 2 = 6. ගුණිතය 6 ද එකතුව 7 ද වන සංඛ්‍යා: 1 සහ 6.'), 3: BI('Group in pairs and take out the common factor of each pair.', 'යුගල වශයෙන් කාණ්ඩ කර එක් එක් යුගලයේ පොදු සාධකය පිටතට ගන්න.') } },
  'u10-1': { 4: { 1: BI('50 people plus 10 more.', 'පුද්ගලයන් 50 ට තවත් 10 ක්.') } },
  'u17-1': { 4: { 1: BI('Three pairs of equal sides, so the triangles are congruent (SSS).', 'සමාන පාද යුගල තුනක් ඇති බැවින් ත්‍රිකෝණ අංගසම වේ (පා.පා.පා.).') } },
  'u17-2': { 4: { 1: BI('A quadrilateral whose diagonals bisect each other is a parallelogram.', 'විකර්ණ එකිනෙක සමච්ඡේදනය කරන චතුරස්‍රය සමාන්තරාස්‍රයකි.') } },
  'u18-1': { 4: { 2: BI('6² = 36 is too big, so stop at 5.', '6² = 36 ඉතා විශාල බැවින් 5 න් නවතින්න.') } },
  'u19-1': { 1: { 1: BI('2 × 2 × 2 × 2 = 16.', '2 × 2 × 2 × 2 = 16.') } },
  'u20-2': {
    0: { 1: BI('The 4th digit is 6: read the mean difference in column 6.', '4 වන ඉලක්කම 6 කි: මධ්‍යන්‍ය අන්තර 6 තීරුවේ අගය කියවන්න.'), 2: BI('Add the mean difference to the table value.', 'මධ්‍යන්‍ය අන්තරය වගු අගයට එකතු කරන්න.') },
    2: { 1: BI('The 4th digit is 5: read the mean difference in column 5.', '4 වන ඉලක්කම 5 කි: මධ්‍යන්‍ය අන්තර 5 තීරුවේ අගය කියවන්න.'), 2: BI('Add the mean difference to the table value.', 'මධ්‍යන්‍ය අන්තරය වගු අගයට එකතු කරන්න.') }
  },
  'u20-3': { 2: { 1: BI('The power of 10 is the characteristic.', '10 හි බලය පූර්ණාංශයයි.'), 2: BI('The mantissa comes from the table, for 4.08.', 'දශමාංශය වගුවෙන්, 4.08 සඳහා ලැබේ.') } },
  'u20-4': {
    0: { 1: BI('The characteristic 0 means multiply by 10⁰ = 1.', 'පූර්ණාංශය 0 යනු 10⁰ = 1 න් ගුණ කිරීමයි.') },
    2: { 1: BI('The characteristic 2 means multiply by 10².', 'පූර්ණාංශය 2 යනු 10² න් ගුණ කිරීමයි.') },
    3: { 1: BI('The characteristic 3 means multiply by 10³.', 'පූර්ණාංශය 3 යනු 10³ න් ගුණ කිරීමයි.') }
  },
  'u21-1': { 3: { 1: BI('The run is the change in x.', 'x හි වෙනස තිරස් වෙනසයි.') } },
  'u21-3': {
    2: { 1: BI('Substitute the point (1, 5) and m = 2 into y = mx + c.', '(1, 5) ලක්ෂ්‍යය සහ m = 2, y = mx + c ට ආදේශ කරන්න.') },
    3: { 1: BI('Substitute the point (2, 1) and m = −2 into y = mx + c.', '(2, 1) ලක්ෂ්‍යය සහ m = −2, y = mx + c ට ආදේශ කරන්න.') }
  },
  'u21-4': { 4: { 1: BI('At x = 0 the curve is at the origin, its highest point.', 'x = 0 හිදී වක්‍රය මූල ලක්ෂ්‍යයේ ඇත; එය එහි ඉහළම ලක්ෂ්‍යයයි.') } },
  'u21-6': { 2: { 1: BI('Add 9 to both sides.', 'දෙපැත්තටම 9 එකතු කරන්න.') }, 4: { 1: BI('Add x² to both sides and swap them.', 'දෙපැත්තටම x² එකතු කර පැති මාරු කරන්න.') } },
  'u21-7': { 2: { 1: BI('Divide both sides by 2.', 'දෙපැත්තම 2 න් බෙදන්න.') }, 4: { 1: BI('Take the square root, positive and negative.', 'ධන සහ සෘණ වර්ගමූලය ගන්න.') } },
  'u21-8': { 4: { 1: BI('From +3 to −5 is a change of −8: move down 8 units.', '+3 සිට −5 දක්වා වෙනස −8 කි: ඒකක 8 ක් පහළට ගෙන යන්න.') } },
  'u22-1': { 1: { 1: BI('Substitute the distance and the time.', 'දුර සහ කාලය ආදේශ කරන්න.') }, 2: { 1: BI('2½ hours = 2.5 hours.', 'පැය 2½ = පැය 2.5.') } },
  'u22-2': { 3: { 1: BI('The run is the change in time.', 'තිරස් වෙනස කාලයේ වෙනසයි.') } },
  'u22-3': { 3: { 1: BI('Time = volume ÷ rate.', 'කාලය = පරිමාව ÷ ශීඝ්‍රතාව.') }, 4: { 1: BI('Time = volume ÷ combined rate.', 'කාලය = පරිමාව ÷ ඒකාබද්ධ ශීඝ්‍රතාව.') } },
  'u24-1': { 2: { 1: BI('Use Tₙ = a + (n − 1)d with n = 15.', 'n = 15 සමඟ Tₙ = a + (n − 1)d භාවිත කරන්න.') } },
  'u24-2': { 2: { 1: BI('There are 50 terms, the first is 1 and the last is 50.', 'පද 50 ක් ඇත; පළමුවැන්න 1 ද අවසානය 50 ද වේ.') }, 3: { 1: BI('Use Sₙ = n/2 × (2a + (n − 1)d).', 'Sₙ = n/2 × (2a + (n − 1)d) භාවිත කරන්න.') } },
  'u25-2': { 1: { 1: BI('Check the second condition, y ≤ 1.', 'දෙවන කොන්දේසිය y ≤ 1 පරීක්ෂා කරන්න.') } },
  'u26-1': { 4: { 1: BI('The class goes half a width each side of the mid-value.', 'පන්තිය මධ්‍ය අගයේ දෙපැත්තට තරමෙන් අඩක් බැගින් විහිදේ.') } },
  'u27-1': { 3: { 1: BI('Subtract x and 1 from both sides, then divide by 2.', 'දෙපැත්තෙන්ම x සහ 1 අඩු කර 2 න් බෙදන්න.') } },
  'u27-2': { 1: { 1: BI('OM is a side of both triangles.', 'OM ත්‍රිකෝණ දෙකේම පාදයකි.'), 2: BI('OM is perpendicular to AB.', 'OM, AB ට ලම්බ වේ.') }, 2: { 1: BI('So OA and OB are both radii of the circle.', 'එබැවින් OA සහ OB දෙකම වෘත්තයේ අරයන් ය.') } },
  'u27-3': { 2: { 1: BI('The two perpendicular bisectors meet at the centre.', 'ලම්බ සමච්ඡේදක දෙක කේන්ද්‍රයේදී හමු වේ.') }, 3: { 1: BI('Pythagoras in △OMA: AM² = OA² − OM².', '△OMA හි පයිතගරස් ප්‍රමේයය: AM² = OA² − OM².') } },
  'u27-4': { 2: { 1: BI('144 + 25 = 169, so r = 13 cm.', '144 + 25 = 169, එබැවින් r = 13 cm.') }, 3: { 1: BI('So d = √64 = 8 cm.', 'එබැවින් d = √64 = 8 cm.') } },
  'u28-3': {
    3: { 1: BI('Construct the given angle at P.', 'දී ඇති කෝණය P හිදී නිර්මාණය කරන්න.'), 2: BI('Measure the second side along the new arm and join QR.', 'නව බාහුව දිගේ දෙවන පාදය මැන QR යා කරන්න.') },
    4: { 1: BI('The right angle is between the base and the other short side.', 'ඍජුකෝණය ආධාරකය සහ අනෙක් කෙටි පාදය අතර ඇත.'), 2: BI('The hypotenuse is the arc of radius 10 cm from A.', 'කර්ණය A සිට අරය 10 cm වූ චාපයයි.') }
  },
  'u28-4': {
    2: { 1: BI('Equal corresponding angles mean the lines are parallel.', 'සමාන අනුරූප කෝණ යනු රේඛා සමාන්තර බවයි.') },
    4: { 1: BI('Opposite sides of a parallelogram are parallel.', 'සමාන්තරාස්‍රයක සම්මුඛ පාද සමාන්තර ය.'), 2: BI('The two parallels meet at C, the fourth vertex.', 'සමාන්තර දෙක හතරවන ශීර්ෂය වන C හිදී හමු වේ.') }
  },
  'u29-1': {
    2: { 1: BI('Two circular ends: 2 × 22/7 × 14².', 'වෘත්තාකාර කෙළවර දෙක: 2 × 22/7 × 14².') },
    3: { 1: BI('An open tank has one circular base.', 'විවෘත ටැංකියකට ඇත්තේ එක් වෘත්තාකාර පාදමකි.') },
    4: { 1: BI('2 × 22/7 × 7 = 44.', '2 × 22/7 × 7 = 44.') }
  },
  'u29-2': {
    2: { 1: BI('The three rectangular faces.', 'ඍජුකෝණාස්‍රාකාර මුහුණත් තුන.') },
    3: { 1: BI('Two triangular ends: 2 × ½ × base × height.', 'ත්‍රිකෝණාකාර කෙළවර දෙක: 2 × ½ × ආධාරකය × උස.') },
    4: { 1: BI('The two triangular ends.', 'ත්‍රිකෝණාකාර කෙළවර දෙක.') }
  },
  'u29-3': { 3: { 1: BI('πr² = 22/7 × 49 = 154.', 'πr² = 22/7 × 49 = 154.') } },
  'u29-4': { 4: { 1: BI('Volume = cross-section area × length.', 'පරිමාව = හරස්කඩ වර්ගඵලය × දිග.') } },
  'u30-3': { 3: { 1: BI('(6, 6) is in both the row and the column, so count it once.', '(6, 6) පේළියේ සහ තීරුවේ දෙකෙහිම ඇති බැවින් එය එක් වරක් ගණන් කරන්න.') } },
  'u30-4': { 4: { 1: BI('P(A ∪ B) = P(A) + P(B) − P(A ∩ B).', 'P(A ∪ B) = P(A) + P(B) − P(A ∩ B).') } },
  'u30-5': { 3: { 1: BI('Blue then red is the other way to get different colours.', 'නිල් ඉන්පසු රතු යනු වෙනස් පාට ලැබෙන අනෙක් ආකාරයයි.') }, 4: { 1: BI('"At least one" is everything except "fail both".', '"අවම වශයෙන් එකක්" යනු "දෙකම අසමත්" හැර අනෙක් සියල්ලයි.') } },
  'u31-1': { 4: { 1: BI('The angle at the circumference is half the angle at the centre.', 'පරිධියේ කෝණය කේන්ද්‍රයේ කෝණයෙන් අඩකි.') } },
  'u31-2': { 3: { 1: BI('The base angles of the isosceles triangle share what is left of 180°.', 'සමද්විපාද ත්‍රිකෝණයේ ආධාරක කෝණ 180° න් ඉතිරිය බෙදා ගනී.') }, 4: { 1: BI('Both are radii, so △OAC is isosceles.', 'දෙකම අරයන් බැවින් △OAC සමද්විපාද ය.') } },
  'u31-3': { 4: { 1: BI('Collect x on one side and divide by 2.', 'x එක් පැත්තකට ගෙන 2 න් බෙදන්න.') } },
  'u31-4': { 4: { 1: BI('The radius is half the diameter.', 'අරය විෂ්කම්භයෙන් අඩකි.') } },
  'u32-1': { 4: { 1: BI('Area = length × width in real metres.', 'වර්ගඵලය = සැබෑ මීටරවලින් දිග × පළල.') } },
  'u32-2': { 4: { 1: BI('So the rise above eye level is 20 m.', 'එබැවින් ඇසේ මට්ටමට ඉහළින් උස 20 m.') } }
};
applyNarr(EX, NARR10);

/* Diagrams drawn beside the working of step-by-step examples (FIGS[id][example] = figure spec). */
function applyFigs(EXo, F) {
  Object.keys(F).forEach(id => {
    const f = EXo[id];
    if (!f) return;
    EXo[id] = () => {
      const ex = f();
      Object.entries(F[id]).forEach(([k, spec]) => { const e = ex[+k]; if (e && e.v.viz === 'steps' && !e.v.p.fig) e.v.p.fig = typeof spec === 'function' ? spec() : spec; });
      return ex;
    };
  });
}
const PQ_ = (tri2, extra) => DG.F({ A: [70, 300], B: [250, 300], C: [110, 110], P: [380, 300], Q: [560, 300], R: [420, 110] }, [['poly', 'ABC'], ['poly', 'PQR', { fill: C.blueL }], ...(extra || []), ['lab', 'ABCPQR']], [320, 230]);
const PARA_ = (extra, diag) => DG.F({ A: [110, 320], B: [420, 320], C: [530, 100], D: [220, 100], O: [320, 210] }, [['poly', 'ABCD'], ...(diag ? [['seg', 'AC', { stroke: C.coral }], ['seg', 'BD', { stroke: C.blue }]] : []), ...(extra || []), ['lab', 'ABCD'], ...(diag ? [['lab', 'O', 'O', { at: [0, -24] }]] : [])], [320, 210]);
const FIG10 = {
  'u1-1': { 3: DG.sector({ r: '21 cm', th: 90, angL: 'θ', arc: '33 cm' }), 4: DG.sector({ r: '28 cm', th: 36, arc: '?' }) },
  'u1-2': { 3: DG.sector({ r: '14 cm', th: 180 }), 4: DG.sector({ r: '14 cm', th: 90, angL: 'θ' }) },
  'u1-3': { 2: DG.sector({ r: '14 cm', th: 90 }) },
  'u5-1': {
    2: DG.F({ A: [120, 90], B: [520, 310], C: [120, 310], D: [520, 90], O: [320, 200] }, [['seg', 'AB'], ['seg', 'CD'], ['seg', 'AC'], ['seg', 'BD'], ['tick', 'AO', 1], ['tick', 'OB', 1], ['tick', 'CO', 2], ['tick', 'OD', 2], ['ang', 'AOC', '', { r: 26 }], ['ang', 'BOD', '', { r: 26 }], ['lab', 'ABCDO']], [320, 200]),
    3: DG.F({ A: [180, 340], B: [460, 340], C: [460, 60], D: [180, 60] }, [['poly', 'ABCD', { fill: '#F3F6FB' }], ['seg', 'BD', { stroke: C.coral, sw: 3 }], ['rt', 'DAB'], ['rt', 'BCD'], ['lab', 'ABCD']], [320, 200]),
    4: DG.F({ P: [320, 50], Q: [120, 330], R: [520, 330], S: [320, 330] }, [['poly', 'PQR'], ['seg', 'PS', { stroke: C.coral }], ['ang', 'QPS', '', { r: 40 }], ['ang', 'SPR', '', { r: 48, fill: C.blueL, stroke: C.blue }], ['tick', 'PQ', 1], ['tick', 'PR', 1], ['lab', 'PQRS']], [320, 230])
  },
  'u5-2': {
    3: DG.F({ A: [120, 80], B: [500, 80], O: [320, 200], D: [520, 320], C: [140, 320] }, [['seg', 'AB'], ['seg', 'CD'], ['seg', 'AD'], ['seg', 'BC'], ['par', 'AB'], ['par', 'CD'], ['tick', 'AO', 1], ['tick', 'OD', 1], ['lab', 'ABCDO']], [320, 200]),
    4: DG.perp({ ax: 320, sides: {} })
  },
  'u5-3': {
    2: DG.F({ A: [320, 50], B: [180, 170], C: [320, 360], D: [460, 170] }, [['poly', 'ABCD'], ['seg', 'AC', { stroke: C.coral }], ['tick', 'AB', 1], ['tick', 'AD', 1], ['tick', 'BC', 2], ['tick', 'DC', 2], ['lab', 'ABCD']], [320, 200]),
    3: PARA_([['seg', 'AC', { stroke: C.coral }]]),
    4: DG.F({ A: [140, 300], B: [500, 300], M: [320, 300], P: [320, 80] }, [['seg', 'AB'], ['seg', 'PA'], ['seg', 'PB'], ['seg', 'PM', { stroke: C.coral }], ['tick', 'PA', 2], ['tick', 'PB', 2], ['tick', 'AM', 1], ['tick', 'MB', 1], ['lab', 'ABMP']], [320, 220])
  },
  'u5-4': {
    2: DG.tri({ right: 'B', sides: { AB: '5 cm', CA: '13 cm', BC: '?' } }),
    3: DG.perp({ ax: 320, sides: {} }),
    4: DG.F({ O: [80, 200], X: [600, 60], Y: [600, 340], P: [420, 200], A: [440, 110], B: [440, 290] }, [['seg', 'OX'], ['seg', 'OY'], ['seg', 'OP', { stroke: C.coral, dash: '6 5' }], ['seg', 'PA', { stroke: C.blue }], ['seg', 'PB', { stroke: C.blue }], ['rt', 'OAP'], ['rt', 'OBP'], ['lab', 'OXYPAB']], [380, 200])
  },
  'u6-1': { 3: DG.sector({ r: '14 cm', th: 45, angL: 'θ' }), 4: DG.sector({ r: '14 cm', th: 90, arc: '22 cm' }) },
  'u6-2': {
    2: DG.F({ A: [180, 340], B: [440, 340], C: [440, 80], D: [180, 80] }, [['poly', 'ABCD', { fill: C.greenL }], ['raw', S.sector(180, 340, 260, 0, 90, { fill: '#fff' })], ['arc', 'A', 260, 0, 90, { stroke: C.coral }], ['side', 'AB', '14 cm']], [310, 210]),
    3: DG.F({ O: [320, 200], P: [480, 200], Q: [320, 110] }, [['circ', 'O', 160, { fill: C.blueL }], ['circ', 'O', 90, { fill: '#fff' }], ['seg', 'OP', { stroke: C.coral }], ['seg', 'OQ', { stroke: C.blue }], ['side', 'OP', '14 cm', { in: true, d: 14 }], ['side', 'OQ', '7 cm', { d: 30 }], ['dot', 'O']], [320, 200]),
    4: DG.F({ A: [100, 320], B: [540, 320], C: [540, 100], D: [100, 100] }, [['poly', 'ABCD', { fill: C.greenL }], ['raw', S.path('M100,100 A110,110 0 0 1 100,320', { fill: '#fff', stroke: C.coral, sw: 2.6 }) + S.path('M540,100 A110,110 0 0 0 540,320', { fill: '#fff', stroke: C.coral, sw: 2.6 })], ['side', 'AB', '28 cm'], ['side', 'BC', '14 cm', { d: 30 }]], [320, 210])
  },
  'u8-1': {
    1: DG.tri({ angles: { C: '70°' }, extra: [['seg', [[520, 330], [620, 330]]], ['txt', 565, 305, '?', { fill: C.blue }]] }),
    2: DG.tri({ angles: { A: '50°', B: '60°' }, extra: [['seg', [[520, 330], [620, 330]]], ['txt', 565, 305, '?', { fill: C.blue }]] })
  },
  'u8-2': {
    1: DG.tri({ angles: { A: '45°', B: '65°' }, extra: [['seg', [[520, 330], [620, 330]]], ['txt', 565, 305, '?', { fill: C.blue }]] }),
    2: DG.tri({ angles: { A: '55°', B: '?' }, extra: [['seg', [[520, 330], [620, 330]]], ['txt', 565, 305, '130°', { fill: C.blue }]] }),
    4: DG.tri({ angles: { A: '2x', B: 'x' }, extra: [['seg', [[520, 330], [620, 330]]], ['txt', 612, 352, 'D', { size: 22 }], ['txt', 565, 305, '120°', { fill: C.blue }]] })
  },
  'u8-3': { 1: DG.tri({ angles: { A: '60°', B: '80°', C: '?' } }), 2: DG.tri({ right: 'B', angles: { A: '35°', C: '?' } }), 4: DG.tri({ angles: { A: 'x', B: '2x − 10', C: 'x + 30' } }) },
  'u8-4': {
    1: DG.F({ A: [300, 90], B: [120, 330], C: [520, 330], X: [80, 90], Y: [560, 90] }, [['seg', 'XY', { stroke: C.teal }], ['poly', 'ABC'], ['ang', 'XAB', '50°', { r: 40 }], ['ang', 'YAC', '60°', { r: 40, fill: C.blueL, stroke: C.blue }], ['ang', 'BAC', '?', { r: 30, fill: C.greenL, stroke: C.green }], ['par', 'XY'], ['par', 'BC'], ['lab', 'ABCXY']], [320, 230]),
    2: DG.F({ A: [300, 90], B: [120, 330], C: [520, 330], X: [80, 90], Y: [560, 90] }, [['seg', 'XY', { stroke: C.teal }], ['poly', 'ABC'], ['ang', 'XAB', '?', { r: 40 }], ['ang', 'ABC', '55°', { r: 40 }], ['par', 'XY'], ['par', 'BC'], ['lab', 'ABCXY']], [320, 230]),
    3: DG.F({ A: [300, 90], B: [120, 330], C: [520, 330], X: [80, 90], Y: [560, 90] }, [['seg', 'XY', { stroke: C.teal }], ['poly', 'ABC'], ['ang', 'XAB', '', { r: 40 }], ['ang', 'ABC', '', { r: 40 }], ['ang', 'YAC', '', { r: 40, fill: C.blueL, stroke: C.blue }], ['ang', 'ACB', '', { r: 40, fill: C.blueL, stroke: C.blue }], ['par', 'XY'], ['par', 'BC'], ['lab', 'ABCXY']], [320, 230])
  },
  'u9-1': {
    1: DG.tri({ shape: 'iso', angles: { A: '40°', B: '?', C: '?' }, extra: [['tick', 'AB', 1], ['tick', 'AC', 1]] }),
    2: DG.tri({ shape: 'iso', angles: { A: '?', B: '65°', C: '65°' }, extra: [['tick', 'AB', 1], ['tick', 'AC', 1]] }),
    3: DG.tri({ shape: 'iso', sides: { BC: '10 cm', AB: 'x', CA: 'x' }, extra: [['tick', 'AB', 1], ['tick', 'AC', 1]] })
  },
  'u9-2': {
    1: DG.tri({ shape: 'iso', angles: { A: '?', B: '72°' }, extra: [['tick', 'AB', 1], ['tick', 'AC', 1]] }),
    2: DG.tri({ shape: 'iso', angles: { A: '?' }, extra: [['tick', 'AB', 1], ['tick', 'AC', 1], ['seg', [[490, 330], [600, 330]]], ['txt', 600, 352, 'D', { size: 22 }], ['txt', 535, 305, '115°', { fill: C.blue }]] }),
    4: DG.F({ A: [320, 60], B: [120, 330], C: [520, 330], D: [260, 330] }, [['poly', 'ABC'], ['seg', 'AD', { stroke: C.coral }], ['tick', 'AB', 1], ['tick', 'AC', 1], ['tick', 'AD', 2], ['tick', 'BD', 2], ['ang', 'DBA', '40°', { r: 40 }], ['ang', 'DAC', '?', { r: 40, fill: C.blueL, stroke: C.blue }], ['lab', 'ABCD']], [320, 230])
  },
  'u9-3': { 1: DG.tri({ shape: 'iso', angles: { B: '50°', C: '50°' }, sides: { AB: '7 cm', CA: '?' } }), 3: DG.tri({ shape: 'iso', angles: { B: '', C: '' }, sides: { AB: '3x + 1', CA: '2x + 6' } }) },
  'u16-1': { 1: PARA_([['ang', 'DAB', '65°']]), 2: PARA_([['side', 'AB', '9 cm'], ['side', 'BC', '6 cm']]), 4: PARA_([['ang', 'DAB', '2k'], ['ang', 'ABC', '3k', { fill: C.blueL, stroke: C.blue }]]) },
  'u16-2': {
    1: PARA_([['tick', 'AO', 1], ['tick', 'OC', 1], ['tick', 'BO', 2], ['tick', 'OD', 2]], true),
    2: PARA_([['tick', 'AO', 1], ['tick', 'OC', 1], ['tick', 'BO', 2], ['tick', 'OD', 2]], true),
    3: PARA_([['tick', 'AO', 1], ['tick', 'OC', 1]], true),
    4: PARA_([['tick', 'AO', 1], ['tick', 'OC', 1], ['tick', 'BO', 2], ['tick', 'OD', 2], ['par', 'AB'], ['par', 'DC']], true)
  },
  'u17-1': { 4: PARA_([['seg', 'AC', { stroke: C.coral }], ['tick', 'AB', 1], ['tick', 'DC', 1], ['tick', 'BC', 2], ['tick', 'DA', 2]]) },
  'u17-2': { 1: PARA_([['tick', 'AO', 1], ['tick', 'OC', 1], ['tick', 'BO', 2], ['tick', 'OD', 2]], true), 3: PARA_([['par', 'AB'], ['par', 'DC'], ['side', 'AB', '3x − 2'], ['side', 'DC', 'x + 6']]) },
  'u27-1': { 2: DG.chord({ half: '?' }), 3: DG.chord({}), 4: DG.F({ O: [320, 200], A: [200, 290], B: [440, 290], C: [200, 110], D: [440, 110], M: [320, 290], N: [320, 110] }, [['circ', 'O', 150], ['seg', 'AB', { stroke: C.blue }], ['seg', 'CD', { stroke: C.blue }], ['seg', 'OM', { stroke: C.coral, dash: '6 5' }], ['seg', 'ON', { stroke: C.coral, dash: '6 5' }], ['side', 'OM', '8', { d: 18 }], ['side', 'ON', '8', { d: 18 }], ['dot', 'O'], ['lab', 'ABCD']], [320, 200]) },
  'u27-2': { 1: DG.chord({}), 4: DG.chord({}) },
  'u27-3': { 1: DG.chord({}), 3: DG.chord({ d: '6', r: '10', half: '?' }), 4: DG.chord({}) },
  'u27-4': { 1: DG.chord({ r: '5 cm', d: '3 cm', half: '?' }), 2: DG.chord({ d: '5 cm', half: '12 cm', r: '?' }), 3: DG.chord({ r: '17 cm', half: '15 cm', d: '?' }) },
  'u29-1': { 1: DG.cyl({ r: '7 cm', h: '5 cm' }), 2: DG.cyl({ r: '14 cm', h: '10 cm' }), 3: DG.cyl({ r: '7 m', h: '3 m' }), 4: DG.cyl({ r: '7 cm', h: 'h' }) },
  'u29-3': { 1: DG.cyl({ r: '7 cm', h: '4 cm' }), 2: DG.cyl({ r: '3.5 cm', h: '8 cm' }), 3: DG.cyl({ r: '7 cm', h: 'h' }) },
  'u31-1': { 1: DG.centre({ atO: '100°', atP: '?' }), 2: DG.centre({ atO: '?', atP: '35°' }), 3: DG.centre({ atO: '3x', atP: 'x + 20' }) },
  'u31-2': { 3: DG.F({ O: [320, 120], A: [140, 320], B: [500, 320] }, [['circ', [320, 120], 270, { stroke: C.muted, dash: '6 6' }], ['poly', 'OAB'], ['tick', 'OA', 1], ['tick', 'OB', 1], ['ang', 'AOB', '120°', { r: 36, fill: C.blueL, stroke: C.blue }], ['ang', 'BAO', '?', { r: 40 }], ['lab', 'OAB']], [320, 250]) },
  'u31-3': { 1: DG.centre({ atP: '42°', q: '?' }) },
  'u31-4': { 1: DG.semi({ a: '40°', b: '?' }), 2: DG.F({ A: [160, 210], B: [480, 210], P: [400, 72], O: [320, 210] }, [['circ', 'O', 160], ['seg', 'AB'], ['poly', 'APB', { fill: C.soft }], ['rt', 'APB'], ['side', 'AB', '10 cm', { in: true }], ['side', 'AP', '6 cm'], ['side', 'PB', '?'], ['lab', 'ABP']], [320, 210]), 3: DG.semi({ a: '2x', b: '3x' }) },
  'u32-2': { 4: DG.elev({ ang: '45°', d: '20 m', h: '?' }) },
  'u32-3': { 4: DG.elev({ ang: '30°', d: '40 m', h: '?' }) }
};
applyFigs(EX, FIG10);
