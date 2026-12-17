/* Spider (radar) charts of progress, used by Maths and Science.
   OL.radar.mount(host, { items, tip })
     items: [{ label, short, v (0–100), started, href?, subs?: [same shape without subs] }]
   The first chart shows the main topics. Tap a topic (on the chart or in the list) to open a
   chart of its sub-topics. Under each chart: the topics most worth improving, with a link. */
var OL = window.OL || {};
(function () {
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const PASS = 70;
  const col = it => !it.started ? 'var(--muted)' : it.v >= PASS ? 'var(--green)' : it.v >= 50 ? 'var(--amber)' : 'var(--red)';

  function chart(items, clickable) {
    const n = items.length, W = 340, H = 300, cx = W / 2, cy = H / 2 + 4, R = 108;
    const pt = (i, v) => { const a = -Math.PI / 2 + i * 2 * Math.PI / n; return [cx + Math.cos(a) * R * v / 100, cy + Math.sin(a) * R * v / 100]; };
    const ring = v => items.map((_, i) => pt(i, v).map(x => x.toFixed(1)).join(',')).join(' ');
    let s = `<svg class="rdr" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(__t('Progress by topic', 'මාතෘකාව අනුව ප්‍රගතිය', 'தலைப்புவாரியாக முன்னேற்றம்'))}">`;
    [25, 50, 75, 100].forEach(v => { s += `<polygon points="${ring(v)}" class="rdr-g"/>`; });
    s += `<polygon points="${ring(PASS)}" class="rdr-pass"/>`;
    items.forEach((_, i) => { const [x, y] = pt(i, 100); s += `<line x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" class="rdr-ax"/>`; });
    s += `<polygon points="${items.map((it, i) => pt(i, Math.max(3, it.v)).map(x => x.toFixed(1)).join(',')).join(' ')}" class="rdr-area"/>`;
    items.forEach((it, i) => {
      const [x, y] = pt(i, Math.max(3, it.v)), [lx, ly] = pt(i, 100 + (n > 16 ? 13 : 16)), anc = Math.abs(lx - cx) < 8 ? 'middle' : lx > cx ? 'start' : 'end';
      s += `<g class="rdr-pt${clickable ? ' rdr-btn' : ''}" data-i="${i}"${clickable ? ` role="button" tabindex="0" aria-label="${esc(it.label)}: ${it.started ? Math.round(it.v) + '%' : esc(__t('not started', 'ආරම්භ කර නැත', 'தொடங்கவில்லை'))}"` : ''}>
        <circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${n > 20 ? 4 : 5}" fill="${col(it)}" stroke="var(--paper)" stroke-width="1.5"/>
        <text x="${lx.toFixed(1)}" y="${(ly + 4).toFixed(1)}" text-anchor="${anc}" font-size="${n > 20 ? 10 : 11.5}" class="rdr-l">${esc(it.short)}</text>
        ${clickable ? `<circle cx="${lx.toFixed(1)}" cy="${ly.toFixed(1)}" r="13" class="rdr-hit"/>` : ''}</g>`;
    });
    return s + '</svg>';
  }
  const pc = it => it.started ? Math.round(it.v) + '%' : '–';
  function list(items, drill) {
    return `<div class="rdr-list">${items.map((it, i) => `<${drill ? 'button type="button"' : `a href="${esc(it.href || '#')}"`} class="rdr-row" data-i="${i}">
      <span class="rdr-n">${esc(it.short)}</span><span class="rdr-t">${esc(it.label)}</span>
      <span class="bar"><i style="width:${it.started ? Math.max(3, it.v) : 0}%;background:${col(it)}"></i></span><b>${pc(it)}</b><span class="rdr-go" aria-hidden="true">›</span></${drill ? 'button' : 'a'}>`).join('')}</div>`;
  }
  /* what to improve: started but below the pass line (weakest first), then the next topics not yet started */
  function advice(items, unitOf) {
    const weak = items.filter(it => it.started && it.v < PASS).sort((a, b) => a.v - b.v).slice(0, 3);
    const fresh = items.filter(it => !it.started).slice(0, Math.max(1, 4 - weak.length));
    const strong = items.filter(it => it.started && it.v >= PASS).length;
    if (!weak.length && !fresh.length) return `<p class="rdr-ok">✓ ${esc(__t('Every topic here is above 70%. Keep it fresh with cue cards and a mixed paper now and then.', 'මෙහි සෑම මාතෘකාවක්ම 70% ට වැඩියි. ඉඟි කාඩ්පත් සහ මිශ්‍ර ප්‍රශ්න පත්‍රයකින් එය නැවුම්ව තබා ගන්න.', 'இங்குள்ள எல்லாத் தலைப்புகளும் 70% க்கு மேல். குறிப்பு அட்டைகளாலும் கலப்பு வினாத்தாளாலும் புதுப்பித்துக்கொள்க.'))}</p>`;
    const row = (it, why, k) => `<a class="rdr-tip k-${k}" href="${esc(it.href || '#')}"><span class="ti" aria-hidden="true">${k === 'fix' ? '!' : '→'}</span><span class="tt"><b>${esc(it.label)}</b><small>${esc((unitOf && unitOf(it) ? unitOf(it) + ' · ' : '') + why)}</small></span><span class="go">›</span></a>`;
    return `<div class="rdr-tips">${weak.map(it => row(it, it.v < 50
        ? __t(`${Math.round(it.v)}%: read the lesson again, then redo its quiz.`, `${Math.round(it.v)}%: පාඩම නැවත කියවා එහි ප්‍රශ්නාවලිය නැවත කරන්න.`, `${Math.round(it.v)}%: பாடத்தை மீண்டும் படித்து அதன் வினாடிவினாவை மீண்டும் செய்க.`)
        : __t(`${Math.round(it.v)}%: nearly there. Do the worked examples and one more quiz.`, `${Math.round(it.v)}%: ආසන්නයි. විසඳූ උදාහරණ සහ තවත් ප්‍රශ්නාවලියක් කරන්න.`, `${Math.round(it.v)}%: கிட்டத்தட்ட. தீர்த்த உதாரணங்களையும் இன்னொரு வினாடிவினாவையும் செய்க.`), 'fix')).join('')}
      ${fresh.map(it => row(it, __t('Not started yet: open the lesson and try its quiz.', 'තවම ආරම්භ කර නැත: පාඩම විවෘත කර ප්‍රශ්නාවලිය කරන්න.', 'இன்னும் தொடங்கவில்லை: பாடத்தைத் திறந்து வினாடிவினாவைச் செய்க.'), 'new')).join('')}</div>
      ${strong ? `<p class="sub">${esc(__t(`${strong} topic${strong === 1 ? '' : 's'} already at 70% or more.`, `මාතෘකා ${strong} ක් දැනටමත් 70% හෝ ඊට වැඩියි.`, `${strong} தலைப்புகள் ஏற்கனவே 70% அல்லது அதற்கு மேல்.`))}</p>` : ''}`;
  }

  function mount(host, opt) {
    const items = opt.items || [];
    let open = -1;
    const draw = () => {
      if (open < 0) {
        const all = items.flatMap(u => (u.subs || []).map(s => Object.assign({ unit: u }, s)));
        host.innerHTML = `<p class="sub">${esc(__t('Each spoke is a main topic; the further out the dot, the better you know it. The dashed line is 70%. Tap a topic to see its sub-topics.', 'සෑම කඳක්ම ප්‍රධාන මාතෘකාවකි; තිත පිටතට යන තරමට ඔබ එය හොඳින් දනී. ඉරි රේඛාව 70% යි. උප මාතෘකා බැලීමට මාතෘකාවක් තට්ටු කරන්න.', 'ஒவ்வொரு கம்பியும் ஒரு முதன்மைத் தலைப்பு; புள்ளி வெளியே செல்லச் செல்ல நன்கு தெரியும். கோட்டுக்கோடு 70%. உபதலைப்புகளைப் பார்க்க ஒரு தலைப்பைத் தட்டவும்.'))}</p>
          ${items.length >= 3 ? chart(items, true) : ''}${legend()}
          <div class="h3 mt">${esc(__t('What to improve', 'වැඩිදියුණු කළ යුතු දේ', 'மேம்படுத்த வேண்டியவை'))}</div>${advice(all, s => __t(`Topic ${s.unit.short}`, `මාතෘකාව ${s.unit.short}`, `தலைப்பு ${s.unit.short}`))}
          <details class="rdr-more mt"><summary>${esc(__t('All main topics', 'සියලු ප්‍රධාන මාතෘකා', 'எல்லா முதன்மைத் தலைப்புகளும்'))}</summary>${list(items, true)}</details>`;
      } else {
        const u = items[open], subs = u.subs || [];
        host.innerHTML = `<button type="button" class="btn sm ghost rdr-back">‹ ${esc(__t('All topics', 'සියලු මාතෘකා', 'எல்லாத் தலைப்புகளும்'))}</button>
          <div class="rdr-head"><span class="rdr-n">${esc(u.short)}</span><b>${esc(u.label)}</b><span class="chip">${pc(u)}</span></div>
          ${subs.length >= 3 ? chart(subs, false) : ''}${subs.length >= 3 ? legend() : ''}
          ${list(subs, false)}
          <div class="h3 mt">${esc(__t('What to improve in this topic', 'මෙම මාතෘකාවේ වැඩිදියුණු කළ යුතු දේ', 'இத்தலைப்பில் மேம்படுத்த வேண்டியவை'))}</div>${advice(subs)}`;
      }
      host.querySelectorAll('[data-i]').forEach(el => {
        if (open >= 0 || el.tagName === 'A') return;
        const go = () => { open = +el.dataset.i; draw(); host.scrollIntoView({ block: 'start', behavior: 'smooth' }); };
        el.addEventListener('click', go); el.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } });
      });
      const back = host.querySelector('.rdr-back'); if (back) back.onclick = () => { open = -1; draw(); };
    };
    const legend = () => `<div class="legend rdr-leg"><span><i class="md" style="background:var(--green)"></i>70%+</span><span><i class="md" style="background:var(--amber)"></i>50–69%</span><span><i class="md" style="background:var(--red)"></i>${esc(__t('below 50%', '50% ට අඩු', '50% க்குக் கீழ்'))}</span><span><i class="md" style="background:var(--muted)"></i>${esc(__t('not started', 'ආරම්භ කර නැත', 'தொடங்கவில்லை'))}</span></div>`;
    draw();
  }
  OL.radar = { mount, chart };
})();
