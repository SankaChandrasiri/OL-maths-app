/* Play mode for every animation and 3D model.
   The same picture has two modes: Watch (as before) and Play (3–5 short rounds).
   The student has to use the idea to win a round: set the sliders to hit a target, work out the
   missing number, predict the next step, put steps in order, name or find a part, trace a route.
   Rules: predict first, then watch what really happens, then read why. First try = full marks,
   after a hint or a second try = half. No timers, no lives, nothing is lost. Stars are kept with
   the student's progress and never change a quiz mark. */
(function () {
  const OL = window.OL = window.OL || {};
  const S = OL.sci, T = S.T, esc = S.esc;
  const calm = () => (OL.fx ? OL.fx.calm() : false) || document.documentElement.classList.contains('calm');
  const rnd = n => Math.floor(Math.random() * n), pick = a => a[rnd(a.length)];
  const mix = a => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = rnd(i + 1); [b[i], b[j]] = [b[j], b[i]]; } return b; };
  const plain = h => { const d = document.createElement('div'); d.innerHTML = String(h); return d.textContent.replace(/\s+/g, ' ').trim(); };
  const uniq = a => [...new Set(a)];

  /* ---------- stars ---------- */
  const book = () => { const P = S.P(); return P.play || (P.play = {}); };
  const best = id => book()[id] || 0;
  const starRow = n => `<span class="pg-st" role="img" aria-label="${n} / 3">${[1, 2, 3].map(k => `<i class="${k <= n ? 'on' : ''}">★</i>`).join('')}</span>`;

  /* ---------- sound: soft and short, off until the student turns it on ---------- */
  let ac = null;
  const sndOn = () => localStorage.getItem('ol-snd') === '1';
  function tone(fs) {
    if (!sndOn()) return;
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume();
      fs.forEach((f, i) => { const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + i * 0.09; o.type = 'sine'; o.frequency.value = f; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.12, t + 0.015); g.gain.exponentialRampToValueAtTime(0.001, t + 0.22); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + 0.24); });
    } catch (e) { /* no sound on this device */ }
  }
  /* ten small sparks from the thing that was answered */
  function sparks(el) {
    if (calm() || !el || !el.animate) return;
    const r = el.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    for (let i = 0; i < 10; i++) {
      const s = document.createElement('i'); s.className = 'pg-spark'; s.style.left = cx + 'px'; s.style.top = cy + 'px'; s.style.background = ['#F5A524', '#2F80ED', '#7E57C2', '#26A6B8'][i % 4]; document.body.appendChild(s);
      const a = i / 10 * 6.283, d = 44 + rnd(26);
      s.animate([{ transform: 'translate(-50%,-50%) scale(1)', opacity: 1 }, { transform: `translate(${Math.cos(a) * d}px,${Math.sin(a) * d}px) scale(.3)`, opacity: 0 }], { duration: 560, easing: 'cubic-bezier(.1,.7,.3,1)' }).onfinish = () => s.remove();
    }
  }

  /* ---------- clean-up: scenes keep running until they are told to stop ---------- */
  let bin = [];
  const stop = () => { bin.forEach(f => { try { f(); } catch (e) { /* already gone */ } }); bin = []; };
  window.addEventListener('hashchange', stop);

  /* ================= the round runner ================= */
  function run(panel, id, make, o = {}) {
    stop();
    const rounds = make(), N = rounds.length; let i = 0, pts = 0; const got = [];
    if (!N) { panel.innerHTML = ''; return; }
    function show() {
      stop();
      const r = rounds[i]; let tries = 0, hinted = false, over = false, view = null;
      panel.innerHTML = `<div class="pg"><div class="pg-hud"><span class="pg-pips" role="img" aria-label="${esc(__t(`Round ${i + 1} of ${N}`, `වටය ${i + 1} / ${N}`, `சுற்று ${i + 1} / ${N}`))}">${rounds.map((_, k) => `<i class="${k < i ? (got[k] === 1 ? 'full' : got[k] ? 'half' : 'miss') : k === i ? 'now' : ''}"></i>`).join('')}</span>
          <span class="pg-kind">${esc(T(r.label))}</span>
          <button type="button" class="pg-snd" aria-pressed="${sndOn()}" aria-label="${esc(__t('Sound', 'ශබ්දය', 'ஒலி'))}">${sndOn() ? '🔊' : '🔇'}</button></div>
        <div class="pg-q">${r.q}</div><div class="pg-stage"></div><div class="pg-act"></div>
        <div class="pg-fb" aria-live="polite"></div>
        ${r.hint ? `<button type="button" class="btn sm ghost pg-hint">💡 ${esc(__t('Hint', 'ඉඟිය', 'குறிப்பு'))}</button>` : ''}</div>`;
      const q = s => panel.querySelector(s), fb = q('.pg-fb'), hb = q('.pg-hint');
      const showHint = () => { hinted = true; if (hb) hb.hidden = true; if (r.hint && !panel.querySelector('.pg-tip')) fb.insertAdjacentHTML('beforeend', `<div class="pg-tip">💡 ${typeof r.hint === 'function' ? r.hint() : r.hint}</div>`); };
      if (hb) hb.onclick = showHint;
      q('.pg-snd').onclick = e => { localStorage.setItem('ol-snd', sndOn() ? '0' : '1'); e.currentTarget.textContent = sndOn() ? '🔊' : '🔇'; e.currentTarget.setAttribute('aria-pressed', sndOn()); tone([660]); };
      const ctx = {
        get over() { return over; },
        /* engines report every attempt here; returns true when the round is finished */
        attempt(ok, from, note) {
          if (over) return true;
          if (!ok && tries === 0) { tries = 1; fb.innerHTML = `<div class="pg-no">${esc(__t('Not yet. Look again.', 'තවම නැත. නැවත බලන්න.', 'இன்னும் இல்லை. மீண்டும் பாருங்கள்.'))}${note ? ' ' + note : ''}</div>`; showHint(); return false; }
          over = true; const p = ok ? (tries || hinted ? 0.5 : 1) : 0; pts += p; got[i] = p;
          if (ok) { tone([523, 659, 784]); sparks(from); } else tone([330]);
          if (hb) hb.hidden = true;
          const pip = panel.querySelectorAll('.pg-pips i')[i]; pip.className = p === 1 ? 'full' : p ? 'half' : 'miss';
          if (view && view.reveal) view.reveal(ok);
          fb.innerHTML = `<div class="pg-res ${ok ? 'ok' : 'no'}"><b>${ok ? '✓ ' + esc(p === 1 ? __t('Yes!', 'ඔව්!', 'ஆம்!') : __t('Got it!', 'හරි!', 'சரி!')) : '→ ' + esc(__t('Here is what happens', 'සිදු වන්නේ මෙයයි', 'நடப்பது இதுதான்'))}</b><div>${r.why || ''}</div></div>
            <button type="button" class="btn pri pg-next">${esc(i + 1 < N ? __t('Next round', 'ඊළඟ වටය', 'அடுத்த சுற்று') : __t('See my stars', 'මගේ තරු බලන්න', 'என் நட்சத்திரங்கள்'))} →</button>`;
          const nx = q('.pg-next'); nx.onclick = () => { i++; if (i < N) show(); else end(); }; nx.focus({ preventScroll: true });
          const bx = nx.getBoundingClientRect(), low = innerHeight - 84; if (bx.bottom > low) window.scrollBy({ top: bx.bottom - low + 8, behavior: calm() ? 'auto' : 'smooth' });
          return true;
        },
        bin: f => bin.push(f)
      };
      view = r.mount(q('.pg-stage'), q('.pg-act'), ctx) || null;
    }
    function end() {
      stop();
      const pc = pts / N, st = pc >= 0.85 ? 3 : pc >= 0.6 ? 2 : pc >= 0.4 ? 1 : 0, was = best(id);
      if (st > was) book()[id] = st; S.touch(); S.save();
      panel.innerHTML = `<div class="pg pg-end"><div class="pg-big">${starRow(st)}</div><h3>${esc(st === 3 ? __t('You really know this one!', 'ඔබ මෙය හොඳින් දනී!', 'இதை நன்றாக அறிந்துள்ளீர்கள்!') : st === 2 ? __t('Well played!', 'හොඳින් කළා!', 'நன்றாக விளையாடினீர்கள்!') : st === 1 ? __t('Good start. Try for another star.', 'හොඳ ආරම්භයක්. තවත් තරුවකට උත්සාහ කරන්න.', 'நல்ல தொடக்கம். இன்னொரு நட்சத்திரத்திற்கு முயலுங்கள்.') : __t('Watch it once more, then try again.', 'නැවත වරක් බලා, යළි උත්සාහ කරන්න.', 'மீண்டும் ஒருமுறை பார்த்துவிட்டு முயலுங்கள்.'))}</h3>
        <p>${esc(__t(`${pts} of ${N} points. First try gives 1, with a hint or a second try ½.`, `ලකුණු ${N} න් ${pts}. පළමු උත්සාහයට 1, ඉඟියක් හෝ දෙවන උත්සාහයක් සමඟ ½.`, `${N} இல் ${pts} புள்ளிகள். முதல் முயற்சிக்கு 1; குறிப்பு அல்லது இரண்டாம் முயற்சிக்கு ½.`))}</p>
        <div class="row" style="gap:8px;justify-content:center;flex-wrap:wrap"><button type="button" class="btn pri" data-x="again">${esc(__t('Play again', 'නැවත ක්‍රීඩා කරන්න', 'மீண்டும் விளையாடு'))}</button><button type="button" class="btn" data-x="watch">${esc(__t('Watch', 'නරඹන්න', 'பார்க்க'))}</button>${o.quiz ? `<a class="btn ghost" href="${o.quiz}">${esc(__t('Do the quiz', 'ප්‍රශ්නාවලිය කරන්න', 'வினாவிடை செய்'))} →</a>` : ''}</div></div>`;
      if (st === 3 && was < 3 && OL.fx) OL.fx.confetti();
      if (OL.fx) OL.fx.pop(panel.querySelector('.pg-big'));
      panel.querySelector('[data-x=again]').onclick = () => run(panel, id, make, o);
      panel.querySelector('[data-x=watch]').onclick = () => o.watch && o.watch();
      if (o.onEnd) o.onEnd();
    }
    show();
  }

  /* ---------- answer buttons shared by most games ---------- */
  function choices(act, list, ctx) {
    act.innerHTML = `<div class="pg-opts${list.every(x => plain(x.t).length < 12) ? ' two' : ''}">${list.map((x, k) => `<button type="button" class="pg-opt" data-k="${k}"><span>${x.t}</span></button>`).join('')}</div>`;
    const bs = [...act.querySelectorAll('.pg-opt')];
    const mark = (b, c, s) => { b.classList.add(c); b.insertAdjacentHTML('beforeend', `<em>${s}</em>`); };
    bs.forEach((b, k) => b.onclick = () => {
      if (ctx.over || b.disabled) return;
      const ok = !!list[k].ok; if (!ok) { mark(b, 'wrong', '✗'); b.disabled = true; } else mark(b, 'right', '✓');
      if (ctx.attempt(ok, b, list[k].note) && !ok) bs.forEach((x, j) => { if (list[j].ok) mark(x, 'right', '✓'); });
      if (ctx.over) bs.forEach(x => { x.disabled = true; });
    });
  }

  const LAB = {
    next: ['What happens next?', 'ඊළඟට කුමක් ද?', 'அடுத்து என்ன?'], order: ['Put it in order', 'පිළිවෙළට සකසන්න', 'வரிசைப்படுத்து'], gap: ['Find the number', 'සංඛ්‍යාව සොයන්න', 'எண்ணைக் கண்டுபிடி'],
    name: ['Name it', 'නම් කරන්න', 'பெயரிடு'], find: ['Find it', 'සොයන්න', 'கண்டுபிடி'], route: ['Follow the route', 'මාර්ගය අනුගමනය කරන්න', 'பாதையைப் பின்தொடர்'], hit: ['Hit the target', 'ඉලක්කයට යන්න', 'இலக்கை அடை'], quiz: ['Quick question', 'කෙටි ප්‍රශ්නය', 'விரைவு வினா']
  };

  /* ================= games on step-by-step captions (Science and Maths) =================
     stage(el, ctx) shows the picture and returns { go(step) } */
  const nextRound = (caps, k, others, stage, maths) => {
    const right = caps[k + 1], key = plain(right);
    const pool = uniq(mix(others.filter(x => plain(x).length < 150)).slice(0, 2).concat(mix(caps.slice(k + 2)).slice(0, 1), mix(others))).filter(x => plain(x) !== key && !caps.slice(0, k + 2).some(c => plain(c) === plain(x)));
    if (pool.length < 2) return null;
    return {
      label: LAB.next, q: `<small>${caps[k]}</small><b>${esc(maths ? __t('What is the next step?', 'ඊළඟ පියවර කුමක් ද?', 'அடுத்த படி என்ன?') : __t('What comes next?', 'ඊළඟට එන්නේ කුමක් ද?', 'அடுத்து வருவது என்ன?'))}</b>`,
      hint: esc(__t('Look at the picture: what has not been shown or used yet?', 'රූපය බලන්න: තවම පෙන්වා නැත්තේ හෝ භාවිත කර නැත්තේ කුමක් ද?', 'படத்தைப் பாருங்கள்: இன்னும் காட்டப்படாதது அல்லது பயன்படுத்தப்படாதது எது?')), why: right,
      mount(st, act, ctx) { const v = stage(st, ctx); v.go(k, true); choices(act, mix([{ t: right, ok: 1 }].concat(pool.slice(0, 2).map(t => ({ t })))), ctx); return { reveal: () => v.go(k + 1) }; }
    };
  };
  const orderRound = (caps, stage) => {
    const from = caps.length > 4 ? rnd(caps.length - 3) : 0, set = caps.slice(from, from + 4);
    if (set.length < 3 || uniq(set.map(plain)).length < set.length || set.some(x => plain(x).length > 150)) return null;
    return {
      label: LAB.order, q: `<b>${esc(__t('Tap the steps in the right order.', 'පියවර නිවැරදි පිළිවෙළට තට්ටු කරන්න.', 'படிகளைச் சரியான வரிசையில் தட்டவும்.'))}</b>`,
      hint: esc(__t('What must you know or do before anything else?', 'වෙන කිසිවකට පෙර දැනගත යුත්තේ හෝ කළ යුත්තේ කුමක් ද?', 'வேறு எதற்கும் முன் அறிய அல்லது செய்ய வேண்டியது எது?')), why: `<ol class="pg-ol">${set.map(x => `<li>${x}</li>`).join('')}</ol>`,
      mount(st, act, ctx) {
        const v = stage(st, ctx); v.go(from, true); let n = 0; const list = mix(set.map((t, k) => ({ t, k })));
        if (list.every((x, k) => x.k === k)) list.reverse();
        act.innerHTML = `<div class="pg-opts">${list.map(x => `<button type="button" class="pg-opt ord" data-k="${x.k}"><i></i><span>${x.t}</span></button>`).join('')}</div>`;
        const bs = [...act.querySelectorAll('.pg-opt')];
        bs.forEach(b => b.onclick = () => {
          if (ctx.over || b.disabled) return;
          if (+b.dataset.k === n) { b.disabled = true; b.classList.add('right'); b.firstElementChild.textContent = ++n; tone([440 + n * 60]); v.go(from + n - 1); if (n === set.length) ctx.attempt(true, b); }
          else { b.classList.remove('nudge'); void b.offsetWidth; b.classList.add('nudge'); if (ctx.attempt(false, b)) { bs.forEach(x => { x.disabled = true; x.classList.add('right'); x.firstElementChild.textContent = +x.dataset.k + 1; }); } }
        });
        return { reveal: () => v.go(from + set.length - 1) };
      }
    };
  };
  /* hide the result of a calculation in the caption; the picture stays one step behind until it is answered */
  const NUM = /([=≈]\s*(?:Rs\.?\s*|රු\.?\s*|ரூ\.?\s*)?)([−-]?\d+(?:[,  ]\d{3})*(?:\.\d+)?)(?![\d.,]*\d)(?=(°|%|\.|,|;|\)|$|\s(?!\s*[÷×+−\-/:≤<≥>*=^²³])))/g;
  const gapOf = (caps, k) => {
    const c = String(caps[k]); if (/<(sup|sub|span|div)|̄|…/.test(c)) return null;
    const seen = caps.slice(0, k).map(plain).join(' ').match(/\d+(?:[.,]\d+)*/g) || [], all = [...c.matchAll(NUM)];
    for (const m of all.reverse()) {
      const v = m[2], num = +v.replace('−', '-').replace(/[,  ]/g, ''); if (!isFinite(num) || seen.includes(v.replace(/^[−-]/, ''))) continue;
      const left = c.slice(0, m.index + m[1].length), rest = c.slice(m.index + m[0].length), dp = (v.split('.')[1] || '').length;
      /* skip it when the same number is written elsewhere in the sentence, or when it can only come from a table or calculator */
      const nums = x => (plain(x).match(/\d+(?:[,  ]\d{3})*(?:\.\d+)?/g) || []); if (nums(left).concat(nums(rest)).includes(v.replace(/^[−-]/, ''))) continue;
      if (dp > 1 && /(sin|cos|tan|lg|log)\W*[\d.]+°?\)?\s*[=≈]\s*$/.test(plain(left) + ' ')) continue;
      const sep = /,/.test(v) ? ',' : / /.test(v) ? ' ' : / /.test(v) ? ' ' : '';
      const f = x => { let s = Math.abs(x).toFixed(dp); if (sep) s = s.replace(/\B(?=(\d{3})+(?!\d))/g, sep); return (x < 0 ? '−' : '') + s; };
      const u = Math.pow(10, -dp), big = Math.abs(num) >= 100;
      const near = mix([num + u, num - u, num + 2 * u, num * 2, num / 2, num * 10, num + (big ? 10 : 3) * u, -num].concat(seen.slice(-4).map(x => +x.replace(/,/g, '')))).map(f);
      const wrong = uniq(near).filter(x => x !== f(num) && !(num > 0 && x[0] === '−') && +x.replace(/[−,  ]/g, '') !== 0).slice(0, 3); if (wrong.length < 3) return null;
      return { left, rest, v: f(num), wrong };
    }
    return null;
  };
  const gapRound = (caps, k, stage) => {
    const g = gapOf(caps, k); if (!g) return null;
    return {
      label: LAB.gap, q: `<small>${caps[k - 1]}</small><b>${g.left}<span class="pg-gap">?</span>${g.rest}</b>`,
      hint: esc(__t('Do the calculation written just before the box on paper.', 'කොටුවට පෙර ලියා ඇති ගණනය කඩදාසියක කරන්න.', 'பெட்டிக்கு முன் உள்ள கணக்கைத் தாளில் செய்யுங்கள்.')), why: caps[k],
      mount(st, act, ctx) { const v = stage(st, ctx); v.go(k - 1, true); choices(act, mix([{ t: g.v, ok: 1 }].concat(g.wrong.map(t => ({ t })))), ctx); return { reveal: () => { const e = st.closest('.pg').querySelector('.pg-gap'); if (e) { e.textContent = g.v; e.classList.add('on'); } v.go(k); } }; }
    };
  };
  function capRounds(caps, others, stage, maths, want) {
    const out = [], ks = mix(caps.map((_, k) => k).slice(1));
    if (maths) ks.forEach(k => { if (out.length < 2) { const g = gapRound(caps, k, stage); if (g) out.push(g); } });
    const nx = mix(caps.slice(0, -1).map((_, k) => k)).map(k => nextRound(caps, k, others, stage, maths)).filter(Boolean);
    if (nx[0]) out.push(nx.shift());
    if (caps.length > 3 || (caps.length === 3 && out.length < want)) { const o = orderRound(caps, stage); if (o) out.push(o); }
    while (nx.length && out.length < want) out.push(nx.shift());
    return out.slice(0, want);
  }
  /* a lesson question asked with the picture on show */
  const quizRound = (q, stage, n) => ({ label: LAB.quiz, q: `<b>${T(q.q)}</b>`, why: q.e ? T(q.e) : T(q.o[q.a]), mount(st, act, ctx) { const v = stage(st, ctx); v.go(n - 1, true); choices(act, mix(q.o.map((t, k) => ({ t: T(t), ok: k === q.a }))), ctx); } });

  /* ================= Science animations ================= */
  function sciStage(spec) {
    return (el, ctx) => { el.classList.add('pg-sa'); const pl = S.anim.mount(el, spec); el.removeAttribute('tabindex'); el.onkeydown = null; ctx.bin(() => pl.destroy()); return pl; };
  }
  /* name the part whose label is hidden (labelled drawings) */
  function nameRounds(spec, stage, want) {
    const flat = a => a.flatMap(x => Array.isArray(x) && Array.isArray(x[0]) ? flat(x) : [x]), items = flat(spec.p.items || []);
    const at = { t: 4, b: 6, L: 6 }, c = items.map((it, k) => at[it[1]] ? { k, s: T(it[at[it[1]]]) } : null).filter(x => x && typeof x.s === 'string' && /\p{L}{3,}/u.test(x.s) && x.s.length <= 34 && !/[=→:]/.test(x.s));
    const ok = c.filter(x => c.filter(y => y.s === x.s).length === 1 && !c.some(y => y !== x && (y.s.includes(x.s) || x.s.includes(y.s)))); if (ok.length < 3) return [];
    return mix(ok).slice(0, want).map(x => ({
      label: LAB.name, q: `<b>${esc(__t('Which name belongs at the ? mark?', '? සලකුණට අයත් නම කුමක් ද?', '? குறிக்குரிய பெயர் எது?'))}</b>`, why: esc(x.s),
      hint: esc(__t('Think about where it is and what it is joined to.', 'එය ඇති තැන සහ සම්බන්ධ වී ඇති දේ ගැන සිතන්න.', 'அது எங்கே உள்ளது, எதனுடன் இணைந்துள்ளது என்று சிந்தியுங்கள்.')),
      mount(st, act, ctx) {
        const v = stage(st, ctx); v.go(v.n - 1, true); const g = st.querySelectorAll('svg > .sd')[x.k], ts = [...g.querySelectorAll('text')], svg = st.querySelector('svg'); let mk = null;
        const b = ts.map(t => t.getBBox()), x0 = Math.min(...b.map(q => q.x)), x1 = Math.max(...b.map(q => q.x + q.width)), y0 = Math.min(...b.map(q => q.y)), y1 = Math.max(...b.map(q => q.y + q.height));
        ts.forEach(t => { t.style.visibility = 'hidden'; }); g.classList.remove('hl');
        mk = S.anim.el('g', { class: 'pg-mark norf', transform: `translate(${(x0 + x1) / 2},${(y0 + y1) / 2})` }, svg); S.anim.el('circle', { r: 13, fill: '#F5A524', stroke: '#fff', 'stroke-width': 2 }, mk); S.anim.text(mk, 0, 1, '?', { size: 16, bold: true });
        choices(act, mix([{ t: esc(x.s), ok: 1 }].concat(mix(ok.filter(y => y !== x)).slice(0, 3).map(y => ({ t: esc(y.s) })))), ctx);
        return { reveal() { mk.remove(); ts.forEach(t => { t.style.visibility = ''; }); g.classList.add('hl'); } };
      }
    }));
  }
  /* set the sliders to reach a target; the live answer is covered until the student commits */
  function hitRound(spec, m, stage) {
    return {
      label: LAB.hit, q: '', hint: m.hint, why: m.why,
      mount(st, act, ctx) {
        const v = stage(st, ctx), inp = k => st.querySelector(`input[data-k="${k}"]`), vals = () => { const o = {}; st.querySelectorAll('.sa-ctrl input').forEach(e => { o[e.dataset.k] = +e.value; }); return o; };
        const put = (k, x) => { const e = inp(k); if (e) { e.value = x; e.dispatchEvent(new Event('input')); } };
        const name = k => { const e = inp(k); return e ? e.closest('label').firstElementChild.textContent.replace(/ \/ N$/, '') : k; };
        st.classList.add('ctrl'); Object.entries(m.set || {}).forEach(([k, x]) => put(k, x));
        st.closest('.pg').querySelector('.pg-q').innerHTML = `<b>${esc(T(m.q)).replace(/\{(\w+)\}/g, (_, k) => `<u>${esc(name(k))}</u>`)}</b>`;
        (m.lock || []).forEach(k => { const e = inp(k); if (e) { e.disabled = true; e.closest('label').classList.add('lock'); } });
        const free = [...st.querySelectorAll('.sa-ctrl input:not(:disabled)')]; if (m.ok(vals())) free.forEach(e => { if (m.ok(vals())) put(e.dataset.k, +e.value > (+e.min + +e.max) / 2 ? e.min : e.max); });
        const cover = () => [...st.querySelectorAll('svg text')].filter(t => (spec.s === 'calc' ? t.parentNode.tagName === 'svg' && t !== st.querySelector('svg > text') : t.parentNode.tagName === 'svg') || /^[\d.−-]+ ?[AVΩ]$/.test(t.textContent)), bars = spec.s === 'calc' ? [[...st.querySelectorAll('svg rect')].pop()] : [];
        let open = false; const veil = () => { if (!open) cover().concat(bars).forEach(t => { if (t) t.style.visibility = 'hidden'; }); }; veil(); st.addEventListener('input', veil);
        act.innerHTML = `<button type="button" class="btn amber pg-check">${esc(__t('Check', 'පරීක්ෂා කරන්න', 'சரிபார்'))}</button>`;
        const b = act.firstElementChild; b.onclick = () => { const x = vals(), good = m.ok(x), side = !good && m.val ? Math.sign(m.val(x) - m.goal) : 0; ctx.attempt(good, b, side ? esc(side > 0 ? __t('That is too big.', 'එය වැඩියි.', 'அது அதிகம்.') : __t('That is too small.', 'එය අඩුයි.', 'அது குறைவு.')) : ''); };
        return { reveal(ok) { open = true; b.remove(); if (!ok && m.sol) Object.entries(m.sol).forEach(([k, x]) => put(k, x)); st.querySelectorAll('svg text, svg rect').forEach(t => { t.style.visibility = ''; }); v.go(v.n - 1); st.querySelectorAll('.sa-ctrl input').forEach(e => { e.disabled = true; }); } };
      }
    };
  }
  function sciRounds(s) {
    const spec = s.a, stage = sciStage(spec), caps = (spec.caps || []).map(c => T(c)), WANT = 5, out = [];
    const sib = s.u.s.concat(s.u.s.length < 3 ? S.ofGrade(s.u.g, s.u.subj).filter(u => u.area === s.u.area).flatMap(u => u.s) : []).filter(x => x !== s && x.a).flatMap(x => (x.a.caps || []).map(c => T(c)));
    const M = S.missions, key = spec.s + ':' + ((spec.p || {}).mode || ''), gen = M.hit[key] || M.hit[spec.s];
    if (gen) { const seen = {}; for (let k = 0; k < 24 && out.length < 3; k++) { const m = gen(spec.p || {}, k); if (m && !seen[T(m.q)]) { seen[T(m.q)] = 1; out.push(hitRound(spec, m, stage)); } } }
    if (M.own[spec.s]) out.push(...M.own[spec.s](spec, stage, { LAB, choices, mix, pick }));
    if (spec.s === 'draw') out.push(...nameRounds(spec, stage, 2));
    if (caps.length > 1 && out.length < WANT) out.push(...capRounds(caps, sib, stage, false, Math.min(WANT - out.length, caps.length > 2 ? 3 : 1)));
    mix((s.q || []).filter(q => q.o && q.o.length > 2)).slice(0, WANT - out.length).forEach(q => out.push(quizRound(q, stage, 99)));
    return out.slice(0, WANT);
  }

  /* ================= Maths animations ================= */
  function mathsRounds(v, sibs) {
    const d = VIZ[v.viz], p = Object.assign({}, d.defaults || {}, v.p || {}); (d.params || []).concat(v.sliders || []).forEach(q => { if (p[q.key] === undefined) p[q.key] = q.value; });
    const capsOf = x => { try { const e = VIZ[x.viz], r = Object.assign({}, e.defaults || {}, x.p || {}); (e.params || []).concat(x.sliders || []).forEach(q => { if (r[q.key] === undefined) r[q.key] = q.value; }); return e.caps(r); } catch (e) { return []; } };
    const stage = (el, ctx) => { el.classList.add('stage', 'pg-mv'); const box = document.createElement('div'); box.className = 'svgbox'; el.appendChild(box); const pl = new Player(box, { viz: v.viz, p: v.p, sliders: v.sliders }, null); ctx.bin(() => pl.destroy()); return { n: pl.n + 1, go(i, now) { i = Math.max(0, Math.min(pl.n, i)); if (now) { pl.t = pl.target = i; pl.render(); } else pl.go(i); } }; };
    return capRounds(d.caps(p), sibs.flatMap(capsOf), stage, true, 4);
  }

  /* ================= 3D models ================= */
  const short = s => String(s).split(/[:(（,]/)[0].trim();
  function threeRounds(api) {
    const M = S.missions, key = api.key, out = [], L = api.labels, names = L.map(l => short(l.txt)), esc1 = k => esc(names[k]);
    const own = M.three[key]; if (own) out.push(...own(api, { LAB, choices, mix, pick, rnd, T, esc }));
    else if (api.kind === 'maths') out.push(...M.solid(api, { LAB, mix, pick, rnd, T, esc }));
    if (L.length < 4 || key === 'molecule') return out.slice(0, 5);
    const ids = mix(names.map((_, k) => k).filter(k => names.filter(n => n === names[k]).length === 1));
    const find = k => ({
      label: LAB.find, q: `<b>${esc(__t(`Tap the number that points to the ${names[k]}.`, `${names[k]} පෙන්වන අංකය තට්ටු කරන්න.`, `${names[k]} ஐக் காட்டும் எண்ணைத் தட்டவும்.`))}</b>`, why: esc(L[k].txt), hint: esc(__t('Turn the model to look from another side.', 'වෙනත් පැත්තකින් බැලීමට ආකෘතිය කරකවන්න.', 'வேறு பக்கத்திலிருந்து பார்க்க மாதிரியைத் திருப்புங்கள்.')),
      mount(st, act, ctx) {
        api.pins((j, el) => { if (ctx.over) return; if (j !== k) api.mark(j, names[j], 'wrong'); ctx.attempt(j === k, el, j === k ? '' : esc(__t(`That is the ${names[j]}.`, `ඒ ${names[j]}.`, `அது ${names[j]}.`))); });
        return { reveal() { api.mark(k, names[k], 'right'); } };
      }
    });
    const name = k => ({
      label: LAB.name, q: `<b>${esc(__t('What is the part at the ? mark?', '? සලකුණෙන් පෙන්වන කොටස කුමක් ද?', '? குறி காட்டும் பகுதி எது?'))}</b>`, why: esc(L[k].txt), hint: esc(__t('Turn the model to look from another side.', 'වෙනත් පැත්තකින් බැලීමට ආකෘතිය කරකවන්න.', 'வேறு பக்கத்திலிருந்து பார்க்க மாதிரியைத் திருப்புங்கள்.')),
      mount(st, act, ctx) { api.only(k); choices(act, mix([k].concat(mix(ids.filter(j => j !== k)).slice(0, 3))).map(j => ({ t: esc1(j), ok: j === k })), ctx); return { reveal() { api.mark(k, names[k], 'right'); } }; }
    });
    const R = M.route[key];
    if (R) out.push({
      label: LAB.route, q: `<b>${esc(T(R.q))}</b><small>${esc(__t(`Tap the ${R.r.length} numbers in order.`, `අංක ${R.r.length} පිළිවෙළට තට්ටු කරන්න.`, `${R.r.length} எண்களை வரிசையாகத் தட்டவும்.`))}</small>`, why: R.r.map(esc1).join(' → '), hint: esc(__t('Start: ', 'ආරම්භය: ', 'தொடக்கம்: ')) + esc1(R.r[0]),
      mount(st, act, ctx) {
        let n = 0; act.innerHTML = '<div class="pg-path" aria-live="polite"></div>';
        api.pins((j, el) => {
          if (ctx.over) return;
          if (j === R.r[n]) { n++; tone([440 + n * 50]); api.mark(j, `${n}. ${names[j]}`, 'right'); act.firstChild.innerHTML = R.r.slice(0, n).map(esc1).join(' → '); if (n === R.r.length) ctx.attempt(true, el); }
          else if (!R.r.slice(0, n).includes(j)) ctx.attempt(false, el, esc(__t(`That is the ${names[j]}.`, `ඒ ${names[j]}.`, `அது ${names[j]}.`)));
        });
        return { reveal() { R.r.forEach((j, q) => api.mark(j, `${q + 1}. ${names[j]}`, 'right')); act.innerHTML = ''; api.trail(R.r); } };
      }
    });
    const a = [find(ids[0]), name(ids[1]), find(ids[2]), name(ids[3])];
    return R ? a.concat(out) : out.length ? out.slice(0, 3).concat(a.slice(0, 2)) : a;
  }

  /* ================= the Watch | Play switch ================= */
  function attach(stageEl, id, o) {
    const bar = document.createElement('div'), panel = document.createElement('div'); bar.className = 'pg-bar'; panel.className = 'pg-panel'; panel.hidden = true;
    stageEl.before(bar); stageEl.after(panel);
    const paint = on => {
      bar.innerHTML = `<div class="seg pg-sw" role="group"><button type="button" data-m="watch" class="${on ? '' : 'on'}" aria-pressed="${!on}">${esc(__t('Watch', 'නරඹන්න', 'பார்க்க'))}</button><button type="button" data-m="play" class="${on ? 'on' : ''}" aria-pressed="${on}">🎮 ${esc(__t('Play', 'ක්‍රීඩා කරන්න', 'விளையாடு'))}</button></div>${starRow(best(id))}`;
      bar.querySelectorAll('button').forEach(b => b.onclick = () => set(b.dataset.m === 'play'));
    };
    function set(on) {
      paint(on); panel.hidden = !on; if (!o.keep) stageEl.hidden = on; else stageEl.classList.toggle('gaming', on);
      if (on) { if (o.pause) o.pause(); run(panel, id, o.rounds, { quiz: o.quiz, watch: () => set(false), onEnd: () => { paint(true); if (o.rest) o.rest(); } }); }
      else { stop(); panel.innerHTML = ''; if (o.rest) o.rest(); }
    }
    paint(false);
    if (api.auto === id) { api.auto = null; set(true); }
    return { set };
  }
  const three = async (host, key) => {
    const v = await S.three.mount(host, key); if (!v || !v.api || !host.isConnected) return v;
    attach(host, '3d:' + key, { keep: true, rounds: () => { v.api.rest(); return threeRounds(v.api); }, rest: () => v.api.rest() }); return v;
  };

  /* ================= #play: every game in one place ================= */
  function hub(page) {
    const maths = OL.get('ol-subj', 'maths') === 'maths', g = String(OL.get('ol-grade', '10')), b = book();
    const rows = maths ? OL.LIST.map(x => ({ id: `m${g}:${x.id}`, h: '#' + x.id, t: `${x.code} ${plain(x.s.t)}`, u: `${x.u.n}. ${plain(x.u.t)}` })) : S.secsOf(g, 'sci').filter(s => s.a).map(s => ({ id: s.id, h: `#sci/l/${s.id}/learn`, t: `${s.code} ${T(s.t)}`, u: `${s.u.n}. ${T(s.u.t)}` }));
    const m3 = Object.keys(S.three.M).filter(k => S.three.M[k].kind === (maths ? 'maths' : 'sci')).map(k => ({ id: '3d:' + k, h: '#3d/' + k, t: T(S.three.M[k].t), u: '' }));
    const all = rows.concat(m3), got = all.reduce((n, x) => n + (b[x.id] || 0), 0), next = rows.find(x => b[x.id] && b[x.id] < 3) || rows.find(x => !b[x.id]) || rows[0];
    const row = x => `<a class="pg-row" href="${x.h}" data-id="${esc(x.id)}"><span>${esc(x.t)}</span>${starRow(b[x.id] || 0)}</a>`;
    const us = uniq(rows.map(x => x.u));
    page.innerHTML = `<h1 class="title">🎮 ${esc(__t('Games', 'ක්‍රීඩා', 'விளையாட்டுகள்'))}</h1><p class="sub">${esc(__t('Every animation and 3D model is also a short game. Win up to 3 stars on each.', 'සෑම සජීවිකරණයක් සහ 3D ආකෘතියක් ම කෙටි ක්‍රීඩාවක් ද වේ. එක් එකකින් තරු 3 ක් දක්වා දිනන්න.', 'ஒவ்வோர் அசைவூட்டமும் 3D மாதிரியும் ஒரு குறு விளையாட்டு. ஒவ்வொன்றிலும் 3 நட்சத்திரங்கள் வரை வெல்லுங்கள்.'))}</p>
      <section class="card mt pg-hero"><div><b>★ ${got}</b><small>/ ${all.length * 3}</small><div class="bar"><i style="width:${got / (all.length * 3) * 100}%"></i></div></div><a class="btn amber" href="${next.h}" data-id="${esc(next.id)}">${esc(__t('Play next', 'ඊළඟ ක්‍රීඩාව', 'அடுத்த விளையாட்டு'))} →</a></section>
      <details class="card mt pg-grp" open><summary>3D <small>${m3.reduce((n, x) => n + (b[x.id] || 0), 0)}/${m3.length * 3} ★</small></summary>${m3.map(row).join('')}</details>
      ${us.map(u => { const r = rows.filter(x => x.u === u); return `<details class="card mt pg-grp"><summary>${esc(u)} <small>${r.reduce((n, x) => n + (b[x.id] || 0), 0)}/${r.length * 3} ★</small></summary>${r.map(row).join('')}</details>`; }).join('')}`;
    page.querySelectorAll('[data-id]').forEach(a => a.addEventListener('click', () => { api.auto = a.dataset.id; }));
    document.title = `${__t('Games', 'ක්‍රීඩා', 'விளையாட்டுகள்')} – EduLab OL`;
  }

  const api = OL.play = { attach, three, hub, stop, best, auto: null,
    sci: (el, s, pl) => attach(el, s.id, { rounds: () => sciRounds(s), quiz: `#sci/l/${s.id}/quiz`, pause: () => { const b = el.querySelector('.sa-play'); if (b && b.textContent !== '▶') b.click(); } }),
    maths: (el, id, v, sibs, pause) => attach(el, id, { rounds: () => mathsRounds(v, sibs), quiz: `#${id.split(':')[1]}/practice`, pause }),
    _test: { sciRounds, mathsRounds, threeRounds, gapOf } };
})();
