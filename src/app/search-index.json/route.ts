import { ENTRIES, STATIC_ROUTES } from "@/content";
import { SECTIONS } from "@/content/sections";
import { CORP_GROUPS, CORP_HUBS } from "@/content/corp";

export const dynamic = "force-static";

/** Small title/path list the header search loads on first open. Titles are each page's one name. */
export function GET() {
  const pages = [
    ...STATIC_ROUTES.map(({ title, path }) => ({ title, path, group: "Pages" })),
    ...Object.entries(SECTIONS).map(([key, s]) => ({ title: s.label, path: `/${key}`, group: "Sections" })),
    ...ENTRIES.map((e) => ({ title: e.title, path: e.path, group: SECTIONS[e.section].label })),
    ...CORP_GROUPS.flatMap((g) => g.pages.map((p) => ({ title: p.navLabel, path: p.path, group: g.label }))),
    ...Object.entries(CORP_HUBS).map(([key, h]) => ({ title: h.label, path: `/${key}`, group: "Sections" })),
  ];
  return Response.json(pages);
}
