"use client";

import { useState } from "react";
import { AnimatedCounter } from "@/components/type/animated-counter";

const TILES = [
  { n: "20", u: "questions", d: "Picture-based items in the free trial, drawn across four sub-skills." },
  { n: "20", u: "minutes", d: "Total time for the trial. Answers save automatically as you go." },
  { n: "4", u: "sub-skills", d: "Pattern recognition, abstract reasoning, symmetry, visual sequencing." },
  { n: "10", u: "page report", d: "Composite IQ, bell curve, sub-skill bands, benchmark and narrative." },
  { n: "8", u: "day return", d: "Unused organization reservations return to the credit pool automatically." },
  { n: "6+", u: "currencies", d: "INR, USD, GBP, EUR, AED, SGD and more, auto-detected." },
];

/**
 * "At a glance" tiles. Each tile is a real button: click / tap / Enter / Space flips it over and the
 * same action flips it back, on mouse, touch and keyboard. Hover previews the back only on devices
 * that truly hover (CSS), and a tile flipped by click stays that way until clicked again, so it can
 * never get stuck or re-trigger on its own.
 */
export function GlanceTiles() {
  const [flipped, setFlipped] = useState<Set<number>>(new Set());
  /** Tiles the visitor just turned back over: hover preview stays off until the pointer leaves them. */
  const [locked, setLocked] = useState<Set<number>>(new Set());
  const setIn = (fn: (s: Set<number>) => void) => (prev: Set<number>) => { const n = new Set(prev); fn(n); return n; };
  const toggle = (i: number) => {
    const wasOn = flipped.has(i);
    setFlipped(setIn((n) => (wasOn ? n.delete(i) : n.add(i))));
    setLocked(setIn((n) => (wasOn ? n.add(i) : n.delete(i))));
  };
  const unlock = (i: number) => setLocked(setIn((n) => n.delete(i)));

  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
      {TILES.map((t, i) => {
        const on = flipped.has(i);
        return (
          <button
            key={t.u}
            type="button"
            className="p3-flip"
            data-flipped={on ? "true" : "false"}
            data-lock={locked.has(i) ? "true" : undefined}
            onPointerLeave={() => unlock(i)}
            aria-pressed={on}
            aria-label={`${t.n} ${t.u}. ${t.d}`}
            style={{ ["--i" as string]: i }}
            onClick={() => toggle(i)}
          >
            <span className="p3-flip-inner">
              <span className="p3-flip-front">
                <span className="font-display text-5xl font-bold tracking-tight text-ink">
                  <AnimatedCounter value={parseInt(t.n, 10)} suffix={t.n.endsWith("+") ? "+" : ""} duration={1100 + i * 120} />
                </span>
                <span className="mt-1 text-xs font-semibold uppercase tracking-[0.16em] text-muted">{t.u}</span>
              </span>
              <span className="p3-flip-back">
                <span className="text-sm leading-6 text-ink-2">{t.d}</span>
              </span>
            </span>
          </button>
        );
      })}
    </div>
  );
}
