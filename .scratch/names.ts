import { ENTRIES } from "../src/content";
import { nameFromSlug } from "../src/lib/page-name";
for (const e of ENTRIES) console.log(`${e.path.padEnd(70)} ${nameFromSlug(e.slug)}`);
