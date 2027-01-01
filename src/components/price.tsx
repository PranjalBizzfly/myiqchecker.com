"use client";

import { useMemo, useSyncExternalStore } from "react";
import { countryName, countryOfZone } from "@/lib/time";
import { BASE_PRICES, LOCAL_PRICE_OVERRIDES, PRICE_COUNTRIES, currencyForCountry, currencyInfo, type PriceKey } from "@/content/pricing";
import "./country-prices.css";

/**
 * Country-aware prices. One shared store, so every <Price> on a page switches together.
 * Server HTML and first paint show the verified USD price (no layout shift, no hydration mismatch);
 * once the visitor's country is known the same element shows their currency.
 */
export type Source = "network" | "timezone" | "language" | "default";
type State = { currency: string; rates: Record<string, number> | null; /** The day the rates are from */ date: string | null; ready: boolean; country: string | null; source: Source; chosen: boolean };
const SERVER: State = { currency: "USD", rates: null, date: null, ready: false, country: null, source: "default", chosen: false };
let state: State = SERVER;
const listeners = new Set<() => void>();
let started = false;

const set = (patch: Partial<State>) => {
  state = { ...state, ...patch };
  listeners.forEach((l) => l());
};
const subscribe = (l: () => void) => {
  listeners.add(l);
  start();
  return () => listeners.delete(l);
};

/** Country from the browser alone: time zone first, then the region in the language setting. */
function guessCountry(): { country: string | null; source: Source } {
  try {
    const byZone = countryOfZone(Intl.DateTimeFormat().resolvedOptions().timeZone);
    if (byZone) return { country: byZone, source: "timezone" };
    const region = navigator.language.split("-").find((part) => /^[A-Z]{2}$/.test(part));
    if (region) return { country: region, source: "language" };
  } catch {
    /* fall through to USD */
  }
  return { country: null, source: "default" };
}

const COUNTRY_KEY = "price-country";
const FX_KEY = "fx-rates";
/** The browser's own copy of the last good rates is used for this long while the server has none. */
const FX_KEEP = 7 * 86_400_000;
const REFRESH = 3_600_000;

/** localStorage that never throws (it can be blocked). */
const saved = (key: string) => {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
};
const save = (key: string, value: string) => {
  try {
    localStorage.setItem(key, value);
  } catch {
    /* storage blocked */
  }
};

function savedRates(): Partial<State> {
  try {
    const fx = JSON.parse(saved(FX_KEY) ?? "null") as { rates?: Record<string, number>; date?: string } | null;
    if (fx?.rates && fx.date && Date.now() - Date.parse(fx.date) < FX_KEEP) return { rates: fx.rates, date: fx.date };
  } catch {
    /* unreadable: wait for the server */
  }
  return {};
}

let loadedAt = 0;
async function load() {
  loadedAt = Date.now();
  const patch: Partial<State> = { ready: true };
  try {
    const res = await fetch("/api/pricing-context");
    const j = res.ok ? ((await res.json()) as { country: string | null; rates: Record<string, number> | null; date: string | null }) : null;
    if (j?.rates && j.date) {
      patch.rates = j.rates;
      patch.date = j.date;
      save(FX_KEY, JSON.stringify({ rates: j.rates, date: j.date }));
    }
    if (j?.country && !state.chosen) {
      patch.country = j.country;
      patch.source = "network";
      patch.currency = currencyForCountry(j.country);
    }
  } catch {
    /* offline: the last good rates stay */
  }
  set(patch);
}

function start() {
  if (started || typeof window === "undefined") return;
  started = true;
  const picked = saved(COUNTRY_KEY);
  const chosen = !!picked && PRICE_COUNTRIES.includes(picked);
  // instant guess; the hosting platform's country header refines it below
  const where = chosen ? { country: picked, source: "default" as const } : guessCountry();
  set({ ...where, ...savedRates(), chosen, currency: currencyForCountry(where.country) });
  void load();
  // A page left open gets the new day's rates when the visitor comes back to it
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible" && Date.now() - loadedAt > REFRESH) void load();
  });
}

