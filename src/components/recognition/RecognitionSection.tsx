"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Section wrapper. Content is visible by default (no JavaScript needed). After hydration, sections that are
 * still below the screen get data-js="wait" and are revealed with a stagger when they scroll into view.
 */
export function RecognitionSection({ id, eyebrow, title, intro, tone = "plain", children }: { id: string; eyebrow?: string; title: string; intro?: string; tone?: "plain" | "alt"; children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.85) return;
    el.dataset.js = "wait";
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.dataset.js = "in"; io.disconnect(); } }, { rootMargin: "0px 0px -12% 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <section ref={ref} id={id} className={`rc-section rc-tone-${tone}`} aria-labelledby={`${id}-h`}>
      <div className="rc-wrap">
        <header className="rc-section-head">
          {eyebrow && <p className="rc-eyebrow"><span aria-hidden="true" />{eyebrow}</p>}
          <h2 id={`${id}-h`}>{title}</h2>
          {intro && <p className="rc-intro">{intro}</p>}
        </header>
        {children}
      </div>
    </section>
  );
}
