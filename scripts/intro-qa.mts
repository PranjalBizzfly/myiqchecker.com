// Real-browser QA for the cinematic intro. BASE=http://localhost:3123 node scripts/intro-qa.mts
import { chromium, type Browser, type Page } from "playwright";
import { mkdirSync } from "node:fs";

const BASE = process.env.BASE ?? "http://localhost:3000";
mkdirSync(".qa", { recursive: true });
const results: [string, boolean, string?][] = [];
const ok = (name: string, pass: boolean, info?: string) => { results.push([name, pass, info]); console.log(`${pass ? "PASS" : "FAIL"}  ${name}${info ? `  (${info})` : ""}`); };

function watch(page: Page, errors: string[]) {
  page.on("console", (m) => {
    if (m.type() === "error" || /hydrat/i.test(m.text())) errors.push(m.text().slice(0, 200));
  });
  page.on("pageerror", (e) => errors.push("pageerror: " + e.message.slice(0, 200)));
}
const overlay = (p: Page) => p.locator(".intro-root").count();

async function main(browser: Browser) {
  // 1 · Full intro at desktop size with screenshots per scene, then Enter (auto-enter held for inspection)
  {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    await ctx.addInitScript(() => { (window as unknown as { __INTRO_HOLD__: boolean }).__INTRO_HOLD__ = true; });
    const page = await ctx.newPage();
    const errors: string[] = [];
    watch(page, errors);
    const t0 = Date.now();
    await page.goto(BASE + "/", { waitUntil: "domcontentloaded" });
    await page.waitForSelector(".intro-root", { timeout: 40000 });
    ok("overlay appears on first visit", true, `${Date.now() - t0}ms after navigation`);
    await page.waitForSelector(".intro-root canvas", { timeout: 15000 });
    ok("WebGL canvas renders inside intro", true);
    const start = Date.now();
    for (const [at, name] of [[700, "scene1"], [2300, "scene2"], [4300, "scene3"], [6400, "scene4"]] as const) {
      await page.waitForTimeout(Math.max(0, at - (Date.now() - start)));
      await page.screenshot({ path: `.qa/intro-${name}.png`, timeout: 60000 });
    }
    const revealVisible = await page.locator(".intro-reveal.is-in").count();
    ok("brand reveal visible (logo, headline, Enter)", revealVisible === 1);
    const headline = await page.locator(".intro-headline").innerText();
    ok("headline text", /Discover The Power Of\s+Your Intelligence\./.test(headline), headline);
    // Pointer interaction changes the frame
    const a = await page.locator(".intro-root canvas").screenshot();
    await page.mouse.move(1300, 200);
    await page.waitForTimeout(900);
    const b = await page.locator(".intro-root canvas").screenshot();
    let diff = 0;
    for (let i = 0; i < Math.min(a.length, b.length); i += 97) if (a[i] !== b[i]) diff++;
    ok("mouse moves the 3D scene", diff > 50, `${diff} sampled bytes differ`);
    await page.locator(".intro-enter").hover();
    await page.screenshot({ path: ".qa/intro-enter-hover.png", clip: { x: 0, y: 300, width: 900, height: 600 }, timeout: 60000 });
    await page.locator(".intro-enter").click();
    await page.waitForTimeout(500);
    await page.screenshot({ path: ".qa/intro-scene5.png", timeout: 60000 });
    await page.waitForSelector(".intro-root", { state: "detached", timeout: 15000 });
    ok("Enter → fly-through → overlay removed", true);
    const seen = await page.evaluate(() => sessionStorage.getItem("myiq-intro-seen"));
    ok("sessionStorage flag set", seen === "1");
    const pending = await page.evaluate(() => document.documentElement.classList.contains("intro-pending"));
    ok("pre-paint cover removed", !pending);
    const h1 = await page.locator("h1").count();
    ok("homepage keeps exactly one H1", h1 === 1, String(h1));
    await page.screenshot({ path: ".qa/intro-after-enter.png", timeout: 60000 });
    // Same session: other route, then home again → no intro
    await page.goto(BASE + "/pricing", { waitUntil: "networkidle" });
    ok("no intro on other routes", (await overlay(page)) === 0);
    await page.goto(BASE + "/", { waitUntil: "networkidle" });
    await page.waitForTimeout(800);
    ok("no replay on home in same session", (await overlay(page)) === 0);
    ok("no console/hydration errors (desktop run)", errors.length === 0, errors.join(" | "));
    await ctx.close();
  }
  // 2 · Skip button
  {
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
    await ctx.addInitScript(() => { (window as unknown as { __INTRO_HOLD__: boolean }).__INTRO_HOLD__ = true; });
    const page = await ctx.newPage();
    await page.goto(BASE + "/", { waitUntil: "domcontentloaded" });
    await page.waitForSelector(".intro-skip", { timeout: 40000 });
    await page.waitForTimeout(800);
    await page.locator(".intro-skip").click();
    await page.waitForSelector(".intro-root", { state: "detached", timeout: 15000 });
    ok("Skip intro closes immediately", true);
    await ctx.close();
  }
  // 3 · Esc key
  {
    const ctx = await browser.newContext();
    await ctx.addInitScript(() => { (window as unknown as { __INTRO_HOLD__: boolean }).__INTRO_HOLD__ = true; });
    const page = await ctx.newPage();
    await page.goto(BASE + "/", { waitUntil: "domcontentloaded" });
    await page.waitForSelector(".intro-root", { timeout: 40000 });
    await page.keyboard.press("Escape");
    await page.waitForSelector(".intro-root", { state: "detached", timeout: 15000 });
    ok("Esc closes the intro", true);
    await ctx.close();
  }
  // 4 · Auto-enter with no interaction
  {
    const ctx = await browser.newContext();
    const page = await ctx.newPage();
    await page.goto(BASE + "/", { waitUntil: "domcontentloaded" });
    await page.waitForSelector(".intro-root", { timeout: 40000 });
    const t = Date.now();
    await page.waitForSelector(".intro-root", { state: "detached", timeout: 16000 });
    ok("auto-enters without interaction", true, `${Date.now() - t}ms`);
    await ctx.close();
  }
  // 5 · Mobile
  {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
    await ctx.addInitScript(() => { (window as unknown as { __INTRO_HOLD__: boolean }).__INTRO_HOLD__ = true; });
    const page = await ctx.newPage();
    const errors: string[] = [];
    watch(page, errors);
    await page.goto(BASE + "/", { waitUntil: "domcontentloaded" });
    await page.waitForSelector(".intro-reveal.is-in", { timeout: 15000 });
    await page.waitForTimeout(900);
    await page.screenshot({ path: ".qa/intro-mobile.png", timeout: 60000 });
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    ok("mobile: reveal shows, no overflow", overflow <= 0, `overflow ${overflow}`);
    await page.locator(".intro-enter").tap();
    await page.waitForSelector(".intro-root", { state: "detached", timeout: 15000 });
    ok("mobile: Enter works", true);
    ok("mobile: no errors", errors.length === 0, errors.join(" | "));
    await ctx.close();
  }
  // 6 · Reduced motion
  {
    const ctx = await browser.newContext({ reducedMotion: "reduce" });
    await ctx.addInitScript(() => { (window as unknown as { __INTRO_HOLD__: boolean }).__INTRO_HOLD__ = true; });
    const page = await ctx.newPage();
    await page.goto(BASE + "/", { waitUntil: "domcontentloaded" });
    const t = Date.now();
    await page.waitForSelector(".intro-reveal.is-in", { timeout: 5000 });
    ok("reduced motion: reveal shows at once", true, `${Date.now() - t}ms`);
    await page.waitForTimeout(600);
    await page.screenshot({ path: ".qa/intro-reduced.png", timeout: 60000 });
    await page.locator(".intro-enter").click();
    await page.waitForSelector(".intro-root", { state: "detached", timeout: 15000 });
    ok("reduced motion: Enter closes without fly-through", true);
    await ctx.close();
  }
}

