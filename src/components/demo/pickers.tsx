"use client";

import { useCallback, useEffect, useMemo } from "react";
import { COUNTRIES, countryByIso, matchesCountry, searchCountries } from "@/lib/countries";
import { countryName, countryOfZone, offsetMinutes, utcOffsetLabel, zoneCity } from "@/lib/time";
import { SearchSelect, type SelectRow } from "./search-select";
import { LANG, regionName, t } from "./texts";

// ── Time zones ──
type Zone = SelectRow & { country: string; city: string; abbrs: string[]; words: string };

/** "EST", "IST", "CET": each of these locales names the zones of its own region. Winter and summer names are both kept. */
const ABBR_LOCALES = ["en-US", "en-GB", "en-IN", "en-AU"];
function abbreviations(zone: string, now: number): string[] {
  const out = new Set<string>();
  for (const locale of ABBR_LOCALES) {
    const f = new Intl.DateTimeFormat(locale, { timeZone: zone, timeZoneName: "short" });
    for (const at of [now, now + 182 * 86400000]) {
      const name = f.formatToParts(at).find((p) => p.type === "timeZoneName")?.value ?? "";
      if (name && !/^(GMT|UTC)[+-]/.test(name)) out.add(name.toLowerCase());
    }
  }
  return [...out];
}

function describe(id: string, lang: string, other: string, now: number): Zone {
  const code = countryOfZone(id) ?? "";
  const english = countryName(code || null);
  const country = code ? regionName(lang, code, english) : other;
  const city = zoneCity(id);
  const abbrs = abbreviations(id, now);
  const note = utcOffsetLabel(id, now);
  return { id, code, country, city, name: `${country} · ${city}`, note, abbrs, words: `${country} ${english} ${city} ${abbrs.join(" ")} ${id.replace(/_/g, " ")}`.toLowerCase() };
}

/** The list for one language, filled in small steps so that the page never freezes, and complete as soon as it is needed. */
class ZoneList {
  private todo: string[] = Intl.supportedValuesOf?.("timeZone") ?? [];
  private zones: Zone[] = [];
  private sorted = false;
  constructor(private lang: string, private other: string, private now: number) {}
  /** Works for at most `budget` ms; true when everything is ready. */
  work(budget: number): boolean {
    const stop = performance.now() + budget;
    while (this.todo.length && performance.now() < stop) this.zones.push(describe(this.todo.pop()!, this.lang, this.other, this.now));
    return !this.todo.length;
  }
  all(selected: string): Zone[] {
    this.work(Infinity);
    if (!this.zones.some((z) => z.id === selected)) {
      this.zones.push(describe(selected, this.lang, this.other, this.now));
      this.sorted = false;
    }
    if (!this.sorted) {
      const c = new Intl.Collator(this.lang);
      this.zones = [...this.zones].sort((a, b) => c.compare(a.country, b.country) || c.compare(a.city, b.city));
      this.sorted = true;
    }
    return this.zones;
  }
}
const lists = new Map<string, ZoneList>();
const zoneList = (lang: string, other: string) => {
  let l = lists.get(lang);
  if (!l) lists.set(lang, (l = new ZoneList(lang, other, Date.now())));
  return l;
};

function findZones(zones: Zone[], query: string): Zone[] {
  const q = query.trim().toLowerCase();
  if (!q) return zones;
  // "+5:30", "UTC-3", "gmt+05:30"
  const offset = /^(?:utc|gmt)?\s*([+\-−])\s*0?(\d{1,2}(?::\d{0,2})?)$/.exec(q);
  if (offset) return zones.filter((z) => z.note.startsWith(`UTC${offset[1] === "+" ? "+" : "-"}${offset[2]}`));
  const words = q.split(/[\s,]+/).filter(Boolean);
  const exact = (z: Zone) => Number(z.code.toLowerCase() === q) * 2 + Number(z.abbrs.includes(q));
  return zones
    .filter((z) => exact(z) || (q.length > 2 || !/^[a-z]+$/.test(q) ? words.every((w) => z.words.includes(w)) : z.country.toLowerCase().startsWith(q) || z.city.toLowerCase().startsWith(q)))
    .sort((a, b) => exact(b) - exact(a));
}

