/**
 * Integrations Directory data. The ONLY place directory content lives.
 * Names and summaries come from the site's own page registry (ENTRIES); this file adds grouping only.
 * Any path that is not in the registry is dropped, never faked. No third-party brands are listed:
 * the site's pages name no partner connectors (see "Sending results to your ATS, LMS or BI tool").
 */
import { ENTRIES, pageName } from "@/content";

export type IntegrationKind = "API" | "Connection" | "Built in" | "Optional";
export const KINDS: IntegrationKind[] = ["API", "Connection", "Built in", "Optional"];

export interface CategoryDef {
  id: string;
  name: string;
  blurb: string;
  icon: "code" | "plug" | "mail" | "file" | "wallet" | "shield" | "building";
}

export const CATEGORIES: CategoryDef[] = [
  { id: "api-webhooks", name: "API & Webhooks", blurb: "The REST API, webhooks and their events.", icon: "code" },
  { id: "send-results", name: "Sending Results", blurb: "Moving results into your own tools.", icon: "plug" },
  { id: "invites", name: "Invites & Candidate Access", blurb: "CSV, magic links and group testing.", icon: "mail" },
  { id: "reports", name: "Reports & Exports", blurb: "PDF reports and branded output.", icon: "file" },
  { id: "billing", name: "Billing & Currency", blurb: "Paying in your own currency.", icon: "wallet" },
  { id: "security", name: "Security & Data", blurb: "Data handling and residency.", icon: "shield" },
  { id: "enterprise", name: "Enterprise", blurb: "Custom options for large programmes.", icon: "building" },
];

interface Meta {
  category: string;
  kind: IntegrationKind;
  keywords: string;
  audience: string;
  popular?: number;
}

/** Keyed by page path. Evidence for every entry is the page itself in the content registry. */
const META: Record<string, Meta> = {
  "/api-integrations/api-overview": { category: "api-webhooks", kind: "API", audience: "Organizations", popular: 1, keywords: "rest api developer integrate programmatic" },
  "/api-integrations/webhooks-overview": { category: "api-webhooks", kind: "API", audience: "Organizations", popular: 2, keywords: "webhook notification event push callback" },
  "/api-integrations/test-completion-event": { category: "api-webhooks", kind: "API", audience: "Organizations", keywords: "webhook event completed test finished result" },
  "/api-integrations/refund-event": { category: "api-webhooks", kind: "API", audience: "Organizations", keywords: "webhook event refund billing" },
  "/api-integrations/transfer-event": { category: "api-webhooks", kind: "API", audience: "Organizations", keywords: "webhook event transfer credits balance" },
  "/api-integrations/api-access-pro-tier": { category: "api-webhooks", kind: "Optional", audience: "Organizations", keywords: "pro tier access request sales documentation" },
  "/api-integrations/sending-results-to-your-tools": { category: "send-results", kind: "Connection", audience: "Organizations", popular: 3, keywords: "ats lms bi applicant tracking learning analytics results export" },
  "/api-integrations/planning-an-integration": { category: "send-results", kind: "Connection", audience: "Organizations", keywords: "plan checklist integration project team" },
  "/api-integrations/api-vs-bulk-csv-invites": { category: "send-results", kind: "Connection", audience: "Organizations", keywords: "api csv compare choose invites" },
  "/organizations/csv-bulk-invites": { category: "invites", kind: "Built in", audience: "Organizations", popular: 4, keywords: "csv spreadsheet excel upload import bulk invite candidates" },
  "/organizations/magic-link-invitations": { category: "invites", kind: "Built in", audience: "Organizations", popular: 6, keywords: "magic link email invitation no account sign up" },
  "/organizations/bulk-testing": { category: "invites", kind: "Built in", audience: "Organizations", keywords: "bulk group cohort large volume" },
  "/organizations/tracking-candidate-completion": { category: "invites", kind: "Built in", audience: "Organizations", keywords: "tracking completion status reminders" },
  "/organizations/external-cohort-viewers": { category: "invites", kind: "Built in", audience: "Organizations", keywords: "viewer external cohort share access read only" },
  "/platform/ten-page-report": { category: "reports", kind: "Built in", audience: "Everyone", popular: 5, keywords: "pdf report download ten page 10-page" },
  "/results/downloading-your-pdf": { category: "reports", kind: "Built in", audience: "Everyone", keywords: "pdf download export report any time" },
  "/organizations/branded-reports": { category: "reports", kind: "Built in", audience: "Organizations", popular: 7, keywords: "branded logo white label report" },
  "/results/organization-report-management": { category: "reports", kind: "Built in", audience: "Organizations", keywords: "manage candidate reports organization export" },
  "/platform/multi-currency-billing": { category: "billing", kind: "Built in", audience: "Everyone", keywords: "currency payment billing local pay" },
  "/credits/currencies": { category: "billing", kind: "Built in", audience: "Everyone", keywords: "currency local price payment" },
  "/credits/buying-credits": { category: "billing", kind: "Built in", audience: "Everyone", keywords: "buy credits payment checkout" },
  "/platform/data-residency": { category: "security", kind: "Built in", audience: "Everyone", keywords: "eu india region residency storage gdpr" },
  "/organizations/security-for-organizations": { category: "security", kind: "Built in", audience: "Organizations", keywords: "security roles audit log access" },
  "/api-integrations/security-and-data-handling": { category: "security", kind: "API", audience: "Organizations", keywords: "integration security data handling privacy" },
  "/organizations/enterprise": { category: "enterprise", kind: "Optional", audience: "Organizations", keywords: "sso white-label custom pricing 500 enterprise" },
};

export interface DirectoryItem {
  slug: string;
  href: string;
  name: string;
  summary: string;
  audience: string;
  category: string;
  kind: IntegrationKind;
  keywords: string;
  popular: number | null;
}

const byPath = new Map(ENTRIES.map((e) => [e.path, e]));

export const DIRECTORY: DirectoryItem[] = Object.entries(META).flatMap(([path, m]) => {
  const e = byPath.get(path);
  if (!e) return []; // missing page: dropped, never faked
  return [{
    slug: path.slice(1).replace(/\//g, "-"),
    href: path,
    name: pageName(path) ?? e.title,
    summary: e.metaDescription,
    audience: m.audience,
    category: m.category,
    kind: m.kind,
    keywords: m.keywords,
    popular: m.popular ?? null,
  }];
});

export const POPULAR = DIRECTORY.filter((d) => d.popular != null).sort((a, b) => a.popular! - b.popular!);
export const categoryName = (id: string) => CATEGORIES.find((c) => c.id === id)?.name ?? id;
export const categoryCount = (id: string) => DIRECTORY.filter((d) => d.category === id).length;
export const letterOf = (name: string) => { const c = name.trim()[0]?.toUpperCase() ?? ""; return /[A-Z]/.test(c) ? c : "0-9"; };
export const LETTERS = ["0-9", ..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"];
export const hasLetter = (l: string) => DIRECTORY.some((d) => letterOf(d.name) === l);
/** Only categories that actually have entries. */
export const ACTIVE_CATEGORIES = CATEGORIES.filter((c) => categoryCount(c.id) > 0);
