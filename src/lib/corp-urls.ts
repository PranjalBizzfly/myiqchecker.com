/**
 * Sections of the footer's Resources area: [group key in src/content/corp, section in the address, pages].
 * A page's address is /resources/<section>/<page>. Kept apart from the content so next.config.ts can load it;
 * npm run test:footer-nav checks that it lists every page of every group.
 */
export const CORP_SECTIONS: [key: string, slug: string, pages: string[]][] = [
  ["about", "about-us", "/about/our-story /about/mission-and-vision /about/values /about/leadership /about/team /about/locations /about/awards-and-recognition".split(" ")],
  ["offerings", "products-and-solutions", "/products /services /solutions /industries".split(" ")],
  ["customers", "customers", "/customers /case-studies /testimonials /success-stories".split(" ")],
  ["library", "resource-library", "/blog /insights /reports /whitepapers /webinars /events".split(" ")],
  ["partners", "partners-and-vendors", "/partners /partners/become-a-partner /partners/find-a-partner /vendors /vendors/become-a-vendor /vendors/vendor-requirements /vendors/vendor-policies /affiliates /affiliates/join-affiliates /affiliates/affiliate-terms".split(" ")],
  ["corporate", "corporate", "/careers /news /media /investors /sustainability /esg /csr /governance".split(" ")],
  ["trust", "trust-and-security", "/trust /trust/security /trust/privacy /trust/compliance /trust/certifications /trust/responsible-disclosure".split(" ")],
  ["engagement", "feedback-and-speak-up", "/feedback /feedback/complaints /speak-up /speak-up/anonymous-report /speak-up/ethics /speak-up/workplace /speak-up/whistleblower".split(" ")],
  ["support", "support-and-contact", "/support /support/help-centre /support/support-faq /support/contact-support /contact/media /contact/partnerships /contact/locations".split(" ")],
  ["legal-docs", "legal-documents", "/legal/terms-summary /legal/privacy-summary /legal/cookie-notice /legal/accessibility /legal/notices /legal/disclaimer /legal/licenses /legal/data-processing-agreement".split(" ")],
  ["eco-customer", "customer-ecosystem", "/ecosystem/account /ecosystem/portal /ecosystem/support /ecosystem/community /ecosystem/academy /ecosystem/billing /ecosystem/onboarding /ecosystem/feedback".split(" ")],
  ["eco-business", "business-ecosystem", "/ecosystem/partners /ecosystem/vendors /ecosystem/affiliates /ecosystem/resellers /ecosystem/marketplace /ecosystem/procurement".split(" ")],
  ["eco-tech", "technology-ecosystem", "/ecosystem/developers /ecosystem/docs /ecosystem/api /ecosystem/status /ecosystem/integrations /ecosystem/sandbox /ecosystem/labs /ecosystem/changelog".split(" ")],
  ["eco-corporate", "corporate-ecosystem", "/ecosystem/careers /ecosystem/trust /ecosystem/media /ecosystem/investors /ecosystem/sustainability".split(" ")],
];
