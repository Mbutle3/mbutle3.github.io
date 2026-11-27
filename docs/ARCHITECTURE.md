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

`src/app/app.routes.server.ts` prerenders every route. The build on 27 November 2026 produced 8 static HTML files (home, about, projects, lab, blog, notes, résumé, contact).

Unknown URLs have no file. `scripts/prepare-pages.mjs` copies `index.csr.html` to `404.html`. GitHub Pages serves that file and leaves the requested path in the address bar, so the client router can show the in-app not-found page. Prerendered URLs do not use that fallback; they are real HTML.

Direct refresh works for every route that was prerendered. A route added later is safe on refresh only after it is included in the prerender (static paths are picked up from the router config; parameterized routes will need `getPrerenderParams`).

## Theme

Dark is the default. The inline script in `src/index.html` applies a stored `light` choice before the first paint. `ThemeService` repeats that choice with a signal. Nothing in the HTML structure changes between themes; only CSS variables do, so hydration does not mismatch.

## Content boundary

Components do not embed articles or job history. They read:

- `src/config/site.config.ts` and `src/config/profile.ts` for professional data
- `src/content/manifest.generated.ts` for Markdown collections

`scripts/generate-content.mjs` scans `src/content/{articles,notes,projects,experiments}`, validates frontmatter, rejects duplicate slugs, and writes the manifest plus `public/sitemap.xml`. `prestart`, `pretest`, and `prebuild` run it. The manifest currently stores metadata only. Article bodies stay in the Markdown files until the publishing phase loads them from the lazy route, so the home page does not ship every essay.

## Future HTTP APIs

When an external service is actually needed, call it from a function under `src/app/core/` and have the feature depend on that function. Do not call `fetch` from a template or component that also renders the page. The host remains static; the other service stays independently deployed.

## Performance budget

Measured with `npm run build` on 27 November 2026:

| | Raw | Estimated transfer |
| --- | ---: | ---: |
| Initial JavaScript and CSS | 337 kB | 92 kB |

`angular.json` warns above 360 kB raw and fails above 420 kB raw. Those numbers are the Angular builder's uncompressed initial budget. They are not a Lighthouse score. Lighthouse is still outstanding; see the roadmap.

Latin subsets of IBM Plex Sans (400, 500, 600) and IBM Plex Mono (400, 500) are self-hosted from the CSS bundle. No third-party font or analytics request is made.

## Accessibility and SEO

The shell has a skip link, a labeled primary navigation, visible focus, and a command palette opened with Ctrl+K or Cmd+K. Route titles go through `SiteTitleStrategy`. `PageMetaService` sets the description, canonical URL, and Open Graph tags during prerender, which is why the static HTML already contains them.

`public/robots.txt` points at the generated sitemap.
