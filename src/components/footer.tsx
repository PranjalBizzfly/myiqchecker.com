import Link from "@/components/link";
import { CheckCircle2, FileText, LifeBuoy, Sparkles } from "lucide-react";
import type { ReactNode } from "react";
import { SITE } from "@/lib/site";
import { KNOWN_PATHS, pageName, sectionEntries } from "@/content";
import { SECTIONS, type SectionKey } from "@/content/sections";
import { CORP_GROUPS } from "@/content/corp";
import { FooterDeals } from "./offers/footer-deals";
import { MdBadges, MdCards, MdEmail, MdGroups, MdPayments, MdSocials, MdText } from "./md-footer";
import { SOCIAL_LINKS, SocialIcon } from "./social-links";
import { FooterSwitch } from "./footer-switch";
import { Logo } from "./logo";
import { t } from "@/content/deal-texts";
import { DEALS_PATH } from "@/lib/nav";

/** Only ever link to routes that exist. */
const has = (href: string) => KNOWN_PATHS.has(href);
const PER_SECTION = 8;

/** Main grid: product and learning sections, each with its first pages and an "All N Pages" pill. */
const MAIN_SECTIONS: SectionKey[] = ["platform", "individuals", "organizations", "credits", "api-integrations", "results", "learn", "cognitive-skills", "guides", "help", "legal", "compare"];

const FEATURE_CARDS: { icon: ReactNode; title: string; sub: string; badge: string; href: string }[] = [
  { icon: <Sparkles className="size-4" />, title: "Free Sample Test", sub: "20 Questions, 20 Minutes", badge: "Try", href: "/free-sample-test" },
  { icon: <FileText className="size-4" />, title: "10-Page Report", sub: "Composite IQ And Sub-Skills", badge: "Report", href: "/sample-report" },
  { icon: <LifeBuoy className="size-4" />, title: "Help Centre", sub: "Guides And Answers", badge: "Support", href: "/help" },
];

const WHY = ["Picture-Based, Language-Independent Items", "Published Scoring Formula", "10-Page PDF With Sub-Skill Bands", "Pay Per Test, No Subscription"];

const SOLUTIONS: string[] = [
  "/individuals/for-students",
  "/individuals/for-self-learners",
  "/individuals/adults-returning-to-testing",
  "/organizations/hr-teams",
  "/organizations/recruiters-and-agencies",
  "/organizations/educators",
  "/organizations/enterprise",
];

/** Payment brand badges (simple marks; no logos downloaded). */
function PaymentCards() {
  const card = "flex h-[34px] w-[76px] items-center justify-center rounded-lg";
  return (
    <ul className="flex flex-wrap items-center gap-2.5" aria-label="Accepted payment methods">
      <li className={`${card} bg-[#1a1f71]`} title="Mastercard">
        <svg viewBox="0 0 40 24" className="h-6" role="img" aria-label="Mastercard"><circle cx="15" cy="12" r="7" fill="#f79e1b" /><circle cx="24" cy="12" r="7" fill="#eb001b" fillOpacity="0.95" /></svg>
      </li>
      <li className={`${card} bg-[#0d4a9c]`} title="Maestro">
        <svg viewBox="0 0 40 24" className="h-6" role="img" aria-label="Maestro"><circle cx="15" cy="12" r="7" fill="#0099df" /><circle cx="24" cy="12" r="7" fill="#eb001b" fillOpacity="0.95" /></svg>
      </li>
      <li className={`${card} bg-white`} title="Diners Club">
        <svg viewBox="0 0 40 24" className="h-6" role="img" aria-label="Diners Club"><circle cx="20" cy="12" r="8.5" fill="none" stroke="#0079be" strokeWidth="2" /><path d="M17.5 8v8M22.5 8v8" stroke="#0079be" strokeWidth="2" strokeLinecap="round" /></svg>
      </li>
      <li className={`${card} bg-white`} title="PayPal">
        <span className="text-[12px] font-black italic leading-[1.1]"><span className="block text-[#253b80]">Pay</span><span className="block text-[#179bd7]">Pal</span></span>
      </li>
      <li className={`${card} bg-[#2e77bc]`} title="American Express">
        <span className="text-center text-[8px] font-black leading-[1.05] tracking-tight text-white">AMERICAN<br />EXPRESS</span>
      </li>
      <li className={`${card} bg-white`} title="Visa">
        <span className="text-[16px] font-black italic tracking-tight text-[#1a1f71]">VISA</span>
      </li>
    </ul>
  );
}

