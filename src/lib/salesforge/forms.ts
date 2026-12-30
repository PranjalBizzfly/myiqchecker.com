/**
 * Every lead form on the site that is sent to Salesforge. Adding a form = one entry here, plus one
 * `sendLeadToSalesforge("<id>", …)` call in its server handler.
 *
 * Lead forms: contact. The free sample test, site search and
 * theme controls are not lead forms. There are no third-party embedded forms.
 */
export type SalesforgeForm = {
  name: string;
  /** Our lead key → the form's own field name. */
  fields: Partial<Record<"name" | "first_name" | "last_name" | "phone" | "email" | "city" | "state" | "pincode" | "language" | "notes", string>>;
  /** The form's field names passed through as extra keys. */
  extras?: string[];
  product?: { fixed: string } | { field: string; options: string[] } | { fromPage: true };
  /** Left out = default listener. */
  route?: string;
};

export const SALESFORGE_FORMS: Record<string, SalesforgeForm> = {
  contact: {
    name: "Contact",
    fields: { name: "name", phone: "phone", email: "email", notes: "message" },
    extras: ["company", "other_topic"],
    // Options mirror TOPICS in src/lib/contact-validation.ts; keep them in step.
    product: { field: "topic", options: ["General Question", "Organization Pricing", "Partnership", "Help With My Account", "Other"] },
  },
  demo: {
    name: "Book a call form",
    fields: { name: "name", phone: "phone", email: "email", notes: "notes" },
    extras: ["company", "team_size", "role", "website", "purpose", "guests", "consent", "length", "start", "timezone", "business_time", "local_time"],
    product: { fixed: "Product demo" },
  },
};
