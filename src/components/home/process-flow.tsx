import { FileText, LayoutGrid, LockKeyhole, Repeat2, UserPlus } from "lucide-react";

const ICONS = [UserPlus, LayoutGrid, LockKeyhole, FileText, Repeat2];

/**
 * How-it-works: five floating step orbs joined by an animated connector, each with its own
 * mini illustration, over cards laid in 3D perspective. Steps are the live site's five steps.
 */
export function ProcessFlow({ steps }: { steps: { t: string; d: string }[] }) {
  return (
    <div className="pflow">
      <svg className="pflow-line" viewBox="0 0 1000 40" preserveAspectRatio="none" aria-hidden>
        <defs>
          <linearGradient id="pf-g" x1="0" x2="1">
            <stop offset="0%" stopColor="#5e6ad2" />
            <stop offset="100%" stopColor="#a48bf2" />
          </linearGradient>
        </defs>
        <path d="M100,20 L900,20" stroke="url(#pf-g)" strokeWidth="2" strokeOpacity="0.35" />
        <path d="M100,20 L900,20" stroke="url(#pf-g)" strokeWidth="3" className="pflow-run" pathLength={1} />
      </svg>
      <ol className="pflow-steps">
        {steps.map((s, i) => {
          const Icon = ICONS[i] ?? FileText;
          return (
            <li key={s.t} className="pflow-step" style={{ ["--i" as string]: i }}>
              <span className="pflow-orb">
                <Icon className="size-5" aria-hidden />
                <span className="pflow-num">{i + 1}</span>
              </span>
              <div className="pflow-card">
                <StepArt i={i} />
                <h3 className="mt-4 font-semibold text-ink">{s.t}</h3>
                <p className="mt-1.5 text-sm leading-6 text-ink-2">{s.d}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

/** A small, distinct illustration per step. */
function StepArt({ i }: { i: number }) {
  const common = "h-16 w-full";
  if (i === 0)
    return (
      <svg viewBox="0 0 120 60" className={common} aria-hidden>
        <rect x="20" y="10" width="80" height="12" rx="6" fill="var(--brand-soft)" />
        <rect x="20" y="28" width="80" height="12" rx="6" fill="var(--brand-soft)" />
        <rect x="40" y="46" width="40" height="10" rx="5" fill="var(--brand)" className="glyph-blink" />
      </svg>
    );
  if (i === 1)
    return (
      <svg viewBox="0 0 120 60" className={common} aria-hidden>
        {Array.from({ length: 9 }, (_, k) => (
          <rect key={k} x={36 + (k % 3) * 17} y={4 + Math.floor(k / 3) * 17} width="14" height="14" rx="3" fill={k === 8 ? "none" : "var(--brand-fg)"} fillOpacity={0.3 + (k % 3) * 0.25} stroke="var(--brand-fg)" strokeDasharray={k === 8 ? "2 2" : undefined} />
        ))}
      </svg>
    );
  if (i === 2)
    return (
      <svg viewBox="0 0 120 60" className={common} aria-hidden>
        <path d="M10,52 C35,52 40,8 60,8 C80,8 85,52 110,52" fill="none" stroke="var(--brand-fg)" strokeWidth="2" />
        <rect x="52" y="22" width="16" height="14" rx="3" fill="var(--panel)" stroke="var(--brand-fg)" />
        <path d="M55,22 v-4 a5,5 0 0 1 10,0 v4" fill="none" stroke="var(--brand-fg)" />
      </svg>
    );
  if (i === 3)
    return (
      <svg viewBox="0 0 120 60" className={common} aria-hidden>
        {[0, 1, 2].map((k) => (
          <rect key={k} x={38 + k * 8} y={6 + k * 4} width="36" height="46" rx="4" fill="var(--surface)" stroke="var(--brand-fg)" strokeOpacity={0.4 + k * 0.3} />
        ))}
        <path d="M60,32 h20 M60,38 h14 M60,44 h18" stroke="var(--brand-fg)" />
      </svg>
    );
  return (
    <svg viewBox="0 0 120 60" className={common} aria-hidden>
      {[18, 30, 26, 38].map((h, k) => (
        <rect key={k} x={24 + k * 14} y={54 - h} width="9" height={h} rx="2" fill="var(--brand-fg)" fillOpacity={0.35 + k * 0.15} />
      ))}
      <path d="M28,34 L42,22 L56,28 L70,14" fill="none" stroke="#a48bf2" strokeWidth="2" />
    </svg>
  );
}
