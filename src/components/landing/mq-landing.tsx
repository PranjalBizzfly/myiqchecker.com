"use client";

import Link from "next/link";
import { Price } from "@/components/price";
import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { ArrowRight, Check, Sparkles } from "lucide-react";
import { SITE } from "@/lib/site";
import { MAIN_FAQ } from "@/content/shared";
import { FaqList } from "@/components/ui";
import { MqScene } from "./mq-scene";
import { MqPopup } from "./mq-popup";
import { MqFooter } from "./mq-footer";
import { Reveal, Tilt, Typed, Zoom, scrollToId } from "./mq-bits";

/* /myiqchecker: every fact below comes from the site's own pages (pricing, science, how-it-works, results,
   for-organizations, faq). Panels that are not real screenshots are labelled "Illustrative" and carry no scores. */

const Btn = ({ children, onClick, href, kind = "primary", lg = false }: { children: ReactNode; onClick?: () => void; href?: string; kind?: "primary" | "ghost"; lg?: boolean }) => {
  const cls = `mq-btn mq-btn-${kind}${lg ? " mq-btn-lg" : ""}`;
  const inner = <>{children}{kind === "primary" && <ArrowRight size={16} aria-hidden />}</>;
  if (!href) return <button type="button" className={cls} onClick={onClick}>{inner}</button>;
  return href.startsWith("http") ? <a className={cls} href={href}>{inner}</a> : <Link className={cls} href={href}>{inner}</Link>;
};

function Head({ kicker, title, accent, lead, center }: { kicker: string; title: string; accent?: string; lead?: string; center?: boolean }) {
  return (
    <Reveal className={`mq-head${center ? " mq-head-c" : ""}`}>
      <span className="mq-kicker"><i />{kicker}</span>
      <h2 className="mq-h2"><Typed text={title} accent={accent} /></h2>
      {lead && <p className="mq-lead">{lead}</p>}
    </Reveal>
  );
}

/** A call to action after a major section. Wording differs each time. */
function Strip({ title, text, primary, secondary }: { title: string; text: string; primary: { label: string; href?: string; onClick?: () => void }; secondary?: { label: string; href?: string; onClick?: () => void } }) {
  return (
    <Reveal className="mq-strip">
      <div><h3>{title}</h3><p>{text}</p></div>
      <div className="mq-strip-actions">
        <Btn {...primary}>{primary.label}</Btn>
        {secondary && <Btn kind="ghost" {...secondary}>{secondary.label}</Btn>}
      </div>
    </Reveal>
  );
}

/* ---------------------------------------------------------------- 1. hero */
function Hero() {
  const ref = useRef<HTMLElement>(null);
  return (
    <section
      id="mq-top"
      ref={ref}
      className="mq-hero midnight on-panel"
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse" || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        ref.current.style.setProperty("--mx", String(((e.clientX - r.left) / r.width - 0.5) * 2));
        ref.current.style.setProperty("--my", String(((e.clientY - r.top) / r.height - 0.5) * 2));
      }}
    >
      <div className="mq-hero-grid" aria-hidden="true" />
      <div className="mq-orb mq-orb-a" aria-hidden="true" /><div className="mq-orb mq-orb-b" aria-hidden="true" />
      <div className="mq-wrap mq-hero-in">
        <div className="mq-hero-copy">
          <Reveal><span className="mq-badge"><span className="mq-dot" /> MyIQChecker · Image-Based IQ Assessment</span></Reveal>
          <h1 className="mq-h1"><Typed text="Know Your Real IQ In" accent="20 Minutes." /></h1>
          <Reveal delay={120}>
            <p className="mq-hero-lead">
              A picture-based, language-independent IQ test with a published scoring formula. Try the free 20-question trial, then unlock a 10-page report with your composite IQ, percentile rank and sub-skill bands. Organizations can test candidates with pooled credits.
            </p>
          </Reveal>
          <Reveal delay={180} className="mq-actions">
            <Btn lg href={SITE.app.start}>Take The Free Test</Btn>
            <Btn lg kind="ghost" onClick={() => scrollToId("mq-showcase")}>Explore The Platform</Btn>
          </Reveal>
          <Reveal delay={240}>
            <ul className="mq-ticks">
              <li><Check size={15} aria-hidden /> No card for the trial</li>
              <li><Check size={15} aria-hidden /> No subscription</li>
              <li><Check size={15} aria-hidden /> Scores normalized to mean 100, SD 15</li>
            </ul>
          </Reveal>
        </div>
        <div className="mq-hero-visual">
          <MqScene className="mq-hero-scene" />
          <div className="mq-holo mq-holo-a" aria-hidden="true"><b>20 Questions</b><small>20 minutes · picture-based</small></div>
          <div className="mq-holo mq-holo-b" aria-hidden="true"><b>10-Page Report</b><small>Composite IQ · percentile · bell curve</small></div>
          <div className="mq-holo mq-holo-c" aria-hidden="true"><b>4 Sub-Skills</b><small>Banded 0 to 4</small></div>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------- 2. ticker */
