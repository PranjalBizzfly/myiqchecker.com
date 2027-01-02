import { trail } from "@/lib/crumbs";
import { toUrl } from "@/lib/urls";
import type { Metadata } from "next";
import { Price } from "@/components/price";
import { Check, FileText, Gift, Layers, LineChart, RefreshCw, Sparkles } from "lucide-react";
import { Button, Container, CtaBand, LinkCard, PageHero, Testimonial } from "@/components/ui";
import { sectionEntries } from "@/content";
import { TESTIMONIALS } from "@/content/shared";
import { DetailGrid, ProseSection } from "@/components/page-sections";
import { SITE } from "@/lib/site";
import { IconPrism } from "@/components/home/premium-3d";
import { TiltCard } from "@/components/fx/tilt-card";

export const metadata: Metadata = {
  title: "Personal IQ test — track your real IQ over time",
  description:
    "A free 20-question picture-based IQ trial, a 10-page PDF report from $3.99, standardized scoring and side-by-side comparison of your attempts. No subscription.",
  alternates: { canonical: toUrl("/for-individuals") },
};

const ITEMS = [
  { icon: Sparkles, t: "Free test", d: "20 questions, 20 minutes, no credit card. See a locked score preview at the end." },
  { icon: Layers, t: "Four sub-skills", d: "Pattern recognition, abstract reasoning, symmetry and visual sequencing, banded 0–4." },
  { icon: LineChart, t: "Standardized scoring", d: "Normalized to mean 100, SD 15, range 40–200, with norms re-fit every quarter." },
  { icon: FileText, t: "10-page PDF report", d: "Cover, composite IQ, bell curve, sub-skill breakdown, geographic benchmark and narrative." },
  { icon: RefreshCw, t: "Compare attempts", d: "Fresh randomized items on every attempt, with side-by-side comparison." },
  { icon: Gift, t: "Refer & earn", d: "Earn bonus credits when friends take their first paid test, or send a credit to a friend." },
];

export default function Page() {
  const aarav = TESTIMONIALS.find((t) => t.name === "Aarav S.")!;
  const guides = sectionEntries("individuals").slice(0, 6);
  return (
    <>
      <PageHero eyebrow="Track your real IQ over time" title="For Individuals" intro="Start with the free 20-question trial. Unlock the full 10-page report when you want it, and come back any time for a fresh data point." crumbs={trail("/for-individuals", "For Individuals")} topic="compare" >
        <Button href={SITE.app.start}>Take free test</Button>
        <Button href="/sample-report" variant="secondary">See sample report</Button>
      </PageHero>
      <Container className="py-16">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {ITEMS.map((i) => (
            <TiltCard key={i.t} className="h-full rounded-2xl" max={6}><div className="feature-card h-full rounded-2xl border border-line bg-surface p-6">
              <IconPrism icon={i.icon} back={String(ITEMS.indexOf(i) + 1).padStart(2, "0")} />
              <h2 className="mt-3 text-lg font-semibold">{i.t}</h2>
              <p className="mt-2 text-sm leading-6 text-ink-2">{i.d}</p>
            </div></TiltCard>
          ))}
        </div>

        <section className="mt-20 grid gap-10 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <h2 className="text-3xl font-bold">Pay per test, not per month</h2>
            <p className="mt-3 leading-7 text-ink-2">
              Prices are shown in your local currency, detected from your country (INR, GBP, EUR, AED, SGD and more).
              The exact amount is always confirmed at checkout.
            </p>
            <div className="mt-8"><Testimonial {...aarav} /></div>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            {[
              { n: "Single test", p: "single", f: ["1 full IQ test", "10-page PDF report", "Lifetime access"] },
              { n: "3-pack", p: "pack", f: ["3 full IQ tests", "Save 17%", "Transfer 1 to a friend"], hl: true },
            ].map((plan) => (
              <div key={plan.n} className={`rounded-3xl border p-6 ${plan.hl ? "border-brand bg-brand-soft" : "border-line bg-surface"}`}>
                <h3 className="font-semibold">{plan.n}</h3>
                <p className="mt-2 font-display text-4xl font-bold"><Price item={plan.p as "single" | "pack"} /></p>
                <ul className="mt-5 space-y-2 text-sm">
                  {plan.f.map((f) => (
                    <li key={f} className="flex gap-2"><Check className="size-4 text-ok" aria-hidden /> {f}</li>
                  ))}
                </ul>
                <a href={SITE.app.signup} className="mt-6 block rounded-full bg-ink py-2.5 text-center text-sm font-semibold text-bg">Get started</a>
              </div>
            ))}
            <p className="text-xs text-muted sm:col-span-2">Published in USD and shown converted to your currency (≈). The exact amount is confirmed at checkout.</p>
          </div>
        </section>

        <DetailGrid
          className="mt-20"
          title="Who it's for"
          cols={2}
          items={[
            { t: "The curious", d: "You want to know how your reasoning compares with others and see a standardized number with the working behind it, not a quiz result with no explanation." },
            { t: "Students and self-learners", d: "You want to see which kinds of reasoning come easily and which take more effort, using the four sub-skill bands as a starting point for practice." },
            { t: "People who prefer not to be tested in a second language", d: "The items are pictures, so the test doesn't depend on reading or vocabulary in any particular language." },
            { t: "Anyone tracking change over time", d: "Fresh randomized items on every attempt and side-by-side comparison make it practical to come back for another data point." },
          ]}
        />
        <DetailGrid
          title="Typical journeys"
          numbered
          items={[
            { t: "Try it, then decide", d: "Take the free 20-question trial with no card. If the locked preview makes you want the detail, unlock the full 10-page report with a single test. If not, you've spent nothing." },
            { t: "Test, reflect, retest", d: "Buy a 3-pack. Take one attempt, read the narrative and sub-skill bands, then come back on a different day, rested, and compare the two attempts side by side." },
            { t: "Share the experience", d: "Use the transferable test in a 3-pack to send a credit to a friend, or earn bonus credits through refer & earn when friends take their first paid test." },
          ]}
        />
        <ProseSection
          title="What to expect from your result"
          paras={[
            "Your score is normalized to a mean of 100 and a standard deviation of 15, so it can be read against a standard bell curve. The report also shows your percentile, a band from 0 to 4 for each sub-skill, a geographic benchmark and a written narrative, and you keep access for life.",
            "A single attempt can be affected by fatigue, stress or a poor connection, which is one reason comparing attempts is useful. IQ is one signal among many. It doesn't measure creativity, social skills, motivation or domain knowledge, and the report is informational rather than a clinical assessment.",
          ]}
        />
        <section className="mt-20">
          <h2 className="text-2xl font-bold">Guides for individual test takers</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {guides.map((g) => <LinkCard key={g.path} href={g.path} title={g.title} text={g.intro} />)}
          </div>
          <div className="mt-6"><Button href="/individuals" variant="ghost">All individual pages →</Button></div>
        </section>
      </Container>
      <CtaBand />
    </>
  );
}
