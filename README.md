# SvaraEQ Widget

SvaraEQ Widget is a lightweight Chrome/Edge extension that injects a small EQ widget into YouTube watch pages. It runs as a content script on matching pages and loads `content.js` and `style.css`.

## Features
- Injects UI into YouTube watch pages (`*://*.youtube.com/watch*`).
- Stores simple settings using the `storage` permission (manifest v3).

## Installation (developer / local)
1. Open Chrome or Edge and go to `chrome://extensions` (or `edge://extensions`).
2. Enable "Developer mode".
3. Click "Load unpacked" and select this repository folder (the directory containing `manifest.json`).
4. Open any YouTube watch page to see the widget.

## Usage
- Open a YouTube video page — the widget will be injected automatically according to the match patterns in `manifest.json`.
- Interact with the UI added by `content.js`; styles are provided by `style.css`.

## Files
- `manifest.json` — extension manifest (MV3).
- `content.js` — content script that injects the widget and behavior.
- `style.css` — styles for the injected widget.

## Development
- Edit `content.js` and `style.css` as needed.
- Reload the extension in the browser after changes.

## Notes
- This project currently targets YouTube watch pages only. Update the `matches` array in `manifest.json` to change where the script runs.

If you want, I can add a basic `LICENSE` file or expand the README with usage screenshots and developer notes. 
