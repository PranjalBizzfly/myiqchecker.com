"use client";

import Link from "@/components/link";
import type { MouseEvent } from "react";
import { SITE } from "@/lib/site";
import { SOCIAL_LINKS, SocialIcon } from "@/components/social-links";
import { LogoMark } from "@/components/logo";
import { FooterBottom } from "@/components/footer-bottom";

/* Footer for /myiqchecker. Every link goes to a section on this page or an existing route.
   Social icons appear for each profile with an address in site.ts. */

type L = { label: string; href: string };
/** Columns follow the header's menus (lib/nav.ts); # links open the matching part of this page. */
const COLS: { title: string; links: L[] }[] = [
  { title: "Individuals", links: [{ label: "How It Works", href: "#mq-engine" }, { label: "Free Sample Test", href: "/free-sample-test" }, { label: "Sample Report", href: "/sample-report" }] },
  { title: "Learn", links: [{ label: "Features", href: "#mq-showcase" }, { label: "The Science", href: "/science" }] },
  { title: "Resources", links: [{ label: "Help Centre", href: "/help" }, { label: "FAQ", href: "#mq-faq" }, { label: "Privacy Policy", href: "/privacy-policy" }, { label: "Terms & Conditions", href: "/terms-of-service" }, { label: "Refund Policy", href: "/refund-policy" }, { label: "About", href: "/about" }, { label: "Contact Us", href: "/contact" }, { label: "Awards & Recognition", href: "/recognition" }] },
  { title: "Pricing", links: [{ label: "Pricing", href: "#mq-pricing" }, { label: "Deals & Offers", href: "/pricing/deals_and_offers" }, { label: "Fair Price Guarantee", href: "/pricing/fair-price-guarantee" }] },
];

const toSection = (e: MouseEvent<HTMLAnchorElement>, hash: string) => {
  const el = document.getElementById(hash.slice(1));
  if (!el) return;
  e.preventDefault();
  el.scrollIntoView({ behavior: "smooth", block: "start" });
  history.replaceState(null, "", hash);
};

export function MqFooter() {
  return (
    <footer className="mq-f on-panel" aria-label="MyIQChecker overview footer">
      <div className="mq-f-glow" aria-hidden="true" />
      <div className="mq-wrap mq-f-in">
        <div className="mq-f-top">
          <div>
            <a href="#mq-top" className="mq-f-logo" onClick={(e) => toSection(e, "#mq-top")} aria-label="MyIQChecker, back to top"><LogoMark /><span>MyIQChecker</span></a>
            <p className="mq-f-desc">Image-based, language-independent IQ assessment for individuals and the organizations that test them.</p>
            <div className="mq-f-actions">
              <a className="mq-btn mq-btn-primary" href={SITE.app.signup}>Create Account</a>
              <a className="mq-btn mq-btn-ghost" href={SITE.app.login}>Sign In</a>
            </div>
            <div className="mq-f-social">
              {SOCIAL_LINKS.map((s) => (
                <a key={s.network} href={s.url ?? undefined} {...(s.network === "email" ? {} : { target: "_blank", rel: "noopener noreferrer" })} aria-label={s.network === "email" ? s.label : `MyIQChecker on ${s.label}`} data-network={s.network} className="social-icon"><SocialIcon name={s.network} className="size-[18px]" /></a>
              ))}
            </div>
          </div>
          <nav className="mq-f-cols" aria-label="MyIQChecker overview links">
            {COLS.map((c) => (
              <div key={c.title}>
                <h3>{c.title}</h3>
                <ul>
                  {c.links.map((l) => (
                    <li key={l.label}>{l.href.startsWith("#") ? <a href={l.href} onClick={(e) => toSection(e, l.href)}>{l.label}</a> : <Link href={l.href}>{l.label}</Link>}</li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
        <div className="mq-f-bar">
          <div>
            <Link href="/">Main Website</Link>
            <Link href="/integrations">App Integrations</Link>
            <Link href="/site-map">All Pages</Link>
            <a href="#mq-top" onClick={(e) => toSection(e, "#mq-top")}>Back To Top ↑</a>
          </div>
        </div>
        <FooterBottom />
      </div>
    </footer>
  );
}
