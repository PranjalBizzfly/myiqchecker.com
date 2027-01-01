import { DEMO } from "@/content/demo";
import { checkCode, isPlan, pricingUrl, signupUrl } from "@/lib/offer-code";
import { SITE } from "@/lib/site";
import { dateIn } from "@/lib/time";

export const dynamic = "force-dynamic";

/**
 * From the pricing page to Get Started: checks the code again and carries the plan and the code along.
 * A plan with a code that is not valid now goes back to the pricing page, which says why.
 */
export function GET(req: Request) {
  const q = new URL(req.url).searchParams;
  const plan = q.get("plan");
  const chosen = isPlan(plan) ? plan : undefined;
  const code = q.get("coupon");
  const result = checkCode(code, dateIn(DEMO.timeZone));
  const refused = !result.ok && code && chosen;
  const to = refused ? pricingUrl(req.headers.get("referer"), code.slice(0, 40)) : signupUrl(SITE.app.signup, chosen, result.ok ? result.offer.code : undefined);
  return new Response(null, { status: 303, headers: { Location: to, "Cache-Control": "no-store" } });
}
