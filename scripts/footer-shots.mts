// Screenshots of the footer at desktop and mobile widths (intro skipped via sessionStorage).
import { chromium } from "playwright";
const BASE = process.env.BASE ?? "http://localhost:3177";
const b = await chromium.launch();
for (const [w, h] of [[1920, 1000], [390, 844]] as const) {
  const ctx = await b.newContext({ viewport: { width: w, height: h } });
  await ctx.addInitScript(() => sessionStorage.setItem("myiq-intro-seen", "1"));
  const p = await ctx.newPage();
  const errors: string[] = [];
  p.on("pageerror", (e) => errors.push(e.message));
  await p.goto(BASE + "/pricing", { waitUntil: "networkidle", timeout: 120000 });
  const footer = p.locator("footer");
  const box = (await footer.boundingBox())!;
  const overflow = await p.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  // Close-up of the top pill on the footer border
  await p.evaluate((yy) => window.scrollTo(0, yy), box.y - 300);
  await p.waitForTimeout(400);
  await p.screenshot({ path: `.qa/footer-${w}-pill.png`, animations: "disabled" });
  let n = 0;
  for (let y = box.y - 60; y < box.y + box.height && n < 8; y += h - 80, n++) {
    await p.evaluate((yy) => window.scrollTo(0, yy), y);
    await p.waitForTimeout(500);
    await p.screenshot({ path: `.qa/footer-${w}-${n}.png`, animations: "disabled" });
  }
  const links = await footer.locator("a[href^='/']").evaluateAll((as) => as.map((a) => a.getAttribute("href")));
  console.log(`${w}px: footer ${Math.round(box.height)}px tall, ${links.length} internal links, overflow=${overflow}, errors=${errors.length}`);
  await ctx.close();
}
await b.close();
