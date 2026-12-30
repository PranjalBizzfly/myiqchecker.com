/** Time-zone helpers shared by the demo form, the API route and pricing. All offsets come from the date itself (DST safe). */
import { ZONE_COUNTRY } from "./time-zones-data";

export const countryOfZone = (zone: string): string | null => ZONE_COUNTRY[zone] ?? null;

export function countryName(code: string | null): string {
  if (!code) return "Other";
  try {
    return new Intl.DisplayNames(["en"], { type: "region" }).of(code) ?? code;
  } catch {
    return code;
  }
}

export function isValidZone(zone: string): boolean {
  if (!zone || zone.length > 64 || !/^(UTC|[A-Za-z_]+(\/[A-Za-z0-9_+-]+)+)$/.test(zone)) return false;
  try {
    new Intl.DateTimeFormat("en", { timeZone: zone });
    return true;
  } catch {
    return false;
  }
}

// Creating a formatter is slow and the booking calendar asks for hundreds of times, so each zone keeps its own
const clocks = new Map<string, Intl.DateTimeFormat>();

function parts(at: number, zone: string) {
  let f = clocks.get(zone);
  if (!f) clocks.set(zone, (f = new Intl.DateTimeFormat("en-US", { timeZone: zone, hourCycle: "h23", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit" })));
  const p = Object.fromEntries(f.formatToParts(at).map((x) => [x.type, x.value]));
  return { y: +p.year, m: +p.month, d: +p.day, h: +p.hour % 24, min: +p.minute };
}

/** Minutes the zone is ahead of UTC at that instant. */
export function offsetMinutes(zone: string, at: number): number {
  const p = parts(at, zone);
  return Math.round((Date.UTC(p.y, p.m - 1, p.d, p.h, p.min) - Math.floor(at / 60000) * 60000) / 60000);
}

/** The instant at which the clock in `zone` reads `date` (YYYY-MM-DD) `time` (HH:mm). */
export function zonedToUtc(date: string, time: string, zone: string): number {
  const [y, m, d] = date.split("-").map(Number);
  const [h, min] = time.split(":").map(Number);
  const wall = Date.UTC(y, m - 1, d, h, min);
  const first = wall - offsetMinutes(zone, wall) * 60000;
  return wall - offsetMinutes(zone, first) * 60000;
}

/** Calendar date (YYYY-MM-DD) in a zone. */
export function dateIn(zone: string, at: number = Date.now()): string {
  const p = parts(at, zone);
  return `${p.y}-${String(p.m).padStart(2, "0")}-${String(p.d).padStart(2, "0")}`;
}

/** Clock time (HH:mm) in a zone. */
export function timeIn(zone: string, at: number): string {
  const p = parts(at, zone);
  return `${String(p.h).padStart(2, "0")}:${String(p.min).padStart(2, "0")}`;
}

export function addDays(date: string, n: number): string {
  return new Date(Date.parse(`${date}T00:00:00Z`) + n * 86400000).toISOString().slice(0, 10);
}

export const weekday = (date: string) => new Date(`${date}T00:00:00Z`).getUTCDay();

/** "EST", "IST", "CET"; empty when the zone has no common abbreviation. */
export function zoneAbbr(zone: string, at: number = Date.now()): string {
  for (const locale of ["en-US", "en-GB", "en-IN", "en-AU"]) {
    const name = new Intl.DateTimeFormat(locale, { timeZone: zone, timeZoneName: "short" }).formatToParts(at).find((p) => p.type === "timeZoneName")?.value ?? "";
    if (name && !/^(GMT|UTC)[+-]/.test(name)) return name;
  }
  return "";
}

export function utcOffsetLabel(zone: string, at: number = Date.now()): string {
  const off = offsetMinutes(zone, at);
  const a = Math.abs(off);
  return `UTC${off < 0 ? "-" : "+"}${Math.floor(a / 60)}${a % 60 ? `:${String(a % 60).padStart(2, "0")}` : ""}`;
}

const MODERN: Record<string, string> = { Calcutta: "Kolkata", Saigon: "Ho Chi Minh", Katmandu: "Kathmandu", Rangoon: "Yangon", Kiev: "Kyiv", Godthab: "Nuuk", Faeroe: "Faroe" };
export function zoneCity(zone: string): string {
  const last = zone.split("/").pop()!.replace(/_/g, " ");
  return MODERN[last] ?? last;
}

export const formatTime = (at: number, zone: string) => new Intl.DateTimeFormat("en-US", { timeZone: zone, hour: "numeric", minute: "2-digit" }).format(at);
export const formatDay = (at: number, zone: string) => new Intl.DateTimeFormat("en-GB", { timeZone: zone, weekday: "short", day: "numeric", month: "short" }).format(at);
