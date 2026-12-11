/**
 * MyIQChecker logo: indigo rounded square with a lowercase "iq" monogram, plus the wordmark.
 * The mark is drawn with shapes (not a font), and src/app/icon.svg is the same drawing, so the logo,
 * the browser-tab favicon and the app icons always match.
 */
export function LogoMark({ className = "size-8 shrink-0" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden>
      <rect width="32" height="32" rx="8" fill="#5E6AD2" />
      <circle cx="9.9" cy="9.6" r="2" fill="#fff" />
      <rect x="8.4" y="13.2" width="3" height="10.4" rx="1.2" fill="#fff" />
      <circle cx="19" cy="18.1" r="4.3" fill="none" stroke="#fff" strokeWidth="3" />
      <rect x="21.9" y="13.4" width="3" height="13.4" rx="1.2" fill="#fff" />
    </svg>
  );
}

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <LogoMark />
      <span className={`font-display text-lg font-bold tracking-tight ${light ? "text-white" : "text-ink"}`}>MyIQChecker</span>
    </span>
  );
}
