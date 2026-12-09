import Link from "next/link";
import type { Metadata } from "next";
import { Button, Container, CtaBand, FaqList, PageHero } from "@/components/ui";
import { SITE } from "@/lib/site";
import { AnimatedCounter } from "@/components/type/animated-counter";
import { DetailGrid, ProseSection } from "@/components/page-sections";
import { PlanCompare }from "@/components/plan-compare";
import { TiltCard } from "@/components/fx/tilt-card";

export const metadata: Metadata = {
  title: "Pricing — pay for the tests you take",
  description:
    "MyIQChecker pricing: a free 20-question trial, single tests and 3-packs for individuals, and bulk credit pools for organizations. No subscriptions.",
  alternates: { canonical: "/pricing" },
};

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
      <PageHero eyebrow="Pay for the tests you take" title="Pricing" intro="No subscriptions for individuals. Organizations buy a pool. Top up whenever you like. Currency is detected from your country." crumbs={[{ label: "Pricing" }]} topic="coins" />
      <Container className="py-16">
        <div className="grid gap-6 lg:grid-cols-3">
          <TiltCard className="h-full rounded-3xl" max={5}><div className="h-full rounded-3xl border border-line bg-surface p-7">
            <h2 className="font-semibold">Free trial</h2>
            <p className="mt-2 font-display text-4xl font-bold">$0</p>
            <p className="mt-3 text-sm text-ink-2">20 questions, 20 minutes, no card. Locked overall-score preview.</p>
            <div className="mt-6"><Button href={SITE.app.start}>Take free test</Button></div>
          </div></TiltCard>
          <TiltCard className="h-full rounded-3xl lg:-translate-y-3" max={5}><div className="relative h-full overflow-hidden rounded-3xl border border-brand bg-brand-soft p-7 shadow-2xl shadow-brand/20">
            <span className="absolute right-5 top-5 rounded-full bg-brand px-2.5 py-1 text-[11px] font-semibold text-white">Most flexible</span>
            <h2 className="font-semibold">Individuals</h2>
            <p className="mt-2"><span className="font-display text-4xl font-bold"><AnimatedCounter value={3.99} decimals={2} prefix="$" /></span> <span className="text-sm text-ink-2">single test</span></p>
            <p className="mt-1 text-sm"><strong>$9.99</strong> 3-pack · save 17% · transfer 1 to a friend</p>
            <p className="mt-3 text-sm text-ink-2">Full 10-page report with lifetime access for each test.</p>
            <div className="mt-6"><Button href={SITE.app.signup}>Create account</Button></div>
          </div></TiltCard>
          <TiltCard className="h-full rounded-3xl" max={5}><div id="b2b" className="midnight on-panel h-full scroll-mt-32 rounded-3xl border border-white/10 p-7 text-white">
            <h2 className="font-semibold">Organizations</h2>
            <p className="mt-2 font-display text-3xl font-bold">Credit pools</p>
            <p className="mt-3 text-sm text-white/75">Bulk pricing in your currency. Credits never expire. Above 500 candidates: bespoke pricing, SSO and white-label.</p>
            <Link href="/contact?topic=org" className="mt-6 inline-flex rounded-full bg-white px-5 py-3 text-sm font-semibold text-panel hover:bg-white/90">Contact sales</Link>
          </div></TiltCard>
        </div>
        <p className="mt-4 text-xs text-muted">
          Individual USD prices as published on myiqchecker.com. Local-currency prices appear at checkout. Organization pricing is quoted by our sales team.
        </p>

        <Link href="/pricing/fair-price-guarantee" className="mt-8 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-line bg-surface px-6 py-5 transition hover:border-brand">
          <span><strong className="block text-lg">Fair Price Guarantee</strong><span className="text-sm text-ink-2">See how pricing may be adjusted for your country.</span></span>
          <span className="font-semibold text-brand-fg">View the policy →</span>
        </Link>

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
            "Your currency is detected from your country when you sign up. Supported currencies include INR, USD, GBP, EUR, AED and SGD, among others. The USD prices above are as published on myiqchecker.com. Your local-currency price is shown at checkout, and the live pricing at checkout is always the authoritative figure.",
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
