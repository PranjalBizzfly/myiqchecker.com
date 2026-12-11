/**
 * Pricing configuration: the ONE place prices live.
 *
 * Verified base prices are the USD figures published on myiqchecker.com. Local currencies are shown by
 * converting those USD prices at a live exchange rate (see /api/pricing-context) and are always marked
 * approximate: the amount charged is the one confirmed at checkout.
 *
 * To publish an exact local price instead of a converted one, fill `LOCAL_PRICE_OVERRIDES` below
 * (for example `INR: { single: <amount>, pack: <amount> }`). Nothing is invented here: an empty
 * override means "convert from USD".
 */
export const BASE_CURRENCY = "USD" as const;

/** Verified USD prices as published. */
export const BASE_PRICES = { single: 3.99, pack: 9.99 } as const;
export type PriceKey = keyof typeof BASE_PRICES;

/** Exact, owner-approved local prices. Leave a currency out (or empty) to convert from USD. */
export const LOCAL_PRICE_OVERRIDES: Partial<Record<string, Partial<Record<PriceKey, number>>>> = {};

export type CurrencyInfo = { code: string; label: string; symbol: string; decimals: number };

/** Currencies the site states it supports. */
export const CURRENCIES: CurrencyInfo[] = [
  { code: "USD", label: "US dollar", symbol: "$", decimals: 2 },
  { code: "INR", label: "Indian rupee", symbol: "₹", decimals: 0 },
  { code: "GBP", label: "British pound", symbol: "£", decimals: 2 },
  { code: "EUR", label: "Euro", symbol: "€", decimals: 2 },
  { code: "AED", label: "UAE dirham", symbol: "AED", decimals: 0 },
  { code: "SGD", label: "Singapore dollar", symbol: "S$", decimals: 2 },
];

const EURO_AREA = "AT BE HR CY EE FI FR DE GR IE IT LV LT LU MT NL PT SK SI ES".split(" ");

/** ISO-3166 alpha-2 country → billing currency. Anything not listed bills in USD. */
export function currencyForCountry(country?: string | null): string {
  const c = (country ?? "").toUpperCase();
  if (c === "IN") return "INR";
  if (c === "GB") return "GBP";
  if (c === "AE") return "AED";
  if (c === "SG") return "SGD";
  if (EURO_AREA.includes(c)) return "EUR";
  return "USD";
}

export const currencyInfo = (code: string) => CURRENCIES.find((c) => c.code === code) ?? CURRENCIES[0];
