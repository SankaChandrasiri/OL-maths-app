/* Corrected drawings (checked for EduLab Quest): blood circulation, relative atomic mass, cell labels, carbon compounds.
   Loaded after the lesson data; each replaces or repairs one drawing. */
(function () {
  const S = OL.sci, t = (en, si, ta) => [en, si, ta], sci = new Proxy({}, { get: (o, id) => S.byId[id] });
  /* blood circulation: the source drawing sent the blood from the lungs back to the right side. Correct: right side > lungs > left side > body > right side */
  sci['s11-6-4'].a = { s: 'draw', w: 400, h: 300, p: { items: [
    [0, 'r', 140, 12, 120, 38, 'pk', 12], [0, 't', 200, 31, t('lungs', 'පෙනහළු', 'நுரையீரல்'), 14, 'k', 'middle', true], [0, 'r', 140, 250, 120, 38, 'o', 12], [0, 't', 200, 269, t('body', 'සිරුර', 'உடல்'), 14, 'k', 'middle', true],
    [0, 'r', 122, 92, 74, 52, 'bl', 12], [0, 'r', 204, 92, 74, 52, 'r', 12], [0, 'r', 122, 150, 74, 62, 'bl', 12], [0, 'r', 204, 150, 74, 62, 'r', 12], [0, 'p', 'M204 160 V202 Q204 212 214 212 H268 Q278 212 278 202 V160', 'none', 'r', 6],
    [0, 't', 159, 118, t('RA', 'ද.ක.', 'வ.சோ.'), 14, 'k', 'middle', true], [0, 't', 241, 118, t('LA', 'ව.ක.', 'இ.சோ.'), 14, 'k', 'middle', true], [0, 't', 159, 181, t('RV', 'ද.කෝ.', 'வ.இ.'), 14, 'k', 'middle', true], [0, 't', 241, 181, t('LV', 'ව.කෝ.', 'இ.இ.'), 14, 'k', 'middle', true],
    [1, 'p', 'M122 182 H88 V31 H128', 'none', 'bl', 4], [1, 'a', 118, 31, 136, 31, 'bl', 4], [1, 'p', 'M260 31 H312 V118 H292', 'none', 'r', 4], [1, 'a', 300, 118, 283, 118, 'r', 4], [1, 'd', 'M122 182 H88 V31 H140', 'bl', 3], [1, 'd', 'M260 31 H312 V118 H280', 'r', 3],
    [2, 'p', 'M278 182 H330 V269 H272', 'none', 'r', 4], [2, 'a', 280, 269, 265, 269, 'r', 4], [2, 'p', 'M140 269 H54 V118 H110', 'none', 'bl', 4], [2, 'a', 100, 118, 118, 118, 'bl', 4], [2, 'd', 'M278 182 H330 V269 H262', 'r', 3], [2, 'd', 'M140 269 H54 V118 H120', 'bl', 3]] },
    caps: [t('Four chambers. Right side (blue): blood low in oxygen. Left side (red): blood rich in oxygen.', 'කුටීර හතර. දකුණු පැත්ත (නිල්): ඔක්සිජන් අඩු රුධිරය. වම් පැත්ත (රතු): ඔක්සිජන් බහුල රුධිරය.', 'நான்கு அறைகள். வலது பக்கம் (நீலம்): ஒட்சிசன் குறைந்த குருதி. இடது பக்கம் (சிவப்பு): ஒட்சிசன் நிறைந்த குருதி.'),
      t('The right ventricle pumps blood to the lungs. It returns, rich in oxygen, to the left atrium.', 'දකුණු කෝෂිකාව රුධිරය පෙනහළුවලට පොම්ප කරයි. එය ඔක්සිජන් බහුලව වම් කර්ණිකාවට පැමිණේ.', 'வலது இதயவறை குருதியை நுரையீரலுக்கு அனுப்புகிறது. அது ஒட்சிசன் நிறைந்து இடது சோணையறைக்குத் திரும்புகிறது.'),
      t('The left ventricle has the thickest wall. It pumps blood to the whole body, and the blood returns to the right atrium.', 'වම් කෝෂිකාවේ බිත්තිය ඝනකම ය. එය රුධිරය මුළු සිරුරටම පොම්ප කරයි; රුධිරය දකුණු කර්ණිකාවට ආපසු එයි.', 'இடது இதயவறையின் சுவர் மிகத் தடித்தது. அது குருதியை உடல் முழுவதும் அனுப்புகிறது; குருதி வலது சோணையறைக்குத் திரும்புகிறது.')] };
  /* relative atomic mass: one magnesium atom balances TWO carbon atoms */
  const m = sci['s10-7-1'].a; m.p.items = m.p.items.filter(i => i[2] !== 'M195 150 L200 120 L205 150' && !(i[1] === 't' && Array.isArray(i[4]) === false && i[4] === 'Mg = 24'));
  m.p.items.push([2, 'c', 76, 132, 16, 'k', .8], [2, 't', 76, 132, 'C', 12, 'w', 'middle', true], [2, 't', 290, 100, 'Mg = 24', 12, 'r', 'middle', true], [2, 't', 93, 78, '2 × 12 = 24', 13, 'b', 'middle', true]);
  /* labels that covered each other */
  const cell = sci['s10-6-3'].a.p.items.find(i => i[1] === 'L' && i[2] === 370); cell[5] = 252;
  /* carbon letters were hidden under the bonds: draw bonds, then atoms, then letters */
  const o = { l: 0, c: 1, t: 2 }; sci['s11-14-1'].a.p.items = sci['s11-14-1'].a.p.items.map((x, i) => [x, i]).sort((a, b) => a[0][0] - b[0][0] || (o[a[0][1]] ?? 1) - (o[b[0][1]] ?? 1) || a[1] - b[1]).map(x => x[0]);
})();
