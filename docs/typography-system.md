# Animated typography system

Code: `src/components/type/` · Styles: `src/app/typography.css` · QA: `scripts/type-qa.mts`

## Fonts

| Role | Family | Variable | Used for |
| --- | --- | --- | --- |
| Display | Space Grotesk | `--font-display` | h1–h4, display figures, brand |
| Reading | Inter | `--font-body` | body copy, UI, nav |
| Technical | JetBrains Mono | `--font-mono` | IQ scores, counters, prices, indicators (`font-mono`, `.tm-num`) |

All three load through `next/font/google` with `display: swap` and metric-matched fallbacks, so swapping fonts causes no layout shift. Headings use `text-wrap: balance` and copy uses `text-wrap: pretty`. Figures use tabular numerals.

## Components

All of these except two are server components with no JavaScript per instance. Splitting happens at render time and the motion is pure CSS. The exceptions are `AnimatedCounter` and the single `<TextMotion/>` controller in the root layout.

| Component | What it does | Use for |
| --- | --- | --- |
| `SplitTextReveal` | Core splitter (`by="chars" \| "words"`), `effect`, `trigger`, `delay`, `stagger`, `accent`, `tilt` | Anything custom |
| `CharacterReveal` | Letter-by-letter (default `depth`) | Hero headline, brand name, short lines |
| `WordReveal` | Word-by-word (default `mask`) | Section and article headings |
| `AnimatedHeading` | Semantic heading (default h2) that picks chars or words to suit the effect | Section headings |
| `AnimatedText` | Whole-block blur, rise or fade. Never split. | Paragraphs, intros |
| `ScrollTextReveal` | Words brighten as the paragraph scrolls (CSS `animation-timeline: view()`) | One-off statements |
| `AnimatedCounter` | Counts up when scrolled into view, mono tabular digits | Stats, IQ scores, prices |
| `AnimatedButtonText` | Label rolls up on hover (copy is CSS generated content, not DOM) | Every `Button`, CTA band buttons |

**Effects:** `rise`, `mask`, `blur`, `depth` (3D rotateX from behind), `wave`, `flip` (3D rotateY), `fade`.

**Triggers:**
- `load` plays on first paint and is paused while the homepage intro covers the page.
- `view` plays when scrolled to.
- `manual` plays when an ancestor gets `.is-in` (used by the intro).

## Where each style is used

- **Homepage hero:** the h1 reveals letter by letter out of 3D depth, then the accent words arrive in moving gradient ink. After that come the cursor-responsive tilt, the blurred-in supporting copy, the staggered CTAs, and the mono fact line.
- **Homepage sections:** each h2 has its own effect, rotating through mask, depth, blur, flip, wave and rise. The glance tiles, prices and the composite IQ ring count up; the IQ counts from 100.
- **Every page title (`PageHero`):** the effect is chosen by a stable hash of the title from depth, mask, wave and blur, so neighbouring pages differ. Calm pages use a gentle word blur with no tilt.
- **Article headings:** rotate mask, blur and rise by section index. Calm categories use plain headings.
- **CTA band:** 3D word flip.
- **Nav:** gradient underline that draws in. Footer links: underline sweep. Eyebrows: a short rule that draws in.
- **Everything else, on all pages:** `<TextMotion/>` tags below-the-fold h2, h3, p, li, blockquote and figcaption elements in `<main>` and the footer:
  - headings sharpen and tip forward
  - copy fades up with a short sibling stagger
  - quotes blur in

  Text that is already on screen is never touched.
- **Intro:** the kicker fades in letter by letter. At the reveal moment, synchronized with the puzzle lock at 5.6s, "MyIQChecker" assembles letter by letter in depth and the headline rises word by word from a mask. The homepage hero entrance is paused underneath and plays as the intro hands over.

## Intensity by category

`data-motion="calm"` is set on:
- article bodies in help, legal, learn, guides, cognitive-skills, results and platform
- the legal policy pages

There, auto reveals become a quick fade with no stagger, and headings rise only slightly. Pass `motion="calm"` to `Container` to opt in elsewhere.

## Guarantees

- **No invisible text:** hidden states only exist under `html.tm-on`, which `<TextMotion/>` adds after hydration. Without JavaScript, everything is visible.
- **Reduced motion:** `tm-on` is never added, the global `animation: none` applies, tilt and counters are off, and all text shows at once.
- **No flicker:** elements in view at hydration are marked `seen` and do not replay. Load animations start from their first keyframe on first paint.
- **No layout shift:** only opacity, transform and filter animate. Counters reserve their final width.
- **SEO and screen readers:** word splits keep the real words with real spaces. Character splits expose the text once through an sr-only span and hide the visual letters from screen readers. Counters render the final value in server HTML.
- **No new libraries.**
