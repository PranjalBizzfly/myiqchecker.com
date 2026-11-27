# 3D Design Architecture

Concept: **"Explore the science of your intelligence."** The identity is a midnight-navy world built around the **matrix-reasoning item**, the picture-based puzzle format MyIQChecker actually tests. At the owner's request there is no brain imagery. Every visual is tied to IQ testing, reasoning or a verified product feature.

## Layers
| Layer | Where | Tech |
|---|---|---|
| WebGL | Homepage hero only | three.js + React Three Fiber, lazy-loaded |
| CSS 3D | Skill models, topic illustrations, process flow, tilt cards, carousel, pricing | CSS transforms and keyframes |
| SVG | Neural backdrops, charts, workflow diagrams, illustrations | Server-rendered; small client components where interactive |
| Midnight panels | Every hero, footer, banner, CTA band, feature bands | `.midnight.on-panel` token re-scope |
| Themes | Dark (midnight) by default, light from the toggle | Tokens from the live myiqchecker.com palette (design-system.md) |

## Homepage, section by section
| # | Section | Treatment | Component |
|---|---|---|---|
| 1 | Hero | **3D matrix puzzle v2**: lighting generated in code (RoomEnvironment → PMREM, no HDR download); physically based glass tiles (transmission on desktop, tinted glass on mobile); rounded-cube, octahedron and torus shapes with clearcoat; tiles flip in from depth along the diagonal; shapes spin faster and glow on hover; the camera orbits on scroll and keeps the grid framed; the row and column rule lines light up; the answer pops in with an overshoot, a shockwave ring and a tile-edge flash; **click the "?" tile to solve**; the ghost box hides once solved | `three/matrix-scene.tsx`, `three/matrix-hero-visual.tsx` |
| 2 | Cognitive skills | Four **distinct** CSS-3D models: rotating 3×3×3 dot lattice with a missing point (pattern), nested counter-rotating wire cubes (abstract), a half folding across a mirror axis (symmetry), a receding tile rail where the next tile flips in (sequence). Hovering speeds each one up. | `home/skill-3d.tsx` |
| 3 | Practice questions | Midnight environment with drifting 3D geometric floaters and floating puzzle cards; segmented progress indicator; question slide-in transition; answer pop animation; option lift on hover. Question logic is unchanged. | `sample-questions.tsx`, `fx/visuals-3d.tsx` |
| 4 | How it works | Five floating step orbs (bobbing), an animated gradient connector that draws itself, a distinct mini illustration per step, cards in 3D perspective that come forward on hover | `home/process-flow.tsx` |
| 5 | Sample report | Animated score ring; **interactive percentile curve** (hover or drag to read any IQ's percentile on the mean-100, SD-15 scale, computed from the normal CDF); sub-skill bars that grow on reveal. Values come from the live site's illustrative mock, labelled as such. | `home/report-viz.tsx`, `home/report-showcase.tsx` |
| 6 | Organizations | **Interactive workflow**: pool → invites → candidates → branded reports → webhooks, with animated packets and the 8-day return loop; click, hover or focus a node to read about it | `home/org-flow.tsx` |
| 7 | Trust | Published-formula card; encryption orbit visual labelled with the stated AES-256 / TLS 1.3; data-region markers. No certifications implied. | `home/trust-visuals.tsx` |
| 8 | Testimonials | Perspective scroll-snap carousel (cards tilt with their distance from centre), prev/next, dots, arrow keys. The 8 published quotes, verbatim. | `home/testimonial-carousel.tsx` |
| 9 | FAQ | Smooth height animation via `::details-content` (progressive), rotating plus icon, hover tint | `ui.tsx` FaqList, `sections.css` |
| 10 | Footer | Glass CTA strip, grid texture, uppercase column labels and animated link underlines. All previous links kept. | `footer.tsx` |

## All 300 pages: topic-aware visuals
`src/components/illustrations/topics.ts` matches each page's slug to one of **22 illustration concepts**, so the hero reflects the page's actual subject, not just its category. Examples:
- percentiles, SD and score bands → normal curve
- reliability and test-retest → measurement target
- validity, g and CHC → factor tree
- history, Binet and Flynn → timeline
- the 4 tested skills → their 3D models
- spatial reasoning → rotating cubes
- working memory → memory grid
- timed tests and anxiety → timer ring
- deductive and logical → premise-to-conclusion graph
- credits, refunds and transfers → pool flow
- currency and billing → 3D coin stack
- API and webhooks → event network
- invites and no-shows → invite fan-out
- roles and audit → role hierarchy
- privacy and legal → shield
- reports and PDF → 3D page stack
- retakes and progress → comparison bars
- parents, students and educators → people
- otherwise → matrix card

The full per-page mapping is in `300-page-section-enhancement-report.md`.

Per-category treatments in the shared content template (`content-page.tsx`):
- **Learn, guides, cognitive skills, results, platform:** reading-progress bar, numbered section headings, scroll reveals.
- **In-article figure** (only where it explains something): the interactive percentile curve on statistics pages, the 3D skill model on skill pages, and the interactive workflow on organization and credit pages about pools, invites or roles.
- **Help and legal:** static (`calm`) illustration, no numbering, minimal motion, for readability.
- **Hand-built pages:** sample report (report showcase), science (interactive curve), how it works (process flow plus matrix explainer), pricing (tilt cards, featured plan, interactive plan comparison), for-organizations (interactive workflow), policies (calm shield).

## Animation system
- No GSAP or Framer Motion: CSS transitions and keyframes, one shared IntersectionObserver (`ScrollReveal`), and the R3F frame loop cover every effect.
- Standard easing is `cubic-bezier(.16,1,.3,1)`. Reveals take 0.7s; stagger 80–120ms.
- **Reduced motion:** global animations and transitions are off, reveals show immediately, tilt is off, the carousel is flat, the WebGL scene renders on demand, and SVG motion packets are hidden.
- Content isn't hidden without JavaScript (reveals only apply under `html.js`) or when printing.

## Performance
- three.js is in no page's initial JavaScript (`node scripts/js-weight.mts`). It loads only when the homepage hero mounts.
- WebGL renders only while the hero is on screen; DPR is capped at 1.75; mobile uses non-transmission glass, fewer particles and fewer segments.
- No model or texture downloads; reflections are generated procedurally once.
- All other "3D" is CSS or SVG, server-rendered.
- **Software rendering (no GPU):** with many glass (`backdrop-filter`) layers and running animations, captures in headless Chromium were slow (one frame took more than 30s until animations were paused). That points to real cost on low-end devices without GPU acceleration, and it should be profiled on a real low-end phone.

## Phase 3: more homepage sections and 3D on every inner-page section (2026-11-27)
**New homepage sections (`home/premium-3d.tsx`, `app/premium-3d.css`):**
1. *The test at a glance*: six tiles (20 questions, 20 minutes, 4 sub-skills, 10-page report, 8-day return, 6+ currencies) that flip in from 90° on reveal and turn over on hover or focus to explain.
2. *Language-independent by design*: a true CSS cube showing "Hello" in six languages, an orbit ring, and a floating picture item.
3. *How it compares*: classic test, MyIQChecker and quick quiz cards fanned out in 3D perspective (middle card forward); the fan flattens on hover.
4. *Pricing*: 3D coin stacks per option that drop in on reveal, plus tilt cards (published USD prices only).
5. *Learn about IQ*: six real articles as overlapping book-spine cards in 3D that fan out, with the hovered card lifting forward.

**Existing sections upgraded:**
- Journeys: a floating cube for individuals, an orbiting cube cluster for organizations.
- Features and organization cards: icon prisms that rotate to a numbered face on hover, plus tilt.
- Trust cards: tilt and a gradient surface.
- FAQ: a floating "?" cube.
- CTA band, on every page: a 3D mini matrix.

**Inner pages, every section:**
- *Content template (273 pages)*:
  - each section heading has a slowly turning 3D numbered cube (`HeadCube`); help and legal pages stay calm, without it;
  - key points sit on a gradient card with an animated light edge;
  - steps sit on a 3D rail;
  - the "Try it free" sidebar is a midnight panel with a mini cube matrix.
- *Hand-built pages*: `ProseSection` headings carry a 3D cube marker; `DetailGrid` cards deal in from a tilted 3D position and tilt on hover. Landing and about pages use icon prisms and tilt cards.

**Performance:** `fx/animation-gate.tsx` marks off-screen sections, and CSS pauses every animation inside them. Before the gate, the headless homepage capture timed out with many 3D layers animating at once; after it, the full capture completes.

## Cinematic first-visit intro (2026-11-27)
An independent overlay on the homepage only; homepage sections, routes, metadata and themes are unchanged.

| Component | File | Role |
|---|---|---|
| `IntroGate` | intro/intro-gate.tsx | Client-only loader (`next/dynamic`, `ssr:false`), so the server HTML and SEO are unaffected |
| `IntroExperience` | intro/intro-experience.tsx | Phases (play → reveal → exit → fade → done); once per session (`sessionStorage["myiq-intro-seen"]`); Skip button and Esc; auto-enters after about 8.2s; reduced-motion and no-WebGL paths; locks scroll; pauses the homepage hero's WebGL meanwhile (`html[data-intro="on"]`) |
| `IntroPuzzleScene` + `IntroParticles` | intro/intro-puzzle-scene.tsx | three.js/R3F scene, lazy-loaded: dust fades in (scene 1); glass tiles fly in from all directions with spin and lock into a 3×3 grid (scene 2); rows then columns light up in sequence while their shapes pulse, the "?" glows and the answer pyramid lands with a shockwave (scene 3); the matrix eases back (scene 4); on Enter the shapes burst into particles while the camera flies through the grid (scene 5). Rule: shape by column (sphere, cube, pyramid), colour by row. Mouse parallax throughout. Mobile: smaller, centred above the text, non-transmission glass, fewer particles. |
| `IntroBrandReveal`, `SkipIntroButton`, `IntroTransition` | intro/intro-experience.tsx + app/intro.css | Logo, "Discover The Power Of Your Intelligence.", supporting line, animated Enter button (shine sweep, conic glow ring, arrow nudge); Skip; flash and vignette during the fly-through |
| Pre-paint cover | theme-toggle.tsx head script + intro.css | `html.intro-pending` shows a branded midnight cover (wordmark and light rays) from the very first paint until the overlay mounts. **Failsafe:** the cover fades out by itself after 12s if the intro never loads. |

Fallbacks: without WebGL, the SVG matrix appears beside the same brand reveal. Under reduced motion, the reveal shows at once and Enter closes without the fly-through. The intro headline is a styled `<p>`, so the homepage keeps exactly one H1.

**Browser QA (`scripts/intro-qa.mts`, headless Chromium):** 23/23 checks passed on a full run:
- the overlay appears and the WebGL canvas renders;
- the brand reveal and headline are correct, and the mouse moves the scene;
- Enter leads through the fly-through to the homepage;
- the session flag is set, the cover is removed, and the page keeps one H1;
- there's no intro on other routes and no replay in the same session;
- Skip, Esc and auto-enter all work;
- mobile Enter works with no overflow;
- reduced motion works, and without WebGL the fallback appears and Enter works;
- there were zero console or hydration errors.

Later reruns hit timeouts because the machine was saturated by a parallel session's builds and servers. A focused mobile recheck after the layout fix passed: the branded cover rendered, there was no overflow and no errors, and Enter worked.

**Open:** in the software-rendered headless browser, the overlay mounted 4.7–19s after navigation, depending on machine load. The branded cover covers that wait. On real hardware it should be far shorter, but it should be measured on a mid-range phone.
