"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";

type T = { name: string; role: string; quote: string };

/** Time each card stays in the centre before the carousel moves on by itself. */
const AUTOPLAY_MS = 3500;
/** After a click, tap or arrow key, autoplay waits this long and then carries on. */
const RESUME_MS = 8000;

/**
 * Perspective carousel of the published testimonials (verbatim). Scroll-snap track with prev/next
 * buttons, keyboard arrows and dots; cards away from the centre tilt back in 3D.
 * It advances by itself every AUTOPLAY_MS and wraps to the first card after the last. Autoplay
 * pauses while the pointer is over it, while anything inside has keyboard focus, while the tab is
 * hidden or the carousel is off screen, waits RESUME_MS after the visitor clicks, taps or uses the
 * arrow keys, and never runs for visitors who prefer reduced motion.
 */
export function TestimonialCarousel({ items }: { items: readonly T[] }) {
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const indexRef = useRef(0);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [stopped, setStoppedNow] = useState(false);
  const resume = useRef<number | undefined>(undefined);
  // An interaction pauses autoplay for RESUME_MS, then it carries on by itself
  const setStopped = (on: boolean) => {
    setStoppedNow(on);
    window.clearTimeout(resume.current);
    if (on) resume.current = window.setTimeout(() => setStoppedNow(false), RESUME_MS);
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
    if (stopped || hovered || focused || !onScreen || items.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      const el = track.current;
      if (!el || document.hidden) return;
      const next = indexRef.current >= items.length - 1 ? 0 : indexRef.current + 1;
      const card = el.children[next] as HTMLElement | undefined;
      if (card) el.scrollTo({ left: card.offsetLeft - (el.clientWidth - card.offsetWidth) / 2, behavior: "smooth" });
    }, AUTOPLAY_MS);
    return () => window.clearInterval(id);
  }, [stopped, hovered, focused, onScreen, items.length]);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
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
      indexRef.current = best;
      setIndex(best);
    };
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const go = (i: number) => {
    const el = track.current;
    if (!el) return;
    const n = Math.max(0, Math.min(items.length - 1, i));
    const card = el.children[n] as HTMLElement;
    el.scrollTo({ left: card.offsetLeft - (el.clientWidth - card.offsetWidth) / 2, behavior: "smooth" });
  };

  return (
    <div
      className="relative"
      role="region"
      aria-roledescription="carousel"
      aria-label="Testimonials"
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") { setStopped(true); go(index + 1); }
        if (e.key === "ArrowLeft") { setStopped(true); go(index - 1); }
      }}
      onPointerDown={() => setStopped(true)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setFocused(false);
      }}
    >
      <div ref={track} className="tcar-track" tabIndex={0}>
        {items.map((it, i) => (
          <figure key={it.name} className="tcar-card" aria-roledescription="slide" aria-label={`${i + 1} of ${items.length}`}>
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
        <button type="button" onClick={() => go(index - 1)} disabled={index === 0} aria-label="Previous testimonial" className="flex size-10 items-center justify-center rounded-full border border-line bg-surface transition hover:border-brand/50 disabled:opacity-40">
          <ChevronLeft className="size-5" />
        </button>
        <div className="flex gap-2">
          {items.map((it, i) => (
            <button key={it.name} type="button" onClick={() => go(i)} aria-label={`Show testimonial ${i + 1}`} aria-current={i === index} className={`h-2 rounded-full transition-all ${i === index ? "w-6 bg-brand" : "w-2 bg-line"}`} />
          ))}
        </div>
        <button type="button" onClick={() => go(index + 1)} disabled={index === items.length - 1} aria-label="Next testimonial" className="flex size-10 items-center justify-center rounded-full border border-line bg-surface transition hover:border-brand/50 disabled:opacity-40">
          <ChevronRight className="size-5" />
        </button>
      </div>
    </div>
  );
}
