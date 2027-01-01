"use client";

import { toPath } from "@/lib/urls";
import { useCallback, useEffect, useRef, useState } from "react";
import Link from "@/components/link";
import { usePathname } from "next/navigation";
import { ArrowRight, CalendarDays, Gift, Snowflake, Sparkles, X } from "lucide-react";
import { ScrollToggleButton } from "@/components/scroll-top";
import { DEMO_PATH } from "@/content/demo";
import { hasClaimed } from "@/lib/applied-offer";
import { OPEN_OFFERS_EVENT, useLiveOffers } from "@/lib/offers";
import { offerPeriod, offerText } from "@/lib/offer-text";
import { DEALS_PATH } from "@/lib/nav";
import { t } from "@/content/deal-texts";
import { CodeRow, OfferCodeCard } from "./offer-claim";
import { offerCode } from "@/content/offers";
import { claimHref } from "@/lib/offer-code";
import { useDeals } from "./seasonal-deals";
import { THEME_ICON } from "./theme-icons";
import "./floating.css";

const FLAKES = [
  { left: "88%", top: "8%", width: "1.2rem", height: "1.2rem" },
  { left: "73%", top: "9%", width: ".6rem", height: ".6rem", animationDelay: "-1.5s" },
  { left: "80%", top: "22%", width: ".75rem", height: ".75rem", animationDelay: "-3s" },
  { left: "62%", top: "5%", width: ".55rem", height: ".55rem", animationDelay: "-4.2s" },
];

