import { normalize, validateAll } from "@/lib/contact-validation";

/**
 * Server-side check for the contact form. It re-runs every field rule and returns field errors.
 * There is no mail service in this project: a valid submission is acknowledged and the browser
 * then opens the visitor's email app, as before.
 */
export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return Response.json({ ok: false, errors: { message: "The form could not be read. Please try again." } }, { status: 400 });
  }
  if (!body || typeof body !== "object") return Response.json({ ok: false, errors: {} }, { status: 400 });
  const input = normalize(body as Record<string, unknown>);
  const errors = validateAll(input);
  if (Object.keys(errors).length) return Response.json({ ok: false, errors }, { status: 422 });
  return Response.json({ ok: true, data: input });
}
