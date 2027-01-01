/**
 * Deals & Offers: the ONE place campaigns are defined. The footer, the offers popup, the pricing section, the
 * Deals & Offers page and every offer page read this list; the long page texts sit beside it in corp/deals.ts,
 * which must have an entry for every slug here (the compiler checks it).
 *
 * `dates` gives the start and end day for a year ("YYYY-MM-DD", both inclusive, business time zone), so
 * campaigns repeat every year without edits. An offer is never marked live or upcoming by hand: the status is
 * worked out from these dates (src/lib/deal-dates.ts), so an offer cannot stay "live" after it ends.
 * Codes and discounts are in OFFER_CODES below; they reach the public site only when OFFER_CODES_APPROVED is true.
 *
 * A campaign without dates (null) has its page, but is not listed anywhere until dates are filled in here.
 */
import { addDays, weekday } from "@/lib/time";
import { DEALS_PATH } from "@/lib/nav";

export type OfferDates = { start: string; end: string };

/** Fixed calendar days, "MM-DD". An end before the start falls in the next year. */
const yearly = (start: string, end = start) => (year: number): OfferDates => ({ start: `${year}-${start}`, end: `${end < start ? year + 1 : year}-${end}` });

/** The day after US Thanksgiving (the fourth Thursday of November). */
const blackFriday = (year: number) => addDays(`${year}-11-01`, ((4 - weekday(`${year}-11-01`) + 7) % 7) + 22);

/** Western Easter Sunday (Gregorian computus). */
function easterSunday(year: number): string {
  const a = year % 19, b = Math.floor(year / 100), c = year % 100;
  const h = (19 * a + b - Math.floor(b / 4) - Math.floor((b - Math.floor((b + 8) / 25) + 1) / 3) + 15) % 30;
  const l = (32 + 2 * (b % 4) + 2 * Math.floor(c / 4) - h - (c % 4)) % 7;
  const n = h + l - 7 * Math.floor((a + 11 * h + 22 * l) / 451) + 114;
  return `${year}-${String(Math.floor(n / 31)).padStart(2, "0")}-${String((n % 31) + 1).padStart(2, "0")}`;
}

export type OfferTheme = "christmas" | "boxing-day" | "year-end" | "new-year" | "love" | "easter"
  | "productivity" | "halloween" | "singles" | "black-friday" | "cyber" | "spring" | "summer" | "business" | "startup" | "anniversary" | "founders" | "flash" | "lifetime" | "secret";

export type OfferSlug = "christmas_offer" | "boxing_day_offer" | "year_end_clearance" | "new_year_offer" | "valentines_day_offer" | "easter_offer"
  | "world_productivity_day_offer" | "halloween_offer" | "singles_day_offer" | "black_friday_offer" | "cyber_monday_offer" | "spring_sale" | "summer_sale" | "back_to_business_offer" | "startups_and_small_business_offer" | "anniversary_offer" | "founders_day_offer" | "flash_sale" | "lifetime_deal" | "secret_deal";

export type Offer = {
  slug: OfferSlug;
  /** Short name for the footer, breadcrumb, search and site map */
  name: string;
  title: string;
  description: string;
  /** null: not scheduled, so never live, upcoming or listed */
  dates: ((year: number) => OfferDates) | null;
  ctaLabel: string;
  href: string;
  theme: OfferTheme;
  badge: string;
  /** false: the page has its dates and countdown, but no list shows it (offers for invited users) */
  listed: boolean;
  /** Open the popup by itself (once per page load) while this offer is live. */
  autoOpen: boolean;
};

const offer = (slug: OfferSlug, name: string, title: string, theme: OfferTheme, description: string, dates: Offer["dates"], extra: Partial<Offer> = {}): Offer => ({
  slug, name, badge: name, title, theme, description, dates, ctaLabel: "See the offer", href: `${DEALS_PATH}/${slug}`, autoOpen: true, listed: true, ...extra,
});

