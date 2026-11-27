# Design System

Colours come from the **live myiqchecker.com stylesheet** (fetched 2026-11-27): a neutral grey scale (`--n-1…12`) plus an indigo scale centred on **indigo-500 #5E6AD2**. Dark values are the live site's `.dark` theme. Light values are the live site's light theme. Tokens live in `src/app/globals.css`, and components use only tokens.

## Themes
- **Light** is the default. **Dark** applies when the visitor picks it with the header toggle (stored in `localStorage`), or when their system prefers dark and they haven't chosen.
- A tiny script in `<head>` applies the stored choice before first paint, so there's no flash. Browser UI colour follows the theme.

| Token | Light | Dark | Live source |
|---|---|---|---|
| bg | #FAFAFC | #08090A | --brand-bg (n-1) |
| surface | #FFFFFF | #16171A | --brand-surface |
| surface-2 | #F5F5F8 | #1C1D21 | --brand-surface-2 |
| ink | #1C1D24 | #F5F6F8 | --brand-ink (n-12) |
| ink-2 | #3A3B45 | #C9CBD2 | n-11 |
| muted | #6B6E7C | #9396A0 | n-9 (light) / --brand-muted n-10 (dark) |
| line | #E4E4E9 | #232429 | --brand-border |
| brand (fills) | #5E6AD2 | #5E6AD2 | indigo-500 |
| brand-ink (hover) | #4F58B8 | #6F77C9 | --brand-primary-hover / indigo-400 |
| brand-fg (text, icons, charts) | #4F58B8 | #8E96D8 | indigo-600 / indigo-300 |
| brand-soft | #EEF0FB | #1B1D27 | indigo-50 / primary-soft on dark bg |
| panel (banner, footer, CTA band, feature panels) | #161A40 | #15161B | indigo-950 / between n-2 and n-3 |
| panel-accent (icons and links on panels) | #B8BDE9 | #B8BDE9 | indigo-200 |
| ok / bad | #16A34A / #DC2626 | #4ADE80 / #F87171 | --brand-success / --brand-danger |

### Where this departs from the live site, and why
- **Dark button fill:** the live dark theme puts white text on indigo-400 #6F77C9, which is only **4.07:1**, below WCAG AA. Fills stay on indigo-500 #5E6AD2 (4.70:1). Links use indigo-300 #8E96D8 (7.1:1), so the lighter indigo still carries brand colour in dark mode.
- **Light brand text:** indigo-500 as text on the light background is 4.51:1, right at the limit, so text uses indigo-600 #4F58B8 (5.9:1).
- **Dark panel:** the live #0F1011 is almost identical to the #08090A page background, so panels use #15161B to stay visible.
- The earlier amber accent was removed. The live brand is single-hue indigo, so buttons on panels are white with navy text.

## Measured contrast (WCAG 2.1)
| Pair | Light | Dark |
|---|---|---|
| Body text on background | 17+:1 | 18.4:1 |
| Muted text on surface | 5.1:1 | 6.1:1 |
| Brand text on background | 5.9:1 | 7.1:1 |
| White on brand button | 4.7:1 | 4.7:1 |
| Panel accent on panel | 9.2:1 | 8+:1 |

## Typography, shape and motion
- Space Grotesk for h1–h3 (−0.02em tracking), Inter for body text.
- Rounded-2xl cards, rounded-3xl panels, pill buttons, 16px mobile gutter, `max-w-7xl` container.
- Motion is limited to hover lifts, colour transitions and the theme cross-fade. It's disabled under `prefers-reduced-motion`.
- Logo square: #5E6AD2, the live brand primary.
