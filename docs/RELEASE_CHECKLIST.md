# Release checklist

## Automated

- [ ] `npm run build`
- [ ] `npm test`
- [ ] Open the generated `index.html` directly with networking disabled.

## Browser smoke test

- [ ] Add exact, month-only, year-only, approximate, unknown, and ranged events.
- [ ] Edit and delete an event; verify undo and redo.
- [ ] Reload and verify persistence plus the save-status message.
- [ ] Preview a pasted import containing one invalid row; verify only valid candidates appear.
- [ ] Deselect and edit a candidate before importing.
- [ ] Import a JSON backup, CSV, Markdown/text, and ICS fixture.
- [ ] Extract locally from journal files and verify source excerpts.
- [ ] With disposable test credentials only, verify each supported API provider.
- [ ] Export JSON, Markdown, CSV, and print.
- [ ] Test chronology and lanes with empty, filtered, and multi-year timelines.
- [ ] Test all five Atlas zoom levels, pointer-centred wheel zoom, drag panning, minimap navigation, keyboard controls, fit-to-life, and same-period clusters.
- [ ] Test Atlas pinch zoom and one-finger panning on a touch device.
- [ ] Test light, dark, and system themes.
- [ ] Test at 390 px width and with keyboard-only navigation.
- [ ] Confirm there are no uncaught console errors or unexpected network requests.

## Publishing

- [ ] Confirm wallet addresses and Ko-fi link.
- [ ] Confirm README screenshots, if present, match this version.
- [ ] Tag the release and attach `index.html`.
- [ ] Verify GitHub Pages loads the root app and does not require a build step.
