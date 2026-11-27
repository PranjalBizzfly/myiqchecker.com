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
import { STAGE_TIMES, type IntroQuality } from "./intro-solids-scene";
import { CharacterReveal, WordReveal } from "../type/split-text";

const IntroSolidsScene = dynamic(() => import("./intro-solids-scene"), { ssr: false, loading: () => null });

/** The reasoning sequence the particles solve: Platonic solids by face count. */
const SEQUENCE = [
  { n: "4", name: "Tetrahedron" },
  { n: "6", name: "Cube" },
  { n: "8", name: "Octahedron" },
  { n: "12", name: "Dodecahedron" },
  { n: "20", name: "Icosahedron" },
];

/** IntroSequenceBar: 4 · 6 · 8 · 12 · ? → 20, synced to the particle morphs. */
function IntroSequenceBar({ hidden, reduced }: { hidden: boolean; reduced: boolean }) {
  const [stage, setStage] = useState(reduced ? 7 : 0);
  useEffect(() => {
    if (reduced) return;
    const start = performance.now();
    const id = window.setInterval(() => {
      const t = (performance.now() - start) / 1000;
      let s = 0;
      while (s + 1 < STAGE_TIMES.length && t >= STAGE_TIMES[s + 1]) s++;
      setStage(s);
    }, 90);
    return () => window.clearInterval(id);
  }, [reduced]);
  // stage → slot: 1–4 are the solids, 5 is the "?" pause, 6+ is the answer
  const active = stage >= 5 ? 4 : stage - 1;
  const solved = stage >= 6;
  const label =
    stage === 0 ? "Watch the sequence" : stage === 5 ? "What comes next?" : solved ? "Icosahedron · 20 faces" : `${SEQUENCE[active].name} · ${SEQUENCE[active].n} faces`;
  return (
    <div className={`intro-seq ${hidden ? "is-hidden" : ""}`} aria-hidden>
      <div className="intro-seq-row">
        {SEQUENCE.map((it, i) => {
          const isAnswer = i === 4;
          const state = i === active ? "is-active" : i < active ? "is-done" : "";
          return (
            <span key={it.n} className={`intro-seq-item ${state} ${isAnswer ? "is-answer" : ""} ${isAnswer && solved ? "is-solved" : ""}`}>
              {isAnswer && !solved ? "?" : it.n}
            </span>
          );
        })}
      </div>
      <p className="intro-seq-label">{label}</p>
    </div>
  );
}

/** No-WebGL fallback: the same sequence drawn as flat polygons. */
function SequenceFallback() {
  const sides = [3, 4, 8, 5, 6];
  return (
    <svg viewBox="0 0 520 120" className="w-full" aria-hidden>
      {sides.map((k, i) => {
        const cx = 52 + i * 104;
        const pts = Array.from({ length: k }, (_, j) => {
          const a = (j / k) * Math.PI * 2 - Math.PI / 2;
          return `${(cx + Math.cos(a) * 34).toFixed(1)},${(60 + Math.sin(a) * 34).toFixed(1)}`;
        }).join(" ");
        return <polygon key={i} points={pts} fill={i === 4 ? "rgba(180,156,246,0.25)" : "rgba(125,140,255,0.18)"} stroke={i === 4 ? "#d4d9ff" : "#8e96d8"} strokeWidth="2" />;
      })}
    </svg>
  );
}

export const INTRO_KEY = "myiq-intro-seen";
const REVEAL_AT = 6300; // ms: brand reveal, once the particles have formed the logo mark
const AUTO_ENTER_AT = 9300; // ms: total intro length if the visitor does nothing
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
  // Timeline starts at the scene's first frame (or at once without WebGL / with reduced motion)
  const [sceneReady, setSceneReady] = useState(false);
  const ready = sceneReady || !webgl || reducedMotion;
  // Safety: if the scene never reports a frame (slow device, driver issue), start the timeline anyway
  useEffect(() => {
    const id = window.setTimeout(() => setSceneReady(true), 4000);
    return () => window.clearTimeout(id);
  }, []);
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
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close(false);
    };
    window.addEventListener("keydown", onKey);
    if (!ready) return () => window.removeEventListener("keydown", onKey);
    timers.current.push(window.setTimeout(() => setPhase((p) => (p === "play" ? "reveal" : p)), reducedMotion ? 150 : REVEAL_AT));
    // Auto-enter, unless a test harness holds the intro (window.__INTRO_HOLD__) to inspect each scene
    if (!(window as unknown as { __INTRO_HOLD__?: boolean }).__INTRO_HOLD__) {
      timers.current.push(window.setTimeout(() => close(true), reducedMotion ? 60000 : AUTO_ENTER_AT));
    }
    return () => window.removeEventListener("keydown", onKey);
  }, [phase === "play", ready]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => () => clearTimers(), []);

  if (phase === "done") return null;

  const quality: IntroQuality = mobile ? { particles: 2200, mobile: true } : { particles: 5000, mobile: false };
  return (
    <div
      className={`intro-root ${phase === "fade" ? "is-fading" : ""} ${phase === "exit" ? "is-exiting" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-label="Welcome to MyIQChecker"
    >
      {/* Soft central glow behind the particle morph */}
      <div className="intro-glow" aria-hidden />
      <div className="intro-stage" aria-hidden>
        {webgl ? (
          <IntroSolidsScene quality={quality} exitAt={exitAt} reducedMotion={reducedMotion} onReady={() => setSceneReady(true)} />
        ) : (
          <div className="intro-fallback">
            <SequenceFallback />
          </div>
        )}
      </div>
      <p className={`intro-kicker ${phase === "play" ? "is-in" : ""}`} aria-hidden>
        <CharacterReveal text="A reasoning sequence · what comes next?" effect="fade" trigger="manual" delay={500} stagger={28} />
      </p>
      {ready && <IntroSequenceBar hidden={phase !== "play"} reduced={reducedMotion || !webgl} />}
      <IntroBrandReveal visible={phase === "reveal"} onEnter={() => close(true)} />
      {/* IntroTransition: flash + vignette used during Scene 5 (CSS) */}
      <div className="intro-transition" aria-hidden />
      {phase !== "fade" && <SkipIntroButton onSkip={() => close(false)} />}
    </div>
  );
}
