"use client";

import { motion, useTransform, type MotionValue } from "motion/react";
import { Check, Rocket, Zap } from "lucide-react";
import type { ReactNode } from "react";

/** `p` runs from 0 (closed) to 1 (open). */
export type SceneProps = { p: MotionValue<number>; ticket: ReactNode };

/** The ticket every scene reveals; `from` and `to` are its offsets as the scene opens. */
export function Rise({ p, from, to, tilt = 0, children }: { p: MotionValue<number>; from: number; to: number; tilt?: number; children: ReactNode }) {
  const y = useTransform(p, [0, 1], [from, to]);
  const rotate = useTransform(p, [0, 1], [0, tilt]);
  return <motion.div className="os-ticket" style={{ y, rotate }}>{children}</motion.div>;
}

/** The whole drawing in the upper part of the card, with the ticket standing below it. */
function Art({ p, ticket, children }: SceneProps & { children: ReactNode }) {
  return (
    <>
      <div className="sx-art">{children}</div>
      <Rise p={p} from={82} to={72}>{ticket}</Rise>
    </>
  );
}

type Move = { x?: number[]; y?: number[]; rotate?: number[]; rotateX?: number[]; scaleY?: number[]; scale?: number[] };
/** A drawn part that moves between two states with the scroll. */
function Part({ p, className, move, children }: { p: MotionValue<number>; className: string; move: Move; children?: ReactNode }) {
  const x = useTransform(p, [0, 1], move.x ?? [0, 0]);
  const y = useTransform(p, [0, 1], move.y ?? [0, 0]);
  const rotate = useTransform(p, [0, 1], move.rotate ?? [0, 0]);
  const rotateX = useTransform(p, [0, 1], move.rotateX ?? [0, 0]);
  const scaleY = useTransform(p, [0, 1], move.scaleY ?? [1, 1]);
  const scale = useTransform(p, [0, 1], move.scale ?? [1, 1]);
  return <motion.div className={className} style={{ x, y, rotate, rotateX, scale, ...(move.scaleY ? { scaleY } : {}) }}>{children}</motion.div>;
}

/** Black Friday: the ticket comes out of a shopping bag while price tags swing. */
export function Bag({ p, ticket }: SceneProps) {
  return (
    <>
      <Part p={p} className="sx-tag" move={{ rotate: [-20, 14] }}><i /></Part>
      <Part p={p} className="sx-tag sx-tag-b" move={{ rotate: [18, -16] }}><i /></Part>
      <div className="sx-handle" />
      <Rise p={p} from={26} to={-74} tilt={-4}>{ticket}</Rise>
      <div className="sx-bag"><i /></div>
    </>
  );
}

/** Cyber Monday: a laptop opens. */
export function Laptop({ p, ticket }: SceneProps) {
  return (
    <Art p={p} ticket={ticket}>
      <Part p={p} className="sx-screen" move={{ rotateX: [-84, 0] }}><i /><i /><i /></Part>
      <div className="sx-base"><i /></div>
    </Art>
  );
}

/** 11.11: four ones rise in turn. */
export function Ones({ p, ticket }: SceneProps) {
  return (
    <Art p={p} ticket={ticket}>
      {[190, 120, 160, 90].map((y, i) => <Part key={y} p={p} className={`sx-one sx-one-${i}`} move={{ y: [y, 0] }} />)}
    </Art>
  );
}

/** Halloween: the lid lifts off a pumpkin. */
export function Pumpkin({ p, ticket }: SceneProps) {
  return (
    <>
      <div className="sx-pump sx-pump-back" />
      <Rise p={p} from={20} to={-92} tilt={5}>{ticket}</Rise>
      <div className="sx-pump"><i /><i /><b /><b /><u /></div>
      <Part p={p} className="sx-lid" move={{ y: [0, -132], x: [0, 46], rotate: [0, 24] }}><i /></Part>
    </>
  );
}

/** Spring: a tulip opens. */
export function Tulip({ p, ticket }: SceneProps) {
  return (
    <Art p={p} ticket={ticket}>
      <div className="sx-stem"><i /><i /></div>
      <div className="sx-petal sx-petal-back" />
      <Part p={p} className="sx-petal sx-petal-l" move={{ rotate: [0, -30] }} />
      <Part p={p} className="sx-petal sx-petal-r" move={{ rotate: [0, 30] }} />
      <div className="sx-petal sx-petal-front" />
    </Art>
  );
}

