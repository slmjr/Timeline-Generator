# Timeline Generator — Private Life Atlas

Timeline Generator turns scattered memories into a private, verifiable visual chronology. It works as a single browser file and does not require an account, server, build step, or AI provider.

**[Live demo](https://slmjr.github.io/Timeline-Generator/)** · **[Download the single HTML file](https://github.com/slmjr/Timeline-Generator/raw/main/index.html)**

![Timeline Generator with four sample events on a chronology](docs/screenshot.png)

*Screenshot of the running app with sample content.*


## What it does

- Adds exact, month-only, year-only, approximate, unknown, and date-range events.
- Organizes events into a visual chronology, collision-free category lanes, or an interactive Atlas.
- Uses a compact Mindflow-style tool rail, slide-out Capture/Import/Explore drawer, and always-available view dock so the timeline stays visually central.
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

Use the bottom view dock to move between **Chronology**, **Atlas**, and **Lanes**. The left tool rail opens event capture, imports, filters, and the fit/latest action without taking permanent space from the timeline. Keyboard shortcuts are `N` for a new event, `F` for Explore, and `0` to fit or jump to the latest event.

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

The build has no package dependencies.

## Privacy and backups

There is no account or cloud sync. Timeline data lives in browser storage. Raw journal files are held in memory only. Export JSON backups before clearing browser data or moving devices. See [PRIVACY.md](PRIVACY.md) and [SECURITY.md](SECURITY.md).

## How it was built

Built by one developer in Japan, working with AI coding assistants (OpenAI Codex and Grok Bot agents). The ideas, scope and review are mine; the assistants wrote most of the code. It is plain HTML, CSS and JavaScript in the browser, with no backend, no account and no analytics, so everything stays on your device unless you choose an AI provider and add your own key.

## Support and license

Every feature remains free. Optional support is available through [Ko-fi](https://ko-fi.com/smjp53096) or the crypto addresses shown inside the app.

Code and documentation are released under the [MIT License](LICENSE).
