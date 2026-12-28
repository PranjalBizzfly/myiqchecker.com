"use client";

import Link from "@/components/link";
import { usePathname } from "next/navigation";
import { toPath } from "@/lib/urls";
import { ArrowRight } from "lucide-react";
import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";

const focusables = (el: HTMLElement | null) => [...(el?.querySelectorAll<HTMLElement>("a[href], button:not([disabled])") ?? [])];

/**
 * Header dropdowns: open on hover, click, tap and keyboard focus. A click right after hover or focus
 * keeps the menu open (only a second click closes it). Escape returns focus to the trigger without
 * reopening, a click outside closes, and Tab moves from the trigger into its panel and back out.
 */
export function useDropdown(panelId: string) {
  const [open, setOpen] = useState<string | null>(null);
  const pinned = useRef(false);
  const timer = useRef(0);
  const quiet = useRef(false);
  const trigger = useRef<HTMLButtonElement | null>(null);
  const root = useRef<HTMLDivElement | null>(null);
  const setRoot = useCallback((el: HTMLDivElement | null) => {
    root.current = el;
  }, []);

  const keep = useCallback(() => window.clearTimeout(timer.current), []);
  const close = useCallback(() => {
    window.clearTimeout(timer.current);
    pinned.current = false;
    setOpen(null);
  }, []);
  // A short grace period, so a wobble of the mouse on the way to the panel doesn't close it
  const closeSoon = useCallback(() => {
    keep();
    timer.current = window.setTimeout(close, 180);
  }, [close, keep]);

  const show = (label: string, el: HTMLButtonElement) => {
    keep();
    trigger.current = el;
    if (open !== label) pinned.current = false;
    setOpen(label);
  };

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) close();
    };
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key !== "Escape") return;
      const inside = root.current?.contains(document.activeElement);
      close();
      if (inside) {
        quiet.current = true;
        trigger.current?.focus();
        quiet.current = false;
      }
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open, close]);

  // One set of handlers for every trigger; the menu is named by data-menu, so nothing runs during render
  const trig = {
    onMouseEnter: (e: { currentTarget: HTMLButtonElement }) => show(e.currentTarget.dataset.menu!, e.currentTarget),
    onFocus: (e: { currentTarget: HTMLButtonElement }) => {
      if (!quiet.current) show(e.currentTarget.dataset.menu!, e.currentTarget);
    },
    onClick: (e: { currentTarget: HTMLButtonElement }) => {
      const label = e.currentTarget.dataset.menu!;
      if (open === label && pinned.current) return close();
      show(label, e.currentTarget);
      pinned.current = true;
    },
    onKeyDown: (e: KeyboardEvent<HTMLButtonElement>) => {
      if (e.key !== "Tab" || e.shiftKey || open !== e.currentTarget.dataset.menu) return;
      const first = focusables(document.getElementById(panelId))[0];
      if (first) {
        e.preventDefault();
        first.focus();
      }
    },
  };

  const panelProps = {
    id: panelId,
    onMouseEnter: keep,
    onKeyDown: (e: KeyboardEvent<HTMLDivElement>) => {
      if (e.key !== "Tab") return;
      const items = focusables(e.currentTarget);
      if (e.shiftKey && document.activeElement === items[0]) {
        e.preventDefault();
        trigger.current?.focus();
      } else if (!e.shiftKey && document.activeElement === items[items.length - 1]) {
        const next = trigger.current?.parentElement?.matches("nav") ? trigger.current.nextElementSibling : trigger.current?.parentElement?.nextElementSibling?.querySelector("button, a");
        if (next instanceof HTMLElement) {
          e.preventDefault();
          close();
          next.focus();
        }
      }
    },
  };

  return { open, setRoot, close, closeSoon, keep, trig, panelProps };
}

/** The ARIA attributes of a dropdown trigger. */
export const triggerAria = (label: string, open: string | null, panelId: string) => ({
  type: "button" as const,
  "data-menu": label,
  "aria-haspopup": true,
  "aria-expanded": open === label,
  "aria-controls": open === label ? panelId : undefined,
});

export type PanelLink = { label: string; href: string | null; external?: boolean };

/** Menu title, number of links and the "View All" pill. */
export function PanelHead({ title, count, href }: { title: string; count: number; href?: string | null }) {
  return (
    <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-line pb-3">
      <p className="flex items-center gap-2 text-base font-bold text-ink">
        {title}
        <span className="rounded-full bg-brand/10 px-2 py-0.5 text-xs font-semibold text-brand-fg">{count} {count === 1 ? "item" : "items"}</span>
      </p>
      {href && (
        <Link href={href} className="inline-flex items-center gap-1.5 rounded-full border border-brand/40 px-4 py-1.5 text-sm font-semibold text-brand-fg hover:bg-brand hover:text-white">
          View All {title} <ArrowRight className="size-4" aria-hidden />
        </Link>
      )}
    </div>
  );
}

/** A menu with a single group: outlined tiles, three across, in a narrower panel. */
export function SingleGroupPanel({ title, href, links, children }: { title: string; href?: string | null; links: PanelLink[]; children?: ReactNode }) {
  const pathname = toPath(usePathname());
  // The current page, or the closest listed page above it (an offer page highlights Deals & Offers)
  const current = links.map((l) => l.href).filter((h): h is string => !!h && (h === pathname || pathname.startsWith(h + "/"))).sort((a, b) => b.length - a.length)[0];
  const tile = "group flex h-full items-center justify-between gap-2 rounded-xl border px-4 py-3 text-sm font-medium transition hover:border-brand hover:text-ink";
  const tone = (href: string | null) => (href && href === current ? "border-brand/50 bg-brand/10 text-brand-fg" : "border-line text-ink-2");
  return (
    <div className="mx-auto max-h-[calc(100dvh-6rem)] w-full max-w-[920px] overflow-y-auto rounded-2xl border border-line bg-surface p-6 shadow-2xl">
      <PanelHead title={title} count={links.length} href={href} />
      <ul className="grid grid-cols-3 gap-3">
        {links.map((l) => {
          const body = (
            <>
              {l.label}
              <ArrowRight className="size-4 shrink-0 -translate-x-1 opacity-0 transition group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:opacity-100" aria-hidden />
            </>
          );
          return (
            <li key={l.label}>
              {!l.href ? <span className={`${tile} ${tone(null)} opacity-60`}>{l.label}</span> : l.external ? <a href={l.href} className={`${tile} ${tone(null)}`}>{body}</a> : <Link href={l.href} aria-current={l.href === pathname ? "page" : undefined} className={`${tile} ${tone(l.href)}`}>{body}</Link>}
            </li>
          );
        })}
      </ul>
      {children}
    </div>
  );
}
