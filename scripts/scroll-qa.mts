// Verifies every navigation opens the new page at its top (hero), across many routes.
import { chromium } from "playwright";
const BASE = process.env.BASE ?? "http://localhost:3177";
const b = await chromium.launch();
const results: [string, boolean, string][] = [];
const ok = (n: string, p: boolean, i = "") => { results.push([n, p, i]); console.log(`${p ? "PASS" : "FAIL"}  ${n}  ${i}`); };

for (const [w, h] of [[1440, 900], [390, 844]] as const) {
  const ctx = await b.newContext({ viewport: { width: w, height: h } });
  await ctx.addInitScript(() => sessionStorage.setItem("myiq-intro-seen", "1"));
  const p = await ctx.newPage();
  const sy = () => p.evaluate(() => Math.round(window.scrollY));

  // 1 · Direct loads open at the top
  for (const path of ["/", "/pricing", "/learn/what-is-iq", "/organizations/credit-pools", "/help"]) {
    await p.goto(BASE + path, { waitUntil: "networkidle", timeout: 120000 });
    await p.waitForTimeout(400);
    ok(`${w}px direct load ${path}`, (await sy()) === 0, `scrollY=${await sy()}`);
  }

  // 2 · From the bottom of a page, click footer links → new page at top (several different targets)
  const targets = ["/learn", "/credits", "/sample-report", "/site-map", "/guides"];
  for (const t of targets) {
    await p.goto(BASE + "/pricing", { waitUntil: "networkidle", timeout: 120000 });
    await p.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await p.waitForTimeout(300);
    const link = p.locator(`footer a[href="${t}"]`).first();
    if (!(await link.count())) { ok(`${w}px footer link ${t}`, false, "link not found in footer"); continue; }
    await link.scrollIntoViewIfNeeded();
    await link.click();
    await p.waitForURL(`**${t}`, { timeout: 60000 });
    await p.waitForTimeout(900);
    ok(`${w}px footer → ${t} opens at top`, (await sy()) === 0, `scrollY=${await sy()}`);
  }

  // 3 · In-page content link from mid-page
  await p.goto(BASE + "/learn", { waitUntil: "networkidle", timeout: 120000 });
  await p.evaluate(() => window.scrollTo(0, 1800));
  await p.waitForTimeout(300);
  const card = p.locator('main a[href^="/learn/"]').nth(6);
  const href = await card.getAttribute("href");
  await card.click();
  await p.waitForURL(`**${href}`, { timeout: 60000 });
  await p.waitForTimeout(900);
  const atTop = await sy();
  ok(`${w}px mid-page card → ${href} opens at top`, atTop === 0, `scrollY=${atTop}`);

  // 4 · Back restores the previous position (not forced to top)
  await p.goBack();
  await p.waitForURL("**/learn", { timeout: 60000 });
  await p.waitForTimeout(900);
  const back = await sy();
  ok(`${w}px Back returns to earlier position`, back > 500, `scrollY=${back}`);
  await ctx.close();
}
await b.close();
const failed = results.filter((r) => !r[1]).length;
console.log(`${results.length - failed}/${results.length} passed`);
process.exit(failed ? 1 : 0);
