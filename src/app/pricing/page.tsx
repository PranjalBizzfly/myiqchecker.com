import { trail } from "@/lib/crumbs";
import { toUrl } from "@/lib/urls";
import Link from "@/components/link";
import type { Metadata } from "next";
import { Button, Container, CtaBand, FaqList, PageHero } from "@/components/ui";
import { DEALS_PATH } from "@/lib/nav";
import { SITE } from "@/lib/site";
import { Price, CurrencyControl, CustomQuote } from "@/components/price";
import { Suspense } from "react";
import { OfferNotice, OfferPlans } from "@/components/offers/offer-pricing";
import { OffersButton, SeasonalDeals } from "@/components/offers/seasonal-deals";
import { COUNTRIES, DISCOUNTS_APPROVED, TIERS } from "@/content/fair-price";
import { DetailGrid, ProseSection } from "@/components/page-sections";
import { PlanCompare }from "@/components/plan-compare";
import { TiltCard } from "@/components/fx/tilt-card";
import { FairPriceTable } from "@/components/fair-price-table";
import "./fair-price-guarantee/fair-price.css";

export const metadata: Metadata = {
  title: "Pricing — pay for the tests you take",
  description:
    "MyIQChecker pricing: a free 20-question trial, single tests and 3-packs for individuals, and bulk credit pools for organizations. No subscriptions.",
  alternates: { canonical: toUrl("/pricing") },
};

const rate = (t: (typeof TIERS)[number]) => (t.id === "review" ? "Case By Case" : t.discount === 0 ? "List Price" : DISCOUNTS_APPROVED && t.discount != null ? `${t.discount}% Off` : "Rate To Be Confirmed");

const ROWS: [string, boolean, boolean][] = [
  ["Free 20-question trial", true, true],
  ["10-page multi-section IQ report", true, true],
  ["Compare attempts", true, true],
  ["Pay per test, no subscription", true, true],
  ["Multi-currency billing", true, true],
  ["Pooled credits with 8-day return", false, true],
  ["Branded organization reports", false, true],
  ["Candidate invite links + bulk CSV", false, true],
  ["Owner + staff roles", false, true],
  ["Send credits to partner organizations", false, true],
  ["Audit log", false, true],
  ["REST API + webhooks (Pro tier)", false, true],
];

