import { trail } from "@/lib/crumbs";
import { toUrl } from "@/lib/urls";
import type { Metadata } from "next";
import { X } from "lucide-react";
import { Button, Container, CtaBand, PageHero } from "@/components/ui";
import { DetailGrid, ProseSection } from "@/components/page-sections";
import { SITE } from "@/lib/site";
import { TiltCard } from "@/components/fx/tilt-card";

export const metadata: Metadata = {
  title: "About MyIQChecker — a real number without the theatre",
  description:
    "MyIQChecker's principles: honest standardized scoring, transparent math, privacy-first handling of results, and pay-per-test pricing with lifetime access.",
  alternates: { canonical: toUrl("/about") },
};

const PRINCIPLES = [
  { t: "Honest scoring", d: "Mean 100, SD 15, range 40–200, with norms re-fit every quarter. No gamification, streaks or false praise." },
  { t: "Transparent math", d: "The scoring formula and validity targets are published on the Science page." },
  { t: "Privacy-first", d: "AES-256 at rest, TLS 1.3 in transit, GDPR-ready. Individual results are never sold. Only anonymized aggregates are used to improve the question bank." },
  { t: "Built to last", d: "Pay per test, with lifetime access to your reports." },
];
const WONT = [
  "Sell individual results",
  "Gamify with streaks or badges",
  "Lock you into a subscription",
  "Pretend a 20-minute test captures your full potential",
];

export default function Page() {
  return (
    <>
      <PageHero eyebrow="A real number without the theatre" title="About" intro="MyIQChecker is an image-based IQ assessment that's fair across languages, quick to take, and backed by a report worth reading." crumbs={trail("/about", "About")} topic="matrix"  />
      <Container className="grid gap-12 py-16 lg:grid-cols-[1.4fr_1fr]">
        <section>
          <h2 className="text-3xl font-bold">Our principles</h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            {PRINCIPLES.map((p) => (
              <TiltCard key={p.t} className="h-full rounded-2xl" max={6}><div className="h-full rounded-2xl border border-line bg-[linear-gradient(165deg,var(--surface),var(--surface-2))] p-6">
                <h3 className="text-lg font-semibold">{p.t}</h3>
                <p className="mt-2 text-sm leading-6 text-ink-2">{p.d}</p>
              </div></TiltCard>
            ))}
          </div>
        </section>
        <section className="rounded-3xl bg-panel p-8 text-white">
          <h2 className="text-2xl font-bold">What we won&apos;t do</h2>
          <ul className="mt-6 space-y-4">
            {WONT.map((w) => (
              <li key={w} className="flex gap-3"><X className="size-5 shrink-0 text-panel-accent" aria-hidden /> {w}</li>
            ))}
          </ul>
        </section>
      </Container>
      <Container className="pb-16">
        <ProseSection
          className="mt-0"
          title="What MyIQChecker is"
          paras={[
            "MyIQChecker is an online IQ assessment built entirely from picture-based items. Instead of vocabulary or reading passages, each question shows figures that follow a rule, and you pick the piece that completes it. That keeps the test independent of language, so people from different regions can take the same test.",
            "Anyone can start with a free trial of 20 questions in 20 minutes, with no card needed. The trial ends with a locked preview of the overall score. Unlocking it gives a 10-page PDF report covering a composite IQ, bell-curve placement, percentile, four sub-skill bands, a geographic benchmark and a written narrative, with lifetime access.",
          ]}
        />
        <DetailGrid
          title="Who it serves"
          cols={2}
          items={[
            { t: "Individuals", d: "People who are curious about their reasoning, want a standardized number with an explanation behind it, or want to track how their results change. They pay per test, with no subscription, and can compare attempts side by side." },
            { t: "Organizations", d: "HR teams, recruiters and educators who need to assess many people consistently. They buy credit pools, invite candidates in bulk by CSV or magic link, give staff their own roles, and receive reports carrying their own logo and colours." },
          ]}
        />
        <ProseSection
          title="How the test is built"
          paras={[
            "Every test draws a balanced sample of items across four sub-skills: pattern recognition, abstract reasoning, symmetry and visual sequencing. Item difficulty is calibrated on historical attempts, and easier and harder items are mixed within each test. Each retake draws a fresh, randomized set.",
            "Scores are normalized to a mean of 100 and a standard deviation of 15, within a range of 40 to 200, with a bounded bonus for speed. The exact formula is published on the Science page, along with the reliability targets the test is held to and the way items are reviewed for fairness across regions and languages. Norms are re-fit every quarter.",
          ]}
        />
        <DetailGrid
          title="Principles in practice"
          intro="Principles only matter if they show up in the product. Here is where each one does."
          items={[
            { t: "Showing the working", d: "The scoring formula is public, and the reliability figures are labelled clearly as targets rather than presented as study results." },
            { t: "Respecting your data", d: "Data is stored in the EU (Frankfurt) or India (Mumbai), results are kept for 5 years, and individual answers are never used to train third-party AI models." },
            { t: "Fair to every attempt", d: "If a test fails because of a platform issue, the credit is restored automatically. Unused individual credits are refundable within 30 days." },
            { t: "Honest about limits", d: "Reports are informational, not clinical. IQ doesn't measure creativity, social skills, motivation or domain knowledge, and the site says so plainly." },
            { t: "Clear about sharing", d: "If an organization invites you, your score and report are shared with that organization. External cohort viewers see scores and reports only, never personal data." },
            { t: "No pressure to subscribe", d: "Individuals buy single tests or a 3-pack. Organization credits never expire, and credits reserved for no-shows return after 8 days." },
          ]}
        />
      </Container>
      <Container className="flex flex-wrap gap-3 pb-6">
        <Button href={SITE.app.start}>Take free test</Button>
        <Button href="/contact" variant="secondary">Contact Us</Button>
      </Container>
      <CtaBand />
    </>
  );
}
