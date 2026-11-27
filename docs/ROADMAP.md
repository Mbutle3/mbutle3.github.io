# Implementation roadmap

Personal engineering site for Michael Butler. The repository started as a license, a gitignore, and a one-line README. This plan is the sequence for turning it into a static, long-lived engineering platform.

Status values: `not started`, `in progress`, `verified`.

## Decisions that shape the plan

- **Angular 21.2 LTS**, not Angular 22.3. Angular 22.3 is the newest stable release, and it refuses to run below Node.js 22.22.3, 24.15.0, or 26. This machine has Node.js 24.13.0. Angular 21.2 is the current LTS, supports this Node version, and includes the capabilities this site needs: standalone components, signals, zoneless change detection, Vitest, Tailwind, and static prerendering. Revisit Angular 22 after Node is upgraded. See `docs/DECISIONS.md`.
- **Static output.** The app is prerendered at build time (`outputMode: "static"`). GitHub Pages serves the `browser/` directory. There is no server process, database, or authentication.
- **Content stays out of components.** Professional data lives in typed config. Articles, notes, projects, and experiments will be discovered at build time into a generated manifest. The UI reads that manifest.
- **Do not invent a career.** Employment, education, certifications, metrics, and project write-ups stay empty until they are supplied. Public facts already in this repository (name, GitHub account, stated skills and interests) may be shown.

## Phase 1 — Foundation

Status: **verified** on 27 November 2026

Verified in this environment:

- `npm run lint`
- `npm test` (6 content checks, 13 unit tests)
- `npm run e2e` (5 Playwright tests: navigation, theme persistence, Ctrl+K search, skip link, mobile menu)
- `npm run build` prerendered 8 routes. Initial bundle measured at 337 kB raw / 92 kB estimated transfer. Budget is 360 kB warning and 420 kB error.
- `dist/engineering-lab/browser` contains per-route HTML, `404.html` (client shell), `.nojekyll`, `robots.txt`, and `sitemap.xml`.

Not done in this phase, on purpose: Lighthouse scores, article rendering, experiment interactions, and any employment history that has not been supplied.

- Scaffold Angular 21 with standalone components, strict TypeScript, zoneless change detection, Tailwind CSS, and Vitest.
- Establish `core`, `shared`, `layouts`, `features`, `config`, and `content` structure.
- Design tokens, typography, dark/light theme (dark fallback), shell, primary navigation, command palette, breadcrumbs, and route metadata.
- Lazy-loaded routes for every primary section, plus contact and a not-found page.
- Build-time content manifest generator with schema checks and duplicate-slug detection.
- Playwright coverage for navigation, theme, and keyboard search.
- GitHub Actions: pull request verification and GitHub Pages deployment from `main`.
- Project docs and Cursor rules.

Exit criteria: `npm run lint`, `npm test`, `npm run e2e`, and `npm run build` succeed. Routes render in a production static build. Direct-link fallback for GitHub Pages is documented and generated.

## Phase 2 — Professional website

Status: **verified** on 27 November 2026

Verified in this environment:

- `npm run lint`
- `npm test` (11 content checks, 30 unit tests)
- `npm run e2e` (12 Playwright tests)
- `npm run build` prerendered 8 published routes. Initial bundle measured at 346.87 kB raw / 94.76 kB estimated transfer. Phase 1 was 337 kB / 92 kB. The budget is unchanged: 360 kB warning, 420 kB error.
- `npm run smoke` (10 Playwright tests against the static artifact: direct load and refresh of every sitemap URL, unknown-path fallback, and a phone-width home page)
- A separate local build with `INCLUDE_FIXTURES=1` prerendered 9 routes, including `/projects/local-case-study`, and the case-study HTML contained the problem, architecture, decisions, trade-offs, screenshot alt text, repository, and demo. That variable is not set for the published build. The published artifact has no fixture page and the sitemap has 8 URLs.

Empty on purpose until supplied: employment, education, certifications, objectives, LinkedIn, email, résumé PDF, and published projects. Home, about, and the résumé omit those sections instead of printing "Not published".

- Home: introduction, philosophy, technical background, exploration, profile links, and featured projects, writing, or experiments when those records exist.
- About: biography, competencies, interests, and the timeline, education, certifications, and objectives when configured.
- Résumé: summary, skills, optional employment with achievement bullets, education, certifications, featured projects, print stylesheet, and an optional PDF link.
- Projects: searchable directory with technology, category, and status filters, plus prerendered case-study routes. The reusable template is `src/content/templates/project.md`.
- Contact: GitHub, LinkedIn, email, and résumé from one link list. No form.

Exit criteria: pages render real config or an explicit empty state. Lint, unit tests, e2e, production build, and static smoke tests pass.

