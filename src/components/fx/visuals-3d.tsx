/**
 * Server-rendered "3D" visuals built with SVG and CSS 3D transforms (no WebGL), so they are
 * cheap enough to use across all 300 pages.
 */
import type { ReactNode } from "react";

// Small deterministic PRNG so server and client markup always match
function prng(seed: number) {
  let s = seed >>> 0 || 1;
  return () => {
    s ^= s << 13;
    s ^= s >>> 17;
    s ^= s << 5;
    return ((s >>> 0) % 10000) / 10000;
  };
}
function hash(str: string) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) h = Math.imul(h ^ str.charCodeAt(i), 16777619);
  return h >>> 0;
}

/** NeuralBackdrop: a faint network of nodes and links behind page heroes, unique per page seed. */
export function NeuralBackdrop({ seed = "myiq", className = "" }: { seed?: string; className?: string }) {
  // Titles contain spaces and punctuation, which break url(#id) and paint the rect solid black.
  const gradientId = `nb-${hash(seed)}`;
  const rand = prng(hash(seed));
  const nodes = Array.from({ length: 26 }, () => ({ x: 40 + rand() * 920, y: 20 + rand() * 360, r: 1.2 + rand() * 2.2 }));
  const links: [number, number][] = [];
  nodes.forEach((a, i) => {
    nodes
      .map((b, j) => ({ j, d: (a.x - b.x) ** 2 + (a.y - b.y) ** 2 }))
      .filter((e) => e.j > i && e.d < 190 ** 2)
      .sort((p, q) => p.d - q.d)
      .slice(0, 2)
      .forEach((e) => links.push([i, e.j]));
  });
  return (
    <svg viewBox="0 0 1000 400" preserveAspectRatio="xMidYMid slice" className={`pointer-events-none absolute inset-0 size-full ${className}`} aria-hidden>
      <defs>
        <radialGradient id={gradientId} cx="78%" cy="20%" r="70%">
          <stop offset="0%" stopColor="#5e6ad2" stopOpacity="0.45" />
          <stop offset="60%" stopColor="#5e6ad2" stopOpacity="0.06" />
          <stop offset="100%" stopColor="#5e6ad2" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="1000" height="400" fill={`url(#${gradientId})`} />
      <g stroke="#8e96d8" strokeOpacity="0.22" strokeWidth="0.8">
        {links.map(([a, b], i) => (
          <line key={i} x1={nodes[a].x} y1={nodes[a].y} x2={nodes[b].x} y2={nodes[b].y} className={i % 4 === 0 ? "nb-pulse" : undefined} />
        ))}
      </g>
      <g fill="#b8bde9">
        {nodes.map((n, i) => (
          <circle key={i} cx={n.x} cy={n.y} r={n.r} fillOpacity={0.35 + (i % 3) * 0.15} className={i % 5 === 0 ? "nb-blink" : undefined} style={{ animationDelay: `${(i % 7) * 0.6}s` }} />
        ))}
      </g>
    </svg>
  );
}

/** FloatingPuzzleCards: three tilted reasoning-item cards drifting in 3D space. Decorative. */
export function FloatingPuzzleCards() {
  const cards: { label: string; svg: ReactNode; cls: string }[] = [
    {
      label: "Sequence",
      cls: "float-card-a",
      svg: (
        <g fill="#8e96d8">
          {[0, 1, 2].map((i) => (
            <path key={i} d="M0,-9 L9,9 L-9,9 Z" transform={`translate(${18 + i * 28} 26) rotate(${i * 90})`} />
          ))}
          <text x="102" y="31" fill="#cfd6ff" fontSize="16" textAnchor="middle">?</text>
        </g>
      ),
    },
    {
      label: "Symmetry",
      cls: "float-card-b",
      svg: (
        <g>
          <line x1="60" y1="6" x2="60" y2="46" stroke="#b8bde9" strokeDasharray="3 3" />
          <path d="M58 10 L30 18 L40 40 L58 34Z" fill="#7b8cff" />
          <path d="M62 10 L90 18 L80 40 L62 34Z" fill="none" stroke="#7b8cff" strokeWidth="1.5" />
        </g>
      ),
    },
    {
      label: "Pattern",
      cls: "float-card-c",
      svg: (
        <g>
          {[0, 1, 2, 3].map((i) => (
            <g key={i} transform={`translate(${16 + i * 28} 26)`}>
              {Array.from({ length: i + 1 }, (_, k) => (
                <circle key={k} cx={(k % 2) * 8 - 4} cy={Math.floor(k / 2) * 8 - 4} r="3" fill={i === 3 ? "none" : "#a48bf2"} stroke="#a48bf2" />
              ))}
            </g>
          ))}
        </g>
      ),
    },
  ];
  return (
    <div className="float-stage" aria-hidden>
      {cards.map((c) => (
        <div key={c.label} className={`float-card ${c.cls}`}>
          <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/60">{c.label}</span>
          <svg viewBox="0 0 120 52" className="mt-2 w-full">
            {c.svg}
          </svg>
        </div>
      ))}
    </div>
  );
}


