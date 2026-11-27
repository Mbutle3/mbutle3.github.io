# Design system

The site is a personal engineering portfolio with a quieter reading style for articles, notes, and the résumé. Dark is the default. Light is a separate palette, stored as a preference.

Tokens live in `src/styles.css`. Components use the Tailwind utilities that point at those variables.

## Color

| Token | Utility | Dark | Light | Use |
| --- | --- | --- | --- | --- |
| `--canvas` | `bg-canvas` | `#090D16` | `#F4F7FB` | Page background |
| `--surface` | `bg-surface` | `#111827` | `#FFFFFF` | Panels |
| `--elevated` | `bg-elevated` | `#1E293B` | `#E8EEF6` | Nested surfaces, badges, covers |
| `--muted` | `bg-muted` | `#1E293B` | `#E8EEF6` | Selected command-palette row |
| `--line` | `border-line` | `#253247` | `#D5DEEA` | Borders |
| `--ink` | `text-ink` | `#F8FAFC` | `#0F172A` | Primary text |
| `--ink-soft` | `text-ink-soft` | `#94A3B8` | `#475569` | Secondary text and labels |
| `--ink-faint` | `text-ink-faint` | `#94A3B8` | `#475569` | Same as secondary, so labels on panels still clear WCAG AA |
| `--accent` | `text-accent` | `#60A5FA` | `#1D4ED8` | Eyebrows, links, and highlights |
| `--accent-fill` | `bg-accent-fill` | `#2563EB` | `#1D4ED8` | Primary buttons |
| `--ok` | — | `#34D399` | `#047857` | Status dot, always paired with text |

`#60A5FA` is not used as text on the light theme. It fails contrast on white. The light theme uses `#1D4ED8` for both the accent and the primary button. White button text on `#2563EB` and on `#1D4ED8` clears WCAG AA. Secondary text clears AA on the canvas, on panels, and on the elevated surface.

Purple and teal appear only as a 3px category bar on engineering-interest cards. They are not body text.

## Type

- Space Grotesk 500 and 600 for display headings (`font-display`).
- Inter 400 and 500 for body and interface text.
- JetBrains Mono 400 for code and short technical values.
- Latin subsets only, self-hosted from Fontsource.
- The home name is `text-5xl` and `text-6xl` from the small breakpoint. Interior titles are `text-4xl` and `text-5xl`.
- Reading measure stays near `max-w-2xl`. The shell is `max-w-6xl`.

## Space and shape

Panels use a 14px radius, a 1px border, and a soft shadow (`.panel`). Buttons and fields use a 12px radius. Do not wrap every paragraph in a panel. The résumé does not use panels.

`.hero-wash` is a static grid and a faint accent wash on the home snapshot. It does not animate.

## Motion

Color, border, and background changes use `--ease` (160ms). `prefers-reduced-motion: reduce` shortens animations and transitions. Do not add looping or entrance animation.

## Components

- `.btn` and `.btn-primary` / `.btn-secondary` — actions.
- `.content-link` — underlined prose links.
- `.card-link` and `.quiet-link` — links that are not underlined.
- `.badge` — technology and topic chips. Not a skill score.
- `.nav-link` and `.nav-link.is-active` — primary navigation. The full link row starts at the `lg` breakpoint so a tablet uses the menu.
- `.icon-button` — search, theme, GitHub, and the mobile menu. Pair it with a Tailwind display utility. The class itself does not set `display`, so `hidden` and `lg:hidden` still work.
- `.skip-link` — hidden until focused.
- `app-section-page` — eyebrow, `h1`, and summary for interior pages.
- `app-empty-state` — a panel when a collection has no records.
- `app-tech-mark` — one technology icon from the vendored set.
- `app-project-cover` — an original abstract cover. It is not a product screenshot.

`.markdown` styles case-study headings, lists, code, and images. Article pages may stay quieter than the home page. Print styles hide `.no-print` and force a light page. Résumé links append their URL in print.
