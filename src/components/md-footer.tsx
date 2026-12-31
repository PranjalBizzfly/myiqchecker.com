"use client";

/**
 * Footer parts that read Site content from Master Dashboard. Each one draws exactly the built-in
 * markup (passed in as `fallback`) unless Master Dashboard has a value for that part; then it draws
 * that value with the same classes. Switching Site content off brings back today's footer.
 */
import Link from "@/components/link";
import type { ReactNode } from "react";
import { ArrowRight, CheckCircle2, Mail, Sparkles } from "lucide-react";
import { isPlaceholder, pick, useMdPages, useMdSocials, useSiteContent, type MdLink } from "@/lib/md";
import { useToday } from "@/lib/today";

const isExternal = (u: string) => /^(https?:|mailto:|tel:)/.test(u);

function AnyLink({ link, className, children }: { link: MdLink; className: string; children?: ReactNode }) {
  const body = children ?? link.label;
  if (!link.url) return <span className={`${className} cursor-default opacity-60`}>{body}</span>; // coming soon, drawn plain
  if (isExternal(link.url) || link.new_tab)
    return (
      <a href={link.url} className={className} {...(link.new_tab ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
        {body}
      </a>
    );
  return <Link href={link.url} className={className}>{body}</Link>;
}

/** A plain text value: Master Dashboard's, else the built-in one. */
export function MdText({ part, builtIn }: { part: "banner" | "description" | "copyright" | "disclaimer" | "hours"; builtIn: string }) {
  const year = useToday().slice(0, 4);
  const c = useSiteContent();
  const v = { banner: c.brand?.banner, description: c.brand?.description, copyright: c.brand?.copyright, disclaimer: c.brand?.disclaimer, hours: c.contact?.hours }[part];
  const text = pick(isPlaceholder(v) ? undefined : v, builtIn, year);
  return <>{text}</>;
}

/** Contact email line in the brand column. */
export function MdEmail({ builtIn }: { builtIn: string }) {
  const c = useSiteContent();
  const email = c.contact?.support_email && !isPlaceholder(c.contact.support_email) ? c.contact.support_email : builtIn;
  const phone = c.contact?.phone?.number && !isPlaceholder(c.contact.phone.number) ? `${c.contact.phone.code ?? ""} ${c.contact.phone.number}`.trim() : null;
  return (
    <>
      <a href={`mailto:${email}`} className="mt-8 flex items-center gap-3 border-y border-ft-line py-5 text-ft-ink-2 hover:text-ft-ink">
        <Mail className="size-4 text-[var(--brand-fg)]" aria-hidden /> {email}
      </a>
      {phone && (
        <a href={`tel:${phone.replace(/\s/g, "")}`} className="mt-3 block text-ft-ink-2 hover:text-ft-ink">
          {phone}
        </a>
      )}
    </>
  );
}

export type BuiltInSocial = { network: string; label: string; url: string | null; logo: ReactNode };

/**
 * Social logos, merged network by network: a network Master Dashboard has a link for uses it (with its
 * logo); a built-in network it has no link for stays exactly as it is. Order follows Master Dashboard.
 */
export function MdSocials({ builtIn }: { builtIn: BuiltInSocial[] }) {
  const { list } = useMdSocials();
  const known = new Set(list.map((s) => s.network));
  const items = [
    ...list.map((s) => {
      const own = builtIn.find((b) => b.network === s.network);
      // The site's own official logos first; the dashboard's drawing only for a network the site does not have
      const logo = own?.logo ?? (s.icon ? (
        <svg viewBox="0 0 24 24" fill="currentColor" className="size-4" aria-hidden>
          <path d={s.icon} />
        </svg>
      ) : undefined);
      return { network: s.network, label: s.label || own?.label || s.network, url: s.url ?? own?.url ?? null, logo };
    }),
    ...builtIn.filter((b) => !known.has(b.network)),
  ];
  const cls = "social-icon flex size-10 items-center justify-center rounded-full transition hover:-translate-y-0.5";
  return (
    <ul className="mt-3.5 flex gap-2.5">
      {items.map((s) => (
        <li key={s.network}>
          {s.url ? (
            <a href={s.url} {...(s.url.startsWith("mailto:") ? {} : { target: "_blank", rel: "noopener noreferrer" })} aria-label={s.label} data-network={s.network} className={cls}>{s.logo}</a>
          ) : (
            <span role="img" aria-label={s.label} data-network={s.network} className={cls}>{s.logo}</span>
          )}
        </li>
      ))}
    </ul>
  );
}

/** Highlight cards beside the logo. */
export function MdCards({ fallback }: { fallback: ReactNode }) {
  const c = useSiteContent();
  if (!c.cards?.length) return <>{fallback}</>;
  return (
    <ul className="mt-8 space-y-3">
      {c.cards.map((card) => (
        <li key={card.title}>
          <AnyLink link={{ label: card.title, url: card.url }} className="group flex items-center gap-4 rounded-xl border border-ft-line bg-ft-card px-4 py-3.5 transition hover:border-[color:var(--brand-fg)]/50 hover:bg-ft-hover">
            <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-[var(--brand-fg)]/15 text-[var(--brand-fg)]">
              <Sparkles className="size-4" />
            </span>
            <span className="min-w-0 flex-1">
              {card.eyebrow && <span className="block text-[11px] font-bold uppercase tracking-[0.14em] text-ft-muted">{card.eyebrow}</span>}
              <span className="block font-semibold text-ft-ink">{card.title}</span>
              {card.subtitle && <span className="block text-[13px] text-ft-muted">{card.subtitle}</span>}
            </span>
            {card.badge && <span className="rounded-full bg-[var(--brand-fg)]/15 px-2.5 py-1 text-[11.5px] font-semibold text-[var(--brand-fg)]">{card.badge}</span>}
          </AnyLink>
        </li>
      ))}
    </ul>
  );
}

/** Trust badges ("Why MyIQChecker" list). */
export function MdBadges({ fallback }: { fallback: ReactNode }) {
  const c = useSiteContent();
  if (!c.badges?.length) return <>{fallback}</>;
  return (
    <ul className="space-y-3">
      {c.badges.filter((b) => !isPlaceholder(b)).map((w) => (
        <li key={w} className="flex items-center gap-3 rounded-xl border border-ft-line bg-ft-card px-4 py-3.5 text-[14.5px] font-semibold leading-5 text-ft-ink">
          <CheckCircle2 className="size-4 shrink-0 text-[var(--brand-fg)]" aria-hidden /> {w}
        </li>
      ))}
    </ul>
  );
}

/** Call-to-action button ("Talk To Sales"). */
export function MdCtaButton({ fallback }: { fallback: ReactNode }) {
  const c = useSiteContent();
  const b = c.cta?.button;
  if (!b?.label) return <>{fallback}</>;
  return (
    <AnyLink link={b} className="mt-4 flex items-center justify-center gap-2 rounded-full border border-ft-line py-3.5 font-semibold text-ft-ink transition hover:border-[color:var(--brand-fg)]">
      <span className="size-2 rounded-full bg-[var(--brand-fg)] shadow-[0_0_10px_var(--brand-fg)]" aria-hidden /> {b.label} <ArrowRight className="size-4" />
    </AnyLink>
  );
}

/** Link columns: Master Dashboard's columns when it has them, else the built-in grid. */
export function MdGroups({ fallback }: { fallback: ReactNode }) {
  const c = useSiteContent();
  if (!c.groups?.length) return <>{fallback}</>;
  return (
    <div className="grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-4 lg:gap-x-8">
      {c.groups.map((g) => (
        <div key={g.title}>
          <div className="mb-4 border-b border-ft-line">
            <h2 className="pb-3 text-[12.5px] font-bold uppercase text-ft-ink" style={{ letterSpacing: "0.14em", fontFamily: "var(--font-body), system-ui, sans-serif" }}>
              {g.title}
            </h2>
            <span className="-mb-px block h-[2px] w-8 bg-[var(--brand-fg)]" aria-hidden />
          </div>
          <ul className="space-y-2.5">
            {g.links.map((l) => (
              <li key={l.label}>
                <AnyLink link={l} className="footer-link text-[14.5px] leading-6 text-ft-muted transition-colors hover:text-ft-ink" />
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

/** Bottom-bar legal links: the built-in ones, each updated by Master Dashboard's page of the same slug, plus its extra pages. */
export function MdLegalLinks({ builtIn }: { builtIn: { slug: string; label: string; href: string }[] }) {
  const pages = useMdPages();
  const links: { key: string; label: string; href: string | null }[] = builtIn.map((b) => {
    const p = pages.find((x) => x.slug === b.slug);
    return { key: b.href, label: b.label, href: p?.mode === "link" && p.url ? p.url : b.href };
  });
  for (const p of pages) {
    if (builtIn.some((b) => b.slug === p.slug)) continue;
    links.push({ key: `md-${p.slug}`, label: p.title ?? p.slug, href: p.mode === "link" ? p.url ?? null : p.mode === "text" ? `/legal-page/${p.slug}` : null });
  }
  return (
    <>
      {links.map((l, i) => (
        <span key={l.key} className="flex items-center gap-3">
          {i > 0 && <span className="size-1 rounded-full bg-ft-line" aria-hidden />}
          {l.href ? (
            isExternal(l.href) ? <a href={l.href} className="footer-link hover:text-ft-ink">{l.label}</a> : <Link href={l.href} className="footer-link hover:text-ft-ink">{l.label}</Link>
          ) : (
            <span className="footer-link">{l.label}</span>
          )}
        </span>
      ))}
    </>
  );
}

/** Payment logo row: Master Dashboard's row (by name; the site's own mark for names it knows) or the built-in one. */
export function MdPayments({ fallback, title, marks }: { fallback: ReactNode; title: string; marks: Record<string, ReactNode> }) {
  const c = useSiteContent();
  const g = c.payment_groups?.[0];
  if (!g?.items?.length)
    return (
      <>
        <span className="text-[12.5px] font-bold uppercase tracking-[0.16em] text-ft-ink-2">{title}</span>
        {fallback}
      </>
    );
  return (
    <>
      <span className="text-[12.5px] font-bold uppercase tracking-[0.16em] text-ft-ink-2">{g.title || title}</span>
      <ul className="flex flex-wrap items-center gap-2" aria-label="Accepted payment methods">
        {g.items.map((it) => (
          <li key={it.label} title={it.label} className="flex h-[34px] min-w-[76px] items-center justify-center rounded-lg bg-white px-2">
            {marks[it.label.toLowerCase()] ?? (it.image?.startsWith("https://") ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={it.image} alt={it.label} className="h-6" />
            ) : (
              <span className="text-[11px] font-bold text-[#1a1f71]">{it.label}</span>
            ))}
          </li>
        ))}
      </ul>
    </>
  );
}
