import { toUrl } from "@/lib/urls";
import type { Metadata } from "next";
import Link from "@/components/link";
import "./fair-price.css";
import { Container } from "@/components/ui";
import { FairPriceTable } from "@/components/fair-price-table";
import { COUNTRIES, DISCOUNTS_APPROVED, GDP_SOURCE, TIERS } from "@/content/fair-price";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Fair Price Guarantee",
  description: "How MyIQChecker may adjust pricing by country using GDP per capita, who can apply, and the tier for every country.",
  alternates: { canonical: toUrl("/pricing/fair-price-guarantee") },
};

const Icon = ({ d }: { d: string }) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>
);
const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

const HOW = [
  { icon: "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zM2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20", title: "Based On Your Primary Country", body: "Pricing follows the country where your business or account is primarily based." },
  { icon: "M3 3v18h18M7 15l4-4 3 3 5-6", title: "Linked To GDP Per Capita", body: "Each country is placed in a tier using GDP per capita from the World Bank. Lower-income economies fall into tiers with a larger reduction." },
  { icon: "M9 12l2 2 4-4M12 3l7 4v5c0 4.5-3 8-7 9-4-1-7-4.5-7-9V7z", title: "Verified Before It Applies", body: "A country rate applies only after your country is verified." },
];

/* DRAFT policy text: needs owner approval and legal review before it is relied on. */
const RULES = [
  { icon: "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zM2 12h20", title: "Eligible Countries", body: "Every country in the table can apply. Countries without current GDP data are reviewed individually rather than excluded." },
  { icon: "M3 21h18M5 21V7l7-4 7 4v14", title: "Business Size", body: "How the programme applies to different organization sizes is to be confirmed." },
  { icon: "M9 12l2 2 4-4M12 3l7 4v5c0 4.5-3 8-7 9-4-1-7-4.5-7-9V7z", title: "Country Verification", body: "We confirm your primary country before a rate is applied." },
  { icon: "M2 7h20v12H2zM2 11h20", title: "Billing And Payment", body: "Billing details are expected to match the verified country. Prices are charged in the currency shown at checkout." },
  { icon: "M3 5h18v16H3zM3 10h18M8 3v4M16 3v4", title: "Monthly And Annual Billing", body: "MyIQChecker has no subscriptions: any adjustment would apply to credit purchases. The free trial is already free." },
  { icon: "M12 7v5l3 2M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z", title: "Validity And Changes", body: "Tiers follow updated World Bank data, so a country's tier can change. Any change will be published on this page." },
  { icon: "M9 9l6 6M15 9h.01M9 15h.01M20 12l-8 8-9-9V3h8z", title: "Combining Offers", body: "Whether a country rate can be combined with other offers is to be confirmed." },
  { icon: "M12 3v18M5 7h14", title: "Fair Use", body: "A rate obtained with inaccurate information can be withdrawn. We would tell you first and let you correct the details." },
];

const STEPS = [
  { title: "Choose What You Need", body: "Pick a single test, a 3-pack or an organization credit pool." },
  { title: "Find Your Primary Country", body: "Look it up in the table below to see its tier." },
  { title: "Share Your Details", body: "Tell us your primary country and, for organizations, your business name." },
  { title: "Request Verification", body: "Contact the MyIQChecker team to start a review." },
  { title: "Receive Confirmation", body: "We confirm your tier and the rate once rates are published." },
  { title: "Rate Applied", body: "The approved rate is applied to your credit purchase at checkout." },
];

