/** Salesforge sender tests: npm run test:salesforge */
import { test } from "node:test";
import assert from "node:assert/strict";
import { SALESFORGE_FORMS, type SalesforgeForm } from "../src/lib/salesforge/forms";
import { normalizePhone, sendLeadToSalesforge, sign, type SendOptions } from "../src/lib/salesforge/sender";

const SECRET = "whsec_" + Buffer.from("test-secret-key-123456").toString("base64");
const ROUTE_SECRET = "whsec_" + Buffer.from("route-secret-key-98765").toString("base64");
type Call = { url: string; headers: Record<string, string>; body: string };

function mock(statuses: (number | "throw")[] = [201]) {
  const calls: Call[] = [];
  const logs: string[] = [];
  const fetch = (async (url: string, init: RequestInit) => {
    calls.push({ url, headers: init.headers as Record<string, string>, body: init.body as string });
    const s = statuses[Math.min(calls.length - 1, statuses.length - 1)];
    if (s === "throw") throw new Error("timeout");
    return new Response("{}", { status: s });
  }) as typeof globalThis.fetch;
  const logger = { info: (m: string) => logs.push(m), warn: (m: string) => logs.push(m), error: (m: string) => logs.push(m) };
  return { calls, logs, opts: (env: Record<string, string>, extra: SendOptions = {}): SendOptions => ({ fetch, logger, env, delaysMs: [1], timeoutMs: 50, ...extra }) };
}

const FORMS: Record<string, SalesforgeForm> = {
  ...SALESFORGE_FORMS,
  booking: { name: "Booking", fields: { name: "n", phone: "p" }, extras: ["email", "visit_date", "password"], product: { fixed: "Visit" }, route: "BOOKING" },
};

test("every form builds the standard body and calls its listener once", async () => {
  for (const [id, form] of Object.entries(SALESFORGE_FORMS)) {
    const m = mock();
    const submitted: Record<string, string> = { unlisted: "x" };
    for (const [k, f] of Object.entries(form.fields)) submitted[f as string] = k === "phone" ? "+919876543210" : `v-${k}`;
    for (const e of form.extras ?? []) submitted[e] = "extra";
    if (form.product && "field" in form.product) submitted[form.product.field] = form.product.options[1];
    const r = await sendLeadToSalesforge(id, submitted, { page: { url: "https://x/y", title: "T" }, utm: { source: "g" } }, m.opts({ SALESFORGE_INBOUND_URL: "https://sf/hook" }));
    assert.equal(r.delivered, true);
    assert.equal(m.calls.length, 1);
    const body = JSON.parse(m.calls[0].body);
    assert.equal(body.form.id, id);
    assert.equal(body.phone, "+919876543210");
    assert.ok(body.name || body.first_name);
    assert.equal(body.unlisted, undefined);
    for (const e of form.extras ?? []) assert.equal(body[e] ?? body[`form_${e}`], "extra");
    if (form.product && "field" in form.product) assert.equal(body.product, form.product.options[1]);
    assert.deepEqual(body.utm, { source: "g" });
    assert.match(body.external_id, /^[0-9a-f-]{36}$/);
    assert.equal(m.calls[0].headers["webhook-id"], `lead_${body.external_id}`);
  }
});

test("fixed product, route listener with its own secret, extras renamed and secrets dropped", async () => {
  const m = mock();
  const env = { SALESFORGE_INBOUND_URL: "https://sf/default", SALESFORGE_INBOUND_SECRET: SECRET, SALESFORGE_INBOUND_URL_BOOKING: "https://sf/booking", SALESFORGE_INBOUND_SECRET_BOOKING: ROUTE_SECRET };
  const r = await sendLeadToSalesforge("booking", { n: "Asha", p: "+919800000000", email: "a@b.c", visit_date: "Mon", password: "x" }, {}, m.opts(env, { forms: FORMS }));
  assert.equal(r.listener, "BOOKING");
  const c = m.calls[0];
  assert.equal(c.url, "https://sf/booking");
  const body = JSON.parse(c.body);
  assert.equal(body.product, "Visit");
  assert.equal(body.form_email, "a@b.c");
  assert.equal(body.email, undefined);
  assert.equal(body.password, undefined);
  const ts = Number(c.headers["webhook-timestamp"]);
  assert.equal(c.headers["webhook-signature"], sign(ROUTE_SECRET, c.headers["webhook-id"], ts, c.body));
  assert.notEqual(c.headers["webhook-signature"], sign(SECRET, c.headers["webhook-id"], ts, c.body));
});

