"use client";

import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from "react";
import { motion, useMotionValue, useMotionValueEvent, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { ArrowRight } from "lucide-react";
import Link from "@/components/link";
import { offerBySlug, type OfferTheme } from "@/content/offers";
import { t } from "@/content/deal-texts";
import { offerEndsAt, offerStartsAt, offerText } from "@/lib/offer-text";
import { useNowSeconds } from "@/lib/offers";
import { SITE } from "@/lib/site";
import { ApiView, LanguageView, Question, ReportSheet, type MockTexts, type QuestionKind } from "./offer-mock";
import { OfferScene } from "./offer-scene";
import { useDeals } from "./seasonal-deals";

/** Where each layer of the stage rests, and where the scroll takes it: turn in degrees, x and y in px */
const LAYERS = {
  report: { turn: 6, to: 14, x: 60, y: -50, z: -40 },
  test: { turn: -4, to: -10, x: -46, y: 36, z: 20 },
  offer: { turn: 3, to: -5, x: 34, y: 84, z: 90 },
};

function Layer({ name, loose, children }: { name: keyof typeof LAYERS; loose: MotionValue<number>; children: ReactNode }) {
  const l = LAYERS[name];
  const x = useTransform(loose, (v) => v * l.x);
  const y = useTransform(loose, (v) => v * l.y);
  const rotate = useTransform(loose, (v) => l.turn + v * (l.to - l.turn));
  return <motion.div className={`cn-lay cn-lay-${name}`} style={{ x, y, z: l.z, rotate }}><div className="cn-lay-in">{children}</div></motion.div>;
}

/** The hero's stage: a live question, the report behind it and the offer's own scene in front, each at its own depth. */
export function ProductStage({ texts, theme, badge, pack }: { texts: MockTexts; theme: OfferTheme; badge: string; pack: string }) {
  const still = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const zero = useMotionValue(0);
  // The layers stay together until the whole stage has been seen, and always at the top of the page
  const { scrollY } = useScroll();
  const { scrollYProgress: leaving } = useScroll({ target: ref, offset: ["end 62%", "end start"] });
  const apart = useTransform(() => Math.min(leaving.get(), scrollY.get() / 300));
  const loose = still ? zero : apart;
  const lean = (x: number, y: number) => { ref.current?.style.setProperty("--px", x.toFixed(3)); ref.current?.style.setProperty("--py", y.toFixed(3)); };
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || still) return;
    const r = e.currentTarget.getBoundingClientRect();
    lean((e.clientX - r.left) / r.width - 0.5, (e.clientY - r.top) / r.height - 0.5);
  };
  return (
    <div ref={ref} className="cn-board" onPointerMove={onMove} onPointerLeave={() => lean(0, 0)} data-anim>
      <div className="cn-board-in">
        <Layer name="report" loose={loose}><ReportSheet texts={texts} /></Layer>
        <Layer name="test" loose={loose}><Question kind="pattern" /></Layer>
        <Layer name="offer" loose={loose}><div className="cn-scene"><OfferScene theme={theme} badge={badge} pack={pack} /></div></Layer>
      </div>
    </div>
  );
}

/** A centred section heading that lights up from side to side as it scrolls in, and dims again on the way back. */
export function LitHeading({ id, title, note, eyebrow }: { id: string; title: string; note?: string; eyebrow?: string }) {
  const still = useReducedMotion();
  const ref = useRef<HTMLHeadingElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 95%", "start 50%"] });
  const lit = useTransform(scrollYProgress, (v) => `${Math.round(v * 104)}%`);
  return (
    <div className="cn-head" data-tm-skip>
      {eyebrow && <p className="cn-eyebrow">{eyebrow}</p>}
      <h2 id={id} ref={ref} className="cn-title">
        {title}
        <motion.span className="cn-title-lit" style={{ ["--lit" as string]: still ? "104%" : lit }} aria-hidden>{title}</motion.span>
      </h2>
      {note && <p className="cn-note">{note}</p>}
    </div>
  );
}

export type TourItem = { art: QuestionKind | "report" | "language" | "api"; name: string; tag: string; title: string; text: string; href: string; cta: string };

/**
 * The software tour on one screen: the scroll turns the window from part to part and back, until the visitor
 * picks a part from the list. On phones the parts are a row of cards to swipe.
 */
const view = (art: TourItem["art"], texts: MockTexts) => art === "report" ? <ReportSheet texts={texts} /> : art === "language" ? <LanguageView texts={texts} /> : art === "api" ? <ApiView texts={texts} /> : <Question kind={art} />;

