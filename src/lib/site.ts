export const SITE = {
  name: "MyIQChecker",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://myiqchecker.com",
  tagline: "Image-based, language-independent IQ assessment for individuals and organizations.",
  /** Product app routes on the live platform. This site has no backend, so it links to the real app. */
  app: {
    start: "https://myiqchecker.com/start",
    signup: "https://myiqchecker.com/signup",
    login: "https://myiqchecker.com/login",
  },
  email: {
    hello: "contact@myiqchecker.com",
    sales: "sales@myiqchecker.com",
    support: "support@myiqchecker.com",
    billing: "billing@myiqchecker.com",
    privacy: "privacy@myiqchecker.com",
    security: "security@myiqchecker.com",
    legal: "legal@myiqchecker.com",
  },
  hours: "Mon–Fri · 9:00–18:00 IST",
  social: {
    twitter: "https://twitter.com/myiqchecker",
    linkedin: "https://linkedin.com/company/myiqchecker",
    // UNVERIFIED: not listed on the live site. Confirm these handles before launch.
    facebook: "https://facebook.com/myiqchecker",
    instagram: "https://instagram.com/myiqchecker",
    youtube: "https://youtube.com/@myiqchecker",
  },
  policyUpdated: "2026-04-27",
};

export { NAV } from "./nav";
export type { NavColumn, NavIcon, NavItem } from "./nav";
