"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowRight, CalendarDays, Check, Clock } from "lucide-react";
import Link from "@/components/link";
import { offerBySlug, offerCode } from "@/content/offers";
import type { PriceKey } from "@/content/pricing";
import type { DatedOffer, DealStatus } from "@/lib/deal-dates";
import { claimHref } from "@/lib/offer-code";
import { offerPeriod } from "@/lib/offer-text";
import { t } from "@/content/deal-texts";
import { StatusPill, useDeal } from "./seasonal-deals";
import "./claim.css";

/** Shows `live` while the offer runs and `other` at any other time. Before the browser knows the date, `live` only keeps its place. */
export function ByStatus({ slug, live, other }: { slug: string; live: ReactNode; other: ReactNode }) {
  const { deal, known } = useDeal(slug);
  if (!known) return <span className="oc-wait" inert>{live}</span>;
  return deal?.status === "live" ? live : other;
}

function Soon({ className }: { className: string }) {
  return <span role="link" aria-disabled="true" className={`${className} oc-soon`}><Clock className="size-4" aria-hidden /> {t("deals.comingSoon")}</span>;
}

/** "Claim Offer" to the pricing page with the offer's code while it is live; otherwise "Coming Soon", which leads nowhere. */
export function ClaimCta({ slug, plan, className }: { slug: string; plan?: PriceKey; className: string }) {
  const offer = offerBySlug(slug);
  if (!offer) return null;
  return (
    <ByStatus
      slug={slug}
      live={<Link href={claimHref(offer, plan)} className={className}>{t("deals.claim")} <ArrowRight className="size-4 rtl:rotate-180" aria-hidden /></Link>}
      other={<Soon className={className} />}
    />
  );
}

async function copy(text: string, shown: HTMLElement | null): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // No clipboard permission (or an old browser): select the code and copy the selection
    if (!shown) return false;
    const range = document.createRange();
    range.selectNodeContents(shown);
    const selection = window.getSelection();
    selection?.removeAllRanges();
    selection?.addRange(range);
    return document.execCommand("copy");
  }
}

/** The dashed box with the code and its Copy button. */
export function CodeRow({ code }: { code: string }) {
  const shown = useRef<HTMLElement>(null);
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2500);
    return () => window.clearTimeout(timer);
  }, [copied]);
  return (
    <div className="oc-code">
      <span>{t("deals.codeLabel")}</span>
      <b ref={shown} dir="ltr">{code}</b>
      <button type="button" onClick={async () => setCopied(await copy(code, shown.current))} data-copied={copied}>
        {copied && <Check className="size-4" aria-hidden />}{t(copied ? "deals.copied" : "deals.copyCode")}
      </button>
      <span className="sr-only" role="status">{copied ? t("deals.copied") : ""}</span>
    </div>
  );
}

/** The dark card with the offer's code. An offer that is not live shows its dates and "Coming Soon" in place of the code. */
export function OfferCodeCard({ offer, status, onLeave }: { offer: DatedOffer; status: DealStatus; onLeave?: () => void }) {
  const c = offerCode(offer);
  if (!c) return null;
  const live = status === "live";
  return (
    <section className="oc" data-code-card={offer.slug} data-status={status} aria-label={t("deals.codeBadge")}>
      <div className="oc-top">
        {live ? <span className="oc-badge">{t("deals.codeBadge")}</span> : <StatusPill status={status} />}
        <span className="oc-off">{t("deals.percentOff", { percent: c.percent })}</span>
      </div>
      <p className="oc-title">{t("deals.codeHeadline", { percent: c.percent })}</p>
      {live ? (
        <>
          <CodeRow code={c.code} />
          <Link href={claimHref(offer)} onClick={onLeave} className="oc-claim">{t("deals.claim")} <ArrowRight className="size-5 rtl:rotate-180" aria-hidden /></Link>
          <p className="oc-hint">{t("deals.codeHint")}</p>
        </>
      ) : (
        <>
          <p className="oc-code oc-dates"><CalendarDays className="size-4 shrink-0" aria-hidden /> {t("deals.validRange", offerPeriod(offer))}</p>
          <Soon className="oc-claim" />
        </>
      )}
    </section>
  );
}

/** The code card on the offer's own page. */
export function OfferCode({ slug }: { slug: string }) {
  const { deal, known } = useDeal(slug);
  return deal && known ? <div className="mt-6"><OfferCodeCard offer={deal.offer} status={deal.status} /></div> : null;
}
