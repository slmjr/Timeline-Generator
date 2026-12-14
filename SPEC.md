# Timeline Generator — Product specification

## Product promise

Timeline Generator turns scattered memories into a private, readable life atlas. It must remain useful without an account, a server, or AI. Manual entry and local file import are the core product; AI is an optional review aid.

## Principles

1. **Local-first.** Timeline data stays in browser storage unless the user explicitly exports it or sends selected journal text to an API provider.
2. **Review before import.** Pasted, file-derived, and AI-proposed events enter a candidate review screen. A recognized project backup also offers a separate, explicit restore action with undo.
3. **Never invent dates.** Unrecognized dates are omitted during structured import. Manual events may explicitly use an unknown date.
4. **Useful without AI.** Capture, visualization, filtering, local journal extraction, and every export work offline after the file has loaded.
5. **One-file distribution.** The release artifact is a self-contained `index.html` with no runtime dependencies.
6. **Portable ownership.** JSON backup is lossless; Markdown, CSV, and print exports make the timeline useful elsewhere.

## Event model

Each event contains:

- stable ID;
- title and optional description;
- normalized start date plus its original human-readable label;
- precision: exact day, month, year, approximate, or unknown;
- optional end date;
- category, importance (1–5), tags, milestone flag, and life-chapter flag;
- optional source metadata: manual/file/local/AI, filename, excerpt, and provider;
- created and updated timestamps.

The persisted project is schema-versioned. Version 2 uses the key `timelineGenerator.v2` and attempts a safe migration from the original `timelineGenerator` key.

## Capture

Manual capture supports exact dates, partial dates (`April 2024`, `2024`), approximate dates (`circa 1998`), `unknown`, and date ranges. Invalid dates must produce a clear validation message and must never silently become today's date.

## Visualization

- **Chronology:** a stable vertical reading view grouped by year, with unknown-date events at the end. Cards never overlap.
- **Atlas:** an immersive horizontal life map with semantic zoom levels for whole life, decades, years, months, and individual events. Events cluster by category and period while zoomed out, then separate as the user zooms in. Wheel/pinch zoom stays anchored beneath the pointer, drag and keyboard controls pan through time, and a minimap preserves orientation.
- **Lanes:** a category-by-year comparison view for seeing parallel life themes.
- Search and filters cover dates, categories, importance, milestones, and sourced events.
- Comfortable and compact densities are available.
- Mobile uses a horizontal year index and a slide-out tool panel with keyboard-accessible controls.
- Chronology remains the dependable reading and print view; Atlas is an optional exploration mode rather than a replacement.
- The story player uses the current selection and reflection visibility. A separate fictional example is available on first use and from an empty timeline.

## Imports

Supported timeline inputs:

- pasted pipe-separated lines;
- JSON backup or event arrays;
- CSV;
- text/Markdown;
- ICS calendar files.

Journal files are read into memory only. Local extraction recognizes clearly dated lines without using a network. Optional AI extraction supports Venice.ai, OpenAI API, and a user-configured OpenAI-compatible HTTPS endpoint (localhost HTTP is allowed for local testing). It requires explicit consent and always returns candidates for review.

API credentials default to session storage. “Remember on this device” is a deliberate opt-in to persistent browser storage. OpenAI API billing is separate from a ChatGPT subscription.

## Export and recovery

- JSON: complete portable backup, including project settings and source metadata.
- Markdown: readable long-term archive.
- CSV: spreadsheet/data-tool interoperability.
- Print: browser print-to-PDF or paper.

The header reports browser storage status and warns when changes may be lost. The privacy dialog includes backup and permanent local erasure controls.

## Security and privacy boundaries

- User strings are escaped before insertion into rendered HTML.
- Imported data is normalized and length-limited.
- Remote custom API endpoints require HTTPS except loopback hosts.
- Journal limits prevent accidental oversized in-memory/API requests.
- There is no analytics, advertising, tracking, service worker, or external asset request.
- A browser-only app cannot fully protect a remembered API key from malicious extensions, local users, or injected code; the UI states this plainly.

## Release acceptance

A release is ready only when:

1. `npm run build` produces `index.html` from `src/`.
2. `npm test` validates unique IDs, inline JavaScript syntax, and the absence of remote runtime dependencies.
3. Manual smoke tests pass for add/edit/delete, undo/redo, reviewed import, reload persistence, mobile layout, theme changes, filters, and exports.
4. No uncaught error appears in browser logs during those flows.
5. README, privacy, security, and license documents match the shipped behavior.
