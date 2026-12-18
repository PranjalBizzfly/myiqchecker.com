/**
 * AMA interface tests: npm run test:ama-ui -- http://localhost:3199
 * Needs a running copy of the site (npm run build && npx next start -p 3199) and Playwright's browser
 * (PLAYWRIGHT_BROWSERS_PATH=.pw-browsers when it lives in the project). Runs in bright and dark mode, on a
 * desktop, a phone and a phone held sideways.
 */
import { chromium, type Browser, type Page } from "playwright";

const BASE = (process.argv[2] ?? "http://localhost:3199").replace(/\/$/, "");
const browser: Browser = await chromium.launch({ args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
let failed = 0;
let run = 0;
const ok = (name: string, pass: boolean, extra = "") => {
  if (!pass) failed++;
  console.log(pass ? "PASS" : "FAIL", name, pass ? "" : extra);
};
const click = (p: Page, s: string) => p.evaluate((sel) => (document.querySelector(sel) as HTMLElement).click(), s);
/** Relative luminance 0..1 of a CSS colour string such as "rgb(12, 14, 18)". */
const lum = (css: string) => {
  const m = css.match(/[\d.]+/g)?.slice(0, 3).map(Number) ?? [0, 0, 0];
  const [r, g, b] = m.map((v) => { const c = v / 255; return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

async function open(theme: "light" | "dark", w: number, h: number, block?: (p: Page) => Promise<void>) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, extraHTTPHeaders: { "x-forwarded-for": `10.20.${++run}.1` } });
  await ctx.addInitScript((t) => localStorage.setItem("theme", t), theme);
  const page = await ctx.newPage();
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  if (block) await block(page);
  await page.goto(BASE + "/pricing", { waitUntil: "networkidle" });
  await click(page, ".amaw-launcher");
  await page.waitForTimeout(700);
  return { page, ctx, errors };
}
const settled = (p: Page) => p.waitForFunction(() => !document.querySelector(".amaw-typing") && !(document.querySelector("#amaw-q") as HTMLTextAreaElement).disabled);
const ask = async (p: Page, q: string) => { await p.fill("#amaw-q", q); await p.press("#amaw-q", "Enter"); await p.waitForTimeout(150); await settled(p); };
const lastBot = (p: Page) => p.locator(".amaw-msg.amaw-bot:not(.amaw-typing)").last();

for (const theme of ["light", "dark"] as const) {
  for (const [w, h] of [[1280, 800], [390, 844], [568, 320]] as const) {
    const tag = `${theme} ${w}x${h}`;
    console.log(`== ${tag}`);
    const { page: p, ctx, errors } = await open(theme, w, h);

    // fresh chat: starter questions
    const chips = p.locator(".amaw-chip");
    const few = await chips.count();
    ok(`${tag}: only a few starter questions show at first (4 plus "More questions")`, few === 5 && (await p.locator(".amaw-more").count()) === 1, `count ${few}`);
    ok(`${tag}: the full list is not shown yet`, (await p.locator(".amaw-starter-group").count()) === 0);
    await p.locator(".amaw-more").evaluate((e) => (e as HTMLElement).click());
    ok(`${tag}: "More questions" opens every question, grouped by category`, (await p.locator(".amaw-starter-group h3").count()) >= 5 && (await chips.count()) >= 10);
    await p.locator(".amaw-more").evaluate((e) => (e as HTMLElement).click());
    ok(`${tag}: "Fewer questions" goes back to the short list`, (await chips.count()) === 5 && (await p.locator(".amaw-starter-group").count()) === 0);
    ok(`${tag}: the welcome message is still there`, ((await p.locator(".amaw-msg").first().textContent()) ?? "").includes("Ask me anything"));

    // theme: chips and bubbles use the theme colours (no white boxes in dark mode, no dark boxes in light mode)
    const chipBg = await chips.first().evaluate((e) => getComputedStyle(e).backgroundColor);
    const chipFg = await chips.first().evaluate((e) => getComputedStyle(e).color);
    const botBg = await p.locator(".amaw-bot").first().evaluate((e) => getComputedStyle(e).backgroundColor);
    ok(`${tag}: chip colours match the theme`, theme === "dark" ? lum(chipBg) < 0.25 && lum(chipFg) > 0.5 : lum(chipBg) > 0.5 && lum(chipFg) < 0.25, `${chipBg} / ${chipFg}`);
    ok(`${tag}: message bubble matches the theme`, theme === "dark" ? lum(botBg) < 0.25 : lum(botBg) > 0.5, botBg);

    // choosing a starter sends it
    const label = ((await chips.first().textContent()) ?? "").trim();
    await chips.first().evaluate((e) => (e as HTMLElement).click());
    await p.waitForTimeout(150);
    await settled(p);
    const mine = await p.locator(".amaw-me").first().textContent();
    ok(`${tag}: a starter is sent as the visitor's question`, mine?.trim() === label, `${mine} vs ${label}`);
    ok(`${tag}: the starter list goes away after the first question`, (await p.locator(".amaw-starters:not(.amaw-next)").count()) === 0);
    const nextChips = p.locator(".amaw-next .amaw-chip");
    const nextCount = await nextChips.count();
    ok(`${tag}: 1 to 3 follow-up questions appear under the answer`, nextCount >= 1 && nextCount <= 3, `count ${nextCount}`);
    const nextTexts = await nextChips.allTextContents();
    ok(`${tag}: a follow-up is never the question just asked`, !nextTexts.map((x) => x.trim().toLowerCase()).includes(label.toLowerCase()), nextTexts.join(" | "));
    const answer = ((await lastBot(p).textContent()) ?? "").trim();
    ok(`${tag}: the answer is real, not the contact fallback`, answer.length > 40 && !/^Please contact us/.test(answer), answer.slice(0, 80));

    // related links
    const links = lastBot(p).locator(".amaw-related a");
    const n = await links.count();
    ok(`${tag}: related pages are shown (1 to 3)`, n >= 1 && n <= 3, `n=${n}`);
    const hrefs = await links.evaluateAll((els) => els.map((e) => e.getAttribute("href") ?? ""));
    ok(`${tag}: every related link is a path on this site`, hrefs.every((x) => /^\/[^/\\]/.test(x) || x === "/"), hrefs.join());
    const linkFg = await links.first().evaluate((e) => getComputedStyle(e).color);
    const linkBg = await lastBot(p).evaluate((e) => getComputedStyle(e).backgroundColor);
    ok(`${tag}: related links are readable on the bubble`, Math.abs(lum(linkFg) - lum(linkBg)) > 0.15, `${linkFg} on ${linkBg}`);

    // choosing a follow-up sends it, and the row moves under the new answer
    const follow = ((await nextChips.first().textContent()) ?? "").trim();
    await nextChips.first().evaluate((e) => (e as HTMLElement).click());
    await p.waitForTimeout(150);
    await settled(p);
    ok(`${tag}: a follow-up question is sent when chosen`, ((await p.locator(".amaw-me").last().textContent()) ?? "").trim() === follow, follow);
    ok(`${tag}: follow-ups show under the latest answer only`, (await p.locator(".amaw-next").count()) === 1);

    // small talk: no links, friendly reply
    await ask(p, "hi");
    ok(`${tag}: small talk gets a greeting and no related links`, /^Hi!/.test(((await lastBot(p).textContent()) ?? "").trim()) && (await lastBot(p).locator(".amaw-related").count()) === 0);
    await ask(p, "Help me understand the pricing plans");
    ok(`${tag}: "help me understand the pricing plans" reaches pricing, not small talk`, /\$3\.99/.test((await lastBot(p).textContent()) ?? ""));
    await ask(p, "Who won the 2022 World Cup?");
    ok(`${tag}: an unknown question gets the contact reply with a Contact link`, /contact us/i.test((await lastBot(p).textContent()) ?? "") && (await lastBot(p).locator('.amaw-related a[href="/contact"]').count()) === 1);
    await ask(p, "कैसे हो");
    ok(`${tag}: a Hindi message gets a Hindi reply`, /मैं ठीक हूँ/.test((await lastBot(p).textContent()) ?? ""));

    // existing behaviour
    await p.press("#amaw-q", "Enter");
    ok(`${tag}: an empty question is rejected`, ((await p.textContent("#amaw-question-err")) ?? "") === "Please type your question.");
    await p.fill("#amaw-q", "x".repeat(700));
    ok(`${tag}: input is capped at 600 characters`, (await p.inputValue("#amaw-q")).length <= 600);
    await p.fill("#amaw-q", "");
    const box = await p.locator(".amaw-panel").boundingBox();
    ok(`${tag}: the panel fits the screen`, !!box && box.x >= -1 && box.y >= -1 && box.x + box.width <= w + 1 && box.y + box.height <= h + 1, JSON.stringify(box));
    ok(`${tag}: no sideways scrolling`, await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth && [...document.querySelectorAll(".amaw-log, .amaw-panel, .amaw-form")].every((e) => e.scrollWidth <= e.clientWidth + 1)));
    const input = await p.locator("#amaw-q").boundingBox();
    ok(`${tag}: the input box stays on screen`, !!input && input.y + input.height <= h + 1);

    // a related link opens its page
    await p.keyboard.press("Escape");
    await click(p, ".amaw-launcher");
    await p.waitForTimeout(400);
    const first = p.locator(".amaw-related a").first();
    const target = await first.getAttribute("href");
    await first.evaluate((e) => (e as HTMLElement).click());
    await p.waitForURL((u) => u.pathname === target!.split(/[?#]/)[0], { timeout: 15000 }).catch(() => {});
    ok(`${tag}: clicking a related link opens that page`, new URL(p.url()).pathname === target!.split(/[?#]/)[0], `${p.url()} vs ${target}`);
    ok(`${tag}: no page errors`, errors.length === 0, errors.join(" | ").slice(0, 200));
    if (theme === "dark" || w === 1280) await p.screenshot({ path: `.scratch/ama-ui-${theme}-${w}.png` });
    await ctx.close();
  }
}

console.log("== starters unavailable");
{
  const { page: p, ctx } = await open("light", 390, 844, async (pg) => {
    await pg.route("**/api/ama", (route) => (route.request().method() === "GET" ? route.abort() : route.continue()));
  });
  ok("chat still works when the starter questions cannot load", (await p.locator(".amaw-chip").count()) === 0);
  await ask(p, "How much does a single test cost?");
  ok("a typed question still gets an answer", /\$3\.99/.test((await lastBot(p).textContent()) ?? ""));
  await ctx.close();
}

console.log("== server error");
{
  const { page: p, ctx } = await open("dark", 390, 844, async (pg) => {
    await pg.route("**/api/ama", (route) => (route.request().method() === "POST" ? route.fulfill({ status: 500, contentType: "application/json", body: "{}" }) : route.continue()));
  });
  await ask(p, "hello there friend");
  const text = (await lastBot(p).textContent()) ?? "";
  ok("a server error shows a friendly message, no technical details", /try again/i.test(text) && !/500|stack|undefined|TypeError/.test(text), text);
  await ask(p, "How much is it?");
  ok("the chat recovers after an error", (await p.locator(".amaw-msg").count()) >= 5);
  await ctx.close();
}

console.log("== an unsafe link in an answer is not drawn");
{
  const { page: p, ctx } = await open("light", 390, 844, async (pg) => {
    await pg.route("**/api/ama", (route) => route.request().method() === "POST" ? route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify({ ok: true, answer: "Test answer.", links: [{ label: "Bad", href: "javascript:alert(1)" }, { label: "Remote", href: "https://evil.example" }, { label: "Protocol relative", href: "//evil.example" }, { label: "Good", href: "/pricing" }] }) }) : route.continue());
  });
  await ask(p, "anything at all");
  const hrefs = await lastBot(p).locator(".amaw-related a").evaluateAll((els) => els.map((e) => e.getAttribute("href")));
  ok("only the safe link is drawn", hrefs.length === 1 && hrefs[0] === "/pricing", JSON.stringify(hrefs));
  await ctx.close();
}

await browser.close();
console.log(failed ? `\n${failed} FAILED` : "\nAll AMA interface checks passed");
process.exit(failed ? 1 : 0);
