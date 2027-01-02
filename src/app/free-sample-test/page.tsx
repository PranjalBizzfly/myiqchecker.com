import { trail } from "@/lib/crumbs";
import { toUrl } from "@/lib/urls";
import type { Metadata } from "next";
import { Clock, Image as ImageIcon, Lock, Wifi } from "lucide-react";
import { Button, Container, CtaBand, FaqList, PageHero } from "@/components/ui";
import { DetailGrid, ProseSection } from "@/components/page-sections";
import { SampleQuestions } from "@/components/sample-questions";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Free sample IQ questions and the free 20-question trial",
  description:
    "Try three practice picture-based questions with instant feedback, then take MyIQChecker's free 20-question, 20-minute IQ trial. No card needed.",
  alternates: { canonical: toUrl("/free-sample-test") },
};

export default function Page() {
  return (
    <>
      <PageHero eyebrow="Try a picture-based question" title="Free Sample Test" intro="Warm up with three practice items below, then take the real free trial: 20 questions, 20 minutes, no card." crumbs={trail("/free-sample-test", "Free Sample Test")} topic="sequence"  />
      <Container className="grid grid-cols-1 gap-12 py-16 lg:grid-cols-[1.3fr_1fr] [&>*]:min-w-0">
        <SampleQuestions />
        <aside className="space-y-6">
          <div className="rounded-2xl border border-line bg-surface p-6">
            <h2 className="text-lg font-semibold">The real free trial</h2>
            <ul className="mt-4 space-y-3 text-sm text-ink-2">
              <li className="flex gap-3"><ImageIcon className="size-5 text-brand-fg" aria-hidden /> 20 image-based items across 4 sub-skills</li>
              <li className="flex gap-3"><Clock className="size-5 text-brand-fg" aria-hidden /> 20 minutes in total</li>
              <li className="flex gap-3"><Lock className="size-5 text-brand-fg" aria-hidden /> Locked score preview at the end</li>
            </ul>
            <div className="mt-6"><Button href={SITE.app.start}>Begin the free trial</Button></div>
          </div>
          <div className="rounded-2xl bg-surface-2 p-6">
            <h2 className="text-lg font-semibold">Before you start</h2>
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-ink-2">
              <li>Find a quiet space.</li>
              <li className="flex-none"><Wifi className="mr-1 inline size-4" aria-hidden />Use a stable connection. Answers save automatically.</li>
              <li>One attempt per device.</li>
              <li>Tab switches and idle time are tracked.</li>
            </ul>
          </div>
        </aside>
      </Container>
      <Container className="pb-16">
        <ProseSection
          className="mt-0"
          title="How picture-based items work"
          paras={[
            "Each item shows a small set of figures that follow a hidden rule, with one piece missing. The rule might run across a row, down a column, or from one step to the next. Your job is to work out the rule and choose the option that completes the pattern.",
            "Because the items use shapes, positions and quantities rather than words, you don't need to read a particular language to take the test. That is why MyIQChecker uses this format: people from different regions can take the same test on the same footing.",
            "The style comes from the long tradition of matrix-reasoning tests in psychology. The three practice items above work the same way as the real ones, but they're for warming up only. They aren't scored and don't count towards anything.",
          ]}
        />
        <DetailGrid
          title="The four sub-skills you'll meet"
          intro="The real trial draws a balanced sample from four kinds of reasoning. The full report later bands each one from 0 to 4."
          cols={2}
          items={[
            { t: "Pattern recognition", d: "Spotting what repeats or changes across a set of figures, such as a shape rotating or a count going up by one." },
            { t: "Abstract reasoning", d: "Working out a general rule that is never shown directly, and applying it to a new case." },
            { t: "Symmetry", d: "Seeing how a figure is mirrored, rotated or balanced, and which option keeps that relationship intact." },
            { t: "Visual sequencing", d: "Following an ordered series of figures and predicting what comes next in the sequence." },
          ]}
        />
        <DetailGrid
          title="Tips for a fair attempt"
          items={[
            { t: "Pace yourself", d: "You have 20 minutes for 20 items. If one is taking too long, choose your best answer and move on rather than spending several minutes on a single item." },
            { t: "Check every rule", d: "Look across rows and down columns. Often more than one thing changes at once, such as shape and shading, and the right option has to satisfy all of them." },
            { t: "Rule options out", d: "If you can't see the rule straight away, eliminate the options that clearly break the pattern. The remaining choices are often easier to compare." },
            { t: "Take it when you're rested", d: "Fatigue, stress or a poor connection can affect a single attempt. Pick a time when you can concentrate without interruptions." },
            { t: "Work alone", d: "The score is only meaningful if the work is yours. Don't use outside aids, and don't record or share the questions." },
            { t: "Stay on the test tab", d: "Tab switches and idle time are tracked. Close other distractions before you begin so you don't have to leave the page." },
          ]}
        />
        <section className="mt-16 max-w-3xl">
          <h2 className="mb-6 text-2xl font-bold sm:text-3xl">Free trial questions</h2>
          <FaqList
            faqs={[
              { q: "Do I need a card for the free trial?", a: "No. The trial is free: 20 questions in 20 minutes with no card needed. It ends with a locked overall-score preview." },
              { q: "What happens after the trial?", a: "You'll see a locked preview of your overall score. You can unlock the full 10-page PDF report whenever you want. It includes your composite IQ, bell-curve placement, percentile, sub-skill bands, a geographic benchmark and a written summary." },
              { q: "Do the practice items on this page affect my score?", a: "No. They are warm-up examples only. Your score comes from the real trial." },
              { q: "Is this a clinical assessment?", a: "No. MyIQChecker reports are informational. They are not a clinical or diagnostic assessment and don't replace one from a qualified professional." },
            ]}
          />
        </section>
      </Container>
      <CtaBand />
    </>
  );
}
