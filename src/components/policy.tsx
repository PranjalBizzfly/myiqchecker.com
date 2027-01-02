import { trail } from "@/lib/crumbs";
import Link from "@/components/link";
import { Container, PageHero } from "./ui";
import { SITE } from "@/lib/site";
import { MdLegalBody } from "./md-legal";

export type PolicySection = { h: string; items: string[] };
/** The page of each `slug`. */
const POLICY_PATHS: Record<string, string> = { privacy: "/privacy-policy", terms: "/terms-of-service", refund: "/refund-policy" };
export type PolicyLink = { href: string; label: string; text: string };

export function PolicyPage({
  title,
  intro,
  sections,
  crumb,
  plain,
  related,
  slug,
}: {
  title: string;
  intro: string;
  sections: PolicySection[];
  crumb: string;
  /** Plain-language restatement of provisions already listed above. Must not add new terms. */
  plain?: string[];
  related?: PolicyLink[];
  /** Master Dashboard Site content page that may replace the built-in text (privacy, terms, refund). */
  slug?: string;
}) {
  return (
    <>
      <PageHero eyebrow={`Legal · Updated ${SITE.policyUpdated}`} title={title} intro={intro} crumbs={trail(POLICY_PATHS[slug ?? ""] ?? "/legal", crumb)} topic="shield" calm />
      <Container className="max-w-3xl py-16" motion="calm">
        <MdLegalBody slug={slug ?? ""} fallback={<div className="space-y-10">
          {sections.map((s, i) => (
            <section key={s.h}>
              <h2 className="text-xl font-bold">
                {i + 1}. {s.h}
              </h2>
              <ul className="mt-3 list-disc space-y-2 pl-5 leading-7 text-ink-2">
                {s.items.map((it) => (
                  <li key={it}>{it}</li>
                ))}
              </ul>
            </section>
          ))}
        </div>} />
        {plain && plain.length > 0 && (
          <section className="mt-14 rounded-2xl border border-line bg-surface p-6">
            <h2 className="text-xl font-bold">What this means for you</h2>
            <p className="mt-2 text-sm text-muted">
              A plain-language restatement of the numbered sections above. It adds nothing new, and if anything here seems to differ, the numbered sections take precedence.
            </p>
            <div className="mt-4 space-y-3 leading-7 text-ink-2">
              {plain.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </section>
        )}
        {related && related.length > 0 && (
          <section className="mt-12">
            <h2 className="text-xl font-bold">Related summaries and contacts</h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {related.map((r) => (
                <li key={r.href}>
                  <Link href={r.href} className="block h-full rounded-2xl border border-line bg-surface p-4 hover:border-brand/40">
                    <span className="font-semibold text-brand-fg">{r.label}</span>
                    <span className="mt-1 block text-sm leading-6 text-ink-2">{r.text}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
        <p className="mt-12 rounded-xl bg-surface-2 p-4 text-sm text-muted">
          Questions about this policy? Contact <a className="underline" href={`mailto:${SITE.email.legal}`}>{SITE.email.legal}</a>.
        </p>
      </Container>
    </>
  );
}
