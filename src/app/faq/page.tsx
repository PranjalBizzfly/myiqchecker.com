import { trail } from "@/lib/crumbs";
import { toUrl } from "@/lib/urls";
import Link from "@/components/link";
import type { Metadata } from "next";
import { Button, Container, FaqList, PageHero } from "@/components/ui";
import { MAIN_FAQ } from "@/content/shared";

export const metadata: Metadata = {
  title: "Frequently asked questions",
  description:
    "Answers about the free IQ trial, image-based questions, sub-skills, retakes, currencies, organization roles, credit transfers, data use and refunds.",
  alternates: { canonical: toUrl("/faq") },
};

const HELP_TOPICS: { h: string; d: string; links: [string, string][] }[] = [
  {
    h: "Taking the test",
    d: "What the free trial includes, why the questions are pictures, what they measure, and what happens if something goes wrong mid-test.",
    links: [
      ["is-the-trial-free", "Is the trial really free?"],
      ["why-image-based-questions", "Why are the questions image-based?"],
      ["which-sub-skills", "Which sub-skills are tested?"],
      ["can-i-retake", "Can I retake the test?"],
      ["test-interrupted", "What if my test is interrupted?"],
      ["tab-switching-and-idle-tracking", "Tab switching and idle tracking"],
      ["one-attempt-per-device", "One attempt per device"],
    ],
  },
  {
    h: "Your account",
    d: "Creating an account, signing in and getting back in if you've forgotten your password.",
    links: [
      ["creating-an-account", "Creating an account"],
      ["signing-in-and-password-reset", "Signing in and resetting your password"],
    ],
  },
  {
    h: "Reports and results",
    d: "Who can see your report, how to share it, and which languages it comes in.",
    links: [
      ["sharing-my-report", "Sharing my report"],
      ["report-languages", "Report languages"],
    ],
  },
  {
    h: "Credits, billing and refunds",
    d: "Currencies, charges, refunds and how credits move between pools and organizations.",
    links: [
      ["currencies", "Which currencies are supported?"],
      ["billing-questions", "Billing questions"],
      ["refunds", "Refunds"],
      ["eight-day-credit-return", "The 8-day credit return"],
      ["sending-credits-to-another-organization", "Sending credits to another organization"],
    ],
  },
  {
    h: "Organizations",
    d: "How owner and staff roles divide the work in an organization account.",
    links: [["organization-roles", "Organization roles"]],
  },
  {
    h: "Privacy, security and support",
    d: "How your data is used, how to report a security problem, and how to reach the team.",
    links: [
      ["how-my-data-is-used", "How my data is used"],
      ["reporting-a-security-issue", "Reporting a security issue"],
      ["contacting-support", "Contacting support"],
    ],
  },
];

export default function Page() {
  return (
    <>
      <PageHero eyebrow="Frequently asked questions" title="FAQ" intro={`${MAIN_FAQ.length} questions answered. Can't find yours? We reply within one business day.`} crumbs={trail("/faq", "FAQ")} topic="logic" />
      <Container className="max-w-3xl py-16">
        <FaqList faqs={MAIN_FAQ} />
        <section className="mt-16">
          <h2 className="text-2xl font-bold sm:text-3xl">Browse the help centre by topic</h2>
          <p className="mt-3 leading-7 text-ink-2">
            Each help article goes a step further than the short answers above. Pick the topic closest to your question.
          </p>
          <div className="mt-8 space-y-8">
            {HELP_TOPICS.map((topic) => (
              <div key={topic.h} className="rounded-2xl border border-line bg-surface p-6">
                <h3 className="text-lg font-semibold">{topic.h}</h3>
                <p className="mt-1 text-sm leading-6 text-ink-2">{topic.d}</p>
                <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                  {topic.links.map(([slug, label]) => (
                    <li key={slug}>
                      <Link href={`/help/${slug}`} className="text-sm font-medium text-brand-fg hover:underline">{label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
        <div className="mt-10 flex flex-wrap gap-3">
          <Button href="/help">Browse the help centre</Button>
          <Button href="/contact" variant="secondary">Contact Us</Button>
        </div>
      </Container>
    </>
  );
}
