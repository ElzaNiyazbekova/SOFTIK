# Elza — personal website (TSIS #01)

Static personal website in Kazakh, Russian and English. The first screen shows a CSS sailing ship. The introduction and portrait sit below it, followed by a treasure map with six destinations. No build step, database, accounts or contact form.

## Structure

```
index.html                  English homepage at /
en/index.html               English language page
ru/index.html               Russian language page
kk/index.html               Kazakh language page
assets/css/styles.css       Shared nautical theme, ship and photo animation styles
assets/js/library.js        React homepage, section reader, photo viewer and language links
assets/js/vendor/           Local React and ReactDOM production files and licenses
content-inventory.md        All text in 3 languages, review status, privacy assessment, asset record
README.md, AGENTS.md
```

## Run locally

```
python3 -m http.server 8000
```

Run it in the project root, then open http://localhost:8000/ . The site needs a modern browser. To deploy, upload the root document, all three language folders and the assets folder to the static host.

## Update translations

1. Edit the text in `content-inventory.md` first and mark its review status.
2. Edit the matching language page under `en/`, `ru/` or `kk/`. Mirror English changes in the root `index.html`.
3. Keep section IDs, section order, room order and heading levels identical (see AGENTS.md).
4. Update `<title>` and `<meta name="description">` for each language.
5. Room labels are the same text as the section headings. Change both together. The navigation heading, gallery controls and portrait alt text are also translated per page.
6. Styles go in `assets/css/styles.css`. When changing the header or catalog structure, keep the static markup in all four HTML files in sync with the React components in `assets/js/library.js`. React reads the localized scene copy from that markup.

## Replacing the portrait

The portrait frame uses `assets/img/portrait.jpg`. To replace it, use a photo you own or have permission to publish, remove location metadata, and record its source and permission in `content-inventory.md`. Keep the `<img>` in the frame on all pages, with these paths and alt texts:

- Root `index.html`: `assets/img/portrait.jpg`, alt `Portrait of Elza`.
- `en/index.html`: `../assets/img/portrait.jpg`, alt `Portrait of Elza`.
- `ru/index.html`: `../assets/img/portrait.jpg`, alt `Портрет Elza`.
- `kk/index.html`: `../assets/img/portrait.jpg`, alt `Elza портреті`.

The frame crops the portrait with `object-fit: cover`. The React homepage reads the image and alt text from the page markup.

## Adding album photos

The Travel album contains three photos (`travel-statue.jpg`, `travel-coast.jpg` and `travel-tea.jpg`), and the Childhood album contains `childhood-1.jpg`, `childhood-2.jpg` and `childhood-3.jpg`. To add or replace an album photo, put an `img` with a local path and translated alt text in its `album-slot`. Use `assets/img/` on the root page and `../assets/img/` on language pages. Add an optional `<span class="photo-caption">...</span>` for a visible caption; the React gallery reads it from the static markup. Record each photo’s source and permission in `content-inventory.md`. Swipe or use the arrow controls or keyboard to turn the pages. Escape closes the viewer. Keep the total payload under 1 MB per language.

## How the homepage behaves

- The ship rocks briefly on the first screen. The “Get to know me” link jumps to the introduction and portrait above the map.

- The nautical map shows six destinations. Select a marker to read its section. The portrait sits next to the introduction at every width.
- The album viewer uses a layered photo transition. Motion follows the browser’s reduced-motion preference.
- Selecting a destination opens its details in the map area. The links also work without JavaScript.
- The header contains the only language selector. The site name links back to the catalog.

## How language switching works

Each language link has a working `#home` fallback in the HTML. The React header updates links to the same section in the selected language, based on the URL hash on load, `hashchange` and scrolling. When the page is scrolled to the bottom, the last section (Contact) is treated as current.

## Status

Prototype. HTTPS deployment, formal test report and translation review are pending. See AGENTS.md.