function ColTitle({ children }: { children: ReactNode }) {
  return (
    <div className="ft-head">
      <h2>{children}</h2>
      <span aria-hidden />
    </div>
  );
}

function FootLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <li>
      <Link href={href} className="footer-link ft-link">{children}</Link>
    </li>
  );
}

type Group = { title: string; links: { href: string; label: string }[]; all?: string };
/** A slice of a group inside one column: the heading goes with the first slice, the button with the last. */
type Part = { group: Group; from: number; to: number };

/* Section 1 sizes in px (they mirror .ft-* in footer-recognition.css). Links never wrap, so heights are predictable. */
const HEAD = 43, LINE = 21, BUTTON = 40, GAP = 36;

/** Flows the groups through the columns, newspaper style, at the lowest height that holds them all. */
function flow(groups: Group[], starts: number[]): Part[][] {
  const fill = (limit: number): Part[][] | null => {
    const cols: Part[][] = starts.map(() => []);
    const used = [...starts];
    let c = 0;
    for (const group of groups) {
      const n = group.links.length;
      const button = group.all ? BUTTON : 0;
      let from = 0;
      while (from < n) {
        if (c >= cols.length) return null;
        const top = used[c] + (used[c] ? GAP : 0) + (from === 0 ? HEAD : 0);
        const left = n - from;
        const room = Math.floor((limit - top) / LINE);
        // Everything, or a slice that leaves at least two links with the button
        const take = top + left * LINE + button <= limit ? left : Math.min(room, left - 2);
        // A heading keeps at least three links under it
        if (take < (from === 0 ? Math.min(3, n) : Math.min(2, left))) {
          c++;
          continue;
        }
        cols[c].push({ group, from, to: from + take });
        from += take;
        used[c] = top + take * LINE + (from === n ? button : 0);
        if (from < n) c++;
      }
    }
    return cols;
  };
  for (let limit = 300; limit < 6000; limit += 4) {
    const cols = fill(limit);
    if (cols) return cols;
  }
  return starts.map((_, i) => (i ? [] : groups.map((group) => ({ group, from: 0, to: group.links.length }))));
}

function AllPill({ href, name }: { href: string; name: string }) {
  const label = `All ${name}`;
  return (
    <Link href={href} className="ft-all" title={label} aria-label={label}>
      <span>{label}</span>
    </Link>
  );
}

function Parts({ parts, className }: { parts: Part[]; className?: string }) {
  return (
    <div className={className}>
      {parts.map(({ group, from, to }) => (
        <div key={`${group.title}-${from}`} className="ft-group">
          {from === 0 && <ColTitle>{group.title}</ColTitle>}
          <ul>
            {group.links.slice(from, to).map((l) => (
              <FootLink key={l.href} href={l.href}>{l.label}</FootLink>
            ))}
          </ul>
          {to === group.links.length && group.all && <AllPill href={group.all} name={group.title} />}
        </div>
      ))}
    </div>
  );
}

/** Lower grid, in the standard order. There is no separate "Contact" group: those links sit under Support. */
const CORP_ORDER = ["about", "offerings", "customers", "library", "partners", "corporate", "trust", "engagement", "support", "legal-docs", "eco-customer", "eco-business", "eco-tech", "eco-corporate", "deals"];

/** Pages from other sections also listed under a lower-grid group (footer only; the group's own pages come first). */
const CORP_EXTRA: Partial<Record<string, string[]>> = { "eco-tech": ["/api-integrations"] };

/** Splits the groups, in order, into at most `count` columns whose tallest is as short as possible. */
function columns<T extends { pages: unknown[] }>(groups: T[], count: number): T[][] {
  const size = (g: T) => HEAD + g.pages.length * LINE + 32;
  for (let limit = Math.max(...groups.map(size)); ; limit += 4) {
    const out: T[][] = [[]];
    let h = 0;
    for (const g of groups) {
      if (h && h + size(g) > limit) {
        out.push([]);
        h = 0;
      }
      out[out.length - 1].push(g);
      h += size(g);
    }
    if (out.length <= count) return out;
  }
}

export function Footer() {
  return <FooterSwitch full={<FullFooter />} short={<ShortFooter />} />;
}

