"use client";

import { useState } from "react";

/**
 * Interactive organization workflow, built only from verified features:
 * credit pool → invites (CSV / magic link) → candidates → branded reports → webhooks,
 * with the 8-day return loop back to the pool. Click or focus a node to read about it.
 */
const NODES = [
  { id: "pool", x: 70, y: 120, label: "Credit pool", text: "Buy credits in bulk. They never expire and can be allocated across roles, teams or campaigns." },
  { id: "invite", x: 230, y: 60, label: "Invites", text: "Upload a CSV or send emails. Each candidate gets a magic link and doesn't need an account. A credit is reserved." },
  { id: "cand", x: 400, y: 120, label: "Candidates", text: "Candidates take the same image-based, language-independent test. Owners and staff track completion." },
  { id: "report", x: 560, y: 60, label: "Branded reports", text: "Each completed test produces a 10-page PDF with your logo and colours. Cohort viewers can see scores without personal data." },
  { id: "hook", x: 700, y: 120, label: "Webhooks", text: "Completion, refund and transfer events fire webhooks, so results can reach your own tools (Pro tier)." },
] as const;

const EDGES: [number, number][] = [[0, 1], [1, 2], [2, 3], [3, 4]];

export function OrgFlow() {
  const [active, setActive] = useState(0);
  const n = NODES[active];
  return (
    <div className="glass rounded-3xl p-5 sm:p-8">
      <div className="-mx-2 overflow-x-auto px-2">
        <svg viewBox="0 0 770 210" className="mx-auto w-full min-w-[620px] max-w-[820px]" role="group" aria-label="Organization assessment workflow">
          <defs>
            <linearGradient id="of-line" x1="0" x2="1">
              <stop offset="0%" stopColor="#5e6ad2" />
              <stop offset="100%" stopColor="#a48bf2" />
            </linearGradient>
          </defs>
          {EDGES.map(([a, b], i) => {
            const A = NODES[a];
            const B = NODES[b];
            const d = `M${A.x},${A.y} C${(A.x + B.x) / 2},${A.y} ${(A.x + B.x) / 2},${B.y} ${B.x},${B.y}`;
            return (
              <g key={i}>
                <path d={d} fill="none" stroke="url(#of-line)" strokeOpacity="0.5" strokeWidth="2" />
                <path id={`of-p${i}`} d={d} fill="none" stroke="none" />
                <circle r="4" fill="#cfd6ff" className="motion-safe-only">
                  <animateMotion dur="2.4s" begin={`${i * 0.5}s`} repeatCount="indefinite">
                    <mpath href={`#of-p${i}`} />
                  </animateMotion>
                </circle>
              </g>
            );
          })}
          {/* 8-day return loop: candidates → pool */}
          <path d="M400,150 C330,205 140,205 70,150" fill="none" stroke="#8e96d8" strokeOpacity="0.45" strokeDasharray="5 6" strokeWidth="1.5" className="nb-pulse" />
          <text x="235" y="200" textAnchor="middle" fontSize="12" fill="var(--muted)">No-show after 8 days → credit returns to the pool</text>
          {NODES.map((node, i) => (
            <g
              key={node.id}
              tabIndex={0}
              role="button"
              aria-pressed={i === active}
              aria-label={node.label}
              onClick={() => setActive(i)}
              onFocus={() => setActive(i)}
              onMouseEnter={() => setActive(i)}
              className="cursor-pointer outline-none"
            >
              <circle cx={node.x} cy={node.y} r={i === active ? 30 : 24} fill={i === active ? "#5e6ad2" : "rgba(255,255,255,0.06)"} stroke={i === active ? "#cfd6ff" : "rgba(255,255,255,0.25)"} strokeWidth="1.5" style={{ transition: "all .3s" }} />
              <text x={node.x} y={node.y + 5} textAnchor="middle" fontSize="13" fontWeight="700" fill="#f5f6f8">{String(i + 1).padStart(2, "0")}</text>
              <text x={node.x} y={node.y - 40} textAnchor="middle" fontSize="13" fill={i === active ? "#f5f6f8" : "#9ea3c2"} fontWeight="600">{node.label}</text>
            </g>
          ))}
        </svg>
      </div>
      <div className="mt-4 min-h-16 border-t border-white/10 pt-4" aria-live="polite">
        <p className="font-semibold">{n.label}</p>
        <p className="mt-1 text-sm leading-6 text-ink-2">{n.text}</p>
      </div>
    </div>
  );
}
