"use client";

import { Fragment, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { createPortal } from "react-dom";

/* Small shared pieces for /myiqchecker: scroll reveal, typing headings, the click-to-enlarge lightbox, pointer tilt. */

const reducedMotion = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Fade and rise on scroll. Visible by default; only blocks that start below the fold are hidden until seen. */
export function Reveal({ children, delay = 0, className = "", as: Tag = "div" }: { children: ReactNode; delay?: number; className?: string; as?: "div" | "li" | "article" }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || reducedMotion() || el.getBoundingClientRect().top < window.innerHeight * 0.92) return;
    el.dataset.rv = "wait";
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.dataset.rv = "in"; io.disconnect(); } }, { rootMargin: "0px 0px -8% 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const Any = Tag as "div";
  return <Any ref={ref as React.RefObject<HTMLDivElement>} className={`mq-rv ${className}`} style={{ "--d": `${delay}ms` } as CSSProperties}>{children}</Any>;
}

/** Typing heading: full text in the HTML (no layout jump), typed with CSS in under a second; headings below the fold wait until seen. */
export function Typed({ text, accent }: { text: string; accent?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const words = text.split(" ").filter(Boolean);
  const acc = accent ? accent.split(" ").filter(Boolean) : [];
  const total = [...words, ...acc].reduce((n, w) => n + w.length, 0);
  const step = Math.min(40, 800 / Math.max(1, total));
  const all = [...words, ...acc];
  const starts = all.map((_, i) => all.slice(0, i).reduce((a, w) => a + w.length, 0));
  useEffect(() => {
    const el = ref.current;
    if (!el || el.getBoundingClientRect().top < window.innerHeight) return;
    el.classList.add("mq-tt-wait");
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.classList.remove("mq-tt-wait"); io.disconnect(); } });
    io.observe(el);
    return () => { io.disconnect(); el.classList.remove("mq-tt-wait"); };
  }, [text, accent]);
  return (
    <span ref={ref}>
      <span className="sr-only">{[text, accent].filter(Boolean).join(" ")}</span>
      <span aria-hidden="true">
        {words.map((w, i) => (
          <Fragment key={i}>
            <span className="mq-tt-w">{[...w].map((c, j) => <span key={j} className="mq-tt-c" style={{ animationDelay: `${Math.round((starts[i] + j) * step)}ms` }}>{c}</span>)}</span>{" "}
          </Fragment>
        ))}
        {acc.map((w, i) => {
          const d = Math.round(starts[words.length + i] * step);
          return <Fragment key={`a${i}`}><span className="mq-tt-w mq-tt-c" style={{ animationDelay: `${d}ms` }}><span className="mq-grad">{w}</span></span>{" "}</Fragment>;
        })}
      </span>
    </span>
  );
}

/** Wraps a panel so a click (or Enter) opens it larger. Esc or a click closes it. */
export function Zoom({ label, big, children }: { label: string; big: ReactNode; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", k);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", k); document.body.style.overflow = prev; };
  }, [open]);
  return (
    <>
      <div role="button" tabIndex={0} className="mq-zoom" aria-label={`Enlarge: ${label}`} onClick={() => setOpen(true)} onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), setOpen(true))}>
        {children}
        <span className="mq-zoom-hint" aria-hidden="true">Click to enlarge</span>
      </div>
      {open && createPortal(
        <div className="mq-lightbox" role="dialog" aria-modal="true" aria-label={label} onClick={() => setOpen(false)}>
          <button type="button" className="mq-lightbox-x" aria-label="Close">×</button>
          <div className="mq-lightbox-body" onClick={(e) => e.stopPropagation()}>{big}</div>
        </div>,
        document.body,
      )}
    </>
  );
}

/** 3D tilt with a light glow that follows the pointer (mouse only). */
export function Tilt({ children, className = "", max = 8 }: { children: ReactNode; className?: string; max?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <div
      ref={ref}
      className={`mq-tilt ${className}`}
      onPointerMove={(e) => {
        const el = ref.current;
        if (!el || e.pointerType !== "mouse" || reducedMotion()) return;
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
        el.style.setProperty("--ry", `${x * max}deg`);
        el.style.setProperty("--rx", `${-y * max}deg`);
        el.style.setProperty("--gx", `${(x + 0.5) * 100}%`);
        el.style.setProperty("--gy", `${(y + 0.5) * 100}%`);
      }}
      onPointerLeave={() => { ref.current?.style.setProperty("--rx", "0deg"); ref.current?.style.setProperty("--ry", "0deg"); }}
    >
      {children}
    </div>
  );
}

export const scrollToId = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: reducedMotion() ? "auto" : "smooth", block: "start" });
