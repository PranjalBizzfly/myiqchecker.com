import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { OfferPageView } from "@/components/offers/offer-page";
import { pages } from "@/content/corp/deals";
import { OFFERS, offerBySlug } from "@/content/offers";

type Props = PageProps<"/pricing/deals_and_offers/[offer_slug]">;

// Unknown slugs are a real 404
export const dynamicParams = false;

export function generateStaticParams() {
  return OFFERS.map((o) => ({ offer_slug: o.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { offer_slug } = await params;
  const raw = pages.find((p) => p.slug === offer_slug);
  if (!raw) return {};
  const { metaTitle, metaDescription } = raw;
  return {
    title: metaTitle,
    description: metaDescription,
    alternates: { canonical: raw.path },
    openGraph: { title: metaTitle, description: metaDescription, url: raw.path, type: "article" },
  };
}

export default async function Page({ params }: Props) {
  const offer = offerBySlug((await params).offer_slug);
  if (!offer) notFound();
  return <OfferPageView offer={offer} />;
}