test("missing route URL falls back to default; no URL at all logs NOT delivered", async () => {
  const m = mock();
  const r = await sendLeadToSalesforge("booking", { n: "A", p: "+910000000000" }, {}, m.opts({ SALESFORGE_INBOUND_URL: "https://sf/default" }, { forms: FORMS }));
  assert.equal(r.fallback, true);
  assert.equal(r.listener, "default");
  assert.ok(m.logs.some((l) => l.includes("route BOOKING")));
  const m2 = mock();
  const r2 = await sendLeadToSalesforge("contact", { name: "A", phone: "+911234567890" }, {}, m2.opts({}));
  assert.equal(r2.delivered, false);
  assert.equal(m2.calls.length, 0);
  assert.ok(m2.logs.some((l) => l.startsWith("Salesforge lead NOT delivered ")));
});

test("unknown form sends nothing", async () => {
  const m = mock();
  await sendLeadToSalesforge("newsletter", { email: "a@b.c" }, {}, m.opts({ SALESFORGE_INBOUND_URL: "https://sf" }));
  assert.equal(m.calls.length, 0);
});

test("bearer token: authorization and webhook-id sent, no signature", async () => {
  const m = mock();
  await sendLeadToSalesforge("contact", { name: "A", phone: "+911234567890" }, {}, m.opts({ SALESFORGE_INBOUND_URL: "https://sf", SALESFORGE_INBOUND_TOKEN: "tok" }));
  const h = m.calls[0].headers;
  assert.equal(h.authorization, "Bearer tok");
  assert.ok(h["webhook-id"]);
  assert.equal(h["webhook-signature"], undefined);
});

test("5xx is retried with the same webhook-id; 401 is not retried and is logged in full", async () => {
  const m = mock([503, 503, 201]);
  const r = await sendLeadToSalesforge("contact", { name: "A", phone: "+911234567890" }, {}, m.opts({ SALESFORGE_INBOUND_URL: "https://sf", SALESFORGE_INBOUND_SECRET: SECRET }));
  assert.equal(r.delivered, true);
  assert.equal(m.calls.length, 3);
  assert.equal(new Set(m.calls.map((c) => c.headers["webhook-id"])).size, 1);
  const m2 = mock([401]);
  const r2 = await sendLeadToSalesforge("contact", { name: "A", phone: "+911234567890" }, {}, m2.opts({ SALESFORGE_INBOUND_URL: "https://sf" }));
  assert.equal(r2.delivered, false);
  assert.equal(m2.calls.length, 1);
  const line = m2.logs.find((l) => l.startsWith("Salesforge lead NOT delivered "))!;
  const saved = JSON.parse(line.slice(line.indexOf("{")));
  assert.equal(saved.formId, "contact");
  assert.equal(saved.body.name, "A");
});

test("Salesforge failing never throws, and the send was attempted", async () => {
  const m = mock(["throw"]);
  const r = await sendLeadToSalesforge("contact", { name: "A", phone: "+911234567890" }, {}, m.opts({ SALESFORGE_INBOUND_URL: "https://sf" }));
  assert.equal(r.delivered, false);
  assert.equal(m.calls.length, 4);
});

test("409 and 202 count as delivered", async () => {
  for (const s of [409, 202, 200]) {
    const m = mock([s]);
    const r = await sendLeadToSalesforge("contact", { name: "A", phone: "+911234567890" }, {}, m.opts({ SALESFORGE_INBOUND_URL: "https://sf" }));
    assert.equal(r.delivered, true);
  }
});

test("phone rules", () => {
  assert.equal(normalizePhone("098765 43210", "+91"), "+919876543210");
  assert.equal(normalizePhone("0091 98765 43210", "+91"), "+919876543210");
  assert.equal(normalizePhone("919876543210", "+91"), "+919876543210");
  assert.equal(normalizePhone("(987) 654-3210"), "9876543210");
});
