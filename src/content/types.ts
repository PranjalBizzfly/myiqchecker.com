export type ContentSection = {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
};

export type ContentPage = {
  /** URL slug inside the section, kebab-case, unique within the section */
  slug: string;
  /** Visible H1 */
  title: string;
  /** <title>, 30–65 chars, unique sitewide, without the brand suffix */
  metaTitle: string;
  /** 120–160 chars, unique sitewide */
  metaDescription: string;
  /** Short label shown above the H1 */
  eyebrow?: string;
  /** 1–3 sentence lead paragraph */
  intro: string;
  /** Picks the page template */
  layout: "feature" | "article" | "steps" | "faq" | "policy";
  /** 3–6 short takeaways shown as a highlights card */
  keyPoints?: string[];
  /** Required when layout === "steps" */
  steps?: { title: string; text: string }[];
  /** 3–6 sections, each 1–3 paragraphs */
  sections: ContentSection[];
  /** Optional page-specific Q&A (2–5) */
  faqs?: { q: string; a: string }[];
  /** Internal links: "/section/slug" or root pages like "/pricing" */
  related?: string[];
  /** Which call-to-action band to show at the end */
  cta?: "individual" | "organization" | "learn";
  /** Which live myiqchecker.com page(s) the product facts come from, or "educational" */
  sourceNote: string;
};
