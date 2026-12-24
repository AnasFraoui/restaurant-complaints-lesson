# Restaurant Complaints: interactive A1 English lesson

A responsive lesson reader for Boston English Center, built with React, TypeScript and Vite.

## Run locally

    npm install
    npm run dev

Open http://localhost:3000. Build with `npm run build`; the output is in `dist/`.

## Features
- Seven lesson slides plus a closing "Thank you" slide
- Matching game, comprehension quiz, vocabulary cards, apology scenarios and sentence ordering
- Video and game thumbnails; the embed loads on click
- Read-aloud with the browser's speech synthesis, and sound effects with a mute button
- Responsive layout, keyboard navigation and shareable `#slide=` links

## Structure
- `src/data/lesson.ts`: lesson text and embed links
- `src/activities/`: one component per exercise
- `src/components/`: shared pieces (dialogue, video thumbnail, audio button)
- `src/lib/sound.ts`: sound effects and speech

## External content
The video is embedded from YouTube and two activities from Wordwall.
