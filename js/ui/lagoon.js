/* The topic islands on the home page and beside the login, in the style of EduLab Quest.
   Each island is one main topic area: its ring and count show finished lessons, and a tap lists its chapters.
   Drawn as SVG (no 3D), so it is light on weak phones and works offline. The boat waits at the next lesson. */
(function () {
  const OL = window.OL = window.OL || {}, esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const AREA = {
    num: ['Numbers', 'සංඛ්‍යා', 'எண்கள்'], alg: ['Algebra', 'වීජ ගණිතය', 'அட்சரகணிதம்'], geo: ['Geometry', 'ජ්‍යාමිතිය', 'கேத்திரகணிதம்'], mea: ['Measurement', 'මිනුම්', 'அளவீடு'], sta: ['Statistics', 'සංඛ්‍යානය', 'புள்ளிவிபரவியல்'],
    bio: ['Biology', 'ජීව විද්‍යාව', 'உயிரியல்'], phy: ['Physics', 'භෞතික විද්‍යාව', 'பௌதிகவியல்'], chem: ['Chemistry', 'රසායන විද්‍යාව', 'இரசாயனவியல்']
  };
  /* main topic area of every Maths unit (1, 2, 3 …), the same as in EduLab Quest */
  const UNIT = {
    10: 'mea num num alg geo mea alg geo geo num sta alg alg num alg geo geo sta num num alg num alg num alg sta geo geo mea sta geo mea'.split(' '),
    11: 'num num num mea mea alg alg geo num num geo alg alg geo sta num geo mea alg alg geo geo geo sta sta'.split(' ')
  };
  const cube = (x, y, s, a, b, c) => `<path d="M${x} ${y}l${s} ${-s / 2} ${s} ${s / 2}-${s} ${s / 2}z" fill="${a}"/><path d="M${x} ${y}v${s}l${s} ${s / 2}v-${s}z" fill="${b}"/><path d="M${x + 2 * s} ${y}v${s}l-${s} ${s / 2}v-${s}z" fill="${c}"/>`;
  const ART = {
    num: cube(52, 60, 14, '#FFD27A', '#F5A524', '#DB8B12') + cube(80, 60, 14, '#FFD27A', '#F5A524', '#DB8B12') + cube(66, 39, 14, '#FFE3A8', '#F7B544', '#E39A22'),
    alg: '<path d="M80 74V38" stroke="#8A4B2A" stroke-width="5" stroke-linecap="round"/><path d="M50 44l60-9" stroke="#8A4B2A" stroke-width="5" stroke-linecap="round"/><path d="M66 78h28l-6-9H72z" fill="#8A4B2A"/><path d="M36 58h28c0 9-6 13-14 13s-14-4-14-13z" fill="#F0643C"/><path d="M50 45l-12 13M50 45l12 13M110 36L98 49M110 36l12 13" stroke="#8A4B2A" stroke-width="1.6"/><path d="M96 49h28c0 9-6 13-14 13s-14-4-14-13z" fill="#F0643C"/><circle cx="50" cy="52" r="6.5" fill="#FFB59B"/><rect x="104" y="37" width="12" height="12" rx="2" fill="#FFB59B"/>',
    geo: '<path d="M80 26l26 17v29L80 88 54 72V43z" fill="#7CC0E8"/><path d="M80 26l26 17-26 13-26-13z" fill="#B8E0F7"/><path d="M80 56v32L54 72V43z" fill="#4FA3D1"/><path d="M80 56v32l26-16V43z" fill="#3A8ABA"/>',
    mea: '<path d="M46 48v27c0 5 7 8 15 8s15-3 15-8V48z" fill="#8C86C9"/><ellipse cx="61" cy="48" rx="15" ry="7" fill="#C3BFEA"/><path d="M99 34l19 44c-3 6-35 6-38 0z" fill="#A7A1DC"/><path d="M99 34l19 44c-2 3-10 5-19 5z" fill="#7B74BD"/>',
    sta: cube(44, 62, 9, '#F3BFD0', '#D98CA6', '#BF6F8B') + '<path d="M66 50l9-5 9 5v33l-9 5-9-5z" fill="#D98CA6"/><path d="M75 55l9-5v33l-9 5z" fill="#BF6F8B"/><path d="M66 50l9-5 9 5-9 5z" fill="#F3BFD0"/><path d="M89 34l10-5 10 5v49l-10 5-10-5z" fill="#D98CA6"/><path d="M99 39l10-5v49l-10 5z" fill="#BF6F8B"/><path d="M89 34l10-5 10 5-10 5z" fill="#F3BFD0"/>',
    bio: '<path d="M80 84V50" stroke="#4E9A46" stroke-width="5" stroke-linecap="round"/><path d="M80 72c-14 2-20-6-21-14 12-1 20 4 21 14zM80 66c12 1 19-5 21-13-12-1-20 3-21 13z" fill="#74B45E"/><g fill="#F07BAB"><circle cx="80" cy="30" r="8"/><circle cx="92" cy="39" r="8"/><circle cx="87" cy="52" r="8"/><circle cx="73" cy="52" r="8"/><circle cx="68" cy="39" r="8"/></g><circle cx="80" cy="43" r="7" fill="#FFD25C"/>',
    phy: '<path d="M56 40h16v22a8 8 0 0 0 16 0V40h16v22a24 24 0 0 1-48 0z" fill="#E2483D"/><path d="M56 40h16v11H56zM88 40h16v11H88z" fill="#EDF2F8"/><path d="M80 14l-9 14h7l-4 12 13-16h-8l5-10z" fill="#FFC83D"/>',
    chem: '<path d="M71 30h18M74 31v18L55 80c-2 5 1 8 6 8h38c5 0 8-3 6-8L86 49V31z" fill="#EAF4FF" stroke="#5B8BE6" stroke-width="3" stroke-linejoin="round"/><path d="M66 64h28l9 17c1 3-1 5-4 5H61c-3 0-5-2-4-5z" fill="#A58BE0"/><circle cx="74" cy="72" r="3.4" fill="#fff" opacity=".8"/><circle cx="86" cy="77" r="2.6" fill="#fff" opacity=".8"/><circle cx="82" cy="58" r="3" fill="#A58BE0"/>'
  };
  const isle = k => `<svg class="lg-art" viewBox="0 0 160 124" aria-hidden="true"><ellipse cx="80" cy="90" rx="78" ry="33" fill="#BFE0FF" opacity=".55"/><ellipse cx="80" cy="88" rx="69" ry="28" fill="#fff" opacity=".6"/><path d="M16 80c0 21 28 32 64 32s64-11 64-32z" fill="#E9B98F"/><ellipse cx="80" cy="80" rx="64" ry="25" fill="#FCDDBF"/><ellipse cx="80" cy="79" rx="52" ry="18.5" fill="#F8CBA6"/>${ART[k]}</svg>`;
  const BOAT = '<svg class="lg-boat" viewBox="0 0 60 58" aria-hidden="true"><path d="M29 5v35" stroke="#7A4A2C" stroke-width="3.5" stroke-linecap="round"/><path d="M32 7c13 6 18 17 17 28H32z" fill="#FF8A5C"/><path d="M26 12c-9 6-13 14-13 23h13z" fill="#FFF3EA"/><path d="M6 40h48c-3 10-11 14-24 14S9 50 6 40z" fill="#B5683A"/><path d="M6 40h48l-1 4H7z" fill="#D48A57"/></svg>';
  /* places of the islands in percent: [phone x, y, computer x, y] */
  const PLACE = { 5: [[28, 15, 12.5, 36], [71, 25, 31, 63], [28, 47, 50, 34], [71, 58, 69, 63], [29, 81, 87.5, 36]], 3: [[29, 22, 17, 38], [70, 48, 50, 62], [28, 77, 83, 38]] };
  const pos = p => `--x:${p[0]}%;--y:${p[1]}%;--wx:${p[2]}%;--wy:${p[3]}%`;
  const trail = P => { let s = ''; for (let i = 0; i + 1 < P.length; i++) for (const t of [0.32, 0.44, 0.56, 0.68]) s += `<i style="${pos(P[i].map((v, k) => (v + (P[i + 1][k] - v) * t).toFixed(1)))}"></i>`; return s; };
  const T = a => __t(a[0], a[1], a[2]);

  /* scene only: the picture beside the login */
  const scene = (keys = ['num', 'alg', 'geo', 'mea', 'sta']) => { const P = PLACE[keys.length]; return `<div class="lg-sea still" aria-hidden="true">${trail(P)}${keys.map((k, i) => `<span class="lg-i" style="${pos(P[i])}">${isle(k)}${i === 1 ? BOAT : ''}</span>`).join('')}</div>`; };
  const mark = () => `<div class="lg-mark"><svg viewBox="0 0 100 100" width="92" height="92" aria-hidden="true"><rect width="100" height="100" rx="24" fill="#2F67CF"/><path d="M70 18h16v16z" fill="#FFAE85"/><text x="50" y="62" text-anchor="middle" font-family="Gab,Jakarta,Arial,sans-serif" font-weight="800" font-size="42" fill="#fff">OL</text><rect x="28" y="71" width="44" height="7" rx="3.5" fill="#FFAE85"/></svg><b>EduLab OL</b></div>`;

  /* areas: [{ k, units: [{ n, t, done, total, href }] }]; next: { k, small, t, href, cta, bar } */
  function mount(host, o) {
    const A = o.areas.filter(a => a.units.length), P = PLACE[A.length] || PLACE[5], sum = (a, f) => a.units.reduce((n, u) => n + u[f], 0);
    host.classList.add('lg');
    host.innerHTML = `<div class="lg-next"><div><small>${o.next.small}</small><h2>${o.next.t}</h2>${o.next.sub || ''}</div><a class="btn pri" href="${o.next.href}">${esc(o.next.cta)} →</a></div><div class="lg-sea n${A.length}">${trail(P)}${A.map((a, i) => { const d = sum(a, 'done'), n = sum(a, 'total'), pc = n ? Math.round(d / n * 100) : 0; return `<button type="button" class="lg-i${a.k === o.next.k ? ' next' : ''}" data-k="${a.k}" aria-expanded="false" style="${pos(P[i])}">${isle(a.k)}${a.k === o.next.k ? BOAT : ''}<span class="lg-tag"><i class="lg-r" style="--p:${pc}"></i><span><b>${esc(T(AREA[a.k]))}</b><small>${esc(__t(`${d}/${n} lessons`, `පාඩම් ${d}/${n}`, `${d}/${n} பாடங்கள்`))}</small></span></span></button>`; }).join('')}</div>
      <div class="lg-dock"><div class="lg-list" hidden></div></div>`;
    const list = host.querySelector('.lg-list'), bs = [...host.querySelectorAll('button.lg-i')];
    bs.forEach(b => b.onclick = () => {
      const on = b.getAttribute('aria-expanded') !== 'true', a = A.find(x => x.k === b.dataset.k); bs.forEach(x => x.setAttribute('aria-expanded', 'false')); list.hidden = !on; if (!on) return;
      b.setAttribute('aria-expanded', 'true');
      list.innerHTML = `<h3>${esc(T(AREA[a.k]))}</h3>${a.units.map(u => `<a href="${u.href}"><span class="num${u.done === u.total ? ' full' : ''}">${u.n}</span><span>${esc(u.t)}</span><small>${u.done}/${u.total}</small></a>`).join('')}`;
      const r = list.getBoundingClientRect(), low = innerHeight - 90; if (r.top > low - 120) window.scrollBy({ top: r.top - low + 260, behavior: OL.fx && OL.fx.calm() ? 'auto' : 'smooth' });
    });
  }
  OL.lagoon = { name: k => T(AREA[k]), mount, scene, mark, UNIT, order: { maths: ['num', 'alg', 'geo', 'mea', 'sta'], sci: ['bio', 'phy', 'chem'] } };
})();
