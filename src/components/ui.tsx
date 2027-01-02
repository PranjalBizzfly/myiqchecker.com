import { toUrl } from "@/lib/urls";
import Link from "@/components/link";
import { ChevronRight, ArrowRight, Quote } from "lucide-react";
import type { ReactNode } from "react";
import { SITE } from "@/lib/site";
import { ScrollReveal } from "./fx/scroll-reveal";
import { NeuralBackdrop } from "./fx/visuals-3d";
import { TiltCard } from "./fx/tilt-card";
import { Hero3D } from "./three/hero-3d";
import { TopicVisual, type Topic } from "./illustrations/topic-visual";
import { MiniMatrix } from "./home/premium-3d";
import { AnimatedButtonText, AnimatedHeading, AnimatedText, WordReveal, effectFor } from "./type/split-text";
import { Children } from "react";

/** Wraps the string parts of a button label in the rolling hover text; icons stay as they are. */
function rollLabel(children: ReactNode) {
  return Children.map(children, (c) => (typeof c === "string" && c.trim() ? <AnimatedButtonText>{c.trim()}</AnimatedButtonText> : c));
}

export function Container({ children, className = "", motion }: { children: ReactNode; className?: string; motion?: "calm" }) {
  return (
    <div className={`mx-auto max-w-[97.5rem] px-4 sm:px-6 ${className}`} data-motion={motion}>
      {children}
    </div>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="tm-eyebrow text-xs font-semibold uppercase tracking-[0.14em] text-brand-fg">{children}</p>;
}

type BtnProps = { href: string; children: ReactNode; variant?: "primary" | "secondary" | "ghost" };
export function Button({ href, children, variant = "primary" }: BtnProps) {
  const cls = {
    primary: "bg-brand text-white hover:bg-brand-ink",
    secondary: "border border-line bg-surface text-ink hover:border-ink/30",
    ghost: "text-brand-fg hover:text-brand-ink",
  }[variant];
  const className = `tm-btn-host inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold ${cls}`;
  const external = href.startsWith("http") || href.startsWith("mailto:");
  return external ? (
    <a href={href} className={className}>
      {rollLabel(children)}
    </a>
  ) : (
    <Link href={href} className={className}>
      {rollLabel(children)}
    </Link>
  );
}

export type Crumb = { label: string; href?: string };
export function Breadcrumbs({ items }: { items: Crumb[] }) {
  const all: Crumb[] = [{ label: "Home", href: "/" }, ...items];
  const ld = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    // A group without a page of its own has no address to list
    itemListElement: all.filter((c, i) => c.href || i === all.length - 1).map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.label,
      ...(c.href ? { item: `${SITE.url}${toUrl(c.href)}` } : {}),
    })),
  };
  return (
    <nav aria-label="Breadcrumb" className="text-sm text-muted">
      <ol className="flex flex-wrap items-center gap-1">
        {all.map((c, i) => (
          <li key={i} className="flex items-center gap-1">
            {i > 0 && <ChevronRight className="size-3.5" aria-hidden />}
            {c.href && i < all.length - 1 ? (
              <Link href={c.href} className="hover:text-ink">
                {c.label}
              </Link>
            ) : (
              <span aria-current={i === all.length - 1 ? "page" : undefined} className={i === all.length - 1 ? "text-ink-2" : undefined}>
                {c.label}
              </span>
            )}
          </li>
        ))}
      </ol>
      <JsonLd data={ld} />
    </nav>
  );
}

export function JsonLd({ data }: { data: object }) {
  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />
  );
}

export function PageHero({
  eyebrow,
  title,
  intro,
  crumbs,
  children,
  visual,
  topic,
  calm,
}: {
  /** Page subject: renders a 3D mockup for that topic beside the text */
  topic?: Topic;
  calm?: boolean;
  eyebrow?: string;
  title: string;
  intro?: string;
  crumbs?: Crumb[];
  children?: ReactNode;
  /** Optional page-specific visual shown beside the text on large screens */
  visual?: ReactNode;
}) {
  if (topic) visual = <Hero3D topic={topic} seed={title} fallback={<TopicVisual topic={topic} calm={calm} />} />;
  return (
    <section className="hero-band relative isolate overflow-hidden border-b border-line">
      <NeuralBackdrop seed={title} className="-z-10 opacity-70 [mask-image:linear-gradient(to_right,transparent_5%,rgba(0,0,0,.25)_35%,black_70%)]" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-24 bg-gradient-to-b from-transparent to-black/5 dark:to-black/20" aria-hidden />
      <Container className={`py-14 sm:py-20 ${visual ? "grid items-center gap-10 lg:grid-cols-[1.4fr_1fr]" : ""}`}>
        <div>
          {crumbs && <Breadcrumbs items={crumbs} />}
          <div className="mt-6 max-w-3xl">
            {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
            {/* Page-title entrance varies by page (stable per title); calm pages (legal, help, contact) use a gentle word blur */}
            <AnimatedHeading
              as="h1"
              text={title}
              trigger="load"
              effect={calm ? "blur" : effectFor(title, ["depth", "mask", "wave", "blur"])}
              delay={120}
              stagger={calm ? 45 : undefined}
              tilt={!calm}
              className="tm-depth-ink mt-3 text-3xl font-bold leading-tight tracking-tight sm:text-5xl"
            />
            {intro && (
              <AnimatedText trigger="load" effect="blur" delay={calm ? 300 : 520} className="mt-5 text-lg leading-8 text-ink-2">
                {intro}
              </AnimatedText>
            )}
            {children && (
              <div className="tm-cta mt-8 flex flex-wrap gap-3" style={{ ["--tm-d" as string]: "700ms" }}>
                {children}
              </div>
            )}
          </div>
        </div>
        {visual && <div className="hidden lg:block">{visual}</div>}
      </Container>
    </section>
  );
}

export function FaqList({ faqs, withSchema = true }: { faqs: { q: string; a: string }[]; withSchema?: boolean }) {
  return (
    <div className="divide-y divide-line rounded-2xl border border-line bg-surface">
      {faqs.map((f) => (
        // A shared `name` makes the list an exclusive accordion: opening one question closes the other.
        <details key={f.q} name="faq" className="faq-item group p-5">
          <summary className="flex cursor-pointer items-start justify-between gap-4 font-semibold">
            <span>{f.q}</span>
            <span className="faq-icon mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full border border-line text-brand-fg" aria-hidden>
              +
            </span>
          </summary>
          <p className="mt-3 leading-7 text-ink-2">{f.a}</p>
        </details>
      ))}
      {withSchema && (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          }}
        />
      )}
    </div>
  );
}

