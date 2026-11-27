// Real-browser QA with Playwright (Chromium, software WebGL via SwiftShader).
//   BASE=http://localhost:3123 node scripts/browser-qa.mts shots   -> screenshots of key pages into .qa/
//   BASE=http://localhost:3123 node scripts/browser-qa.mts all     -> every sitemap route at 390px + 1440px
// Browsers live in ./.pw-browsers (set PLAYWRIGHT_BROWSERS_PATH accordingly).
import { chromium, type Page, type ConsoleMessage } from "playwright";
import { mkdirSync, writeFileSync } from "node:fs";

const BASE = process.env.BASE ?? "http://localhost:3000";
const mode = process.argv[2] ?? "shots";
mkdirSync(".qa", { recursive: true });

const browser = await chromium.launch({
  args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"],
});

type Result = { path: string; width: number; theme: string; errors: string[]; overflow: number; h1: number; ms: number };

function watch(page: Page, errors: string[]) {
  page.on("console", (m: ConsoleMessage) => {
    if (m.type() === "error" || /hydrat/i.test(m.text())) errors.push(`console.${m.type()}: ${m.text().slice(0, 300)}`);
  });
  page.on("pageerror", (e) => errors.push(`pageerror: ${e.message.slice(0, 300)}`));
  page.on("response", (r) => {
    if (r.status() >= 400 && r.url().startsWith(BASE)) errors.push(`HTTP ${r.status()} ${r.url()}`);
  });
}

async function check(path: string, width: number, theme: "dark" | "light", shot?: string): Promise<Result> {
  const ctx = await browser.newContext({ viewport: { width, height: width < 800 ? 844 : 900 }, deviceScaleFactor: 1 });
  await ctx.addInitScript((t) => localStorage.setItem("theme", t), theme);
  const page = await ctx.newPage();
  const errors: string[] = [];
  watch(page, errors);
  const t0 = Date.now();
  await page.goto(BASE + path, { waitUntil: "networkidle" });
  const ms = Date.now() - t0;
  // Scroll through so reveal + lazy content mounts, then back to top
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 700) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 90));
    }
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(1200); // let reveal transitions finish
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  const h1 = await page.locator("h1").count();
  if (shot) {
    // Viewport-sized frames while scrolling (what a visitor sees); full-page capture distorts sticky/WebGL layouts
    const total = await page.evaluate(() => document.body.scrollHeight);
    const vh = width < 800 ? 844 : 900;
    let n = 0;
    for (let y = 0; y < total && n < 14; y += vh, n++) {
      await page.evaluate((yy) => window.scrollTo(0, yy), y);
      await page.waitForTimeout(900);
      await page.screenshot({ path: `.qa/${shot}-${String(n).padStart(2, "0")}.png`, animations: "disabled", timeout: 90000 });
    }
  }
  await ctx.close();
  return { path, width, theme, errors, overflow, h1, ms };
}

/** Homepage 3D: canvas exists, draws non-background pixels, reacts to pointer and scroll. */
async function check3D() {
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  const errors: string[] = [];
  watch(page, errors);
  await page.goto(BASE + "/", { waitUntil: "networkidle" });
  await page.waitForSelector("canvas", { timeout: 20000 });
  await page.waitForTimeout(3000);
  const canvas = page.locator("canvas").first();
  const box = (await canvas.boundingBox())!;
  const sample = async (name: string) => {
    const buf = await canvas.screenshot({ path: `.qa/${name}.png` });
    return buf;
  };
  const a = await sample("3d-initial");
  await page.mouse.move(box.x + box.width * 0.9, box.y + box.height * 0.2);
  await page.waitForTimeout(1200);
  const b = await sample("3d-pointer");
  await page.evaluate(() => window.scrollTo(0, window.innerHeight * 0.6));
  await page.waitForTimeout(1800);
  const c = await page.locator("canvas").first().screenshot({ path: ".qa/3d-scrolled.png" });
  const diff = (x: Buffer, y: Buffer) => {
    let d = 0;
    const n = Math.min(x.length, y.length);
    for (let i = 0; i < n; i += 97) if (x[i] !== y[i]) d++;
    return d;
  };
  const drawn = await page.evaluate(() => {
    const cv = document.querySelector("canvas") as HTMLCanvasElement;
    const gl = (cv.getContext("webgl2") || cv.getContext("webgl")) as WebGLRenderingContext | null;
    if (!gl) return -1;
    const w = gl.drawingBufferWidth, h = gl.drawingBufferHeight;
    const px = new Uint8Array(w * h * 4);
    gl.readPixels(0, 0, w, h, gl.RGBA, gl.UNSIGNED_BYTE, px);
    let lit = 0;
    for (let i = 3; i < px.length; i += 4 * 50) if (px[i] > 0) lit++;
    return lit;
  });
  await ctx.close();
  return { canvasSize: `${Math.round(box.width)}x${Math.round(box.height)}`, litSamples: drawn, pointerChanged: diff(a, b) > 50, scrollChanged: diff(b, c) > 50, errors };
}

