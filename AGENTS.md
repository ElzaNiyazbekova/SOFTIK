# AGENTS.md — project conventions

## Facts
- Display name: Elza. Third-year Information Systems student at KBTU; previously Lyceum No. 39.
- Courses: ADS (keep abbreviation), Computer Networks, five-year English language course.
- Interests: reading books, knitting. Plans: machine learning engineer, travel.
- Only public contact: elzaniazbekova@gmail.com. Do not add other personal data.

## Conventions
- Static HTML/CSS plus one optional JS file. No frameworks, build step, external requests, images, cookies or storage.
- Three pages (`en`, `ru`, `kk`) with identical section IDs in this order: home, education, courses, interests, project, plans, contact. One `<h1>`, one `<h2>` per section.
- Every page: `<meta charset="utf-8">`, correct `lang`, translated `<title>` and meta description, shared stylesheet via `../assets/css/styles.css`.
- Language links: static `#home` fallback, `data-lang-base`, `aria-current="true"` on the current language.
- Do not invent achievements, activities, course details or results. Project claims must match implemented features. Keep deployment/testing claims pending until verified.
- Record the source and license of any asset in `docs/content-inventory.md`.
- Never commit passwords, keys, tokens, addresses, phone numbers, grades or documents.

## Acceptance criteria (summary of the TSIS requirements)
- AC-01 Name, introduction and Education link reachable. AC-02 Language switch keeps the section; `lang` and title match.
- AC-03 KBTU, year, major, Lyceum No. 39, ADS, Computer Networks, English course visible in all versions.
- AC-04 Interests, Project and Future Plans present; project claims verifiable on the site.
- AC-05 No horizontal scroll at 360 px and 1280 px. AC-06 Tab/Enter work with visible focus.
- AC-07 Email is a `mailto:` link; privacy statement present. AC-08 HTTPS only and ≤ 1 MB per version (pending deployment).
- AC-09 README and AGENTS allow local run and locating translations and styles.
- Extra checks: contrast ≥ 4.5:1, heading structure, alt text (no images yet), no secrets in files.
