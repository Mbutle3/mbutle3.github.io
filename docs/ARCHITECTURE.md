# Architecture

The site is one Angular 21 application. Production output is a directory of static files. GitHub Pages serves `dist/engineering-lab/browser` and nothing else.

## Why the build still mentions a server

`ng build` prerenders each route by running the application once at build time. Angular's prerender toolchain uses `@angular/ssr` and the Express entry in `src/server.ts` for that step. `angular.json` sets `outputMode` to `static`, so the deployed artifact has no Node server. The `server/` directory next to `browser/` is build machinery. The Pages workflow does not upload it.

`express` stays in `dependencies` because the Angular SSR package imports it during the build. It is not a runtime requirement of the hosted site.

## Layout

```text
src/
  app/
    core/        theme, document titles, metadata, pure navigation and search helpers
    shared/      shell pieces reused across features
    layouts/     the site shell
    features/    one folder per section, lazy-loaded
  config/        professional data and navigation
  content/       Markdown sources and the generated manifest
  styles.css     design tokens
public/          files copied as-is (favicon, robots, sitemap, future PDF)
scripts/         content validation, manifest generation, Pages post-build
tests/e2e/       Playwright
```

Feature routes are lazy. The shell, theme toggle, and command palette are on every page, so they stay in the initial bundle.

## Rendering

`src/app/app.routes.server.ts` prerenders every route. The published build on 27 November 2026 produced 11 static HTML files: the eight section pages plus `/projects/constantime`, `/projects/cloo`, and `/projects/taskology`. The initial bundle was 366.29 kB raw / 97.85 kB estimated transfer.

Project case studies are the parameterized route `projects/:slug`. `getPrerenderParams` returns one entry per published project, with `PrerenderFallback.None`, so only those slugs become HTML. A local check with `INCLUDE_FIXTURES=1` can prerender an extra fixture route; that variable stays unset for the published build.

Unknown URLs have no file. `scripts/prepare-pages.mjs` copies `index.csr.html` to `404.html`. GitHub Pages serves that file and leaves the requested path in the address bar, so the client router can show the in-app not-found page. Prerendered URLs do not use that fallback; they are real HTML. `prepare-pages.mjs` fails the build if a sitemap URL has no matching HTML file.

Direct refresh works for every route that was prerendered. `npm run smoke` loads the static artifact through `scripts/static-server.mjs`, which serves prerendered files with status 200 and `404.html` with status 404.

## Theme

Dark is the default. The inline script in `src/index.html` applies a stored `light` choice before the first paint. `ThemeService` repeats that choice with a signal. Nothing in the HTML structure changes between themes; only CSS variables do, so hydration does not mismatch.

## Content boundary

Components do not embed articles or job history. They read:

- `src/config/site.json` for identity and public links, re-exported by `src/config/site.config.ts`
- `src/config/navigation.json` for route labels, re-exported by `src/config/navigation.ts`
- `src/config/profile.ts` for competencies, interests, and career records
- `src/content/manifest.generated.ts` for collection metadata
- `src/content/*-bodies.generated.ts` for Markdown bodies

`scripts/generate-content.mjs` scans `src/content/{articles,notes,projects,experiments}`, validates frontmatter, rejects duplicate slugs, and writes the manifest, one body file per collection, and `public/sitemap.xml`. `prestart`, `pretest`, and `prebuild` run it. The manifest stays metadata-only. A case-study route imports `project-bodies.generated.ts`; article, note, and experiment bodies are generated and are not imported until those routes exist.

`src/config/indexing.json` lists the collections that have deployed detail routes. Today that list is projects. The sitemap adds `/projects/<slug>` for each published project and does not add blog, note, or lab detail URLs. `scripts/site-paths.mjs` is the shared path mapping used by the generator and by `prepare-pages.mjs`. The canonical URL and navigation paths are read from the JSON files, not from regular expressions.

`INCLUDE_FIXTURES=1` also loads `fixtures/content`. That switch is for local prerender checks. The published workflow does not set it.

## Future HTTP APIs

When an external service is actually needed, call it from a function under `src/app/core/` and have the feature depend on that function. Do not call `fetch` from a template or component that also renders the page. The host remains static; the other service stays independently deployed.

## Performance budget

Measured with `npm run build` on 27 November 2026, after the professional-content update:

| | Raw | Estimated transfer |
| --- | ---: | ---: |
| Initial JavaScript and CSS | 366.29 kB | 97.85 kB |

Phase 1 measured 337 kB raw / 92 kB estimated transfer. The shared stylesheet now includes the portfolio utilities, so the warning line in `angular.json` is 380 kB. The build fails above 420 kB raw. Those numbers are the Angular builder's uncompressed initial budget. They are not a Lighthouse score. Lighthouse is still outstanding; see the roadmap.

Profile records stay in the lazy page bundles. Structured data reads the smaller identity record in `src/config/profile-identity.ts`.

Latin subsets of Space Grotesk (500, 600), Inter (400, 500), and JetBrains Mono (400) are self-hosted. No third-party font or analytics request is made.

## Accessibility and SEO

The shell has a skip link, a labeled primary navigation, visible focus, and a command palette opened with Ctrl+K or Cmd+K. Route titles go through `SiteTitleStrategy`. `PageMetaService` sets the description, canonical URL, and Open Graph tags during prerender, which is why the static HTML already contains them.

`public/robots.txt` points at the generated sitemap.
