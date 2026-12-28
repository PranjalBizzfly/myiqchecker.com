/** Deal date tests: npm run test:deals. Each matrix row names the date with its live and upcoming footer deals. */
import { test } from "node:test";
import assert from "node:assert/strict";
import { join, resolve } from "node:path";
import { createJiti } from "jiti";

const root = resolve(import.meta.dirname, "..");
const jiti = createJiti(import.meta.url, { alias: { "@/": join(root, "src") + "/" } });
const { currentDeals, footerDeals, nextRun } = (await jiti.import(join(root, "src/lib/deal-dates.ts"))) as typeof import("../src/lib/deal-dates");
const { businessToday } = (await jiti.import(join(root, "src/lib/today.ts"))) as typeof import("../src/lib/today");
const { OFFERS, UNLISTED_PATHS } = (await jiti.import(join(root, "src/content/offers.ts"))) as typeof import("../src/content/offers");
const { KNOWN_PATHS } = (await jiti.import(join(root, "src/content/index.ts"))) as typeof import("../src/content");

const DATED = OFFERS.filter((o) => o.dates).map((o) => o.slug).sort();

const slugs = (day: string, status: string) => currentDeals(day).filter((d) => d.status === status).map((d) => d.offer.slug);

const MATRIX: [day: string, live: string[], upcoming: string[]][] = [
  ["2026-11-27", ["black_friday_offer"], ["cyber_monday_offer", "christmas_offer", "boxing_day_offer"]],
  ["2026-11-30", ["cyber_monday_offer"], ["christmas_offer", "boxing_day_offer", "year_end_clearance"]],
  ["2026-11-28", [], ["cyber_monday_offer", "christmas_offer", "boxing_day_offer"]],
  ["2026-12-24", ["christmas_offer"], ["boxing_day_offer", "year_end_clearance", "new_year_offer"]],
  ["2026-12-25", ["christmas_offer"], ["boxing_day_offer", "year_end_clearance", "new_year_offer"]],
  ["2026-12-26", ["boxing_day_offer"], ["year_end_clearance", "new_year_offer", "valentines_day_offer"]],
  ["2026-12-28", ["year_end_clearance"], ["new_year_offer", "valentines_day_offer", "easter_offer"]],
  ["2026-12-30", ["year_end_clearance"], ["new_year_offer", "valentines_day_offer", "easter_offer"]],
  ["2026-12-31", ["new_year_offer"], ["valentines_day_offer", "easter_offer", "world_productivity_day_offer"]],
  ["2027-01-01", ["new_year_offer"], ["valentines_day_offer", "easter_offer", "world_productivity_day_offer"]],
  ["2027-01-02", [], ["valentines_day_offer", "easter_offer", "world_productivity_day_offer"]],
  ["2027-02-14", ["valentines_day_offer"], ["easter_offer", "world_productivity_day_offer", "halloween_offer"]],
  ["2027-12-25", ["christmas_offer"], ["boxing_day_offer", "year_end_clearance", "new_year_offer"]],
];
for (const [day, live, upcoming] of MATRIX)
  test(`${day}: live [${live}] upcoming [${upcoming}]`, () => {
    assert.deepEqual(slugs(day, "live"), live);
    assert.deepEqual(slugs(day, "upcoming"), upcoming);
  });

test("moving holidays fall on the right days", () => {
  const start = (slug: string, from: string) => nextRun(OFFERS.find((o) => o.slug === slug)!, from)!.start;
  // Good Friday: Easter Sunday is 5 Apr 2026, 28 Mar 2027, 16 Apr 2028
  assert.deepEqual([2026, 2027, 2028].map((y) => start("easter_offer", `${y}-01-01`)), ["2026-04-03", "2027-03-26", "2028-04-14"]);
});

test("an expired deal never appears, on any day for four years", () => {
  for (let t = Date.UTC(2026, 0, 1); t < Date.UTC(2030, 0, 1); t += 86400000) {
    const day = new Date(t).toISOString().slice(0, 10);
    const rows = currentDeals(day);
    assert.ok(rows.every(({ offer, status }) => offer.end >= day && (status === "live") === (offer.start <= day)), day);
    assert.equal(rows.filter((r) => r.status === "upcoming").length, 3, day);
    // The Deals & Offers page: every offer with dates exactly once, live or upcoming
    assert.deepEqual(currentDeals(day, Infinity).map((r) => r.offer.slug).sort(), DATED, day);
  }
});

test("the day changes at midnight IST, not UTC or local time", () => {
  assert.equal(businessToday(Date.parse("2026-12-31T18:29:59Z")), "2026-12-31");
  assert.equal(businessToday(Date.parse("2026-12-31T18:30:00Z")), "2027-01-01");
});

test("overlapping campaigns are both live, the one ending first on top", () => {
  const a = { ...OFFERS[0], slug: "a" as never, dates: () => ({ start: "2027-01-01", end: "2027-01-20" }) };
  const b = { ...OFFERS[0], slug: "b" as never, dates: () => ({ start: "2027-01-05", end: "2027-01-10" }) };
  assert.deepEqual(currentDeals("2027-01-07", 3, [a, b]).map((d) => [d.offer.slug, d.status]), [["b", "live"], ["a", "live"]]);
});

test("the footer shows at most two live deals and three upcoming", () => {
  const run = (slug: string, start: string, end: string) => ({ ...OFFERS[0], slug: slug as never, dates: () => ({ start, end }) });
  const many = [run("a", "2027-01-01", "2027-01-20"), run("b", "2027-01-05", "2027-01-10"), run("c", "2027-01-05", "2027-01-15"), ...["d", "e", "f", "g"].map((x, i) => run(x, `2027-02-0${i + 1}`, "2027-03-01"))];
  assert.deepEqual(footerDeals("2027-01-07", many).map((d) => d.offer.slug), ["b", "c", "d", "e", "f"]);
});

test("a campaign without dates has a page but is in no list", () => {
  const undated = OFFERS.filter((o) => !o.dates);
  assert.equal(OFFERS.length, 20);
  assert.deepEqual(undated.map((o) => o.href).sort(), [...UNLISTED_PATHS].sort());
  assert.equal(undated.length, 9);
  for (const o of undated) assert.equal(nextRun(o, "2026-12-28"), null, o.slug);
  assert.deepEqual(currentDeals("2026-12-28", Infinity, undated), []);
});

test("no offers gives an empty list", () => {
  assert.deepEqual(currentDeals("2026-12-19", 3, []), []);
});

test("every offer has a real deal page", () => {
  for (const o of OFFERS) {
    assert.match(o.slug, /^[a-z]+(_[a-z]+)*$/);
    assert.equal(o.href, `/pricing/deals_and_offers/${o.slug}`);
    assert.ok(KNOWN_PATHS.has(o.href), o.href);
  }
  assert.equal(new Set(OFFERS.map((o) => o.slug)).size, OFFERS.length);
  assert.deepEqual([...KNOWN_PATHS].filter((p) => p.startsWith("/deals")), []);
});
