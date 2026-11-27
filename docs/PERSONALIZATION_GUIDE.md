# Personalization guide

Professional facts live in configuration. The pages read that configuration. Change the data, then run `npm start` or `npm run build`. Do not add employment dates, metrics, internal systems, or project results that you cannot verify.

## Identity and links

Edit `src/config/site.json`.

| Field | What it changes |
| --- | --- |
| `name` | Display name. The site uses Michael Butler. |
| `fullName` | Formal name in the résumé line, the author meta tag, and structured data. |
| `role` | Job title used in structured data and the résumé. |
| `headline` | The one supporting line under the name on the home page. |
| `lead` | The short home introduction. One paragraph. |
| `focus` | Professional focus line in the home snapshot. |
| `tagline`, `secondaryTagline` | Pull quote on the about page. They are not stacked under the home headline. |
| `introduction` | Résumé summary. |
| `description` | Default meta description. |
| `location` | City, state, and country. No street address. |
| `github`, `linkedin`, `email` | Contact links. Leave `linkedin` or `email` as `null` to hide that row. The published email is the address on the résumé PDF. |
| `resumePdf` | Original PDF URL. This site points at `https://mbutle3.github.io/Resume/Resume.pdf` and does not store a second copy. |
| `resumeSite` | The separate résumé website, `https://mbutle3.github.io/Resume/`. Leave the `/Resume/` project in place. |
| `headshot` | `null`, or `{ "src": "images/headshot.jpg", "alt": "Michael Butler", "width": 800, "height": 800 }`. Put the image in `public/images/`. The about page shows it, and it becomes the share image. |

`src/config/site.config.ts` re-exports this file. Do not copy the same strings into components.

## Experience, education, and certifications

Edit `src/config/profile.ts`. The employer, school, and earned certifications used in structured data also live in `src/config/profile-identity.ts`, and the profile records reference that file so the name is not copied into the page shell.

- `employment` is the career timeline, newest first. `current: true` with a start date displays `Start–Present`. An end date with no start displays the end date, which is how the May 2024 graduation is recorded. `achievements` are résumé bullets only.
- `experienceNote` says where the timeline came from. It is not a place for extra metrics.
- `education` uses the same timeline shape. `location` is the campus city. Do not add a GPA.
- `certifications` supports `year`, `url`, and `expires`. Leave any of them `null` to hide that part. Do not list a certification you have not earned.
- `objectives` is the professional-development list.
- `biography` is the about page, one paragraph per string.
- `principles` is the engineering philosophy on the about page.
- `exploration` is the Current exploration section and the home interest cards. Those topics are study, not job titles.
- `competencies` are grouped skills. `note` is the honest context for a group, taken from the first item in that group: professional work, exposure, or study. Do not add percentages.

## Projects

Copy `src/content/templates/project.md` to `src/content/projects/<slug>.md`.

Constantime is `src/content/projects/constantime.md`. It is featured and marked live. `demo` is `https://constantime.net/`. Do not add `repository` while that source is private. Set `featured` to `false` to remove it from the home showcase. The résumé still lists every published project.

Replace `public/images/constantime/` when the public pages change. Authenticated product screens are not part of this repository until you supply them. CLOO and Taskology are separate project files. Taskology has no `demo` until `https://taskology.tools/` opens.

To refresh after a résumé or product change, edit these files and run `npm run content`. That command does not download external sites.

Technology lists and status belong in the frontmatter of that file.

## Navigation and branding

- Labels and page descriptions: `src/config/navigation.json`.
- Which collections have their own pages: `src/config/indexing.json`.
- The MB mark is the text monogram in the header and `public/favicon.svg`.
- The accent color is `--accent` in `src/styles.css`. It is only for the monogram.

## What stays unpublished

Phone number, street address, compensation, GPA, unverified dates, proprietary employer systems, and unfinished project metrics. Structured data is built from the same configuration and omits null email and image fields.
