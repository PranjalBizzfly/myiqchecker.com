import { trail } from "@/lib/crumbs";
import { toUrl } from "@/lib/urls";
import Link from "@/components/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isSection, sectionEntries } from "@/content";
import { SECTION_ORDER, SECTIONS } from "@/content/sections";
import { Container, CtaBand, LinkCard, PageHero } from "@/components/ui";
import { pickTopic } from "@/components/illustrations/topic-visual";
import { CorpRoute, corpExists, corpMetadata, corpParams } from "@/components/corp-page";
import { CORP_HUBS } from "@/content/corp";

export const dynamicParams = false;

export function generateStaticParams() {
  return [
    ...SECTION_ORDER.map((section) => ({ section })),
    ...corpParams(1).map(([section]) => ({ section })),
    ...Object.keys(CORP_HUBS).map((section) => ({ section })),
  ];
}

export async function generateMetadata({ params }: PageProps<"/[section]">): Promise<Metadata> {
  const { section } = await params;
  if (!isSection(section)) return corpMetadata(`/${section}`);
  const s = SECTIONS[section];
  return {
    title: s.title,
    description: s.metaDescription,
    alternates: { canonical: toUrl(`/${section}`) },
    openGraph: { title: s.title, description: s.metaDescription, url: `/${section}` },
  };
}

export default async function SectionHub({ params }: PageProps<"/[section]">) {
  const { section } = await params;
  if (!isSection(section)) {
    if (!corpExists(`/${section}`)) notFound();
    return <CorpRoute path={`/${section}`} />;
  }
  const s = SECTIONS[section];
  const entries = sectionEntries(section);
  const kind = section === "organizations" || section === "api-integrations" ? "organization" : section === "learn" || section === "cognitive-skills" ? "learn" : "individual";

  return (
    <>
      <PageHero eyebrow={`${entries.length} articles`} title={s.title} intro={s.description} crumbs={trail(`/${section}`, s.label)} topic={pickTopic(section, section)} calm={section === "help" || section === "legal"} />
      <Container className="py-14">
        <section aria-labelledby="section-overview" className="mb-14 grid gap-10 border-b border-line pb-14 lg:grid-cols-[1.6fr_1fr]">
          <div>
            <h2 id="section-overview" className="text-2xl font-bold sm:text-3xl">About this section</h2>
            <div className="mt-5 space-y-4 text-lg leading-8 text-ink-2">
              {s.body.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
          {s.highlights && s.highlights.length > 0 && (
            <aside className="self-start rounded-2xl border border-line bg-surface p-6">
              <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-fg">At a glance</h3>
              <ul className="mt-4 space-y-3">
                {s.highlights.map((h) => (
                  <li key={h} className="flex gap-3 text-sm leading-6 text-ink">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-brand" aria-hidden />
                    {h}
                  </li>
                ))}
              </ul>
            </aside>
          )}
        </section>
        <h2 className="mb-6 text-2xl font-bold">All {entries.length} articles</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {entries.map((e) => (
            <LinkCard key={e.path} href={e.path} title={e.title} text={e.intro} meta={e.eyebrow} />
          ))}
        </div>
        <nav aria-label="Other sections" className="mt-14 flex flex-wrap gap-2">
          {SECTION_ORDER.filter((k) => k !== section).map((k) => (
            <Link key={k} href={`/${k}`} className="rounded-full border border-line bg-surface px-4 py-2 text-sm hover:border-brand/40 hover:text-brand-fg">
              {SECTIONS[k].label}
            </Link>
          ))}
        </nav>
      </Container>
      <CtaBand kind={kind} />
    </>
  );
}