if (mode === "page") {
  // QA_PAGES="learn/percentiles-explained,pricing" (no leading slash, comma-separated)
  for (const p of (process.env.QA_PAGES ?? "").split(",").filter(Boolean)) {
    const name = p.split("/").join("_");
    for (const w of [1440, 390]) {
      const r = await check("/" + p, w, "dark", `page-${name}-${w}`);
      console.log(`/${p} @${w}: overflow=${r.overflow} h1=${r.h1} errors=${r.errors.length} ${r.errors.join(" | ")}`);
    }
  }
} else if (mode === "home") {
  const out = [await check("/", 1440, "dark", "home-1440-dark"), await check("/", 390, "dark", "home-390-dark"), await check("/", 1440, "light", "home-1440-light")];
  const three = await check3D();
  console.log("3D:", JSON.stringify(three));
  out.forEach((r) => console.log(`${r.path} @${r.width} ${r.theme}: overflow=${r.overflow} h1=${r.h1} errors=${r.errors.length} ${r.errors.join(" | ")}`));
} else if (mode === "shots") {
  const pages: [string, string][] = [
    ["/", "home"],
    ["/learn/percentiles-explained", "learn"],
    ["/cognitive-skills/symmetry-perception", "skills"],
    ["/organizations/credit-pools", "org"],
    ["/results/composite-iq-score", "results"],
    ["/pricing", "pricing"],
    ["/help/refunds", "help"],
    ["/free-sample-test", "sample"],
    ["/how-it-works", "how"],
  ];
  const out: Result[] = [];
  for (const [p, n] of pages) {
    out.push(await check(p, 1440, "dark", `${n}-1440-dark`));
    out.push(await check(p, 390, "dark", `${n}-390-dark`));
  }
  out.push(await check("/", 1440, "light", "home-1440-light"));
  out.push(await check("/", 820, "dark", "home-820-dark"));
  const three = await check3D();
  writeFileSync(".qa/shots.json", JSON.stringify({ three, pages: out }, null, 1));
  console.log("3D:", JSON.stringify(three));
  const bad = out.filter((r) => r.errors.length || r.overflow > 0 || r.h1 !== 1);
  console.log(`pages checked: ${out.length}, problems: ${bad.length}`);
  bad.forEach((r) => console.log(`  ${r.path} @${r.width} ${r.theme}: overflow=${r.overflow} h1=${r.h1} ${r.errors.join(" | ")}`));
} else {
  const sm = await (await fetch(`${BASE}/sitemap.xml`)).text();
  const paths = [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
  const results: Result[] = [];
  let i = 0;
  for (const p of paths) {
    results.push(await check(p, 390, i % 2 ? "light" : "dark"));
    results.push(await check(p, 1440, i % 2 ? "dark" : "light"));
    i++;
    if (i % 50 === 0) console.log(`…${i}/${paths.length}`);
  }
  const bad = results.filter((r) => r.errors.length || r.overflow > 0 || r.h1 !== 1);
  writeFileSync(".qa/all-routes.json", JSON.stringify(results, null, 1));
  console.log(`checked ${paths.length} routes × 2 viewports; problems: ${bad.length}`);
  bad.slice(0, 40).forEach((r) => console.log(`${r.path} @${r.width} ${r.theme}: overflow=${r.overflow} h1=${r.h1} ${r.errors.join(" | ")}`));
  const slow = [...results].sort((a, b) => b.ms - a.ms).slice(0, 3);
  console.log("slowest loads:", slow.map((r) => `${r.path}@${r.width} ${r.ms}ms`).join(", "));
}
await browser.close();
