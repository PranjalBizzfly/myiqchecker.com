import { GDP_ROWS, GDP_UPDATED } from "./fair-price-data";

/**
 * Fair Price Guarantee: country tiers from GDP per capita (World Bank NY.GDP.PCAP.CD, dated copy in
 * src/content/data). The bands below are SUGGESTED and need owner approval. Until DISCOUNTS_APPROVED is
 * true, no percentage is shown anywhere: pages show "Rate To Be Confirmed".
 */
export const DISCOUNTS_APPROVED = false;

export const GDP_SOURCE = {
  name: "World Bank, GDP per capita (current US$), indicator NY.GDP.PCAP.CD",
  url: "https://data.worldbank.org/indicator/NY.GDP.PCAP.CD",
  fetchedAt: GDP_UPDATED,
};

export type TierId = "standard" | "tier-1" | "tier-2" | "tier-3" | "review";
export type Tier = { id: TierId; label: string; minGdp: number | null; maxGdp: number | null; /** % off, set only once approved */ discount: number | null };

export const TIERS: Tier[] = [
  { id: "standard", label: "Standard", minGdp: 30000, maxGdp: null, discount: 0 },
  { id: "tier-1", label: "Tier 1", minGdp: 12000, maxGdp: 30000, discount: null },
  { id: "tier-2", label: "Tier 2", minGdp: 4000, maxGdp: 12000, discount: null },
  { id: "tier-3", label: "Tier 3", minGdp: null, maxGdp: 4000, discount: null },
  { id: "review", label: "Individual Review", minGdp: null, maxGdp: null, discount: null },
];

export const tierById = (id: TierId) => TIERS.find((t) => t.id === id)!;

export type CountryRow = { name: string; code: string; code3: string; region: string; gdpPerCapita: number | null; year: number | null; tier: TierId };

function tierFor(gdp: number | null): TierId {
  if (gdp == null) return "review";
  if (gdp >= 30000) return "standard";
  if (gdp >= 12000) return "tier-1";
  if (gdp >= 4000) return "tier-2";
  return "tier-3";
}

export const COUNTRIES: CountryRow[] = GDP_ROWS.map(([name, code3, code, region, gdp, year]) => ({
  name, code3, code, region: region.trim(), gdpPerCapita: gdp, year, tier: tierFor(gdp),
}));
