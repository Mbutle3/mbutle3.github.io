# Visual assets

Original drawings, a small set of technology marks, and photographs you have the right to publish. Do not draw a product screenshot that does not exist. Do not add an employer logo or a university logo.

## Marks

| File | Use |
| --- | --- |
| Header monogram | The letters MB in a blue tile. Decorative. The link text is Engineering Lab. |
| `public/favicon.svg` | The same monogram. |
| `public/og.svg` | Share image: name, headline, and the Engineering Lab wordmark. Some networks ignore SVG. Replace it with a PNG of the same composition if a platform requires one. |
| `app-project-cover` | Abstract cover when a project has no `cover` image. Educational software uses a schedule-and-ring drawing. Other categories use layered planes. |
| `public/images/constantime/` | Public Constantime homepage captures and `logo.svg`. Sample times in those captures belong to the marketing page, not measured usage. |
| `public/images/cloo/` | Public CLOO homepage capture. |
| `public/icons/` | Technology marks used by `app-tech-mark`. |

The home snapshot is typeset facts (role, education, focus) on a static grid. It is not a diagram of a system.

## Technology marks

The marks name tools used in professional work or study. They do not imply sponsorship, affiliation, or a proficiency score. Only the icons on the home technology row are vendored.

| Mark | Source | License noted by the source |
| --- | --- | --- |
| .NET, TypeScript, Python, Docker, Kubernetes, Terraform | [Simple Icons](https://simpleicons.org) 16.38.1 | .NET is CC0-1.0. The others had no separate license field in that release. Simple Icons itself is CC0-1.0 and asks users to check brand guidelines. |
| React, Supabase, PostgreSQL | Simple Icons 16.38.1 | CC0-1.0, with the brand fills kept so the marks stay recognizable. |
| Next.js, Angular, GitHub | Simple Icons paths, drawn with `currentColor` so they stay visible in both themes | Angular is CC BY 4.0. Next.js and GitHub had no separate license field. |
| C#, Azure | [Devicon](https://github.com/devicons/devicon) 2.16.0 | MIT. Current Simple Icons does not ship these two marks. |

Angular icon by Simple Icons, licensed under CC BY 4.0. Brand names and logos remain the property of their owners.

Do not add the Simple Icons or Devicon packages to the application bundle. Copy the SVG for a mark that the site actually shows.

## Icons

Navigation, search, and theme icons come from `@lucide/angular`. Do not add a second icon package for those controls.

## Project images

Put screenshots in `public/images/<slug>/` and reference them from the Markdown body:

```markdown
![Short description of the screen](/images/constantime/practice.png)
```

Name files with the project slug and the view, in lowercase words separated by hyphens. Prefer WebP or SVG. Every image needs a description of what is shown. The cover component is an illustration, not a photo of the product.

## Diagrams

Diagrams that claim a real architecture belong in the case-study Markdown after the system exists. Covers and the laboratory illustration are compositions, not measurements.

## Motion

Interface color changes use `--ease` (160ms). `prefers-reduced-motion: reduce` shortens them. Do not add scroll-triggered animation or a looping background.

## Headshot

Leave `headshot` null until a photograph exists. The about page renders it with `NgOptimizedImage` when the field is set.
