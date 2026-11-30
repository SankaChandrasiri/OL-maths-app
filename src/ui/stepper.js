/* Step-by-step worked examples for maths.
   Each line of working becomes its own step card: what we do, the line before and after
   (with the new part highlighted), and why it works. Medium examples ask the student to
   think of the next step first; hard examples leave the last step for the student
   (faded worked examples, after Renkl and Atkinson). */
(function () {
  const OL = window.OL = window.OL || {};

  const tokStr = t => Array.isArray(t) ? `${t[1]}/${t[2]}` : String(t);
  const plain = m => (Array.isArray(m) ? m : [m]).map(tokStr).join(' ').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
  const onlyText = m => (Array.isArray(m) ? m : [m]).every(t => !Array.isArray(t));
  const letters = s => (s.replace(/\b(sin|cos|tan|log|cm|mm|km|kg|m|g|s|h|min|Rs|cents?)\b/g, '').match(/(^|[^A-Za-zα-ω])[a-zA-Zθα-ω](?![A-Za-zα-ω])/g) || []).length;
  const digits = s => (s.match(/\d/g) || []).length;
  const OPS = /[×÷+−\-/²³√^]/;

  /** Split one long line "A = B = C" into "A = B" and "= C" so each step does one thing. */
  function split(line) {
    if (!onlyText(line.m)) return [line];
    const s = plain(line.m);
    const parts = s.split(/\s=\s/);
    if (parts.length < 3 || parts.some(x => !x)) return [line];
    if (!parts.slice(1, -1).some(x => OPS.test(x))) return [line];
    const out = [{ m: [`${parts[0]} = ${parts[1]}`], n: line.n }];
    for (let j = 2; j < parts.length; j++) {
      out.push({
        m: [`= ${parts[j]}`], auto: true,
        n: __t(`Work out ${parts[j - 1]} to get ${parts[j]}.`, `${parts[j - 1]} සුළු කර ${parts[j]} ලබා ගන්න.`, `${parts[j - 1]} ஐக் கணித்து ${parts[j]} ஐப் பெறுக.`)
      });
    }
    if (line.hi) out[out.length - 1].hi = 1;
    return out;
  }

  const KIND = {
    setup: () => [__t('Set up', 'සකස් කිරීම', 'அமைத்தல்'), __t('Begin with what the question gives you. Writing the rule or the facts first shows your method, and examiners give marks for method.', 'ප්‍රශ්නය ලබා දෙන දෙයින් ආරම්භ කරන්න. රීතිය හෝ කරුණු මුලින්ම ලිවීමෙන් ඔබේ ක්‍රමය පෙන්වයි; ක්‍රමයට ලකුණු ලැබේ.', 'கேள்வி தருவதிலிருந்து தொடங்குக. விதியை அல்லது தரவுகளை முதலில் எழுதுவது உங்கள் முறையைக் காட்டும்; முறைக்குப் புள்ளிகள் உண்டு.')],
    sub: () => [__t('Substitute', 'ආදේශ කිරීම', 'பிரதியிடல்'), __t('Put each number in place of its letter. Keep the same order, and put negative numbers in brackets, so nothing gets lost.', 'එක් එක් අකුර වෙනුවට එහි අගය යොදන්න. එකම අනුපිළිවෙළ තබා, සෘණ සංඛ්‍යා වරහන් තුළ ලියන්න.', 'ஒவ்வொரு எழுத்துக்கும் பதில் அதன் பெறுமானத்தை இடுக. அதே வரிசையை வைத்து, மறை எண்களை அடைப்புக்குள் எழுதுக.')],
    calc: () => [__t('Calculate', 'ගණනය කිරීම', 'கணித்தல்'), __t('Nothing new is added here; we only simplify the line above. Work in this order: brackets, powers, × and ÷, then + and −.', 'මෙහි අලුතින් කිසිවක් එකතු නොවේ; ඉහළ පේළිය සුළු කරනවා පමණි. අනුපිළිවෙළ: වරහන්, බල, × සහ ÷, ඉන්පසු + සහ −.', 'இங்கு புதிதாக எதுவும் சேர்க்கப்படவில்லை; மேலுள்ள வரியைச் சுருக்குகிறோம். வரிசை: அடைப்பு, அடுக்கு, × ÷, பின் + −.')],
    solve: () => [__t('Rearrange', 'නැවත සැකසීම', 'மாற்றியமைத்தல்'), __t('To get the unknown on its own, do the opposite operation to both sides (+ and − undo each other, × and ÷ undo each other). Doing the same to both sides keeps the equation balanced.', 'නොදන්නා අගය තනි කිරීමට දෙපසටම ප්‍රතිවිරුද්ධ ක්‍රියාව කරන්න (+ සහ −, × සහ ÷ එකිනෙක අවලංගු කරයි). දෙපසටම එකම දේ කිරීමෙන් සමීකරණය තුලනය වේ.', 'தெரியாததைத் தனிமைப்படுத்த இரு பக்கமும் எதிர்ச் செயலைச் செய்க (+, − ஒன்றையொன்று நீக்கும்; ×, ÷ உம் அப்படியே). இரு பக்கமும் ஒன்றே செய்வதால் சமன்பாடு சமநிலையில் இருக்கும்.')],
    answer: () => [__t('Answer', 'පිළිතුර', 'விடை'), __t('This is the final answer. Check that it has the right unit and a sensible size. If you can, put it back into the question to check it.', 'මෙය අවසන් පිළිතුරයි. නිවැරදි ඒකකය සහ සාධාරණ ප්‍රමාණය ඇති දැයි පරීක්ෂා කරන්න. හැකි නම් එය නැවත ප්‍රශ්නයට ආදේශ කර බලන්න.', 'இதுவே இறுதி விடை. சரியான அலகும் பொருத்தமான அளவும் உள்ளதா எனச் சரிபார்க்கவும். முடிந்தால் கேள்வியில் மீண்டும் இட்டுப் பார்க்கவும்.')],
    step: () => [__t('Next step', 'ඊළඟ පියවර', 'அடுத்த படி'), '']
  };

  /* What changed between two lines: the part of the old line that was replaced, and its replacement. */
  function change(a, b) {
    const x = a.split(' '), y = b.split(' ');
    let i = 0; while (i < x.length && i < y.length && x[i] === y[i]) i++;
    let j = 0; while (j < x.length - i && j < y.length - i && x[x.length - 1 - j] === y[y.length - 1 - j]) j++;
    return [x.slice(i, x.length - j).join(' '), y.slice(i, y.length - j).join(' ')];
  }
  const short = t => t.length <= 46;
  /** A specific explanation for a step, in the app's language. */
  function explain(kind, prev, cur) {
    if (kind === 'setup') return /=/.test(cur) && letters(cur) >= 1
      ? __t(`Write the rule or equation you will use: ${cur}.`, `භාවිත කරන නියමය හෝ සමීකරණය ලියන්න: ${cur}.`, `பயன்படுத்தும் விதியை அல்லது சமன்பாட்டை எழுதுக: ${cur}.`)
      : __t('Write down what the question gives you.', 'ප්‍රශ්නය ලබා දෙන දේ ලියා ගන්න.', 'வினா தருவதை எழுதுக.');
    const [was, now] = prev ? change(prev, cur) : ['', ''];
    if (kind === 'sub') {
      const a = prev.split(' '), b = cur.split(' '), pairs = [];
      if (a.length === b.length) a.forEach((t, k) => { if (/^[a-zA-Zθα-ω]$/.test(t) && /^-?[\d.]+$/.test(b[k]) && !pairs.some(p => p[0] === t)) pairs.push([t, b[k]]); });
      const list = pairs.map(p => `${p[0]} = ${p[1]}`).join(', ');
      return list ? __t(`Put ${list} into the line above.`, `ඉහළ පේළියට ${list} ආදේශ කරන්න.`, `மேலுள்ள வரியில் ${list} ஐப் பிரதியிடுக.`)
        : __t('Put the numbers from the question in place of the letters.', 'ප්‍රශ්නයේ සංඛ්‍යා අකුරු වෙනුවට ආදේශ කරන්න.', 'வினாவிலுள்ள எண்களை எழுத்துகளுக்குப் பதிலாக இடுக.');
    }
    if (kind === 'answer') return __t(`So ${cur.replace(/^=\s*/, '')}. Check the unit, and that the size makes sense.`, `එබැවින් ${cur.replace(/^=\s*/, '')}. ඒකකය සහ ප්‍රමාණය සාධාරණදැයි පරීක්ෂා කරන්න.`, `எனவே ${cur.replace(/^=\s*/, '')}. அலகையும் அளவு பொருத்தமா எனவும் சரிபார்க்க.`);
    if (kind === 'solve') { const v = cur.split(' = ')[0].trim();
      return __t(`Do the same to both sides so that ${v} is on its own.`, `${v} තනිව ලැබෙන සේ දෙපසටම එකම දේ කරන්න.`, `${v} தனியாக வர இருபக்கமும் ஒரே செயலைச் செய்க.`); }
    if (was && now && short(was) && short(now)) return kind === 'calc'
      ? __t(`Work out ${was} = ${now}.`, `${was} = ${now} ලෙස ගණනය කරන්න.`, `${was} = ${now} எனக் கணிக்க.`)
      : __t(`Change ${was} into ${now}.`, `${was}, ${now} ලෙස වෙනස් කරන්න.`, `${was} ஐ ${now} ஆக மாற்றுக.`);
    return kind === 'calc' ? __t('Simplify the line above: brackets, powers, × and ÷, then + and −.', 'ඉහළ පේළිය සුළු කරන්න: වරහන්, බල, × සහ ÷, පසුව + සහ −.', 'மேலுள்ள வரியைச் சுருக்குக: அடைப்பு, வலு, × ÷, பின் + −.')
      : __t('Use the line above to write the next line.', 'ඊළඟ පේළිය ලිවීමට ඉහළ පේළිය භාවිත කරන්න.', 'அடுத்த வரியை எழுத மேலுள்ள வரியைப் பயன்படுத்துக.');
  }

  /** Turn the lines of a worked example into explained steps. */
  function expand(lines) {
    const flat = [];
    lines.forEach(l => split(l).forEach(x => flat.push(x)));
    return flat.map((l, i) => {
      const s = plain(l.m), prev = i ? plain(flat[i - 1].m) : '';
      let kind = 'step';
      if (i === 0) kind = 'setup';
      else if (l.hi && i === flat.length - 1) kind = 'answer';
      else if (letters(prev) >= 2 && letters(s) < letters(prev) && digits(s) > digits(prev)) kind = 'sub';
      else if (/^=/.test(s)) kind = 'calc';
      else if (/^[a-zA-Zθα-ω]\S{0,3} = /.test(s)) {
        const v = s.split(' = ')[0].trim(), pl = prev.split(' = ')[0];
        if (pl.includes(v) && pl.length > v.length && /[+−\-×÷\d/]/.test(pl.replace(v, ''))) kind = 'solve';
      }
      const [label, why] = l.lab ? [l.lab, l.why || ''] : KIND[kind]();   // text subjects name their own steps
      let n = l.n || '';
      /* a line with no explanation of its own (or one only written in English while the app is in
         Sinhala or Tamil) gets one built from what actually changed since the line above */
      const local = /[\u0D80-\u0DFF\u0B80-\u0BFF]/.test(n), want = window.LANG === 'si' || window.LANG === 'ta';
      const he = x => String(x).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
      if (!l.lab && (!n || (want && !local))) {
        const auto = explain(kind, he(prev), he(s));
        n = n && want ? `${auto}<span class="stp-en">${n}</span>` : auto;
      }
      return { m: l.m, n, hi: l.hi, kind, label, why, prev: i ? flat[i - 1].m : null };
    });
  }

  /** Mark the parts of a line that are new compared with the line before. */
  function marked(m, prev, mathHTML) {
    if (!prev || !onlyText(m)) return mathHTML(m);
    const seen = {};
    plain(prev).split(' ').forEach(w => { seen[w] = (seen[w] || 0) + 1; });
    return plain(m).split(' ').map(w => {
      if (seen[w]) { seen[w]--; return mathHTML(w); }
      if (/^[=×÷+−\-:(),]+$/.test(w)) return mathHTML(w);   // operators alone are not news
      return `<mark class="nw">${mathHTML(w)}</mark>`;
    }).join(' ');
  }

  const LS = 'ol-exthink';
  const thinkOn = () => { try { return localStorage.getItem(LS) !== '0'; } catch (e) { return true; } };

  /** Mount the step-by-step viewer. opts: { lv, fig, mathHTML, figSVG, motionOK, onEnd, onStep } */
  function mount(host, lines, opts) {
    const steps = expand(lines), n = steps.length;
    const mode = /hard/i.test(opts.lvKey || '') ? 'fade' : /medium/i.test(opts.lvKey || '') ? 'think' : 'show';
    let i = 0, ended = false, gate = false, dir = 1;
    host.innerHTML = `<div class="stp">
      ${opts.fig ? `<div class="stp-fig">${opts.figSVG(opts.fig)}</div>` : ''}
      <div class="stp-mode">${mode === 'fade' ? `<span class="chip mid">${__t('Your turn at the end', 'අවසානයේ ඔබේ වාරය', 'இறுதியில் உங்கள் முறை')}</span>` : mode === 'think' ? `<span class="chip br">${__t('Think before each step', 'සෑම පියවරකටම පෙර සිතන්න', 'ஒவ்வொரு படிக்கும் முன் சிந்தியுங்கள்')}</span>` : `<span class="chip ok">${__t('Fully worked', 'සම්පූර්ණයෙන් විසඳා ඇත', 'முழுமையாகத் தீர்க்கப்பட்டது')}</span>`}
        <label class="stp-tg"><input type="checkbox" id="stpThink"${thinkOn() ? ' checked' : ''}> ${__t('Think-first prompts', 'පළමුව සිතීමේ ඉඟි', 'முதலில் சிந்திக்கும் தூண்டல்கள்')}</label></div>
      <div class="stp-view" aria-live="polite"></div>
      <div class="stp-nav">
        <button type="button" class="btn stp-b" aria-label="${__t('Previous step', 'පෙර පියවර', 'முந்தைய படி')}">←</button>
        <div class="stp-dots">${steps.map((s, k) => `<i data-k="${k}" class="${s.kind}"></i>`).join('')}</div>
        <button type="button" class="btn pri stp-n">${__t('Next step', 'ඊළඟ පියවර', 'அடுத்த படி')} →</button>
      </div>
      <details class="stp-all"><summary>${__t('See the whole solution', 'සම්පූර්ණ විසඳුම බලන්න', 'முழுத் தீர்வையும் பார்')}</summary>
        <ol>${steps.map(s => `<li class="${s.hi ? 'fin' : ''}"><span class="math">${opts.mathHTML(s.m)}</span><small>${s.n}</small></li>`).join('')}</ol></details></div>`;
    const view = host.querySelector('.stp-view'), bBack = host.querySelector('.stp-b'), bNext = host.querySelector('.stp-n');
    const tg = host.querySelector('#stpThink');
    tg.onchange = () => { try { localStorage.setItem(LS, tg.checked ? '1' : '0'); } catch (e) { /* ignore */ } };

    const card = k => {
      const s = steps[k];
      return `<article class="stp-card k-${s.kind}">
        <div class="stp-h"><span class="stp-num">${__t('Step', 'පියවර', 'படி')} ${k + 1}/${n}</span><span class="stp-kind">${s.label}</span></div>
        <p class="stp-do">${s.n}</p>
        ${s.prev ? `<div class="stp-prev math">${opts.mathHTML(s.prev)}</div><div class="stp-arrow" aria-hidden="true">↓</div>` : ''}
        <div class="stp-line math${s.hi ? ' fin' : ''}">${(opts.noMark ? opts.mathHTML(s.m) : marked(s.m, s.prev, opts.mathHTML))}</div>
        ${s.why ? `<details class="stp-why"${k === 0 ? '' : ''}><summary>${__t('Why does this work?', 'මෙය ක්‍රියා කරන්නේ ඇයි?', 'இது ஏன் சரி?')}</summary><p>${s.why}</p></details>` : ''}
      </article>`;
    };
    const gateCard = k => {
      const s = steps[k], last = k === n - 1 && mode === 'fade';
      return `<article class="stp-card stp-gate">
        <div class="stp-h"><span class="stp-num">${__t('Step', 'පියවර', 'படி')} ${k + 1}/${n}</span><span class="stp-kind">${last ? __t('Your turn', 'ඔබේ වාරය', 'உங்கள் முறை') : __t('Think first', 'පළමුව සිතන්න', 'முதலில் சிந்தியுங்கள்')}</span></div>
        ${s.prev ? `<div class="stp-prev math">${opts.mathHTML(s.prev)}</div><div class="stp-arrow" aria-hidden="true">↓</div>` : ''}
        <div class="stp-blank">?</div>
        <p class="stp-do">${last ? __t('Work out the last step yourself on paper. Then check it.', 'අවසාන පියවර ඔබම කඩදාසියක විසඳන්න. ඉන්පසු පරීක්ෂා කරන්න.', 'கடைசிப் படியை நீங்களே தாளில் செய்யுங்கள். பின் சரிபாருங்கள்.') : __t('What should we do next? Say it or write it, then show the step to check.', 'ඊළඟට කළ යුත්තේ කුමක්ද? එය කියා හෝ ලියා, ඉන්පසු පියවර පෙන්වා පරීක්ෂා කරන්න.', 'அடுத்து என்ன செய்ய வேண்டும்? சொல்லுங்கள் அல்லது எழுதுங்கள், பின் படியைக் காட்டிச் சரிபாருங்கள்.')}</p>
      </article>`;
    };
    function render(animate) {
      const html = gate ? gateCard(i) : card(i);
      const old = view.lastElementChild;
      [...view.children].forEach(c => { if (c !== old) c.remove(); });   // a quick second tap: drop the card that was already leaving
      const go = animate && opts.motionOK() && old;
      const el = document.createElement('div'); el.className = 'stp-slot'; el.innerHTML = html;
      if (go) {
        el.classList.add(dir > 0 ? 'in-r' : 'in-l');
        old.classList.add(dir > 0 ? 'out-l' : 'out-r');
        view.style.height = old.offsetHeight + 'px';
        view.appendChild(el);
        requestAnimationFrame(() => { view.style.height = el.offsetHeight + 'px'; el.classList.remove('in-r', 'in-l'); });
        setTimeout(() => { old.remove(); if (view.lastElementChild === el) view.style.height = ''; }, 320);
      } else { view.innerHTML = ''; view.appendChild(el); }
      host.querySelectorAll('.stp-dots i').forEach((d, k) => { d.classList.toggle('on', k === i); d.classList.toggle('done', k < i || (k === i && !gate)); });
      bBack.disabled = i === 0 && !gate;
      bNext.textContent = gate ? (i === n - 1 && mode === 'fade' ? __t('Check my answer', 'මගේ පිළිතුර පරීක්ෂා කරන්න', 'என் விடையைச் சரிபார்') : __t('Show the step', 'පියවර පෙන්වන්න', 'படியைக் காட்டு'))
        : i === n - 1 ? __t('Done ✓', 'අවසන් ✓', 'முடிந்தது ✓') : __t('Next step →', 'ඊළඟ පියවර →', 'அடுத்த படி →');
      bNext.classList.toggle('ok', !gate && i === n - 1);
      if (!gate && opts.onStep) opts.onStep(i, n);
      if (!gate && i === n - 1 && !ended) { ended = true; if (opts.onEnd) opts.onEnd(); }
    }
    const needGate = k => k > 0 && ((mode === 'fade' && k === n - 1) || (mode !== 'show' && tg.checked && steps[k].kind !== 'calc'));
    function next() {
      if (gate) { gate = false; dir = 1; render(true); return; }
      if (i >= n - 1) { if (opts.onDone) opts.onDone(); return; }
      i++; dir = 1; gate = needGate(i); render(true);
    }
    function prev() {
      if (gate) { gate = false; i--; dir = -1; render(true); return; }
      if (i === 0) return; i--; dir = -1; render(true);
    }
    function go(k) { k = Math.max(0, Math.min(n - 1, k)); dir = k >= i ? 1 : -1; i = k; gate = false; render(true); }
    bNext.onclick = next; bBack.onclick = prev;
    host.querySelectorAll('.stp-dots i').forEach(d => d.addEventListener('click', () => { const k = +d.dataset.k; if (k <= i || ended) go(k); }));
    /* swipe on the card */
    let sx = 0, sy = 0, on = false;
    view.addEventListener('touchstart', e => { const t = e.touches[0]; sx = t.clientX; sy = t.clientY; on = true; }, { passive: true });
    view.addEventListener('touchend', e => {
      if (!on) return; on = false;
      const t = e.changedTouches[0], dx = t.clientX - sx, dy = t.clientY - sy;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.4) { e.stopPropagation(); dx < 0 ? next() : prev(); }
    });
    view.classList.add('no-swipe');
    render(false);
    return { destroy() { host.innerHTML = ''; }, go, next, prev, steps, get i() { return i; } };
  }

  OL.stepper = { expand, mount, plain };
})();
