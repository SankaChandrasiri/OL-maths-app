# Moderators and the paper bank

Teachers ("moderators") add past papers, term test papers and model papers with answers.
Students find them in **Papers → Paper bank** (Maths) or **Practice → Paper bank** (other subjects).

## On a teacher's device
1. Settings → Moderator tools → *Turn on moderator tools*.
2. *New paper*: choose subject, type (past / term / model), grade, year, term, paper part, medium and time.
3. Add questions one by one: number, marks, *Choices* (the app marks it) or *Written answer*
   (students self-mark), question text and/or a picture, the answer text and/or a picture,
   optional marking notes, and the syllabus topic. Pictures are shrunk to 1400 px before saving.
4. Everything is saved on the device as you type.

## Sharing
- **As a file** (works with no server): *Save as a file* gives `name.edulab.json`. Send it by
  WhatsApp, email or a shared drive; students tap *Add a paper file* in the paper bank.
- **Online to everyone**: needs the Firebase project in `auth-config.js`.
  1. Deploy `docs/firestore-bank.rules` (Firebase console → Firestore → Rules).
  2. Create the document `config/moderators` with a field `emails` (array of strings) listing the
     teachers' sign-in emails.
  3. The teacher signs in (Settings → Profiles) and taps *Publish to everyone*. Students' apps
     fetch new papers when they open the paper bank (every 5 minutes at most) and keep them offline.
     *Withdraw* removes a paper from every device the next time it checks.

## Copyright
Only publish real past papers or term papers when you have permission from their owner
(the Department of Examinations, the province or the school). The tick box on each paper records
that the moderator confirmed this.
