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

export type CurrencyInfo = { code: string; decimals: number };

/** Every country and the currency its prices are shown in. Euro area as of 2026 (Bulgaria included). */
const COUNTRIES_BY_CURRENCY: Record<string, string> = {
  USD: "US AS GU MP PR VI EC SV PA TL ZW FM MH PW TC VG BQ IO",
  EUR: "AT BE BG HR CY EE FI FR DE GR IE IT LV LT LU MT NL PT SK SI ES AD MC SM VA ME XK AX GF GP MQ RE YT PM BL MF",
  GBP: "GB GG JE IM", AUD: "AU KI NR TV NF CX CC", NZD: "NZ CK NU TK PN", CHF: "CH LI", DKK: "DK FO GL", NOK: "NO SJ",
  XOF: "BJ BF CI GW ML NE SN TG", XAF: "CM CF TD CG GQ GA", XCD: "AG DM GD KN LC VC AI MS", XPF: "PF NC WF", XCG: "CW SX", MAD: "MA EH", ILS: "IL PS",
  AED: "AE", AFN: "AF", ALL: "AL", AMD: "AM", AOA: "AO", ARS: "AR", AWG: "AW", AZN: "AZ", BAM: "BA", BBD: "BB", BDT: "BD", BHD: "BH", BIF: "BI", BMD: "BM", BND: "BN", BOB: "BO", BRL: "BR", BSD: "BS", BTN: "BT", BWP: "BW", BYN: "BY", BZD: "BZ",
  CAD: "CA", CDF: "CD", CLP: "CL", CNY: "CN", COP: "CO", CRC: "CR", CUP: "CU", CVE: "CV", CZK: "CZ", DJF: "DJ", DOP: "DO", DZD: "DZ", EGP: "EG", ERN: "ER", ETB: "ET", FJD: "FJ", FKP: "FK", GEL: "GE", GHS: "GH", GIP: "GI", GMD: "GM", GNF: "GN", GTQ: "GT", GYD: "GY",
  HKD: "HK", HNL: "HN", HTG: "HT", HUF: "HU", IDR: "ID", INR: "IN", IQD: "IQ", IRR: "IR", ISK: "IS", JMD: "JM", JOD: "JO", JPY: "JP", KES: "KE", KGS: "KG", KHR: "KH", KMF: "KM", KPW: "KP", KRW: "KR", KWD: "KW", KYD: "KY", KZT: "KZ",
  LAK: "LA", LBP: "LB", LKR: "LK", LRD: "LR", LSL: "LS", LYD: "LY", MDL: "MD", MGA: "MG", MKD: "MK", MMK: "MM", MNT: "MN", MOP: "MO", MRU: "MR", MUR: "MU", MVR: "MV", MWK: "MW", MXN: "MX", MYR: "MY", MZN: "MZ",
  NAD: "NA", NGN: "NG", NIO: "NI", NPR: "NP", OMR: "OM", PEN: "PE", PGK: "PG", PHP: "PH", PKR: "PK", PLN: "PL", PYG: "PY", QAR: "QA", RON: "RO", RSD: "RS", RUB: "RU", RWF: "RW", SAR: "SA", SBD: "SB", SCR: "SC", SDG: "SD", SEK: "SE", SGD: "SG", SHP: "SH",
  SLE: "SL", SOS: "SO", SRD: "SR", SSP: "SS", STN: "ST", SYP: "SY", SZL: "SZ", THB: "TH", TJS: "TJ", TMT: "TM", TND: "TN", TOP: "TO", TRY: "TR", TTD: "TT", TWD: "TW", TZS: "TZ", UAH: "UA", UGX: "UG", UYU: "UY", UZS: "UZ", VES: "VE", VND: "VN", VUV: "VU", WST: "WS", YER: "YE", ZAR: "ZA", ZMW: "ZM",
};
const CURRENCY_OF = new Map(Object.entries(COUNTRIES_BY_CURRENCY).flatMap(([cur, list]) => list.split(" ").map((c) => [c, cur] as const)));

/** ISO-3166 alpha-2 codes of every country in the price selector. */
export const PRICE_COUNTRIES = [...CURRENCY_OF.keys()];
export const CURRENCY_CODES = Object.keys(COUNTRIES_BY_CURRENCY);

/** ISO-3166 alpha-2 country → the currency its prices are shown in. An unknown country sees USD. */
export const currencyForCountry = (country?: string | null): string => CURRENCY_OF.get((country ?? "").toUpperCase()) ?? "USD";

/** Shown without decimals, although the currency has them */
const WHOLE = new Set(["INR", "AED"]);

/** Decimals follow the currency (yen 0, dollar 2, Kuwaiti dinar 3); a unit worth under a US cent is shown whole. */
export function currencyInfo(code: string, rate = 1): CurrencyInfo {
  if (WHOLE.has(code) || rate >= 100) return { code, decimals: 0 };
  return { code, decimals: new Intl.NumberFormat("en", { style: "currency", currency: code }).resolvedOptions().maximumFractionDigits ?? 2 };
}
