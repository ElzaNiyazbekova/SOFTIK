# AGENTS.md — project conventions

## Facts
- Display name: Elza. Third-year Information Systems student at KBTU; previously Lyceum No. 39.
- Courses: ADS (keep abbreviation), Computer Networks, five-year English language course.
- Interests: reading books, knitting. Plans: machine learning engineer, travel.
- Only public contact: elzaniazbekova@gmail.com. Do not add other personal data.

## Conventions
- Serve static HTML and shared CSS. Locally hosted React enhances the homepage and header. No build step is required to serve the site. No external requests, cookies or storage. Keep portrait and album placeholders until photos are supplied (see README.md).
- Three language versions (`en`, `ru`, `kk`) and an English homepage at `/`, with identical section IDs in this order: home, education, courses, interests, project, plans, contact. One `<h1>`, one `<h2>` per section.
- Home map: six room links `<li class="room rN"><a href="#section">` in the same order as the sections; the portrait frame uses a decorative initial until a portrait is supplied. Portrait and album photos need translated alt text. Decorative visuals are CSS-only. Labels stay horizontal and wrap; never truncate them.
- Palette: warm off-white background, pastel lavender rooms, soft lime accents, dark text (#231f33). Keep text contrast at 4.5:1 or better and focus outlines visible.
- Every page: `<meta charset="utf-8">`, correct `lang`, translated `<title>` and meta description, shared stylesheet via `../assets/css/styles.css` on language pages and `assets/css/styles.css` at the root.
- Language links: static `#home` fallback, `data-lang-base`, `aria-current="true"` on the current language. One language selector, in the header.
- Do not invent achievements, activities, course details or results. Project claims must match implemented features. Keep deployment/testing claims pending until verified.
- Record the source and license of any asset (including photos) in `content-inventory.md`.
- Never commit passwords, keys, tokens, addresses, phone numbers, grades or documents.

## Acceptance criteria (summary of the TSIS requirements)
- AC-01 Name, introduction and Education link reachable. AC-02 Language switch keeps the section; `lang` and title match.
- AC-03 KBTU, year, major, Lyceum No. 39, ADS, Computer Networks, English course visible in all versions.
- AC-04 Interests, Project and Future Plans present; project claims verifiable on the site.
- AC-05 No horizontal scroll at 360 px and 1280 px; map usable at both. AC-06 Tab/Enter work with visible focus on language, room and email links.
- AC-07 Email is a `mailto:` link; privacy statement present. AC-08 HTTPS only and ≤ 1 MB per version (pending deployment).
- AC-09 README and AGENTS allow local run and locating translations and styles.
- Extra checks: contrast ≥ 4.5:1, heading structure, alt text, no secrets in files.
