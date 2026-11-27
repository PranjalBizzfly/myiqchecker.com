import type { ReactNode } from "react";
import { ScrollReveal } from "./fx/scroll-reveal";
import { TiltCard } from "./fx/tilt-card";
import { HeadCube } from "./fx/head-cube";
import { LinkCard } from "./ui";
import { WordReveal } from "./type/split-text";

/** An H2 (with a 3D section marker) followed by readable paragraphs. */
export function ProseSection({ title, paras, aside, className = "mt-16" }: { title: string; paras: ReactNode[]; aside?: ReactNode; className?: string }) {
  return (
    <ScrollReveal as="section" className={className}>
      <div className={aside ? "grid gap-10 lg:grid-cols-[1.4fr_1fr]" : "max-w-3xl"}>
        <div>
          <h2 className="flex items-center gap-4 text-2xl font-bold sm:text-3xl">
            <HeadCube label="◆" />
            <WordReveal text={title} effect="blur" />
          </h2>
          <div className="mt-5 space-y-4 leading-8 text-ink-2">
            {paras.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </div>
        {aside}
      </div>
    </ScrollReveal>
  );
}

/** An H2 with an optional intro and a grid of H3 cards that flip in and tilt in 3D. */
export function DetailGrid({
  title,
  intro,
  items,
  cols = 3,
  numbered = false,
  className = "mt-16",
}: {
  title: string;
  intro?: string;
  items: { t: string; d: string }[];
  cols?: 2 | 3;
  numbered?: boolean;
  className?: string;
}) {
  return (
    <ScrollReveal as="section" className={className}>
      <h2 className="flex items-center gap-4 text-2xl font-bold sm:text-3xl">
        <HeadCube label={String(items.length)} />
        <WordReveal text={title} effect="mask" />
      </h2>
      {intro && <p className="mt-3 max-w-3xl leading-7 text-ink-2">{intro}</p>}
      <div className={`p3-deck mt-8 grid gap-5 sm:grid-cols-2 ${cols === 3 ? "lg:grid-cols-3" : ""}`}>
        {items.map((it, i) => (
          <div key={it.t} className="p3-deal" style={{ ["--i" as string]: i }}>
            <TiltCard className="h-full rounded-2xl" max={6}>
              <div className="h-full rounded-2xl border border-line bg-[linear-gradient(165deg,var(--surface),var(--surface-2))] p-6 transition-colors hover:border-brand/40">
                {numbered && <span className="font-display text-xl font-bold text-brand-fg">{String(i + 1).padStart(2, "0")}</span>}
                <h3 className={`${numbered ? "mt-2 " : ""}text-lg font-semibold text-ink`}>{it.t}</h3>
                <p className="mt-2 text-sm leading-6 text-ink-2">{it.d}</p>
              </div>
            </TiltCard>
          </div>
        ))}
      </div>
    </ScrollReveal>
  );
}

/** An H2 and a grid of link cards to related pages. */
export function RelatedLinks({ title, links, className = "mt-16" }: { title: string; links: { href: string; t: string; d: string }[]; className?: string }) {
  return (
    <section className={className}>
      <h2 className="text-2xl font-bold">{title}</h2>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {links.map((l) => (
          <LinkCard key={l.href} href={l.href} title={l.t} text={l.d} />
        ))}
      </div>
    </section>
  );
}
