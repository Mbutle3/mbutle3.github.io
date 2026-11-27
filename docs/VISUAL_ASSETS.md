# Visual assets

Original marks only. Do not add a photograph, an employer logo, or a university logo unless the file is one you have the right to publish. Do not draw a product screenshot that does not exist.

## Marks

| File | Use |
| --- | --- |
| Header monogram | The letters MB, set in IBM Plex Mono and `--accent`. It is decorative; the name link carries the accessible name. |
| `public/favicon.svg` | The same monogram on the obsidian canvas. |
| `public/og.svg` | Share image: name, role, and a small node diagram. Some networks ignore SVG. Replace it with a PNG of the same composition if a platform requires one, and point `headshot` or this file at it. |
| `app-system-mark` | Hero diagram of connected components. `aria-hidden` because it states no fact. |
| `app-project-cover` | Abstract cover used when a project has no screenshot. Educational software uses nodes. Other categories use a grid. |

## Icons

Navigation, search, and theme icons come from `@lucide/angular`, already in the shell. Do not add a second icon package for a handful of marks.

Technology names stay text. Official brand logos are omitted so the site does not look sponsored.

## Project images

Put screenshots in `public/images/<slug>/` and reference them from the Markdown body:

```markdown
![Short description of the screen](/images/constantime/practice.png)
```

Name files with the project slug and the view, in lowercase words separated by hyphens. Prefer WebP or SVG. Every image needs a description of what is shown. Do not use a cover component as if it were a product photo.

## Diagrams

Diagrams that claim a real architecture belong in the case-study Markdown after the system exists. The hero and cover drawings are compositions, not measurements, and they are not labeled as production topology.

## Motion

Interface color changes use `--ease` (160ms). `prefers-reduced-motion: reduce` shortens them. Do not add scroll-triggered animation or looping decoration.

## Contrast

`--accent` is `#9eb6ff` on `#0e0e10` in dark and `#2f4f93` on `#f6f6f4` in light. It is used for the monogram, the active underline, focus borders, and diagram nodes. Status text stays `--ink` or `--ink-soft`. The emerald `--ok` dot is paired with a text status, so color is not the only indicator.
