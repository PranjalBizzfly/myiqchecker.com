/**
 * Link safety for the AMA assistant. Only addresses inside this website are allowed: a path that starts with a
 * single "/", made of plain URL characters. Anything with a scheme (javascript:, data:, https:), a host,
 * a protocol-relative "//", a backslash, whitespace or a control character is refused.
 *
 * Used on the server before a link is sent, and in the browser before a link is drawn.
 */
const SAFE = /^\/[A-Za-z0-9\-._~%/]*(\?[A-Za-z0-9\-._~%&=]*)?(#[A-Za-z0-9\-_]*)?$/;

/**
 * The link as a plain internal path, or null when it is unsafe. Pass `known` (the set of real page paths) to
 * also require that the page exists; the query string and hash are ignored for that check.
 */
export function safeHref(href: unknown, known?: ReadonlySet<string>): string | null {
  if (typeof href !== "string") return null;
  const value = href.trim();
  if (!value || value.length > 300 || value.startsWith("//") || !SAFE.test(value)) return null;
  let decoded: string;
  try {
    decoded = decodeURIComponent(value);
  } catch {
    return null;
  }
  // An encoded backslash, slash pair or control character would only show up after decoding
  if (/[\\\u0000-\u001f\u007f]/.test(decoded) || decoded.startsWith("//")) return null;
  if (known) {
    const path = value.split(/[?#]/)[0];
    if (!known.has(path)) return null;
  }
  return value;
}

export type AmaLink = { label: string; href: string };

/** At most `max` valid links, without repeats, each with a plain-text label. */
export function safeLinks(links: unknown, known?: ReadonlySet<string>, max = 3): AmaLink[] {
  if (!Array.isArray(links)) return [];
  const out: AmaLink[] = [];
  for (const l of links) {
    const href = safeHref((l as { href?: unknown })?.href, known);
    const label = typeof (l as { label?: unknown })?.label === "string" ? (l as { label: string }).label.replace(/[<>\n\r]/g, " ").trim().slice(0, 80) : "";
    if (href && label && !out.some((o) => o.href === href)) out.push({ label, href });
    if (out.length >= max) break;
  }
  return out;
}