/** Summer: the sun comes up over the waves and the ticket floats on them. */
export function Sea({ p, ticket }: SceneProps) {
  return (
    <>
      <Part p={p} className="sx-sun" move={{ y: [70, 0] }} />
      <Part p={p} className="sx-wave sx-wave-b" move={{ x: [30, -30] }} />
      <Rise p={p} from={14} to={28} tilt={-3}>{ticket}</Rise>
      <Part p={p} className="sx-wave" move={{ x: [-34, 34] }} />
    </>
  );
}

/** Back to business: a briefcase opens. */
export function Briefcase({ p, ticket }: SceneProps) {
  return (
    <>
      <Part p={p} className="sx-case-lid" move={{ rotateX: [86, 8] }}><i /></Part>
      <Rise p={p} from={36} to={-58}>{ticket}</Rise>
      <div className="sx-case"><i /><b /><b /></div>
    </>
  );
}

/** Startups: a rocket leaves the ground. */
export function Launch({ p, ticket }: SceneProps) {
  return (
    <Art p={p} ticket={ticket}>
      <Part p={p} className="sx-trail" move={{ scaleY: [0.1, 1] }} />
      <Part p={p} className="sx-rocket" move={{ x: [-120, 62], y: [150, -6] }}><Rocket strokeWidth={1.4} aria-hidden /></Part>
      <Part p={p} className="sx-cloud" move={{ x: [40, -14] }} />
      <Part p={p} className="sx-cloud sx-cloud-b" move={{ x: [-40, 16] }} />
    </Art>
  );
}

/** World Productivity Day: the columns of a day fill up. */
export function Columns({ p, ticket }: SceneProps) {
  return (
    <Art p={p} ticket={ticket}>
      {[0.2, 0.05, 0.3, 0.1].map((from, i) => <Part key={i} p={p} className={`sx-col sx-col-${i}`} move={{ scaleY: [from, 1] }} />)}
      {[0, 1, 2, 3].map((i) => <Part key={i} p={p} className={`sx-tick sx-tick-${i}`} move={{ scale: [0, 1], y: [40, 0] }}><Check strokeWidth={3.5} aria-hidden /></Part>)}
    </Art>
  );
}

/** Anniversary: the top of a cake lifts off, candles and all. */
export function Cake({ p, ticket }: SceneProps) {
  return (
    <Art p={p} ticket={ticket}>
      <Part p={p} className="sx-cake-top" move={{ y: [0, -52], rotate: [0, -7] }}><i /><i /><i /></Part>
      <div className="sx-cake"><i /></div>
      <div className="sx-plate" />
    </Art>
  );
}

/** Founders' Day: the roof lifts and the pillars of the house stand up. */
export function House({ p, ticket }: SceneProps) {
  return (
    <Art p={p} ticket={ticket}>
      <Part p={p} className="sx-roof" move={{ y: [104, 0] }} />
      {[0, 1, 2, 3].map((i) => <Part key={i} p={p} className={`sx-pillar sx-pillar-${i}`} move={{ scaleY: [0.3, 1] }} />)}
      <div className="sx-stairs"><i /><i /></div>
    </Art>
  );
}

/** Flash sale: a lightning bolt splits. */
export function Bolt({ p, ticket }: SceneProps) {
  return (
    <Art p={p} ticket={ticket}>
      <Part p={p} className="sx-bolt sx-bolt-l" move={{ x: [0, -30], rotate: [0, -5] }}><Zap aria-hidden /></Part>
      <Part p={p} className="sx-bolt sx-bolt-r" move={{ x: [0, 30], rotate: [0, 5] }}><Zap aria-hidden /></Part>
    </Art>
  );
}

/** Lifetime: the reports you keep fan out. */
export function Sheets({ p, ticket }: SceneProps) {
  return (
    <Art p={p} ticket={ticket}>
      {[-30, 30, -15, 15, 0].map((r) => <Part key={r} p={p} className="sx-sheet" move={{ rotate: [r / 8, r], y: [30, 0] }}><b /><i /><i /><i /></Part>)}
    </Art>
  );
}

/** Secret deal: the curtain opens. */
export function Curtain({ p, ticket }: SceneProps) {
  return (
    <>
      <div className="sx-stage" />
      <Rise p={p} from={44} to={20}>{ticket}</Rise>
      <Part p={p} className="sx-curtain" move={{ x: [-72, -122] }} />
      <Part p={p} className="sx-curtain sx-curtain-r" move={{ x: [72, 122] }} />
      <div className="sx-valance" />
    </>
  );
}