### Personalization

Applied on 27 November 2026 from supplied professional facts. Verified again in this environment:

- `npm run lint`
- `npm test` (11 content checks, 33 unit tests)
- `npm run e2e` (12 Playwright tests, including both themes, the résumé, and Constantime)
- `npm run build` prerendered 9 routes, including `/projects/constantime`. Initial bundle 356.24 kB raw / 97.51 kB estimated transfer, under the 360 kB warning.
- `npm run smoke` (11 tests). Direct load and refresh include the Constantime case study.

That pass left employment dates, achievement bullets, LinkedIn, email, a headshot, and a résumé PDF unset, and published Constantime as in development. Authentic professional content, below, replaces those facts.

### Visual refinement

The first visual pass, later the same day, was replaced. It still read as a documentation site.

### Portfolio redesign

Applied on 27 November 2026 without a framework change. The home page, navigation, about page, projects, laboratory, blog, notes, contact, and résumé use the system in `docs/DESIGN_SYSTEM.md`. Technology marks and the decision to allow them are in `docs/VISUAL_ASSETS.md` and `docs/DECISIONS.md`.

Reviewed in Playwright at 1440×900, 1920×1080, 768×1024, and 390×844, in dark and light, for home, about, résumé, projects, the laboratory, and the blog. The first capture showed a duplicated .NET wordmark and a hero card that repeated the introduction. Both were corrected and the pages were captured again. Screenshot files are local and are not committed.

Not added, on purpose: employer logos, university logos, GitHub statistics, laboratory controls without a simulation, article math rendering, a headshot, and invented project screenshots. Playwright checks overflow from 360px through 1920px. The production build measured 365.76 kB raw / 99.43 kB estimated transfer. The warning budget is 380 kB. Lighthouse was not run.

### Authentic professional content

Applied on 27 November 2026 from the résumé PDF at `https://mbutle3.github.io/Resume/Resume.pdf` and from Constantime's public site and repository documentation. The native résumé stays at `/resume`. The original PDF and the separate `/Resume/` site stay external. Constantime is the featured live product. CLOO links to its public app. Taskology stays in the directory without a live button because `https://taskology.tools/` did not open.

How to refresh that content is in `docs/CONTENT_GUIDE.md`. `npm run content` regenerates the manifest from local Markdown. It does not download the résumé or Constantime.

Verified in this environment:

- `npm run lint`
- `npm test` (11 content checks, 33 unit tests)
- `npm run e2e` (12 Playwright tests)
- `npm run build` prerendered 11 routes. Initial bundle 366.29 kB raw / 97.85 kB estimated transfer, under the 380 kB warning.
- `npm run smoke` after that build.

Still absent, on purpose: a headshot, a certification year, an education start year, authenticated Constantime screenshots, a Taskology screenshot, and a link to the private Constantime repository.

## Phase 3 — Technical publishing

Status: **not started**

- Markdown pipeline for articles and notes: categories, tags, dates, reading time, related links.
- Rendering: sanitized HTML, heading table of contents, KaTeX, Shiki, Mermaid, copy-code.
- Blog index with full-text search. Note index as a compact knowledge base.
- Example article on binary search: midpoint calculation, boundaries, and complexity.
- Previous/next navigation and shareable URLs.
- Command palette includes articles and notes.

Exit criteria: the example article prerenders with math, a highlighted code block, and a diagram. Search finds it. Lint, tests, and production build pass.

## Phase 4 — Engineering laboratory

Status: **not started**

- Experiment directory by category, with a shared experiment layout.
- Algorithm modules kept separate from visualization components.
- Working experiments:
  1. Binary search visualizer
  2. Stack and queue visualizer
  3. LRU cache simulator
  4. Token bucket rate limiter simulator
- Each experiment states that it is a browser simulation.
- Unit tests for the algorithm implementations.

Exit criteria: each experiment accepts input and shows execution in the browser. Algorithm tests pass. Expensive diagram and highlight libraries stay lazy. Production build passes.

## Phase 5 — Quality assurance

Status: **not started**

- Keyboard and screen-reader pass on primary flows.
- Layout check at phone, tablet, laptop, and wide desktop widths.
- Production Lighthouse pass on home, résumé, an article, and an experiment. Target 95+ performance. Record the measured scores; do not estimate them in advance.
- Confirm sitemap, robots, canonical URLs, Open Graph tags, and prerendered HTML.
- Confirm GitHub Pages base href, nested routes, refresh, and the 404 shell.
- Update this roadmap with measured results and remaining work.

## Verification rule

A phase is not marked verified until its lint, relevant tests, and production build have been run in this environment and the failures from those runs are fixed.
