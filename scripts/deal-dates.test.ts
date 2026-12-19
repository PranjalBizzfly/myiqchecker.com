/** Deal date tests: npm run test:deals. Each matrix row names the date with its live and upcoming footer deals. */
import { test } from "node:test";
import assert from "node:assert/strict";
import { join, resolve } from "node:path";
import { createJiti } from "jiti";

const root = resolve(import.meta.dirname, "..");
const jiti = createJiti(import.meta.url, { alias: { "@/": join(root, "src") + "/" } });
const { currentDeals, nextRun } = (await jiti.import(join(root, "src/lib/deal-dates.ts"))) as typeof import("../src/lib/deal-dates");
const { businessToday } = (await jiti.import(join(root, "src/lib/today.ts"))) as typeof import("../src/lib/today");
const { OFFERS } = (await jiti.import(join(root, "src/content/offers.ts"))) as typeof import("../src/content/offers");
const { KNOWN_PATHS } = (await jiti.import(join(root, "src/content/index.ts"))) as typeof import("../src/content");

const slugs = (day: string, status: string) => currentDeals(day).filter((d) => d.status === status).map((d) => d.offer.slug);

const MATRIX: [day: string, live: string[], upcoming: string[]][] = [
  ["2026-11-30", ["cyber-monday"], ["christmas", "boxing-day", "year-end-clearance"]],
  ["2026-12-19", ["christmas"], ["boxing-day", "year-end-clearance", "new-year"]],
  ["2026-12-25", ["christmas"], ["boxing-day", "year-end-clearance", "new-year"]],
  ["2026-12-26", ["boxing-day"], ["year-end-clearance", "new-year", "valentines-day"]],
  ["2026-12-27", ["year-end-clearance"], ["new-year", "valentines-day", "easter"]],
  ["2026-12-30", ["year-end-clearance"], ["new-year", "valentines-day", "easter"]],
  ["2026-12-31", ["new-year"], ["valentines-day", "easter", "world-productivity-day"]],
  ["2027-01-01", ["new-year"], ["valentines-day", "easter", "world-productivity-day"]],
  ["2027-01-02", [], ["valentines-day", "easter", "world-productivity-day"]],
  ["2027-01-15", [], ["valentines-day", "easter", "world-productivity-day"]],
  ["2027-12-25", ["christmas"], ["boxing-day", "year-end-clearance", "new-year"]],
];
for (const [day, live, upcoming] of MATRIX)
  test(`${day}: live [${live}] upcoming [${upcoming}]`, () => {
    assert.deepEqual(slugs(day, "live"), live);
    assert.deepEqual(slugs(day, "upcoming"), upcoming);
  });

test("moving holidays fall on the right days", () => {
  const start = (slug: string, from: string) => nextRun(OFFERS.find((o) => o.slug === slug)!, from)!.start;
  assert.deepEqual([2026, 2027, 2028, 2029].map((y) => start("black-friday", `${y}-01-01`)), ["2026-11-27", "2027-11-26", "2028-11-24", "2029-11-23"]);
  assert.equal(start("cyber-monday", "2027-01-01"), "2027-11-29");
  // Good Friday: Easter Sunday is 5 Apr 2026, 28 Mar 2027, 16 Apr 2028
  assert.deepEqual([2026, 2027, 2028].map((y) => start("easter", `${y}-01-01`)), ["2026-04-03", "2027-03-26", "2028-04-14"]);
});

test("an expired deal never appears, on any day for four years", () => {
  for (let t = Date.UTC(2026, 0, 1); t < Date.UTC(2030, 0, 1); t += 86400000) {
    const day = new Date(t).toISOString().slice(0, 10);
    const rows = currentDeals(day);
    assert.ok(rows.every(({ offer, status }) => offer.end >= day && (status === "live") === (offer.start <= day)), day);
    assert.equal(rows.filter((r) => r.status === "upcoming").length, 3, day);
  }
});

test("the day changes at midnight IST, not UTC or local time", () => {
  assert.equal(businessToday(Date.parse("2026-12-31T18:29:59Z")), "2026-12-31");
  assert.equal(businessToday(Date.parse("2026-12-31T18:30:00Z")), "2027-01-01");
});

test("overlapping campaigns are both live, the one ending first on top", () => {
  const a = { ...OFFERS[0], slug: "a", dates: () => ({ start: "2027-01-01", end: "2027-01-20" }) };
  const b = { ...OFFERS[0], slug: "b", dates: () => ({ start: "2027-01-05", end: "2027-01-10" }) };
  assert.deepEqual(currentDeals("2027-01-07", 3, [a, b]).map((d) => [d.offer.slug, d.status]), [["b", "live"], ["a", "live"]]);
});

test("no dates or no offers gives an empty list", () => {
  assert.deepEqual(currentDeals("2026-12-19", 3, []), []);
  assert.deepEqual(currentDeals("2026-12-19", 3, OFFERS.filter((o) => !o.dates)), []);
});

test("every offer has a real deal page", () => {
  for (const o of OFFERS) assert.ok(KNOWN_PATHS.has(o.href), o.href);
});
