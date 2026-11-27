/**
 * Premium CSS-3D building blocks for the homepage (no WebGL; server-rendered; motion off under
 * prefers-reduced-motion via sections.css). Every piece illustrates a verified product fact.
 */
import Link from "next/link";
import { AnimatedCounter } from "../type/animated-counter";
import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";

/** A true CSS cube. Faces get arbitrary content; `spin` sets the idle rotation speed. */
export function Cube3D({ size = 120, faces, spin = "slow", className = "" }: { size?: number; faces: ReactNode[]; spin?: "slow" | "medium" | "none"; className?: string }) {
  const names = ["front", "back", "right", "left", "top", "bottom"];
  return (
    <div className={`p3-scene ${className}`} style={{ ["--s" as string]: `${size}px` }}>
      <div className={`p3-cube p3-spin-${spin}`}>
        {names.map((n, i) => (
          <div key={n} className={`p3-face p3-face-${n}`}>{faces[i % faces.length]}</div>
        ))}
      </div>
    </div>
  );
}

/** 1 · The test at a glance: tiles that flip in on reveal and turn over on hover to explain. */
export function GlanceTiles() {
  const tiles = [
    { n: "20", u: "questions", d: "Picture-based items in the free trial, drawn across four sub-skills." },
    { n: "20", u: "minutes", d: "Total time for the trial. Answers save automatically as you go." },
    { n: "4", u: "sub-skills", d: "Pattern recognition, abstract reasoning, symmetry, visual sequencing." },
    { n: "10", u: "page report", d: "Composite IQ, bell curve, sub-skill bands, benchmark and narrative." },
    { n: "8", u: "day return", d: "Unused organization reservations return to the credit pool automatically." },
    { n: "6+", u: "currencies", d: "INR, USD, GBP, EUR, AED, SGD and more, auto-detected." },
  ];
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
      {tiles.map((t, i) => (
        <div key={t.u} className="p3-flip" style={{ ["--i" as string]: i }} tabIndex={0}>
          <div className="p3-flip-inner">
            <div className="p3-flip-front">
              <span className="font-display text-5xl font-bold tracking-tight text-ink">
                <AnimatedCounter value={parseInt(t.n, 10)} suffix={t.n.endsWith("+") ? "+" : ""} duration={1100 + i * 120} />
              </span>
              <span className="mt-1 text-xs font-semibold uppercase tracking-[0.16em] text-muted">{t.u}</span>
            </div>
            <div className="p3-flip-back">
              <p className="text-sm leading-6 text-ink-2">{t.d}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

/** 2 · Language independence: greetings in six languages on a rotating cube around a picture item. */
export function LanguageCube() {
  const hello = [
    ["Hello", "English"],
    ["नमस्ते", "Hindi"],
    ["Hola", "Spanish"],
    ["你好", "Chinese"],
    ["مرحبا", "Arabic"],
    ["Bonjour", "French"],
  ];
  return (
    <div className="relative mx-auto flex h-[340px] w-full max-w-md items-center justify-center">
      <div className="p3-orbit-ring" aria-hidden />
      <Cube3D
        size={150}
        spin="medium"
        faces={hello.map(([w, l]) => (
          <div key={l} className="flex size-full flex-col items-center justify-center">
            <span className="font-display text-3xl font-bold text-ink" lang="und">{w}</span>
            <span className="mt-1 text-[10px] uppercase tracking-[0.18em] text-muted">{l}</span>
          </div>
        ))}
      />
      {/* The same picture item for everyone, floating in front of the language cube */}
      <div className="p3-float-item" aria-hidden>
        <svg viewBox="0 0 90 30" className="w-28">
          {[0, 1, 2].map((k) => (
            <path key={k} d="M0,-8 L8,7 L-8,7 Z" fill="var(--brand-fg)" transform={`translate(${14 + k * 24} 16) rotate(${k * 90})`} />
          ))}
          <text x="84" y="21" fill="#a48bf2" fontSize="14" textAnchor="middle">?</text>
        </svg>
      </div>
    </div>
  );
}

/** 3 · Compare formats: three cards fanned out in 3D; the middle (MyIQChecker) stands forward. */
export function FormatFan() {
  const cards = [
    { t: "Classic IQ tests", pts: ["Usually given in person by a trained professional", "Longer sessions", "Often include language-dependent verbal sections", "The right route for formal clinical or educational evaluation"], tone: "side" },
    { t: "MyIQChecker", pts: ["Picture-based, language-independent items", "Published scoring formula (mean 100, SD 15)", "10-page report with sub-skill bands", "Pay per test; org pools, bulk invites and branded reports"], tone: "main" },
    { t: "Quick web quizzes", pts: ["Very short", "Rarely explain how scores are calculated", "Little or no interpretation of the result", "Often no organization features"], tone: "side" },
  ];
  return (
    <div className="p3-fan">
      {cards.map((c, i) => (
        <div key={c.t} className={`p3-fan-card ${c.tone === "main" ? "p3-fan-main" : ""}`} style={{ ["--i" as string]: i - 1 }}>
          <p className={`text-xs font-semibold uppercase tracking-[0.16em] ${c.tone === "main" ? "text-brand-fg" : "text-muted"}`}>{c.tone === "main" ? "This test" : "Format"}</p>
          <h3 className="mt-2 font-display text-xl font-bold text-ink">{c.t}</h3>
          <ul className="mt-4 space-y-2.5 text-sm leading-6 text-ink-2">
            {c.pts.map((p) => (
              <li key={p} className="flex gap-2">
                <span className={`mt-2 size-1.5 shrink-0 rounded-full ${c.tone === "main" ? "bg-[var(--brand-fg)]" : "bg-[var(--muted)]"}`} />
                {p}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

/** 4 · Pricing teaser: a stacked 3D coin column per option (heights hint at volume, not price). */
export function CoinStack({ coins, label }: { coins: number; label: string }) {
  return (
    <div className="p3-coins" aria-hidden>
      {Array.from({ length: coins }, (_, k) => (
        <span key={k} className="p3-coin" style={{ ["--k" as string]: k }} />
      ))}
      <span className="p3-coin p3-coin-top" style={{ ["--k" as string]: coins }} data-label={label} />
    </div>
  );
}

/** 5 · Learn shelf: article cards stacked in 3D that fan out on hover and lift individually. */
export function LearnShelf({ items }: { items: { href: string; title: string; kicker: string }[] }) {
  return (
    <div className="p3-shelf">
      {items.map((it, i) => (
        <Link key={it.href} href={it.href} className="p3-book" style={{ ["--i" as string]: i, ["--n" as string]: items.length }}>
          <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-brand-fg">{it.kicker}</span>
          <span className="mt-3 block font-display text-lg font-bold leading-snug text-ink">{it.title}</span>
          <span className="mt-auto pt-4 text-sm font-semibold text-brand-fg">Read →</span>
        </Link>
      ))}
    </div>
  );
}

/** Icon on a small 3D prism that turns to its second face on card hover (features grid). */
export function IconPrism({ icon: Icon, back }: { icon: LucideIcon; back: string }) {
  return (
    <span className="p3-prism" aria-hidden>
      <span className="p3-prism-inner">
        <span className="p3-prism-face p3-prism-front"><Icon className="size-5 text-brand-fg" /></span>
        <span className="p3-prism-face p3-prism-top font-display text-xs font-bold text-white">{back}</span>
      </span>
    </span>
  );
}

/** Journey scenes: one floating cube for an individual, an orbiting cluster for organizations. */
export function JourneyScene({ kind }: { kind: "individual" | "organization" }) {
  if (kind === "individual") {
    return (
      <div className="relative h-36">
        <Cube3D size={64} spin="slow" faces={[<span key="a" className="p3-face-dot" />]} className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" />
        <span className="p3-shadow" />
      </div>
    );
  }
  return (
    <div className="relative h-36">
      <div className="p3-cluster">
        {[0, 1, 2, 3, 4].map((k) => (
          <Cube3D key={k} size={k === 0 ? 52 : 30} spin={k === 0 ? "slow" : "medium"} faces={[<span key="b" className="p3-face-dot" />]} className={`p3-cluster-item p3-cluster-${k}`} />
        ))}
      </div>
      <span className="p3-shadow" />
    </div>
  );
}

/** A floating "?" cube for the FAQ section. */
export function QuestionCube() {
  return (
    <div className="relative hidden h-56 lg:block">
      <Cube3D size={110} spin="slow" faces={["?", "?", "?", "?", "?", "?"].map((q, i) => <span key={i} className="font-display text-5xl font-bold text-ink">{q}</span>)} className="absolute left-10 top-6" />
      <span className="p3-shadow" style={{ left: "64px" }} />
    </div>
  );
}

/** Mini matrix of cubes for the CTA band (the brand motif in miniature). */
export function MiniMatrix() {
  return (
    <div className="p3-mini" aria-hidden>
      {Array.from({ length: 9 }, (_, i) => (
        <span key={i} className={`p3-mini-cell ${i === 8 ? "p3-mini-missing" : ""}`} style={{ ["--i" as string]: i }} />
      ))}
    </div>
  );
}
