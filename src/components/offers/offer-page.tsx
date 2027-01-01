import type { ReactNode } from "react";
import { ArrowRight, Check, Minus, Coins, FileCheck2, Infinity as InfinityIcon, Receipt, RotateCcw, Sparkles } from "lucide-react";
import { Breadcrumbs, Button, Container, FaqList } from "@/components/ui";
import Link from "@/components/link";
import { ScrollReveal } from "@/components/fx/scroll-reveal";
import { CustomQuote, Price } from "@/components/price";
import { DEALS_HUB, OFFER_COMMON, pages } from "@/content/corp/deals";
import type { Offer } from "@/content/offers";
import { MAIN_FAQ, TESTIMONIALS } from "@/content/shared";
import { t } from "@/content/deal-texts";
import { BADGE_DAYS } from "@/lib/deal-dates";
import { DEALS_PATH } from "@/lib/nav";
import { offerText } from "@/lib/offer-text";
import { SITE } from "@/lib/site";
import { ByStatus, ClaimCta, OfferCode } from "./offer-claim";
import { FlipCard, Magnetic, OfferDeck } from "./offer-fx";
import { LitHeading, ProductStage, Statement, StepRail, StickyCta, Tour, type TourItem } from "./offer-landing";
import { Question, ReportSheet, type MockTexts } from "./offer-mock";
import { OfferSavings } from "./offer-savings";
import { LeadScene, OfferStatus, RelatedOffers, SeasonalDeals } from "./seasonal-deals";
import "./offers.css";
import "./landing.css";

/** What the product is, in the home page's own words. */
const SKILLS = [
  { id: "pattern", href: "/cognitive-skills/pattern-recognition" },
  { id: "abstract", href: "/cognitive-skills/abstract-reasoning" },
  { id: "symmetry", href: "/cognitive-skills/symmetry-perception" },
  { id: "sequence", href: "/cognitive-skills/visual-sequencing" },
] as const;
const STEPS = ["signup", "trial", "preview", "unlock", "retake"];
const JOURNEYS = [
  { id: "individual", href: "/for-individuals", points: ["trial", "payPerTest", "fresh"] },
  { id: "organization", href: "/for-organizations", points: ["pools", "invites", "branded"] },
];
/** One icon per terms card: the offer's own perk first, then OFFER_COMMON.terms */
const TERM_ICONS = [Sparkles, Coins, FileCheck2, Receipt, InfinityIcon, RotateCcw];

/** Published testimonials (content/shared.ts, verbatim) shown on offer pages */
const QUOTES: string[] = ["Tomás L.", "Mei C.", "Rin O."];

/** The two buttons that close a section: the main action in the offer's colours and one step to read more. */
function Actions({ go, more }: { go: ReactNode; more?: { href: string; label: string } }) {
  return (
    <div className="cn-cta">
      <Magnetic>{go}</Magnetic>
      {more && <Magnetic><Button href={more.href} variant="secondary">{more.label}</Button></Magnetic>}
    </div>
  );
}

/** One row of the "why this offer" list: the title is always in view, the text opens on request. */
function More({ title, children }: { title: string; children: ReactNode }) {
  return (
    <details name="why" className="cn-more">
      <summary><h3>{title}</h3><span aria-hidden>+</span></summary>
      <div className="cn-more-in">{children}</div>
    </details>
  );
}

