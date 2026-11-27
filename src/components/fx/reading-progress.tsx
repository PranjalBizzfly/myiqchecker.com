"use client";

import { useEffect, useRef } from "react";

/** Thin progress bar for long articles; updates a CSS variable, so it causes no React re-renders. */
export function ReadingProgress() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let raf = 0;
    const update = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const h = document.documentElement.scrollHeight - window.innerHeight;
        ref.current?.style.setProperty("--p", String(h > 0 ? Math.min(1, window.scrollY / h) : 0));
      });
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", update);
    };
  }, []);
  return <div ref={ref} className="read-progress" aria-hidden />;
}
