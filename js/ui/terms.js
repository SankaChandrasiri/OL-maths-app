/* School terms, O/L exam dates, term-time countdown and the study year plan.
   Dates: Ministry of Education term calendars (Circular 30/2025 for 2026, Circular 31/2026 for 2027)
   and Department of Examinations O/L dates, for Sinhala- and Tamil-medium government schools.
   Years after the last published calendar are estimated from the 2027 pattern and marked as such. */
var OL = window.OL || {};
(function () {
  const DAY = 86400000;
  const CAL = {
    2026: { terms: [['2026-01-05', '2026-04-10', [['2026-02-14', '2026-03-02']]], ['2026-04-20', '2026-07-24', []], ['2026-07-27', '2026-12-04', [['2026-08-08', '2026-09-06']]]], ol: ['2026-12-08', '2026-12-17'] },
    2027: { terms: [['2027-01-04', '2027-04-09', []], ['2027-04-26', '2027-07-30', []], ['2027-08-30', '2027-12-03', []]], ol: ['2027-12-07', '2027-12-17'] }
  };
  const LAST = 2027;
  const d0 = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
  const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const today = () => { const n = new Date(); return new Date(n.getFullYear(), n.getMonth(), n.getDate()); };
  const addDays = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
  const days = (a, b) => Math.round((b - a) / DAY);

  /* a later year: same weekday pattern as the last published year */
  function year(y) {
    if (CAL[y]) return Object.assign({ y, est: false }, CAL[y]);
    const base = CAL[LAST];
    const shift = s => {             // same date, moved to the nearest same weekday
      const d = d0(s), t = new Date(y, d.getMonth(), d.getDate());
      let diff = (d.getDay() - t.getDay() + 7) % 7; if (diff > 3) diff -= 7;
      return iso(addDays(t, diff));
    };
    return { y, est: true, terms: base.terms.map(([a, b, h]) => [shift(a), shift(b), h.map(([p, q]) => [shift(p), shift(q)])]), ol: base.ol.map(shift) };
  }

  /* each term as dated pieces: [{t:1..3, a:Date, b:Date, gaps:[[Date,Date]]}] */
  const terms = y => year(y).terms.map(([a, b, h], i) => ({ t: i + 1, y, a: d0(a), b: d0(b), gaps: h.map(([p, q]) => [d0(p), d0(q)]) }));
  const inGap = (T, d) => T.gaps.some(([p, q]) => d >= p && d <= q);
  /* Monday–Friday school days from a to b inclusive (public holidays are not removed) */
  function schoolDays(T, a, b) {
    let n = 0;
    for (let d = new Date(Math.max(a, T.a)); d <= b && d <= T.b; d = addDays(d, 1)) { const w = d.getDay(); if (w && w < 6 && !inGap(T, d)) n++; }
    return n;
  }
  const examStart = y => d0(year(y).ol[0]);
  const examEnd = y => d0(year(y).ol[1]);

  /* where today falls: in a term, in a mid-term break, or in the holidays */
  function now(d = today()) {
    const y = d.getFullYear(), all = [...terms(y - 1), ...terms(y), ...terms(y + 1)];
    const T = all.find(T => d >= T.a && d <= T.b);
    if (T) {
      const brk = T.gaps.find(([p, q]) => d >= p && d <= q);
      const left = schoolDays(T, d, T.b), total = schoolDays(T, T.a, T.b), done = total - left;
      return { kind: brk ? 'break' : 'term', T, back: brk ? addDays(brk[1], 1) : null, left, total, pct: total ? done / total : 0, daysLeft: days(d, T.b), weeksLeft: Math.ceil(left / 5), est: year(T.y).est };
    }
    const next = all.find(T => T.a > d);
    return { kind: 'holiday', next, daysTo: next ? days(d, next.a) : 0, est: next ? year(next.y).est : false };
  }

  /* default exam year: Grade 11 sits the O/L at the end of this academic year, Grade 10 next year */
  function defaultExamYear(grade, d = today()) {
    let ay = d.getFullYear();
    if (d > examEnd(ay)) ay++;            // after this year's O/L the next academic year starts
    return grade === '11' ? ay : ay + 1;
  }

  /* Year plan: units in textbook order, given school time in proportion to their number of sections.
     Grade 10 runs through the three terms of the year before the exam; Grade 11 through terms 1 and 2
     and the first part of term 3, leaving the last weeks before the O/L for revision. */
  function yearPlan(units, grade, examYear) {
    const y = grade === '11' ? examYear : examYear - 1, TS = terms(y);
    let endD = TS[2].b, rev = null;
    if (grade === '11') {
      const T3 = TS[2], need = 25;       // about five school weeks of revision
      let d = T3.b, n = 0;
      while (n < need && d > T3.a) { const w = d.getDay(); if (w && w < 6 && !inGap(T3, d)) n++; d = addDays(d, -1); }
      endD = d; rev = { a: addDays(d, 1), b: examStart(examYear) };
    }
    const slots = [];
    TS.forEach(T => { for (let d = new Date(T.a); d <= T.b && d <= endD; d = addDays(d, 1)) { const w = d.getDay(); if (w && w < 6 && !inGap(T, d)) slots.push({ d: new Date(d), t: T.t }); } });
    const W = units.reduce((s, u) => s + u.subs.length, 0);
    let k = 0;
    const plan = units.map(u => {
      const n = Math.max(1, Math.round(u.subs.length / W * slots.length));
      const a = slots[Math.min(k, slots.length - 1)], b = slots[Math.min(k + n - 1, slots.length - 1)];
      k += n;
      return { u, a: a.d, b: b.d, t: a.t, tEnd: b.t };
    });
    if (plan.length) plan[plan.length - 1].b = slots[slots.length - 1].d;
    return { y, est: year(y).est, terms: TS, plan, rev, schoolDays: slots.length };
  }

  /* ICS calendar file with one weekly study event per chosen day, until the exam */
  function ics(sessions, until, title) {
    const pad = n => String(n).padStart(2, '0'), stamp = d => `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}`;
    const BY = ['SU', 'MO', 'TU', 'WE', 'TH', 'FR', 'SA'];
    const lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//EduLab OL Maths//Study timetable//EN', 'CALSCALE:GREGORIAN'];
    sessions.forEach((s, i) => {
      const t = today(), first = addDays(t, (s.day - t.getDay() + 7) % 7), [h, m] = s.time.split(':').map(Number);
      const st = `${stamp(first)}T${pad(h)}${pad(m)}00`, end = new Date(first.getFullYear(), first.getMonth(), first.getDate(), h, m + s.mins);
      lines.push('BEGIN:VEVENT', `UID:edulab-${stamp(t)}-${i}@ol-maths`, `DTSTAMP:${stamp(t)}T000000`, `DTSTART:${st}`,
        `DTEND:${stamp(end)}T${pad(end.getHours())}${pad(end.getMinutes())}00`, `RRULE:FREQ=WEEKLY;BYDAY=${BY[s.day]};UNTIL=${stamp(until)}T235959`,
        `SUMMARY:${title} – ${s.what.replace(/[,;\\]/g, ' ')}`, 'END:VEVENT');
    });
    lines.push('END:VCALENDAR');
    return lines.join('\r\n');
  }

  OL.terms = { CAL, LAST, year, terms, now, schoolDays, examStart, examEnd, defaultExamYear, yearPlan, ics, today, addDays, days, d0, iso };
})();
