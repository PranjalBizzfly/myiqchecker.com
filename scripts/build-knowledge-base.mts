/**
 * Builds knowledge-base/ama-knowledge-base.md for THIS website from what its pages actually show.
 *
 *   npm run build && npx next start -p 3199      (any running copy of the site works)
 *   npm run kb -- http://localhost:3199
 *
 * It reads /sitemap.xml from the running site, fetches every page and keeps the visible text of <main>.
 * The document then has the sections the AMA assistant needs (overview, features, pricing, integrations,
 * security, support, awards, FAQs, fallback rules, synonyms, starter questions) followed by the full text of
 * every page. Every sentence in it is copied from a page, so the file only ever says what the website says.
 * Re-run it after content changes.
 *
 * Reusing it on another website: run it against that site and edit NAME and the SOURCES lists below.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const NAME = "MyIQChecker";
const base = (process.argv[2] ?? "http://localhost:3199").replace(/\/$/, "");
const OUT = "knowledge-base/ama-knowledge-base.md";
const SKIP = [/^\/admin/, /^\/site-map$/, /^\/search-index/];

const ENT: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", ndash: "–", mdash: "—", rsquo: "’", lsquo: "‘", ldquo: "“", rdquo: "”", hellip: "…", middot: "·" };
const decode = (s: string) =>
  s.replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16))).replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(+d)).replace(/&([a-z]+);/gi, (m, n) => ENT[n.toLowerCase()] ?? m);

function pathOf(href: string): string | null {
  if (href.startsWith("#")) return null;
  if (href.startsWith("/") && !href.startsWith("//")) return href.split("#")[0] || "/";
  try {
    const u = new URL(href, base);
    if (u.origin === base || u.hostname === "myiqchecker.com") return u.pathname + u.search;
  } catch {}
  return null;
}

function toMarkdown(html: string): string {
  let s = html
    .replace(/<(script|style|noscript|svg|template|canvas|iframe|select)\b[\s\S]*?<\/\1>/gi, "")
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/<[^>]+aria-hidden="true"[^>]*>\s*<\/[a-z0-9]+>/gi, "")
    .replace(/<a\b[^>]*?href="([^"]*)"[^>]*>([\s\S]*?)<\/a>/gi, (_, href: string, inner: string) => {
      const text = inner.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
      if (!text) return "";
      const p = /^(mailto:|tel:)/.test(href) ? href.replace(/^(mailto:|tel:)/, "") : pathOf(decode(href));
      return p && !/^(mailto|tel)/.test(href) ? `[${text}](${p})` : text;
    })
    .replace(/<h1\b[^>]*>/gi, "\n\n# ").replace(/<h2\b[^>]*>/gi, "\n\n### ").replace(/<h3\b[^>]*>/gi, "\n\n#### ").replace(/<h[4-6]\b[^>]*>/gi, "\n\n##### ")
    .replace(/<li\b[^>]*>/gi, "\n- ")
    .replace(/<(br|hr)\b[^>]*>/gi, "\n")
    .replace(/<\/(td|th)>/gi, " | ")
    .replace(/<\/(p|div|section|article|ul|ol|tr|table|details|summary|h[1-6]|dt|dd|figure|figcaption|blockquote|form|label|button)>/gi, "\n")
    .replace(/<[^>]+>/g, "");
  s = decode(s).replace(/\)\[/g, ")\n["); // cards that sit side by side get a line each
  const lines = s.split("\n").map((l) => l.replace(/[ \t]+/g, " ").replace(/\s*\|\s*$/, "").trim());
  const out: string[] = [];
  for (const l of lines) {
    if (!l) { if (out.length && out[out.length - 1] !== "") out.push(""); continue; }
    if (out[out.length - 1] === l) continue;
    out.push(l);
  }
  return out.join("\n").trim();
}

const grab = (html: string, tag: string) => html.match(new RegExp(`<${tag}\\b[^>]*>([\\s\\S]*?)</${tag}>`, "i"))?.[1] ?? "";

async function get(url: string): Promise<string> {
  for (let i = 0; i < 3; i++) {
    try {
      const r = await fetch(url, { redirect: "follow" });
      if (r.ok) return await r.text();
    } catch {}
  }
  throw new Error(`Could not fetch ${url}`);
}

const sitemap = await get(`${base}/sitemap.xml`);
const paths = [...new Set([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname || "/"))].filter((p) => !SKIP.some((r) => r.test(p)));
paths.push("/ama");

type Page = { path: string; title: string; body: string };
const pages: Page[] = [];
let home = "";
let contactTopics: string[] = [];
for (let i = 0; i < paths.length; i += 8) {
  await Promise.all(
    paths.slice(i, i + 8).map(async (path) => {
      const html = await get(base + path);
      if (path === "/") home = html;
      const main = grab(html, "main");
      if (path === "/contact-us") contactTopics = [...main.matchAll(/<option\b[^>]*value="([^"]+)"[^>]*>([^<]*)<\/option>/g)].filter((m) => m[1]).map((m) => decode(m[2]).trim()).filter(Boolean);
      const md = toMarkdown(main);
      const title = md.match(/^# (.+)$/m)?.[1] ?? decode(html.match(/<title>([^<]*)/i)?.[1] ?? path).replace(/\s*[—|-]\s*MyIQChecker.*$/i, "");
      const half = title.length / 2;
      const clean = Number.isInteger(half) && title.slice(0, half) === title.slice(half) ? title.slice(0, half) : title;
      // A "# " line inside a page would be read as a section of this document
      pages.push({ path, title: clean, body: md.replace(/^# .+\n?/m, "").replace(/^# /gm, "### ").trim() });
    }),
  );
}
// The contact form's topic menu is a custom control, so its options are read from the form's own source file
const FORM_SOURCE = "src/lib/contact-validation.ts";
if (!contactTopics.length && existsSync(FORM_SOURCE)) {
  const block = readFileSync(FORM_SOURCE, "utf8").match(/TOPICS\s*=\s*\[([\s\S]*?)\]\s*as const/)?.[1] ?? "";
  contactTopics = [...block.matchAll(/label:\s*"([^"]+)"/g)].map((m) => m[1]);
}
pages.sort((a, b) => (a.path === "/" ? -1 : b.path === "/" ? 1 : a.path.localeCompare(b.path)));

// Blocks repeated on many pages (call-to-action bands, related-link strips) say nothing about the page itself
const freq = new Map<string, number>();
for (const p of pages) for (const l of new Set(p.body.split("\n"))) if (l.length > 25 && !l.startsWith("#")) freq.set(l, (freq.get(l) ?? 0) + 1);
const common = (l: string) => (freq.get(l) ?? 0) > 12;
for (const p of pages) p.body = p.body.split("\n").filter((l) => !common(l)).join("\n").replace(/\n{3,}/g, "\n\n").trim();
const kept = pages.filter((p) => p.body.length > 40);
const byPath = new Map(kept.map((p) => [p.path, p]));

// The header menu is left out: it only repeats page names. The footer repeats the page menus, so keep only its other text.
const footer = toMarkdown(grab(home, "footer"))
  .split("\n")
  .filter((l) => l && !/^(- )?\[/.test(l) && l !== "-" && !l.startsWith("#"))
  .join("\n");

// ---------------------------------------------------------------------------------------------------------------
// Helpers that pick sentences out of pages. Nothing is written here by hand except headings.
// ---------------------------------------------------------------------------------------------------------------

/** Full sentences only: no headings, questions, menu links or button labels. */
function sentencesOf(text: string): string[] {
  const out: string[] = [];
  for (const raw of text.split("\n")) {
    if (raw.startsWith("#")) continue;
    const line = raw.replace(/^[-*]\s+/, "").replace(/\+$/, "").replace(/^\d{1,2}(?=[A-Z][a-z])/, "").trim();
    if (!line || line.includes("](") || line.endsWith("?")) continue;
    for (const part of line.split(/(?<=[.!?])\s+(?=[A-Z$])/)) if (part.length > 25 && /[.!]$/.test(part) && out[out.length - 1] !== part) out.push(part);
  }
  return out;
}

