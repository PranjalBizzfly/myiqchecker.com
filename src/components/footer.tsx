import Link from "next/link";
import { ArrowRight, ArrowUpRight, BadgeCheck, CheckCircle2, FileText, LifeBuoy, ShieldCheck, Sparkles } from "lucide-react";
import type { ReactNode } from "react";
import { SITE } from "@/lib/site";
import { Logo } from "./logo";
import { KNOWN_PATHS, pageName, sectionEntries } from "@/content";
import { SECTIONS, type SectionKey } from "@/content/sections";
import { CORP_GROUPS } from "@/content/corp";
import { ScrollTopButton } from "./scroll-top";
import { MdBadges, MdCards, MdCtaButton, MdEmail, MdGroups, MdLegalLinks, MdPayments, MdSocials, MdText } from "./md-footer";

/** Only ever link to routes that exist. */
const has = (href: string) => KNOWN_PATHS.has(href);
const PER_SECTION = 8;

/** Main grid: product and learning sections, each with its first pages and an "All N Pages" pill. */
const MAIN_SECTIONS: SectionKey[] = ["platform", "individuals", "organizations", "credits", "api-integrations", "results", "learn", "cognitive-skills", "guides", "help", "legal", "compare"];

const FEATURE_CARDS: { icon: ReactNode; title: string; sub: string; badge: string; href: string }[] = [
  { icon: <Sparkles className="size-4" />, title: "Free Sample Test", sub: "20 Questions, 20 Minutes", badge: "Try", href: "/free-sample-test" },
  { icon: <FileText className="size-4" />, title: "10-Page Report", sub: "Composite IQ And Sub-Skills", badge: "Report", href: "/sample-report" },
  { icon: <ShieldCheck className="size-4" />, title: "Privacy And Security", sub: "AES-256 And TLS 1.3", badge: "Secure", href: "/platform/privacy-and-security" },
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

function SocialIcon({ name }: { name: "facebook" | "instagram" | "linkedin" | "x" | "youtube" }) {
  const p: Record<string, ReactNode> = {
    facebook: <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.5V4.4c-.3 0-1.2-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.8v2.4H8v3h2.6V21h2.9z" fill="currentColor" />,
    instagram: (
      <>
        <rect x="4" y="4" width="16" height="16" rx="4.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="12" cy="12" r="3.6" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="16.9" cy="7.1" r="1.1" fill="currentColor" />
      </>
    ),
    linkedin: <path d="M6.9 8.6H4.1V20h2.8V8.6zM5.5 4a1.6 1.6 0 1 0 0 3.3 1.6 1.6 0 0 0 0-3.3zM20 13.4c0-3-1.6-4.9-4.2-4.9-1.4 0-2.4.8-2.8 1.5V8.6h-2.7V20H13v-6c0-1.5.6-2.6 2-2.6 1.3 0 1.9 1 1.9 2.6v6H20v-6.6z" fill="currentColor" />,
    x: <path d="M17.6 4h2.7l-5.9 6.8L21.3 20h-5.4l-4.3-5.6L6.7 20H4l6.3-7.2L3.7 4h5.5l3.9 5.1L17.6 4zm-1 14.4h1.5L8.3 5.5H6.7l9.9 12.9z" fill="currentColor" />,
    youtube: <path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2 26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.8zM10 15V9l5.2 3L10 15z" fill="currentColor" />,
  };
  return (
    <svg viewBox="0 0 24 24" className="size-4" aria-hidden>
      {p[name]}
    </svg>
  );
}

/** Payment brand badges (simple marks; no logos downloaded). */
function PaymentCards() {
  const card = "flex h-9 w-[52px] items-center justify-center rounded-md shadow-sm";
  return (
    <ul className="flex flex-wrap items-center gap-2" aria-label="Accepted payment methods">
      <li className={`${card} bg-[#1a1f71]`} title="Mastercard">
        <svg viewBox="0 0 40 24" className="h-6" role="img" aria-label="Mastercard"><circle cx="15" cy="12" r="8" fill="#eb001b" /><circle cx="25" cy="12" r="8" fill="#f79e1b" fillOpacity="0.9" /></svg>
      </li>
      <li className={`${card} bg-[#0d2b6b]`} title="Maestro">
        <svg viewBox="0 0 40 24" className="h-6" role="img" aria-label="Maestro"><circle cx="15" cy="12" r="8" fill="#0099df" /><circle cx="25" cy="12" r="8" fill="#eb001b" fillOpacity="0.9" /></svg>
      </li>
      <li className={`${card} bg-white`} title="Diners Club">
        <svg viewBox="0 0 40 24" className="h-6" role="img" aria-label="Diners Club"><circle cx="20" cy="12" r="8.5" fill="none" stroke="#0079be" strokeWidth="2.2" /><path d="M17 7.5v9M23 7.5v9" stroke="#0079be" strokeWidth="2.2" /></svg>
      </li>
      <li className={`${card} bg-white`} title="PayPal">
        <svg viewBox="0 0 40 24" className="h-6" role="img" aria-label="PayPal"><path d="M15 19l2.6-14h6c3 0 4.5 1.8 4 4.4-.6 3-2.8 4.4-5.6 4.4h-2.3L18.8 19H15z" fill="#003087" /><path d="M18.5 20.5l2.3-12.2h5c2.5 0 3.6 1.5 3.2 3.7-.5 2.6-2.4 3.8-4.8 3.8h-1.9l-.9 4.7h-2.9z" fill="#009cde" /></svg>
      </li>
      <li className={`${card} bg-[#2e77bc]`} title="American Express">
        <span className="text-[7px] font-black leading-[1.05] tracking-tight text-white">AMERICAN<br />EXPRESS</span>
      </li>
      <li className={`${card} bg-white`} title="Visa">
        <span className="text-[13px] font-black italic tracking-tight text-[#1a1f71]">VISA</span>
      </li>
    </ul>
  );
}

function ColTitle({ children }: { children: ReactNode }) {
  return (
    <div className="mb-4 border-b border-white/10">
      <h2 className="pb-3 text-[12.5px] font-bold uppercase text-white" style={{ letterSpacing: "0.14em", fontFamily: "var(--font-body), system-ui, sans-serif" }}>
        {children}
      </h2>
      <span className="-mb-px block h-[2px] w-8 bg-[var(--brand-fg)]" aria-hidden />
    </div>
  );
}

function FootLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <li>
      <Link href={href} className="footer-link text-[14.5px] leading-6 text-white/70 transition-colors hover:text-white">
        {children}
      </Link>
    </li>
  );
}

