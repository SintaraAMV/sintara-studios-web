# Independent developed projects — technical evidence

## GYM Omar

A personal workout application started July 18, 2026. Version 2.2.1 uses React, TypeScript, Vite, Capacitor Android, and PWA/service-worker caching. Features include daily and weekly planning, exercise search and guides, training mode and local tracking.

The published 42.5-second MP4 is a recording of execution in a 390 × 844 mobile Chromium viewport using the original build, with English captions. The final recorded frame is held for readability.

Offline verification:
- Started in a fresh browser profile; the service worker was active after initial caching.
- Entered a synthetic example of 12 repetitions in training mode.
- Disabled network in the browser and stopped the local application server.
- Reloaded successfully: navigation document returned HTTP 200 from the service worker; browser `navigator.onLine` was false.
- Navigated the weekly plan and library after reload; the example repetition value remained 12.
- No page errors were observed in the successful test.

This is an emulated PWA test, not an Android hardware/APK certification. The public read-only walkthrough consists of real screenshots and the recording. It is not a hosted or editable copy of the app. Personal records, source files, backups, full data exports and APK are not published here.

[MP4 recording](../assets/portfolio/gym/demonstration.mp4). [Projects page](../projects.html#gym-omar).

## Sintara Studios

The independent site uses HTML, CSS and JavaScript with GitHub-connected Cloudflare static asset deployment. The portfolio displays actual desktop screenshots from the previously published website and a mobile-viewport screenshot from the site source. The website itself can be navigated through the public home page.

The Projects section preserves the existing order: Rango B (five current services), Rango A (in development), then developed projects. The Rango B detail page and eight demonstrations are unchanged. The new read-only galleries are implemented with progressive enhancement; without JavaScript, all captures remain accessible when the case details are opened.

[Source and live case study](../projects.html#sintara-website).

## Cuaderno — editorial CMS (CMS-01)

Independent local demonstration using Node.js, SQLite, HTML, CSS and JavaScript. The original recovered source was executed in an isolated environment with synthetic content on December 31, 2026. Node reported 7/7 results (six subtests and their parent); Chromium reported 3/3 scenarios. The five screenshots are actual newly captured evidence, including desktop administration, public site and article, and mobile administration and public site (emulated 390 × 844 viewport).

The case contains five lossless WebP conversions of actual PNG captures and a silent, 20-second English-annotated screenshot walkthrough. It is not a live recording or public CMS deployment. No client data, credentials, database, editable admin, test logs or source archive are included. No production security, third-party CMS or client experience claim is made.

[Cuaderno project and evidence](../projects.html#cms-01).

## Scope

No paid-client outcomes, testimonials, SEO ranking claims or traffic metrics are inferred from portfolio evidence.
