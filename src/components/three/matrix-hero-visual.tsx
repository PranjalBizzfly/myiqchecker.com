"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";

// Three.js is code-split and only fetched in the browser
const MatrixScene = dynamic(() => import("./matrix-scene"), { ssr: false, loading: () => <MatrixFallback /> });

const QUALITY = {
  desktop: { particles: 380, segments: 48, glass: true },
  mobile: { particles: 120, segments: 24, glass: false },
};

function useMedia(query: string) {
  return useSyncExternalStore(
    (cb) => {
      const m = window.matchMedia(query);
      m.addEventListener("change", cb);
      return () => m.removeEventListener("change", cb);
    },
    () => window.matchMedia(query).matches,
    () => false,
  );
}
const noop = () => () => {};
function webglAvailable() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

/** Static SVG matrix: shown before hydration, while three.js loads, or without WebGL. */
export function MatrixFallback() {
  const shapes = ["rect", "diamond", "ring"] as const;
  return (
    <div className="flex size-full items-center justify-center" aria-hidden>
      <svg viewBox="0 0 330 330" className="w-3/4 max-w-sm">
        {Array.from({ length: 9 }, (_, i) => {
          const r = Math.floor(i / 3);
          const c = i % 3;
          const x = 15 + c * 105;
          const y = 15 + r * 105;
          const s = 14 + c * 6;
          const cx = x + 45;
          const cy = y + 45;
          const shape = shapes[r];
          return (
            <g key={i}>
              <rect x={x} y={y} width="90" height="90" rx="12" fill="#151838" fillOpacity="0.6" stroke="#5e6ad2" strokeOpacity="0.6" />
              {i === 8 ? (
                <text x={cx} y={cy + 12} textAnchor="middle" fontSize="34" fill="#cfd6ff" fontFamily="sans-serif">?</text>
              ) : shape === "rect" ? (
                <rect x={cx - s} y={cy - s} width={s * 2} height={s * 2} rx="3" fill="#8e96d8" />
              ) : shape === "diamond" ? (
                <path d={`M${cx} ${cy - s * 1.2}L${cx + s * 1.2} ${cy}L${cx} ${cy + s * 1.2}L${cx - s * 1.2} ${cy}Z`} fill="#7b8cff" />
              ) : null}
              {shape === "ring" && i !== 8 && <circle cx={cx} cy={cy} r={s} fill="none" stroke="#a48bf2" strokeWidth={s * 0.55} />}
            </g>
          );
        })}
      </svg>
    </div>
  );
}

/**
 * Hosts the 3D matrix puzzle: lazy-loads three.js, lowers detail on mobile, stops rendering when
 * off screen, honours prefers-reduced-motion and feeds scroll progress (0→1) to the scene.
 */
export function MatrixHeroVisual() {
  const host = useRef<HTMLDivElement>(null);
  const scroll = useRef(0);
  const [visible, setVisible] = useState(true);
  const reducedMotion = useMedia("(prefers-reduced-motion: reduce)");
  const mobile = useMedia("(max-width: 767px)");
  const canRender = useSyncExternalStore(noop, webglAvailable, () => false);
  // Pause this hero while the first-visit intro overlay is showing (html[data-intro="on"])
  const introOn = useSyncExternalStore(
    (cb) => {
      const mo = new MutationObserver(cb);
      mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-intro"] });
      return () => mo.disconnect();
    },
    () => document.documentElement.dataset.intro === "on",
    () => false,
  );

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { rootMargin: "100px" });
    io.observe(el);
    const onScroll = () => {
      const r = el.getBoundingClientRect();
      scroll.current = Math.min(1, Math.max(0, (window.innerHeight * 0.35 - r.top) / Math.max(1, r.height)));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div ref={host} className="size-full">
      {canRender ? (
        <MatrixScene quality={mobile ? QUALITY.mobile : QUALITY.desktop} scroll={scroll} reducedMotion={reducedMotion} active={visible && !introOn} />
      ) : (
        <MatrixFallback />
      )}
    </div>
  );
}
