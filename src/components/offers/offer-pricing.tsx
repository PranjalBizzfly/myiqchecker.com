"use client";

import { useEffect, type ReactNode } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowRight, CalendarDays, Gift, LoaderCircle, PiggyBank, Tag, TicketPercent } from "lucide-react";
import Link from "@/components/link";
import { priceIn, useCurrency } from "@/components/price";
import { offerBySlug, type Offer } from "@/content/offers";
import { currencyInfo, type PriceKey } from "@/content/pricing";
import { applyCode, applyRemembered, removeOffer, setPlan, useAppliedOffer, usePlan } from "@/lib/applied-offer";
import { DEALS_PATH } from "@/lib/nav";
import { discounted, isPlan, PLANS, startHref } from "@/lib/offer-code";
import { offerPeriod, offerText } from "@/lib/offer-text";
import { t } from "@/content/deal-texts";
import "./claim.css";

/** The line above the plans: which offer is applied, or why a code is not. It also picks up the code from the address. */
export function OfferNotice() {
  const query = useSearchParams();
  const code = query.get("coupon");
  const plan = query.get("plan");
  const s = useAppliedOffer();
  useEffect(() => {
    if (isPlan(plan)) setPlan(plan);
    if (code) void applyCode(code);
    else applyRemembered();
  }, [code, plan]);

  const remove = () => {
    removeOffer();
    if (code) window.history.replaceState(null, "", window.location.pathname);
  };
  if (s.status === "none") return null;
  const offer = s.offer && offerBySlug(s.offer.slug);
  const text =
    s.status === "applied" && offer ? t("deals.applied", { name: offerText(offer).name, percent: s.offer!.percent })
    : s.status === "upcoming" ? t("deals.codeUpcoming", { date: offerPeriod({ start: s.start!, end: s.start! } as Parameters<typeof offerPeriod>[0]).start })
    : s.status === "unavailable" ? t("deals.codeUnavailable")
    : s.status === "failed" ? t("deals.codeFailed")
    : t("deals.codeChecking");
  return (
    <div className="op-note" data-offer-status={s.status} role="status">
      {s.status === "checking" ? <LoaderCircle className="size-5 shrink-0 animate-spin" aria-hidden /> : <Gift className="size-5 shrink-0" aria-hidden />}
      <p>{text}</p>
      {s.status === "applied" && <button type="button" onClick={remove}>{t("deals.removeOffer")}</button>}
      {s.status === "failed" && <button type="button" onClick={() => void applyCode(s.code)}>{t("deals.tryAgain")}</button>}
      {(s.status === "upcoming" || s.status === "unavailable") && <Link href={DEALS_PATH}>{t("deals.allDeals")}</Link>}
    </div>
  );
}

/**
 * The individual plans with the applied offer: the regular price struck through beside the offer's price, for each
 * plan, and the step to Get Started with the chosen plan and the code. Without a confirmed offer: `children`.
 */
export function OfferPlans({ names, details, children }: { names: Record<PriceKey, string>; details: ReactNode; children: ReactNode }) {
  const currency = useCurrency();
  const plan = usePlan();
  const s = useAppliedOffer();
  if (s.status !== "applied" || !s.offer) return children;
  const { code, percent, slug, start, end } = s.offer;
  const rows = PLANS.map((id) => {
    const p = priceIn(id, currency);
    const now = discounted(p.amount, percent, currencyInfo(p.currency).decimals);
    const about = p.approx ? "≈\u00a0" : "";
    return { id, regular: about + p.format(p.amount), offer: about + p.format(now), saved: about + p.format(p.amount - now) };
  });
  const chosen = rows.find((r) => r.id === plan) ?? rows[0];
  const offer = offerBySlug(slug) as Offer;
  return (
    <div data-offer-plans={slug}>
      <fieldset className="op-plans">
        <legend>{t("deals.choosePlan")}</legend>
        {rows.map((r) => (
          <label key={r.id} className="op-plan" data-plan={r.id} data-on={r.id === chosen.id}>
            <input type="radio" name="offer-plan" value={r.id} checked={r.id === chosen.id} onChange={() => setPlan(r.id)} />
            <span className="op-name"><Tag className="size-4 shrink-0" aria-hidden /> {names[r.id]}<em>{t("deals.percentOff", { percent })}</em></span>
            <span className="op-was"><span className="sr-only">{t("deals.regularPrice")} </span><s dir="ltr">{r.regular}</s></span>
            <span className="op-now"><span className="sr-only">{t("deals.offerPrice")} </span><b dir="ltr">{r.offer}</b></span>
          </label>
        ))}
      </fieldset>
      <ul className="op-rows">
        <li><TicketPercent className="size-4 shrink-0" aria-hidden /><span>{t("deals.codeLabel")}</span><b dir="ltr">{code}</b></li>
        <li><PiggyBank className="size-4 shrink-0" aria-hidden /><span>{t("deals.youSave", { amount: `\u2066${chosen.saved}\u2069` })}</span></li>
        <li><CalendarDays className="size-4 shrink-0" aria-hidden /><span>{t("deals.validRange", offerPeriod({ ...offer, start, end }))}</span></li>
      </ul>
      {details}
      <a href={startHref(code, chosen.id)} className="op-go">{t("deals.continueWith", { plan: names[chosen.id] })} <ArrowRight className="size-4 rtl:rotate-180" aria-hidden /></a>
      <p className="op-hint">{t("deals.codeHint")}</p>
    </div>
  );
}
