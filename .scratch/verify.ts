import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { ENTRIES, STATIC_ROUTES, KNOWN_PATHS, pageName } from "../src/content";
import { SECTIONS, SECTION_ORDER } from "../src/content/sections";
import { CORP_PAGES, CORP_HUBS } from "../src/content/corp";
import { NAV } from "../src/lib/nav";
import { slugify } from "../src/lib/page-name";

const fail: string[] = [];
const last = (p: string) => p.split("/").pop()!;

// 1. URL slug == slugify(page name)
for (const s of SECTION_ORDER) if (slugify(SECTIONS[s].label) !== s || SECTIONS[s].title !== SECTIONS[s].label) fail.push(`section /${s}`);
for (const r of STATIC_ROUTES) if (r.path !== "/" && slugify(r.title) !== r.path.slice(1)) fail.push(`static ${r.path}`);
for (const e of ENTRIES) if (slugify(e.title) !== e.slug) fail.push(`entry ${e.path} "${e.title}"`);
for (const p of CORP_PAGES) if (slugify(p.navLabel) !== last(p.path)) fail.push(`corp ${p.path} "${p.navLabel}"`);
for (const [k, h] of Object.entries(CORP_HUBS)) if (slugify(h.label) !== k) fail.push(`hub /${k}`);
const urlMismatch = fail.length;

// 2. header menu link text == page name
let navLinks = 0;
for (const item of NAV)
  for (const c of item.columns ?? []) {
    for (const l of [{ label: c.title, href: c.href }, ...c.links]) {
      navLinks++;
      const n = pageName(l.href);
      if (n !== l.label) fail.push(`nav "${l.label}" -> ${l.href} (${n})`);
    }
  }
// 3. footer column link text == page name, no duplicate hrefs
const foot = readFileSync("src/components/footer.tsx", "utf8");
const fl = [...foot.matchAll(/\["([^"]*)", "(\/[^"]*)"\]/g)];
const seen = new Set<string>();
for (const [, l, h] of fl) {
  if (pageName(h) !== l) fail.push(`footer "${l}" -> ${h}`);
  if (seen.has(h)) fail.push(`footer duplicate ${h}`);
  seen.add(h);
}

// 4. every internal link in src points to a real page
const redirects = [...readFileSync("next.config.ts", "utf8").matchAll(/\["(\/[^"]*)", "(\/[^"]*)"\]/g)].map((m) => [m[1], m[2]]);
const sources = new Set(redirects.map((r) => r[0]));
for (const [, to] of redirects) if (sources.has(to) || !KNOWN_PATHS.has(to)) fail.push(`redirect chain/bad target ${to}`);
const files: string[] = [];
const walk = (d: string) => readdirSync(d).forEach((n) => (statSync(join(d, n)).isDirectory() ? walk(join(d, n)) : /\.(tsx?)$/.test(n) && files.push(join(d, n))));
walk("src");
let links = 0;
const ROUTES_EXTRA = new Set(["/search-index.json", "/sitemap.xml", "/robots.txt"]);
for (const f of files) {
  const s = readFileSync(f, "utf8");
  for (const m of s.matchAll(/(?:href=|href: |related: \[|, |\[)"(\/[a-z0-9][a-z0-9\-/]*)(?:[?#][^"]*)?"/g)) {
    const p = m[1].replace(/\/$/, "");
    if (p.startsWith("/_next") || p.startsWith("/api/") || ROUTES_EXTRA.has(p) || /\.(png|svg|jpg|ico|webp|json)$/.test(p)) continue;
    links++;
    if (!KNOWN_PATHS.has(p)) fail.push(`broken link ${p} in ${f}`);
  }
}
for (const e of ENTRIES) for (const r of e.related ?? []) if (!KNOWN_PATHS.has(r.split(/[?#]/)[0])) fail.push(`related ${r} on ${e.path}`);

console.log(fail.slice(0, 60).join("\n"));
console.log({ pages: KNOWN_PATHS.size, urlMismatch, navLinks, footerLinks: fl.length, internalLinksChecked: links, redirects: redirects.length, failures: fail.length });
