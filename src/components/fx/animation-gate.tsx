"use client";

import { toPath } from "@/lib/urls";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Performance: marks every <section>, <footer> and [data-anim] block that is off screen with
 * `data-offscreen`, and CSS pauses all animations inside it. With many CSS-3D layers per page,
 * only what the visitor can see keeps animating.
 */
export function AnimationGate() {
  const pathname = toPath(usePathname());
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const el = e.target as HTMLElement;
          if (e.isIntersecting) delete el.dataset.offscreen;
          else el.dataset.offscreen = "";
        }
      },
      { rootMargin: "150px 0px" },
    );
    document.querySelectorAll("main section, footer, [data-anim]").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);
  return null;
}
