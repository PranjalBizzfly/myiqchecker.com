import { trail } from "@/lib/crumbs";
import { toUrl } from "@/lib/urls";
import type { Metadata } from "next";
import { Clock, FileText, Globe2, Lock, Mail, Repeat, Scale, ScrollText, Users, Wallet, Webhook } from "lucide-react";
import { Button, Container, CtaBand, LinkCard, PageHero, Testimonial } from "@/components/ui";
import { sectionEntries } from "@/content";
import { OrgFlow } from "@/components/home/org-flow";
import { TESTIMONIALS } from "@/content/shared";
import { IconPrism } from "@/components/home/premium-3d";
import { TiltCard } from "@/components/fx/tilt-card";

export const metadata: Metadata = {
  title: "IQ assessment for organizations, HR and recruiters",
  description:
    "Pool assessment credits, invite candidates in bulk by CSV or magic link, and get branded 10-page reports with language-neutral, normalized scores.",
  alternates: { canonical: toUrl("/for-organizations") },
};

const CORE = [
  { icon: Wallet, t: "Pool credits", d: "Buy in bulk and allocate across roles, teams or campaigns. Credits never expire." },
  { icon: Clock, t: "8-day return", d: "If a candidate doesn't take the test, the credit returns to your pool automatically." },
  { icon: FileText, t: "Branded reports", d: "Your logo and colours on every 10-page PDF at no extra cost." },
  { icon: Scale, t: "Apples-to-apples", d: "Normalized IQ and percentile that compare across regions." },
  { icon: Mail, t: "Bulk invites", d: "CSV upload and magic-link email. Candidates don't need to sign up." },
  { icon: Webhook, t: "REST API + webhooks", d: "Push results to your ATS, LMS or BI tool (Pro tier)." },
];
const TEAM = [
  { icon: Users, t: "Owner + staff roles", d: "Owners handle billing, settings and members. Staff invite candidates and view reports, never billing." },
  { icon: Repeat, t: "Org-to-org credit transfer", d: "Send credits to a partner organization's owner by email. Free, refundable for 7 days, returned if declined." },
  { icon: ScrollText, t: "Audit log", d: "Every invite, transfer and access change is logged with who and when." },
  { icon: Lock, t: "Privacy-first", d: "AES-256 at rest, TLS 1.3 in transit, GDPR-ready. Individual data is never sold." },
  { icon: Globe2, t: "Multi-currency billing", d: "Auto-detected from the owner's location: INR, USD, GBP, EUR, AED, SGD and more." },
];
const STEPS = [
  { t: "Buy a credit pool", d: "Bulk pricing in your local currency. Credits never expire." },
  { t: "Invite candidates", d: "CSV or email. Candidates get a magic link, with no sign-up." },
  { t: "Get branded reports", d: "Score, sub-skills and bell curve, with your logo and colours." },
  { t: "Review and integrate", d: "Compare results side by side, push them to your ATS by API, and get no-show credits back automatically." },
];

export default function Page() {
  const priya = TESTIMONIALS.find((t) => t.name === "Priya R.")!;
  const pages = sectionEntries("organizations").slice(0, 6);
  return (
    <>
      <PageHero eyebrow="Cognitive assessment your hiring stack deserves" title="For Organizations" intro="Pool credits, invite candidates with one click, get language-neutral scores, and receive 10-page branded reports you can feed into your ATS." crumbs={trail("/for-organizations", "For Organizations")} topic="roles" >
        <Button href="/contact?topic=org">Talk to sales</Button>
        <Button href="/pricing" variant="secondary">See pricing</Button>
      </PageHero>
      <Container className="py-16">
        <h2 className="text-3xl font-bold">Core features</h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CORE.map((i) => (
            <TiltCard key={i.t} className="h-full rounded-2xl" max={6}><div className="feature-card h-full rounded-2xl border border-line bg-surface p-6">
              <IconPrism icon={i.icon} back={String(CORE.indexOf(i) + 1).padStart(2, "0")} />
              <h3 className="mt-3 text-lg font-semibold">{i.t}</h3>
              <p className="mt-2 text-sm leading-6 text-ink-2">{i.d}</p>
            </div></TiltCard>
          ))}
        </div>

        <section className="midnight on-panel mt-20 rounded-3xl p-2 sm:p-4">
          <OrgFlow />
        </section>
        <section className="mt-20">
          <h2 className="text-3xl font-bold">How it works</h2>
          <ol className="mt-8 grid gap-5 md:grid-cols-4">
            {STEPS.map((s, i) => (
              <li key={s.t} className="rounded-2xl bg-panel p-6 text-white">
                <span className="font-display text-3xl font-bold text-panel-accent">0{i + 1}</span>
                <h3 className="mt-3 font-semibold">{s.t}</h3>
                <p className="mt-2 text-sm leading-6 text-white/75">{s.d}</p>
              </li>
            ))}
          </ol>
          <p className="mt-4 text-sm text-muted">Scores are one input to a decision. Hiring decisions should stay with people who review the full picture.</p>
        </section>

        <section className="mt-20 grid gap-10 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <h2 className="text-3xl font-bold">Built for teams</h2>
            <ul className="mt-8 space-y-5">
              {TEAM.map((i) => (
                <li key={i.t} className="flex gap-4">
                  <IconPrism icon={i.icon} back="✓" />
                  <div>
                    <h3 className="font-semibold">{i.t}</h3>
                    <p className="mt-1 text-sm leading-6 text-ink-2">{i.d}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="space-y-6">
            <Testimonial {...priya} />
            <div className="rounded-2xl border border-brand/30 bg-brand-soft p-6">
              <h3 className="font-semibold">Need a custom quote?</h3>
              <p className="mt-2 text-sm leading-6 text-ink-2">Teams above 500 candidates get bespoke pricing, SSO and white-label support.</p>
              <div className="mt-4"><Button href="/contact?topic=org">Talk to sales</Button></div>
            </div>
          </div>
        </section>

        <section className="mt-20">
          <h2 className="text-2xl font-bold">Explore organization features</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {pages.map((g) => <LinkCard key={g.path} href={g.path} title={g.title} text={g.intro} />)}
          </div>
          <div className="mt-6 flex flex-wrap gap-4">
            <Button href="/organizations" variant="ghost">All organization pages →</Button>
            <Button href="/credits" variant="ghost">Credits & pools →</Button>
            <Button href="/api-integrations" variant="ghost">API & webhooks →</Button>
          </div>
        </section>
      </Container>
      <CtaBand kind="organization" />
    </>
  );
}
