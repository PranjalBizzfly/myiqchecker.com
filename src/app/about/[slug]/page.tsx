import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CorpRoute, corpExists, corpMetadata, corpParams } from "@/components/corp-page";

export const dynamicParams = false;

export function generateStaticParams() {
  return corpParams(2, "about").map(([, slug]) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/about/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  return corpMetadata(`/about/${slug}`);
}

export default async function Page({ params }: PageProps<"/about/[slug]">) {
  const { slug } = await params;
  if (!corpExists(`/about/${slug}`)) notFound();
  return <CorpRoute path={`/about/${slug}`} />;
}
