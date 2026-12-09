import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  MessageCircleQuestion,
  Clock,
  Coins,
  FileText,
  Globe2,
  Image as ImageIcon,
  KeyRound,
  Layers,
  LineChart,
  Mail,
  RefreshCw,
  ScrollText,
  ShieldCheck,
  Sigma,
  User,
  Webhook,
} from "lucide-react";
import { Button, Container, CtaBand, Eyebrow, FaqList, JsonLd } from "@/components/ui";
import { SampleQuestions } from "@/components/sample-questions";
import { MatrixHeroVisual } from "@/components/three/matrix-hero-visual";
import { ScrollReveal } from "@/components/fx/scroll-reveal";
import { TiltCard } from "@/components/fx/tilt-card";
import { FloatingPuzzleCards, NeuralBackdrop } from "@/components/fx/visuals-3d";
import { Skill3D } from "@/components/home/skill-3d";
import { ReportShowcase } from "@/components/home/report-showcase";
import { OrgFlow } from "@/components/home/org-flow";
import { ProcessFlow } from "@/components/home/process-flow";
import { EncryptionVisual, FormulaVisual, RegionsVisual } from "@/components/home/trust-visuals";
import { TestimonialCarousel } from "@/components/home/testimonial-carousel";
import { CoinStack, FormatFan, GlanceTiles, IconPrism, JourneyScene, LanguageCube, LearnShelf, QuestionCube } from "@/components/home/premium-3d";
import { MAIN_FAQ, TESTIMONIALS } from "@/content/shared";
import { SITE } from "@/lib/site";
import { IntroGate } from "@/components/intro/intro-gate";
import { AnimatedHeading, AnimatedText, CharacterReveal } from "@/components/type/split-text";
import { AnimatedCounter } from "@/components/type/animated-counter";

export const metadata: Metadata = {
  title: { absolute: "MyIQChecker — Image-based IQ test for individuals and organizations" },
  description:
    "Take a free 20-question, picture-based IQ test. Standardized scoring, a 10-page report and pay-per-test pricing, plus credit pools and bulk invites for teams.",
  alternates: { canonical: "/" },
};

const SKILLS = [
  { key: "pattern", name: "Pattern recognition", text: "Spotting the regularity that links a set of figures, then predicting what fits.", href: "/cognitive-skills/pattern-recognition" },
  { key: "abstract", name: "Abstract reasoning", text: "Working with rules and relationships that aren't tied to words or numbers.", href: "/cognitive-skills/abstract-reasoning" },
  { key: "symmetry", name: "Symmetry", text: "Seeing how a shape mirrors, rotates or balances across an axis.", href: "/cognitive-skills/symmetry-perception" },
  { key: "sequence", name: "Visual sequencing", text: "Following how a figure changes step by step and continuing the series.", href: "/cognitive-skills/visual-sequencing" },
] as const;

const FEATURES = [
  { icon: ImageIcon, title: "Image-based items", text: "Picture questions that don't depend on language, so everyone takes the same test." },
  { icon: Layers, title: "Four sub-skills", text: "Each one banded 0–4 in your full report." },
  { icon: FileText, title: "10-page PDF report", text: "Composite IQ, bell-curve placement, sub-skill breakdown, geographic benchmark and narrative." },
  { icon: Coins, title: "Pay per test", text: "No subscriptions. A single test, a 3-pack, or an organization pool. Lifetime access to reports." },
  { icon: Globe2, title: "Multi-currency billing", text: "Currency auto-detected: INR, USD, GBP, EUR, AED, SGD and more." },
  { icon: RefreshCw, title: "Compare attempts", text: "Retake any time with fresh randomized items and compare results side by side." },
];

const STEPS = [
  { t: "Sign up free", d: "Email and phone. No card. Currency set from your country." },
  { t: "Take the 20-question trial", d: "20 image-based items across 4 sub-skills, 20 minutes." },
  { t: "See your locked preview", d: "Composite IQ and bell-curve placement right away." },
  { t: "Unlock the 10-page PDF", d: "Narrative, sub-skill bands, percentile, benchmark. Yours to keep." },
  { t: "Retake and compare", d: "Fresh randomized questions, side-by-side comparison." },
];

