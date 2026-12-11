"use client";

import { useSyncExternalStore } from "react";
import { BASE_PRICES, CURRENCIES, LOCAL_PRICE_OVERRIDES, currencyForCountry, currencyInfo, type PriceKey } from "@/content/pricing";

/**
 * Country-aware prices. One shared store, so every <Price> on a page switches together.
 * Server HTML and first paint show the verified USD price (no layout shift, no hydration mismatch);
 * once the visitor's country is known the same element shows their currency.
 */
type State = { currency: string; rates: Record<string, number> | null; ready: boolean };
const SERVER: State = { currency: "USD", rates: null, ready: false };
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

/** Country from the browser alone: time zone first (most reliable for India), then language region. */
function guessCountry(): string | null {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (tz === "Asia/Calcutta" || tz === "Asia/Kolkata") return "IN";
    if (tz === "Asia/Dubai") return "AE";
    if (tz === "Asia/Singapore") return "SG";
    if (tz === "Europe/London") return "GB";
    const region = new Intl.Locale(navigator.language).maximize().region;
    return region ?? null;
  } catch {
    return null;
  }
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
  if (valid(saved)) set({ currency: saved! });
  else set({ currency: currencyForCountry(guessCountry()) }); // instant guess; the server header refines it below
  fetch("/api/pricing-context")
    .then((r) => (r.ok ? r.json() : null))
    .then((j: { country: string | null; rates: Record<string, number> | null } | null) => {
      const patch: Partial<State> = { ready: true };
      if (j?.rates) patch.rates = j.rates;
      if (!valid(saved) && j?.country) patch.currency = currencyForCountry(j.country);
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
  set({ currency: code });
}

export function useCurrency() {
  const s = useSyncExternalStore(subscribe, () => state, () => SERVER);
  return s;
}

/** The amount in a currency: an owner-set override, else the USD price converted at the live rate. */
export function priceIn(key: PriceKey, s: State): { text: string; approx: boolean; currency: string } {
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
  const text = new Intl.NumberFormat("en", { style: "currency", currency: cur, currencyDisplay: "narrowSymbol", minimumFractionDigits: approx ? info.decimals : own != null && Number.isInteger(own) ? 0 : info.decimals, maximumFractionDigits: info.decimals }).format(amount);
  return { text, approx, currency: cur };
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

/** Currency picker + the honest footnote. Detected automatically; the visitor can still change it. */
export function CurrencyControl() {
  const s = useCurrency();
  const p = priceIn("single", s);
  return (
    <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-ink-2" data-currency-control>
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
