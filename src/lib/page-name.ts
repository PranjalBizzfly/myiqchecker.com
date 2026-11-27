/**
 * Page names. Every page has one name, used for its H1, breadcrumb, menu/footer link text and
 * URL slug. Content pages take their name from the slug; slugify(name) always gives the slug back.
 */

const UPPER = new Set(["iq", "api", "pdf", "csv", "sso", "faq", "gdpr", "hr", "ats", "rest", "adhd", "csr", "dpa", "esg", "dif", "sd", "ai", "uk", "us", "eu", "lms", "ux", "qa", "ip", "id", "url", "sla", "kpi", "roi", "cv"]);
const SPECIAL: Record<string, string> = { vs: "vs", iqs: "IQs", ebook: "eBook", webhooks: "Webhooks", "3pack": "3-Pack" };

export function slugify(s: string) {
  return s
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function nameFromSlug(slug: string) {
  return slug
    .split("-")
    .map((w) => SPECIAL[w] ?? (UPPER.has(w) ? w.toUpperCase() : w.charAt(0).toUpperCase() + w.slice(1)))
    .join(" ");
}
