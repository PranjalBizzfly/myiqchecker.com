"use client";

import Link from "@/components/link";
import { ArrowRight, CalendarDays, Gift } from "lucide-react";
import { offerBySlug } from "@/content/offers";
import { TiltCard } from "@/components/fx/tilt-card";
import { ScrollReveal } from "@/components/fx/scroll-reveal";
import { currentDeals, isWithin, nextRun, pageDeals, type Deal, type DatedOffer, type DealStatus } from "@/lib/deal-dates";
import { offerEndsAt, offerPeriod, offerStartsAt, offerText } from "@/lib/offer-text";
import { openOffers, useNowSeconds } from "@/lib/offers";
import { useHydrated, useToday } from "@/lib/today";
import { t } from "@/content/deal-texts";
import { OfferScene } from "./offer-scene";
import { THEME_ICON } from "./theme-icons";
import "./offers.css";

/** Every live and upcoming offer today, in order. The status may be shown only when `known` (the browser has the real date). */
export function useDeals(): { deals: Deal[]; known: boolean } {
  const today = useToday();
  return { deals: currentDeals(today, Infinity), known: useHydrated() };
}

/** One offer's own dates and status, for its page: also for an offer that no list shows. */
export function useDeal(slug: string): { deal: Deal | null; known: boolean } {
  const today = useToday();
  const known = useHydrated();
  const offer = offerBySlug(slug);
  const run = offer ? nextRun(offer, today) : null;
  return { deal: run && { offer: run, status: run.start <= today ? "live" : "upcoming" }, known };
}

export function OffersButton() {
  return (
    <button type="button" onClick={openOffers} aria-haspopup="dialog" className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#5e6ad2] to-[#7a5ae0] px-5 py-3 text-sm font-semibold text-white hover:brightness-110">
      <Gift className="size-4" aria-hidden /> {t("deals.offersAndDeals")}
    </button>
  );
}

export function StatusPill({ status }: { status: DealStatus }) {
  return <span className="of-foil of-pill" data-status={status}>{t(status === "live" ? "deals.live" : "deals.upcoming")}</span>;
}

