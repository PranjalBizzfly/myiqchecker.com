"use client";

import Link from "@/components/link";
import { footerDeals } from "@/lib/deal-dates";
import { DEALS_PATH } from "@/lib/nav";
import { offerText } from "@/lib/offer-text";
import { useHydrated, useToday } from "@/lib/today";
import { t } from "@/content/deal-texts";

/**
 * The footer's Deals column: up to two campaigns running now, then the next three, then a button to every offer.
 * They come from src/content/offers.ts, shared with the offer pages, the pricing page and the offers popup. The Live
 * and Upcoming tags appear only once the browser knows the real date, so static HTML never calls an old offer live.
 */
export function FooterDeals() {
  const today = useToday();
  const hydrated = useHydrated();
  return (
    <>
      <ul>
        {footerDeals(today).map(({ offer, status }) => (
          <li key={offer.slug}>
            <Link href={offer.href} className="footer-link ft-link ft-deal">
              <span>{offerText(offer).name}</span>
              {hydrated && <b className={status === "live" ? "ft-live" : "ft-soon"}>{t(status === "live" ? "deals.live" : "deals.upcoming")}</b>}
            </Link>
          </li>
        ))}
      </ul>
      <Link href={DEALS_PATH} className="ft-all">
        <span>{t("deals.allDeals")}</span>
      </Link>
    </>
  );
}
