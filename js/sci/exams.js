/* GCE O/L paper formats (current syllabus; checked against Ministry practice papers and
   official marking schemes, Nov 2026). One record per subject and paper, so screens, timers,
   choice rules and moderators' defaults come from one place. `sure: false` marks values that
   could not be confirmed from a primary source; they are best estimates and can be edited.
   The new curriculum (first O/L now reported for 2030 (Circular 32/2026, seen only in a news report): modules, GPA, 70% school-based) will need a new profile. */
(function () {
  const OL = window.OL = window.OL || {};
  const t = (e, s, ta) => [e, s, ta];
  OL.exams = {
    maths: {
      1: { mins: 120, read: 0, sure: true, parts: [{ n: 'A', q: 25, m: 2, kind: 'short' }, { n: 'B', q: 5, m: 10, kind: 'structured' }],
        d: t('2 hours. Part A: 25 short questions × 2 marks, write the answer with working. Part B: 5 structured questions × 10 marks. All compulsory. 100 marks.', 'පැය 2. A කොටස: කෙටි ප්‍රශ්න 25 × ලකුණු 2, ගණනය සමඟ පිළිතුර ලියන්න. B කොටස: ව්‍යුහගත ප්‍රශ්න 5 × ලකුණු 10. සියල්ල අනිවාර්යයි. ලකුණු 100.', '2 மணி. பகுதி A: 25 குறு வினாக்கள் × 2 புள்ளி, வேலையுடன் விடை. பகுதி B: 5 கட்டமைப்பு வினாக்கள் × 10 புள்ளி. எல்லாம் கட்டாயம். 100 புள்ளிகள்.') },
      2: { mins: 180, read: 10, sure: true, parts: [{ n: 'A', q: 6, ans: 5, m: 10, kind: 'structured' }, { n: 'B', q: 6, ans: 5, m: 10, kind: 'structured' }],
        d: t('10 minutes reading, then 3 hours. Answer 5 of 6 in Part A and 5 of 6 in Part B, 10 marks each. 100 marks.', 'මිනිත්තු 10 කියවීම, පසුව පැය 3. A කොටසින් 6 න් 5 කට සහ B කොටසින් 6 න් 5 කට පිළිතුරු, එකකට ලකුණු 10. ලකුණු 100.', '10 நிமிட வாசிப்பு, பின் 3 மணி. பகுதி A இல் 6 இல் 5, பகுதி B இல் 6 இல் 5, ஒவ்வொன்றும் 10 புள்ளி. 100 புள்ளிகள்.') },
      combine: '(P1 + P2) / 2', combineSure: false
    },
    sci: {
      1: { mins: 60, read: 0, sure: false, parts: [{ n: '', q: 40, m: 2, kind: 'mcq', opts: 4 }],
        d: t('40 multiple-choice questions, options (1)–(4), 2 marks each = 80. Usually 1 hour.', 'බහුවරණ ප්‍රශ්න 40, විකල්ප (1)–(4), එකකට ලකුණු 2 = 80. සාමාන්‍යයෙන් පැය 1.', '40 பல்தேர்வு வினாக்கள், தெரிவுகள் (1)–(4), ஒவ்வொன்றும் 2 = 80. பொதுவாக 1 மணி.') },
      2: { mins: 180, read: 10, sure: false, parts: [{ n: 'A', q: 4, m: 15, kind: 'structured' }, { n: 'B', q: 5, ans: 3, m: 20, kind: 'essay' }],
        d: t('Part A: 4 structured questions × 15 (compulsory). Part B: 3 of 5 questions × 20. 120 marks. A numerical answer without its unit gets no mark.', 'A කොටස: ව්‍යුහගත ප්‍රශ්න 4 × 15 (අනිවාර්ය). B කොටස: 5 න් 3 × 20. ලකුණු 120. ඒකකය නැති සංඛ්‍යාත්මක පිළිතුරට ලකුණු නැත.', 'பகுதி A: 4 கட்டமைப்பு வினாக்கள் × 15 (கட்டாயம்). பகுதி B: 5 இல் 3 × 20. 120 புள்ளிகள். அலகு இல்லாத எண் விடைக்குப் புள்ளி இல்லை.') },
      combine: '(P1 + P2) / 2', combineSure: true
    },
    hist: {
      1: { mins: 60, read: 0, sure: false, parts: [{ n: '', q: 40, m: 1, kind: 'mcq', opts: 4 }],
        d: t('40 multiple-choice questions, options (1)–(4). 1 hour.', 'බහුවරණ ප්‍රශ්න 40, විකල්ප (1)–(4). පැය 1.', '40 பல்தேர்வு வினாக்கள், தெரிவுகள் (1)–(4). 1 மணி.') },
      2: { mins: 180, read: 10, sure: true, parts: [{ n: '1', q: 1, m: 30, kind: 'structured' }, { n: 'A', q: 6, ans: 4, m: 18, kind: 'essay' }, { n: 'B', q: 2, ans: 1, m: 18, kind: 'essay' }],
        d: t('10 minutes reading, then 3 hours. Question 1 (30 marks) is compulsory; answer 4 of questions 2–7 and 1 of questions 8–9 (18 marks each).', 'මිනිත්තු 10 කියවීම, පසුව පැය 3. 1 වන ප්‍රශ්නය (ලකුණු 30) අනිවාර්යයි; 2–7 න් 4 කට සහ 8–9 න් 1 කට (එකකට ලකුණු 18).', '10 நிமிட வாசிப்பு, பின் 3 மணி. வினா 1 (30) கட்டாயம்; வினா 2–7 இல் 4, 8–9 இல் 1 (ஒவ்வொன்றும் 18).') }
    },
    eng: {
      1: { mins: 60, read: 0, sure: false, parts: [{ n: '', q: 8, m: 5, kind: 'mixed' }],
        d: t('Questions 1–8: reading, vocabulary and grammar. 40 marks.', 'ප්‍රශ්න 1–8: කියවීම, වචන මාලාව සහ ව්‍යාකරණ. ලකුණු 40.', 'வினாக்கள் 1–8: வாசிப்பு, சொல்வளம், இலக்கணம். 40 புள்ளிகள்.') },
      2: { mins: 150, read: 0, sure: false, parts: [{ n: '', q: 8, m: 7.5, kind: 'writing' }],
        d: t('Questions 9–16, including writing marked for content, language, organisation and mechanics. 60 marks.', 'ප්‍රශ්න 9–16, අන්තර්ගතය, භාෂාව, සංවිධානය සහ යාන්ත්‍රික කරුණු සඳහා ලකුණු දෙන ලේඛනය ද ඇතුළුව. ලකුණු 60.', 'வினாக்கள் 9–16, உள்ளடக்கம், மொழி, ஒழுங்கமைப்பு, எழுத்துமுறைக்குப் புள்ளியிடும் எழுத்து உட்பட. 60 புள்ளிகள்.') },
      combine: 'P1 + P2', combineSure: true
    }
  };
  /* the 2010–2014 Maths Paper I had 30 short questions (1–10: 1 mark, 11–30: 2 marks) */
  OL.exams.mathsOld = { 1: { mins: 120, read: 0, sure: true, parts: [{ n: 'A', q: 10, m: 1, kind: 'short' }, { n: 'A', q: 20, m: 2, kind: 'short' }, { n: 'B', q: 5, m: 10, kind: 'structured' }] } };
})();
