import { toUrl } from "@/lib/urls";
import Link from "@/components/link";
import { CheckCircle2, Info } from "lucide-react";
import type { Entry } from "@/content";
import { relatedFor } from "@/content";
import { SECTIONS } from "@/content/sections";
import { SITE } from "@/lib/site";
import { Container, CtaBand, FaqList, JsonLd, LinkCard, PageHero } from "./ui";
import { ScrollReveal } from "./fx/scroll-reveal";
import { ReadingProgress } from "./fx/reading-progress";
import { HeadCube } from "./fx/head-cube";
import { MiniMatrix } from "./home/premium-3d";
import { pickTopic, type Topic } from "./illustrations/topic-visual";
import { InteractiveBellCurve } from "./home/report-viz";
import { Skill3D } from "./home/skill-3d";
import { OrgFlow } from "./home/org-flow";
import { WordReveal } from "./type/split-text";

function slugId(s: string) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

export function ContentPageView({ entry }: { entry: Entry }) {
  const section = SECTIONS[entry.section];
  const related = relatedFor(entry);
  const isEducational = entry.section === "learn" || entry.section === "cognitive-skills";
  const showToc = entry.sections.length >= 4;
  const calm = entry.section === "help" || entry.section === "legal";
  const longRead = ["learn", "guides", "cognitive-skills", "results", "platform"].includes(entry.section);
  const topic = pickTopic(entry.slug, entry.section);

  return (
    <>
      <PageHero
        eyebrow={entry.eyebrow ?? entry.hub?.label ?? section.label}
        title={entry.title}
        intro={entry.intro}
        crumbs={entry.hub && entry.hub.href !== entry.path ? [{ label: entry.hub.label, href: entry.hub.href }, { label: entry.title }] : entry.hub ? [{ label: entry.title }] : [{ label: section.label, href: `/${entry.section}` }, { label: entry.title }]}
        topic={topic} calm={calm}
      />
      {longRead && <ReadingProgress />}
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": isEducational || entry.section === "guides" ? "Article" : "WebPage",
          headline: entry.title,
          description: entry.metaDescription,
          url: `${SITE.url}${toUrl(entry.path)}`,
          publisher: { "@type": "Organization", name: SITE.name, url: SITE.url },
        }}
      />

      <Container className="grid gap-12 py-14 lg:grid-cols-[minmax(0,1fr)_300px]">
        {/* Motion intensity by category: legal, help and long reads stay calm and readable */}
        <article className="min-w-0 max-w-3xl" data-motion={calm || longRead ? "calm" : "standard"}>
          {entry.layout === "policy" && (
            <div className="mb-8 flex gap-3 rounded-2xl border border-accent/40 bg-accent-soft p-4 text-sm leading-6">
              <Info className="mt-0.5 size-5 shrink-0 text-brand-fg" aria-hidden />
              <p>
                This is a plain-language summary. The full{" "}
                <Link className="font-semibold underline" href="/privacy-policy">Privacy Policy</Link>,{" "}
                <Link className="font-semibold underline" href="/terms-of-service">Terms of Service</Link> and{" "}
                <Link className="font-semibold underline" href="/refund-policy">Refund Policy</Link> always take precedence.
              </p>
            </div>
          )}

          {entry.keyPoints && entry.keyPoints.length > 0 && (
            <ScrollReveal className="p3-keypoints mb-10 rounded-2xl border border-line bg-[linear-gradient(165deg,var(--surface),var(--brand-soft))] p-6">
              <h2 className="text-lg font-semibold">Key points</h2>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {entry.keyPoints.map((k) => (
                  <li key={k} className="flex gap-2.5 text-sm leading-6 text-ink-2">
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-ok" aria-hidden />
                    {k}
                  </li>
                ))}
              </ul>
            </ScrollReveal>
          )}

          {entry.layout === "steps" && entry.steps && (
            <ol className="p3-steps mb-12 grid gap-4">
              {entry.steps.map((s, i) => (
                <li key={s.title} className="p3-step flex gap-4 rounded-2xl border border-line bg-surface p-5" style={{ ["--i" as string]: i }}>
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-brand-soft font-display font-bold text-brand-fg">
                    {i + 1}
                  </span>
                  <div>
                    <h2 className="font-semibold">{s.title}</h2>
                    <p className="mt-1 text-sm leading-6 text-ink-2">{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          )}

          <div className="space-y-10">
            {entry.sections.map((s, si) => (
              <ScrollReveal as="section" key={s.heading} className="scroll-mt-32"><div id={slugId(s.heading)} className="scroll-mt-32">
                <h2 className="flex items-center gap-4 text-2xl font-bold">
                  {!calm && <HeadCube label={String(si + 1).padStart(2, "0")} />}
                  {calm ? (
                    <span>{s.heading}</span>
                  ) : (
                    <WordReveal text={s.heading} effect={(["mask", "blur", "rise"] as const)[si % 3]} />
                  )}
                </h2>
                {s.paragraphs.map((p, i) => (
                  <p key={i} className="mt-4 leading-8 text-ink-2">
                    {p}
                  </p>
                ))}
                {s.bullets && (
                  <ul className="mt-4 space-y-2">
                    {s.bullets.map((b) => (
                      <li key={b} className="flex gap-2.5 leading-7 text-ink-2">
                        <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-brand" aria-hidden />
                        {b}
                      </li>
                    ))}
                  </ul>
                )}
                {si === 0 && <ArticleFigure topic={topic} section={entry.section} />}
              </div></ScrollReveal>
            ))}
          </div>

          {entry.faqs && entry.faqs.length > 0 && (
            <section className="mt-14">
              <h2 className="mb-5 text-2xl font-bold">Questions people ask</h2>
              <FaqList faqs={entry.faqs} />
            </section>
          )}

          {isEducational && (
            <p className="mt-12 rounded-xl bg-surface-2 p-4 text-sm leading-6 text-muted">
              Educational content. An online IQ assessment is informational and does not replace an assessment by a
              qualified psychologist.
            </p>
          )}
        </article>

        <aside className="space-y-6 lg:sticky lg:top-32 lg:self-start">
          {showToc && (
            <nav aria-label="On this page" className="rounded-2xl border border-line bg-surface p-5">
              <h2 className="text-sm font-semibold">On this page</h2>
              <ul className="mt-3 space-y-2 text-sm">
                {entry.sections.map((s) => (
                  <li key={s.heading}>
                    <a href={`#${slugId(s.heading)}`} className="text-ink-2 hover:text-brand-fg">
                      {s.heading}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          )}
          <div className="midnight on-panel rounded-2xl border border-white/10 p-5">
            <div className="mb-4 flex justify-center"><MiniMatrix /></div>
            <h2 className="font-semibold">Try it free</h2>
            <p className="mt-2 text-sm leading-6 text-ink-2">20 picture-based questions, 20 minutes, no card needed.</p>
            <a href={SITE.app.start} className="mt-4 inline-flex rounded-full bg-brand px-4 py-2 text-sm font-semibold text-white hover:bg-brand-ink">
              Take free test
            </a>
          </div>
        </aside>
      </Container>

      {related.length > 0 && (
        <section className="border-t border-line bg-surface-2/50 py-14">
          <Container>
            <h2 className="text-2xl font-bold">Related reading</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((r) => (
                <LinkCard key={r.href} {...r} />
              ))}
            </div>
          </Container>
        </section>
      )}

      <CtaBand kind={entry.cta ?? (entry.section === "organizations" || entry.section === "api-integrations" ? "organization" : isEducational ? "learn" : "individual")} />
    </>
  );
}

/** One in-article figure, chosen by topic, after the first section (only where it explains something). */
function ArticleFigure({ topic, section }: { topic: Topic; section: Entry["section"] }) {
  if (topic === "bell") {
    return (
      <figure className="mt-8 rounded-3xl border border-line bg-surface p-5 sm:p-6">
        <InteractiveBellCurve marker={115} />
      </figure>
    );
  }
  if (topic === "pattern" || topic === "abstract" || topic === "symmetry" || topic === "sequence") {
    return (
      <figure className="mt-8 grid items-center gap-4 rounded-3xl border border-line bg-surface p-5 sm:grid-cols-[180px_1fr]">
        <Skill3D skill={topic} />
        <figcaption className="text-sm leading-6 text-ink-2">
          This is one of the four sub-skills MyIQChecker samples with picture-based items. The full report bands it from 0 to 4.
        </figcaption>
      </figure>
    );
  }
  if ((section === "organizations" || section === "credits") && (topic === "credits" || topic === "invites" || topic === "roles")) {
    return (
      <figure className="midnight on-panel mt-8 overflow-hidden rounded-3xl p-1">
        <OrgFlow />
      </figure>
    );
  }
  return null;
}
