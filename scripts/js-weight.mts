// Measures initial JS shipped per page and checks that three.js is not in any page's initial chunks.
// Usage: BASE=http://localhost:3123 node scripts/js-weight.mts / /learn/what-is-iq
const BASE = process.env.BASE ?? "http://localhost:3000";
const paths = ["/", "/learn/what-is-iq", "/pricing", "/help/refunds", "/organizations/credit-pools"];
for (const p of paths) {
  const html = await (await fetch(BASE + p)).text();
  const chunks = [...new Set([...html.matchAll(/\/_next\/static\/chunks\/[^"']+?\.js/g)].map((m) => m[0]))];
  let bytes = 0;
  let three = false;
  for (const c of chunks) {
    const js = await (await fetch(BASE + c)).text();
    bytes += js.length;
    if (js.includes("WebGLRenderer")) three = true;
  }
  console.log(`${p}: ${chunks.length} initial chunks, ${(bytes / 1024).toFixed(0)} KB uncompressed, three.js in initial load: ${three}`);
}