export function TimeZoneSelect({ value, onChange }: { value: string; onChange: (zone: string) => void }) {
  const lang = LANG;
  const other = t("forms.timeZone.other");
  useEffect(() => {
    let timer = 0;
    const step = () => {
      if (!zoneList(lang, other).work(8)) timer = window.setTimeout(step, 24);
    };
    timer = window.setTimeout(step, 400);
    return () => window.clearTimeout(timer);
  }, [lang, other]);
  const rows = useCallback((q: string) => findZones(zoneList(lang, other).all(value), q), [lang, other, value]);
  const code = countryOfZone(value) ?? "";
  const country = code ? regionName(lang, code, countryName(code)) : other;
  const offset = useMemo(() => utcOffsetLabel(value), [value]);
  return (
    <SearchSelect
      value={value}
      rows={rows}
      onChange={onChange}
      label={t("forms.timeZone.buttonLabel", { zone: `${country}, ${zoneCity(value)}, ${offset}` })}
      searchLabel={t("forms.timeZone.searchLabel")}
      listLabel={t("forms.timeZone.listLabel")}
      placeholder={t("forms.booking.zoneSearch")}
      className="bk-zone"
    >
      <span className="bk-code">{code || "··"}</span>
      <span className="bk-pick-name">{country} · {zoneCity(value)}</span>
      <bdi dir="ltr" className="bk-pick-note">{offset}</bdi>
    </SearchSelect>
  );
}

/** "India (UTC+5:30)" without a country name when the zone has none. */
export function zoneText(zone: string, lang: string, at: number): string {
  const code = countryOfZone(zone);
  return `${code ? `${regionName(lang, code, countryName(code))} · ` : ""}${zoneCity(zone)} (${utcOffsetLabel(zone, at)})`;
}
export const sameClock = (a: string, b: string, at: number) => offsetMinutes(a, at) === offsetMinutes(b, at);

// ── Country codes ──
export function CountrySelect({ value, onChange }: { value: string; onChange: (iso: string) => void }) {
  const lang = LANG;
  const countries = useMemo(() => {
    const c = new Intl.Collator(lang, { sensitivity: "base" });
    return COUNTRIES.map((x) => ({ id: x.iso, code: x.iso, name: regionName(lang, x.iso, x.name), note: `+${x.dial}`, source: x })).sort((a, b) => c.compare(a.name, b.name));
  }, [lang]);
  const rows = useCallback((query: string) => {
    const q = query.trim().toLocaleLowerCase(lang);
    if (!q) return countries;
    if (/^\+?\d+$/.test(q)) {
      const byIso = new Map(countries.map((c) => [c.id, c]));
      return searchCountries(q).map((c) => byIso.get(c.iso)!);
    }
    // The exact code first, then names that start with the text, then names that contain it
    const rank = (c: (typeof countries)[number]) =>
      c.id.toLowerCase() === q ? 0 : c.name.toLocaleLowerCase(lang).startsWith(q) || c.source.name.toLowerCase().startsWith(q) ? 1 : c.name.toLocaleLowerCase(lang).includes(q) || matchesCountry(c.source, q) ? 2 : 3;
    return countries.map((c) => ({ c, r: rank(c) })).filter((x) => x.r < 3).sort((a, b) => a.r - b.r).map((x) => x.c);
  }, [countries, lang]);
  const now = countryByIso(value);
  const name = now ? regionName(lang, now.iso, now.name) : "";
  return (
    <SearchSelect
      value={value}
      rows={rows}
      onChange={onChange}
      label={now ? t("forms.countryCode.label", { country: name, dial: now.dial }) : t("forms.countryCode.notChosen")}
      searchLabel={t("forms.countryCode.searchLabel")}
      listLabel={t("forms.countryCode.listLabel")}
      placeholder={t("forms.countryCode.searchPlaceholder")}
      className="bk-dial"
    >
      <span className="bk-code">{value}</span>
      <span className="bk-pick-name">{name}</span>
      <bdi dir="ltr" className="bk-dial-no">+{now?.dial}</bdi>
    </SearchSelect>
  );
}
