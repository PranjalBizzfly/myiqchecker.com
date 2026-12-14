import { toUrl } from "@/lib/urls";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ENTRIES, getEntry } from "@/content";
import { ContentPageView } from "@/components/content-page";
import { CorpRoute, corpExists, corpMetadata, corpParams } from "@/components/corp-page";

/** These have their own static folders with a [slug] route */
const OWN_FOLDERS = ["about", "contact"];

export const dynamicParams = false;

export function generateStaticParams() {
  return [
    ...ENTRIES.map((e) => ({ section: e.section, slug: e.slug })),
    ...corpParams(2)
      .filter(([section]) => !OWN_FOLDERS.includes(section))
      .map(([section, slug]) => ({ section, slug })),
  ];
}

export async function generateMetadata({ params }: PageProps<"/[section]/[slug]">): Promise<Metadata> {
  const { section, slug } = await params;
  const e = getEntry(section, slug);
  if (!e) return corpMetadata(`/${section}/${slug}`);
  return {
    title: e.metaTitle,
    description: e.metaDescription,
    alternates: { canonical: toUrl(e.path) },
    openGraph: { title: e.metaTitle, description: e.metaDescription, url: e.path, type: "article" },
  };
}

export default async function Page({ params }: PageProps<"/[section]/[slug]">) {
  const { section, slug } = await params;
  const e = getEntry(section, slug);
  if (!e) {
    if (!corpExists(`/${section}/${slug}`)) notFound();
    return <CorpRoute path={`/${section}/${slug}`} />;
  }
  return <ContentPageView entry={e} />;
}
