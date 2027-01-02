import { trail } from "@/lib/crumbs";
import { toUrl } from "@/lib/urls";
import type { Metadata } from "next";
import { Button, Container, CtaBand, PageHero } from "@/components/ui";
import { InteractiveBellCurve } from "@/components/home/report-viz";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "The science behind every score",
  description:
    "How MyIQChecker selects image-based items, the validity and reliability targets it sets, fairness reviews, and the published scoring formula.",
  alternates: { canonical: toUrl("/science") },
};

const FORMULA = `rawAccuracy = correct / total
timeBonus   = clamp(1 + (expected - actual) / expected, 0.7, 1.3)
iqRaw       = 100 + ((rawAccuracy - 0.5) / 0.15) * 15 * timeBonus
iq          = round(clamp(iqRaw, 40, 200))`;

export default function Page() {
  return (
    <>
      <PageHero eyebrow="The science behind every score" title="Science" intro="How items are chosen, the quality targets the test is held to, and the exact formula that turns your answers into a score." crumbs={trail("/science", "Science")} topic="validity"  />
      <Container className="max-w-4xl py-16">
        <div className="space-y-14">
          <section>
            <h2 className="text-2xl font-bold">How items are selected</h2>
            <p className="mt-4 leading-8 text-ink-2">
              Each test draws a balanced sample of image-based items from four sub-skills. Item difficulty is calibrated on historical
              attempts, and difficulty bands are mixed within each test. The item style comes from the tradition of matrix-reasoning tests [1].
            </p>
          </section>
          <section>
            <h2 className="text-2xl font-bold">Validity and reliability targets</h2>
            <ul className="mt-4 space-y-3 leading-7 text-ink-2">
              <li><strong className="text-ink">Construct validity:</strong> the four sub-skills are designed to load onto a general factor (g), following Cattell-Horn-Carroll theory [2].</li>
              <li><strong className="text-ink">Reliability:</strong> the target internal consistency is Cronbach&apos;s α ≥ 0.85 per sub-skill, and the 30-day test-retest target is r ≥ 0.80.</li>
              <li><strong className="text-ink">Fairness:</strong> items are reviewed for differential item functioning (DIF) across regions and languages. Items with significant DIF are retired.</li>
            </ul>
            <p className="mt-3 text-sm text-muted">These are the targets MyIQChecker publishes. They aren&apos;t independently verified study results.</p>
          </section>
          <section>
            <h2 className="text-2xl font-bold">Normalization</h2>
            <p className="mt-4 leading-8 text-ink-2">
              Scores are normalized to a mean of 100 and a standard deviation of 15, with a bounded time bonus. The reference
              distribution is re-fit periodically to account for drift in population scores over time [3].
            </p>
            <div className="mt-6 rounded-3xl border border-line bg-surface p-5"><InteractiveBellCurve marker={100} /></div>
            <pre className="mt-6 overflow-x-auto rounded-2xl border border-white/10 bg-panel p-5 text-sm leading-7 text-white"><code>{FORMULA}</code></pre>
          </section>
          <section>
            <h2 className="text-2xl font-bold">A worked example of the formula</h2>
            <p className="mt-4 leading-8 text-ink-2">
              The numbers below are purely illustrative, chosen to show how the published formula behaves. They aren&apos;t the
              actual expected time or a typical result.
            </p>
            <ol className="mt-4 list-decimal space-y-3 pl-5 leading-7 text-ink-2">
              <li><strong className="text-ink">Accuracy.</strong> Suppose someone answers 15 of 20 items correctly. rawAccuracy = 15 / 20 = 0.75.</li>
              <li><strong className="text-ink">Time bonus.</strong> Suppose the expected time is 20 minutes and they finish in 18. timeBonus = 1 + (20 − 18) / 20 = 1.10, which is inside the 0.7–1.3 bounds, so it isn&apos;t clamped.</li>
              <li><strong className="text-ink">Raw score.</strong> iqRaw = 100 + ((0.75 − 0.5) / 0.15) × 15 × 1.10 = 100 + 1.667 × 16.5 ≈ 127.5.</li>
              <li><strong className="text-ink">Final score.</strong> 127.5 is inside the 40–200 range, so it isn&apos;t clamped, and it rounds to 128.</li>
            </ol>
            <p className="mt-4 leading-8 text-ink-2">
              Two things follow from the formula. First, 50% accuracy always maps to exactly 100, because the accuracy term becomes
              zero and the time bonus has nothing to multiply. Second, the time bonus scales the distance from 100 in either
              direction: finishing faster than expected pushes an above-average result further up, but it also pushes a
              below-average result further down. If the same person had taken exactly the expected time, the bonus would be 1.00
              and the score would be 125. The bounds stop speed from dominating: no matter how fast or slow, the multiplier stays
              between 0.7 and 1.3.
            </p>
          </section>
          <section>
            <h2 className="text-2xl font-bold">Reading the targets responsibly</h2>
            <p className="mt-4 leading-8 text-ink-2">
              Reliability is about consistency. Cronbach&apos;s α estimates how well the items within a sub-skill agree with
              each other. Values closer to 1 mean the items are measuring something in common. Test-retest correlation asks
              whether the same people get similar scores when they test again, here after 30 days. Validity is a different
              question: whether the test measures what it claims to. MyIQChecker&apos;s claim is that its four sub-skills are
              designed to reflect general reasoning ability, in line with Cattell-Horn-Carroll theory.
            </p>
            <p className="mt-4 leading-8 text-ink-2">
              The α ≥ 0.85 and r ≥ 0.80 figures are targets the test is built and maintained against. They are not published
              study results, and this page doesn&apos;t claim they have been independently verified.
            </p>
          </section>
          <section>
            <h2 className="text-2xl font-bold">Fairness and norms over time</h2>
            <p className="mt-4 leading-8 text-ink-2">
              Differential item functioning (DIF) analysis checks whether people of similar overall ability have different
              chances of getting a particular item right depending on their group, such as their region or language. An item that
              behaves that way may be measuring something other than reasoning, so items with significant DIF are retired.
              Using pictures instead of words removes one obvious source of language bias from the start.
            </p>
            <p className="mt-4 leading-8 text-ink-2">
              Population scores on intelligence tests have drifted over decades, a pattern known as the Flynn effect [3]. A score
              is only meaningful relative to a reference group, so MyIQChecker re-fits its norms every quarter using anonymized
              data. Because each test draws a fresh randomized set from calibrated items, retakes don&apos;t simply repeat
              questions you&apos;ve already seen.
            </p>
          </section>
          <section>
            <h2 className="text-2xl font-bold">Being honest about what a score means</h2>
            <p className="mt-4 leading-8 text-ink-2">
              IQ is one signal, not destiny. Fatigue, stress or a poor connection can affect a single attempt. A score doesn&apos;t
              capture creativity, social skills, motivation or domain knowledge. MyIQChecker reports are informational and are not a
              clinical assessment.
            </p>
          </section>
          <section>
            <h2 className="text-xl font-bold">References</h2>
            <ol className="mt-3 list-decimal space-y-1 pl-5 text-sm text-ink-2">
              <li>Raven, J. C. (1936). Mental tests used in genetic studies.</li>
              <li>Cattell, R. B. (1971). Abilities: Their structure, growth, and action.</li>
              <li>Flynn, J. R. (1987). Massive IQ gains in 14 nations.</li>
            </ol>
          </section>
          <div className="flex flex-wrap gap-3">
            <Button href={SITE.app.start}>Take free test</Button>
            <Button href="/learn" variant="secondary">Learn more about IQ</Button>
          </div>
        </div>
      </Container>
      <CtaBand kind="learn" />
    </>
  );
}