/** Shows every price on the site in this country's currency, and remembers the choice. */
export function setPriceCountry(country: string) {
  save(COUNTRY_KEY, country);
  set({ country, currency: currencyForCountry(country), chosen: true });
}

export function useCurrency() {
  const s = useSyncExternalStore(subscribe, () => state, () => SERVER);
  return s;
}

/** "symbol" tells the dollars apart (CA$, A$); where it is only the code, the short sign is used unless it could mean another currency. */
function money(currency: string, min: number, max: number) {
  const make = (currencyDisplay: "symbol" | "narrowSymbol") => new Intl.NumberFormat(currency === "INR" ? "en-IN" : "en", { style: "currency", currency, currencyDisplay, minimumFractionDigits: min, maximumFractionDigits: max });
  const sign = (f: Intl.NumberFormat) => f.formatToParts(1).find((p) => p.type === "currency")?.value ?? currency;
  const wide = make("symbol");
  if (sign(wide) !== currency) return wide;
  const narrow = make("narrowSymbol");
  return /^[$£¥]$/.test(sign(narrow)) ? wide : narrow;
}

/** A US dollar amount that is not a price (such as GDP per capita), in the visitor's currency without decimals. */
export function usdIn(usd: number, s: State): string {
  const rate = s.currency === "USD" ? 1 : s.rates?.[s.currency];
  return rate ? (s.currency === "USD" ? "" : "≈\u00a0") + money(s.currency, 0, 0).format(usd * rate) : money("USD", 0, 0).format(usd);
}

/** The amount in a currency: an owner-set override, else the USD price converted at the live rate. */
export function priceIn(key: PriceKey, s: State): { text: string; approx: boolean; currency: string; amount: number; format: (n: number) => string } {
  const base = BASE_PRICES[key];
  let cur = s.currency;
  const own = LOCAL_PRICE_OVERRIDES[cur]?.[key];
  const rate = s.rates?.[cur];
  let amount: number;
  let approx = false;
  if (cur === "USD") amount = base;
  else if (own != null) amount = own;
  else if (rate) {
    amount = base * rate;
    approx = true;
  } else {
    cur = "USD"; // no rate at all: never guess, show the verified USD price
    amount = base;
  }
  const { decimals } = currencyInfo(cur, approx ? rate : 1);
  const nf = money(cur, own != null && Number.isInteger(own) ? 0 : decimals, decimals);
  // the amount as shown, so sums made from it agree with the prices on the page
  return { text: nf.format(amount), approx, currency: cur, amount: Number(amount.toFixed(decimals)), format: (n) => nf.format(n) };
}

/** True when the rates are from today or yesterday (a new day's rates come out at different hours around the world). */
const isCurrent = (s: State) => !!s.date && Date.now() - Date.parse(s.date) < 2 * 86_400_000;

/** "1 USD = ₹85.61 · 1 Jan 2027": the rate behind the prices and the day it is from. Empty for US dollars. */
function rateLine(s: State, lang: string): string {
  const rate = s.currency === "USD" ? undefined : s.rates?.[s.currency];
  if (!rate || !s.date) return "";
  const decimals = rate < 1 ? 4 : 2;
  return `1 USD = ${money(s.currency, decimals, decimals).format(rate)} · ${new Intl.DateTimeFormat(lang === "en" ? "en-GB" : lang, { dateStyle: "medium", timeZone: "UTC" }).format(new Date(s.date))}`;
}

/** The country selector. Its list is filled in the browser, where the country names are known. */
function CountrySelect({ s }: { s: State }) {
  const lang = "en";
  const filled = s !== SERVER;
  const list = useMemo(
    () => (filled ? PRICE_COUNTRIES.map((c) => ({ c, name: countryName(c) })).sort((a, b) => a.name.localeCompare(b.name, lang)) : []),
    [filled, lang],
  );
  const value = s.country && PRICE_COUNTRIES.includes(s.country) ? s.country : "US";
  return (
    <select value={filled ? value : ""} onChange={(e) => setPriceCountry(e.target.value)} className="pc-select" data-price-country>
      {!filled && <option value="">{s.currency}</option>}
      {list.map(({ c, name }) => (
        <option key={c} value={c}>{name} ({currencyForCountry(c)})</option>
      ))}
    </select>
  );
}

