# Design research behind EduLab OL Maths 1.3

A short review of guidance on learning apps, and what we changed because of it.

| Finding | What the app now does |
|---|---|
| **One purpose per screen.** Good educational apps keep actions few, so students learn the maths and not the app ([Educational App Store](https://www.educationalappstore.com/blog/ux-principles-for-educational-apps)). | Each section is split into three tabs, **Learn → Examples → Practice**, and each tab ends with a "Next" button. Phones get a bottom tab bar with four places: Home, Topics, Review and Progress. Settings sit behind the gear button. |
| **Feedback that explains.** Feedback that only marks an answer right or wrong helps little. Feedback that explains the correct answer helps more, and also helps with new problems ([Van der Kleij et al. via Frontiers 2021](https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2021.665144/pdf); [Perspectives on Medical Education 2020](https://link.springer.com/doi/10.1007/S40037-020-00606-Z)). Feedback also reduces what students learn from wrong multiple-choice options ([Butler & Roediger 2008](https://pubmed.ncbi.nlm.nih.gov/18491500/)). | Every answer is checked straight away. Each one shows numbered steps, a diagram where it helps, and the answer. A **Hint** button shows the first step before the student answers. |
| **Retrieval practice and spacing.** Testing yourself beats re-reading, and spreading practice out beats cramming. A mathematics meta-analysis found a small-to-medium benefit from spacing (g = 0.28) ([White Rose meta-analysis](https://eprints.whiterose.ac.uk/id/eprint/229807/1/Accepted_Manuscript_EM.docx)). | **Review cards:** every wrong answer is saved and comes back after 1, 3, 7, 16 and 35 days (Leitner boxes). The coach also suggests a **refresh** test for sections passed a while ago, with a gap that grows each time the section is passed. |
| **Interleaving.** Mixing problem types improves final test scores by about half a standard deviation ([NSF PAR review](https://par.nsf.gov/servlets/purl/10518320)). | **Mixed practice** draws 10 questions from sections the student has studied. It picks weaker sections more often, as in the exam. |
| **Visible progress, with care.** Streaks and levels can build habits ([Khan Academy](https://blog.khanacademy.org/keeping-your-streak-alive-insights-tips-from-the-last-6-months/)). Gamification can also pull attention away from learning ([Hadi Mogavi et al., L@S 2022](https://arxiv.org/pdf/2203.16175)), and good apps avoid manipulative design ([University of Michigan / ASCD](https://marsal.umich.edu/news/liz-kolb-and-research-team-note-9-features-look-great-educational-apps)). | **Mastery levels** for each section: New, Started, Practising, Proficient (7+), and Mastered (9+ on two different days). The app also shows a 7-day study strip and a small daily goal of 1–3 sections. There are no points, leaderboards or loss warnings. A missed day does not reset anything shown on Home except the streak count. |
| **Short onboarding with a skip option.** Three to five screens is the usual advice, with a way to skip ([UX Planet](https://uxplanet.org/how-to-design-better-onboard-screens-eb5d0a9d6aeb); [Mind the Product](https://mindtheproduct.com/lessons-from-onboard-mobile-app-users)). | **Five screens:** language, grade, how a section works, the study coach, and the teacher notice. Screens 3–4 can be skipped. The teacher notice cannot be skipped and needs a tick box. |
| **Touch targets.** Apple asks for at least 44 pt, Material Design for 48 dp, and WCAG 2.2 for at least 24 px ([summary](https://specification.website/spec/accessibility/touch-target-size/)). | Buttons, options and tabs are 44–56 px high, and the step dots have a larger invisible tap area. |
| **Reduced motion.** Some students get dizzy from movement, so apps should respect the system's reduce-motion setting ([web.dev](https://web.dev/learn/accessibility/motion)). | Page, card and celebration animations follow `prefers-reduced-motion`. Settings also has a **Motion** choice (Auto, Full or Calm). Calm also makes lesson animations jump straight to each step. |
| **Installable and offline.** Android and desktop browsers can offer an install prompt. iOS needs Safari's Share → Add to Home Screen ([MDN](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Guides/Making_PWAs_Installable); [web.dev](https://web.dev/learn/pwa/installation)). | A web app manifest, icons, screenshots and a service worker let the app install and work offline. It shows an **Install** button on Android and desktop, and step-by-step instructions on iPhone and iPad. A Capacitor wrapper builds the Play Store and App Store apps from the same code. |

## The study coach

The coach runs on the device, so it works offline in every version of the app. It ranks suggestions in this order:

1. **Improve:** sections tried with a best score below 7, lowest first. If the student has watched fewer than 3 examples, it suggests the examples first.
2. **Review:** saved mistakes that are due.
3. **Mixed practice:** offered when 3 or more sections have been tried and there has been no mixed practice for 2 days.
4. **Refresh:** passed sections whose gap has run out. The gap is 4, 8, 16 … days, up to 60.
5. **Next:** the next untried section in textbook order.

In the published web version, the page can also ask Claude. There, **AI study coach → Make my 3-day plan** sends a summary of the scores (no name or personal details) and shows a personalised plan in English or Sinhala. The installed Android and iOS apps have no Claude connection, so this button does not appear there.

## Teacher first

The app reminds students in three places that it does **not** replace their teacher or the textbook, and is only for revising and strengthening what they learn in class:

- the onboarding notice, which needs a tick before starting
- a note at the bottom of Home and of every lesson
- the Settings page