export function Tour({ items, texts }: { items: TourItem[]; texts: MockTexts }) {
  const ref = useRef<HTMLDivElement>(null);
  const picked = useRef(false);
  const [now, setNow] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 45%", "end 45%"] });
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    if (!picked.current) setNow(Math.min(items.length - 1, Math.floor(v * items.length)));
  });
  return (
    <div ref={ref} className="cn-tour">
      <ol className="cn-tabs">
        {items.map((x, i) => (
          <li key={x.art}>
            <button type="button" aria-pressed={i === now} onClick={() => { picked.current = true; setNow(i); }}>
              <span aria-hidden>{String(i + 1).padStart(2, "0")}</span>{x.name}
            </button>
          </li>
        ))}
      </ol>
      <ul className="cn-win cn-swipe">
        {items.map((x, i) => (
          <li key={x.art} className="cn-face" data-at={i === now ? "on" : i < now ? "before" : "after"}>
            <div className="cn-face-copy" data-tm-skip>
              <span className="cn-tag">{x.tag}</span>
              <h3>{x.title}</h3>
              <p>{x.text}</p>
              <Link href={x.href}>{x.cta}</Link>
            </div>
            <div className="cn-face-art">{view(x.art, texts)}</div>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** The five steps on a rail that fills with the scroll. */
export function StepRail({ steps }: { steps: { title: string; text: string }[] }) {
  const still = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 55%"] });
  const fill = useTransform(scrollYProgress, (v) => (still ? 1 : v));
  return (
    <div ref={ref} className="cn-rail" data-tm-skip>
      <span className="cn-rail-line" aria-hidden><motion.i style={{ ["--fill" as string]: fill }} /></span>
      <ol>
        {steps.map((s, i) => (
          <li key={s.title}>
            <span className="cn-rail-no" aria-hidden>{i + 1}</span>
            <div className="min-w-0"><h3>{s.title}</h3><p>{s.text}</p></div>
          </li>
        ))}
      </ol>
    </div>
  );
}

/** The one bold statement of the page: the glow behind it follows the scroll. */
export function Statement({ children }: { children: ReactNode }) {
  const still = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x = useTransform(scrollYProgress, [0, 1], ["-22%", "22%"]);
  return (
    <div ref={ref} className="cn-state">
      <motion.span className="cn-state-glow" style={{ x: still ? 0 : x }} aria-hidden />
      <div className="cn-state-in" data-tm-skip>{children}</div>
    </div>
  );
}

/** The bar that keeps the offer, its clock and the button in reach: from the first screen down to the footer. */
export function StickyCta({ slug }: { slug: string }) {
  const [on, setOn] = useState(true);
  const now = useNowSeconds();
  const { deals, known } = useDeals();
  const deal = deals.find((d) => d.offer.slug === slug);
  const offer = offerBySlug(slug); // campaigns without dates have a page but no clock

  // In reach from the first screen on; it only steps aside for the footer
  useEffect(() => {
    const end = document.querySelector(".site-footer");
    if (!end) return;
    const io = new IntersectionObserver((e) => setOn(!e[e.length - 1].isIntersecting));
    io.observe(end);
    return () => io.disconnect();
  }, []);

  // The round buttons at the bottom of the screen move up while the bar is shown (landing.css)
  useEffect(() => {
    const html = document.documentElement;
    if (on) html.dataset.ctaBar = "";
    return () => { delete html.dataset.ctaBar; };
  }, [on]);

  const live = deal?.status === "live";
  const s = deal ? Math.max(0, Math.floor((live ? offerEndsAt(deal.offer) : offerStartsAt(deal.offer)) / 1000) - now) : 0;
  const clock = [Math.floor(s / 86400), Math.floor(s / 3600) % 24, Math.floor(s / 60) % 60, s % 60].map((n) => String(n).padStart(2, "0")).join(" : ");
  return (
      <div className="cn-bar" data-on={on} inert={!on}>
        <div className="cn-bar-in">
          {offer && <p className="cn-bar-name">{offerText(offer).title}</p>}
          {deal && known && now > 0 && <p className="cn-bar-clock"><span>{t(live ? "deals.endsIn" : "deals.startsIn")}</span> <b dir="ltr">{clock}</b></p>}
          <a href={SITE.app.signup} className="cn-go of-foil">{t("header.getStarted")} <ArrowRight className="size-4 rtl:rotate-180" aria-hidden /></a>
        </div>
      </div>
  );
}