/** Columns of the short footer: [text under landing.footer.cols, address]. */
const SHORT_COLS: { title: string; links: [key: string, href: string][] }[] = [
  { title: "product", links: [["howItWorks", "/how-it-works"], ["pricing", "/pricing"], ["deals", DEALS_PATH], ["freeSample", "/free-sample-test"]] },
  { title: "company", links: [["about", "/about"], ["contact", "/contact"], ["recognition", "/recognition"]] },
  { title: "resources", links: [["faq", "/faq"], ["help", "/help"], ["sampleReport", "/sample-report"], ["science", "/science"]] },
  { title: "legal", links: [["refund", "/refund-policy"], ["fairPrice", "/pricing/fair-price-guarantee"]] },
];

/** The copyright line, "Made with" and the legal links: the last row of both footers. */
function BottomBar() {
  return (
    <>
      <div className="ft-cards">
        <MdPayments title="We Accept" fallback={<PaymentCards />} marks={{}} />
      </div>
      <div className="ft-bottom">
        <p className="ft-copy"><MdText part="copyright" builtIn="© {year} MyIQChecker. All Rights Reserved." /></p>
        <p className="ft-made">
          Made with{" "}
          <a href="https://mengo.si" target="_blank" rel="noopener noreferrer">mengo.si</a>
        </p>
        <nav aria-label="Footer legal" className="ft-legal">
          <Link href="/privacy-policy" className="footer-link">Privacy Policy</Link>
          <span aria-hidden>·</span>
          <Link href="/terms-of-service" className="footer-link">Terms and Conditions</Link>
          <span aria-hidden>·</span>
          <Link href="/site-map" className="footer-link">Sitemap</Link>
        </nav>
      </div>
    </>
  );
}

/** Landing pages of the offers: logo, social icons, four short columns, payment cards and the bottom bar. */
function ShortFooter() {
  const cols = SHORT_COLS.map(({ title, links }) => ({
    title: t(`landing.footer.cols.${title}.title`),
    links: links.map(([key, href]) => ({ href, label: t(`landing.footer.cols.${title}.links.${key}`) })),
  }));
  cols[0].links.push({ href: "/api-integrations", label: t("footer.section.api-integrations") });
  return (
    <footer className="site-footer ft-short">
      <div className="ft-short-top">
        <div className="ft-short-brand">
          <Link href="/"><Logo /></Link>
          <p>{t("landing.footer.description")}</p>
          <h2>{t("footer.followUs")}</h2>
          <MdSocials builtIn={SOCIAL_LINKS.map((s) => ({ ...s, logo: <SocialIcon name={s.network} /> }))} />
        </div>
        {cols.map((c) => (
          <div key={c.title}>
            <ColTitle>{c.title}</ColTitle>
            <ul>{c.links.map((l) => <FootLink key={l.href} href={l.href}>{l.label}</FootLink>)}</ul>
          </div>
        ))}
      </div>
      <BottomBar />
    </footer>
  );
}

