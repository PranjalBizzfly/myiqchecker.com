import { TOPICS, normalize, validateAll } from "@/lib/contact-validation";
import { countryByIso } from "@/lib/countries";
import { sendLeadToSalesforge, type Context } from "@/lib/salesforge/sender";

/** Long enough for the Salesforge send and its retry. */
export const maxDuration = 60;

/**
 * Contact form: re-runs every field rule, sends the lead to Salesforge and reports whether it was delivered.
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
    topic: input.topic === "other" ? `Other: ${input.otherTopic}` : (TOPICS.find((t) => t.value === input.topic)?.label ?? input.topic),
    // Only sent for "Other"; the CRM gets the typed topic as its own field as well as in the topic label
    other_topic: input.topic === "other" ? input.otherTopic : "",
  };
  const context: Context = {
    page: raw.page && typeof raw.page === "object" ? (raw.page as Context["page"]) : undefined,
    utm: raw.utm && typeof raw.utm === "object" ? (raw.utm as Context["utm"]) : undefined,
  };
  // The visitor is told it worked only once the CRM has accepted it
  const sent = await sendLeadToSalesforge("contact", submitted, context, { retries: 1, delaysMs: [800], timeoutMs: 8000 });
  if (!sent.delivered) return Response.json({ ok: false, delivery: true }, { status: 502 });
  return Response.json({ ok: true });
}
