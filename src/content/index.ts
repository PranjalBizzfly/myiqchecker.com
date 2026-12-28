import type { ContentPage } from "./types";
import { SECTION_ORDER, SECTIONS, type SectionKey } from "./sections";
import { pages as platform } from "./pages/platform";
import { pages as compare } from "./pages/compare";
import { pages as individuals } from "./pages/individuals";
import { pages as credits } from "./pages/credits";
import { pages as organizations } from "./pages/organizations";
import { pages as api } from "./pages/api-integrations";
import { pages as results } from "./pages/results";
import { pages as learnA } from "./pages/learn-a";
import { pages as learnB } from "./pages/learn-b";
import { pages as skills } from "./pages/cognitive-skills";
import { pages as guides } from "./pages/guides";
import { pages as help } from "./pages/help";
import { pages as legal } from "./pages/legal";
import { CORP_BY_PATH, CORP_HUBS, CORP_PAGES, corpGroupOf } from "./corp";
import { nameFromSlug } from "../lib/page-name";
import { DEALS_PATH } from "../lib/nav";

export type Entry = ContentPage & {
  section: SectionKey;
  path: string;
  /** Set for company/business/ecosystem pages: label + link used in the breadcrumb */
  hub?: { label: string; href: string };
};

const RAW: Record<SectionKey, ContentPage[]> = {
  platform,
  individuals,
  organizations,
  credits,
  "api-integrations": api,
  results,
  learn: [...learnA, ...learnB],
  "cognitive-skills": skills,
  guides,
  help,
  legal,
  compare,
};

/**
 * Names that need punctuation the slug can't carry. slugify(name) must still equal the slug.
 * Every other content page is named straight from its slug (see nameFromSlug).
 */
const NAME_OVERRIDES: Record<string, string> = {
  "/platform/picture-based-questions": "Picture-Based Questions",
  "/platform/ten-page-report": "Ten-Page Report",
  "/platform/multi-currency-billing": "Multi-Currency Billing",
  "/individuals/picture-based-format-across-languages": "Picture-Based Format Across Languages",
  "/individuals/what-you-get-for-3-99": "What You Get For $3.99",
  "/individuals/after-the-test-next-steps": "After The Test: Next Steps",
  "/individuals/for-self-learners": "For Self-Learners",
  "/organizations/magic-link-invitations": "Magic-Link Invitations",
  "/organizations/org-to-org-transfers": "Org-To-Org Transfers",
  "/organizations/no-show-credit-returns": "No-Show Credit Returns",
  "/organizations/multi-region-hiring": "Multi-Region Hiring",
  "/organizations/multi-currency-billing": "Multi-Currency Billing",
  "/credits/single-test-vs-3-pack": "Single Test vs 3-Pack",
  "/credits/eight-day-reservation-return": "Eight-Day Reservation Return",
  "/credits/organization-to-organization-transfer": "Organization-To-Organization Transfer",
  "/credits/organization-pro-rata-refunds": "Organization Pro-Rata Refunds",
  "/api-integrations/test-completion-event": "Test-Completion Event",
  "/api-integrations/api-access-pro-tier": "API Access (Pro Tier)",
  "/results/sub-skill-bands-overview": "Sub-Skill Bands Overview",
  "/learn/what-is-iq": "What Is IQ?",
  "/learn/stanford-binet": "Stanford-Binet",
  "/learn/ravens-progressive-matrices": "Raven's Progressive Matrices",
  "/learn/z-scores-and-standard-scores": "Z-Scores And Standard Scores",
  "/learn/re-norming-tests": "Re-Norming Tests",
  "/learn/internal-consistency-cronbachs-alpha": "Internal Consistency (Cronbach's Alpha)",
  "/learn/test-retest-reliability": "Test-Retest Reliability",
  "/learn/general-intelligence-g-factor": "General Intelligence (g Factor)",
  "/learn/cattell-horn-carroll-theory": "Cattell-Horn-Carroll Theory",
  "/learn/can-you-raise-your-iq": "Can You Raise Your IQ?",
  "/learn/sleep-stress-and-test-performance": "Sleep, Stress And Test Performance",
  "/learn/online-iq-tests-what-to-look-for": "Online IQ Tests: What To Look For",
  "/guides/pacing-a-20-minute-test": "Pacing A 20-Minute Test",
  "/guides/students-using-results-for-self-reflection": "Students Using Results For Self-Reflection",
  "/guides/managing-candidate-no-shows": "Managing Candidate No-Shows",
  "/help/is-the-trial-free": "Is The Trial Free?",
  "/help/why-image-based-questions": "Why Image-Based Questions?",
  "/help/which-sub-skills": "Which Sub-Skills?",
  "/help/can-i-retake": "Can I Retake?",
  "/help/eight-day-credit-return": "Eight-Day Credit Return",
  "/legal/childrens-privacy-and-age": "Children's Privacy And Age",
  "/compare/myiqchecker-vs-other-iq-tests": "MyIQChecker vs Other IQ Tests",
};

