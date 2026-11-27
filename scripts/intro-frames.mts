// Deterministic intro frames: Playwright's fake clock steps time to each scene, so slow software
// rendering can't skip stages. BASE=http://localhost:3177 node scripts/intro-frames.mts
import { chromium } from "playwright";
const BASE = process.env.BASE ?? "http://localhost:3177";
const b = await chromium.launch({ args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
for (const [label, vp] of [["desktop", { width: 1440, height: 900 }], ["mobile", { width: 390, height: 844 }]] as const) {
  const ctx = await b.newContext({ viewport: vp });
  await ctx.addInitScript(() => { (window as unknown as { __INTRO_HOLD__: boolean }).__INTRO_HOLD__ = true; });
  const p = await ctx.newPage();
  const errors: string[] = [];
  p.on("pageerror", (e) => errors.push(e.message));
  p.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });
  await p.clock.install();
  await p.goto(BASE + "/", { waitUntil: "domcontentloaded", timeout: 120000 });
  // let the page and the lazy scene load with time running
  for (let i = 0; i < 60; i++) {
    await p.clock.runFor(500);
    if (await p.locator(".intro-root canvas").count()) break;
  }
  const shots: [number, string][] = [[700, "1-cloud"], [1500, "2-tetra"], [2400, "3-cube"], [3300, "4-dodeca"], [4500, "5-question"], [5500, "6-answer"], [7200, "7-logo-reveal"]];
  let tNow = 0;
  for (const [t, name] of shots) {
    await p.clock.runFor(t - tNow);
    tNow = t;
    await p.screenshot({ path: `.qa/intro2-${label}-${name}.png`, timeout: 180000 });
  }
  const seq = await p.locator(".intro-seq-label").innerText().catch(() => "");
  console.log(`${label}: frames saved; sequence label at end: "${seq}"; errors: ${errors.length} ${errors.join(" | ")}`);
  await ctx.close();
}
await b.close();
