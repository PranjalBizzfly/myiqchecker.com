# Testing Report (2026-11-26)

## Automated checks run, all passing
| Check | Command | Result |
|---|---|---|
| Content QA | `npm run validate` | 273 content + 15 hand-built + 12 hubs = **300 routes**. No duplicate paths, titles, meta titles or meta descriptions. No unknown related links. Average 432 words per content page. |
| TypeScript | `npm run typecheck` | 0 errors |
| ESLint (next core-web-vitals + TS) | `npx eslint .` | 0 errors |
| Production build | `npm run build` | Succeeds; 305 static outputs (300 pages + sitemap, robots, 404, icon) |
| Live crawl of the production server | `npm start`, then `BASE=… npm run crawl` | All 300 sitemap URLs return 200. Exactly one H1 per page. Title, description and canonical present on every page. No `noindex`. No duplicate titles or descriptions. All 313 internal links and assets return 200. Every `<img>` has alt text. Unknown slug and unknown section return **404**. |
| robots.txt / sitemap.xml | curl | Correct domain (fixes the live site's localhost:3100 entries) |

Problems found and fixed during QA: thin pages (average was ~300 words before an expansion pass), 4 duplicate titles and 3 duplicate meta titles, lint errors (raw `<a>` for internal links, setState in an effect), a prerender error from `new Date()` in the footer, and unknown URLs returning 200 (fixed by disabling Cache Components and using `dynamicParams = false`).

## Known content-length exceptions (warnings, not errors)
30 pages are between 270 and 400 words. They are mainly help answers and legal summaries, which use a deliberately lower floor of 250, plus 7 platform feature pages at 350–398 words. They weren't padded, because no further verified facts exist for them.

## Not performed
- **Real-browser testing** (visual check at 320–1920 px, cross-browser, console errors, Lighthouse or Core Web Vitals, screen reader). No browser automation was available in this environment. The layouts are mobile-first with a 16px gutter, the wide table scrolls inside its container, and `overflow-x: hidden` is set on body, but none of this has been visually verified.
- Manual click-through of the mobile menu, dropdowns, demo questions and contact form in a browser. The logic is implemented and type-checked, not interactively tested.
- A human editorial review of all 273 content pages. They were written by AI writers against the fact sheet and checked by the validator's pattern rules, but a person should still review them for accuracy and tone before launch, especially the 60 Learn pages.

## 3D transformation QA (2026-11-27)
| Check | Result |
|---|---|
| `npm run validate` | 300 routes; no duplicate titles or meta; no broken related links (content unchanged) |
| Typecheck / ESLint (including React Compiler rules) | 0 errors |
| `npm run build` | Succeeds; 305 static outputs |
| Crawl of a fresh production server (port 3123) | All 300 URLs return 200; one H1, title, description and canonical on each; 315 internal links and assets OK; unknown URLs return 404 |
| Initial JavaScript (`node scripts/js-weight.mts`) | Home 591 KB, content pages 577 KB uncompressed; three.js lazy-loaded and in no initial chunk |

Not verified in that phase: how the 3D scene looks in a real browser, console and hydration errors at runtime, and visual checks at different widths. These were then covered by the browser QA below.

## Phase 2: real-browser QA (2026-11-27)
Tool: Playwright with headless Chromium (software WebGL via SwiftShader), installed inside the project (`.pw-browsers/`). Script: `scripts/browser-qa.mts`.

| Check | Result |
|---|---|
| **All 300 routes in a browser** (`browser-qa.mts all`): 390px and 1440px for each route, alternating dark and light themes; 600 page loads | **0 problems**: no console errors, no page errors, no hydration warnings, no failed same-origin requests, no horizontal overflow, exactly one H1. Load to network-idle: median 718ms, p95 952ms, max 1232ms (local server). |
| **Homepage 3D** | The canvas renders (589×620 at 1440px). Its pixels change after a mouse move (**pointer rotation works**) and after scrolling (**scroll animation works**). No errors. Screenshots confirm the glass tiles, glossy shapes and the answer torus appearing on scroll, with the ghost hidden once solved. |
| **Representative pages visually reviewed** (screenshots in `.qa/`): home at 1440, 820 and 390 in dark, home at 1440 in light; learn, cognitive skills, organizations, results, pricing, help, free sample test and how it works at 1440 and 390 | Topic illustrations render and match the content (normal curve on percentiles, mirror fold on symmetry, pool flow on credits). Mobile layouts stack correctly with no overflow. The light theme renders correctly. |
| Final build after fixes: HTTP crawl, JS weight | 300/300 OK, 319 links and assets OK, unknown URLs 404; three.js in no initial chunk (home 601 KB, others 578–584 KB uncompressed) |
| Typecheck / ESLint / build | 0 errors / 0 errors / 305 outputs |

**Issues found in the browser and fixed:**
- The organization-flow diagram stretched to 1200px, with oversized labels: width capped.
- The network backdrop ran through hero headlines: masked away from the text side.
- The hero glass tiles looked milky: tinted darker.
- The light-theme header looked muddy over navy panels: made more opaque.
- The QA screenshots themselves were misleading: full-page capture made sections still fading in look blank, so the script now takes per-viewport frames after scrolling. A separate test confirmed that all 41 homepage reveals trigger during normal scrolling.
- The footer wordmark was removed at the owner's request.

**Not covered or still open:**
- Real GPUs and real phones (frame rate, thermal load). The headless run uses software WebGL. Screenshot capture with many animated glass layers was slow there, so low-end devices should be profiled.
- Browsers other than Chromium (Safari and Firefox), touch interaction on real devices, and a screen-reader pass.
- Lighthouse and Core Web Vitals numbers weren't collected.
