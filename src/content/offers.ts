/**
 * Campaigns: the ONE place offers are switched on. Titles and descriptions match the /deals pages.
 *
 * `dates` gives the start and end day for a year ("YYYY-MM-DD", both inclusive, business time zone), so
 * campaigns repeat every year without edits. While an offer runs it is shown as live in the footer, on the
 * pricing page and in the offers popup. For a one-off campaign return the same dates for every year.
 * Leave `dates` out until the owner sets them: the offer is then never shown as live or upcoming.
 * `discount` is shown only when filled in with an approved value.
 */
import { addDays, weekday } from "@/lib/time";

export type OfferDates = { start: string; end: string };

/** Fixed calendar days, "MM-DD". An end before the start falls in the next year. */
const yearly = (start: string, end = start) => (y: number): OfferDates => ({ start: `${y}-${start}`, end: `${end < start ? y + 1 : y}-${end}` });

/** The day after US Thanksgiving (the fourth Thursday of November). */
const blackFriday = (y: number) => addDays(`${y}-11-01`, ((4 - weekday(`${y}-11-01`) + 7) % 7) + 22);

/** Western Easter Sunday (Gregorian computus). */
function easterSunday(y: number): string {
  const a = y % 19, b = Math.floor(y / 100), c = y % 100;
  const h = (19 * a + b - Math.floor(b / 4) - Math.floor((b - Math.floor((b + 8) / 25) + 1) / 3) + 15) % 30;
  const l = (32 + 2 * (b % 4) + 2 * Math.floor(c / 4) - h - (c % 4)) % 7;
  const n = h + l - 7 * Math.floor((a + 11 * h + 22 * l) / 451) + 114;
  return `${y}-${String(Math.floor(n / 31)).padStart(2, "0")}-${String((n % 31) + 1).padStart(2, "0")}`;
}

export type OfferTheme =
  | "christmas" | "black-friday" | "cyber" | "singles" | "new-year" | "gift" | "year-end" | "spring" | "love" | "summer"
  | "business" | "anniversary" | "flash" | "lifetime" | "productivity" | "halloween";

export type Offer = {
  slug: string;
  title: string;
  description: string;
  discount?: string;
  dates?: (year: number) => OfferDates;
  ctaLabel: string;
  href: string;
  theme: OfferTheme;
  badge: string;
  /** Open the popup by itself (once per browser session) while this offer is live. */
  autoOpen: boolean;
};

const offer = (slug: string, badge: string, title: string, theme: OfferTheme, description: string, extra: Partial<Offer> = {}): Offer => ({
  slug, badge, title, theme, description, ctaLabel: "See the offer", href: `/deals/${slug}`, autoOpen: true, ...extra,
});

export const OFFERS: Offer[] = [
  offer("christmas", "Christmas", "Christmas IQ Test Gift Offer", "christmas", "Gift a test from a 3-pack this Christmas; credits never expire.", { dates: yearly("12-01", "12-25"), badge: "Holiday Season", ctaLabel: "View Christmas Offer" }),
  offer("new-year", "New Year", "New Year Self-Benchmark Offer", "new-year", "Start the year with a baseline and compare a later attempt.", { dates: yearly("12-31", "01-01") }),
  offer("boxing-day", "Boxing Day", "Boxing Day IQ Test Offer", "gift", "Pick up test credits after Christmas and use them whenever you like.", { dates: yearly("12-26") }),
  offer("year-end-clearance", "Year-End", "Year-End Offer on IQ Test Credits", "year-end", "Stock up before the year closes; credits never expire.", { dates: yearly("12-27", "12-30") }),
  offer("black-friday", "Black Friday", "Black Friday IQ Test Offer", "black-friday", "Buy test credits once and use them over the following months.", { dates: (y) => ({ start: blackFriday(y), end: blackFriday(y) }) }),
  offer("cyber-monday", "Cyber Monday", "Cyber Monday IQ Test Offer", "cyber", "A fully online, picture-based test you can buy and sit from anywhere.", { dates: (y) => ({ start: addDays(blackFriday(y), 3), end: addDays(blackFriday(y), 3) }) }),
  offer("11-11-singles-day", "11.11", "11.11 Singles' Day IQ Test Offer", "singles", "A language-independent test for a day celebrated across Asia.", { dates: yearly("11-11") }),
  offer("halloween", "Halloween", "Halloween IQ Test Offer", "halloween", "No tricks: a fair, picture-based test with transparent scoring.", { dates: yearly("10-31") }),
  offer("valentines-day", "Valentine's Day", "Valentine's Day IQ Test for Two", "love", "A different kind of date night: take a test each and compare kindly.", { dates: yearly("02-14") }),
  offer("easter", "Easter", "Easter IQ Test Offer", "spring", "A quiet holiday break is a good time for a focused 20-minute test.", { dates: (y) => ({ start: addDays(easterSunday(y), -2), end: addDays(easterSunday(y), 1) }) }),
  offer("spring-sale", "Spring Sale", "Spring Sale on IQ Test Credits", "spring", "Refresh your benchmark this spring with a single test or a 3-pack."),
  offer("summer-sale", "Summer Sale", "Summer Sale on IQ Test Credits", "summer", "Use the slower months to take, or retake, the assessment."),
  offer("back-to-business", "Back to Business", "Back-to-Business Team Screening Offer", "business", "Top up a shared credit pool for the next round of hiring."),
  offer("startups-and-small-business", "Startups", "Startup and Small Business Credits Offer", "business", "Consistent, picture-based screening for small teams."),
  offer("world-productivity-day", "Productivity Day", "World Productivity Day Offer", "productivity", "Look at the reasoning skills behind everyday knowledge work.", { dates: yearly("06-20") }),
  offer("anniversary", "Anniversary", "MyIQChecker Anniversary Offer", "anniversary", "Our birthday campaign page for test credits."),
  offer("founders-day", "Founders' Day", "Founders' Day Offer", "anniversary", "The Founders' Day campaign page for test credits."),
  offer("flash-sale", "Flash Sale", "Flash Sale on IQ Test Credits", "flash", "Short campaigns announced on their own page."),
  offer("lifetime-deal", "Lifetime", "The MyIQChecker Lifetime Deal, Explained", "lifetime", "What lifetime value means here: your reports stay and credits never expire.", { autoOpen: false }),
];
