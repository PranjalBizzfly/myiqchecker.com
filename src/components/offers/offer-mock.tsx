import type { ReactNode } from "react";
import { Check, Webhook } from "lucide-react";
import { SITE } from "@/lib/site";

/**
 * The product itself, drawn for the offer landing pages: a test question that solves itself, and the report with its
 * score, curve and sub-skill bands. Decorative (hidden from screen readers); sized in em, so the font size scales it.
 */
export type MockTexts = { composite: string; band: string; scale: string; sample: string; skills: string[]; langs: string[]; api: { name: string; hook: string; events: string[] } };
export type QuestionKind = "pattern" | "abstract" | "symmetry" | "sequence";

const Dot = ({ s }: { s: number }) => <circle r={7 + s * 5} fill="var(--c1)" />;
const Sq = ({ s }: { s: number }) => { const r = 6 + s * 5; return <rect x={-r} y={-r} width={r * 2} height={r * 2} rx="4" fill="var(--c2)" />; };
const Tri = ({ s }: { s: number }) => { const r = 7 + s * 6; return <path d={`M0 ${-r} L${r} ${r * 0.8} L${-r} ${r * 0.8} Z`} fill="var(--c3)" stroke="var(--c3)" strokeWidth="3" strokeLinejoin="round" />; };
/** An L-shaped block: `look` is its row style, `turn` its quarter turns */
const Elbow = ({ turn, look }: { turn: number; look: 1 | 2 | 3 }) => (
  <path d="M-20 -20 H-4 V4 H20 V20 H-20 Z" transform={`rotate(${turn * 90})`} strokeLinejoin="round" strokeWidth="4" stroke={look === 1 ? "var(--c1)" : "var(--c2)"} fill={look === 1 ? "var(--c1)" : look === 2 ? "none" : "var(--c2)"} />
);
const Half = ({ x = 1, y = 1 }: { x?: 1 | -1; y?: 1 | -1 }) => (
  <g transform={`scale(${x} ${y})`}>
    <path d="M26 -26 L-8 -20 L-24 -2 L-6 6 L-20 26 L26 20 Z" fill="var(--c2)" />
    <circle cx="6" cy="-7" r="7" fill="var(--c3)" />
  </g>
);
const Pie = ({ q }: { q: number }) => {
  const a = (q * Math.PI) / 2;
  return (
    <>
      <circle r="21" fill={q === 4 ? "var(--c1)" : "none"} stroke="var(--c1)" strokeWidth="3.5" />
      {q < 4 && <path d={`M0 0 L0 -21 A21 21 0 ${q > 2 ? 1 : 0} 1 ${(21 * Math.sin(a)).toFixed(1)} ${(-21 * Math.cos(a)).toFixed(1)} Z`} fill="var(--c1)" />}
    </>
  );
};

/** Real puzzles: the cells before the gap, four options, and which option is right. */
const PUZZLES: Record<QuestionKind, { cols: number; cells: ReactNode[]; options: ReactNode[]; right: number; no: number }> = {
  // each row keeps its shape, each column its size
  pattern: {
    cols: 3, no: 4, right: 2,
    cells: [<Dot key={0} s={1} />, <Dot key={1} s={2} />, <Dot key={2} s={3} />, <Sq key={3} s={1} />, <Sq key={4} s={2} />, <Sq key={5} s={3} />, <Tri key={6} s={1} />, <Tri key={7} s={2} />],
    options: [<Sq key={0} s={3} />, <Tri key={1} s={1} />, <Tri key={2} s={3} />, <Dot key={3} s={2} />],
  },
  // each step turns the block a quarter, each row has its own look
  abstract: {
    cols: 3, no: 9, right: 1,
    cells: [0, 1, 2, 1, 2, 3, 2, 3].map((turn, i) => <Elbow key={i} turn={turn} look={(Math.floor(i / 3) + 1) as 1 | 2 | 3} />),
    options: [<Elbow key={0} turn={1} look={3} />, <Elbow key={1} turn={0} look={3} />, <Elbow key={2} turn={0} look={1} />, <Elbow key={3} turn={0} look={2} />],
  },
  // the right side mirrors the left one
  symmetry: {
    cols: 2, no: 13, right: 3,
    cells: [<Half key={0} />],
    options: [<Half key={0} />, <Half key={1} y={-1} />, <Half key={2} x={-1} y={-1} />, <Half key={3} x={-1} />],
  },
  // one more quarter each time
  sequence: {
    cols: 4, no: 17, right: 0,
    cells: [1, 2, 3].map((q) => <Pie key={q} q={q} />),
    options: [4, 2, 1, 3].map((q) => <Pie key={q} q={q} />),
  },
};

