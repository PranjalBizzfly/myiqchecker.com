import { ENTRIES, STATIC_ROUTES } from "../src/content";
import { SECTIONS, SECTION_ORDER } from "../src/content/sections";
import { CORP_PAGES } from "../src/content/corp";

const slugify = (s: string) =>
  s.toLowerCase().replace(/&/g, " and ").replace(/['’]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

let bad = 0;
const rows: string[] = [];
for (const s of SECTION_ORDER) if (slugify(SECTIONS[s].label) !== s) rows.push(`SECTION /${s}  label="${SECTIONS[s].label}" -> /${slugify(SECTIONS[s].label)}`);
for (const r of STATIC_ROUTES) if (r.path !== "/" && slugify(r.title) !== r.path.slice(1)) rows.push(`STATIC ${r.path} title="${r.title}"`);
for (const e of ENTRIES) if (slugify(e.title) !== e.slug) { bad++; rows.push(`ENTRY ${e.path}  "${e.title}"`); }
let cbad = 0;
for (const p of CORP_PAGES) {
  const last = p.path.split("/").pop()!;
  if (slugify(p.navLabel) !== last) { cbad++; rows.push(`CORP ${p.path} nav="${p.navLabel}" title="${p.title}"`); }
}
console.log(rows.join("\n"));
console.log({ entries: ENTRIES.length, entryMismatch: bad, corp: CORP_PAGES.length, corpMismatch: cbad });
