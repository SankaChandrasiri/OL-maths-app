/* Worked examples for Grade 10 Science, chapters 9–20. All original. Format as in exsci10a.js. */
(function () {
  const S = window.OL.sci;
  const t = (e, s, ta) => [e, s, ta];
  const E = (q, lv, st) => ({ q, lv, st });
  const GIV = t('Given', 'දී ඇත', 'தரப்பட்டது'), RULE = t('Rule', 'නියමය', 'விதி'), SUB = t('Substitute', 'ආදේශය', 'பிரதியீடு'), WORK = t('Work out', 'ගණනය', 'கணிப்பு'),
    ANS = t('Answer', 'පිළිතුර', 'விடை'), THINK = t('Look', 'බලන්න', 'பார்க்க'), LINK = t('Link', 'සම්බන්ධය', 'இணைப்பு'), SO = t('Conclude', 'නිගමනය', 'முடிவு');

  S.more({
  /* ---- 9. Resultant forces ---- */
  's10-9-1': { ex: [
    E(t('Forces of 8 N and 5 N act on a box in the same direction. Find the resultant.', '8 N සහ 5 N බල එකම දිශාවට පෙට්ටියක් මත ක්‍රියා කරයි. සම්ප්‍රයුක්තය සොයන්න.', '8 N, 5 N விசைகள் ஒரே திசையில் பெட்டியில் செயற்படுகின்றன. விளையுளைக் காண்க.'), 'easy', [
      [t('same direction → add', 'එකම දිශාව → එකතු කරන්න', 'ஒரே திசை → கூட்டுக'), '', RULE],
      [t('8 + 5 = 13 N in that direction', '8 + 5 = 13 N එම දිශාවට', '8 + 5 = 13 N அதே திசையில்'), '', ANS]]),
    E(t('A tug-of-war: team A pulls 450 N left, team B pulls 520 N right. Find the resultant.', 'කඹ ඇදීම: A කණ්ඩායම වමට 450 N ද B කණ්ඩායම දකුණට 520 N ද අදී. සම්ප්‍රයුක්තය සොයන්න.', 'கயிறிழுத்தல்: A அணி இடமாக 450 N, B அணி வலமாக 520 N. விளையுள்?'), 'medium', [
      [t('opposite → subtract', 'ප්‍රතිවිරුද්ධ → අඩු කරන්න', 'எதிர் → கழிக்க'), '', RULE],
      ['520 − 450 = 70 N', '', WORK],
      [t('70 N to the right (team B wins)', 'දකුණට 70 N (B කණ්ඩායම ජය ගනී)', 'வலமாக 70 N (B அணி வெல்லும்)'), t('The resultant points the way of the larger force.', 'සම්ප්‍රයුක්තය විශාල බලයේ දිශාවට යොමු වේ.', 'விளையுள் பெரிய விசையின் திசையில்.'), ANS]])]},
  's10-9-2': { ex: [
    E(t('Two parallel forces of 4 N and 6 N act upward on a rod, 1 m apart. Find the resultant and where it acts.', 'සමාන්තර 4 N සහ 6 N බල දෙකක් 1 m පරතරයකින් දණ්ඩක් මත ඉහළට ක්‍රියා කරයි. සම්ප්‍රයුක්තය සහ එය ක්‍රියා කරන තැන සොයන්න.', '4 N, 6 N சமாந்தர விசைகள் 1 m இடைவெளியில் கோலில் மேல்நோக்கிச் செயற்படுகின்றன. விளையுள், செயற்படும் இடம் காண்க.'), 'hard', [
      ['R = 4 + 6 = 10 N', t('Like parallel forces add.', 'සමාන සමාන්තර බල එකතු වේ.', 'ஒத்த சமாந்தர விசைகள் கூடும்.'), WORK],
      ['4 × x = 6 × (1 − x)', t('R acts where the moments of the two forces balance.', 'බල දෙකේ ඝූර්ණ තුලනය වන තැන R ක්‍රියා කරයි.', 'இரு விசைகளின் திருப்புதிறன்கள் சமநிலையாகும் இடத்தில் R.'), RULE],
      ['10x = 6 → x = 0.6 m', t('0.6 m from the 4 N force (nearer the bigger force).', '4 N බලයේ සිට 0.6 m (විශාල බලයට ළඟින්).', '4 N விசையிலிருந்து 0.6 m (பெரிய விசைக்கு அருகே).'), ANS]])]},
  's10-9-3': { ex: [
    E(t('Forces of 3 N east and 4 N north act on a point. Find the size of the resultant.', 'නැගෙනහිරට 3 N සහ උතුරට 4 N බල ලක්ෂ්‍යයක් මත ක්‍රියා කරයි. සම්ප්‍රයුක්තයේ විශාලත්වය සොයන්න.', 'கிழக்கே 3 N, வடக்கே 4 N விசைகள் ஒரு புள்ளியில் செயற்படுகின்றன. விளையுளின் பருமன்?'), 'medium', [
      [t('at right angles → Pythagoras', 'සෘජුකෝණිකව → පයිතගරස්', 'செங்கோணத்தில் → பைதகரஸ்'), t('Draw the parallelogram (here a rectangle) of forces.', 'බල සමාන්තරාස්‍රය (මෙහි සෘජුකෝණාස්‍රයක්) අඳින්න.', 'விசை இணைகரத்தை (இங்கு செவ்வகம்) வரைக.'), RULE],
      ['R² = 3² + 4² = 25', '', WORK],
      [t('R = 5 N, north-east of east', 'R = 5 N, නැගෙනහිරෙන් ඊසාන දෙසට', 'R = 5 N, கிழக்கிலிருந்து வடகிழக்காக'), '', ANS]]),
    E(t('Two 10 N forces act at 120° to each other. Without calculation, is the resultant bigger or smaller than 10 N?', '10 N බල දෙකක් එකිනෙකට 120° කින් ක්‍රියා කරයි. ගණනය නොකර සම්ප්‍රයුක්තය 10 N ට වඩා විශාලද කුඩාද?', 'இரு 10 N விசைகள் 120° இல் செயற்படுகின்றன. கணிக்காமல் விளையுள் 10 N ஐ விடப் பெரிதா சிறிதா?'), 'hard', [
      [t('the wider the angle, the smaller the resultant', 'කෝණය පළල් වන තරමට සම්ප්‍රයුක්තය කුඩා වේ', 'கோணம் அகலமாக, விளையுள் சிறிதாகும்'), '', RULE],
      [t('at 120° it is exactly 10 N', '120° හිදී එය හරියටම 10 N වේ', '120° இல் சரியாக 10 N'), t('The parallelogram is made of two equilateral triangles.', 'සමාන්තරාස්‍රය සමපාද ත්‍රිකෝණ දෙකකින් සෑදී ඇත.', 'இணைகரம் இரு சமபக்க முக்கோணங்களால் ஆனது.'), ANS]])]},

  /* ---- 10. Bonds ---- */
  's10-10-1': { ex: [
    E(t('Show how sodium (2,8,1) and chlorine (2,8,7) form sodium chloride.', 'සෝඩියම් (2,8,1) සහ ක්ලෝරීන් (2,8,7) සෝඩියම් ක්ලෝරයිඩ් සාදන ආකාරය පෙන්වන්න.', 'சோடியம் (2,8,1), குளோரின் (2,8,7) சோடியம் குளோரைட்டை உருவாக்கும் விதத்தைக் காட்டுக.'), 'medium', [
      ['Na → Na⁺ (2,8) + e⁻', t('Sodium loses its one outer electron.', 'සෝඩියම් එහි එක් බාහිර ඉලෙක්ට්‍රෝනය අහිමි කරයි.', 'சோடியம் தன் ஒரு வெளி இலத்திரனை இழக்கும்.'), WORK],
      ['Cl + e⁻ → Cl⁻ (2,8,8)', t('Chlorine gains it to fill its outer shell.', 'ක්ලෝරීන් බාහිර කවචය පිරවීමට එය ලබා ගනී.', 'குளோரின் வெளிக்கூட்டை நிரப்ப அதைப் பெறும்.'), WORK],
      [t('Na⁺ and Cl⁻ attract → ionic bond', 'Na⁺ සහ Cl⁻ ආකර්ෂණය → අයනික බන්ධනය', 'Na⁺, Cl⁻ கவர்ச்சி → அயன் பிணைப்பு'), '', ANS]]),
    E(t('Which forms an ionic compound with oxygen: magnesium or carbon? Why?', 'ඔක්සිජන් සමඟ අයනික සංයෝගයක් සාදන්නේ මැග්නීසියම්ද කාබන්ද? ඇයි?', 'ஒட்சிசனுடன் அயன் சேர்வையை உருவாக்குவது மக்னீசியமா காபனா? ஏன்?'), 'easy', [
      [t('metal + non-metal → ionic', 'ලෝහය + අලෝහය → අයනික', 'உலோகம் + அல்லுலோகம் → அயன்'), '', RULE],
      [t('magnesium (MgO); carbon makes covalent CO₂', 'මැග්නීසියම් (MgO); කාබන් සහසංයුජ CO₂ සාදයි', 'மக்னீசியம் (MgO); காபன் பங்கீட்டு CO₂'), '', ANS]])]},
  's10-10-2': { ex: [
    E(t('How many covalent bonds are in a water molecule, and how many lone pairs on oxygen?', 'ජල අණුවක සහසංයුජ බන්ධන කීයක් ඇත්ද, ඔක්සිජන් මත එකසර යුගල කීයක් ඇත්ද?', 'நீர் மூலக்கூறில் எத்தனை பங்கீட்டுப் பிணைப்புகள், ஒட்சிசனில் எத்தனை தனிச்சோடிகள்?'), 'medium', [
      [t('O has 6 outer electrons, needs 2 more', 'O ට බාහිර ඉලෙක්ට්‍රෝන 6 ක්; තවත් 2 ක් අවශ්‍යයි', 'O இல் 6 வெளி இலத்திரன்; இன்னும் 2 தேவை'), '', THINK],
      [t('shares 1 pair with each H → 2 bonds', 'එක් එක් H සමඟ යුගල 1 බැගින් → බන්ධන 2', 'ஒவ்வொரு H உடனும் 1 சோடி → 2 பிணைப்புகள்'), '', WORK],
      [t('6 − 2 = 4 electrons left = 2 lone pairs', 'ඉතිරි ඉලෙක්ට්‍රෝන 6 − 2 = 4 = එකසර යුගල 2', 'மீதி 6 − 2 = 4 இலத்திரன் = 2 தனிச்சோடிகள்'), '', ANS]]),
    E(t('Why does N₂ have a triple bond?', 'N₂ හි ත්‍රිත්ව බන්ධනයක් ඇත්තේ ඇයි?', 'N₂ இல் மும்மைப் பிணைப்பு ஏன்?'), 'hard', [
      [t('N has 5 outer electrons → needs 3', 'N ට බාහිර ඉලෙක්ට්‍රෝන 5 → 3 ක් අවශ්‍යයි', 'N இல் 5 வெளி இலத்திரன் → 3 தேவை'), '', THINK],
      [t('each N shares 3 → N≡N', 'සෑම N එකක්ම 3 ක් බෙදා ගනී → N≡N', 'ஒவ்வொரு N உம் 3 பகிரும் → N≡N'), '', ANS]])]},
  's10-10-3': { ex: [
    E(t('Why is the O–H bond in water polar?', 'ජලයේ O–H බන්ධනය ධ්‍රැවීය වන්නේ ඇයි?', 'நீரிலுள்ள O–H பிணைப்பு முனைவானது ஏன்?'), 'medium', [
      [t('O is more electronegative than H', 'O, H ට වඩා විද්‍යුත් සෘණතාවයෙන් වැඩිය', 'O, H ஐ விட மின்னெதிர்த்தன்மை கூடியது'), '', THINK],
      [t('shared electrons pulled towards O → O is δ−, H is δ+', 'බෙදා ගත් ඉලෙක්ට්‍රෝන O දෙසට ඇදේ → O δ−, H δ+', 'பகிர்ந்த இலத்திரன்கள் O நோக்கி இழுக்கப்படும் → O δ−, H δ+'), '', ANS]]),
    E(t('Why does water boil at 100 °C while methane (similar size) boils at −162 °C?', 'සමාන ප්‍රමාණයේ මීතේන් −162 °C දී නටන විට ජලය 100 °C දී නටන්නේ ඇයි?', 'ஒத்த அளவுள்ள மெதேன் −162 °C இல் கொதிக்க, நீர் 100 °C இல் கொதிப்பது ஏன்?'), 'hard', [
      [t('water: hydrogen bonds between molecules', 'ජලය: අණු අතර හයිඩ්‍රජන් බන්ධන', 'நீர்: மூலக்கூறுகளுக்கிடையே ஐதரசன் பிணைப்புகள்'), '', THINK],
      [t('methane: only weak forces', 'මීතේන්: දුර්වල බල පමණි', 'மெதேன்: பலவீன விசைகள் மட்டும்'), '', THINK],
      [t('more energy needed to separate water molecules', 'ජල අණු වෙන් කිරීමට වැඩි ශක්තියක් අවශ්‍යයි', 'நீர் மூலக்கூறுகளைப் பிரிக்க அதிக சக்தி தேவை'), '', SO]])]},
  's10-10-4': { ex: [
    E(t('Substance X melts at 801 °C and conducts only when molten or dissolved. Ionic or covalent?', 'X ද්‍රව්‍යය 801 °C දී දිය වන අතර ද්‍රවිත හෝ දිය කළ විට පමණක් සන්නයනය කරයි. අයනිකද සහසංයුජද?', 'X 801 °C இல் உருகும், உருகியபோது அல்லது கரைந்தபோது மட்டும் கடத்தும். அயனா பங்கீடா?'), 'medium', [
      [t('high melting point', 'ඉහළ ද්‍රවාංකය', 'உயர் உருகுநிலை'), t('Strong forces between ions in a lattice.', 'දැලිසක අයන අතර ප්‍රබල බල.', 'சாலகத்தில் அயன்களுக்கிடையே வலிய விசைகள்.'), THINK],
      [t('conducts when ions can move', 'අයන චලනය විය හැකි විට සන්නයනය කරයි', 'அயன்கள் நகரும்போது கடத்தும்'), '', THINK],
      [t('ionic (it is NaCl)', 'අයනික (එය NaCl ය)', 'அயன் (அது NaCl)'), '', ANS]]),
    E(t('Why does sugar dissolve in water but not conduct electricity?', 'සීනි ජලයේ දිය වුවත් විදුලිය සන්නයනය නොකරන්නේ ඇයි?', 'சீனி நீரில் கரைந்தும் மின்னைக் கடத்தாதது ஏன்?'), 'easy', [
      [t('sugar is covalent → molecules, not ions', 'සීනි සහසංයුජයි → අයන නොව අණු', 'சீனி பங்கீட்டுச் சேர்வை → அயன்கள் அல்ல, மூலக்கூறுகள்'), '', ANS]])]},

  /* ---- 11–12. Moments and equilibrium ---- */
  's10-11-1': { ex: [
    E(t('A 20 N force pushes a door 0.8 m from its hinge at right angles. Find the moment.', '20 N බලයක් දොරක් සරනේරුවේ සිට 0.8 m දුරින් සෘජුකෝණිකව තල්ලු කරයි. ඝූර්ණය සොයන්න.', '20 N விசை கீலிலிருந்து 0.8 m இல் செங்குத்தாகக் கதவைத் தள்ளுகிறது. திருப்புதிறன் காண்க.'), 'easy', [
      [t('moment = force × perpendicular distance', 'ඝූර්ණය = බලය × ලම්බ දුර', 'திருப்புதிறன் = விசை × செங்குத்துத் தூரம்'), '', RULE],
      ['= 20 × 0.8 = 16 N m', '', ANS]]),
    E(t('A 600 N child sits 1.5 m from the pivot of a seesaw. Where must a 450 N child sit to balance?', '600 N ළමයෙක් ලීවරයක ආධාරකයේ සිට 1.5 m දුරින් වාඩි වේ. තුලනය කිරීමට 450 N ළමයා වාඩි විය යුත්තේ කොහේද?', '600 N பிள்ளை ஊஞ்சல் பலகையின் ஆதாரத்திலிருந்து 1.5 m இல் இருக்கிறது. சமநிலைக்கு 450 N பிள்ளை எங்கே?'), 'medium', [
      [t('clockwise moment = anticlockwise moment', 'දක්ෂිණාවර්ත ඝූර්ණය = වාමාවර්ත ඝූර්ණය', 'வலஞ்சுழித் திருப்புதிறன் = இடஞ்சுழித் திருப்புதிறன்'), '', RULE],
      ['450 × d = 600 × 1.5', '', SUB],
      ['d = 900 ÷ 450 = 2 m', t('The lighter child sits further out.', 'සැහැල්ලු ළමයා වඩා දුරින් වාඩි වේ.', 'இலகுவான பிள்ளை தூரத்தில் அமரும்.'), ANS]])]},
  's10-11-2': { ex: [
    E(t('Hands apply 15 N each, in opposite directions, to a steering wheel 0.4 m across. Find the moment of the couple.', 'අත් දෙක 0.4 m හරස් සුක්කානමකට ප්‍රතිවිරුද්ධ දිශාවලට 15 N බැගින් යොදයි. යුග්මයේ ඝූර්ණය සොයන්න.', '0.4 m குறுக்குள்ள சுக்கானுக்குக் கைகள் எதிர்த் திசைகளில் 15 N வீதம் பிரயோகிக்கின்றன. இணையின் திருப்புதிறன்?'), 'medium', [
      [t('couple moment = one force × distance between them', 'යුග්ම ඝූර්ණය = එක් බලයක් × ඒවා අතර දුර', 'இணைத் திருப்புதிறன் = ஒரு விசை × இடைத்தூரம்'), '', RULE],
      ['= 15 × 0.4 = 6 N m', '', ANS]]),
    E(t('Why does a couple turn the wheel without moving it sideways?', 'යුග්මයක් සුක්කානම පැත්තට නොගෙන කරකවන්නේ ඇයි?', 'இணை சுக்கானைப் பக்கவாட்டில் நகர்த்தாமல் சுழற்றுவது ஏன்?'), 'easy', [
      [t('the two forces are equal and opposite → resultant 0', 'බල දෙක සමාන හා ප්‍රතිවිරුද්ධයි → සම්ප්‍රයුක්තය 0', 'இரு விசைகளும் சமமும் எதிருமானவை → விளையுள் 0'), '', THINK],
      [t('their moments add → only turning', 'ඒවායේ ඝූර්ණ එකතු වේ → කරකැවීම පමණි', 'அவற்றின் திருப்புதிறன்கள் கூடும் → சுழற்சி மட்டும்'), '', ANS]])]},
  's10-12-1': { ex: [
    E(t('A lamp hangs from a string and does not move. The string pulls up with 12 N. What is the lamp’s weight?', 'ලාම්පුවක් නූලකින් එල්ලී චලනය නොවේ. නූල 12 N කින් ඉහළට අදී. ලාම්පුවේ බර කීයද?', 'ஒரு விளக்கு நூலில் தொங்கி அசையாமல் உள்ளது. நூல் 12 N மேலே இழுக்கிறது. விளக்கின் நிறை?'), 'easy', [
      [t('two forces in equilibrium: equal, opposite, same line', 'සමතුලිතතාවේ බල දෙකක්: සමාන, ප්‍රතිවිරුද්ධ, එකම රේඛාව', 'சமநிலையில் இரு விசைகள்: சமம், எதிர், ஒரே கோடு'), '', RULE],
      [t('weight = 12 N downward', 'බර = පහළට 12 N', 'நிறை = கீழே 12 N'), '', ANS]])]},
  's10-12-2': { ex: [
    E(t('A 2 m plank rests on two supports at its ends. A 300 N box sits 0.5 m from the left end. Find the force at each support (ignore the plank’s weight).', '2 m ලෑල්ලක් එහි කෙළවරවල ආධාරක දෙකක් මත තබා ඇත. 300 N පෙට්ටියක් වම් කෙළවරේ සිට 0.5 m දුරින් ඇත. එක් එක් ආධාරකයේ බලය සොයන්න (ලෑල්ලේ බර නොසලකන්න).', '2 m பலகை முனைகளிலுள்ள இரு தாங்கிகளில் உள்ளது. 300 N பெட்டி இடமுனையிலிருந்து 0.5 m இல். ஒவ்வொரு தாங்கியின் விசை? (பலகை நிறையைப் புறக்கணிக்க)'), 'hard', [
      ['R_R × 2 = 300 × 0.5', t('Take moments about the left support.', 'වම් ආධාරකය වටා ඝූර්ණ ගන්න.', 'இடத் தாங்கியைப் பற்றித் திருப்புதிறன் எடுக்க.'), RULE],
      ['R_R = 75 N', '', WORK],
      ['R_L = 300 − 75 = 225 N', t('Up forces = down forces.', 'ඉහළ බල = පහළ බල.', 'மேல் விசைகள் = கீழ் விசைகள்.'), ANS]])]},
  's10-12-3': { ex: [
    E(t('A picture hangs from two strings. Its weight and the two tensions are in equilibrium. What must be true of the three forces?', 'පින්තූරයක් නූල් දෙකකින් එල්ලේ. එහි බර සහ ආතති දෙක සමතුලිතතාවේ ඇත. බල තුන ගැන සත්‍ය විය යුත්තේ කුමක්ද?', 'ஒரு படம் இரு நூல்களில் தொங்குகிறது. அதன் நிறையும் இரு இழுவைகளும் சமநிலையில். மூன்று விசைகள் பற்றி எது உண்மை?'), 'medium', [
      [t('their lines of action meet at one point', 'ඒවායේ ක්‍රියා රේඛා එක් ලක්ෂ්‍යයක හමු වේ', 'அவற்றின் தாக்கக் கோடுகள் ஒரு புள்ளியில் சந்திக்கும்'), '', RULE],
      [t('drawn head to tail they make a closed triangle', 'හිසට වලිගය ලෙස ඇඳ විට සංවෘත ත්‍රිකෝණයක් සාදයි', 'தலை–வால் வரைந்தால் மூடிய முக்கோணம்'), t('Triangle of forces: the resultant is zero.', 'බල ත්‍රිකෝණය: සම්ප්‍රයුක්තය ශුන්‍යයි.', 'விசை முக்கோணம்: விளையுள் பூச்சியம்.'), ANS]])]},

  /* ---- 13. Classification ---- */
  's10-13-1': { ex: [
    E(t('Use a key: an animal has a backbone, feathers and lays eggs. Which class?', 'යතුරක් භාවිත කරන්න: සතෙකුට කශේරුකාවක්, පිහාටු ඇති අතර බිත්තර දමයි. කුමන වර්ගයද?', 'திறவுகோல்: ஒரு விலங்குக்கு முள்ளந்தண்டு, இறகுகள், முட்டையிடும். எந்த வகுப்பு?'), 'easy', [
      [t('backbone → vertebrate', 'කශේරුකාව → පෘෂ්ඨවංශී', 'முள்ளந்தண்டு → முள்ளந்தண்டுளி'), '', THINK],
      [t('feathers → bird (Aves)', 'පිහාටු → පක්ෂියා (Aves)', 'இறகுகள் → பறவை (Aves)'), t('Only birds have feathers.', 'පිහාටු ඇත්තේ පක්ෂීන්ට පමණි.', 'இறகுகள் பறவைகளுக்கு மட்டும்.'), ANS]]),
    E(t('Why do scientists classify organisms?', 'විද්‍යාඥයන් ජීවීන් වර්ගීකරණය කරන්නේ ඇයි?', 'விஞ்ஞானிகள் அங்கிகளை வகைப்படுத்துவது ஏன்?'), 'easy', [
      [t('to study millions of species in order', 'මිලියන ගණනක් විශේෂ පිළිවෙළකට අධ්‍යයනය කිරීමට', 'மில்லியன் இனங்களை ஒழுங்காகக் கற்க'), '', THINK],
      [t('to show relationships and identify new organisms', 'සම්බන්ධතා පෙන්වීමට සහ නව ජීවීන් හඳුනා ගැනීමට', 'தொடர்புகளைக் காட்டவும் புதிய அங்கிகளை அடையாளம் காணவும்'), '', ANS]])]},
  's10-13-2': { ex: [
    E(t('A single-celled organism has no nucleus and lives in hot springs. Which domain?', 'න්‍යෂ්ටියක් නැති ඒකසෛලික ජීවියෙක් උණු දිය උල්පත්වල ජීවත් වේ. කුමන වසමද?', 'கருவற்ற ஒருகலவுயிரி வெந்நீரூற்றுகளில் வாழ்கிறது. எந்த ஆட்சிப்பகுதி?'), 'medium', [
      [t('no nucleus → prokaryote', 'න්‍යෂ්ටියක් නැත → ප්‍රාග්න්‍යෂ්ටිකයි', 'கரு இல்லை → புரோகரியோற்று'), '', THINK],
      [t('extreme conditions → Archaea', 'අධික තත්ත්ව → Archaea', 'தீவிர நிலைமைகள் → Archaea'), '', ANS]]),
    E(t('Mushrooms were once grouped with plants. Why are they now in kingdom Fungi?', 'හතු වරක් ශාක සමඟ කාණ්ඩ කළා. දැන් ඒවා Fungi රාජධානියේ ඇත්තේ ඇයි?', 'காளான்கள் முன்பு தாவரங்களுடன் இருந்தன. இப்போது Fungi இராச்சியத்தில் ஏன்?'), 'medium', [
      [t('no chlorophyll; cell walls of chitin; feed on dead matter', 'හරිතප්‍රද නැත; කයිටින් සෛල බිත්ති; මළ ද්‍රව්‍ය මත යැපේ', 'பச்சையம் இல்லை; கைற்றின் கலச்சுவர்; இறந்த பொருளில் வாழும்'), '', ANS]])]},
  's10-13-3': { ex: [
    E(t('A plant has spores, true leaves and vascular tissue but no seeds. Which group?', 'ශාකයකට බීජාණු, සත්‍ය පත්‍ර සහ සනාල පටක ඇති නමුත් බීජ නැත. කුමන කාණ්ඩයද?', 'ஒரு தாவரத்துக்கு வித்திகள், உண்மை இலைகள், கலனிழையம் உண்டு, விதை இல்லை. எந்தக் கூட்டம்?'), 'medium', [
      [t('spores + vessels, no seeds → fern (Pteridophyta)', 'බීජාණු + සනාල, බීජ නැත → පර්ණාංග (Pteridophyta)', 'வித்திகள் + கலன்கள், விதை இல்லை → பன்னம் (Pteridophyta)'), '', ANS]]),
    E(t('How can you tell a monocot from a dicot by looking at a leaf?', 'පත්‍රයක් බලා ඒකබීජපත්‍රිකයක් ද්විබීජපත්‍රිකයකින් වෙන් කරන්නේ කෙසේද?', 'இலையைப் பார்த்து ஒருவித்திலையை இருவித்திலையிலிருந்து எப்படி வேறுபடுத்துவீர்?'), 'easy', [
      [t('parallel veins → monocot (grass, paddy)', 'සමාන්තර නාරටි → ඒකබීජපත්‍රික (තණකොළ, වී)', 'சமாந்தர நரம்புகள் → ஒருவித்திலை (புல், நெல்)'), '', THINK],
      [t('net veins → dicot (bean, mango)', 'දැල් නාරටි → ද්විබීජපත්‍රික (බෝංචි, අඹ)', 'வலை நரம்புகள் → இருவித்திலை (அவரை, மா)'), '', ANS]])]},
  's10-13-4': { ex: [
    E(t('A frog: moist skin, lays eggs in water, young (tadpoles) have gills. Which class?', 'ගෙම්බා: තෙත් සම, ජලයේ බිත්තර දමයි, පැටවුන්ට (ඉස්ගෙඩියන්) ජලක්ලෝම ඇත. කුමන වර්ගයද?', 'தவளை: ஈரத் தோல், நீரில் முட்டை, குஞ்சுகளுக்கு (வாற்பேத்தை) பூக்கள். எந்த வகுப்பு?'), 'easy', [
      [t('lives in water and on land → amphibian', 'ජලයේ සහ ගොඩබිම ජීවත් වේ → උභයජීවී', 'நீரிலும் நிலத்திலும் → ஈரூடகவாழி'), '', ANS]]),
    E(t('Is a bat a bird or a mammal? Give two reasons.', 'වවුලා පක්ෂියෙක්ද ක්ෂීරපායියෙක්ද? හේතු දෙකක් දෙන්න.', 'வௌவால் பறவையா பாலூட்டியா? இரு காரணங்கள் தருக.'), 'medium', [
      [t('has fur, no feathers', 'ලොම් ඇත, පිහාටු නැත', 'மயிர் உண்டு, இறகு இல்லை'), '', THINK],
      [t('feeds young on milk', 'පැටවුන්ට කිරි දෙයි', 'குட்டிகளுக்குப் பாலூட்டும்'), '', THINK],
      [t('mammal', 'ක්ෂීරපායියෙකි', 'பாலூட்டி'), '', ANS]])]},
  's10-13-5': { ex: [
    E(t('Write the scientific name of the human correctly.', 'මිනිසාගේ විද්‍යාත්මක නාමය නිවැරදිව ලියන්න.', 'மனிதனின் விஞ்ஞானப் பெயரைச் சரியாக எழுதுக.'), 'easy', [
      [t('Genus with capital, species small, in italics', 'ගණය ලොකු අකුරින්, විශේෂය කුඩා අකුරින්, ඇල අකුරින්', 'சாதி பெரிய எழுத்து, இனம் சிறியது, சாய்வெழுத்து'), '', RULE],
      [t('Homo sapiens', 'Homo sapiens', 'Homo sapiens'), t('Underline each word when handwriting.', 'අතින් ලියන විට සෑම වචනයක්ම යටින් ඉරි අඳින්න.', 'கையால் எழுதும்போது ஒவ்வொரு சொல்லையும் அடிக்கோடிடுக.'), ANS]]),
    E(t('Panthera leo and Panthera tigris: what does the shared first word tell you?', 'Panthera leo සහ Panthera tigris: පොදු පළමු වචනය කියන්නේ කුමක්ද?', 'Panthera leo, Panthera tigris: பொதுவான முதல் சொல் கூறுவது என்ன?'), 'medium', [
      [t('same genus → closely related', 'එකම ගණය → සමීප සම්බන්ධතාව', 'ஒரே சாதி → நெருங்கிய தொடர்பு'), '', ANS]])]},

  /* ---- 14. Reproduction in plants and humans ---- */
  's10-14-1': { ex: [
    E(t('Name the vegetative part used to grow each: potato, ginger, onion.', 'වර්ධක කොටස නම් කරන්න: අර්තාපල්, ඉඟුරු, ලූණු.', 'பதியப் பகுதியைப் பெயரிடுக: உருளைக்கிழங்கு, இஞ்சி, வெங்காயம்.'), 'easy', [
      [t('potato → stem tuber', 'අර්තාපල් → කඳ අල', 'உருளைக்கிழங்கு → தண்டுக் கிழங்கு'), '', LINK],
      [t('ginger → rhizome', 'ඉඟුරු → රයිසෝමය', 'இஞ்சி → வேர்த்தண்டு'), '', LINK],
      [t('onion → bulb', 'ලූණු → බල්බය', 'வெங்காயம் → குமிழ்'), '', ANS]]),
    E(t('Why do farmers grow bananas from suckers rather than seeds?', 'ගොවීන් කෙසෙල් බීජවලින් නොව පැලවලින් වවන්නේ ඇයි?', 'விவசாயிகள் வாழையை விதையிலிருந்தல்லாமல் குட்டிகளிலிருந்து வளர்ப்பது ஏன்?'), 'medium', [
      [t('offspring identical to a good parent', 'දරුවන් හොඳ දෙමාපියාට සර්වසමයි', 'சந்ததி சிறந்த பெற்றோரை ஒத்தது'), '', THINK],
      [t('faster to fruit', 'ඉක්මනින් ඵල දරයි', 'விரைவாகக் காய்க்கும்'), '', ANS]])]},
  's10-14-2': { ex: [
    E(t('Trace a pollen grain from the anther to fertilisation.', 'පරාග කණිකාවක් පරාගකෝෂයේ සිට සංසේචනය දක්වා අනුගමනය කරන්න.', 'மகரந்தமணியைப் மகரந்தக்கூட்டிலிருந்து கருக்கட்டல் வரை பின்பற்றுக.'), 'medium', [
      [t('anther → stigma (pollination)', 'පරාගකෝෂය → කලංකය (පරාගනය)', 'மகரந்தக்கூடு → சூலகமுடி (மகரந்தச்சேர்க்கை)'), '', THINK],
      [t('pollen tube grows down the style', 'පරාග නාලය කීලය දිගේ වැඩේ', 'மகரந்தக்குழாய் சூலகத்தண்டு வழியே வளரும்'), '', LINK],
      [t('male gamete joins the egg in the ovule → seed', 'පුරුෂ ජන්මාණුව ඩිම්බකයේ ඩිම්බය හා එක් වේ → බීජය', 'ஆண் புணரி சூல்வித்திலுள்ள முட்டையுடன் இணையும் → விதை'), '', ANS]]),
    E(t('A flower is large, scented and has nectar. How is it pollinated?', 'මලක් විශාල, සුවඳැති සහ මධු සහිතය. එය පරාගනය වන්නේ කෙසේද?', 'ஒரு பூ பெரியது, மணமுள்ளது, தேனுள்ளது. எவ்வாறு மகரந்தச்சேர்க்கை?'), 'easy', [
      [t('these attract animals → insect-pollinated', 'මේවා සතුන් ආකර්ෂණය කරයි → කෘමි පරාගනය', 'இவை விலங்குகளைக் கவரும் → பூச்சி மகரந்தச்சேர்க்கை'), '', ANS]])]},
  's10-14-3': { ex: [
    E(t('Seeds in a dry, warm, airy tube do not germinate. What is missing?', 'වියළි, උණුසුම්, වාතය සහිත නළයක බීජ ප්‍රරෝහණය නොවේ. අඩු කුමක්ද?', 'உலர்ந்த, வெப்பமான, காற்றுள்ள குழாயில் விதைகள் முளைக்கவில்லை. எது இல்லை?'), 'easy', [
      [t('needs: water, oxygen, suitable temperature', 'අවශ්‍ය: ජලය, ඔක්සිජන්, සුදුසු උෂ්ණත්වය', 'தேவை: நீர், ஒட்சிசன், பொருத்தமான வெப்பநிலை'), '', RULE],
      [t('water is missing', 'ජලය අඩුයි', 'நீர் இல்லை'), '', ANS]]),
    E(t('Why does a bean seedling lose dry mass for the first few days?', 'බෝංචි පැළයක් මුල් දින කිහිපයේ වියළි ස්කන්ධය අහිමි කරන්නේ ඇයි?', 'அவரை நாற்று முதல் சில நாட்களில் உலர் திணிவை இழப்பது ஏன்?'), 'hard', [
      [t('no leaves yet → no photosynthesis', 'තවම පත්‍ර නැත → ප්‍රභාසංස්ලේෂණය නැත', 'இன்னும் இலை இல்லை → ஒளித்தொகுப்பு இல்லை'), '', THINK],
      [t('stored food is used in respiration', 'ගබඩා කළ ආහාර ශ්වසනයේදී භාවිත වේ', 'சேமித்த உணவு சுவாசத்தில் பயன்படும்'), '', ANS]])]},
  's10-14-4': { ex: [
    E(t('Where does fertilisation usually happen in a woman, and where does the embryo implant?', 'කාන්තාවකගේ සංසේචනය සාමාන්‍යයෙන් සිදු වන්නේ කොහේද, කලලය රෝපණය වන්නේ කොහේද?', 'பெண்ணில் கருக்கட்டல் பொதுவாக எங்கே நடக்கும், முளையம் எங்கே பதியும்?'), 'easy', [
      [t('fertilisation → oviduct (fallopian tube)', 'සංසේචනය → ඩිම්බ නාලය', 'கருக்கட்டல் → சூல்வழி'), '', LINK],
      [t('implantation → uterus wall', 'රෝපණය → ගර්භාෂ බිත්තිය', 'பதிதல் → கருப்பைச் சுவர்'), '', ANS]]),
    E(t('A menstrual cycle is 28 days and starts on 1 March. Around which day is ovulation?', 'ඔසප් චක්‍රයක් දින 28 ක් වන අතර මාර්තු 1 වනදා අරඹයි. ඩිම්බ මෝචනය දළ වශයෙන් කුමන දිනයේද?', 'மாதவிடாய்ச் சுற்று 28 நாள், மார்ச் 1 தொடங்குகிறது. சூல்வெளியேற்றம் ஏறத்தாழ எந்த நாள்?'), 'medium', [
      [t('ovulation ≈ day 14', 'ඩිම්බ මෝචනය ≈ 14 වන දින', 'சூல்வெளியேற்றம் ≈ 14ஆம் நாள்'), '', RULE],
      [t('about 14 March', 'මාර්තු 14 පමණ', 'மார்ச் 14 அளவில்'), '', ANS]])]},

  /* ---- 15. Pressure (non-formula sections) ---- */
  's10-15-1': { ex: [
    E(t('A 600 N man stands on 0.04 m² of shoe. Find the pressure on the floor.', '600 N මිනිසෙක් සපත්තුවල 0.04 m² ක් මත සිටී. බිම මත පීඩනය සොයන්න.', '600 N மனிதர் 0.04 m² சப்பாத்தில் நிற்கிறார். நிலத்திலுள்ள அமுக்கம் காண்க.'), 'easy', [
      ['P = F ÷ A', '', RULE],
      ['P = 600 ÷ 0.04', '', SUB],
      ['P = 15 000 Pa', '', ANS]]),
    E(t('Why does a sharp knife cut better than a blunt one?', 'මුවහත් පිහියක් මොට පිහියකට වඩා හොඳින් කපන්නේ ඇයි?', 'கூரான கத்தி மழுங்கியதை விட நன்றாக வெட்டுவது ஏன்?'), 'medium', [
      [t('same force, much smaller area', 'එකම බලය, ඉතා කුඩා ක්ෂේත්‍රඵලය', 'அதே விசை, மிகச் சிறிய பரப்பு'), '', THINK],
      [t('P = F ÷ A → much bigger pressure', 'P = F ÷ A → ඉතා විශාල පීඩනය', 'P = F ÷ A → மிகப் பெரிய அமுக்கம்'), '', ANS]])]},
  's10-15-2': { ex: [
    E(t('Find the water pressure at the bottom of a 5 m deep tank (ρ = 1000 kg m⁻³, g = 10).', 'ගැඹුර 5 m ටැංකියක පතුලේ ජල පීඩනය සොයන්න (ρ = 1000 kg m⁻³, g = 10).', '5 m ஆழமான தொட்டியின் அடியிலுள்ள நீர் அமுக்கம் காண்க (ρ = 1000 kg m⁻³, g = 10).'), 'medium', [
      ['P = hρg', '', RULE],
      ['P = 5 × 1000 × 10', '', SUB],
      ['P = 50 000 Pa', '', ANS]]),
    E(t('Why are dam walls thicker at the bottom?', 'වේලි බිත්ති පතුලේ ඝනකම් වන්නේ ඇයි?', 'அணைச் சுவர்கள் அடியில் தடிப்பானது ஏன்?'), 'easy', [
      [t('pressure increases with depth', 'ගැඹුර සමඟ පීඩනය වැඩි වේ', 'ஆழத்துடன் அமுக்கம் கூடும்'), '', ANS]])]},
  's10-15-3': { ex: [
    E(t('In a hydraulic jack a 50 N force acts on a 0.001 m² piston. The big piston is 0.05 m². What force does it give?', 'ද්‍රවස්ථිති ජැක්කුවක 0.001 m² පිස්ටනයක් මත 50 N බලයක් ක්‍රියා කරයි. විශාල පිස්ටනය 0.05 m². එය දෙන බලය කීයද?', 'நீரியல் உயர்த்தியில் 0.001 m² ஆடுதண்டில் 50 N விசை. பெரிய ஆடுதண்டு 0.05 m². அது தரும் விசை?'), 'medium', [
      ['P = 50 ÷ 0.001 = 50 000 Pa', t('Pressure on the small piston.', 'කුඩා පිස්ටනය මත පීඩනය.', 'சிறிய ஆடுதண்டிலுள்ள அமுக்கம்.'), WORK],
      [t('same pressure everywhere in the liquid (Pascal)', 'ද්‍රවයේ සෑම තැනම එකම පීඩනය (පැස්කල්)', 'திரவத்தில் எங்கும் அதே அமுக்கம் (பஸ்கால்)'), '', RULE],
      ['F = 50 000 × 0.05 = 2500 N', '', ANS]])]},
  's10-15-4': { ex: [
    E(t('Why does a drinking straw work?', 'බීමේ බටයක් ක්‍රියා කරන්නේ ඇයි?', 'உறிஞ்சுகுழாய் ஏன் வேலை செய்கிறது?'), 'easy', [
      [t('sucking lowers the pressure inside the straw', 'උරා බීමෙන් බටය තුළ පීඩනය අඩු වේ', 'உறிஞ்சுதல் குழாயினுள் அமுக்கத்தைக் குறைக்கும்'), '', THINK],
      [t('atmospheric pressure pushes the drink up', 'වායුගෝලීය පීඩනය පානය ඉහළට තල්ලු කරයි', 'வளிமண்டல அமுக்கம் பானத்தை மேலே தள்ளும்'), '', ANS]]),
    E(t('Water boils below 100 °C on Pidurutalagala. Why?', 'පිදුරුතලාගල මත ජලය 100 °C ට අඩුවෙන් නටයි. ඇයි?', 'பீதுருதலாகலையில் நீர் 100 °C இற்குக் கீழ் கொதிக்கும். ஏன்?'), 'medium', [
      [t('higher altitude → lower air pressure', 'වැඩි උන්නතාංශය → අඩු වායු පීඩනය', 'உயரம் கூட → வளியமுக்கம் குறைவு'), '', THINK],
      [t('lower pressure → lower boiling point', 'අඩු පීඩනය → අඩු තාපාංකය', 'குறைந்த அமுக்கம் → குறைந்த கொதிநிலை'), '', ANS]])]},
  's10-15-5': { ex: [
    E(t('An object weighs 10 N in air and 7 N in water. Find the upthrust.', 'වස්තුවක බර වාතයේ 10 N ද ජලයේ 7 N ද වේ. උඩුකුරු තෙරපුම සොයන්න.', 'ஒரு பொருள் வளியில் 10 N, நீரில் 7 N. மேலுதைப்பு காண்க.'), 'easy', [
      ['upthrust = 10 − 7 = 3 N', t('Upthrust is the apparent loss of weight.', 'උඩුකුරු තෙරපුම යනු දෘශ්‍ය බර අඩුවීමයි.', 'மேலுதைப்பு தோற்ற நிறை இழப்பு.'), ANS]]),
    E(t('Why does a steel ship float but a steel nail sinks?', 'වානේ නැවක් පාවෙන නමුත් වානේ ඇණයක් ගිලෙන්නේ ඇයි?', 'உருக்குக் கப்பல் மிதக்க, உருக்கு ஆணி அமிழ்வது ஏன்?'), 'medium', [
      [t('the ship’s hollow shape displaces a lot of water', 'නැවේ කුහර හැඩය ජලය විශාල ප්‍රමාණයක් විස්ථාපනය කරයි', 'கப்பலின் உள்ளீடற்ற வடிவம் அதிக நீரை இடம்பெயர்க்கும்'), '', THINK],
      [t('upthrust = weight of water displaced ≥ ship’s weight', 'උඩුකුරු තෙරපුම = විස්ථාපිත ජලයේ බර ≥ නැවේ බර', 'மேலுதைப்பு = இடம்பெயர்ந்த நீரின் நிறை ≥ கப்பலின் நிறை'), t('Archimedes’ principle.', 'ආකිමිඩීස් මූලධර්මය.', 'ஆக்கிமிடீசின் தத்துவம்.'), ANS]])]},

  /* ---- 16–17. Chemical changes, rate ---- */
  's10-16-1': { ex: [
    E(t('Physical or chemical: melting ice, rusting iron, burning paper, dissolving salt?', 'භෞතිකද රසායනිකද: අයිස් දිය වීම, යකඩ මල බැඳීම, කඩදාසි දැවීම, ලුණු දිය වීම?', 'பௌதிகமா இரசாயனமா: பனி உருகல், இரும்பு துருப்பிடித்தல், தாள் எரிதல், உப்புக் கரைதல்?'), 'easy', [
      [t('new substance formed? → chemical', 'නව ද්‍රව්‍යයක් සෑදුණාද? → රසායනික', 'புதிய பொருள் உருவானதா? → இரசாயன'), '', RULE],
      [t('physical: melting ice, dissolving salt', 'භෞතික: අයිස් දිය වීම, ලුණු දිය වීම', 'பௌதிக: பனி உருகல், உப்புக் கரைதல்'), '', THINK],
      [t('chemical: rusting, burning', 'රසායනික: මල බැඳීම, දැවීම', 'இரசாயன: துருப்பிடித்தல், எரிதல்'), '', ANS]])]},
  's10-16-2': { ex: [
    E(t('Balance: H₂ + O₂ → H₂O', 'තුලනය කරන්න: H₂ + O₂ → H₂O', 'சமப்படுத்துக: H₂ + O₂ → H₂O'), 'easy', [
      [t('O: 2 on left, 1 on right → put 2 before H₂O', 'O: වමේ 2, දකුණේ 1 → H₂O ට පෙර 2', 'O: இடம் 2, வலம் 1 → H₂O முன் 2'), '', WORK],
      [t('H: now 4 on right → put 2 before H₂', 'H: දැන් දකුණේ 4 → H₂ ට පෙර 2', 'H: இப்போது வலம் 4 → H₂ முன் 2'), '', WORK],
      ['2H₂ + O₂ → 2H₂O', t('Check: 4 H and 2 O on each side.', 'පරීක්ෂා කරන්න: දෙපැත්තේම H 4, O 2.', 'சரிபார்க்க: இருபக்கமும் 4 H, 2 O.'), ANS]]),
    E(t('Balance: Mg + HCl → MgCl₂ + H₂', 'තුලනය කරන්න: Mg + HCl → MgCl₂ + H₂', 'சமப்படுத்துக: Mg + HCl → MgCl₂ + H₂'), 'medium', [
      [t('Cl: 2 on right → 2HCl', 'Cl: දකුණේ 2 → 2HCl', 'Cl: வலம் 2 → 2HCl'), '', WORK],
      ['Mg + 2HCl → MgCl₂ + H₂', t('H is now 2 each side too.', 'H ද දැන් දෙපැත්තේම 2 කි.', 'H உம் இருபக்கமும் 2.'), ANS]])]},
  's10-16-3': { ex: [
    E(t('Name the type of reaction: Zn + CuSO₄ → ZnSO₄ + Cu', 'ප්‍රතික්‍රියා වර්ගය නම් කරන්න: Zn + CuSO₄ → ZnSO₄ + Cu', 'தாக்க வகையைப் பெயரிடுக: Zn + CuSO₄ → ZnSO₄ + Cu'), 'medium', [
      [t('one element takes the place of another', 'එක් මූලද්‍රව්‍යයක් අනෙකක ස්ථානය ගනී', 'ஒரு மூலகம் மற்றதன் இடத்தைப் பிடிக்கும்'), '', THINK],
      [t('single displacement', 'තනි විස්ථාපනය', 'தனி இடப்பெயர்ச்சி'), '', ANS]]),
    E(t('CaCO₃ → CaO + CO₂ when heated. Which type?', 'රත් කළ විට CaCO₃ → CaO + CO₂. කුමන වර්ගයද?', 'சூடாக்கும்போது CaCO₃ → CaO + CO₂. எந்த வகை?'), 'easy', [
      [t('one compound → two substances by heat', 'එක් සංයෝගයක් → තාපයෙන් ද්‍රව්‍ය දෙකක්', 'ஒரு சேர்வை → வெப்பத்தால் இரு பொருள்கள்'), '', THINK],
      [t('thermal decomposition', 'තාප වියෝජනය', 'வெப்பப் பிரிகை'), '', ANS]])]},
  's10-16-4': { ex: [
    E(t('Sodium, magnesium and copper are put in water. Describe what you see.', 'සෝඩියම්, මැග්නීසියම් සහ තඹ ජලයට දමයි. ඔබ දකින දේ විස්තර කරන්න.', 'சோடியம், மக்னீசியம், செப்பு நீரில் இடப்படுகின்றன. காண்பதை விவரிக்க.'), 'medium', [
      [t('Na: fizzes fast, melts into a ball', 'Na: වේගයෙන් බුබුළු නගී, බෝලයක් ලෙස දිය වේ', 'Na: வேகமாக நுரைத்து உருண்டையாக உருகும்'), '', THINK],
      [t('Mg: a few bubbles, slowly (faster in hot water)', 'Mg: බුබුළු කිහිපයක්, සෙමින් (උණු ජලයේ වේගවත්)', 'Mg: சில குமிழிகள், மெதுவாக (சூடான நீரில் விரைவு)'), '', THINK],
      [t('Cu: no reaction', 'Cu: ප්‍රතික්‍රියාවක් නැත', 'Cu: தாக்கம் இல்லை'), t('So reactivity: Na > Mg > Cu.', 'එබැවින් ප්‍රතික්‍රියාශීලීතාව: Na > Mg > Cu.', 'எனவே தாக்குதிறன்: Na > Mg > Cu.'), ANS]])]},
  's10-16-5': { ex: [
    E(t('Will iron displace copper from copper sulphate solution? What do you see?', 'යකඩ තඹ සල්ෆේට් ද්‍රාවණයෙන් තඹ විස්ථාපනය කරයිද? ඔබ දකින්නේ කුමක්ද?', 'இரும்பு செப்புச் சல்பேற்றுக் கரைசலிலிருந்து செப்பை இடம்பெயர்க்குமா? என்ன காண்பீர்?'), 'medium', [
      [t('Fe is above Cu in the activity series', 'ක්‍රියාශීලී ශ්‍රේණියේ Fe, Cu ට ඉහළින්', 'தாக்கத்திறன் தொடரில் Fe, Cu இற்கு மேல்'), '', RULE],
      [t('yes: red-brown copper coats the iron; blue colour fades', 'ඔව්: රතු-දුඹුරු තඹ යකඩ මත තැන්පත් වේ; නිල් පැහැය මැකේ', 'ஆம்: செம்பழுப்புச் செப்பு இரும்பில் படியும்; நீல நிறம் மங்கும்'), '', ANS]]),
    E(t('Can copper displace zinc from zinc sulphate?', 'තඹවලට සින්ක් සල්ෆේට්වලින් සින්ක් විස්ථාපනය කළ හැකිද?', 'செப்பு நாகச் சல்பேற்றிலிருந்து நாகத்தை இடம்பெயர்க்குமா?'), 'easy', [
      [t('no: Cu is below Zn', 'නැත: Cu, Zn ට පහළින්', 'இல்லை: Cu, Zn இற்குக் கீழ்'), '', ANS]])]},
  's10-16-6': { ex: [
    E(t('How do you prepare and test oxygen in the lab?', 'රසායනාගාරයේ ඔක්සිජන් පිළියෙළ කර පරීක්ෂා කරන්නේ කෙසේද?', 'ஆய்வுகூடத்தில் ஒட்சிசனைத் தயாரித்துச் சோதிப்பது எப்படி?'), 'medium', [
      [t('H₂O₂ with MnO₂ catalyst', 'MnO₂ උත්ප්‍රේරකය සමඟ H₂O₂', 'MnO₂ ஊக்கியுடன் H₂O₂'), '', RULE],
      [t('collect over water', 'ජලය මත එකතු කරන්න', 'நீரின் மேல் சேகரிக்க'), t('Oxygen does not dissolve much in water.', 'ඔක්සිජන් ජලයේ වැඩිපුර දිය නොවේ.', 'ஒட்சிசன் நீரில் அதிகம் கரையாது.'), THINK],
      [t('test: glowing splint relights', 'පරීක්ෂාව: දිලිසෙන කූර නැවත දැල්වේ', 'சோதனை: தணல் குச்சி மீண்டும் எரியும்'), '', ANS]]),
    E(t('Three gas jars: which test identifies H₂ and which identifies CO₂?', 'වායු භාජන තුනක්: H₂ හඳුනා ගන්නා පරීක්ෂාව සහ CO₂ හඳුනා ගන්නා පරීක්ෂාව කුමක්ද?', 'மூன்று வாயுச் சாடிகள்: H₂, CO₂ ஐ அடையாளம் காணும் சோதனைகள் எவை?'), 'easy', [
      [t('H₂: burning splint → squeaky pop', 'H₂: දැවෙන කූර → "පොප්" ශබ්දය', 'H₂: எரியும் குச்சி → "பொப்" ஒலி'), '', LINK],
      [t('CO₂: lime water turns milky', 'CO₂: හුණු දියර කිරි පැහැ වේ', 'CO₂: சுண்ணாம்பு நீர் பால்நிறமாகும்'), '', ANS]])]},
  's10-17-1': { ex: [
    E(t('Marble chips and acid give 60 cm³ of gas in 30 s. Find the average rate.', 'කිරිගරුඬ කැබලි සහ අම්ලය තත්පර 30 කදී වායු 60 cm³ ක් දෙයි. සාමාන්‍ය ශීඝ්‍රතාව සොයන්න.', 'சலவைக்கல் துண்டுகளும் அமிலமும் 30 s இல் 60 cm³ வாயு தருகின்றன. சராசரி வீதம்?'), 'easy', [
      [t('rate = amount ÷ time', 'ශීඝ්‍රතාව = ප්‍රමාණය ÷ කාලය', 'வீதம் = அளவு ÷ நேரம்'), '', RULE],
      ['= 60 ÷ 30 = 2 cm³ s⁻¹', '', ANS]]),
    E(t('On a gas volume–time graph, why does the curve flatten?', 'වායු පරිමා–කාල ප්‍රස්තාරයක වක්‍රය සමතලා වන්නේ ඇයි?', 'வாயுக் கனவளவு–நேர வரைபில் வளையி தட்டையாவது ஏன்?'), 'medium', [
      [t('reactants are used up', 'ප්‍රතික්‍රියක අවසන් වේ', 'தாக்கிகள் தீர்ந்துவிடும்'), '', THINK],
      [t('rate falls to zero → no more gas', 'ශීඝ්‍රතාව ශුන්‍ය වේ → තවත් වායුවක් නැත', 'வீதம் பூச்சியமாகும் → மேலும் வாயு இல்லை'), '', ANS]])]},
  's10-17-2': { ex: [
    E(t('Give four ways to make marble react faster with acid.', 'කිරිගරුඬ අම්ලය සමඟ වේගයෙන් ප්‍රතික්‍රියා කිරීමට ක්‍රම හතරක් දෙන්න.', 'சலவைக்கல் அமிலத்துடன் விரைவாகத் தாக்க நான்கு வழிகள் தருக.'), 'easy', [
      [t('powder (more surface area)', 'කුඩු කිරීම (වැඩි පෘෂ්ඨ ක්ෂේත්‍රඵලය)', 'தூளாக்கல் (அதிக மேற்பரப்பு)'), '', THINK],
      [t('stronger (more concentrated) acid', 'සාන්ද්‍ර අම්ලය', 'செறிவான அமிலம்'), '', THINK],
      [t('warm the acid; use a catalyst', 'අම්ලය රත් කිරීම; උත්ප්‍රේරකයක්', 'அமிலத்தைச் சூடாக்கல்; ஊக்கி'), '', ANS]]),
    E(t('Why does food keep longer in a refrigerator?', 'ශීතකරණයක ආහාර වැඩි කලක් තබා ගත හැක්කේ ඇයි?', 'குளிரூட்டியில் உணவு நீண்ட காலம் கெடாதது ஏன்?'), 'medium', [
      [t('lower temperature → slower reactions (and slower microbes)', 'අඩු උෂ්ණත්වය → මන්දගාමී ප්‍රතික්‍රියා (සහ ක්ෂුද්‍රජීවීන්)', 'குறைந்த வெப்பநிலை → மெதுவான தாக்கங்கள் (நுண்ணுயிர்களும்)'), '', ANS]])]},
  's10-18-2': { ex: [
    E(t('A 2 kg ball is 5 m above the ground (g = 10). Find its potential energy.', '2 kg බෝලයක් පොළොවේ සිට 5 m ඉහළින් ඇත (g = 10). විභව ශක්තිය සොයන්න.', '2 kg பந்து நிலத்திலிருந்து 5 m உயரத்தில் (g = 10). அழுத்தச் சக்தி காண்க.'), 'easy', [
      ['Ep = mgh = 2 × 10 × 5', '', SUB],
      ['Ep = 100 J', '', ANS]]),
    E(t('The ball is dropped. Ignoring air resistance, what is its speed just before it lands?', 'බෝලය අතහරී. වායු ප්‍රතිරෝධය නොසලකා, බිමට වැටීමට මොහොතකට පෙර වේගය කීයද?', 'பந்து விடப்படுகிறது. வளித்தடையைப் புறக்கணித்து, நிலத்தைத் தொடும் முன் கதி?'), 'hard', [
      [t('all Ep becomes Ek: ½mv² = 100', 'සියලු Ep, Ek බවට: ½mv² = 100', 'எல்லா Ep உம் Ek ஆகும்: ½mv² = 100'), t('Energy is conserved.', 'ශක්තිය සංස්ථිතියි.', 'சக்தி காக்கப்படும்.'), RULE],
      ['½ × 2 × v² = 100 → v² = 100', '', WORK],
      ['v = 10 m s⁻¹', '', ANS]])]},

  /* ---- 19. Current electricity ---- */
  's10-19-1': { ex: [
    E(t('A plastic comb rubbed with hair picks up paper. Why?', 'කෙස්වල අතුල්ලන ලද ප්ලාස්ටික් පනාවක් කඩදාසි අදී. ඇයි?', 'முடியில் தேய்த்த பிளாஸ்ரிக் சீப்பு காகிதத்தை இழுக்கிறது. ஏன்?'), 'easy', [
      [t('rubbing moves electrons → comb is charged', 'අතුල්ලීමෙන් ඉලෙක්ට්‍රෝන චලනය → පනාව ආරෝපිතයි', 'தேய்த்தல் இலத்திரன்களை நகர்த்தும் → சீப்பு ஏற்றமுள்ளது'), '', THINK],
      [t('charged objects attract light neutral ones', 'ආරෝපිත වස්තු සැහැල්ලු උදාසීන වස්තු අදී', 'ஏற்றமுள்ள பொருள்கள் இலகுவான நடுநிலைப் பொருள்களைக் கவரும்'), '', ANS]])]},
  's10-19-2': { ex: [
    E(t('A charge of 30 C flows through a lamp in 1 minute. Find the current.', 'මිනිත්තු 1 කදී ලාම්පුවක් හරහා 30 C ආරෝපණයක් ගලයි. ධාරාව සොයන්න.', '1 நிமிடத்தில் விளக்கினூடாக 30 C ஏற்றம் பாய்கிறது. மின்னோட்டம் காண்க.'), 'easy', [
      ['I = Q ÷ t', '', RULE],
      ['I = 30 ÷ 60', t('1 minute = 60 s.', 'මිනිත්තු 1 = තත්පර 60.', '1 நிமிடம் = 60 s.'), SUB],
      ['I = 0.5 A', '', ANS]]),
    E(t('Where do you connect an ammeter and a voltmeter to measure a lamp?', 'ලාම්පුවක් මැනීමට ඇමීටරය සහ වෝල්ට්මීටරය සම්බන්ධ කරන්නේ කොහේද?', 'விளக்கை அளக்க அம்மீற்றரையும் வோல்ற்மீற்றரையும் எங்கே இணைப்பீர்?'), 'medium', [
      [t('ammeter in series with the lamp', 'ඇමීටරය ලාම්පුව සමඟ ශ්‍රේණිගතව', 'அம்மீற்றர் விளக்குடன் தொடராக'), '', LINK],
      [t('voltmeter in parallel across the lamp', 'වෝල්ට්මීටරය ලාම්පුව හරහා සමාන්තරව', 'வோல்ற்மீற்றர் விளக்குக்குக் குறுக்கே சமாந்தரமாக'), '', ANS]])]},
  's10-19-3': { ex: [
    E(t('A resistor has 6 V across it and 0.5 A through it. Find its resistance.', 'ප්‍රතිරෝධකයක් හරහා 6 V ක් සහ 0.5 A ධාරාවක් ඇත. ප්‍රතිරෝධය සොයන්න.', 'ஒரு தடையிக்குக் குறுக்கே 6 V, அதனூடாக 0.5 A. தடை காண்க.'), 'easy', [
      ['R = V ÷ I', '', RULE],
      ['R = 6 ÷ 0.5 = 12 Ω', '', ANS]]),
    E(t('Plotting V against I for a wire gives a straight line through the origin. What does this show?', 'කම්බියක් සඳහා V එදිරිව I ප්‍රස්තාරය මූල ලක්ෂ්‍යය හරහා සරල රේඛාවකි. එයින් පෙන්වන්නේ කුමක්ද?', 'கம்பிக்கு V – I வரைபு உற்பத்தியினூடான நேர்கோடு. இது காட்டுவது என்ன?'), 'medium', [
      [t('V ∝ I → obeys Ohm’s law', 'V ∝ I → ඕම් නියමයට අවනතයි', 'V ∝ I → ஓமின் விதிக்குக் கீழ்ப்படியும்'), '', THINK],
      [t('gradient = resistance (constant)', 'අනුක්‍රමණය = ප්‍රතිරෝධය (නියතයි)', 'படித்திறன் = தடை (மாறிலி)'), '', ANS]])]},
  's10-19-4': { ex: [
    E(t('Wire A is twice as long as wire B (same material, same thickness). Compare their resistances.', 'A කම්බිය B ට වඩා දෙගුණයක් දිගයි (එකම ද්‍රව්‍යය, එකම ඝනකම). ප්‍රතිරෝධ සසඳන්න.', 'கம்பி A, B ஐ விட இருமடங்கு நீளம் (அதே பொருள், அதே தடிப்பு). தடைகளை ஒப்பிடுக.'), 'easy', [
      [t('R ∝ length', 'R ∝ දිග', 'R ∝ நீளம்'), '', RULE],
      [t('R_A = 2 × R_B', 'R_A = 2 × R_B', 'R_A = 2 × R_B'), '', ANS]]),
    E(t('Why are house wires made of thick copper?', 'නිවාස රැහැන් ඝන තඹවලින් සාදන්නේ ඇයි?', 'வீட்டுக் கம்பிகள் தடித்த செப்பால் ஆக்கப்படுவது ஏன்?'), 'medium', [
      [t('copper: low resistivity', 'තඹ: අඩු ප්‍රතිරෝධකතාව', 'செப்பு: குறைந்த தடைத்திறன்'), '', THINK],
      [t('thick: bigger cross-section → lower resistance → less heating', 'ඝනකම: විශාල හරස්කඩ → අඩු ප්‍රතිරෝධය → අඩු රත් වීම', 'தடிப்பு: பெரிய குறுக்குவெட்டு → குறைந்த தடை → குறைந்த வெப்பம்'), '', ANS]])]},
  's10-19-5': { ex: [
    E(t('A resistor has bands brown, black, red. Find its value.', 'ප්‍රතිරෝධකයක පටි දුඹුරු, කළු, රතු වේ. අගය සොයන්න.', 'தடையியின் பட்டைகள் கபிலம், கறுப்பு, சிவப்பு. பெறுமானம் காண்க.'), 'medium', [
      [t('brown 1, black 0, red × 100', 'දුඹුරු 1, කළු 0, රතු × 100', 'கபிலம் 1, கறுப்பு 0, சிவப்பு × 100'), '', RULE],
      ['10 × 100 = 1000 Ω = 1 kΩ', '', ANS]]),
    E(t('Which component’s resistance falls in bright light?', 'දීප්තිමත් ආලෝකයේදී ප්‍රතිරෝධය අඩු වන උපාංගය කුමක්ද?', 'பிரகாசமான ஒளியில் தடை குறையும் கூறு எது?'), 'easy', [
      [t('LDR (light-dependent resistor)', 'LDR (ආලෝක සංවේදී ප්‍රතිරෝධකය)', 'LDR (ஒளிசார் தடையி)'), t('Used in automatic street lights.', 'ස්වයංක්‍රීය වීදි ලාම්පුවල භාවිත වේ.', 'தானியங்கித் தெருவிளக்குகளில் பயன்படும்.'), ANS]])]},
  's10-19-6': { ex: [
    E(t('Find the total resistance of 4 Ω and 6 Ω in series, then in parallel.', '4 Ω සහ 6 Ω ශ්‍රේණිගතව, පසුව සමාන්තරව සම්බන්ධ කළ විට මුළු ප්‍රතිරෝධය සොයන්න.', '4 Ω, 6 Ω தொடராகவும் பின் சமாந்தரமாகவும் இணைக்கும்போது மொத்தத் தடை?'), 'medium', [
      ['series: R = 4 + 6 = 10 Ω', '', WORK],
      ['parallel: 1/R = 1/4 + 1/6 = 5/12', '', WORK],
      ['R = 12/5 = 2.4 Ω', t('In parallel the total is less than the smallest resistor.', 'සමාන්තරව මුළු එක කුඩාම ප්‍රතිරෝධකයට වඩා අඩුය.', 'சமாந்தரத்தில் மொத்தம் மிகச் சிறிய தடையியை விடக் குறைவு.'), ANS]]),
    E(t('A 12 V battery is connected to 2 Ω and 4 Ω in series. Find the current and the voltage across 4 Ω.', '12 V බැටරියක් 2 Ω සහ 4 Ω ශ්‍රේණිගතව සම්බන්ධ කර ඇත. ධාරාව සහ 4 Ω හරහා වෝල්ටීයතාව සොයන්න.', '12 V மின்கலம் 2 Ω, 4 Ω உடன் தொடராக. மின்னோட்டமும் 4 Ω இற்குக் குறுக்கேயான வோல்ற்றளவும்?'), 'hard', [
      ['R = 2 + 4 = 6 Ω', '', WORK],
      ['I = 12 ÷ 6 = 2 A', '', WORK],
      ['V = 2 × 4 = 8 V', t('The same current flows through both in series.', 'ශ්‍රේණිගතව දෙකෙහිම එකම ධාරාව ගලයි.', 'தொடரில் இரண்டிலும் அதே மின்னோட்டம்.'), ANS]])]},

  /* ---- 20. Heredity ---- */
  's10-20-1': { ex: [
    E(t('Height of students varies smoothly; blood group does not. Name each type of variation.', 'සිසුන්ගේ උස සුමටව වෙනස් වේ; රුධිර ගණය එසේ නොවේ. එක් එක් විචලන වර්ගය නම් කරන්න.', 'மாணவர்களின் உயரம் தொடர்ச்சியாக மாறும்; குருதிக்கூட்டம் அப்படியல்ல. ஒவ்வொரு மாறல் வகையையும் பெயரிடுக.'), 'easy', [
      [t('height → continuous', 'උස → අඛණ්ඩ', 'உயரம் → தொடர்ச்சியான'), '', LINK],
      [t('blood group → discontinuous', 'රුධිර ගණය → අසන්තතික', 'குருதிக்கூட்டம் → தொடர்ச்சியற்ற'), '', ANS]])]},
  's10-20-2': { ex: [
    E(t('Tall (TT) pea × short (tt) pea. What are the F₁ plants?', 'උස (TT) කඩල × මිටි (tt) කඩල. F₁ ශාක මොනවාද?', 'உயரம் (TT) பட்டாணி × குட்டை (tt). F₁ தாவரங்கள் எவை?'), 'easy', [
      [t('gametes: T and t', 'ජන්මාණු: T සහ t', 'புணரிகள்: T, t'), '', WORK],
      [t('all Tt → all tall', 'සියල්ල Tt → සියල්ල උස', 'எல்லாம் Tt → எல்லாம் உயரம்'), t('Tall is dominant.', 'උස ප්‍රමුඛයි.', 'உயரம் ஆட்சியானது.'), ANS]]),
    E(t('Two F₁ plants (Tt × Tt) are crossed. Find the ratio of tall to short.', 'F₁ ශාක දෙකක් (Tt × Tt) මුහුම් කරයි. උස සහ මිටි අනුපාතය සොයන්න.', 'இரு F₁ தாவரங்கள் (Tt × Tt) கலப்பு. உயரம் : குட்டை விகிதம்?'), 'medium', [
      ['TT, Tt, Tt, tt', t('Use a Punnett square.', 'පනට් කොටුවක් භාවිත කරන්න.', 'பனெற் சதுரம் பயன்படுத்துக.'), WORK],
      [t('3 tall : 1 short', 'උස 3 : මිටි 1', '3 உயரம் : 1 குட்டை'), '', ANS]])]},
  's10-20-3': { ex: [
    E(t('Explain the difference between genotype and phenotype using Tt.', 'Tt භාවිතයෙන් ප්‍රවේණි රූපය සහ රූපානුදර්ශය අතර වෙනස පැහැදිලි කරන්න.', 'Tt கொண்டு பிறப்புருவத்துக்கும் தோற்றவமைப்புக்கும் உள்ள வேறுபாட்டை விளக்குக.'), 'medium', [
      [t('genotype = the alleles: Tt', 'ප්‍රවේණි රූපය = ඇලීල: Tt', 'பிறப்புருவம் = எதிருருக்கள்: Tt'), '', THINK],
      [t('phenotype = what you see: tall', 'රූපානුදර්ශය = පෙනෙන දේ: උස', 'தோற்றவமைப்பு = காண்பது: உயரம்'), '', ANS]])]},
  's10-20-4': { ex: [
    E(t('Show why about half of babies are boys.', 'දරුවන්ගෙන් අඩක් පමණ පිරිමි වන්නේ ඇයි දැයි පෙන්වන්න.', 'குழந்தைகளில் ஏறத்தாழ பாதி ஆண்கள் ஏன் எனக் காட்டுக.'), 'medium', [
      [t('mother XX → eggs all X', 'මව XX → සියලු ඩිම්බ X', 'தாய் XX → எல்லா முட்டைகளும் X'), '', THINK],
      [t('father XY → sperm half X, half Y', 'පියා XY → ශුක්‍රාණුවලින් අඩක් X, අඩක් Y', 'தந்தை XY → விந்தில் பாதி X, பாதி Y'), '', THINK],
      [t('XX : XY = 1 : 1', 'XX : XY = 1 : 1', 'XX : XY = 1 : 1'), t('The father’s sperm decides the sex.', 'පියාගේ ශුක්‍රාණුව ලිංගය තීරණය කරයි.', 'தந்தையின் விந்து பாலைத் தீர்மானிக்கும்.'), ANS]])]},
  's10-20-5': { ex: [
    E(t('Both parents are carriers of thalassaemia (Aa). What is the chance a child has the disease?', 'දෙමාපියන් දෙදෙනාම තැලසීමියා වාහකයන් (Aa) වේ. දරුවෙකුට රෝගය ඇති වීමේ සම්භාවිතාව කීයද?', 'இரு பெற்றோரும் தலசீமியா காவிகள் (Aa). குழந்தைக்கு நோய் வரும் நிகழ்தகவு?'), 'hard', [
      ['Aa × Aa → AA, Aa, Aa, aa', '', WORK],
      [t('only aa has the disease', 'aa ට පමණක් රෝගය ඇත', 'aa இற்கு மட்டும் நோய்'), '', THINK],
      [t('1/4 (25%)', '1/4 (25%)', '1/4 (25%)'), t('This is why carrier testing before marriage is advised in Sri Lanka.', 'ශ්‍රී ලංකාවේ විවාහයට පෙර වාහක පරීක්ෂාව නිර්දේශ කරන්නේ මේ නිසාය.', 'இதனால்தான் இலங்கையில் திருமணத்துக்கு முன் காவிப் பரிசோதனை பரிந்துரைக்கப்படுகிறது.'), ANS]])]}
  });
})();
