// Counts visible words inside <main> for every sitemap route (excludes header/footer).
// BASE=http://localhost:3123 node scripts/word-audit.mts
const BASE = process.env.BASE ?? "http://localhost:3000";
const sm = await (await fetch(`${BASE}/sitemap.xml`)).text();
const paths = [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
const rows: { path: string; words: number }[] = [];
for (const p of paths) {
  const html = await (await fetch(BASE + p)).text();
  const main = html.slice(html.indexOf("<main"), html.indexOf("</main>"));
  const text = main
    .replace(/<script[\s\S]*?<\/script>/g, " ")
    .replace(/<style[\s\S]*?<\/style>/g, " ")
    .replace(/<svg[\s\S]*?<\/svg>/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&[a-z#0-9]+;/g, " ");
  rows.push({ path: p, words: text.split(/\s+/).filter((w) => /[a-z0-9]/i.test(w)).length });
}
rows.sort((a, b) => a.words - b.words);
const buckets = [400, 600, 800, 1000];
console.log(`pages: ${rows.length}`);
for (const b of buckets) console.log(`under ${b} words: ${rows.filter((r) => r.words < b).length}`);
console.log("lowest 40:");
rows.slice(0, 40).forEach((r) => console.log(`  ${r.words}\t${r.path}`));
const s = rows.map((r) => r.words).sort((a, b) => a - b);
console.log(`median ${s[s.length >> 1]}, max ${s.at(-1)}`);
