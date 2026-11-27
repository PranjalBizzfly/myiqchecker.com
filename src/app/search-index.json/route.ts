import { ENTRIES } from "@/content";
import { SECTIONS } from "@/content/sections";
import { CORP_GROUPS } from "@/content/corp";

export const dynamic = "force-static";

const ROOT_PAGES = [
  ["Home", "/"],
  ["Pricing", "/pricing"],
  ["How it works", "/how-it-works"],
  ["Free sample test", "/free-sample-test"],
  ["Sample report", "/sample-report"],
  ["The science", "/science"],
  ["For individuals", "/for-individuals"],
  ["For organizations", "/for-organizations"],
  ["FAQ", "/faq"],
  ["About", "/about"],
  ["Contact", "/contact"],
  ["Privacy", "/privacy"],
  ["Terms", "/terms"],
  ["Refund policy", "/refund"],
  ["Site map", "/site-map"],
] as const;

/** Small title/path list the header search loads on first open. */
export function GET() {
  const pages = [
    ...ROOT_PAGES.map(([title, path]) => ({ title, path, group: "Pages" })),
    ...Object.entries(SECTIONS).map(([key, s]) => ({ title: s.label, path: `/${key}`, group: "Sections" })),
    ...ENTRIES.map((e) => ({ title: e.title, path: e.path, group: SECTIONS[e.section].label })),
    ...CORP_GROUPS.flatMap((g) => g.pages.map((p) => ({ title: p.title, path: p.path, group: g.label }))),
    { title: "Ecosystem", path: "/ecosystem", group: "Sections" },
    { title: "Deals & Offers", path: "/deals", group: "Sections" },
  ];
  return Response.json(pages);
}
