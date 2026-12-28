/* First-run introduction: language, grade, how the app works, the study coach,
   and the teacher-and-textbook notice (which cannot be skipped).
   Shown once; can be opened again from Settings. */
(function () {
  const STEP = 'ol-onb-step';
  const ART = {
    welcome: `<svg class="art" viewBox="0 0 300 190" aria-hidden="true">
      <rect x="20" y="18" width="260" height="160" rx="22" fill="var(--paper)" stroke="var(--line)"/>
      <path d="M50 150 L50 40 M50 150 L250 150" stroke="var(--line2)" stroke-width="3" stroke-linecap="round"/>
      <path d="M50 140 Q110 140 150 90 T250 40" fill="none" stroke="#2F67CF" stroke-width="5" stroke-linecap="round" stroke-dasharray="320" stroke-dashoffset="320"><animate attributeName="stroke-dashoffset" from="320" to="0" dur="1.6s" fill="freeze"/></path>
      <polygon points="80,128 130,128 80,78" fill="#F2A93B" opacity=".9"><animate attributeName="opacity" from="0" to=".9" dur="1s" begin=".6s" fill="freeze"/></polygon>
      <circle cx="250" cy="40" r="9" fill="#1C9461"><animate attributeName="r" values="0;11;9" dur=".6s" begin="1.4s" fill="freeze"/></circle>
      <text x="200" y="128" font-size="26" font-weight="800" fill="var(--brand)" font-family="Georgia,serif">π r²</text></svg>`,
    how: `<svg class="art" viewBox="0 0 300 150" aria-hidden="true">
      <g><rect x="8" y="22" width="84" height="100" rx="16" fill="var(--brandL)"/><circle cx="50" cy="62" r="20" fill="#2F67CF"/><path d="M44 52v20l17-10z" fill="#fff"/><rect x="24" y="96" width="52" height="8" rx="4" fill="#2F67CF" opacity=".35"/></g>
      <g><rect x="108" y="22" width="84" height="100" rx="16" fill="var(--amberL)"/><rect x="122" y="40" width="56" height="10" rx="5" fill="#F2A93B"/><rect x="122" y="60" width="44" height="10" rx="5" fill="#F2A93B" opacity=".7"/><rect x="122" y="80" width="50" height="10" rx="5" fill="#F2A93B" opacity=".45"/><text x="150" y="112" text-anchor="middle" font-size="12" font-weight="800" fill="var(--amberT)">1 · 2 · 3</text></g>
      <g><rect x="208" y="22" width="84" height="100" rx="16" fill="var(--greenL)"/><circle cx="250" cy="66" r="24" fill="#1C9461"/><path d="M238 66l9 9 16-18" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><text x="250" y="112" text-anchor="middle" font-size="12" font-weight="800" fill="var(--greenT)">7/10</text></g>
      <path d="M95 72h10M195 72h10" stroke="var(--muted)" stroke-width="3" stroke-linecap="round"/></svg>`,
    coach: `<svg class="art" viewBox="0 0 300 160" aria-hidden="true">
      <rect x="20" y="14" width="260" height="132" rx="20" fill="var(--paper)" stroke="var(--line)"/>
      ${[[50, 70, '#C8432A'], [90, 50, '#F2A93B'], [130, 85, '#1C9461'], [170, 100, '#1C9461'], [210, 92, '#2F67CF']].map(([x, h, c], i) => `<rect x="${x}" y="${128 - h}" width="26" height="${h}" rx="6" fill="${c}"><animate attributeName="height" from="0" to="${h}" dur=".6s" begin="${i * .12}s" fill="freeze"/><animate attributeName="y" from="128" to="${128 - h}" dur=".6s" begin="${i * .12}s" fill="freeze"/></rect>`).join('')}
      <circle cx="250" cy="44" r="18" fill="url(#sp)"/><path d="M250 33l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" fill="#fff"/>
      <defs><linearGradient id="sp" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7A4FD8"/><stop offset="1" stop-color="#2F6FDE"/></linearGradient></defs></svg>`,
    teacher: `<svg class="art" viewBox="0 0 300 160" aria-hidden="true">
      <rect x="40" y="14" width="220" height="100" rx="10" fill="#1F4D3F"/><rect x="40" y="14" width="220" height="100" rx="10" fill="none" stroke="#8B6B3E" stroke-width="6"/>
      <text x="70" y="58" font-size="22" fill="#fff" font-family="Georgia,serif">a² + b² = c²</text><path d="M70 80h120" stroke="#fff" stroke-width="2" opacity=".5"/>
      <circle cx="222" cy="98" r="16" fill="#F2C9A0"/><path d="M200 150c0-22 10-34 22-34s22 12 22 34z" fill="#2F67CF"/>
      <g transform="translate(66 118)"><path d="M0 8 L40 0 L80 8 L80 40 L40 32 L0 40z" fill="#F2A93B"/><path d="M40 0v32" stroke="#7A4A00" stroke-width="2"/></g></svg>`
  };

  function show(opts = {}) {
    const first = !opts.again;
    let step = +(OL.get(STEP, '0')) || 0;
    if (opts.again) step = 0;
    let gradeChoice = OL.get('ol-grade', '10');
    const startGrade = gradeChoice;
    let agreed = false;
    const N = 5;
    const el = document.createElement('div');
    el.className = 'onb'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true');
    el.setAttribute('aria-label', __t('Introduction', 'හැඳින්වීම', "அறிமுகம்"));
    document.body.appendChild(el);
    document.body.style.overflow = 'hidden';
    let dir = 1;

    function screen(i) {
      switch (i) {
        case 0: return `${OL.lagoon.mark()}<h1>${__t(OL.APP === 'maths' ? 'Welcome to EduLab OL Maths' : 'Welcome to EduLab OL', OL.APP === 'maths' ? 'EduLab OL Maths වෙත සාදරයෙන් පිළිගනිමු' : 'EduLab OL වෙත සාදරයෙන් පිළිගනිමු', OL.APP === 'maths' ? 'EduLab OL Maths இற்கு வரவேற்கிறோம்' : 'EduLab OL இற்கு வரவேற்கிறோம்')}</h1>
          <p class="lead">${OL.APP === 'maths' ? __t('Grade 10 and 11 mathematics for the GCE O/L: animated lessons, step-by-step worked examples and practice tests.', 'අ.පො.ස. සාමාන්‍ය පෙළ සඳහා 10 සහ 11 ශ්‍රේණි ගණිතය: සජීවී පාඩම්, පියවරෙන් පියවර විසඳූ උදාහරණ සහ පුහුණු පරීක්ෂණ.', "க.பொ.த. சாதாரண தரத்துக்கான தரம் 10, 11 கணிதம்: அசைவூட்டப் பாடங்கள், படிப்படியாகச் செய்து காட்டப்பட்ட உதாரணங்கள், பயிற்சிப் பரீட்சைகள்.") : __t('Grade 10 and 11 Maths and Science for the GCE O/L: animated lessons, step-by-step worked examples, practicals and practice papers.', 'අ.පො.ස. සාමාන්‍ය පෙළ සඳහා 10 සහ 11 ශ්‍රේණි ගණිතය සහ විද්‍යාව: සජීවී පාඩම්, පියවරෙන් පියවර විසඳූ උදාහරණ, ප්‍රායෝගික සහ පුහුණු ප්‍රශ්න පත්‍ර.', 'க.பொ.த. சாதாரண தரத்துக்கான 10, 11 ஆம் தரக் கணிதமும் விஞ்ஞானமும்: இயங்கும் பாடங்கள், படிப்படியாகத் தீர்த்த உதாரணங்கள், செய்முறைகள், பயிற்சி வினாத்தாள்கள்.')}</p>
          <p class="lead" style="margin-top:16px;font-weight:700">Choose your language · ඔබේ භාෂාව තෝරන්න · உங்கள் மொழியைத் தெரிவுசெய்க</p>
          <div class="choice c3"><button type="button" data-lang="en" class="${LANG === 'en' ? 'on' : ''}">English<small>Lessons in English</small></button><button type="button" data-lang="si" class="${LANG === 'si' ? 'on' : ''}">සිංහල<small>සිංහලෙන් පාඩම්</small></button><button type="button" data-lang="ta" class="${LANG === 'ta' ? 'on' : ''}">தமிழ்<small>தமிழில் பாடங்கள்</small></button></div>`;
        case 1: return `<h1>${__t('Which grade are you in?', 'ඔබ සිටින්නේ කුමන ශ්‍රේණියේ ද?', "நீங்கள் எந்தத் தரத்தில் கற்கிறீர்கள்?")}</h1>
          <p class="lead">${__t('You can switch grade at any time from Settings.', 'සැකසීම් තුළින් ඕනෑම වේලාවක ශ්‍රේණිය වෙනස් කළ හැක.', "அமைப்புகளில் எந்நேரத்திலும் தரத்தை மாற்றலாம்.")}</p>
          <div class="choice">${['10', '11'].map(g => `<button type="button" data-grade="${g}" class="${gradeChoice === g ? 'on' : ''}">${__t(`Grade ${g}`, `${g} ශ්‍රේණිය`, `தரம் ${g}`)}<small>${g === '10' ? __t('32 units · 103 sections', 'පාඩම් 32 · කොටස් 103', "32 பாடங்கள் · 103 பகுதிகள்") : __t('25 units · 84 sections', 'පාඩම් 25 · කොටස් 84', "25 பாடங்கள் · 84 பகுதிகள்")}</small></button>`).join('')}</div>`;
        case 2: return `${ART.how}<h1>${__t('How each section works', 'සෑම කොටසක්ම ක්‍රියා කරන ආකාරය', "ஒவ்வொரு பகுதியும் அமைந்துள்ள விதம்")}</h1>
          <div class="feat">
            <div><i style="background:#2F67CF">1</i><span><b>${__t('Learn', 'ඉගෙන ගන්න', "கற்றல்")}</b>${__t('Read the short explanation and watch the animation step by step.', 'කෙටි පැහැදිලි කිරීම කියවා සජීවිකරණය පියවරෙන් පියවර නරඹන්න.', "சுருக்கமான விளக்கத்தை வாசித்து அசைவூட்டத்தைப் படிப்படியாகப் பார்க்க.")}</span></div>
            <div><i style="background:#E0951F">2</i><span><b>${__t('Examples', 'උදාහරණ', "உதாரணங்கள்")}</b>${__t('Five worked examples from easy to hard, with an explanation for every step.', 'පහසු සිට අපහසු දක්වා විසඳූ උදාහරණ 5 ක්, සෑම පියවරකටම පැහැදිලි කිරීමක් සමඟ.', "இலகுவானதிலிருந்து கடினமானது வரை செய்து காட்டப்பட்ட ஐந்து உதாரணங்கள்; ஒவ்வொரு படிக்கும் விளக்கத்துடன்.")}</span></div>
            <div><i style="background:#1C9461">3</i><span><b>${__t('Practice', 'පුහුණුව', "பயிற்சி")}</b>${__t('Ten questions, each answer explained step by step. Score 7 or more to complete the section.', 'ප්‍රශ්න 10 ක්; සෑම පිළිතුරක්ම පියවරෙන් පියවර පැහැදිලි කෙරේ. කොටස සම්පූර්ණ කිරීමට ලකුණු 7 ක් හෝ වැඩියෙන් ලබා ගන්න.', "பத்து வினாக்கள்; ஒவ்வொரு விடையும் படிப்படியாக விளக்கப்படும். பகுதியை நிறைவுசெய்ய 7 அல்லது அதற்கு மேற்பட்ட புள்ளிகள் பெறுக.")}</span></div></div>`;
        case 3: return `${ART.coach}<h1>${__t('Your study coach', 'ඔබේ අධ්‍යයන උපදේශකයා', "உங்கள் கற்றல் ஆலோசகர்")}</h1>
          <div class="feat">
            <div><i style="background:linear-gradient(135deg,#7A4FD8,#2F6FDE)">✦</i><span><b>${__t('Smart suggestions', 'ස්මාර්ට් යෝජනා', "நுண்ணறிவுப் பரிந்துரைகள்")}</b>${__t('The app looks at your scores and suggests which sections to improve, refresh or learn next.', 'යෙදුම ඔබේ ලකුණු සලකා බලා වැඩිදියුණු කළ යුතු, නැවත මතක් කළ යුතු හෝ ඊළඟට ඉගෙන ගත යුතු කොටස් යෝජනා කරයි.', "உங்கள் புள்ளிகளைக் கொண்டு, மேம்படுத்த, மீள நினைவூட்ட அல்லது அடுத்ததாகக் கற்க வேண்டிய பகுதிகளைச் செயலி பரிந்துரைக்கும்.")}</span></div>
            <div><i style="background:#E0951F">★</i><span><b>${__t('Review cards', 'පුනරීක්ෂණ කාඩ්පත්', "மீட்டல் அட்டைகள்")}</b>${__t('Questions you get wrong come back after 1, 3 and 7 days, so you remember them.', 'ඔබ වැරදි කරන ප්‍රශ්න දින 1, 3 සහ 7 කට පසු නැවත පැමිණේ; එවිට ඒවා මතකයේ රැඳේ.', "நீங்கள் தவறும் வினாக்கள் 1, 3, 7 நாள்களின் பின்னர் மீண்டும் வரும்; அதனால் அவை நினைவில் நிலைக்கும்.")}</span></div>
            <div><i style="background:#2F67CF">✓</i><span><b>${__t('Progress', 'ප්‍රගතිය', "முன்னேற்றம்")}</b>${__t('See each section’s level, your scores and your study days. Progress is saved only on this device.', 'සෑම කොටසකම මට්ටම, ඔබේ ලකුණු සහ අධ්‍යයන දින බලන්න. ප්‍රගතිය සුරැකෙන්නේ මෙම උපාංගයේ පමණි.', "ஒவ்வொரு பகுதியினதும் மட்டம், உங்கள் புள்ளிகள், கற்ற நாள்கள் ஆகியவற்றைப் பார்க்க. முன்னேற்றம் இச்சாதனத்தில் மாத்திரமே சேமிக்கப்படும்.")}</span></div></div>`;
        default: return `${ART.teacher}<h1>${__t('Your teacher comes first', 'ඔබේ ගුරුවරයා ප්‍රමුඛයි', "உங்கள் ஆசிரியரே முதன்மையானவர்")}</h1>
          <p class="lead">${__t('Please read this before you start.', 'ආරම්භ කිරීමට පෙර කරුණාකර මෙය කියවන්න.', "தொடங்குவதற்கு முன் தயவுசெய்து இதனை வாசிக்க.")}</p>
          <div class="warn"><b>${__t('Important', 'වැදගත්', "முக்கியம்")}</b><ul>
            <li>${__t('This app is not a substitute for your teacher or your textbook.', 'මෙම යෙදුම ඔබේ ගුරුවරයාට හෝ පෙළපොතට ආදේශකයක් නොවේ.', "இச்செயலி உங்கள் ஆசிரியருக்கோ பாடநூலுக்கோ மாற்றீடு அல்ல.")}</li>
            <li>${__t('It is only for revising and strengthening what you learn in class.', 'එය පන්තියේදී ඉගෙන ගන්නා දේ පුනරීක්ෂණය කිරීමට සහ ශක්තිමත් කිරීමට පමණි.', "வகுப்பில் கற்பவற்றை மீட்டுவதற்கும் வலுப்படுத்துவதற்கும் மாத்திரமே இது உரியது.")}</li>
            <li>${__t('Follow your school lessons and the government textbook, and ask your teacher whenever something is unclear.', 'පාසල් පාඩම් සහ රජයේ පෙළපොත අනුගමනය කරන්න; යමක් පැහැදිලි නැති විට ඔබේ ගුරුවරයාගෙන් අසන්න.', "பாடசாலைப் பாடங்களையும் அரசாங்கப் பாடநூலையும் பின்பற்றுக; ஏதேனும் தெளிவில்லாதபோது உங்கள் ஆசிரியரிடம் கேட்க.")}</li>
            <li>${__t('The practice questions are not past papers and do not predict exam results.', 'පුහුණු ප්‍රශ්න පසුගිය විභාග ප්‍රශ්න පත්‍ර නොවන අතර විභාග ප්‍රතිඵල පුරෝකථනය නොකරයි.', "பயிற்சி வினாக்கள் கடந்தகால வினாத்தாள்கள் அல்ல; அவை பரீட்சைப் பெறுபேறுகளை முன்கூட்டிக் கூறுவதில்லை.")}</li></ul></div>
          <label class="agree${agreed ? ' on' : ''}"><input type="checkbox" id="onbAgree"${agreed ? ' checked' : ''}><span>${__t('I understand. I will use this app together with my teacher and my textbook.', 'මට තේරුණා. මම මෙම යෙදුම මගේ ගුරුවරයා සහ පෙළපොත සමඟ භාවිත කරමි.', "புரிந்துகொண்டேன். இச்செயலியை என் ஆசிரியருடனும் பாடநூலுடனும் சேர்த்தே பயன்படுத்துவேன்.")}</span></label>`;
      }
    }
    function render() {
      const last = step === N - 1;
      const canSkip = step >= 2 && !last;
      el.innerHTML = `<div class="otop">
          ${step > 0 ? `<button type="button" class="btn ghost sm" data-act="back">← ${__t('Back', 'ආපසු', "பின்செல்")}</button>` : (first ? '<span></span>' : `<button type="button" class="btn ghost sm" data-act="close">${__t('Close', 'වසන්න', "மூடுக")}</button>`)}
          <div class="odots" aria-hidden="true">${Array.from({ length: N }, (_, k) => `<i class="${k === step ? 'on' : ''}"></i>`).join('')}</div>
          ${canSkip ? `<button type="button" class="btn ghost sm" data-act="skip">${__t('Skip', 'මඟ හරින්න', "தவிர்க்க")}</button>` : '<span style="width:60px"></span>'}</div>
        <div class="obody"><div class="oslide${dir < 0 ? ' back' : ''}">${screen(step)}</div></div>
        <div class="ofoot"><button type="button" class="btn pri" data-act="next" ${last && !agreed ? 'disabled' : ''}>${last ? __t('Start learning', 'ඉගෙනීම අරඹන්න', "கற்கத் தொடங்குக") : __t('Continue', 'ඉදිරියට', "தொடர்க")} →</button></div>`;
      el.querySelectorAll('[data-lang]').forEach(b => b.onclick = () => {
        if (b.dataset.lang !== LANG) { OL.set('ol-lang', b.dataset.lang); OL.set(STEP, '1'); location.reload(); return; }
        go(1);
      });
      el.querySelectorAll('[data-grade]').forEach(b => b.onclick = () => { gradeChoice = b.dataset.grade; OL.set('ol-grade', gradeChoice); render(); });
      const ag = el.querySelector('#onbAgree');
      if (ag) ag.onchange = () => { agreed = ag.checked; el.querySelector('.agree').classList.toggle('on', agreed); el.querySelector('[data-act=next]').disabled = !agreed; };
      el.querySelectorAll('[data-act]').forEach(b => b.onclick = () => {
        const a = b.dataset.act;
        if (a === 'back') go(step - 1);
        else if (a === 'skip') go(N - 1);
        else if (a === 'close') finish(false);
        else if (a === 'next') { if (step === N - 1) finish(true); else go(step + 1); }
      });
    }
    function go(i) { dir = i >= step ? 1 : -1; step = Math.max(0, Math.min(N - 1, i)); OL.set(STEP, String(step)); render(); }
    function finish(done) {
      if (done) { OL.set('ol-onboarded', '1'); OL.set('ol-agreed', new Date().toISOString()); }
      OL.set(STEP, '0');
      document.body.style.overflow = '';
      if (gradeChoice !== startGrade || (done && gradeChoice !== (window.GRADE || '10'))) { location.hash = '#home'; location.reload(); return; }
      el.remove();
      if (opts.onDone) opts.onDone();
    }
    el.addEventListener('keydown', e => { if (e.key === 'Escape' && !first) finish(false); });
    render();
  }

  OL.onboard = { show, needed: () => OL.get('ol-onboarded', '') !== '1' };
})();
