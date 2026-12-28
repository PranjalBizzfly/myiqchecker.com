"use client";

import { useRef, useState, type PointerEvent, type ReactNode } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { GripHorizontal, RotateCw } from "lucide-react";
import type { OfferTheme } from "@/content/offers";
import { t } from "@/content/deal-texts";

/** Nudges its content toward the mouse. Touch and reduced motion get a still button. */
export function Magnetic({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLSpanElement>(null);
  const move = (dx: number, dy: number) => {
    ref.current?.style.setProperty("--tx", `${dx}px`);
    ref.current?.style.setProperty("--ty", `${dy}px`);
  };
  const onMove = (e: PointerEvent<HTMLSpanElement>) => {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    move((e.clientX - r.left - r.width / 2) * 0.16, (e.clientY - r.top - r.height / 2) * 0.28);
  };
  return (
    <span className="of-mag" onPointerMove={onMove} onPointerLeave={() => move(0, 0)}>
      <span ref={ref} className="of-mag-in">{children}</span>
    </span>
  );
}

/** A card that turns over on click, tap or Enter. `step` numbers the front; `axis` varies the turn between groups. */
export function FlipCard({ title, text, icon }: { title: string; text: string; icon: ReactNode }) {
  const [on, setOn] = useState(false);
  return (
    <button type="button" className="of-flip" data-on={on} aria-pressed={on} onClick={() => setOn(!on)}>
      <span className="of-flip-in">
        <span className="of-face of-front" aria-hidden={on}>
          <span className="of-flip-icon" aria-hidden>{icon}</span>
          <span className="of-face-title">{title}</span>
          <RotateCw className="of-turn" aria-hidden />
        </span>
        <span className="of-face of-back" aria-hidden={!on}>
          <span className="of-back-title">{title}</span>
          <span className="of-back-text">{text}</span>
        </span>
      </span>
    </button>
  );
}

/** How a deck's cards spread as the page scrolls: one rhythm per offer. Values are used in turn, card by card. */
type Spread = { x?: number[]; y?: number[]; rotate?: number[]; rotateX?: number[]; rotateY?: number[] };
const SPREADS: Record<OfferTheme, Spread> = {
  christmas: { rotate: [-2.5, 3, -3.5, 2, -1.5] }, // a hand of gift tags fans out
  "boxing-day": { y: [0, 10, 18], rotate: [1, -1.5, 1.5] }, // parcels settle on each other
  "year-end": { x: [-4, 16, -16], rotateY: [-9, 9, -9] }, // vault drawers slide apart
  "new-year": { y: [0, 8, 16], rotateX: [-22, -12, -5] }, // calendar pages lift
  love: { x: [-9, 9], rotate: [-4, 4] }, // letters part in pairs
  easter: { y: [6, 12, 3], rotate: [3.5, -4.5, 3] }, // cards rock like eggs
  "black-friday": { x: [8, -14, 14], rotate: [2, -5, 5] },
  cyber: { rotateX: [-16, -8], y: [0, 14, 22] },
  singles: { y: [-6, 12, 20], x: [0, 6, -6] },
  halloween: { rotate: [-3, 5, -6], y: [4, 12, 8] },
  spring: { rotate: [2, -8, 8], x: [0, -8, 8] },
  summer: { x: [12, -12], y: [0, 9, 16] },
  business: { rotateX: [-12, -6, -2], rotate: [1, -1] },
  startup: { y: [-10, 12, 22], rotate: [-2, 2, -2] },
  productivity: { x: [0, 14, 26], y: [0, 6, 12] },
  anniversary: { y: [-8, 10, 20], rotate: [0, 2, -2] },
  founders: { rotateY: [8, -8, 8], y: [0, 8, 16] },
  flash: { x: [-16, 18, -12], rotate: [-1, 3, -4] },
  lifetime: { rotate: [0, -7, 7, -12, 12] },
  secret: { x: [0, -20, 20], rotateY: [0, 12, -12] },
};

type DeckCardProps = { index: number; depth: number; total: number; spread: Spread; lean: MotionValue<number>; onNext: () => void; children: ReactNode };

/** One layer of the deck: its place in the pile is CSS (--d), its spread follows the page scroll, and the top one can be dragged off. */
function DeckCard({ index, depth, total, spread, lean, onNext, children }: DeckCardProps) {
  const at = (list?: number[]) => (v: number) => (list ? v * list[index % list.length] : 0);
  const x = useTransform(lean, at(spread.x));
  const y = useTransform(lean, at(spread.y));
  const rotate = useTransform(lean, at(spread.rotate));
  const rotateX = useTransform(lean, at(spread.rotateX));
  const rotateY = useTransform(lean, at(spread.rotateY));
  const top = depth === 0;
  return (
    <li className="of-deck-slot" style={{ ["--d" as string]: Math.min(depth, 3), zIndex: total - depth, opacity: depth > 2 ? 0 : 1 }}>
      <motion.div className="h-full" style={{ x, y, rotate, rotateX, rotateY }}>
      <motion.div
        className="of-deck-card"
        data-top={top}
        drag={top ? "x" : false}
        dragSnapToOrigin
        dragElastic={0.6}
        dragConstraints={{ left: -120, right: 120 }}
        onDragEnd={(_, info) => {
          if (Math.abs(info.offset.x) > 70) onNext();
        }}
      >
        {children}
      </motion.div>
      </motion.div>
    </li>
  );
}

/** The offer's key points as a pile of tickets that spreads with the scroll, in the offer's own rhythm. Drag the top one away, or use the button. */
export function OfferDeck({ points, theme }: { points: string[]; theme: OfferTheme }) {
  const [first, setFirst] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const lean = useTransform(scrollYProgress, [0, 0.5, 1], [0, 1, 0.3]);
  const next = () => setFirst((f) => (f + 1) % points.length);
  return (
    <div ref={ref} className="relative">
      <ul className="of-deck">
        {points.map((p, i) => (
          <DeckCard key={p} index={i} depth={(i - first + points.length) % points.length} total={points.length} spread={SPREADS[theme]} lean={lean} onNext={next}>
            <span className="of-deck-no" aria-hidden>{String(i + 1).padStart(2, "0")}</span>
            <span className="of-deck-text">{p}</span>
            <GripHorizontal className="of-deck-grip" aria-hidden />
          </DeckCard>
        ))}
      </ul>
      <div className="of-deck-foot">
        <p>{t("deals.dragHint")}</p>
        <button type="button" onClick={next}>{t("deals.nextCard")}</button>
      </div>
    </div>
  );
}
