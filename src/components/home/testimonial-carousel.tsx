"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";

type T = { name: string; role: string; quote: string };

/** Time each card stays in the centre before the carousel moves on by itself. */
const AUTOPLAY_MS = 3500;
/** After a click, tap or arrow key, autoplay waits this long and then carries on. */
const RESUME_MS = 8000;
/** While the mouse moves over a card autoplay waits; it carries on this long after the last movement. */
const HOVER_MS = 3000;
/** The list is laid out this many times; the visitor always rests in the middle copy, so both sides are filled. */
const COPIES = 3;
/** No scrolling for this long means the carousel has come to rest. */
const REST_MS = 150;

/**
 * Perspective carousel of the published testimonials (verbatim). Scroll-snap track with prev/next
 * buttons, keyboard arrows and dots; cards away from the centre tilt back in 3D.
 * The cards form an endless loop: there is always one before the first and after the last. It advances
 * by itself every AUTOPLAY_MS. Autoplay
 * waits while the mouse moves over a card (not when the page merely scrolls under a resting mouse),
 * while anything inside has keyboard focus, while the tab is hidden or the carousel is off screen, and
 * for RESUME_MS after the visitor clicks, taps or uses the arrow keys. For visitors who prefer reduced
 * motion the cards change without the sliding movement.
 */
export function TestimonialCarousel({ items }: { items: readonly T[] }) {
  const track = useRef<HTMLDivElement>(null);
  const count = items.length;
  /** Position in the laid-out copies; the testimonial shown is slot % count. */
  const slotRef = useRef(0);
  const [index, setIndex] = useState(0);
  const [focused, setFocused] = useState(false);
  const [stopped, setStopped] = useState(false);
  const resume = useRef<number | undefined>(undefined);
  // An interaction pauses autoplay for a while, then it carries on by itself
  const resumeAt = useRef(0);
  const pause = (ms: number) => {
    const at = Date.now() + ms;
    if (at <= resumeAt.current) return; // a longer pause is already running
    resumeAt.current = at;
    setStopped(true);
    window.clearTimeout(resume.current);
    resume.current = window.setTimeout(() => setStopped(false), ms);
  };
  useEffect(() => () => window.clearTimeout(resume.current), []);
  const [onScreen, setOnScreen] = useState(false);

  useEffect(() => {
    const el = track.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting), { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (stopped || focused || !onScreen || count < 2) return;
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth";
    const id = window.setInterval(() => {
      const el = track.current;
      if (!el || document.hidden) return;
      const card = el.children[slotRef.current + 1] as HTMLElement | undefined;
      if (card) el.scrollTo({ left: card.offsetLeft - (el.clientWidth - card.offsetWidth) / 2, behavior });
    }, AUTOPLAY_MS);
    return () => window.clearInterval(id);
  }, [stopped, focused, onScreen, count]);

  useEffect(() => {
    const el = track.current;
    if (!el || !count) return;
    let rest: number | undefined;
    const update = () => {
      const cards = [...el.children] as HTMLElement[];
      const mid = el.scrollLeft + el.clientWidth / 2;
      let best = 0;
      cards.forEach((c, i) => {
        const center = c.offsetLeft + c.offsetWidth / 2;
        const off = (center - mid) / el.clientWidth; // -1..1
        c.style.setProperty("--off", off.toFixed(3));
        if (Math.abs(center - mid) < Math.abs(cards[best].offsetLeft + cards[best].offsetWidth / 2 - mid)) best = i;
      });
      slotRef.current = best;
      setIndex(best % count);
    };
    // Moves to the same card of the middle copy; nothing changes on screen
    const recentre = () => {
      const slot = count + (slotRef.current % count);
      if (slot === slotRef.current) return;
      const cards = el.children as HTMLCollectionOf<HTMLElement>;
      el.dataset.jump = "";
      el.scrollTo({ left: el.scrollLeft + cards[slot].offsetLeft - cards[slotRef.current].offsetLeft, behavior: "instant" });
      update();
      void el.offsetWidth; // applies the new tilt before transitions come back
      delete el.dataset.jump;
    };
    const onScroll = () => {
      update();
      window.clearTimeout(rest);
      rest = window.setTimeout(recentre, REST_MS);
    };
    update();
    recentre();
    el.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.clearTimeout(rest);
      el.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", update);
    };
  }, [count]);

  /** `i`: a testimonial; -1 and `count` continue the loop. */
  const go = (i: number) => {
    const el = track.current;
    const card = el?.children[slotRef.current - (slotRef.current % count) + i] as HTMLElement | undefined;
    if (!el || !card) return;
    el.scrollTo({ left: card.offsetLeft - (el.clientWidth - card.offsetWidth) / 2, behavior: "smooth" });
  };

  return (
    <div
      className="relative"
      role="region"
      aria-roledescription="carousel"
      aria-label="Testimonials"
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") { pause(RESUME_MS); go(index + 1); }
        if (e.key === "ArrowLeft") { pause(RESUME_MS); go(index - 1); }
      }}
      onPointerDown={() => pause(RESUME_MS)}
      onPointerMove={(e) => {
        if (e.pointerType === "mouse" && (e.movementX || e.movementY) && (e.target as Element).closest(".tcar-card")) pause(HOVER_MS);
      }}
      // A mouse click also leaves focus on the button; only keyboard focus holds the carousel
      onFocus={(e) => setFocused(e.target.matches(":focus-visible"))}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setFocused(false);
      }}
    >
      <div ref={track} className="tcar-track" tabIndex={0}>
        {Array.from({ length: COPIES }, () => items).flat().map((it, slot) => ({ it, slot, i: slot % count })).map(({ it, slot, i }) => (
          <figure key={slot} aria-hidden={slot < count || slot >= 2 * count || undefined} className="tcar-card" aria-roledescription="slide" aria-label={`${i + 1} of ${items.length}`}>
            <Quote className="size-7 text-brand-fg" aria-hidden />
            <blockquote className="mt-4 text-lg leading-8 text-ink">{it.quote}</blockquote>
            <figcaption className="mt-6 flex items-center gap-3 text-sm">
              <span className="flex size-10 items-center justify-center rounded-full bg-brand-soft font-display font-bold text-brand-fg" aria-hidden>
                {it.name[0]}
              </span>
              <span>
                <span className="block font-semibold">{it.name}</span>
                <span className="text-muted">{it.role}</span>
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
      <div className="mt-8 flex items-center justify-center gap-4">
        <button type="button" onClick={() => go(index - 1)} aria-label="Previous testimonial" className="flex size-10 items-center justify-center rounded-full border border-line bg-surface transition hover:border-brand/50">
          <ChevronLeft className="size-5" />
        </button>
        <div className="flex gap-2">
          {items.map((it, i) => (
            <button key={it.name} type="button" onClick={() => go(i)} aria-label={`Show testimonial ${i + 1}`} aria-current={i === index} className={`h-2 rounded-full transition-all ${i === index ? "w-6 bg-brand" : "w-2 bg-line"}`} />
          ))}
        </div>
        <button type="button" onClick={() => go(index + 1)} aria-label="Next testimonial" className="flex size-10 items-center justify-center rounded-full border border-line bg-surface transition hover:border-brand/50">
          <ChevronRight className="size-5" />
        </button>
      </div>
    </div>
  );
}
