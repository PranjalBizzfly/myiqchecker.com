/**
 * Sends test leads to Salesforge through the real sender and forms list, with no retries.
 *   npm run salesforge:test-lead -- --form contact
 *   npm run salesforge:test-lead -- --all
 *   npm run salesforge:test-lead -- --resend lead.txt   (a "NOT delivered" log line, or just its JSON)
 * Reads SALESFORGE_* from the environment (.env.local is loaded if present). Exit 0 = all delivered.
 */
import { existsSync, readFileSync } from "node:fs";
import { SALESFORGE_FORMS } from "../src/lib/salesforge/forms";
import { deliver, sendLeadToSalesforge } from "../src/lib/salesforge/sender";
import { getSalesforgeSettings } from "../src/lib/salesforge/settings";

if (existsSync(".env.local")) process.loadEnvFile(".env.local");

const args = process.argv.slice(2);
const opt = { retries: 0 };
const routes = [...new Set(Object.values(SALESFORGE_FORMS).map((f) => f.route).filter(Boolean) as string[])];
const settings = getSalesforgeSettings(process.env, routes);

function sample(formId: string) {
  const form = SALESFORGE_FORMS[formId];
  const digits = String(Math.floor(6e9 + Math.random() * 3.99e9));
  const s: Record<string, string> = {};
  const f = form.fields;
  if (f.name) s[f.name] = `Test Lead (${formId})`;
  if (f.first_name) s[f.first_name] = "Test";
  if (f.last_name) s[f.last_name] = `Lead (${formId})`;
  if (f.phone) s[f.phone] = (settings.defaultCountryCode ?? "") + digits;
  if (f.email) s[f.email] = "test.lead@example.com";
  if (f.notes) s[f.notes] = "Test from myiqchecker.com";
  for (const e of form.extras ?? []) s[e] = "Sample";
  if (form.product && "field" in form.product) s[form.product.field] = form.product.options[0];
  return s;
}

async function sendForm(id: string) {
  if (!SALESFORGE_FORMS[id]) {
    console.error(`Unknown form "${id}". Forms: ${Object.keys(SALESFORGE_FORMS).join(", ")}`);
    return false;
  }
  const r = await sendLeadToSalesforge(id, sample(id), { page: { url: "https://myiqchecker.com/contact", title: "Test lead" } }, opt);
  console.log(`${id} · ${r.listener ?? "none"} · ${r.status ?? "-"} · ${r.body ?? ""}`);
  return r.delivered;
}

async function resend(file: string) {
  const text = readFileSync(file, "utf8");
  const saved = JSON.parse(text.slice(text.indexOf("{")));
  const body = saved.body;
  const formId: string = body?.form?.id;
  const form = SALESFORGE_FORMS[formId];
  if (!form) throw new Error(`No form "${formId}" in the forms list`);
  const route = form.route && settings.listeners[form.route]?.url ? form.route : "default";
  const l = settings.listeners[route];
  if (!l?.url) throw new Error("No listener URL set");
  const result = { delivered: false, status: null, body: null, webhookId: `lead_${body.external_id}`, formId, listener: route, fallback: false };
  const r = await deliver(l.url, JSON.stringify(body), result.webhookId, l, result, body, opt, console);
  console.log(`${formId} · ${route} · ${r.status ?? "-"} · ${r.body ?? ""}`);
  return r.delivered;
}

let ok = true;
const i = (k: string) => args.indexOf(k);
if (i("--form") >= 0) ok = await sendForm(args[i("--form") + 1]);
else if (i("--all") >= 0) for (const id of Object.keys(SALESFORGE_FORMS)) ok = (await sendForm(id)) && ok;
else if (i("--resend") >= 0) ok = await resend(args[i("--resend") + 1]);
else {
  console.log("Use --form <id>, --all or --resend <file>");
  ok = false;
}
process.exit(ok ? 0 : 1);
