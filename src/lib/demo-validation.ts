/** Book a Demo rules, shared by the form and /api/demo. */
import { DEMO } from "@/content/demo";
import { countryByIso } from "./countries";
import { addDays, dateIn, isValidZone, weekday } from "./time";

export type DemoField = "name" | "email" | "country" | "phone" | "company" | "notes" | "timeZone" | "date" | "slot";
export type DemoInput = Record<DemoField, string>;
export type DemoErrors = Partial<Record<DemoField, string>>;

export const DEMO_FIELDS: DemoField[] = ["name", "email", "country", "phone", "company", "notes", "timeZone", "date", "slot"];

const TYPO_DOMAINS: Record<string, string> = {
  "gmial.com": "gmail.com", "gamil.com": "gmail.com", "gmai.com": "gmail.com", "gmal.com": "gmail.com", "gnail.com": "gmail.com", "gmail.co": "gmail.com",
  "yahooo.com": "yahoo.com", "yaho.com": "yahoo.com", "hotmial.com": "hotmail.com", "hotmai.com": "hotmail.com",
  "outlok.com": "outlook.com", "outloo.com": "outlook.com", "iclod.com": "icloud.com",
};

const TEMP_DOMAINS = new Set(
  "mailinator.com guerrillamail.com guerrillamail.net 10minutemail.com tempmail.com temp-mail.org yopmail.com trashmail.com sharklasers.com getnada.com nada.email dispostable.com maildrop.cc fakeinbox.com throwawaymail.com emailondeck.com mintemail.com moakt.com mohmal.com tempail.com".split(" "),
);

const FAKE_NAMES = new Set(["test", "testing", "test test", "asdf", "asdfgh", "qwerty", "abc", "abcd", "xyz", "name", "your name", "na", "none"]);

export function emailSuggestion(email: string): string | null {
  const [local, domain] = email.split("@");
  if (!local || !domain) return null;
  const d = domain.toLowerCase();
  const fix = TYPO_DOMAINS[d] ?? (/\.(con|cmo|ocm)$/.test(d) ? d.replace(/\.(con|cmo|ocm)$/, ".com") : null);
  return fix ? `${local}@${fix}` : null;
}

export function normalizeDemo(raw: Partial<Record<string, unknown>>): DemoInput {
  const s = (k: DemoField) => (typeof raw[k] === "string" ? (raw[k] as string) : "").trim();
  return {
    name: s("name").replace(/\s+/g, " "),
    email: s("email"),
    country: s("country"),
    phone: s("phone").replace(/\D/g, ""),
    company: s("company"),
    notes: s("notes"),
    timeZone: s("timeZone"),
    date: s("date"),
    slot: s("slot"),
  };
}

export function bookableRange(now: number = Date.now()) {
  const today = dateIn(DEMO.timeZone, now);
  return { min: addDays(today, DEMO.firstDay), max: addDays(today, DEMO.lastDay) };
}

export function isBookable(date: string, now: number = Date.now()): boolean {
  const { min, max } = bookableRange(now);
  return date >= min && date <= max && (DEMO.days as readonly number[]).includes(weekday(date));
}

export function validateDemoField(field: DemoField, v: DemoInput, now: number = Date.now()): string | undefined {
  const val = v[field];
  switch (field) {
    case "name":
      if (!val) return "Please enter your name.";
      if (!/^[\p{L}\p{M}\s'.-]+$/u.test(val)) return "Use letters, spaces, apostrophes or full stops only.";
      if (val.length < 2 || val.length > 60 || (val.match(/\p{L}/gu)?.length ?? 0) < 2) return "Your name should be 2 to 60 characters.";
      if (FAKE_NAMES.has(val.toLowerCase()) || /(.)\1{3,}/u.test(val)) return "Please enter your real name.";
      return;
    case "email": {
      if (!val) return "Please enter your email address.";
      const fix = emailSuggestion(val);
      if (fix) return `Did you mean ${fix}?`;
      if (val.length > 254 || !/^[^\s@]+@[^\s@.]+(\.[^\s@.]+)*\.[A-Za-z]{2,}$/.test(val) || /\.\./.test(val)) return "Please enter a valid email address, like name@example.com.";
      if (TEMP_DOMAINS.has(val.split("@")[1].toLowerCase())) return "Temporary inboxes can't receive the invite. Please use a permanent email address.";
      return;
    }
    case "country":
      if (!countryByIso(val)) return "Please choose your country code.";
      return;
    case "phone": {
      if (!val) return "Please enter your phone number.";
      const c = countryByIso(v.country);
      const [min, max] = c ? [c.min, c.max] : [6, 15];
      if (!/^\d+$/.test(val) || val.length < min || val.length > max) {
        const need = min === max ? `${min}` : `${min} to ${max}`;
        return `${c ? `Numbers in ${c.name}` : "Phone numbers"} have ${need} digits. You entered ${val.length}.`;
      }
      if (/^(\d)\1+$/.test(val)) return "Please enter a real phone number.";
      if ("01234567890123456789".includes(val) || "9876543210".includes(val)) return "Please enter a real phone number.";
      return;
    }
    case "company":
      if (val && (val.length < 2 || val.length > 100)) return "Company name should be 2 to 100 characters.";
      if (/[<>]|https?:|www\./i.test(val)) return "Links and HTML aren't allowed here.";
      if (val && !/\p{L}/u.test(val)) return "Company name needs at least one letter.";
      return;
    case "notes":
      if (val.length > 500) return `Please keep your notes under 500 characters (${val.length} now).`;
      if (/<\/?[a-z!]|https?:\/\/|www\.|\b[a-z0-9-]+\.(com|net|org|io|co|in|info|biz|xyz|ru)\b/i.test(val)) return "Links and HTML aren't allowed in notes.";
      return;
    case "timeZone":
      if (!isValidZone(val)) return "Please choose your time zone.";
      return;
    case "date":
      if (!val) return "Please choose a date.";
      if (!/^\d{4}-\d{2}-\d{2}$/.test(val) || Number.isNaN(Date.parse(val)) || !isBookable(val, now)) return "Please choose an available date (Monday to Saturday, from tomorrow).";
      return;
    case "slot":
      if (!(DEMO.slots as readonly string[]).includes(val)) return "Please choose a time.";
      return;
  }
}

export function validateDemo(v: DemoInput, now: number = Date.now()): DemoErrors {
  const out: DemoErrors = {};
  for (const f of DEMO_FIELDS) {
    const e = validateDemoField(f, v, now);
    if (e) out[f] = e;
  }
  return out;
}
