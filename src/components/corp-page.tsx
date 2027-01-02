import { trail } from "@/lib/crumbs";
import { toUrl } from "@/lib/urls";
import type { Metadata } from "next";
import { getCorpEntry } from "@/content";
import { CORP_GROUPS, CORP_HUBS, CORP_PAGES } from "@/content/corp";
import { ContentPageView } from "./content-page";
import { Container, LinkCard, PageHero } from "./ui";

type HubKey = keyof typeof CORP_HUBS;
const isHub = (k: string): k is HubKey => k in CORP_HUBS;

/** Static params for company/business/ecosystem pages that have `depth` path segments under `prefix` (if given). */
export function corpParams(depth: 1 | 2, prefix?: string) {
  return CORP_PAGES.map((p) => p.path.split("/").slice(1))
    .filter((seg) => seg.length === depth && (!prefix || seg[0] === prefix));
}

export function corpMetadata(path: string): Metadata {
  const hub = path.slice(1);
  if (isHub(hub)) {
    const h = CORP_HUBS[hub];
    return { title: h.title, description: h.intro, alternates: { canonical: toUrl(path) } };
  }
  const e = getCorpEntry(path);
  if (!e) return {};
  return {
    title: e.metaTitle,
    description: e.metaDescription,
    alternates: { canonical: toUrl(path) },
    openGraph: { title: e.metaTitle, description: e.metaDescription, url: path, type: "article" },
  };
}

/** Renders a company/business/ecosystem page or hub; returns null when the path is unknown. */
export function CorpRoute({ path }: { path: string }) {
  const hub = path.slice(1);
  if (isHub(hub)) return <CorpHubView hub={hub} />;
  const e = getCorpEntry(path);
  return e ? <ContentPageView entry={e} /> : null;
}

export function corpExists(path: string) {
  return isHub(path.slice(1)) || !!getCorpEntry(path);
}

function CorpHubView({ hub }: { hub: HubKey }) {
  const h = CORP_HUBS[hub];
  const groups = CORP_GROUPS.filter((g) => (h.groups as readonly string[]).includes(g.key));
  const count = groups.reduce((n, g) => n + g.pages.length, 0);
  return (
    <>
      <PageHero eyebrow={`${count} pages`} title={h.label} intro={h.intro} crumbs={trail(`/${hub}`, h.label)} topic="network" />
      <Container className="py-14">
        {groups.map((g) => (
          <section key={g.key} className="mb-14 last:mb-0">
            {groups.length > 1 && <h2 className="mb-6 text-2xl font-bold sm:text-3xl">{g.label}</h2>}
            {/* group labels here are headings, not links, so they keep their descriptive names */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {g.pages.map((p) => (
                <LinkCard key={p.path} href={p.path} title={p.navLabel} text={p.intro} />
              ))}
            </div>
          </section>
        ))}
      </Container>
    </>
  );
}
