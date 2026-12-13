# Revision Desk — SQL, Git & MongoDB

A clean, distraction-free revision and quick-reading app for SQL, Git, and MongoDB.
Built with **Vite + React + Tailwind CSS**. No backend, no dependencies beyond the
framework — everything runs in the browser and your progress lives in `localStorage`.

## Quick start

```bash
npm install
npm run dev      # http://localhost:5173
```

Production build:

```bash
npm run build    # outputs to dist/
npm run preview  # serve the built site locally
```

## What's inside

- **Concept-first cards** — every topic is a short plain-English explanation,
  copy-ready syntax/command blocks (one-click copy), and a *Watch out* note only
  when there is a real trap.
- **Two themes** — Light White (`#FFFFFF / #FAFAFA`) and Dark Zinc
  (`#09090B / #18181B / #27272A`), switched instantly and persisted.
- **Revision status per topic** — click the badge to cycle
  `Unseen → Reviewing → Confident`. The rail shows per-module and per-track
  progress, including a "needs revision" indicator.
- **Quick recall** — "Hide answers" hides every code block on the card; reveal
  each one after recalling it. Focus/Revision mode (`F`) does this app-wide,
  collapses the chrome and highlights key takeaways.
- **Instant search** — press `/`, type a few letters; matches cover titles,
  explanations, commands and watch-outs. Enter opens the first result.
- **JSON-driven lessons** — all content lives in `src/data/lessons.js`. Use the
  **Import** button to paste your own JSON (validated live), download the
  current lessons as a starting point, or reset to the built-in deck. Topic
  `id`s are stable, so statuses survive content updates.

## Keyboard shortcuts

| Key | Action |
| --- | --- |
| `/` | Focus search |
| `F` | Toggle Focus / Revision mode |
| `Esc` | Close modal / drawer, clear search, exit focus |

## Lessons JSON shape

```json
{
  "version": 1,
  "tracks": [
    {
      "id": "sql",
      "label": "SQL",
      "icon": "sql",
      "modules": [
        {
          "id": "joins",
          "title": "Joins",
          "topics": [
            {
              "id": "left-join",
              "title": "LEFT JOIN",
              "summary": "Keep every left row.",
              "concept": "Short plain-English explanation.",
              "blocks": [
                { "label": "Syntax", "code": "SELECT *\nFROM a LEFT JOIN b ON a.x = b.x;" }
              ],
              "watchOut": "Only when there is a real trap.",
              "takeaways": ["One-line reminders"]
            }
          ]
        }
      ]
    }
  ]
}
```

Only `tracks[].modules[].topics[]` with `id`, `title` and `blocks[].code` are
required; everything else is optional. A bare array of tracks is accepted too.
Code blocks in a `git` track are highlighted as shell (`#` comments), blocks in
a `mongodb` track as mongosh (`//` comments), and other blocks as SQL (`--` comments).

## Project structure

```
src/
  data/lessons.js          # all SQL, Git & MongoDB topics (edit me, or Import JSON)
  hooks/usePersistentState.js
  lib/validate.js          # import validation + normalization
  components/
    TopBar.jsx  Sidebar.jsx  HomeView.jsx  TopicView.jsx
    CodeBlock.jsx  StatusBadge.jsx  ImportModal.jsx  icons.jsx
  App.jsx  main.jsx  index.css   # theme tokens live in index.css
```

Topic content in the built-in SQL and Git deck is compiled from the user's own
notes, rephrased into short sentences, with syntax corrected where the notes had
typos (`IF NOT EXISTS`, `FOREIGN KEY`, stash semantics). The MongoDB deck covers
common mongosh operations and command-line data tools.
