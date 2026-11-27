"use client";

import { useState } from "react";
import { Check, Minus } from "lucide-react";

/** Feature comparison with a plan switcher that highlights the chosen column. Data from /pricing on the live site. */
export function PlanCompare({ rows }: { rows: [string, boolean, boolean][] }) {
  const [plan, setPlan] = useState<0 | 1>(0);
  const plans = ["Individual", "Organization"] as const;
  return (
    <div>
      <div className="inline-flex rounded-full border border-line bg-surface p-1" role="tablist" aria-label="Highlight plan">
        {plans.map((p, i) => (
          <button
            key={p}
            role="tab"
            aria-selected={plan === i}
            onClick={() => setPlan(i as 0 | 1)}
            className={`rounded-full px-5 py-2 text-sm font-semibold transition ${plan === i ? "bg-brand text-white shadow-lg shadow-brand/30" : "text-ink-2 hover:text-ink"}`}
          >
            {p}
          </button>
        ))}
      </div>
      <div className="mt-6 overflow-x-auto rounded-3xl border border-line bg-surface">
        <table className="w-full min-w-[480px] border-collapse text-sm">
          <thead>
            <tr className="border-b border-line text-left">
              <th scope="col" className="px-5 py-4 font-semibold">Feature</th>
              {plans.map((p, i) => (
                <th key={p} scope="col" className={`px-5 py-4 text-center font-semibold transition-colors ${plan === i ? "bg-brand-soft text-brand-fg" : ""}`}>{p}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map(([f, a, b]) => (
              <tr key={f} className="border-b border-line last:border-0">
                <th scope="row" className="px-5 py-3.5 text-left font-normal text-ink-2">{f}</th>
                {[a, b].map((v, i) => (
                  <td key={i} className={`px-5 py-3.5 text-center transition-colors ${plan === i ? "bg-brand-soft" : ""}`}>
                    {v ? (
                      <Check className={`mx-auto size-4 transition-transform ${plan === i ? "scale-125 text-ok" : "text-ok"}`} aria-label="Included" />
                    ) : (
                      <Minus className="mx-auto size-4 text-muted" aria-label="Not included" />
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
