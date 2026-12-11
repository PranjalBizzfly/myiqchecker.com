"use client";

import Link from "next/link";
import type { MouseEvent } from "react";
import { SITE } from "@/lib/site";
import { FooterBottom } from "@/components/footer-bottom";

/* Footer for /myiqchecker. Every link goes to a section on this page or an existing route.
   Social icons only for the profiles listed as confirmed in site.ts (X and LinkedIn). */

type L = { label: string; href: string };
const COLS: { title: string; links: L[] }[] = [
  { title: "Product", links: [{ label: "Features", href: "#mq-showcase" }, { label: "How It Works", href: "#mq-engine" }, { label: "Pricing", href: "#mq-pricing" }, { label: "Deals & Offers", href: "/pricing#deals" }, { label: "Free Sample Test", href: "/free-sample-test" }] },
  { title: "Company", links: [{ label: "About Us", href: "/about" }, { label: "Contact Us", href: "/contact" }, { label: "Awards & Recognition", href: "/recognition" }] },
  { title: "Resources", links: [{ label: "FAQ", href: "#mq-faq" }, { label: "Help Centre", href: "/help" }, { label: "Sample Report", href: "/sample-report" }, { label: "The Science", href: "/science" }] },
  { title: "Legal", links: [{ label: "Privacy Policy", href: "/privacy-policy" }, { label: "Terms & Conditions", href: "/terms-of-service" }, { label: "Refund Policy", href: "/refund-policy" }, { label: "Fair Price Guarantee", href: "/pricing/fair-price-guarantee" }] },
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
            <a href="#mq-top" className="mq-f-logo" onClick={(e) => toSection(e, "#mq-top")} aria-label="MyIQChecker, back to top"><span className="mq-mark">iq</span><span>MyIQChecker</span></a>
            <p className="mq-f-desc">Image-based, language-independent IQ assessment for individuals and the organizations that test them.</p>
            <div className="mq-f-actions">
              <a className="mq-btn mq-btn-primary" href={SITE.app.signup}>Create Account</a>
              <a className="mq-btn mq-btn-ghost" href={SITE.app.login}>Sign In</a>
            </div>
            <div className="mq-f-social">
              <a href={SITE.social.twitter} target="_blank" rel="noopener noreferrer" aria-label="MyIQChecker on X"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M17.6 4h2.7l-5.9 6.8L21.3 20h-5.4l-4.3-5.6L6.7 20H4l6.3-7.2L3.7 4h5.5l3.9 5.1L17.6 4zm-1 14.4h1.5L8.3 5.5H6.7l9.9 12.9z" fill="currentColor" /></svg></a>
              <a href={SITE.social.linkedin} target="_blank" rel="noopener noreferrer" aria-label="MyIQChecker on LinkedIn"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M6.9 8.6H4.1V20h2.8V8.6zM5.5 4a1.6 1.6 0 1 0 0 3.3 1.6 1.6 0 0 0 0-3.3zM20 13.4c0-3-1.6-4.9-4.2-4.9-1.4 0-2.4.8-2.8 1.5V8.6h-2.7V20H13v-6c0-1.5.6-2.6 2-2.6 1.3 0 1.9 1 1.9 2.6v6H20v-6.6z" fill="currentColor" /></svg></a>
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
