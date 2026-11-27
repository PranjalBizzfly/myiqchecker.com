// Crawls a running server: `npm start` then `npm run crawl` (BASE defaults to http://localhost:3000).
const BASE = process.env.BASE ?? "http://localhost:3000";
const sm = await (await fetch(`${BASE}/sitemap.xml`)).text();
const urls = [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
const problems: string[] = [];
const titles = new Map<string, string>();
const descs = new Map<string, string>();
const links = new Set<string>();

for (const path of urls) {
  const res = await fetch(BASE + path);
  const html = await res.text();
  if (res.status !== 200) { problems.push(`${res.status} ${path}`); continue; }
  const h1 = (html.match(/<h1[\s>]/g) ?? []).length;
  if (h1 !== 1) problems.push(`${h1} h1 tags on ${path}`);
  const title = html.match(/<title>([^<]*)<\/title>/)?.[1] ?? "";
  const desc = html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? "";
  const canon = html.match(/<link rel="canonical" href="([^"]*)"/)?.[1];
  if (!title) problems.push(`missing title ${path}`);
  if (!desc) problems.push(`missing description ${path}`);
  if (!canon) problems.push(`missing canonical ${path}`);
  if (/noindex/.test(html)) problems.push(`noindex on ${path}`);
  if (titles.has(title)) problems.push(`duplicate title "${title}" ${path} = ${titles.get(title)}`); else titles.set(title, path);
  if (descs.has(desc)) problems.push(`duplicate description ${path} = ${descs.get(desc)}`); else descs.set(desc, path);
  for (const m of html.matchAll(/(?:href|src)="(\/[^"#]*)/g)) links.add(m[1].split("?")[0]);
  for (const m of html.matchAll(/<img (?![^>]*alt=)/g)) problems.push(`img without alt on ${path} ${m.index}`);
}

for (const l of links) {
  if (l.startsWith("/_next/")) continue;
  const r = await fetch(BASE + l, { method: "GET" });
  if (r.status !== 200) problems.push(`broken internal link/asset ${r.status} ${l}`);
}
const nf = await fetch(`${BASE}/learn/this-page-does-not-exist`);
if (nf.status !== 404) problems.push(`unknown slug returned ${nf.status}, expected 404`);
const nf2 = await fetch(`${BASE}/not-a-section`);
if (nf2.status !== 404) problems.push(`unknown section returned ${nf2.status}, expected 404`);

console.log(`crawled ${urls.length} sitemap URLs, checked ${links.size} unique internal links/assets`);
problems.forEach((p) => console.log("PROBLEM " + p));
console.log(problems.length ? `${problems.length} problems` : "no problems found");
process.exit(problems.length ? 1 : 0);
