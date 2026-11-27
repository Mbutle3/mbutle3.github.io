# Decisions

## ADR 1 — Angular 21 LTS, not Angular 22.3

**Status:** accepted, 27 November 2026

Angular 22.3.0 is the newest stable release. It refuses to start unless Node.js is `^22.22.3`, `^24.15.0`, or `>=26`. This machine has Node.js 24.13.0, so the Angular 22 CLI exits before it can scaffold. Angular 21.2.31 is the current LTS, supports Node.js `^20.19.0 || ^22.12.0 || >=24.0.0`, and includes standalone components, signals, zoneless change detection, Vitest, Tailwind, and static prerendering.

**Trade-off:** the site is one major behind the newest release. It runs on the Node.js already installed, and the LTS window is the better fit for a site maintained by one person. Move to Angular 22 after Node.js is at least 24.15.0.

## ADR 2 — Prerender at build time, deploy only static files

**Status:** accepted, 27 November 2026

Search engines and direct links need HTML, and GitHub Pages will not run a server. The application is prerendered with `outputMode: "static"`. The Express entry exists only so Angular can render those pages during `ng build`.

**Trade-off:** parameterized routes need an explicit list of parameters at build time. A page that truly depends on a live request cannot be added without leaving static hosting. That constraint is the point.

## ADR 3 — Dark is the default, not the operating-system theme

**Status:** accepted, 27 November 2026

If nothing is stored, the site is dark. Choosing light writes `engineering-lab-theme` to `localStorage`. The site does not follow `prefers-color-scheme`, because a light OS would otherwise override the requested dark default.

**Trade-off:** a reader who prefers a light OS still sees dark until they toggle. The toggle is in the header and the choice persists.

## ADR 4 — Profile in TypeScript, collections in Markdown

**Status:** accepted, 27 November 2026

The résumé and identity are structured records edited rarely, so they are typed TypeScript in `src/config`. Articles, notes, projects, and experiments are added often, so each one is a Markdown file discovered at build time. A hand-rolled frontmatter parser covers the flat schema this site uses. A YAML library can replace it if the schema grows nested objects.

**Trade-off:** the validator in `scripts/content-lib.mjs` and the types in `src/content/models.ts` can drift. A unit test fails if a category string is missing from the TypeScript list.

## ADR 5 — Metadata manifest, bodies in separate generated files

**Status:** accepted, 27 November 2026; updated the same day

The generated manifest holds titles, descriptions, tags, and dates. Markdown bodies are preserved in `src/content/*-bodies.generated.ts`, one file per collection. The project case-study route imports the project file. Article, note, and experiment body files are generated and stay out of the client bundle until a route imports them.

**Trade-off:** a case study ships every project body in its lazy chunk, not one file per slug. That is acceptable while the set of projects is small. The home page still does not ship essay text.

## ADR 7 — The sitemap lists only deployed routes

**Status:** accepted, 27 November 2026

`src/config/indexing.json` names the collections that have detail routes. The generator adds those paths to the sitemap and leaves the others out. `prepare-pages.mjs` rejects a sitemap URL that has no prerendered HTML file.

**Trade-off:** adding a blog or lab detail route requires an indexing entry as well as the Angular route. A missing entry keeps the URL out of the sitemap instead of advertising a 404.

## ADR 9 — Original marks, and a fixed set of technology icons

**Status:** updated, 27 November 2026

The first decision kept every technology as text so the site could not look sponsored. The portfolio redesign identifies the published stack with recognizable marks. Those SVGs are copied into `public/icons/` and drawn by `app-tech-mark`. The Simple Icons and Devicon packages are not application dependencies. Licenses and the no-endorsement line are in `docs/VISUAL_ASSETS.md`.

Employer and university logos are still not used. GitHub statistics are still not fetched, because a build-time request can fail and a missing response must not be replaced with invented activity. The home page no longer uses a node diagram. Project covers stay original abstract drawings.

**Trade-off:** repository languages and contribution counts are absent. The GitHub link remains. A share image is SVG, which some networks do not render; a PNG can replace `public/og.svg` later. Technology marks have to be checked when a brand guideline changes.

## ADR 8 — Deploy the artifact that passed verification

**Status:** accepted, 27 November 2026

The verify job builds the site, runs the static smoke tests, and uploads `dist/engineering-lab/browser` twice: `actions/upload-artifact` under the name `site`, and `actions/upload-pages-artifact` as the Pages package. The deploy job publishes that package with `actions/deploy-pages`. It does not check out the repository or run `npm run build` again. The Pages upload runs in the verify job so the artifact exists before the deploy job lists it.

**Trade-off:** the deploy job depends on the Pages artifact remaining available for the life of the run. The verify job requests `actions: write`, and both upload steps set `include-hidden-files` so `.nojekyll` is packaged.

## ADR 6 — `@lucide/angular` and self-hosted type

**Status:** updated, 27 November 2026

`lucide-angular` is the legacy package. `@lucide/angular` 1.82 supplies tree-shaken standalone icon components and supports Angular 17 and later. Icons in the shell are Search, Sun, Moon, Menu, and X.

IBM Plex was the first type system. The portfolio redesign replaced it with Space Grotesk (display, 500 and 600), Inter (body, 400 and 500), and JetBrains Mono (code, 400). Fontsource serves the Latin subset only.

**Trade-off:** five font files are part of the static output. They are still local, so the page does not wait on a third-party font host.
