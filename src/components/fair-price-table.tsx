"use client";

import { useDeferredValue, useMemo, useState, type ReactNode } from "react";
import { CountryPrices, usdIn, useCurrency } from "@/components/price";
import { COUNTRIES, DISCOUNTS_APPROVED, TIERS, tierById, type CountryRow, type TierId } from "@/content/fair-price";

type SortKey = "name" | "code" | "gdp" | "discount";
type SortState = { key: SortKey; dir: 1 | -1 };

const discountOf = (c: CountryRow) => tierById(c.tier).discount;

/** Never shows a percentage until DISCOUNTS_APPROVED is true. */
function discountText(c: CountryRow): string {
  const d = discountOf(c);
  if (c.tier === "review") return "Reviewed Individually";
  if (d === 0) return "0%";
  return DISCOUNTS_APPROVED && d != null ? `${d}%` : "Rate To Be Confirmed";
}

function Th({ k, sort, onSort, children }: { k: SortKey; sort: SortState; onSort: (k: SortKey) => void; children: ReactNode }) {
  const active = sort.key === k;
  return (
    <th scope="col" aria-sort={active ? (sort.dir === 1 ? "ascending" : "descending") : "none"}>
      <button type="button" className="fp-sort" onClick={() => onSort(k)} data-active={active}>
        {children}
        <span aria-hidden="true">{active ? (sort.dir === 1 ? "↑" : "↓") : "↕"}</span>
      </button>
    </th>
  );
}

export function FairPriceTable() {
  const currency = useCurrency();
  const [q, setQ] = useState("");
  const [region, setRegion] = useState("all");
  const [tier, setTier] = useState<"all" | TierId>("all");
  const [sort, setSort] = useState<SortState>({ key: "gdp", dir: 1 });
  const query = useDeferredValue(q.trim().toLowerCase());

  const regions = useMemo(() => [...new Set(COUNTRIES.map((c) => c.region))].sort(), []);
  const rows = useMemo(() => {
    const list = COUNTRIES.filter(
      (c) =>
        (region === "all" || c.region === region) &&
        (tier === "all" || c.tier === tier) &&
        (!query || c.name.toLowerCase().includes(query) || c.code3.toLowerCase() === query || c.code.toLowerCase() === query),
    );
    const val = (c: CountryRow): string | number | null => (sort.key === "name" ? c.name : sort.key === "code" ? c.code3 : sort.key === "gdp" ? c.gdpPerCapita : discountOf(c));
    return [...list].sort((a, b) => {
      const x = val(a), y = val(b);
      if (x == null || y == null) return x == null && y == null ? a.name.localeCompare(b.name) : x == null ? 1 : -1;
      const r = typeof x === "string" ? x.localeCompare(y as string) : x - (y as number);
      return (r || a.name.localeCompare(b.name)) * sort.dir;
    });
  }, [query, region, tier, sort]);

  const sortBy = (key: SortKey) => setSort((s) => ({ key, dir: s.key === key ? ((-s.dir) as 1 | -1) : 1 }));
  const reset = () => { setQ(""); setRegion("all"); setTier("all"); };
  const filtered = q || region !== "all" || tier !== "all";
  const th = { sort, onSort: sortBy };

  return (
    <div className="fp-table-card">
      <CountryPrices plans={{ single: "Single test", pack: "3-pack" }} />
      <div className="fp-controls">
        <label className="fp-search">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" aria-hidden="true"><path d="M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM21 21l-4.35-4.35" /></svg>
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search country or code…" aria-label="Search countries" />
        </label>
        <label className="fp-select">
          <span>Region</span>
          <select value={region} onChange={(e) => setRegion(e.target.value)}>
            <option value="all">All regions</option>
            {regions.map((r) => <option key={r} value={r}>{r}</option>)}
          </select>
        </label>
        <label className="fp-select">
          <span>Tier</span>
          <select value={tier} onChange={(e) => setTier(e.target.value as "all" | TierId)}>
            <option value="all">All tiers</option>
            {TIERS.map((t) => <option key={t.id} value={t.id}>{t.label}</option>)}
          </select>
        </label>
      </div>
      <div className="fp-meta" aria-live="polite">
        <span><b>{rows.length}</b> of {COUNTRIES.length} countries</span>
        {filtered && <button type="button" onClick={reset}>Clear filters</button>}
      </div>
      <div className="fp-scroll">
        <table className="fp-table">
          <caption className="sr-only">Discount per country. Select a column header to sort.</caption>
          <thead>
            <tr>
              <Th {...th} k="name">Primary Country</Th>
              <Th {...th} k="code">Country Code</Th>
              <Th {...th} k="gdp">GDP Per Capita</Th>
              <Th {...th} k="discount">% Discount</Th>
            </tr>
          </thead>
          <tbody>
            {rows.map((c) => (
              <tr key={c.code3}>
                <th scope="row" data-label="Primary country">{c.name}</th>
                <td data-label="Country code">{c.code3}</td>
                <td data-label="GDP per capita">{c.gdpPerCapita != null ? `${usdIn(c.gdpPerCapita, currency)}${c.year ? ` (${c.year})` : ""}` : "Not reported"}</td>
                <td data-label="% Discount">{discountText(c)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {rows.length === 0 && <p className="fp-empty">No countries match your search. <button type="button" onClick={reset}>Clear filters</button></p>}
      </div>
    </div>
  );
}
