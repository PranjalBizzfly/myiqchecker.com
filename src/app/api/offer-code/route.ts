import { checkCode } from "@/lib/offer-code";
import { dateIn } from "@/lib/time";
import { DEMO } from "@/content/demo";

export const dynamic = "force-dynamic";

/** Is this offer code valid now, and what do the plans cost with it? Decided by the server's own clock and prices. */
export function GET(req: Request) {
  const result = checkCode(new URL(req.url).searchParams.get("code"), dateIn(DEMO.timeZone));
  return Response.json(result, { headers: { "Cache-Control": "no-store" } });
}
