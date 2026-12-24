# Architecture and design — Polite Plate

## Product and visual direction

A single-page A1 English lesson reader for Boston English Center. Follow the supplied example reader's design language rather than its unrelated lesson: clean top navigation, a branded mark, clear lesson heading, thin progress track, right-side numbered slide navigation, accessible mobile navigation drawer, white rounded cards, compact descriptive labels, and an airy tinted content stage.

- **Design movement:** contemporary education-editorial, using the example's lightweight SaaS reader framing with a warm restaurant accent.
- **Core principles:** familiar navigation; friendly, low-pressure practice; clarity before decoration; responsive behavior without losing the lesson's structure.
- **Color philosophy:** retain the example's confident indigo (`#4f46e5`) and blue (`#3b82f6`) for active navigation and actions; use a quiet slate/white base for readability; add a restrained amber/coral cue for food and hospitality, and green/red only for feedback.
- **Layout paradigm:** compact brand bar, focused lesson column, persistent slide index on desktop, scrollable central stage; on tablet/mobile, the index becomes a slide-in drawer.
- **Signature elements:** numbered rounded slide markers; thin blue/indigo progress line; softly tinted radial stage background; a simple plate-and-cutlery brand mark.
- **Interaction philosophy:** every learning action has one clear next step, immediate feedback, a retry path where useful, and completion states. Use real buttons and accessible names, not click-only text.
- **Motion and transitions:** short easing (150–350ms) for buttons, cards, slide changes, and activity feedback; gentle, low-amplitude illustration drift; honor `prefers-reduced-motion` and keep reading content calm.
- **Typography:** Plus Jakarta Sans Variable for a consistent, friendly sans; expressive bold lesson titles, quiet uppercase eyebrow labels, and highly readable body copy with generous line-height.
- **Brand essence:** practical English for real-life moments; personality: clear, encouraging, polished.
- **Brand voice:** concise and supportive. Example microcopy: “A little practice goes a long way.” / “Nice work — you handled that politely.”
- **Wordmark and mark:** a simple plate outline with a fork accent beside “Boston English Center”; draw the mark in inline SVG/CSS rather than inventing an official logo asset.
- **Signature brand color:** indigo `#4f46e5`, matching the supplied example.

## Technical architecture

- **Runtime:** React with TypeScript, Vite, and static hosting. No backend, database, authentication, secrets, or external API is needed.
- **Routes:** one primary route `/`; the current lesson slide is reflected in the URL hash so a position can be shared and restored. `public/manus-routes.json` documents the route.
- **Content:** `src/data/lesson.ts` holds slide metadata, dialogue, warm-up pairs, quiz questions, vocabulary, phrase sets, sentence puzzles, and exactly three empty video embed slots.
- **Reusable components:** reader shell, sidebar/drawer, progress indicator, video slot, and read-aloud button.
- **Activities:** warm-up matching, quiz, vocabulary learning, language scenario practice, and sentence ordering are isolated in `src/activities/` and keep their state while hidden slides remain mounted.
- **Accessibility:** semantic headings/landmarks; button-based options; `aria-pressed`, live feedback, visible keyboard focus; arrow-key navigation when focus is not in a form control; reduced-motion support.
- **Speech:** use the browser's `speechSynthesis` for optional English read-aloud; no audio files are bundled.
- **Video integration:** `VIDEO_SLOTS` contains empty `src` values for the warm-up (slide 2), restaurant dialogue (slide 3), and sentence-ordering activity (slide 7). `VideoSlot` renders an owner-facing placeholder until a URL is supplied. When filled, render a responsive iframe with a descriptive title and a limited allow list.
- **Code organization:** `src/App.tsx`, `src/components/`, `src/activities/`, `src/data/`, and `src/styles.css`.
- **Package policy:** use npm and commit `package-lock.json`.
- **Preview:** Vite dev server on port 3000, served on `0.0.0.0`.
- **Published demo:** static build output in `dist/`; build command installs with the committed lockfile and runs the pinned Vite build.

## Content provenance

The lesson wording and exercises come from the supplied Restaurant Complaints DOCX screenshots. The ZIP is used only as a design/navigation example. No external video is assumed; the three video slots remain empty by design.
