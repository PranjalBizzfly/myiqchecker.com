import { readFileSync, writeFileSync, renameSync, existsSync } from "node:fs";

// Static pages: H1 and breadcrumb become the page name; the old tagline moves up into the eyebrow.
const NAMES = {
  about: "About", contact: "Contact", faq: "FAQ", pricing: "Pricing", science: "Science",
  "for-individuals": "For Individuals", "for-organizations": "For Organizations",
  "free-sample-test": "Free Sample Test", "sample-report": "Sample Report", "how-it-works": "How It Works",
};
for (const [dir, name] of Object.entries(NAMES)) {
  const f = `src/app/${dir}/page.tsx`;
  let s = readFileSync(f, "utf8");
  const re = /<PageHero eyebrow="[^"]*" title="([^"]*)"(.*?)crumbs=\{\[\{ label: "[^"]*" \}\]\}/s;
  if (!re.test(s)) throw new Error(f);
  s = s.replace(re, (_m, tagline, mid) => `<PageHero eyebrow="${tagline}" title="${name}"${mid}crumbs={[{ label: "${name}" }]}`);
  writeFileSync(f, s);
}

// Legal pages move to URLs that match their names
for (const [from, to, name] of [["privacy", "privacy-policy", "Privacy Policy"], ["terms", "terms-of-service", "Terms Of Service"], ["refund", "refund-policy", "Refund Policy"]]) {
  if (existsSync(`src/app/${from}`)) renameSync(`src/app/${from}`, `src/app/${to}`);
  const f = `src/app/${to}/page.tsx`;
  let s = readFileSync(f, "utf8");
  s = s.replace(/crumb="[^"]*"/, `crumb="${name}"`).replace(/\n(\s+)title="[^"]*"/, `\n$1title="${name}"`).replace(`canonical: "/${from}"`, `canonical: "/${to}"`);
  writeFileSync(f, s);
}
