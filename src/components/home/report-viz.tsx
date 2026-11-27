"use client";

import { useMemo, useState, type PointerEvent } from "react";
import { AnimatedCounter } from "../type/animated-counter";

/** Standard normal CDF (Abramowitz–Stegun 7.1.26 approximation of erf). */
function phi(z: number) {
  const t = 1 / (1 + 0.3275911 * Math.abs(z / Math.SQRT2));
  const y = 1 - ((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-(z * z) / 2);
  return z >= 0 ? (1 + y) / 2 : (1 - y) / 2;
}
const ord = (n: number) => (n % 100 >= 11 && n % 100 <= 13 ? "th" : ["th", "st", "nd", "rd"][n % 10] ?? "th");

/**
 * InteractiveBellCurve: hover or drag across the curve to read any IQ score's percentile on the
 * mean-100 / SD-15 scale. It is pure statistics (normal distribution), not data about test takers.
 */
export function InteractiveBellCurve({ marker = 128, className = "" }: { marker?: number; className?: string }) {
  const W = 480;
  const H = 190;
  const base = H - 26;
  const xOf = (iq: number) => ((iq - 45) / 110) * W;
  const iqOf = (x: number) => 45 + (x / W) * 110;
  const yOf = (iq: number) => base - Math.exp(-0.5 * ((iq - 100) / 15) ** 2) * (base - 18);
  const [hover, setHover] = useState<number | null>(null);
  const iq = hover ?? marker;

  const curve = useMemo(() => {
    const pts: string[] = [];
    for (let v = 45; v <= 155; v += 1) pts.push(`${xOf(v).toFixed(1)},${yOf(v).toFixed(1)}`);
    return pts;
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const shaded = useMemo(() => {
    const pts = [`${xOf(45)},${base}`];
    for (let v = 45; v <= iq; v += 1) pts.push(`${xOf(v).toFixed(1)},${yOf(v).toFixed(1)}`);
    pts.push(`${xOf(iq).toFixed(1)},${yOf(iq).toFixed(1)}`, `${xOf(iq)},${base}`);
    return pts.join(" ");
  }, [iq]); // eslint-disable-line react-hooks/exhaustive-deps

  const pct = Math.round(phi((iq - 100) / 15) * 100);
  const pctLabel = pct >= 100 ? ">99" : pct <= 0 ? "<1" : `${pct}${ord(pct)}`;

  function onMove(e: PointerEvent<SVGSVGElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * W;
    setHover(Math.round(Math.min(150, Math.max(50, iqOf(x)))));
  }

  return (
    <figure className={className}>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="w-full touch-none select-none"
        onPointerMove={onMove}
        onPointerDown={onMove}
        onPointerLeave={() => setHover(null)}
        role="img"
        aria-label={`Normal distribution, mean 100, SD 15. IQ ${iq} is about the ${pctLabel} percentile.`}
      >
        <defs>
          <linearGradient id="ibc-fill" x1="0" x2="1">
            <stop offset="0%" stopColor="#5e6ad2" stopOpacity="0.15" />
            <stop offset="100%" stopColor="#9b7bf0" stopOpacity="0.45" />
          </linearGradient>
        </defs>
        {[55, 70, 85, 100, 115, 130, 145].map((v) => (
          <g key={v}>
            <line x1={xOf(v)} x2={xOf(v)} y1={18} y2={base} stroke="var(--line)" strokeDasharray="2 4" />
            <text x={xOf(v)} y={H - 8} textAnchor="middle" fontSize="11" fill="var(--muted)">{v}</text>
          </g>
        ))}
        <polygon points={shaded} fill="url(#ibc-fill)" />
        <polyline points={curve.join(" ")} fill="none" stroke="var(--brand-fg)" strokeWidth="2.5" pathLength={1} className="curve-draw" />
        <line x1={xOf(iq)} x2={xOf(iq)} y1={yOf(iq) - 6} y2={base} stroke="#a48bf2" strokeWidth="2" />
        <circle cx={xOf(iq)} cy={yOf(iq)} r="6" fill="#a48bf2" stroke="var(--bg)" strokeWidth="2" />
        <g transform={`translate(${Math.min(W - 92, Math.max(4, xOf(iq) - 44))} 2)`}>
          <rect width="88" height="30" rx="8" fill="var(--panel)" stroke="rgba(255,255,255,.12)" />
          <text x="44" y="20" textAnchor="middle" fontSize="12" fill="#f5f6f8" fontWeight="600">IQ {iq} · {pctLabel}</text>
        </g>
      </svg>
      <figcaption className="mt-2 text-xs text-muted">Move across the curve to read percentiles on the mean-100, SD-15 scale.</figcaption>
    </figure>
  );
}

/** Composite score ring. Values come from the live site's illustrative "Jane Doe" mock. */
export function ScoreRing({ score = 128, percentile = 96 }: { score?: number; percentile?: number }) {
  const r = 52;
  const c = 2 * Math.PI * r;
  return (
    <div className="relative size-36">
      <svg viewBox="0 0 120 120" className="size-full -rotate-90" aria-hidden>
        <circle cx="60" cy="60" r={r} fill="none" stroke="var(--line)" strokeWidth="9" />
        <circle cx="60" cy="60" r={r} fill="none" stroke="url(#sr)" strokeWidth="9" strokeLinecap="round" strokeDasharray={c} className="ring-draw" style={{ ["--ring-off" as string]: `${c * (1 - percentile / 100)}`, ["--ring-len" as string]: `${c}` }} />
        <defs>
          <linearGradient id="sr" x1="0" x2="1">
            <stop offset="0%" stopColor="#5e6ad2" />
            <stop offset="100%" stopColor="#a48bf2" />
          </linearGradient>
        </defs>
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        {/* IQ score counts up from the population mean (100) when the ring scrolls into view */}
        <AnimatedCounter value={score} from={100} duration={1600} className="text-4xl font-bold" />
        <span className="text-[11px] text-muted">{percentile}th pct</span>
      </div>
    </div>
  );
}
