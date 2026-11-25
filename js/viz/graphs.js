/* Graphs, rates and number-line visualisations */

const sgn = v => (v < 0 ? '− ' + fmt(-v) : '+ ' + fmt(v));
const co = a => (a === 1 ? '' : a === -1 ? '−' : fmt(a));
const lineEq = (m, c) => `y = ${m === 1 ? '' : m === -1 ? '−' : fmt(m)}x ${c === 0 ? '' : sgn(c)}`.trim();

VIZ.graph = {
  params: [],
  caps(p) {
    const m = p.m, c = p.c, a = p.a, b = p.b;
    switch (p.mode) {
      case 'gradient': return [
        __t(`The line ${lineEq(m, c)}.`, `${lineEq(m, c)} රේඛාව.`, `கோடு ${lineEq(m, c)}.`),
        __t('Move 2 units to the right along the line (the run).', "රේඛාව දිගේ ඒකක 2 ක් දකුණට යන්න (දිවීම).", "கோடு வழியே 2 அலகுகள் வலப்புறமாகச் செல்க (கிடை மாற்றம்)."),
        __t(`The line goes ${m >= 0 ? 'up' : 'down'} ${fmt(Math.abs(2 * m))} units (the rise).`, `රේඛාව ඒකක ${fmt(Math.abs(2 * m))} ක් ${m >= 0 ? 'ඉහළට' : 'පහළට'} යයි (නැගීම).`, `கோடு ${fmt(Math.abs(2 * m))} அலகுகள் ${m >= 0 ? 'மேலே' : 'கீழே'} செல்கிறது (நிலைக்குத்து மாற்றம்).`),
        __t(`Gradient = rise ÷ run = ${fmt(2 * m)} ÷ 2 = ${fmt(m)}. ${m > 0 ? 'Positive: the line rises to the right.' : m < 0 ? 'Negative: the line falls to the right.' : 'Zero: the line is flat.'}`, `අනුක්‍රමණය = නැගීම ÷ දිවීම = ${fmt(2 * m)} ÷ 2 = ${fmt(m)}. ${m > 0 ? 'ධන: රේඛාව දකුණට නැඟේ.' : m < 0 ? 'සෘණ: රේඛාව දකුණට බැසේ.' : 'ශුන්‍ය: රේඛාව තිරස් ය.'}`, `படித்திறன் = நிலைக்குத்து மாற்றம் ÷ கிடை மாற்றம் = ${fmt(2 * m)} ÷ 2 = ${fmt(m)}. ${m > 0 ? 'நேர்: கோடு வலப்புறமாக மேலேறுகிறது.' : m < 0 ? 'மறை: கோடு வலப்புறமாகக் கீழிறங்குகிறது.' : 'பூச்சியம்: கோடு கிடையானது.'}`)
      ];
      case 'mc': return [
        __t(`Draw the line with gradient ${fmt(m)} and y-intercept ${fmt(c)}.`, `අනුක්‍රමණය ${fmt(m)} සහ y-අන්තඃඛණ්ඩය ${fmt(c)} වූ රේඛාව අඳින්න.`, `படித்திறன் ${fmt(m)} உம் y வெட்டுத்துண்டு ${fmt(c)} உம் உடைய கோட்டை வரைக.`),
        __t(`Mark the intercept (0, ${fmt(c)}) on the y-axis.`, `y-අක්ෂය මත (0, ${fmt(c)}) අන්තඃඛණ්ඩය ලකුණු කරන්න.`, `y அச்சில் வெட்டுத்துண்டு (0, ${fmt(c)}) ஐக் குறிக்க.`),
        __t(`From there, go 1 right and ${fmt(m)} ${m >= 0 ? 'up' : 'down'}. Repeat.`, `එතැන් සිට 1 ක් දකුණට සහ ${fmt(m)} ක් ${m >= 0 ? 'ඉහළට' : 'පහළට'} යන්න. නැවත කරන්න.`, `அங்கிருந்து 1 வலப்புறமும் ${fmt(m)} ${m >= 0 ? 'மேலேயும்' : 'கீழேயும்'} செல்க. மீண்டும் செய்க.`),
        __t(`Join the points. The equation is ${lineEq(m, c)}.`, `ලක්ෂ්‍ය යා කරන්න. සමීකරණය ${lineEq(m, c)}.`, `புள்ளிகளை இணைக்க. சமன்பாடு ${lineEq(m, c)}.`)
      ];
      case 'twopts': return [
        __t('Find the equation of the line through (1, 3) and (4, 9).', "(1, 3) සහ (4, 9) හරහා යන රේඛාවේ සමීකරණය සොයන්න.", "(1, 3), (4, 9) இனூடான கோட்டின் சமன்பாட்டைக் காண்க."),
        __t('Plot the two points.', "ලක්ෂ්‍ය දෙක ලකුණු කරන්න.", "இரண்டு புள்ளிகளையும் குறிக்க."),
        __t('Gradient m = (9 − 3) ÷ (4 − 1) = 6 ÷ 3 = 2.', "අනුක්‍රමණය m = (9 − 3) ÷ (4 − 1) = 6 ÷ 3 = 2.", "படித்திறன் m = (9 − 3) ÷ (4 − 1) = 6 ÷ 3 = 2."),
        __t('Put (1, 3) into y = 2x + c: 3 = 2 + c, so c = 1.', "(1, 3), y = 2x + c හි ආදේශ කරන්න: 3 = 2 + c, එබැවින් c = 1.", "(1, 3) ஐ y = 2x + c இல் இடுக: 3 = 2 + c; எனவே c = 1."),
        __t('The line is y = 2x + 1.', "රේඛාව y = 2x + 1.", "கோடு y = 2x + 1.")
      ];
      case 'ax2': return [
        __t(`Graph of y = ${co(a)}x².`, `y = ${co(a)}x² හි ප්‍රස්තාරය.`, `y = ${co(a)}x² இன் வரைபு.`),
        __t('Make a table of values for x from −3 to 3 and plot the points.', "x = −3 සිට 3 දක්වා අගය වගුවක් සාදා ලක්ෂ්‍ය ලකුණු කරන්න.", "x = −3 இலிருந்து 3 வரை பெறுமான அட்டவணையைத் தயாரித்துப் புள்ளிகளைக் குறிக்க."),
        __t('Join the points with a smooth curve. This curve is a parabola.', "ලක්ෂ්‍ය සුමට වක්‍රයකින් යා කරන්න. මෙම වක්‍රය පරාවලයකි.", "புள்ளிகளை ஒப்பமான வளையியால் இணைக்க. இவ்வளையி ஒரு பரவளைவு."),
        a > 0 ? __t('a > 0: the curve opens upward and has a minimum point at (0, 0).', "a > 0: වක්‍රය ඉහළට විවෘත වන අතර (0, 0) හි අවම ලක්ෂ්‍යයක් ඇත.", "a > 0: வளையி மேல்நோக்கித் திறக்கும்; (0, 0) இல் இழிவுப் புள்ளி உண்டு.") : __t('a < 0: the curve opens downward and has a maximum point at (0, 0).', "a < 0: වක්‍රය පහළට විවෘත වන අතර (0, 0) හි උපරිම ලක්ෂ්‍යයක් ඇත.", "a < 0: வளையி கீழ்நோக்கித் திறக்கும்; (0, 0) இல் உயர்வுப் புள்ளி உண்டு."),
        __t('The y-axis (x = 0) is the axis of symmetry.', "y-අක්ෂය (x = 0) සමමිති අක්ෂයයි.", "y அச்சு (x = 0) சமச்சீர் அச்சாகும்.")
      ];
      case 'ax2b': return [
        __t(`Graph of y = ${co(a)}x² ${sgn(b)}.`, `y = ${co(a)}x² ${sgn(b)} හි ප්‍රස්තාරය.`, `y = ${co(a)}x² ${sgn(b)} இன் வரைபு.`),
        __t('Plot points from a table of values.', "අගය වගුවකින් ලක්ෂ්‍ය ලකුණු කරන්න.", "பெறுமான அட்டவணையிலிருந்து புள்ளிகளைக் குறிக்க."),
        __t('Join them with a smooth curve.', "ඒවා සුමට වක්‍රයකින් යා කරන්න.", "அவற்றை ஒப்பமான வளையியால் இணைக்க."),
        __t(`The turning point is (0, ${fmt(b)}). It is a ${a > 0 ? 'minimum' : 'maximum'} point.`, `හැරුම් ලක්ෂ්‍යය (0, ${fmt(b)}). එය ${a > 0 ? 'අවම' : 'උපරිම'} ලක්ෂ්‍යයකි.`, `திரும்பற் புள்ளி (0, ${fmt(b)}). அது ஓர் ${a > 0 ? 'இழிவுப்' : 'உயர்வுப்'} புள்ளி.`),
        __t(`The axis of symmetry is x = 0, and the ${a > 0 ? 'minimum' : 'maximum'} value of y is ${fmt(b)}.`, `සමමිති අක්ෂය x = 0 වන අතර y හි ${a > 0 ? 'අවම' : 'උපරිම'} අගය ${fmt(b)} වේ.`, `சமச்சீர் அச்சு x = 0; y இன் ${a > 0 ? 'இழிவுப்' : 'உயர்வுப்'} பெறுமானம் ${fmt(b)}.`)
      ];
      case 'shift': return [
        __t('Start with y = x².', "y = x² න් පටන් ගන්න.", "y = x² இலிருந்து தொடங்குக."),
        __t(`Add ${fmt(b)} to every y-value: y = x² ${sgn(b)}.`, `සෑම y-අගයකටම ${fmt(b)} එකතු කරන්න: y = x² ${sgn(b)}.`, `ஒவ்வொரு y பெறுமானத்துடனும் ${fmt(b)} ஐக் கூட்டுக: y = x² ${sgn(b)}.`),
        __t(`The whole curve moves ${b >= 0 ? 'up' : 'down'} by ${fmt(Math.abs(b))} units. Its shape does not change.`, `මුළු වක්‍රයම ඒකක ${fmt(Math.abs(b))} කින් ${b >= 0 ? 'ඉහළට' : 'පහළට'} යයි. එහි හැඩය වෙනස් නොවේ.`, `முழு வளையியும் ${fmt(Math.abs(b))} அலகுகள் ${b >= 0 ? 'மேலே' : 'கீழே'} நகர்கிறது. அதன் வடிவம் மாறுவதில்லை.`)
      ];
      case 'interval': return [
        __t('Graph of y = x² − 1.', "y = x² − 1 හි ප්‍රස්තාරය.", "y = x² − 1 இன் வரைபு."),
        __t('Which x-values give y between 0 and 3? Shade 0 ≤ y ≤ 3 on the y-axis.', "y, 0 ත් 3 ත් අතර වන x-අගයන් මොනවා ද? y-අක්ෂය මත 0 ≤ y ≤ 3 අඳුරු කරන්න.", "எந்த x பெறுமானங்கள் 0 இற்கும் 3 இற்கும் இடையில் y ஐத் தரும்? y அச்சில் 0 ≤ y ≤ 3 ஐ நிழற்றுக."),
        __t('Carry the band across to the curve.', "පටිය හරහට වක්‍රය දක්වා ගෙන යන්න.", "பட்டையை வளையி வரை கொண்டுசெல்க."),
        __t('Read down to the x-axis: −2 ≤ x ≤ −1 or 1 ≤ x ≤ 2.', "x-අක්ෂයට පහළට කියවන්න: −2 ≤ x ≤ −1 හෝ 1 ≤ x ≤ 2.", "x அச்சுக்குக் கீழே வாசிக்க: −2 ≤ x ≤ −1 அல்லது 1 ≤ x ≤ 2.")
      ];
      case 'roots': return [
        __t('Solve x² − 4 = 0 using the graph of y = x² − 4.', "y = x² − 4 හි ප්‍රස්තාරය භාවිතයෙන් x² − 4 = 0 විසඳන්න.", "y = x² − 4 இன் வரைபைப் பயன்படுத்தி x² − 4 = 0 ஐத் தீர்க்க."),
        __t('The roots are where the curve meets the x-axis (y = 0).', "මූල යනු වක්‍රය x-අක්ෂය (y = 0) හමු වන තැන් ය.", "வளையி x அச்சைச் (y = 0) சந்திக்கும் இடங்களே மூலங்கள்."),
        __t('It crosses at x = −2 and x = 2. So the roots are x = ±2.', "එය x = −2 සහ x = 2 හිදී ඡේදනය වේ. එබැවින් මූල x = ±2.", "அது x = −2, x = 2 இல் வெட்டுகிறது. எனவே மூலங்கள் x = ±2.")
      ];
      case 'simul': return [
        __t('Solve x + y = 5 and 2x − y = 1.', "x + y = 5 සහ 2x − y = 1 විසඳන්න.", "x + y = 5, 2x − y = 1 ஐத் தீர்க்க."),
        __t('Draw x + y = 5, which is y = −x + 5.', "x + y = 5, එනම් y = −x + 5 අඳින්න.", "x + y = 5, அதாவது y = −x + 5 ஐ வரைக."),
        __t('Draw 2x − y = 1, which is y = 2x − 1.', "2x − y = 1, එනම් y = 2x − 1 අඳින්න.", "2x − y = 1, அதாவது y = 2x − 1 ஐ வரைக."),
        __t('The lines meet at (2, 3). So x = 2 and y = 3 satisfy both equations.', "රේඛා (2, 3) හිදී හමු වේ. එබැවින් x = 2 සහ y = 3 සමීකරණ දෙකම තෘප්ත කරයි.", "கோடுகள் (2, 3) இல் சந்திக்கின்றன. எனவே x = 2, y = 3 இரண்டு சமன்பாடுகளையும் திருப்திப்படுத்தும்.")
      ];
      case 'quad': return [
        __t('Solve x² − x − 6 = 0.', "x² − x − 6 = 0 විසඳන්න.", "x² − x − 6 = 0 ஐத் தீர்க்க."),
        __t('Factorise: (x − 3)(x + 2) = 0.', "සාධකවලට වෙන් කරන්න: (x − 3)(x + 2) = 0.", "காரணிப்படுத்துக: (x − 3)(x + 2) = 0."),
        __t('So x − 3 = 0 or x + 2 = 0: x = 3 or x = −2.', "එබැවින් x − 3 = 0 හෝ x + 2 = 0: x = 3 හෝ x = −2.", "எனவே x − 3 = 0 அல்லது x + 2 = 0: x = 3 அல்லது x = −2."),
        __t('On y = x² − x − 6 these are the points where the curve crosses the x-axis.', "y = x² − x − 6 මත මේවා වක්‍රය x-අක්ෂය ඡේදනය කරන ලක්ෂ්‍ය වේ.", "y = x² − x − 6 இல் இவை வளையி x அச்சை வெட்டும் புள்ளிகள்.")
      ];
      case 'hyper': return [
        __t('Inverse proportion: y = 12/x, so x × y = 12.', "ප්‍රතිලෝම සමානුපාතය: y = 12/x, එබැවින් x × y = 12.", "நேர்மாறு விகிதசமன்: y = 12/x; எனவே x × y = 12."),
        __t('Move a point along the curve. The rectangle it makes with the axes changes shape...', "වක්‍රය දිගේ ලක්ෂ්‍යයක් ගෙන යන්න. එය අක්ෂ සමඟ සාදන සෘජුකෝණාස්‍රයේ හැඩය වෙනස් වේ...", "வளையி வழியே ஒரு புள்ளியை நகர்த்துக. அது அச்சுகளுடன் அமைக்கும் செவ்வகத்தின் வடிவம் மாறுகிறது..."),
        __t('...but its area x × y is always 12.', "...නමුත් එහි වර්ගඵලය x × y සැමවිට 12 කි.", "...ஆனால் அதன் பரப்பளவு x × y எப்போதும் 12.")
      ];
      case 'regionx': return [
        __t('Points (x, y) with x > 2.', "x > 2 වූ (x, y) ලක්ෂ්‍ය.", "x > 2 ஆகவுள்ள புள்ளிகள் (x, y)."),
        __t('Draw the line x = 2 as a broken line: points on it are not included.', "x = 2 රේඛාව කඩ ඉරක් ලෙස අඳින්න: එය මත ඇති ලක්ෂ්‍ය ඇතුළත් නොවේ.", "x = 2 கோட்டை முறிகோடாக வரைக: அதிலுள்ள புள்ளிகள் உள்ளடக்கப்படவில்லை."),
        __t('Shade the side where x is greater than 2.', "x, 2 ට වඩා විශාල පැත්ත අඳුරු කරන්න.", "x, 2 இலும் பெரிதாகவுள்ள பக்கத்தை நிழற்றுக."),
        __t('Now add y ≤ 1: the solid line y = 1 is included. The overlap satisfies both.', "දැන් y ≤ 1 එකතු කරන්න: අඛණ්ඩ y = 1 රේඛාව ඇතුළත් ය. පොදු ප්‍රදේශය දෙකම තෘප්ත කරයි.", "இப்போது y ≤ 1 ஐச் சேர்க்க: தொடர்கோடு y = 1 உள்ளடக்கப்படும். பொதுவான பகுதி இரண்டையும் திருப்திப்படுத்தும்.")
      ];
      case 'regionxy': return [
        __t('Which points satisfy y > x + 1?', "y > x + 1 තෘප්ත කරන ලක්ෂ්‍ය මොනවා ද?", "எந்தப் புள்ளிகள் y > x + 1 ஐத் திருப்திப்படுத்தும்?"),
        __t('Draw y = x + 1 as a broken line (the boundary is not included).', "y = x + 1 කඩ ඉරක් ලෙස අඳින්න (මායිම ඇතුළත් නොවේ).", "y = x + 1 ஐ முறிகோடாக வரைக (எல்லை உள்ளடக்கப்படவில்லை)."),
        __t('Test the origin (0, 0): 0 > 0 + 1 is false. So (0, 0) is not in the region.', "මූල ලක්ෂ්‍යය (0, 0) පරීක්ෂා කරන්න: 0 > 0 + 1 අසත්‍ය ය. එබැවින් (0, 0) ප්‍රදේශයේ නැත.", "உற்பத்தி (0, 0) ஐச் சோதிக்க: 0 > 0 + 1 பொய். எனவே (0, 0) பிரதேசத்தில் இல்லை."),
        __t('Shade the side without the origin: the region above the line.', "මූල ලක්ෂ්‍යය නැති පැත්ත අඳුරු කරන්න: රේඛාවට ඉහළ ප්‍රදේශය.", "உற்பத்தி இல்லாத பக்கத்தை நிழற்றுக: கோட்டுக்கு மேலேயுள்ள பிரதேசம்.")
      ];
      case 'dt': return [
        __t('A distance–time graph for a bus journey.', "බස් ගමනක් සඳහා දුර–කාල ප්‍රස්තාරයක්.", "ஒரு பேருந்துப் பயணத்தின் தூர–நேர வரைபு."),
        __t('First hour: the line rises 60 km. Speed = 60 km/h.', "පළමු පැය: රේඛාව 60 km නැඟේ. වේගය = 60 km/h.", "முதல் மணித்தியாலம்: கோடு 60 km உயர்கிறது. கதி = 60 km/h."),
        __t('Flat part: distance does not change, so the bus is stopped for 30 minutes.', "තිරස් කොටස: දුර වෙනස් නොවේ, එබැවින් බසය මිනිත්තු 30 ක් නතර කර ඇත.", "கிடையான பகுதி: தூரம் மாறவில்லை; எனவே பேருந்து 30 நிமிடங்கள் நின்றுள்ளது."),
        __t('Last part: 40 km in 1 hour, so 40 km/h. The steeper the line, the faster the speed.', "අවසාන කොටස: පැය 1 කින් 40 km, එබැවින් 40 km/h. රේඛාව වඩා බෑවුම් වන තරමට වේගය වැඩි ය.", "இறுதிப் பகுதி: 1 மணித்தியாலத்தில் 40 km; எனவே 40 km/h. கோடு எவ்வளவு சாய்வாக உள்ளதோ அவ்வளவு கதி கூடும்.")
      ];
      default: return [__t('Graph', "ප්‍රස්තාරය", "வரைபு")];
    }
  },
  draw(t, p) {
    const mode = p.mode;
    const cfg = {
      gradient: [-5, 5, -5, 5], mc: [-5, 5, -5, 5], twopts: [-1, 6, -1, 11], ax2: [-4, 4, -9, 9], ax2b: [-4, 4, -9, 9],
      shift: [-4, 4, -5, 9], interval: [-3, 3, -2, 6], roots: [-4, 4, -5, 6], simul: [-1, 5, -2, 6], quad: [-4, 5, -8, 7],
      hyper: [0, 12, 0, 12], regionx: [-1, 6, -3, 5], regionxy: [-4, 4, -3, 5], dt: [0, 3, 0, 120]
    }[mode];
    const st = mode === 'twopts' ? 1 : mode === 'hyper' ? 1 : 1;
    const A = axes({ xmin: cfg[0], xmax: cfg[1], ymin: cfg[2], ymax: cfg[3], x0: 60, y0: 30, w: 400, h: 340, step: mode === 'dt' ? 0.5 : st, ystep: mode === 'dt' ? 20 : mode === 'ax2' || mode === 'ax2b' ? 3 : mode === 'quad' ? 2 : 1 });
    const { X, Y } = A;
    let s = A.grid;
    const k = i => seg(t, i, i + 1);
    const lineXY = (m, c, kk, col = C.blue, x1 = cfg[0], x2 = cfg[1]) => {
      const p1 = [X(x1), Y(m * x1 + c)], p2 = [X(x2), Y(m * x2 + c)];
      return clip(`<rect x="60" y="30" width="400" height="340"/>`, S.partial(p1, p2, kk, { stroke: col, sw: 3 }));
    };
    const panel = (lines) => lines.map((l, i) => S.text(550, 70 + i * 40, l[0], { math: true, size: l[2] || 20, fill: l[3] || C.ink, op: l[1] })).join('');
    const { m = 1, c = 0, a = 1, b = 2 } = p;
    switch (mode) {
      case 'gradient': {
        s += lineXY(m, c, 1);
        const x1 = -1, p1 = [X(x1), Y(m * x1 + c)], p2 = [X(x1 + 2), Y(m * x1 + c)], p3 = [X(x1 + 2), Y(m * (x1 + 2) + c)];
        s += S.dot(p1, { fill: C.ink });
        s += S.partial(p1, p2, k(0), { stroke: C.orange, sw: 4 });
        s += S.partial(p2, p3, k(1), { stroke: C.coral, sw: 4 });
        s += S.text((p1[0] + p2[0]) / 2, p1[1] + 18, __t('run = 2', "දිවීම = 2", "கிடை மாற்றம் = 2"), { size: 13, fill: '#9A5B00', op: k(0) });
        s += S.text(p2[0] + 8, (p2[1] + p3[1]) / 2, __t('rise = ', "නැගීම =", "நிலைக்குத்து மாற்றம் =") + fmt(2 * m), { size: 13, fill: C.coral, anchor: 'start', op: k(1) });
        s += panel([[lineEq(m, c), 1], ['m = ' + fmt(m), k(2), 24, C.teal]]);
        break;
      }
      case 'mc': {
        const p0 = [X(0), Y(c)];
        s += S.dot(p0, { fill: C.coral, op: k(0) });
        for (let i = 0; i < 3; i++) {
          const q0 = [X(i), Y(c + m * i)], q1 = [X(i + 1), Y(c + m * i)], q2 = [X(i + 1), Y(c + m * (i + 1))];
          const kk = seg(t, 1 + i / 3, 1 + (i + 1) / 3);
          s += S.partial(q0, q1, kk, { stroke: C.orange, sw: 3 }) + S.partial(q1, q2, kk, { stroke: C.coral, sw: 3 }) + S.dot(q2, { op: kk, r: 4 });
        }
        s += lineXY(m, c, k(2));
        s += panel([['m = ' + fmt(m), 1], ['c = ' + fmt(c), 1], [lineEq(m, c), k(2), 22, C.teal]]);
        break;
      }
      case 'twopts': {
        const p1 = [X(1), Y(3)], p2 = [X(4), Y(9)], cn = [X(4), Y(3)];
        s += S.dot(p1, { op: k(0), fill: C.coral }) + S.dot(p2, { op: k(0), fill: C.coral });
        s += S.text(p1[0] - 8, p1[1] - 14, '(1, 3)', { size: 13, op: k(0), anchor: 'end' }) + S.text(p2[0] - 8, p2[1] - 14, '(4, 9)', { size: 13, op: k(0), anchor: 'end' });
        s += S.partial(p1, cn, k(1), { stroke: C.orange, sw: 3 }) + S.partial(cn, p2, k(1), { stroke: C.coral, sw: 3 });
        s += S.text((p1[0] + cn[0]) / 2, cn[1] + 16, '3', { size: 13, op: k(1) }) + S.text(cn[0] + 12, (cn[1] + p2[1]) / 2, '6', { size: 13, op: k(1) });
        s += S.dot([X(0), Y(1)], { op: k(2), fill: C.teal });
        s += lineXY(2, 1, k(3));
        s += panel([['m = 6/3 = 2', k(1)], ['3 = 2(1) + c', k(2)], ['c = 1', k(2)], ['y = 2x + 1', k(3), 24, C.teal]]);
        break;
      }
      case 'ax2': case 'ax2b': case 'shift': {
        const bb = mode === 'ax2' ? 0 : b, aa = mode === 'shift' ? 1 : a;
        if (mode === 'shift') {
          s += A.curve(x => x * x, -4, 4, { stroke: C.muted, sw: 2, dash: '6 5' });
          const bb2 = b * k(0);
          s += A.curve(x => x * x + bb2, -4, 4, { stroke: C.blue, sw: 3 });
          for (const xv of [-2, 0, 2]) s += S.arrow([X(xv), Y(xv * xv)], [X(xv), Y(xv * xv + bb2)], { stroke: C.coral, sw: 2, head: 8, op: Math.abs(bb2) > 0.3 ? 1 : 0 });
          s += panel([['y = x²', 1, 20, C.muted], ['y = x² ' + sgn(b), k(0), 22, C.blue]]);
          break;
        }
        const xs = [-3, -2, -1, 0, 1, 2, 3];
        xs.forEach((xv, i) => { s += S.dot([X(xv), Y(aa * xv * xv + bb)], { r: 5, fill: C.coral, op: lin(t, i / 7 * 0.9, i / 7 * 0.9 + 0.15) }); });
        s += clip(`<rect x="60" y="30" width="400" height="340"/>`, A.curve(x => aa * x * x + bb, -3.2 * k(1) - 0.0001, 3.2 * k(1) + 0.0001, { sw: 3 }));
        s += S.circle(X(0), Y(bb), 10, { stroke: C.teal, sw: 3, op: k(2) });
        s += S.line(X(0), 30, X(0), 370, { stroke: C.teal, sw: 2, dash: '7 5', op: k(3) || (t >= 3 ? 1 : 0) });
        s += panel([['y = ' + co(aa) + 'x² ' + (bb ? sgn(bb) : ''), 1], [(aa > 0 ? 'minimum' : 'maximum') + ' (0, ' + fmt(bb) + ')', k(2), 18, C.teal]]);
        break;
      }
      case 'interval': {
        s += clip(`<rect x="60" y="30" width="400" height="340"/>`, A.curve(x => x * x - 1, -3, 3, { sw: 3 }));
        s += S.rect(X(-3), Y(3), 400, Y(0) - Y(3), { fill: C.orange, stroke: 'none', fop: 0.18 * k(1) });
        s += S.rect(X(0) - 6, Y(3), 12, Y(0) - Y(3), { fill: C.orange, stroke: 'none', op: k(0) });
        s += clip(`<rect x="60" y="30" width="400" height="340"/>`, A.curve(x => x * x - 1, -2, -1, { stroke: C.coral, sw: 6, op: k(1) }) + A.curve(x => x * x - 1, 1, 2, { stroke: C.coral, sw: 6, op: k(1) }));
        [[-2, -1], [1, 2]].forEach(([u, v]) => {
          s += S.rect(X(u), Y(0) - 6, X(v) - X(u), 12, { fill: C.teal, stroke: 'none', op: k(2) });
          s += S.line(X(u), Y(u * u - 1), X(u), Y(0), { stroke: C.teal, dash: '5 4', sw: 1.5, op: k(2) }) + S.line(X(v), Y(v * v - 1), X(v), Y(0), { stroke: C.teal, dash: '5 4', sw: 1.5, op: k(2) });
        });
        s += panel([['y = x² − 1', 1], ['0 ≤ y ≤ 3', k(0), 20, '#9A5B00'], ['−2 ≤ x ≤ −1', k(2), 20, C.teal], ['1 ≤ x ≤ 2', k(2), 20, C.teal]]);
        break;
      }
      case 'roots': {
        s += clip(`<rect x="60" y="30" width="400" height="340"/>`, A.curve(x => x * x - 4, -4, 4, { sw: 3 }));
        s += S.line(60, Y(0), 460, Y(0), { stroke: C.orange, sw: 4, op: k(0) * 0.7 });
        s += S.circle(X(-2), Y(0), 9, { stroke: C.coral, sw: 3, op: k(1) }) + S.circle(X(2), Y(0), 9, { stroke: C.coral, sw: 3, op: k(1) });
        s += panel([['x² − 4 = 0', 1], [__t('x = −2 or x = 2', "x = −2 හෝ x = 2", "x = −2 அல்லது x = 2"), k(1), 20, C.teal]]);
        break;
      }
      case 'simul': {
        s += lineXY(-1, 5, k(0), C.blue);
        s += lineXY(2, -1, k(1), C.orange);
        s += S.circle(X(2), Y(3), 10, { stroke: C.coral, sw: 3, op: k(2) }) + S.text(X(2) + 14, Y(3) - 14, '(2, 3)', { size: 14, anchor: 'start', op: k(2) });
        s += panel([['x + y = 5', k(0), 20, C.blue], ['2x − y = 1', k(1), 20, '#9A5B00'], ['x = 2, y = 3', k(2), 22, C.teal]]);
        break;
      }
      case 'quad': {
        s += clip(`<rect x="60" y="30" width="400" height="340"/>`, A.curve(x => x * x - x - 6, -4, 5, { sw: 3, op: 0.35 + 0.65 * k(2) }));
        s += S.circle(X(-2), Y(0), 9, { stroke: C.coral, sw: 3, op: k(2) }) + S.circle(X(3), Y(0), 9, { stroke: C.coral, sw: 3, op: k(2) });
        s += panel([['x² − x − 6 = 0', 1], ['(x − 3)(x + 2) = 0', k(0)], [__t('x = 3 or x = −2', "x = 3 හෝ x = −2", "x = 3 அல்லது x = −2"), k(1), 20, C.teal]]);
        break;
      }
      case 'hyper': {
        s += A.curve(x => 12 / x, 1, 12, { sw: 3 });
        const xx = t < 1 ? 2 + 4 * seg(t, 0, 1) : 6 - 3 * seg(t, 1, 2);
        const yy = 12 / xx;
        s += S.rect(X(0), Y(yy), X(xx) - X(0), Y(0) - Y(yy), { fill: C.orange, stroke: C.orange, fop: 0.25, sw: 2 });
        s += S.dot([X(xx), Y(yy)], { fill: C.coral, r: 7 });
        s += panel([['y = 12/x', 1], ['x = ' + fmt(xx, 1), 1, 18], ['y = ' + fmt(yy, 1), 1, 18], ['xy = 12', 1, 22, C.teal]]);
        break;
      }
      case 'regionx': {
        const clipR = `<rect x="60" y="30" width="400" height="340"/>`;
        s += S.rect(X(2), 30, X(6) - X(2), 340, { fill: C.blue, stroke: 'none', fop: 0.2 * k(1) });
        s += S.rect(60, Y(1), 400, Y(-3) - Y(1), { fill: C.orange, stroke: 'none', fop: 0.25 * k(2) });
        s += S.line(X(2), 30, X(2), 370, { stroke: C.blue, sw: 3, dash: '9 6', op: k(0) });
        s += S.line(60, Y(1), 460, Y(1), { stroke: '#9A5B00', sw: 3, op: k(2) });
        s += S.rect(X(2), Y(1), X(6) - X(2), Y(-3) - Y(1), { fill: 'none', stroke: C.teal, sw: 3, op: k(2) });
        s += panel([['x > 2', 1, 22, C.blue], ['y ≤ 1', k(2), 22, '#9A5B00']]);
        break;
      }
      case 'regionxy': {
        s += clip(`<rect x="60" y="30" width="400" height="340"/>`, S.poly([[X(-4), Y(-3)], [X(-4), Y(6)], [X(4), Y(6)], [X(4), Y(5)]], { fill: C.blue, stroke: 'none', fop: 0.2 * k(2) }));
        s += lineXY(1, 1, k(0), C.blue).replace('stroke-width="3"', 'stroke-width="3" stroke-dasharray="9 6"');
        s += S.circle(X(0), Y(0), 8, { fill: C.coral, stroke: 'none', op: k(1) });
        s += S.text(X(0) + 14, Y(0) + 18, '(0, 0) ✗', { size: 14, anchor: 'start', fill: C.coral, op: k(1) });
        s += panel([['y > x + 1', 1, 22, C.blue], ['0 > 1 ?', k(1), 18, C.coral], [__t('shade above', "ඉහළ අඳුරු කරන්න", "மேலே நிழற்றுக"), k(2), 18, C.teal]]);
        break;
      }
      case 'dt': {
        const pts = [[0, 0], [1, 60], [1.5, 60], [2.5, 100]];
        for (let i = 0; i < 3; i++) s += S.partial([X(pts[i][0]), Y(pts[i][1])], [X(pts[i + 1][0]), Y(pts[i + 1][1])], k(i), { stroke: [C.blue, C.orange, C.teal][i], sw: 4 });
        s += S.text(458, Y(0) - 12, __t('time (h)', "කාලය (h)", "நேரம் (h)"), { size: 12, fill: C.muted, anchor: 'end' });
        s += S.text(66, 22, __t('distance (km)', "දුර (km)", "தூரம் (km)"), { size: 12, fill: C.muted, anchor: 'start' });
        s += panel([['60 km/h', k(0), 20, C.blue], ['stopped', k(1), 20, '#9A5B00'], ['40 km/h', k(2), 20, C.teal]]);
        break;
      }
    }
    return s;
  }
};