const Fig = ({ children }: { children: ReactNode }) => <svg viewBox="-32 -32 64 64">{children}</svg>;

/** One question of the test. The right answer slides into the gap (offer pages: landing.css, .qz). */
export function Question({ kind }: { kind: QuestionKind }) {
  const p = PUZZLES[kind];
  return (
    <div className="qz" data-kind={kind} aria-hidden>
      <div className="qz-top"><b>{SITE.name}</b><span>{p.no} / 20</span></div>
      <div className="qz-time"><i style={{ width: `${p.no * 5}%` }} /></div>
      <div className="qz-grid" style={{ gridTemplateColumns: `repeat(${p.cols}, minmax(0, 1fr))` }}>
        {p.cells.map((c, i) => <span key={i} className="qz-cell"><Fig>{c}</Fig></span>)}
        <span className="qz-cell qz-gap"><b>?</b><span className="qz-ans"><Fig>{p.options[p.right]}</Fig></span></span>
      </div>
      <div className="qz-opts">
        {p.options.map((o, i) => <span key={i} className="qz-cell qz-opt" data-right={i === p.right}><Fig>{o}</Fig>{i === p.right && <em><Check strokeWidth={3.5} /></em>}</span>)}
      </div>
    </div>
  );
}

/** The bell curve of a mean-100, SD-15 scale from 55 to 145, 300 wide. */
const xOf = (iq: number) => ((iq - 55) / 90) * 300;
const yOf = (iq: number) => 84 - Math.exp(-0.5 * ((iq - 100) / 15) ** 2) * 72;
const curve = (to: number) => Array.from({ length: Math.floor((to - 55) / 3) + 1 }, (_, i) => 55 + i * 3).concat(to).map((v) => `${xOf(v).toFixed(1)} ${yOf(v).toFixed(1)}`).join(" L");
/** The same illustrative values as the home page's sample report */
const SCORE = 128;
const BANDS = [3.8, 3.4, 3.1, 2.9];

export function ReportSheet({ texts }: { texts: MockTexts }) {
  return (
    <div className="rp" aria-hidden>
      <div className="rp-head">
        <div><span>{texts.composite}</span><b>{SCORE}</b></div>
        <em>{texts.band}</em>
      </div>
      <svg className="rp-curve" viewBox="0 0 300 92">
        <path d={`M${curve(SCORE)} L${xOf(SCORE)} 84 L0 84 Z`} fill="var(--c1)" opacity=".28" />
        <path d={`M${curve(145)}`} fill="none" stroke="var(--c2)" strokeWidth="3" strokeLinecap="round" />
        <path d={`M${xOf(SCORE)} ${yOf(SCORE)} V84`} stroke="var(--c2)" strokeWidth="2" strokeDasharray="4 4" />
        <circle cx={xOf(SCORE)} cy={yOf(SCORE)} r="7" fill="var(--c3)" stroke="var(--surface)" strokeWidth="3" />
      </svg>
      <p className="rp-scale">{texts.scale}</p>
      <ul>
        {texts.skills.map((s, i) => (
          <li key={s}><span>{s}</span><b>{BANDS[i].toFixed(1)}</b><i><u style={{ transform: `scaleX(${BANDS[i] / 4})` }} /></i></li>
        ))}
      </ul>
      <p className="rp-note">{texts.sample}</p>
    </div>
  );
}

/** The same question under many languages. */
/** Three events of the test leave as webhooks. */
export function ApiView({ texts: { api } }: { texts: MockTexts }) {
  return (
    <div className="rp ap" aria-hidden>
      <div className="ap-head"><b>{api.name}</b><em>{api.hook}</em></div>
      <ul>
        {api.events.map((x, i) => <li key={x} style={{ ["--i" as string]: i }}><span className="ap-icon"><Webhook /></span><b>{x}</b><span className="ap-ok"><Check strokeWidth={3.5} /></span></li>)}
      </ul>
    </div>
  );
}

export function LanguageView({ texts }: { texts: MockTexts }) {
  return (
    <div className="lg" aria-hidden>
      <Question kind="pattern" />
      {texts.langs.map((l, i) => <span key={l} className="lg-chip" style={{ ["--i" as string]: i }}><bdi>{l}</bdi></span>)}
    </div>
  );
}
