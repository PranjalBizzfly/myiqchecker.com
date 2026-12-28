"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { ArrowRight } from "lucide-react";
import { Price, packSavings, useCurrency } from "@/components/price";
import { t } from "@/content/deal-texts";
import { SITE } from "@/lib/site";
import { Magnetic } from "./offer-fx";
import { OfferCountdown } from "./seasonal-deals";

/** One price bar: `share` is its full length, and the scroll fills it (scaleX) and empties it again on the way up. */
function Bar({ fill, share, pick }: { fill: MotionValue<number>; share: number; pick?: boolean }) {
  return (
    <span className="of-meter" aria-hidden>
      <span className="of-meter-len" style={{ width: `${share * 100}%` }}>
        <motion.span className="of-meter-fill" data-pick={pick} style={{ scaleX: fill }} />
      </span>
    </span>
  );
}

/**
 * The savings and countdown band: the regular price of three single tests beside the 3-pack, in the visitor's
 * currency, with the time left. The saving is worked out from the published prices, never typed in.
 */
export function OfferSavings({ slug, pack }: { slug: string; pack: string }) {
  const still = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center center"] });
  const first = useTransform(scrollYProgress, [0.25, 0.8], [0, 1]);
  const second = useTransform(scrollYProgress, [0.4, 0.95], [0, 1]);
  const full = useTransform(scrollYProgress, () => 1);
  const { three, saved, approx, share } = packSavings(useCurrency());
  // \u2066 and \u2069 keep the amount in left-to-right order inside Arabic and Urdu sentences
  const about = approx ? "≈\u00a0" : "";
  return (
    <section ref={ref} className="of-savings" aria-labelledby="of-savings-h">
      <div className="min-w-0">
        <h2 id="of-savings-h" className="text-2xl font-bold sm:text-3xl">{t("deals.savingsTitle")}</h2>
        <div className="mt-6 space-y-5">
          <div>
            <p className="of-meter-row"><span>{t("deals.threeSingles")}</span><b dir="ltr">{about}{three}</b></p>
            <Bar fill={still ? full : first} share={1} />
          </div>
          <div>
            <p className="of-meter-row"><bdi>{pack}</bdi><bdi dir="ltr"><Price item="pack" className="of-meter-pick" /></bdi></p>
            <Bar fill={still ? full : second} share={share} pick />
          </div>
        </div>
        <p className="of-saved"><span className="of-foil of-saved-tag">{t("deals.youSave", { amount: `\u2066${about}${saved}\u2069` })}</span></p>
        <p className="mt-3 text-sm text-ink-2">{t("deals.savingsNote")}</p>
      </div>
      <div className="of-savings-side">
        <OfferCountdown slug={slug} />
        <Magnetic>
          <a href={SITE.app.signup} className="of-go">{t("header.getStarted")} <ArrowRight className="size-4" aria-hidden /></a>
        </Magnetic>
      </div>
    </section>
  );
}
