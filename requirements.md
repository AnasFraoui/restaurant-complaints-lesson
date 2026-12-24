# Product requirements — Restaurant Complaints lesson

## Confirmed scope

Build a browser-ready digital English lesson for Boston English Center using the lesson content in `restaurant_complaints_images.docx`. The supplied `boston-lesson-source.zip` is a visual and structural reference only; do not reuse its My Information / Resume lesson content. The user wants the reader design to follow that example closely because it reflects the company's official website. Leave exactly three video areas as clear, replaceable placeholders so the owner can add the videos later.

## Learner and language

The audience is beginner English learners (A1), and both the lesson and interface are in English. The topic is polite restaurant complaints, helpful responses, useful vocabulary, apologies, and resolutions. Keep the tone welcoming, clear, encouraging, and practical.

## Reader structure and navigation

Present seven numbered slides in a single lesson reader. Preserve the example's general reader structure: branded top bar, lesson heading and progress indicator, main lesson stage, and a slide navigation list/sidebar. On narrow screens, the slide list becomes an accessible drawer. Support previous/next controls, direct slide selection, progress display, keyboard arrow navigation, and shareable slide position in the URL hash. Keep activity state when learners move between slides during the session.

## Seven lesson slides

1. **Cover / lesson goals:** Restaurant Complaints; introduce learning goals and start the lesson.
2. **Warm-up — neighbour complaints:** Match five complaint statements to suitable neighbour responses, with retry and correct/incorrect feedback.
3. **Restaurant complaint dialogue:** Show the complete chicken-pasta conversation from the source, with the main dialogue video placeholder and optional read-aloud controls.
4. **Video comprehension quiz:** Show seven checks covering three multiple-choice questions, two fill-the-gap choices, and two true/false items. Provide answer feedback and score.
5. **Vocabulary:** Teach all ten source terms—undercooked, dish, kitchen, chef, patience, offer, free drink, bill, remove from the bill, and make sure—with meanings and sample sentences. Provide reveal, read-aloud, and learned-state interactions.
6. **Apologies and responses:** Teach the source's apology, accepting-an-apology, and refusing-an-apology phrases, plus short scenario practice.
7. **Sentence ordering:** Practice reordering the seven restaurant complaint sentences listed in the source. Provide check, retry/reset, completion feedback, and a phrase bank.

## Video placeholders

There are exactly three prominent video panels: one on the neighbour-complaint warm-up slide, one on the restaurant dialogue slide, and one on the sentence-ordering practice slide. The comprehension quiz reuses details from the dialogue and does not assume an extra video. Until the owner supplies media, show purposeful placeholders with clear labels and brief replacement notes; never embed a guessed video. Keep each slot easy to replace in lesson data by adding an owner-provided embed URL.

## Design and quality

Closely follow the example reader's visual direction: Plus Jakarta Sans, indigo/blue accents, pale neutral canvas, white rounded cards, subtle shadows, compact branded header, progress, numbered slide list, and responsive side drawer. Improve polish with clear hierarchy, balanced spacing, subtle motion/transitions, clear feedback states, expressive icons, and tasteful restaurant-themed graphic motifs without obscuring text. Work across desktop, tablet, and mobile; support keyboard operation, visible focus, semantic controls, and reduced-motion preferences. Use browser speech synthesis for optional English read-aloud where available.

Keep lesson content data separate from reusable reader and exercise components.

## Delivery

Deliver a running web preview and a browser-accessible published demo. Provide the complete source code in a GitHub repository and a concise README with install/run/build steps and clear instructions for adding all three videos. Use a static frontend; no account, database, server, or external secret is required.

## References

- Reader design and navigation reference: https://bostonenglishcenter.com/free-english-materials/my-information-and-my-resume (the supplied example ZIP is the closer structural/style reference).
- Restaurant Complaints lesson content: user-provided `restaurant_complaints_images.docx`, which contains the seven-slide content and three video areas.
- Canva content reference: https://canva.link/ieqa42ktcyr4bkv (the public page required dynamic access; the supplied DOCX was used as the readable lesson source).