/** The dedicated landing page of one live or upcoming offer: the offer itself, then the whole product. */
export function OfferPageView({ offer }: { offer: Offer }) {
  const page = pages.find((p) => p.slug === offer.slug)!;
  const common = OFFER_COMMON;
  const text = offerText(offer);
  const skill = (id: string) => t(`home.skills.items.${id}.name`);
  const names = [...SKILLS.map((x) => skill(x.id)), t("home.platform.features.report.title"), t("home.platform.features.images.title"), t("footer.section.api-integrations")];
  const texts: MockTexts = {
    composite: t("home.report.composite"), band: t("home.report.band"), scale: t("home.report.scale"), sample: t("home.report.sample"),
    skills: names.slice(0, 4),
    langs: ["English", "हिन्दी", "العربية", "Español", "தமிழ்", "中文"],
    api: { name: t("landing.connect.items.api.name"), hook: t("landing.connect.items.webhooks.name"), events: ["test-completion", "refund", "transfer"].map((e) => t(`footer.page./api-integrations/${e}-event`)) },
  };
  const parts: Omit<TourItem, "name">[] = [
    ...SKILLS.map(({ id, href }, i) => ({ art: id, tag: t("home.skills.label", { number: i + 1 }), title: skill(id), text: t(`home.skills.items.${id}.text`), href, cta: t("home.skills.learnMore") })),
    { art: "report", tag: t("home.results.eyebrow"), title: t("home.results.title"), text: t("home.platform.features.report.text"), href: "/sample-report", cta: t("home.results.sampleCta") },
    { art: "language", tag: t("home.language.eyebrow"), title: t("home.language.title"), text: t("home.platform.features.images.text"), href: "/platform/picture-based-questions", cta: t("home.language.cta") },
    { art: "api", tag: t("footer.section.api-integrations"), title: t("home.org.features.api.title"), text: t("client.home.orgFlow.nodes.hook.text"), href: "/api-integrations", cta: t("home.skills.learnMore") },
  ];
  const tour = parts.map((p, i) => ({ ...p, name: names[i] }));
  const row = (k: string) => t(`pricing.compare.rows.${k}`);
  const plans = [
    { id: "trial", price: t("home.pricing.plans.trial.coin"), points: [t("home.hero.facts.length"), t("home.hero.facts.noCard")], go: <ByStatus slug={offer.slug} live={<Button href={SITE.app.start} variant="secondary">{t("home.pricing.plans.trial.cta")}</Button>} other={<Button href="/free-sample-test" variant="secondary">{t("home.hero.sampleQuestions")}</Button>} /> },
    { id: "single", price: <Price item="single" />, points: [row("report"), row("compareAttempts"), row("payPerTest")], go: <ClaimCta slug={offer.slug} plan="single" className="of-plan-go" /> },
    { id: "pack", price: <Price item="pack" />, points: [row("report"), ...common.compare.filter((r) => !r.single).map((r) => r.label)], go: <ClaimCta slug={offer.slug} plan="pack" className="of-plan-go" /> },
    { id: "org", price: t("home.pricing.plans.org.price"), points: ["pooledCredits", "brandedReports", "inviteLinks", "roles"].map(row), go: <Button href="/contact?topic=org" variant="secondary">{t("home.pricing.plans.org.cta")}</Button> },
  ];
  const buy = <ClaimCta slug={offer.slug} className="cn-go of-foil" />;
  const goTo = (href: string, label: string) => <Link href={href} className="cn-go of-foil">{label} <ArrowRight className="size-5 rtl:rotate-180" aria-hidden /></Link>;
  // An offer that has not started leads to the sample questions, not into the sign-up
  const trial = <ByStatus slug={offer.slug} live={goTo(SITE.app.start, t("home.hero.startTest"))} other={goTo("/free-sample-test", t("home.hero.sampleQuestions"))} />;
  const cell = (yes: boolean) => {
    const Icon = yes ? Check : Minus;
    return (
      <>
        <Icon className={`mx-auto size-5 ${yes ? "text-(--of-a)" : "text-muted"}`} aria-hidden />
        <span className="sr-only">{(yes ? common.plans.included : common.plans.notIncluded).label}</span>
      </>
    );
  };
  return (
    <div className="of cn" data-offer={offer.theme}>
      <section className="cn-hero">
        <Container className="cn-crumbs">
          <Breadcrumbs items={[{ label: t("nav.item.pricing"), href: "/pricing" }, { label: t("footer.group.deals"), href: DEALS_PATH }, { label: text.name }]} />
        </Container>
        <Container className="cn-hero-grid">
          <div className="cn-lockup">
            <p><span className="cn-badge of-foil">{text.badge}</span></p>
            <h1 className="cn-h1"><span className="cn-ink">{text.title}</span></h1>
            {text.discount && <p className="of-discount">{text.discount}</p>}
            <p className="cn-lead">{page.intro}</p>
            <OfferStatus slug={offer.slug} />
            <OfferCode slug={offer.slug} />
            <div className="cn-actions">
              <Magnetic><ClaimCta slug={offer.slug} className="cn-go of-foil" /></Magnetic>
              <Magnetic><Button href="#of-plans" variant="secondary">{t("deals.seePricing")}</Button></Magnetic>
            </div>
            <ul className="cn-facts">
              {["length", "noCard", "lifetime"].map((k) => <li key={k}><Check className="size-4" aria-hidden />{t(`home.hero.facts.${k}`)}</li>)}
            </ul>
          </div>
          <ProductStage texts={texts} theme={offer.theme} badge={text.badge} pack={common.plans.pack.label} />
        </Container>
      </section>
      <StickyCta slug={offer.slug} />

      <Container className="of-body">
        <section className="cn-sec" aria-labelledby="of-skills">
          <LitHeading id="of-skills" eyebrow={t("home.skills.eyebrow")} title={t("home.skills.title")} note={t("home.skills.lead")} />
          <Tour items={tour} texts={texts} />
          <Actions go={trial} more={{ href: "/sample-report", label: t("home.results.sampleCta") }} />
        </section>

        <section className="cn-sec" aria-labelledby="of-how">
          <LitHeading id="of-how" eyebrow={t("home.process.eyebrow")} title={t("home.process.title")} />
          <StepRail steps={STEPS.map((id) => ({ title: t(`home.process.steps.${id}.title`), text: t(`home.process.steps.${id}.text`) }))} />
          <Actions go={trial} more={{ href: "/how-it-works", label: t("home.skills.learnMore") }} />
        </section>

        <section className="cn-sec" aria-labelledby="of-plans">
          <LitHeading id="of-plans" eyebrow={t("home.pricing.eyebrow")} title={t("home.pricing.title")} note={t("home.pricing.lead")} />
          <ul className="cn-plans cn-swipe">
            {plans.map((p, i) => (
              <ScrollReveal as="li" key={p.id} delay={i * 80}>
                <article className="cn-plan" data-pick={p.id === "pack"}>
                  <h3>{t(`home.pricing.plans.${p.id}.title`)}</h3>
                  {p.id === "pack" && <span className="cn-plan-tag of-foil">{text.badge}</span>}
                  <p className="cn-plan-price">{p.price}</p>
                  <p className="cn-plan-text">{t(`home.pricing.plans.${p.id}.text`)}</p>
                  <ul>{p.points.map((x) => <li key={x}><Check className="size-4" aria-hidden />{x}</li>)}</ul>
                  {p.id === "org" && <p className="cn-plan-quote"><CustomQuote /></p>}
                  {p.go}
                </article>
              </ScrollReveal>
            ))}
          </ul>
          <p className="cn-note text-center text-sm">{t("home.pricing.note")}</p>
          <div className="mt-8"><OfferSavings slug={offer.slug} pack={common.plans.pack.label} /></div>
        </section>

        <section className="cn-sec" aria-labelledby="of-terms" data-theme-offer={offer.theme}>
          <LitHeading id="of-terms" title={t("deals.termsTitle")} note={t("deals.flipHint")} />
          <div className="of-flips cn-swipe">
            {[page.perk, ...common.terms].map((c, i) => { const Icon = TERM_ICONS[i]; return <FlipCard key={c.title} title={c.title} text={c.text} icon={<Icon className="size-6" strokeWidth={1.8} />} />; })}
          </div>
          <div className="cn-why">
            <div className="min-w-0"><OfferDeck points={page.keyPoints ?? []} theme={offer.theme} /></div>
            <div className="min-w-0">
              <h2 id="of-why" className="cn-sub">{t("deals.whyTitle")}</h2>
              {page.sections.map((s) => (
                <More key={s.heading} title={s.heading}>
                  {s.paragraphs.map((p) => <p key={p}>{p}</p>)}
                  {s.bullets && <ul>{s.bullets.map((b) => <li key={b}><Check className="size-4" aria-hidden />{b}</li>)}</ul>}
                </More>
              ))}
              <More title={t("deals.compareTitle")}>
                <div className="of-table">
                  <table>
                    <thead>
                      <tr>
                        <td />
                        <th scope="col">{common.plans.single.label}<Price item="single" className="of-price" /></th>
                        <th scope="col" className="of-pick"><bdi>{common.plans.pack.label}</bdi><Price item="pack" className="of-price" /></th>
                      </tr>
                    </thead>
                    <tbody>
                      {common.compare.map((r) => (
                        <tr key={r.label}>
                          <th scope="row">{r.label}</th>
                          <td>{cell(r.single)}</td>
                          <td className="of-pick">{cell(r.pack)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </More>
              <More title={t("deals.stepsTitle")}>
                <ol>{common.steps.map((c, i) => <li key={c.title}><b>{i + 1}</b><span><strong>{c.title}</strong><br />{c.text}</span></li>)}</ol>
              </More>
            </div>
          </div>
          <Actions go={buy} more={{ href: DEALS_PATH, label: t("deals.allDeals") }} />
        </section>

        <section className="cn-sec" aria-labelledby="of-for">
          <LitHeading id="of-for" eyebrow={t("home.journeys.eyebrow")} title={t("home.journeys.title")} note={t("home.journeys.lead")} />
          <div className="cn-two cn-swipe">
            {JOURNEYS.map(({ id, href, points }) => (
              <ScrollReveal key={id}>
                <article className="cn-who">
                  <div className="cn-who-view">{id === "individual" ? <ReportSheet texts={texts} /> : <Question kind="abstract" />}</div>
                  <div className="cn-who-copy">
                  <p className="cn-eyebrow">{t(`home.journeys.${id}.tag`)}</p>
                  <h3>{t(`home.journeys.${id}.title`)}</h3>
                  <p>{t(`home.journeys.${id}.text`)}</p>
                  <ul>{points.map((k) => <li key={k}><Check className="size-4" aria-hidden />{t(`home.journeys.${id}.points.${k}`)}</li>)}</ul>
                  <Link href={href}>{t(`home.journeys.${id}.cta`)}</Link>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </section>

        <section className="cn-sec" aria-labelledby="of-people">
          <LitHeading id="of-people" eyebrow={t("home.testimonials.eyebrow")} title={t("home.testimonials.title")} />
          <ul className="cn-cards cn-swipe">
            {TESTIMONIALS.filter((x) => QUOTES.includes(x.name)).map((x, i) => (
              <ScrollReveal as="li" key={x.name} delay={i * 90}>
                <figure className="cn-quote"><blockquote>{x.quote}</blockquote><figcaption><i aria-hidden>{x.name.charAt(0)}</i><span><b>{x.name}</b>{x.role}</span></figcaption></figure>
              </ScrollReveal>
            ))}
          </ul>
          <Actions go={trial} />
        </section>

        <section className="cn-sec" aria-labelledby="of-faq">
          <div className="cn-ask">
            <div>
              <LitHeading id="of-faq" title={t("home.faq.title")} />
            <Actions go={buy} more={{ href: "/faq", label: t("home.faq.allCta") }} />
            </div>
            <div className="cn-faq"><FaqList faqs={[...(page.faqs ?? []), ...MAIN_FAQ.slice(0, 4)]} /></div>
          </div>
        </section>

        <section className="cn-sec" aria-labelledby="of-related" data-theme-offer={offer.theme}>
          <LitHeading id="of-related" title={t("deals.relatedTitle")} />
          <RelatedOffers slug={offer.slug} />
        </section>

        <section className="cn-sec" aria-labelledby="of-cta-h">
          <Statement>
            <h2 id="of-cta-h"><span className="cn-ink">{text.title}</span></h2>
            <p>{text.description}</p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Magnetic><ClaimCta slug={offer.slug} className="cn-go of-foil" /></Magnetic>
              <Magnetic><Button href={DEALS_PATH} variant="secondary">{t("deals.allDeals")}</Button></Magnetic>
            </div>
          </Statement>
        </section>
      </Container>
    </div>
  );
}

/** The Deals & Offers page: every live and upcoming offer, nothing else. */
export function DealsHubView() {
  const hub = DEALS_HUB;
  const title = t("footer.group.deals");
  return (
    <div className="of">
      <section className="of-hero">
        <Container className="grid items-center gap-10 py-10 sm:py-14 lg:grid-cols-[1.25fr_1fr]">
          <div className="min-w-0">
            <Breadcrumbs items={[{ label: t("nav.item.pricing"), href: "/pricing" }, { label: title }]} />
            <h1 className="mt-6 text-3xl font-bold leading-tight tracking-tight sm:text-5xl">{title}</h1>
            <p className="mt-4 max-w-2xl text-lg leading-8 text-ink-2">{hub.intro}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Magnetic><Button href="/pricing">{t("deals.seePricing")}</Button></Magnetic>
            </div>
          </div>
          <LeadScene pack={OFFER_COMMON.plans.pack.label} />
        </Container>
      </section>
      <Container className="pb-16 pt-6"><SeasonalDeals badgeDays={BADGE_DAYS} /></Container>
    </div>
  );
}
