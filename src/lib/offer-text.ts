/** An offer's dates and instants. Plain functions, for Server and Client Components. */
import { DEMO } from "@/content/demo";
import { t } from "@/content/deal-texts";
import { offerCode, type Offer } from "@/content/offers";
import type { DatedOffer } from "./deal-dates";
import { addDays, zonedToUtc } from "./time";

/** The instant an offer starts: midnight on its first day, business time. */
export const offerStartsAt = (o: DatedOffer) => zonedToUtc(o.start, "00:00", DEMO.timeZone);
/** The instant an offer stops: midnight after its end date, business time. */
export const offerEndsAt = (o: DatedOffer) => zonedToUtc(addDays(o.end, 1), "00:00", DEMO.timeZone);

const fmt = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
/** An offer's first and last day ("1 Dec 2026") and the business time zone's abbreviation. */
export const offerPeriod = (o: DatedOffer) => ({ start: fmt.format(Date.parse(`${o.start}T00:00:00Z`)), end: fmt.format(Date.parse(`${o.end}T00:00:00Z`)), zone: DEMO.timeZoneAbbr });

/** An offer's visible texts (src/content/offers.ts). */
export function offerText(o: Offer) {
  const code = offerCode(o);
  return { name: o.name, title: o.title, description: o.description, badge: o.badge, cta: o.ctaLabel, discount: code ? t("deals.percentOff", { percent: code.percent }) : undefined };
}
