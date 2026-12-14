"use client";

import { useSyncExternalStore } from "react";
import { DEMO } from "@/content/demo";
import { OFFERS, type Offer } from "@/content/offers";
import { addDays, dateIn, zonedToUtc } from "./time";

/** Offers whose dates include today in the business time zone. */
export function liveOffers(now: number = Date.now()): Offer[] {
  const today = dateIn(DEMO.timeZone, now);
  return OFFERS.filter((o) => o.start && o.end && o.start <= today && today <= o.end);
}

/** The instant an offer stops: midnight after its end date, business time. */
export const offerEndsAt = (o: Offer) => zonedToUtc(addDays(o.end!, 1), "00:00", DEMO.timeZone);

const fmt = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
export const offerPeriod = (o: Offer) =>
  `${fmt.format(Date.parse(`${o.start}T00:00:00Z`))} – ${fmt.format(Date.parse(`${o.end}T00:00:00Z`))} (${DEMO.timeZoneAbbr})`;

const NONE: Offer[] = [];
let cache: Offer[] = NONE;
let key = "";
const snapshot = () => {
  const next = liveOffers();
  const k = next.map((o) => o.slug).join();
  if (k !== key) {
    key = k;
    cache = next;
  }
  return cache;
};
const subscribe = (notify: () => void) => {
  const t = window.setInterval(notify, 30000);
  return () => window.clearInterval(t);
};

/** Worked out in the browser only, so static HTML can never show an expired offer. */
export const useLiveOffers = () => useSyncExternalStore(subscribe, snapshot, () => NONE);

export const OPEN_OFFERS_EVENT = "open-offers";
export const openOffers = () => window.dispatchEvent(new Event(OPEN_OFFERS_EVENT));
