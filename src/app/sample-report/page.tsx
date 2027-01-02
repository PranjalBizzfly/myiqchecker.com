import { trail } from "@/lib/crumbs";
import { toUrl } from "@/lib/urls";
import type { Metadata } from "next";
import { Button, Container, CtaBand, FaqList, PageHero } from "@/components/ui";
import { DetailGrid, ProseSection } from "@/components/page-sections";
import { ReportShowcase } from "@/components/home/report-showcase";
import { ScrollReveal } from "@/components/fx/scroll-reveal";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Sample IQ report — what the 10-page PDF includes",
  description:
    "See what's inside a MyIQChecker report: composite IQ, bell-curve placement, four sub-skill bands, a geographic benchmark, narrative and branded layouts.",
  alternates: { canonical: toUrl("/sample-report") },
};

const SECTIONS = [
  { t: "Cover & composite IQ", d: "Your overall standardized score and percentile on the first pages." },
  { t: "Bell-curve placement", d: "Where your score sits on a normal distribution with mean 100 and SD 15." },
  { t: "Sub-skill breakdown", d: "Pattern recognition, abstract reasoning, symmetry and visual sequencing, each banded 0–4." },
  { t: "Geographic benchmark", d: "How your result compares within a regional context." },
  { t: "Narrative", d: "A written interpretation of your strengths and where there's room to grow." },
  { t: "Branded layout", d: "Organization reports carry the organization's logo and colours." },
];

export default function Page() {
  return (
    <>
      <PageHero eyebrow="What's inside your report" title="Sample Report" intro="After you unlock it, you get a 10-page, multi-section PDF that's yours to keep. Here's what each section covers." crumbs={trail("/sample-report", "Sample Report")} topic="report" >
        <Button href={SITE.app.start}>Take free test</Button>
        <Button href="/science" variant="secondary">Read the science</Button>
      </PageHero>
      <Container className="grid gap-12 py-16 lg:grid-cols-[1fr_1fr]">
        <ol className="grid gap-4">
          {SECTIONS.map((s, i) => (
            <li key={s.t} className="flex gap-4 rounded-2xl border border-line bg-surface p-5">
              <span className="font-display text-2xl font-bold text-brand-fg">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h2 className="font-semibold">{s.t}</h2>
                <p className="mt-1 text-sm leading-6 text-ink-2">{s.d}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="lg:sticky lg:top-32 lg:self-start">
          <ScrollReveal><ReportShowcase /></ScrollReveal>
          <div className="mt-5 rounded-2xl bg-surface-2 p-5 text-sm leading-6 text-ink-2">
            <strong className="text-ink">Example narrative:</strong> strong abstract pattern detection with above-average consistency, and some room to grow under time pressure.
            <p className="mt-2 text-xs text-muted">Illustrative mock. The real report has a cover, narrative and about 10 pages of interpretation.</p>
          </div>
        </div>
      </Container>
      <Container className="pb-12">
        <DetailGrid
          className="mt-0"
          title="How to read each section"
          intro="The report is designed to be read in order, from the headline number down to the detail. Here's what each part tells you, and what it doesn't."
          cols={2}
          items={[
            { t: "Composite IQ", d: "Your overall standardized score. Scores are normalized so that the average is 100 and the standard deviation is 15, within a range of 40 to 200. About two thirds of people in a normal distribution score between 85 and 115. Treat the number as an estimate from one sitting rather than a fixed property." },
            { t: "Percentile", d: "The percentage of the reference group you scored at or above. A percentile of 75 means your score was higher than about three quarters of the reference group. Percentiles are often easier to read than raw IQ points, especially near the middle of the curve." },
            { t: "Bell-curve placement", d: "A picture of the same information: a normal curve with a marker showing where your score sits. It helps you see that small differences near the middle move you a long way in percentile terms, while the same gap far from the mean moves you much less." },
            { t: "Sub-skill bands", d: "Pattern recognition, abstract reasoning, symmetry and visual sequencing are each placed in a band from 0 to 4. The bands show relative strengths. Because each band is based on a small number of items, look at the overall shape instead of reading too much into a one-band difference." },
            { t: "Geographic benchmark", d: "Shows how your result compares within a regional context. Use it as context, not as a ranking of people or places." },
            { t: "Narrative", d: "A written interpretation that pulls the sections together: where you showed strength, how consistent you were, and where there's room to grow, for example under time pressure. It is informational, not a clinical assessment." },
          ]}
        />
        <ProseSection
          title="Using your report well"
          paras={[
            "The report is a PDF you can download at any time, and access never expires. You decide who sees it. If an organization invited you to take the test, your score and report are also shared with that organization, and its version carries the organization's logo and colours.",
            "If you retake the test, each attempt draws a fresh, randomized set of items, and you can compare attempts side by side. Looking at several attempts is a better guide than any single one, because fatigue, stress or a poor connection can pull a single result down.",
            "Keep the limits in mind. IQ is one signal. A report doesn't measure creativity, social skills, motivation or domain knowledge, and an online test doesn't replace an assessment by a qualified professional.",
          ]}
        />
        <section className="mt-16 max-w-3xl">
          <h2 className="mb-6 text-2xl font-bold sm:text-3xl">Report questions</h2>
          <FaqList
            faqs={[
              { q: "Is the report in other languages?", a: "Reports are currently available in English. More languages are planned. The test itself is picture-based, so it doesn't depend on language." },
              { q: "Can I download the report again later?", a: "Yes. Access never expires, and you can download the PDF whenever you like." },
              { q: "Why might my sub-skill bands differ from my overall score?", a: "The composite summarizes all four sub-skills together. Most people are stronger in some areas than others, so an uneven profile is normal." },
              { q: "Is the sample on this page a real report?", a: "No. The preview on this page is an illustrative mock. The real report runs to about 10 pages." },
            ]}
          />
        </section>
      </Container>
      <Container className="pb-4">
        <Button href="/results" variant="ghost">Learn how to read each section →</Button>
      </Container>
      <CtaBand />
    </>
  );
}
