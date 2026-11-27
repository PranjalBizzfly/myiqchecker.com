"use client";

/**
 * IntroExperience: the cinematic first-visit intro on the homepage.
 * - Once per browser session (sessionStorage "myiq-intro-seen"); never on other routes
 * - Skip button and Esc at any time; Enter button after the brand reveal; auto-enters after ~8s
 * - WebGL scene is lazy-loaded; SVG fallback without WebGL; calm static version under reduced motion
 * - The homepage stays fully rendered underneath (SEO and no-JS unaffected); the overlay only covers it
 */
import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { MatrixFallback } from "../three/matrix-hero-visual";
import type { IntroQuality } from "./intro-puzzle-scene";
import { CharacterReveal, WordReveal } from "../type/split-text";

const IntroPuzzleScene = dynamic(() => import("./intro-puzzle-scene"), { ssr: false, loading: () => null });

export const INTRO_KEY = "myiq-intro-seen";
const REVEAL_AT = 5600; // ms: brand reveal (Scene 4)
const AUTO_ENTER_AT = 8200; // ms: total intro length if the visitor does nothing
const EXIT_MS = 1300; // Scene 5 fly-through
const FADE_MS = 550;

type Phase = "play" | "reveal" | "exit" | "fade" | "done";

const noop = () => () => {};
function hasWebGL() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}
function finishIntro() {
  try {
    sessionStorage.setItem(INTRO_KEY, "1");
  } catch {
    /* storage blocked: intro may show again next load */
  }
  const html = document.documentElement;
  html.classList.remove("intro-pending");
  delete html.dataset.intro;
}

/** IntroBrandReveal: logo, headline, supporting line and the Enter button (Scene 4). */
function IntroBrandReveal({ visible, onEnter }: { visible: boolean; onEnter: () => void }) {
  const btn = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (visible) btn.current?.focus({ preventScroll: true });
  }, [visible]);
  return (
    <div className={`intro-reveal ${visible ? "is-in" : ""}`} aria-hidden={!visible}>
      <span className="intro-logo">
        <svg viewBox="0 0 32 32" className="size-12" aria-hidden>
          <rect width="32" height="32" rx="8" fill="#5E6AD2" />
          <text x="16" y="20.5" textAnchor="middle" fontFamily="var(--font-display), system-ui, sans-serif" fontSize="14" fontWeight="700" fill="#fff">
            iq
          </text>
        </svg>
        {/* Brand name: cinematic letter-by-letter reveal, fired by .is-in at the moment the puzzle locks (REVEAL_AT) */}
        <CharacterReveal text="MyIQChecker" effect="depth" trigger="manual" delay={80} stagger={55} className="tm-brand font-display font-bold tracking-tight text-white" />
      </span>
      {/* Headline emerges word by word from behind a mask while the 3D matrix is still on screen */}
      <WordReveal as="p" text="Discover The Power Of" accent="Your Intelligence." effect="mask" trigger="manual" delay={420} stagger={90} className="intro-headline" />
      <p className="intro-sub">Explore your cognitive abilities through intelligent assessment.</p>
      <button ref={btn} type="button" className="intro-enter" onClick={onEnter} tabIndex={visible ? 0 : -1}>
        <span>Enter MyIQChecker</span>
        <span aria-hidden className="intro-enter-arrow">→</span>
      </button>
    </div>
  );
}

/** SkipIntroButton: always available, top right. */
function SkipIntroButton({ onSkip }: { onSkip: () => void }) {
  return (
    <button type="button" className="intro-skip" onClick={onSkip}>
      Skip intro <span aria-hidden>↵</span>
    </button>
  );
}

export default function IntroExperience() {
  // Decided once on mount (this component is client-only, so sessionStorage is available)
  const [phase, setPhase] = useState<Phase>(() => {
    try {
      return sessionStorage.getItem(INTRO_KEY) ? "done" : "play";
    } catch {
      return "play";
    }
  });
  const reducedMotion = useSyncExternalStore(noop, () => window.matchMedia("(prefers-reduced-motion: reduce)").matches, () => false);
  const mobile = useSyncExternalStore(noop, () => window.matchMedia("(max-width: 767px)").matches, () => false);
  const webgl = useSyncExternalStore(noop, hasWebGL, () => false);
  const exitAt = useRef<number | null>(null);
  const timers = useRef<number[]>([]);

  const clearTimers = () => {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
  };

  const close = useCallback((viaFlyThrough: boolean) => {
    clearTimers();
    if (viaFlyThrough && !reducedMotion) {
      exitAt.current = performance.now() / 1000; // Scene 5 starts in the WebGL scene
      setPhase("exit");
      timers.current.push(window.setTimeout(() => setPhase("fade"), EXIT_MS - 250));
    } else {
      setPhase("fade");
    }
    timers.current.push(
      window.setTimeout(
        () => {
          setPhase("done");
          finishIntro();
        },
        (viaFlyThrough && !reducedMotion ? EXIT_MS - 250 : 0) + FADE_MS,
      ),
    );
  }, [reducedMotion]);

  // Timeline + body lock + Esc
  useEffect(() => {
    if (phase === "done") {
      finishIntro();
      return;
    }
    if (phase !== "play") return;
    const html = document.documentElement;
    html.dataset.intro = "on"; // lets the homepage hero pause its own WebGL meanwhile
    timers.current.push(window.setTimeout(() => setPhase((p) => (p === "play" ? "reveal" : p)), reducedMotion ? 150 : REVEAL_AT));
    // Auto-enter, unless a test harness holds the intro (window.__INTRO_HOLD__) to inspect each scene
    if (!(window as unknown as { __INTRO_HOLD__?: boolean }).__INTRO_HOLD__) {
      timers.current.push(window.setTimeout(() => close(true), reducedMotion ? 60000 : AUTO_ENTER_AT));
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [phase === "play"]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => () => clearTimers(), []);

  if (phase === "done") return null;

  const quality: IntroQuality = mobile ? { particles: 260, glass: false, mobile: true } : { particles: 700, glass: true, mobile: false };
  return (
    <div
      className={`intro-root ${phase === "fade" ? "is-fading" : ""} ${phase === "exit" ? "is-exiting" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-label="Welcome to MyIQChecker"
    >
      {/* Scene 1: light rays from the centre */}
      <div className="intro-rays" aria-hidden />
      <div className="intro-stage" aria-hidden>
        {webgl ? (
          <IntroPuzzleScene quality={quality} exitAt={exitAt} reducedMotion={reducedMotion} />
        ) : (
          <div className="intro-fallback">
            <MatrixFallback />
          </div>
        )}
      </div>
      <p className={`intro-kicker ${phase === "play" ? "is-in" : ""}`} aria-hidden>
        <CharacterReveal text="MyIQChecker · Picture-based IQ assessment" effect="fade" trigger="manual" delay={500} stagger={28} />
      </p>
      <IntroBrandReveal visible={phase === "reveal"} onEnter={() => close(true)} />
      {/* IntroTransition: flash + vignette used during Scene 5 (CSS) */}
      <div className="intro-transition" aria-hidden />
      {phase !== "fade" && <SkipIntroButton onSkip={() => close(false)} />}
    </div>
  );
}