/** Days, hours, minutes and seconds to the end of a live offer or the start of an upcoming one. */
function Countdown({ offer, status }: { offer: DatedOffer; status: DealStatus }) {
  const now = useNowSeconds();
  const target = status === "live" ? offerEndsAt(offer) : offerStartsAt(offer);
  const s = Math.max(0, Math.floor(target / 1000) - now);
  const parts = [["days", Math.floor(s / 86400)], ["hours", Math.floor(s / 3600) % 24], ["mins", Math.floor(s / 60) % 60], ["secs", s % 60]] as const;
  const label = t(status === "live" ? "deals.endsIn" : "deals.startsIn");
  return (
    <div className="of-count" role="timer" aria-label={label}>
      <p className="of-count-label">{label}</p>
      <div className="of-count-row">
        {parts.map(([unit, value]) => (
          <div key={unit} className="of-count-cell">
            <b>{now ? String(value).padStart(2, "0") : "--"}</b>
            <span>{t(`deals.countdown.${unit}`)}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/** The status pill, dates and countdown of one offer (its page's hero). */
export function OfferStatus({ slug }: { slug: string }) {
  const { deal, known } = useDeal(slug);
  if (!deal) return null;
  return (
    <div className="of-status" data-known={known}>
      <div className="of-status-line">
        <StatusPill status={deal.status} />
        <span className="of-window"><CalendarDays className="size-4 shrink-0" aria-hidden /> {t("deals.validRange", offerPeriod(deal.offer))}</span>
      </div>
      <Countdown offer={deal.offer} status={deal.status} />
    </div>
  );
}

/** Only the countdown of one offer (its page's savings band). */
export function OfferCountdown({ slug }: { slug: string }) {
  const { deal, known } = useDeal(slug);
  return deal ? <div className="of-status w-full" data-known={known}><Countdown offer={deal.offer} status={deal.status} /></div> : null;
}

function OfferCard({ deal: { offer, status }, badge }: { deal: Deal; badge: boolean }) {
  const Icon = THEME_ICON[offer.theme];
  const text = offerText(offer);
  return (
    <TiltCard className="h-full" max={7}>
      <Link href={offer.href} className="of-card" data-offer={offer.slug}>
        <span className="of-card-top">
          <span className="of-icon"><Icon className="size-5" aria-hidden /></span>
          {badge && <StatusPill status={status} />}
        </span>
        <span className="of-card-title">{text.title}</span>
        <span className="of-card-text">{text.description}</span>
        {text.discount && <span className="of-discount">{text.discount}</span>}
        <span className="of-card-date"><CalendarDays className="size-3.5 shrink-0" aria-hidden /> {t("deals.validRange", offerPeriod(offer))}</span>
        <span className="of-card-cta">{text.cta} <ArrowRight className="size-4 rtl:rotate-180" aria-hidden /></span>
      </Link>
    </TiltCard>
  );
}

/** `badgeDays`: only deals that start within this many days carry the Upcoming badge. */
function Grid({ deals, known, badgeDays = Infinity, className = "of-grid" }: { deals: Deal[]; known: boolean; badgeDays?: number; className?: string }) {
  const today = useToday();
  return (
    <ul className={className}>
      {deals.map((d, i) => (
        <ScrollReveal as="li" key={d.offer.slug} delay={(i % 3) * 90}><OfferCard deal={d} badge={known && isWithin(d, today, badgeDays)} /></ScrollReveal>
      ))}
    </ul>
  );
}

/**
 * The live offers (with a countdown), then the next `upcoming` ones: the pricing section and the Deals & Offers page.
 * Static HTML lists the offers without a status, so an old copy of the page never calls a finished offer live.
 */
export function SeasonalDeals({ upcoming = Infinity, badgeDays }: { upcoming?: number; badgeDays?: number }) {
  const deals = pageDeals(useToday());
  const known = useHydrated();
  const live = deals.filter((d) => d.status === "live");
  const next = deals.filter((d) => d.status === "upcoming").slice(0, upcoming);
  if (!known) return <div className="of"><Grid deals={[...live, ...next]} known={false} /></div>;
  return (
    <div className="of">
      <h3 className="of-h3 mt-8">{t("deals.liveHeading")}</h3>
      {live.length === 0 && <p className="of-none">{t("deals.noneRunning")}</p>}
      {live.map(({ offer, status }) => {
        const text = offerText(offer);
        return (
          <TiltCard key={offer.slug} className="mt-5" max={3}>
            <article className="of-live" data-featured={offer.slug}>
              <div className="min-w-0">
                <StatusPill status={status} />
                <h4 className="of-live-title">{text.title}</h4>
                <p className="mt-2 text-ink-2">{text.description}</p>
                {text.discount && <p className="of-discount">{text.discount}</p>}
                <p className="mt-2 text-sm text-muted">{t("deals.validRange", offerPeriod(offer))}</p>
                <Link href={offer.href} className="mt-5 inline-flex items-center gap-2 rounded-full bg-brand px-5 py-3 text-sm font-semibold text-white hover:bg-brand-ink">
                  {text.cta} <ArrowRight className="size-4 rtl:rotate-180" aria-hidden />
                </Link>
              </div>
              <Countdown offer={offer} status={status} />
            </article>
          </TiltCard>
        );
      })}
      {next.length > 0 && <h3 className="of-h3 mt-12">{t("deals.upcomingHeading")}</h3>}
      <Grid deals={next} known badgeDays={badgeDays} />
    </div>
  );
}

/** The live offers, then the next upcoming ones: five in all, without the page's own offer. */
export function RelatedOffers({ slug }: { slug: string }) {
  const { deals, known } = useDeals();
  return <Grid deals={deals.filter((d) => d.offer.slug !== slug).slice(0, 5)} known={known} className="of-siblings cn-swipe" />;
}

/** The Deals & Offers page's artwork: the scene of the offer that is live, or next. */
export function LeadScene({ pack }: { pack: string }) {
  const { deals } = useDeals();
  const lead = deals[0]?.offer;
  return lead ? <OfferScene key={lead.slug} theme={lead.theme} badge={offerText(lead).badge} pack={pack} /> : null;
}
