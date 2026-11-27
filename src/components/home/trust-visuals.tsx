/** Trust-section visuals. They illustrate stated practices only and imply no certification. */

/** Encryption: a lock inside slowly counter-rotating orbit rings labelled with the stated ciphers. */
export function EncryptionVisual() {
  return (
    <svg viewBox="0 0 220 160" className="h-40 w-full" aria-hidden>
      <g className="trust-orbit" style={{ transformOrigin: "110px 80px" }}>
        <ellipse cx="110" cy="80" rx="92" ry="34" fill="none" stroke="var(--brand-fg)" strokeOpacity="0.35" />
        <circle cx="202" cy="80" r="4" fill="var(--brand-fg)" />
      </g>
      <g className="trust-orbit-rev" style={{ transformOrigin: "110px 80px" }}>
        <ellipse cx="110" cy="80" rx="70" ry="62" fill="none" stroke="#a48bf2" strokeOpacity="0.3" strokeDasharray="3 5" />
        <circle cx="110" cy="18" r="3.5" fill="#a48bf2" />
      </g>
      <rect x="88" y="70" width="44" height="36" rx="8" fill="var(--panel)" stroke="var(--brand-fg)" strokeWidth="1.5" />
      <path d="M96,70 v-10 a14,14 0 0 1 28,0 v10" fill="none" stroke="var(--brand-fg)" strokeWidth="2" />
      <circle cx="110" cy="86" r="4" fill="var(--brand-fg)" />
      <text x="24" y="150" fontSize="10" fill="var(--muted)">AES-256 at rest</text>
      <text x="196" y="150" fontSize="10" fill="var(--muted)" textAnchor="end">TLS 1.3 in transit</text>
    </svg>
  );
}

/** Scoring: the published formula with its parts annotated. */
export function FormulaVisual() {
  return (
    <div className="rounded-2xl border border-line bg-surface-2 p-4 font-mono text-[12.5px] leading-7 text-ink-2">
      <div><span className="text-muted">rawAccuracy</span> = correct / total</div>
      <div><span className="text-muted">timeBonus</span> = clamp(…, <span className="text-brand-fg">0.7</span>, <span className="text-brand-fg">1.3</span>)</div>
      <div><span className="text-muted">iq</span> = 100 + ((acc − 0.5) / 0.15) × <span className="text-brand-fg">15</span> × bonus</div>
    </div>
  );
}

/** Data residency: two region markers, as stated in the privacy policy. */
export function RegionsVisual() {
  return (
    <div className="flex gap-3 text-xs">
      {["EU · Frankfurt", "India · Mumbai"].map((r) => (
        <span key={r} className="inline-flex items-center gap-2 rounded-full border border-line bg-surface-2 px-3 py-1.5 text-ink-2">
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-[var(--brand-fg)] opacity-60" />
            <span className="relative inline-flex size-2 rounded-full bg-[var(--brand-fg)]" />
          </span>
          {r}
        </span>
      ))}
    </div>
  );
}
