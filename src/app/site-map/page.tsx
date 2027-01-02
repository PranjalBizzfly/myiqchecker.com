import { trail } from "@/lib/crumbs";
import { toUrl } from "@/lib/urls";
import type { Metadata } from "next";
import { STATIC_ROUTES, sectionEntries } from "@/content";
import { SECTION_ORDER, SECTIONS } from "@/content/sections";
import { Container, PageHero } from "@/components/ui";
import { PageDirectory, type DirGroup } from "@/components/page-directory";
import { CORP_GROUPS } from "@/content/corp";

export const metadata: Metadata = {
  title: "Site Map",
  description:
    "Browse every MyIQChecker page: platform features, individual and organization testing, credits, API, results, IQ explainers, guides, help and policies.",
  alternates: { canonical: toUrl("/site-map") },
};

export default function Page() {
  const groups: DirGroup[] = [
    { key: "main", title: "Main", pages: STATIC_ROUTES },
    ...SECTION_ORDER.map((s) => ({
      key: s,
      title: SECTIONS[s].label,
      pages: [{ title: SECTIONS[s].title, path: `/${s}` }, ...sectionEntries(s).map((e) => ({ title: e.title, path: e.path }))],
    })),
    ...CORP_GROUPS.filter((g) => g.pages.length > 0).map((g) => ({
      key: g.key,
      title: g.label,
      pages: g.pages.map((p) => ({ title: p.navLabel, path: p.path })),
    })),
  ];
  const total = groups.reduce((n, g) => n + g.pages.length, 0);

  return (
    <>
      <PageHero
        eyebrow="Directory"
        title="Site Map"
        intro={`Every page, in one place: ${total} pages across ${groups.length} sections. Filter by section, or type to find a page by name.`}
        crumbs={trail("/site-map", "Site Map")}
        topic="network"
      />
      <Container className="py-14">
        <PageDirectory groups={groups} />
      </Container>
    </>
  );
}
