/** Book a Call: the offered times and the field rules, shared by the form and /api/demo. */
import { parsePhoneNumberFromString, type CountryCode } from "libphonenumber-js/max";
import { DEMO } from "@/content/demo";
import { countryByIso } from "./countries";
import { addDays, dateIn, isValidZone, timeIn, weekday, zonedToUtc } from "./time";

// ── Times ──
const minutes = (hhmm: string) => Number(hhmm.slice(0, 2)) * 60 + Number(hhmm.slice(3));
const hhmm = (m: number) => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;

/** Start times ("HH:mm", business time) at which a whole call fits into the working hours and outside the breaks. */
export function startTimes(length: number): string[] {
  const out: string[] = [];
  for (let m = minutes(DEMO.open); m + length <= minutes(DEMO.close); m += DEMO.step)
    if (DEMO.breaks.every(([from, to]) => m + length <= minutes(from) || m >= minutes(to))) out.push(hhmm(m));
  return out;
}

/** Every offered start (an instant in ms) that is still to come, in order. The browser and /api/demo both ask here. */
export function offeredStarts(length: number, now: number = Date.now()): number[] {
  if (!(DEMO.lengths as readonly number[]).includes(length)) return [];
  const today = dateIn(DEMO.timeZone, now);
  const times = startTimes(length);
  const out: number[] = [];
  for (let n = DEMO.firstDay; n <= DEMO.lastDay; n++) {
    const day = addDays(today, n);
    if (!(DEMO.days as readonly number[]).includes(weekday(day))) continue;
    for (const t of times) {
      const at = zonedToUtc(day, t, DEMO.timeZone);
      if (at > now && timeIn(DEMO.timeZone, at) === t) out.push(at); // skips an hour that a clock change removes
    }
  }
  return out;
}

export const isOffered = (at: number, length: number, now?: number) => offeredStarts(length, now).includes(at);

/** The offered starts grouped by calendar day in `zone`. */
export function startsByDay(starts: number[], zone: string): Map<string, number[]> {
  const out = new Map<string, number[]>();
  for (const at of starts) {
    const day = dateIn(zone, at);
    const list = out.get(day);
    if (list) list.push(at);
    else out.set(day, [at]);
  }
  return out;
}

// ── Fields ──
export type BookingInput = {
  name: string; email: string; company: string; size: string; country: string; phone: string; role: string;
  purpose: string; website: string; notes: string; guests: string[]; consent: boolean;
  /** Chosen start, ISO in UTC */
  start: string; length: number; zone: string;
};
/** In the order of the form; "start" belongs to step 1. */
export const BOOKING_FIELDS = ["name", "email", "company", "size", "phone", "role", "purpose", "website", "notes", "guests", "consent", "start"] as const;
export type BookingField = (typeof BOOKING_FIELDS)[number];
/** The text of an id: with a dot under validation (shared with the contact form), without one under forms.booking.errors. */
export type BookingError =
  | "nameRequired" | "nameChars" | "name.length" | "name.fake" | "emailRequired" | "emailSpace" | "emailAt" | "emailDomain" | "emailInvalid" | "emailTemporary" | "companyRequired" | "company.length" | "company.chars" | "company.links" | "company.noLetter" | "company.repeatedChars" | "plainText" | "sizeRequired"
  | "phoneRequired" | "phoneInvalid" | "phone.lengthCountryExact" | "phone.lengthCountryRange" | "phone.fake" | "purposeRequired" | "websiteInvalid" | "notesLinks" | "notesLong"
  | "guestInvalid" | "guestOwn" | "guestTwice" | "guestMax" | "guestLong" | "consentRequired" | "timeGone";
export type BookingErrors = Partial<Record<BookingField, BookingError>>;

export const NOTES_MAX = 600;

const TYPO_DOMAINS: Record<string, string> = {
  "gmial.com": "gmail.com", "gamil.com": "gmail.com", "gmai.com": "gmail.com", "gmal.com": "gmail.com", "gnail.com": "gmail.com", "gmail.co": "gmail.com",
  "yahooo.com": "yahoo.com", "yaho.com": "yahoo.com", "hotmial.com": "hotmail.com", "hotmai.com": "hotmail.com",
  "outlok.com": "outlook.com", "outloo.com": "outlook.com", "iclod.com": "icloud.com",
};
const TEMP_DOMAINS = new Set(
  "mailinator.com guerrillamail.com guerrillamail.net 10minutemail.com tempmail.com temp-mail.org yopmail.com trashmail.com sharklasers.com getnada.com nada.email dispostable.com maildrop.cc fakeinbox.com throwawaymail.com emailondeck.com mintemail.com moakt.com mohmal.com tempail.com".split(" "),
);
const BAD_ENDING = /\.(con|cmo|ocm)$/;