const ORG = [
  { icon: KeyRound, title: "Owner & staff roles", text: "Owners control billing and members. Staff manage candidates, cohorts and reports, never billing." },
  { icon: User, title: "External cohort viewers", text: "Score and report only. No personal data, no PDF download, access revoked automatically." },
  { icon: Mail, title: "Bulk invites", text: "Upload a CSV and send magic-link emails. Candidates don't need to sign up." },
  { icon: Clock, title: "8-day reservation return", text: "If a candidate doesn't test within 8 days, the credit returns to your pool." },
  { icon: ScrollText, title: "Audit log & activity feed", text: "Every invite, transfer and access change is logged with who and when." },
  { icon: Webhook, title: "REST API & webhooks", text: "Webhooks fire on test completion, refund and transfer, so results reach your own tools." },
];

export default function Home() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Organization",
          name: SITE.name,
          url: SITE.url,
          email: SITE.email.hello,
          sameAs: [SITE.social.twitter, SITE.social.linkedin],
        }}
      />

      {/* First-visit cinematic intro (once per session; overlay only) */}
      <IntroGate />

      {/* ───────── Hero: 3D matrix-reasoning puzzle ───────── */}
      <section className="midnight on-panel relative isolate overflow-hidden">
        <NeuralBackdrop seed="home-hero" className="-z-10 opacity-50 [mask-image:linear-gradient(to_right,transparent_10%,black_60%)]" />
        <Container className="grid min-h-[calc(100svh-6.5rem)] items-center gap-6 py-12 lg:grid-cols-[1.05fr_1fr] lg:py-0">
          <div className="relative z-10 max-w-xl">
            <Eyebrow>Explore the science of your intelligence</Eyebrow>
            {/* Cinematic headline: letters tip forward out of depth, then the accent words arrive in moving gradient ink.
                Paused under the intro overlay (typography.css) so it plays exactly as the intro hands over. */}
            <CharacterReveal
              as="h1"
              text="Know your real IQ,"
              accent="scored honestly."
              effect="depth"
              trigger="load"
              delay={150}
              stagger={34}
              tilt
              className="tm-depth-ink mt-5 text-4xl font-bold leading-[1.04] tracking-tight sm:text-6xl"
            />
            <AnimatedText trigger="load" effect="blur" delay={950} className="mt-6 text-lg leading-8 text-ink-2">
              Image-based and language-independent, scored against a reference population. The 20-question trial is free, and
              you can unlock the full multi-section report whenever you&apos;re ready.
            </AnimatedText>
            <div className="tm-cta mt-9 flex flex-wrap gap-3" style={{ ["--tm-d" as string]: "1150ms" }}>
              <Button href={SITE.app.start}>
                Start your free test <ArrowRight className="size-4" />
              </Button>
              <Button href="/free-sample-test" variant="secondary">
                Try sample questions
              </Button>
            </div>
            <ul className="tm-cta mt-9 flex flex-wrap gap-x-6 gap-y-2 font-mono text-[13px] text-ink-2" style={{ ["--tm-d" as string]: "1350ms" }}>
              <li>20 questions · 20 minutes</li>
              <li>No card needed</li>
              <li>Lifetime access to reports</li>
            </ul>
            <div className="tm-cta mt-8 flex items-center gap-4 rounded-2xl border border-brand/30 bg-brand/10 p-4" style={{ ["--tm-d" as string]: "1550ms" }}>
              <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-brand/15 ring-1 ring-inset ring-brand/30" aria-hidden>
                <MessageCircleQuestion className="size-5 text-brand-fg" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="font-semibold">Have a question? Ask me anything.</p>
                <p className="text-sm text-ink-2">
                  <Link href="/ama#ask" className="font-semibold text-brand-fg underline-offset-4 hover:underline">Ask anonymously</Link>
                  {" · "}
                  <Link href="/ama#answers" className="font-semibold text-brand-fg underline-offset-4 hover:underline">Read the answers</Link>
                </p>
              </div>
            </div>
          </div>
          <div className="relative h-[360px] sm:h-[460px] lg:h-[620px]">
            <MatrixHeroVisual />
            <p className="absolute bottom-2 right-2 text-[11px] text-muted">A matrix-reasoning item: shape by row, size by column. Scroll to solve.</p>
          </div>
        </Container>
      </section>

      {/* ───────── NEW · The test at a glance: 3D flip tiles ───────── */}
      <section className="relative py-14 sm:py-20">
        <Container>
          <ScrollReveal className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <Eyebrow>At a glance</Eyebrow>
              <AnimatedHeading text="The test, in six numbers" effect="mask" className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl" />
            </div>
            <p className="max-w-sm text-sm leading-6 text-muted">Hover or focus a tile to turn it over.</p>
          </ScrollReveal>
          <ScrollReveal className="mt-10">
            <GlanceTiles />
          </ScrollReveal>
        </Container>
      </section>

      {/* ───────── Two journeys ───────── */}
      <section className="py-14 sm:py-20">
        <Container>
          <ScrollReveal className="mb-10 max-w-2xl">
            <Eyebrow>Two ways to start</Eyebrow>
            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">Built for one person, or a whole team</h2>
            <p className="mt-4 leading-7 text-ink-2">The same picture-based test and 10-page report, with the tools each journey needs.</p>
          </ScrollReveal>
          <div className="grid gap-6 md:grid-cols-2">
          {[
            {
              icon: User, tag: "Personal", title: "For individuals",
              text: "Take the free trial, unlock your 10-page report, and come back for a fresh data point whenever you like.",
              points: ["Free 20-question trial, no card needed", "Pay per test: no subscription", "Fresh questions on every retake"],
              href: "/for-individuals", cta: "Explore personal testing",
            },
            {
              icon: Building2, tag: "Teams", title: "For organizations",
              text: "Pool credits, invite candidates in bulk and get branded reports with consistent, language-neutral scores.",
              points: ["Shared credit pools that never expire", "CSV bulk invites and magic links", "Branded reports and an audit log"],
              href: "/for-organizations", cta: "Explore team assessment",
            },
          ].map((j, i) => (
            <ScrollReveal key={j.href} delay={i * 120}>
              <TiltCard className="h-full rounded-3xl">
                <Link href={j.href} className="group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-surface transition hover:border-brand/40">
                  <div className="border-b border-line bg-[radial-gradient(circle_at_50%_60%,var(--brand-soft),transparent_70%)]">
                    <JourneyScene kind={i === 0 ? "individual" : "organization"} />
                  </div>
                  <div className="flex flex-1 flex-col p-8">
                    <span className="inline-flex w-fit items-center gap-2 rounded-full border border-brand/25 bg-brand/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-brand-fg">
                      <j.icon className="size-3.5" aria-hidden /> {j.tag}
                    </span>
                    <h3 className="mt-4 text-2xl font-bold sm:text-3xl">{j.title}</h3>
                    <p className="mt-3 leading-7 text-ink-2">{j.text}</p>
                    <ul className="mt-6 grid gap-3 border-t border-line pt-6">
                      {j.points.map((pt) => (
                        <li key={pt} className="flex items-start gap-3 text-sm text-ink">
                          <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-brand-fg" aria-hidden />
                          {pt}
                        </li>
                      ))}
                    </ul>
                    <span className="mt-auto inline-flex w-fit items-center gap-2 pt-8 font-semibold text-brand-fg">
                      {j.cta}
                      <span className="flex size-8 items-center justify-center rounded-full bg-brand/10 ring-1 ring-inset ring-brand/25 transition group-hover:translate-x-1 group-hover:bg-brand group-hover:text-white">
                        <ArrowRight className="size-4" aria-hidden />
                      </span>
                    </span>
                  </div>
                </Link>
              </TiltCard>
            </ScrollReveal>
          ))}
          </div>
        </Container>
      </section>

      {/* ───────── Intelligence visualization: the four sub-skills ───────── */}
      <section className="border-y border-line bg-surface-2/50 py-14 sm:py-20">
        <Container>
          <ScrollReveal className="max-w-2xl">
            <Eyebrow>What the test measures</Eyebrow>
            <AnimatedHeading text="Four reasoning skills, one composite score" effect="depth" className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl" />
            <p className="mt-4 leading-7 text-ink-2">
              Every attempt samples picture-based items across four sub-skills. Your full report bands each one from 0 to 4.
            </p>
          </ScrollReveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SKILLS.map((s, i) => (
              <ScrollReveal key={s.key} delay={i * 90}>
                <TiltCard className="h-full rounded-3xl">
                  <Link href={s.href} className="skill-card group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-surface p-6 transition hover:border-brand/40">
                    <div className="-mx-6 -mt-6 mb-2 border-b border-line bg-[radial-gradient(circle_at_50%_40%,var(--brand-soft),transparent_70%)]">
                      <Skill3D skill={s.key} />
                    </div>
                    <span className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">Sub-skill 0{SKILLS.indexOf(s) + 1}</span>
                    <h3 className="mt-1 text-lg font-semibold">{s.name}</h3>
                    <p className="mt-2 text-sm leading-6 text-ink-2">{s.text}</p>
                    <span className="mt-auto pt-5 text-sm font-semibold text-brand-fg">Learn more →</span>
                  </Link>
                </TiltCard>
              </ScrollReveal>
            ))}
          </div>
        </Container>
      </section>

      {/* ───────── NEW · Language-independent: rotating language cube ───────── */}
      <section className="midnight on-panel relative isolate overflow-hidden py-16 sm:py-24">
        <NeuralBackdrop seed="home-lang" className="-z-10 opacity-30" />
        <Container className="grid items-center gap-12 lg:grid-cols-2">
          <ScrollReveal>
            <Eyebrow>Language-independent by design</Eyebrow>
            <AnimatedHeading text="Whatever language you think in, it's the same test" effect="blur" className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl" />
            <p className="mt-5 leading-7 text-ink-2">
              Every item is a picture: shapes, patterns and sequences, with no reading passages or vocabulary. That lets people from
              different regions take the same test, and lets organizations compare normalized scores across locations.
            </p>
            <ul className="mt-6 grid gap-3 text-sm text-ink-2 sm:grid-cols-2">
              <li className="glass rounded-2xl p-4">Items are reviewed for fairness across regions and languages. Items that behave differently are retired.</li>
              <li className="glass rounded-2xl p-4">Reports are currently in English, with more languages planned.</li>
            </ul>
            <div className="mt-7"><Button href="/platform/picture-based-questions" variant="secondary">Why picture-based questions</Button></div>
          </ScrollReveal>
          <ScrollReveal delay={120}>
            <LanguageCube />
          </ScrollReveal>
        </Container>
      </section>

      {/* ───────── Cognitive assessment: interactive demo ───────── */}
      <section className="midnight on-panel relative isolate overflow-hidden py-16 sm:py-24">
        <NeuralBackdrop seed="home-demo" className="-z-10 opacity-50" />
        <div className="practice-floaters -z-10" aria-hidden>
          {[
            [46, 8, 0], [90, 12, -3], [72, 86, -6], [52, 92, -9], [96, 48, -4], [58, 4, -11],
          ].map(([l, t, d], k) => (
            <span key={k} style={{ left: `${l}%`, top: `${t}%`, animationDelay: `${d}s` }} />
          ))}
        </div>
        <Container className="grid items-center gap-14 lg:grid-cols-[1fr_1.15fr]">
          <ScrollReveal>
            <Eyebrow>Try it now</Eyebrow>
            <AnimatedHeading text="See how a picture-based question works" effect="flip" className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl" />
            <p className="mt-4 leading-7 text-ink-2">
              Answer three practice items and see the reasoning after each one. They show the format and aren&apos;t scored. The
              real trial uses 20 calibrated items across four sub-skills.
            </p>
            <div className="mt-6 hidden lg:block">
              <FloatingPuzzleCards />
            </div>
            <div className="mt-6">
              <Button href={SITE.app.start}>Take the real free test</Button>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={120}>
            <div className="rounded-3xl shadow-2xl shadow-black/40 [&>div]:backdrop-blur-xl">
              <SampleQuestions />
            </div>
          </ScrollReveal>
        </Container>
      </section>

      {/* ───────── Platform features ───────── */}
      <section className="py-16 sm:py-24">
        <Container>
          <ScrollReveal className="max-w-2xl">
            <Eyebrow>The platform</Eyebrow>
            <AnimatedHeading text="Everything you need in one IQ platform" effect="wave" className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl" />
          </ScrollReveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((f, i) => (
              <ScrollReveal key={f.title} delay={(i % 3) * 90}>
                <TiltCard className="h-full rounded-2xl" max={5}>
                  <div className="feature-card h-full rounded-2xl border border-line bg-surface p-6">
                    <IconPrism icon={f.icon} back={String(i + 1).padStart(2, "0")} />
                    <h3 className="mt-4 text-lg font-semibold">{f.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-ink-2">{f.text}</p>
                  </div>
                </TiltCard>
              </ScrollReveal>
            ))}
          </div>
          <div className="mt-8">
            <Button href="/platform" variant="ghost">
              Explore every platform feature <ArrowRight className="size-4" />
            </Button>
          </div>
        </Container>
      </section>

      {/* ───────── How it works: 3D journey ───────── */}
      <section className="border-y border-line bg-surface-2/50 py-16 sm:py-24">
        <Container>
          <ScrollReveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <Eyebrow>How it works</Eyebrow>
              <AnimatedHeading text="From signup to your IQ in five steps" effect="rise" className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl" />
            </div>
            <Button href="/how-it-works" variant="secondary">See the full process</Button>
          </ScrollReveal>
          <ScrollReveal className="mt-14">
            <ProcessFlow steps={STEPS} />
          </ScrollReveal>
        </Container>
      </section>

      {/* ───────── Results & reports ───────── */}
      <section className="py-16 sm:py-24">
        <Container className="grid items-center gap-14 lg:grid-cols-2">
          <ScrollReveal>
            <Eyebrow>Results & reports</Eyebrow>
            <AnimatedHeading text="A report you'll actually read" effect="mask" className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl" />
            <ul className="mt-7 space-y-4 text-ink-2">
              <li className="flex gap-3"><LineChart className="size-5 shrink-0 text-brand-fg" aria-hidden /> Composite IQ and percentile on a mean-100, SD-15 scale</li>
              <li className="flex gap-3"><Layers className="size-5 shrink-0 text-brand-fg" aria-hidden /> Sub-skill breakdowns with interpretation bands</li>
              <li className="flex gap-3"><RefreshCw className="size-5 shrink-0 text-brand-fg" aria-hidden /> Compare attempts over time</li>
              <li className="flex gap-3"><FileText className="size-5 shrink-0 text-brand-fg" aria-hidden /> 10-page PDF, fully branded for organizations</li>
            </ul>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button href="/sample-report">View full sample</Button>
              <Button href="/results" variant="secondary">How to read a report</Button>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={120}>
            <TiltCard className="rounded-3xl" max={4}>
              <ReportShowcase />
            </TiltCard>
          </ScrollReveal>
        </Container>
      </section>

      {/* ───────── NEW · Compare formats: 3D card fan ───────── */}
      <section className="border-y border-line bg-surface-2/50 py-16 sm:py-24">
        <Container>
          <ScrollReveal className="mx-auto max-w-2xl text-center">
            <Eyebrow>How it compares</Eyebrow>
            <AnimatedHeading text="Between a clinic test and a quick quiz" effect="depth" className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl" />
            <p className="mt-4 leading-7 text-ink-2">Different formats serve different purposes. No online test replaces a professionally administered assessment.</p>
          </ScrollReveal>
          <ScrollReveal className="mt-14">
            <FormatFan />
          </ScrollReveal>
          <div className="mt-10 text-center"><Button href="/compare/myiqchecker-vs-other-iq-tests" variant="ghost">Read the full comparison →</Button></div>
        </Container>
      </section>

      {/* ───────── Organizations ───────── */}
      <section className="midnight on-panel relative isolate overflow-hidden py-16 sm:py-24">
        <NeuralBackdrop seed="home-org" className="-z-10 opacity-25" />
        <Container>
          <ScrollReveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <Eyebrow>For teams</Eyebrow>
              <AnimatedHeading text="Built for HR, recruiters and educators" effect="blur" className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl" />
            </div>
            <div className="flex gap-3">
              <Button href="/for-organizations" variant="secondary">See org features</Button>
              <Button href="/contact?topic=org">Talk to sales</Button>
            </div>
          </ScrollReveal>
          <ScrollReveal className="mt-12">
            <OrgFlow />
          </ScrollReveal>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {ORG.map((f, i) => (
              <ScrollReveal key={f.title} delay={(i % 3) * 90}>
                <TiltCard className="h-full rounded-2xl" max={6}><div className="feature-card glass flex h-full gap-4 rounded-2xl p-6">
                  <IconPrism icon={f.icon} back={String(i + 1).padStart(2, "0")} />
                  <div>
                    <h3 className="font-semibold">{f.title}</h3>
                    <p className="mt-1.5 text-sm leading-6 text-ink-2">{f.text}</p>
                  </div>
                </div></TiltCard>
              </ScrollReveal>
            ))}
          </div>
        </Container>
      </section>

      {/* ───────── NEW · Pricing: 3D coin stacks ───────── */}
      <section className="py-16 sm:py-24">
        <Container>
          <ScrollReveal className="max-w-2xl">
            <Eyebrow>Pricing</Eyebrow>
            <AnimatedHeading text="Pay for tests, not subscriptions" effect="flip" className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl" />
            <p className="mt-4 leading-7 text-ink-2">Prices are shown in your local currency at checkout. The pricing page always has the current prices.</p>
          </ScrollReveal>
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {[
              { coins: 0, top: "Free", t: "Trial", p: "$0", d: "20 questions, 20 minutes, locked score preview.", href: SITE.app.start, cta: "Start free" },
              { coins: 1, top: "×1", t: "Single test", p: "$3.99", d: "Full 10-page report with lifetime access.", href: "/pricing", cta: "See details" },
              { coins: 3, top: "×3", t: "3-pack", p: "$9.99", d: "Save 17%. Transfer one test to a friend.", href: "/pricing", cta: "See details" },
              { coins: 6, top: "Pool", t: "Organizations", p: "Custom", d: "Bulk credit pools that never expire. Quotes from sales.", href: "/contact?topic=org", cta: "Talk to sales" },
            ].map((c, i) => (
              <ScrollReveal key={c.t} delay={i * 90}>
                <TiltCard className="h-full rounded-3xl" max={6}>
                  <div className={`flex h-full flex-col rounded-3xl border p-6 ${i === 2 ? "border-brand/60 bg-[linear-gradient(170deg,var(--surface),var(--brand-soft))]" : "border-line bg-surface"}`}>
                    <CoinStack coins={c.coins} label={c.top} />
                    <p className="mt-4 text-sm font-semibold text-muted">{c.t}</p>
                    <p className="font-display text-3xl font-bold">
                      {c.p.startsWith("$") ? <AnimatedCounter value={Number(c.p.slice(1))} decimals={c.p.includes(".") ? 2 : 0} prefix="$" /> : c.p}
                    </p>
                    <p className="mt-2 flex-1 text-sm leading-6 text-ink-2">{c.d}</p>
                    <a href={c.href} className="mt-5 text-sm font-semibold text-brand-fg hover:underline">{c.cta} →</a>
                  </div>
                </TiltCard>
              </ScrollReveal>
            ))}
          </div>
          <p className="mt-4 text-xs text-muted">USD prices as published on myiqchecker.com. Organization pricing is quoted by the sales team.</p>
        </Container>
      </section>

      {/* ───────── Trust ───────── */}
      <section className="py-16 sm:py-24">
        <Container className="grid gap-6 lg:grid-cols-2">
          <ScrollReveal>
            <TiltCard className="h-full rounded-3xl" max={4}><div className="h-full rounded-3xl border border-line bg-[linear-gradient(165deg,var(--surface),var(--brand-soft))] p-8">
              <div className="flex items-center gap-3"><Sigma className="size-6 text-brand-fg" aria-hidden /><span className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">Published method</span></div>
              <h2 className="mt-4 text-2xl font-bold">Transparent scoring</h2>
              <div className="mt-5"><FormulaVisual /></div>
              <p className="mt-3 leading-7 text-ink-2">
                Scores are normalized to a mean of 100 and an SD of 15 with a bounded time bonus, and the formula is published. Items
                are reviewed for fairness across regions and languages. Reports are informational, not a clinical assessment.
              </p>
              <Link href="/science" className="mt-5 inline-flex items-center gap-1 font-semibold text-brand-fg">
                Read the science <ArrowRight className="size-4" />
              </Link>
            </div></TiltCard>
          </ScrollReveal>
          <ScrollReveal delay={120}>
            <TiltCard className="h-full rounded-3xl" max={4}><div className="h-full rounded-3xl border border-line bg-[linear-gradient(165deg,var(--surface),var(--brand-soft))] p-8">
              <div className="flex items-center gap-3"><ShieldCheck className="size-6 text-brand-fg" aria-hidden /><span className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">Stated practices</span></div>
              <h2 className="mt-4 text-2xl font-bold">Privacy-first by design</h2>
              <EncryptionVisual />
              <p className="mt-3 leading-7 text-ink-2">
                Data is encrypted with AES-256 at rest and TLS 1.3 in transit, and stored in the EU (Frankfurt) or India (Mumbai)
                depending on where your account was created. Individual results are never sold.
              </p>
              <div className="mt-4"><RegionsVisual /></div>
              <Link href="/platform/privacy-and-security" className="mt-5 inline-flex items-center gap-1 font-semibold text-brand-fg">
                How data is handled <ArrowRight className="size-4" />
              </Link>
            </div></TiltCard>
          </ScrollReveal>
        </Container>
      </section>

      {/* ───────── Testimonials ───────── */}
      <section className="border-t border-line py-16 sm:py-24">
        <Container>
          <ScrollReveal>
            <Eyebrow>What people say</Eyebrow>
            <AnimatedHeading text="From test takers and hiring teams" effect="wave" className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl" />
          </ScrollReveal>
        </Container>
        <ScrollReveal className="mt-10">
          <TestimonialCarousel items={TESTIMONIALS} />
        </ScrollReveal>
      </section>

      {/* ───────── NEW · Learn: 3D article shelf ───────── */}
      <section className="midnight on-panel relative isolate overflow-hidden py-16 sm:py-24">
        <NeuralBackdrop seed="home-learn" className="-z-10 opacity-30" />
        <Container>
          <ScrollReveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <Eyebrow>Learn about IQ</Eyebrow>
              <AnimatedHeading text="Understand the science before you test" effect="rise" className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl" />
            </div>
            <Button href="/learn" variant="secondary">All 60 explainers</Button>
          </ScrollReveal>
          <ScrollReveal className="mt-12">
            <LearnShelf
              items={[
                { href: "/learn/what-is-iq", title: "What is IQ?", kicker: "Basics" },
                { href: "/learn/percentiles-explained", title: "Percentiles and IQ scores", kicker: "Statistics" },
                { href: "/learn/ravens-progressive-matrices", title: "Raven's Progressive Matrices", kicker: "History" },
                { href: "/learn/flynn-effect", title: "The Flynn effect", kicker: "Research" },
                { href: "/learn/common-iq-myths", title: "Common IQ myths", kicker: "Myths" },
                { href: "/guides/how-to-prepare-for-an-online-iq-test", title: "How to prepare for an online IQ test", kicker: "Guide" },
              ]}
            />
          </ScrollReveal>
        </Container>
      </section>

      {/* ───────── FAQ ───────── */}
      <section className="border-t border-line bg-surface-2/50 py-16 sm:py-24">
        <Container className="grid gap-10 lg:grid-cols-[1fr_1.5fr]">
          <ScrollReveal>
            <Eyebrow>FAQ</Eyebrow>
            <AnimatedHeading text="Common questions" effect="mask" className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl" />
            <p className="mt-4 text-ink-2">Can&apos;t find your answer? We reply within one business day.</p>
            <div className="mt-6 flex gap-3">
              <Button href="/faq" variant="secondary">See all questions</Button>
              <Button href="/contact" variant="ghost">Contact us</Button>
            </div>
            <QuestionCube />
          </ScrollReveal>
          <ScrollReveal delay={120}>
            <FaqList faqs={MAIN_FAQ.slice(0, 5)} withSchema={false} />
          </ScrollReveal>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
