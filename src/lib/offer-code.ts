/**
 * Offer codes: the one place that decides whether a code may lower a price. Plain functions, used by the server
 * (src/app/api/offer-code and get-started), which has the last word, and by the components that show a code.
 */
import { offerCode, OFFERS, type Offer } from "@/content/offers";
import { BASE_PRICES, type PriceKey } from "@/content/pricing";
import { nextRun } from "./deal-dates";
import { offerEndsAt } from "./offer-text";
import { toUrl } from "./urls";

export const PLANS = Object.keys(BASE_PRICES) as PriceKey[];
export const isPlan = (v: unknown): v is PriceKey => typeof v === "string" && (PLANS as string[]).includes(v);

/** A price after a percentage off, rounded to the currency's decimals. */
export const discounted = (amount: number, percent: number, decimals = 2) => {
  const unit = 10 ** decimals;
  return Math.round((amount * unit * (100 - percent)) / 100 + 1e-6) / unit;
};

export type AppliedOffer = { slug: string; code: string; percent: number; start: string; end: string; endsAt: number; prices: Record<PriceKey, { regular: number; offer: number }> };
export type CodeCheck = { ok: true; offer: AppliedOffer } | { ok: false; reason: "upcoming"; start: string } | { ok: false; reason: "unavailable" };

const clean = (code: unknown) => (typeof code === "string" && code.length <= 40 ? code.trim().toUpperCase() : "");

/** Checks a code on `today` (business time zone): only the code of an offer that is live now is accepted. */
export function checkCode(code: unknown, today: string, offers: Offer[] = OFFERS): CodeCheck {
  const wanted = clean(code);
  const offer = wanted ? offers.find((o) => offerCode(o)?.code === wanted) : undefined;
  const run = offer && nextRun(offer, today);
  if (!offer || !run) return { ok: false, reason: "unavailable" };
  if (run.start > today) return { ok: false, reason: "upcoming", start: run.start };
  const { percent } = offerCode(offer)!;
  const prices = Object.fromEntries(PLANS.map((p) => [p, { regular: BASE_PRICES[p], offer: discounted(BASE_PRICES[p], percent) }])) as AppliedOffer["prices"];
  return { ok: true, offer: { slug: offer.slug, code: wanted, percent, start: run.start, end: run.end, endsAt: offerEndsAt(run), prices } };
}

/** Where "Claim Offer" leads: the plans on the pricing page, with the offer's own code. */
export function claimHref(offer: Offer, plan?: PriceKey): string {
  const c = offerCode(offer);
  const q = c && new URLSearchParams({ coupon: c.code, ...(plan && { plan }) });
  return "/pricing" + (q ? "?" + q : "") + "#plans";
}

/** The step to Get Started goes through the server, which checks the code once more. */
export const startHref = (code: string, plan?: PriceKey) => "/api/get-started?" + new URLSearchParams({ ...(plan && { plan }), coupon: code });

/** The address of the Get Started page with the chosen plan and a code that has been checked. */
export function signupUrl(signup: string, plan?: PriceKey, code?: string): string {
  const url = new URL(signup);
  if (plan) url.searchParams.set("plan", plan);
  if (code) url.searchParams.set("coupon", code);
  return url.href;
}

/** The pricing page to return to when a code is refused: the one the visitor came from, in their language. */
export function pricingUrl(referer: string | null, code: string): string {
  let path = toUrl("/pricing");
  try {
    // Only the path is used, so the visitor always stays on this site
    const from = new URL(referer ?? "").pathname.split("/").filter(Boolean);
    if (from.length === 3 && from[2] === "pricing" && from.every((p) => p === "pricing" || /^[a-z]{2,3}$/.test(p))) path = "/" + from.join("/");
  } catch {
    /* no or unreadable referer: the plain address */
  }
  return path + "?" + new URLSearchParams({ coupon: code }) + "#plans";
}
