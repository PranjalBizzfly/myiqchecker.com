"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

const Scene3D = dynamic(() => import("./mq-scene3d"), { ssr: false });

/** Loads the WebGL scene only when near the viewport, pauses off-screen, renders one still frame for reduced motion, CSS fallback without WebGL. */
export function MqScene({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  const [vis, setVis] = useState(false);
  const [env, setEnv] = useState<{ gl: boolean; still: boolean; mobile: boolean } | null>(null);

  useEffect(() => {
    let gl = false;
    try {
      const c = document.createElement("canvas");
      gl = !!(c.getContext("webgl2") || c.getContext("webgl"));
    } catch {}
    const mq = matchMedia("(max-width: 768px)");
    const upd = () => setEnv({ gl, still: matchMedia("(prefers-reduced-motion: reduce)").matches, mobile: mq.matches });
    upd();
    mq.addEventListener("change", upd);
    return () => mq.removeEventListener("change", upd);
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const a = new IntersectionObserver(([e]) => setNear(e.isIntersecting), { rootMargin: "600px" });
    const b = new IntersectionObserver(([e]) => setVis(e.isIntersecting), { rootMargin: "60px" });
    a.observe(el);
    b.observe(el);
    return () => (a.disconnect(), b.disconnect());
  }, []);

  return (
    <div ref={ref} className={`mq-scene ${className}`} aria-hidden="true">
      {env?.gl && near ? <Scene3D active={vis} still={env.still} mobile={env.mobile} /> : <div className="mq-scene-fallback" />}
    </div>
  );
}
