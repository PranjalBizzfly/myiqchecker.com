import Link from "@/components/link";
import { CheckCircle2, FileText, LifeBuoy, Sparkles } from "lucide-react";
import type { ReactNode } from "react";
import { SITE } from "@/lib/site";
import { KNOWN_PATHS, pageName } from "@/content";
import { CORP_GROUPS } from "@/content/corp";
import { FooterDeals } from "./offers/footer-deals";
import { MdBadges, MdCards, MdEmail, MdGroups, MdPayments, MdSocials, MdText } from "./md-footer";
import { SOCIAL_LINKS, SocialIcon } from "./social-links";
import { FooterSwitch } from "./footer-switch";
import { Logo } from "./logo";
import { t } from "@/content/deal-texts";
import { FOOTER_MENUS, HEADER_PAGES, SHORT_GROUPS } from "@/lib/footer-nav";

/** Only ever link to routes that exist. */
const has = (href: string) => KNOWN_PATHS.has(href);

const FEATURE_CARDS: { icon: ReactNode; title: string; sub: string; badge: string; href: string }[] = [
  { icon: <Sparkles className="size-4" />, title: "Free Sample Test", sub: "20 Questions, 20 Minutes", badge: "Try", href: "/free-sample-test" },
  { icon: <FileText className="size-4" />, title: "10-Page Report", sub: "Composite IQ And Sub-Skills", badge: "Report", href: "/sample-report" },
  { icon: <LifeBuoy className="size-4" />, title: "Help Centre", sub: "Guides And Answers", badge: "Support", href: "/help" },
];

const WHY = ["Picture-Based, Language-Independent Items", "Published Scoring Formula", "10-Page PDF With Sub-Skill Bands", "Pay Per Test, No Subscription"];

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

/** `deals`: the group lists the running and coming offers (FooterDeals) instead of `links`. */
type Group = { title: string; links: { href: string; label: string }[]; all?: string; deals?: boolean };
/** A main section: one header menu with its groups. */
type Menu = { name: string; href: string; groups: Group[] };

/* Sizes in px (they mirror .ft-* in footer-recognition.css). Links never wrap, so heights are predictable. */
const MENU = 30, HEAD = 43, LINE = 21, BUTTON = 40, GAP = 36;
/** Lines the Deals group is given: it lists three to five offers. */
const DEAL_LINES = 4;

/** A group in its column; `menu`: its section's name stands above it (first group of the section, or top of a column). */
type Part = { group: Group; section: Menu; menu: boolean };

/** Flows the groups, in the header's order, through the columns at the lowest height that holds them all. A long group may continue, under its heading again, in the next column. */
function flow(menus: Menu[], starts: number[]): Part[][] {
  const items = menus.flatMap((section) => section.groups.map((group, i) => ({ group, section, first: i === 0 })));
  const fill = (limit: number): Part[][] | null => {
    const cols: Part[][] = starts.map(() => []);
    let c = 0, used = starts[0];
    for (const { group, section, first } of items) {
      const count = group.links.length;
      const button = group.all ? BUTTON : 0;
      for (let from = 0; from < count; ) {
        if (c >= cols.length) return null;
        const menu = (first && from === 0) || !cols[c].length;
        const top = used + (used ? GAP : 0) + (menu ? MENU : 0) + HEAD;
        const left = count - from;
        const whole = top + left * LINE + button <= limit;
        // A part has at least three links, and so does what is left of it
        const take = whole ? left : Math.min(Math.floor((limit - top) / LINE), left - 3);
        if (take < 3 && !whole) {
          used = starts[++c];
          continue;
        }
        const last = from + take === count;
        cols[c].push({ section, menu, group: last && from === 0 ? group : { ...group, links: group.links.slice(from, from + take), all: last ? group.all : undefined } });
        from += take;
        used = last ? top + take * LINE + button : starts[++c];
      }
    }
    return cols;
  };
  for (let limit = 300; ; limit += 4) {
    const cols = fill(limit);
    if (cols) return cols;
  }
}

function AllPill({ href, name }: { href: string; name: string }) {
  const label = `All ${name}`;
  return (
    <Link href={href} className="ft-all" title={label} aria-label={label}>
      <span>{label}</span>
    </Link>
  );
}

