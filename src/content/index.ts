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

export const ENTRIES: Entry[] = SECTION_ORDER.flatMap((section) =>
  RAW[section].map((p) => ({ ...p, section, path: `/${section}/${p.slug}` })),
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
  { path: "/for-individuals", title: "For individuals" },
  { path: "/for-organizations", title: "For organizations" },
  { path: "/pricing", title: "Pricing" },
  { path: "/sample-report", title: "Sample report" },
  { path: "/science", title: "The science" },
  { path: "/how-it-works", title: "How it works" },
  { path: "/faq", title: "FAQ" },
  { path: "/about", title: "About" },
  { path: "/contact", title: "Contact" },
  { path: "/privacy", title: "Privacy Policy" },
  { path: "/terms", title: "Terms of Service" },
  { path: "/refund", title: "Refund Policy" },
  { path: "/free-sample-test", title: "Free sample test" },
  { path: "/site-map", title: "Site map" },
];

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
  const { navLabel: _navLabel, ...rest } = p;
  void _navLabel;
  return { ...rest, slug: path.split("/").pop() ?? "", section: g.styleAs, hub: { label: g.label, href: g.href } };
}

/** Valid related links only, falling back to siblings in the same section. */
export function relatedFor(entry: Entry, max = 4) {
  const out: { href: string; title: string; text: string }[] = [];
  const seen = new Set<string>([entry.path]);
  const push = (href: string) => {
    if (seen.has(href) || !KNOWN_PATHS.has(href)) return;
    seen.add(href);
    const e = BY_PATH.get(href) ?? CORP_BY_PATH.get(href);
    const s = STATIC_ROUTES.find((r) => r.path === href);
    const sec = href.slice(1) in SECTIONS ? SECTIONS[href.slice(1) as SectionKey] : undefined;
    out.push({
      href,
      title: e?.title ?? s?.title ?? sec?.title ?? (href.slice(1) in CORP_HUBS ? CORP_HUBS[href.slice(1) as keyof typeof CORP_HUBS].title : href),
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
