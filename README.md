# MIT211 Study Hub

A single-page study app for **MIT211 — Information Technology Fundamentals**, covering
15 lectures with notes, a glossary, flashcards, and quizzes.

## Features

- **Notes** — lecture sections with key terms highlighted inline and hover definitions
- **Glossary** — every key term with a plain-English "ELI5" alternative
- **Flashcards** — shuffled decks per lecture, with spaced-repetition review
- **Quizzes** — per-lecture questions plus a randomized Exam Mode across all 15
- **Progress** — XP, levels, streaks, and achievements, saved to `localStorage`
- Light and dark themes

## Running locally

No build step and no dependencies — it's plain HTML, CSS, and JavaScript.

```bash
node server.js       # then open http://localhost:5173
```

Any static file server works just as well.

## Audio

Each lecture can show a narration player that reads from `audio/lecture-NN.mp3`.
Those files are not tracked in this repo (see `.gitignore`), so the player hides
itself automatically. Drop MP3s named `lecture-01.mp3` … `lecture-15.mp3` into an
`audio/` folder to enable it.

## Layout

| File | Purpose |
| --- | --- |
| `index.html` | Shell, top bar, and script tags |
| `app.js` | Router, rendering, quizzes, flashcards, progress |
| `data.js` / `data-extra.js` | Lecture content: sections, key terms, cards, questions |
| `styles.css` | "Calm Focus" theme |
| `icons.js` | Inline SVG icon set |
| `server.js` | Minimal static dev server |
| `scripts/` | PowerShell image generator |
