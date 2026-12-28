import type { Metadata } from "next";
import { DealsHubView } from "@/components/offers/offer-page";
import { DEALS_HUB } from "@/content/corp/deals";

export const metadata: Metadata = { title: DEALS_HUB.metaTitle, description: DEALS_HUB.intro, alternates: { canonical: DEALS_HUB.path } };

export default function Page() {
  return <DealsHubView />;
}
