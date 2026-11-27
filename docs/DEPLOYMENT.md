# Deployment

The hosted site is a GitHub user site: `https://mbutle3.github.io/`. The workflow is `.github/workflows/pages.yml`.

## What the workflow does

On every pull request and every push to `main`:

1. `npm ci`
2. `npm run lint`
3. `npm test`
4. Playwright Chromium install and `npm run e2e`
5. `npm run build`
6. `npm run smoke`, which serves `dist/engineering-lab/browser` and checks direct loads, refresh, and the 404 fallback

The verify job then uploads that same `dist/engineering-lab/browser` directory twice. `actions/upload-artifact` stores it as `site` so the verified files can be downloaded from the run. `actions/upload-pages-artifact` stores the Pages package, the only artifact named `github-pages`. A push to `main` that passes verification deploys that package with `actions/deploy-pages`. The deploy job does not check out the repository or run `npm run build` again. The Pages package is uploaded in the verify job because `deploy-pages` lists artifacts through the Actions results service, and that listing can miss a package created in the same job moments earlier. The `site` artifact uses a different name so the run contains one `github-pages` artifact. Hidden files are included so `.nojekyll` is part of both uploads. Jekyll must not process the upload; Angular output contains paths Jekyll would otherwise drop.

The workflow uses Node.js 22, which satisfies Angular 21. Local Node.js 24.13 is also within the engine range.

## Repository settings

These are one-time settings in the GitHub repository. The workflow cannot turn them on by itself.

1. Open **Settings → Pages**.
2. Under **Build and deployment**, set **Source** to **GitHub Actions**.
3. Leave the custom domain empty unless you have one. This repository is a user site, so the project site path is the domain root.
4. The first successful deploy creates the `github-pages` environment. It needs the `pages: write` and `id-token: write` permissions already declared on the deploy job.
5. The default branch should be `main`. The workflow only deploys pushes to `main`.

If the repository is renamed away from `mbutle3.github.io`, it becomes a project site and the files will be served from a subpath.

## Base href

`angular.json` sets `baseHref` to `/`, and `src/index.html` has `<base href="/">`. The canonical origin is `url` in `src/config/site.config.ts` (`https://mbutle3.github.io`).

For a project site such as `https://mbutle3.github.io/some-repo/`:

1. Set `baseHref` in `angular.json` to `/some-repo/`.
2. Set the `<base href>` in `src/index.html` to the same path.
3. Change `site.url` to `https://mbutle3.github.io/some-repo` with no trailing slash. The sitemap and canonical links are built from that value.

## Routes and refresh

Prerender writes `about/index.html`, `lab/index.html`, and the same for every static route. GitHub Pages serves those files for `/about` and `/about/`.

A path with no file returns `404.html`, which is a copy of the client shell (`index.csr.html`). The address bar keeps the path the visitor requested, and the Angular router renders the not-found page. That is why a refresh of a prerendered page shows the page, and a refresh of an unknown page shows "Page not found" instead of the home page.

## Local production check

```bash
npm run build
npm run smoke
```

`npm run smoke` serves `dist/engineering-lab/browser` with `scripts/static-server.mjs` on `http://127.0.0.1:4173`. That server returns prerendered HTML for real routes and `404.html` for anything else, which is the GitHub Pages behavior the smoke tests assert. It is not part of the deployed system.

`INCLUDE_FIXTURES=1 npm run build` prerenders the local case-study fixture as well. Unset the variable and run `npm run build` again before publishing. The fixture must not remain in `src/content/manifest.generated.ts` or `public/sitemap.xml`.
