import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CorpRoute, corpExists, corpMetadata, corpParams } from "@/components/corp-page";

export const dynamicParams = false;

export function generateStaticParams() {
  return corpParams(2, "contact").map(([, slug]) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/contact/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  return corpMetadata(`/contact/${slug}`);
}

export default async function Page({ params }: PageProps<"/contact/[slug]">) {
  const { slug } = await params;
  if (!corpExists(`/contact/${slug}`)) notFound();
  return <CorpRoute path={`/contact/${slug}`} />;
}
