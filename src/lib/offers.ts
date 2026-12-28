"use client";

import { useSyncExternalStore } from "react";
import { liveOn, type DatedOffer } from "./deal-dates";
import { businessToday } from "./today";

/** Offers whose dates include today in the business time zone. */
export const liveOffers = (now: number = Date.now()): DatedOffer[] => liveOn(businessToday(now));

const NONE: DatedOffer[] = [];
let cache: DatedOffer[] = NONE;
let key = "";
const snapshot = () => {
  const next = liveOffers();
  const k = next.map((o) => o.slug + o.start).join();
  if (k !== key) {
    key = k;
    cache = next;
  }
  return cache;
};
const every = (ms: number) => (notify: () => void) => {
  const t = window.setInterval(notify, ms);
  return () => window.clearInterval(t);
};
const subscribe = every(30000);
const eachSecond = every(1000);

/** Worked out in the browser only, so static HTML can never show an expired offer. */
export const useLiveOffers = () => useSyncExternalStore(subscribe, snapshot, () => NONE);

/** Seconds since 1970, ticking; 0 in static HTML and the first browser render. */
export const useNowSeconds = () => useSyncExternalStore(eachSecond, () => Math.floor(Date.now() / 1000), () => 0);

export const OPEN_OFFERS_EVENT = "open-offers";
export const openOffers = () => window.dispatchEvent(new Event(OPEN_OFFERS_EVENT));
