"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { ArrowRight, CheckCircle2, ChevronLeft, ChevronRight, ShieldCheck } from "lucide-react";
import Link from "@/components/link";
import { Medallion } from "@/components/recognition/AwardBadge";
import { recognitionPlatforms, verifiedAwards, type Recognition } from "@/content/recognition";
import "@/app/recognition/recognition.css";
import "./recognition-carousel.css";

const ROTATE_MS = 5200;
const EASE = [0.22, 1, 0.36, 1] as const;
/** Verified awards first (none yet); tracked platforms follow and are never shown as awards. */
const ITEMS: Recognition[] = [...verifiedAwards, ...recognitionPlatforms];
const pad = (n: number) => String(n).padStart(2, "0");

const Pill = ({ item }: { item: Recognition }) =>
  item.status === "verified" ? <span className="hr-pill hr-pill-ok">Verified</span> : <span className="hr-pill">Not yet awarded</span>;

const Ribbon = ({ item }: { item: Recognition }) => (
  <span className={`hr-ribbon ${item.status === "verified" ? "is-ok" : ""}`} aria-hidden="true">{item.status === "verified" ? "Verified" : "Tracked"}</span>
);

/** Homepage "Recognised For Excellence": a featured card with two supporting cards, rotating as a carousel. */
export function HomeRecognition() {
  const reduced = useReducedMotion();
  const root = useRef<HTMLElement>(null);
  const inView = useInView(root, { margin: "-10% 0px" });
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState(1);
  const [paused, setPaused] = useState(false);
  const n = ITEMS.length;

  const go = useCallback((to: number, d: number) => {
    setDir(d);
    setIndex(((to % n) + n) % n);
  }, [n]);

  useEffect(() => {
    if (reduced || paused || !inView || n < 2) return;
    const t = window.setTimeout(() => go(index + 1, 1), ROTATE_MS);
    return () => window.clearTimeout(t);
  }, [index, reduced, paused, inView, n, go]);

  const main = ITEMS[index];
  const side = [1, 2].map((k) => ITEMS[(index + k) % n]).filter((x) => x.id !== main.id);
  const verifiedCount = verifiedAwards.length;
  const verifiedMain = main.status === "verified";

  return (
    <section ref={root} aria-labelledby="hr-title" className="hr-section" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={(e) => !e.currentTarget.contains(e.relatedTarget as Node) && setPaused(false)}>
      <div className="hr-glow" aria-hidden="true" />
      <div className="mx-auto grid max-w-[107rem] items-center gap-12 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] lg:gap-16 min-[1400px]:px-5">
        <motion.div initial={reduced ? false : { opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.7, ease: EASE }}>
          <p className="hr-eyebrow">Awards &amp; Recognition</p>
          <h2 id="hr-title" className="mt-5 text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl lg:text-[3.4rem]">
            Recognised For <span className="hr-accent">Excellence</span>
          </h2>
          <p className="mt-6 max-w-md text-[17px] leading-8 text-ink-2">
            See the awards, reviews and standards we are measured against, and where MyIQChecker stands on each, in plain view.
          </p>
          <p className="hr-note"><ShieldCheck className="size-4 shrink-0" aria-hidden />Only owner verified recognition is shown as awarded</p>
          <p className="hr-chip"><CheckCircle2 className="size-4" aria-hidden /><b>{verifiedCount} verified</b> · <b>{recognitionPlatforms.length} platforms tracked</b></p>
          <div><Link href="/recognition" className="hr-cta">Explore All Recognition <ArrowRight className="size-4" aria-hidden /></Link></div>
        </motion.div>

        <div role="group" aria-roledescription="carousel" aria-label="Recognition platforms">
          <div className="hr-stage">
            <div aria-live={paused ? "polite" : "off"} className="hr-main-wrap">
              {/* Keyed entrance only (no exit): an exit-then-enter swap can stick at opacity 0 when the card changes mid-animation */}
              <motion.article
                  key={main.id}
                  initial={reduced ? { opacity: 0 } : { opacity: 0, x: 36 * dir, scale: 0.97 }}
                  animate={reduced ? { opacity: 1 } : { opacity: 1, x: 0, scale: 1 }}
                  transition={{ duration: reduced ? 0.15 : 0.5, ease: EASE }}
                  className="hr-card hr-main"
                  aria-label={`${index + 1} of ${n}: ${main.platform}`}
                >
                  <span className="hr-sweep" aria-hidden="true" />
                  <Ribbon item={main} />
                  <Medallion tone={verifiedMain ? "gold" : "silver"} size={104}>{main.mark}</Medallion>
                  <p className="mt-3 text-xs font-medium text-ink-2">{main.category}</p>
                  <h3 className="mt-1 text-3xl font-extrabold tracking-tight">{main.platform}</h3>
                  <p className="mt-1 text-[15px] font-semibold">{main.title}</p>
                  <Pill item={main} />
                  <p className="mt-4 max-w-sm text-sm leading-6 text-ink-2">{main.description}</p>
                  {verifiedMain && main.proofUrl ? (
                    <a className="hr-btn" href={main.proofUrl} target="_blank" rel="noopener noreferrer">Verify On {main.platform} <ArrowRight className="size-4" aria-hidden /></a>
                  ) : (
                    <Link href="/recognition" className="hr-btn">View Recognition <ArrowRight className="size-4" aria-hidden /></Link>
                  )}
                </motion.article>
            </div>

            <div className="hr-side">
              {side.map((s) => (
                  <motion.button
                    key={s.id}
                    type="button"
                    initial={reduced ? { opacity: 0 } : { opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    whileHover={reduced ? undefined : { y: -4 }}
                    transition={{ duration: 0.4, ease: EASE }}
                    onClick={() => go(ITEMS.indexOf(s), 1)}
                    className="hr-card hr-mini"
                    aria-label={`Show ${s.platform}`}
                  >
                    <Ribbon item={s} />
                    <Medallion tone={s.status === "verified" ? "gold" : "silver"} size={72}>{s.mark}</Medallion>
                    <span className="mt-2 text-xl font-extrabold tracking-tight">{s.platform}</span>
                    <span className="mt-0.5 text-xs text-ink-2">{s.title}</span>
                    <Pill item={s} />
                  </motion.button>
              ))}
            </div>
          </div>

          <div className="mt-6 flex items-center gap-4">
            <button type="button" aria-label="Previous card" onClick={() => go(index - 1, -1)} className="hr-arrow"><ChevronLeft className="size-5" aria-hidden /></button>
            <div className="flex items-center gap-1.5" role="tablist" aria-label="Choose a card">
              {ITEMS.map((it, i) => (
                <button key={it.id} type="button" role="tab" aria-selected={i === index} aria-label={`${it.platform}, card ${i + 1}`} onClick={() => go(i, i > index ? 1 : -1)} className={`hr-dot ${i === index ? "is-on" : ""}`} />
              ))}
            </div>
            <button type="button" aria-label="Next card" onClick={() => go(index + 1, 1)} className="hr-arrow"><ChevronRight className="size-5" aria-hidden /></button>
            <p className="ml-1 font-mono text-sm tabular-nums text-ink-2" aria-hidden="true"><b className="text-ink">{pad(index + 1)}</b> / {pad(n)}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
