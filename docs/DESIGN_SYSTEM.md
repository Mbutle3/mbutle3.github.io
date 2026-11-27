# Design system

The interface is a document, not a marketing page. Type, rules, and a small set of neutrals do the work. Dark is the default. Light is a stored preference.

Tokens live in `src/styles.css`. Components use the Tailwind utilities that point at those variables, so a theme change does not require per-component overrides.

## Color

| Token | Utility | Dark | Light | Use |
| --- | --- | --- | --- | --- |
| `--canvas` | `bg-canvas` | `#0e0e10` | `#f6f6f4` | Page background |
| `--surface` | `bg-surface` | `#161618` | `#ffffff` | Raised panels, when a panel is actually needed |
| `--muted` | `bg-muted` | `#1e1e22` | `#eeeee9` | Selected command-palette row |
| `--line` | `border-line` | `#2c2c31` | `#e2e2dc` | Hairline borders and dividers |
| `--ink` | `text-ink` | `#f2f2f3` | `#1a1a1c` | Primary text |
| `--ink-soft` | `text-ink-soft` | `#b4b4bc` | `#3f3f46` | Secondary text |
| `--ink-faint` | `text-ink-faint` | `#8d8d96` | `#52525b` | Labels and indexes |
| `--focus` | — | `#f2f2f3` | `#1a1a1c` | `:focus-visible` outline |
| `--accent` | `text-accent` | `#9eb6ff` | `#2f4f93` | Monogram, active underline, diagram nodes |
| `--ok` | — | `#6fbfa3` | `#1f7a5c` | Status dot, always paired with text |

`--ink-faint` on `--canvas` is the lowest-contrast text pair. Measured contrast is 5.9:1 in dark and 7.1:1 in light, which clears WCAG 2.2 AA for normal text. Faint text on the muted row is lower (5.1:1 dark, 6.6:1 light) and still clears AA; recheck it if either color changes.

The accent is a muted blue, not a fill color. Light and dark palettes are chosen separately. The light page is warm paper (`#f6f6f4`) with a deeper blue mark. The dark page is obsidian with a lighter blue mark. Emerald is only the status dot.

## Type

- IBM Plex Sans for the interface and prose.
- IBM Plex Mono for indexes, eyebrows, and technical labels.
- Weights in use: sans 400, 500, 600; mono 400 and 500.
- Page titles are `text-3xl` or `text-4xl`, medium, tight tracking. The home name is `text-4xl` and `text-5xl` from the `md` breakpoint.
- Reading measure stays near `max-w-2xl`. The shell is `max-w-6xl`, centered, with `px-6`.

## Space and shape

Use Tailwind's spacing scale. Section breaks are `mt-10` or a border. Controls and covers use a 2px radius (`--radius`). Do not introduce `rounded-xl` panels.

`.tech-grid` is a static dot grid for the hero diagram, project covers, and the empty laboratory. It does not animate.

## Motion

Color and border changes use `--ease` (160ms). Theme changes transition the page background. `prefers-reduced-motion: reduce` shortens animations and transitions in `styles.css`. Do not add looping or entrance animation.

## Components

- `.content-link` — underlined text link.
- `.nav-link` and `.nav-link.is-active` — primary navigation.
- `.icon-button` — 40px target for search, theme, and the mobile menu.
- `.skip-link` — visually hidden until focused.
- `app-section-page` — eyebrow, `h1`, and summary for interior pages.
- `app-empty-state` — a bordered note when a collection has no records.

`.link-button` resets a button so it can sit beside `.content-link`. `.markdown` styles the case-study headings, lists, code, and images. Those rules live in `styles.css` rather than in generated class names.

Print styles hide `.no-print` (header, footer, palette, skip link, breadcrumbs) and force a light page. Résumé entries avoid breaking across pages. External and mailto links on the résumé append their URL.
