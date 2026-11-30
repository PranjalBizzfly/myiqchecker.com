/**
 * Sends one lead to a Salesforge inbound webhook in the standard format. Never throws.
 *
 * Retries are held in memory: they are lost on a restart or deploy. On Vercel the send runs in
 * `after()` and is bound by the route's max duration, so the retry delays are kept short
 * (1 s, 5 s, 10 s; worst case ~56 s with timeouts — the route sets maxDuration to 60).
 *
 * A lead that is not delivered is logged in full on one "Salesforge lead NOT delivered" line. That
 * line holds the visitor's personal data: keep access to the logs restricted.
 */
import { createHmac, randomUUID } from "node:crypto";
import { SALESFORGE_FORMS, type SalesforgeForm } from "./forms";
import { getSalesforgeSettings, type SalesforgeSettings } from "./settings";

export type Context = { page?: { url?: string; title?: string }; utm?: Record<string, string | undefined> };
type Logger = Pick<Console, "info" | "warn" | "error">;
export type SendOptions = {
  retries?: number;
  timeoutMs?: number;
  delaysMs?: number[];
  fetch?: typeof fetch;
  settings?: SalesforgeSettings | (() => SalesforgeSettings);
  env?: Record<string, string | undefined>;
  logger?: Logger;
  forms?: Record<string, SalesforgeForm>;
};
export type SendResult = {
  delivered: boolean;
  status: number | null;
  body: string | null;
  webhookId: string | null;
  formId: string;
  listener: string | null;
  fallback: boolean;
};

const LEAD_KEYS = ["name", "first_name", "last_name", "phone", "email", "city", "state", "pincode", "language", "notes", "product", "external_id", "form", "page", "utm"];
const SECRET_FIELD = /pass(word)?|card|cvv|cvc|otp|token|secret|file/i;
const UTM_KEYS = ["source", "medium", "campaign", "term", "content"];
const warned = new Set<string>();

const cut = (v: unknown, n = 200) => (typeof v === "string" ? v.trim().slice(0, n) : typeof v === "number" ? String(v).slice(0, n) : "");

export function normalizePhone(raw: string, countryCode?: string): string {
  const p = raw.replace(/[\s\-.()]/g, "");
  if (!p) return "";
  if (p.startsWith("+")) return p;
  if (p.startsWith("00")) return "+" + p.slice(2);
  if (!countryCode) return p;
  const code = countryCode.replace(/\D/g, "");
  const rest = p.replace(/^0/, "");
  if (rest.startsWith(code) && rest.length - code.length >= 8) return "+" + rest;
  return "+" + code + rest;
}

export function buildBody(formId: string, form: SalesforgeForm, submitted: Record<string, unknown>, context: Context, countryCode?: string, externalId: string = randomUUID()) {
  const body: Record<string, unknown> = {};
  for (const [key, field] of Object.entries(form.fields)) {
    let v = cut(submitted[field as string], key === "notes" ? 4000 : 200);
    if (key === "phone") v = normalizePhone(v, countryCode);
    if (v) body[key] = v;
  }
  let product = "";
  if (form.product && "fixed" in form.product) product = form.product.fixed;
  else if (form.product && "field" in form.product) product = cut(submitted[form.product.field]);
  else if (form.product && "fromPage" in form.product) product = cut(context.page?.title);
  if (product) body.product = product;
  body.external_id = externalId;
  body.form = { id: formId, name: form.name };
  const page: Record<string, string> = {};
  if (cut(context.page?.url, 2000)) page.url = cut(context.page?.url, 2000);
  if (cut(context.page?.title)) page.title = cut(context.page?.title);
  if (Object.keys(page).length) body.page = page;
  const utm: Record<string, string> = {};
  for (const k of UTM_KEYS) if (cut(context.utm?.[k])) utm[k] = cut(context.utm?.[k]);
  if (Object.keys(utm).length) body.utm = utm;
  for (const field of form.extras ?? []) {
    if (SECRET_FIELD.test(field)) continue;
    const v = cut(submitted[field]);
    if (v) body[LEAD_KEYS.includes(field) ? `form_${field}` : field] = v;
  }
  return body;
}

/** Standard Webhooks signature: v1,base64(HMAC-SHA256(base64decode(secret after whsec_), "id.ts.body")). */
export function sign(secret: string, id: string, ts: number, body: string) {
  const key = Buffer.from(secret.replace(/^whsec_/, ""), "base64");
  return "v1," + createHmac("sha256", key).update(`${id}.${ts}.${body}`).digest("base64");
}

