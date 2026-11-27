import { readFileSync, writeFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const moved = {
  ...JSON.parse(readFileSync(".scratch/moved-corp.json", "utf8")),
  "/privacy": "/privacy-policy",
  "/terms": "/terms-of-service",
  "/refund": "/refund-policy",
  "/individuals/what-you-get-for-399": "/individuals/what-you-get-for-3-99",
};
writeFileSync(".scratch/moved-all.json", JSON.stringify(moved, null, 1));

const files = [];
const walk = (d) => {
  for (const n of readdirSync(d)) {
    const p = join(d, n);
    if (statSync(p).isDirectory()) walk(p);
    else if (/\.(ts|tsx|mts|md)$/.test(n)) files.push(p);
  }
};
walk("src");
walk("scripts");

let total = 0;
for (const f of files) {
  let s = readFileSync(f, "utf8");
  const before = s;
  for (const [from, to] of Object.entries(moved)) {
    const esc = from.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&");
    // only whole paths: followed by a quote, backtick, ?, #, ) or whitespace
    const re = new RegExp(`(["'\`(])${esc}(?=["'\`?#)\\s])`, "g");
    s = s.replace(re, (_m, q) => {
      total++;
      return q + to;
    });
  }
  if (s !== before) writeFileSync(f, s);
}
console.log("replaced", total);
