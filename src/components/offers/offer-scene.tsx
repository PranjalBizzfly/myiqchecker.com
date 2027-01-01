"use client";

import { motion, useMotionValue, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { Heart, Snowflake } from "lucide-react";
import type { ReactNode } from "react";
import { Bag, Bolt, Briefcase, Cake, Columns, Curtain, House, Laptop, Launch, Ones, Pumpkin, Rise, Sea, Sheets, Tulip, type SceneProps } from "./offer-scenes-more";
import type { OfferTheme } from "@/content/offers";
import { TiltCard } from "@/components/fx/tilt-card";
import { Price } from "@/components/price";

/** Christmas: the lid lifts off a gift box while snow falls. */
function GiftBox({ p, ticket }: SceneProps) {
  const y = useTransform(p, [0, 1], [0, -128]);
  const rotate = useTransform(p, [0, 1], [0, -15]);
  return (
    <>
      {[6, 20, 37, 58, 74, 90].map((left, i) => <Snowflake key={left} className="os-snow" style={{ left: `${left}%`, animationDelay: `${-i * 1.7}s`, width: 12 + (i % 3) * 5 }} aria-hidden />)}
      <Rise p={p} from={20} to={-92} tilt={4}>{ticket}</Rise>
      <div className="os-box"><i /></div>
      <motion.div className="os-lid" style={{ y, rotate }}><i /></motion.div>
    </>
  );
}

/** Boxing Day: a stack of parcels slides apart. */
function Parcels({ p, ticket }: SceneProps) {
  const left = useTransform(p, [0, 1], [0, -62]);
  const right = useTransform(p, [0, 1], [0, 62]);
  const lean = useTransform(p, [0, 1], [0, -9]);
  const leanBack = useTransform(p, [0, 1], [0, 8]);
  return (
    <>
      <Rise p={p} from={0} to={-104} tilt={-3}>{ticket}</Rise>
      <motion.div className="os-parcel os-parcel-a" style={{ x: left, rotate: lean }}><i /></motion.div>
      <motion.div className="os-parcel os-parcel-b" style={{ x: right, rotate: leanBack }}><i /></motion.div>
      <div className="os-parcel os-parcel-c"><i /></div>
    </>
  );
}

/** Year-end: a vault door swings open on its hinge. */
function Vault({ p, ticket }: SceneProps) {
  const rotateY = useTransform(p, [0, 1], [-46, -122]);
  return (
    <div className="os-vault">
      <div className="os-shelf"><b /><b /><b /></div>
      <motion.div className="os-door" style={{ rotateY }}><i /><i /><i /></motion.div>
      <Rise p={p} from={4} to={-44}>{ticket}</Rise>
    </div>
  );
}

function Strip({ p, i }: { p: MotionValue<number>; i: number }) {
  const y = useTransform(p, [0, 1], [40, -70 - (i % 3) * 34]);
  const x = useTransform(p, [0, 1], [0, (i - 3.5) * 40]);
  return <motion.span className="os-strip" data-c={i % 4} style={{ x, y, rotate: i * 37 }} />;
}

/** New Year: the 31 page of a desk calendar folds over to show the 1. */
function Calendar({ p, ticket }: SceneProps) {
  const rotateX = useTransform(p, [0, 1], [0, 172]);
  return (
    <>
      {Array.from({ length: 8 }, (_, i) => <Strip key={i} p={p} i={i} />)}
      <div className="os-cal">
        <div className="os-cal-page">1</div>
        <motion.div className="os-cal-page os-cal-old" style={{ rotateX }}>31</motion.div>
        <div className="os-cal-top"><i /><i /></div>
      </div>
      <Rise p={p} from={96} to={64} tilt={-4}>{ticket}</Rise>
    </>
  );
}

/** Valentine's Day: an envelope opens and two hearts meet above it. */
function Letter({ p, ticket }: SceneProps) {
  const rotateX = useTransform(p, [0, 0.6], [0, 178]);
  const a = useTransform(p, [0.2, 1], [-88, -13]);
  const b = useTransform(p, [0.2, 1], [88, 13]);
  return (
    <>
      <motion.span className="os-heart" style={{ x: a, rotate: -12 }}><Heart aria-hidden /></motion.span>
      <motion.span className="os-heart os-heart-b" style={{ x: b, rotate: 12 }}><Heart aria-hidden /></motion.span>
      <div className="os-env-back" />
      <motion.div className="os-flap" style={{ rotateX }} />
      <Rise p={p} from={34} to={-54}>{ticket}</Rise>
      <div className="os-env" />
    </>
  );
}

/** Easter: a painted egg cracks open in the grass. */
function EggScene({ p, ticket }: SceneProps) {
  const y = useTransform(p, [0, 1], [0, -74]);
  const x = useTransform(p, [0, 1], [0, 34]);
  const rotate = useTransform(p, [0, 1], [0, 19]);
  return (
    <>
      <motion.div className="os-egg os-egg-top" style={{ y, x, rotate }} />
      <Rise p={p} from={16} to={-38} tilt={-5}>{ticket}</Rise>
      <div className="os-egg os-egg-low" />
      <div className="os-grass">{Array.from({ length: 13 }, (_, i) => <i key={i} style={{ height: 22 + ((i * 7) % 5) * 7, animationDelay: `${-i * 0.35}s` }} />)}</div>
    </>
  );
}

const SCENES: Record<OfferTheme, (props: SceneProps) => ReactNode> = {
  christmas: GiftBox, "boxing-day": Parcels, "year-end": Vault, "new-year": Calendar, love: Letter, easter: EggScene,
  "black-friday": Bag, cyber: Laptop, singles: Ones, halloween: Pumpkin, spring: Tulip, summer: Sea, business: Briefcase, startup: Launch,
  productivity: Columns, anniversary: Cake, founders: House, flash: Bolt, lifetime: Sheets, secret: Curtain,
};

/**
 * The hero artwork of an offer: a layered 3D scene that opens as the page scrolls down and closes again on the way up,
 * inside a card that leans toward the mouse. Only transforms and opacity move. Reduced motion shows it open and still.
 */
export function OfferScene({ theme, badge, pack }: { theme: OfferTheme; badge: string; pack: string }) {
  const still = useReducedMotion();
  const { scrollY } = useScroll();
  const scrolled = useTransform(scrollY, [0, 420], [0.38, 1]);
  const fixed = useMotionValue(0.7);
  const sweep = useTransform(scrollY, [0, 420], ["-45%", "75%"]);
  const Scene = SCENES[theme];
  return (
    <TiltCard className="of-stage" max={12}>
      <div className="os" data-theme-offer={theme} data-anim>
        <Scene
          p={still ? fixed : scrolled}
          ticket={
            <>
              <span className="of-foil os-ticket-badge">{badge}</span>
              <span className="os-ticket-row"><b><bdi>{pack}</bdi></b><Price item="pack" className="os-ticket-price" /></span>
            </>
          }
        />
        {/* Foil band: the scroll carries it across the card, and the mouse moves it a little further; hidden in CSS with reduced motion */}
        <motion.span className="os-sweep" style={{ x: sweep }} aria-hidden><i /></motion.span>
      </div>
    </TiltCard>
  );
}