/* ---------- speed: a car on a road ---------- */
VIZ.speed = {
  caps: () => [
    __t('A car travels at a steady speed. The road is marked every 20 km.', "මෝටර් රථයක් නියත වේගයෙන් ගමන් කරයි. පාර 20 km න් 20 km ට ලකුණු කර ඇත.", "ஒரு கார் சீரான கதியில் செல்கிறது. வீதி ஒவ்வொரு 20 km இலும் குறிக்கப்பட்டுள்ளது."),
    __t('After 1 hour it has gone 60 km.', "පැය 1 කට පසු එය 60 km ගොස් ඇත.", "1 மணித்தியாலத்தின் பின் அது 60 km சென்றுள்ளது."),
    __t('After 2 hours it has gone 120 km.', "පැය 2 කට පසු එය 120 km ගොස් ඇත.", "2 மணித்தியாலங்களின் பின் அது 120 km சென்றுள்ளது."),
    __t('Speed = distance ÷ time = 120 ÷ 2 = 60 km/h. Also: distance = speed × time, time = distance ÷ speed.', "වේගය = දුර ÷ කාලය = 120 ÷ 2 = 60 km/h. එමෙන්ම: දුර = වේගය × කාලය, කාලය = දුර ÷ වේගය.", "கதி = தூரம் ÷ நேரம் = 120 ÷ 2 = 60 km/h. மேலும்: தூரம் = கதி × நேரம், நேரம் = தூரம் ÷ கதி.")
  ],
  draw(t) {
    const X = d => 60 + d * 4;
    const d = t <= 1 ? 60 * seg(t, 0, 1) : 60 + 60 * seg(t, 1, 2);
    let s = S.rect(40, 150, 560, 70, { fill: '#4A5568', stroke: 'none', rx: 8 });
    for (let x = 60; x < 600; x += 40) s += S.line(x, 185, x + 20, 185, { stroke: C.paper, sw: 3 });
    for (let km = 0; km <= 120; km += 20) s += S.line(X(km), 225, X(km), 238, { sw: 2 }) + S.text(X(km), 254, km + ' km', { size: 12 });
    const cx = X(d);
    s += S.rect(cx - 34, 160, 60, 24, { rx: 8, fill: C.orange, stroke: C.ink, sw: 2 }) + S.rect(cx - 22, 150, 34, 14, { rx: 5, fill: C.orangeL, stroke: C.ink, sw: 2 });
    s += S.circle(cx - 20, 186, 7, { fill: C.ink, stroke: 'none' }) + S.circle(cx + 12, 186, 7, { fill: C.ink, stroke: 'none' });
    s += S.pill(170, 70, __t('time = ', "කාලය =", "நேரம் =") + fmt(d / 60, 2) + ' h', { size: 17, w: 180 });
    s += S.pill(400, 70, __t('distance = ', "දුර =", "தூரம் =") + fmt(d, 0) + ' km', { size: 17, w: 220 });
    s += S.pill(320, 330, __t('speed = distance ÷ time = 60 km/h', "වේගය = දුර ÷ කාලය = 60 km/h", "கதி = தூரம் ÷ நேரம் = 60 km/h"), { size: 17, w: 380, color: C.teal, op: seg(t, 2, 3) || (t >= 3 ? 1 : 0) });
    return s;
  }
};

