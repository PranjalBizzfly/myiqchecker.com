"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";

type T = { name: string; role: string; quote: string };

/**
 * Perspective carousel of the published testimonials (verbatim). Scroll-snap track with prev/next
 * buttons, keyboard arrows and dots; cards away from the centre tilt back in 3D.
 */
export function TestimonialCarousel({ items }: { items: readonly T[] }) {
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);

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
        if (e.key === "ArrowRight") go(index + 1);
        if (e.key === "ArrowLeft") go(index - 1);
      }}
    >
      <div ref={track} className="tcar-track" tabIndex={0}>
        {items.map((t, i) => (
          <figure key={t.name} className="tcar-card" aria-roledescription="slide" aria-label={`${i + 1} of ${items.length}`}>
            <Quote className="size-7 text-brand-fg" aria-hidden />
            <blockquote className="mt-4 text-lg leading-8 text-ink">{t.quote}</blockquote>
            <figcaption className="mt-6 flex items-center gap-3 text-sm">
              <span className="flex size-10 items-center justify-center rounded-full bg-brand-soft font-display font-bold text-brand-fg" aria-hidden>
                {t.name[0]}
              </span>
              <span>
                <span className="block font-semibold">{t.name}</span>
                <span className="text-muted">{t.role}</span>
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
          {items.map((t, i) => (
            <button key={t.name} type="button" onClick={() => go(i)} aria-label={`Show testimonial ${i + 1}`} aria-current={i === index} className={`h-2 rounded-full transition-all ${i === index ? "w-6 bg-brand" : "w-2 bg-line"}`} />
          ))}
        </div>
        <button type="button" onClick={() => go(index + 1)} disabled={index === items.length - 1} aria-label="Next testimonial" className="flex size-10 items-center justify-center rounded-full border border-line bg-surface transition hover:border-brand/50 disabled:opacity-40">
          <ChevronRight className="size-5" />
        </button>
      </div>
    </div>
  );
}