export default function Page() {
  return (
    <>
      <PageHero eyebrow="Pay for the tests you take" title="Pricing" intro="No subscriptions for individuals. Organizations buy a pool. Top up whenever you like. Currency is detected from your country." crumbs={trail("/pricing", "Pricing")} topic="coins" />
      <Container className="py-16">
        <CurrencyControl />
        <Suspense fallback={null}><OfferNotice /></Suspense>
        <div id="plans" className="grid scroll-mt-28 gap-6 lg:grid-cols-3">
          <TiltCard className="h-full rounded-3xl" max={5}><div className="h-full rounded-3xl border border-line bg-surface p-7">
            <h2 className="font-semibold">Free trial</h2>
            <p className="mt-2 font-display text-4xl font-bold">Free</p>
            <p className="mt-3 text-sm text-ink-2">20 questions, 20 minutes, no card. Locked overall-score preview.</p>
            <p className="mt-2 text-xs font-semibold text-muted">Billing: nothing to pay</p>
            <div className="mt-6"><Button href={SITE.app.start}>Take free test</Button></div>
          </div></TiltCard>
          <TiltCard className="h-full rounded-3xl lg:-translate-y-3" max={5}><div className="relative h-full overflow-hidden rounded-3xl border border-brand bg-brand-soft p-7 shadow-2xl shadow-brand/20">
            <span className="absolute right-5 top-5 rounded-full bg-brand px-2.5 py-1 text-[11px] font-semibold text-white">Most flexible</span>
            <h2 className="font-semibold">Individuals</h2>
            <OfferPlans
              names={{ single: "Single test", pack: "3-pack" }}
              details={<>
            <p className="mt-3 text-sm text-ink-2">Full 10-page report with lifetime access for each test.</p>
            <p className="mt-2 text-xs font-semibold text-muted">Billing: one-off payment per purchase, no subscription</p>
              </>}
            >
            <p className="mt-2"><Price item="single" className="font-display text-4xl font-bold" /> <span className="text-sm text-ink-2">single test</span></p>
            <p className="mt-1 text-sm"><strong><Price item="pack" /></strong> 3-pack · save 17% · transfer 1 to a friend</p>
            <p className="mt-3 text-sm text-ink-2">Full 10-page report with lifetime access for each test.</p>
            <p className="mt-2 text-xs font-semibold text-muted">Billing: one-off payment per purchase, no subscription</p>
            <div className="mt-6"><Button href={SITE.app.signup}>Create account</Button></div>
            </OfferPlans>
          </div></TiltCard>
          <TiltCard className="h-full rounded-3xl" max={5}><div id="b2b" className="midnight on-panel h-full scroll-mt-32 rounded-3xl border border-white/10 p-7 text-white">
            <h2 className="font-semibold">Organizations</h2>
            <p className="mt-2 font-display text-2xl font-bold"><CustomQuote /></p>
            <p className="mt-1 text-sm font-semibold">Credit pools</p>
            <p className="mt-3 text-sm text-white/75">Bulk pricing in your currency. Credits never expire. Above 500 candidates: bespoke pricing, SSO and white-label.</p>
            <p className="mt-2 text-xs font-semibold text-white/60">Billing: bulk credit purchase, quoted by sales</p>
            <div className="mt-6 flex flex-wrap gap-3"><Link href="/contact?topic=org" className="inline-flex rounded-full bg-white px-5 py-3 text-sm font-semibold text-panel hover:bg-white/90">Contact Sales</Link></div>
          </div></TiltCard>
        </div>
        <p className="mt-4 text-xs text-muted">
          Verified prices are published in USD on myiqchecker.com. Your currency is detected from your country and shown as a converted amount; the exact price is confirmed at checkout. Organization pricing is quoted by our sales team in your currency.
        </p>
        <div className="mt-6 flex justify-center">
          <OffersButton />
        </div>

        <section id="fair-price" className="mt-16 scroll-mt-28 rounded-3xl border border-line bg-surface p-6 sm:p-8" aria-labelledby="fair-h">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-fg">Fair Pricing</p>
          <h2 id="fair-h" className="mt-2 text-2xl font-bold sm:text-3xl">Fair Price Guarantee</h2>
          <p className="mt-3 max-w-3xl text-ink-2">
            MyIQChecker plans to adjust pricing by country, using World Bank GDP per capita, across {COUNTRIES.length} countries. A country rate applies only after your primary country is verified.
          </p>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {TIERS.map((t) => (
              <li key={t.id} className="rounded-2xl border border-line bg-bg p-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted">{t.label}</p>
                <p className="mt-1 font-semibold">{rate(t)}</p>
                <p className="mt-1 text-sm text-ink-2">{COUNTRIES.filter((c) => c.tier === t.id).length} countries</p>
              </li>
            ))}
          </ul>
          <div className="fp-page mt-6">
            <FairPriceTable />
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button href="/pricing/fair-price-guarantee">How the guarantee works</Button>
            <Button href="/contact" variant="secondary">Request verification</Button>
          </div>
        </section>

        <section id="deals" className="mt-16 scroll-mt-28" aria-labelledby="deals-h">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-fg">Deals &amp; Offers</p>
            <h2 id="deals-h" className="mt-2 text-3xl font-bold sm:text-4xl">Seasonal Deals And Offers</h2>
            <p className="mt-3 text-ink-2">Each campaign publishes its own dates and terms; outside a campaign the regular prices apply.</p>
          </div>
          <SeasonalDeals upcoming={3} />
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Button href={DEALS_PATH}>See All Offers</Button>
          </div>
        </section>

        <section className="mt-16">
          <h2 className="mb-6 text-2xl font-bold">Individual vs organization</h2>
          <PlanCompare rows={ROWS} />
        </section>

        <DetailGrid
          title="How credits work"
          intro="Everything on MyIQChecker is counted in credits. One test attempt uses one credit, whether you're an individual or an organization."
          items={[
            { t: "Individual credits", d: "Buy a single test or a 3-pack. Each credit unlocks one attempt with its own 10-page report. There's no subscription, so you only pay when you want another test." },
            { t: "Sharing with a friend", d: "A 3-pack includes one test you can transfer to a friend. You can also earn bonus credits through refer & earn when friends take their first paid test." },
            { t: "Organization pools", d: "Organizations buy credits in bulk into a shared pool. Pool credits never expire and can be split across roles, teams or campaigns." },
            { t: "8-day reservation return", d: "Inviting a candidate reserves one credit. If the candidate doesn't take the test within 8 days, the credit returns to the pool automatically." },
            { t: "Transfers between organizations", d: "An organization owner can send credits to a partner organization by its owner's email. Transfers have no fee, can be refunded within 7 days, and return automatically if declined." },
            { t: "Failed attempts", d: "If a test fails because of a platform issue, the credit is restored automatically. If it isn't, support can restore it using your test ID." },
          ]}
        />
        <ProseSection
          title="Currencies, refunds and larger programmes"
          paras={[
            "Your currency is detected from your country. Supported currencies include INR, USD, GBP, EUR, AED and SGD, among others. The USD prices are the ones published on myiqchecker.com; other currencies are converted from them at a live exchange rate and marked with a tilde (≈). The price confirmed at checkout is always the authoritative figure.",
            "Unused individual credits can be refunded within 30 days of purchase, minus the payment processor's non-recoverable fee of about 3%. Credits that have been used aren't refundable. Unused organization pool credits are refundable pro-rata within 90 days. The Refund Policy has the full terms.",
            "Organization pricing is quoted by the sales team in your currency rather than listed here. Programmes above 500 candidates can discuss custom pricing, SSO and white-label. REST API and webhook access is part of the Pro tier.",
          ]}
        />
        <section className="mt-16 max-w-3xl">
          <h2 className="mb-6 text-2xl font-bold">Pricing questions</h2>
          <FaqList
            faqs={[
              { q: "Do you offer refunds?", a: "Unused individual credits can be refunded within 30 days of purchase, minus the payment processor's non-recoverable fee. Unused organization credits return to the pool after 8 days, and pools are refundable pro-rata within 90 days. See the Refund Policy." },
              { q: "Are tests language-dependent?", a: "No. Items are image-based, so the test doesn't depend on reading a particular language. Reports are currently in English." },
              { q: "Can I retake the test?", a: "Yes. Each attempt uses one credit and draws fresh randomized items. You can compare attempts side by side." },
              { q: "Is there a subscription?", a: "No. Individuals pay per test with a single test or a 3-pack. Organizations buy credit pools and top up whenever they like." },
              { q: "Does my report expire?", a: "No. Each paid test comes with a full 10-page PDF report and lifetime access to it." },
              { q: "How is the score normalized?", a: "Scores are normalized to a mean of 100 and a standard deviation of 15, with a bounded time bonus. The full formula is on the Science page." },
            ]}
          />
        </section>
      </Container>
      <CtaBand />
    </>
  );
}
