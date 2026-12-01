/* Worked examples for Grade 11 Science. All original. Format as in exsci10a.js. */
(function () {
  const S = window.OL.sci;
  const t = (e, s, ta) => [e, s, ta];
  const E = (q, lv, st) => ({ q, lv, st });
  const GIV = t('Given', 'දී ඇත', 'தரப்பட்டது'), RULE = t('Rule', 'නියමය', 'விதி'), SUB = t('Substitute', 'ආදේශය', 'பிரதியீடு'), WORK = t('Work out', 'ගණනය', 'கணிப்பு'),
    ANS = t('Answer', 'පිළිතුර', 'விடை'), THINK = t('Look', 'බලන්න', 'பார்க்க'), LINK = t('Link', 'සම්බන්ධය', 'இணைப்பு'), SO = t('Conclude', 'නිගමනය', 'முடிவு');

  S.more({
  /* ---- 1. Tissues ---- */
  's11-1-1': { ex: [
    E(t('Which plant tissue carries water up from the roots, and which carries food?', 'මුල්වල සිට ජලය ඉහළට ගෙන යන ශාක පටකය සහ ආහාර ගෙන යන පටකය කුමක්ද?', 'வேரிலிருந்து நீரை மேலே கொண்டு செல்லும் இழையம் எது, உணவைக் கொண்டு செல்வது எது?'), 'easy', [
      [t('water and minerals → xylem (one way, up)', 'ජලය සහ ඛනිජ → ශෛලම (එක් දිශාවකට, ඉහළට)', 'நீரும் கனியுப்பும் → காழ் (ஒரு திசை, மேலே)'), '', LINK],
      [t('food (sugars) → phloem (both ways)', 'ආහාර (සීනි) → ප්ලෝයමය (දෙපැත්තටම)', 'உணவு (வெல்லம்) → உரியம் (இருதிசை)'), '', ANS]]),
    E(t('Why does a plant grow taller only at its tips?', 'ශාකයක් උසට වැඩෙන්නේ එහි අග්‍රවල පමණක් ඇයි?', 'தாவரம் நுனிகளில் மட்டும் உயரமாக வளர்வது ஏன்?'), 'medium', [
      [t('apical meristem at shoot and root tips', 'ප්‍රරෝහ සහ මූල අග්‍රවල අග්‍රස්ථ විභාජක පටකය', 'தண்டு, வேர் நுனிகளில் நுனிப் பிரியிழையம்'), '', THINK],
      [t('only meristem cells keep dividing', 'විභාජක සෛල පමණක් බෙදෙමින් පවතී', 'பிரியிழையக் கலங்கள் மட்டும் தொடர்ந்து பிரியும்'), '', ANS]])]},
  's11-1-2': { ex: [
    E(t('Name the animal tissue: (a) lines the gut, (b) carries messages, (c) moves bones.', 'සත්ත්ව පටකය නම් කරන්න: (a) ආහාර මාර්ගය ආවරණය කරයි, (b) පණිවිඩ ගෙන යයි, (c) අස්ථි චලනය කරයි.', 'விலங்கு இழையத்தைப் பெயரிடுக: (a) உணவுக்கால்வாயை மூடும், (b) செய்தி கடத்தும், (c) எலும்புகளை அசைக்கும்.'), 'easy', [
      [t('(a) epithelial (b) nervous (c) skeletal muscle', '(a) අපිච්ඡද (b) ස්නායු (c) කංකාල පේශි', '(a) மேலணி (b) நரம்பு (c) வன்கூட்டுத் தசை'), '', ANS]]),
    E(t('Blood is a connective tissue. Why?', 'රුධිරය සම්බන්ධක පටකයකි. ඇයි?', 'குருதி இணைப்பிழையம். ஏன்?'), 'medium', [
      [t('cells in a liquid matrix (plasma)', 'ද්‍රව පූරකයක (ප්ලාස්මාව) සෛල', 'திரவத் தாயத்தில் (முதலுரு) கலங்கள்'), '', THINK],
      [t('it links all parts of the body by transport', 'එය පරිවහනයෙන් දේහයේ සියලු කොටස් සම්බන්ධ කරයි', 'கடத்தலால் உடலின் எல்லாப் பகுதிகளையும் இணைக்கும்'), '', ANS]])]},

  /* ---- 2. Photosynthesis ---- */
  's11-2-1': { ex: [
    E(t('A plant makes oxygen faster when a lamp is moved closer, then stops increasing. Explain.', 'ලාම්පුව ළං කළ විට ශාකය ඔක්සිජන් වේගයෙන් සාදයි, පසුව වැඩි වීම නවතී. පැහැදිලි කරන්න.', 'விளக்கை அருகே கொண்டுவரும்போது தாவரம் ஒட்சிசனை விரைவாக்குகிறது, பின் அதிகரிப்பு நின்றுவிடுகிறது. விளக்குக.'), 'medium', [
      [t('more light → faster photosynthesis', 'වැඩි ආලෝකය → වේගවත් ප්‍රභාසංස්ලේෂණය', 'அதிக ஒளி → விரைவான ஒளித்தொகுப்பு'), '', THINK],
      [t('then CO₂ or temperature limits the rate', 'පසුව CO₂ හෝ උෂ්ණත්වය ශීඝ්‍රතාව සීමා කරයි', 'பின் CO₂ அல்லது வெப்பநிலை வீதத்தைக் கட்டுப்படுத்தும்'), t('The factor in shortest supply is the limiting factor.', 'අඩුවෙන්ම ඇති සාධකය සීමාකාරී සාධකයයි.', 'மிகக் குறைவாக உள்ள காரணி எல்லைக் காரணி.'), ANS]]),
    E(t('Why do greenhouse farmers add CO₂ and keep it warm?', 'හරිතාගාර ගොවීන් CO₂ එක් කර උණුසුම තබා ගන්නේ ඇයි?', 'பசுமைக்குடில் விவசாயிகள் CO₂ சேர்த்து வெப்பமாக வைப்பது ஏன்?'), 'easy', [
      [t('to remove limiting factors → faster growth, bigger yield', 'සීමාකාරී සාධක ඉවත් කිරීමට → වේගවත් වර්ධනය, වැඩි අස්වැන්න', 'எல்லைக் காரணிகளை நீக்க → விரைவான வளர்ச்சி, அதிக விளைச்சல்'), '', ANS]])]},
  's11-2-2': { ex: [
    E(t('A leaf kept in the dark for 2 days gives no colour with iodine. Why?', 'දින 2 ක් අඳුරේ තැබූ පත්‍රයක් අයඩින් සමඟ වර්ණයක් නොදෙයි. ඇයි?', 'இரண்டு நாள் இருட்டில் வைத்த இலை அயடினுடன் நிறம் தரவில்லை. ஏன்?'), 'medium', [
      [t('no light → no photosynthesis → no new starch', 'ආලෝකය නැත → ප්‍රභාසංස්ලේෂණය නැත → නව පිෂ්ටය නැත', 'ஒளி இல்லை → ஒளித்தொகுப்பு இல்லை → புதிய மாப்பொருள் இல்லை'), '', THINK],
      [t('stored starch was used up (destarched)', 'ගබඩා පිෂ්ටය භාවිත වී අවසන් (පිෂ්ට ඉවත් කළ)', 'சேமித்த மாப்பொருள் தீர்ந்தது (மாப்பொருள் நீக்கப்பட்டது)'), '', ANS]]),
    E(t('Write the word equation for photosynthesis.', 'ප්‍රභාසංස්ලේෂණයේ වචන සමීකරණය ලියන්න.', 'ஒளித்தொகுப்பின் சொற் சமன்பாட்டை எழுதுக.'), 'easy', [
      [t('carbon dioxide + water → glucose + oxygen (light, chlorophyll)', 'කාබන් ඩයොක්සයිඩ් + ජලය → ග්ලූකෝස් + ඔක්සිජන් (ආලෝකය, හරිතප්‍රද)', 'காபனீரொட்சைட்டு + நீர் → குளுக்கோசு + ஒட்சிசன் (ஒளி, பச்சையம்)'), '', ANS]])]},
  's11-2-3': { ex: [
    E(t('Give three reasons photosynthesis matters to humans.', 'ප්‍රභාසංස්ලේෂණය මිනිසුන්ට වැදගත් වීමට හේතු තුනක් දෙන්න.', 'ஒளித்தொகுப்பு மனிதருக்கு முக்கியமானதற்கு மூன்று காரணங்கள்.'), 'easy', [
      [t('food for all food chains', 'සියලු ආහාර දාමවලට ආහාර', 'எல்லா உணவுச் சங்கிலிகளுக்கும் உணவு'), '', THINK],
      [t('oxygen to breathe', 'ආශ්වාසයට ඔක්සිජන්', 'சுவாசிக்க ஒட்சிசன்'), '', THINK],
      [t('removes CO₂; gave us fossil fuels', 'CO₂ ඉවත් කරයි; පොසිල ඉන්ධන ලබා දුන්නේය', 'CO₂ ஐ அகற்றும்; சுவட்டு எரிபொருள்களைத் தந்தது'), '', ANS]])]},

  /* ---- 3. Mixtures (non-formula) ---- */
  's11-3-1': { ex: [
    E(t('Classify: salt water, muddy water, milk, air.', 'වර්ග කරන්න: ලුණු ජලය, මඩ ජලය, කිරි, වාතය.', 'வகைப்படுத்துக: உப்பு நீர், சேற்று நீர், பால், வளி.'), 'medium', [
      [t('salt water, air → solutions (homogeneous)', 'ලුණු ජලය, වාතය → ද්‍රාවණ (සමජාතීය)', 'உப்பு நீர், வளி → கரைசல்கள் (ஒரேவிதம்)'), '', THINK],
      [t('muddy water → suspension', 'මඩ ජලය → අවලම්බනය', 'சேற்று நீர் → தொங்கல்'), '', THINK],
      [t('milk → colloid', 'කිරි → කොලොයිඩය', 'பால் → கூழ்'), t('Colloid particles are too small to settle but scatter light.', 'කොලොයිඩ අංශු තැන්පත් වීමට තරම් විශාල නැති නමුත් ආලෝකය විසුරුවයි.', 'கூழ்த் துணிக்கைகள் படியாது, ஆனால் ஒளியைச் சிதறடிக்கும்.'), ANS]])]},
  's11-3-3': { ex: [
    E(t('Choose a method to separate: (a) sand from water, (b) salt from water, (c) pure water from sea water, (d) inks in a pen.', 'වෙන් කිරීමට ක්‍රමයක් තෝරන්න: (a) ජලයෙන් වැලි, (b) ජලයෙන් ලුණු, (c) මුහුදු ජලයෙන් පිරිසිදු ජලය, (d) පෑනක තීන්ත.', 'பிரிக்கும் முறையைத் தெரிவுசெய்க: (a) நீரிலிருந்து மணல், (b) நீரிலிருந்து உப்பு, (c) கடல்நீரிலிருந்து தூய நீர், (d) பேனையின் மைகள்.'), 'medium', [
      [t('(a) filtration (b) evaporation', '(a) පෙරීම (b) වාෂ්පීකරණය', '(a) வடிகட்டல் (b) ஆவியாக்கல்'), '', LINK],
      [t('(c) distillation (d) chromatography', '(c) ආසවනය (d) වර්ණලේඛ ශිල්පය', '(c) காய்ச்சிவடித்தல் (d) நிறப்பகுப்பு'), '', ANS]]),
    E(t('Why is fractional distillation used to separate ethanol from water?', 'ජලයෙන් එතනෝල් වෙන් කිරීමට භාගික ආසවනය භාවිත කරන්නේ ඇයි?', 'நீரிலிருந்து எதனோலைப் பிரிக்கப் பகுதிபடக் காய்ச்சிவடித்தல் ஏன்?'), 'hard', [
      [t('both are liquids that mix', 'දෙකම මිශ්‍ර වන ද්‍රව වේ', 'இரண்டும் கலக்கும் திரவங்கள்'), '', THINK],
      [t('boiling points differ: 78 °C and 100 °C', 'තාපාංක වෙනස්: 78 °C සහ 100 °C', 'கொதிநிலைகள் வேறு: 78 °C, 100 °C'), '', LINK],
      [t('ethanol boils off first and is condensed', 'එතනෝල් මුලින් නටා ඝනීභවනය කෙරේ', 'எதனோல் முதலில் கொதித்து ஒடுக்கப்படும்'), '', ANS]])]},

  /* ---- 4. Waves ---- */
  's11-4-1': { ex: [
    E(t('A wave has frequency 5 Hz and wavelength 2 m. Find its speed.', 'තරංගයක සංඛ්‍යාතය 5 Hz සහ තරංග ආයාමය 2 m වේ. වේගය සොයන්න.', 'ஒரு அலையின் மீடிறன் 5 Hz, அலைநீளம் 2 m. கதி காண்க.'), 'easy', [
      ['v = fλ', '', RULE],
      ['v = 5 × 2 = 10 m s⁻¹', '', ANS]]),
    E(t('A slinky is pushed back and forth along its length. Transverse or longitudinal?', 'ස්ලින්කියක් එහි දිග ඔස්සේ ඉදිරියට සහ පසුපසට තල්ලු කරයි. තීර්යක්ද අන්වායාමද?', 'சுருள்வில் அதன் நீளவழியே முன்பின் தள்ளப்படுகிறது. குறுக்கலையா நெட்டலையா?'), 'medium', [
      [t('coils move parallel to the wave direction', 'දඟර තරංග දිශාවට සමාන්තරව චලනය වේ', 'சுருள்கள் அலைத் திசைக்குச் சமாந்தரமாக அசையும்'), '', THINK],
      [t('longitudinal (compressions and rarefactions)', 'අන්වායාම (සම්පීඩන සහ විරලන)', 'நெட்டலை (நெருக்கங்கள், ஐதாக்கங்கள்)'), '', ANS]])]},
  's11-4-2': { ex: [
    E(t('Order these by wavelength, longest first: X-rays, radio, visible light, microwaves.', 'තරංග ආයාමය අනුව, දිගම මුලින් පිළිවෙළට: X-කිරණ, රේඩියෝ, දෘශ්‍ය ආලෝකය, ක්ෂුද්‍ර තරංග.', 'அலைநீளப்படி, நீளமானது முதலில்: X-கதிர், வானொலி, கட்புலனொளி, நுண்ணலை.'), 'medium', [
      [t('radio > microwaves > visible > X-rays', 'රේඩියෝ > ක්ෂුද්‍ර තරංග > දෘශ්‍ය > X-කිරණ', 'வானொலி > நுண்ணலை > கட்புலன் > X-கதிர்'), t('Shorter wavelength means higher frequency and energy.', 'කෙටි තරංග ආයාමය යනු වැඩි සංඛ්‍යාතය සහ ශක්තියයි.', 'குறுகிய அலைநீளம் = அதிக மீடிறனும் சக்தியும்.'), ANS]]),
    E(t('Give one use and one danger of ultraviolet rays.', 'පාරජම්බුල කිරණවල එක් භාවිතයක් සහ එක් අනතුරක් දෙන්න.', 'புறஊதாக் கதிர்களின் ஒரு பயனும் ஒரு ஆபத்தும்.'), 'easy', [
      [t('use: sterilising water, forming vitamin D', 'භාවිතය: ජලය ජීවාණුහරණය, විටමින් D සෑදීම', 'பயன்: நீரைத் தொற்றுநீக்கல், விற்றமின் D'), '', THINK],
      [t('danger: sunburn, skin cancer, eye damage', 'අනතුර: හිරු දැවීම, සම පිළිකා, ඇස් හානි', 'ஆபத்து: வெயிற்காயம், தோல் புற்றுநோய், கண் பாதிப்பு'), '', ANS]])]},
  's11-4-3': { ex: [
    E(t('You see lightning and hear thunder 3 s later. Sound travels at 340 m s⁻¹. How far away is the storm?', 'ඔබ අකුණු දැක තත්පර 3 කට පසු ගිගුරුම් ඇසේ. ශබ්දය 340 m s⁻¹ න් ගමන් කරයි. කුණාටුව කොපමණ දුරින්ද?', 'மின்னலைக் கண்டு 3 s பின் இடி கேட்கிறது. ஒலி 340 m s⁻¹. புயல் எவ்வளவு தூரம்?'), 'medium', [
      [t('light arrives almost instantly', 'ආලෝකය බොහෝ දුරට ක්ෂණිකව පැමිණේ', 'ஒளி கிட்டத்தட்ட உடனே வரும்'), '', THINK],
      ['d = vt = 340 × 3', '', SUB],
      ['d = 1020 m ≈ 1 km', '', ANS]]),
    E(t('A ship sends a sound pulse; the echo returns after 2 s (v = 1500 m s⁻¹ in water). How deep is the sea?', 'නැවක් ශබ්ද ස්පන්දයක් යවයි; ප්‍රතිරාවය තත්පර 2 කට පසු එයි (ජලයේ v = 1500 m s⁻¹). මුහුද කොතරම් ගැඹුරුද?', 'கப்பல் ஒலித் துடிப்பை அனுப்புகிறது; எதிரொலி 2 s இல் வருகிறது (நீரில் v = 1500 m s⁻¹). கடல் ஆழம்?'), 'hard', [
      ['2 × depth = 1500 × 2', t('The sound goes down and back up.', 'ශබ්දය පහළට ගොස් නැවත ඉහළට එයි.', 'ஒலி கீழே சென்று மீண்டும் மேலே வரும்.'), RULE],
      ['depth = 1500 m', '', ANS]])]},

  /* ---- 5. Light ---- */
  's11-5-1': { ex: [
    E(t('A ray hits a plane mirror at 35° to the normal. Find the angle of reflection.', 'කිරණයක් අභිලම්බයට 35° කින් තල දර්පණයක වදී. පරාවර්තන කෝණය සොයන්න.', 'ஒரு கதிர் செவ்வனுக்கு 35° இல் தள ஆடியில் படுகிறது. தெறிப்புக் கோணம் காண்க.'), 'easy', [
      [t('angle of incidence = angle of reflection', 'පතන කෝණය = පරාවර්තන කෝණය', 'படுகோணம் = தெறிப்புக் கோணம்'), '', RULE],
      ['= 35°', '', ANS]]),
    E(t('You stand 2 m in front of a mirror. How far are you from your image?', 'ඔබ දර්පණයක් ඉදිරියේ 2 m දුරින් සිටී. ඔබේ ප්‍රතිබිම්බයෙන් කොපමණ දුරින්ද?', 'ஆடிக்கு முன் 2 m இல் நிற்கிறீர். உங்கள் விம்பத்திலிருந்து எவ்வளவு தூரம்?'), 'medium', [
      [t('image is as far behind as you are in front', 'ප්‍රතිබිම්බය ඔබ ඉදිරියේ සිටින තරමටම පිටුපසින්', 'விம்பம் நீங்கள் முன்னிருக்கும் அளவு பின்னே'), '', RULE],
      ['2 + 2 = 4 m', '', ANS]])]},
  's11-5-2': { ex: [
    E(t('Why are convex mirrors used at bends in hilly roads?', 'කඳුකර මාර්ගවල හැරවුම්වල උත්තල දර්පණ භාවිත කරන්නේ ඇයි?', 'மலைப் பாதை வளைவுகளில் குவிவு ஆடிகள் ஏன்?'), 'easy', [
      [t('they give a wide field of view', 'ඒවා පළල් දර්ශන ක්ෂේත්‍රයක් දෙයි', 'பரந்த பார்வைப் புலம் தரும்'), '', THINK],
      [t('image is upright and smaller → see oncoming vehicles', 'ප්‍රතිබිම්බය උඩුකුරු හා කුඩායි → ඉදිරියට එන වාහන පෙනේ', 'விம்பம் நிமிர்ந்தது, சிறியது → எதிரே வரும் வாகனங்கள் தெரியும்'), '', ANS]]),
    E(t('A dentist uses a concave mirror close to a tooth. What image does he see?', 'දන්ත වෛද්‍යවරයා දතකට ළඟින් අවතල දර්පණයක් භාවිත කරයි. ඔහු දකින ප්‍රතිබිම්බය කුමක්ද?', 'பல் மருத்துவர் பல்லுக்கு அருகே குழிவு ஆடியைப் பயன்படுத்துகிறார். காணும் விம்பம்?'), 'medium', [
      [t('object inside the focal length', 'වස්තුව නාභි දුරට ඇතුළත', 'பொருள் குவியத் தூரத்துக்குள்'), '', THINK],
      [t('virtual, upright, magnified', 'අතාත්වික, උඩුකුරු, විශාලිත', 'மாய, நிமிர்ந்த, உருப்பெருத்த'), '', ANS]])]},
  's11-5-3': { ex: [
    E(t('Light goes from air into glass. Does it bend towards or away from the normal?', 'ආලෝකය වාතයේ සිට වීදුරුවට යයි. එය අභිලම්බය දෙසට නැමේද ඉවතට නැමේද?', 'ஒளி வளியிலிருந்து கண்ணாடிக்குச் செல்கிறது. செவ்வனை நோக்கியா விலகியா வளையும்?'), 'easy', [
      [t('glass is denser → light slows', 'වීදුරුව ඝනයි → ආලෝකය මන්දගාමී වේ', 'கண்ணாடி அடர்த்தியானது → ஒளி மெதுவாகும்'), '', THINK],
      [t('bends towards the normal', 'අභිලම්බය දෙසට නැමේ', 'செவ்வனை நோக்கி வளையும்'), '', ANS]]),
    E(t('Why does a pool look shallower than it really is?', 'තටාකයක් සැබෑ ගැඹුරට වඩා නොගැඹුරු ලෙස පෙනෙන්නේ ඇයි?', 'நீச்சல் குளம் உண்மையை விட ஆழம் குறைவாகத் தெரிவது ஏன்?'), 'medium', [
      [t('light from the bottom bends away from the normal at the surface', 'පතුලේ සිට එන ආලෝකය පෘෂ්ඨයේදී අභිලම්බයෙන් ඉවතට නැමේ', 'அடியிலிருந்து வரும் ஒளி மேற்பரப்பில் செவ்வனிலிருந்து விலகி வளையும்'), '', THINK],
      [t('the eye traces it back to a higher point (apparent depth)', 'ඇස එය ඉහළ ලක්ෂ්‍යයකට ආපසු සොයයි (දෘශ්‍ය ගැඹුර)', 'கண் அதை உயர்ந்த புள்ளிக்குப் பின்னோக்கிக் காணும் (தோற்ற ஆழம்)'), '', ANS]])]},
  's11-5-4': { ex: [
    E(t('A convex lens has focal length 10 cm. An object is 30 cm away. Describe the image.', 'උත්තල කාචයක නාභි දුර 10 cm. වස්තුවක් 30 cm දුරින් ඇත. ප්‍රතිබිම්බය විස්තර කරන්න.', 'குவிவு வில்லையின் குவியத் தூரம் 10 cm. பொருள் 30 cm இல். விம்பத்தை விவரிக்க.'), 'medium', [
      [t('object beyond 2f (20 cm)', 'වස්තුව 2f (20 cm) ට ඔබ්බෙන්', 'பொருள் 2f (20 cm) இற்கு அப்பால்'), '', THINK],
      [t('real, inverted, smaller, between f and 2f', 'තාත්වික, යටිකුරු, කුඩා, f සහ 2f අතර', 'உண்மை, தலைகீழ், சிறியது, f, 2f இடையே'), t('This is how a camera works.', 'කැමරාවක් ක්‍රියා කරන්නේ මෙසේය.', 'புகைப்படக் கருவி இவ்வாறே இயங்கும்.'), ANS]]),
    E(t('Which lens corrects short sight (myopia)?', 'අවිදුර දෘෂ්ටිය (myopia) නිවැරදි කරන කාචය කුමක්ද?', 'அண்மைப் பார்வையை (myopia) சரிசெய்யும் வில்லை எது?'), 'medium', [
      [t('image forms in front of the retina', 'ප්‍රතිබිම්බය දෘෂ්ටි විතානයට ඉදිරියෙන් සෑදේ', 'விம்பம் விழித்திரைக்கு முன் உருவாகும்'), '', THINK],
      [t('concave (diverging) lens', 'අවතල (අපසාරී) කාචය', 'குழிவு (விரிக்கும்) வில்லை'), '', ANS]])]},

  /* ---- 6. Human body systems ---- */
  's11-6-1': { ex: [
    E(t('Trace a piece of bread from the mouth until its starch becomes glucose in the blood.', 'පාන් කැබැල්ලක පිෂ්ටය රුධිරයේ ග්ලූකෝස් බවට පත් වන තුරු මුඛයේ සිට අනුගමනය කරන්න.', 'பாண் துண்டின் மாப்பொருள் குருதியில் குளுக்கோசாகும் வரை வாயிலிருந்து பின்பற்றுக.'), 'medium', [
      [t('mouth: salivary amylase starts starch → maltose', 'මුඛය: ලාලා ඇමයිලේස් පිෂ්ටය → මෝල්ටෝස් අරඹයි', 'வாய்: உமிழ்நீர் அமைலேசு மாப்பொருள் → மோல்ற்றோசு'), '', THINK],
      [t('small intestine: pancreatic amylase, maltase → glucose', 'කුඩා අන්ත්‍රය: අග්න්‍යාශ ඇමයිලේස්, මෝල්ටේස් → ග්ලූකෝස්', 'சிறுகுடல்: சதையி அமைலேசு, மோல்ற்றேசு → குளுக்கோசு'), '', LINK],
      [t('absorbed through villi into the blood', 'අංකුර හරහා රුධිරයට අවශෝෂණය', 'சடைமுளைகளினூடாகக் குருதிக்கு உறிஞ்சல்'), '', ANS]]),
    E(t('Why does the small intestine have villi?', 'කුඩා අන්ත්‍රයේ අංකුර ඇත්තේ ඇයි?', 'சிறுகுடலில் சடைமுளைகள் ஏன்?'), 'easy', [
      [t('huge surface area, thin walls, many capillaries → fast absorption', 'විශාල පෘෂ්ඨ ක්ෂේත්‍රඵලය, තුනී බිත්ති, බොහෝ කේශනාලිකා → වේගවත් අවශෝෂණය', 'பெரிய மேற்பரப்பு, மெல்லிய சுவர், பல மயிர்த்துளைக்குழாய்கள் → விரைவான உறிஞ்சல்'), '', ANS]])]},
  's11-6-2': { ex: [
    E(t('What happens to the diaphragm and ribs when you breathe in?', 'ඔබ ආශ්වාස කරන විට මහා ප්‍රාචීරය සහ ඉළ ඇට වලට කුමක් වේද?', 'உள்மூச்சின்போது பிரிமென்றகடுக்கும் விலாவெலும்புகளுக்கும் என்ன நடக்கும்?'), 'medium', [
      [t('diaphragm contracts and flattens', 'මහා ප්‍රාචීරය සංකෝචනය වී සමතලා වේ', 'பிரிமென்றகடு சுருங்கித் தட்டையாகும்'), '', THINK],
      [t('ribs move up and out → chest volume increases', 'ඉළ ඇට ඉහළට සහ පිටතට → පපුවේ පරිමාව වැඩි වේ', 'விலாக்கள் மேலும் வெளியும் → நெஞ்சறைக் கனவளவு கூடும்'), '', LINK],
      [t('pressure falls → air rushes in', 'පීඩනය අඩු වේ → වාතය ඇතුළු වේ', 'அமுக்கம் குறையும் → வளி உள்ளே வரும்'), '', ANS]]),
    E(t('Inhaled air has 21% oxygen; exhaled has 16%. What happened to the 5%?', 'ආශ්වාස වාතයේ ඔක්සිජන් 21% ක්; ප්‍රශ්වාස වාතයේ 16% ක්. 5% ට කුමක් වූවාද?', 'உள்ளிழுக்கும் வளியில் 21% ஒட்சிசன்; வெளியிடுவதில் 16%. 5% என்ன ஆனது?'), 'easy', [
      [t('it diffused into the blood in the alveoli for respiration', 'එය ශ්වසනය සඳහා වායු ගෝණිකාවලදී රුධිරයට විසරණය විය', 'சுவாசத்துக்காகச் சிற்றறைகளில் குருதிக்குப் பரவியது'), '', ANS]])]},
  's11-6-3': { ex: [
    E(t('Name the excretory organ for each waste: urea, CO₂, sweat.', 'එක් එක් අපද්‍රව්‍යයට බහිස්‍රාවී ඉන්ද්‍රිය නම් කරන්න: යූරියා, CO₂, දහඩිය.', 'ஒவ்வொரு கழிவுக்கும் கழிவகற்றும் அங்கத்தைப் பெயரிடுக: யூரியா, CO₂, வியர்வை.'), 'easy', [
      [t('urea → kidneys; CO₂ → lungs; sweat → skin', 'යූරියා → වකුගඩු; CO₂ → පෙනහළු; දහඩිය → සම', 'யூரியா → சிறுநீரகம்; CO₂ → நுரையீரல்; வியர்வை → தோல்'), '', ANS]]),
    E(t('Why is there no glucose in the urine of a healthy person?', 'නිරෝගී පුද්ගලයෙකුගේ මුත්‍රාවල ග්ලූකෝස් නැත්තේ ඇයි?', 'ஆரோக்கியமானவரின் சிறுநீரில் குளுக்கோசு இல்லாதது ஏன்?'), 'hard', [
      [t('glucose is filtered in the glomerulus', 'ග්ලූකෝස් ගුච්ඡිකාවේ පෙරේ', 'குளுக்கோசு கலன்கோளத்தில் வடிக்கப்படும்'), '', THINK],
      [t('then all of it is reabsorbed in the tubule', 'පසුව එය සියල්ල නාලිකාවේ නැවත අවශෝෂණය වේ', 'பின் முழுவதும் சிறுகுழாயில் மீளுறிஞ்சப்படும்'), '', ANS]])]},
  's11-6-4': { ex: [
    E(t('Trace blood from the right atrium back to the right atrium.', 'දකුණු කර්ණිකයේ සිට නැවත දකුණු කර්ණිකයට රුධිරය අනුගමනය කරන්න.', 'வலது சோணையிலிருந்து மீண்டும் வலது சோணை வரை குருதியைப் பின்பற்றுக.'), 'hard', [
      [t('RA → RV → pulmonary artery → lungs', 'දකු. කර්ණිකය → දකු. කෝෂිකාව → පුප්ඵුසීය ධමනිය → පෙනහළු', 'வ.சோணை → வ.இதயவறை → நுரையீரல் நாடி → நுரையீரல்'), '', THINK],
      [t('→ pulmonary vein → LA → LV → aorta', '→ පුප්ඵුසීය ශිරාව → වම් කර්ණිකය → වම් කෝෂිකාව → මහා ධමනිය', '→ நுரையீரல் நாளம் → இ.சோணை → இ.இதயவறை → பெருநாடி'), '', LINK],
      [t('→ body → vena cava → RA', '→ දේහය → මහා ශිරාව → දකු. කර්ණිකය', '→ உடல் → பெருநாளம் → வ.சோணை'), t('Blood passes the heart twice: double circulation.', 'රුධිරය හදවත හරහා දෙවරක් යයි: ද්විත්ව සංසරණය.', 'குருதி இதயத்தை இருமுறை கடக்கும்: இரட்டைச் சுற்றோட்டம்.'), ANS]]),
    E(t('Why is the left ventricle wall thicker than the right?', 'වම් කෝෂිකා බිත්තිය දකුණට වඩා ඝනකම් වන්නේ ඇයි?', 'இடது இதயவறைச் சுவர் வலதை விடத் தடிப்பானது ஏன்?'), 'medium', [
      [t('it pumps blood to the whole body at high pressure', 'එය අධික පීඩනයකින් මුළු දේහයටම රුධිරය පොම්ප කරයි', 'அது உயர் அமுக்கத்தில் முழு உடலுக்கும் குருதி பாய்ச்சும்'), '', ANS]])]},
  's11-6-5': { ex: [
    E(t('After a sweet meal, blood glucose rises. What does the body do?', 'පැණිරස ආහාර වේලකින් පසු රුධිර ග්ලූකෝස් ඉහළ යයි. දේහය කරන්නේ කුමක්ද?', 'இனிப்பு உணவின் பின் குருதிக் குளுக்கோசு உயர்கிறது. உடல் என்ன செய்யும்?'), 'medium', [
      [t('pancreas releases insulin', 'අග්න්‍යාශය ඉන්සියුලින් නිකුත් කරයි', 'சதையி இன்சுலினை வெளியிடும்'), '', THINK],
      [t('liver stores glucose as glycogen → level falls to normal', 'අක්මාව ග්ලූකෝස් ග්ලයිකෝජන් ලෙස ගබඩා කරයි → මට්ටම සාමාන්‍ය වේ', 'ஈரல் குளுக்கோசைக் கிளைக்கோசனாகச் சேமிக்கும் → அளவு இயல்பாகும்'), t('This is negative feedback (homeostasis).', 'මෙය සෘණ ප්‍රතිපෝෂණයයි (සමස්ථිතිය).', 'இது மறைப் பின்னூட்டம் (சமநிலைப்பேணல்).'), ANS]]),
    E(t('How does the skin cool you on a hot day?', 'උණුසුම් දිනයක සම ඔබව සිසිල් කරන්නේ කෙසේද?', 'வெப்பமான நாளில் தோல் உங்களை எவ்வாறு குளிர்விக்கும்?'), 'easy', [
      [t('sweating: evaporation takes heat', 'දහඩිය: වාෂ්පීකරණය තාපය ඉවත් කරයි', 'வியர்த்தல்: ஆவியாதல் வெப்பத்தை எடுக்கும்'), '', THINK],
      [t('vessels widen (vasodilation) → more heat lost', 'නාල පළල් වේ → වැඩි තාපයක් පිට වේ', 'குழாய்கள் விரியும் → அதிக வெப்ப இழப்பு'), '', ANS]])]},

  /* ---- 7. Acids, bases, salts ---- */
  's11-7-1': { ex: [
    E(t('Write the equation for zinc reacting with hydrochloric acid and name the gas.', 'සින්ක් හයිඩ්‍රොක්ලෝරික් අම්ලය සමඟ ප්‍රතික්‍රියාවේ සමීකරණය ලියා වායුව නම් කරන්න.', 'நாகம் ஐதரோகுளோரிக்கமிலத்துடன் தாக்கும் சமன்பாட்டை எழுதி வாயுவைப் பெயரிடுக.'), 'medium', [
      [t('metal + acid → salt + hydrogen', 'ලෝහය + අම්ලය → ලවණය + හයිඩ්‍රජන්', 'உலோகம் + அமிலம் → உப்பு + ஐதரசன்'), '', RULE],
      ['Zn + 2HCl → ZnCl₂ + H₂', t('Hydrogen: burning splint gives a pop.', 'හයිඩ්‍රජන්: දැවෙන කූර "පොප්" ශබ්දයක් දෙයි.', 'ஐதரசன்: எரியும் குச்சி "பொப்".'), ANS]]),
    E(t('Vinegar has pH 3 and lemon juice pH 2. Which is more acidic, and by how much?', 'විනාකිරි pH 3 ද දෙහි යුෂ pH 2 ද වේ. වඩා ආම්ලික කුමක්ද, කොපමණ ප්‍රමාණයකින්ද?', 'வினாகிரி pH 3, எலுமிச்சைச் சாறு pH 2. எது அதிக அமிலம், எவ்வளவு?'), 'hard', [
      [t('lower pH → more acidic', 'අඩු pH → වඩා ආම්ලික', 'குறைந்த pH → அதிக அமிலம்'), '', RULE],
      [t('lemon juice, about 10 times more acidic', 'දෙහි යුෂ, 10 ගුණයක් පමණ ආම්ලික', 'எலுமிச்சைச் சாறு, சுமார் 10 மடங்கு அதிகம்'), t('Each pH step is a factor of 10.', 'සෑම pH පියවරක්ම 10 ගුණයකි.', 'ஒவ்வொரு pH படியும் 10 மடங்கு.'), ANS]])]},
  's11-7-2': { ex: [
    E(t('Is every base an alkali? Use copper oxide and sodium hydroxide.', 'සෑම භෂ්මයක්ම ක්ෂාරයක්ද? කොපර් ඔක්සයිඩ් සහ සෝඩියම් හයිඩ්‍රොක්සයිඩ් භාවිත කරන්න.', 'எல்லாக் காரங்களும் அல்கலிகளா? செப்பு ஒட்சைட்டு, சோடியம் ஐதரொட்சைட்டு கொண்டு.'), 'medium', [
      [t('alkali = a base that dissolves in water', 'ක්ෂාරය = ජලයේ දිය වන භෂ්මයකි', 'அல்கலி = நீரில் கரையும் காரம்'), '', RULE],
      [t('NaOH dissolves → alkali; CuO does not → base only', 'NaOH දිය වේ → ක්ෂාරය; CuO දිය නොවේ → භෂ්මයක් පමණි', 'NaOH கரையும் → அல்கலி; CuO கரையாது → காரம் மட்டும்'), '', ANS]])]},
  's11-7-3': { ex: [
    E(t('Write the equation for neutralising hydrochloric acid with sodium hydroxide.', 'හයිඩ්‍රොක්ලෝරික් අම්ලය සෝඩියම් හයිඩ්‍රොක්සයිඩ් සමඟ උදාසීන කිරීමේ සමීකරණය ලියන්න.', 'ஐதரோகுளோரிக்கமிலத்தைச் சோடியம் ஐதரொட்சைட்டால் நடுநிலையாக்கும் சமன்பாடு.'), 'easy', [
      [t('acid + alkali → salt + water', 'අම්ලය + ක්ෂාරය → ලවණය + ජලය', 'அமிலம் + அல்கலி → உப்பு + நீர்'), '', RULE],
      ['HCl + NaOH → NaCl + H₂O', '', ANS]]),
    E(t('A farmer’s soil has pH 5. What should he add and why?', 'ගොවියෙකුගේ පසේ pH 5 වේ. ඔහු එක් කළ යුත්තේ කුමක්ද, ඇයි?', 'விவசாயியின் மண் pH 5. அவர் என்ன சேர்க்க வேண்டும், ஏன்?'), 'medium', [
      [t('soil is too acidic for most crops', 'බොහෝ බෝගවලට පස ඉතා ආම්ලිකයි', 'பெரும்பாலான பயிர்களுக்கு மண் அதிக அமிலம்'), '', THINK],
      [t('add lime (CaO or CaCO₃) to neutralise it', 'එය උදාසීන කිරීමට හුණු (CaO හෝ CaCO₃) එක් කරන්න', 'நடுநிலையாக்கச் சுண்ணாம்பு (CaO அல்லது CaCO₃) சேர்க்க'), '', ANS]])]},

  /* ---- 8–9. Heat (non-formula) ---- */
  's11-8-1': { ex: [
    E(t('Dissolving ammonium nitrate makes a beaker feel cold. Exothermic or endothermic?', 'ඇමෝනියම් නයිට්‍රේට් දිය කිරීමෙන් බීකරය සීතල වේ. තාපදායකද තාපාවශෝෂකද?', 'அமோனியம் நைத்திரேற்றைக் கரைக்கக் குடுவை குளிர்கிறது. வெப்பம் வெளிவிடுவதா உறிஞ்சுவதா?'), 'easy', [
      [t('heat is taken from the surroundings', 'වටපිටාවෙන් තාපය ලබා ගනී', 'சூழலிலிருந்து வெப்பம் எடுக்கப்படும்'), '', THINK],
      [t('endothermic (ΔH positive)', 'තාපාවශෝෂක (ΔH ධන)', 'வெப்பம் உறிஞ்சும் (ΔH நேர்)'), '', ANS]]),
    E(t('Why is burning fuel exothermic, in terms of bonds?', 'බන්ධන අනුව ඉන්ධන දහනය තාපදායක වන්නේ ඇයි?', 'பிணைப்புகள் அடிப்படையில் எரிபொருள் எரிதல் வெப்பம் வெளிவிடுவது ஏன்?'), 'hard', [
      [t('breaking bonds takes in energy', 'බන්ධන බිඳීම ශක්තිය ලබා ගනී', 'பிணைப்பு உடைத்தல் சக்தியை உறிஞ்சும்'), '', THINK],
      [t('making new bonds (CO₂, H₂O) gives out more', 'නව බන්ධන (CO₂, H₂O) සෑදීම වැඩියෙන් නිකුත් කරයි', 'புதிய பிணைப்புகள் (CO₂, H₂O) அதிகம் வெளிவிடும்'), '', ANS]])]},
  's11-9-3': { ex: [
    E(t('A graph of heating ice shows a flat part at 0 °C. What is happening?', 'අයිස් රත් කිරීමේ ප්‍රස්තාරයක 0 °C හි සමතලා කොටසක් ඇත. සිදු වන්නේ කුමක්ද?', 'பனிக்கட்டியைச் சூடாக்கும் வரைபில் 0 °C இல் தட்டையான பகுதி. என்ன நடக்கிறது?'), 'medium', [
      [t('ice is melting', 'අයිස් දිය වෙමින් පවතී', 'பனிக்கட்டி உருகுகிறது'), '', THINK],
      [t('heat (latent heat) breaks bonds, temperature stays 0 °C', 'තාපය (ගුප්ත තාපය) බන්ධන බිඳී, උෂ්ණත්වය 0 °C ලෙස පවතී', 'வெப்பம் (மறைவெப்பம்) பிணைப்புகளை உடைக்கும், வெப்பநிலை 0 °C'), '', ANS]]),
    E(t('Why do we feel cool after a bath, even on a warm day?', 'උණුසුම් දිනයක වුවද නාන ලද පසු සිසිලක් දැනෙන්නේ ඇයි?', 'வெப்பமான நாளிலும் குளித்த பின் குளிர்ச்சி ஏன்?'), 'easy', [
      [t('water evaporating from the skin takes latent heat from the body', 'සමෙන් වාෂ්ප වන ජලය දේහයෙන් ගුප්ත තාපය ලබා ගනී', 'தோலிலிருந்து ஆவியாகும் நீர் உடலிலிருந்து மறைவெப்பத்தை எடுக்கும்'), '', ANS]])]},
  's11-9-4': { ex: [
    E(t('Why are small gaps left between sections of a railway line?', 'දුම්රිය මාර්ගයක කොටස් අතර කුඩා හිඩැස් තබන්නේ ඇයි?', 'தண்டவாளப் பகுதிகளுக்கிடையே சிறிய இடைவெளிகள் ஏன்?'), 'easy', [
      [t('steel expands in the hot sun', 'අව්වේ වානේ ප්‍රසාරණය වේ', 'வெயிலில் உருக்கு விரியும்'), '', THINK],
      [t('gaps stop the rails buckling', 'හිඩැස් රේල් පීලි ඇද වීම වළක්වයි', 'இடைவெளிகள் தண்டவாளம் வளைவதைத் தடுக்கும்'), '', ANS]]),
    E(t('A thermostat in an iron uses a bimetallic strip. How does it switch off at the right temperature?', 'ස්ත්‍රික්කයක තාප ස්ථායකය ද්විලෝහ තීරුවක් භාවිත කරයි. එය නිවැරදි උෂ්ණත්වයේදී ක්‍රියා විරහිත වන්නේ කෙසේද?', 'அழுத்தியின் வெப்பநிலைச் சீராக்கி இருலோகக் கீலத்தைப் பயன்படுத்துகிறது. சரியான வெப்பநிலையில் எவ்வாறு அணையும்?'), 'medium', [
      [t('two metals expand differently → strip bends', 'ලෝහ දෙක වෙනස් ලෙස ප්‍රසාරණය → තීරුව නැමේ', 'இரு உலோகங்கள் வெவ்வேறு அளவு விரியும் → கீலம் வளையும்'), '', THINK],
      [t('bending breaks the contact → current stops; cooling restores it', 'නැමීම ස්පර්ශය බිඳී → ධාරාව නවතී; සිසිල් වීමෙන් නැවත සම්බන්ධ වේ', 'வளைவு தொடுகையை உடைக்கும் → மின்னோட்டம் நிற்கும்; குளிர மீண்டும் இணையும்'), '', ANS]])]},
  's11-9-5': { ex: [
    E(t('Name how heat travels: (a) along a metal spoon, (b) round a pot of water, (c) from the Sun.', 'තාපය ගමන් කරන ආකාරය නම් කරන්න: (a) ලෝහ හැන්දක් දිගේ, (b) ජල භාජනයක් වටා, (c) සූර්යයාගෙන්.', 'வெப்பம் செல்லும் விதம்: (a) உலோகக் கரண்டி வழியே, (b) நீர்ப் பாத்திரத்தில், (c) சூரியனிலிருந்து.'), 'easy', [
      [t('(a) conduction (b) convection (c) radiation', '(a) සන්නයනය (b) සංවහනය (c) විකිරණය', '(a) கடத்தல் (b) மேற்காவுகை (c) கதிர்ப்பு'), t('Radiation needs no medium, so it crosses space.', 'විකිරණයට මාධ්‍යයක් අවශ්‍ය නැත; එබැවින් අවකාශය හරහා යයි.', 'கதிர்ப்புக்கு ஊடகம் தேவையில்லை; வெளியைக் கடக்கும்.'), ANS]]),
    E(t('Why is the heating element at the bottom of a kettle?', 'කේතලයක තාපන මූලිකාංගය පතුලේ ඇත්තේ ඇයි?', 'கேத்தலின் வெப்பமாக்கும் கூறு அடியில் ஏன்?'), 'medium', [
      [t('heated water expands, becomes less dense and rises', 'රත් වූ ජලය ප්‍රසාරණය වී ඝනත්වය අඩු වී ඉහළ යයි', 'சூடான நீர் விரிந்து அடர்த்தி குறைந்து மேலே செல்லும்'), '', THINK],
      [t('cold water sinks to be heated → convection current heats it all', 'සීතල ජලය රත් වීමට පහළට යයි → සංවහන ධාරාව සියල්ල රත් කරයි', 'குளிர் நீர் சூடாகக் கீழே இறங்கும் → மேற்காவுகை ஓட்டம் முழுவதையும் சூடாக்கும்'), '', ANS]])]},

  /* ---- 10–11. Electricity at home, electronics ---- */
  's11-10-3': { ex: [
    E(t('A 2300 W kettle runs on 230 V. Which fuse: 3 A, 5 A or 13 A?', '2300 W කේතලයක් 230 V මත ක්‍රියා කරයි. කුමන විලායකයද: 3 A, 5 A හෝ 13 A?', '2300 W கேத்தல் 230 V இல் இயங்குகிறது. எந்த உருகி: 3 A, 5 A அல்லது 13 A?'), 'medium', [
      ['I = P ÷ V = 2300 ÷ 230 = 10 A', '', WORK],
      [t('choose the next size above the current', 'ධාරාවට ඉහළින් ඊළඟ ප්‍රමාණය තෝරන්න', 'மின்னோட்டத்துக்கு மேலான அடுத்த அளவைத் தெரிவுசெய்க'), '', RULE],
      [t('13 A fuse', '13 A විලායකය', '13 A உருகி'), '', ANS]]),
    E(t('Why should a switch be in the live wire, not the neutral?', 'ස්විචයක් උදාසීන කම්බියේ නොව සජීවී කම්බියේ තිබිය යුත්තේ ඇයි?', 'ஆளி நடுநிலைக் கம்பியில் அல்லாமல் மின்னூட்டக் கம்பியில் இருக்க வேண்டியது ஏன்?'), 'medium', [
      [t('switch off → appliance is disconnected from the high voltage', 'ක්‍රියා විරහිත කළ විට → උපකරණය අධි වෝල්ටීයතාවෙන් වෙන් වේ', 'அணைத்தால் → சாதனம் உயர் வோல்ற்றளவிலிருந்து துண்டிக்கப்படும்'), '', ANS]])]},
  's11-11-1': { ex: [
    E(t('Silicon is doped with phosphorus. Which type of semiconductor forms and what carries the current?', 'සිලිකන් පොස්පරස්වලින් මාත්‍රණය කරයි. සෑදෙන අර්ධ සන්නායක වර්ගය සහ ධාරාව ගෙන යන්නේ කුමක්ද?', 'சிலிக்கன் பொசுபரசால் மாசூட்டப்படுகிறது. எந்த வகைக் குறைகடத்தி, மின்னோட்டத்தைக் காவுவது எது?'), 'medium', [
      [t('P has 5 outer electrons; Si has 4', 'P ට බාහිර ඉලෙක්ට්‍රෝන 5; Si ට 4', 'P இல் 5 வெளி இலத்திரன்; Si இல் 4'), '', THINK],
      [t('one extra free electron each → n-type; electrons carry current', 'එක් එක් අමතර නිදහස් ඉලෙක්ට්‍රෝනය → n-වර්ගය; ඉලෙක්ට්‍රෝන ධාරාව ගෙන යයි', 'ஒவ்வொன்றிலும் ஒரு மேலதிக இலத்திரன் → n-வகை; இலத்திரன்கள் காவும்'), '', ANS]])]},
  's11-11-2': { ex: [
    E(t('A diode and a lamp are in series with a cell. The lamp does not light. The cell is reversed and the lamp lights. Explain.', 'ඩයෝඩයක් සහ ලාම්පුවක් කෝෂයක් සමඟ ශ්‍රේණිගතයි. ලාම්පුව නොදැල්වේ. කෝෂය හරවූ විට දැල්වේ. පැහැදිලි කරන්න.', 'இருவாயியும் விளக்கும் கலத்துடன் தொடராக. விளக்கு எரியவில்லை. கலத்தைத் திருப்ப எரிகிறது. விளக்குக.'), 'medium', [
      [t('first: reverse bias → diode blocks', 'පළමුව: ප්‍රතිලෝම නැඹුරුව → ඩයෝඩය අවහිර කරයි', 'முதலில்: பின்முகக் கோடல் → தடுக்கும்'), '', THINK],
      [t('reversed: forward bias → current flows', 'හැරවූ විට: ඉදිරි නැඹුරුව → ධාරාව ගලයි', 'திருப்பியபின்: முன்முகக் கோடல் → மின்னோட்டம் பாயும்'), '', ANS]])]},
  's11-11-3': { ex: [
    E(t('Sketch in words the output of a half-wave rectifier fed with AC.', 'AC ලබා දුන් අර්ධ තරංග සෘජුකාරකයක ප්‍රතිදානය වචනවලින් විස්තර කරන්න.', 'AC வழங்கிய அரையலைச் சீராக்கியின் வெளியீட்டைச் சொற்களால் விவரிக்க.'), 'medium', [
      [t('positive halves pass; negative halves are blocked', 'ධන අඩ ගමන් කරයි; සෘණ අඩ අවහිර වේ', 'நேர்ப் பாதிகள் செல்லும்; மறைப் பாதிகள் தடுக்கப்படும்'), '', THINK],
      [t('a series of humps with gaps, all on one side (pulsing DC)', 'හිඩැස් සහිත, එක් පැත්තක පමණක් ඇති ගැටිති පෙළක් (ස්පන්දන DC)', 'இடைவெளியுடன் ஒரு பக்கத்தில் மட்டும் மேடுகள் (துடிக்கும் DC)'), '', ANS]])]},

  /* ---- 12. Electrochemistry ---- */
  's11-12-1': { ex: [
    E(t('In a Zn–Cu cell, which metal is the negative terminal and why?', 'Zn–Cu කෝෂයක සෘණ අග්‍රය වන්නේ කුමන ලෝහයද, ඇයි?', 'Zn–Cu கலத்தில் மறை முனை எந்த உலோகம், ஏன்?'), 'medium', [
      [t('Zn is more reactive → loses electrons', 'Zn වඩා ප්‍රතික්‍රියාශීලී → ඉලෙක්ට්‍රෝන අහිමි කරයි', 'Zn அதிக தாக்கமுடையது → இலத்திரன் இழக்கும்'), '', THINK],
      ['Zn → Zn²⁺ + 2e⁻', t('Electrons build up on zinc.', 'ඉලෙක්ට්‍රෝන සින්ක් මත එකතු වේ.', 'இலத்திரன்கள் நாகத்தில் சேரும்.'), WORK],
      [t('zinc is negative (anode)', 'සින්ක් සෘණයි (ඇනෝඩය)', 'நாகம் மறை (அனோட்டு)'), '', ANS]])]},
  's11-12-2': { ex: [
    E(t('Copper sulphate solution is electrolysed with copper electrodes. What happens at each electrode?', 'තඹ ඉලෙක්ට්‍රෝඩ සමඟ තඹ සල්ෆේට් ද්‍රාවණය විද්‍යුත් විච්ඡේදනය කරයි. එක් එක් ඉලෙක්ට්‍රෝඩයේ කුමක් සිදු වේද?', 'செப்பு மின்வாய்களுடன் செப்புச் சல்பேற்றுக் கரைசல் மின்பகுக்கப்படுகிறது. ஒவ்வொரு மின்வாயிலும் என்ன?'), 'hard', [
      ['cathode: Cu²⁺ + 2e⁻ → Cu', t('Copper is deposited; the cathode gets heavier.', 'තඹ තැන්පත් වේ; කැතෝඩය බර වේ.', 'செப்பு படியும்; கதோட்டு கனமாகும்.'), WORK],
      ['anode: Cu → Cu²⁺ + 2e⁻', t('The anode dissolves; used to purify copper.', 'ඇනෝඩය දිය වේ; තඹ පිරිසිදු කිරීමට භාවිත වේ.', 'அனோட்டு கரையும்; செப்பைத் தூய்மையாக்கப் பயன்படும்.'), ANS]])]},
  's11-12-3': { ex: [
    E(t('Three iron nails: in dry air, in boiled water with oil on top, in tap water. Which rusts?', 'යකඩ ඇණ තුනක්: වියළි වාතයේ, තෙල් තට්ටුවක් සහිත තම්බා ජලයේ, කරාම ජලයේ. මල බඳින්නේ කුමක්ද?', 'மூன்று இரும்பு ஆணிகள்: உலர் வளியில், எண்ணெய் மூடிய கொதித்த நீரில், குழாய் நீரில். எது துருப்பிடிக்கும்?'), 'medium', [
      [t('rusting needs both water and oxygen', 'මල බැඳීමට ජලය සහ ඔක්සිජන් දෙකම අවශ්‍යයි', 'துருப்பிடிக்க நீரும் ஒட்சிசனும் தேவை'), '', RULE],
      [t('only the nail in tap water', 'කරාම ජලයේ ඇති ඇණය පමණි', 'குழாய் நீரிலுள்ள ஆணி மட்டும்'), '', ANS]])]},

  /* ---- 13. Magnetism ---- */
  's11-13-1': { ex: [
    E(t('How can you test whether a bar is a magnet or just iron?', 'දණ්ඩක් චුම්බකයක්ද යකඩ පමණක්ද යන්න පරීක්ෂා කරන්නේ කෙසේද?', 'ஒரு கோல் காந்தமா வெறும் இரும்பா எனச் சோதிப்பது எப்படி?'), 'medium', [
      [t('only repulsion proves a magnet', 'විකර්ෂණය පමණක් චුම්බකයක් බව සනාථ කරයි', 'தள்ளல் மட்டுமே காந்தத்தை உறுதிசெய்யும்'), t('Iron is attracted by both poles.', 'යකඩ ධ්‍රැව දෙකටම ආකර්ෂණය වේ.', 'இரும்பு இரு முனைவுகளாலும் கவரப்படும்.'), RULE],
      [t('bring each end near a known magnet’s pole; if one end repels, it is a magnet', 'එක් එක් කෙළවර දන්නා චුම්බක ධ්‍රැවයකට ළං කරන්න; එක් කෙළවරක් විකර්ෂණය කරයි නම් චුම්බකයකි', 'ஒவ்வொரு முனையையும் தெரிந்த காந்த முனைவுக்கு அருகே; ஒன்று தள்ளினால் காந்தம்'), '', ANS]])]},
  's11-13-2': { ex: [
    E(t('How can you make an electromagnet stronger? Give three ways.', 'විද්‍යුත් චුම්බකයක් ප්‍රබල කරන්නේ කෙසේද? ක්‍රම තුනක් දෙන්න.', 'மின்காந்தத்தை வலிமையாக்க மூன்று வழிகள்.'), 'easy', [
      [t('more current; more turns; a soft-iron core', 'වැඩි ධාරාව; වැඩි වට ගණන; මෘදු යකඩ හරයක්', 'அதிக மின்னோட்டம்; அதிக சுற்றுகள்; மென்னிரும்பு உள்ளகம்'), '', ANS]]),
    E(t('Why is a soft-iron core used, not steel?', 'වානේ නොව මෘදු යකඩ හරයක් භාවිත කරන්නේ ඇයි?', 'உருக்கு அல்லாமல் மென்னிரும்பு உள்ளகம் ஏன்?'), 'medium', [
      [t('soft iron loses its magnetism when the current stops', 'ධාරාව නැවතූ විට මෘදු යකඩ චුම්බකත්වය අහිමි කරයි', 'மின்னோட்டம் நின்றதும் மென்னிரும்பு காந்தத்தன்மையை இழக்கும்'), t('So a crane can drop its load.', 'එබැවින් දොඹකරයකට එහි බර අතහැරිය හැක.', 'எனவே பாரந்தூக்கி சுமையை விடலாம்.'), ANS]])]},
  's11-13-3': { ex: [
    E(t('A transformer has 100 primary turns and 500 secondary turns, with 12 V input. Find the output voltage.', 'පරිණාමකයක ප්‍රාථමික වට 100 ක් සහ ද්විතීයික වට 500 ක් ඇති අතර ප්‍රදානය 12 V වේ. ප්‍රතිදාන වෝල්ටීයතාව සොයන්න.', 'நிலைமாற்றியில் முதற்சுருள் 100, துணைச்சுருள் 500 சுற்றுகள், உள்ளீடு 12 V. வெளியீட்டு வோல்ற்றளவு?'), 'medium', [
      ['Vs ÷ Vp = Ns ÷ Np', '', RULE],
      ['Vs = 12 × 500 ÷ 100', '', SUB],
      ['Vs = 60 V (step-up)', '', ANS]]),
    E(t('Why is electricity sent across the country at very high voltage?', 'විදුලිය රට පුරා ඉතා අධි වෝල්ටීයතාවකින් යවන්නේ ඇයි?', 'மின்சாரம் நாடு முழுவதும் மிக உயர் வோல்ற்றளவில் அனுப்பப்படுவது ஏன்?'), 'hard', [
      [t('same power, higher voltage → smaller current (P = VI)', 'එකම ජවය, වැඩි වෝල්ටීයතාව → කුඩා ධාරාව (P = VI)', 'அதே வலு, உயர் வோல்ற்றளவு → சிறிய மின்னோட்டம் (P = VI)'), '', THINK],
      [t('smaller current → less heat lost in the cables', 'කුඩා ධාරාව → කේබල්වල අඩු තාප හානිය', 'சிறிய மின்னோட்டம் → கம்பிகளில் குறைந்த வெப்ப இழப்பு'), '', ANS]])]},

  /* ---- 14. Carbon compounds ---- */
  's11-14-1': { ex: [
    E(t('Write the formula of the alkane with 4 carbons and name it.', 'කාබන් 4 ක් ඇති ඇල්කේනයේ සූත්‍රය ලියා නම් කරන්න.', '4 காபன்களுள்ள அல்கேனின் சூத்திரத்தை எழுதிப் பெயரிடுக.'), 'easy', [
      ['CₙH₂ₙ₊₂', '', RULE],
      ['n = 4 → C₄H₁₀', '', SUB],
      [t('butane', 'බියුටේන්', 'பியூற்றேன்'), '', ANS]]),
    E(t('How can you tell hexane from hexene in the lab?', 'රසායනාගාරයේදී හෙක්සේන් සහ හෙක්සීන් වෙන් කර හඳුනා ගන්නේ කෙසේද?', 'ஆய்வுகூடத்தில் எக்சேனையும் எக்சீனையும் எவ்வாறு வேறுபடுத்துவீர்?'), 'medium', [
      [t('add bromine water and shake', 'බ්‍රෝමීන් ජලය එක් කර සොලවන්න', 'புரோமின் நீர் சேர்த்துக் குலுக்குக'), '', RULE],
      [t('hexene decolourises it (C=C); hexane stays orange', 'හෙක්සීන් එය අවර්ණ කරයි (C=C); හෙක්සේන් තැඹිලි ලෙස පවතී', 'எக்சீன் நிறம் நீக்கும் (C=C); எக்சேன் செம்மஞ்சளாக இருக்கும்'), '', ANS]])]},
  's11-14-2': { ex: [
    E(t('Write the equation for ethene reacting with steam.', 'එතීන් හුමාලය සමඟ ප්‍රතික්‍රියා කිරීමේ සමීකරණය ලියන්න.', 'எதீன் நீராவியுடன் தாக்கும் சமன்பாடு.'), 'medium', [
      ['C₂H₄ + H₂O → C₂H₅OH', t('Water adds across the double bond (addition).', 'ජලය ද්විත්ව බන්ධනය හරහා එක් වේ (ආකලනය).', 'நீர் இரட்டைப் பிணைப்பின் குறுக்கே சேரும் (கூட்டல்).'), WORK],
      [t('product: ethanol', 'ඵලය: එතනෝල්', 'விளைவு: எதனோல்'), '', ANS]])]},
  's11-14-3': { ex: [
    E(t('Draw (in words) the repeat unit of polythene from ethene.', 'එතීන්වලින් පොලිතීන්වල පුනරාවර්ත ඒකකය (වචනවලින්) අඳින්න.', 'எதீனிலிருந்து பொலித்தீனின் மீள்வரும் அலகை (சொற்களில்) வரைக.'), 'medium', [
      [t('C=C opens; each carbon links to the next', 'C=C විවෘත වේ; සෑම කාබනයක්ම ඊළඟට සම්බන්ධ වේ', 'C=C திறக்கும்; ஒவ்வொரு காபனும் அடுத்ததுடன் இணையும்'), '', THINK],
      ['–(CH₂–CH₂)ₙ–', '', ANS]])]},

  /* ---- 15. Ecology and environment ---- */
  's11-15-1': { ex: [
    E(t('Grass → grasshopper → frog → snake. Grass holds 10 000 kJ. About how much reaches the snake?', 'තණකොළ → පළඟැටියා → ගෙම්බා → සර්පයා. තණකොළවල 10 000 kJ ඇත. සර්පයාට ළඟා වන්නේ කොපමණද?', 'புல் → வெட்டுக்கிளி → தவளை → பாம்பு. புல்லில் 10 000 kJ. பாம்பை அடைவது ஏறத்தாழ எவ்வளவு?'), 'medium', [
      [t('about 10% passes to each level', 'සෑම මට්ටමකටම 10% ක් පමණ යයි', 'ஒவ்வொரு மட்டத்துக்கும் சுமார் 10%'), '', RULE],
      ['10 000 → 1000 → 100 → 10 kJ', '', WORK],
      [t('about 10 kJ', '10 kJ පමණ', 'சுமார் 10 kJ'), '', ANS]]),
    E(t('A mynah eats ticks off a cow. Name the relationship.', 'මයිනාවෙක් ගවයෙකුගෙන් කිනිතුල්ලන් කයි. සම්බන්ධතාව නම් කරන්න.', 'மைனா மாட்டின் உண்ணிகளை உண்கிறது. தொடர்பைப் பெயரிடுக.'), 'easy', [
      [t('both benefit → mutualism', 'දෙපාර්ශවයම ප්‍රතිලාභ → අන්‍යෝන්‍යවාදය', 'இரண்டும் நன்மை → ஒன்றிய வாழ்க்கை'), '', ANS]])]},
  's11-15-2': { ex: [
    E(t('Trace a carbon atom from the air into a plant, an animal and back to the air.', 'කාබන් පරමාණුවක් වාතයේ සිට ශාකයකට, සතෙකුට සහ නැවත වාතයට අනුගමනය කරන්න.', 'ஒரு காபன் அணுவை வளியிலிருந்து தாவரம், விலங்கு, மீண்டும் வளி வரை பின்பற்றுக.'), 'medium', [
      [t('CO₂ → glucose by photosynthesis', 'CO₂ → ප්‍රභාසංස්ලේෂණයෙන් ග්ලූකෝස්', 'CO₂ → ஒளித்தொகுப்பால் குளுக்கோசு'), '', THINK],
      [t('eaten by an animal', 'සතෙකු ආහාරයට ගනී', 'விலங்கு உண்ணும்'), '', LINK],
      [t('released as CO₂ by respiration (or decay)', 'ශ්වසනයෙන් (හෝ දිරාපත් වීමෙන්) CO₂ ලෙස නිදහස් වේ', 'சுவாசத்தால் (அல்லது அழுகலால்) CO₂ ஆக வெளியேறும்'), '', ANS]])]},
  's11-15-3': { ex: [
    E(t('Fertiliser washes into a lake and the fish die. Explain step by step.', 'පොහොර විලකට සේදී මාළු මිය යයි. පියවරෙන් පියවර පැහැදිලි කරන්න.', 'பசளை ஏரியில் கழுவப்பட்டு மீன்கள் இறக்கின்றன. படிப்படியாக விளக்குக.'), 'hard', [
      [t('nitrates → algae grow fast (bloom)', 'නයිට්‍රේට → ඇල්ගී වේගයෙන් වැඩේ', 'நைத்திரேற்று → அல்காக்கள் விரைவாக வளரும்'), '', THINK],
      [t('algae block light, die; bacteria decay them using oxygen', 'ඇල්ගී ආලෝකය අවහිර කර මිය යයි; බැක්ටීරියා ඔක්සිජන් භාවිතයෙන් ඒවා දිරවයි', 'அல்காக்கள் ஒளியைத் தடுத்து இறக்கும்; பற்றீரியா ஒட்சிசனைப் பயன்படுத்தி அழுக்கும்'), '', LINK],
      [t('little oxygen left → fish die (eutrophication)', 'ඔක්සිජන් අඩුයි → මාළු මිය යයි (සුපෝෂණය)', 'ஒட்சிசன் குறைவு → மீன்கள் இறக்கும் (அதிபோசணையாக்கம்)'), '', ANS]])]},
  's11-15-4': { ex: [
    E(t('Suggest three things your school can do to manage waste sustainably.', 'තිරසාරව අපද්‍රව්‍ය කළමනාකරණය කිරීමට ඔබේ පාසලට කළ හැකි දේ තුනක් යෝජනා කරන්න.', 'கழிவுகளை நிலைபேறாக முகாமைசெய்ய உங்கள் பாடசாலை செய்யக்கூடிய மூன்று விடயங்கள்.'), 'easy', [
      [t('separate bins: paper, plastic, food waste', 'වෙන් කළ බඳුන්: කඩදාසි, ප්ලාස්ටික්, ආහාර අපද්‍රව්‍ය', 'பிரிக்கப்பட்ட தொட்டிகள்: காகிதம், பிளாஸ்ரிக், உணவுக் கழிவு'), '', THINK],
      [t('compost food waste for the school garden', 'පාසල් වත්ත සඳහා ආහාර අපද්‍රව්‍ය කොම්පෝස්ට් කිරීම', 'பாடசாலைத் தோட்டத்துக்கு உணவுக் கழிவைக் கூட்டெருவாக்கல்'), '', THINK],
      [t('reduce single-use plastic; reuse paper', 'තනි භාවිත ප්ලාස්ටික් අඩු කිරීම; කඩදාසි නැවත භාවිතය', 'ஒருமுறைப் பிளாஸ்ரிக்கைக் குறைத்தல்; காகித மீள்பயன்பாடு'), '', ANS]])]}
  });
})();
