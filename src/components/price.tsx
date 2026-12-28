"use client";

import { useSyncExternalStore } from "react";
import { countryName, countryOfZone } from "@/lib/time";
import { BASE_PRICES, CURRENCIES, LOCAL_PRICE_OVERRIDES, currencyForCountry, currencyInfo, type PriceKey } from "@/content/pricing";

/**
 * Country-aware prices. One shared store, so every <Price> on a page switches together.
 * Server HTML and first paint show the verified USD price (no layout shift, no hydration mismatch);
 * once the visitor's country is known the same element shows their currency.
 */
export type Source = "network" | "timezone" | "language" | "default";
type State = { currency: string; rates: Record<string, number> | null; ready: boolean; country: string | null; source: Source; chosen: boolean };
const SERVER: State = { currency: "USD", rates: null, ready: false, country: null, source: "default", chosen: false };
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

function start() {
  if (started || typeof window === "undefined") return;
  started = true;
  let saved: string | null = null;
  try {
    saved = localStorage.getItem("currency");
  } catch {
    /* storage blocked */
  }
  const valid = (c: string | null) => !!c && CURRENCIES.some((x) => x.code === c);
  const guess = guessCountry();
  // instant guess; the hosting platform's country header refines it below
  set({ ...guess, chosen: valid(saved), currency: valid(saved) ? saved! : currencyForCountry(guess.country) });
  fetch("/api/pricing-context")
    .then((r) => (r.ok ? r.json() : null))
    .then((j: { country: string | null; rates: Record<string, number> | null } | null) => {
      const patch: Partial<State> = { ready: true };
      if (j?.rates) patch.rates = j.rates;
      if (j?.country) {
        patch.country = j.country;
        patch.source = "network";
        if (!state.chosen) patch.currency = currencyForCountry(j.country);
      }
      set(patch);
    })
    .catch(() => set({ ready: true }));
}

export function setCurrency(code: string) {
  try {
    localStorage.setItem("currency", code);
  } catch {
    /* storage blocked */
  }
  set({ currency: code, chosen: true });
}

export function useCurrency() {
  const s = useSyncExternalStore(subscribe, () => state, () => SERVER);
  return s;
}

/** The amount in a currency: an owner-set override, else the USD price converted at the live rate. */
export function priceIn(key: PriceKey, s: State): { text: string; approx: boolean; currency: string; amount: number; format: (n: number) => string } {
  const base = BASE_PRICES[key];
  let cur = s.currency;
  const own = LOCAL_PRICE_OVERRIDES[cur]?.[key];
  let amount: number;
  let approx = false;
  if (cur === "USD") amount = base;
  else if (own != null) amount = own;
  else if (s.rates?.[cur]) {
    amount = base * s.rates[cur];
    approx = true;
  } else {
    cur = "USD"; // rates unavailable: never guess, show the verified USD price
    amount = base;
  }
  const info = currencyInfo(cur);
  const nf = new Intl.NumberFormat("en", { style: "currency", currency: cur, currencyDisplay: "narrowSymbol", minimumFractionDigits: approx ? info.decimals : own != null && Number.isInteger(own) ? 0 : info.decimals, maximumFractionDigits: info.decimals });
  // the amount as shown, so sums made from it agree with the prices on the page
  return { text: nf.format(amount), approx, currency: cur, amount: Number(amount.toFixed(info.decimals)), format: (n) => nf.format(n) };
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
    <span className={className} title={p.approx ? `Approximate. Based on $${BASE_PRICES[item]} USD at today's rate; the final price is confirmed at checkout.` : undefined}>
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

/** The bar above the plans: detected country, where it came from, currency, and a manual override. */
export function CurrencyControl() {
  const s = useCurrency();
  const p = priceIn("single", s);
  return (
    <div className="mb-8 flex flex-wrap items-center gap-x-4 gap-y-2 rounded-2xl border border-line bg-surface px-4 py-3 text-sm text-ink-2" data-currency-control>
      <span aria-live="polite">
        <strong className="text-ink">{s.country ? countryName(s.country) : "Country not detected"}</strong> ({SOURCE_TEXT[s.source]}) · prices in{" "}
        <strong className="text-ink">{s.currency}</strong>
        {s.chosen && " (your choice)"}
      </span>
      <label className="flex items-center gap-2">
        <span className="font-semibold text-ink">Currency</span>
        <select
          value={s.currency}
          onChange={(e) => setCurrency(e.target.value)}
          className="rounded-full border border-line bg-surface px-3 py-1.5 text-sm text-ink"
          aria-label="Display prices in"
        >
          {CURRENCIES.map((c) => (
            <option key={c.code} value={c.code}>{c.code} · {c.label}</option>
          ))}
        </select>
      </label>
      <span>
        {p.currency === "USD" && s.currency === "USD"
          ? "Verified prices are published in USD."
          : p.approx
            ? `Converted from the published USD price at today's rate. The exact amount is confirmed at checkout.`
            : p.currency === "USD"
              ? "Live rate unavailable right now, so the published USD price is shown."
              : "Local price as published."}
      </span>
    </div>
  );
}
