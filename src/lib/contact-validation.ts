/** Contact form rules, shared by the form (live checks) and the /api/contact route (server checks). */
import { countryByIso } from "./countries";

export type ContactField = "name" | "email" | "country" | "phone" | "company" | "topic" | "otherTopic" | "message";
export type ContactInput = Record<ContactField, string>;
export type ContactErrors = Partial<Record<ContactField, string>>;

export const TOPICS = [
  { value: "general", label: "General Question" },
  { value: "org", label: "Organization Pricing" },
  { value: "partnership", label: "Partnership" },
  { value: "support", label: "Help With My Account" },
  { value: "other", label: "Other" },
] as const;

export const MESSAGE_MAX = 1000;
export const MESSAGE_MIN = 10;

export const FIELD_ORDER: ContactField[] = ["name", "email", "country", "phone", "company", "topic", "otherTopic", "message"];

/** Trims every value; phone keeps digits only. */
export function normalize(raw: Partial<Record<string, unknown>>): ContactInput {
  const s = (k: ContactField) => (typeof raw[k] === "string" ? (raw[k] as string) : "").trim();
  return {
    name: s("name").replace(/\s+/g, " "),
    email: s("email"),
    country: s("country"),
    phone: s("phone").replace(/\D/g, ""),
    company: s("company"),
    topic: s("topic"),
    otherTopic: s("otherTopic").replace(/\s+/g, " "),
    message: s("message").replace(/\r\n?/g, "\n"),
  };
}

/**
 * Free-text checks shared by company, other topic and message: no markup, no links, no control characters,
 * and nothing that is only repeated characters or keyboard mashing.
 */
function badText(val: string, label: string, opts: { minWords?: number; multiline?: boolean } = {}): string | undefined {
  if (/[<>]/.test(val) || /&(#\d+|#x[\da-f]+|[a-z]+);/i.test(val)) return `${label} cannot contain HTML or code.`;
  if (/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F\u200B-\u200F\u2028\u2029\uFEFF]/.test(val)) return `${label} contains characters that are not allowed.`;
  if (!opts.multiline && /[\r\n]/.test(val)) return `${label} must be on one line.`;
  if (/(https?:\/\/|ftp:\/\/|www\.|\b[a-z0-9-]+\.(com|net|org|info|biz|ru|xyz|top|click|link|shop|online|site|store|cc|tk|ly|gl)\b(\/|\b))/i.test(val)) return `Please remove links from ${label.toLowerCase()}.`;
  const letters = (val.match(/\p{L}/gu) ?? []).length;
  if (letters < 3) return `${label} needs some real words.`;
  if (/(.)\1{5,}/u.test(val)) return `${label} has too many repeated characters.`;
  if (new Set(val.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")).size < 4) return `${label} does not look meaningful.`;
  const words = val.split(/\s+/).filter((w) => /\p{L}/u.test(w));
  if (words.length < (opts.minWords ?? 1)) return `${label} needs at least ${opts.minWords} words.`;
  if (words.length > 3 && new Set(words.map((w) => w.toLowerCase())).size / words.length < 0.4) return `${label} repeats the same words.`;
  // Keyboard mashing: a long word with no vowels (Latin script only)
  if (words.some((w) => /^[a-z]{7,}$/i.test(w) && !/[aeiouy]/i.test(w))) return `${label} does not look meaningful.`;
  return undefined;
}

export function validateField(field: ContactField, v: ContactInput): string | undefined {
  const val = v[field];
  switch (field) {
    case "name":
      if (!val) return "Please enter your name.";
      if (!/^[\p{L}\s'.-]+$/u.test(val)) return "Use letters, spaces, apostrophes or full stops only.";
      if (val.length < 2 || val.length > 60) return "Your name should be 2 to 60 characters.";
      return;
    case "email":
      if (!val) return "Please enter your email address.";
      if (val.length > 254 || !/^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/.test(val) || /\.\./.test(val)) return "Please enter a valid email address, like name@example.com.";
      return;
    case "country":
      if (!countryByIso(val)) return "Please choose your country code.";
      return;
    case "phone": {
      if (!val) return "Please enter your phone number.";
      if (!/^\d+$/.test(val)) return "Use digits only.";
      const c = countryByIso(v.country);
      const [min, max] = c ? [c.min, c.max] : [6, 15];
      if (val.length < min || val.length > max) {
        const need = min === max ? `${min}` : `${min} to ${max}`;
        return `${c ? `Numbers in ${c.name}` : "Phone numbers"} have ${need} digits. You entered ${val.length}.`;
      }
      return;
    }
    case "company":
      if (v.topic === "org" && !val) return "Please enter your organization's name.";
      if (val && (val.length < 2 || val.length > 100)) return "Company name should be 2 to 100 characters.";
      if (val) return badText(val, "Company name");
      return;
    case "topic":
      if (!TOPICS.some((t) => t.value === val)) return "Please choose what your message is about.";
      return;
    case "otherTopic":
      if (v.topic !== "other") return;
      if (!val) return "Please tell us your topic.";
      if (val.length < 3 || val.length > 80) return `Your topic should be 3 to 80 characters (${val.length} now).`;
      return badText(val, "Your topic");
    case "message":
      if (!val) return "Please write your message.";
      if (val.length < MESSAGE_MIN) return `Please write at least ${MESSAGE_MIN} characters (${val.length} so far).`;
      if (val.length > MESSAGE_MAX) return `Please keep your message to ${MESSAGE_MAX.toLocaleString("en")} characters or fewer (${val.length} now).`;
      return badText(val, "Your message", { minWords: 2, multiline: true });
  }
}

export function validateAll(v: ContactInput): ContactErrors {
  const out: ContactErrors = {};
  for (const f of FIELD_ORDER) {
    const e = validateField(f, v);
    if (e) out[f] = e;
  }
  return out;
}
