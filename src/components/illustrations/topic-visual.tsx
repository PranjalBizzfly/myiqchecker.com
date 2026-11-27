/**
 * Topic-aware illustration system. Each content page's slug, title and section are matched to
 * one of ~22 subject concepts, so the hero illustration reflects what the page is actually about.
 * All illustrations are SVG + CSS 3D (server-rendered, no WebGL). `calm` disables motion for
 * help and legal pages, which should prioritise readability.
 */
import type { ReactNode } from "react";
import { Skill3D } from "../home/skill-3d";
import type { Topic } from "./topics";
export { pickTopic, type Topic } from "./topics";

const C = { fg: "var(--brand-fg)", vi: "#a48bf2", mu: "var(--muted)" };

function Frame({ children, label, calm }: { children: ReactNode; label: string; calm?: boolean }) {
  return (
    <div className={`topic-frame ${calm ? "topic-calm" : ""}`}>
      <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted">{label}</p>
      <div className="mt-4 flex flex-1 items-center justify-center">{children}</div>
    </div>
  );
}

const svg = "w-full max-w-[240px] overflow-visible";

export function TopicVisual({ topic, calm = false }: { topic: Topic; calm?: boolean }) {
  switch (topic) {
    case "pattern":
    case "abstract":
    case "symmetry":
    case "sequence": {
      const labels = { pattern: "Pattern recognition", abstract: "Abstract reasoning", symmetry: "Symmetry", sequence: "Visual sequencing" };
      return (
        <Frame label={labels[topic]} calm={calm}>
          <div className="w-full scale-125"><Skill3D skill={topic} /></div>
        </Frame>
      );
    }
    case "bell":
      return (
        <Frame label="Normal distribution · mean 100 · SD 15" calm={calm}>
          <svg viewBox="0 0 240 130" className={svg} aria-hidden>
            {[-2, -1, 0, 1, 2].map((z) => (
              <line key={z} x1={120 + z * 40} x2={120 + z * 40} y1="20" y2="112" stroke={C.mu} strokeOpacity=".35" strokeDasharray="2 3" />
            ))}
            <path d="M0,112 C60,112 80,18 120,18 C160,18 180,112 240,112" fill="none" stroke={C.fg} strokeWidth="2.5" pathLength={1} className="topic-draw" />
            <path d="M80,112 C90,70 100,22 120,18 C140,22 150,70 160,112 Z" fill={C.fg} fillOpacity=".18" />
            <text x="120" y="128" textAnchor="middle" fontSize="10" fill={C.mu}>68% within ±1 SD (85–115)</text>
          </svg>
        </Frame>
      );
    case "reliability":
      return (
        <Frame label="Consistency of measurement" calm={calm}>
          <svg viewBox="0 0 200 140" className={svg} aria-hidden>
            {[56, 40, 24, 9].map((r, i) => <circle key={r} cx="100" cy="70" r={r} fill="none" stroke={C.fg} strokeOpacity={0.2 + i * 0.15} />)}
            {[[96, 66], [104, 72], [99, 75], [106, 64], [93, 71]].map(([x, y], i) => (
              <circle key={i} cx={x} cy={y} r="3.5" fill={C.vi} className="topic-pop" style={{ animationDelay: `${i * 0.35}s` }} />
            ))}
          </svg>
        </Frame>
      );
    case "validity":
      return (
        <Frame label="Abilities and a general factor" calm={calm}>
          <svg viewBox="0 0 220 140" className={svg} aria-hidden>
            <circle cx="110" cy="26" r="16" fill={C.fg} fillOpacity=".25" stroke={C.fg} />
            <text x="110" y="31" textAnchor="middle" fontSize="13" fill="var(--ink)" fontStyle="italic">g</text>
            {[30, 83, 137, 190].map((x, i) => (
              <g key={x}>
                <line x1="110" y1="42" x2={x} y2="96" stroke={C.fg} strokeOpacity=".5" className="topic-flow" style={{ animationDelay: `${i * 0.3}s` }} />
                <rect x={x - 18} y="96" width="36" height="26" rx="7" fill="var(--surface-2)" stroke={C.vi} strokeOpacity=".7" />
              </g>
            ))}
          </svg>
        </Frame>
      );
    case "timeline":
      return (
        <Frame label="A century of measurement" calm={calm}>
          <svg viewBox="0 0 240 110" className={svg} aria-hidden>
            <line x1="10" y1="60" x2="230" y2="60" stroke={C.fg} strokeOpacity=".4" strokeWidth="2" />
            {[["1905", 20], ["1916", 62], ["1936", 110], ["1955", 156], ["1987", 210]].map(([y, x], i) => (
              <g key={y} className="topic-pop" style={{ animationDelay: `${i * 0.25}s` }}>
                <circle cx={x as number} cy="60" r="6" fill={i % 2 ? C.vi : C.fg} />
                <text x={x as number} y={i % 2 ? 90 : 40} textAnchor="middle" fontSize="11" fill="var(--ink-2)">{y}</text>
              </g>
            ))}
          </svg>
        </Frame>
      );
    case "rotation":
      return (
        <Frame label="Spatial reasoning" calm={calm}>
          <div className="topic-cube-stage">
            <div className="topic-cube">
              {["f", "b", "l", "r", "t", "d"].map((f) => <span key={f} className={`topic-face topic-face-${f}`} />)}
            </div>
            <div className="topic-cube topic-cube-ghost">
              {["f", "b", "l", "r", "t", "d"].map((f) => <span key={f} className={`topic-face topic-face-${f}`} />)}
            </div>
          </div>
        </Frame>
      );
    case "memory":
      return (
        <Frame label="Holding information in mind" calm={calm}>
          <div className="grid grid-cols-4 gap-2">
            {Array.from({ length: 12 }, (_, i) => (
              <span key={i} className={`topic-mem size-9 rounded-lg border border-line ${[1, 6, 8, 11].includes(i) ? "topic-mem-on" : "bg-surface-2"}`} style={{ animationDelay: `${(i % 4) * 0.4}s` }} />
            ))}
          </div>
        </Frame>
      );
    case "timer":
      return (
        <Frame label="Pace and time" calm={calm}>
          <svg viewBox="0 0 140 140" className="w-40" aria-hidden>
            <circle cx="70" cy="74" r="52" fill="none" stroke="var(--line)" strokeWidth="8" />
            <circle cx="70" cy="74" r="52" fill="none" stroke={C.fg} strokeWidth="8" strokeLinecap="round" strokeDasharray="327" strokeDashoffset="90" transform="rotate(-90 70 74)" />
            <rect x="62" y="8" width="16" height="10" rx="3" fill={C.fg} />
            <line x1="70" y1="74" x2="70" y2="36" stroke={C.vi} strokeWidth="3" strokeLinecap="round" className="topic-hand" style={{ transformOrigin: "70px 74px" }} />
            <circle cx="70" cy="74" r="5" fill={C.vi} />
          </svg>
        </Frame>
      );
    case "logic":
      return (
        <Frame label="Premises to conclusion" calm={calm}>
          <svg viewBox="0 0 220 130" className={svg} aria-hidden>
            {[[40, 25, "A"], [40, 105, "B"]].map(([x, y, l]) => (
              <g key={l as string}>
                <rect x={(x as number) - 22} y={(y as number) - 14} width="44" height="28" rx="8" fill="var(--surface-2)" stroke={C.fg} />
                <text x={x as number} y={(y as number) + 5} textAnchor="middle" fontSize="13" fill="var(--ink)">{l}</text>
                <path d={`M62,${y} C110,${y} 120,65 156,65`} fill="none" stroke={C.fg} strokeOpacity=".6" className="topic-flow" />
              </g>
            ))}
            <rect x="156" y="49" width="48" height="32" rx="9" fill={C.vi} fillOpacity=".25" stroke={C.vi} />
            <text x="180" y="70" textAnchor="middle" fontSize="13" fill="var(--ink)">∴ C</text>
          </svg>
        </Frame>
      );
    case "credits":
      return (
        <Frame label="Credits flow" calm={calm}>
          <svg viewBox="0 0 220 140" className={svg} aria-hidden>
            <ellipse cx="110" cy="34" rx="44" ry="14" fill={C.fg} fillOpacity=".2" stroke={C.fg} />
            <path d="M66,34 v18 a44,14 0 0 0 88,0 v-18" fill={C.fg} fillOpacity=".1" stroke={C.fg} />
            {[40, 110, 180].map((x, i) => (
              <g key={x}>
                <path d={`M110,66 C110,90 ${x},86 ${x},106`} fill="none" stroke={C.fg} strokeOpacity=".5" />
                <circle r="4" fill={C.vi} className="topic-drop" style={{ offsetPath: `path("M110,66 C110,90 ${x},86 ${x},106")`, animationDelay: `${i * 0.6}s` }} />
                <rect x={x - 16} y="108" width="32" height="22" rx="6" fill="var(--surface-2)" stroke={C.fg} strokeOpacity=".6" />
              </g>
            ))}
          </svg>
        </Frame>
      );
    case "coins":
      return (
        <Frame label="Pay per test · local currency" calm={calm}>
          <div className="topic-coins">
            {["$", "₹", "£", "€"].map((c, i) => (
              <span key={c} className="topic-coin" style={{ ["--i" as string]: i }}>{c}</span>
            ))}
          </div>
        </Frame>
      );
    case "network":
      return (
        <Frame label="Events to your tools" calm={calm}>
          <svg viewBox="0 0 220 140" className={svg} aria-hidden>
            <rect x="14" y="52" width="60" height="36" rx="9" fill={C.fg} fillOpacity=".2" stroke={C.fg} />
            <text x="44" y="74" textAnchor="middle" fontSize="11" fill="var(--ink)">MyIQ</text>
            {[22, 70, 118].map((y, i) => (
              <g key={y}>
                <path d={`M74,70 C120,70 120,${y} 160,${y}`} fill="none" stroke={C.fg} strokeOpacity=".45" />
                <circle r="3.5" fill={C.vi} className="topic-drop" style={{ offsetPath: `path("M74,70 C120,70 120,${y} 160,${y}")`, animationDelay: `${i * 0.5}s` }} />
                <rect x="160" y={y - 13} width="48" height="26" rx="7" fill="var(--surface-2)" stroke={C.vi} strokeOpacity=".6" />
                <text x="184" y={y + 4} textAnchor="middle" fontSize="9" fill="var(--ink-2)">{["complete", "refund", "transfer"][i]}</text>
              </g>
            ))}
          </svg>
        </Frame>
      );
    case "invites":
      return (
        <Frame label="Invite · reserve · test" calm={calm}>
          <svg viewBox="0 0 220 130" className={svg} aria-hidden>
            <rect x="70" y="30" width="80" height="54" rx="8" fill="var(--surface-2)" stroke={C.fg} />
            <path d="M70,34 L110,62 L150,34" fill="none" stroke={C.fg} />
            {[[20, 100], [110, 116], [200, 100]].map(([x, y], i) => (
              <g key={i} className="topic-pop" style={{ animationDelay: `${i * 0.4}s` }}>
                <line x1="110" y1="84" x2={x} y2={y - 10} stroke={C.vi} strokeOpacity=".5" strokeDasharray="3 3" />
                <circle cx={x} cy={y} r="9" fill={C.vi} fillOpacity=".3" stroke={C.vi} />
              </g>
            ))}
          </svg>
        </Frame>
      );
    case "roles":
      return (
        <Frame label="Owner · staff · viewers" calm={calm}>
          <svg viewBox="0 0 220 130" className={svg} aria-hidden>
            <circle cx="110" cy="24" r="14" fill={C.fg} fillOpacity=".3" stroke={C.fg} />
            {[60, 160].map((x) => (
              <g key={x}>
                <line x1="110" y1="38" x2={x} y2="62" stroke={C.fg} strokeOpacity=".5" />
                <circle cx={x} cy="72" r="11" fill="var(--surface-2)" stroke={C.fg} />
              </g>
            ))}
            {[30, 80, 140, 190].map((x, i) => (
              <g key={x}>
                <line x1={i < 2 ? 60 : 160} y1="83" x2={x} y2="102" stroke={C.vi} strokeOpacity=".4" strokeDasharray="2 3" />
                <circle cx={x} cy="110" r="8" fill="none" stroke={C.vi} className="topic-pop" style={{ animationDelay: `${i * 0.3}s` }} />
              </g>
            ))}
          </svg>
        </Frame>
      );
    case "shield":
      return (
        <Frame label="Privacy & data handling" calm={calm}>
          <svg viewBox="0 0 160 150" className="w-44" aria-hidden>
            <circle cx="80" cy="74" r="62" fill="none" stroke={C.fg} strokeOpacity=".25" strokeDasharray="4 6" className="topic-spin" style={{ transformOrigin: "80px 74px" }} />
            <path d="M80,22 L122,38 V72 C122,100 104,118 80,128 C56,118 38,100 38,72 V38 Z" fill={C.fg} fillOpacity=".12" stroke={C.fg} strokeWidth="1.8" />
            <path d="M62,74 L76,88 L100,62" fill="none" stroke={C.vi} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </Frame>
      );
    case "report":
      return (
        <Frame label="10-page report" calm={calm}>
          <div className="topic-pages">
            {[0, 1, 2].map((i) => (
              <div key={i} className="topic-page" style={{ ["--i" as string]: i }}>
                <span className="block h-1.5 w-1/2 rounded bg-[var(--brand-fg)] opacity-70" />
                <span className="mt-2 block h-1 w-5/6 rounded bg-line" />
                <span className="mt-1 block h-1 w-2/3 rounded bg-line" />
                <svg viewBox="0 0 60 24" className="mt-2 w-full" aria-hidden>
                  <path d="M0,22 C15,22 20,3 30,3 C40,3 45,22 60,22" fill="none" stroke="var(--brand-fg)" strokeWidth="1.5" />
                </svg>
              </div>
            ))}
          </div>
        </Frame>
      );
    case "compare":
      return (
        <Frame label="Attempt vs attempt" calm={calm}>
          <svg viewBox="0 0 220 130" className={svg} aria-hidden>
            {[0, 1, 2, 3].map((k) => (
              <g key={k}>
                <rect x={30 + k * 46} y={110 - [50, 64, 44, 56][k]} width="14" height={[50, 64, 44, 56][k]} rx="3" fill={C.fg} fillOpacity=".55" className="topic-bar" style={{ animationDelay: `${k * 0.15}s` }} />
                <rect x={46 + k * 46} y={110 - [56, 66, 52, 62][k]} width="14" height={[56, 66, 52, 62][k]} rx="3" fill={C.vi} fillOpacity=".7" className="topic-bar" style={{ animationDelay: `${k * 0.15 + 0.1}s` }} />
              </g>
            ))}
            <line x1="20" y1="110" x2="210" y2="110" stroke={C.mu} strokeOpacity=".5" />
          </svg>
        </Frame>
      );
    case "people":
      return (
        <Frame label="People, not just numbers" calm={calm}>
          <svg viewBox="0 0 220 120" className={svg} aria-hidden>
            {[[50, 60, 22], [110, 52, 28], [170, 60, 22]].map(([x, y, r], i) => (
              <g key={i} className="topic-pop" style={{ animationDelay: `${i * 0.3}s` }}>
                <circle cx={x} cy={y - r * 0.35} r={r * 0.42} fill={i === 1 ? C.vi : C.fg} fillOpacity=".5" />
                <path d={`M${x - r * 0.8},${y + r} a${r * 0.8},${r * 0.75} 0 0 1 ${r * 1.6},0`} fill={i === 1 ? C.vi : C.fg} fillOpacity=".3" />
              </g>
            ))}
          </svg>
        </Frame>
      );
    default:
      return (
        <Frame label="Picture-based reasoning" calm={calm}>
          <div className="grid w-full max-w-[200px] grid-cols-3 gap-2.5">
            {Array.from({ length: 9 }, (_, i) => (
              <div key={i} className={`flex aspect-square items-center justify-center rounded-xl border ${i === 8 ? "border-dashed border-[color:var(--brand-fg)]" : "border-line bg-surface-2"}`}>
                {i === 8 ? (
                  <span className="glyph-blink font-display text-xl text-ink">?</span>
                ) : (
                  <span
                    className="block bg-[var(--brand-fg)]"
                    style={{ width: `${10 + (i % 3) * 5}px`, height: `${10 + (i % 3) * 5}px`, borderRadius: Math.floor(i / 3) === 1 ? "999px" : "3px", transform: Math.floor(i / 3) === 2 ? "rotate(45deg)" : undefined }}
                  />
                )}
              </div>
            ))}
          </div>
        </Frame>
      );
  }
}