export const OFFERS: Offer[] = [
  offer("christmas_offer", "Christmas", "Christmas IQ Test Gift Offer", "christmas", "Gift a test from a 3-pack this Christmas; credits never expire.", yearly("12-01", "12-25"), { badge: "Holiday Season", ctaLabel: "View Christmas Offer" }),
  offer("boxing_day_offer", "Boxing Day", "Boxing Day IQ Test Offer", "boxing-day", "Pick up test credits after Christmas and use them whenever you like.", yearly("12-26")),
  offer("year_end_clearance", "Year-End Clearance", "Year-End Offer on IQ Test Credits", "year-end", "Stock up before the year closes; credits never expire.", yearly("12-27", "12-30"), { badge: "Year-End" }),
  offer("new_year_offer", "New Year", "New Year Self-Benchmark Offer", "new-year", "Start the year with a baseline and compare a later attempt.", yearly("12-31", "01-01")),
  offer("valentines_day_offer", "Valentine's Day", "Valentine's Day IQ Test for Two", "love", "A different kind of date night: take a test each and compare kindly.", yearly("02-14")),
  offer("easter_offer", "Easter", "Easter IQ Test Offer", "easter", "A quiet holiday break is a good time for a focused 20-minute test.", (year) => ({ start: addDays(easterSunday(year), -2), end: addDays(easterSunday(year), 1) })),
  offer("world_productivity_day_offer", "World Productivity Day", "World Productivity Day Offer", "productivity", "Look at the reasoning skills behind everyday knowledge work.", yearly("06-20"), { badge: "Productivity Day" }),
  offer("halloween_offer", "Halloween", "Halloween IQ Test Offer", "halloween", "No tricks: a fair, picture-based test with transparent scoring.", yearly("10-31")),
  offer("singles_day_offer", "11.11 Singles' Day", "11.11 Singles' Day IQ Test Offer", "singles", "A language-independent test for a day celebrated across Asia.", yearly("11-11"), { badge: "11.11" }),
  offer("black_friday_offer", "Black Friday", "Black Friday IQ Test Offer", "black-friday", "Buy test credits once and use them over the following months.", (year) => ({ start: blackFriday(year), end: blackFriday(year) })),
  offer("cyber_monday_offer", "Cyber Monday", "Cyber Monday IQ Test Offer", "cyber", "A fully online, picture-based test you can buy and sit from anywhere.", (year) => ({ start: addDays(blackFriday(year), 3), end: addDays(blackFriday(year), 3) })),
  offer("spring_sale", "Spring Sale", "Spring Sale on IQ Test Credits", "spring", "Refresh your benchmark this spring with a single test or a 3-pack.", yearly("03-01", "03-14")),
  offer("summer_sale", "Summer Sale", "Summer Sale on IQ Test Credits", "summer", "Use the slower months to take, or retake, the assessment.", yearly("07-01", "07-15")),
  offer("back_to_business_offer", "Back to Business", "Back-to-Business Team Screening Offer", "business", "Top up a shared credit pool for the next round of hiring.", yearly("09-01", "09-15")),
  offer("startups_and_small_business_offer", "Startups & Small Business", "Startup and Small Business Credits Offer", "startup", "Consistent, picture-based screening for small teams.", yearly("01-15", "01-31"), { badge: "Startups" }),
  offer("anniversary_offer", "Anniversary", "MyIQChecker Anniversary Offer", "anniversary", "Our birthday campaign page for test credits.", yearly("10-10", "10-16")),
  offer("founders_day_offer", "Founders' Day", "Founders' Day Offer", "founders", "The Founders' Day campaign page for test credits.", yearly("05-10", "05-12")),
  offer("flash_sale", "Flash Sale", "Flash Sale on IQ Test Credits", "flash", "Short campaigns announced on their own page.", yearly("08-08", "08-09")),
  offer("lifetime_deal", "Lifetime Deal", "The MyIQChecker Lifetime Deal, Explained", "lifetime", "What lifetime value means here: your reports stay and credits never expire.", yearly("02-20", "02-28"), { badge: "Lifetime" }),
  offer("secret_deal", "Secret Deal", "Secret Deal", "secret", "For invited users only; the terms come with your invitation.", yearly("06-05", "06-07"), { listed: false, autoOpen: false }),
];

/** Pages of invitation-only campaigns and of campaigns without dates: reachable by their address, left out of every list, the search and the sitemap. */
export const UNLISTED_PATHS = new Set(OFFERS.filter((o) => !o.listed || !o.dates).map((o) => o.href));

/**
 * Each offer's own code and its percentage off the regular price of the paid plans (single test and 3-pack).
 * DRAFT VALUES, not yet approved by the owner. Before setting OFFER_CODES_APPROVED to true, create the same code with
 * the same percentage and dates in the live app, which charges the customer. Until then the public site shows no code
 * and no lower price; `next dev` (or a build with NEXT_PUBLIC_OFFER_CODES=preview) shows the drafts for testing.
 * An offer without an entry has no code: the Secret Deal's terms come with its invitation.
 */
export const OFFER_CODES_APPROVED: boolean = false;
export const OFFER_CODES: Partial<Record<OfferSlug, { code: string; percent: number }>> = {
  christmas_offer: { code: "XMAS25", percent: 25 },
  boxing_day_offer: { code: "BOXING20", percent: 20 },
  year_end_clearance: { code: "YEAREND30", percent: 30 },
  new_year_offer: { code: "NEWYEAR25", percent: 25 },
  startups_and_small_business_offer: { code: "STARTUP20", percent: 20 },
  valentines_day_offer: { code: "LOVE15", percent: 15 },
  lifetime_deal: { code: "LIFETIME20", percent: 20 },
  spring_sale: { code: "SPRING15", percent: 15 },
  easter_offer: { code: "EASTER15", percent: 15 },
  founders_day_offer: { code: "FOUNDERS20", percent: 20 },
  world_productivity_day_offer: { code: "FOCUS15", percent: 15 },
  summer_sale: { code: "SUMMER15", percent: 15 },
  flash_sale: { code: "FLASH30", percent: 30 },
  back_to_business_offer: { code: "BUSINESS20", percent: 20 },
  anniversary_offer: { code: "BIRTHDAY25", percent: 25 },
  halloween_offer: { code: "SPOOKY15", percent: 15 },
  singles_day_offer: { code: "SINGLES11", percent: 11 },
  black_friday_offer: { code: "BLACK40", percent: 40 },
  cyber_monday_offer: { code: "CYBER35", percent: 35 },
};
const codesOn = OFFER_CODES_APPROVED || process.env.NODE_ENV === "development" || process.env.NEXT_PUBLIC_OFFER_CODES === "preview";

/** The offer's code and discount, or null when it has none that may be shown. */
export const offerCode = (o: { slug: OfferSlug }) => (codesOn && OFFER_CODES[o.slug]) || null;

export const offerBySlug = (slug: string) => OFFERS.find((o) => o.slug === slug);
