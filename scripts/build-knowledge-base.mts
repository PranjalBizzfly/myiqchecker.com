/**
 * Builds knowledge-base/website-knowledge-base.md for THIS website from what its pages actually show.
 *
 *   npm run build && npx next start -p 3199      (any running copy of the site works)
 *   npm run kb -- http://localhost:3199
 *
 * It reads /sitemap.xml from the running site, fetches every page, keeps the visible text of <main>
 * (plus the footer once) and writes one Markdown file. Nothing is written by hand,
 * so the file only ever says what the website says. Re-run it after content changes.
 *
 * Reusing it on another website: run it against that site and keep its own knowledge-base folder.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const base = (process.argv[2] ?? "http://localhost:3199").replace(/\/$/, "");
const OUT = "knowledge-base/website-knowledge-base.md";
const REPLIES = "knowledge-base/conversation-replies.md";
const SKIP = [/^\/admin/, /^\/site-map$/, /^\/search-index/];

const ENT: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", ndash: "–", mdash: "—", rsquo: "’", lsquo: "‘", ldquo: "“", rdquo: "”", hellip: "…", middot: "·" };
const decode = (s: string) =>
  s.replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16))).replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(+d)).replace(/&([a-z]+);/gi, (m, n) => ENT[n.toLowerCase()] ?? m);

function pathOf(href: string): string | null {
  if (href.startsWith("#")) return null;
  if (href.startsWith("/") && !href.startsWith("//")) return href.split("#")[0] || "/";
  try {
    const u = new URL(href, base);
    if (u.origin === base || u.hostname === "myiqchecker.com") return u.pathname + u.search;
  } catch {}
  return null;
}

function toMarkdown(html: string): string {
  let s = html
    .replace(/<(script|style|noscript|svg|template|canvas|iframe|select)\b[\s\S]*?<\/\1>/gi, "")
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/<[^>]+aria-hidden="true"[^>]*>\s*<\/[a-z0-9]+>/gi, "")
    .replace(/<a\b[^>]*?href="([^"]*)"[^>]*>([\s\S]*?)<\/a>/gi, (_, href: string, inner: string) => {
      const text = inner.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
      if (!text) return "";
      const p = /^(mailto:|tel:)/.test(href) ? href.replace(/^(mailto:|tel:)/, "") : pathOf(decode(href));
      return p && !/^(mailto|tel)/.test(href) ? `[${text}](${p})` : text;
    })
    .replace(/<h1\b[^>]*>/gi, "\n\n# ").replace(/<h2\b[^>]*>/gi, "\n\n### ").replace(/<h3\b[^>]*>/gi, "\n\n#### ").replace(/<h[4-6]\b[^>]*>/gi, "\n\n##### ")
    .replace(/<li\b[^>]*>/gi, "\n- ")
    .replace(/<(br|hr)\b[^>]*>/gi, "\n")
    .replace(/<\/(td|th)>/gi, " | ")
    .replace(/<\/(p|div|section|article|ul|ol|tr|table|details|summary|h[1-6]|dt|dd|figure|figcaption|blockquote|form|label|button)>/gi, "\n")
    .replace(/<[^>]+>/g, "");
  s = decode(s).replace(/\)\[/g, ")\n["); // cards that sit side by side get a line each
  const lines = s.split("\n").map((l) => l.replace(/[ \t]+/g, " ").replace(/\s*\|\s*$/, "").trim());
  const out: string[] = [];
  for (const l of lines) {
    if (!l) { if (out.length && out[out.length - 1] !== "") out.push(""); continue; }
    if (out[out.length - 1] === l) continue;
    out.push(l);
  }
  return out.join("\n").trim();
}

const grab = (html: string, tag: string) => html.match(new RegExp(`<${tag}\\b[^>]*>([\\s\\S]*?)</${tag}>`, "i"))?.[1] ?? "";

async function get(url: string): Promise<string> {
  for (let i = 0; i < 3; i++) {
    try {
      const r = await fetch(url, { redirect: "follow" });
      if (r.ok) return await r.text();
    } catch {}
  }
  throw new Error(`Could not fetch ${url}`);
}

const sitemap = await get(`${base}/sitemap.xml`);
const paths = [...new Set([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname || "/"))].filter((p) => !SKIP.some((r) => r.test(p)));
paths.push("/ama");

type Page = { path: string; title: string; body: string };
const pages: Page[] = [];
let home = "";
for (let i = 0; i < paths.length; i += 8) {
  await Promise.all(
    paths.slice(i, i + 8).map(async (path) => {
      const html = await get(base + path);
      if (path === "/") home = html;
      const main = grab(html, "main");
      const md = toMarkdown(main);
      const title = md.match(/^# (.+)$/m)?.[1] ?? decode(html.match(/<title>([^<]*)/i)?.[1] ?? path).replace(/\s*[—|-]\s*MyIQChecker.*$/i, "");
      const half = title.length / 2;
      const clean = Number.isInteger(half) && title.slice(0, half) === title.slice(half) ? title.slice(0, half) : title;
      pages.push({ path, title: clean, body: md.replace(/^# .+\n?/m, "").trim() });
    }),
  );
}
pages.sort((a, b) => (a.path === "/" ? -1 : b.path === "/" ? 1 : a.path.localeCompare(b.path)));

// Blocks repeated on many pages (call-to-action bands, related-link strips) say nothing about the page itself
const freq = new Map<string, number>();
for (const p of pages) for (const l of new Set(p.body.split("\n"))) if (l.length > 25 && !l.startsWith("#")) freq.set(l, (freq.get(l) ?? 0) + 1);
const common = (l: string) => (freq.get(l) ?? 0) > 12;
for (const p of pages) {
  p.body = p.body.split("\n").filter((l) => !common(l)).join("\n").replace(/\n{3,}/g, "\n\n").trim();
}
const kept = pages.filter((p) => p.body.length > 40);

// The header menu is left out: it only repeats page names, which every page section below already has.
// The footer repeats the page menus (every page is already listed below), so keep only its other text
const footer = toMarkdown(grab(home, "footer"))
  .split("\n")
  .filter((l) => !/^(- )?\[/.test(l) && l !== "-")
  .join("\n")
  .replace(/\n{3,}/g, "\n\n");

const doc = [
  "# MyIQChecker website knowledge base",
  "",
  `Generated ${new Date().toISOString().slice(0, 10)} from the live pages of this website by scripts/build-knowledge-base.mts (${kept.length} pages).`,
  "Every statement below is text taken from a page of this website. Links are the website's own page addresses.",
  "To update: change the website content, then run `npm run kb -- <site url>` and redeploy. The AMA assistant reads this file only.",
  "",
  "## Site footer",
  "Path: /",
  "",
  footer,
  "",
  ...kept.flatMap((p) => [`## ${p.title}`, `Path: ${p.path}`, "", p.body, ""]),
  // Hand-written wording for greetings and "not found" replies; edit that file, not the generated one
  existsSync(REPLIES) ? readFileSync(REPLIES, "utf8") : "",
].join("\n");

mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, doc.replace(/\n{3,}/g, "\n\n"));
console.log(`${kept.length} pages, ${doc.length} characters -> ${OUT}`);
