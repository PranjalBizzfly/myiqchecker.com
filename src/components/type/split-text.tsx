import type { CSSProperties, ElementType, ReactNode } from "react";

/**
 * Animated typography primitives (see docs/typography-system.md).
 *
 * Every component here is a plain server-renderable component: no hooks and no client JavaScript
 * per instance. Splitting happens at render time, motion is pure CSS (src/app/typography.css), and a
 * single shared observer (<TextMotion/>) flips `data-tm-in` when a "view"-triggered block scrolls in.
 *
 * Accessibility and SEO:
 * - Word splits keep the real words in the DOM (one span per word, normal spaces between), so the
 *   heading text stays readable to crawlers and screen readers with no duplication.
 * - Character splits would make some screen readers spell words out, so the visual letters are
 *   aria-hidden and the full text is provided once in an sr-only span.
 * - Hidden "before" states only apply when JS is running and motion is allowed (html.tm-on), so text
 *   is never stuck invisible without JavaScript or under prefers-reduced-motion.
 */

export type TextEffect =
  | "rise" // lift + fade
  | "mask" // slides up from behind a clipping mask
  | "blur" // blur-to-sharp with a slight lift
  | "depth" // perspective: tips forward from behind (rotateX) and comes into focus
  | "wave" // character wave with a soft overshoot
  | "flip" // rotateY card-flip per unit
  | "fade"; // opacity only (calm pages)

/** load: plays on first paint (pure CSS) · view: plays when scrolled to · manual: plays when an ancestor gets .is-in */
export type Trigger = "load" | "view" | "manual";

type Part = { text: string; accent?: boolean };

type SplitProps = {
  text: string;
  /** Optional trailing accent words rendered with animated gradient ink (e.g. "scored honestly.") */
  accent?: string;
  as?: ElementType;
  by?: "chars" | "words";
  effect?: TextEffect;
  trigger?: Trigger;
  /** Base delay in ms */
  delay?: number;
  /** Delay between units in ms */
  stagger?: number;
  className?: string;
  id?: string;
  /** Subtle cursor-responsive tilt (fine pointers only) */
  tilt?: boolean;
};


function vars(delay: number, stagger: number): CSSProperties {
  return { ["--tm-d" as string]: `${delay}ms`, ["--tm-s" as string]: `${stagger}ms` };
}

/** Deterministic effect for a string, so sibling pages get varied but stable (SSR-safe) entrances. */
export function effectFor(seed: string, pool: TextEffect[]): TextEffect {
  let h = 0;
  for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) | 0;
  return pool[Math.abs(h) % pool.length];
}

function renderUnits(parts: Part[], by: "chars" | "words"): ReactNode[] {
  const out: ReactNode[] = [];
  let i = 0;
  parts.forEach((part, pi) => {
    const words = part.text.split(/\s+/).filter(Boolean);
    words.forEach((w, wi) => {
      const key = `${pi}-${wi}`;
      const accentCls = part.accent ? " tm-accent" : "";
      // Accent words always reveal as whole words so their gradient reads as one stroke
      if (by === "words" || part.accent) {
        out.push(
          <span key={key} className={`tm-w${accentCls}`}>
            <span className="tm-u" style={{ ["--i" as string]: i++ }}>{w}</span>
          </span>,
        );
      } else {
        out.push(
          <span key={key} className={`tm-w${accentCls}`}>
            {Array.from(w).map((ch, ci) => (
              <span key={ci} className="tm-u" style={{ ["--i" as string]: i++ }}>
                {ch}
              </span>
            ))}
          </span>,
        );
      }
      // A real space between words keeps natural wrapping and copy/paste
      out.push(" ");
    });
  });
  out.pop();
  return out;
}

/** SplitTextReveal: the core splitter every other text component builds on. */
export function SplitTextReveal({
  text,
  accent,
  as: Tag = "span",
  by = "words",
  effect = "rise",
  trigger = "view",
  delay = 0,
  stagger,
  className = "",
  id,
  tilt,
}: SplitProps) {
  const parts: Part[] = [{ text }, ...(accent ? [{ text: accent, accent: true }] : [])];
  const s = stagger ?? (by === "chars" ? 22 : 70);
  const units = renderUnits(parts, by);
  const full = accent ? `${text} ${accent}` : text;

  return (
    <Tag
      id={id}
      className={`tm ${className}`}
      data-tm={effect}
      data-tm-by={by}
      data-tm-trigger={trigger}
      data-tm-tilt={tilt ? "" : undefined}
      style={vars(delay, s)}
    >
      {by === "chars" ? (
        <>
          <span className="sr-only">{full}</span>
          <span className="tm-inner" aria-hidden>
            {units}
          </span>
        </>
      ) : (
        <span className="tm-inner">{units}</span>
      )}
    </Tag>
  );
}

/** CharacterReveal: letter-by-letter. Best for short, high-importance lines (hero, brand). */
export function CharacterReveal(props: Omit<SplitProps, "by">) {
  return <SplitTextReveal effect="depth" {...props} by="chars" />;
}

/** WordReveal: word-by-word. Readable for longer headings. */
export function WordReveal(props: Omit<SplitProps, "by">) {
  return <SplitTextReveal effect="mask" {...props} by="words" />;
}

/** AnimatedHeading: picks a split mode that suits the effect, defaulting to a semantic h2. */
export function AnimatedHeading({
  as = "h2",
  effect = "mask",
  by,
  ...rest
}: Omit<SplitProps, "by"> & { by?: "chars" | "words" }) {
  const mode = by ?? (effect === "depth" || effect === "wave" || effect === "flip" ? "chars" : "words");
  return <SplitTextReveal as={as} effect={effect} by={mode} {...rest} />;
}

/**
 * AnimatedText: a block-level reveal for paragraphs and longer copy. The block fades and sharpens as
 * a whole (no splitting), so reading is never interrupted.
 */
export function AnimatedText({
  as: Tag = "p",
  children,
  effect = "rise",
  trigger = "view",
  delay = 0,
  className = "",
}: {
  as?: ElementType;
  children: ReactNode;
  effect?: "rise" | "blur" | "fade";
  trigger?: Trigger;
  delay?: number;
  className?: string;
}) {
  return (
    <Tag className={`tm-block ${className}`} data-tm-block={effect} data-tm-trigger={trigger} style={{ ["--tm-d" as string]: `${delay}ms` }}>
      {children}
    </Tag>
  );
}

/**
 * ScrollTextReveal: words brighten from muted to full ink as the paragraph scrolls through the
 * viewport (CSS scroll-driven animation). Browsers without animation-timeline simply show full ink.
 */
export function ScrollTextReveal({ text, as: Tag = "p", className = "" }: { text: string; as?: ElementType; className?: string }) {
  const words = text.split(/\s+/).filter(Boolean);
  return (
    <Tag className={`tm-scroll ${className}`}>
      {words.map((w, i) => (
        <span key={i}>
          <span className="tm-sw">{w}</span>
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </Tag>
  );
}

/**
 * AnimatedButtonText: on hover the label rolls up and an identical copy rolls in from below.
 * The copy is CSS generated content with empty alt text, so it is not duplicated in the DOM,
 * in search snippets, or for screen readers.
 */
export function AnimatedButtonText({ children }: { children: string }) {
  return (
    <span className="tm-btn" data-text={children}>
      <span className="tm-btn-a">{children}</span>
    </span>
  );
}
