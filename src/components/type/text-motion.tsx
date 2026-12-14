"use client";

import { toPath } from "@/lib/urls";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * TextMotion: the one piece of client JavaScript behind the animated typography system.
 *
 * 1. Observes every view-triggered text block ([data-tm-trigger="view"]) with a single shared
 *    IntersectionObserver and sets data-tm-in when it scrolls in.
 * 2. Progressive enhancement for all 300 pages: headings, paragraphs, list items, quotes and
 *    figure captions inside <main> (never the footer) that are BELOW the fold get a light, category-aware
 *    reveal (data-tm-auto). Anything already on screen is left untouched, so nothing ever flickers
 *    from visible to hidden.
 * 3. Cursor-responsive tilt for headings marked data-tm-tilt (fine pointers only, one listener).
 *
 * Nothing runs under prefers-reduced-motion: html.tm-on is never set, so every hidden state in
 * typography.css is inactive and all text renders immediately.
 */

const AUTO_SELECTOR = [
  "main h2",
  "main h3",
  "main p",
  "main li",
  "main blockquote",
  "main figcaption",
  "main dt",
  "main dd",
  // The footer is deliberately NOT here: hundreds of footer items stayed invisible until an observer
  // revealed them, so a fast scroll showed an empty footer. It is plain, instantly readable HTML.
].join(",");

// Regions that already run their own motion, are interactive, or must never be delayed
const SKIP = "footer, .tm, .tilt-card, .tm-block, .tm-scroll, [data-tm-skip], nav, details, .p3-flip, svg, [aria-hidden='true'], [role='dialog'], form, .intro-root, [data-reveal] [data-reveal]";

const MAX_AUTO = 600;

function autoKind(el: HTMLElement): string {
  const tag = el.tagName;
  if (tag === "H2") return "h2";
  if (tag === "H3") return "h3";
  if (tag === "BLOCKQUOTE") return "quote";
  return "p";
}

export function TextMotion() {
  const pathname = toPath(usePathname());

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const html = document.documentElement;
    const vh = window.innerHeight;

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          (e.target as HTMLElement).setAttribute("data-tm-in", "go");
          io.unobserve(e.target);
        }
      },
      // No inset: text at the very bottom of the page (footer legal line) must still be able to reveal
      { rootMargin: "0px", threshold: 0 },
    );

    // 1. Explicit view-triggered components: reveal on-screen ones now (same frame), observe the rest
    document.querySelectorAll<HTMLElement>("[data-tm-trigger='view']:not([data-tm-in])").forEach((el) => {
      const r = el.getBoundingClientRect();
      // Already on screen at hydration: show as-is, so nothing flashes from visible to hidden
      if (r.top < vh && r.bottom > 0) el.setAttribute("data-tm-in", "seen");
      else io.observe(el);
    });

    // 2. Auto-enhance below-the-fold text across every page
    let count = 0;
    const siblingIndex = new Map<Element, number>();
    document.querySelectorAll<HTMLElement>(AUTO_SELECTOR).forEach((el) => {
      // Already marked on an earlier run (React dev double-effect, route change) but never revealed:
      // re-observe it, otherwise it would stay hidden forever.
      if (el.hasAttribute("data-tm-auto")) {
        if (!el.hasAttribute("data-tm-in")) io.observe(el);
        return;
      }
      if (count >= MAX_AUTO || el.closest(SKIP)) return;
      // Nested matches (a <p> inside an <li>) animate with their parent
      if (el.parentElement?.closest("[data-tm-auto]")) return;
      const r = el.getBoundingClientRect();
      if (r.width === 0 || r.height === 0 || r.top < vh) return;
      const parent = el.parentElement;
      const idx = parent ? (siblingIndex.get(parent) ?? 0) : 0;
      if (parent) siblingIndex.set(parent, idx + 1);
      el.style.setProperty("--tm-ai", String(Math.min(idx, 6)));
      el.setAttribute("data-tm-auto", autoKind(el));
      io.observe(el);
      count++;
    });

    html.classList.add("tm-on");
    return () => io.disconnect();
  }, [pathname]);

  // 3. Cursor-responsive heading tilt
  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;
    let raf = 0;
    let active: HTMLElement | null = null;
    const onMove = (e: PointerEvent) => {
      const target = (e.target as Element | null)?.closest?.<HTMLElement>("[data-tm-tilt]") ?? null;
      if (active && active !== target) {
        active.style.removeProperty("--tm-rx");
        active.style.removeProperty("--tm-ry");
      }
      active = target;
      if (!target) return;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = target.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        target.style.setProperty("--tm-ry", `${(x * 6).toFixed(2)}deg`);
        target.style.setProperty("--tm-rx", `${(-y * 5).toFixed(2)}deg`);
      });
    };
    document.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      document.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return null;
}
