import { after } from "next/server";
import { TOPICS, normalize, validateAll } from "@/lib/contact-validation";
import { countryByIso } from "@/lib/countries";
import { sendLeadToSalesforge, type Context } from "@/lib/salesforge/sender";

/** Long enough for the Salesforge send and its retries, which run after the response. */
export const maxDuration = 60;

/**
 * Contact form: re-runs every field rule, answers the visitor, then sends the lead to Salesforge
 * in the background (the visitor never waits for it, and a Salesforge failure never breaks the form).
 */
export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return Response.json({ ok: false, errors: { message: "The form could not be read. Please try again." } }, { status: 400 });
  }
  if (!body || typeof body !== "object") return Response.json({ ok: false, errors: {} }, { status: 400 });
  const raw = body as Record<string, unknown>;
  const input = normalize(raw);
  const errors = validateAll(input);
  if (Object.keys(errors).length) return Response.json({ ok: false, errors }, { status: 422 });

  const dial = countryByIso(input.country)?.dial;
  const submitted = {
    ...input,
    phone: dial ? `+${dial}${input.phone}` : input.phone,
    topic: TOPICS.find((t) => t.value === input.topic)?.label ?? input.topic,
  };
  const context: Context = {
    page: raw.page && typeof raw.page === "object" ? (raw.page as Context["page"]) : undefined,
    utm: raw.utm && typeof raw.utm === "object" ? (raw.utm as Context["utm"]) : undefined,
  };
  after(() => sendLeadToSalesforge("contact", submitted, context));
  return Response.json({ ok: true });
}
