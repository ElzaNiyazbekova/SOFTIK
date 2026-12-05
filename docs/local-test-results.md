# Local test evidence

Environment: headless Google Chrome, local HTTP server, desktop 1280 × 900 and mobile-width 360 × 900. Mobile-width tests used an emulated viewport.

| Test | Criteria | Actual result |
|---|---|---|
| T01 | AC-01 | Pass: root presents three language links. |
| T02–T04 | AC-01, AC-03, AC-04, AC-07 | Pass for English, Russian, and Kazakh: correct HTML language, populated metadata, seven ordered sections, one H1, six matching navigation targets, and matching mailto address. Full translation and biographical review remain pending. |
| T05–T10 | AC-05 | Pass: no horizontal overflow at 360 px or 1280 px, in each of the three languages. |
| T11 | AC-02, partial AC-06 | Pass: activate the Kazakh language link with Enter on /en/#education. The browser lands at /kk/#education. Full Tab order and visible focus review remain pending. |
| T12 | AC-02 | Pass: select Project in the Kazakh navigation and switch to Russian. The browser lands at /ru/#project. |
| T13 | Supporting check | Pass: no failed HTTP responses or uncaught JavaScript errors were observed in these workflows. |
| T14 | AC-09 | Pass: a Python static server served the repository root and the language pages, shared CSS and JavaScript were reachable from their documented paths. |
| T15 | AC-08 | Pending: test HTTPS, network transfer size and assets on the public InfinityFree URL. |

Also pending: independent manual tester, full contrast and accessibility checks, browser compatibility outside Chrome, translation review, hosted-site screenshots, and student verification of agent review decisions. There is no web form or login in this build.
