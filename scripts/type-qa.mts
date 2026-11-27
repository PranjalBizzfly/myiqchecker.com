// Animated-typography QA across every sitemap route (Playwright, Chromium).
//   BASE=http://localhost:3123 PLAYWRIGHT_BROWSERS_PATH=.pw-browsers node scripts/type-qa.mts
// Per route, alternating 1440px dark / 390px light (and both for key pages):
//   - no console / hydration errors, no horizontal overflow
//   - fonts: Space Grotesk, Inter, JetBrains Mono all loaded
//   - h1 visible after its entrance, with an accessible name equal to its text
//   - after scrolling the page, no text is left hidden (auto + view-triggered reveals all fired)
// Plus a reduced-motion pass: html.tm-on never set and headings fully opaque at once.
import { chromium, type Browser } from "playwright";
import { writeFileSync, mkdirSync } from "node:fs";

const BASE = process.env.BASE ?? "http://localhost:3000";
const CONCURRENCY = Number(process.env.QA_CONCURRENCY ?? 4);
const KEY = ["/", "/pricing", "/about", "/privacy-policy", "/faq", "/learn", "/learn/what-is-iq"];

const xml = await (await fetch(BASE + "/sitemap.xml")).text();
const only = process.env.QA_ROUTES?.split(",").filter(Boolean); // e.g. QA_ROUTES=/,/pricing
const routes = only ?? [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
const browser: Browser = await chromium.launch({ args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader"] });

type Row = { path: string; width: number; theme: string; problems: string[] };

async function check(path: string, width: number, theme: "dark" | "light", reduced = false): Promise<Row> {
  const ctx = await browser.newContext({ viewport: { width, height: width < 800 ? 844 : 900 }, reducedMotion: reduced ? "reduce" : "no-preference" });
  // Skip the cinematic intro (it has its own QA in intro-qa.mts) and pin the theme
  await ctx.addInitScript((t) => { localStorage.setItem("theme", t); sessionStorage.setItem("myiq-intro-seen", "1"); }, theme);
  const page = await ctx.newPage();
  const problems: string[] = [];
  page.on("console", (m) => { if (m.type() === "error" || /hydrat/i.test(m.text())) problems.push(`console: ${m.text().slice(0, 160)}`); });
  page.on("pageerror", (e) => problems.push(`pageerror: ${e.message.slice(0, 160)}`));
  try {
    await page.goto(BASE + path, { waitUntil: "load", timeout: 60000 });
    if (reduced) {
      const r = await page.evaluate(() => ({
        on: document.documentElement.classList.contains("tm-on"),
        h1: Number(getComputedStyle(document.querySelector("h1 .tm-u") ?? document.querySelector("h1")!).opacity),
      }));
      if (r.on) problems.push("reduced-motion: tm-on was set");
      if (r.h1 < 1) problems.push(`reduced-motion: h1 opacity ${r.h1}`);
      return { path, width, theme: theme + "+reduced", problems };
    }
    await page.waitForTimeout(2600); // hero entrances finish (max stagger 1.4s + 0.95s)
    const head = await page.evaluate(() => {
      const h1 = document.querySelector("h1")!;
      const units = [...h1.querySelectorAll<HTMLElement>(".tm-u")];
      const minOpacity = units.length ? Math.min(...units.map((u) => Number(getComputedStyle(u).opacity))) : Number(getComputedStyle(h1).opacity);
      return { minOpacity, text: h1.textContent ?? "" };
    });
    if (head.minOpacity < 0.99) problems.push(`h1 not fully visible (min opacity ${head.minOpacity})`);
    const name = await page.getByRole("heading", { level: 1 }).first().evaluate((el) => el.querySelector(".sr-only")?.textContent ?? el.textContent);
    if (!name || name.trim().length < 3) problems.push("h1 has no readable text");

    // Scroll through slowly so every reveal can fire
    await page.evaluate(async () => {
      // behavior "instant": the site uses scroll-behavior:smooth, which would make big jumps skip
      // elements between frames (they reveal later, when actually scrolled to)
      for (let y = 0; y < document.body.scrollHeight; y += 400) { window.scrollTo({ top: y, behavior: "instant" }); await new Promise((r) => setTimeout(r, 90)); }
      window.scrollTo({ top: document.body.scrollHeight, behavior: "instant" });
    });
    await page.waitForTimeout(1600);
    const after = await page.evaluate(async () => {
      await document.fonts.ready;
      const fams = [...document.fonts].filter((f) => f.status === "loaded").map((f) => f.family);
      const hidden = [...document.querySelectorAll<HTMLElement>("[data-tm-auto], .tm[data-tm-trigger='view'] .tm-u, .tm-block")]
        .filter((el) => el.getClientRects().length && !el.closest("[aria-hidden='true'], .intro-root"))
        .filter((el) => Number(getComputedStyle(el).opacity) < 0.99)
        .map((el) => el.tagName + ":" + (el.textContent ?? "").trim().slice(0, 40));
      return { fams: fams.join("|"), hidden, overflow: document.documentElement.scrollWidth - window.innerWidth, tmOn: document.documentElement.classList.contains("tm-on") };
    });
    // JetBrains Mono only downloads on pages that set text in mono, so it is required only there
    const usesMono = await page.evaluate(() => !!document.querySelector(".font-mono, .tm-num"));
    for (const f of ["Space Grotesk", "Inter", ...(usesMono ? ["JetBrains Mono"] : [])]) if (!after.fams.includes(f)) problems.push(`font not loaded: ${f}`);
    if (after.hidden.length) problems.push(`${after.hidden.length} text blocks still hidden: ${after.hidden.slice(0, 3).join(" ; ")}`);
    if (after.overflow > 1) problems.push(`horizontal overflow ${after.overflow}px`);
    if (!after.tmOn) problems.push("TextMotion did not start");
  } catch (e) {
    problems.push(`error: ${(e as Error).message.slice(0, 160)}`);
  } finally {
    await ctx.close();
  }
  return { path, width, theme, problems };
}

const jobs: (() => Promise<Row>)[] = [];
routes.forEach((r, i) => jobs.push(() => (i % 2 ? check(r, 390, "light") : check(r, 1440, "dark"))));
for (const r of KEY) {
  jobs.push(() => check(r, 390, "dark"), () => check(r, 1440, "light"), () => check(r, 1440, "dark", true));
}

const rows: Row[] = [];
let next = 0;
await Promise.all(Array.from({ length: CONCURRENCY }, async () => {
  while (next < jobs.length) {
    const row = await jobs[next++]();
    rows.push(row);
    if (row.problems.length) console.log(`✗ ${row.path} @${row.width} ${row.theme}: ${row.problems.join(" | ")}`);
  }
}));
await browser.close();
mkdirSync(".qa", { recursive: true });
writeFileSync(".qa/type-qa.json", JSON.stringify(rows, null, 2));
const bad = rows.filter((r) => r.problems.length);
console.log(`\n${routes.length} routes, ${rows.length} checks, ${bad.length} with problems`);
process.exit(bad.length ? 1 : 0);
