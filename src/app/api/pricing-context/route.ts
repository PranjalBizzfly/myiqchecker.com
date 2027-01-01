import { readFx } from "@/lib/fx";

export const dynamic = "force-dynamic";

/**
 * Where the visitor is and what a US dollar is worth in each currency, with the day the rates are from.
 * The country comes from the hosting platform's request header (nothing is sent to a third party);
 * when it is absent the browser falls back to its own time zone and language.
 */
export async function GET(req: Request) {
  const h = req.headers;
  const country = (h.get("cf-ipcountry") || h.get("x-vercel-ip-country") || h.get("cloudfront-viewer-country") || h.get("x-country-code") || "").toUpperCase();
  const fx = await readFx();
  return Response.json(
    { country: /^[A-Z]{2}$/.test(country) && country !== "XX" && country !== "T1" ? country : null, rates: fx?.rates ?? null, date: fx?.date ?? null },
    { headers: { "Cache-Control": fx ? "private, max-age=900" : "no-store" } },
  );
}
