"use client";

import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";

/** Floating back-to-top button; appears after the visitor scrolls down. */
export function ScrollTopButton() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => setShow(window.scrollY > 600);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <button
      type="button"
      aria-label="Back to top"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className={`fixed bottom-24 right-5 sm:right-6 z-40 flex size-12 items-center justify-center rounded-full border border-line bg-surface text-brand-fg shadow-lg transition-all hover:-translate-y-1 hover:border-brand ${show ? "opacity-100" : "pointer-events-none translate-y-3 opacity-0"}`}
    >
      <ArrowUp className="size-5" />
    </button>
  );
}