const TICKER = ["20 Questions", "20 Minutes", "Picture-Based Items", "Language-Independent", "Composite IQ", "Percentile Rank", "Bell Curve Placement", "4 Sub-Skills", "10-Page PDF Report", "Mean 100 · SD 15", "Compare Attempts", "Pay Per Test", "No Subscription", "Credit Pools", "8-Day Credit Return"];
function Ticker() {
  return (
    <div className="mq-ticker" aria-label="What MyIQChecker offers">
      <div className="mq-ticker-track">{[...TICKER, ...TICKER].map((t, i) => <span key={i} aria-hidden={i >= TICKER.length}>{t}</span>)}</div>
    </div>
  );
}

/* ------------------------------------------------------- 3. interactive demo */
const OPTIONS = [90, 0, 270, 180]; // the rule is (row + column) quarter-turns, so the missing tile is 0 degrees
const Arrow = ({ deg }: { deg: number }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" style={{ transform: `rotate(${deg}deg)` }}><path d="M12 3l8 16H4z" fill="currentColor" /></svg>
);

function Demo() {
  const [pick, setPick] = useState<number | null>(null);
  const [seen, setSeen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <section className="mq-sec" id="mq-demo" ref={ref}>
      <div className="mq-wrap">
        <Head kicker="Try one question" title="A picture puzzle," accent="no words needed." lead="Each tile turns a quarter-turn further than the one before it. Which tile completes the grid? This is an illustration of the style of item, not a scored question." />
        <div className="mq-demo">
          <Tilt className="mq-demo-card" max={5}>
            <span className="mq-ill-tag">Illustrative</span>
            <div className="mq-grid3" data-seen={seen} role="img" aria-label="A three by three grid of arrows. Each arrow is turned a quarter-turn more than the one before. The last tile is missing.">
              {Array.from({ length: 9 }, (_, i) => {
                const deg = (((i % 3) + Math.floor(i / 3)) * 90) % 360;
                return <span key={i} className={i === 8 ? "is-missing" : ""} style={{ "--i": i } as React.CSSProperties}>{i === 8 ? (pick !== null ? <Arrow deg={OPTIONS[pick]} /> : "?") : <Arrow deg={deg} />}</span>;
              })}
            </div>
          </Tilt>
          <div className="mq-demo-side">
            <p className="mq-demo-q">Choose the missing tile</p>
            <div className="mq-opts" role="group" aria-label="Answer options">
              {OPTIONS.map((deg, i) => (
                <button key={i} type="button" className="mq-opt" aria-pressed={pick === i} data-state={pick === null ? "" : pick === i ? (deg === 0 ? "ok" : "no") : deg === 0 ? "hint" : ""} onClick={() => setPick(i)} aria-label={`Option ${i + 1}`}>
                  <Arrow deg={deg} />
                </button>
              ))}
            </div>
            <p className="mq-demo-fb" aria-live="polite">
              {pick === null ? "Pick an option to see if it fits." : OPTIONS[pick] === 0 ? "Correct. Row 3 and column 3 add up to four quarter-turns, which is a full turn." : "Not quite. Count the quarter-turns across the third row and down the third column."}
            </p>
            <div className="mq-demo-cta">
              <Btn href={SITE.app.start}>Try The Real Trial</Btn>
              {pick !== null && <button type="button" className="mq-link" onClick={() => setPick(null)}>Reset</button>}
            </div>
            <p className="mq-note">The real trial has 20 questions in 20 minutes and shows a locked overall-score preview.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------- 4. engine (scroll) */
const STAGES = [
  { name: "Take The Test", body: "20 picture-based questions in 20 minutes. Items don't depend on reading or vocabulary in any language, so people from different regions take the same test." },
  { name: "Scoring", body: "Scores are normalized to a mean of 100 and a standard deviation of 15, with a bounded time bonus. The full formula is published on the Science page." },
  { name: "Your Report", body: "A 10-page PDF with your composite IQ, percentile rank, bell curve placement and a band from 0 to 4 for each of four sub-skills." },
  { name: "Compare Attempts", body: "Retake any time. Each attempt uses one credit and draws a fresh randomized set of questions, and you can compare attempts side by side." },
];

function StageVisual({ i }: { i: number }) {
  if (i === 0) return (
    <div className="mq-sv"><div className="mq-sv-row"><b>Question 7 of 20</b><span className="mq-sv-timer"><i /></span></div><div className="mq-grid3 mq-grid3-sm">{Array.from({ length: 9 }, (_, k) => <span key={k} className={k === 8 ? "is-missing" : ""}>{k === 8 ? "?" : <Arrow deg={(((k % 3) + Math.floor(k / 3)) * 90) % 360} />}</span>)}</div></div>
  );
  if (i === 1) return (
    <div className="mq-sv"><b>Normal distribution</b><svg viewBox="0 0 200 90" className="mq-bell" aria-hidden="true"><path d="M5 85C40 85 60 8 100 8s60 77 95 77" fill="none" stroke="currentColor" strokeWidth="2.5" /><path d="M100 8v77" stroke="currentColor" strokeDasharray="3 4" /></svg><div className="mq-sv-row"><span>Mean 100</span><span>SD 15</span></div></div>
  );
  if (i === 2) return (
    <div className="mq-sv"><b>10-page report</b>{["Composite IQ", "Percentile rank", "Bell curve placement", "Sub-skill bands (0 to 4)"].map((t) => <div key={t} className="mq-sv-line"><Check size={14} aria-hidden />{t}</div>)}</div>
  );
  return (
    <div className="mq-sv"><b>Attempt vs attempt</b>{["Attempt 1", "Attempt 2"].map((t, k) => <div key={t} className="mq-bar"><em>{t}</em><i style={{ width: k ? "74%" : "58%" }} /></div>)}<small>Layout only. No scores shown.</small></div>
  );
}

function Engine() {
  const [cur, setCur] = useState(0);
  const arts = useRef<(HTMLElement | null)[]>([]);
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setCur(Number((e.target as HTMLElement).dataset.i))), { rootMargin: "-42% 0px -42% 0px" });
    arts.current.forEach((a) => a && io.observe(a));
    return () => io.disconnect();
  }, []);
  return (
    <section className="mq-sec mq-engine" id="mq-engine">
      <div className="mq-wrap">
        <Head kicker="How the test works" title="From a picture to a" accent="full report." lead="Scroll to follow one attempt through four stages." />
        <div className="mq-engine-grid">
          <div>
          <div className="mq-engine-sticky">
            <div className="mq-engine-stage" data-stage={cur}>
              <span className="mq-ill-tag">Illustrative</span>
              <StageVisual i={cur} />
            </div>
            <ol className="mq-rail" aria-label="Stages">{STAGES.map((s, i) => <li key={s.name} data-on={i === cur}><i />{s.name}</li>)}</ol>
          </div>
          </div>
          <div className="mq-engine-steps">
            {STAGES.map((s, i) => (
              <article key={s.name} data-i={i} ref={(el) => { arts.current[i] = el; }} className="mq-stage" data-on={i === cur}>
                <span className="mq-stage-n">0{i + 1}</span>
                <h3>{s.name}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
        </div>
        <Strip title="Curious about the maths?" text="The scoring formula is published in full." primary={{ label: "Read The Science", href: "/science" }} secondary={{ label: "See How It Works", href: "/how-it-works" }} />
      </div>
    </section>
  );
}

/* --------------------------------------------------------- 5. showcase tabs */
type Tab = { key: string; label: string; title: string; body: string; note: string; rows: [string, string][] };
const TABS: Tab[] = [
  { key: "trial", label: "Free Trial", title: "A free 20-question trial", body: "20 questions, 20 minutes, no card. You see a locked overall-score preview at the end and can unlock the full report whenever you want.", note: "Included for everyone.", rows: [["Questions", "20"], ["Time", "20 minutes"], ["Card needed", "No"]] },
  { key: "report", label: "10-Page Report", title: "A 10-page multi-section report", body: "Composite IQ, percentile rank, bell curve placement and sub-skill bands, as a PDF you can download at any time.", note: "Each paid test includes lifetime access to its report.", rows: [["Format", "PDF"], ["Pages", "10"], ["Access", "Lifetime"]] },
  { key: "skills", label: "Sub-Skills", title: "Four sub-skills, banded 0 to 4", body: "Pattern recognition, abstract reasoning, symmetry and visual sequencing, each with its own band.", note: "Part of the full report.", rows: [["Pattern recognition", "Band 0 to 4"], ["Abstract reasoning", "Band 0 to 4"], ["Symmetry", "Band 0 to 4"], ["Visual sequencing", "Band 0 to 4"]] },
  { key: "compare", label: "Compare Attempts", title: "Retake and compare", body: "Every attempt draws fresh, randomized items. Put attempts side by side to see how they differ.", note: "Each attempt uses one credit.", rows: [["Items", "Fresh each attempt"], ["Credits", "One per attempt"], ["View", "Side by side"]] },
  { key: "pools", label: "Credit Pools", title: "Organization credit pools", body: "Buy credits in bulk into a shared pool. Pool credits never expire and can be split across roles, teams or campaigns.", note: "Organization plan.", rows: [["Pool", "Shared credits"], ["Expiry", "Never"], ["Reserved credit", "Returns after 8 days if unused"]] },
  { key: "invites", label: "Invites & CSV", title: "Candidate invites in bulk", body: "Send invite links, or invite many candidates at once with a CSV. Each invite reserves one credit from your pool.", note: "Organization plan.", rows: [["Invite", "Link per candidate"], ["Bulk", "CSV upload"], ["Reports", "Branded for your organization"]] },
  { key: "roles", label: "Roles", title: "Owner, staff and viewers", body: "Owners control billing, settings and members. Staff invite candidates and view cohorts and reports but never see billing. External cohort viewers see scores and reports only, with no personal data.", note: "Organization plan, with an audit log.", rows: [["Owner", "Billing, settings, members"], ["Staff", "Invites, cohorts, reports"], ["Viewer", "Scores and reports only"]] },
  { key: "api", label: "API & Webhooks", title: "REST API and webhooks", body: "Connect MyIQChecker to your own systems with a REST API and webhooks.", note: "Part of the Pro tier.", rows: [["Interface", "REST API"], ["Events", "Webhooks"], ["Tier", "Pro"]] },
];

function TabPanel({ t }: { t: Tab }) {
  return (
    <div className="mq-panel">
      <div className="mq-chrome"><i /><i /><i /><span>MyIQChecker · {t.label}</span></div>
      <div className="mq-panel-body">
        <b className="mq-panel-title">{t.title}</b>
        {t.rows.map(([k, v]) => <div key={k} className="mq-ill-row"><small>{k}</small><b>{v}</b></div>)}
        <p className="mq-note">Illustrative layout built from documented features. It is not a screenshot.</p>
      </div>
    </div>
  );
}

function Showcase() {
  const [tab, setTab] = useState("trial");
  const t = TABS.find((x) => x.key === tab) ?? TABS[0];
  const onKey = (e: KeyboardEvent) => {
    const i = TABS.findIndex((x) => x.key === tab);
    const n = e.key === "ArrowDown" || e.key === "ArrowRight" ? i + 1 : e.key === "ArrowUp" || e.key === "ArrowLeft" ? i - 1 : null;
    if (n === null) return;
    e.preventDefault();
    const k = TABS[(n + TABS.length) % TABS.length].key;
    setTab(k);
    document.getElementById(`mq-tab-${k}`)?.focus();
  };
  return (
    <section className="mq-sec mq-showcase" id="mq-showcase">
      <div className="mq-wrap">
        <Head kicker="The complete platform" title="Everything in MyIQChecker," accent="one click away." lead="Pick a capability. Each one says which plan it belongs to." />
        <div className="mq-show-grid">
          <div>
          <div className="mq-tabs" role="tablist" aria-label="MyIQChecker features" aria-orientation="vertical" onKeyDown={onKey}>
            {TABS.map((x) => <button key={x.key} id={`mq-tab-${x.key}`} type="button" role="tab" aria-selected={x.key === tab} aria-controls="mq-tabpanel" tabIndex={x.key === tab ? 0 : -1} onClick={() => setTab(x.key)}>{x.label}</button>)}
          </div>
          </div>
          <div id="mq-tabpanel" role="tabpanel" aria-labelledby={`mq-tab-${t.key}`} className="mq-show-stage">
            <div className="mq-show-glow" aria-hidden="true" />
            <div key={t.key} className="mq-show-card">
              <Zoom label={t.title} big={<TabPanel t={t} />}><TabPanel t={t} /></Zoom>
              <div className="mq-show-copy"><h3>{t.title}</h3><p>{t.body}</p><small>{t.note}</small></div>
            </div>
          </div>
        </div>
        <Strip title="See it for yourself" text="The trial takes 20 minutes and needs no card." primary={{ label: "Take The Free Test", href: SITE.app.start }} secondary={{ label: "Preview A Sample Report", href: "/sample-report" }} />
      </div>
    </section>
  );
}

/* ------------------------------------------------------------ 6. connect it */
const CONNECT = [
  { name: "REST API", tag: "Pro tier", body: "Connect MyIQChecker to your own systems." },
  { name: "Webhooks", tag: "Pro tier", body: "Get notified about events instead of polling." },
  { name: "Candidate Invite Links", tag: "Organizations", body: "One link per candidate, each reserving a credit." },
  { name: "Bulk CSV Invites", tag: "Organizations", body: "Invite many candidates at once from a CSV file." },
  { name: "Branded PDF Reports", tag: "Organizations", body: "Reports carry your organization's branding." },
  { name: "Credit Transfers", tag: "Organizations", body: "Send credits to a partner organization by its owner's email." },
];
function Connect() {
  return (
    <section className="mq-sec" id="mq-connect">
      <div className="mq-wrap">
        <Head center kicker="Fits your process" title="Built to connect with" accent="how you already work." lead="The integration options MyIQChecker documents today. No third-party logos are shown because none are claimed." />
        <div className="mq-connect">
          <div className="mq-connect-core" aria-hidden="true"><span>iq</span></div>
          {CONNECT.map((c, i) => (
            <Reveal key={c.name} delay={i * 60}><Tilt className="mq-card"><b>{c.name}</b><em>{c.tag}</em><p>{c.body}</p></Tilt></Reveal>
          ))}
        </div>
        <Strip title="Testing a team?" text="Tell us your volume and we will quote your pool." primary={{ label: "Talk To Sales", href: "/contact?topic=org" }} secondary={{ label: "For Organizations", href: "/for-organizations" }} />
      </div>
    </section>
  );
}

/* ------------------------------------------------------------- 7. workflow */
const FLOW = [
  { n: "Take the free trial", b: "20 questions, 20 minutes, no card." },
  { n: "See the locked preview", b: "A locked overall-score preview at the end." },
  { n: "Unlock your report", b: "Buy a single test or a 3-pack when you are ready." },
  { n: "Read your 10 pages", b: "Composite IQ, percentile, bell curve and sub-skill bands." },
  { n: "Retake and compare", b: "Fresh items each attempt, compared side by side." },
];
function Workflow() {
  const ref = useRef<HTMLOListElement>(null);
  const [p, setP] = useState(0);
  useEffect(() => {
    const f = () => {
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      setP(Math.min(1, Math.max(0, (window.innerHeight * 0.6 - r.top) / r.height)));
    };
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  return (
    <section className="mq-sec" id="mq-workflow">
      <div className="mq-wrap">
        <Head kicker="Step by step" title="From first question to" accent="side-by-side results." />
        <ol className="mq-flow" ref={ref}>
          <span className="mq-flow-line" aria-hidden="true"><i style={{ transform: `scaleY(${p})` }} /></span>
          {FLOW.map((f, i) => (
            <li key={f.n} data-on={p > i / FLOW.length - 0.05}><span className="mq-n">{i + 1}</span><div><h3>{f.n}</h3><p>{f.b}</p></div></li>
          ))}
        </ol>
        <Strip title="Ready for step one?" text="Start with the free trial." primary={{ label: "Start The Trial", href: SITE.app.start }} />
      </div>
    </section>
  );
}

/* ------------------------------------------------------- 8. before / after */
const BEFORE = ["Tests that depend on reading a language", "A score with no explanation of how it was made", "Tracking each attempt by hand", "Chasing candidates who never start"];
const AFTER = ["Picture-based, language-independent items", "A published scoring formula", "Attempts compared side by side", "Unused reserved credits return after 8 days"];
function Compare() {
  const [pos, setPos] = useState(50);
  const box = useRef<HTMLDivElement>(null);
  const drag = useRef(false);
  const set = useCallback((x: number) => { const r = box.current!.getBoundingClientRect(); setPos(Math.min(96, Math.max(4, ((x - r.left) / r.width) * 100))); }, []);
  return (
    <section className="mq-sec" id="mq-compare">
      <div className="mq-wrap">
        <Head center kicker="Before and after" title="A typical manual approach" accent="vs. MyIQChecker." lead="Drag the handle, or use the arrow keys." />
        <Reveal>
          <div className="mq-split" ref={box} onPointerDown={(e) => { drag.current = true; (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId); set(e.clientX); }} onPointerMove={(e) => drag.current && set(e.clientX)} onPointerUp={() => (drag.current = false)} onPointerCancel={() => (drag.current = false)}>
            <div className="mq-side mq-after"><span className="mq-side-tag">With MyIQChecker</span><ul>{AFTER.map((a) => <li key={a}><span className="mq-ok"><Check size={13} aria-hidden /></span>{a}</li>)}</ul></div>
            <div className="mq-side mq-before" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}><span className="mq-side-tag">Manual approach</span><ul>{BEFORE.map((b) => <li key={b}><span className="mq-x">×</span>{b}</li>)}</ul></div>
            <div className="mq-handle" role="slider" tabIndex={0} aria-label="Compare the manual approach with MyIQChecker" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(pos)} style={{ left: `${pos}%` }} onKeyDown={(e) => { if (e.key === "ArrowLeft") setPos((v) => Math.max(4, v - 6)); if (e.key === "ArrowRight") setPos((v) => Math.min(96, v + 6)); }}><span>⇆</span></div>
          </div>
        </Reveal>
        <Strip title="Skip the guesswork" text="Run your first test and read the scoring method." primary={{ label: "Take The Free Test", href: SITE.app.start }} secondary={{ label: "See The Method", href: "/science" }} />
      </div>
    </section>
  );
}

/* --------------------------------------------------------------- 9. audience */
const AUDIENCE = [
  { name: "Individuals", body: "Know where you stand with a free trial and a pay-per-test report.", href: "/for-individuals" },
  { name: "Students", body: "See your sub-skill bands and retake to track progress.", href: "/individuals/for-students" },
  { name: "Self-Learners", body: "Benchmark yourself and compare attempts over time.", href: "/individuals/for-self-learners" },
  { name: "HR Teams", body: "Use one consistent, language-neutral test for candidates.", href: "/organizations/hr-teams" },
  { name: "Recruiters And Agencies", body: "Invite candidates in bulk and receive branded reports.", href: "/organizations/recruiters-and-agencies" },
  { name: "Educators", body: "Use it as a benchmark across an international cohort.", href: "/organizations/educators" },
];
function Audience() {
  return (
    <section className="mq-sec" id="mq-audience">
      <div className="mq-wrap">
        <Head kicker="Who it is for" title="Built for people and" accent="the teams that test them." />
        <div className="mq-aud">
          {AUDIENCE.map((a, i) => (
            <Reveal key={a.name} delay={i * 60}>
              <Tilt className="mq-aud-card"><span className="mq-aud-no">0{i + 1}</span><h3>{a.name}</h3><p>{a.body}</p><Link href={a.href} className="mq-link">Learn more →</Link><span className="mq-glow" aria-hidden="true" /></Tilt>
            </Reveal>
          ))}
        </div>
        <Strip title="Not sure which fits?" text="Tell us about your use case." primary={{ label: "Contact Us", href: "/contact" }} />
      </div>
    </section>
  );
}

/* --------------------------------------------------------------- 10. pricing */
function Pricing() {
  return (
    <section className="mq-sec" id="mq-pricing">
      <div className="mq-wrap">
        <Head center kicker="Pricing" title="Pay for the tests" accent="you take." lead="No subscriptions for individuals. Organizations buy a pool. Prices are shown in your local currency, detected from your country; the exact amount is confirmed at checkout." />
        <div className="mq-price">
          <Reveal><Tilt className="mq-plan"><h3>Free Trial</h3><p className="mq-amt">Free</p><p>20 questions, 20 minutes, no card. Locked overall-score preview.</p><Btn href={SITE.app.start}>Take Free Test</Btn></Tilt></Reveal>
          <Reveal delay={80}><Tilt className="mq-plan mq-plan-hot"><span className="mq-flag">Most flexible</span><h3>Individuals</h3><p className="mq-amt"><Price item="single" /> <small>single test</small></p><p><strong><Price item="pack" /></strong> 3-pack · save 17% · transfer 1 to a friend. Full 10-page report with lifetime access for each test.</p><Btn href={SITE.app.signup}>Create Account</Btn></Tilt></Reveal>
          <Reveal delay={160}><Tilt className="mq-plan"><h3>Organizations</h3><p className="mq-amt">Credit pools</p><p>Bulk pricing in your currency. Credits never expire. Above 500 candidates: bespoke pricing, SSO and white-label.</p><Btn href="/contact?topic=org">Contact Sales</Btn></Tilt></Reveal>
        </div>
        <p className="mq-note mq-center">See <Link href="/pricing" className="mq-link">full pricing</Link> and the <Link href="/pricing/fair-price-guarantee" className="mq-link">Fair Price Guarantee</Link>.</p>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------- 11/12. faq + final */
function Final() {
  return (
    <section className="mq-final midnight on-panel" id="mq-get-started">
      <div className="mq-hero-grid" aria-hidden="true" />
      <div className="mq-chipf mq-cf-a" aria-hidden="true"><Sparkles size={14} /> 20 questions</div>
      <div className="mq-chipf mq-cf-b" aria-hidden="true"><Check size={14} /> No card needed</div>
      <div className="mq-chipf mq-cf-c" aria-hidden="true"><Check size={14} /> 10-page report</div>
      <div className="mq-wrap mq-final-in">
        <Reveal>
          <span className="mq-kicker"><i />Get started</span>
          <h2 className="mq-h2 mq-final-h"><Typed text="Ready To See Where You" accent="Really Stand?" /></h2>
          <p className="mq-lead">Take the free 20-question trial. Unlock the full report whenever you are ready.</p>
          <div className="mq-actions mq-actions-c">
            <Btn lg href={SITE.app.start}>Take The Free Test</Btn>
            <Btn lg kind="ghost" href="/contact">Talk To Our Team</Btn>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function StickyBar() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const f = () => {
      const y = window.scrollY;
      setShow(y > 700 && window.innerHeight + y < document.documentElement.scrollHeight - 1100);
    };
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  return (
    <div className="mq-sticky" data-show={show} aria-hidden={!show}>
      <span className="mq-sticky-text"><span className="mq-dot" /> Try the free 20-question test</span>
      <div className="mq-sticky-actions">
        <button type="button" className="mq-btn mq-btn-ghost" tabIndex={show ? 0 : -1} onClick={() => scrollToId("mq-pricing")}>Pricing</button>
        <a className="mq-btn mq-btn-primary" tabIndex={show ? 0 : -1} href={SITE.app.start}>Start Free</a>
      </div>
    </div>
  );
}

export function MqLanding() {
  return (
    <div className="mq">
      <Hero />
      <Ticker />
      <Demo />
      <Engine />
      <Showcase />
      <Connect />
      <Workflow />
      <Compare />
      <Audience />
      <Pricing />
      <section className="mq-sec" id="mq-faq">
        <div className="mq-wrap mq-faq">
          <Head center kicker="FAQ" title="Questions About" accent="MyIQChecker." />
          <FaqList faqs={MAIN_FAQ.slice(0, 8)} withSchema={false} />
        </div>
      </section>
      <Final />
      <MqFooter />
      <StickyBar />
      <MqPopup onExplore={() => scrollToId("mq-showcase")} />
    </div>
  );
}
