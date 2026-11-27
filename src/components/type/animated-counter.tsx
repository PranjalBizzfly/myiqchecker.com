"use client";

import { useEffect, useRef } from "react";

/**
 * AnimatedCounter: counts up to a number when it scrolls into view.
 * - Server HTML always contains the final value (SEO, no-JS, screen readers).
 * - Only counts if it starts below the fold, so a visible number never jumps back to zero.
 * - Monospace tabular digits plus a reserved min-width: no layout shift while counting.
 * - Writes textContent directly in a rAF loop: no React re-renders.
 * - Waits for the homepage intro to finish before starting.
 */
export function AnimatedCounter({
  value,
  from = 0,
  decimals = 0,
  prefix = "",
  suffix = "",
  duration = 1400,
  className = "",
}: {
  value: number;
  from?: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const fmt = (v: number) => `${prefix}${v.toFixed(decimals)}${suffix}`;
  const final = fmt(value);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = el.getBoundingClientRect();
    if (r.top < window.innerHeight && r.bottom > 0) return; // already visible: keep the final value
    el.textContent = fmt(from);
    let raf = 0;
    const run = () => {
      const t0 = performance.now();
      const tick = (now: number) => {
        const p = Math.min(1, (now - t0) / duration);
        const eased = 1 - Math.pow(2, -10 * p); // easeOutExpo
        el.textContent = p >= 1 ? final : fmt(from + (value - from) * eased);
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        el.setAttribute("data-counted", "");
        run();
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      el.textContent = final;
    };
  }, [value, from, decimals, prefix, suffix, duration]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <span ref={ref} className={`tm-num ${className}`} style={{ minWidth: `${final.length}ch` }}>
      {final}
    </span>
  );
}