/* ---------- volume–time: filling a tank ---------- */
VIZ.tank = {
  caps: () => [
    __t('Water flows into an empty tank at a steady rate.', "හිස් ටැංකියකට ජලය නියත ශීඝ්‍රතාවයකින් ගලයි.", "வெறுமையான தாங்கிக்குள் சீரான வீதத்தில் நீர் பாய்கிறது."),
    __t('After 4 minutes there are 20 litres in the tank.', "මිනිත්තු 4 කට පසු ටැංකියේ ලීටර් 20 ක් ඇත.", "4 நிமிடங்களின் பின் தாங்கியில் 20 லீற்றர் உள்ளது."),
    __t('After 8 minutes, 40 litres. The graph of volume against time is a straight line.', "මිනිත්තු 8 කට පසු ලීටර් 40. පරිමාව–කාල ප්‍රස්තාරය සරල රේඛාවකි.", "8 நிமிடங்களின் பின் 40 லீற்றர். கனவளவு–நேர வரைபு ஒரு நேர்கோடு."),
    __t('Rate = volume ÷ time = 40 ÷ 8 = 5 litres per minute. This is the gradient of the line.', "ශීඝ්‍රතාව = පරිමාව ÷ කාලය = 40 ÷ 8 = මිනිත්තුවට ලීටර් 5. මෙය රේඛාවේ අනුක්‍රමණයයි.", "வீதம் = கனவளவு ÷ நேரம் = 40 ÷ 8 = நிமிடத்துக்கு 5 லீற்றர். இது கோட்டின் படித்திறன்.")
  ],
  draw(t) {
    const tm = t <= 1 ? 4 * seg(t, 0, 1) : t <= 2 ? 4 + 4 * seg(t, 1, 2) : 8;
    const v = 5 * tm;
    let s = S.rect(60, 80, 160, 260, { fill: C.paper, stroke: C.ink, sw: 3 });
    const h = (v / 50) * 260;
    s += S.rect(63, 340 - h, 154, h - 2, { fill: C.blue, stroke: 'none', fop: 0.55 });
    s += S.rect(120, 40, 14, 40, { fill: C.muted, stroke: 'none' }) + S.rect(124, 80, 6, 340 - 80 - h, { fill: C.blue, stroke: 'none', op: tm < 8 ? 0.6 : 0 });
    s += S.text(140, 365, fmt(v, 0) + ' litres', { size: 15 });
    const A = axes({ xmin: 0, xmax: 10, ymin: 0, ymax: 50, x0: 300, y0: 40, w: 300, h: 300, step: 2, ystep: 10 });
    s += A.grid;
    s += S.seg([A.X(0), A.Y(0)], [A.X(tm), A.Y(v)], { stroke: C.teal, sw: 4 }) + S.dot([A.X(tm), A.Y(v)], { fill: C.coral });
    s += S.text(605, A.Y(0) + 32, __t('time (min)', "කාලය (min)", "நேரம் (min)"), { size: 12, fill: C.muted, anchor: 'end' });
    s += S.text(305, 30, __t('volume (l)', "පරිමාව (l)", "கனவளவு (l)"), { size: 12, fill: C.muted, anchor: 'start' });
    s += S.pill(450, 120, '5 l/min', { size: 17, w: 120, color: C.teal, op: seg(t, 2, 3) || (t >= 3 ? 1 : 0) });
    return s;
  }
};

