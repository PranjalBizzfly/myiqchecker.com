# Deals & Offers: implementation guide for any website

This guide builds a complete Deals & Offers section: 20 deal landing pages, one All Deals page, and live and upcoming deals in the footer, pricing page and popup. Dates switch every deal on and off automatically, every year.

The **system** (dates, addresses, page structure, behaviour) is the same on every website. The **content and look** (words, prices, product pictures, colours, fonts) must come from the website you are working on.

## Contents

1. [How to use this guide](#1-how-to-use-this-guide)
2. [Rules that must not be broken](#2-rules-that-must-not-be-broken)
3. [Step 1: study the website and fill in its profile](#3-step-1-study-the-website-and-fill-in-its-profile)
4. [What to build](#4-what-to-build)
5. [The 20 deals and their dates](#5-the-20-deals-and-their-dates)
6. [How live and upcoming work](#6-how-live-and-upcoming-work)
7. [Core code](#7-core-code)
8. [The All Deals page](#8-the-all-deals-page)
9. [The deal landing page](#9-the-deal-landing-page)
10. [Writing the content for this website](#10-writing-the-content-for-this-website)
11. [Colours and design](#11-colours-and-design)
12. [Footer, header, pricing page and popup](#12-footer-header-pricing-page-and-popup)
13. [Addresses, redirects and SEO](#13-addresses-redirects-and-seo)
14. [Screen sizes, accessibility and speed](#14-screen-sizes-accessibility-and-speed)
15. [Websites not built with Next.js](#15-websites-not-built-with-nextjs)
16. [Tests](#16-tests)
17. [Mistakes to avoid](#17-mistakes-to-avoid)
18. [Final checklist](#18-final-checklist)

---

## 1. How to use this guide

1. Copy this file into the website's project, for example as `docs/deals-offers-implementation-guide.md`.
2. Open that project in Claude Code, or give the file to the developer.
3. Paste this request:

```text
Read docs/deals-offers-implementation-guide.md completely and implement it in this website.

First study this website and fill in the profile in section 3 from its real content:
product, prices, plans, buttons, colours, fonts, header, footer and languages.
Then build all 20 deal landing pages, the All Deals page, and the footer, header,
pricing and popup parts, following this website's own design and code style.

Do not copy text, prices, colours or product details from any other website.
Do not invent discounts, coupon codes, reviews, ratings or statistics.
Run the tests in section 16 and the checklist in section 18, then show me the
result, the full date table and anything you could not confirm.
Do not commit or push until I say so.
```

Work in this order: profile, data and dates, date tests, All Deals page, one complete landing page, the other 19, then footer, header, pricing and popup, then the final checks. Finish and check one landing page before making the rest.

## 2. Rules that must not be broken

1. **Use this website's own identity.** Its colours, fonts, buttons, header, logo and tone. Deal pages do not get separate colour themes: Christmas is not green and Halloween is not orange.
2. **Never invent facts.** No made-up discounts, coupon codes, prices, reviews, user counts, awards or "only 3 left" messages. Leave the discount empty until the owner approves one.
3. **Status comes only from dates.** Nobody marks a deal live or upcoming by hand.
4. **One list of deals.** The footer, popup, pricing page, All Deals page and landing pages all read the same file.
5. **All 20 pages always exist.** A deal that is not listed today still opens from its own link.
6. **The All Deals page always exists**, even on a day with no live deal.
7. **Lists show only live deals and deals starting in the next 90 days.** The footer is the one exception (section 12).
8. **Do not break what works.** Do not change form field names, option values, hidden fields, API requests, tracking or checkout links.
9. **Follow the project's own rules**, such as `CLAUDE.md`, `AGENTS.md`, its translation system and its code style. Where they conflict with an example here, the project's rules win.

## 3. Step 1: study the website and fill in its profile

Read the real pages and code, then fill in this table. Write "not found" rather than guessing, and ask the owner about anything important that is missing.

| Item | Where to look | This website |
|---|---|---|
| Brand name | Logo, footer, page titles | |
| What it sells, in one sentence | Home page | |
| Who buys it | Home page, solutions pages | |
| Main features (4 to 7) | Features or product pages | |
| How it works (3 to 5 steps) | How it works, onboarding | |
| Plans, prices and currency | Pricing page or its data file | |
| Billing type | Pricing page: one-off, monthly, yearly, quote only | |
| Real saving, if any | Pricing page: yearly plan, bundle or pack | |
| Free trial or free plan | Pricing page | |
| Refund and cancellation rules | Refund policy, terms | |
| Main button: text and link | Header | |
| Second button: text and link | Header, home page | |
| Sales or demo link | Contact page | |
| API or integrations page | Navigation (may not exist) | |
| Approved reviews | Home page (may not exist) | |
| Existing FAQ | FAQ page | |
| Brand colours, light and dark | CSS variables, Tailwind theme | |
| Fonts | Layout or CSS | |
| Reusable components | Button, container, card, breadcrumb, FAQ | |
| Header and footer files | Layout | |
| Existing deals pages and addresses | Routes, sitemap | |
| Languages | Translation files, routing | |
| Business time zone | Contact page; ask if unclear | |
| Framework, version and hosting | `package.json`, config | |

**Dates to ask the owner for:** the real company anniversary and Founders' Day. If they are unknown, use the suggested dates in section 5 and say clearly that they are placeholders.

## 4. What to build

| Part | Address or place | What it shows |
|---|---|---|
| All Deals page | `/pricing/deals_and_offers` | The live deal with a countdown, then deals starting within 90 days |
| 20 landing pages | `/pricing/deals_and_offers/<deal_slug>` | One deal plus the whole product |
| Pricing page section | `/pricing` | The live deal, the next three, and "See All Offers" |
| Header menu | Under Pricing | A "Deals & Offers" link |
| Full footer | Every normal page | Live deal, next three, "See All Offers" |
| Short footer | Deal landing pages only | A few links; no deals column |
| Popup and gift button | Every normal page | Live deals only, with a link to all deals |
| Redirects | Old addresses | Any old deal address goes to its new one |
| Sitemap and site search | | All Deals page and every public deal |

If the website has no pricing page, use `/deals_and_offers`. Keep it in one constant (`DEALS_PATH`) so it can be changed in one place.

## 5. The 20 deals and their dates

Dates include both the first and the last day, and repeat every year.

| # | Deal | Slug | Dates every year | Scene and icon idea |
|---|---|---|---|---|
| 1 | Startups & Small Business | `startups_and_small_business_offer` | 15–31 January | A rocket takes off |
| 2 | Valentine's Day | `valentines_day_offer` | 14 February | An envelope opens and two hearts meet |
| 3 | Lifetime Deal | `lifetime_deal` | 20–28 February | The things you keep fan out |
| 4 | Spring Sale | `spring_sale` | 1–14 March | A tulip opens |
| 5 | Easter | `easter_offer` | Good Friday to Easter Monday (moves) | A painted egg opens in the grass |
| 6 | Founders' Day | `founders_day_offer` | 10–12 May (placeholder) | A house with pillars stands up |
| 7 | Secret Deal | `secret_deal` | 5–7 June, **not listed** | A curtain opens |
| 8 | World Productivity Day | `world_productivity_day_offer` | 20 June | The columns of a day fill up |
| 9 | Summer Sale | `summer_sale` | 1–15 July | The sun rises over waves |
| 10 | Flash Sale | `flash_sale` | 8–9 August | A lightning bolt splits |
| 11 | Back to Business | `back_to_business_offer` | 1–15 September | A briefcase opens |
| 12 | Anniversary | `anniversary_offer` | 10–16 October (placeholder) | The top of a cake lifts |
| 13 | Halloween | `halloween_offer` | 31 October | The lid lifts off a pumpkin |
| 14 | 11.11 Singles' Day | `singles_day_offer` | 11 November | Four number ones rise |
| 15 | Black Friday | `black_friday_offer` | Day after US Thanksgiving (moves) | A ticket comes out of a shopping bag |
| 16 | Cyber Monday | `cyber_monday_offer` | Monday after Black Friday (moves) | A laptop opens |
| 17 | Christmas | `christmas_offer` | 1–25 December | The lid lifts off a gift box in the snow |
| 18 | Boxing Day | `boxing_day_offer` | 26 December | A stack of parcels slides apart |
| 19 | Year-End Clearance | `year_end_clearance` | 27–30 December | A vault door swings open |
| 20 | New Year | `new_year_offer` | 31 December – 1 January | A calendar page turns from 31 to 1 |

- **Secret Deal** is by invitation. Its page has dates and a countdown, but it stays out of every list, the search, the sitemap and the popup.
- **Overlap:** in some years, such as 2030, Cyber Monday falls inside the Christmas offer. Both are then live, and the one ending first comes first.
- **Changing a date** means editing one line in the deals file. Check afterwards that it does not overlap another deal.
- **Fit the deal to the business.** If a deal makes no sense for this website (for example, no lifetime purchase exists), do not promise it. Explain honestly what lasts, or ask the owner whether to leave that page out.

## 6. How live and upcoming work

| Situation | Result |
|---|---|
| Today is between the start and end dates | **Live**, countdown says "Ends in" |
| The deal starts in the next 90 days | **Upcoming**, countdown says "Starts in" |
| The deal starts in more than 90 days | Not listed; its page still opens |
| The deal has ended | Its next date is next year's, so it leaves the list until 90 days before |
| Nothing is live | The page says so and still shows the upcoming deals |
| Deal without dates or not public | Never listed; its page still opens |

- **Why 90 days:** without a limit, Christmas would come back on 26 December as "Upcoming, December next year", which looks like a mistake.
- **Time zone:** a day starts and ends at midnight in the *business* time zone, not the visitor's. The examples use `Asia/Kolkata` (India). Set the one from the profile.
- **Order:** live deals first, the one ending soonest on top. Then upcoming deals, the nearest first.

### Old static pages must never show an old deal as live

Many websites create their HTML at build time, and that HTML can be weeks old. So:

1. The HTML and the first browser render both use the **build date**, with no Live or Upcoming label and no running clock.
2. Straight afterwards, the browser switches to the **real date** and shows the labels and countdown.
3. The date is checked every 30 seconds, so a page left open changes at midnight.

This also prevents the React "hydration mismatch" error. The website does not need to be rebuilt when a deal starts or ends.

## 7. Core code

This code is TypeScript and React. The first file has no dependencies, so it works in any JavaScript project. Change the file paths and the text to fit the website.

### 7.1 `src/lib/deals-core.ts`: deals and dates

Replace every title and description marked `TODO` with text about this website's product.

```ts
/** Deals & Offers: the ONE place deals are defined. Status is worked out from the dates, never set by hand. */
export const DEALS_PATH = "/pricing/deals_and_offers";
/** Deals start and end at midnight in this time zone. */
export const BUSINESS_TIME_ZONE = "Asia/Kolkata"; // TODO: this website's business time zone
export const BUSINESS_ZONE_LABEL = "IST"; // TODO
/** How far ahead the lists look: a deal that has just ended does not come back at once with next year's dates. */
export const UPCOMING_DAYS = 90;

// ── Calendar helpers. Days are "YYYY-MM-DD" text, which compares correctly with < and >. ──
export const addDays = (day: string, n: number): string =>
  new Date(Date.parse(`${day}T00:00:00Z`) + n * 86400000).toISOString().slice(0, 10);
const weekday = (day: string) => new Date(`${day}T00:00:00Z`).getUTCDay();

function clockIn(zone: string, at: number) {
  const f = new Intl.DateTimeFormat("en-US", { timeZone: zone, hourCycle: "h23", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit" });
  const p = Object.fromEntries(f.formatToParts(at).map((x) => [x.type, x.value]));
  return { y: +p.year, m: +p.month, d: +p.day, h: +p.hour % 24, min: +p.minute };
}

/** Today's day in the business time zone, whatever the visitor's clock says. */
export function businessToday(now: number = Date.now()): string {
  const p = clockIn(BUSINESS_TIME_ZONE, now);
  return `${p.y}-${String(p.m).padStart(2, "0")}-${String(p.d).padStart(2, "0")}`;
}

/** The instant a day begins in the business time zone (safe across daylight saving changes). */
export function dayStartsAt(day: string): number {
  const [y, m, d] = day.split("-").map(Number);
  const wall = Date.UTC(y, m - 1, d);
  const offset = (at: number) => {
    const p = clockIn(BUSINESS_TIME_ZONE, at);
    return Date.UTC(p.y, p.m - 1, p.d, p.h, p.min) - Math.floor(at / 60000) * 60000;
  };
  return wall - offset(wall - offset(wall));
}

// ── Dates that repeat every year ──
export type DealDates = { start: string; end: string };

/** Fixed days, "MM-DD". An end before the start falls in the next year. */
const yearly = (start: string, end = start) => (year: number): DealDates =>
  ({ start: `${year}-${start}`, end: `${end < start ? year + 1 : year}-${end}` });

/** The day after US Thanksgiving (the fourth Thursday of November). */
const blackFriday = (year: number) => addDays(`${year}-11-01`, ((4 - weekday(`${year}-11-01`) + 7) % 7) + 22);

/** Western Easter Sunday. */
function easterSunday(year: number): string {
  const a = year % 19, b = Math.floor(year / 100), c = year % 100;
  const h = (19 * a + b - Math.floor(b / 4) - Math.floor((b - Math.floor((b + 8) / 25) + 1) / 3) + 15) % 30;
  const l = (32 + 2 * (b % 4) + 2 * Math.floor(c / 4) - h - (c % 4)) % 7;
  const n = h + l - 7 * Math.floor((a + 11 * h + 22 * l) / 451) + 114;
  return `${year}-${String(Math.floor(n / 31)).padStart(2, "0")}-${String((n % 31) + 1).padStart(2, "0")}`;
}

// ── The deals ──
export type Deal = {
  slug: string;
  /** Short name: footer, breadcrumb, search */
  name: string;
  title: string;
  description: string;
  /** Only an approved discount, for example "20% off yearly plans". Leave it out otherwise. */
  discount?: string;
  /** null: no dates yet, so the deal is in no list */
  dates: ((year: number) => DealDates) | null;
  /** false: the page works, but no list shows it (deals for invited users) */
  listed: boolean;
  /** Open the popup by itself while this deal is live */
  autoOpen: boolean;
  href: string;
};

const deal = (slug: string, name: string, title: string, description: string, dates: Deal["dates"], extra: Partial<Deal> = {}): Deal =>
  ({ slug, name, title, description, dates, listed: true, autoOpen: true, href: `${DEALS_PATH}/${slug}`, ...extra });

export const DEALS: Deal[] = [
  deal("christmas_offer", "Christmas", "TODO", "TODO", yearly("12-01", "12-25")),
  deal("boxing_day_offer", "Boxing Day", "TODO", "TODO", yearly("12-26")),
  deal("year_end_clearance", "Year-End Clearance", "TODO", "TODO", yearly("12-27", "12-30")),
  deal("new_year_offer", "New Year", "TODO", "TODO", yearly("12-31", "01-01")),
  deal("startups_and_small_business_offer", "Startups & Small Business", "TODO", "TODO", yearly("01-15", "01-31")),
  deal("valentines_day_offer", "Valentine's Day", "TODO", "TODO", yearly("02-14")),
  deal("lifetime_deal", "Lifetime Deal", "TODO", "TODO", yearly("02-20", "02-28")),
  deal("spring_sale", "Spring Sale", "TODO", "TODO", yearly("03-01", "03-14")),
  deal("easter_offer", "Easter", "TODO", "TODO", (y) => ({ start: addDays(easterSunday(y), -2), end: addDays(easterSunday(y), 1) })),
  deal("founders_day_offer", "Founders' Day", "TODO", "TODO", yearly("05-10", "05-12")), // placeholder dates: ask the owner
  deal("secret_deal", "Secret Deal", "TODO", "TODO", yearly("06-05", "06-07"), { listed: false, autoOpen: false }),
  deal("world_productivity_day_offer", "World Productivity Day", "TODO", "TODO", yearly("06-20")),
  deal("summer_sale", "Summer Sale", "TODO", "TODO", yearly("07-01", "07-15")),
  deal("flash_sale", "Flash Sale", "TODO", "TODO", yearly("08-08", "08-09")),
  deal("back_to_business_offer", "Back to Business", "TODO", "TODO", yearly("09-01", "09-15")),
  deal("anniversary_offer", "Anniversary", "TODO", "TODO", yearly("10-10", "10-16")), // placeholder dates: ask the owner
  deal("halloween_offer", "Halloween", "TODO", "TODO", yearly("10-31")),
  deal("singles_day_offer", "11.11 Singles' Day", "TODO", "TODO", yearly("11-11")),
  deal("black_friday_offer", "Black Friday", "TODO", "TODO", (y) => ({ start: blackFriday(y), end: blackFriday(y) })),
  deal("cyber_monday_offer", "Cyber Monday", "TODO", "TODO", (y) => ({ start: addDays(blackFriday(y), 3), end: addDays(blackFriday(y), 3) })),
];

export const dealBySlug = (slug: string) => DEALS.find((d) => d.slug === slug);
/** Pages to leave out of the sitemap, the site search and every list. */
export const UNLISTED_PATHS = new Set(DEALS.filter((d) => !d.listed || !d.dates).map((d) => d.href));

// ── Live and upcoming ──
export type DatedDeal = Deal & { start: string; end: string };
export type DealStatus = "live" | "upcoming";
export type DealRow = { deal: DatedDeal; status: DealStatus };

/** The deal with the dates of its current or next run. A finished run is never returned. */
export function nextRun(d: Deal, today: string): DatedDeal | null {
  if (!d.dates) return null;
  const year = Number(today.slice(0, 4));
  // Last year's run may still be going: New Year crosses 1 January
  for (const y of [year - 1, year, year + 1]) {
    const { start, end } = d.dates(y);
    if (start <= end && end >= today) return { ...d, start, end };
  }
  return null;
}

/** Live deals (ending soonest first), then the next `upcoming` ones by start date. */
export function currentDeals(today: string, upcoming = 3, deals: Deal[] = DEALS): DealRow[] {
  const runs = deals.filter((d) => d.listed).map((d) => nextRun(d, today)).filter((d): d is DatedDeal => d !== null);
  const live = runs.filter((d) => d.start <= today).sort((a, b) => a.end.localeCompare(b.end));
  const next = runs.filter((d) => d.start > today).sort((a, b) => a.start.localeCompare(b.start)).slice(0, upcoming);
  return [...live.map((d) => ({ deal: d, status: "live" as const })), ...next.map((d) => ({ deal: d, status: "upcoming" as const }))];
}

/** The All Deals page and the pricing section: live deals, then those starting within UPCOMING_DAYS. */
export const pageDeals = (today: string, deals: Deal[] = DEALS): DealRow[] =>
  currentDeals(today, Infinity, deals).filter((r) => r.deal.start <= addDays(today, UPCOMING_DAYS));

/** The footer: at most two live deals, then the next three. */
export function footerDeals(today: string, deals: Deal[] = DEALS): DealRow[] {
  const rows = currentDeals(today, 3, deals);
  return [...rows.filter((r) => r.status === "live").slice(0, 2), ...rows.filter((r) => r.status === "upcoming")];
}

/** The countdown's target: the end of a live deal (midnight after its last day) or the start of an upcoming one. */
export const countdownTarget = ({ deal: d, status }: DealRow) => dayStartsAt(status === "live" ? addDays(d.end, 1) : d.start);

const fmt = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
/** "14 Feb 2027 (IST)" or "1 Mar 2027 – 14 Mar 2027 (IST)" */
export const dealPeriod = (d: DatedDeal) => {
  const [a, b] = [d.start, d.end].map((x) => fmt.format(Date.parse(`${x}T00:00:00Z`)));
  return `${a === b ? a : `${a} – ${b}`} (${BUSINESS_ZONE_LABEL})`;
};
```

### 7.2 `src/components/deals/deals.tsx`: lists, status and countdown

Replace the plain `<a>` tags and class names with the website's own link, button and card components. If the website is translated, take every visible word from its translation files.

```tsx
"use client";

import { useSyncExternalStore } from "react";
import {
  businessToday, countdownTarget, currentDeals, dealBySlug, dealPeriod, DEALS_PATH, footerDeals, nextRun, pageDeals,
  type DealRow, type DealStatus,
} from "@/lib/deals-core";

// ── The date: the build day in the HTML and first render, then the real day ──
const BUILD_DATE = process.env.SITE_BUILD_DATE || businessToday();
const every = (ms: number) => (notify: () => void) => {
  const timer = window.setInterval(notify, ms);
  return () => window.clearInterval(timer);
};
const halfMinute = every(30000);
const second = every(1000);
const never = () => () => {};
export const useToday = () => useSyncExternalStore(halfMinute, () => businessToday(), () => BUILD_DATE);
/** False in the HTML and first render, true once the browser's real date is in use. */
export const useKnown = () => useSyncExternalStore(never, () => true, () => false);
/** Seconds since 1970; 0 until the browser takes over. */
export const useNowSeconds = () => useSyncExternalStore(second, () => Math.floor(Date.now() / 1000), () => 0);

/** One deal's own dates and status, for its page. It also works for a deal that no list shows. */
export function useDeal(slug: string): { row: DealRow | null; known: boolean } {
  const today = useToday();
  const known = useKnown();
  const deal = dealBySlug(slug);
  const run = deal ? nextRun(deal, today) : null;
  return { row: run && { deal: run, status: run.start <= today ? "live" : "upcoming" }, known };
}

// ── Parts ──
export function StatusPill({ status }: { status: DealStatus }) {
  return <span className="deal-pill" data-status={status}>{status === "live" ? "Live" : "Upcoming"}</span>;
}

export function Countdown({ row }: { row: DealRow }) {
  const now = useNowSeconds();
  const left = Math.max(0, Math.floor(countdownTarget(row) / 1000) - now);
  const label = row.status === "live" ? "Ends in" : "Starts in";
  const cells = [["Days", Math.floor(left / 86400)], ["Hours", Math.floor(left / 3600) % 24], ["Mins", Math.floor(left / 60) % 60], ["Secs", left % 60]] as const;
  return (
    <div className="deal-count" role="timer" aria-label={label}>
      <p>{label}</p>
      <div>{cells.map(([unit, n]) => <span key={unit}><b>{now ? String(n).padStart(2, "0") : "--"}</b><small>{unit}</small></span>)}</div>
    </div>
  );
}

/** Status, dates and countdown for the top of a deal page. */
export function DealStatusBlock({ slug }: { slug: string }) {
  const { row, known } = useDeal(slug);
  if (!row) return null;
  return (
    <div style={{ visibility: known ? "visible" : "hidden" }}>
      <StatusPill status={row.status} /> <span>Valid {dealPeriod(row.deal)}</span>
      <Countdown row={row} />
    </div>
  );
}

function DealCard({ row, known }: { row: DealRow; known: boolean }) {
  return (
    <a href={row.deal.href} className="deal-card" data-deal={row.deal.slug}>
      {known && <StatusPill status={row.status} />}
      <strong>{row.deal.title}</strong>
      <span>{row.deal.description}</span>
      {row.deal.discount && <em>{row.deal.discount}</em>}
      <small>Valid {dealPeriod(row.deal)}</small>
      <span className="deal-link">See the offer</span>
    </a>
  );
}

function Grid({ rows, known }: { rows: DealRow[]; known: boolean }) {
  return <ul className="deal-grid">{rows.map((r) => <li key={r.deal.slug}><DealCard row={r} known={known} /></li>)}</ul>;
}

/** The All Deals page (no limit) and the pricing page section (upcoming={3}). */
export function DealsList({ upcoming = Infinity }: { upcoming?: number }) {
  const rows = pageDeals(useToday());
  const known = useKnown();
  const live = rows.filter((r) => r.status === "live");
  const next = rows.filter((r) => r.status === "upcoming").slice(0, upcoming);
  if (!known) return <Grid rows={[...live, ...next]} known={false} />;
  return (
    <>
      <h2>Live Offers</h2>
      {live.length === 0 && <p>No campaign is running today. Regular pricing applies.</p>}
      {live.map((r) => (
        <article key={r.deal.slug} className="deal-live">
          <div>
            <StatusPill status="live" />
            <h3>{r.deal.title}</h3>
            <p>{r.deal.description}</p>
            {r.deal.discount && <p><strong>{r.deal.discount}</strong></p>}
            <p>Valid {dealPeriod(r.deal)}</p>
            <a href={r.deal.href} className="deal-button">See the offer</a>
          </div>
          <Countdown row={r} />
        </article>
      ))}
      {next.length > 0 && <h2>Upcoming Offers</h2>}
      <Grid rows={next} known />
    </>
  );
}

/** Five other deals at the bottom of a deal page. */
export function RelatedDeals({ slug }: { slug: string }) {
  const rows = currentDeals(useToday(), Infinity).filter((r) => r.deal.slug !== slug).slice(0, 5);
  return <Grid rows={rows} known={useKnown()} />;
}

/** The footer column. */
export function FooterDeals() {
  const rows = footerDeals(useToday());
  const known = useKnown();
  return (
    <>
      <ul>{rows.map((r) => <li key={r.deal.slug}><a href={r.deal.href}>{r.deal.name}</a> {known && <StatusPill status={r.status} />}</li>)}</ul>
      <a href={DEALS_PATH}>See All Offers</a>
    </>
  );
}
```

### 7.3 Build date (Next.js)

Add this to `next.config.ts`, so the server and the browser use the same first date:

```ts
import { businessToday } from "./src/lib/deals-core";

process.env.SITE_BUILD_DATE ||= businessToday();

const nextConfig = {
  env: { SITE_BUILD_DATE: process.env.SITE_BUILD_DATE },
  // ...the website's existing settings stay as they are
};
```

### 7.4 Routes (Next.js App Router)

`app/pricing/deals_and_offers/page.tsx` is the All Deals page. `app/pricing/deals_and_offers/[deal_slug]/page.tsx` creates all 20 landing pages:

```tsx
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DEALS, dealBySlug } from "@/lib/deals-core";
import { DealLandingPage } from "@/components/deals/deal-landing-page";
import { DEAL_PAGES } from "@/content/deal-pages"; // the texts from section 10

type Props = { params: Promise<{ deal_slug: string }> };

export const dynamicParams = false; // an unknown deal is a real 404
export const generateStaticParams = () => DEALS.map((d) => ({ deal_slug: d.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const deal = dealBySlug((await params).deal_slug);
  if (!deal) return {};
  const { metaTitle, metaDescription } = DEAL_PAGES[deal.slug];
  return {
    title: metaTitle,
    description: metaDescription,
    alternates: { canonical: deal.href },
    openGraph: { title: metaTitle, description: metaDescription, url: deal.href },
    ...(deal.listed ? {} : { robots: { index: false } }),
  };
}

export default async function Page({ params }: Props) {
  const deal = dealBySlug((await params).deal_slug);
  if (!deal) notFound();
  return <DealLandingPage deal={deal} />;
}
```

`params` is a promise in Next.js 15 and later. In older versions, remove the `await`. Check the documentation for the version the project uses.

## 8. The All Deals page

From top to bottom:

1. **Breadcrumb:** Home, Pricing, Deals & Offers.
2. **Heading:** "Deals & Offers".
3. **One short paragraph**, saying that exact terms appear at checkout and regular pricing applies otherwise. Change it if this website works differently.
4. **"See Pricing" button** and, beside the text, the artwork of the live or next deal.
5. **Live Offers:** a wide card for each live deal with its status, title, description, dates, button and countdown. If nothing is live, one sentence says so.
6. **Upcoming Offers:** a grid of cards, three in a row on desktop, two on tablet and one on phones. Each has an icon, "Upcoming" label, title, one line of text, dates and a link.

Do not add other sections. This page is a list, and the product explanation belongs on the landing pages.

## 9. The deal landing page

Each page is a short but complete sales page: a visitor who knows nothing about the product can understand it, see the price and start. All 20 pages share one template; the words, artwork and dates change.

### Sections, in order

| # | Section | Contents | Buttons |
|---|---|---|---|
| 1 | Hero | Breadcrumb, badge, title, 2–3 sentence introduction, status, dates, countdown, three short facts, product pictures | Main button and "See Pricing" (jumps to the plans) |
| 2 | Sticky bottom bar | Deal title, small countdown, button. Visible from the first screen until the footer | Main button |
| 3 | What the product does | 4–7 features as a tour: feature names on one side, a picture of the chosen feature on the other | Trial or main button, and an example or feature page |
| 4 | How it works | 3–5 numbered steps on a line that fills on scroll | Trial or main button |
| 5 | Plans | The website's real plans and prices, with the best one highlighted by the deal's badge | One per plan |
| 6 | Savings band | A real price comparison, "You save …", countdown | Main button |
| 7 | Offer terms | About six cards that turn over: deal benefit, price, terms, billing, expiry, refunds | |
| 8 | Why this offer | Five key points as a stack of cards, beside folded texts about the deal, a comparison table and how to redeem | Main button and "See All Offers" |
| 9 | Who it is for | Two customer types, for example individuals and teams | One link each |
| 10 | Reviews | Up to three approved reviews | Main button |
| 11 | FAQ | Three questions about the deal, then four about the product | Main button and all questions |
| 12 | More offers | Five other live or upcoming deals | One link each |
| 13 | Closing banner | Title, one line, soft moving glow | Main button and "See All Offers" |
| 14 | Short footer | See section 12 | |

### Leave a section out when its facts do not exist

| If the website has no… | Do this |
|---|---|
| Public prices | Show what each plan includes and a "Talk to sales" button. Remove the savings band |
| Real saving from a yearly plan, bundle or pack | Remove the savings band. Do not create a "was" price |
| Approved reviews | Remove the reviews section |
| Free trial | Use the main button everywhere |
| API | Remove it from the tour and the short footer |

### Match the tour to the type of business

| Type of website | What to show |
|---|---|
| Software | Drawn versions of the real screens: dashboard, main workflow, report, integrations |
| Service or agency | Services, process, example deliverables, team |
| Online shop | Best products or bundles, delivery, returns |
| Course or education | Lessons, practice, certificate, teacher |
| App | Phone screens for the main tasks |
| Magazine or content | Sample articles, topics, subscriber benefits |

Build product pictures from HTML, CSS or SVG where possible: they stay sharp, load quickly and follow the theme. Label sample figures as illustrative.

### Length and buttons

- Aim for about 7,000 pixels of height at 1440 px wide and 9,000 at tablet width, or less.
- Keep the details in folded sections, so they are available without making the page long.
- Almost every section ends with a button. The main one always has the same text and link as the website's header button.
- Never hide the main button behind the sticky bar, chat button or cookie notice.

### Movement

- Each deal has one small scene (section 5) that opens as the visitor scrolls and reveals a ticket with the deal's badge.
- Other effects stay subtle: features change on scroll, the step line fills, cards tilt slightly.
- Animate only `transform`, `opacity` and `clip-path`.
- With "reduce motion" switched on, show everything in its finished state.

## 10. Writing the content for this website

Keep page texts in one file, separate from the dates, for example `src/content/deal-pages.ts`:

```ts
export type DealPage = {
  metaTitle: string;        // up to about 60 characters
  metaDescription: string;  // up to about 155 characters
  intro: string;            // 2–3 sentences: the occasion, the product, where the terms are
  keyPoints: string[];      // 5 short points
  perk: { title: string; text: string }; // the deal's own benefit
  sections: { heading: string; paragraphs: string[]; bullets?: string[] }[]; // 2–4 sections
  faqs: { q: string; a: string }[]; // 3 questions about this deal
};
export const DEAL_PAGES: Record<string, DealPage> = { /* one entry for each of the 20 slugs */ };
```

Texts shared by all pages (terms, steps, plan comparison, product FAQ) are written once in a common object.

### A different angle for every deal

Do not repeat one text 20 times with the holiday name changed. Connect each occasion to this product:

| Deal | Angle to apply to this product |
|---|---|
| Startups & Small Business | Why small teams need this, and how to start small |
| Valentine's Day | Something to do or give as a pair, if that suits the product |
| Lifetime Deal | Exactly what lasts, what does not, and long-term value |
| Spring Sale | A fresh start or a tidy-up |
| Easter | Using the quiet long weekend |
| Founders' Day | Why the product was made and what it stands for |
| Secret Deal | How invitations work and how to check that one is real |
| World Productivity Day | Time and effort saved at work |
| Summer Sale | Using the slower months well |
| Flash Sale | Short time to buy, no rush to use; avoiding a purchase you regret |
| Back to Business | Getting the team ready after the break |
| Anniversary | Thanks to customers, and what has improved |
| Halloween | No tricks: clear pricing and terms |
| 11.11 Singles' Day | An investment in yourself or your own business |
| Black Friday | Buy once for the year ahead; which plan to choose |
| Cyber Monday | Everything that works online |
| Christmas | A gift, or finishing the year well |
| Boxing Day | Quiet days, late gifts, setting things up |
| Year-End Clearance | Using the remaining budget and planning next year |
| New Year | A new goal and a starting point to measure from |

### Wording rules

- Simple, specific sentences in the website's usual tone.
- Every feature, price and policy must match the website's own pages.
- With no approved discount, say that the exact terms are shown at checkout while the campaign runs, and only if checkout really shows them.
- Do not write "biggest sale ever", "last chance" or similar unless it is true.
- Do not write dates in the text. They come from the deals file and would become outdated.
- Read each text against its dates. For example, a Flash Sale page with a countdown must not say its dates are never announced.
- If the website is translated, add every new text to every language that is live.

## 11. Colours and design

Use the website's existing colour variables. If it has none, create a few from its logo and main button:

```css
.deals {
  --deal-1: var(--brand);          /* the main button's colour */
  --deal-2: var(--brand-2);        /* the button gradient's second colour; use --brand if there is none */
  --deal-soft: color-mix(in srgb, var(--brand) 8%, var(--surface));
  --deal-line: color-mix(in srgb, var(--brand) 22%, var(--line));
}
.deal-grid { display: grid; gap: 1.25rem; list-style: none; padding: 0; grid-template-columns: repeat(auto-fill, minmax(min(100%, 19rem), 1fr)); }
.deal-grid > li { min-width: 0; }
.deal-card { display: flex; flex-direction: column; gap: .6rem; height: 100%; padding: 1.4rem; border: 1px solid var(--deal-line); border-radius: 1.5rem; background: var(--surface); }
.deal-live { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 2rem; padding: 2rem; border: 1px solid var(--deal-1); border-radius: 1.5rem; background: var(--deal-soft); }
.deal-pill { align-self: flex-start; padding: .25rem .7rem; border-radius: 99px; background: var(--deal-soft); color: var(--deal-1); font-size: .75rem; font-weight: 700; }
.deal-pill[data-status="live"] { background: linear-gradient(95deg, var(--deal-1), var(--deal-2)); color: #fff; }
.deal-count > div { display: flex; gap: .5rem; }
.deal-count span { display: grid; place-items: center; min-width: 4rem; padding: .7rem .4rem; border: 1px solid var(--deal-line); border-radius: .9rem; }
.deal-count b { font-size: 1.5rem; font-variant-numeric: tabular-nums; }
```

`--brand`, `--brand-2`, `--surface` and `--line` are example names. Replace them with the names this website uses.

- **One palette on all 20 pages.** Pictures, icons and glows use tints of the brand colours. The occasion shows in the artwork and words, not in the colour.
- **Same building blocks:** the website's fonts, corner sizes, shadows, spacing and buttons.
- **Light and dark:** if the website has both, check every page in both. Text needs a contrast of at least 4.5:1, and white text must be readable at both ends of a gradient.
- **Premium look:** plenty of space, one strong heading per section, soft shadows, few borders, and one main button per area.
- Use other websites only for ideas about structure. Do not copy their design, text or images.

## 12. Footer, header, pricing page and popup

### Full footer (normal pages)

A "Deals & Offers" column with up to two live deals, the next three deals with small Live and Upcoming labels, and a "See All Offers" button. The footer always shows three upcoming deals, so in some weeks one may be a little more than 90 days away.

### Short footer (deal landing pages only)

A long footer makes a landing page feel endless, so the 20 landing pages use a short one:

- Logo, one sentence, social icons
- Four small columns, for example Product, Company, Resources and Legal, with 2–5 links each
- API as a single link, if the website has an API. It is not a section
- Payment icons if the normal footer has them, copyright and legal links

Reuse the normal footer's logo, links and bottom row. The All Deals page and all other pages keep the full footer.

### Header

Add "Deals & Offers" under Pricing, or as its own link if there are no dropdown menus. Mark it as current on the deals pages, and add it to the phone menu too.

### Pricing page

Add a "Deals & Offers" section with `<DealsList upcoming={3} />` and a "See All Offers" button. Do not change the plans or the prices.

### Popup and gift button

- A round gift button shows how many deals are live. The popup lists only live deals.
- It may open by itself once per full page load, about half a second after arrival. It waits while another dialog, menu or intro is open.
- It never opens by itself on the deals pages.
- It closes with the X, the Escape key, a click outside, or any link inside it.
- Keyboard focus moves into the popup, stays there, and returns to the button afterwards.
- With no live deal, it does not open by itself, and its content links to the All Deals page.
- If the website already has a popup, adapt it instead of adding a second one.

## 13. Addresses, redirects and SEO

- **Address format:** `/pricing/deals_and_offers/christmas_offer`, with underscores, exactly as in section 5.
- **Old addresses:** list every existing deal address and send each one permanently (301 or 308) to its new page. Include both with and without a language prefix if the website has them. Avoid chains of redirects.
- **Unknown deals:** `/pricing/deals_and_offers/something_else` returns a real 404.
- **Every page has** its own title, description, canonical address, social sharing text and exactly one main heading (`h1`).
- **Sitemap and site search:** the All Deals page and the 19 public deals. Skip `UNLISTED_PATHS`.
- **Secret Deal:** `noindex`, and not in the sitemap.
- **Translated websites:** correct language links (`hreflang`) and canonical address for each language.
- **Structured data:** breadcrumbs are fine, and FAQ data must match the visible questions. Add price or offer data only for real, approved offers. Never add ratings that do not exist.

## 14. Screen sizes, accessibility and speed

**Check these widths:** 320, 360, 390, 430, 600, 768, 820, 1024, 1280, 1440 and 1920 pixels.

- No sideways scrolling and no cut-off text or buttons.
- On phones, card groups become rows to swipe, and the hero is one column with the button visible early.
- On phones, the sticky bar shows only the countdown and the button. On larger screens a long title wraps onto two lines instead of ending in "…".
- Move the chat, gift and scroll buttons up while the sticky bar is visible.
- Leave space for the phone's bottom edge with `env(safe-area-inset-bottom)`.

**Accessibility:** everything works with the keyboard, focus is visible, headings are in order, decorative pictures are hidden from screen readers, and touch targets are at least 44 pixels. The countdown must not be read aloud every second.

**Speed:** do not add a large library for one effect. Use the animation library the website already has, or CSS. Only the countdown, lists and moving parts need browser code; render the text on the server.

## 15. Websites not built with Next.js

The rules, dates, content and design stay the same. Only the building method changes.

| Technology | How to do it |
|---|---|
| React with Vite | Use both code files. Add one route for the list and one with `:slug`. Prerender the pages if possible, for search engines |
| Vue, Nuxt, Svelte, Astro | Use `deals-core.ts` unchanged and rewrite the display parts. Show labels and countdown only after the page has mounted |
| Plain HTML | Create the 21 HTML pages from one template. Compile `deals-core.ts` to JavaScript and let a small script fill the lists, status and countdown |
| WordPress | Create a "Deal" content type with slug, start, end, listed and discount fields, plus one page template and one list template. Work out the status with the site's time zone. Because of page caching, set the labels and countdown in the browser |
| Laravel, Django, Rails | Keep the deals in one config file and work out the status on the server in the business time zone. If pages are cached, also check it in the browser |
| Shopify, Webflow, Wix | Use one collection or CMS list with the same fields, one page template and a small script for status and countdown |

When rewriting the date code in another language, compare its results with these known values:

| Test | Expected |
|---|---|
| Good Friday to Easter Monday 2027 | 26–29 March 2027 |
| Good Friday 2028 | 14 April 2028 |
| Black Friday and Cyber Monday 2027 | 26 and 29 November 2027 |
| New Year deal on 1 January 2027 | Live, started 31 December 2026 |
| Christmas deal on 26 December 2026 | Not in the list; next run starts 1 December 2027 |
| Christmas deal on 1 and 2 September 2027 | Not listed on the 1st, listed on the 2nd |

## 16. Tests

### 16.1 Date tests

Save as `scripts/deals.test.ts` and run it with the project's test tool, or with `npx tsx --test scripts/deals.test.ts`.

The expected values use the dates and the India time zone from this guide. If you changed either, change these values too.

```ts
import { test } from "node:test";
import assert from "node:assert/strict";
import { businessToday, countdownTarget, currentDeals, DEALS, dealBySlug, footerDeals, nextRun, pageDeals, UNLISTED_PATHS } from "../src/lib/deals-core";

const eachDay = (fromYear: number, toYear: number, check: (day: string) => void) => {
  for (let t = Date.UTC(fromYear, 0, 1); t < Date.UTC(toYear, 0, 1); t += 86400000) check(new Date(t).toISOString().slice(0, 10));
};
const run = (slug: string, day: string) => { const r = nextRun(dealBySlug(slug)!, day)!; return [r.start, r.end]; };

test("there are 20 deals and only the secret one is unlisted", () => {
  assert.equal(DEALS.length, 20);
  assert.equal(new Set(DEALS.map((d) => d.slug)).size, 20);
  assert.deepEqual([...UNLISTED_PATHS], [dealBySlug("secret_deal")!.href]);
});

test("moving holidays are right", () => {
  assert.deepEqual(run("easter_offer", "2027-01-01"), ["2027-03-26", "2027-03-29"]);
  assert.equal(run("easter_offer", "2028-01-01")[0], "2028-04-14");
  assert.equal(run("black_friday_offer", "2027-01-01")[0], "2027-11-26");
  assert.equal(run("cyber_monday_offer", "2027-01-01")[0], "2027-11-29");
  assert.deepEqual(run("new_year_offer", "2027-01-01"), ["2026-12-31", "2027-01-01"]);
});

test("the All Deals page on 29 December 2026", () => {
  assert.deepEqual(pageDeals("2026-12-29").map((r) => `${r.status} ${r.deal.slug}`), [
    "live year_end_clearance", "upcoming new_year_offer", "upcoming startups_and_small_business_offer", "upcoming valentines_day_offer",
    "upcoming lifetime_deal", "upcoming spring_sale", "upcoming easter_offer",
  ]);
});

test("Christmas comes back 90 days before it starts", () => {
  const listed = (day: string) => pageDeals(day).some((r) => r.deal.slug === "christmas_offer");
  assert.deepEqual(["2026-12-25", "2026-12-26", "2027-09-01", "2027-09-02"].map(listed), [true, false, false, true]);
});

test("for ten years: no finished deal, no secret deal, always something upcoming", () => {
  eachDay(2026, 2036, (day) => {
    const rows = pageDeals(day);
    assert.ok(rows.every(({ deal, status }) => deal.listed && deal.end >= day && (status === "live") === (deal.start <= day)), day);
    assert.ok(rows.some((r) => r.status === "upcoming"), `${day}: nothing upcoming`);
    assert.equal(footerDeals(day).filter((r) => r.status === "upcoming").length, 3, day);
  });
});

test("deals do not overlap, except Cyber Monday inside Christmas", () => {
  const all = DEALS.map((d) => ({ ...d, listed: true }));
  eachDay(2026, 2036, (day) => {
    const live = currentDeals(day, 0, all).map((r) => r.deal.slug);
    assert.ok(live.length <= 1 || live.join() === "cyber_monday_offer,christmas_offer", `${day}: ${live}`);
  });
});

test("the day changes at midnight in the business time zone", () => {
  assert.equal(businessToday(Date.parse("2026-12-31T18:29:59Z")), "2026-12-31");
  assert.equal(businessToday(Date.parse("2026-12-31T18:30:00Z")), "2027-01-01");
  const live = currentDeals("2026-12-29").find((r) => r.status === "live")!;
  assert.equal(new Date(countdownTarget(live)).toISOString(), "2026-12-30T18:30:00.000Z"); // midnight after 30 December in India
});
```

### 16.2 Browser checks

Test a production build, not only the development server. A tool such as Playwright can move the browser's clock to try other dates.

1. All 20 landing pages and the All Deals page open, with one `h1` and no console errors.
2. For at least three deals, set the clock to an hour before the start, a minute after the start, the last minute and an hour after the end. The status and countdown change correctly.
3. On a day without a live deal, such as 10 January, the All Deals page opens, says nothing is live and shows upcoming deals.
4. "See All Offers" opens the All Deals page from the footer, pricing page, popup and a landing page.
5. Secret Deal opens from its link and is in no list, sitemap or search result.
6. All widths from section 14, in light and dark mode.
7. With JavaScript switched off, the pages show their text and no Live label.
8. Old addresses redirect once, and an unknown deal returns 404.
9. Every button goes to the right place, and the forms and checkout work as before.

## 17. Mistakes to avoid

| Mistake | What goes wrong | Do this |
|---|---|---|
| Listing every deal all year | Christmas shows as "Upcoming" the day after it ends | Use the 90-day limit |
| Hiding the All Deals page when nothing is live | Broken links and lost search ranking | Always keep the page |
| Using the visitor's time zone | A deal ends at different times in different countries | Use the business time zone |
| Showing "Live" in the built HTML | An old page advertises a finished deal; hydration errors | Show labels only in the browser |
| A countdown without dates | "Starts in 00:00:00:00" | Show no countdown without dates |
| Different colours for each deal | The pages look like another website | Use the brand colours only |
| A long footer on landing pages | The page feels too long | Use the short footer |
| Typing the saving by hand | Wrong after a price change | Work it out from the real prices |
| Copying text from another website | Wrong product facts and duplicate content | Write from the profile in section 3 |
| Invitation-only text on a public list | The page contradicts itself | Keep Secret Deal unlisted |
| Several lists of deals | The footer and pages disagree | Keep one deals file |

## 18. Final checklist

**Content**
- [ ] The profile in section 3 is complete, and every fact comes from this website
- [ ] No `TODO` text is left
- [ ] No other brand's name, price, colour or feature appears
- [ ] No invented discount, code, review or number
- [ ] Each of the 20 pages has its own angle, title and description
- [ ] The owner has confirmed the Anniversary and Founders' Day dates, or has been told they are placeholders

**Function**
- [ ] 20 landing pages and the All Deals page open on any date
- [ ] Only live deals and those starting within 90 days are listed
- [ ] Footer, header, pricing page and popup use the same deals file
- [ ] Secret Deal is not listed anywhere
- [ ] The countdown is right, and changes from "Starts in" to "Ends in"
- [ ] Redirects, sitemap, search and 404 work

**Design**
- [ ] The website's own colours, fonts and buttons are used
- [ ] Landing pages are short, have a button in almost every section, and use the short footer
- [ ] All widths work, in light and dark mode if both exist
- [ ] Keyboard and reduced motion work

**Finish**
- [ ] Date tests, type check, code check and production build pass
- [ ] Forms, checkout and tracking are unchanged
- [ ] The owner has seen the pages, the date table and a list of open questions
- [ ] Nothing is committed or pushed without the owner's approval
