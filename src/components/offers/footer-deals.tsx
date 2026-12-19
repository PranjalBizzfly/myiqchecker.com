"use client";

import Link from "@/components/link";
import { currentDeals } from "@/lib/deal-dates";
import { useHydrated, useToday } from "@/lib/today";

export type FooterDeal = { slug: string; href: string; label: string };

/**
 * The footer's Deals column: campaigns running now, then the next three, then a button to every deal.
 * Dates come from src/content/offers.ts, shared with the pricing page and the offers popup. The Live and
 * Upcoming tags appear only once the browser knows the real date, so static HTML never calls an old offer live.
 */
export function FooterDeals({ deals }: { deals: FooterDeal[] }) {
  const today = useToday();
  const hydrated = useHydrated();
  const pages = new Map(deals.map((d) => [d.slug, d]));
  const rows = currentDeals(today).flatMap(({ offer, status }) => {
    const page = pages.get(offer.slug);
    return page ? [{ ...page, status }] : [];
  });
  return (
    <>
      {rows.length > 0 && (
        <ul>
          {rows.map((d) => (
            <li key={d.href}>
              <Link href={d.href} className="footer-link ft-link ft-deal">
                <span>{d.label}</span>
                {hydrated && <b className={d.status === "live" ? "ft-live" : "ft-soon"}>{d.status === "live" ? "Live" : "Upcoming"}</b>}
              </Link>
            </li>
          ))}
        </ul>
      )}
      <Link href="/deals" className="ft-all">
        <span>All Deals</span>
      </Link>
    </>
  );
}
