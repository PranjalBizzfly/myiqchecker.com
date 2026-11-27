import type { NextConfig } from "next";

// Cache Components is intentionally off: every page is static, and leaving it on makes unknown
// URLs stream a 200 instead of a real 404 (dynamicParams is unavailable with it).
// Pages renamed so their URL matches their page name. Old addresses redirect permanently (one hop).
const RENAMED: [string, string][] = [
  ["/privacy", "/privacy-policy"],
  ["/terms", "/terms-of-service"],
  ["/refund", "/refund-policy"],
  ["/individuals/what-you-get-for-399", "/individuals/what-you-get-for-3-99"],
  ["/about/mission-vision", "/about/mission-and-vision"],
  ["/about/awards", "/about/awards-and-recognition"],
  ["/vendors/requirements", "/vendors/vendor-requirements"],
  ["/vendors/policies", "/vendors/vendor-policies"],
  ["/affiliates/join", "/affiliates/join-affiliates"],
  ["/affiliates/terms", "/affiliates/affiliate-terms"],
  ["/support/faq", "/support/support-faq"],
  ["/support/contact", "/support/contact-support"],
  ["/contact/partners", "/contact/partnerships"],
  ["/legal/terms", "/legal/terms-summary"],
  ["/legal/privacy", "/legal/privacy-summary"],
  ["/legal/cookies", "/legal/cookie-notice"],
  ["/legal/dpa", "/legal/data-processing-agreement"],
  ["/deals/startup-small-business", "/deals/startups-and-small-business"],
];

const nextConfig: NextConfig = {
  async redirects() {
    return RENAMED.map(([source, destination]) => ({ source, destination, permanent: true }));
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
