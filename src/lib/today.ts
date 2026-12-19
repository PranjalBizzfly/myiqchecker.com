"use client";

import { useSyncExternalStore } from "react";
import { DEMO } from "@/content/demo";
import { dateIn } from "./time";

/** Today's date (YYYY-MM-DD) in the business time zone (IST), whatever the visitor's clock zone is. */
export const businessToday = (now: number = Date.now()) => dateIn(DEMO.timeZone, now);

/** The day the site was built; next.config.ts writes it into both the server and the browser code. */
const BUILD_DATE = process.env.SITE_BUILD_DATE || businessToday();

const subscribe = (notify: () => void) => {
  const t = window.setInterval(notify, 30000);
  return () => window.clearInterval(t);
};

/**
 * Pages are static, so their HTML carries the build date. The first browser render uses that same date (no
 * hydration mismatch), then React switches to the real date, and again at midnight on a page left open.
 */
export const useToday = () => useSyncExternalStore(subscribe, () => businessToday(), () => BUILD_DATE);

const never = () => () => {};
/** False in static HTML and the first browser render, true afterwards. */
export const useHydrated = () => useSyncExternalStore(never, () => true, () => false);