/** Floating Offers (bottom left) and scroll up/down (right, above Ask Me) buttons, plus the Offers & Deals popup. */
export function FloatingActions() {
  const offers = useLiveOffers();
  const next = useDeals().deals.find((d) => d.status === "upcoming");
  const pathname = toPath(usePathname());
  const [open, setOpen] = useState(false);
  const [closing, setClosing] = useState(false);
  const [lastPath, setLastPath] = useState(pathname);
  const button = useRef<HTMLButtonElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const overlay = useRef<HTMLDivElement>(null);
  if (pathname !== lastPath) {
    // Page change (including a link inside the popup): close at once, no animation
    setLastPath(pathname);
    setOpen(false);
    setClosing(false);
  }

  const show = useCallback(() => {
    setClosing(false);
    setOpen(true);
  }, []);

  /** Shrinks the popup into the Offers circle, which then bounces; a plain fade with reduced motion. */
  const dismiss = useCallback(() => {
    const el = card.current;
    const target = button.current;
    if (!el || !target) return setOpen(false);
    setClosing(true);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const a = el.getBoundingClientRect();
    const b = target.getBoundingClientRect();
    const to = `translate(${b.left + b.width / 2 - (a.left + a.width / 2)}px, ${b.top + b.height / 2 - (a.top + a.height / 2)}px) scale(${b.width / a.width})`;
    const timing = { duration: reduced ? 150 : 420, easing: "cubic-bezier(.5,0,.3,1)", fill: "forwards" as const };
    overlay.current?.animate([{ backgroundColor: "rgb(0 0 0 / .55)" }, { backgroundColor: "rgb(0 0 0 / 0)" }], timing);
    el.animate(reduced ? [{ opacity: 1 }, { opacity: 0 }] : [{ transform: "none", opacity: 1, borderRadius: "1.5rem" }, { transform: to, opacity: 0.2, borderRadius: "50%" }], timing).onfinish = () => {
      setOpen(false);
      setClosing(false);
      if (!reduced) {
        target.animate([{ transform: "scale(1)" }, { transform: "scale(1.3)" }, { transform: "scale(.9)" }, { transform: "scale(1.1)" }, { transform: "scale(1)" }], { duration: 550 });
        target.animate([{ boxShadow: "0 0 0 0 rgb(94 106 210 / .7)" }, { boxShadow: "0 0 0 18px rgb(94 106 210 / 0)" }], { duration: 700, iterations: 2 });
      }
    };
  }, []);

  useEffect(() => {
    window.addEventListener(OPEN_OFFERS_EVENT, show);
    return () => window.removeEventListener(OPEN_OFFERS_EVENT, show);
  }, [show]);

  // Opens by itself once per full page load, 600 ms after arrival, and waits while something else is on top.
  // This component lives in the root layout, so client-side navigation never re-runs it; the ref also stops a re-run.
  // Not on the Deals & Offers pages, which already show the same offers, and not over the plans once an offer is claimed.
  const wantsAuto = offers.some((o) => o.autoOpen) && !pathname.startsWith(DEALS_PATH);
  const autoOpened = useRef(false);
  useEffect(() => {
    if (!wantsAuto || autoOpened.current) return;
    let timer = 0;
    const tryOpen = () => {
      if (hasClaimed()) return;
      const busy = document.documentElement.matches(".intro-pending, [data-intro]") || document.querySelector("dialog[open], .mq-pop-backdrop, #mobile-nav");
      if (busy) timer = window.setTimeout(tryOpen, 1000);
      else {
        autoOpened.current = true;
        show();
      }
    };
    timer = window.setTimeout(tryOpen, 600);
    return () => window.clearTimeout(timer);
  }, [wantsAuto, show]);

  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    card.current?.querySelector<HTMLElement>("[data-close]")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return dismiss();
      if (e.key !== "Tab" || !card.current) return;
      const items = card.current.querySelectorAll<HTMLElement>("a[href], button");
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      previous?.focus?.();
    };
  }, [open, dismiss]);

  const count = offers.length;
  // A link inside the popup closes it immediately, also when it points at the current page
  const leave = () => setOpen(false);

  return (
    <>
      <button
        ref={button}
        type="button"
        className="fab fab-offers"
        data-tip={t("deals.offersAndDeals")}
        aria-label={t("deals.fabLabel", { count })}
        aria-haspopup="dialog"
        aria-expanded={open && !closing}
        onClick={() => (open ? dismiss() : show())}
      >
        <Gift className="size-5" aria-hidden />
        <span className="fab-count" aria-hidden>{count}</span>
      </button>

      <ScrollToggleButton />

      {open && (
        <div ref={overlay} className="offers-overlay" onPointerDown={(e) => e.target === e.currentTarget && dismiss()}>
          <div ref={card} role="dialog" aria-modal="true" aria-labelledby="offers-title" className="offers-card">
            <header className="offers-head">
              <span className="offers-tile"><Gift className="size-5" aria-hidden /></span>
              <div className="min-w-0 flex-1">
                <h2 id="offers-title" className="text-lg font-bold leading-tight">{t("deals.offersAndDeals")}</h2>
                <p className="text-sm text-ink-2">{t("deals.activeCampaigns", { count })}</p>
              </div>
              <button type="button" data-close aria-label={t("deals.close")} onClick={dismiss} className="flex size-9 items-center justify-center rounded-full border border-line hover:border-brand">
                <X className="size-5" aria-hidden />
              </button>
            </header>

            <div className="offers-body">
              {count === 0 && <p className="rounded-2xl border border-line bg-surface p-5 text-sm text-ink-2">{t("deals.noneRunning")}</p>}
              {count === 0 && next && <OfferCodeCard offer={next.offer} status="upcoming" />}
              {/* One card per running offer: what it is, its dates, its code and the way to claim it */}
              {offers.map((o) => {
                const Icon = THEME_ICON[o.theme];
                const text = offerText(o);
                const code = offerCode(o);
                return (
                  <article key={o.slug} className="offer-card" data-theme-offer={o.theme}>
                    {o.theme === "christmas" ? (
                      <>
                        {FLAKES.map((style, i) => <Snowflake key={i} className="offer-flake" style={style} aria-hidden />)}
                        <span className="offer-gift" aria-hidden><Gift className="size-12" /></span>
                      </>
                    ) : (
                      <Icon className="offer-art" aria-hidden />
                    )}
                    <div className="offer-top">
                      <p className="offer-badge"><Sparkles className="size-3.5" aria-hidden /> {text.badge}</p>
                      {text.discount && <span className="offer-off">{text.discount}</span>}
                    </div>
                    <h3 className="offer-title">{text.title}</h3>
                    <p className="offer-desc">{text.description}</p>
                    <p className="offer-dates"><CalendarDays className="size-3.5" aria-hidden /> {t("deals.validTo", offerPeriod(o))}</p>
                    {code ? (
                      <div className="offer-claim">
                        <CodeRow code={code.code} />
                        <Link href={claimHref(o)} onClick={leave} className="oc-claim">{t("deals.claim")} <ArrowRight className="size-5 rtl:rotate-180" aria-hidden /></Link>
                        <Link href={o.href} onClick={leave} className="offer-more">{text.cta} <ArrowRight className="size-3.5 rtl:rotate-180" aria-hidden /></Link>
                      </div>
                    ) : (
                      <Link href={o.href} onClick={leave} className="offer-cta">
                        {text.cta} <ArrowRight className="size-4" aria-hidden />
                      </Link>
                    )}
                  </article>
                );
              })}
            </div>

            <footer className="offers-foot">
              <Link href={DEALS_PATH} onClick={leave} className="offers-pill">{t("deals.allDeals")} <ArrowRight className="size-4" aria-hidden /></Link>
              {pathname !== "/contact" && <Link href={DEMO_PATH} onClick={leave} className="offers-pill">{t("deals.bookDemo")}</Link>}
            </footer>
          </div>
        </div>
      )}
    </>
  );
}