const browser = await chromium.launch({ args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
await main(browser);
await browser.close();

// 7 · No WebGL at all
{
  const nogl = await chromium.launch({ args: ["--disable-webgl", "--disable-3d-apis"] });
  const ctx = await nogl.newContext({ viewport: { width: 1440, height: 900 } });
  await ctx.addInitScript(() => { (window as unknown as { __INTRO_HOLD__: boolean }).__INTRO_HOLD__ = true; });
  const page = await ctx.newPage();
  const errors: string[] = [];
  watch(page, errors);
  await page.goto(BASE + "/", { waitUntil: "domcontentloaded" });
  await page.waitForSelector(".intro-root", { timeout: 40000 });
  const canvas = await page.locator(".intro-root canvas").count();
  const fallback = await page.locator(".intro-fallback svg").count();
  ok("no WebGL: SVG fallback instead of canvas", canvas === 0 && fallback === 1, `canvas=${canvas} fallback=${fallback}`);
  await page.waitForSelector(".intro-reveal.is-in", { timeout: 10000 });
  await page.waitForTimeout(900);
  await page.screenshot({ path: ".qa/intro-nowebgl.png", timeout: 60000 });
  await page.locator(".intro-enter").click();
  await page.waitForSelector(".intro-root", { state: "detached", timeout: 15000 });
  ok("no WebGL: Enter reaches homepage", true);
  ok("no WebGL: no errors", errors.length === 0, errors.join(" | "));
  await nogl.close();
}

console.log(`${results.filter((r) => r[1]).length}/${results.length} passed`);
process.exit(results.every((r) => r[1]) ? 0 : 1);
