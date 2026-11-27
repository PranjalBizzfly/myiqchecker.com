/** MyIQChecker logo: indigo rounded square with a lowercase "iq" monogram, plus the wordmark. */
export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <svg viewBox="0 0 32 32" className="size-8 shrink-0" aria-hidden>
        <rect width="32" height="32" rx="8" fill="#5E6AD2" />
        <text
          x="16"
          y="20.5"
          textAnchor="middle"
          fontFamily="var(--font-display), system-ui, sans-serif"
          fontSize="14"
          fontWeight="700"
          fill="#fff"
        >
          iq
        </text>
      </svg>
      <span className={`font-display text-lg font-bold tracking-tight ${light ? "text-white" : "text-ink"}`}>MyIQChecker</span>
    </span>
  );
}
