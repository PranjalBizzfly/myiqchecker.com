import { trail } from "@/lib/crumbs";
import { toUrl } from "@/lib/urls";
import type { Metadata } from "next";
import { Button, Container, CtaBand, FaqList, JsonLd, PageHero } from "@/components/ui";
import { DetailGrid, ProseSection } from "@/components/page-sections";
import { SITE } from "@/lib/site";
import { ScrollReveal } from "@/components/fx/scroll-reveal";
import { ProcessFlow } from "@/components/home/process-flow";
import { TopicVisual } from "@/components/illustrations/topic-visual";

export const metadata: Metadata = {
  title: "How it works — from signup to your IQ in five steps",
  description:
    "Sign up free, take the 20-question picture-based trial, see a locked preview, unlock your 10-page PDF report, then retake and compare attempts.",
  alternates: { canonical: toUrl("/how-it-works") },
};

const STEPS = [
  { t: "Sign up free", d: "Enter your email and phone number. No card needed. Your country is detected automatically to set your currency." },
  { t: "Take the 20-question trial", d: "20 image-based items across 4 sub-skills, with 20 minutes in total." },
  { t: "See your locked preview", d: "Your composite IQ and bell-curve placement appear right away. The sub-skill breakdown stays locked until you upgrade." },
  { t: "Unlock the full 10-page PDF", d: "Cover, narrative, sub-skill bands, percentile and geographic benchmark. Yours to keep, downloadable any time." },
  { t: "Retake and compare", d: "Each attempt draws fresh randomized questions. Compare results side by side." },
];

export default function Page() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "HowTo",
          name: "How to take the MyIQChecker IQ test",
          step: STEPS.map((s, i) => ({ "@type": "HowToStep", position: i + 1, name: s.t, text: s.d })),
        }}
      />
      <PageHero eyebrow="From signup to your IQ in five steps" title="How It Works" intro="Five steps, twenty minutes, and lifetime access to your report. No subscription." crumbs={trail("/how-it-works", "How It Works")} topic="timer" />
      <Container className="py-16">
        <h2 className="text-2xl font-bold">The five steps</h2>
        <ScrollReveal className="mt-10">
          <ProcessFlow steps={STEPS} />
        </ScrollReveal>
        <section className="mt-16 grid items-center gap-10 rounded-3xl border border-line bg-surface p-6 sm:p-10 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-bold">What the 20 questions look like</h2>
            <p className="mt-3 leading-7 text-ink-2">Every item is picture-based. You find the rule that links the figures (by row, column or step) and pick the piece that completes it.</p>
            <div className="mt-6"><Button href="/free-sample-test" variant="secondary">Try three practice items</Button></div>
          </div>
          <TopicVisual topic="matrix" />
        </section>
        <DetailGrid
          title="Each step in more detail"
          numbered
          items={[
            { t: "Sign up free", d: "Signup asks for your name, email, phone number and a password. Your country is detected automatically, which sets the currency you'll see at checkout, whether that's INR, USD, GBP, EUR, AED, SGD or another supported currency. You don't need a card to create an account or take the trial." },
            { t: "Take the 20-question trial", d: "The trial gives you 20 picture-based items and 20 minutes. Items are drawn as a balanced sample across pattern recognition, abstract reasoning, symmetry and visual sequencing, with easier and harder items mixed together. Answers save automatically as you go. Tab switches and idle time are tracked, so take it somewhere quiet." },
            { t: "See your locked preview", d: "When the time is up, or you finish, your answers are scored. Scores are normalized to a mean of 100 and a standard deviation of 15 with a bounded time bonus. The preview at the end of the trial shows where you landed, while the detailed breakdown stays locked." },
            { t: "Unlock the full 10-page PDF", d: "Individuals pay per test with no subscription. The report covers your composite IQ, percentile, bell-curve placement, a 0–4 band for each sub-skill, a geographic benchmark and a written narrative. You can download it at any time, and access never expires." },
            { t: "Retake and compare", d: "Each new attempt uses one credit and draws a fresh, randomized set of items, so you aren't simply re-answering questions you've seen. Attempts sit side by side, which makes it easier to see how stable your result is across days and conditions." },
            { t: "Read the result with care", d: "A single attempt can be affected by fatigue, stress or a poor connection. Reports are informational and are not a clinical assessment, and IQ is one signal among many. It doesn't capture creativity, social skills, motivation or domain knowledge." },
          ]}
        />
        <ProseSection
          title="How it works for organizations"
          paras={[
            "Organizations follow a slightly different flow. An owner buys a pool of credits in bulk. Pool credits never expire and can be split across roles, teams or campaigns. Staff then invite candidates one by one or in bulk with a CSV upload, and each candidate receives a magic-link email. Candidates don't need to create an account to take the test.",
            "When a candidate is invited, one credit is reserved from the pool. If the candidate doesn't take the test within 8 days, that credit returns to the pool automatically. Completed reports carry the organization's logo and colours at no extra cost, and the candidate's score and report are shared with the inviting organization.",
            "Owners control billing, settings and members, while staff manage candidates, cohorts and reports without seeing billing. External cohort viewers can see scores and reports only, with no personal data. An audit log and activity feed record what happens in the account.",
          ]}
        />
        <section className="mt-16 max-w-3xl">
          <h2 className="mb-6 text-2xl font-bold sm:text-3xl">Questions about the process</h2>
          <FaqList
            faqs={[
              { q: "How long does the whole thing take?", a: "Signup only asks for a few details, and the trial itself is 20 minutes. Your preview appears as soon as you finish." },
              { q: "What if my connection drops during the test?", a: "Answers save automatically. If a test fails because of a platform issue, the credit is restored automatically. If it isn't, email support with your test ID." },
              { q: "Can I take the test on more than one device?", a: "The test allows one attempt per device, and tab switching and idle time are tracked during the test." },
              { q: "Is my report in my language?", a: "The questions are picture-based, so they don't depend on language. Reports are currently available in English, with more languages planned." },
            ]}
          />
        </section>
        <div className="mt-12 flex flex-wrap gap-3">
          <Button href={SITE.app.start}>Take free test</Button>
          <Button href="/sample-report" variant="secondary">See sample report</Button>
          <Button href="/for-organizations" variant="ghost">For organizations →</Button>
        </div>
      </Container>
      <CtaBand />
    </>
  );
}
