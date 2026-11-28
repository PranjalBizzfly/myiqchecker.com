/** Contact form rules, shared by the form (live checks) and the /api/contact route (server checks). */
import { countryByIso } from "./countries";

export type ContactField = "name" | "email" | "country" | "phone" | "company" | "topic" | "message";
export type ContactInput = Record<ContactField, string>;
export type ContactErrors = Partial<Record<ContactField, string>>;

export const TOPICS = [
  { value: "general", label: "General Question" },
  { value: "org", label: "Organization Pricing" },
  { value: "partnership", label: "Partnership" },
  { value: "support", label: "Help With My Account" },
] as const;

export const FIELD_ORDER: ContactField[] = ["name", "email", "country", "phone", "company", "topic", "message"];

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
    message: s("message"),
  };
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
      return;
    case "topic":
      if (!TOPICS.some((t) => t.value === val)) return "Please choose what your message is about.";
      return;
    case "message":
      if (!val) return "Please write your message.";
      if (val.length < 10) return `Please write at least 10 characters (${val.length} so far).`;
      if (val.length > 2000) return `Please keep your message under 2,000 characters (${val.length} now).`;
      return;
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