/** Country selector with both prices in that country's currency, for the top of the Fair Pricing table. */
export function CountryPrices({ plans }: { plans: Record<PriceKey, string> }) {
  const lang = "en";
  const s = useCurrency();
  const line = rateLine(s, lang);
  return (
    <div className="pc" data-country-prices>
      <label className="pc-pick">
        <span>Display prices in</span>
        <CountrySelect s={s} />
      </label>
      <dl className="pc-prices" aria-live="polite">
        {(["single", "pack"] as const).map((id) => (
          <div key={id}><dt>{plans[id]}</dt><dd><Price item={id} /></dd></div>
        ))}
      </dl>
      <p className="pc-note">{line && <b dir="ltr">{line}</b>} <span><PriceNote s={s} /></span></p>
    </div>
  );
}

/** Three single tests against one 3-pack, both at regular prices. `share` is the pack's price as a part of the three singles. */
export function packSavings(s: State): { three: string; saved: string; approx: boolean; share: number } {
  let one = priceIn("single", s), pack = priceIn("pack", s);
  if (one.currency !== pack.currency) [one, pack] = [priceIn("single", SERVER), priceIn("pack", SERVER)];
  const three = one.amount * 3;
  return { three: one.format(three), saved: one.format(three - pack.amount), approx: one.approx || pack.approx, share: pack.amount / three };
}


export function Price({ item, className = "" }: { item: PriceKey; className?: string }) {
  const s = useCurrency();
  const p = priceIn(item, s);
  return (
    <span className={className} title={p.approx && isCurrent(s) ? `Approximate. Based on $${BASE_PRICES[item]} USD at today's rate; the final price is confirmed at checkout.` : undefined}>
      {p.approx && <span aria-label="approximately">≈&nbsp;</span>}
      {p.text}
    </span>
  );
}

const SOURCE_TEXT: Record<Source, string> = {
  network: "from your network location",
  timezone: "from your time zone",
  language: "from your browser language",
  default: "default",
};

/** No approved organization price exists, so only the currency of the quote is stated. */
export function CustomQuote() {
  const s = useCurrency();
  return <>Custom Quote, quoted in {s.currency}</>;
}

/** Where the shown price comes from. Silent when the rates are older than a day: the date beside it says so. */
function PriceNote({ s }: { s: State }) {
  const p = priceIn("single", s);
  if (s.currency === "USD") return "Verified prices are published in USD.";
  if (p.approx) return isCurrent(s) ? "Converted from the published USD price at today's rate. The exact amount is confirmed at checkout." : null;
  if (p.currency !== "USD") return "Local price as published.";
  return s.ready ? "Live rate unavailable right now, so the published USD price is shown." : null;
}

/** The bar above the plans: the country, where it came from, its currency and rate, and the country selector. */
export function CurrencyControl() {
  const s = useCurrency();
  const line = rateLine(s, "en");
  return (
    <div className="mb-8 flex flex-wrap items-center gap-x-4 gap-y-2 rounded-2xl border border-line bg-surface px-4 py-3 text-sm text-ink-2" data-currency-control>
      <span aria-live="polite">
        <strong className="text-ink">{s.country ? countryName(s.country) : "Country not detected"}</strong> {!s.chosen && <>({SOURCE_TEXT[s.source]}) </>}· prices in{" "}
        <strong className="text-ink">{s.currency}</strong>
        {s.chosen && " (your choice)"}
      </span>
      <label className="flex min-w-0 max-w-full items-center gap-2">
        <span className="shrink-0 font-semibold text-ink">Display prices in</span>
        <CountrySelect s={s} />
      </label>
      {line && <b className="text-ink" dir="ltr">{line}</b>}
      <span><PriceNote s={s} /></span>
    </div>
  );
}
