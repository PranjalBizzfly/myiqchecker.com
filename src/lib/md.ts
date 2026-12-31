"use client";

/**
 * Master Dashboard (Help + Our Other Products + Site content). md.js is loaded by the one script tag in
 * the root layout; everything here reads what it exposes and falls back to the site's built-in values,
 * so the site looks exactly as before when Master Dashboard is off or unreachable.
 */
import { useEffect, useState } from "react";

export type MdLink = { label: string; url?: string | null; new_tab?: boolean };
export type MdNavItem = MdLink & { children?: MdLink[] };
export type MdButton = MdLink & { primary?: boolean; plain?: boolean };
export type MdSocial = { network: string; label: string; url: string | null; icon: string };
export type MdContent = {
  header?: {
    topbar?: { text?: string; link?: MdLink };
    nav?: MdNavItem[];
    buttons?: MdButton[];
    search_placeholder?: string;
    show_socials?: boolean;
    show_contact?: boolean;
  };
  brand?: { name?: string; tagline?: string; description?: string; banner?: string; copyright?: string; disclaimer?: string; note?: string };
  contact?: { phone?: { code?: string; number?: string }; support_email?: string; sales_email?: string; address?: string; hours?: string };
  groups?: { title: string; links: MdLink[] }[];
  cards?: { title: string; subtitle?: string; badge?: string; eyebrow?: string; url?: string }[];
  payment_groups?: { title?: string; items: { label: string; image?: string }[] }[];
  badges?: string[];
  cta?: { heading?: string; text?: string; button?: MdLink; newsletter?: { placeholder?: string; button?: string; submit_url?: string } };
};
export type MdPage = { title?: string; mode?: "text" | "link" | "action"; html?: string; url?: string; updated?: string };

type MdApi = {
  site?: () => { content?: MdContent; pages?: { slug: string; title?: string; mode?: string; url?: string }[] } | null;
  header?: () => MdContent["header"] | null;
  socials?: () => MdSocial[];
  socialPlacement?: () => string;
  sitePage?: (slug: string) => Promise<MdPage | null>;
  setMode?: (mode: "light" | "dark") => void;
};

declare global {
  interface Window {
    __md?: MdApi;
    __mdMode?: "light" | "dark";
  }
}

const md = () => (typeof window === "undefined" ? undefined : window.__md);

/** Site content from Master Dashboard; re-renders when it changes; `{}` when it is off or unreachable. */
export function useSiteContent(): MdContent {
  const [site, setSite] = useState<ReturnType<NonNullable<MdApi["site"]>>>(null);
  useEffect(() => {
    const on = (e: Event) => setSite((e as CustomEvent).detail || null);
    window.addEventListener("md:site", on);
    const now = md()?.site?.(); // md.js may have loaded first
    if (now) queueMicrotask(() => setSite(now));
    return () => window.removeEventListener("md:site", on);
  }, []);
  return site?.content || {};
}

/** Socials as Master Dashboard orders them (empty until it loads). Re-read on every site change. */
export function useMdSocials() {
  const content = useSiteContent();
  const list = (md()?.socials?.() ?? []).filter((s) => s.network !== "youtube"); // not shown on this site
  const placement = md()?.socialPlacement?.() ?? "brand";
  return { list, placement, content };
}

/** Pages listed in Master Dashboard's Site content (legal and custom). */
export function useMdPages() {
  useSiteContent();
  return md()?.site?.()?.pages ?? [];
}

/** Tells Help which theme is showing. */
export function setMdMode(mode: "light" | "dark") {
  try {
    window.__mdMode = mode;
    md()?.setMode?.(mode);
  } catch {
    /* Master Dashboard never breaks the site */
  }
}

/** One legal page from Master Dashboard, or null (not set, off or unreachable). */
export async function getMdPage(slug: string): Promise<MdPage | null> {
  for (let i = 0; i < 20 && !md()?.sitePage; i++) await new Promise((r) => setTimeout(r, 150));
  try {
    return (await md()?.sitePage?.(slug)) ?? null;
  } catch {
    return null;
  }
}

/** Placeholder text must never reach visitors. */
export const isPlaceholder = (v?: string | null) => !v || /\[placeholder|TODO|example\.com|\+00\s/i.test(v);

/** Master Dashboard's value, else the built-in one; `{year}` becomes `year` (see useToday). */
export function pick(mdValue: string | undefined | null, builtIn: string, year: string) {
  const v = mdValue?.trim() ? mdValue : builtIn;
  return v.replace(/\{year\}/g, year);
}