const CTA_COPY = {
  individual: {
    title: "Ready to see where you stand?",
    text: "Take the free 20-question trial. No card needed. Unlock the full 10-page report whenever you're ready.",
    primary: { label: "Take free test", href: SITE.app.start },
    secondary: { label: "See sample report", href: "/sample-report" },
  },
  organization: {
    title: "Assess candidates with one consistent, language-neutral test",
    text: "Pool credits, invite in bulk and get branded reports. Talk to our team about volume pricing.",
    primary: { label: "Talk to sales", href: "/contact?topic=org" },
    secondary: { label: "See org features", href: "/for-organizations" },
  },
  learn: {
    title: "Curious how a picture-based test feels?",
    text: "Try the interactive sample questions, then read how MyIQChecker scores every attempt.",
    primary: { label: "Try sample questions", href: "/free-sample-test" },
    secondary: { label: "Read the science", href: "/science" },
  },
} as const;

export function CtaBand({ kind = "individual" }: { kind?: keyof typeof CTA_COPY }) {
  const c = CTA_COPY[kind];
  return (
    <section className="py-16">
      <Container>
        <ScrollReveal className="midnight on-panel relative isolate overflow-hidden rounded-3xl border border-white/10 px-6 py-12 text-white sm:px-12">
          <NeuralBackdrop seed={`cta-${kind}`} className="-z-10 opacity-70" />
          <div className="pointer-events-none absolute right-10 top-1/2 hidden -translate-y-1/2 lg:block"><MiniMatrix /></div>
          <div className="relative max-w-2xl">
            <WordReveal as="h2" text={c.title} effect="flip" stagger={60} className="text-2xl font-bold sm:text-3xl" />
            <AnimatedText effect="blur" delay={250} className="mt-3 text-white/75">{c.text}</AnimatedText>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href={toUrl(c.primary.href)} className="tm-btn-host inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-panel hover:bg-white/90">
                <AnimatedButtonText>{c.primary.label}</AnimatedButtonText> <ArrowRight className="size-4" />
              </a>
              <Link href={c.secondary.href} className="tm-btn-host inline-flex items-center rounded-full border border-white/25 px-5 py-3 text-sm font-semibold hover:bg-white/10">
                <AnimatedButtonText>{c.secondary.label}</AnimatedButtonText>
              </Link>
            </div>
          </div>
        </ScrollReveal>
      </Container>
    </section>
  );
}

export function Testimonial({ quote, name, role }: { quote: string; name: string; role: string }) {
  return (
    <figure className="rounded-2xl border border-line bg-surface p-6">
      <Quote className="size-6 text-brand-fg" aria-hidden />
      <blockquote className="mt-3 leading-7 text-ink-2">{quote}</blockquote>
      <figcaption className="mt-4 text-sm">
        <span className="font-semibold">{name}</span> <span className="text-muted">· {role}</span>
      </figcaption>
    </figure>
  );
}

export function LinkCard({ href, title, text, meta }: { href: string; title: string; text: string; meta?: string }) {
  return (
    <TiltCard className="h-full rounded-2xl" max={6}>
    <Link
      href={href}
      className="group flex h-full flex-col rounded-2xl border border-line bg-surface p-5 transition hover:border-brand/40"
    >
      {meta && <span className="text-xs font-semibold uppercase tracking-wider text-muted">{meta}</span>}
      <span className="tm-card-title mt-1 font-semibold text-ink group-hover:text-brand-fg">{title}</span>
      <span className="mt-2 line-clamp-3 text-sm leading-6 text-ink-2">{text}</span>
      <span className="mt-auto pt-4 text-sm font-semibold text-brand-fg">
        Read more <span aria-hidden>→</span>
      </span>
    </Link>
    </TiltCard>
  );
}
