import { DEMO } from "@/content/demo";
import { countryByIso } from "@/lib/countries";
import { normalizeDemo, validateDemo } from "@/lib/demo-validation";
import { sendLeadToSalesforge, type Context } from "@/lib/salesforge/sender";
import { formatDay, formatTime, zonedToUtc } from "@/lib/time";

export const maxDuration = 60;

/** Book a Demo: validates, then answers only after the CRM has (or has not) accepted the request. */
export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return Response.json({ ok: false, errors: {} }, { status: 400 });
  }
  if (!body || typeof body !== "object") return Response.json({ ok: false, errors: {} }, { status: 400 });
  const raw = body as Record<string, unknown>;
  const input = normalizeDemo(raw);
  const errors = validateDemo(input);
  if (Object.keys(errors).length) return Response.json({ ok: false, errors }, { status: 422 });

  // Both times are worked out here from the business slot: the browser's own conversion is never trusted
  const at = zonedToUtc(input.date, input.slot, DEMO.timeZone);
  const business = `${formatDay(at, DEMO.timeZone)}, ${formatTime(at, DEMO.timeZone)} ${DEMO.timeZoneAbbr} (${input.date} ${input.slot} ${DEMO.timeZone})`;
  const local = `${formatDay(at, input.timeZone)}, ${formatTime(at, input.timeZone)} (${input.timeZone})`;
  const dial = countryByIso(input.country)?.dial;
  const context: Context = {
    page: raw.page && typeof raw.page === "object" ? (raw.page as Context["page"]) : undefined,
    utm: raw.utm && typeof raw.utm === "object" ? (raw.utm as Context["utm"]) : undefined,
  };
  const sent = await sendLeadToSalesforge(
    "demo",
    {
      name: input.name,
      email: input.email,
      phone: dial ? `+${dial}${input.phone}` : input.phone,
      company: input.company,
      message: [`Demo request: ${business}.`, `Visitor's time: ${local}.`, input.notes && `Notes: ${input.notes}`].filter(Boolean).join(" "),
      demo_slot_business: business,
      demo_slot_local: local,
      visitor_time_zone: input.timeZone,
    },
    context,
    { retries: 1, delaysMs: [800], timeoutMs: 8000 },
  );
  if (!sent.delivered) return Response.json({ ok: false, delivery: true }, { status: 502 });
  return Response.json({ ok: true });
}
