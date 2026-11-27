import { readFileSync, writeFileSync } from "node:fs";
import { pageName } from "../src/content";

const miss: string[] = [];
const name = (href: string, old: string) => {
  const n = pageName(href);
  if (!n) miss.push(`${href} (${old})`);
  return n ?? old;
};

// Header mega menu
let nav = readFileSync("src/lib/nav.ts", "utf8").split('"/contact?topic=org"').join('"/contact/sales"');
nav = nav.replace(/\{ label: "([^"]*)", href: "([^"]*)" \}/g, (_m, l, h) => `{ label: ${JSON.stringify(name(h, l))}, href: "${h}" }`);
nav = nav.replace(/title: "([^"]*)",(\s+)href: "([^"]*)",/g, (_m, t, ws, h) => `title: ${JSON.stringify(name(h, t))},${ws}href: "${h}",`);
writeFileSync("src/lib/nav.ts", nav);

// Footer columns
let foot = readFileSync("src/components/footer.tsx", "utf8").split('"/contact?topic=org"').join('"/contact/sales"');
foot = foot.replace(/\["([^"]*)", "(\/[^"]*)"\]/g, (_m, l, h) => `[${JSON.stringify(name(h, l))}, "${h}"]`);
writeFileSync("src/components/footer.tsx", foot);

console.log("unknown hrefs:", miss);
