import { readFileSync, writeFileSync } from "node:fs";

function edit(file, pairs) {
  let s = readFileSync(file, "utf8");
  for (const [a, b] of pairs) {
    const n = s.split(a).length - 1;
    if (n !== 1) throw new Error(`${file}: "${a}" found ${n} times`);
    s = s.replace(a, b);
  }
  writeFileSync(file, s);
}

/* Sections: name = label = H1, matching the URL key */
const sec = readFileSync("src/content/sections.ts", "utf8");
const names = {
  platform: "Platform", individuals: "Individuals", organizations: "Organizations", credits: "Credits",
  "api-integrations": "API Integrations", results: "Results", learn: "Learn", "cognitive-skills": "Cognitive Skills",
  guides: "Guides", help: "Help", legal: "Legal", compare: "Compare",
};
let out = sec;
for (const [key, name] of Object.entries(names)) {
  const re = new RegExp(`(key: "${key}",\\n\\s+label: )"[^"]*",(\\n\\s+title: )"[^"]*",`);
  if (!re.test(out)) throw new Error("section " + key);
  out = out.replace(re, `$1"${name}",$2"${name}",`);
}
writeFileSync("src/content/sections.ts", out);

/* Corp pages: short names, and new paths where the old slug didn't fit the name */
const corpFiles = ["about-offerings", "customers-resources", "business", "corporate-trust", "engagement-support", "legal", "ecosystem-a", "ecosystem-b", "deals"].map((f) => `src/content/corp/${f}.ts`);
const CORP = {
  "/about/mission-vision": ["/about/mission-and-vision", "Mission & Vision"],
  "/about/values": [null, "Values"],
  "/about/team": [null, "Team"],
  "/about/awards": ["/about/awards-and-recognition", "Awards & Recognition"],
  "/vendors/requirements": ["/vendors/vendor-requirements", "Vendor Requirements"],
  "/vendors/policies": ["/vendors/vendor-policies", "Vendor Policies"],
  "/affiliates/join": ["/affiliates/join-affiliates", "Join Affiliates"],
  "/affiliates/terms": ["/affiliates/affiliate-terms", "Affiliate Terms"],
  "/csr": [null, "CSR"],
  "/trust": [null, "Trust"],
  "/speak-up/ethics": [null, "Ethics"],
  "/speak-up/workplace": [null, "Workplace"],
  "/speak-up/whistleblower": [null, "Whistleblower"],
  "/support/faq": ["/support/support-faq", "Support FAQ"],
  "/support/contact": ["/support/contact-support", "Contact Support"],
  "/contact/sales": [null, "Sales"],
  "/contact/media": [null, "Media"],
  "/contact/partners": ["/contact/partnerships", "Partnerships"],
  "/legal/terms": ["/legal/terms-summary", "Terms Summary"],
  "/legal/privacy": ["/legal/privacy-summary", "Privacy Summary"],
  "/legal/cookies": ["/legal/cookie-notice", "Cookie Notice"],
  "/legal/notices": [null, "Notices"],
  "/legal/licenses": [null, "Licenses"],
  "/legal/dpa": ["/legal/data-processing-agreement", "Data Processing Agreement"],
  "/deals/11-11-singles-day": [null, "11.11 Singles' Day"],
  "/deals/startup-small-business": ["/deals/startups-and-small-business", "Startups & Small Business"],
};
const moved = {};
for (const f of corpFiles) {
  let s = readFileSync(f, "utf8");
  for (const [p, [np, label]] of Object.entries(CORP)) {
    const re = new RegExp(`path: "${p.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&")}",(\\s+)navLabel: ("[^"]*"|'[^']*'),`);
    if (!re.test(s)) continue;
    s = s.replace(re, `path: "${np ?? p}",$1navLabel: ${JSON.stringify(label)},`);
    if (np) moved[p] = np;
  }
  writeFileSync(f, s);
}
console.log(JSON.stringify(moved, null, 1));
writeFileSync(".scratch/moved-corp.json", JSON.stringify(moved));

/* Article whose slug can't carry its name */
edit("src/content/pages/individuals.ts", [['slug: "what-you-get-for-399"', 'slug: "what-you-get-for-3-99"']]);
