/**
 * Campaigns: the ONE place offers are switched on. Titles and descriptions match the /deals pages.
 *
 * An offer is live only while today (in the business time zone) is between `start` and `end`
 * ("YYYY-MM-DD", both inclusive). Leave them empty until the owner approves real dates: nothing is
 * shown as live, counted or auto-opened. `discount` is shown only when filled in with an approved value.
 */
export type OfferTheme =
  | "christmas" | "black-friday" | "cyber" | "singles" | "new-year" | "gift" | "year-end" | "spring" | "love" | "summer"
  | "business" | "anniversary" | "flash" | "lifetime" | "productivity";

export type Offer = {
  slug: string;
  title: string;
  description: string;
  discount?: string;
  start?: string;
  end?: string;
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
  offer("christmas", "Christmas", "Christmas IQ Test Gift Offer", "christmas", "Gift a test from a 3-pack this Christmas; credits never expire.", { start: "2026-12-01", end: "2026-12-31", badge: "Holiday Season", ctaLabel: "View Christmas Offer" }),
  offer("new-year", "New Year", "New Year Self-Benchmark Offer", "new-year", "Start the year with a baseline and compare a later attempt."),
  offer("boxing-day", "Boxing Day", "Boxing Day IQ Test Offer", "gift", "Pick up test credits after Christmas and use them whenever you like."),
  offer("year-end-clearance", "Year-End", "Year-End Offer on IQ Test Credits", "year-end", "Stock up before the year closes; credits never expire."),
  offer("black-friday", "Black Friday", "Black Friday IQ Test Offer", "black-friday", "Buy test credits once and use them over the following months."),
  offer("cyber-monday", "Cyber Monday", "Cyber Monday IQ Test Offer", "cyber", "A fully online, picture-based test you can buy and sit from anywhere."),
  offer("11-11-singles-day", "11.11", "11.11 Singles' Day IQ Test Offer", "singles", "A language-independent test for a day celebrated across Asia."),
  offer("valentines-day", "Valentine's Day", "Valentine's Day IQ Test for Two", "love", "A different kind of date night: take a test each and compare kindly."),
  offer("easter", "Easter", "Easter IQ Test Offer", "spring", "A quiet holiday break is a good time for a focused 20-minute test."),
  offer("spring-sale", "Spring Sale", "Spring Sale on IQ Test Credits", "spring", "Refresh your benchmark this spring with a single test or a 3-pack."),
  offer("summer-sale", "Summer Sale", "Summer Sale on IQ Test Credits", "summer", "Use the slower months to take, or retake, the assessment."),
  offer("back-to-business", "Back to Business", "Back-to-Business Team Screening Offer", "business", "Top up a shared credit pool for the next round of hiring."),
  offer("startups-and-small-business", "Startups", "Startup and Small Business Credits Offer", "business", "Consistent, picture-based screening for small teams."),
  offer("world-productivity-day", "Productivity Day", "World Productivity Day Offer", "productivity", "Look at the reasoning skills behind everyday knowledge work."),
  offer("anniversary", "Anniversary", "MyIQChecker Anniversary Offer", "anniversary", "Our birthday campaign page for test credits."),
  offer("founders-day", "Founders' Day", "Founders' Day Offer", "anniversary", "The Founders' Day campaign page for test credits."),
  offer("flash-sale", "Flash Sale", "Flash Sale on IQ Test Credits", "flash", "Short campaigns announced on their own page."),
  offer("lifetime-deal", "Lifetime", "The MyIQChecker Lifetime Deal, Explained", "lifetime", "What lifetime value means here: your reports stay and credits never expire.", { autoOpen: false }),
];
