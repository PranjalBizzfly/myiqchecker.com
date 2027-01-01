import { CURRENCY_CODES } from "../content/pricing";

/** What one US dollar is worth in each currency, and the day those rates are from (YYYY-MM-DD). */
export type Fx = { rates: Record<string, number>; date: string };

const HOUR = 3_600_000;
/** After a failed check, wait this long before asking again, so an outage never slows every visitor down. */
const RETRY = 300_000;

/** Keeps the currencies the site uses. Null when the answer is not a usable list of rates. */
export function cleanRates(list: unknown, at: unknown): Fx | null {
  const date = typeof at === "number" ? new Date(at * 1000) : new Date(String(at));
  if (!list || typeof list !== "object" || Number.isNaN(date.getTime())) return null;
  const rates: Record<string, number> = { USD: 1 };
  for (const [k, v] of Object.entries(list)) {
    const code = k.toUpperCase();
    if (code !== "USD" && CURRENCY_CODES.includes(code) && typeof v === "number" && Number.isFinite(v) && v > 0) rates[code] = v;
  }
  return rates.EUR && rates.INR ? { rates, date: date.toISOString().slice(0, 10) } : null;
}

async function json(url: string) {
  const res = await fetch(url, { cache: "no-store", signal: AbortSignal.timeout(4000) });
  if (!res.ok) throw new Error(String(res.status));
  return res.json();
}

/** Both are free, need no key and publish new rates every day. Nothing about the visitor is sent. */
const SOURCES: (() => Promise<Fx | null>)[] = [
  async () => {
    const j = await json("https://open.er-api.com/v6/latest/USD");
    return j?.result === "success" ? cleanRates(j.rates, j.time_last_update_unix) : null;
  },
  async () => {
    const j = await json("https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/usd.min.json");
    return cleanRates(j?.usd, j?.date);
  },
];

/** A reader that checks the sources at most once an hour, and keeps the last good rates while they cannot be reached. */
export function fxReader(sources = SOURCES, clock = Date.now) {
  let last: Fx | null = null;
  let next = 0;
  let running: Promise<void> | null = null;
  const refresh = async () => {
    for (const source of sources) {
      const fx = await source().catch(() => null);
      if (!fx) continue;
      if (!last || fx.date >= last.date) last = fx;
      next = clock() + HOUR;
      return;
    }
    next = clock() + RETRY;
  };
  return async (): Promise<Fx | null> => {
    if (clock() >= next) await (running ??= refresh().finally(() => (running = null)));
    return last;
  };
}

/** Never throws. Null only when no source has answered since the server started. */
export const readFx = fxReader();
