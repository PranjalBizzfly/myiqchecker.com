"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import type { Topic } from "../illustrations/topics";

const TopicScene = dynamic(() => import("./topic-scenes"), { ssr: false });

const LABELS: Record<Topic, string> = {
  matrix: "Matrix reasoning", pattern: "Pattern recognition", abstract: "Abstract reasoning", symmetry: "Symmetry",
  sequence: "Visual sequencing", rotation: "Spatial reasoning", memory: "Working memory", timer: "Timed · 20 minutes",
  logic: "Premises to conclusion", bell: "Normal distribution · mean 100", reliability: "Consistency of measurement",
  validity: "Abilities and a general factor", timeline: "A century of measurement", credits: "Credit pool",
  coins: "Local currency pricing", network: "API & webhooks", invites: "Invite · reserve · test",
  roles: "Owner · staff · viewers", shield: "Privacy & security", report: "10-page report", compare: "Attempt vs attempt",
  people: "People, not just numbers",
};

const noop = () => () => {};
function webglAvailable() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}
function subscribeMotion(cb: () => void) {
  const m = window.matchMedia("(prefers-reduced-motion: reduce)");
  m.addEventListener("change", cb);
  return () => m.removeEventListener("change", cb);
}

/** Framed, interactive 3D mockup for a page hero. Falls back to the SVG illustration without WebGL. */
export function Hero3D({ topic, seed, fallback }: { topic: Topic; seed: string; fallback: ReactNode }) {
  const host = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(true);
  const canRender = useSyncExternalStore(noop, webglAvailable, () => false);
  const reducedMotion = useSyncExternalStore(subscribeMotion, () => window.matchMedia("(prefers-reduced-motion: reduce)").matches, () => false);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setActive(e.isIntersecting), { rootMargin: "80px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  if (!canRender) return <>{fallback}</>;
  return (
    <div ref={host} className="hero-3d relative aspect-[5/4] w-full overflow-hidden rounded-3xl border border-white/10 bg-[radial-gradient(circle_at_50%_40%,rgba(111,124,255,0.18),transparent_70%)] shadow-2xl shadow-black/40">
      <p className="absolute left-5 top-4 z-10 text-[10px] font-semibold uppercase tracking-[0.18em] text-muted">{LABELS[topic]}</p>
      <TopicScene topic={topic} seed={seed} reducedMotion={reducedMotion} active={active} />
    </div>
  );
}
