/**
 * Footer date tests in a real browser: npm run test:deals-ui -- http://localhost:3199 [screenshot folder]
 * Needs a running production build and Playwright's browser (PLAYWRIGHT_BROWSERS_PATH=.pw-browsers).
 * The browser clock is moved while the static HTML stays as built, as when the site is not redeployed.
 */
import { chromium } from "playwright";

const BASE = (process.argv[2] ?? "http://localhost:3199").replace(/\/$/, "");
const SHOTS = process.argv[3];
const browser = await chromium.launch();
let failed = 0;
const ok = (name: string, pass: boolean, extra: unknown = "") => {
  if (!pass) failed++;
  console.log(pass ? "PASS" : "FAIL", name, pass ? "" : extra);
};
/** Moment, expected footer year, and the slug that must be live (null: none). Three upcoming deals always follow. */
const CASES: [at: string, year: string, live: string | null][] = [
  ["2026-12-19T06:00:00Z", "2026", "christmas_offer"],
  ["2026-12-26T06:00:00Z", "2026", "boxing_day_offer"],
  ["2026-12-28T06:00:00Z", "2026", "year_end_clearance"],
  ["2026-12-31T06:00:00Z", "2026", "new_year_offer"],
  ["2026-12-31T19:00:00Z", "2027", "new_year_offer"], // already 1 January in India
  ["2027-01-10T06:00:00Z", "2027", null],
  ["2027-01-20T06:00:00Z", "2027", "startups_and_small_business_offer"],
];
const VIEWS = [["light", 1440, 900, "America/Los_Angeles"], ["dark", 1440, 900, "Asia/Kolkata"], ["light", 390, 844, "Asia/Kolkata"], ["dark", 390, 844, "America/Los_Angeles"]] as const;

for (const [theme, width, height, timezoneId] of VIEWS)
  for (const [at, year, live] of CASES) {
    const tag = `${at} ${theme} ${width}px ${timezoneId}`;
    const ctx = await browser.newContext({ viewport: { width, height }, timezoneId });
    await ctx.addInitScript((t) => localStorage.setItem("theme", t), theme);
    const page = await ctx.newPage();
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => {
      if (m.type() === "error" && /hydrat|#418|#423|#425/i.test(m.text())) errors.push(m.text());
    });
    await page.clock.setFixedTime(new Date(at));
    await page.goto(`${BASE}/contact`, { waitUntil: "load" });
    await page.waitForSelector(".site-footer .ft-soon", { state: "attached" });
    const rows = await page.$$eval(".site-footer .ft-deal", (els) => els.filter((e) => e.checkVisibility()).map((e) => `${e.getAttribute("href")!.split("/").pop()}:${e.querySelector("b")!.textContent}`));
    const liveRows = rows.filter((r) => r.endsWith(":Live"));
    ok(`${tag}: live ${live}, then three upcoming`, liveRows.join() === (live ? `${live}:Live` : "") && rows.length === liveRows.length + 3 && rows.slice(0, liveRows.length).join() === liveRows.join(), rows);
    ok(`${tag}: See All Offers opens Deals & Offers`, (await page.getAttribute(".site-footer .ft-group:has(.ft-deal) .ft-all", "href")) === "/pricing/deals_and_offers");
    ok(`${tag}: year ${year}`, ((await page.textContent(".site-footer .ft-copy")) ?? "").includes(`© ${year} `));
    ok(`${tag}: no hydration or page errors`, errors.length === 0, errors);
    ok(`${tag}: no sideways scroll`, await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth));
    if (SHOTS && at.startsWith("2026-12-19")) {
      await page.addStyleTag({ content: ".offers-overlay, .fab, .amaw-launcher { display: none !important }" });
      await page.locator(".site-footer .ft-group:visible", { has: page.locator(".ft-deal") }).screenshot({ path: `${SHOTS}/deals-${theme}-${width}.png` });
    }
    await ctx.close();
  }
await browser.close();
console.log(failed ? `${failed} failed` : "All passed");
process.exit(failed ? 1 : 0);
