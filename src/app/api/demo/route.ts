import { DEMO } from "@/content/demo";
import { normalizeBooking, phoneNumber, validateBooking, websiteUrl } from "@/lib/booking";
import { sendLeadToSalesforge, type Context } from "@/lib/salesforge/sender";
import { formatTime, utcOffsetLabel } from "@/lib/time";

/** Long enough for two tries of 8 seconds. */
export const maxDuration = 60;

const day = (at: number, zone: string) => new Intl.DateTimeFormat("en-GB", { timeZone: zone, weekday: "short", day: "numeric", month: "short", year: "numeric" }).format(at);

/** Book a Call: checks everything again, then answers only after Salesforge has (or has not) accepted the request. */
export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return Response.json({ ok: false, errors: {} }, { status: 400 });
  }
  if (!body || typeof body !== "object" || Array.isArray(body)) return Response.json({ ok: false, errors: {} }, { status: 400 });
  const raw = body as Record<string, unknown>;
  const input = normalizeBooking(raw);
  const errors = validateBooking(input);
  if (Object.keys(errors).length) return Response.json({ ok: false, errors }, { status: 422 });

  // The times as text are worked out here: the browser's own conversion is never trusted
  const from = Date.parse(input.start);
  const to = from + input.length * 60000;
  const asText = (zone: string, name: string) => `${day(from, zone)}, ${formatTime(from, zone)} – ${formatTime(to, zone)} (${name})`;
  const context: Context = {
    page: raw.page && typeof raw.page === "object" ? (raw.page as Context["page"]) : undefined,
    utm: raw.utm && typeof raw.utm === "object" ? (raw.utm as Context["utm"]) : undefined,
  };
  const sent = await sendLeadToSalesforge(
    "demo",
    {
      name: input.name,
      email: input.email,
      phone: phoneNumber(input.phone, input.country),
      notes: input.notes,
      company: input.company,
      team_size: input.size,
      role: input.role,
      website: input.website && websiteUrl(input.website),
      purpose: DEMO.topics.find((t) => t.id === input.purpose)?.label,
      guests: input.guests.join(", "),
      consent: "yes",
      length: `${input.length} minutes`,
      start: new Date(from).toISOString(),
      timezone: input.zone,
      business_time: asText(DEMO.timeZone, DEMO.timeZoneAbbr),
      local_time: asText(input.zone, `${input.zone}, ${utcOffsetLabel(input.zone, from)}`),
    },
    context,
    { retries: 1, delaysMs: [800], timeoutMs: 8000 },
  );
  if (!sent.delivered) return Response.json({ ok: false, delivery: true }, { status: 502 });
  return Response.json({ ok: true });
}