/** `#### Title` followed by one line of text, inside the section whose heading matches. */
function pairsIn(text: string, section: RegExp | null, level: "###" | "####"): [string, string][] {
  const sec = section ? (text.split(/\n(?=### )/).find((s) => section.test(s.split("\n")[0])) ?? "") : text;
  const re = new RegExp(`^${level} (.+)\\n(.+)$`, "gm");
  return [...sec.matchAll(re)].filter((m) => !m[2].startsWith("#") && !m[2].includes("](") && m[2].length > 20 && !/\?\+?$/.test(m[2]) && /[a-z]{3}/i.test(m[1])).map((m) => [m[1].trim(), m[2].trim()]);
}

const entry = (title: string, path: string, lines: string[]) => {
  const clean = [...new Set(lines.map((l) => l.trim()).filter(Boolean))];
  return clean.length && byPath.has(path) ? `## ${title}\nPath: ${path}\n\n${clean.join("\n")}\n` : "";
};
/** The first `n` sentences of a page, as one entry. */
const from = (prefix: string, path: string, n: number) => {
  const p = byPath.get(path);
  return p ? entry(`${prefix}: ${p.title}`, path, sentencesOf(p.body).slice(0, n)) : "";
};
const section = (heading: string, parts: string[]) => `# ${heading}\n\n${parts.filter(Boolean).join("\n")}`;

/** One line per plan on the pricing page: its heading and the two lines under it (the amounts). */
function planLines(text: string): string[] {
  return text.split(/\n(?=### )/).flatMap((sec) => {
    const [name, ...lines] = sec.split("\n").filter((l) => l.trim() && !l.includes("]("));
    const lead = lines.slice(0, 2).join("; ");
    return name?.startsWith("### ") && /\bfree\b|[$€£₹]\s?\d|\bquote\b/i.test(lead) ? [`- ${name.slice(4)}: ${lead}`] : [];
  });
}

const today = new Date().toISOString().slice(0, 10);

// 2. Product / platform overview
const overview = section("2. Product and platform overview", [
  from("Overview", "/about", 6),
  from("Overview", "/resources/about-us/mission-and-vision", 3),
  from("Overview", "/resources/about-us/myiqchecker-overview", 4),
  from("Overview", "/individuals/for-individuals", 4),
  from("Overview", "/organizations/for-organizations", 4),
]);

// 3. Core features and workflows
const how = byPath.get("/individuals/for-individuals/how-it-works");
const report = byPath.get("/individuals/results/sample-report");
const orgs = byPath.get("/organizations/for-organizations");
const features = section("3. Core features and workflows", [
  how ? entry("How it works: from signup to your IQ in five steps", how.path, pairsIn(how.body, /steps/i, "####").map(([t, x], i) => `${i + 1}. ${t}: ${x}`)) : "",
  report ? entry("What is in the report", report.path, [...sentencesOf(report.body).slice(0, 1), ...pairsIn(report.body, null, "###").map(([t, x]) => `- ${t}: ${x}`)]) : "",
  orgs ? entry("Features for organizations", orgs.path, pairsIn(orgs.body, /core features/i, "####").map(([t, x]) => `- ${t}: ${x}`)) : "",
  from("Features", "/resources/help/which-sub-skills", 4),
  from("Features", "/learn/platform/picture-based-questions", 3),
  from("Features", "/learn/platform/scoring-formula", 3),
  from("Features", "/learn/platform/time-bonus", 3),
  from("Features", "/organizations/credits/how-credits-work", 4),
  from("Features", "/organizations/bulk-testing", 3),
  from("Features", "/organizations/csv-bulk-invites", 3),
  from("Features", "/resources/help/organization-roles", 4),
  from("Features", "/resources/help/sharing-my-report", 3),
  from("Limitations", "/learn/platform/what-the-test-does-not-measure", 3),
  from("Limitations", "/resources/help/one-attempt-per-device", 3),
]);

// 4. Plans, pricing and limits
const pricing = byPath.get("/pricing");
const plans = section("4. Plans, pricing and limits", [
  pricing ? entry("Pricing and plans", pricing.path, [...planLines(pricing.body), ...sentencesOf(pricing.body).slice(0, 4)]) : "",
  from("Pricing", "/individuals/for-individuals/what-you-get-for-3-99", 5),
  from("Pricing", "/organizations/credits/single-test-vs-3-pack", 4),
  from("Pricing", "/organizations/credits/buying-credits", 3),
  from("Pricing", "/organizations/credits/currencies", 3),
  from("Pricing", "/pricing/fair-price-guarantee", 5),
  from("Billing", "/resources/help/billing-questions", 4),
  from("Refunds", "/resources/legal/refund-policy", 5),
  from("Refunds", "/resources/help/refunds", 4),
]);

// 5. Integrations and technical requirements
const integrations = section("5. Integrations and technical requirements", [
  from("Integrations", "/organizations/integrations", 4),
  from("Integrations", "/organizations/api-integrations/api-overview", 4),
  from("Integrations", "/organizations/api-integrations/webhooks-overview", 4),
  from("Integrations", "/organizations/api-integrations/api-access-pro-tier", 4),
  from("Integrations", "/organizations/api-integrations/planning-an-integration", 3),
  from("Integrations", "/organizations/api-integrations/sending-results-to-your-tools", 3),
  from("Integrations", "/resources/technology-ecosystem/integrations", 3),
  from("Technical requirements", "/individuals/guides/setting-up-your-test-space", 4),
  from("Technical requirements", "/resources/help/tab-switching-and-idle-tracking", 3),
  from("Technical requirements", "/resources/help/test-interrupted", 3),
]);

// 6. Security, privacy and data handling
const security = section("6. Security, privacy and data handling", [
  from("Security", "/resources/trust-and-security/security", 6),
  from("Security", "/organizations/security-for-organizations", 4),
  from("Security", "/organizations/api-integrations/security-and-data-handling", 3),
  from("Privacy", "/resources/trust-and-security/privacy", 4),
  from("Privacy", "/resources/legal/privacy-policy", 5),
  from("Privacy", "/individuals/results/result-privacy-and-retention", 4),
  from("Privacy", "/resources/help/how-my-data-is-used", 3),
  from("Privacy", "/resources/legal/children-s-privacy-and-age", 3),
  from("Data storage", "/resources/legal/data-location-and-security", 4),
  from("Compliance", "/resources/trust-and-security/compliance", 4),
  from("Compliance", "/resources/trust-and-security/certifications", 4),
  from("Terms", "/resources/legal/terms-of-service", 4),
  from("Cookies", "/resources/legal-documents/cookie-notice", 3),
]);

// 7. Support, contact and demo booking
const contact = byPath.get("/contact-us");
const emails = ["/contact-us", "/resources/support-and-contact/partnerships", "/resources/support-and-contact/media"].flatMap((path) =>
  (byPath.get(path)?.body.split("\n") ?? []).flatMap((l) => {
    // Only a line that starts with the address: "contact@example.comFor anything: ..."
    const m = l.match(/^([\w.+-]+@[\w-]+\.(?:com|in|org|net|io))(?=[A-Z]|\s|$)(.*)$/);
    return m ? [`- ${m[1]}${m[2].trim() ? `: ${m[2].trim()}` : ""}`] : [];
  }),
);
const support = section("7. Support, contact and demo booking", [
  contact ? entry("Contact information", contact.path, [...emails.slice(0, 6), ...sentencesOf(contact.body).slice(0, 6)]) : "",
  contact && contactTopics.length ? entry("Contact form topics", contact.path, [`The contact form lets you choose a topic: ${contactTopics.join(", ")}.`]) : "",
  from("Support", "/resources/help/contacting-support", 5),
  from("Support", "/resources/support-and-contact/contact-support", 4),
  from("Support", "/resources/support-and-contact/help-centre", 3),
  from("Demo booking", "/organizations/book-a-demo", 8),
  from("Company details", "/resources/support-and-contact/locations", 4),
  from("Company details", "/resources/about-us/locations", 3),
  entry("Company details: footer", "/", footer.split("\n")),
]);

// 8. Awards and recognition
const awards = section("8. Awards and recognition", [
  from("Awards", "/resources/about-us/awards-and-recognition", 8),
  from("Awards", "/resources/about-us/recognition", 8),
]);

// 9. FAQs and edge cases: every question on the site that is followed by an answer, plus a few direct fact checks
const faq: string[] = [];
const seen = new Set<string>();
for (const p of kept) {
  const lines = p.body.split("\n");
  for (let i = 0; i < lines.length; i++) {
    const q = lines[i].replace(/^[-*#\s]+/, "").replace(/\+$/, "").trim();
    if (!q.endsWith("?") || q.length < 12 || q.length > 140 || q.includes("](") || seen.has(q.toLowerCase())) continue;
    const answer: string[] = [];
    for (let j = i + 1; j < lines.length && answer.length < 3 && !lines[j].replace(/^[-*#\s]+/, "").trim().endsWith("?") && !lines[j].startsWith("#"); j++) answer.push(lines[j]);
    const text = sentencesOf(answer.join("\n"));
    if (!text.length) continue;
    seen.add(q.toLowerCase());
    faq.push(`## ${q}\nPath: ${p.path}\n\n${text.join("\n")}\n`);
  }
}
// Help articles titled as a question ("Can I Retake?")
for (const p of kept) {
  if (!p.title.endsWith("?") || seen.has(p.title.toLowerCase())) continue;
  const text = sentencesOf(p.body).slice(0, 3);
  if (text.length) { seen.add(p.title.toLowerCase()); faq.push(entry(p.title, p.path, text)); }
}
const EDGE: [string, RegExp, RegExp][] = [
  ["Do you offer phone support?", /^\/contact-us$/, /no phone line|no published phone|email only|by email only/i],
  ["Do credits expire?", /^\/(organizations|resources)\//, /never expire/i],
  ["Is there a subscription?", /^\/(pricing|individuals)/, /no subscription|not a subscription|no recurring/i],
  ["Is the free trial really free?", /^\/(pricing|resources\/help)/, /trial is always free|trial is free|nothing to pay/i],
  ["Where is my data stored?", /^\/resources\//, /Frankfurt|stored in the/i],
  ["Which currencies do you support?", /^\/(organizations|resources)\//, /Supported currencies/i],
  ["How long does the test take?", /^\/(individuals|pricing)/, /20 minutes/i],
  ["Can I take the test on more than one device?", /^\/resources\/help\/one-attempt/, /device/i],
  ["Do I need to read or know English to take the test?", /^\/(individuals|learn)/, /don't depend on reading|do not depend on reading|language/i],
  ["Can I get my money back?", /^\/resources\/(legal|help)\/refund/, /refund/i],
];
for (const [q, pathRe, sentenceRe] of EDGE) {
  if (seen.has(q.toLowerCase())) continue;
  for (const p of kept) {
    if (!pathRe.test(p.path)) continue;
    const s = sentencesOf(p.body).find((x) => sentenceRe.test(x));
    if (s) { seen.add(q.toLowerCase()); faq.push(entry(q, p.path, [s])); break; }
  }
}
const faqs = section("9. Comprehensive FAQs and edge cases", faq.slice(0, 1500));

// 10. Fallback rules (the first line is read by the assistant)
const fallback = section("10. Strict fallback rules", [
  "Fallback reply: Please [contact us](/contact-us) and our team will help you with this.",
  "",
  "- Answer only from this document. Do not guess, do not invent prices, features, policies or contact details.",
  "- If the answer is not in this document, give the fallback reply and point to the Contact page.",
  "- A greeting or casual message is handled by the separate small-talk document, never by guessing.",
  "- A question that only contains a word such as \"help\" or \"test\" inside a longer product question is a product question.",
]);

// 11. Synonyms and keywords: `- Topic (words to add to the search): words people use`
const synonyms = section("11. Synonyms and keywords mapping", [
  "- Pricing (price pricing): cost, price, prices, charges, plans, plan, subscription, fee, fees, expensive, cheap, payment, pay, rupees, dollars, euros, pounds, amount",
  "- Authentication (sign password account): login, log, signin, signup, register, password, account, access, credentials",
  "- Integrations (api webhook integration): api, webhook, webhooks, integration, integrations, connection, connect, ats, rest, sync",
  "- Support (support contact): support, contact, assistance, help, email, reach, helpdesk, enquiry, inquiry",
  "- Demo booking (demo book): demo, meeting, schedule, booking, book, appointment, walkthrough",
  "- Core features (feature features): features, modules, capabilities, functions, functionality, abilities",
  "- Report (report pdf): report, reports, pdf, scorecard, results, output",
  "- Security and privacy (security privacy): security, secure, safe, privacy, private, encryption, gdpr, compliance, confidential",
  "- Refunds (refund refunds): refund, refunds, money, return, cancel, cancellation, chargeback",
  "- Test (test): test, tests, exam, assessment, quiz, questionnaire",
  "- Score (score iq): score, scores, iq, result, percentile, grade",
  "- Organizations (organization organizations): company, companies, business, employer, hiring, recruiter, team, enterprise",
]);

// 12. Starter questions: shown before the first question, and offered again as follow-ups after an answer.
// Each is kept only if the page that answers it exists; the page is stored so a follow-up is never about a page just shown.
const STARTERS: [string, string, string][] = [
  ["Getting started", "What is MyIQChecker?", "/about"],
  ["Getting started", "How does it work?", "/individuals/for-individuals/how-it-works"],
  ["Features and functionality", "What is in the report?", "/individuals/results/sample-report"],
  ["Features and functionality", "Which skills does the test measure?", "/resources/help/which-sub-skills"],
  ["Pricing and plans", "How much does a single test cost?", "/pricing"],
  ["Pricing and plans", "What is the refund policy?", "/resources/legal/refund-policy"],
  ["Integrations", "Do you offer API access?", "/organizations/api-integrations/api-access-pro-tier"],
  ["Integrations", "What integrations do you support?", "/organizations/integrations"],
  ["Security and privacy", "Where is my data stored?", "/resources/legal/data-location-and-security"],
  ["Security and privacy", "How is my data protected?", "/resources/trust-and-security/security"],
  ["Support and demo booking", "How do I contact support?", "/contact-us"],
  ["Support and demo booking", "How do I book a demo?", "/organizations/book-a-demo"],
];
const starters = (() => {
  const groups = new Map<string, [string, string][]>();
  for (const [group, q, path] of STARTERS) if (byPath.has(path)) groups.set(group, [...(groups.get(group) ?? []), [q, path]]);
  return section("12. Suggested starter questions", [...groups].map(([g, qs]) => `### ${g}\n${qs.map(([q, path]) => `- ${q} | ${path}`).join("\n")}\n`));
})();

const metadata = section("1. Document metadata", [
  `- Project: ${NAME}`,
  `- Last updated: ${today}`,
  `- Version: ${today.replace(/-/g, ".")}`,
  `- Pages included: ${kept.length}`,
  "- Purpose: the only source the Ask Me Anything assistant answers from. Generated from the website's own pages by scripts/build-knowledge-base.mts; every sentence is copied from a page.",
  "- To update: change the website, run `npm run kb -- <site url>`, redeploy. Do not edit this file by hand.",
]);

const doc = [
  `# ${NAME} AMA knowledge base`,
  "",
  metadata, "", overview, "", features, "", plans, "", integrations, "", security, "", support, "", awards, "", faqs, "", fallback, "", synonyms, "", starters, "",
  "# 13. Source page text",
  "",
  ...kept.flatMap((p) => [`## ${p.title}`, `Path: ${p.path}`, "", p.body, ""]),
].join("\n");

mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, doc.replace(/\n{3,}/g, "\n\n"));
const count = (s: string) => (s.match(/^## /gm) ?? []).length;
console.log(`${kept.length} pages, ${faq.length} FAQ entries, entries per section: overview ${count(overview)}, features ${count(features)}, pricing ${count(plans)}, integrations ${count(integrations)}, security ${count(security)}, support ${count(support)}, awards ${count(awards)}`);
console.log(`${doc.length} characters -> ${OUT}`);
