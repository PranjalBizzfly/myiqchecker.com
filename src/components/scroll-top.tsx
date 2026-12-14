"use client";

import { ArrowDown, ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";

/** Floating toggle: goes to the bottom from the upper half of a page, back to the top from the lower half. */
export function ScrollToggleButton() {
  const [up, setUp] = useState(false);
  useEffect(() => {
    const on = () => setUp(window.scrollY > (document.documentElement.scrollHeight - window.innerHeight) / 2);
    on();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
    };
  }, []);
  const label = up ? "Go to top" : "Go to bottom";
  const Icon = up ? ArrowUp : ArrowDown;
  return (
    <button
      type="button"
      className="fab fab-scroll"
      data-tip={label}
      aria-label={label}
      onClick={() => window.scrollTo({ top: up ? 0 : document.documentElement.scrollHeight, behavior: "smooth" })}
    >
      <Icon className="size-5" aria-hidden />
    </button>
  );
}
