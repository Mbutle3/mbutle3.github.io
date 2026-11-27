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

## ADR 5 — Metadata manifest without article bodies

**Status:** accepted, 27 November 2026

The generated manifest holds titles, descriptions, tags, and dates. Bodies stay in the Markdown files. When rendering lands, a detail route should load one document, not every essay, so the initial bundle stays small.

**Trade-off:** the blog cannot render a full article yet. The pipeline already rejects bad metadata, which is the part that is expensive to retrofit.

## ADR 6 — `@lucide/angular` and IBM Plex

**Status:** accepted, 27 November 2026

`lucide-angular` is the legacy package. `@lucide/angular` 1.82 supplies tree-shaken standalone icon components and supports Angular 17 and later. Icons in the shell are Search, Sun, Moon, Menu, and X. Brand marks are text links.

IBM Plex Sans and IBM Plex Mono are self-hosted through Fontsource, limited to the Latin subset and the weights the UI uses. They are a text face and a matching mono, which is what technical pages need.

**Trade-off:** five font files are part of the static output. They are still local, so the page does not wait on a third-party font host.
