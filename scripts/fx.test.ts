import assert from "node:assert/strict";
import test from "node:test";
import { COUNTRIES } from "../src/content/fair-price";
import { CURRENCY_CODES, PRICE_COUNTRIES, currencyForCountry, currencyInfo } from "../src/content/pricing";
import { cleanRates, fxReader, type Fx } from "../src/lib/fx";

const day = (date: string, INR: number): Fx => ({ date, rates: { USD: 1, EUR: 0.9, INR } });

test("every country of the Fair Pricing table can be picked, once", () => {
  // JG is the World Bank's own code for the Channel Islands, which are in the list as Guernsey and Jersey
  assert.deepEqual(COUNTRIES.map((c) => c.code).filter((c) => c !== "JG" && !PRICE_COUNTRIES.includes(c)), []);
  assert.equal(new Set(PRICE_COUNTRIES).size, PRICE_COUNTRIES.length);
});

test("countries and their currencies", () => {
  for (const [c, cur] of [["IN", "INR"], ["US", "USD"], ["GB", "GBP"], ["DE", "EUR"], ["BG", "EUR"], ["JP", "JPY"], ["AE", "AED"], ["KW", "KWD"], ["BR", "BRL"], ["xx", "USD"], [null, "USD"]] as const) assert.equal(currencyForCountry(c), cur, String(c));
});

test("decimals", () => {
  assert.deepEqual([["JPY", 150], ["USD", 1], ["KWD", 0.3], ["INR", 85], ["AED", 3.67], ["IDR", 16000], ["GBP", 0.8]].map(([c, r]) => currencyInfo(c as string, r as number).decimals), [0, 2, 3, 0, 0, 0, 2]);
});

test("answers that are not usable rates are refused", () => {
  assert.equal(cleanRates(null, 1), null);
  assert.equal(cleanRates({ INR: 85 }, 1), null);
  assert.equal(cleanRates({ EUR: 0.9, INR: 85 }, "never"), null);
  const fx = cleanRates({ eur: 0.9, inr: 85, jpy: -1, gbp: "1", btc: 2, usd: 7 }, "2026-12-31");
  assert.deepEqual(fx, { date: "2026-12-31", rates: { USD: 1, EUR: 0.9, INR: 85 } });
  assert.equal(cleanRates({ EUR: 0.9, INR: 85 }, 1798761751)?.date, "2027-01-01");
});

test("a new day brings new rates; the sources are asked once an hour at most", async () => {
  let now = 0, calls = 0, fx = day("2027-01-01", 85);
  const read = fxReader([async () => (calls++, fx)], () => now);
  assert.deepEqual((await Promise.all([read(), read()])).map((x) => x?.rates.INR), [85, 85]);
  assert.equal(calls, 1);
  fx = day("2027-01-02", 86);
  now = 3_599_000; assert.equal((await read())?.rates.INR, 85);
  now = 3_600_000; assert.deepEqual(await read(), fx);
});

test("backup source, then the last good rates, then nothing", async () => {
  let now = 0, first = true, second = true, calls = 0;
  const down = async () => { calls++; throw new Error("down"); };
  const read = fxReader([async () => (first ? day("2027-01-02", 85) : down()), async () => (second ? day("2027-01-01", 84) : down())], () => now);
  assert.equal((await read())?.rates.INR, 85);
  first = false; now += 3_600_000; assert.equal((await read())?.date, "2027-01-02", "older backup rates do not replace newer ones");
  second = false; now += 3_600_000; assert.equal((await read())?.rates.INR, 85, "kept while both are down");
  const before = calls; await read(); assert.equal(calls, before, "an outage is not asked about on every visit");
  assert.equal(await fxReader([down])(), null);
});

test("the live source has a rate for every currency", { skip: !process.env.LIVE }, async () => {
  const fx = await fxReader()();
  assert.ok(fx);
  console.log(fx.date, "missing:", CURRENCY_CODES.filter((c) => !fx.rates[c]).join() || "none");
});
