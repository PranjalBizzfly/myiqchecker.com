import { CURRENCIES } from "@/content/pricing";

export const dynamic = "force-dynamic";

const WANTED = new Set(CURRENCIES.map((c) => c.code));

/** Live USD exchange rates for the supported currencies, cached for 12 hours. Never throws. */
async function rates(): Promise<Record<string, number> | null> {
  try {
    const res = await fetch("https://open.er-api.com/v6/latest/USD", { next: { revalidate: 43200 }, signal: AbortSignal.timeout(4000) });
    if (!res.ok) return null;
    const json = (await res.json()) as { result?: string; rates?: Record<string, number> };
    if (json.result !== "success" || !json.rates) return null;
    const out: Record<string, number> = { USD: 1 };
    for (const [k, v] of Object.entries(json.rates)) if (WANTED.has(k) && typeof v === "number" && v > 0) out[k] = v;
    return out;
  } catch {
    return null;
  }
}

/**
 * Where the visitor is and what a US dollar is worth in each supported currency.
 * The country comes from the hosting platform's request header (nothing is sent to a third party);
 * when it is absent the browser falls back to its own time zone and language.
 */
export async function GET(req: Request) {
  const h = req.headers;
  const country = (h.get("cf-ipcountry") || h.get("x-vercel-ip-country") || h.get("cloudfront-viewer-country") || h.get("x-country-code") || "").toUpperCase();
  return Response.json(
    { country: /^[A-Z]{2}$/.test(country) && country !== "XX" && country !== "T1" ? country : null, rates: await rates() },
    { headers: { "Cache-Control": "private, max-age=3600" } },
  );
}
