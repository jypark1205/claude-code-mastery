# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

A Korean-language bucket list web app for recording and managing life goals. Pure frontend — no build tools, no bundler, no framework. Open `index.html` directly in a browser or serve with any static file server.

## Running Locally

```bash
# Python simple server
python -m http.server 8000
# Then open http://localhost:8000
```

There are no tests, no linter, and no build step.

## Architecture

Two-layer vanilla JS architecture with no module bundler — files are loaded via `<script>` tags in order:

1. **`js/storage.js`** (data layer) — `BucketStorage` object literal (singleton) wrapping LocalStorage. All CRUD operations and filtering go through this module. Data is stored under the `bucketList` key as a JSON array.

2. **`js/app.js`** (UI layer) — `BucketListApp` ES6 class that owns DOM references, event binding, and rendering. Creates a global `app` instance on DOMContentLoaded. HTML is generated via template literals in `createBucketItemHTML()` and inserted with `innerHTML`.

The dependency direction is strictly **App → Storage**. Storage has no knowledge of the UI.

## Key Conventions

- **Language**: All UI text, comments, and variable names in user-facing code are in Korean.
- **Styling**: Tailwind CSS via CDN (`<script src="https://cdn.tailwindcss.com">`) supplemented by custom CSS in `css/styles.css` for animations, dark mode, and responsive overrides.
- **No modules**: Scripts use global scope (`BucketStorage` global object, `app` global variable). Load order in `index.html` matters — `storage.js` must come before `app.js`.
- **XSS protection**: User input is escaped via `escapeHtml()` (creates a temporary DOM element) before rendering.
- **Item IDs**: Generated with `Date.now().toString()` — not guaranteed unique under rapid creation.