function AllPill({ href, count }: { href: string; count: number }) {
  return (
    <Link href={href} className="mt-4 inline-flex rounded-full border border-[color:var(--brand-fg)]/50 px-3.5 py-1.5 text-[13px] font-semibold text-[var(--brand-fg)] transition hover:bg-[var(--brand-fg)] hover:text-[#0b0c1a]">
      All {count} {count === 1 ? "Page" : "Pages"}
    </Link>
  );
}

export function Footer() {
  const solutions = SOLUTIONS.filter(has);
  return (
    <footer className="on-panel relative isolate mt-10 border-t border-white/10 bg-[#07080f] text-white/80">
      {/* Top pill tag sitting on the border */}
      <div className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2">
        <span className="block whitespace-nowrap rounded-b-2xl rounded-t-md bg-gradient-to-b from-[#6f7ae0] to-[#4f58b8] px-8 py-3 text-sm font-bold italic text-white shadow-[0_10px_40px_-10px_rgba(94,106,210,0.9)]">
          <MdText part="banner" builtIn="Every Score, In Plain Sight" />
        </span>
      </div>

      <div className="mx-auto max-w-[1800px] px-5 pb-10 pt-20 sm:px-10">
        {/* ───────── Upper: brand · sections · why ───────── */}
        <div className="grid gap-12 xl:grid-cols-[340px_minmax(0,1fr)_240px]">
          {/* Brand column */}
          <div className="xl:border-r xl:border-white/10 xl:pr-10">
            <Link href="/" aria-label="MyIQChecker home">
              <Logo light />
            </Link>
            <p className="mt-6 text-[17px] leading-8 text-white/80">
              <MdText part="description" builtIn="Image-Based, Language-Independent IQ Assessment For Individuals And The Organizations That Test Them." />
            </p>

            <Link href="/recognition" className="fx-recog">
              <span className="fx-recog-ico" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="9" r="6" /><path d="M8.5 14 7 22l5-3 5 3-1.5-8" /></svg>
              </span>
              <span className="fx-recog-txt"><small>Recognition</small><b>View Our Recognition</b></span>
            </Link>

            <h2 className="mt-8 text-[12.5px] font-bold uppercase text-white" style={{ letterSpacing: "0.14em", fontFamily: "var(--font-body), system-ui, sans-serif" }}>
              Follow Us
            </h2>
            <MdSocials
              builtIn={([
                ["facebook", SITE.social.facebook, "Facebook"],
                ["instagram", SITE.social.instagram, "Instagram"],
                ["linkedin", SITE.social.linkedin, "LinkedIn"],
                ["x", SITE.social.twitter, "X (Twitter)"],
                ["youtube", SITE.social.youtube, "YouTube"],
              ] as const).map(([network, url, label]) => ({ network, url, label, logo: <SocialIcon name={network} /> }))}
            />
            <MdCards fallback={<ul className="mt-8 space-y-3">
              {FEATURE_CARDS.filter((c) => has(c.href)).map((c) => (
                <li key={c.href}>
                  <Link href={c.href} className="group flex items-center gap-4 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3.5 transition hover:border-[color:var(--brand-fg)]/50 hover:bg-white/[0.06]">
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-[var(--brand-fg)]/15 text-[var(--brand-fg)]">{c.icon}</span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-semibold text-white">{c.title}</span>
                      <span className="block text-[13px] text-white/60">{c.sub}</span>
                    </span>
                    <span className="rounded-full bg-[var(--brand-fg)]/15 px-2.5 py-1 text-[11.5px] font-semibold text-[var(--brand-fg)]">{c.badge}</span>
                  </Link>
                </li>
              ))}
            </ul>} />

            <MdEmail builtIn={SITE.email.hello} />
            <p className="mt-3 text-[13px] text-white/55"><MdText part="hours" builtIn={SITE.hours} /></p>

            <div className="mt-8">
              <ColTitle>Results And Reports</ColTitle>
              <ul className="space-y-2.5">
                {sectionEntries("results").slice(0, PER_SECTION).map((e) => (
                  <FootLink key={e.path} href={e.path}>{pageName(e.path)}</FootLink>
                ))}
              </ul>
              <AllPill href="/results" count={sectionEntries("results").length} />
            </div>
          </div>

          {/* Section columns */}
          <MdGroups fallback={<div className="grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-4 lg:gap-x-8">
            {MAIN_SECTIONS.filter((s) => s !== "results").map((s) => {
              const entries = sectionEntries(s);
              return (
                <div key={s}>
                  <ColTitle>{SECTIONS[s].label}</ColTitle>
                  <ul className="space-y-2.5">
                    {entries.slice(0, PER_SECTION).map((e) => (
                      <FootLink key={e.path} href={e.path}>{pageName(e.path)}</FootLink>
                    ))}
                  </ul>
                  <AllPill href={`/${s}`} count={entries.length} />
                </div>
              );
            })}
          </div>} />

          {/* Why column */}
          <div className="xl:border-l xl:border-white/10 xl:pl-8">
            <ColTitle>Why MyIQChecker</ColTitle>
            <MdBadges fallback={<ul className="space-y-3">
              {WHY.map((w) => (
                <li key={w} className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3.5 text-[14.5px] font-semibold leading-5 text-white">
                  <CheckCircle2 className="size-4 shrink-0 text-[var(--brand-fg)]" aria-hidden /> {w}
                </li>
              ))}
            </ul>} />
            <MdCtaButton fallback={<Link href="/contact?topic=org" className="mt-4 flex items-center justify-center gap-2 rounded-full border border-white/20 py-3.5 font-semibold text-white transition hover:border-[color:var(--brand-fg)]">
              <span className="size-2 rounded-full bg-[var(--brand-fg)] shadow-[0_0_10px_var(--brand-fg)]" aria-hidden /> Talk To Sales <ArrowRight className="size-4" />
            </Link>} />
            <a href={SITE.app.login} className="mt-4 flex items-center justify-between rounded-full bg-gradient-to-r from-[#5e6ad2] to-[#7a5ae0] px-6 py-4 font-bold uppercase tracking-[0.12em] text-white shadow-[0_18px_40px_-14px_rgba(94,106,210,0.9)] transition hover:brightness-110">
              Sign In <ArrowUpRight className="size-4" />
            </a>

            {solutions.length > 0 && (
              <div className="mt-10">
                <ColTitle>Solutions</ColTitle>
                <ul className="space-y-2.5">
                  {solutions.map((p) => (
                    <FootLink key={p} href={p}>{pageName(p)}</FootLink>
                  ))}
                </ul>
                <AllPill href="/for-organizations" count={solutions.length} />
              </div>
            )}
          </div>
        </div>

        {/* ───────── Corporate mega-grid ───────── */}
        <div className="mt-16 border-t border-white/10 pt-14">
          <div className="columns-2 gap-x-6 [column-fill:balance] lg:columns-3 lg:gap-x-10 xl:columns-5">
            {CORP_GROUPS.filter((g) => g.pages.length > 0).map((g) => (
              <div key={g.key} className="mb-12 break-inside-avoid">
                <ColTitle>{g.label}</ColTitle>
                <ul className="space-y-2.5">
                  {g.pages.filter((p) => has(p.path)).map((p) => (
                    <FootLink key={p.path} href={p.path}>{pageName(p.path)}</FootLink>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ───────── Bottom bar ───────── */}
      <div className="border-y border-white/10 bg-black/30">
        <div className="mx-auto flex max-w-[1800px] flex-col items-start justify-between gap-5 px-5 py-6 sm:px-10 lg:flex-row lg:items-center">
          <nav aria-label="Footer legal" className="flex flex-wrap items-center gap-x-3 gap-y-2 text-[14.5px] text-white/75">
            <MdLegalLinks
              builtIn={([
                ["privacy", "Privacy", "/privacy-policy"],
                ["terms", "Terms", "/terms-of-service"],
                ["cookies", "Cookies", "/legal/cookie-notice"],
                ["site-map", "Explore All Pages", "/site-map"],
                ["our-other-products", "Our Other Products", "/our-other-products"],
                ["fair-price-guarantee", "Fair Price Guarantee", "/pricing/fair-price-guarantee"],
                ["myiqchecker-overview", "MyIQChecker Overview", "/myiqchecker"],
                ["app-integrations", "App Integrations", "/integrations"],
              ] as const)
                .filter(([, , h]) => has(h))
                .map(([slug, label, href]) => ({ slug, label, href }))}
            />
            <span className="flex items-center gap-3">
              <span className="size-1 rounded-full bg-white/30" aria-hidden />
              <a href={SITE.app.login} className="footer-link hover:text-white">Sign In</a>
            </span>
          </nav>
          <div className="flex flex-wrap items-center gap-4">
            <MdPayments title="We Accept" fallback={<PaymentCards />} marks={{}} />
          </div>
        </div>
      </div>
      <p className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 px-5 py-6 text-center text-[14px] text-white/65">
        <span><MdText part="copyright" builtIn="© {year} MyIQChecker. All Rights Reserved." /></span>
        <span className="font-semibold text-white">
          Made With{" "}
          <a href="https://mengo.si" target="_blank" rel="noopener noreferrer" className="text-[var(--brand-fg)] underline underline-offset-2 hover:text-white">
            mengo.si
          </a>
        </span>
      </p>
      <p className="flex items-center justify-center gap-2 pb-6 text-[12px] text-white/45">
        <BadgeCheck className="size-3.5" aria-hidden /> <MdText part="disclaimer" builtIn="Reports are informational and are not a clinical or diagnostic psychological assessment." />
      </p>
      <ScrollTopButton />
    </footer>
  );
}
