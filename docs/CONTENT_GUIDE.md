# Content guide

Content is data. The UI reads it. After adding or editing a Markdown file, run `npm run content` (or `npm start` / `npm run build`, which do that first). The build fails if metadata is invalid or two files in the same collection share a slug.

The supported frontmatter is a flat list of keys. A list looks like this:

```yaml
tags:
  - search
  - complexity
```

Quote a value that contains a colon. The filename is the slug, and it must be lowercase words separated by hyphens (`binary-search.md`). A `slug` field, if present, must match the filename.

## Professional profile

Edit `src/config/site.json` for the name, role, headline, lead, focus, location, introduction, GitHub, LinkedIn, email, résumé PDF, and optional headshot. `src/config/site.config.ts` re-exports that file and holds the theme storage key. See [the personalization guide](PERSONALIZATION_GUIDE.md) for the full field list.

- `linkedin` and `email` are published when set. Leave either as `null` to hide that row.
- `resumePdf` is the original PDF. This site uses the existing file at `https://mbutle3.github.io/Resume/Resume.pdf` and does not keep a second copy.
- `resumeSite` is the separate résumé website at `https://mbutle3.github.io/Resume/`. Do not replace that project. The Engineering Lab page at `/resume` is the native page.

## Refreshing professional content

Edit the local files, review them, then run `npm run content`. `npm start`, `npm test`, and `npm run build` run that generator first. The generator does not fetch the résumé site, Constantime, or any other external page. Nothing is published from an external site until it is copied into these files and reviewed.

After a résumé change:

1. Read the current PDF at `https://mbutle3.github.io/Resume/Resume.pdf`.
2. Update titles, dates, and bullets in `src/config/profile.ts`. Use `current: true` for the present role. A graduation date with no start date is an `end` value only.
3. Update the summary, links, and focus in `src/config/site.json`.
4. Add a certification in `src/config/profile-identity.ts` only when it has been earned. Leave `year` null when the résumé does not give one.
5. Add a personal project as `src/content/projects/<slug>.md`. Set `demo` only when the URL opens. Do not link a private repository.
6. For Constantime, re-read the repository README and `docs/ARCHITECTURE.md`, then the public site. Move a feature between the available and planned sections only when the documentation does. Replace screenshots in `public/images/constantime/` with new captures of public pages. Do not capture a signed-in account.
7. Run `npm run content`, then the test and production build.

Do not add a phone number, street address, compensation, or GPA.

Edit `src/config/profile.ts` for competencies, interests, employment, education, certifications, and objectives.

Employment and education use `TimelineItem`. List the current role first. `achievements` is optional.

```typescript
{
  start: '2022',
  end: null, // null means current
  title: 'Software Engineer',
  organization: 'Example',
  summary: 'What the work actually involved.',
  achievements: ['A result you can actually claim.'],
}
```

Leave an array empty rather than inventing an entry. About, the résumé, and the home page omit an empty section.

Navigation labels and route descriptions live in `src/config/navigation.json`. Changing a label there updates the header, the command palette, and the sitemap. Adding a new top-level page still requires a route in `src/app/app.routes.ts`.

`src/config/indexing.json` lists content collections that have a real detail route. Projects are listed. Articles, notes, and experiments are not, until those routes exist.

## Articles

Create `src/content/articles/<slug>.md`.

```markdown
---
title: Binary search
description: Midpoint calculation, boundary conditions, and time complexity.
category: Algorithms
tags:
  - search
published: 2026-11-27
updated: 2026-11-27
---

The essay goes here.
```

`category` must be one of: Software Engineering, C# and .NET, Angular and TypeScript, Python, Algorithms, Mathematics, System Design, Cloud Engineering, Engineering Notes.

`published` and `updated` are `YYYY-MM-DD`. `updated` cannot be earlier than `published`. The article page lists metadata. Math, diagrams, and highlighted code are not rendered yet. The file is still validated, and its body is stored in `src/content/article-bodies.generated.ts` for the publishing phase. It is not a separate URL in the sitemap.

## Notes

Create `src/content/notes/<slug>.md`.

```markdown
---
title: Midpoint without overflow
description: How to compute a midpoint when the indexes are large.
topic: Algorithms
tags:
  - binary-search
---
```

`topic` is a short free-text label, not the article category list. The note index lists these records. A note does not have its own route yet, and it is not added to the sitemap.

## Projects

Create `src/content/projects/<slug>.md`.

Copy `src/content/templates/project.md` to `src/content/projects/<slug>.md` and replace every field you can verify. Delete sections you cannot support.

```markdown
---
title: Constantime
description: One sentence a reader can verify.
status: idea
category: Application
stack:
  - C#
  - ASP.NET Core
featured: false
---

## Problem

What was wrong or missing.

## Architecture

How the system is divided.

## Technical decisions

What was chosen, and why.

## Trade-offs

What that choice costs.
```

`status` is `idea`, `in-progress`, `live`, `completed`, or `archived`. `category`, when present, is `Application`, `Library`, `Service`, `Tooling`, `Educational Software`, or `Research`. `repository` and `demo`, when present, must be `http` or `https` URLs. Leave `repository` out for a private repository. Leave `demo` out until the URL opens. Set `featured` to `true` only for the home-page showcase. The résumé lists every published project.

`cover` is an optional site path such as `/images/constantime/landing.webp`. `coverAlt` is required with it and must describe the actual screen. Screenshots live in `public/images/<slug>/`.

The directory filters by the title and description, the stack, the category, and the status. The page is prerendered at `/projects/<slug>`. The body is rendered as headings, lists, links, code, and images. The page title is the `h1`; start the body at `##`. A screenshot is an image with a description:

```markdown
![Short description of the screen](/images/constantime/screen.png)
```

Put the file in `public/images/<slug>/`. Do not invent metrics or architecture. Constantime is `src/content/projects/constantime.md`. It is featured, live, and linked to `https://constantime.net/`. It does not link to the private repository.

`fixtures/content/` is a local prerender check. It is loaded only when `INCLUDE_FIXTURES=1`. Do not publish those records.

## Experiments

Create `src/content/experiments/<slug>.md`.

```markdown
---
title: Token bucket
description: A browser simulation of a token bucket rate limiter.
category: Backend Engineering
status: planned
simulation: true
related:
  - lru-cache
---
```

`category` must be one of: Data Structures and Algorithms, Computer Science, Mathematics, Distributed Systems, Backend Engineering, Concurrency, Networking, Databases, Security, Cloud Computing, Artificial Intelligence.

`status` is `planned`, `in-progress`, or `complete`. `simulation: false` fails the build. These pages are simulations even when the subject is a distributed system.

The interactive implementations are not built yet. A Markdown file registers the experiment, and the lab index lists it as a simulation. It does not have its own route yet, and it is not added to the sitemap. Home shows an experiment only when its status is `in-progress` or `complete`.

## What the generator writes

- `src/content/manifest.generated.ts` — metadata imported by the app. Do not edit.
- `src/content/article-bodies.generated.ts`, `note-bodies.generated.ts`, `project-bodies.generated.ts`, and `experiment-bodies.generated.ts` — Markdown bodies. Do not edit.
- `public/sitemap.xml` — every navigation path, plus project paths that are actually prerendered.

Duplicate slugs in one collection fail with both file paths. Unknown frontmatter keys fail. That is intentional.
