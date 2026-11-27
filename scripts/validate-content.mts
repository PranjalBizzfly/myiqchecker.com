// Content QA: run with `npm run validate`. Uses Node's built-in TypeScript type stripping.
import { readdirSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

const FILE_SECTION: Record<string, string> = {
  "learn-a": "learn",
  "learn-b": "learn",
};
const STATIC = ["/", "/for-individuals", "/for-organizations", "/pricing", "/sample-report", "/science", "/how-it-works", "/faq", "/about", "/contact", "/privacy-policy", "/terms-of-service", "/refund-policy", "/free-sample-test", "/site-map"];
const SECTIONS = ["platform", "individuals", "organizations", "credits", "api-integrations", "results", "learn", "cognitive-skills", "guides", "help", "legal", "compare"];
const FORBIDDEN = [/certif(ied|icate)/i, /clinically (validated|proven)/i, /\d+% (accurate|accuracy)/i, /diagnos(e|is) (adhd|autism|disab)/i, /api\/v\d/i, /Bearer /, /Lumen|Northwind|Vertex|Quanta|Helios|Kestrel|Praxis/];

type P = { slug: string; title: string; metaTitle: string; metaDescription: string; intro: string; sections: { heading: string; paragraphs: string[]; bullets?: string[] }[]; faqs?: { q: string; a: string }[]; keyPoints?: string[]; steps?: { title: string; text: string }[]; related?: string[]; layout: string };

const dir = join(process.cwd(), "src/content/pages");
const all: (P & { path: string })[] = [];
for (const f of readdirSync(dir).filter((f) => f.endsWith(".ts") && (SECTIONS.includes(f.replace(/.ts$/, "")) || f.startsWith("learn-")))) {
  const name = f.replace(/\.ts$/, "");
  const section = FILE_SECTION[name] ?? name;
  const mod = await import(pathToFileURL(join(dir, f)).href);
  for (const p of mod.pages as P[]) all.push({ ...p, path: `/${section}/${p.slug}` });
}

const known = new Set([...STATIC, ...SECTIONS.map((s) => `/${s}`), ...all.map((p) => p.path)]);
const errors: string[] = [];
const warn: string[] = [];
const dup = (key: (p: P) => string, label: string) => {
  const seen = new Map<string, string>();
  for (const p of all) {
    const k = key(p).trim().toLowerCase();
    if (seen.has(k)) errors.push(`duplicate ${label}: ${p.path} = ${seen.get(k)}`);
    else seen.set(k, p.path);
  }
};
dup((p) => (p as P & { path: string }).path, "path");
dup((p) => p.metaTitle, "metaTitle");
dup((p) => p.metaDescription, "metaDescription");
dup((p) => p.title, "title");

const words = (p: P) =>
  [p.intro, ...(p.keyPoints ?? []), ...(p.steps ?? []).flatMap((s) => [s.title, s.text]), ...p.sections.flatMap((s) => [s.heading, ...s.paragraphs, ...(s.bullets ?? [])]), ...(p.faqs ?? []).flatMap((f) => [f.q, f.a])]
    .join(" ")
    .split(/\s+/).length;

let total = 0;
for (const p of all) {
  const w = words(p);
  total += w;
    const floor = 400;
  if (w < floor) errors.push(`thin (${w} words): ${p.path}`);
  else if (w < 500) warn.push(`short (${w} words): ${p.path}`);
  if (p.metaTitle.length > 65) warn.push(`long metaTitle (${p.metaTitle.length}): ${p.path}`);
  if (p.metaDescription.length < 100 || p.metaDescription.length > 170) warn.push(`metaDescription length ${p.metaDescription.length}: ${p.path}`);
  if (p.layout === "steps" && !p.steps?.length) errors.push(`steps layout without steps: ${p.path}`);
  for (const r of p.related ?? []) if (!known.has(r)) warn.push(`unknown related link ${r} on ${p.path} (filtered at render)`);
  const text = JSON.stringify(p);
  for (const re of FORBIDDEN) if (re.test(text)) warn.push(`review wording ${re} on ${p.path}`);
}

const routes = STATIC.length + SECTIONS.length + all.length;
console.log(`content pages: ${all.length}, hand-built: ${STATIC.length}, hubs: ${SECTIONS.length}, total routes: ${routes}`);
console.log(`average words per content page: ${Math.round(total / all.length)}`);
warn.forEach((w) => console.log("WARN  " + w));
errors.forEach((e) => console.log("ERROR " + e));
if (routes !== 300) errors.push(`expected 300 routes, got ${routes}`), console.log(`ERROR expected 300 routes, got ${routes}`);
process.exit(errors.length ? 1 : 0);