export const ENTRIES: Entry[] = SECTION_ORDER.flatMap((section) =>
  RAW[section].map((p) => {
    const path = `/${section}/${p.slug}`;
    return { ...p, title: NAME_OVERRIDES[path] ?? nameFromSlug(p.slug), section, path };
  }),
);

const BY_PATH = new Map(ENTRIES.map((e) => [e.path, e]));

export function getEntry(section: string, slug: string) {
  return BY_PATH.get(`/${section}/${slug}`);
}

export function sectionEntries(section: SectionKey) {
  return ENTRIES.filter((e) => e.section === section);
}

export function isSection(s: string): s is SectionKey {
  return s in SECTIONS;
}

/** Hand-built routes outside the content registry. Kept in sync with src/app. */
export const STATIC_ROUTES: { path: string; title: string }[] = [
  { path: "/", title: "Home" },
  { path: "/for-individuals", title: "For Individuals" },
  { path: "/for-organizations", title: "For Organizations" },
  { path: "/pricing", title: "Pricing" },
  { path: "/sample-report", title: "Sample Report" },
  { path: "/science", title: "Science" },
  { path: "/how-it-works", title: "How It Works" },
  { path: "/faq", title: "FAQ" },
  { path: "/about", title: "About Us" },
  { path: "/contact", title: "Contact Us" },
  { path: "/book-demo", title: "Book a Demo" },
  { path: "/privacy-policy", title: "Privacy Policy" },
  { path: "/terms-of-service", title: "Terms Of Service" },
  { path: "/refund-policy", title: "Refund Policy" },
  { path: "/free-sample-test", title: "Free Sample Test" },
  { path: "/ama", title: "Ask Me Anything" },
  { path: "/site-map", title: "Site Map" },
  { path: "/our-other-products", title: "Our Other Products" },
  { path: "/recognition", title: "Awards & Recognition" },
  { path: "/pricing/fair-price-guarantee", title: "Fair Price Guarantee" },
  { path: DEALS_PATH, title: "Deals & Offers" },
  { path: "/myiqchecker", title: "MyIQChecker Overview" },
  { path: "/integrations", title: "Integrations" },
];

/** The one name of the page at `href` (query and hash ignored), or undefined if unknown. */
export function pageName(href: string): string | undefined {
  const path = href.split(/[?#]/)[0];
  const s = STATIC_ROUTES.find((r) => r.path === path);
  if (s) return s.title;
  if (path.slice(1) in SECTIONS) return SECTIONS[path.slice(1) as SectionKey].label;
  if (path.slice(1) in CORP_HUBS) return CORP_HUBS[path.slice(1) as keyof typeof CORP_HUBS].label;
  return BY_PATH.get(path)?.title ?? CORP_BY_PATH.get(path)?.navLabel;
}

export const KNOWN_PATHS = new Set<string>([
  ...STATIC_ROUTES.map((r) => r.path),
  ...SECTION_ORDER.map((s) => `/${s}`),
  ...ENTRIES.map((e) => e.path),
  ...CORP_PAGES.map((p) => p.path),
  ...Object.keys(CORP_HUBS).map((k) => `/${k}`),
]);

/** A company/business/ecosystem page as a renderable Entry, or undefined. */
export function getCorpEntry(path: string): Entry | undefined {
  const p = CORP_BY_PATH.get(path);
  if (!p) return undefined;
  const g = corpGroupOf(path);
  const { navLabel, ...rest } = p;
  // The page's one name (its menu label) is also its H1; the breadcrumb hub uses the hub page's name.
  return { ...rest, title: navLabel, slug: path.split("/").pop() ?? "", section: g.styleAs, hub: { label: pageName(g.href) ?? g.label, href: g.href } };
}

/** Valid related links only, falling back to siblings in the same section. */
export function relatedFor(entry: Entry, max = 4) {
  const out: { href: string; title: string; text: string }[] = [];
  const seen = new Set<string>([entry.path]);
  const push = (href: string) => {
    if (seen.has(href) || !KNOWN_PATHS.has(href)) return;
    seen.add(href);
    const e = BY_PATH.get(href) ?? CORP_BY_PATH.get(href);
    const sec = href.slice(1) in SECTIONS ? SECTIONS[href.slice(1) as SectionKey] : undefined;
    out.push({
      href,
      title: pageName(href) ?? href,
      text: e?.intro ?? sec?.description ?? "",
    });
  };
  entry.related?.forEach(push);
  const siblings: { path: string }[] = entry.hub
    ? CORP_PAGES.filter((p) => corpGroupOf(p.path).key === corpGroupOf(entry.path).key)
    : sectionEntries(entry.section);
  const i = siblings.findIndex((s) => s.path === entry.path);
  for (let k = 1; out.length < max && k < siblings.length; k++) push(siblings[(i + k) % siblings.length].path);
  return out.slice(0, max);
}