function FullFooter() {
  const solutions = SOLUTIONS.filter(has);
  const section = (s: SectionKey): Group => ({
    title: SECTIONS[s].label,
    links: sectionEntries(s).slice(0, PER_SECTION).map((e) => ({ href: e.path, label: pageName(e.path) ?? e.path })),
    all: `/${s}`,
  });
  const groups: Group[] = [
    section("results"),
    ...MAIN_SECTIONS.filter((s) => s !== "results").map(section),
    { title: "Solutions", links: solutions.map((p) => ({ href: p, label: pageName(p) ?? p })), all: "/for-organizations" },
    { title: "Pricing", links: [{ href: "/pricing", label: "Pricing" }, { href: "/pricing/fair-price-guarantee", label: "Fair Price Guarantee" }].filter((l) => has(l.href)) },
  ].filter((g) => g.links.length > 0);
  // Starting heights are the fixed items: left (badge, social, cards, email) and right ("Why" boxes)
  const columnsUpper = flow(groups, [491, 0, 0, 0, 378]);
  const [left, ...middle] = columnsUpper.slice(0, 4);
  const right = columnsUpper[4] ?? [];
  const corp = columns(
    CORP_ORDER.flatMap((k) => CORP_GROUPS.filter((g) => g.key === k && g.pages.length > 0)).map((g) => ({
      ...g,
      pages: [...g.pages.map((p) => ({ path: p.path })), ...(CORP_EXTRA[g.key] ?? []).map((path) => ({ path }))],
    })),
    5,
  );
  return (
    <footer className="site-footer relative isolate mt-10 border-t border-ft-line text-ft-ink-2">
      {/* Top pill tag sitting on the border */}
      <div className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2">
        <span className="block whitespace-nowrap rounded-b-2xl rounded-t-md bg-gradient-to-b from-[#6f7ae0] to-[#4f58b8] px-8 py-3 text-sm font-bold italic text-white shadow-[0_10px_40px_-10px_rgba(94,106,210,0.9)]">
          <MdText part="banner" builtIn="Every Score, In Plain Sight" />
        </span>
      </div>

      <div className="mx-auto max-w-[1800px] px-5 pb-1 pt-20 sm:px-10">
        {/* ───────── Upper: brand · link groups · why ───────── */}
        <div className="ft-upper">
          {/* Brand column */}
          <div className="min-w-0">
            <Link href="/recognition" className="fx-recog">
              <span className="fx-recog-ico" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="9" r="6" /><path d="M8.5 14 7 22l5-3 5 3-1.5-8" /></svg>
              </span>
              <span className="fx-recog-txt"><small>Recognition</small><b>View Our Recognition</b></span>
            </Link>

            <h2 className="mt-8 text-[12.5px] font-bold uppercase text-ft-ink" style={{ letterSpacing: "0.14em", fontFamily: "var(--font-body), system-ui, sans-serif" }}>
              Follow Us
            </h2>
            <MdSocials builtIn={SOCIAL_LINKS.map((s) => ({ ...s, logo: <SocialIcon name={s.network} /> }))} />
            <MdCards fallback={<ul className="mt-6 space-y-2">
              {FEATURE_CARDS.filter((c) => has(c.href)).map((c) => (
                <li key={c.href}>
                  <Link href={c.href} className="group flex items-center gap-2.5 rounded-lg border border-ft-line bg-ft-card px-3 py-2 transition hover:border-[color:var(--brand-fg)]/50 hover:bg-ft-hover">
                    <span className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-[var(--brand-fg)]/15 text-[var(--brand-fg)]">{c.icon}</span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[13px] font-semibold leading-4 text-ft-ink">{c.title}</span>
                      <span className="block text-[11px] leading-4 text-ft-muted">{c.sub}</span>
                    </span>
                    <span className="rounded-full bg-[var(--brand-fg)]/15 px-2 py-0.5 text-[10.5px] font-semibold text-[var(--brand-fg)]">{c.badge}</span>
                  </Link>
                </li>
              ))}
            </ul>} />

            <MdEmail builtIn={SITE.email.hello} />
            <Parts parts={left} className="ft-flow hidden xl:block" />
          </div>

          {/* Section columns */}
          <div className="hidden min-w-0 xl:block">
            <MdGroups fallback={<div className="grid grid-cols-3 gap-x-6">
              {middle.map((parts, i) => (
                <Parts key={i} parts={parts} className="min-w-0" />
              ))}
            </div>} />
          </div>

          {/* Why column */}
          <div className="min-w-0">
            <ColTitle>Why MyIQChecker</ColTitle>
            <MdBadges fallback={<ul className="space-y-3">
              {WHY.map((w) => (
                <li key={w} className="flex items-center gap-3 rounded-xl border border-ft-line bg-ft-card px-4 py-3.5 text-[14.5px] font-semibold leading-5 text-ft-ink">
                  <CheckCircle2 className="size-4 shrink-0 text-[var(--brand-fg)]" aria-hidden /> {w}
                </li>
              ))}
            </ul>} />

            <Parts parts={right} className="ft-flow hidden xl:block" />
          </div>

          {/* Below desktop width: the same groups, whole, in balanced columns */}
          <Parts parts={groups.map((group) => ({ group, from: 0, to: group.links.length }))} className="ft-small xl:hidden" />
        </div>

        {/* ───────── Corporate mega-grid ───────── */}
        <div className="ft-lower">
          {corp.map((col, i) => (
            <div key={i}>
              {col.map((g) => (
                <div key={g.key} className="ft-group">
                  <ColTitle>{g.label}</ColTitle>
                  {g.key === "deals" ? (
                    <FooterDeals />
                  ) : (
                    <ul>
                      {g.pages.filter((p) => has(p.path)).map((p) => (
                        <FootLink key={p.path} href={p.path}>{pageName(p.path)}</FootLink>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      <BottomBar />
    </footer>
  );
}