function warnOnce(logger: Logger, key: string, msg: string) {
  if (warned.has(key)) return;
  warned.add(key);
  logger.warn(msg);
}

export async function sendLeadToSalesforge(formId: string, submitted: Record<string, unknown>, context: Context = {}, options: SendOptions = {}): Promise<SendResult> {
  const logger = options.logger ?? console;
  const forms = options.forms ?? SALESFORGE_FORMS;
  const result: SendResult = { delivered: false, status: null, body: null, webhookId: null, formId, listener: null, fallback: false };
  try {
    const form = forms[formId];
    if (!form) {
      logger.error(`Salesforge: unknown form id "${formId}", nothing sent`);
      return result;
    }
    const routes = [...new Set(Object.values(forms).map((f) => f.route).filter(Boolean) as string[])];
    const settings = typeof options.settings === "function" ? options.settings() : options.settings ?? getSalesforgeSettings(options.env ?? process.env, routes);
    if (settings.disabledForms?.includes(formId)) return result;
    const route = settings.routeOverrides?.[formId] ?? form.route;

    const payload = buildBody(formId, form, submitted, context, settings.defaultCountryCode);
    const json = JSON.stringify(payload);
    const webhookId = `lead_${payload.external_id}`;
    result.webhookId = webhookId;
    if (!payload.name && !payload.first_name) logger.warn(`Salesforge: form "${formId}" lead has no name`);
    if (!payload.phone) logger.warn(`Salesforge: form "${formId}" lead has no phone; it will need review`);

    let listener: string | null = null;
    if (route && settings.listeners[route]?.url) listener = route;
    else if (settings.listeners.default?.url) {
      listener = "default";
      if (route) {
        result.fallback = true;
        warnOnce(logger, `route:${route}`, `Salesforge: route ${route} has no URL set (SALESFORGE_INBOUND_URL_${route}); using the default listener`);
      }
    }
    result.listener = listener;
    if (!listener) {
      warnOnce(logger, "no-listener", "Salesforge: no listener URL set (SALESFORGE_INBOUND_URL); leads are logged, not delivered");
      logger.error("Salesforge lead NOT delivered " + JSON.stringify({ formId, listener: null, status: null, webhookId, body: payload }));
      return result;
    }
    const { url, secret, token } = settings.listeners[listener];
    return await deliver(url as string, json, webhookId, { secret, token }, result, payload, options, logger);
  } catch (err) {
    logger.error(`Salesforge: unexpected error for form "${formId}": ${(err as Error).message}`);
    return result;
  }
}

/** Posts an already-built body (also used by --resend). */
export async function deliver(
  url: string,
  json: string,
  webhookId: string,
  auth: { secret?: string; token?: string },
  result: SendResult,
  payload: unknown,
  options: SendOptions,
  logger: Logger,
): Promise<SendResult> {
  const doFetch = options.fetch ?? fetch;
  const retries = options.retries ?? 3;
  const delays = options.delaysMs ?? [1000, 5000, 10000];
  const timeoutMs = options.timeoutMs ?? 10000;
  for (let attempt = 0; attempt <= retries; attempt++) {
    if (attempt > 0) await new Promise((r) => setTimeout(r, delays[Math.min(attempt - 1, delays.length - 1)]));
    const headers: Record<string, string> = { "content-type": "application/json", "webhook-id": webhookId };
    if (auth.secret) {
      const ts = Math.floor(Date.now() / 1000);
      headers["webhook-timestamp"] = String(ts);
      headers["webhook-signature"] = sign(auth.secret, webhookId, ts, json);
    } else if (auth.token) headers.authorization = `Bearer ${auth.token}`;
    let retry = false;
    try {
      const res = await doFetch(url, { method: "POST", headers, body: json, signal: AbortSignal.timeout(timeoutMs) });
      result.status = res.status;
      result.body = await res.text().catch(() => "");
      if (res.ok || res.status === 409) {
        result.delivered = true;
        if (res.status === 202 && /"status"\s*:\s*"test"/.test(result.body)) logger.info(`Salesforge: ${webhookId} received in test mode`);
        if (res.status === 202 && /"status"\s*:\s*"needs_review"/.test(result.body)) logger.warn(`Salesforge: ${webhookId} needs review (name or phone missing)`);
        return result;
      }
      retry = res.status === 408 || res.status === 429 || res.status >= 500;
    } catch (err) {
      result.status = null;
      result.body = (err as Error).message;
      retry = true;
    }
    if (!retry) break;
  }
  logger.error("Salesforge lead NOT delivered " + JSON.stringify({ formId: result.formId, listener: result.listener, status: result.status, webhookId, body: payload }));
  return result;
}
