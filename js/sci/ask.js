/* "Ask EduLab": a study chat that runs entirely on the phone, without the internet and without
   any outside AI service. It answers from the app's own lessons (searching titles, notes, key
   facts, key terms and cue cards in the chosen language), works out common O/L calculations
   step by step, solves linear and quadratic equations, and can quiz the student.
   It says plainly when it does not know, and points to the lesson or the teacher. */
(function () {
  const OL = window.OL, S = OL.sci, T = S.T, esc = S.esc;
  const $ = s => document.querySelector(s);
  const tri = (en, si, ta) => [en, si, ta];
  const strip = s => String(s || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  const norm = s => strip(s).toLowerCase().replace(/[^\p{L}\p{N}\s.²³]/gu, ' ').replace(/\s+/g, ' ').trim();
  const STOP = new Set('what is the a an of to in and or how why does do are was were be explain define meaning tell me about give for on with this that which who when where can you please වන යනු මොකක්ද කුමක්ද ද කියන්න ගැන எது என்ன என்பது பற்றி கூறு ஏன் எப்படி'.split(' '));
  const words = s => norm(s).split(' ').filter(w => w.length > 1 && !STOP.has(w));
  const fmt = (v, dp = 2) => { if (!isFinite(v)) return '—'; const r = Math.round(v * 10 ** dp) / 10 ** dp; return String(r); };

  /* ---------- the search index: every science and maths section ---------- */
  let IDX = null;
  function index() {
    if (IDX) return IDX;
    IDX = [];
    S.list.forEach(s => {
      const txt = [T(s.t), T(s.u.t), ...(s.p || []).map(T), ...(s.more || []).map(T), ...(s.mis ? [T(s.mis[1])] : []), T(s.k), ...(s.w || []).map(w => T(w[0]) + ' ' + T(w[1] || '')), ...(s.c || []).map(c => T(c[0]) + ' ' + T(c[1]))].map(strip).join(' ');
      IDX.push({ kind: 'sci', s, title: strip(T(s.t)), head: words(T(s.t) + ' ' + (s.w || []).map(w => T(w[0])).join(' ')), body: words(txt), href: `#${s.u.subj}/l/${s.id}`, g: s.u.g });
    });
    (OL.UG || []).forEach(u => u.subs.forEach((s, i) => {
      const txt = [s.t, u.t, ...(s.b || []), s.k].map(strip).join(' ');
      IDX.push({ kind: 'maths', m: s, u, id: `u${u.n}-${i + 1}`, title: strip(s.t), head: words(strip(s.t) + ' ' + strip(u.t)), body: words(txt), href: `#u${u.n}-${i + 1}`, g: OL.G11 ? 11 : 10 });
    }));
    const df = {}; IDX.forEach(d => new Set(d.body).forEach(w => df[w] = (df[w] || 0) + 1));
    IDX.idf = w => Math.log(1 + IDX.length / (1 + (df[w] || 0)));
    return IDX;
  }
  function search(q, n = 3) {
    const I = index(), qw = words(q); if (!qw.length) return [];
    const g = String(window.GRADE || '10');
    return I.map(d => {
      let sc = 0;
      qw.forEach(w => { const idf = I.idf(w); if (d.head.includes(w)) sc += 3 * idf; else if (d.head.some(h => h.startsWith(w) || w.startsWith(h) && h.length > 3)) sc += 1.8 * idf; const c = d.body.filter(b => b === w).length; sc += Math.min(3, c) * idf * 0.6; if (!c && d.body.some(b => b.length > 3 && (b.startsWith(w) || w.startsWith(b)))) sc += 0.4 * idf; });
      if (String(d.g) === g) sc *= 1.15;
      return { d, sc };
    }).filter(x => x.sc > 1.2).sort((a, b) => b.sc - a.sc).slice(0, n);
  }

  /* ---------- calculations ---------- */
  const num = (q, ...keys) => { for (const k of keys) { const m = q.match(new RegExp(`(?:^|[^a-z])${k}\\s*(?:=|is|:)?\\s*(-?\\d+(?:\\.\\d+)?)`, 'i')); if (m) return +m[1]; } return null; };
  const has = (q, ...ws) => ws.some(w => q.includes(w));
  const L = (en, si, ta) => T([en, si, ta]);
  function calc(qraw) {
    const q = ' ' + qraw.toLowerCase().replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-') + ' ';
    const out = (title, steps, link) => ({ title, steps, link });
    const r = num(q, 'r', 'radius', 'අරය', 'ஆரை'), h = num(q, 'h', 'height', 'උස', 'உயரம்');
    if (has(q, 'volume', 'පරිමාව', 'கனவளவு')) {
      if (has(q, 'cylinder', 'සිලින්ඩර', 'உருளை') && r != null && h != null) return out(L('Volume of a cylinder', 'සිලින්ඩරයක පරිමාව', 'உருளையின் கனவளவு'), [`V = πr²h`, `= 22/7 × ${r}² × ${h}`, `= ${fmt(22 / 7 * r * r * h)} ${L('cubic units', 'ඝන ඒකක', 'கன அலகுகள்')}`], '#3d/cylinder');
      if (has(q, 'cone', 'කේතු', 'கூம்பு') && r != null && h != null) return out(L('Volume of a cone', 'කේතුවක පරිමාව', 'கூம்பின் கனவளவு'), [`V = ⅓πr²h`, `= ⅓ × 22/7 × ${r}² × ${h}`, `= ${fmt(22 / 7 * r * r * h / 3)}`], '#3d/cone');
      if (has(q, 'sphere', 'ගෝල', 'கோள') && r != null) return out(L('Volume of a sphere', 'ගෝලයක පරිමාව', 'கோளத்தின் கனவளவு'), [`V = ⁴⁄₃πr³`, `= ⁴⁄₃ × 22/7 × ${r}³`, `= ${fmt(4 / 3 * 22 / 7 * r ** 3)}`], '#3d/sphere');
      if (has(q, 'hemisphere', 'අර්ධ ගෝල', 'அரைக்கோள') && r != null) return out(L('Volume of a hemisphere', 'අර්ධ ගෝලයක පරිමාව', 'அரைக்கோளத்தின் கனவளவு'), [`V = ⅔πr³`, `= ⅔ × 22/7 × ${r}³`, `= ${fmt(2 / 3 * 22 / 7 * r ** 3)}`], '#3d/hemisphere');
      const a = num(q, 'a', 'side', 'base'), l = num(q, 'l', 'length', 'දිග', 'நீளம்'), w = num(q, 'w', 'width', 'b', 'breadth', 'පළල', 'அகலம்');
      if (has(q, 'pyramid', 'පිරමීඩ', 'கூம்பகம்') && a != null && h != null) return out(L('Volume of a square pyramid', 'සමචතුරස්‍ර පිරමීඩයක පරිමාව', 'சதுரக் கூம்பகத்தின் கனவளவு'), [`V = ⅓a²h`, `= ⅓ × ${a}² × ${h}`, `= ${fmt(a * a * h / 3)}`], '#3d/pyramid');
      if (has(q, 'cuboid', 'box', 'ඝනකාභ', 'கனவுரு') && l != null && w != null && h != null) return out(L('Volume of a cuboid', 'ඝනකාභයක පරිමාව', 'கனவுருவின் கனவளவு'), [`V = l × w × h`, `= ${l} × ${w} × ${h}`, `= ${fmt(l * w * h)}`], '#3d/cuboid');
    }
    if (has(q, 'surface area', 'පෘෂ්ඨ වර්ගඵල', 'மேற்பரப்பு')) {
      if (has(q, 'cylinder', 'සිලින්ඩර', 'உருளை') && r != null && h != null) return out(L('Total surface area of a cylinder', 'සිලින්ඩරයක මුළු පෘෂ්ඨ වර්ගඵලය', 'உருளையின் மொத்த மேற்பரப்பு'), [`A = 2πr² + 2πrh`, `= 2 × 22/7 × ${r}² + 2 × 22/7 × ${r} × ${h}`, `= ${fmt(2 * 22 / 7 * r * r + 2 * 22 / 7 * r * h)}`], '#3d/cylinder');
      if (has(q, 'sphere', 'ගෝල', 'கோள') && r != null) return out(L('Surface area of a sphere', 'ගෝලයක පෘෂ්ඨ වර්ගඵලය', 'கோளத்தின் மேற்பரப்பு'), [`A = 4πr²`, `= 4 × 22/7 × ${r}²`, `= ${fmt(4 * 22 / 7 * r * r)}`], '#3d/sphere');
    }
    const v = num(q, 'v', 'velocity', 'voltage'), I = num(q, 'i', 'current', 'ධාරාව', 'மின்னோட்டம்'), R = num(q, 'r', 'resistance', 'ප්‍රතිරෝධ', 'தடை');
    if (has(q, 'ohm', 'resistance', 'current', 'voltage', 'ප්‍රතිරෝධ', 'ධාරාව', 'தடை', 'மின்னோட்ட')) {
      const V = num(q, 'v', 'voltage', 'p.d', 'pd', 'වෝල්ට', 'வோல்ற்');
      if (V != null && R != null && I == null) return out(L("Ohm's law", 'ඕම් නියමය', 'ஓமின் விதி'), ['V = IR → I = V ÷ R', `= ${V} ÷ ${R}`, `= ${fmt(V / R)} A`], '#sci/lab/10-19-ohm');
      if (V != null && I != null) return out(L("Ohm's law", 'ඕම් නියමය', 'ஓமின் விதி'), ['V = IR → R = V ÷ I', `= ${V} ÷ ${I}`, `= ${fmt(V / I)} Ω`]);
      if (I != null && R != null) return out(L("Ohm's law", 'ඕම් නියමය', 'ஓமின் விதி'), ['V = IR', `= ${I} × ${R}`, `= ${fmt(I * R)} V`]);
    }
    const d = num(q, 'd', 'distance', 's', 'දුර', 'தூரம்'), t = num(q, 't', 'time', 'කාලය', 'நேரம்');
    if (has(q, 'speed', 'velocity', 'වේග', 'ප්‍රවේග', 'கதி', 'வேகம்') && d != null && t != null) return out(L('Speed', 'වේගය', 'கதி'), [L('speed = distance ÷ time', 'වේගය = දුර ÷ කාලය', 'கதி = தூரம் ÷ நேரம்'), `= ${d} ÷ ${t}`, `= ${fmt(d / t)} m s⁻¹`]);
    const F = num(q, 'f', 'force', 'බලය', 'விசை'), m = num(q, 'm', 'mass', 'ස්කන්ධ', 'திணிவு'), a = num(q, 'a', 'acceleration', 'ත්වරණ', 'ஆர்முடுகல்');
    if (has(q, 'force', 'acceleration', 'f=ma', 'බලය', 'ත්වරණ', 'விசை', 'ஆர்முடுகல்')) {
      if (m != null && a != null) return out(L("Newton's second law", 'නිව්ටන්ගේ දෙවන නියමය', 'நியூற்றனின் இரண்டாம் விதி'), ['F = m a', `= ${m} × ${a}`, `= ${fmt(m * a)} N`]);
      if (F != null && m != null) return out(L("Newton's second law", 'නිව්ටන්ගේ දෙවන නියමය', 'நியூற்றனின் இரண்டாம் விதி'), ['a = F ÷ m', `= ${F} ÷ ${m}`, `= ${fmt(F / m)} m s⁻²`]);
    }
    if (has(q, 'weight', 'බර', 'நிறை') && m != null) return out(L('Weight', 'බර', 'நிறை'), ['W = m g', `= ${m} × 10`, `= ${fmt(m * 10)} N`]);
    if (has(q, 'momentum', 'ගම්‍යතා', 'உந்தம்') && m != null && v != null) return out(L('Momentum', 'ගම්‍යතාව', 'உந்தம்'), ['p = m v', `= ${m} × ${v}`, `= ${fmt(m * v)} kg m s⁻¹`]);
    if (has(q, 'pressure', 'පීඩන', 'அமுக்கம்')) { const A = num(q, 'a', 'area', 'වර්ගඵල', 'பரப்பு'); if (F != null && A != null) return out(L('Pressure', 'පීඩනය', 'அமுக்கம்'), ['P = F ÷ A', `= ${F} ÷ ${A}`, `= ${fmt(F / A)} Pa`]); if (h != null) { const rho = num(q, 'rho', 'density', 'ρ') || 1000; return out(L('Liquid pressure', 'ද්‍රව පීඩනය', 'திரவ அமுக்கம்'), ['P = h ρ g', `= ${h} × ${rho} × 10`, `= ${fmt(h * rho * 10)} Pa`]); } }
    if (has(q, 'work', 'කාර්ය', 'வேலை') && F != null && d != null) return out(L('Work done', 'කළ කාර්යය', 'செய்த வேலை'), ['W = F × s', `= ${F} × ${d}`, `= ${fmt(F * d)} J`]);
    if (has(q, 'kinetic', 'චාලක', 'இயக்கப்பண்பு') && m != null && v != null) return out(L('Kinetic energy', 'චාලක ශක්තිය', 'இயக்கச் சக்தி'), ['Eₖ = ½ m v²', `= ½ × ${m} × ${v}²`, `= ${fmt(0.5 * m * v * v)} J`]);
    if (has(q, 'potential', 'විභව', 'அழுத்த') && m != null && h != null) return out(L('Potential energy', 'විභව ශක්තිය', 'அழுத்தச் சக்தி'), ['Eₚ = m g h', `= ${m} × 10 × ${h}`, `= ${fmt(m * 10 * h)} J`]);
    if (has(q, 'power', 'ක්ෂමතා', 'வலு')) { const W = num(q, 'w', 'work', 'e', 'energy'); if (W != null && t != null) return out(L('Power', 'ක්ෂමතාව', 'வலு'), ['P = W ÷ t', `= ${W} ÷ ${t}`, `= ${fmt(W / t)} W`]); const V = num(q, 'v', 'voltage'); if (V != null && I != null) return out(L('Electric power', 'විද්‍යුත් ක්ෂමතාව', 'மின்வலு'), ['P = V I', `= ${V} × ${I}`, `= ${fmt(V * I)} W`]); }
    if (has(q, 'kwh', 'unit', 'bill', 'ඒකක', 'அலகு')) { const P = num(q, 'p', 'power', 'w', 'watt'), hrs = num(q, 'hours', 'h', 'පැය', 'மணி'); if (P != null && hrs != null) return out(L('Electrical energy in units (kWh)', 'ඒකක (kWh) වලින් විද්‍යුත් ශක්තිය', 'அலகுகளில் (kWh) மின் சக்தி'), ['E = P (kW) × t (h)', `= ${P / 1000} × ${hrs}`, `= ${fmt(P / 1000 * hrs, 3)} kWh`]); }
    if (has(q, 'heat', 'mcθ', 'mcθ', 'තාප', 'வெப்ப')) { const c = num(q, 'c', 'specific heat') ; const th = num(q, 'θ', 'theta', 'rise', 'change', 'temperature'); if (m != null && c != null && th != null) return out(L('Heat needed', 'අවශ්‍ය තාපය', 'தேவையான வெப்பம்'), ['Q = m c θ', `= ${m} × ${c} × ${th}`, `= ${fmt(m * c * th)} J`]); }
    if (has(q, 'wave', 'frequency', 'wavelength', 'තරංග', 'அலை')) { const f = num(q, 'f', 'frequency'), lam = num(q, 'λ', 'lambda', 'wavelength'); if (f != null && lam != null) return out(L('Wave speed', 'තරංග වේගය', 'அலை வேகம்'), ['v = f λ', `= ${f} × ${lam}`, `= ${fmt(f * lam)} m s⁻¹`]); if (v != null && f != null) return out(L('Wavelength', 'තරංග ආයාමය', 'அலைநீளம்'), ['λ = v ÷ f', `= ${v} ÷ ${f}`, `= ${fmt(v / f, 3)} m`]); }
    if (has(q, 'moment', 'ඝූර්ණ', 'திருப்புதிறன்') && F != null && d != null) return out(L('Moment of a force', 'බලයක ඝූර්ණය', 'விசையின் திருப்புதிறன்'), ['M = F × d', `= ${F} × ${d}`, `= ${fmt(F * d)} N m`]);
    const cm = q.match(/(-?\d+(?:\.\d+)?)\s*°?\s*c\b.*(?:to|in)\s*(?:k|kelvin|f|fahrenheit)/);
    if (cm) { const C = +cm[1]; return q.includes('f') && !q.includes('kelvin') && /\bf|fahrenheit/.test(q.split(cm[1])[1]) ? out('°C → °F', ['F = 9/5 C + 32', `= 9/5 × ${C} + 32`, `= ${fmt(C * 9 / 5 + 32)} °F`]) : out('°C → K', ['T = θ + 273', `= ${C} + 273`, `= ${fmt(C + 273)} K`]); }
    if (has(q, 'mole', 'moles', 'මවුල', 'மூல்')) { const mass = num(q, 'mass', 'g', 'm'), Mr = num(q, 'mr', 'molar mass', 'relative molecular mass'); if (mass != null && Mr != null) return out(L('Number of moles', 'මවුල ගණන', 'மூல்களின் எண்ணிக்கை'), [L('moles = mass ÷ molar mass', 'මවුල = ස්කන්ධය ÷ මවුලික ස්කන්ධය', 'மூல் = திணிவு ÷ மூலர் திணிவு'), `= ${mass} ÷ ${Mr}`, `= ${fmt(mass / Mr, 3)} mol`, `${L('particles', 'අංශු', 'துணிக்கைகள்')} = ${fmt(mass / Mr, 3)} × 6.022 × 10²³`]); }
    /* equations in x */
    const eq = qraw.replace(/\s/g, '').replace(/×/g, '*').replace(/−/g, '-').replace(/²/g, '^2').match(/^(?:solve:?)?([-+0-9.x*^]+)=([-+0-9.x*^]+)$/i);
    if (eq) { const r2 = solveX(eq[1], eq[2]); if (r2) return r2; }
    /* plain arithmetic */
    const ar = qraw.replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-').replace(/\^/g, '**').replace(/√\s*\(?([0-9.]+)\)?/g, 'Math.sqrt($1)').replace(/\bpi\b|π/gi, 'Math.PI');
    if (/^[\d\s.+\-*/()]|Math/.test(ar) && /^[\d\s.+\-*/()Mathsqrtpi]+$/i.test(ar.replace(/Math\.(sqrt|PI)/g, 'Math')) && /\d/.test(ar) && /[+\-*/]|Math/.test(ar)) { try { const val = Function('"use strict";return (' + ar + ')')(); if (isFinite(val)) return out(L('Calculation', 'ගණනය', 'கணிப்பு'), [`${qraw.trim()} = ${fmt(val, 6)}`]); } catch (e) { /* not arithmetic */ } }
    return null;
  }
  /* ax² + bx + c = 0 or ax + b = 0, from a typed equation */
  function solveX(lhs, rhs) {
    const poly = e => { const c = [0, 0, 0]; e = e.replace(/-/g, '+-').replace(/^\+/, ''); for (let t of e.split('+')) { if (!t) continue; let k = 0; if (/x\^2/.test(t)) { k = 2; t = t.replace(/\*?x\^2/, ''); } else if (/x/.test(t)) { k = 1; t = t.replace(/\*?x/, ''); } const v = t === '' || t === '+' ? 1 : t === '-' ? -1 : +t; if (isNaN(v)) return null; c[k] += v; } return c; };
    const A1 = poly(lhs), B1 = poly(rhs); if (!A1 || !B1) return null;
    const [c, b, a] = [A1[0] - B1[0], A1[1] - B1[1], A1[2] - B1[2]];
    const title = L('Solving the equation', 'සමීකරණය විසඳීම', 'சமன்பாட்டைத் தீர்த்தல்');
    if (a === 0) { if (b === 0) return null; return { title, steps: [`${fmt(b)}x ${c >= 0 ? '+' : '−'} ${fmt(Math.abs(c))} = 0`, `${fmt(b)}x = ${fmt(-c)}`, `x = ${fmt(-c)} ÷ ${fmt(b)} = ${fmt(-c / b, 4)}`], link: '#topics' }; }
    const D = b * b - 4 * a * c;
    const P = v => v < 0 ? `(${fmt(v)})` : fmt(v);
    const st = [`${a === 1 ? '' : fmt(a)}x² ${b >= 0 ? '+' : '−'} ${fmt(Math.abs(b))}x ${c >= 0 ? '+' : '−'} ${fmt(Math.abs(c))} = 0`, `b² − 4ac = ${P(b)}² − 4 × ${P(a)} × ${P(c)} = ${fmt(D)}`];
    if (D < 0) st.push(L('b² − 4ac < 0, so there are no real solutions', 'b² − 4ac < 0, එබැවින් තාත්වික විසඳුම් නැත', 'b² − 4ac < 0, எனவே மெய்த் தீர்வுகள் இல்லை'));
    else { const x1 = (-b + Math.sqrt(D)) / (2 * a), x2 = (-b - Math.sqrt(D)) / (2 * a); st.push(`x = (−b ± √(b² − 4ac)) ÷ 2a`, `x = ${fmt(x1, 4)}  ${L('or', 'හෝ', 'அல்லது')}  x = ${fmt(x2, 4)}`); }
    return { title, steps: st };
  }

  /* ---------- the conversation ---------- */
  const H = [];
  function answer(qraw, ctxSec) {
    const q = qraw.trim(), lq = q.toLowerCase();
    if (!q) return null;
    if (/^(hi|hello|hey|ආයුබෝවන්|හායි|வணக்கம்)\b/i.test(q)) return { html: `<p>${esc(L('Hello! Ask me about any lesson, or type a calculation like “volume of cylinder r = 7 h = 10”.', 'ආයුබෝවන්! ඕනෑම පාඩමක් ගැන අසන්න, නැතහොත් “volume of cylinder r = 7 h = 10” වැනි ගණනයක් ටයිප් කරන්න.', 'வணக்கம்! எந்தப் பாடத்தைப் பற்றியும் கேளுங்கள், அல்லது “volume of cylinder r = 7 h = 10” போன்ற கணிப்பைத் தட்டச்சு செய்யுங்கள்.'))}</p>` };
    const c = calc(q);
    if (c) return { html: `<p><b>${esc(c.title)}</b></p><ol class="csteps">${c.steps.map(s => `<li>${esc(s)}</li>`).join('')}</ol>${c.link ? `<a class="btn sm" href="${c.link}">${esc(c.link.startsWith('#3d') ? L('See it in 3D', '3D වලින් බලන්න', '3D இல் பார்') : L('Open the lesson', 'පාඩම විවෘත කරන්න', 'பாடத்தைத் திற'))}</a>` : ''}` };
    if (/quiz|test me|ප්‍රශ්න අහන්න|வினா கேள்/i.test(lq)) {
      const hits = search(q.replace(/quiz( me)?( on)?|test me( on)?/i, ''), 3); const pool = (hits.length ? hits.map(h => h.d.s).filter(Boolean) : S.secsOf(window.GRADE || '10', S.cur())).filter(s => s && (s.q || []).length);
      const s = pool[Math.floor(Math.random() * pool.length)]; if (!s) return null;
      const qq = s.q[Math.floor(Math.random() * s.q.length)];
      return { quiz: { s, qq }, html: `<p><b>${esc(T(s.t))}</b></p><p>${T(qq.q)}</p><div class="opts">${qq.o.map((o, i) => `<button type="button" class="opt" data-qa="${i}" data-ok="${i === (qq.a || 0) ? 1 : 0}">${T(o)}</button>`).join('')}</div>` };
    }
    let hits = search(q, 3);
    if (!hits.length && ctxSec && S.byId[ctxSec]) hits = [{ d: index().find(d => d.s === S.byId[ctxSec]), sc: 1 }];
    if (!hits.length) return { html: `<p>${esc(L('I could not find that in the lessons. Try other words (for example “Pythagoras”, “simple interest”, “volume of a cone”), or ask your teacher.', 'පාඩම්වල එය සොයා ගැනීමට නොහැකි විය. වෙනත් වචන උත්සාහ කරන්න (උදා. “පයිතගරස්”, “සරල පොලිය”, “කේතුවක පරිමාව”), නැතහොත් ඔබේ ගුරුවරයාගෙන් අසන්න.', 'பாடங்களில் அதைக் கண்டுபிடிக்க முடியவில்லை. வேறு சொற்களை முயற்சிக்கவும் (எ.கா. “பைதகரஸ்”, “எளிய வட்டி”, “கூம்பின் கனவளவு”), அல்லது உங்கள் ஆசிரியரிடம் கேளுங்கள்.'))}</p>` };
    const top = hits[0].d;
    let body;
    if (top.kind === 'sci') {
      const s = top.s, why = /why|ඇයි|ஏன்/i.test(q), how = /how|කොහොමද|ආකාරය|எப்படி/i.test(q);
      const pts = (s.p || []).concat(s.more || []).map(T);
      const best = pts.map((p, i) => ({ p, i, sc: words(p).filter(w => words(q).includes(w)).length })).sort((a, b) => b.sc - a.sc || a.i - b.i);
      const show = (why || how ? best.slice(0, 3) : best.slice(0, 2).concat(pts.length > 2 ? [] : [])).sort((a, b) => a.i - b.i).map(x => x.p);
      body = `<p><b>${esc(T(s.t))}</b> <small class="sub">${esc(T(s.u.t))}</small></p><ul>${show.map(p => `<li>${p}</li>`).join('')}</ul>${s.k ? `<div class="kbox"><b>${esc(L('Remember', 'මතක තබා ගන්න', 'நினைவில் கொள்க'))}</b><div>${T(s.k)}</div></div>` : ''}
        <div class="row" style="gap:6px;flex-wrap:wrap;margin-top:8px"><a class="btn sm pri" href="#${s.u.subj}/l/${s.id}">${esc(L('Open the lesson and animation', 'පාඩම සහ සජීවිකරණය විවෘත කරන්න', 'பாடத்தையும் அசைவூட்டத்தையும் திற'))}</a>${s.m3 ? `<a class="btn sm" href="#sci/l/${s.id}/3d">3D</a>` : ''}${(s.lab || []).length ? `<a class="btn sm" href="#sci/l/${s.id}/lab">${esc(L('Practical', 'ප්‍රායෝගිකය', 'செய்முறை'))}</a>` : ''}</div>`;
    } else {
      const m = top.m;
      body = `<p><b>${esc(strip(m.t))}</b> <small class="sub">${esc(L('Maths', 'ගණිතය', 'கணிதம்'))} · ${esc(strip(top.u.t))}</small></p><ul>${(m.b || []).slice(0, 3).map(p => `<li>${esc(strip(p))}</li>`).join('')}</ul>${m.k ? `<div class="kbox"><b>${esc(L('Rule', 'නීතිය', 'விதி'))}</b><div>${m.k}</div></div>` : ''}<a class="btn sm pri" href="${top.href}">${esc(L('Open the lesson', 'පාඩම විවෘත කරන්න', 'பாடத்தைத் திற'))}</a>${OL.sci.three.mathsModel(String(top.g), top.id) ? ` <a class="btn sm" href="#3d/${OL.sci.three.mathsModel(String(top.g), top.id)}">3D</a>` : ''}`;
    }
    const more = hits.slice(1).map(h => `<a href="${h.d.href}">${esc(h.d.title)}</a>`).join(' · ');
    return { html: body + (more ? `<p class="sub" style="margin-top:8px">${esc(L('Also see', 'මෙයද බලන්න', 'இதையும் பார்க்க'))}: ${more}</p>` : '') };
  }

  function page(pg, arg) {
    const ctx = arg && S.byId[arg] ? S.byId[arg] : null;
    pg.innerHTML = `<h1 class="title">${esc(L('Ask EduLab', 'EduLab ගෙන් අසන්න', 'EduLab இடம் கேள்'))}</h1>
      <p class="sub">${OL.APP === 'maths' ? esc(L('This study helper runs on your phone, even offline. It answers from the app’s Maths lessons and works out calculations step by step. It is not a general AI, and it can be wrong: check with your textbook and teacher.', 'මෙම අධ්‍යයන සහායකය අන්තර්ජාලය නොමැතිව වුවද ඔබේ දුරකථනයේ ක්‍රියා කරයි. එය යෙදුමේ ගණිත පාඩම්වලින් පිළිතුරු දෙන අතර ගණනය කිරීම් පියවරෙන් පියවර කරයි. එය සාමාන්‍ය කෘත්‍රිම බුද්ධියක් නොවන අතර වැරදි විය හැකිය: ඔබේ පෙළපොත සහ ගුරුවරයා සමඟ පරීක්ෂා කරන්න.', 'இந்தக் கற்றல் உதவியாளர் இணையம் இன்றியும் உங்கள் தொலைபேசியில் இயங்கும். இது செயலியின் கணிதப் பாடங்களிலிருந்து விடையளித்து, கணிப்புகளைப் படிப்படியாகச் செய்யும். இது பொதுவான செயற்கை நுண்ணறிவு அல்ல; தவறலாம்: உங்கள் பாடநூல், ஆசிரியருடன் சரிபார்க்கவும்.')) : `${esc(L('This study helper runs on your phone, even offline. It answers from the app’s ' + (OL.APP === 'ms' ? 'Maths and Science' : 'Maths, Science, History and English') + ' lessons and works out calculations step by step. It is not a general AI, and it can be wrong: check with your textbook and teacher.', 'මෙම අධ්‍යයන සහායකය අන්තර්ජාලය නොමැතිව වුවද ඔබේ දුරකථනයේ ක්‍රියා කරයි. එය යෙදුමේ ' + (OL.APP === 'ms' ? 'ගණිත සහ විද්‍යා' : 'ගණිත, විද්‍යා, ඉතිහාස සහ ඉංග්‍රීසි') + ' පාඩම්වලින් පිළිතුරු දෙන අතර ගණනය කිරීම් පියවරෙන් පියවර කරයි. එය සාමාන්‍ය කෘත්‍රිම බුද්ධියක් නොවන අතර වැරදි විය හැකිය: ඔබේ පෙළපොත සහ ගුරුවරයා සමඟ පරීක්ෂා කරන්න.', 'இந்தக் கற்றல் உதவியாளர் இணையம் இன்றியும் உங்கள் தொலைபேசியில் இயங்கும். இது செயலியின் ' + (OL.APP === 'ms' ? 'கணித, விஞ்ஞானப்' : 'கணித, விஞ்ஞான, வரலாறு, ஆங்கிலப்') + ' பாடங்களிலிருந்து விடையளித்து, கணிப்புகளைப் படிப்படியாகச் செய்யும். இது பொதுவான செயற்கை நுண்ணறிவு அல்ல; தவறலாம்: உங்கள் பாடநூல், ஆசிரியருடன் சரிபார்க்கவும்.'))}`}</p>
      <div class="chat" id="chat" aria-live="polite"></div>
      <div class="chips" id="chips"></div>
      <form class="cform" id="cform"><input id="cin" autocomplete="off" placeholder="${esc(L('Ask a question or type a calculation…', 'ප්‍රශ්නයක් අසන්න හෝ ගණනයක් ටයිප් කරන්න…', 'கேள்வி கேளுங்கள் அல்லது கணிப்பைத் தட்டச்சு செய்யுங்கள்…'))}" aria-label="${esc(L('Your question', 'ඔබේ ප්‍රශ්නය', 'உங்கள் கேள்வி'))}"><button class="btn pri" type="submit">${esc(L('Ask', 'අසන්න', 'கேள்'))}</button></form>`;
    const chat = $('#chat');
    const add = (who, html) => { const d = document.createElement('div'); d.className = 'msg ' + who; d.innerHTML = html; chat.appendChild(d); d.scrollIntoView({ behavior: 'smooth', block: 'end' }); wireQuiz(d); return d; };
    const wireQuiz = d => d.querySelectorAll('[data-qa]').forEach(b => b.onclick = () => { d.querySelectorAll('[data-qa]').forEach(x => { x.disabled = true; if (x.dataset.ok === '1') x.classList.add('right'); }); if (b.dataset.ok !== '1') b.classList.add('wrong'); add('bot', `<p>${esc(b.dataset.ok === '1' ? L('Correct! Ask “quiz me” for another.', 'නිවැරදියි! තවත් එකක් සඳහා “quiz me” අසන්න.', 'சரி! இன்னொன்றுக்கு “quiz me” எனக் கேளுங்கள்.') : L('Not quite – the right answer is highlighted. Open the lesson to see why.', 'නිවැරදි නැත – නිවැරදි පිළිතුර උද්දීපනය කර ඇත. හේතුව දැකීමට පාඩම විවෘත කරන්න.', 'சரியில்லை – சரியான விடை தனிப்படுத்தப்பட்டுள்ளது. ஏன் என அறிய பாடத்தைத் திறக்கவும்.'))}</p>`); });
    const ask = text => { add('me', `<p>${esc(text)}</p>`); H.push(text); const a = answer(text, ctx && ctx.id); setTimeout(() => add('bot', a ? a.html : '…'), 180); };
    add('bot', `<p>${esc(ctx ? L(`Ask me anything about “${T(ctx.t)}”.`, `“${T(ctx.t)}” ගැන ඕනෑම දෙයක් අසන්න.`, `“${T(ctx.t)}” பற்றி எதையும் கேளுங்கள்.`) : L('Hi! What would you like to know?', 'ආයුබෝවන්! ඔබට දැන ගැනීමට අවශ්‍ය කුමක්ද?', 'வணக்கம்! நீங்கள் எதை அறிய விரும்புகிறீர்கள்?'))}</p>`);
    const sugg = ctx ? [T(ctx.t), L('quiz me', 'quiz me', 'quiz me')] : OL.APP === 'maths' ? [L('What is a factor?', 'සාධකයක් යනු කුමක්ද?', 'காரணி என்றால் என்ன?'), 'volume of cylinder r = 7 h = 10', 'x^2 - 5x + 6 = 0', L('area of a circle r = 14', 'වෘත්තයක වර්ගඵලය r = 14', 'வட்டத்தின் பரப்பு r = 14'), L('quiz me', 'quiz me', 'quiz me')] : [L('What is photosynthesis?', 'ප්‍රභාසංශ්ලේෂණය යනු කුමක්ද?', 'ஒளித்தொகுப்பு என்றால் என்ன?'), 'volume of cylinder r = 7 h = 10', "Ohm's law V = 12 R = 4", 'x^2 - 5x + 6 = 0', L('quiz me', 'quiz me', 'quiz me')];
    $('#chips').innerHTML = sugg.map(s => `<button type="button" class="chip">${esc(s)}</button>`).join('');
    $('#chips').querySelectorAll('button').forEach(b => b.onclick = () => ask(b.textContent));
    $('#cform').onsubmit = e => { e.preventDefault(); const v = $('#cin').value; $('#cin').value = ''; if (v.trim()) ask(v); };
    document.title = `${L('Ask EduLab', 'EduLab ගෙන් අසන්න', 'EduLab இடம் கேள்')} – EduLab OL`;
  }
  S.ask = { page, answer, search, calc };
})();
