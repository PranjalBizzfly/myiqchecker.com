import { InteractiveBellCurve, ScoreRing } from "./report-viz";

/** Premium report presentation. Every value comes from the live site's illustrative "Jane Doe" mock. */
export function ReportShowcase() {
  return (
    <div className="rounded-3xl border border-line bg-surface p-6 shadow-2xl shadow-black/20">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-5">
          <ScoreRing />
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">Composite IQ</p>
            <p className="mt-1 text-lg font-semibold">Above average</p>
            <p className="text-sm text-ink-2">Mean 100 · SD 15</p>
          </div>
        </div>
        <span className="rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold">Illustrative sample</span>
      </div>
      <InteractiveBellCurve className="mt-6" />
      <div className="mt-6 grid grid-cols-2 gap-3">
        {[["Pattern recognition", 3.8], ["Abstract reasoning", 3.4], ["Symmetry", 3.1], ["Visual sequencing", 2.9]].map(([n, v]) => (
          <div key={n as string} className="rounded-2xl border border-line bg-surface-2 p-3">
            <div className="flex justify-between text-xs"><span className="text-ink-2">{n}</span><span className="font-semibold">{(v as number).toFixed(1)}/4</span></div>
            <div className="mt-2 h-1.5 rounded-full bg-line">
              <div className="bar-grow h-1.5 rounded-full bg-linear-to-r from-[#5e6ad2] to-[#a48bf2]" style={{ width: `${((v as number) / 4) * 100}%` }} />
            </div>
          </div>
        ))}
      </div>
      <p className="mt-4 text-xs text-muted">Values from the illustrative mock on myiqchecker.com (fictional test taker). Not a real result.</p>
    </div>
  );
}
