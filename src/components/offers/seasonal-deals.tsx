"use client";

import { useEffect, useState } from "react";
import Link from "@/components/link";
import { ArrowRight, Gift } from "lucide-react";
import { OFFERS } from "@/content/offers";
import type { DatedOffer } from "@/lib/deal-dates";
import { offerEndsAt, offerPeriod, openOffers, useLiveOffers } from "@/lib/offers";
import { THEME_ICON } from "./theme-icons";

export function OffersButton() {
  return (
    <button type="button" onClick={openOffers} aria-haspopup="dialog" className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#5e6ad2] to-[#7a5ae0] px-5 py-3 text-sm font-semibold text-white hover:brightness-110">
      <Gift className="size-4" aria-hidden /> Offers &amp; Deals
    </button>
  );
}

function Countdown({ offer }: { offer: DatedOffer }) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const t = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(t);
  }, []);
  const s = Math.max(0, Math.floor((offerEndsAt(offer) - now) / 1000));
  const parts = [["Days", Math.floor(s / 86400)], ["Hours", Math.floor(s / 3600) % 24], ["Mins", Math.floor(s / 60) % 60], ["Secs", s % 60]] as const;
  return (
    <div className="grid grid-cols-4 gap-2 self-center" role="timer" aria-label={`Time left in ${offer.title}`}>
      {parts.map(([label, value]) => (
        <div key={label} className="rounded-2xl border border-line bg-surface px-2 py-3 text-center">
          <p className="font-mono text-2xl font-bold tabular-nums">{String(value).padStart(2, "0")}</p>
          <p className="text-[11px] font-semibold uppercase tracking-wider text-muted">{label}</p>
        </div>
      ))}
    </div>
  );
}

/** Seasonal Deals And Offers: a countdown card per live offer, then every campaign page. */
export function SeasonalDeals() {
  const live = useLiveOffers();
  return (
    <>
      {live.map((o) => (
        <article key={o.slug} className="mt-8 grid gap-6 rounded-3xl border border-brand bg-brand-soft p-6 sm:p-8 lg:grid-cols-[1.4fr_1fr]" data-featured={o.slug}>
          <div>
            <span className="rounded-full bg-brand px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-white">Live Now</span>
            <h3 className="mt-3 text-2xl font-bold sm:text-3xl">{o.title}</h3>
            <p className="mt-2 text-ink-2">{o.description}</p>
            {o.discount && <p className="mt-2 text-2xl font-bold text-brand-fg">{o.discount}</p>}
            <p className="mt-2 text-sm text-muted">Valid {offerPeriod(o)}</p>
            <Link href={o.href} className="mt-4 inline-flex items-center gap-2 rounded-full bg-brand px-5 py-3 text-sm font-semibold text-white hover:bg-brand-ink">
              {o.ctaLabel} <ArrowRight className="size-4" aria-hidden />
            </Link>
          </div>
          <Countdown offer={o} />
        </article>
      ))}
      <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {OFFERS.map((o) => {
          const Icon = THEME_ICON[o.theme];
          const isLive = live.some((l) => l.slug === o.slug);
          return (
            <li key={o.slug}>
              <Link href={o.href} className={`group flex h-full flex-col rounded-2xl border bg-surface p-5 transition hover:-translate-y-0.5 hover:border-brand ${isLive ? "border-brand ring-1 ring-brand" : "border-line"}`}>
                <span className="flex items-center justify-between gap-2">
                  <span className="flex size-10 items-center justify-center rounded-xl bg-brand/10 text-brand-fg"><Icon className="size-5" aria-hidden /></span>
                  {isLive && <span className="rounded-full bg-brand px-2.5 py-1 text-[11px] font-bold text-white">{o.discount ?? "Live now"}</span>}
                </span>
                <span className="mt-3 font-semibold">{o.title}</span>
                <span className="mt-1.5 text-sm text-ink-2">{o.description}</span>
                <span className="mt-auto pt-4 text-sm font-semibold text-brand-fg">Dates and terms →</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </>
  );
}
