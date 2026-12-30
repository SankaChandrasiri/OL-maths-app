# EduLab OL – Grade 10 and 11 Mathematics and Science (GCE O/L) interactive lessons

> **For students:** this app does not replace your teacher or the textbook. It is only for revising and strengthening what you learn in class. Follow your school lessons and the government textbook, and ask your teacher when something is unclear.

**Runs as:** a web app, an installable offline app (Android, iPhone/iPad, computer), and native Android and iOS apps built from the same code with Capacitor. See [Install and build](#install-and-build).

A web app for Sri Lankan O/L students, in **English, Sinhala and Tamil**. Grade 10 covers all 32 units of the syllabus (Parts I and II) in 103 short sections. Grade 11 covers all 25 units (Parts I, II and III) in 84 sections. Switch grade with the **10 / 11** buttons in the top bar.

Every section has:

- a short explanation and a **key** formula or rule
- a **step-by-step SVG animation** with play/pause, step forward/back, a replay button and speed control
- **5 worked examples per section (515 in total), from easy to hard**: each is an animation, either the section's visual with new numbers or a step-by-step solution with narration
- **sliders** on many sections (radius, angle, gradient, coefficients…) to explore the idea live
- a **10-question test** with instant marking, a worked explanation for every answer, a score, a review of all answers, and a **New questions** button that makes a fresh set

A section counts as complete when the student scores 7/10 or more.

### Student progress

The **My progress** page (also linked from the header ring and the home page) shows:

- overall completion, tests taken, average score, examples watched, study-day streak
- a chart of recent test scores against the pass mark
- sections that need practice (best score below 7) and what to learn next
- strongest units and progress for every unit

Progress is saved in the browser (localStorage) and can be cleared from the progress page.

### How the questions are made

The question bank (`js/qbank1.js`, `js/qbank2.js`, `js/qbank3.js`) has one generator per subtopic, 103 in total. Each generator picks random numbers, **computes** the correct answer, and builds wrong answers from typical mistakes (wrong formula, sign error, missing term, forgetting to halve…). Factorisation distractors are checked by expanding them, so a wrong option is never an equivalent form of the right answer. Every set has 10 different questions; conceptual questions (theorems, constructions, definitions) are mixed with numerical ones.

## App design (version 1.3)

The interface was redesigned using research on learning apps. The findings and sources are in [docs/design-research.md](docs/design-research.md).

- **Welcome screens on first launch.** They cover language, grade, how a section works and the study coach, then a teacher-and-textbook notice that must be ticked before starting. Open them again from Settings → Introduction.
- **Clean navigation.** Phones get a bottom tab bar: Home, Topics, Review and Progress. Larger screens get a side menu with the topic tree. Each section has three tabs, **Learn → Examples → Practice**.
- **Quiz cards.** Questions come one at a time with a progress bar, an optional **Hint** (the first step), instant marking, and a step-by-step explanation with a diagram where it helps. A pass shows a small celebration.
- **Review cards (spaced repetition).** Wrong answers are saved and come back after 1, 3, 7, 16 and 35 days.
- **Mixed practice.** Ten questions mixed from studied sections, with weaker sections picked more often.
- **Mastery levels for each section:** New, Started, Practising, Proficient and Mastered. Home also shows a 7-day study strip and a daily goal.
- **Study coach.** It suggests which sections to improve, review, refresh or learn next, and why, and writes a 3-day plan. It runs entirely on the device, works offline and sends nothing anywhere (see version 1.4 below).
- **Settings:** language, grade, theme, accent colour, text size, motion, daily goal, install, and clear progress (see version 1.4).
- **Accessibility.** Touch targets are at least 44 px, keyboard focus is visible, `prefers-reduced-motion` is respected, and lessons keep a light background in dark mode.
- **Fonts are bundled** (Plus Jakarta Sans, Noto Sans Sinhala and Noto Sans Tamil, all OFL), so Sinhala and Tamil display correctly offline.

## Version 5.1

Learning content from EduLab Quest 1.12, which compared the lessons with the NIE teacher's guides.
- **58 new exam points and 21 new questions** in 55 lessons of Maths and Science, in three languages. They show under "More for the exam" in the lesson, and Maths lessons now have this box too. File: `src/sci/guide.js`, made by `node tools/quest-guide.mjs /path/to/edulab-quest-app` (wording corrections in `tools/quest-guide-fixes.json`).
- **"For the exam" and "Watch out" cue cards** follow the 3D card wherever a lesson has exam points or a common mistake. Weak lessons in "Today's cards" now bring these cards.
- **Bonds in 3D** (`#bonds`, `#bond/<compound>`): 33 compounds with shape, shared electrons, polarity, electron transfer, crystal and Lewis structure, and five short games.
- **20 new 3D models**, such as the blast furnace, DC motor, AC generator, transformer, barometer, virus and reflex arc. 13 of them have named parts. The 3D Explorer now has 176 models.

## Version 5.0

- **Five cue cards for every lesson** (`#set/<lesson>`): Learn, Picture, 3D model, Remember, Try it, for all 327 lessons in three languages. **Today's cards** (`#today`): about 12 a day, due cards first, then weak lessons, then new ones, each with its reason. Files: `src/ui/cardset.js`.
- **3D Explorer** (`#explore`, `#see/<key>`): 130 models from EduLab Quest. Names with arrows, a sentence for each part, and a find-the-parts game with stars. Every lesson now has a 3D tab; 22 Science lessons ask for a prediction first, then show what happens.
- `js/quest3d.js` is made by `node tools/quest3d.mjs /path/to/edulab-quest-app`. Run it again when Quest's models change. It loads only when a 3D view opens.
- **Corrected drawings** (`src/sci/picfix.js`, `src/sci/scenes-phy.js`): blood from the lungs returns to the left side of the heart; one magnesium atom balances two carbon atoms; the voltmeter is connected in parallel; labels are no longer cut off at the edge.
- **Faster:** `tools/pack-web.js` joins 74 scripts into 3 smaller files. 3D chooses its quality from the phone, stops when it is out of view and rests when nothing moves. The Android release build is minified.
- **Android:** each GitHub build makes an APK and an AAB on the Releases page, with a higher version number each time, and opens the app on an emulator. The web app is a zip on Releases.
- **Google Play:** pictures, texts, form answers and an upload guide in `store/play/` (`tools/play-assets.py` makes the pictures).

## Version 4.8

- **Human body models** are now the detailed ones from EduLab Quest: heart, lungs, digestive system, urinary system, nephron, eye and neuron, and the flower too. Names, arrows and Play mode point to the new parts.
- **Molecules:** every atom has its symbol on the ball and its own name tag (hydrogen 1, hydrogen 2, oxygen …). Bonds show as single, double or triple. The salt lattice and DNA also carry symbols.
- **New look, the same family as EduLab Quest:** sky and peach background, rounded type (Gabarito), white cards and chunky buttons. It is the new default colour; other colours are still in Settings.
- **Login:** the welcome logo is drawn in, the first profile needs only a name (the rest is under "More details"), and "Study without a profile" is possible. On a computer the topic islands sit beside the login card.
- **Home:** topic islands show finished lessons for each area of Maths and Science. Tap an island for its chapters; the boat waits at the next lesson.

## Version 4.7: play every animation and 3D model

- **Watch | Play** on every Science and Maths animation and every 3D model. Play is 3 to 5 short rounds: hit the target, find the number, name it, find it, follow the route, put in order, what happens next. First try 1 point, with a hint or second try half. No timers, no lives; stars never change a quiz mark.
- **Games** page (`#play`) under Practice, with stars per lesson. Stars are saved in `ol-sci` as `play` and sync with the account.
- **3D models:** 15 Science models rebuilt (`src/sci/models3d.js`), with cutaway heart, eye, kidney, ovary and cells. Simplified, not to scale.
- Code: `src/ui/play.js` (runner and general games), `src/sci/missions.js` (targets, routes and model questions; numbers must match the scene formulas).
- A subject teacher should still check the new Sinhala and Tamil wording.

## Version 4.6: Maths | Science switch in the header

- One tap in the top bar changes subject and stays on the matching screen (Progress to Progress, Practice to Practice). A lesson opens the other subject's Learn page. Shared screens (Ask, notes, planner, settings, paper bank) stay open.
- The subjects page is now in the menu under the grade badge ("All subjects").
- Code: `switchSubj()` in `src/app.js`, `.ssel` in `css/app.css`.

## Version 4.5: deeper lessons and common mistakes

- **More for the exam:** 68 extra points in 41 Science lessons, for textbook topics the lessons left out (blood and lymph, kidneys, tissues, brain, mole fraction, electrolysis, DC motor, polymers, food miles and others), with 42 new questions and explanations.
- **Common mistake boxes:** 79 in Maths (at least one in every unit) and 58 in Science, each with the wrong and the right way. Some Maths boxes show the 2010 O/L success rate.
- **Ask EduLab** also searches the new points.
- **Corrected:** the baking soda and bee sting claim, and its question.
- Research and limits: `reports/EduLab lesson content review.md`. A subject teacher should still check the new Sinhala and Tamil science terms.
- Code: `src/sci/deep10.js`, `src/sci/deep11.js`, `src/sci/mist.js`, `src/ui/mistakes.js`.

## Version 4.4: security, privacy, progress reports and contrast

Based on the research report "EduLab design login and security" (OWASP Mobile Top 10 2024, Capacitor and Firebase guidance, Sri Lanka PDPA 2022 as amended, Google Play and App Store rules, WCAG 2.2).

**Security**
- Paper files and cloud papers are cleaned before use (`clean()` in src/ui/bank.js): numbers, fixed choices, safe ids, length limits, only base64 PNG/JPEG/WebP/GIF pictures, at most 25 MB; an imported paper can no longer replace a built-in or own paper. Fixes a script injection through the `mins` field found by testing.
- Content-Security-Policy (no inline scripts, no eval): the two inline scripts moved to js/boot.js and js/app-id.js, and lesson/practical formulas are read by a safe parser (`OL.expr`, src/ui/expr.js) instead of `new Function`. The bead-model practical uses a real function.
- pdf.js opens PDFs with `isEvalSupported: false` and `enableScripting: false` (pdfjs-dist 6.5.438 has the 2024 and 2026 fixes).
- Android `allowBackup="false"`; iOS privacy manifest (PrivacyInfo.xcprivacy: no tracking, UserDefaults CA92.1, data used only for app functionality).
- Firestore rules check field names, types and sizes; the moderators list can no longer be read from the app. Deleting a profile also deletes the Firebase sign-in record for Google and Apple accounts.
- `npm audit`: 0 vulnerabilities.

**Privacy**
- Before backup: an age question; under 16, a parent or guardian must agree (stored per student).
- Settings → Your data and privacy: privacy notice (#privacy), Download my data (JSON, without the PIN), Delete my data. Public privacy.html with deletion steps for the store listings; `contact.email` in auth-config.js.

**Reports and interaction**
- #report: progress report for a parent or teacher (Maths and Science by topic, strengths, topics to improve, study days), print or save as PDF, share a short summary, or a small report file for the teacher. #report/class: a teacher opens many report files and sees a class table and the topics to teach again. Nothing is uploaded; no chat between students.

**Look**
- WCAG 2.2 contrast: text on the brand colour is dark in dark mode (`--on-brand`), amber markers are darker, sepia grey text and green brand are deeper; "not started" markers use the muted colour. No letter-spacing on Tamil.

## Version 4.3: 3D pointers, swipeable Science cards, progress spider graphs

- **3D pointers:** in the Science 3D models each name sits outside the model with an arrow to the exact part, a marker dot and a pulsing ring. Names push apart so they never overlap and keep clear of the Hide names button; arrows follow the model as it turns.
- **Cue cards swipe again (Science and Maths):** the card faces scroll their own text, and a scroll container ignores its parents' `touch-action`, so a sideways swipe started the phone's back gesture. The deck and everything in it are now `touch-action: pan-y`, the main area has no sideways overscroll, and screen-swipe navigation ignores the deck (`.dk` in the swipe skip list).
- **Progress spider graph (src/ui/radar.js, `OL.radar.mount`):** Maths and Science progress pages show a radar of the main topics (mastery from the coach model for Maths, best quiz score for Science; a dashed ring marks 70%). Tap a topic to open a radar of its sub-topics with a list; back returns to all topics. "What to improve" lists the weakest started sub-topics (below 70%, weakest first, with advice for below 50% or 50–69%) and the next topics not started, each linking to the lesson.

## Version 4.2: realistic 3D models and pictures

- **3D models no longer turn by themselves.** They stay still until the student drags them; the Spin button still turns them on request.
- **Realistic 3D:** filmic tone mapping, studio reflections (three.js RoomEnvironment), a warm key light with soft shadows on the floor, and a cool rim light. Materials are physically based: maths solids look like clear acrylic and water like glass; organs and cells look like moist tissue (clearcoat, sheen and a fine surface grain made in code); atoms and molecules look like glossy model-kit parts. Curved parts use smoother geometry.
- **Realistic pictures:** every science animation and practical drawing gets lit gradients (highlight up-left, darker edge below), round parts shade like spheres, faint fills get more body and solid shapes cast a soft shadow (`realify` in src/sci/anim.js; it also handles shapes a scene adds or recolours later). Text, lines and arrows are unchanged.

## Version 4.1: Maths and Science together, one-by-one paper entry

- **Maths and Science in one app** (`OL.APP = 'ms'`): the subjects hub, subject button and all Science lessons, labs, examples, cue cards and papers are back. History and English stay on branch `combined-v3.4` for later. App name "EduLab OL"; the app ID is still `lk.olapp.maths`, so installed copies update in place.
- **Moderator: one question at a time.** The paper editor opens in *One by one* view: one question card, "Question k of n", Previous / Next, numbered jump buttons (green when the question and its answer are filled in), and "Save and add the next question". *All questions* view is still there.
- **Per question:** time in minutes, marks, question text and picture, choices or written answer with an answer picture, marking points, explanation, **topic and sub-topic** (Maths units and their sub-topics; Science lesson sections).
- **Paper:** title, **year for every kind of paper** (model papers too), grade, paper, medium and time. When question times are set the editor shows their total and offers to use it as the paper time.
- **Students:** each question shows its time (⏱). Papers with question times have a second start button, *One question at a time, timed*: each question gets its own countdown and the next one opens when time runs out; marking and results work as before. Results show the sub-topic under the topic.

## Version 4.0: EduLab OL Maths (Maths-only app) and a 2010-style paper

- **Separate apps**: this repository is now **EduLab OL Maths** (app ID `lk.olapp.maths`, `OL.APP = 'maths'` in index.html). It opens straight on the Maths home; there is no subjects hub or subject button, and Ask EduLab answers from the Maths lessons only. Science, History and English content was removed from this build. The last combined app (Maths, Science, History, English) is kept on the branch `combined-v3.4`; the separate Science app starts from there.
- **2010-style model paper** (`src/sci/model2010.js`): an original Paper I (30 short questions + 5 × 10 marks) and Paper II (12 × 10 marks, 5 from each part) that follow the December 2010 O/L paper question by question, with new numbers, wording and diagrams. Every question has its answer, marking points that add up to its marks, and its syllabus topic, in English, Sinhala and Tamil. It ships as built-in papers in the paper bank (`OL.seedPapers`, refreshed when their version changes) and is linked from the 2010 row of the past papers.
- **Copy and print**: every paper in the paper bank can be copied as text without or with answers and marking points, or printed with answers.
- Ask EduLab shows negative numbers in brackets in the quadratic working.

## Version 3.4: worked examples everywhere and real O/L paper formats

- **Science worked examples**: all 140 Science lessons now have an Examples tab (before: only 11 formula lessons). 280 original step-by-step examples in English, Sinhala and Tamil (`src/sci/exsci10a.js`, `exsci10b.js`, `exsci11.js`), added with `S.more({ id: { ex: [...] } })`. Formula lessons keep their generated examples after the written ones.
- **Maths explanations**: 602 working lines that had no explanation of their own, and the 236 (Sinhala) / 320 (Tamil) explanations only written in English, now get a specific explanation built from what changed in the line (e.g. "Put r = 7, θ = 90 into the line above", "Work out 2 × 22/7 × 7 = 44"), in the app's language; the English original is shown underneath.
- **O/L paper formats** (`src/sci/exams.js`): one record per subject and paper with timings, parts, choice rules and marks, from Ministry practice papers and marking schemes. Unconfirmed values are flagged.
- **Model papers**: *Exam mode* (real timings, no pause, answers at the end) or *Practice mode* (pause allowed, each Part A answer checked at once with the explanation). Paper I Part A is now 25 short written answers like the real paper: matching answers are marked by the app, others are self-marked 2 / 1 / 0. Paper II starts with 10 minutes of reading time.
- **Past papers**: Paper II (2015 onwards) starts with the 10-minute reading time, then 3 hours of writing.
- **Choices are numbered (1)–(4)** in papers, the paper bank and the 40-question Science/History papers, as on O/L papers.
- **Paper bank**: moderators can add marking points to a written question ("Correct formula (1)"); students tick the points they got. The editor shows the real O/L format for the chosen subject and paper.
- Research report: `reports/Exam paper practice app design.md` (not in the repo).

## Version 3.3: moderator tools and the paper bank

- **Moderator tools** (Settings → Moderator tools, route `#mod`): teachers create past papers, term test papers and model papers for any subject. Each paper has subject, type, grade, year, term, paper part, medium, time and source. Each question has a number, marks, *Choices* (marked by the app) or *Written answer* (self-marked), text and/or a picture, the answer as text and/or a picture, marking notes and its syllabus topic (Maths units, or the lesson section for Science, History and English). Pictures are shrunk to 1400 px. Everything saves on the device as you type (IndexedDB `edulab-bank`).
- **Sharing**: *Save as a file* (`.edulab.json`, pictures included) works with no server. With a Firebase project in `auth-config.js`, *Publish to everyone* puts the paper in Firestore; only emails in `config/moderators` may publish (`docs/firestore-bank.rules`, `docs/moderators.md`). *Withdraw* removes it from students' devices.
- **Paper bank** (`#bank`, from Papers in Maths and Practice in the other subjects): past / term / model tabs by grade. Students write a paper with a timer, the app marks choice questions, students mark written answers against the moderator's answer and picture, and the result shows marks by topic with links to the lessons. Papers fetched online stay available offline.
- Moderators confirm on each paper that they wrote it or have permission to share it.

## Version 3.2: 2010 O/L Mathematics answer guide

- **Answers for the 2010 papers**: Papers → Past papers → 2010 → Answers shows every question of Paper I (A1–A30, B1–B5) and Paper II (A1–A6, B7–B12) with the final answer, worked steps, marks, its topic and, where the Department's evaluation report gives it, roughly how many candidates got it right. All answers and working are written for the app (`src/sci/past2010.js`, en/si/ta).
- **Marking a 2010 paper**: the marking screen now has the real 2010 layout (Paper I: 1-mark and 2-mark questions plus five 10-mark questions; Paper II: best 5 from each part), topics filled in, and an "Answer" button beside every question. Paper II is timed at 2 hours 30 minutes, as in 2010.
- The question papers themselves are still not bundled (© Department of Examinations); students open their own copy, as before.

## Version 3.1.1: 3D body models fixed, names can be hidden

- The lungs, eye and neuron 3D models failed to load (their animation and mesh helpers were outside the 3D scene). They now load, and every Biology model was checked in English, Sinhala and Tamil.
- A "Hide names" button on each labelled 3D model hides or shows all names; the choice is remembered. Tapping one name hides just that name.
- Science 3D models are framed closer so organs fill more of the view.

## Version 3.1: more Science practice and smoother motion

- **Science questions**: every one of the 140 Science sections now has at least 5 questions and 3 cue cards (700 questions, 420 cards), written originally from the Grade 10 and 11 syllabus. They live in `src/sci/extra10a.js`, `extra10b.js`, `extra11a.js` and `extra11b.js` and are merged into the sections with `S.more()`.
- **Screen transitions**: moving between screens uses the View Transitions API. The header, side menu and tab bar stay still while the page slides forward or back. Older WebViews (iOS before 18) get the previous CSS slide instead.
- **Motion tokens**: durations and easing curves follow Material 3 (standard, emphasized and spring), defined once as CSS custom properties.
- **Micro-interactions**: a correct answer gives a small spring pop, feedback slides in, progress rings and bars fill when shown, and a short confetti burst marks a perfect quiz or a newly passed section. All motion respects the reduced-motion setting.
- **Accessibility (WCAG 2.2)**: focused fields are no longer hidden under the sticky header or tab bar, small buttons and segmented controls are at least 44 px tall, and keyboard focus has a clear outline.
- **Tooling**: `engines.node` is now `>=22.13` (needed by pdfjs-dist 6.5). All packages are at their latest stable versions: Capacitor 8.6.3, three 0.187, pdfjs-dist 6.5.438, esbuild 0.28.2; Android targets API 36.

## Version 3.0: four subjects, one way of studying

- **Subjects hub.** The app now opens on "Your subjects": Maths, Science, History and English, each with its progress ring, lessons done, cards and mistakes to review, and where to continue. On first use the student ticks the subjects they study. The subject button in the header returns to the hub.
- **History (new).** Grades 10 and 11, following the national History syllabus: sources, ancient settlements, Anuradhapura and Polonnaruwa, ancient technology, the Kandyan kingdom, the Renaissance, the Western powers, the Industrial Revolution, British rule and reforms, nationalist movements, independence, world revolutions, the World Wars and the United Nations, and the world after 1945. Timelines, cue cards, questions and "how to write the answer" worked examples. All text is original.
- **English (new).** Grades 10 and 11: tenses, passive voice, reported speech, conditionals, modals, prepositions and articles, relative clauses, question tags, gerunds and infinitives, linking words, comparison, agreement and punctuation, short notes, chart description, letters, paragraphs and essays, reading and summary. Explanations in Sinhala, Tamil or English; examples in English; step-by-step transformations.
- **Every subject has the Maths options.** Today's plan, Learn, worked examples (stepper), quizzes, topic tests (10 fresh questions per chapter), saved mistakes in Leitner boxes, a cue-card library (suggested, weak, all, by chapter; Again / Hard / Good / Easy), daily mixed practice, timed model papers (20 or 40 questions) with answer review, short notes, the study planner, and a Progress page with a score chart, areas, study days and weak lessons.
- **More questions.** Besides the written questions, each lesson's cue cards become multiple-choice questions, and every Science formula gives fresh calculation questions and worked examples with new numbers each time.
- **3D.** New human body models for Science: heart (double circulation), lungs and breathing, digestive system, kidneys, nephron, eye, neuron, and a flower; linked to the lessons on digestion, respiration, excretion, circulation, coordination, lenses and reproduction. The maths solids moved out of the Science 3D gallery into Maths (Practice → 3D solids), with a new "filling a tank" model for Volume and time.

## Version 2.1: worked examples step by step, phone-sized cue cards, a new layout

Changes based on learning research (worked and faded examples, retrieval practice, spacing and interleaving) and on how popular study apps are laid out.

- **Maths worked examples, one explained step at a time.** Each line of working is its own card with:
  - what we do in this step;
  - the line before, then the new line with the changed part highlighted;
  - the kind of step (set up, substitute, calculate, rearrange, answer) and a "Why does this work?" note.
  Long lines such as `A = B = C` are split into two steps. Easy examples are fully worked. Medium examples ask the student to think of the next step before showing it. Hard examples leave the last step for the student to try, then check. "See the whole solution" shows every step together. The step buttons stay in the same place above the bottom bar.
- **Cue cards fit the phone screen.** The card fills the space between the header and the bottom bar, long text scrolls inside the card, and the rating buttons are always in view. Cards turn over in 3D, fly off when swiped, and the next card rises from the stack. Maths and Science use the same deck. Calm mode and reduced motion switch the movement off.
- **The same five places in Maths and Science: Home · Learn · Practice · Ask · Progress.**
  - **Home** shows "Today's plan": 1. Remember (cue cards and mistakes that are due), 2. Learn (the next lesson), 3. Mix it up.
  - **Practice** gathers everything for revision: today's mixed practice, cue cards, saved mistakes, past papers, the study planner, short notes, and (in Science) practicals and 3D models.
  - **Today's mixed practice** is a short daily set of questions from different sections you have studied, never the same section twice in a row, with weaker sections chosen more often. In Maths it also brings back mistakes that are due.
  - Science now has its own **Progress** page.
- The header fits small phones (360 px) without hiding the language buttons.

## Version 2.0: Science, 3D models, practicals, short notes and an offline helper

- **Science for Grades 10 and 11.** A **Maths / Science** switch in the top bar. Science follows the national syllabus chapter by chapter (Grade 10 chapters 1–20, Grade 11 chapters 1–15) in English, Sinhala and Tamil. All explanations, questions and diagrams are written for this app; the government textbooks were used only as the syllabus.
  - Every section has key points, a key fact, an **animation the student steps through** (one idea at a time, with the current part highlighted and a caption), a quiz with explanations, and cue cards.
  - Animations include motion graphs, forces, levers, pressure, waves, ray diagrams, circuits, magnetism, atoms and the periodic table, bonding, balancing equations, reaction rates, pH, electrochemistry, Punnett squares, photosynthesis and food chains. Many have sliders so the student can change a value and see what happens.
- **Practicals in the app.** Each textbook activity has an interactive version:
  - **step-by-step labs**: predict, then see the result and the reason;
  - **simulated experiments**: change a control, record readings in a table and get a graph;
  - **sorting tasks**: classify organisms, mixtures, reactions or pollutants.
- **3D models** (three.js): an atom, plant and animal cells, DNA, molecules, a sodium chloride lattice and a solenoid. Maths volume and surface-area lessons have a new **3D** tab: turn the solid, change its sizes, watch it fill, see why a cone is one third of a cylinder, and unfold the net.
- **Short note generator** for Maths and Science: choose chapters, only weak topics, or saved sections, and a style (brief, formulas, Q&A or full). Print or save as PDF, copy or share.
- **Ask EduLab**: an offline helper that answers from the app's own lessons and works out common calculations (volumes, Ohm's law, speed, force, pressure, energy, heat, moles, equations). It does not use an online AI service.
- Science progress (quiz scores, practicals done, cue cards) is saved for each student and syncs with the account like Maths progress.
- The app is now called **EduLab OL**.

## Version 1.9: the real past papers inside the app, keyboard fixes

- **Real O/L past papers in the app:** choosing a year opens a "get the paper" step.
  - It links to the free Mathematics past papers and marking schemes on the Ministry of Education's e-thaksalawa site and on doenets.lk.
  - The student adds the PDF they downloaded, and it opens inside the app (PDF.js, also on Android) while the timer runs.
  - The marking scheme PDF opens on the marking screen.
  - Files stay on that device only, so the app does not redistribute the Department of Examinations' papers. Years with a saved paper show 📄.
  - The timer starts only when the student taps **Start the timer**.
- **Student details screen:** the form is no longer pushed above the top of the screen when it is taller than the screen. The field being typed in stays above the on-screen keyboard (Android edge-to-edge and iOS), and inputs use 16 px text so iPhones do not zoom.
- Safe areas use Capacitor 8's `--safe-area-inset-*` values, so the top bar clears the status bar on Android.

## Version 1.8: papers by year and topic, latest platform versions

- **Papers are arranged in four tabs:**
  - **Past papers:** O/L years 2025 back to 2010, with Paper I and Paper II for each year. The student writes the real paper (from school or doenets.lk) while the app keeps the time, then marks it question by question and picks each question's topic. Topics chosen once are filled in next time. Papers from 2010–2014 follow the older syllabus, so questions can be added or removed. The app does not include the official papers, which are the Department of Examinations' copyright.
  - **Term tests:** by school year, grade and term. Each has an app test (the same paper every time for that year, grade and term) and a timed printed school test marked by topic.
  - **Model:** six fixed sets each of Paper I and Paper II, with every question tagged by unit.
  - **By topic:** results from all papers, weakest topic first, with "study more", "nearly there" and "strong" advice and links to the lesson and that unit's cue cards.
- **Results feed progress:** after a paper, each Part A answer and Part B step in the current grade is logged for the study coach. Wrong answers go into the review deck. Cue cards for weak sections and topics become due now.
- The result screen and the Progress page show marks by topic.
- **Latest versions:** Capacitor 8.6 (Android SDK 36, minSdk 24, iOS 15, Xcode 26, Node 22+) and @capgo/capacitor-social-login 8.7. GitHub Actions are on their newest majors: checkout v7, setup-node v7 with Node 24, setup-java v6, upload-artifact v7, Pages v5/v6. The iOS build selects the latest stable Xcode.

## Version 1.7: email login and syncing between devices

- **Continue with email:** students log in with an email and password, or create an account, and can reset a forgotten password. This needs only a free Firebase project; see the quick start in [docs/sign-in-setup.md](docs/sign-in-setup.md).
- **The same data on every device:** after logging in on another phone, tablet or computer, the student's details, progress, cue cards, review cards, timetable and paper results appear.
  - Changes are uploaded within seconds. Work from other devices comes in when the app is opened and every 3 minutes.
  - Work done on two devices is merged rather than overwritten, even offline, and simultaneous saves cannot overwrite each other.
  - *Settings* shows the last backup time and a **Sync now** button.

## Version 1.6: papers with an exam timer, Google and Apple sign-in

- **Papers** (Home, side menu, logo menu), all written under exam conditions: a timer runs, answers are shown only at the end, and there is no calculator.
  - **O/L model paper – Paper I:** 2 hours. Part A has 25 short questions, marked by the app (2 marks each). Part B has 5 structured questions of 10 marks each.
  - **O/L model paper – Paper II:** 3 hours 10 minutes. Section A and Section B have 6 questions each; the best 5 in each section count.
  - **Term test:** First, Second or Third term of the student's grade, built from the units in their year plan. 2 hours: 20 short questions and 6 structured questions.
  - **Printed past paper with a timer:** for a real past paper from school or the Department of Examinations. The app keeps the time, then the student enters the marks from the marking scheme.
  - **The timer** keeps running if the app is closed. It shows in a corner on every screen, warns at 30, 10, 5 and 1 minutes (and vibrates on phones), and at zero it stops the paper and moves to marking. Pause is available for practice only.
  - **Marking:** Part A is marked automatically, with explanations for wrong answers. For structured questions the student ticks each step of the written solution they got right, and the marks are worked out from that. Results show an approximate O/L grade (A 75, B 65, C 50, S 35), are saved in *My papers*, and Part A answers feed the study coach.
  - The questions are original, in the O/L style; they are not copies of past papers.
- **Sign in with Google or Apple**, with optional backup of each student's progress to their account and restore on another device. It stays switched off until you add your IDs to `auth-config.js`. See [docs/sign-in-setup.md](docs/sign-in-setup.md) for the steps: Firebase, Google Cloud, Apple and the children's-privacy checklist.
- The Android workflow can also make a **signed release APK and AAB** for the Play Store once you add your signing key as GitHub secrets.

## Version 1.5: login, student details, planner and swipes

- **Login with student profiles.** Several students can share one phone or computer. Each has their own progress, timetable and an optional 4-digit PIN. The first profile keeps the progress already on the device. Profiles stay on the device; nothing is sent anywhere.
- **Student details.** Name, grade, O/L exam year, school, class, district, study language and a colour. Edit them in **Settings → Edit my details** or from the logo menu.
- **Tap the logo** (the grade number at the top left) to change grade, open the planner, edit your details, or switch student or log out.
- **Swipe** left or right to move between the bottom-bar screens, between *Learn / Examples / Practice* in a lesson, and between the planner tabs.
- **Swipe cue cards.** Drag a card to the right if you knew it, or to the left to see it again soon. The arrow keys do the same on a computer. Tap to turn the card.
- **Study planner** (logo menu, side menu or the term bar on Home):
  - **Term time:** which term it is, school days and weeks left, how much of the term is done, days and weeks to your O/L, and the 2026–2027 term calendar. Dates come from the Ministry of Education term calendars (Circulars 30/2025 and 31/2026) and Department of Examinations O/L dates for Sinhala- and Tamil-medium schools. Later years are estimated and marked.
  - **Year plan:** every unit placed in the term weeks in textbook order, with time in proportion to its number of sections. Grade 11 leaves about five weeks of revision before the exam. Each unit shows *Done*, *Now*, *Started*, *Later* or *Not done here yet*.
  - **Timetable:** choose your study days, start time and session length. The weekly timetable gives each session a section to learn, a review day and weekend practice tests. Print it, or add it to your phone calendar (an `.ics` file that repeats weekly until the exam).

## Version 1.4: Tamil, on-device coach, cue cards and themes

- **Tamil.** Choose **EN / සිං / தமி** in the top bar or in Settings. All lessons, worked examples, narration, questions, explanations, diagram labels and screens are translated for both grades. Unit names follow the official Tamil-medium unit list (e-thaksalawa, Grade 10 and 11 Mathematics), and terms follow the Sri Lankan Tamil-medium textbooks. The terms chosen, and the few that should be checked against the printed books, are listed in [docs/tamil-glossary.md](docs/tamil-glossary.md).
- **Study coach without any online AI.** The coach estimates how well each section is known from every answer (tests, review cards, mixed practice and cue cards). It uses a knowledge-tracing model that also allows for forgetting over time. From that it suggests what to fix, refresh, review or learn next, gives the reason, and builds a 3-day plan. Everything is computed on the device.
- **Progress page.** A chart of recent test scores, sections completed week by week, a 12-week study-day map, mastery for every unit, and short insights: whether the test average is going up or down, the strongest unit, the unit that needs most work, and sections starting to fade from memory. Study suggestions and the 3-day plan come from the same progress data.
- **Cue cards for revision** have their own **Cards** tab. One card per section shows the key rule on the back. Start the cards suggested from your progress, **Weak sections**, **All studied** or one unit, or tap any card in the library (grouped by unit, marked *Due now*, *New* or when it comes back). Each lesson also has a **Practise this as a cue card** button. Rating a card *Again, Hard, Good* or *Easy* schedules it (10 minutes to 60 days) and also updates that section's progress.
- **Themes and colours.** Soft light, warm **eye-comfort** (sepia) and dark themes; six accent colours chosen to be calm and readable (teal, blue, green, purple, rose and brown); four text sizes; calm or full motion.

## Run on GitHub

Three workflows in `.github/workflows/` run every time `main` changes:

- **Publish website** (`pages.yml`) builds the app and publishes it on GitHub Pages at `https://<user>.github.io/<repo>/`. Turn it on once: **Settings → Pages → Build and deployment → Source: GitHub Actions**. GitHub Pages needs a public repository, or a paid GitHub plan for a private one.
- **Build Android app** (`android.yml`) builds a test APK. Open the **Actions** tab, choose the latest *Build Android app* run, and download **EduLab-OL-Maths-debug-apk** from *Artifacts*. Unzip it and install the `.apk` on an Android phone (allow "install unknown apps"). For the Play Store you need a signed release build from Android Studio.

- **Build iOS app** (`ios.yml`) builds the iOS app on a Mac runner without signing, to check it compiles, and keeps a simulator build under *Artifacts*. To install on an iPhone or publish to the App Store, open `ios/App/App.xcworkspace` in Xcode on a Mac and sign it with your Apple Developer account.

All three can also be started by hand from the Actions tab (**Run workflow**). Running the Mac (iOS) job uses more of a private repository's free Actions minutes than the others.

## Install and build

**Web / installable app (PWA).** Host the folder on any HTTPS server, such as GitHub Pages or Netlify. `manifest.webmanifest`, `sw.js` and `icons/` make it installable:

- Android and desktop Chrome or Edge show an **Install** button.
- On iPhone or iPad, use Safari → Share → **Add to Home Screen**. The app shows these steps itself.

After the first visit the whole app works offline. `node tools/build.js` regenerates `sw.js`, with a new cache version, whenever files change.

**Android and iOS apps (Capacitor 7).** The `android/` and `ios/` folders are ready to open:

```bash
npm install
npm run android   # builds www/, syncs, opens Android Studio → Build → Generate Signed Bundle (AAB) for Google Play
npm run ios       # on a Mac with Xcode: builds www/, syncs, opens Xcode → Product → Archive for the App Store
```

The app ID is `lk.olapp.maths` and the name is "EduLab OL Maths". `python3 tools/native-assets.py` puts the icon and splash screen into both projects (source: `resources/icon.png`; `tools/icons.py` redraws all icons). Store screenshots are in `screenshots/`.

## Run it

No build step and no dependencies. Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

## Project layout

```
index.html          app shell (header, side menu, tab bar) and script list
css/app.css         design system: colours, light/dark themes, layout, cards, quiz, onboarding, motion
js/ui/store.js      saved progress per grade, mastery levels, review deck (Leitner boxes), settings
js/ui/coach.js      study coach suggestions (on device) and the optional AI coach
js/ui/onboard.js    first-run welcome screens and the teacher-and-textbook notice
js/ui/pwa.js        install button / iOS instructions and service worker registration
sw.js               offline cache (generated by tools/build.js)
js/core.js          drawing helpers (SVG) and the animation Player
js/viz/algebra.js   step-by-step working, area models, algebra tiles, difference of squares, LCM chips, balance scale
js/viz/measure.js   sectors, compound shapes, square roots, fraction bars, pie charts, inverse proportion, tax, interest
js/viz/geometry.js  congruence, triangle theorems, isosceles, parallelograms, chords, circle angles, constructions, scale diagrams
js/viz/graphs.js    straight lines, parabolas, simultaneous/quadratic equations, inequality regions, speed, flow rate, APs
js/viz/stats.js     grouped data and mean, Venn diagrams, set builder, probability, logarithms, surface area and volume
js/qbank*.js        question generators (10 per test, new numbers every time)
js/examples*.js     5 worked examples per subtopic, easy → hard
js/content.js       the lesson content: units → subtopics (text, key rule, animation settings, quick check)
js/app.js           routing (#u7-3, #u7-3/examples, #u7-3/practice, #topics, #review, #review/mixed, #progress, #settings), pages, player, quiz cards
```

### How an animation works

Each visualisation is registered as `VIZ[name] = { caps(p), draw(t, p), params? }`.

- `caps(p)` returns the caption for each step. Caption 0 describes the starting picture.
- `draw(t, p)` returns SVG markup for a continuous time `t` from 0 to the number of steps. Whole numbers are finished steps, so the Player can tween smoothly between them.
- `seg(t, a, b)` gives eased progress inside a step, which is how parts fade, slide, rotate and sweep in.

### Adding or editing a lesson

Edit `js/content.js`. Each subtopic looks like:

```js
{ t: 'Arc length of a sector',
  b: ['paragraph', 'paragraph'],
  k: 'Arc length = θ/360 × 2πr',
  v: { viz: 'sector', p: { mode: 'arc' } },
  q: { q: 'question', o: ['A', 'B', 'C', 'D'], a: 0, why: 'explanation' } }
```

## Content note

The topic order follows the Grade 10 mathematics textbooks (Educational Publications Department). The explanations, examples and questions in this app are original and written for it. The textbooks themselves are not included.

## Sinhala language option

Use the **EN / සිං / தமி** switch in the top bar. The choice is kept in this browser.

Sinhala terms follow the Grade 10 Sinhala-medium textbooks (Parts I and II). Translations live in `i18n/si/*.txt` as `ID|text` lines, where `ID` is the index of the English string in `i18n/en.json`. Edit `src/`, then run `node tools/build.js` to produce `js/`. A string with no Sinhala line falls back to English.

## Tamil language option

Tamil translations live in `i18n/ta/*.json`. Each file maps the English source text (exactly as it appears in `src/`, with its quotes) to the Tamil text. During `node tools/build.js` the Tamil is added as a third argument to each `__t`, `B`, `BI`, `Wb` and `Vb` call. Placeholders such as `${n}` must stay. A Tamil placeholder may also be a new expression, as long as it only uses variables the English uses (for example, `${dir === 'up' ? 'மேலே' : 'கீழே'}`). Run `node tools/ta-todo.js /tmp/ta` to list strings that still need Tamil. Text without Tamil falls back to English.

## Grade 11

The Grade 11 lessons follow the order of the three Grade 11 mathematics textbooks (English and Sinhala medium): real numbers, indices and logarithms, surface area and volume of solids, binomial expressions, algebraic fractions, areas between parallel lines, percentages, the share market, the midpoint theorem, graphs, equations, equiangular triangles, data representation, geometric progressions, Pythagoras' theorem, trigonometry, matrices, inequalities, cyclic quadrilaterals, tangents, constructions, sets and probability.

Each of the 84 sections has the same parts as Grade 10: an explanation, an animation, 5 worked examples and a 10-question test. Progress is stored separately for each grade.

Grade 11 files are in `src/g11/` (`content.js`, `viz.js`, `examples.js`, `qbank.js`). Each string is written as a pair, `B('English', 'සිංහල')`, so no separate translation file is needed. The build copies `src/g11/` to `js/g11/` unchanged.

Sinhala terms were checked against the glossaries and contents pages of the Grade 11 Sinhala-medium books, e.g. ඍජු (not සෘජු), ගුණෝත්තර ශ්‍රේඪී, අන්තශ්චතුර්ථක පරාසය, වෘත්ත චතුරස්‍ර, ඒකාන්තර වෘත්ත ඛණ්ඩය, න්‍යාසය, ගණය.

## Step-by-step solutions and diagrams

- **Worked examples**: under every example animation there is a *written solution* that lists each step with the reason for it, like a textbook. The step the animation is showing is highlighted; press *Show all steps* to see the whole solution, or click a step to jump to it. Step-by-step examples in geometry, trigonometry, solids, sets and probability also draw a labelled diagram beside the working.
- **Tests**: after answering, the explanation is shown as numbered steps ending with the answer. About 190 question types also draw a diagram with the question's own numbers.

How it is built:

- `src/viz/fig.js`: `VIZ.fig` draws labelled figures from named points; `DG.*` builds common ones (triangle, right triangle for trigonometry, elevation/depression, bearing, tangents, cyclic quadrilateral, DE ∥ BC, cone, pyramid, sphere, cylinder, chord, Venn diagram, sector, …).
- `mc(question, answer, distractors, why, fig)`: `why` is an array of steps; `fig` is an optional figure spec.
- The `steps` animation accepts `p.fig` (a figure drawn on the left of the working). `W(q, lines, fig)` / `Wb(en, si, lines, fig)`.
- `src/narr.js` and `src/g11/narr.js` add explanations (`NARR`) and diagrams (`FIG10` / `FIG11`) to existing examples without rewriting them.
