import { trail } from "@/lib/crumbs";
import { toUrl } from "@/lib/urls";
import type { Metadata } from "next";
import { Clock, MessageSquareText, ShieldCheck } from "lucide-react";
import { Container, PageHero } from "@/components/ui";
import { AmaForm } from "@/components/ama/ama-form";
import { AmaPublicList } from "@/components/ama/ama-public-list";

export const metadata: Metadata = {
  title: "Ask Me Anything (AMA) — MyIQChecker",
  description: "Ask your question about IQ testing, cognitive skills, careers and more. Questions are reviewed, and published answers appear on this page.",
  alternates: { canonical: toUrl("/ama") },
};

const STEPS = [
  { Icon: MessageSquareText, t: "Ask anything relevant", d: "Knowledge, expertise, experiences, insights and related topics are all welcome." },
  { Icon: Clock, t: "Reviewed before publishing", d: "Nothing goes live automatically. Questions are reviewed, and selected ones are answered and published." },
  { Icon: ShieldCheck, t: "Anonymous if you prefer", d: "Tick “Submit anonymously” and your name and email are not saved. The question is shown as “Anonymous”." },
];

export default function Page() {
  return (
    <>
      <PageHero
        eyebrow="Ask Me Anything"
        title="Ask Me Anything"
        intro="Curious about IQ testing, how the assessment works, cognitive skills, or the journey behind it? Send a question. Every question is read, and the best ones are answered here in public."
        crumbs={trail("/ama", "Ask Me Anything")}
        topic="network"
      />
      <Container className="py-14">
        <div id="ask" className="grid scroll-mt-28 gap-10 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <h2 className="text-2xl font-bold sm:text-3xl">How it works</h2>
            <ul className="mt-6 space-y-5">
              {STEPS.map(({ Icon, t, d }) => (
                <li key={t} className="flex gap-4">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-brand/10 ring-1 ring-inset ring-brand/20">
                    <Icon className="size-5 text-brand-fg" aria-hidden />
                  </span>
                  <span>
                    <span className="block font-semibold">{t}</span>
                    <span className="mt-1 block leading-7 text-ink-2">{d}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <AmaForm />
        </div>
        <div className="mt-20 border-t border-line pt-14">
          <AmaPublicList />
        </div>
      </Container>
    </>
  );
}
