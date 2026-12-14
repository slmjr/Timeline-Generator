# Timeline Generator — Private Life Atlas

Timeline Generator turns scattered memories into a private, verifiable visual chronology. It works as a single browser file and does not require an account, server, build step, or AI provider.

**[Live demo](https://slmjr.github.io/Timeline-Generator/)** · **[Download the single HTML file](https://github.com/slmjr/Timeline-Generator/raw/main/index.html)**

![Timeline Generator showing the fictional Postcards from Japan timeline](docs/screenshot.png)

*The example is fictional and separate from your saved timeline.*


## What it does

- Adds exact, month-only, year-only, approximate, unknown, and date-range events.
- Organizes events into a visual chronology, collision-free category lanes, or an interactive Atlas.
- Includes a year index, category shortcuts, milestone filtering and a story player for the current selection.
- Provides Google Earth-inspired semantic zoom: whole life, decades, years, months, and individual events.
- Supports pointer-centered wheel zoom, trackpad/touch pinch, drag-to-pan, keyboard navigation, clustering, a whole-life minimap, and a one-click fit view.
- Supports milestones, life chapters, importance, tags, categories, search, and filters.
- Imports reviewed events from pasted lists, CSV, text, Markdown, ICS, and versioned JSON backups.
- Finds candidate events locally in journal files without an API.
- Optionally extracts journal events through Venice.ai, OpenAI API, or another OpenAI-compatible endpoint.
- Requires review before any extracted event is added and preserves short source evidence.
- Exports complete JSON backups, Markdown stories, CSV data, or a browser Print/PDF view.
- Keeps an earlier Timeline Generator browser timeline through a one-time local migration.

## Use it

Download `index.html` and open it in a modern browser. Everything needed for ordinary manual use and private local journal extraction is inside that file.

On a fresh browser, explore **Postcards from Japan** or choose **Start your own**. **Add event** and **Import** go straight to your own timeline. Neither action copies the sample. If you already have a timeline here, it opens directly. You can choose Sunrise, Twilight or Plain in **Edit timeline**.

- **Timeline** groups entries by year. Jump to a year, pick a category, or select the milestone count. Select an event to edit it. In the read-only sample, selecting an event opens it in the player.
- **Play story** presents the events that match your current filters. Pause, drag the slider, use the arrow keys, or swipe over the text on a phone. Escape closes it.
- **Lanes** compares categories across years, including a column for undated entries when present.
- **Filters** includes search, date ranges, importance, sources and display settings. A period is included if it overlaps your selected dates.

Keyboard shortcuts: `N` for a new event, `F` for filters, `0` to fit or jump to the end, and Ctrl/Cmd+Z to undo. Add Shift to redo.

Choose **Atlas** from the view menu to explore the timeline spatially. Scroll over the map or use `+`/`−` to zoom, drag to travel through time, select a cluster to drill into it, and use **Fit whole life** or the minimap whenever you want to reorient yourself. The keyboard equivalents are arrow keys to pan, `+`/`−` to zoom, and `0` to fit.

Some browsers restrict storage or API requests on `file://` pages. The app reports whether persistent storage works. If a provider blocks file-page requests, serve the folder locally and open it through `http://localhost`.

## Journal extraction and AI

The default **Private local extraction** scans dated journal headings and lines on the device. It does not upload anything and never adds events automatically.

Optional AI extraction supports:

- Venice.ai
- OpenAI API
- A configurable OpenAI-compatible Chat Completions endpoint

OpenAI API billing is separate from a ChatGPT subscription. Provider availability, browser CORS support, models, prices, and retention policies depend on the provider. Journal text is sent only after the user selects AI extraction and checks the explicit consent box.

API keys last for the browser session unless **Remember this key** is selected. Browser applications cannot provide the same key isolation as a private server; use restricted keys where available.

## Development

The public app is the generated `index.html`. Source is kept in `src/` for maintainability.

```text
npm run build
npm test
```

The build has no package dependencies. For an optional offline browser smoke test, make Playwright and Chrome available and run `node scripts/browser-check.cjs`. Set `TIMELINE_BROWSER` to select another installed Chromium channel. This test uses an isolated browser profile and synthetic events.

## Privacy and backups

There is no account or cloud sync. Timeline data lives in browser storage. Raw journal files are held in memory only. Export JSON backups before clearing browser data or moving devices. See [PRIVACY.md](PRIVACY.md) and [SECURITY.md](SECURITY.md).

**Export → JSON backup** saves the entire project, settings and sources. Use **Import → Choose timeline file** to restore a backup. **Restore timeline** replaces the current project and clears active filters. You can undo it before reloading. **Review & merge** lets you pick individual entries instead, with possible duplicates initially unchecked.

Markdown and CSV include all events and any saved source excerpts. **Print / PDF** uses the current selection in chronological order, respects the reflections setting, and omits source metadata. Check the preview before sharing.

## How it was built

Built by one developer in Japan, working with AI coding assistants (OpenAI Codex and Grok Bot agents). The ideas, scope and review are mine; the assistants wrote most of the code. It is plain HTML, CSS and JavaScript in the browser, with no backend, no account and no analytics, so everything stays on your device unless you choose an AI provider and add your own key.

## Support and license

Every feature remains free. Optional support is available through [Ko-fi](https://ko-fi.com/smjp53096) or the crypto addresses shown inside the app.

Code and documentation are released under the [MIT License](LICENSE).
