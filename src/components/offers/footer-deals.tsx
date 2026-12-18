"use client";

import Link from "@/components/link";
import { useLiveOffers } from "@/lib/offers";

export type FooterDeal = { slug: string; href: string; label: string };

/**
 * The footer's Deals column: every deal page, in the usual order. The one addition is a "Live deal" tag on the
 * campaign that is running now. Which deal is live is worked out in the browser from the campaign dates
 * (src/content/offers.ts), so the static page can never show an expired offer as live.
 */
export function FooterDeals({ deals }: { deals: FooterDeal[] }) {
  const live = new Set(useLiveOffers().map((o) => o.slug));
  return (
    <ul>
      {deals.map((d) => (
        <li key={d.href}>
          <Link href={d.href} className="footer-link ft-link ft-deal">
            <span>{d.label}</span>
            {live.has(d.slug) && <b className="ft-live">Live deal</b>}
          </Link>
        </li>
      ))}
    </ul>
  );
}
