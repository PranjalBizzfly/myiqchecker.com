// Offer codes: only the code of an offer that is live now lowers a price. Run: npm run test:offer-code
import assert from "node:assert/strict";
import test from "node:test";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { createJiti } from "jiti";

process.env.NEXT_PUBLIC_OFFER_CODES = "preview"; // test the draft values too
const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const jiti = createJiti(import.meta.url, { alias: { "@": join(root, "src") } });
const { checkCode, claimHref, discounted, isPlan, pricingUrl, signupUrl, startHref } = (await jiti.import(join(root, "src/lib/offer-code.ts"))) as typeof import("../src/lib/offer-code");
const { OFFERS, OFFER_CODES, offerCode } = (await jiti.import(join(root, "src/content/offers.ts"))) as typeof import("../src/content/offers");
const { dateIn } = (await jiti.import(join(root, "src/lib/time.ts"))) as typeof import("../src/lib/time");

test("every listed offer has its own code and a sensible discount; the invitation-only deal has none", () => {
  const codes = Object.values(OFFER_CODES).map((c) => c!.code);
  assert.equal(new Set(codes).size, codes.length);
  for (const o of OFFERS) {
    const c = offerCode(o);
    assert.equal(!!c, o.listed, o.slug);
    if (c) assert.ok(/^[A-Z0-9]{4,20}$/.test(c.code) && Number.isInteger(c.percent) && c.percent > 0 && c.percent < 100, o.slug);
  }
});

test("each code works on each day of its own offer and on no other day, for two years", () => {
  for (let t = Date.UTC(2026, 11, 1); t < Date.UTC(2028, 11, 31); t += 86400000) {
    const day = new Date(t).toISOString().slice(0, 10), year = Number(day.slice(0, 4));
    for (const o of OFFERS.filter((x) => offerCode(x))) {
      const live = [year - 1, year].some((y) => { const d = o.dates!(y); return d.start <= day && day <= d.end; });
      const r = checkCode(offerCode(o)!.code, day);
      assert.equal(r.ok, live, `${o.slug} ${day}`);
      if (r.ok) assert.deepEqual([r.offer.slug, r.offer.percent], [o.slug, offerCode(o)!.percent]);
      else assert.equal(r.reason, "upcoming");
    }
  }
});

test("New Year: the prices, upper and lower case, and the end at midnight in India", () => {
  const r = checkCode(" newyear25 ", "2027-01-01");
  assert.ok(r.ok);
  assert.deepEqual(r.offer.prices, { single: { regular: 3.99, offer: 2.99 }, pack: { regular: 9.99, offer: 7.49 } });
  assert.equal(new Date(r.offer.endsAt).toISOString(), "2027-01-01T18:30:00.000Z");
  const on = (iso: string) => checkCode("NEWYEAR25", dateIn("Asia/Kolkata", Date.parse(iso))).ok;
  assert.deepEqual([on("2026-12-30T18:29:59Z"), on("2026-12-30T18:30:00Z"), on("2027-01-01T18:29:59Z"), on("2027-01-01T18:30:00Z")], [false, true, true, false]);
});

test("unknown, empty and hostile codes are refused", () => {
  for (const bad of ["", " ", "NOPE", "NEWYEAR2", "NEWYEAR25 OR 1=1", "<script>", "x".repeat(5000), null, undefined, 25, {}, ["NEWYEAR25"]]) assert.deepEqual(checkCode(bad, "2027-01-01"), { ok: false, reason: "unavailable" });
});

test("rounding", () => {
  assert.equal(discounted(3.99, 20), 3.19);
  assert.equal(discounted(9.99, 15), 8.49);
  assert.equal(discounted(359, 25, 0), 269);
  assert.equal(discounted(1.005, 0), 1.01);
});

test("links carry the offer's own code and the plan", () => {
  const o = OFFERS.find((x) => x.slug === "new_year_offer")!;
  assert.equal(claimHref(o), "/pricing?coupon=NEWYEAR25#plans");
  assert.equal(claimHref(o, "pack"), "/pricing?coupon=NEWYEAR25&plan=pack#plans");
  assert.equal(claimHref(OFFERS.find((x) => x.slug === "secret_deal")!), "/pricing#plans");
  assert.equal(startHref("NEWYEAR25", "pack"), "/api/get-started?plan=pack&coupon=NEWYEAR25");
  assert.equal(signupUrl("https://example.com/signup", "pack", "NEWYEAR25"), "https://example.com/signup?plan=pack&coupon=NEWYEAR25");
  assert.deepEqual([isPlan("single"), isPlan("pack"), isPlan("org"), isPlan("toString"), isPlan(null)], [true, true, false, false, false]);
});

test("a refused code returns to this site's own pricing page, in the visitor's language", () => {
  const q = "?coupon=LOVE15#plans";
  assert.equal(pricingUrl("https://myiqchecker.com/in/hi/pricing?coupon=LOVE15", "LOVE15"), "/in/hi/pricing" + q);
  for (const r of [null, "", "nonsense", "https://evil.example//evil.example/pricing", "https://x.test/a/b/c/pricing", "https://x.test/faq"]) assert.equal(pricingUrl(r, "LOVE15"), "/pricing" + q);
});
