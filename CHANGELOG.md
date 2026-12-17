# Changelog

## 2.3.0 — 2026-12-14

- Added an illustrated, offline-first timeline, read-only sample, sticky year navigation, quick filters, and a story player.
- Added full JSON restore with undo alongside selective merge. Flagged existing matches and preserved unique event IDs. Protected unreadable browser data from automatic replacement.
- Fixed edit/provider cancellation, overlapping period filters, undated and final-year entries in Lanes, dense Atlas events, and adjacent-day clustering.
- Print the current selection from any view without source excerpts. Kept schema version 2 and single-file distribution.
- Added an optional offline Chrome smoke test in `scripts/browser-check.cjs`.

## 2.2.0 - 2026-08-13

- Replaced the permanent sidebar with a compact Mindflow-style tool rail and slide-out Capture/Import/Explore drawer.
- Added a centered view dock for Chronology, Atlas, and Lanes, plus a focused overflow menu for appearance, export, and privacy.
- Added drawer scrim dismissal, active control states, responsive phone navigation, and keyboard shortcuts for capture (`N`), explore (`F`), and fit/latest (`0`).
- Preserved all timeline data, import, journal extraction, filtering, and Atlas navigation behavior.

## 2.1.0 — 2026-08-12

- Added the interactive Atlas view with five semantic zoom levels: whole life, decades, years, months, and events.
- Added category-and-period clustering that reveals individual memories as the user zooms in.
- Added pointer-centered wheel zoom, touch/trackpad pinch zoom, drag panning, keyboard navigation, fit-to-life, and a clickable whole-life minimap.
- Added range visualization, undated-memory access, accessible live zoom announcements, and a same-moment event chooser.
- Preserved Chronology and Lanes as straightforward alternatives.

## 2.0.0 — 2026-08-12

- Rebuilt the project as a dependency-free, standalone application.
- Added reliable partial, approximate, unknown, and ranged dates.
- Replaced overlapping positioning with chronology and category/year lane views.
- Added categories, importance, tags, milestones, chapters, search, and filters.
- Added versioned private browser storage, legacy migration, truthful save status, undo/redo, and complete JSON backup.
- Added reviewed imports for paste, JSON, CSV, text/Markdown, and ICS.
- Added private local journal extraction and optional reviewed AI extraction through Venice.ai, OpenAI API, or another compatible endpoint.
- Added Markdown, CSV, JSON, and print exports.
- Added responsive mobile behavior, keyboard-accessible controls, light/dark/system themes, reduced-motion support, and privacy controls.
- Added deployment, security, privacy, funding, and automated-check files.
