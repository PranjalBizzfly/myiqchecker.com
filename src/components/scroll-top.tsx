"use client";

import { ArrowDown, ArrowUp } from "lucide-react";

/** Floating pair of round buttons: one scrolls to the top of the page, the other to the bottom. */
export function ScrollToggleButton() {
  const go = (top: boolean) => window.scrollTo({ top: top ? 0 : document.documentElement.scrollHeight, behavior: "smooth" });
  return (
    <div className="fab-scroll" role="group" aria-label="Scroll page">
      <button type="button" className="fab fab-step" aria-label="Go to top" onClick={() => go(true)}>
        <ArrowUp className="size-5" aria-hidden />
      </button>
      <button type="button" className="fab fab-step" aria-label="Go to bottom" onClick={() => go(false)}>
        <ArrowDown className="size-5" aria-hidden />
      </button>
    </div>
  );
}
