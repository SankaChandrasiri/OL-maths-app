/* Worked examples for Grade 10 Science, chapters 1–8. All original.
   Each example: { q, lv, st: [[line, narration, step name]] }; the lesson's Examples tab
   shows them one step at a time (OL.stepper). Formula sections also keep their generated examples. */
(function () {
  const S = window.OL.sci;
  const t = (e, s, ta) => [e, s, ta];
  const E = (q, lv, st) => ({ q, lv, st });
  const GIV = t('Given', 'දී ඇත', 'தரப்பட்டது'), RULE = t('Rule', 'නියමය', 'விதி'), SUB = t('Substitute', 'ආදේශය', 'பிரதியீடு'), WORK = t('Work out', 'ගණනය', 'கணிப்பு'),
    ANS = t('Answer', 'පිළිතුර', 'விடை'), THINK = t('Look', 'බලන්න', 'பார்க்க'), LINK = t('Link', 'සම්බන්ධය', 'இணைப்பு'), SO = t('Conclude', 'නිගමනය', 'முடிவு');

  S.more({
  /* ---- 1. Chemical basis of life ---- */
  's10-1-1': { ex: [
    E(t('A food sample turns blue-black with iodine but stays blue with Benedict’s solution. What does it contain?', 'ආහාර සාම්පලයක් අයඩින් සමඟ නිල්-කළු වන නමුත් බෙනඩික්ට් ද්‍රාවණය සමඟ නිල් පැහැයෙන් පවතී. එහි අඩංගු කුමක්ද?', 'ஓர் உணவு மாதிரி அயடினுடன் நீலக்கறுப்பாகிறது, பெனடிக்ற் கரைசலுடன் நீலமாகவே இருக்கிறது. அதில் என்ன உள்ளது?'), 'easy', [
      [t('Iodine → blue-black', 'අයඩින් → නිල්-කළු', 'அயடின் → நீலக்கறுப்பு'), t('Blue-black with iodine is the test for starch.', 'අයඩින් සමඟ නිල්-කළු වීම පිෂ්ටය සඳහා පරීක්ෂාවයි.', 'அயடினுடன் நீலக்கறுப்பு மாப்பொருளுக்கான சோதனை.'), THINK],
      [t('Benedict’s → stays blue', 'බෙනඩික්ට් → නිල්ව පවතී', 'பெனடிக்ற் → நீலமாகவே'), t('No brick-red colour on heating means no reducing sugar.', 'රත් කළ විට ගඩොල් රතු පැහැයක් නොමැති නම් ඔක්සිහාරක සීනි නැත.', 'சூடாக்கும்போது செங்கட்டிச் சிவப்பு இல்லையெனில் தாழ்த்தும் வெல்லம் இல்லை.'), THINK],
      [t('Starch present; no reducing sugar', 'පිෂ්ටය ඇත; ඔක්සිහාරක සීනි නැත', 'மாப்பொருள் உண்டு; தாழ்த்தும் வெல்லம் இல்லை'), t('Put both results together for the conclusion.', 'නිගමනයට ප්‍රතිඵල දෙකම එකට ගන්න.', 'முடிவுக்கு இரு முடிவுகளையும் சேர்க்குக.'), SO]]),
    E(t('Glucose is C₆H₁₂O₆. How many atoms are in one molecule, and what is the ratio H : O?', 'ග්ලූකෝස් C₆H₁₂O₆ වේ. එක් අණුවක පරමාණු කීයක් ඇත්ද, H : O අනුපාතය කුමක්ද?', 'குளுக்கோசு C₆H₁₂O₆. ஒரு மூலக்கூறில் எத்தனை அணுக்கள், H : O விகிதம் என்ன?'), 'medium', [
      ['C₆H₁₂O₆', t('Read the small numbers: 6 carbon, 12 hydrogen, 6 oxygen.', 'කුඩා අංක කියවන්න: කාබන් 6, හයිඩ්‍රජන් 12, ඔක්සිජන් 6.', 'சிறிய எண்களை வாசிக்க: காபன் 6, ஐதரசன் 12, ஒட்சிசன் 6.'), GIV],
      ['6 + 12 + 6 = 24', t('Add them for the total number of atoms.', 'මුළු පරමාණු ගණනට ඒවා එකතු කරන්න.', 'மொத்த அணுக்களுக்கு அவற்றைக் கூட்டுக.'), WORK],
      ['H : O = 12 : 6 = 2 : 1', t('Like water (H₂O), carbohydrates have twice as many H as O atoms.', 'ජලය (H₂O) මෙන්, කාබෝහයිඩ්‍රේටවල O ට වඩා H දෙගුණයක් ඇත.', 'நீர் (H₂O) போல, காபோவைதரேற்றுகளில் O இலும் இருமடங்கு H.'), ANS]])]},
  's10-1-2': { ex: [
    E(t('Which test shows protein, and what colour do you see?', 'ප්‍රෝටීන පෙන්වන පරීක්ෂාව කුමක්ද, ඔබ දකින වර්ණය කුමක්ද?', 'புரதத்தைக் காட்டும் சோதனை எது, காணும் நிறம் என்ன?'), 'easy', [
      [t('Biuret test', 'බයියුරට් පරීක්ෂාව', 'பையூரெற் சோதனை'), t('Add dilute NaOH, then a few drops of dilute CuSO₄.', 'තනුක NaOH එක් කර, පසුව තනුක CuSO₄ බිංදු කිහිපයක් එක් කරන්න.', 'ஐதான NaOH சேர்த்து, பின் ஐதான CuSO₄ சில துளிகள் சேர்க்க.'), RULE],
      [t('blue → violet (purple)', 'නිල් → දම්', 'நீலம் → ஊதா'), t('A violet colour means peptide bonds, so protein is present.', 'දම් පැහැය පෙප්ටයිඩ බන්ධන ඇති බවයි; එබැවින් ප්‍රෝටීන ඇත.', 'ஊதா நிறம் பெப்ரைட்டுப் பிணைப்புகளைக் காட்டும்; எனவே புரதம் உண்டு.'), ANS]]),
    E(t('Three amino acids join to make a tripeptide. How many peptide bonds form and how many water molecules are released?', 'ඇමයිනෝ අම්ල තුනක් එක් වී ට්‍රයිපෙප්ටයිඩයක් සාදයි. පෙප්ටයිඩ බන්ධන කීයක් සෑදෙන්නේද, ජල අණු කීයක් නිදහස් වේද?', 'மூன்று அமினோவமிலங்கள் இணைந்து முப்பெப்ரைட்டை உருவாக்குகின்றன. எத்தனை பெப்ரைட்டுப் பிணைப்புகள், எத்தனை நீர் மூலக்கூறுகள்?'), 'medium', [
      ['A – A – A', t('Three units in a row have two links between them.', 'පෙළට ඇති ඒකක තුනක් අතර සම්බන්ධ දෙකක් ඇත.', 'வரிசையிலுள்ள மூன்று அலகுகளுக்கிடையே இரண்டு இணைப்புகள்.'), THINK],
      [t('bonds = units − 1 = 2', 'බන්ධන = ඒකක − 1 = 2', 'பிணைப்புகள் = அலகுகள் − 1 = 2'), t('Each peptide bond joins two neighbours.', 'සෑම පෙප්ටයිඩ බන්ධනයක්ම යාබද දෙකක් එක් කරයි.', 'ஒவ்வொரு பெப்ரைட்டுப் பிணைப்பும் இரு அயலவற்றை இணைக்கும்.'), WORK],
      [t('2 bonds, 2 water molecules', 'බන්ධන 2, ජල අණු 2', '2 பிணைப்புகள், 2 நீர் மூலக்கூறுகள்'), t('Each bond releases one water molecule (condensation).', 'සෑම බන්ධනයක්ම ජල අණුවක් නිදහස් කරයි (සංඝනනය).', 'ஒவ்வொரு பிணைப்பும் ஒரு நீர் மூலக்கூறை வெளியிடும் (ஒடுக்கம்).'), ANS]])]},
  's10-1-3': { ex: [
    E(t('A drop of oil is rubbed on paper. How do you know it is a lipid?', 'තෙල් බිංදුවක් කඩදාසියක අතුල්ලයි. එය ලිපිඩයක් බව දැන ගන්නේ කෙසේද?', 'எண்ணெய்த் துளி தாளில் தேய்க்கப்படுகிறது. அது இலிப்பிட்டு என எப்படி அறிவீர்?'), 'easy', [
      [t('translucent spot that does not dry', 'වියළී නොයන පාරභාසක ලපයක්', 'உலராத ஒளிகசியும் புள்ளி'), t('Water spots dry away; a grease spot stays and lets light through.', 'ජල ලප වියළී යයි; ග්‍රීස් ලපය රැඳී ආලෝකය ගමන් කිරීමට ඉඩ දෙයි.', 'நீர்ப் புள்ளி உலரும்; கொழுப்புப் புள்ளி நிலைத்து ஒளியைக் கசிய விடும்.'), THINK],
      [t('Sudan III → red layer', 'සුඩාන් III → රතු ස්තරය', 'சூடான் III → சிவப்புப் படை'), t('Sudan III dye also stains lipids red.', 'සුඩාන් III සායමද ලිපිඩ රතු පැහැ ගන්වයි.', 'சூடான் III சாயமும் இலிப்பிட்டுகளைச் சிவப்பாக்கும்.'), ANS]]),
    E(t('Why do animals store energy as fat rather than as glycogen?', 'සතුන් ශක්තිය ග්ලයිකෝජන් ලෙස නොව මේදය ලෙස ගබඩා කරන්නේ ඇයි?', 'விலங்குகள் சக்தியைக் கிளைக்கோசனாக அல்லாமல் கொழுப்பாகச் சேமிப்பது ஏன்?'), 'medium', [
      [t('1 g fat ≈ 38 kJ, 1 g carbohydrate ≈ 17 kJ', 'මේදය 1 g ≈ 38 kJ, කාබෝහයිඩ්‍රේට 1 g ≈ 17 kJ', 'கொழுப்பு 1 g ≈ 38 kJ, காபோவைதரேற்று 1 g ≈ 17 kJ'), t('Compare the energy in the same mass.', 'එකම ස්කන්ධයේ ශක්තිය සසඳන්න.', 'அதே திணிவிலுள்ள சக்தியை ஒப்பிடுக.'), GIV],
      ['38 ÷ 17 ≈ 2.2', t('Fat gives more than twice the energy per gram.', 'මේදය ග්‍රෑමයකට ශක්තිය දෙගුණයකටත් වඩා දෙයි.', 'கொழுப்பு கிராமுக்கு இருமடங்கிற்கும் மேல் சக்தி தரும்.'), WORK],
      [t('Fat stores more energy in less mass; it also insulates.', 'මේදය අඩු ස්කන්ධයක වැඩි ශක්තියක් ගබඩා කරයි; එය පරිවරණය ද කරයි.', 'கொழுப்பு குறைந்த திணிவில் அதிக சக்தியைச் சேமிக்கும்; காவலியாகவும் செயற்படும்.'), t('A lighter store is better for an animal that moves.', 'චලනය වන සතෙකුට සැහැල්ලු ගබඩාවක් වඩා හොඳය.', 'நகரும் விலங்குக்கு இலகுவான களஞ்சியம் சிறந்தது.'), SO]])]},
  's10-1-4': { ex: [
    E(t('One strand of DNA reads A T G C. Write the matching strand.', 'DNA එක් පොටක් A T G C ලෙස කියවේ. ගැළපෙන පොට ලියන්න.', 'DNA இன் ஒரு இழை A T G C. பொருந்தும் இழையை எழுதுக.'), 'easy', [
      [t('A ↔ T, G ↔ C', 'A ↔ T, G ↔ C', 'A ↔ T, G ↔ C'), t('Bases always pair this way.', 'භෂ්ම සැමවිටම මේ ආකාරයට යුගල වේ.', 'மூலங்கள் எப்போதும் இவ்வாறே சோடியாகும்.'), RULE],
      ['A T G C → T A C G', t('Swap each base for its partner.', 'සෑම භෂ්මයක්ම එහි සහකරුගෙන් ප්‍රතිස්ථාපනය කරන්න.', 'ஒவ்வொரு மூலத்தையும் அதன் துணையால் மாற்றுக.'), ANS]]),
    E(t('20% of the bases in a DNA sample are A. What percentage are G?', 'DNA සාම්පලයක භෂ්මවලින් 20% ක් A වේ. G ප්‍රතිශතය කීයද?', 'ஒரு DNA மாதிரியில் 20% மூலங்கள் A. G எத்தனை சதவீதம்?'), 'hard', [
      ['A = T = 20%', t('Every A pairs with a T, so they are equal.', 'සෑම A එකක්ම T එකක් සමඟ යුගල වේ; එබැවින් සමානයි.', 'ஒவ்வொரு A உம் T உடன் சோடி; எனவே சமம்.'), LINK],
      ['G + C = 100 − 40 = 60%', t('What is left is shared by G and C.', 'ඉතිරිය G සහ C අතර බෙදේ.', 'மீதி G, C இடையே பகிரப்படும்.'), WORK],
      ['G = 60 ÷ 2 = 30%', t('G = C, so halve it.', 'G = C; එබැවින් අඩක් ගන්න.', 'G = C; எனவே பாதி.'), ANS]])]},
  's10-1-5': { ex: [
    E(t('Give three reasons water is important to living things.', 'ජීවීන්ට ජලය වැදගත් වීමට හේතු තුනක් දෙන්න.', 'உயிரினங்களுக்கு நீர் முக்கியமானதற்கு மூன்று காரணங்கள் தருக.'), 'easy', [
      [t('solvent', 'ද්‍රාවකය', 'கரைப்பான்'), t('Water dissolves nutrients and wastes, so they can be carried.', 'ජලය පෝෂක සහ අපද්‍රව්‍ය දිය කරයි; එවිට ඒවා ගෙන යා හැක.', 'நீர் போசணைகளையும் கழிவுகளையும் கரைத்துக் கடத்த உதவும்.'), THINK],
      [t('reactions and transport', 'ප්‍රතික්‍රියා සහ පරිවහනය', 'தாக்கங்களும் கடத்தலும்'), t('Cell reactions happen in water; blood and sap are mostly water.', 'සෛල ප්‍රතික්‍රියා ජලයේ සිදු වේ; රුධිරය සහ යුෂ බොහෝ දුරට ජලයයි.', 'கலத் தாக்கங்கள் நீரில் நடைபெறும்; குருதியும் சாறும் பெரும்பாலும் நீர்.'), THINK],
      [t('temperature control', 'උෂ්ණත්ව පාලනය', 'வெப்பநிலைக் கட்டுப்பாடு'), t('Sweat evaporating takes heat away from the body.', 'දහඩිය වාෂ්ප වීම දේහයෙන් තාපය ඉවත් කරයි.', 'வியர்வை ஆவியாதல் உடலிலிருந்து வெப்பத்தை அகற்றும்.'), ANS]]),
    E(t('A 50 kg student’s body is about 65% water. About how much water is that?', '50 kg සිසුවෙකුගේ දේහයෙන් 65% ක් පමණ ජලයයි. එය ජලය කොපමණද?', '50 kg மாணவரின் உடலில் சுமார் 65% நீர். அது எவ்வளவு நீர்?'), 'medium', [
      ['65% × 50 kg', t('Find 65 percent of the body mass.', 'දේහ ස්කන්ධයෙන් සියයට 65 සොයන්න.', 'உடல் திணிவின் 65 சதவீதத்தைக் காண்க.'), RULE],
      ['= 0.65 × 50 = 32.5 kg', t('65% = 0.65.', '65% = 0.65.', '65% = 0.65.'), WORK],
      [t('≈ 32.5 kg (about 32.5 litres)', '≈ 32.5 kg (ලීටර් 32.5 ක් පමණ)', '≈ 32.5 kg (சுமார் 32.5 லீற்றர்)'), t('1 kg of water is about 1 litre.', 'ජලය 1 kg ≈ ලීටර් 1.', '1 kg நீர் ≈ 1 லீற்றர்.'), ANS]])]},
  's10-1-6': { ex: [
    E(t('A girl is often tired and pale. Which mineral may be lacking, and which foods help?', 'ගැහැනු ළමයෙකු නිතර වෙහෙසට පත් වී සුදුමැලි වේ. අඩු විය හැකි ඛනිජය කුමක්ද, උදව් වන ආහාර මොනවාද?', 'ஒரு சிறுமி அடிக்கடி களைப்பாகவும் வெளிறியும் இருக்கிறாள். குறைந்த கனியுப்பு எது, உதவும் உணவுகள் எவை?'), 'easy', [
      [t('tired + pale → anaemia', 'වෙහෙස + සුදුමැලි → රක්තහීනතාව', 'களைப்பு + வெளிறல் → குருதிச்சோகை'), t('These are signs of too little haemoglobin.', 'මේවා හීමොග්ලොබින් අඩුවීමේ ලක්ෂණයි.', 'இவை குறைந்த ஈமோகுளோபினின் அறிகுறிகள்.'), THINK],
      [t('iron (Fe)', 'යකඩ (Fe)', 'இரும்பு (Fe)'), t('Haemoglobin needs iron to carry oxygen.', 'ඔක්සිජන් ගෙන යාමට හීමොග්ලොබින්ට යකඩ අවශ්‍යයි.', 'ஒட்சிசனைக் கடத்த ஈமோகுளோபினுக்கு இரும்பு தேவை.'), LINK],
      [t('green leaves, pulses, meat, fish', 'කොළ, රනිල ධාන්‍ය, මස්, මාළු', 'இலைக்கறிகள், பருப்புகள், இறைச்சி, மீன்'), t('Eat these with vitamin C (fruit) to absorb more iron.', 'යකඩ වැඩියෙන් අවශෝෂණයට විටමින් C (පලතුරු) සමඟ කන්න.', 'அதிக இரும்பை உறிஞ்ச விற்றமின் C (பழம்) உடன் உண்க.'), ANS]]),
    E(t('Match: calcium, iodine, sodium → bones, thyroid, nerve messages.', 'ගළපන්න: කැල්සියම්, අයඩින්, සෝඩියම් → අස්ථි, තයිරොයිඩ්, ස්නායු පණිවිඩ.', 'பொருத்துக: கல்சியம், அயடின், சோடியம் → எலும்புகள், தைரொயிட், நரம்புச் செய்திகள்.'), 'medium', [
      [t('calcium → bones and teeth', 'කැල්සියම් → අස්ථි සහ දත්', 'கல்சியம் → எலும்பும் பல்லும்'), '', LINK],
      [t('iodine → thyroid hormone', 'අයඩින් → තයිරොයිඩ් හෝමෝනය', 'அயடின் → தைரொயிட் ஓமோன்'), t('Lack of iodine causes goitre; Sri Lanka adds it to salt.', 'අයඩින් ඌනතාව ගලගණ්ඩය ඇති කරයි; ශ්‍රී ලංකාව එය ලුණුවලට එක් කරයි.', 'அயடின் குறைபாடு கழுத்துக்கழலை ஏற்படுத்தும்; இலங்கை உப்பில் சேர்க்கிறது.'), LINK],
      [t('sodium → nerve messages and water balance', 'සෝඩියම් → ස්නායු පණිවිඩ සහ ජල තුලනය', 'சோடியம் → நரம்புச் செய்திகளும் நீர்ச் சமநிலையும்'), '', ANS]])]},
  's10-1-7': { ex: [
    E(t('A child has bleeding gums. Which vitamin is missing and what is the disease?', 'දරුවෙකුගේ විදුරුමස්වලින් ලේ ගලයි. අඩු විටමිනය සහ රෝගය කුමක්ද?', 'ஒரு குழந்தைக்கு முரசுகளில் இரத்தம் கசிகிறது. குறைந்த விற்றமின், நோய் எது?'), 'easy', [
      [t('bleeding gums', 'විදුරුමස් ලේ ගැලීම', 'முரசு இரத்தக்கசிவு'), t('This is a classic sign of scurvy.', 'මෙය ස්කර්වි රෝගයේ ප්‍රධාන ලක්ෂණයකි.', 'இது ஸ்கேர்வியின் முக்கிய அறிகுறி.'), THINK],
      [t('vitamin C → scurvy', 'විටමින් C → ස්කර්වි', 'விற்றமின் C → ஸ்கேர்வி'), t('Citrus fruit, guava and fresh vegetables prevent it.', 'දෙහි වර්ග, පේර සහ නැවුම් එළවළු එය වළක්වයි.', 'எலுமிச்சை வகை, கொய்யா, புதிய காய்கறிகள் தடுக்கும்.'), ANS]]),
    E(t('Why can too much vitamin A be harmful, but too much vitamin C is usually not?', 'විටමින් A අධික වීම හානිකර විය හැකි නමුත් විටමින් C අධික වීම සාමාන්‍යයෙන් එසේ නොවන්නේ ඇයි?', 'அதிக விற்றமின் A தீங்கானது, அதிக விற்றமின் C பொதுவாக அல்ல. ஏன்?'), 'hard', [
      [t('A: fat-soluble · C: water-soluble', 'A: මේද ද්‍රාව්‍ය · C: ජල ද්‍රාව්‍ය', 'A: கொழுப்பில் கரைவது · C: நீரில் கரைவது'), t('Sort the vitamins by what they dissolve in.', 'විටමින දිය වන දේ අනුව වර්ග කරන්න.', 'விற்றமின்களை அவை கரையும் பொருளால் வகைப்படுத்துக.'), THINK],
      [t('Fat-soluble vitamins are stored in the liver and fat.', 'මේද ද්‍රාව්‍ය විටමින අක්මාවේ සහ මේදයේ ගබඩා වේ.', 'கொழுப்பில் கரையும் விற்றமின்கள் ஈரலிலும் கொழுப்பிலும் சேமிக்கப்படும்.'), t('So they can build up to harmful levels.', 'එබැවින් ඒවා හානිකර මට්ටමට එකතු විය හැක.', 'எனவே தீங்கான அளவுக்குக் கூடலாம்.'), LINK],
      [t('Extra vitamin C leaves in urine.', 'අමතර විටමින් C මුත්‍රා සමඟ පිට වේ.', 'மேலதிக விற்றமின் C சிறுநீருடன் வெளியேறும்.'), '', SO]])]},

  /* ---- 2. Motion in a straight line ---- */
  's10-2-1': { ex: [
    E(t('A boy walks 40 m east, then 15 m west. Find his distance and displacement.', 'පිරිමි ළමයෙක් නැගෙනහිරට 40 m ද පසුව බටහිරට 15 m ද ඇවිදී. දුර සහ විස්ථාපනය සොයන්න.', 'ஒரு சிறுவன் கிழக்கே 40 m, பின் மேற்கே 15 m நடக்கிறான். தூரம், இடப்பெயர்ச்சி காண்க.'), 'easy', [
      ['distance = 40 + 15 = 55 m', t('Distance adds every metre walked, whatever the direction.', 'දිශාව කුමක් වුවත් දුරට ඇවිදි සෑම මීටරයක්ම එකතු වේ.', 'திசை எதுவாயினும் நடந்த ஒவ்வொரு மீற்றரும் தூரத்தில் சேரும்.'), WORK],
      ['displacement = 40 − 15 = 25 m', t('Displacement is start to finish in a straight line, so west cancels part of east.', 'විස්ථාපනය ආරම්භයේ සිට අවසානයට සරල රේඛාවකි; බටහිර, නැගෙනහිරෙන් කොටසක් අවලංගු කරයි.', 'இடப்பெயர்ச்சி தொடக்கம் முதல் முடிவு வரையான நேர்கோடு; மேற்கு கிழக்கின் ஒரு பகுதியை நீக்கும்.'), WORK],
      [t('25 m east', '25 m නැගෙනහිරට', 'கிழக்கே 25 m'), t('Displacement needs a direction.', 'විස්ථාපනයට දිශාවක් අවශ්‍යයි.', 'இடப்பெயர்ச்சிக்குத் திசை தேவை.'), ANS]]),
    E(t('An athlete runs once round a 400 m track and stops at the start. Distance? Displacement?', 'ක්‍රීඩකයෙක් 400 m ධාවන පථය වටා එක් වරක් දිව ආරම්භයේම නවතී. දුර? විස්ථාපනය?', 'ஒரு வீரர் 400 m ஓடுபாதையை ஒருமுறை சுற்றி தொடக்கத்தில் நிற்கிறார். தூரம்? இடப்பெயர்ச்சி?'), 'medium', [
      ['distance = 400 m', t('The path he ran is 400 m long.', 'ඔහු දිව්ව මාර්ගය 400 m දිගයි.', 'அவர் ஓடிய பாதை 400 m.'), WORK],
      ['displacement = 0', t('He ends where he started.', 'ඔහු ආරම්භ කළ තැනම අවසන් කරයි.', 'தொடங்கிய இடத்திலேயே முடிக்கிறார்.'), ANS]])]},
  's10-2-2': { ex: [
    E(t('A bus travels 120 km in 3 hours. Find its average speed in km h⁻¹ and m s⁻¹.', 'බසයක් පැය 3 කදී 120 km ගමන් කරයි. සාමාන්‍ය වේගය km h⁻¹ සහ m s⁻¹ වලින් සොයන්න.', 'ஒரு பேருந்து 3 மணியில் 120 km செல்கிறது. சராசரிக் கதியை km h⁻¹, m s⁻¹ இல் காண்க.'), 'easy', [
      [t('speed = distance ÷ time', 'වේගය = දුර ÷ කාලය', 'கதி = தூரம் ÷ நேரம்'), '', RULE],
      ['= 120 ÷ 3 = 40 km h⁻¹', '', WORK],
      ['40 × 1000 ÷ 3600 ≈ 11.1 m s⁻¹', t('1 km = 1000 m and 1 h = 3600 s.', '1 km = 1000 m සහ 1 h = 3600 s.', '1 km = 1000 m, 1 h = 3600 s.'), ANS]]),
    E(t('A car goes 60 km at 60 km h⁻¹, then 60 km at 30 km h⁻¹. What is its average speed?', 'මෝටර් රථයක් 60 km h⁻¹ න් 60 km ද, පසුව 30 km h⁻¹ න් 60 km ද යයි. සාමාන්‍ය වේගය කීයද?', 'ஒரு கார் 60 km h⁻¹ இல் 60 km, பின் 30 km h⁻¹ இல் 60 km செல்கிறது. சராசரிக் கதி?'), 'hard', [
      ['t₁ = 60 ÷ 60 = 1 h,  t₂ = 60 ÷ 30 = 2 h', t('Find the time for each part.', 'එක් එක් කොටසේ කාලය සොයන්න.', 'ஒவ்வொரு பகுதியின் நேரத்தையும் காண்க.'), WORK],
      [t('average = total distance ÷ total time', 'සාමාන්‍යය = මුළු දුර ÷ මුළු කාලය', 'சராசரி = மொத்தத் தூரம் ÷ மொத்த நேரம்'), t('Do not just average 60 and 30.', '60 සහ 30 හි සාමාන්‍යය පමණක් නොගන්න.', '60, 30 இன் சராசரியை மட்டும் எடுக்காதீர்.'), RULE],
      ['= 120 ÷ 3 = 40 km h⁻¹', t('It spends longer at the slower speed, so the answer is below 45.', 'මන්දගාමී වේගයෙන් වැඩි කාලයක් ගත වන බැවින් පිළිතුර 45 ට අඩුය.', 'மெதுவான கதியில் அதிக நேரம் செல்வதால் விடை 45 இலும் குறைவு.'), ANS]])]},
  's10-2-3': { ex: [
    E(t('A cyclist goes 300 m north in 60 s. Find his velocity.', 'බයිසිකල්කරුවෙක් තත්පර 60 කදී උතුරට 300 m යයි. ප්‍රවේගය සොයන්න.', 'ஒரு துவிச்சக்கரவண்டியோட்டி 60 s இல் வடக்கே 300 m செல்கிறார். வேகம் காண்க.'), 'easy', [
      [t('velocity = displacement ÷ time', 'ප්‍රවේගය = විස්ථාපනය ÷ කාලය', 'வேகம் = இடப்பெயர்ச்சி ÷ நேரம்'), '', RULE],
      ['= 300 ÷ 60 = 5', '', WORK],
      [t('5 m s⁻¹ north', 'උතුරට 5 m s⁻¹', 'வடக்கே 5 m s⁻¹'), t('Velocity has size and direction.', 'ප්‍රවේගයට විශාලත්වයක් සහ දිශාවක් ඇත.', 'வேகத்துக்குப் பருமனும் திசையும் உண்டு.'), ANS]]),
    E(t('A car moves round a roundabout at a steady 10 m s⁻¹. Is its velocity constant?', 'මෝටර් රථයක් වටරවුමක් වටා නියත 10 m s⁻¹ වේගයෙන් යයි. ප්‍රවේගය නියතද?', 'ஒரு கார் சுற்றுவட்டத்தில் நிலையான 10 m s⁻¹ இல் செல்கிறது. வேகம் மாறிலியா?'), 'medium', [
      [t('speed = 10 m s⁻¹ (same)', 'වේගය = 10 m s⁻¹ (එකමයි)', 'கதி = 10 m s⁻¹ (மாறாது)'), '', THINK],
      [t('direction keeps changing', 'දිශාව නිරන්තරයෙන් වෙනස් වේ', 'திசை தொடர்ந்து மாறும்'), '', THINK],
      [t('No: velocity changes because its direction changes.', 'නැත: දිශාව වෙනස් වන නිසා ප්‍රවේගය වෙනස් වේ.', 'இல்லை: திசை மாறுவதால் வேகம் மாறும்.'), '', SO]])]},
  's10-2-4': { ex: [
    E(t('A car speeds up from 5 m s⁻¹ to 25 m s⁻¹ in 4 s. Find its acceleration.', 'මෝටර් රථයක් තත්පර 4 කදී 5 m s⁻¹ සිට 25 m s⁻¹ දක්වා වේගවත් වේ. ත්වරණය සොයන්න.', 'ஒரு கார் 4 s இல் 5 m s⁻¹ இலிருந்து 25 m s⁻¹ ஆகிறது. ஆர்முடுகல் காண்க.'), 'easy', [
      ['a = (v − u) ÷ t', '', RULE],
      ['a = (25 − 5) ÷ 4', t('u = 5, v = 25, t = 4.', 'u = 5, v = 25, t = 4.', 'u = 5, v = 25, t = 4.'), SUB],
      ['a = 20 ÷ 4 = 5 m s⁻²', '', ANS]]),
    E(t('A bus moving at 20 m s⁻¹ brakes and stops in 5 s. Find its acceleration.', '20 m s⁻¹ න් යන බසයක් තිරිංග යොදා තත්පර 5 කින් නවතී. ත්වරණය සොයන්න.', '20 m s⁻¹ இல் செல்லும் பேருந்து தடுப்பிட்டு 5 s இல் நிற்கிறது. ஆர்முடுகல் காண்க.'), 'medium', [
      ['a = (0 − 20) ÷ 5', t('It stops, so the final velocity v = 0.', 'එය නවතින නිසා අවසාන ප්‍රවේගය v = 0.', 'நிற்பதால் இறுதி வேகம் v = 0.'), SUB],
      ['a = −4 m s⁻²', t('The minus sign shows it is slowing down (deceleration of 4 m s⁻²).', 'සෘණ ලකුණෙන් එය මන්දගාමී වන බව පෙන්වයි (4 m s⁻² මන්දනය).', 'மறைக்குறி வேகம் குறைவதைக் காட்டும் (4 m s⁻² அமர்முடுகல்).'), ANS]])]},
  's10-2-5': { ex: [
    E(t('On a displacement–time graph a straight line rises from (0 s, 0 m) to (8 s, 40 m). What is the velocity?', 'විස්ථාපන–කාල ප්‍රස්තාරයක සරල රේඛාවක් (0 s, 0 m) සිට (8 s, 40 m) දක්වා ඉහළ යයි. ප්‍රවේගය කීයද?', 'இடப்பெயர்ச்சி–நேர வரைபில் நேர்கோடு (0 s, 0 m) இலிருந்து (8 s, 40 m) வரை உயர்கிறது. வேகம்?'), 'easy', [
      [t('velocity = gradient', 'ප්‍රවේගය = අනුක්‍රමණය', 'வேகம் = படித்திறன்'), t('On an s–t graph the slope is the velocity.', 's–t ප්‍රස්තාරයක බෑවුම ප්‍රවේගයයි.', 's–t வரைபில் சாய்வே வேகம்.'), RULE],
      ['= (40 − 0) ÷ (8 − 0) = 5 m s⁻¹', '', ANS]]),
    E(t('A displacement–time graph is flat (horizontal) from 10 s to 20 s. What is the object doing?', 'විස්ථාපන–කාල ප්‍රස්තාරයක් තත්පර 10 සිට 20 දක්වා තිරස් වේ. වස්තුව කරන්නේ කුමක්ද?', 'இடப்பெயர்ச்சி–நேர வரைபு 10 s முதல் 20 s வரை கிடையாக உள்ளது. பொருள் என்ன செய்கிறது?'), 'medium', [
      [t('gradient = 0', 'අනුක්‍රමණය = 0', 'படித்திறன் = 0'), t('A flat line does not rise.', 'තිරස් රේඛාවක් ඉහළ නොයයි.', 'கிடைக்கோடு உயராது.'), THINK],
      [t('velocity = 0 → at rest for 10 s', 'ප්‍රවේගය = 0 → තත්පර 10 ක් නිශ්චලයි', 'வேகம் = 0 → 10 s ஓய்வு'), '', ANS]])]},
  's10-2-6': { ex: [
    E(t('A velocity–time graph rises in a straight line from 0 to 12 m s⁻¹ in 6 s. Find the acceleration and the distance.', 'ප්‍රවේග–කාල ප්‍රස්තාරයක් තත්පර 6 කදී 0 සිට 12 m s⁻¹ දක්වා සරල රේඛාවක් ලෙස ඉහළ යයි. ත්වරණය සහ දුර සොයන්න.', 'வேக–நேர வரைபு 6 s இல் 0 இலிருந்து 12 m s⁻¹ வரை நேர்கோடாக உயர்கிறது. ஆர்முடுகல், தூரம் காண்க.'), 'medium', [
      ['a = gradient = 12 ÷ 6 = 2 m s⁻²', t('On a v–t graph the slope is the acceleration.', 'v–t ප්‍රස්තාරයක බෑවුම ත්වරණයයි.', 'v–t வரைபில் சாய்வு ஆர்முடுகல்.'), WORK],
      [t('distance = area under the line', 'දුර = රේඛාවට යටින් ඇති වර්ගඵලය', 'தூரம் = கோட்டின் கீழுள்ள பரப்பு'), '', RULE],
      ['= ½ × 6 × 12 = 36 m', t('The area is a triangle.', 'වර්ගඵලය ත්‍රිකෝණයකි.', 'பரப்பு ஒரு முக்கோணம்.'), ANS]]),
    E(t('A car moves at a steady 15 m s⁻¹ for 10 s. Use the v–t graph to find the distance.', 'මෝටර් රථයක් තත්පර 10 ක් නියත 15 m s⁻¹ න් යයි. v–t ප්‍රස්තාරයෙන් දුර සොයන්න.', 'ஒரு கார் 10 s நிலையான 15 m s⁻¹ இல் செல்கிறது. v–t வரைபால் தூரம் காண்க.'), 'easy', [
      [t('horizontal line at 15 m s⁻¹', '15 m s⁻¹ හි තිරස් රේඛාව', '15 m s⁻¹ இல் கிடைக்கோடு'), '', THINK],
      ['area = 15 × 10 = 150 m', t('The area is a rectangle.', 'වර්ගඵලය සෘජුකෝණාස්‍රයකි.', 'பரப்பு ஒரு செவ்வகம்.'), ANS]])]},
  's10-2-7': { ex: [
    E(t('A stone falls from rest for 3 s (g = 10 m s⁻²). Find its speed and how far it falls.', 'ගලක් නිශ්චලතාවේ සිට තත්පර 3 ක් වැටේ (g = 10 m s⁻²). එහි වේගය සහ වැටුණු දුර සොයන්න.', 'ஒரு கல் ஓய்விலிருந்து 3 s விழுகிறது (g = 10 m s⁻²). அதன் கதி, விழுந்த தூரம் காண்க.'), 'medium', [
      ['v = u + gt = 0 + 10 × 3 = 30 m s⁻¹', t('It starts from rest, so u = 0.', 'එය නිශ්චලතාවේ සිට අරඹන නිසා u = 0.', 'ஓய்விலிருந்து தொடங்குவதால் u = 0.'), WORK],
      ['s = ½ × 3 × 30 = 45 m', t('Area of the triangle under the v–t graph.', 'v–t ප්‍රස්තාරය යටින් ඇති ත්‍රිකෝණයේ වර්ගඵලය.', 'v–t வரைபின் கீழுள்ள முக்கோணப் பரப்பு.'), ANS]]),
    E(t('A feather and a coin are dropped together in a vacuum tube. Which lands first?', 'රික්ත නළයක පිහාටුවක් සහ කාසියක් එකවර අතහරී. මුලින් වැටෙන්නේ කුමක්ද?', 'வெற்றிடக் குழாயில் இறகும் நாணயமும் ஒன்றாக விடப்படுகின்றன. எது முதலில் விழும்?'), 'easy', [
      [t('no air → no air resistance', 'වාතය නැත → වායු ප්‍රතිරෝධය නැත', 'வளி இல்லை → வளித்தடை இல்லை'), '', THINK],
      [t('both fall with g → land together', 'දෙකම g සමඟ වැටේ → එකවර වැටේ', 'இரண்டும் g உடன் விழும் → ஒன்றாக'), t('Gravity gives every object the same acceleration.', 'ගුරුත්වය සෑම වස්තුවකටම එකම ත්වරණයක් දෙයි.', 'ஈர்ப்பு எல்லாப் பொருளுக்கும் ஒரே ஆர்முடுகல் தரும்.'), ANS]])]},

  /* ---- 3. Structure of matter ---- */
  's10-3-1': { ex: [
    E(t('An atom of sodium has 11 protons and 12 neutrons. Find its mass number and number of electrons.', 'සෝඩියම් පරමාණුවක ප්‍රෝටෝන 11 ක් සහ නියුට්‍රෝන 12 ක් ඇත. ස්කන්ධ ක්‍රමාංකය සහ ඉලෙක්ට්‍රෝන ගණන සොයන්න.', 'சோடியம் அணுவில் 11 புரோத்தன், 12 நியூத்திரன். திணிவெண், இலத்திரன் எண்ணிக்கை காண்க.'), 'easy', [
      [t('mass number A = protons + neutrons', 'ස්කන්ධ ක්‍රමාංකය A = ප්‍රෝටෝන + නියුට්‍රෝන', 'திணிவெண் A = புரோத்தன் + நியூத்திரன்'), '', RULE],
      ['A = 11 + 12 = 23', '', WORK],
      [t('electrons = protons = 11', 'ඉලෙක්ට්‍රෝන = ප්‍රෝටෝන = 11', 'இலத்திரன் = புரோத்தன் = 11'), t('A neutral atom has equal positive and negative charges.', 'උදාසීන පරමාණුවක ධන සහ සෘණ ආරෝපණ සමානයි.', 'நடுநிலை அணுவில் நேர், மறை ஏற்றங்கள் சமம்.'), ANS]]),
    E(t('In Rutherford’s gold foil experiment most alpha particles went straight through. What did this show?', 'රදර්ෆර්ඩ්ගේ රන් පත්‍ර පරීක්ෂණයේදී ඇල්ෆා අංශු බොහොමයක් කෙලින්ම ගමන් කළේය. එයින් පෙන්වූයේ කුමක්ද?', 'ரதர்போட்டின் பொன்னிலைப் பரிசோதனையில் பெரும்பாலான அல்பாத் துணிக்கைகள் நேராகச் சென்றன. இது காட்டியது என்ன?'), 'medium', [
      [t('most pass straight → atom is mostly empty space', 'බොහොමයක් කෙලින් යයි → පරමාණුව බොහෝ දුරට හිස් අවකාශයකි', 'பெரும்பாலானவை நேராக → அணு பெரும்பாலும் வெற்றிடம்'), '', THINK],
      [t('a few bounce back → small, dense, positive nucleus', 'කිහිපයක් ආපසු පනී → කුඩා, ඝන, ධන න්‍යෂ්ටියක්', 'சில திரும்புகின்றன → சிறிய, அடர்த்தியான, நேர் கரு'), '', SO]])]},
  's10-3-2': { ex: [
    E(t('Write the electronic configuration of magnesium (Z = 12).', 'මැග්නීසියම්වල (Z = 12) ඉලෙක්ට්‍රොනික වින්‍යාසය ලියන්න.', 'மக்னீசியத்தின் (Z = 12) இலத்திரன் நிலையமைப்பை எழுதுக.'), 'easy', [
      [t('shells hold 2, 8, 8', 'කවච 2, 8, 8 ලෙස දරයි', 'கூடுகள் 2, 8, 8 தாங்கும்'), '', RULE],
      ['12 = 2 + 8 + 2', t('Fill the first shell, then the second, then the rest.', 'පළමු කවචය, පසුව දෙවැන්න, පසුව ඉතිරිය පුරවන්න.', 'முதல் கூடு, பின் இரண்டாவது, பின் மீதியை நிரப்புக.'), WORK],
      ['Mg: 2, 8, 2', '', ANS]]),
    E(t('An element has configuration 2, 8, 7. Find its group, period and atomic number.', 'මූලද්‍රව්‍යයක වින්‍යාසය 2, 8, 7 වේ. එහි කාණ්ඩය, ආවර්තය සහ පරමාණුක ක්‍රමාංකය සොයන්න.', 'ஒரு மூலகத்தின் நிலையமைப்பு 2, 8, 7. அதன் கூட்டம், ஆவர்த்தனம், அணுவெண் காண்க.'), 'medium', [
      [t('3 shells → period 3', 'කවච 3 → ආවර්තය 3', '3 கூடுகள் → ஆவர்த்தனம் 3'), '', THINK],
      [t('7 outer electrons → group 17 (VII)', 'බාහිර ඉලෙක්ට්‍රෝන 7 → කාණ්ඩය 17 (VII)', 'வெளி இலத்திரன் 7 → கூட்டம் 17 (VII)'), '', THINK],
      ['Z = 2 + 8 + 7 = 17 (chlorine)', '', ANS]])]},
  's10-3-3': { ex: [
    E(t('Use the periodic table: where is calcium (Z = 20)?', 'ආවර්තිතා වගුව භාවිතයෙන්: කැල්සියම් (Z = 20) ඇත්තේ කොහේද?', 'ஆவர்த்தன அட்டவணையில் கல்சியம் (Z = 20) எங்கே?'), 'easy', [
      ['Ca: 2, 8, 8, 2', '', WORK],
      [t('4 shells → period 4; 2 outer electrons → group 2', 'කවච 4 → ආවර්තය 4; බාහිර ඉලෙක්ට්‍රෝන 2 → කාණ්ඩය 2', '4 கூடுகள் → ஆவர்த்தனம் 4; 2 வெளி இலத்திரன் → கூட்டம் 2'), '', ANS]]),
    E(t('Why are lithium, sodium and potassium in the same group?', 'ලිතියම්, සෝඩියම් සහ පොටෑසියම් එකම කාණ්ඩයේ ඇත්තේ ඇයි?', 'இலித்தியம், சோடியம், பொற்றாசியம் ஒரே கூட்டத்தில் இருப்பது ஏன்?'), 'medium', [
      ['Li 2,1 · Na 2,8,1 · K 2,8,8,1', t('Write each configuration.', 'එක් එක් වින්‍යාසය ලියන්න.', 'ஒவ்வொரு நிலையமைப்பையும் எழுதுக.'), WORK],
      [t('all have 1 outer electron → similar reactions', 'සියල්ලට බාහිර ඉලෙක්ට්‍රෝන 1 ක් → සමාන ප්‍රතික්‍රියා', 'எல்லாவற்றுக்கும் 1 வெளி இலத்திரன் → ஒத்த தாக்கங்கள்'), '', SO]])]},
  's10-3-4': { ex: [
    E(t('Chlorine has isotopes ³⁵Cl and ³⁷Cl. How are their atoms different?', 'ක්ලෝරීන්වලට ³⁵Cl සහ ³⁷Cl සමස්ථානික ඇත. ඒවායේ පරමාණු වෙනස් වන්නේ කෙසේද?', 'குளோரினுக்கு ³⁵Cl, ³⁷Cl சமதானிகள். அவற்றின் அணுக்கள் எவ்வாறு வேறுபடும்?'), 'easy', [
      [t('both have 17 protons', 'දෙකෙහිම ප්‍රෝටෝන 17', 'இரண்டிலும் 17 புரோத்தன்'), '', THINK],
      ['35 − 17 = 18,  37 − 17 = 20', t('Neutrons = mass number − protons.', 'නියුට්‍රෝන = ස්කන්ධ ක්‍රමාංකය − ප්‍රෝටෝන.', 'நியூத்திரன் = திணிவெண் − புரோத்தன்.'), WORK],
      [t('18 and 20 neutrons', 'නියුට්‍රෝන 18 සහ 20', '18, 20 நியூத்திரன்'), '', ANS]]),
    E(t('75% of chlorine atoms are ³⁵Cl and 25% are ³⁷Cl. Find the relative atomic mass.', 'ක්ලෝරීන් පරමාණුවලින් 75% ක් ³⁵Cl ද 25% ක් ³⁷Cl ද වේ. සාපේක්ෂ පරමාණුක ස්කන්ධය සොයන්න.', 'குளோரின் அணுக்களில் 75% ³⁵Cl, 25% ³⁷Cl. சார் அணுத்திணிவு காண்க.'), 'hard', [
      ['Ar = (75 × 35 + 25 × 37) ÷ 100', t('Take a weighted average.', 'බර තැබූ සාමාන්‍යයක් ගන්න.', 'நிறையிட்ட சராசரி எடுக்க.'), RULE],
      ['= (2625 + 925) ÷ 100', '', WORK],
      ['= 35.5', '', ANS]])]},
  's10-3-5': { ex: [
    E(t('Going across period 3 from Na to Cl, what happens to atomic size and why?', 'Na සිට Cl දක්වා 3 වන ආවර්තය හරහා යන විට පරමාණුක ප්‍රමාණයට කුමක් වේද, ඇයි?', 'ஆவர்த்தனம் 3 இல் Na இலிருந்து Cl வரை அணுப் பருமனுக்கு என்ன நடக்கும், ஏன்?'), 'medium', [
      [t('same number of shells', 'එකම කවච ගණන', 'ஒரே கூட்டு எண்ணிக்கை'), '', THINK],
      [t('more protons pull the electrons closer', 'වැඩි ප්‍රෝටෝන ඉලෙක්ට්‍රෝන ළඟට අදී', 'அதிக புரோத்தன்கள் இலத்திரன்களை அருகே இழுக்கும்'), '', LINK],
      [t('atomic size decreases', 'පරමාණුක ප්‍රමාණය අඩු වේ', 'அணுப் பருமன் குறையும்'), '', ANS]]),
    E(t('Which is more reactive, sodium or potassium? Explain.', 'වඩා ප්‍රතික්‍රියාශීලී සෝඩියම්ද පොටෑසියම්ද? පැහැදිලි කරන්න.', 'சோடியமா பொற்றாசியமா அதிக தாக்கமுடையது? விளக்குக.'), 'medium', [
      [t('K has one more shell than Na', 'K ට Na ට වඩා එක් කවචයක් වැඩියි', 'K இற்கு Na ஐ விட ஒரு கூடு அதிகம்'), '', THINK],
      [t('its outer electron is further away and easier to lose', 'එහි බාහිර ඉලෙක්ට්‍රෝනය දුරින් ඇති අතර අහිමි වීම පහසුයි', 'அதன் வெளி இலத்திரன் தொலைவில், இழப்பது எளிது'), '', LINK],
      [t('potassium is more reactive', 'පොටෑසියම් වඩා ප්‍රතික්‍රියාශීලී ය', 'பொற்றாசியம் அதிக தாக்கமுடையது'), '', ANS]])]},
  's10-3-6': { ex: [
    E(t('An element is shiny, conducts electricity and can be beaten into sheets. Metal or non-metal?', 'මූලද්‍රව්‍යයක් දිලිසෙන, විදුලිය සන්නයනය කරන, තහඩු ලෙස තැළිය හැකි එකකි. ලෝහයක්ද අලෝහයක්ද?', 'ஒரு மூலகம் பளபளப்பானது, மின் கடத்தும், தகடாக்கலாம். உலோகமா அல்லாததா?'), 'easy', [
      [t('lustre + conductor + malleable', 'දීප්තිය + සන්නායකය + තන්‍යතාව', 'பளபளப்பு + கடத்தி + தகடாகும்'), '', THINK],
      [t('metal', 'ලෝහයකි', 'உலோகம்'), '', ANS]]),
    E(t('Silicon is shiny like a metal but brittle and only a weak conductor. What is it?', 'සිලිකන් ලෝහයක් මෙන් දිලිසෙන නමුත් බිඳෙනසුලු හා දුර්වල සන්නායකයකි. එය කුමක්ද?', 'சிலிக்கன் உலோகம் போல் பளபளப்பானது, ஆனால் நொறுங்கும், பலவீனக் கடத்தி. அது என்ன?'), 'medium', [
      [t('some metal and some non-metal properties', 'ලෝහ සහ අලෝහ ගුණ කිහිපයක්', 'சில உலோக, சில அல்லுலோக இயல்புகள்'), '', THINK],
      [t('metalloid (used in semiconductors)', 'ලෝහාභයකි (අර්ධ සන්නායකවල භාවිතය)', 'உலோகப்போலி (குறைகடத்திகளில்)'), '', ANS]])]},
  's10-3-7': { ex: [
    E(t('Write the formula of aluminium oxide (Al³⁺, O²⁻).', 'ඇලුමිනියම් ඔක්සයිඩ්වල (Al³⁺, O²⁻) සූත්‍රය ලියන්න.', 'அலுமினியம் ஒட்சைட்டின் (Al³⁺, O²⁻) சூத்திரத்தை எழுதுக.'), 'medium', [
      [t('valencies: Al 3, O 2', 'සංයුජතා: Al 3, O 2', 'வலுவளவுகள்: Al 3, O 2'), '', GIV],
      [t('cross over: Al₂O₃', 'හරස් කරන්න: Al₂O₃', 'குறுக்கே மாற்றுக: Al₂O₃'), t('Each valency becomes the other element’s number.', 'සෑම සංයුජතාවක්ම අනෙක් මූලද්‍රව්‍යයේ අංකය වේ.', 'ஒவ்வொரு வலுவளவும் மற்ற மூலகத்தின் எண்ணாகும்.'), WORK],
      ['2 × 3 = 6 = 3 × 2 ✓', t('Check: positive and negative charges balance.', 'පරීක්ෂා කරන්න: ධන සහ සෘණ ආරෝපණ තුලනය වේ.', 'சரிபார்க்க: நேர், மறை ஏற்றங்கள் சமநிலை.'), ANS]]),
    E(t('Write the formula of calcium hydroxide (Ca²⁺, OH⁻).', 'කැල්සියම් හයිඩ්‍රොක්සයිඩ්වල (Ca²⁺, OH⁻) සූත්‍රය ලියන්න.', 'கல்சியம் ஐதரொட்சைட்டின் (Ca²⁺, OH⁻) சூத்திரத்தை எழுதுக.'), 'medium', [
      [t('Ca 2, OH 1 → Ca(OH)₂', 'Ca 2, OH 1 → Ca(OH)₂', 'Ca 2, OH 1 → Ca(OH)₂'), t('Put brackets round a group ion before the small number.', 'කුඩා අංකයට පෙර කාණ්ඩ අයනයක් වරහන් තුළ තබන්න.', 'சிறிய எண்ணுக்கு முன் கூட்ட அயனை அடைப்புக்குள் இடுக.'), ANS]])]},

  /* ---- 4–5. Force, friction ---- */
  's10-4-1': { ex: [
    E(t('Give four effects a force can have on an object.', 'බලයකට වස්තුවක් මත ඇති කළ හැකි බලපෑම් හතරක් දෙන්න.', 'ஒரு விசை பொருளில் ஏற்படுத்தக்கூடிய நான்கு விளைவுகள் தருக.'), 'easy', [
      [t('start or stop motion', 'චලනය ආරම්භ කිරීම හෝ නැවැත්වීම', 'இயக்கத்தைத் தொடங்கல் அல்லது நிறுத்தல்'), '', THINK],
      [t('change speed or direction', 'වේගය හෝ දිශාව වෙනස් කිරීම', 'கதி அல்லது திசையை மாற்றல்'), '', THINK],
      [t('change shape', 'හැඩය වෙනස් කිරීම', 'வடிவத்தை மாற்றல்'), t('e.g. squeezing a sponge.', 'උදා: ස්පොන්ජියක් මිරිකීම.', 'உ-ம்: கடற்பஞ்சை அமுக்கல்.'), ANS]]),
    E(t('Two people push a box: 30 N to the right and 20 N to the left. What happens?', 'දෙදෙනෙක් පෙට්ටියක් තල්ලු කරයි: දකුණට 30 N ද වමට 20 N ද. කුමක් සිදු වේද?', 'இருவர் பெட்டியைத் தள்ளுகின்றனர்: வலமாக 30 N, இடமாக 20 N. என்ன நடக்கும்?'), 'medium', [
      ['30 − 20 = 10 N', t('Opposite forces subtract.', 'ප්‍රතිවිරුද්ධ බල අඩු කෙරේ.', 'எதிர் விசைகள் கழிக்கப்படும்.'), WORK],
      [t('10 N to the right → box moves right', 'දකුණට 10 N → පෙට්ටිය දකුණට යයි', 'வலமாக 10 N → பெட்டி வலமாக நகரும்'), t('(if this beats friction)', '(ඝර්ෂණය ජය ගන්නේ නම්)', '(உராய்வை வென்றால்)'), ANS]])]},
  's10-4-2': { ex: [
    E(t('A 2 kg trolley accelerates at 3 m s⁻². What is the resultant force?', '2 kg ට්‍රොලියක් 3 m s⁻² න් ත්වරණය වේ. සම්ප්‍රයුක්ත බලය කීයද?', '2 kg தள்ளுவண்டி 3 m s⁻² இல் ஆர்முடுகுகிறது. விளையுள் விசை?'), 'easy', [
      ['F = ma', '', RULE],
      ['F = 2 × 3', '', SUB],
      ['F = 6 N', '', ANS]]),
    E(t('A 1200 kg car is pushed by a 3000 N engine force against 600 N friction. Find its acceleration.', '1200 kg මෝටර් රථයක් 600 N ඝර්ෂණයට එරෙහිව 3000 N එන්ජින් බලයකින් තල්ලු වේ. ත්වරණය සොයන්න.', '1200 kg காரை 600 N உராய்வுக்கு எதிராக 3000 N இயந்திர விசை தள்ளுகிறது. ஆர்முடுகல் காண்க.'), 'hard', [
      ['F = 3000 − 600 = 2400 N', t('First find the resultant force.', 'පළමුව සම්ප්‍රයුක්ත බලය සොයන්න.', 'முதலில் விளையுள் விசையைக் காண்க.'), WORK],
      ['a = F ÷ m = 2400 ÷ 1200', '', SUB],
      ['a = 2 m s⁻²', '', ANS]])]},
  's10-4-3': { ex: [
    E(t('A swimmer pushes the water backwards. Why does she move forwards?', 'පිහිනන්නියක් ජලය පසුපසට තල්ලු කරයි. ඇය ඉදිරියට යන්නේ ඇයි?', 'நீச்சல்வீராங்கனை நீரைப் பின்னோக்கித் தள்ளுகிறார். அவர் ஏன் முன்னோக்கிச் செல்கிறார்?'), 'easy', [
      [t('action: hand pushes water back', 'ක්‍රියාව: අත ජලය පසුපසට තල්ලු කරයි', 'தாக்கம்: கை நீரைப் பின்னே தள்ளும்'), '', THINK],
      [t('reaction: water pushes hand forward', 'ප්‍රතික්‍රියාව: ජලය අත ඉදිරියට තල්ලු කරයි', 'மறுதாக்கம்: நீர் கையை முன்னே தள்ளும்'), t('Equal size, opposite direction, on different objects.', 'සමාන විශාලත්වය, ප්‍රතිවිරුද්ධ දිශාව, වෙනස් වස්තු මත.', 'சம பருமன், எதிர்த் திசை, வெவ்வேறு பொருள்களில்.'), ANS]]),
    E(t('A book rests on a table. Name the reaction to the book’s weight.', 'පොතක් මේසයක් මත තිබේ. පොතේ බරට ප්‍රතික්‍රියාව නම් කරන්න.', 'ஒரு புத்தகம் மேசையில் உள்ளது. புத்தகத்தின் நிறைக்கான மறுதாக்கம் எது?'), 'hard', [
      [t('weight = Earth pulls book down', 'බර = පෘථිවිය පොත පහළට අදී', 'நிறை = புவி புத்தகத்தைக் கீழே இழுக்கும்'), '', THINK],
      [t('reaction = book pulls Earth up', 'ප්‍රතික්‍රියාව = පොත පෘථිවිය ඉහළට අදී', 'மறுதாக்கம் = புத்தகம் புவியை மேலே இழுக்கும்'), t('Not the table’s push: that acts on the book too, so it is not the pair.', 'මේසයේ තල්ලුව නොවේ: එයද පොත මත ක්‍රියා කරන නිසා යුගලය නොවේ.', 'மேசையின் தள்ளல் அல்ல: அதுவும் புத்தகத்தில் செயற்படுவதால் சோடி அல்ல.'), ANS]])]},
  's10-4-4': { ex: [
    E(t('Find the momentum of a 60 kg runner moving at 5 m s⁻¹.', '5 m s⁻¹ න් දුවන 60 kg ධාවකයෙකුගේ ගම්‍යතාව සොයන්න.', '5 m s⁻¹ இல் ஓடும் 60 kg ஓட்டவீரரின் உந்தம் காண்க.'), 'easy', [
      ['p = mv = 60 × 5', '', SUB],
      ['p = 300 kg m s⁻¹', '', ANS]]),
    E(t('A 0.05 kg bullet leaves a 2 kg gun at 200 m s⁻¹. Find the recoil speed of the gun.', '0.05 kg උණ්ඩයක් 2 kg තුවක්කුවකින් 200 m s⁻¹ න් පිට වේ. තුවක්කුවේ පසුගැස්මේ වේගය සොයන්න.', '0.05 kg குண்டு 2 kg துப்பாக்கியிலிருந்து 200 m s⁻¹ இல் வெளியேறுகிறது. துப்பாக்கியின் பின்னுதைப்புக் கதி?'), 'hard', [
      [t('momentum before = 0', 'පෙර ගම්‍යතාව = 0', 'முன் உந்தம் = 0'), t('Both start at rest.', 'දෙකම නිශ්චලතාවෙන් අරඹයි.', 'இரண்டும் ஓய்விலிருந்து.'), GIV],
      ['0.05 × 200 = 2 × v', t('Momentum is conserved: bullet forward = gun backward.', 'ගම්‍යතාව සංස්ථිතියි: උණ්ඩය ඉදිරියට = තුවක්කුව පසුපසට.', 'உந்தம் காக்கப்படும்: குண்டு முன் = துப்பாக்கி பின்.'), RULE],
      ['v = 10 ÷ 2 = 5 m s⁻¹', '', ANS]])]},
  's10-4-5': { ex: [
    E(t('Find the weight of a 50 kg girl on Earth (g = 10 N kg⁻¹).', 'පෘථිවියේ 50 kg ගැහැනු ළමයෙකුගේ බර සොයන්න (g = 10 N kg⁻¹).', 'புவியில் 50 kg சிறுமியின் நிறை காண்க (g = 10 N kg⁻¹).'), 'easy', [
      ['W = mg = 50 × 10', '', SUB],
      ['W = 500 N', '', ANS]]),
    E(t('On the Moon g is about 1.6 N kg⁻¹. What are her mass and weight there?', 'චන්ද්‍රයා මත g ≈ 1.6 N kg⁻¹. එහිදී ඇගේ ස්කන්ධය සහ බර කීයද?', 'சந்திரனில் g ≈ 1.6 N kg⁻¹. அங்கே அவளின் திணிவும் நிறையும்?'), 'medium', [
      [t('mass = 50 kg (does not change)', 'ස්කන්ධය = 50 kg (වෙනස් නොවේ)', 'திணிவு = 50 kg (மாறாது)'), '', THINK],
      ['W = 50 × 1.6 = 80 N', t('Weight depends on the gravity where you are.', 'බර ඔබ සිටින තැන ගුරුත්වය මත රඳා පවතී.', 'நிறை நீங்கள் உள்ள இடத்தின் ஈர்ப்பில் தங்கியுள்ளது.'), ANS]])]},
  's10-5-1': { ex: [
    E(t('Why is it hard to walk on a polished, wet floor?', 'ඔප දැමූ තෙත් බිමක ඇවිදීම අපහසු ඇයි?', 'மெருகூட்டிய ஈர நிலத்தில் நடப்பது ஏன் கடினம்?'), 'easy', [
      [t('walking needs friction to push back on the floor', 'ඇවිදීමට බිම පසුපසට තල්ලු කිරීමට ඝර්ෂණය අවශ්‍යයි', 'நடக்க நிலத்தைப் பின்னே தள்ள உராய்வு தேவை'), '', THINK],
      [t('smooth + wet → little friction → slipping', 'සුමට + තෙත් → අඩු ඝර්ෂණය → ලිස්සීම', 'ஒப்பம் + ஈரம் → குறைந்த உராய்வு → வழுக்கல்'), '', ANS]]),
    E(t('A box does not move when pushed with 15 N. What is the friction force?', 'පෙට්ටියක් 15 N කින් තල්ලු කළ විට චලනය නොවේ. ඝර්ෂණ බලය කීයද?', 'பெட்டியை 15 N இல் தள்ளியும் நகரவில்லை. உராய்வு விசை?'), 'medium', [
      [t('no motion → forces balance', 'චලනය නැත → බල තුලනය වේ', 'இயக்கம் இல்லை → விசைகள் சமநிலை'), '', RULE],
      [t('friction = 15 N, opposite to the push', 'ඝර්ෂණය = 15 N, තල්ලුවට ප්‍රතිවිරුද්ධව', 'உராய்வு = 15 N, தள்ளலுக்கு எதிராக'), '', ANS]])]},
  's10-5-2': { ex: [
    E(t('A block needs 20 N to start moving but only 14 N to keep moving steadily. Name each friction.', 'කුට්ටියක් චලනය ආරම්භ කිරීමට 20 N ද ඒකාකාරව චලනය කිරීමට 14 N ද අවශ්‍යයි. එක් එක් ඝර්ෂණය නම් කරන්න.', 'ஒரு குற்றி நகரத் தொடங்க 20 N, சீராக நகர 14 N தேவை. ஒவ்வொரு உராய்வையும் பெயரிடுக.'), 'medium', [
      [t('20 N = limiting friction', '20 N = සීමාකාරී ඝර්ෂණය', '20 N = எல்லை உராய்வு'), t('The largest static friction, just before it slips.', 'ලිස්සීමට මොහොතකට පෙර විශාලතම ස්ථිතික ඝර්ෂණය.', 'வழுக்குவதற்குச் சற்று முன்னுள்ள அதிக நிலையியல் உராய்வு.'), THINK],
      [t('14 N = dynamic (kinetic) friction', '14 N = ගතික ඝර්ෂණය', '14 N = இயக்க உராய்வு'), t('Once moving, friction is a little less.', 'චලනය වූ පසු ඝර්ෂණය මඳක් අඩුය.', 'நகர்ந்த பின் உராய்வு சற்றுக் குறைவு.'), ANS]]),
    E(t('If you push the same block with 10 N, how big is the friction?', 'එම කුට්ටියම 10 N න් තල්ලු කළහොත් ඝර්ෂණය කොපමණද?', 'அதே குற்றியை 10 N இல் தள்ளினால் உராய்வு எவ்வளவு?'), 'easy', [
      [t('10 N < 20 N → no motion', '10 N < 20 N → චලනය නැත', '10 N < 20 N → இயக்கம் இல்லை'), '', THINK],
      [t('static friction = 10 N', 'ස්ථිතික ඝර්ෂණය = 10 N', 'நிலையியல் உராய்வு = 10 N'), t('Static friction matches the push up to its limit.', 'ස්ථිතික ඝර්ෂණය සීමාව දක්වා තල්ලුවට සමාන වේ.', 'நிலையியல் உராய்வு எல்லை வரை தள்ளலுக்குச் சமனாகும்.'), ANS]])]},
  's10-5-3': { ex: [
    E(t('A brick needs 12 N to slide. Two identical bricks stacked need how much (same surface)?', 'ගඩොලක් ලිස්සීමට 12 N අවශ්‍යයි. සමාන ගඩොල් දෙකක් ගොඩ ගැසූ විට (එකම පෘෂ්ඨය) කොපමණ අවශ්‍යද?', 'ஒரு செங்கல் வழுக்க 12 N தேவை. ஒரே மாதிரியான இரண்டு அடுக்கினால் (அதே மேற்பரப்பு) எவ்வளவு?'), 'medium', [
      [t('limiting friction ∝ normal reaction', 'සීමාකාරී ඝර්ෂණය ∝ අභිලම්බ ප්‍රතික්‍රියාව', 'எல்லை உராய்வு ∝ செங்குத்து மறுதாக்கம்'), '', RULE],
      [t('weight doubles → friction doubles: 24 N', 'බර දෙගුණ වේ → ඝර්ෂණය දෙගුණ වේ: 24 N', 'நிறை இருமடங்கு → உராய்வு இருமடங்கு: 24 N'), '', ANS]]),
    E(t('The brick is turned onto its smaller face. Does the friction change?', 'ගඩොල එහි කුඩා මුහුණත මතට හරවයි. ඝර්ෂණය වෙනස් වේද?', 'செங்கல் சிறிய முகத்தில் திருப்பப்படுகிறது. உராய்வு மாறுமா?'), 'medium', [
      [t('same weight, same surfaces', 'එකම බර, එකම පෘෂ්ඨ', 'அதே நிறை, அதே மேற்பரப்புகள்'), '', THINK],
      [t('no: friction does not depend on contact area', 'නැත: ඝර්ෂණය ස්පර්ශ ක්ෂේත්‍රඵලය මත රඳා නොපවතී', 'இல்லை: உராய்வு தொடுகைப் பரப்பில் தங்கியிருக்காது'), '', ANS]])]},
  's10-5-4': { ex: [
    E(t('Give two ways friction is reduced in a bicycle and one place it is useful.', 'බයිසිකලයක ඝර්ෂණය අඩු කරන ක්‍රම දෙකක් සහ එය ප්‍රයෝජනවත් තැනක් දෙන්න.', 'துவிச்சக்கரவண்டியில் உராய்வைக் குறைக்கும் இரு வழிகளும் அது பயனுள்ள ஓர் இடமும் தருக.'), 'easy', [
      [t('ball bearings in the wheels', 'රෝදවල බෝල බෙයාරිං', 'சக்கரங்களில் பந்துத் தாங்கிகள்'), '', THINK],
      [t('oil on the chain', 'දම්වැලට තෙල්', 'சங்கிலிக்கு எண்ணெய்'), '', THINK],
      [t('useful: brakes and tyre grip', 'ප්‍රයෝජනවත්: තිරිංග සහ ටයර් ග්‍රහණය', 'பயன்: தடுப்புகளும் ரயர்ப் பிடிப்பும்'), '', ANS]])]},

  /* ---- 6. The cell ---- */
  's10-6-1': { ex: [
    E(t('State the cell theory in three points.', 'සෛල වාදය කරුණු තුනකින් ප්‍රකාශ කරන්න.', 'கலக் கொள்கையை மூன்று கருத்துகளில் கூறுக.'), 'easy', [
      [t('all living things are made of cells', 'සියලු ජීවීන් සෛලවලින් සෑදී ඇත', 'எல்லா உயிரினங்களும் கலங்களால் ஆனவை'), '', THINK],
      [t('the cell is the basic unit of structure and function', 'සෛලය ව්‍යුහයේ සහ ක්‍රියාකාරිත්වයේ මූලික ඒකකයයි', 'கலம் கட்டமைப்பு, தொழிற்பாட்டின் அடிப்படை அலகு'), '', THINK],
      [t('new cells come only from existing cells', 'නව සෛල පවතින සෛලවලින් පමණක් සෑදේ', 'புதிய கலங்கள் இருக்கும் கலங்களிலிருந்தே வரும்'), '', ANS]]),
    E(t('A cell is 0.02 mm long. A microscope magnifies 400 times. How long does it look?', 'සෛලයක දිග 0.02 mm. අන්වීක්ෂයක් 400 ගුණයකින් විශාලනය කරයි. එය කොපමණ දිගට පෙනේද?', 'ஒரு கலம் 0.02 mm நீளம். நுணுக்குக்காட்டி 400 மடங்கு உருப்பெருக்கும். எவ்வளவு நீளமாகத் தெரியும்?'), 'medium', [
      [t('image size = real size × magnification', 'ප්‍රතිබිම්බ ප්‍රමාණය = සැබෑ ප්‍රමාණය × විශාලනය', 'விம்பப் பருமன் = உண்மைப் பருமன் × உருப்பெருக்கம்'), '', RULE],
      ['= 0.02 × 400 = 8 mm', '', ANS]])]},
  's10-6-2': { ex: [
    E(t('A cell has a cell wall, chloroplasts and a large vacuole. Plant or animal cell?', 'සෛලයක සෛල බිත්තියක්, හරිතලව සහ විශාල රික්තකයක් ඇත. ශාක සෛලයක්ද සත්ත්ව සෛලයක්ද?', 'ஒரு கலத்தில் கலச்சுவர், பச்சையவுருமணிகள், பெரிய புன்வெற்றிடம். தாவரக் கலமா விலங்குக் கலமா?'), 'easy', [
      [t('cell wall + chloroplasts + large vacuole', 'සෛල බිත්තිය + හරිතලව + විශාල රික්තකය', 'கலச்சுவர் + பச்சையவுருமணி + பெரிய புன்வெற்றிடம்'), t('Animal cells have none of these.', 'සත්ත්ව සෛලවල මේ කිසිවක් නැත.', 'விலங்குக் கலங்களில் இவை எதுவும் இல்லை.'), THINK],
      [t('plant cell', 'ශාක සෛලයකි', 'தாவரக் கலம்'), '', ANS]]),
    E(t('Why do root hair cells have no chloroplasts?', 'මූල කේශ සෛලවල හරිතලව නැත්තේ ඇයි?', 'வேர்மயிர்க் கலங்களில் பச்சையவுருமணி இல்லாதது ஏன்?'), 'medium', [
      [t('roots are underground → no light', 'මුල් පොළොව යට → ආලෝකය නැත', 'வேர்கள் நிலத்தின் கீழ் → ஒளி இல்லை'), '', THINK],
      [t('no photosynthesis there, so chloroplasts are not needed', 'එහි ප්‍රභාසංස්ලේෂණය නැත; එබැවින් හරිතලව අවශ්‍ය නැත', 'அங்கு ஒளித்தொகுப்பு இல்லை; பச்சையவுருமணி தேவையில்லை'), '', SO]])]},
  's10-6-3': { ex: [
    E(t('Muscle cells have many mitochondria. Why?', 'පේශි සෛලවල මයිටොකොන්ඩ්‍රියා බොහොමයක් ඇත. ඇයි?', 'தசைக் கலங்களில் பல இழைமணிகள் உள்ளன. ஏன்?'), 'medium', [
      [t('mitochondria → respiration → energy (ATP)', 'මයිටොකොන්ඩ්‍රියා → ශ්වසනය → ශක්තිය (ATP)', 'இழைமணி → சுவாசம் → சக்தி (ATP)'), '', RULE],
      [t('muscles contract and need much energy', 'පේශි සංකෝචනය වන අතර ශක්තිය බොහෝ අවශ්‍යයි', 'தசைகள் சுருங்கும், அதிக சக்தி தேவை'), '', ANS]]),
    E(t('Match: ribosome, nucleus, cell membrane → controls entry, makes proteins, holds DNA.', 'ගළපන්න: රයිබසෝමය, න්‍යෂ්ටිය, සෛල පටලය → ඇතුළුවීම පාලනය, ප්‍රෝටීන සෑදීම, DNA දැරීම.', 'பொருத்துக: இரைபோசோம், கரு, கலமென்சவ்வு → உள்நுழைவைக் கட்டுப்படுத்தல், புரதம் செய்தல், DNA தாங்கல்.'), 'easy', [
      [t('ribosome → makes proteins', 'රයිබසෝමය → ප්‍රෝටීන සාදයි', 'இரைபோசோம் → புரதம் செய்யும்'), '', LINK],
      [t('nucleus → holds DNA, controls the cell', 'න්‍යෂ්ටිය → DNA දරයි, සෛලය පාලනය කරයි', 'கரு → DNA தாங்கும், கலத்தைக் கட்டுப்படுத்தும்'), '', LINK],
      [t('membrane → controls what enters and leaves', 'පටලය → ඇතුළු වන සහ පිට වන දේ පාලනය කරයි', 'மென்சவ்வு → உள்ளே வெளியே செல்வதைக் கட்டுப்படுத்தும்'), '', ANS]])]},
  's10-6-4': { ex: [
    E(t('A cell with 46 chromosomes divides by mitosis. How many chromosomes in each daughter cell?', 'වර්ණදේහ 46 ක් ඇති සෛලයක් අනූනනයෙන් බෙදේ. එක් එක් දුහිතෘ සෛලයේ වර්ණදේහ කීයද?', '46 நிறமூர்த்தங்களுள்ள கலம் இழையுருப்பிரிவால் பிரிகிறது. ஒவ்வொரு மகட்கலத்திலும் எத்தனை?'), 'easy', [
      [t('mitosis → identical copies', 'අනූනනය → සර්වසම පිටපත්', 'இழையுருப்பிரிவு → ஒத்த பிரதிகள்'), '', RULE],
      [t('46 each (2 cells)', 'එකකට 46 (සෛල 2)', 'ஒவ்வொன்றிலும் 46 (2 கலங்கள்)'), '', ANS]]),
    E(t('A cell with 46 chromosomes divides by meiosis. How many cells form and how many chromosomes each?', 'වර්ණදේහ 46 ක් ඇති සෛලයක් ඌනනයෙන් බෙදේ. සෛල කීයක් සෑදේද, එක එකක වර්ණදේහ කීයද?', '46 நிறமூர்த்தக் கலம் ஒடுக்கற்பிரிவால் பிரிகிறது. எத்தனை கலங்கள், ஒவ்வொன்றிலும் எத்தனை?'), 'medium', [
      [t('meiosis → 4 cells, half the number', 'ඌනනය → සෛල 4, අඩක්', 'ஒடுக்கற்பிரிவு → 4 கலங்கள், அரைவாசி'), '', RULE],
      ['46 ÷ 2 = 23', t('Gametes need half, so fertilisation gives 46 again.', 'ජන්මාණුවලට අඩක් අවශ්‍යයි; එවිට සංසේචනයෙන් නැවත 46 ලැබේ.', 'புணரிகளுக்கு அரைவாசி; கருக்கட்டலில் மீண்டும் 46.'), ANS]])]},

  /* ---- 7. Mole (non-formula sections) ---- */
  's10-7-1': { ex: [
    E(t('What does “the relative atomic mass of magnesium is 24” mean?', '“මැග්නීසියම්වල සාපේක්ෂ පරමාණුක ස්කන්ධය 24” යන්නෙහි තේරුම කුමක්ද?', '“மக்னீசியத்தின் சார் அணுத்திணிவு 24” என்பதன் பொருள் என்ன?'), 'easy', [
      [t('compared with 1/12 of a carbon-12 atom', 'කාබන්-12 පරමාණුවක 1/12 සමඟ සසඳා', 'காபன்-12 அணுவின் 1/12 உடன் ஒப்பிட்டு'), '', RULE],
      [t('an Mg atom is 24 times heavier than 1/12 of a ¹²C atom', 'Mg පරමාණුවක් ¹²C පරමාණුවක 1/12 ට වඩා 24 ගුණයක් බරයි', 'Mg அணு ¹²C அணுவின் 1/12 ஐ விட 24 மடங்கு கனமானது'), t('It has no unit: it is a ratio.', 'එයට ඒකකයක් නැත: එය අනුපාතයකි.', 'அதற்கு அலகு இல்லை: அது ஒரு விகிதம்.'), ANS]]),
    E(t('Mg = 24 and C = 12. How many carbon atoms have the same mass as 3 magnesium atoms?', 'Mg = 24 සහ C = 12. මැග්නීසියම් පරමාණු 3 ක ස්කන්ධයට සමාන කාබන් පරමාණු කීයද?', 'Mg = 24, C = 12. 3 மக்னீசிய அணுக்களின் திணிவுக்குச் சமமான காபன் அணுக்கள் எத்தனை?'), 'medium', [
      ['3 × 24 = 72', '', WORK],
      ['72 ÷ 12 = 6', '', ANS]])]},
  's10-7-2': { ex: [
    E(t('Find the relative molecular mass of CO₂ (C = 12, O = 16).', 'CO₂ හි සාපේක්ෂ අණුක ස්කන්ධය සොයන්න (C = 12, O = 16).', 'CO₂ இன் சார் மூலக்கூற்றுத் திணிவு காண்க (C = 12, O = 16).'), 'easy', [
      ['Mr = 12 + 2 × 16', '', SUB],
      ['Mr = 44', '', ANS]]),
    E(t('Find the relative formula mass of CaCO₃ (Ca = 40, C = 12, O = 16).', 'CaCO₃ හි සාපේක්ෂ සූත්‍ර ස්කන්ධය සොයන්න (Ca = 40, C = 12, O = 16).', 'CaCO₃ இன் சார் சூத்திரத் திணிவு காண்க (Ca = 40, C = 12, O = 16).'), 'medium', [
      ['40 + 12 + 3 × 16', t('Count each atom: 1 Ca, 1 C, 3 O.', 'සෑම පරමාණුවක්ම ගණන් කරන්න: Ca 1, C 1, O 3.', 'ஒவ்வொரு அணுவையும் எண்ணுக: Ca 1, C 1, O 3.'), SUB],
      ['= 40 + 12 + 48 = 100', '', ANS]])]},

  /* ---- 8. Characteristics of organisms ---- */
  's10-8-1': { ex: [
    E(t('Put in order from smallest: organ, cell, organism, tissue, organ system.', 'කුඩාම සිට පිළිවෙළට තබන්න: ඉන්ද්‍රිය, සෛලය, ජීවියා, පටකය, ඉන්ද්‍රිය පද්ධතිය.', 'சிறியதிலிருந்து ஒழுங்குபடுத்துக: அங்கம், கலம், அங்கி, இழையம், அங்கத்தொகுதி.'), 'easy', [
      [t('cell → tissue → organ → organ system → organism', 'සෛලය → පටකය → ඉන්ද්‍රිය → ඉන්ද්‍රිය පද්ධතිය → ජීවියා', 'கலம் → இழையம் → அங்கம் → அங்கத்தொகுதி → அங்கி'), t('Similar cells make a tissue; tissues make an organ.', 'සමාන සෛල පටකයක් සාදයි; පටක ඉන්ද්‍රියයක් සාදයි.', 'ஒத்த கலங்கள் இழையம்; இழையங்கள் அங்கம்.'), ANS]]),
    E(t('Is a mushroom autotrophic or heterotrophic? Explain.', 'හතු ස්වයංපෝෂීද විෂමපෝෂීද? පැහැදිලි කරන්න.', 'காளான் தற்போசணையா பிறபோசணையா? விளக்குக.'), 'medium', [
      [t('no chlorophyll → cannot make food', 'හරිතප්‍රද නැත → ආහාර සෑදිය නොහැක', 'பச்சையம் இல்லை → உணவு தயாரிக்க முடியாது'), '', THINK],
      [t('feeds on dead matter → heterotrophic (saprophytic)', 'මළ ද්‍රව්‍ය මත යැපේ → විෂමපෝෂී (මෘතෝපජීවී)', 'இறந்த பொருளில் வாழும் → பிறபோசணை (அழுகல்வளரி)'), '', ANS]])]},
  's10-8-2': { ex: [
    E(t('Write the word equation for aerobic respiration.', 'ස්වායු ශ්වසනය සඳහා වචන සමීකරණය ලියන්න.', 'காற்றுச் சுவாசத்துக்கான சொற் சமன்பாட்டை எழுதுக.'), 'easy', [
      [t('glucose + oxygen → carbon dioxide + water + energy', 'ග්ලූකෝස් + ඔක්සිජන් → කාබන් ඩයොක්සයිඩ් + ජලය + ශක්තිය', 'குளுக்கோசு + ஒட்சிசன் → காபனீரொட்சைட்டு + நீர் + சக்தி'), '', ANS]]),
    E(t('Why do athletes’ muscles ache after a hard sprint?', 'දැඩි වේග දිවීමකින් පසු ක්‍රීඩකයන්ගේ පේශි රිදෙන්නේ ඇයි?', 'கடும் விரைவோட்டத்தின் பின் வீரர்களின் தசைகள் வலிப்பது ஏன்?'), 'medium', [
      [t('oxygen runs short → anaerobic respiration', 'ඔක්සිජන් ප්‍රමාණවත් නැත → නිර්වායු ශ්වසනය', 'ஒட்சிசன் போதாது → காற்றில்லாச் சுவாசம்'), '', THINK],
      [t('glucose → lactic acid builds up', 'ග්ලූකෝස් → ලැක්ටික් අම්ලය එකතු වේ', 'குளுக்கோசு → இலற்றிக்கமிலம் சேரும்'), '', LINK],
      [t('lactic acid causes the ache (oxygen debt)', 'ලැක්ටික් අම්ලය වේදනාව ඇති කරයි (ඔක්සිජන් ණය)', 'இலற்றிக்கமிலம் வலியை ஏற்படுத்தும் (ஒட்சிசன் கடன்)'), '', ANS]])]},
  's10-8-3': { ex: [
    E(t('You touch a hot pan and pull your hand away. Trace the reflex arc.', 'ඔබ උණු භාජනයක් ස්පර්ශ කර අත ඉවතට ගනී. ප්‍රතීක චාපය අනුගමනය කරන්න.', 'சூடான சட்டியைத் தொட்டுக் கையை இழுக்கிறீர். தெறிவில்லைப் பின்பற்றுக.'), 'medium', [
      [t('receptor in the skin', 'සමේ ප්‍රතිග්‍රාහකය', 'தோலிலுள்ள வாங்கி'), '', THINK],
      [t('→ sensory neuron → spinal cord (relay) → motor neuron', '→ සංවේදක නියුරෝනය → සුෂුම්නාව (සම්බන්ධක) → චාලක නියුරෝනය', '→ புலன் நரம்பு → முண்ணாண் (இடைத்தொடர்பு) → இயக்க நரம்பு'), '', LINK],
      [t('→ arm muscle contracts (effector)', '→ බාහු පේශිය සංකෝචනය වේ (කාරකය)', '→ கைத்தசை சுருங்கும் (விளைவுகாட்டி)'), t('The brain is not needed first, so it is very fast.', 'පළමුව මොළය අවශ්‍ය නැති නිසා එය ඉතා වේගවත් ය.', 'முதலில் மூளை தேவையில்லை; எனவே மிக விரைவு.'), ANS]]),
    E(t('A plant shoot bends towards a window. What is this response called?', 'ශාක ප්‍රරෝහයක් ජනේලය දෙසට නැමේ. මෙම ප්‍රතිචාරය හඳුන්වන්නේ කුමක්ද?', 'தாவரத் தண்டு யன்னலை நோக்கி வளைகிறது. இத்துலங்கல் என்ன?'), 'easy', [
      [t('stimulus = light from one side', 'උත්තේජය = එක් පැත්තක ආලෝකය', 'தூண்டல் = ஒரு பக்க ஒளி'), '', THINK],
      [t('positive phototropism (auxin)', 'ධන ප්‍රභානුවර්තනය (ඔක්සින්)', 'நேர் ஒளித்திருப்பம் (ஒட்சின்)'), '', ANS]])]},
  's10-8-4': { ex: [
    E(t('A potato sprouts from its eyes. Is this sexual or asexual reproduction?', 'අර්තාපල් එහි ඇස්වලින් පැළ වේ. මෙය ලිංගිකද අලිංගිකද?', 'உருளைக்கிழங்கு அதன் கண்களிலிருந்து முளைக்கிறது. இது இலிங்கமா இலிங்கமில்லாததா?'), 'easy', [
      [t('one parent, no gametes', 'එක් දෙමාපියෙක්, ජන්මාණු නැත', 'ஒரு பெற்றோர், புணரி இல்லை'), '', THINK],
      [t('asexual (vegetative); offspring are identical', 'අලිංගික (වර්ධක); දරුවන් සර්වසම ය', 'இலிங்கமில்லாத (பதியம்); சந்ததி ஒத்தவை'), '', ANS]]),
    E(t('Give one advantage and one disadvantage of sexual reproduction.', 'ලිංගික ප්‍රජනනයේ එක් වාසියක් සහ එක් අවාසියක් දෙන්න.', 'இலிங்க இனப்பெருக்கத்தின் ஒரு நன்மையும் ஒரு தீமையும் தருக.'), 'medium', [
      [t('advantage: variation → better survival when conditions change', 'වාසිය: විචලනය → තත්ත්ව වෙනස් වන විට වඩා හොඳ පැවැත්ම', 'நன்மை: மாறல் → நிலைமை மாறும்போது சிறந்த பிழைப்பு'), '', THINK],
      [t('disadvantage: needs two parents, slower', 'අවාසිය: දෙමාපියන් දෙදෙනෙක් අවශ්‍යයි, මන්දගාමී', 'தீமை: இரு பெற்றோர் தேவை, மெதுவானது'), '', ANS]])]}
  });
})();
