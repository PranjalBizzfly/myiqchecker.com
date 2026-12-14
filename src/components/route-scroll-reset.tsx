"use client";

import { toPath } from "@/lib/urls";
import { useEffect, useLayoutEffect, useRef } from "react";
import { usePathname } from "next/navigation";

/**
 * Every new page opens at its hero:
 * - Link clicks (forward navigation) jump instantly to the top.
 * - Back/Forward returns to where you were on that page (positions remembered per URL).
 * - #anchor links still scroll to their target; the initial load is left to the browser.
 */
export function RouteScrollReset() {
  const pathname = toPath(usePathname());
  const popped = useRef(false);
  const prevPath = useRef<string | null>(null);
  const positions = useRef(new Map<string, number>());

  useEffect(() => {
    const onPop = () => {
      popped.current = true;
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  // Keep the current page's latest scroll position (read again just before we leave it)
  useEffect(() => {
    const save = () => positions.current.set(pathname, window.scrollY);
    window.addEventListener("scroll", save, { passive: true });
    return () => {
      window.removeEventListener("scroll", save);
    };
  }, [pathname]);

  useLayoutEffect(() => {
    const from = prevPath.current;
    prevPath.current = pathname;
    if (from === null) return; // initial load: the browser handles it

    if (popped.current) {
      // Back/Forward: restore this page's remembered position once the content is tall enough
      popped.current = false;
      const target = positions.current.get(pathname) ?? 0;
      let tries = 0;
      const restore = () => {
        window.scrollTo({ top: target, left: 0, behavior: "instant" });
        // Keep trying for ~1.5s: the returning page may render (and grow tall enough) a few frames later
        if (Math.abs(window.scrollY - target) > 2 && tries++ < 90) requestAnimationFrame(restore);
      };
      restore();
      return;
    }
    if (window.location.hash) return; // in-page anchor target
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);

  return null;
}