/* ---------- inequality on a number line ---------- */
VIZ.numline = {
  caps: p => p.caps,
  draw(t, p) {
    const X = v => 60 + (v - p.min) * (520 / (p.max - p.min));
    let s = S.line(40, 260, 600, 260, { sw: 2.5 });
    for (let v = p.min; v <= p.max; v++) s += S.line(X(v), 250, X(v), 270, { sw: 2 }) + S.text(X(v), 292, String(v), { math: true, size: 17 });
    const L = p.lines;
    L.forEach((l, i) => {
      const k = i === 0 ? 1 : seg(t, i - 1, i);
      s += S.g(mathRow(320, 50 + i * 44, [l], { anchor: 'middle', size: 24, fill: i === L.length - 1 ? C.teal : C.ink }), { op: k });
    });
    const kr = seg(t, L.length - 1, L.length);
    const b = X(p.bound), dir = p.dir;
    const end = dir > 0 ? 600 : 40;
    s += S.line(b, 260, lerp(b, end, kr), 260, { stroke: C.teal, sw: 7 });
    if (kr > 0.9) s += S.arrow([lerp(b, end, 0.9), 260], [end + dir * 6, 260], { stroke: C.teal, sw: 7, head: 14 });
    s += S.circle(b, 260, 9, { fill: p.closed ? C.teal : C.paper, stroke: C.teal, sw: 3, op: seg(t, L.length - 1, L.length - 0.6) || (t >= L.length ? 1 : 0) });
    if (p.ints) {
      p.ints.forEach(v => { s += S.dot([X(v), 260], { r: 6, fill: C.coral, op: seg(t, L.length, L.length + 1) }); });
    }
    return s;
  }
};

