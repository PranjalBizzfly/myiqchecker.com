/** Testimonials published on myiqchecker.com (homepage, fetched 2026-11-26). Verbatim. Do not edit wording. */
export const TESTIMONIALS = [
  { name: "Priya R.", role: "Head of Talent · mid-size SaaS", quote: "Cut our screening time in half. Branded PDFs go straight into our ATS. The 8-day return policy means we never waste credits on no-shows.", audience: "org" },
  { name: "Aarav S.", role: "Graduate student, Bangalore", quote: "Best IQ assessment I have taken. Loved the breakdown by sub-skill — finally knew where my numerical reasoning was holding me back.", audience: "ind" },
  { name: "Tomás L.", role: "Director · prep academy", quote: "Image-based items remove the language bias for our international students. We use it as a pre/post benchmark.", audience: "org" },
  { name: "Mei C.", role: "Software engineer", quote: "Took the 20-question trial. Bought a 3-pack the same week. The bell-curve placement was the hook.", audience: "ind" },
  { name: "Jordan K.", role: "Recruiter · fintech scale-up", quote: "Reports look enterprise-grade. We swapped a far more expensive tool and saw zero pushback from candidates.", audience: "org" },
  { name: "Rin O.", role: "PhD candidate, cog-sci", quote: "Refreshing to find an IQ test that explains its scoring math. The science page sealed it for me.", audience: "ind" },
  { name: "Sara M.", role: "People Ops · series-B startup", quote: "Set this up for our 40-person remote team in under 10 minutes. Pool credits, branded reports — done.", audience: "org" },
  { name: "Daniel V.", role: "Self-learner", quote: "The replay feature is a small thing but huge — let me retry a question after seeing the reasoning.", audience: "ind" },
] as const;

/**
 * Main FAQ. Q1 is verbatim from /faq. The live answers to the other questions could not be extracted,
 * so they are written from facts stated on other live pages (/science, /pricing, /refund, /privacy, /for-organizations).
 */
export const MAIN_FAQ = [
  { q: "Is the trial really free?", a: "Yes. 20 questions, 20 minutes, no card needed. You will see a locked overall-score preview at the end. Unlock the full 10-page report whenever you want." },
  { q: "Why image-based?", a: "Picture-based items don't depend on reading or vocabulary in a particular language. That keeps the test language-independent and lets people from different regions take the same test." },
  { q: "What sub-skills are tested?", a: "Four: pattern recognition, abstract reasoning, symmetry and visual sequencing. The full report bands each one from 0 to 4." },
  { q: "Can I retake the test?", a: "Yes. Each attempt uses one credit and draws a fresh, randomized set of questions, and you can compare attempts side by side." },
  { q: "What currencies do you support?", a: "Currency is detected automatically from your country at signup. Supported currencies include INR, USD, GBP, EUR, AED, SGD and more." },
  { q: "How does the 8-day return work for organizations?", a: "When you invite a candidate, a credit is reserved from your pool. If the candidate doesn't take the test within 8 days, the credit returns to the pool automatically." },
  { q: "Can I assign different roles to my team?", a: "Yes. Owners control billing, settings and members. Staff can invite candidates and view cohorts and reports, but never see billing. External cohort viewers see scores and reports only, with no personal data." },
  { q: "Can I send credits to another organization?", a: "Yes. An organization owner can transfer credits to a partner organization by its owner's email. There's no fee, transfers can be refunded within 7 days, and declined transfers return automatically." },
  { q: "How is my data used?", a: "Your data is used to deliver your test and report, detect fraud and send transactional emails. Only anonymized data is used to improve the question bank and re-fit norms. MyIQChecker does not sell personal data. See the Privacy Policy for details." },
  { q: "Can I share my report?", a: "Your full report is a PDF you can download at any time and share as you choose. If you were invited by an organization, your score and report are shared with that organization." },
  { q: "Are reports translated?", a: "Reports are currently available in English. More languages are planned." },
  { q: "Do you offer refunds?", a: "Unused individual credits can be refunded within 30 days of purchase, minus the payment processor's non-recoverable fee. Consumed credits aren't refundable. Organization pools are refundable pro-rata for unused credits within 90 days. See the Refund Policy for the full terms." },
];
