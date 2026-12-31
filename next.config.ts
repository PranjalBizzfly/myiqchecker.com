import type { NextConfig } from "next";
import { DEMO } from "./src/content/demo";
import { dateIn } from "./src/lib/time";
import { DEALS_PATH } from "./src/lib/nav";
import { OLD_URLS, URL_MAP, URL_PREFIXES, URL_SECTIONS } from "./src/lib/urls";

// Menu pages first, then the other children of each section
const MOVED: [string, string][] = [
  ...[...URL_MAP].filter(([path, url]) => path !== url),
  ...URL_SECTIONS.map(([path, url]): [string, string] => [`${path}/:slug`, `${url}/:slug`]),
  ...URL_PREFIXES.flatMap(([path, url, self]): [string, string][] => [
    ...(self ? ([[path, url]] as [string, string][]) : []),
    [`${path}/:rest+`, `${url}/:rest+`],
  ]),
];

// Cache Components is intentionally off: every page is static, and leaving it on makes unknown
// URLs stream a 200 instead of a real 404 (dynamicParams is unavailable with it).
// Pages renamed so their URL matches their page name. Old addresses redirect permanently (one hop).
const RENAMED: [string, string][] = [
  ...OLD_URLS,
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
  // Deals & Offers moved under Pricing: both old forms of each address.
  ...["/deals", "/resources/deals"].flatMap((old): [string, string][] => [
    [old, DEALS_PATH],
    [`${old}/christmas`, `${DEALS_PATH}/christmas_offer`],
    [`${old}/boxing-day`, `${DEALS_PATH}/boxing_day_offer`],
    [`${old}/year-end-clearance`, `${DEALS_PATH}/year_end_clearance`],
    [`${old}/new-year`, `${DEALS_PATH}/new_year_offer`],
    [`${old}/valentines-day`, `${DEALS_PATH}/valentines_day_offer`],
    [`${old}/easter`, `${DEALS_PATH}/easter_offer`],
    [`${old}/world-productivity-day`, `${DEALS_PATH}/world_productivity_day_offer`],
    [`${old}/halloween`, `${DEALS_PATH}/halloween_offer`],
    [`${old}/11-11-singles-day`, `${DEALS_PATH}/singles_day_offer`],
    [`${old}/black-friday`, `${DEALS_PATH}/black_friday_offer`],
    [`${old}/cyber-monday`, `${DEALS_PATH}/cyber_monday_offer`],
    [`${old}/spring-sale`, `${DEALS_PATH}/spring_sale`],
    [`${old}/summer-sale`, `${DEALS_PATH}/summer_sale`],
    [`${old}/back-to-business`, `${DEALS_PATH}/back_to_business_offer`],
    [`${old}/startups-and-small-business`, `${DEALS_PATH}/startups_and_small_business_offer`],
    [`${old}/anniversary`, `${DEALS_PATH}/anniversary_offer`],
    [`${old}/founders-day`, `${DEALS_PATH}/founders_day_offer`],
    [`${old}/flash-sale`, `${DEALS_PATH}/flash_sale`],
    [`${old}/lifetime-deal`, `${DEALS_PATH}/lifetime_deal`],
    [`${old}/secret-deal`, `${DEALS_PATH}/secret_deal`],
  ]),
  [`${DEALS_PATH}/year_end_offer`, `${DEALS_PATH}/year_end_clearance`],
];

// The build day in business time (IST), shared by the build workers; src/lib/today.ts uses it for the first render
process.env.SITE_BUILD_DATE ||= dateIn(DEMO.timeZone);

const nextConfig: NextConfig = {
  env: { SITE_BUILD_DATE: process.env.SITE_BUILD_DATE },
  // The AMA assistant reads these two documents at run time, so they must ship with the deployment
  outputFileTracingIncludes: { "/api/ama": ["./knowledge-base/ama-knowledge-base.md", "./knowledge-base/ama-small-talk.md"] },
  async redirects() {
    return [
      ...RENAMED.map(([source, destination]) => ({ source, destination, permanent: true })),
      ...MOVED.map(([source, destination]) => ({ source, destination, permanent: false })),
    ];
  },
  async rewrites() {
    return { beforeFiles: MOVED.map(([destination, source]) => ({ source, destination })), afterFiles: [], fallback: [] };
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
