"use client";

import { useLayoutEffect } from "react";
import { Moon, Sun } from "lucide-react";
import { setMdMode } from "@/lib/md";

/** Flips between light and dark and remembers the choice. */
export function ThemeToggle() {
  // If React has to rebuild the document after a hydration error, <html> loses the theme the head script set
  useLayoutEffect(() => {
    const root = document.documentElement;
    if (root.dataset.theme) return;
    let dark = false;
    try { dark = localStorage.getItem("theme") === "dark"; } catch { /* storage blocked: light, the default */ }
    root.dataset.theme = dark ? "dark" : "light";
  }, []);
  function toggle() {
    const root = document.documentElement;
    const current =
      root.dataset.theme ?? (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    const next = current === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    setMdMode(next);
    try {
      localStorage.setItem("theme", next);
    } catch {
      /* storage blocked: the choice lasts for this page view only */
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Switch between light and dark theme"
      title="Switch theme"
      className="flex size-9 items-center justify-center rounded-full border border-line bg-surface text-ink-2 transition hover:border-brand/50 hover:text-brand-fg"
    >
      {/* Icons are swapped with CSS so server and client markup always match */}
      <Sun className="theme-icon-sun size-4" aria-hidden />
      <Moon className="theme-icon-moon size-4" aria-hidden />
    </button>
  );
}

/**
 * Runs before first paint: marks JS as available (enables scroll reveals) and applies the stored
 * theme. Light is the default; visitors can switch to dark with the toggle.
 */
export const THEME_INIT_SCRIPT = `document.documentElement.classList.add("js");try{if(location.pathname==="/"&&!sessionStorage.getItem("myiq-intro-seen"))document.documentElement.classList.add("intro-pending")}catch(e){}try{var t=localStorage.getItem("theme");document.documentElement.dataset.theme=t==="dark"?"dark":"light"}catch(e){document.documentElement.dataset.theme="light"}`;

/** Runs after THEME_INIT_SCRIPT: tells Master Dashboard's Help which theme the page starts in. */
export const MD_MODE_INIT_SCRIPT = `window.__mdMode=document.documentElement.dataset.theme==="light"?"light":"dark";`;
