"use client";

import { useEffect, useRef, type ElementType, type ReactNode } from "react";

/**
 * ScrollReveal: fades and lifts content in when it enters the viewport.
 * One IntersectionObserver is shared by every instance. Content is visible without JavaScript
 * (hiding only applies under html.js) and under prefers-reduced-motion (see globals.css).
 */
let shared: IntersectionObserver | null = null;
function observer() {
  if (!shared) {
    shared = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            (e.target as HTMLElement).dataset.reveal = "in";
            shared?.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
  }
  return shared;
}

export function ScrollReveal({
  children,
  as: Tag = "div",
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  as?: ElementType;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = observer();
    io.observe(el);
    return () => io.unobserve(el);
  }, []);
  return (
    <Tag ref={ref} data-reveal="" className={className} style={delay ? { transitionDelay: `${delay}ms` } : undefined}>
      {children}
    </Tag>
  );
}