export default function Page() {
  const counts = TIERS.map((t) => ({ t, n: COUNTRIES.filter((c) => c.tier === t.id).length }));
  const rate = (t: (typeof TIERS)[number]) => (t.id === "review" ? "Case By Case" : t.discount === 0 ? "List Price" : DISCOUNTS_APPROVED && t.discount != null ? `${t.discount}% Off` : "Rate To Be Confirmed");
  const band = (t: (typeof TIERS)[number]) => (t.minGdp == null && t.maxGdp == null ? "No current GDP data" : t.maxGdp == null ? `${usd.format(t.minGdp!)} and above` : t.minGdp == null ? `Below ${usd.format(t.maxGdp)}` : `${usd.format(t.minGdp)} to ${usd.format(t.maxGdp)}`);
  return (
    <div className="fp-page">
      <section className="fp-hero">
        <div className="fp-orb fp-orb-a" aria-hidden="true" /><div className="fp-orb fp-orb-b" aria-hidden="true" />
        <Container className="fp-hero-grid">
          <div>
            <nav className="fp-crumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link><span aria-hidden="true">/</span><Link href="/pricing">Pricing</Link><span aria-hidden="true">/</span><span aria-current="page">Fair Price Guarantee</span>
            </nav>
            <p className="fp-eyebrow">Pricing Policy</p>
            <h1>Fair Price <em>Guarantee</em></h1>
            <p className="fp-lead">Knowing where you stand should not depend on where your business is based. MyIQChecker plans to adjust pricing by country, using GDP per capita, so people in every economy pay a price that is fair for them.</p>
            <div className="fp-actions">
              <a className="fp-btn fp-btn-primary" href="#discounts">Find Your Country</a>
              <Link className="fp-btn fp-btn-ghost" href="/pricing">View Plans</Link>
            </div>
            <div className="fp-stats">
              <div><b>{COUNTRIES.length}</b><span>Countries Covered</span></div>
              <div><b>{TIERS.length - 1}</b><span>Pricing Tiers</span></div>
              <div><b>{COUNTRIES.filter((c) => c.tier === "review").length}</b><span>Reviewed Individually</span></div>
            </div>
          </div>
          <aside className="fp-snapshot" aria-label="Countries per pricing tier">
            <div className="fp-snap-head"><span className="fp-dot" aria-hidden="true" /><b>Pricing Tiers</b><small>By GDP per capita</small></div>
            <ul>
              {counts.map(({ t, n }, i) => (
                <li key={t.id} data-tier={t.id}>
                  <div className="fp-snap-row"><span className="fp-badge" data-tier={t.id}>{t.label}</span><span className="fp-snap-val">{rate(t)}</span></div>
                  <div className="fp-bar" aria-hidden="true"><i style={{ width: `${(n / COUNTRIES.length) * 100}%`, animationDelay: `${0.3 + i * 0.1}s` }} /></div>
                  <small>{n} countries</small>
                </li>
              ))}
            </ul>
            <p className="fp-snap-foot">Source: World Bank, data updated {GDP_SOURCE.fetchedAt}</p>
          </aside>
        </Container>
      </section>

      <section className="fp-sec"><Container>
        <div className="fp-head"><p className="fp-eyebrow">How It Works</p><h2>How Country-Based Pricing Works</h2><p>Your tier is set by the economy your business operates in, and confirmed before it is applied.</p></div>
        <div className="fp-cards">
          {HOW.map((c) => (
            <div key={c.title} className="fp-card"><span className="fp-ico"><Icon d={c.icon} /></span><h3>{c.title}</h3><p>{c.body}</p></div>
          ))}
        </div>
        <div className="fp-tiers">
          {counts.map(({ t, n }) => (
            <div key={t.id} className="fp-tier" data-tier={t.id}>
              <span className="fp-badge" data-tier={t.id}>{t.label}</span>
              <b>{rate(t)}</b><small>{band(t)}</small><small>{n} countries</small>
            </div>
          ))}
        </div>
      </Container></section>

      <section className="fp-sec"><Container>
        <div className="fp-head"><p className="fp-eyebrow">Eligibility</p><h2>Eligibility And Rules</h2><p>Simple rules that keep pricing fair for every customer.</p></div>
        <div className="fp-rules">
          {RULES.map((r) => (
            <div key={r.title} className="fp-rule"><span className="fp-ico"><Icon d={r.icon} /></span><div><h3>{r.title}</h3><p>{r.body}</p></div></div>
          ))}
        </div>
      </Container></section>

      <section className="fp-sec"><Container>
        <div className="fp-head"><p className="fp-eyebrow">How To Apply</p><h2>Apply In Six Simple Steps</h2></div>
        <ol className="fp-steps">
          {STEPS.map((s, i) => (
            <li key={s.title} className="fp-step"><span className="fp-n">{i + 1}</span><div><h3>{s.title}</h3><p>{s.body}</p></div></li>
          ))}
        </ol>
        <div className="fp-center"><Link className="fp-btn fp-btn-primary" href="/contact">Request Verification</Link></div>
      </Container></section>

      <section className="fp-sec" id="discounts"><Container>
        <div className="fp-head"><p className="fp-eyebrow">Discount Per Country</p><h2>Find Your Country&apos;s Price</h2><p>Search, filter and sort all {COUNTRIES.length} countries, listed from the lowest GDP per capita to the highest. GDP figures are the latest World Bank value for each country (year shown). Rates show &quot;Rate To Be Confirmed&quot; until they are approved.</p></div>
        <FairPriceTable />
      </Container></section>

      <section className="fp-sec"><Container>
        <div className="fp-cta">
          <div><h2>Questions About Your Country&apos;s Price?</h2><p>Tell us where you are based and we will confirm your tier.</p></div>
          <div className="fp-actions">
            <a className="fp-btn fp-btn-primary" href={SITE.app.start}>Take The Free Test</a>
            <Link className="fp-btn fp-btn-ghost" href="/contact">Talk To Our Team</Link>
          </div>
        </div>
      </Container></section>
    </div>
  );
}
