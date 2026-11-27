import Link from "next/link";
import { SITE } from "@/lib/site";
import { Logo } from "./logo";
import { pageName, sectionEntries } from "@/content";
import { SECTION_ORDER, SECTIONS } from "@/content/sections";
import { CORP_GROUPS } from "@/content/corp";

const PER_SECTION = 8;

const COLUMNS = [
  {
    title: "Product",
    links: [
      ["How It Works", "/how-it-works"],
      ["Free Sample Test", "/free-sample-test"],
      ["Sample Report", "/sample-report"],
      ["Pricing", "/pricing"],
      ["Science", "/science"],
      ["Platform", "/platform"],
    ],
  },
  {
    title: "Solutions",
    links: [
      ["For Individuals", "/for-individuals"],
      ["Individuals", "/individuals"],
      ["For Organizations", "/for-organizations"],
      ["Organizations", "/organizations"],
      ["Credits", "/credits"],
      ["API Integrations", "/api-integrations"],
      ["Results", "/results"],
      ["Compare", "/compare"],
    ],
  },
  {
    title: "Resources",
    links: [
      ["Learn", "/learn"],
      ["Cognitive Skills", "/cognitive-skills"],
      ["Guides", "/guides"],
      ["Help", "/help"],
      ["FAQ", "/faq"],
      ["Site Map", "/site-map"],
    ],
  },
  {
    title: "Company",
    links: [
      ["About", "/about"],
      ["Contact", "/contact"],
      ["Sales", "/contact/sales"],
      ["Privacy Policy", "/privacy-policy"],
      ["Terms Of Service", "/terms-of-service"],
      ["Refund Policy", "/refund-policy"],
      ["Legal", "/legal"],
    ],
  },
  {
    title: "Popular Guides",
    links: [
      ["How To Prepare For An Online IQ Test", "/guides/how-to-prepare-for-an-online-iq-test"],
      ["Pacing A 20-Minute Test", "/guides/pacing-a-20-minute-test"],
      ["Handling Hard Questions", "/guides/handling-hard-questions"],
      ["Reading Your Report Step By Step", "/guides/reading-your-report-step-by-step"],
      ["Deciding Whether To Retake", "/guides/deciding-whether-to-retake"],
      ["Using Cognitive Assessments Responsibly In Hiring", "/guides/using-cognitive-assessments-responsibly-in-hiring"],
    ],
  },
  {
    title: "Skills & Credits",
    links: [
      ["Pattern Recognition", "/cognitive-skills/pattern-recognition"],
      ["Abstract Reasoning", "/cognitive-skills/abstract-reasoning"],
      ["Working Memory", "/cognitive-skills/working-memory"],
      ["How Credits Work", "/credits/how-credits-work"],
      ["Credits Never Expire", "/credits/credits-never-expire"],
      ["Webhooks Overview", "/api-integrations/webhooks-overview"],
    ],
  },
] as const;

export function Footer() {
  return (
    <footer className="midnight on-panel relative isolate overflow-hidden border-t border-white/10 text-white/80">
      {/* fine grid texture */}
      <div className="pointer-events-none absolute inset-0 -z-10 opacity-[0.07] [background-image:linear-gradient(rgba(255,255,255,.6)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.6)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:linear-gradient(to_bottom,black,transparent)]" aria-hidden />
      <div className="mx-auto max-w-[97.5rem] px-4 pt-16 sm:px-6">
        {/* CTA strip */}
        <div className="glass mb-14 flex flex-col items-start justify-between gap-6 rounded-3xl p-6 sm:flex-row sm:items-center sm:p-8">
          <div>
            <p className="font-display text-2xl font-bold text-white">Explore the science of your intelligence.</p>
            <p className="mt-1 text-sm text-white/65">20 picture-based questions · 20 minutes · no card needed</p>
          </div>
          <a href={SITE.app.start} className="inline-flex shrink-0 items-center rounded-full bg-white px-5 py-3 text-sm font-semibold text-panel transition hover:bg-white/90">Take free test</a>
        </div>
        <div className="grid gap-10 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7">
          <div>
            <Logo light />
            <p className="mt-4 max-w-xs text-sm leading-6">{SITE.tagline}</p>
            <p className="mt-4 text-sm">
              <a href={`mailto:${SITE.email.hello}`} className="hover:text-white">
                {SITE.email.hello}
              </a>
              <br />
              <span className="text-white/60">{SITE.hours}</span>
            </p>
          </div>
          {COLUMNS.map((col) => (
            <div key={col.title}>
              <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-white/50">{col.title}</h2>
              <ul className="mt-4 space-y-2.5 text-sm">
                {col.links.map(([label, href]) => (
                  <li key={href}>
                    <Link href={href} className="footer-link transition-colors hover:text-white">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <nav aria-label="All topics" className="mt-14 border-t border-white/10 pt-10">
          <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-white/50">Explore All Topics</h2>
          <div className="mt-6 grid gap-x-8 gap-y-10 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
            {SECTION_ORDER.map((key) => {
              const entries = sectionEntries(key);
              return (
                <div key={key}>
                  <h3 className="text-sm font-semibold text-white">
                    <Link href={`/${key}`} className="hover:underline">{SECTIONS[key].label}</Link>
                  </h3>
                  <ul className="mt-3 space-y-2 text-sm">
                    {entries.slice(0, PER_SECTION).map((e) => (
                      <li key={e.path}>
                        <Link href={e.path} className="footer-link transition-colors hover:text-white">{e.title}</Link>
                      </li>
                    ))}
                    {entries.length > PER_SECTION && (
                      <li>
                        <Link href={`/${key}`} className="font-medium text-panel-accent hover:underline">
                          View all {entries.length} →
                        </Link>
                      </li>
                    )}
                  </ul>
                </div>
              );
            })}
          </div>
        </nav>
        <nav aria-label="Company, business and ecosystem" className="mt-14 border-t border-white/10 pt-10">
          <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-white/50">Company, Business &amp; Ecosystem</h2>
          <div className="mt-6 grid gap-x-8 gap-y-10 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-5">
            {CORP_GROUPS.filter((g) => g.pages.length > 0).map((g) => (
              <div key={g.key}>
                <h3 className="text-sm font-semibold text-white">
                  <Link href={g.href} className="hover:underline">{pageName(g.href) ?? g.label}</Link>
                </h3>
                <ul className="mt-3 space-y-2 text-sm">
                  {g.pages.map((p) => (
                    <li key={p.path}>
                      <Link href={p.path} className="footer-link transition-colors hover:text-white">{p.navLabel}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </nav>
        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-6 text-xs text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 MyIQChecker. All rights reserved. Reports available in English. More languages coming.</p>
          <div className="flex gap-4">
            <a href={SITE.social.twitter} rel="noopener noreferrer" target="_blank" className="hover:text-white">
              Twitter
            </a>
            <a href={SITE.social.linkedin} rel="noopener noreferrer" target="_blank" className="hover:text-white">
              LinkedIn
            </a>
          </div>
        </div>
        <p className="mt-4 pb-10 text-xs text-white/50">
          MyIQChecker reports are informational and are not a clinical or diagnostic psychological assessment.
        </p>
      </div>
    </footer>
  );
}