/** A correction for a mistyped address ("name@gmial.com" → "name@gmail.com"). */
export function emailSuggestion(email: string): string | null {
  const [local, domain] = email.trim().split("@");
  if (!local || !domain) return null;
  const d = domain.toLowerCase();
  const fix = TYPO_DOMAINS[d] ?? (BAD_ENDING.test(d) ? d.replace(BAD_ENDING, ".com") : null);
  return fix ? `${local}@${TYPO_DOMAINS[fix] ?? fix}` : null;
}

const EMAIL = /^[^\s@<>(),;:"\\[\]]+@([\p{L}\p{N}]([\p{L}\p{N}-]*[\p{L}\p{N}])?\.)+\p{L}{2,}$/u;
function emailError(v: string): "emailSpace" | "emailAt" | "emailDomain" | "emailInvalid" | "emailTemporary" | undefined {
  if (/\s/.test(v)) return "emailSpace";
  if (!v.includes("@")) return "emailAt";
  if (/^[^@]+@([^@.]*|[^@]*\.)$/.test(v)) return "emailDomain";
  const domain = v.split("@")[1]?.toLowerCase() ?? "";
  if (v.length > 254 || !EMAIL.test(v) || /^\.|\.\.|\.@/.test(v) || BAD_ENDING.test(domain)) return "emailInvalid";
  if (TEMP_DOMAINS.has(domain)) return "emailTemporary";
}

const LINK = /https?:|www\./i;
const NAME_CHARS = /^[\p{L}\p{M} .'’-]+$/u;
function nameError(v: string): BookingError | undefined {
  if (!NAME_CHARS.test(v)) return "nameChars";
  const letters = v.toLowerCase().match(/\p{L}/gu) ?? [];
  if ((letters.length < 2 && !/\p{M}/u.test(v)) || v.length > 60) return "name.length";
  if ((letters.length > 2 && new Set(letters).size === 1) || /(\p{L})\1{3,}/iu.test(v)) return "name.fake";
}
const PLAIN_CHARS = /^[\p{L}\p{M}\p{N} .,&'’()+/#!:|@-]+$/u;
const HAS_WORD = /[\p{L}\p{N}]/u;
function companyError(v: string): BookingError | undefined {
  if (LINK.test(v)) return "company.links";
  if (!PLAIN_CHARS.test(v)) return "company.chars";
  if (v.length > 100) return "company.length";
  if (!/\p{L}/u.test(v)) return "company.noLetter";
  if (v.length < 2) return "company.length";
  if (/(\S)\1{4,}/u.test(v)) return "company.repeatedChars";
}
const plainOk = (v: string) => v.length <= 80 && HAS_WORD.test(v) && PLAIN_CHARS.test(v) && !LINK.test(v);

/** The full address of a typed website, or null. */
export function websiteUrl(v: string): string | null {
  if (v.length > 200 || /\s/.test(v)) return null;
  try {
    const u = new URL(v.includes("://") ? v : `https://${v}`);
    const host = /^([a-z0-9]([a-z0-9-]*[a-z0-9])?\.)+([a-z]{2,}|xn--[a-z0-9-]+)$/i;
    return /^https?:$/.test(u.protocol) && !u.username && !u.password && host.test(u.hostname) ? u.href.replace(/\/$/, "") : null;
  } catch {
    return null;
  }
}

/** The number with its dial code (+919876543210), or null when it is not a real number for that country. */
export function phoneNumber(digits: string, iso: string): string | null {
  const country = countryByIso(iso);
  if (!country || !/^\d{4,15}$/.test(digits) || /^(\d)\1+$/.test(digits) || digits === "1234567890") return null;
  const p = parsePhoneNumberFromString(digits, iso as CountryCode);
  return p?.isValid() && p.countryCallingCode === country.dial ? p.number : null;
}

/** Countries where the digit range in the country list leaves out some real numbers: no digit count in the message. */
const NO_COUNT = new Set(["AR", "AT", "CK", "FK", "SH", "TK"]);
/** How many digits a number of this country has, as the message names them. */
export const phoneLengths = (iso: string): [min: number, max: number] => {
  const c = countryByIso(iso);
  return c ? [c.min, c.max] : [6, 15];
};
function phoneError(digits: string, iso: string): BookingError | undefined {
  if (phoneNumber(digits, iso)) return;
  const [min, max] = phoneLengths(iso);
  if (countryByIso(iso) && !NO_COUNT.has(iso) && (digits.length < min || digits.length > max)) return min === max ? "phone.lengthCountryExact" : "phone.lengthCountryRange";
  return /^(\d)\1+$/.test(digits) || digits === "1234567890" ? "phone.fake" : "phoneInvalid";
}

/** What a typed or pasted number becomes: digits without the dial code; a pasted code of another country switches to it. */
export function readPhone(text: string, iso: string): { phone: string; country: string } {
  const digits = text.replace(/\D/g, "");
  const dial = countryByIso(iso)?.dial ?? "";
  if (/^\s*(\+|00)/.test(text)) {
    const whole = digits.replace(/^00/, "");
    if (dial && whole.startsWith(dial)) return { phone: whole.slice(dial.length).slice(0, 15), country: iso };
    const p = parsePhoneNumberFromString(`+${whole}`);
    if (p?.isValid() && p.country && countryByIso(p.country)) return { phone: p.nationalNumber, country: p.country };
    return { phone: whole.slice(0, 15), country: iso };
  }
  // "919876543210" without the plus: the reader itself takes the dial code off when the whole is no number of this country
  const p = parsePhoneNumberFromString(digits, iso as CountryCode);
  if (dial && p?.isValid() && digits === dial + p.nationalNumber) return { phone: p.nationalNumber, country: iso };
  return { phone: digits.slice(0, 15), country: iso };
}

export function guestsError(guests: string[], own: string): BookingError | undefined {
  const seen = new Set<string>();
  for (const g of guests) {
    const key = g.toLowerCase();
    const e = emailError(g);
    if (e) return e === "emailInvalid" ? "guestInvalid" : e;
    if (key === own.toLowerCase()) return "guestOwn";
    if (seen.has(key)) return "guestTwice";
    seen.add(key);
  }
  if (guests.length > DEMO.maxGuests) return "guestMax";
  if (guests.join(", ").length > 200) return "guestLong";
}

/** The rule a field breaks. */
export function fieldError(field: BookingField, v: BookingInput, now?: number): BookingError | undefined {
  switch (field) {
    case "name": return !v.name ? "nameRequired" : nameError(v.name);
    case "email": return !v.email ? "emailRequired" : emailError(v.email);
    case "company": return !v.company ? "companyRequired" : companyError(v.company);
    case "size": return (DEMO.teamSizes as readonly string[]).includes(v.size) ? undefined : "sizeRequired";
    case "phone": return !v.phone ? "phoneRequired" : phoneError(v.phone, v.country);
    case "role": return !v.role || plainOk(v.role) ? undefined : "plainText";
    case "purpose": return DEMO.topics.some((t) => t.id === v.purpose) ? undefined : "purposeRequired";
    case "website": return !v.website || websiteUrl(v.website) ? undefined : "websiteInvalid";
    case "notes": return v.notes.length > NOTES_MAX ? "notesLong" : LINK.test(v.notes) || /<\/?[a-z!]/i.test(v.notes) ? "notesLinks" : undefined;
    case "guests": return guestsError(v.guests, v.email);
    case "consent": return v.consent ? undefined : "consentRequired";
    case "start": return isValidZone(v.zone) && isOffered(Date.parse(v.start), v.length, now) ? undefined : "timeGone";
  }
}

/** Problems that more typing cannot fix, shown before the visitor leaves the field. */
export function typingError(field: BookingField, v: BookingInput): BookingError | undefined {
  if (field === "name" && v.name) {
    const e = nameError(v.name);
    return e === "name.length" && v.name.length <= 60 ? undefined : e;
  }
  if (field === "email" && /\s|@.*@|\.\.|[,;<>()]/.test(v.email)) return /\s/.test(v.email) ? "emailSpace" : "emailInvalid";
  if (field === "phone" && v.phone.length > phoneLengths(v.country)[1]) return phoneError(v.phone, v.country);
  if (field === "company" && v.company) {
    const e = companyError(v.company);
    return e === "company.noLetter" || (e === "company.length" && v.company.length < 2) ? undefined : e;
  }
  if (field === "role" && HAS_WORD.test(v.role) && !plainOk(v.role)) return "plainText";
  if (field === "notes") return fieldError("notes", v);
}

export function validateBooking(v: BookingInput, now?: number): BookingErrors {
  const out: BookingErrors = {};
  for (const f of BOOKING_FIELDS) {
    const e = fieldError(f, v, now);
    if (e) out[f] = e;
  }
  return out;
}

/** Clean values from the form or from an untrusted request body. */
export function normalizeBooking(raw: Record<string, unknown>): BookingInput {
  const s = (k: string) => (typeof raw[k] === "string" ? (raw[k] as string).slice(0, 2000).trim() : "");
  const line = (k: string) => s(k).replace(/\s+/g, " ");
  return {
    name: line("name"), email: s("email"), company: line("company"), size: s("size"), country: s("country"), phone: s("phone").replace(/\D/g, ""), role: line("role"),
    purpose: s("purpose"), website: s("website"), notes: s("notes"),
    guests: Array.isArray(raw.guests) ? raw.guests.slice(0, 20).filter((g): g is string => typeof g === "string").map((g) => g.slice(0, 300).trim()).filter(Boolean) : [],
    consent: raw.consent === true, start: s("start"), length: typeof raw.length === "number" ? raw.length : 0, zone: s("zone"),
  };
}
