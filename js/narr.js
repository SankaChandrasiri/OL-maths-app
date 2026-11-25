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
  'u7-2': { 1: { 1: BI(__t('Multiply a and c: 3 × 2 = 6. Two numbers with product 6 and sum 7: 1 and 6.', 'Multiply a and c: 3 × 2 = 6. Two numbers with product 6 and sum 7: 1 and 6.', "a ஐயும் c ஐயும் பெருக்குக: 3 × 2 = 6. பெருக்கம் 6, கூட்டுத்தொகை 7 ஆகவுள்ள இரண்டு எண்கள்: 1, 6."), 'a සහ c ගුණ කරන්න: 3 × 2 = 6. ගුණිතය 6 ද එකතුව 7 ද වන සංඛ්‍යා: 1 සහ 6.'), 3: BI(__t('Group in pairs and take out the common factor of each pair.', 'Group in pairs and take out the common factor of each pair.', "சோடிகளாகக் கூட்டமாக்கி ஒவ்வொரு சோடியினதும் பொதுக் காரணியை எடுக்க."), 'යුගල වශයෙන් කාණ්ඩ කර එක් එක් යුගලයේ පොදු සාධකය පිටතට ගන්න.') } },
  'u10-1': { 4: { 1: BI(__t('50 people plus 10 more.', '50 people plus 10 more.', "50 பேருடன் மேலும் 10 பேர்."), 'පුද්ගලයන් 50 ට තවත් 10 ක්.') } },
  'u17-1': { 4: { 1: BI(__t('Three pairs of equal sides, so the triangles are congruent (SSS).', 'Three pairs of equal sides, so the triangles are congruent (SSS).', "சமமான மூன்று சோடிப் பக்கங்கள்; எனவே முக்கோணிகள் ஒருங்கிசையும் (ப.ப.ப.)."), 'සමාන පාද යුගල තුනක් ඇති බැවින් ත්‍රිකෝණ අංගසම වේ (පා.පා.පා.).') } },
  'u17-2': { 4: { 1: BI(__t('A quadrilateral whose diagonals bisect each other is a parallelogram.', 'A quadrilateral whose diagonals bisect each other is a parallelogram.', "மூலைவிட்டங்கள் ஒன்றையொன்று இருசமகூறிடும் நாற்பக்கல் ஓர் இணைகரமாகும்."), 'විකර්ණ එකිනෙක සමච්ඡේදනය කරන චතුරස්‍රය සමාන්තරාස්‍රයකි.') } },
  'u18-1': { 4: { 2: BI(__t('6² = 36 is too big, so stop at 5.', '6² = 36 is too big, so stop at 5.', "6² = 36 மிகப் பெரியது; எனவே 5 இல் நிறுத்துக."), '6² = 36 ඉතා විශාල බැවින් 5 න් නවතින්න.') } },
  'u19-1': { 1: { 1: BI('2 × 2 × 2 × 2 = 16.', '2 × 2 × 2 × 2 = 16.', "2 × 2 × 2 × 2 = 16.") } },
  'u20-2': {
    0: { 1: BI(__t('The 4th digit is 6: read the mean difference in column 6.', 'The 4th digit is 6: read the mean difference in column 6.', "4 ஆவது இலக்கம் 6: நிரல் 6 இல் இடை வித்தியாசத்தை வாசிக்க."), '4 වන ඉලක්කම 6 කි: මධ්‍යන්‍ය අන්තර 6 තීරුවේ අගය කියවන්න.'), 2: BI(__t('Add the mean difference to the table value.', 'Add the mean difference to the table value.', "இடை வித்தியாசத்தை அட்டவணைப் பெறுமானத்துடன் கூட்டுக."), 'මධ්‍යන්‍ය අන්තරය වගු අගයට එකතු කරන්න.') },
    2: { 1: BI(__t('The 4th digit is 5: read the mean difference in column 5.', 'The 4th digit is 5: read the mean difference in column 5.', "4 ஆவது இலக்கம் 5: நிரல் 5 இல் இடை வித்தியாசத்தை வாசிக்க."), '4 වන ඉලක්කම 5 කි: මධ්‍යන්‍ය අන්තර 5 තීරුවේ අගය කියවන්න.'), 2: BI(__t('Add the mean difference to the table value.', 'Add the mean difference to the table value.', "இடை வித்தியாசத்தை அட்டவணைப் பெறுமானத்துடன் கூட்டுக."), 'මධ්‍යන්‍ය අන්තරය වගු අගයට එකතු කරන්න.') }
  },
  'u20-3': { 2: { 1: BI(__t('The power of 10 is the characteristic.', 'The power of 10 is the characteristic.', "10 இன் வலுவே சிறப்பெண்."), '10 හි බලය පූර්ණාංශයයි.'), 2: BI(__t('The mantissa comes from the table, for 4.08.', 'The mantissa comes from the table, for 4.08.', "தசமக்கூறு அட்டவணையிலிருந்து 4.08 இற்குக் கிடைக்கும்."), 'දශමාංශය වගුවෙන්, 4.08 සඳහා ලැබේ.') } },
  'u20-4': {
    0: { 1: BI(__t('The characteristic 0 means multiply by 10⁰ = 1.', 'The characteristic 0 means multiply by 10⁰ = 1.', "சிறப்பெண் 0 என்பது 10⁰ = 1 ஆல் பெருக்குதலாகும்."), 'පූර්ණාංශය 0 යනු 10⁰ = 1 න් ගුණ කිරීමයි.') },
    2: { 1: BI(__t('The characteristic 2 means multiply by 10².', 'The characteristic 2 means multiply by 10².', "சிறப்பெண் 2 என்பது 10² ஆல் பெருக்குதலாகும்."), 'පූර්ණාංශය 2 යනු 10² න් ගුණ කිරීමයි.') },
    3: { 1: BI(__t('The characteristic 3 means multiply by 10³.', 'The characteristic 3 means multiply by 10³.', "சிறப்பெண் 3 என்பது 10³ ஆல் பெருக்குதலாகும்."), 'පූර්ණාංශය 3 යනු 10³ න් ගුණ කිරීමයි.') }
  },
  'u21-1': { 3: { 1: BI(__t('The run is the change in x.', 'The run is the change in x.', "கிடை மாற்றம் என்பது x இலுள்ள மாற்றம்."), 'x හි වෙනස තිරස් වෙනසයි.') } },
  'u21-3': {
    2: { 1: BI(__t('Substitute the point (1, 5) and m = 2 into y = mx + c.', 'Substitute the point (1, 5) and m = 2 into y = mx + c.', "புள்ளி (1, 5) ஐயும் m = 2 ஐயும் y = mx + c இல் பிரதியிடுக."), '(1, 5) ලක්ෂ්‍යය සහ m = 2, y = mx + c ට ආදේශ කරන්න.') },
    3: { 1: BI(__t('Substitute the point (2, 1) and m = −2 into y = mx + c.', 'Substitute the point (2, 1) and m = −2 into y = mx + c.', "புள்ளி (2, 1) ஐயும் m = −2 ஐயும் y = mx + c இல் பிரதியிடுக."), '(2, 1) ලක්ෂ්‍යය සහ m = −2, y = mx + c ට ආදේශ කරන්න.') }
  },
  'u21-4': { 4: { 1: BI(__t('At x = 0 the curve is at the origin, its highest point.', 'At x = 0 the curve is at the origin, its highest point.', "x = 0 இல் வளையி உற்பத்தியில் உள்ளது; அதுவே அதன் உயர்ந்த புள்ளி."), 'x = 0 හිදී වක්‍රය මූල ලක්ෂ්‍යයේ ඇත; එය එහි ඉහළම ලක්ෂ්‍යයයි.') } },
  'u21-6': { 2: { 1: BI(__t('Add 9 to both sides.', 'Add 9 to both sides.', "இரு பக்கங்களுக்கும் 9 ஐக் கூட்டுக."), 'දෙපැත්තටම 9 එකතු කරන්න.') }, 4: { 1: BI(__t('Add x² to both sides and swap them.', 'Add x² to both sides and swap them.', "இரு பக்கங்களுக்கும் x² ஐக் கூட்டிப் பக்கங்களை மாற்றுக."), 'දෙපැත්තටම x² එකතු කර පැති මාරු කරන්න.') } },
  'u21-7': { 2: { 1: BI(__t('Divide both sides by 2.', 'Divide both sides by 2.', "இரு பக்கங்களையும் 2 ஆல் வகுக்க."), 'දෙපැත්තම 2 න් බෙදන්න.') }, 4: { 1: BI(__t('Take the square root, positive and negative.', 'Take the square root, positive and negative.', "நேரும் மறையுமான வர்க்கமூலங்களை எடுக்க."), 'ධන සහ සෘණ වර්ගමූලය ගන්න.') } },
  'u21-8': { 4: { 1: BI(__t('From +3 to −5 is a change of −8: move down 8 units.', 'From +3 to −5 is a change of −8: move down 8 units.', "+3 இலிருந்து −5 வரை மாற்றம் −8: 8 அலகுகள் கீழே நகர்த்துக."), '+3 සිට −5 දක්වා වෙනස −8 කි: ඒකක 8 ක් පහළට ගෙන යන්න.') } },
  'u22-1': { 1: { 1: BI(__t('Substitute the distance and the time.', 'Substitute the distance and the time.', "தூரத்தையும் நேரத்தையும் பிரதியிடுக."), 'දුර සහ කාලය ආදේශ කරන්න.') }, 2: { 1: BI(__t('2½ hours = 2.5 hours.', '2½ hours = 2.5 hours.', "2½ மணித்தியாலம் = 2.5 மணித்தியாலம்."), 'පැය 2½ = පැය 2.5.') } },
  'u22-2': { 3: { 1: BI(__t('The run is the change in time.', 'The run is the change in time.', "கிடை மாற்றம் என்பது நேரத்திலுள்ள மாற்றம்."), 'තිරස් වෙනස කාලයේ වෙනසයි.') } },
  'u22-3': { 3: { 1: BI(__t('Time = volume ÷ rate.', 'Time = volume ÷ rate.', "நேரம் = கனவளவு ÷ வீதம்."), 'කාලය = පරිමාව ÷ ශීඝ්‍රතාව.') }, 4: { 1: BI(__t('Time = volume ÷ combined rate.', 'Time = volume ÷ combined rate.', "நேரம் = கனவளவு ÷ சேர்ந்த வீதம்."), 'කාලය = පරිමාව ÷ ඒකාබද්ධ ශීඝ්‍රතාව.') } },
  'u24-1': { 2: { 1: BI(__t('Use Tₙ = a + (n − 1)d with n = 15.', 'Use Tₙ = a + (n − 1)d with n = 15.', "n = 15 உடன் Tₙ = a + (n − 1)d ஐப் பயன்படுத்துக."), 'n = 15 සමඟ Tₙ = a + (n − 1)d භාවිත කරන්න.') } },
  'u24-2': { 2: { 1: BI(__t('There are 50 terms, the first is 1 and the last is 50.', 'There are 50 terms, the first is 1 and the last is 50.', "50 உறுப்புகள்; முதலாவது 1, இறுதியானது 50."), 'පද 50 ක් ඇත; පළමුවැන්න 1 ද අවසානය 50 ද වේ.') }, 3: { 1: BI(__t('Use Sₙ = n/2 × (2a + (n − 1)d).', 'Use Sₙ = n/2 × (2a + (n − 1)d).', "Sₙ = n/2 × (2a + (n − 1)d) ஐப் பயன்படுத்துக."), 'Sₙ = n/2 × (2a + (n − 1)d) භාවිත කරන්න.') } },
  'u25-2': { 1: { 1: BI(__t('Check the second condition, y ≤ 1.', 'Check the second condition, y ≤ 1.', "இரண்டாவது நிபந்தனை y ≤ 1 ஐச் சரிபார்க்க."), 'දෙවන කොන්දේසිය y ≤ 1 පරීක්ෂා කරන්න.') } },
  'u26-1': { 4: { 1: BI(__t('The class goes half a width each side of the mid-value.', 'The class goes half a width each side of the mid-value.', "வகுப்பு நடுப்பெறுமானத்தின் இரு பக்கங்களிலும் அரை அகலம் செல்லும்."), 'පන්තිය මධ්‍ය අගයේ දෙපැත්තට තරමෙන් අඩක් බැගින් විහිදේ.') } },
  'u27-1': { 3: { 1: BI(__t('Subtract x and 1 from both sides, then divide by 2.', 'Subtract x and 1 from both sides, then divide by 2.', "இரு பக்கங்களிலிருந்தும் x ஐயும் 1 ஐயும் கழித்து, 2 ஆல் வகுக்க."), 'දෙපැත්තෙන්ම x සහ 1 අඩු කර 2 න් බෙදන්න.') } },
  'u27-2': { 1: { 1: BI(__t('OM is a side of both triangles.', 'OM is a side of both triangles.', "OM இரண்டு முக்கோணிகளினதும் பக்கம்."), 'OM ත්‍රිකෝණ දෙකේම පාදයකි.'), 2: BI(__t('OM is perpendicular to AB.', 'OM is perpendicular to AB.', "OM, AB இற்குச் செங்குத்து."), 'OM, AB ට ලම්බ වේ.') }, 2: { 1: BI(__t('So OA and OB are both radii of the circle.', 'So OA and OB are both radii of the circle.', "எனவே OA, OB இரண்டும் வட்டத்தின் ஆரைகள்."), 'එබැවින් OA සහ OB දෙකම වෘත්තයේ අරයන් ය.') } },
  'u27-3': { 2: { 1: BI(__t('The two perpendicular bisectors meet at the centre.', 'The two perpendicular bisectors meet at the centre.', "இரண்டு செங்குத்து இருசமகூறாக்கிகளும் மையத்தில் சந்திக்கின்றன."), 'ලම්බ සමච්ඡේදක දෙක කේන්ද්‍රයේදී හමු වේ.') }, 3: { 1: BI(__t('Pythagoras in △OMA: AM² = OA² − OM².', 'Pythagoras in △OMA: AM² = OA² − OM².', "△OMA இல் பைதகரசு: AM² = OA² − OM²."), '△OMA හි පයිතගරස් ප්‍රමේයය: AM² = OA² − OM².') } },
  'u27-4': { 2: { 1: BI(__t('144 + 25 = 169, so r = 13 cm.', '144 + 25 = 169, so r = 13 cm.', "144 + 25 = 169; எனவே r = 13 cm."), '144 + 25 = 169, එබැවින් r = 13 cm.') }, 3: { 1: BI(__t('So d = √64 = 8 cm.', 'So d = √64 = 8 cm.', "எனவே d = √64 = 8 cm."), 'එබැවින් d = √64 = 8 cm.') } },
  'u28-3': {
    3: { 1: BI(__t('Construct the given angle at P.', 'Construct the given angle at P.', "தரப்பட்ட கோணத்தை P இல் அமைக்க."), 'දී ඇති කෝණය P හිදී නිර්මාණය කරන්න.'), 2: BI(__t('Measure the second side along the new arm and join QR.', 'Measure the second side along the new arm and join QR.', "புதிய புயம் வழியே இரண்டாவது பக்கத்தை அளந்து QR ஐ இணைக்க."), 'නව බාහුව දිගේ දෙවන පාදය මැන QR යා කරන්න.') },
    4: { 1: BI(__t('The right angle is between the base and the other short side.', 'The right angle is between the base and the other short side.', "செங்கோணம் அடிக்கும் மற்றைய சிறிய பக்கத்துக்கும் இடையில் உள்ளது."), 'ඍජුකෝණය ආධාරකය සහ අනෙක් කෙටි පාදය අතර ඇත.'), 2: BI(__t('The hypotenuse is the arc of radius 10 cm from A.', 'The hypotenuse is the arc of radius 10 cm from A.', "செம்பக்கம் A இலிருந்து ஆரை 10 cm ஆகவுள்ள வில்."), 'කර්ණය A සිට අරය 10 cm වූ චාපයයි.') }
  },
  'u28-4': {
    2: { 1: BI(__t('Equal corresponding angles mean the lines are parallel.', 'Equal corresponding angles mean the lines are parallel.', "சமமான ஒத்த கோணங்கள் கோடுகள் சமாந்தரம் என்பதைக் குறிக்கும்."), 'සමාන අනුරූප කෝණ යනු රේඛා සමාන්තර බවයි.') },
    4: { 1: BI(__t('Opposite sides of a parallelogram are parallel.', 'Opposite sides of a parallelogram are parallel.', "இணைகரத்தின் எதிர்ப்பக்கங்கள் சமாந்தரம்."), 'සමාන්තරාස්‍රයක සම්මුඛ පාද සමාන්තර ය.'), 2: BI(__t('The two parallels meet at C, the fourth vertex.', 'The two parallels meet at C, the fourth vertex.', "இரண்டு சமாந்தரக் கோடுகளும் நான்காவது உச்சி C இல் சந்திக்கின்றன."), 'සමාන්තර දෙක හතරවන ශීර්ෂය වන C හිදී හමු වේ.') }
  },
  'u29-1': {
    2: { 1: BI(__t('Two circular ends: 2 × 22/7 × 14².', 'Two circular ends: 2 × 22/7 × 14².', "வட்ட வடிவான இரண்டு முனைகள்: 2 × 22/7 × 14²."), 'වෘත්තාකාර කෙළවර දෙක: 2 × 22/7 × 14².') },
    3: { 1: BI(__t('An open tank has one circular base.', 'An open tank has one circular base.', "திறந்த தாங்கிக்கு ஒரு வட்ட அடி மாத்திரமே உண்டு."), 'විවෘත ටැංකියකට ඇත්තේ එක් වෘත්තාකාර පාදමකි.') },
    4: { 1: BI('2 × 22/7 × 7 = 44.', '2 × 22/7 × 7 = 44.', "2 × 22/7 × 7 = 44.") }
  },
  'u29-2': {
    2: { 1: BI(__t('The three rectangular faces.', 'The three rectangular faces.', "மூன்று செவ்வக முகங்கள்."), 'ඍජුකෝණාස්‍රාකාර මුහුණත් තුන.') },
    3: { 1: BI(__t('Two triangular ends: 2 × ½ × base × height.', 'Two triangular ends: 2 × ½ × base × height.', "இரண்டு முக்கோண முனைகள்: 2 × ½ × அடி × உயரம்."), 'ත්‍රිකෝණාකාර කෙළවර දෙක: 2 × ½ × ආධාරකය × උස.') },
    4: { 1: BI(__t('The two triangular ends.', 'The two triangular ends.', "இரண்டு முக்கோண முனைகள்."), 'ත්‍රිකෝණාකාර කෙළවර දෙක.') }
  },
  'u29-3': { 3: { 1: BI('πr² = 22/7 × 49 = 154.', 'πr² = 22/7 × 49 = 154.', "πr² = 22/7 × 49 = 154.") } },
  'u29-4': { 4: { 1: BI(__t('Volume = cross-section area × length.', 'Volume = cross-section area × length.', "கனவளவு = குறுக்குவெட்டுப் பரப்பளவு × நீளம்."), 'පරිමාව = හරස්කඩ වර්ගඵලය × දිග.') } },
  'u30-3': { 3: { 1: BI(__t('(6, 6) is in both the row and the column, so count it once.', '(6, 6) is in both the row and the column, so count it once.', "(6, 6) நிரையிலும் நிரலிலும் உள்ளது; எனவே அதனை ஒரு முறை எண்ணுக."), '(6, 6) පේළියේ සහ තීරුවේ දෙකෙහිම ඇති බැවින් එය එක් වරක් ගණන් කරන්න.') } },
  'u30-4': { 4: { 1: BI('P(A ∪ B) = P(A) + P(B) − P(A ∩ B).', 'P(A ∪ B) = P(A) + P(B) − P(A ∩ B).', "P(A ∪ B) = P(A) + P(B) − P(A ∩ B).") } },
  'u30-5': { 3: { 1: BI(__t('Blue then red is the other way to get different colours.', 'Blue then red is the other way to get different colours.', "நீலம் பின்னர் சிவப்பு என்பது வெவ்வேறு நிறங்களைப் பெறும் மற்ற வழி."), 'නිල් ඉන්පසු රතු යනු වෙනස් පාට ලැබෙන අනෙක් ආකාරයයි.') }, 4: { 1: BI(__t('"At least one" is everything except "fail both".', '"At least one" is everything except "fail both".', "\"குறைந்தது ஒன்று\" என்பது \"இரண்டிலும் சித்தியின்மை\" தவிர்ந்த அனைத்தும்."), '"අවම වශයෙන් එකක්" යනු "දෙකම අසමත්" හැර අනෙක් සියල්ලයි.') } },
  'u31-1': { 4: { 1: BI(__t('The angle at the circumference is half the angle at the centre.', 'The angle at the circumference is half the angle at the centre.', "பரிதியிலுள்ள கோணம் மையத்திலுள்ள கோணத்தின் அரைவாசி."), 'පරිධියේ කෝණය කේන්ද්‍රයේ කෝණයෙන් අඩකි.') } },
  'u31-2': { 3: { 1: BI(__t('The base angles of the isosceles triangle share what is left of 180°.', 'The base angles of the isosceles triangle share what is left of 180°.', "இருசமபக்க முக்கோணியின் அடிக்கோணங்கள் 180° இல் எஞ்சியதைப் பங்கிடுகின்றன."), 'සමද්විපාද ත්‍රිකෝණයේ ආධාරක කෝණ 180° න් ඉතිරිය බෙදා ගනී.') }, 4: { 1: BI(__t('Both are radii, so △OAC is isosceles.', 'Both are radii, so △OAC is isosceles.', "இரண்டும் ஆரைகள்; எனவே △OAC இருசமபக்கமானது."), 'දෙකම අරයන් බැවින් △OAC සමද්විපාද ය.') } },
  'u31-3': { 4: { 1: BI(__t('Collect x on one side and divide by 2.', 'Collect x on one side and divide by 2.', "x ஐ ஒரு பக்கத்தில் சேர்த்து 2 ஆல் வகுக்க."), 'x එක් පැත්තකට ගෙන 2 න් බෙදන්න.') } },
  'u31-4': { 4: { 1: BI(__t('The radius is half the diameter.', 'The radius is half the diameter.', "ஆரை விட்டத்தின் அரைவாசி."), 'අරය විෂ්කම්භයෙන් අඩකි.') } },
  'u32-1': { 4: { 1: BI(__t('Area = length × width in real metres.', 'Area = length × width in real metres.', "பரப்பளவு = உண்மை மீற்றரில் நீளம் × அகலம்."), 'වර්ගඵලය = සැබෑ මීටරවලින් දිග × පළල.') } },
  'u32-2': { 4: { 1: BI(__t('So the rise above eye level is 20 m.', 'So the rise above eye level is 20 m.', "எனவே கண் மட்டத்துக்கு மேலான உயர்வு 20 m."), 'එබැවින් ඇසේ මට්ටමට ඉහළින් උස 20 m.') } }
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