/** Groups of one section, one below the other; `menu` puts the section's name above the first. */
function Groups({ groups, menu }: { groups: Group[]; menu?: Menu }) {
  return (
    <>
      {groups.map((group, i) => (
        <div key={group.title} className="ft-group">
          {menu && i === 0 && <MenuName menu={menu} />}
          <ColTitle>{group.title}</ColTitle>
          {group.deals ? (
            <FooterDeals />
          ) : (
            <ul>
              {group.links.map((l) => (
                <FootLink key={l.href} href={l.href}>{l.label}</FootLink>
              ))}
            </ul>
          )}
          {group.all && <AllPill href={group.all} name={group.title} />}
        </div>
      ))}
    </>
  );
}

/** One column of the upper grid. */
function Flow({ parts, className }: { parts: Part[]; className: string }) {
  return (
    <div className={className}>
      {parts.map(({ group, section, menu }) => <Groups key={`${section.href}-${group.title}`} groups={[group]} menu={menu ? section : undefined} />)}
    </div>
  );
}

function MenuName({ menu }: { menu: Menu }) {
  return (
    <p className="ft-menu">
      <Link href={menu.href}>{menu.name}</Link>
    </p>
  );
}

/** Groups of pages the header menu does not list. Their addresses are below /resources, so they follow the Resources groups. */
const MORE_RESOURCES = ["about", "offerings", "customers", "library", "partners", "corporate", "trust", "engagement", "support", "legal-docs", "eco-customer", "eco-business", "eco-tech", "eco-corporate"];
/** Pages outside both the menus and the company pages, listed first in one of those groups. */
const MORE_PAGES: Record<string, string[]> = { about: ["/about", "/our-other-products", "/myiqchecker"], support: ["/contact"] };

/** Splits the groups, in order, into at most `count` columns whose tallest is as short as possible. */
function columns(groups: Group[], count: number): Group[][] {
  const size = (g: Group) => HEAD + (g.deals ? DEAL_LINES : g.links.length) * LINE + (g.all || g.deals ? BUTTON : 0) + 32;
  for (let limit = Math.max(...groups.map(size)); ; limit += 4) {
    const out: Group[][] = [[]];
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

/** Landing pages of the offers: logo, social icons, a short column per header menu, payment cards and the bottom bar. */
function ShortFooter() {
  const cols = SHORT_GROUPS.map(({ item, links }) => ({ title: item.label, links }));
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
  const menus: Menu[] = FOOTER_MENUS.map(({ item, groups }) => ({
    name: item.label,
    href: item.href,
    groups: groups.map(({ column, all }) => ({ title: column.title, links: column.links, all })),
  }));
  // Resources, the largest section, gets the full width below; the others flow through the upper columns
  const find = (href: string) => menus[FOOTER_MENUS.findIndex((m) => m.item.href === href)];
  const pricing = find("/pricing"), resources = find("/resources");
  const main = menus.filter((m) => m !== pricing && m !== resources);
  const corp = (key: string) => CORP_GROUPS.filter((g) => g.key === key);
  resources.groups.push(
    ...MORE_RESOURCES.flatMap(corp)
      .map((g) => ({
        title: g.label,
        links: [...(MORE_PAGES[g.key] ?? []), ...g.pages.map((p) => p.path)].filter((p) => has(p) && !HEADER_PAGES.has(p)).map((p) => ({ href: p, label: pageName(p) ?? p })),
      }))
      .filter((g) => g.links.length > 0),
    // The running and coming offers close the footer
    ...corp("deals").map((g) => ({ title: g.label, links: [], deals: true })),
  );
  // Starting heights are the fixed items: left (badge, social, cards, email) and right ("Why" boxes)
  const [left, ...rest] = flow([...main, pricing], [491, 0, 0, 0, 378]);
  const middle = rest.slice(0, 3), right = rest[3];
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
            <Flow parts={left} className="ft-flow hidden xl:block" />
          </div>

          {/* Section columns */}
          <div className="hidden min-w-0 xl:block">
            <MdGroups fallback={<div className="grid grid-cols-3 gap-x-6">
              {middle.map((parts, i) => <Flow key={i} parts={parts} className="min-w-0" />)}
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

            <Flow parts={right} className="ft-flow hidden xl:block" />
          </div>

          {/* Below desktop width: the same sections in balanced columns */}
          <div className="ft-small xl:hidden">
            {[...main, pricing].map((m) => <Groups key={m.href} groups={m.groups} menu={m} />)}
          </div>
        </div>

        {/* ───────── Resources: every group across the full width ───────── */}
        <section aria-label={resources.name} className="ft-wide">
          <MenuName menu={resources} />
          <div className="ft-lower">
            {columns(resources.groups, 5).map((groups, i) => (
              <div key={i}><Groups groups={groups} /></div>
            ))}
          </div>
        </section>
      </div>

      <BottomBar />
    </footer>
  );
}
