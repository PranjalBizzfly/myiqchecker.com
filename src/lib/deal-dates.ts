/**
 * Which campaigns are live or upcoming on a given day. Pure functions on "YYYY-MM-DD" strings (which compare
 * correctly as text), so the result never depends on the visitor's or the server's time zone.
 * `today` must be the date in the business time zone: see useToday() and businessToday() in ./today.
 */
import { OFFERS, type Offer } from "@/content/offers";
import { addDays } from "@/lib/time";

export type DatedOffer = Offer & { start: string; end: string };
export type DealStatus = "live" | "upcoming";
export type Deal = { offer: DatedOffer; status: DealStatus };

/** The offer with the dates of its current or next run; null without dates. A finished run is never returned. */
export function nextRun(offer: Offer, today: string): DatedOffer | null {
  if (!offer.dates) return null;
  const year = Number(today.slice(0, 4));
  // Last year's run may still be going (New Year crosses 1 January)
  for (const y of [year - 1, year, year + 1]) {
    const { start, end } = offer.dates(y);
    if (start <= end && end >= today) return { ...offer, start, end };
  }
  return null;
}

/** Live campaigns first (ending soonest first), then the next `upcoming` ones by start date. Each offer appears once; unlisted ones never. */
export function currentDeals(today: string, upcoming = 3, offers: Offer[] = OFFERS): Deal[] {
  const runs = offers.filter((o) => o.listed).map((o) => nextRun(o, today)).filter((o): o is DatedOffer => o !== null);
  const live = runs.filter((o) => o.start <= today).sort((a, b) => a.end.localeCompare(b.end));
  const next = runs.filter((o) => o.start > today).sort((a, b) => a.start.localeCompare(b.start)).slice(0, upcoming);
  return [...live.map((offer) => ({ offer, status: "live" as const })), ...next.map((offer) => ({ offer, status: "upcoming" as const }))];
}

/** How far ahead the Deals & Offers page looks: a campaign that has just ended does not come back at once with next year's dates. */
export const UPCOMING_DAYS = 90;

/** The Deals & Offers page: live campaigns, then those starting within UPCOMING_DAYS. */
export const pageDeals = (today: string, offers: Offer[] = OFFERS): Deal[] =>
  currentDeals(today, Infinity, offers).filter((d) => d.offer.start <= addDays(today, UPCOMING_DAYS));

/** The footer's rows: at most two live deals, then the next three. */
export function footerDeals(today: string, offers: Offer[] = OFFERS): Deal[] {
  const rows = currentDeals(today, 3, offers);
  return [...rows.filter((d) => d.status === "live").slice(0, 2), ...rows.filter((d) => d.status === "upcoming")];
}

export const liveOn = (today: string, offers: Offer[] = OFFERS): DatedOffer[] => currentDeals(today, 0, offers).map((d) => d.offer);
