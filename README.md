# Elza — personal website (TSIS #01)

Static, single-page personal website in Kazakh, Russian and English. No build step, database, accounts or contact form.

## Structure

```
index.html                  Language chooser (English default, links to all versions)
en/index.html               English page (lang="en")
ru/index.html               Russian page (lang="ru")
kk/index.html               Kazakh page (lang="kk")
assets/css/styles.css       Shared stylesheet (all pages)
assets/js/lang-switch.js    Section-aware language links (optional enhancement)
content-inventory.md        All text in 3 languages, review status and privacy assessment
language-switching.mmd      Mermaid diagram
site-structure.puml         PlantUML diagram
README.md, AGENTS.md
```

## Run locally

```
python3 -m http.server 8000
```

Run it in the project root, then open http://localhost:8000/ . Opening the files directly also works.

## Update translations

1. Edit the text in `docs/content-inventory.md` first and mark its review status.
2. Apply the same change to `en/index.html`, `ru/index.html` and `kk/index.html`. Content lives directly in these files.
3. Keep section IDs, section order and heading levels identical (see AGENTS.md).
4. Update `<title>` and `<meta name="description">` for each language.
5. Styles go in `assets/css/styles.css` only.

## How language switching works

Each language link points to `../<lang>/#home` in the HTML, so it works without JavaScript. `lang-switch.js` rewrites the links to `../<lang>/#<current section>`, based on the URL hash on load (deep link such as `/en/#education`), `hashchange` (navigation clicks) and scrolling. Note: when the whole page fits near the bottom of the viewport, the last section (Contact) is treated as current.

## Status

Prototype. HTTPS deployment, formal test report and translation review are pending. See AGENTS.md.
# SOFTIK
