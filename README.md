# Michael Butler — Engineering Lab

Personal engineering site: portfolio, résumé, technical writing, notes, and a browser laboratory. It is a static Angular application deployed to GitHub Pages. There is no database and no account system.

The public record is limited to what is actually configured. Employment, education, certifications, and project write-ups are empty until they are added. Do not fill them with invented detail.

## Prerequisites

- Node.js `^20.19.0`, `^22.12.0`, or `>=24.0.0` (Angular 21.2)
- npm 11

Angular 22.3 is newer and does not run on Node.js 24.13. This repository stays on the Angular 21 LTS line for that reason. See [docs/DECISIONS.md](docs/DECISIONS.md).

## Local development

```bash
npm install
npm start
```

The dev server is `http://127.0.0.1:4200/`. `npm start` regenerates the content manifest before serving.

## Checks

```bash
npm run lint
npm test
npm run e2e
npm run build
```

`npm test` validates content metadata and runs the Vitest unit suite. `npm run e2e` runs Playwright against the dev server and needs Chromium (`npx playwright install chromium`). `npm run build` prerenders the site and writes the GitHub Pages artifact to `dist/engineering-lab/browser`. `npm run smoke` loads that artifact and checks direct navigation, refresh, and the 404 fallback.

## Where things live

| Task | Place |
| --- | --- |
| Name, links, location, headshot | `src/config/site.json` |
| How to update personal facts | [docs/PERSONALIZATION_GUIDE.md](docs/PERSONALIZATION_GUIDE.md) |
| Skills, employment, education | `src/config/profile.ts` |
| Navigation labels | `src/config/navigation.json` |
| Which collections have detail routes | `src/config/indexing.json` |
| Project case-study template | `src/content/templates/project.md` |
| Articles, notes, projects, experiments | `src/content/` |
| Visual tokens | `src/styles.css` |

Guides: [architecture](docs/ARCHITECTURE.md), [design system](docs/DESIGN_SYSTEM.md), [visual assets](docs/VISUAL_ASSETS.md), [content](docs/CONTENT_GUIDE.md), [personalization](docs/PERSONALIZATION_GUIDE.md), [deployment](docs/DEPLOYMENT.md), [decisions](docs/DECISIONS.md), [roadmap](docs/ROADMAP.md).

## License

MIT. See [LICENSE](LICENSE).