/* ---------- arithmetic progressions ---------- */
VIZ.ap = {
  params: [
    { key: 'a', label: __t('first term a', "පළමු පදය a", "முதலாம் உறுப்பு a"), min: 1, max: 6, step: 1, value: 3 },
    { key: 'd', label: __t('difference d', "පොදු අන්තරය d", "வித்தியாசம் d"), min: 1, max: 4, step: 1, value: 2 }
  ],
  caps(p) {
    const { a, d } = p, n = 6, Tn = a + (n - 1) * d, Sn = (n / 2) * (2 * a + (n - 1) * d);
    if (p.mode === 'sum') return [
      __t(`Add the first ${n} terms of ${a}, ${a + d}, ${a + 2 * d}, ...`, `${a}, ${a + d}, ${a + 2 * d}, ... හි පළමු පද ${n} එකතු කරන්න`, `${a}, ${a + d}, ${a + 2 * d}, ... இன் முதல் ${n} உறுப்புகளைக் கூட்டுக`),
      __t('Make a second copy and turn it upside down.', "දෙවන පිටපතක් සාදා එය උඩු යටිකුරු කරන්න.", "இரண்டாவது பிரதியை எடுத்துத் தலைகீழாகத் திருப்புக."),
      __t(`Fit them together. Every column has height ${a} + ${Tn} = ${a + Tn}.`, `ඒවා එකට සවි කරන්න. සෑම තීරුවකම උස ${a} + ${Tn} = ${a + Tn}.`, `அவற்றைப் பொருத்துக. ஒவ்வொரு நிரலின் உயரமும் ${a} + ${Tn} = ${a + Tn}.`),
      __t(`The rectangle is ${n} × ${a + Tn} = ${n * (a + Tn)}, which is twice the sum.`, `සෘජුකෝණාස්‍රය ${n} × ${a + Tn} = ${n * (a + Tn)}, එය ඓක්‍යය මෙන් දෙගුණයකි.`, `செவ்வகம் ${n} × ${a + Tn} = ${n * (a + Tn)}; இது கூட்டுத்தொகையின் இருமடங்கு.`),
      `Sₙ = n/2 × (2a + (n − 1)d) = ${n}/2 × (${2 * a} + ${(n - 1) * d}) = ${Sn}.`
    ];
    return [
      __t(`The AP ${a}, ${a + d}, ${a + 2 * d}, ... starts at a = ${a} and goes up by d = ${d}.`, `${a}, ${a + d}, ${a + 2 * d}, ... සමාන්තර ශ්‍රේඪීය a = ${a} න් ආරම්භ වී d = ${d} කින් වැඩි වේ.`, `கூட்டல் விருத்தி ${a}, ${a + d}, ${a + 2 * d}, ... a = ${a} இல் தொடங்கி d = ${d} ஆல் அதிகரிக்கிறது.`),
      __t(`Each term adds one more d: T₂ = a + d, T₃ = a + 2d.`, `සෑම පදයක්ම තවත් d එකක් එකතු කරයි: T₂ = a + d, T₃ = a + 2d.`, `ஒவ்வோர் உறுப்பும் இன்னும் ஒரு d ஐக் கூட்டும்: T₂ = a + d, T₃ = a + 2d.`),
      __t(`The nth term adds (n − 1) lots of d.`, `n වන පදයට d, (n − 1) වාරයක් එකතු වේ.`, `n ஆம் உறுப்பு (n − 1) d களைக் கூட்டும்.`),
      __t(`Tₙ = a + (n − 1)d. So T₆ = ${a} + 5 × ${d} = ${Tn}.`, `Tₙ = a + (n − 1)d. එබැවින් T₆ = ${a} + 5 × ${d} = ${Tn}.`, `Tₙ = a + (n − 1)d. எனவே T₆ = ${a} + 5 × ${d} = ${Tn}.`)
    ];
  },
  draw(t, p) {
    const { a, d } = p, n = 6, u = 13, bw = 46, x0 = 70, yb = 360;
    let s = '';
    const Tn = a + (n - 1) * d;
    if (p.mode === 'sum') {
      const k1 = seg(t, 0, 1), k2 = seg(t, 1, 2), k3 = seg(t, 2, 3), k4 = seg(t, 3, 4);
      for (let i = 0; i < n; i++) {
        const h = (a + i * d) * u, x = x0 + i * (bw + 6);
        s += S.rect(x, yb - h, bw, h, { fill: C.blueL, stroke: C.blue, sw: 2 });
        s += S.text(x + bw / 2, yb - h / 2, String(a + i * d), { size: 14 });
        // flipped copy
        const h2 = (a + (n - 1 - i) * d) * u;
        const xc = lerp(x + 330, x, k2), yc = lerp(yb - h2, yb - h - h2, k2);
        s += S.rect(xc, yc, bw, h2, { fill: C.orangeL, stroke: C.orange, sw: 2, op: k1 });
        s += S.text(xc + bw / 2, yc + h2 / 2, String(a + (n - 1 - i) * d), { size: 14, op: k1 });
      }
      const H = (a + Tn) * u;
      s += S.rect(x0 - 3, yb - H - 3, n * (bw + 6) + 0, H + 6, { stroke: C.teal, sw: 3.5, op: k3 });
      s += S.text(x0 + (n * (bw + 6)) / 2, yb - H - 20, __t(`${n} columns × ${a + Tn}`, `තීරු ${n} × ${a + Tn}`, `${n} நிரல்கள் × ${a + Tn}`), { size: 15, fill: C.teal, op: k3 });
      s += S.pill(480, 60, 'Sₙ = ' + (n / 2) * (a + Tn), { size: 20, w: 170, color: C.teal, op: k4 || (t >= 4 ? 1 : 0) });
      return s;
    }
    for (let i = 0; i < n; i++) {
      const k = i === 0 ? 1 : seg(t, 0.3 + (i - 1) * 0.45, 0.3 + i * 0.45);
      const x = x0 + i * (bw + 30);
      s += S.rect(x, yb - a * u, bw, a * u, { fill: C.blueL, stroke: C.blue, sw: 2, op: k });
      for (let j = 0; j < i; j++) s += S.rect(x, yb - a * u - (j + 1) * d * u, bw, d * u, { fill: C.orangeL, stroke: C.orange, sw: 1.5, op: k });
      s += S.text(x + bw / 2, yb + 18, 'T' + '₁₂₃₄₅₆'[i], { size: 15, op: k });
      s += S.text(x + bw / 2, yb - (a + i * d) * u - 14, String(a + i * d), { size: 14, op: k, weight: 700 });
    }
    s += S.text(x0, 40, __t('blue = a', "නිල් = a", "நீலம் = a"), { size: 14, anchor: 'start', fill: C.blue });
    s += S.text(x0 + 90, 40, __t('orange = d', "තැඹිලි = d", "செம்மஞ்சள் = d"), { size: 14, anchor: 'start', fill: '#9A5B00' });
    s += S.pill(480, 40, 'Tₙ = a + (n − 1)d', { size: 18, w: 200, color: C.teal, op: seg(t, 2, 3) || (t >= 3 ? 1 : 0) });
    return s;
  }
};
