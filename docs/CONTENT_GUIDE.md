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

Edit `src/config/site.config.ts` for the name, role, philosophy, introduction, GitHub, LinkedIn, email, and résumé PDF.

- `linkedin` and `email` are `null` until you set them. The contact page omits a row that is still null.
- `resumePdf` is a site path such as `documents/resume.pdf`. Put the file in `public/documents/` and set the field. Until then, the résumé page has no download link.

Edit `src/config/profile.ts` for competencies, interests, employment, education, certifications, and objectives.

Employment and education use `TimelineItem`:

```typescript
{
  start: '2022',
  end: null, // null means current
  title: 'Software Engineer',
  organization: 'Example',
  summary: 'What the work actually involved.',
}
```

Leave an array empty rather than inventing an entry. The about and résumé pages already say "Not published" for empty history.

Navigation labels and route descriptions live in `src/config/navigation.ts`. Changing a label there updates the header, the command palette, and the sitemap. Adding a new top-level page still requires a route in `src/app/app.routes.ts`.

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

`published` and `updated` are `YYYY-MM-DD`. `updated` cannot be earlier than `published`. The rendering pipeline (math, diagrams, highlighted code) is not built yet. The file is still validated and will appear in the manifest.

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

`topic` is a short free-text label, not the article category list.

## Projects

Create `src/content/projects/<slug>.md`.

```markdown
---
title: Constantime
description: One sentence a reader can verify.
status: idea
stack:
  - C#
  - ASP.NET Core
featured: false
---
```

`status` is `idea`, `in-progress`, `completed`, or `archived`. `repository` and `demo`, when present, must be `http` or `https` URLs. Leave them out until the URLs are real. Constantime can be added this way; do not invent metrics or architecture to fill the page.

The project directory UI does not list these records yet. The manifest will contain them, and the directory is the next phase.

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

The interactive implementations are not built yet. A Markdown file only registers the experiment.

## What the generator writes

- `src/content/manifest.generated.ts` — metadata imported by the app. Do not edit.
- `public/sitemap.xml` — every navigation path, plus content paths once files exist.

Duplicate slugs in one collection fail with both file paths. Unknown frontmatter keys fail. That is intentional.
