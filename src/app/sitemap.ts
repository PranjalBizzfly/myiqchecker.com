import { toUrl } from "@/lib/urls";
import type { MetadataRoute } from "next";
import { ENTRIES, STATIC_ROUTES } from "@/content";
import { SECTION_ORDER } from "@/content/sections";
import { SITE } from "@/lib/site";
import { CORP_HUBS, CORP_PAGES } from "@/content/corp";
import { UNLISTED_PATHS } from "@/content/offers";

export default function sitemap(): MetadataRoute.Sitemap {
  const u = (p: string) => `${SITE.url}${p === "/" ? "" : toUrl(p)}`;
  return [
    ...STATIC_ROUTES.map((r) => ({ url: u(r.path), priority: r.path === "/" ? 1 : 0.8 })),
    ...SECTION_ORDER.map((s) => ({ url: u(`/${s}`), priority: 0.7 })),
    ...ENTRIES.map((e) => ({ url: u(e.path), priority: 0.6 })),
    ...Object.keys(CORP_HUBS).map((k) => ({ url: u(`/${k}`), priority: 0.6 })),
    ...CORP_PAGES.filter((p) => !UNLISTED_PATHS.has(p.path)).map((p) => ({ url: u(p.path), priority: 0.5 })),
  ];
}
