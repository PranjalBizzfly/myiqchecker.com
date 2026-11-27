import type { SectionKey } from "../sections";
import type { CorpPage } from "./types";
import { pages as aboutOfferings } from "./about-offerings";
import { pages as customersResources } from "./customers-resources";
import { pages as business } from "./business";
import { pages as corporateTrust } from "./corporate-trust";
import { pages as engagementSupport } from "./engagement-support";
import { pages as legal } from "./legal";
import { pages as ecosystemA } from "./ecosystem-a";
import { pages as ecosystemB } from "./ecosystem-b";
import { pages as deals } from "./deals";

export type { CorpPage } from "./types";

export type CorpGroupKey =
  | "about"
  | "offerings"
  | "customers"
  | "library"
  | "partners"
  | "corporate"
  | "trust"
  | "engagement"
  | "support"
  | "legal-docs"
  | "eco-customer"
  | "eco-business"
  | "eco-tech"
  | "eco-corporate"
  | "deals";

type GroupDef = {
  key: CorpGroupKey;
  label: string;
  /** Landing page for the group (an existing page or a corp page) */
  href: string;
  /** Existing section whose page styling (motion, figures) these pages borrow */
  styleAs: SectionKey;
  match: (path: string) => boolean;
};

const first = (p: string) => p.split("/")[1];
const ECO_CUSTOMER = ["account", "portal", "support", "community", "academy", "billing", "onboarding", "feedback"];
const ECO_BUSINESS = ["partners", "vendors", "affiliates", "resellers", "marketplace", "procurement"];
const ECO_TECH = ["developers", "docs", "api", "status", "integrations", "sandbox", "labs", "changelog"];

const GROUP_DEFS: GroupDef[] = [
  { key: "about", label: "About Us", href: "/about", styleAs: "platform", match: (p) => first(p) === "about" },
  { key: "offerings", label: "Products & Solutions", href: "/products", styleAs: "platform", match: (p) => ["products", "services", "solutions", "industries"].includes(first(p)) },
  { key: "customers", label: "Customers", href: "/customers", styleAs: "organizations", match: (p) => ["customers", "case-studies", "testimonials", "success-stories"].includes(first(p)) },
  { key: "library", label: "Resource Library", href: "/resources", styleAs: "guides", match: (p) => ["resources", "blog", "insights", "reports", "whitepapers", "webinars", "events"].includes(first(p)) },
  { key: "partners", label: "Partners & Vendors", href: "/partners", styleAs: "organizations", match: (p) => ["partners", "vendors", "affiliates"].includes(first(p)) },
  { key: "corporate", label: "Corporate", href: "/careers", styleAs: "platform", match: (p) => ["careers", "news", "media", "investors", "sustainability", "esg", "csr", "governance"].includes(first(p)) },
  { key: "trust", label: "Trust & Security", href: "/trust", styleAs: "legal", match: (p) => first(p) === "trust" },
  { key: "engagement", label: "Feedback & Speak Up", href: "/feedback", styleAs: "help", match: (p) => ["feedback", "speak-up"].includes(first(p)) },
  { key: "support", label: "Support & Contact", href: "/support", styleAs: "help", match: (p) => ["support", "contact"].includes(first(p)) },
  { key: "legal-docs", label: "Legal Documents", href: "/legal", styleAs: "legal", match: (p) => first(p) === "legal" },
  { key: "eco-customer", label: "Customer Ecosystem", href: "/ecosystem", styleAs: "help", match: (p) => first(p) === "ecosystem" && ECO_CUSTOMER.includes(p.split("/")[2]) },
  { key: "eco-business", label: "Business Ecosystem", href: "/ecosystem", styleAs: "organizations", match: (p) => first(p) === "ecosystem" && ECO_BUSINESS.includes(p.split("/")[2]) },
  { key: "eco-tech", label: "Technology Ecosystem", href: "/ecosystem", styleAs: "api-integrations", match: (p) => first(p) === "ecosystem" && ECO_TECH.includes(p.split("/")[2]) },
  { key: "eco-corporate", label: "Corporate Ecosystem", href: "/ecosystem", styleAs: "platform", match: (p) => first(p) === "ecosystem" },
  { key: "deals", label: "Deals & Offers", href: "/deals", styleAs: "individuals", match: (p) => first(p) === "deals" },
];

export const CORP_PAGES: CorpPage[] = [
  ...aboutOfferings,
  ...customersResources,
  ...business,
  ...corporateTrust,
  ...engagementSupport,
  ...legal,
  ...ecosystemA,
  ...ecosystemB,
  ...deals,
];

export function corpGroupOf(path: string): GroupDef {
  return GROUP_DEFS.find((g) => g.match(path)) ?? GROUP_DEFS[0];
}

export const CORP_GROUPS = GROUP_DEFS.map((g) => ({
  key: g.key,
  label: g.label,
  href: g.href,
  pages: CORP_PAGES.filter((p) => corpGroupOf(p.path).key === g.key),
}));

export const CORP_BY_PATH = new Map(CORP_PAGES.map((p) => [p.path, p]));

/** Hub pages that have no content page of their own and list their children instead. */
export const CORP_HUBS = {
  ecosystem: {
    title: "The MyIQChecker ecosystem",
    label: "Ecosystem",
    intro:
      "Every area of the MyIQChecker platform in one place: accounts and billing, partner and vendor programmes, developer resources, and the corporate sites behind the product.",
    groups: ["eco-customer", "eco-business", "eco-tech", "eco-corporate"] as CorpGroupKey[],
  },
  deals: {
    title: "Deals and seasonal offers",
    label: "Deals",
    intro:
      "Seasonal campaigns for individuals, teams and small businesses. When a campaign is running, its exact offer and conditions are shown at checkout; otherwise regular pricing applies.",
    groups: ["deals"] as CorpGroupKey[],
  },
} as const;
