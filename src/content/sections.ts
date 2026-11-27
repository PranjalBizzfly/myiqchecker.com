export type SectionKey =
  | "platform"
  | "individuals"
  | "organizations"
  | "credits"
  | "api-integrations"
  | "results"
  | "learn"
  | "cognitive-skills"
  | "guides"
  | "help"
  | "legal"
  | "compare";

export type SectionInfo = {
  key: SectionKey;
  label: string;
  title: string;
  description: string;
  metaDescription: string;
  /** Editorial introduction shown above the card grid (2–4 paragraphs). */
  body: string[];
  /** Short key points shown beside the introduction. */
  highlights?: string[];
};

export const SECTIONS: Record<SectionKey, SectionInfo> = {
  platform: {
    key: "platform",
    label: "Platform",
    title: "The MyIQChecker platform",
    description:
      "How the assessment is built: picture-based questions, standardized scoring, the 10-page report and the privacy rules behind it.",
    metaDescription:
      "Explore the MyIQChecker platform: image-based IQ questions, standardized scoring, a 10-page PDF report, retakes, multi-currency billing and privacy-first design.",
    body: [
      "MyIQChecker is an online IQ assessment built entirely from picture-based items. Each question shows figures linked by a rule, and you choose the piece that completes the pattern. Because nothing depends on reading or vocabulary, the same test works for people in different regions and with different first languages.",
      "Every test draws a balanced sample across four sub-skills: pattern recognition, abstract reasoning, symmetry and visual sequencing. Item difficulty is calibrated on historical attempts, and easier and harder items are mixed together. Answers are scored with a published formula that normalizes results to a mean of 100 and a standard deviation of 15, with a bounded time bonus, and norms are re-fit every quarter.",
      "Results arrive as a 10-page PDF report with a composite IQ, percentile, bell-curve placement, sub-skill bands, a geographic benchmark and a written narrative. Data is encrypted with AES-256 at rest and TLS 1.3 in transit, and stored in the EU (Frankfurt) or India (Mumbai). The articles below explain each part of the platform in more detail.",
    ],
    highlights: ["Picture-based, language-independent items", "Published scoring formula", "10-page PDF report with lifetime access", "Data stored in the EU or India"],
  },
  individuals: {
    key: "individuals",
    label: "For individuals",
    title: "IQ testing for individuals",
    description:
      "Start free, unlock your full report when you are ready, and come back for a fresh data point whenever you like.",
    metaDescription:
      "Personal IQ testing with MyIQChecker: a free 20-question trial, a 10-page report, pay-per-test pricing and side-by-side comparison of your attempts.",
    body: [
      "For individuals, MyIQChecker starts with a free trial: 20 picture-based questions in 20 minutes, with no card needed. The trial ends with a locked preview of your overall score, and you decide whether to unlock the full report.",
      "There's no subscription. You pay per test. On myiqchecker.com a single test is listed at $3.99 and a 3-pack at $9.99 in USD. Your local-currency price appears at checkout, and the live pricing is always authoritative. A 3-pack includes one test you can transfer to a friend, and refer & earn adds bonus credits when friends take their first paid test.",
      "Each paid test comes with a 10-page PDF report that you can download at any time. Retakes draw fresh, randomized questions, and you can compare attempts side by side, which tells you more than any single sitting. The pages in this section cover the trial, pricing, retakes, sharing and how to get the most from your results.",
    ],
    highlights: ["Free 20-question trial, no card", "Pay per test, no subscription", "Fresh questions on every retake", "Compare attempts side by side"],
  },
  organizations: {
    key: "organizations",
    label: "For organizations",
    title: "IQ assessment for organizations",
    description:
      "Credit pools, bulk invites, branded reports, team roles and an audit trail for HR teams, recruiters and educators.",
    metaDescription:
      "Organizational IQ assessment with MyIQChecker: pooled credits, CSV bulk invites, magic-link testing, branded reports, owner and staff roles and audit logs.",
    body: [
      "Organizations use MyIQChecker to run the same picture-based assessment across many candidates, students or employees. Credits are bought in bulk into a pool that never expires and can be split across roles, teams or campaigns.",
      "Staff invite candidates one at a time or in bulk with a CSV upload. Each candidate receives a magic-link email and can take the test without creating an account. Inviting someone reserves a credit. If they don't take the test within 8 days, the credit returns to the pool automatically. Completed reports carry your organization's logo and colours at no extra cost.",
      "Owners control billing, settings and members, while staff handle candidates, cohorts and reports without seeing billing. External cohort viewers see scores and reports only, with no personal data, and their access is revoked automatically. An audit log and activity feed record what happens. Programmes above 500 candidates can discuss custom pricing, SSO and white-label with sales. A score is one input among many and should never be the only basis for a decision about a person.",
    ],
    highlights: ["Credit pools that never expire", "CSV bulk invites and magic links", "Branded reports at no extra cost", "Owner, staff and viewer roles"],
  },
  credits: {
    key: "credits",
    label: "Credits",
    title: "How MyIQChecker credits work",
    description:
      "One test attempt uses one credit. Here is how credits are bought, shared, transferred, reserved and returned.",
    metaDescription:
      "Understand MyIQChecker credits: pay per test, 3-packs, organization pools, 8-day reservation returns, credit transfers and refunds explained simply.",
    body: [
      "Credits are how MyIQChecker counts tests. One test attempt uses one credit, for individuals and organizations alike. The free trial costs nothing.",
      "Individuals buy a single test or a 3-pack. A 3-pack includes one test that can be transferred to a friend, and refer & earn adds bonus credits when friends take their first paid test. Unused individual credits can be refunded within 30 days of purchase, minus the payment processor's non-recoverable fee of about 3%. Credits that have been used can't be refunded.",
      "Organizations buy credits into a pool, and pool credits never expire. Each invite reserves a credit, which returns to the pool if the candidate doesn't take the test within 8 days. Owners can transfer credits to a partner organization by its owner's email with no fee. Transfers can be refunded within 7 days and return automatically if declined. Unused pool credits are refundable pro-rata within 90 days, and if a test fails because of a platform issue, the credit is restored automatically.",
    ],
    highlights: ["One attempt, one credit", "Pool credits never expire", "8-day reservation return", "Fee-free transfers between organizations"],
  },
  "api-integrations": {
    key: "api-integrations",
    label: "API & integrations",
    title: "API and webhooks",
    description:
      "What MyIQChecker's REST API and webhooks are for, what events exist, and how to request technical access.",
    metaDescription:
      "Overview of the MyIQChecker REST API and webhooks for organizations: test completion, refund and transfer events, and how to request integration access.",
    body: [
      "MyIQChecker offers a REST API and webhooks to organizations on its Pro tier. The purpose is to move results out of MyIQChecker and into the systems a team already uses, such as an applicant tracking system, a learning management system or a business intelligence tool.",
      "Webhooks announce events as they happen. The events MyIQChecker lists are test completion, refunds and credit transfers. That lets a connected system react when a candidate finishes a test, without someone checking the dashboard by hand.",
      "Technical documentation, including endpoints, authentication and payload formats, isn't published on the public site. Organizations that want to integrate should contact the sales team to discuss access. The pages in this section explain what the integration options are for and how to plan one responsibly, including how candidate data should be handled once it leaves MyIQChecker.",
    ],
    highlights: ["Available on the Pro tier", "Events: test completion, refund, transfer", "Technical access arranged through sales"],
  },
  results: {
    key: "results",
    label: "Results & reports",
    title: "Results, reports and progress",
    description:
      "Read your composite IQ, percentile, bell-curve position and sub-skill bands, and track how attempts change over time.",
    metaDescription:
      "Learn to read a MyIQChecker report: composite IQ, percentile, bell curve, sub-skill bands, geographic benchmark, narrative and attempt comparison.",
    body: [
      "Every paid MyIQChecker test produces a 10-page PDF report. It gives your composite IQ and percentile, shows where you fall on a bell curve, places each of the four sub-skills in a band from 0 to 4, adds a geographic benchmark, and includes a written narrative.",
      "Scores are normalized to a mean of 100 and a standard deviation of 15, within a range of 40 to 200. That means the number can be read against a standard curve: about two thirds of people in a normal distribution score between 85 and 115. A percentile expresses the same position as the share of the reference group you scored at or above.",
      "Because each retake draws fresh questions, you can compare attempts side by side and see how stable your result is. A single sitting can be affected by fatigue, stress or a poor connection, and reports are informational rather than clinical. The articles here explain each section of the report and how to read it with the right amount of confidence.",
    ],
    highlights: ["Composite IQ and percentile", "Four sub-skill bands from 0 to 4", "Bell curve and geographic benchmark", "Side-by-side attempt comparison"],
  },
  learn: {
    key: "learn",
    label: "Learn about IQ",
    title: "Learn about IQ and intelligence testing",
    description:
      "Plain-language explainers on how intelligence is measured, what scores mean and where the limits are.",
    metaDescription:
      "Plain-language guides to IQ: history of intelligence testing, standard scores, percentiles, reliability, validity, the Flynn effect and the limits of IQ.",
    body: [
      "Intelligence testing has a long history, and much of what people believe about IQ is half-remembered or simply wrong. This section explains the core ideas in plain language, without assuming a background in psychology.",
      "You'll find explainers on how standard scores and percentiles work, why tests are normalized to a mean of 100 and a standard deviation of 15, what reliability and validity mean, and why average scores on intelligence tests rose over the twentieth century, the pattern known as the Flynn effect. Matrix-style reasoning items, the tradition MyIQChecker's questions come from, have a history worth understanding too.",
      "Just as important are the limits. IQ is one signal among many. It doesn't measure creativity, social skills, motivation or domain knowledge, and an online test doesn't replace an assessment by a qualified professional. These articles are educational, and where they mention MyIQChecker, they stick to what the product actually does.",
    ],
    highlights: ["Standard scores and percentiles", "Reliability and validity", "The Flynn effect", "What IQ doesn't measure"],
  },
  "cognitive-skills": {
    key: "cognitive-skills",
    label: "Cognitive skills",
    title: "Cognitive skills explained",
    description:
      "The reasoning abilities that picture-based tests sample, and the wider family of cognitive skills researchers study.",
    metaDescription:
      "Explainers on cognitive skills: pattern recognition, abstract reasoning, symmetry, visual sequencing, working memory, spatial and deductive reasoning.",
    body: [
      "Picture-based reasoning tests sample a handful of specific abilities. MyIQChecker's items cover four: pattern recognition, abstract reasoning, symmetry and visual sequencing. Each one appears in the full report as a band from 0 to 4.",
      "Pattern recognition is about noticing what repeats or changes across a set of figures. Abstract reasoning means working out a rule that is never stated and applying it to a new case. Symmetry involves seeing how figures are mirrored, rotated or balanced. Visual sequencing is following an ordered series and predicting what comes next.",
      "Researchers study a wider family of cognitive skills too, including working memory, spatial reasoning and deductive reasoning. Some articles here cover those broader abilities for context. They explain what each skill is and how it is usually studied, and they're clear about which ones MyIQChecker's test actually samples.",
    ],
    highlights: ["Pattern recognition", "Abstract reasoning", "Symmetry", "Visual sequencing"],
  },
  guides: {
    key: "guides",
    label: "Guides",
    title: "Practical guides",
    description:
      "Preparing for a test, reading results responsibly, and running fair assessments in hiring and education.",
    metaDescription:
      "Practical guides for test takers, parents, HR teams, recruiters and educators on preparing for, running and responsibly interpreting IQ assessments.",
    body: [
      "These guides are practical. They're written for the people who take tests and the people who run them: individual test takers, parents, HR teams, recruiters and educators.",
      "For test takers, the guides cover how to prepare sensibly: a quiet space, a stable connection, a time when you're rested, and working alone without outside aids. They also explain how to read a result without over-interpreting it, and why comparing attempts tells you more than a single score.",
      "For organizations, the guides cover running a fair assessment: inviting candidates clearly, giving everyone the same conditions, explaining that their score and report will be shared with the inviting organization, and treating a score as one input among several rather than the basis for an automated decision. Parents will find guidance on age rules: the minimum age is 13, and under-18s need parental consent.",
    ],
    highlights: ["Preparing for a test", "Reading results responsibly", "Fair assessment in hiring and education"],
  },
  help: {
    key: "help",
    label: "Help centre",
    title: "Help centre",
    description: "Answers to common questions about tests, accounts, credits, reports and billing.",
    metaDescription:
      "MyIQChecker help centre: answers on the free trial, retakes, credits, refunds, organization roles, report sharing, currencies and data privacy.",
    body: [
      "The help centre answers the questions people ask most often, in more detail than the main FAQ. The articles cover what you're likely to be doing: taking the test, managing your account, understanding your report, or sorting out credits and billing.",
      "If your question is about a test in progress, start with the articles on interruptions, tab switching and idle tracking, and the one-attempt-per-device rule. Answers save automatically, and if a test fails because of a platform issue, the credit is restored automatically. For money matters, the articles on currencies, refunds and the 8-day credit return cover most situations.",
      "If you can't find an answer, email support. The team works Monday to Friday, 9:00 to 18:00 IST, and general messages get a reply within one business day. Include your account email and any test or order ID to speed things up.",
    ],
    highlights: ["Support Mon–Fri 9:00–18:00 IST", "Replies within one business day", "Include your test or order ID"],
  },
  legal: {
    key: "legal",
    label: "Legal",
    title: "Legal and policy summaries",
    description:
      "Readable summaries of MyIQChecker's policies. The full Privacy Policy, Terms and Refund Policy always take precedence.",
    metaDescription:
      "Plain-language summaries of MyIQChecker policies: data retention, data rights, children's privacy, acceptable use, credits terms and chargebacks.",
    body: [
      "MyIQChecker's full policies are the Privacy Policy, the Terms of Service and the Refund Policy. The pages in this section summarize specific parts of them in plain language: how long data is kept, which rights you have over it, where it's stored, the age rules, honest-use expectations, how credits work and what happens with chargebacks.",
      "The summaries are there to make the policies easier to understand. They aren't a substitute for them. Where a summary and a full policy seem to differ, the full policy takes precedence. Material changes to policies are announced 14 days in advance.",
      "For privacy requests, write to privacy@myiqchecker.com, which replies within 30 days. For questions about the terms, write to legal@myiqchecker.com, and for refunds, billing@myiqchecker.com.",
    ],
    highlights: ["Plain-language summaries", "Full policies take precedence", "14 days' notice of material changes"],
  },
  compare: {
    key: "compare",
    label: "Compare",
    title: "Compare IQ test formats",
    description: "How MyIQChecker's format differs from classic and quick web IQ tests.",
    metaDescription:
      "Compare MyIQChecker with classic IQ tests and quick web quizzes: format, language independence, reports, pricing model and organization features.",
    body: [
      "IQ tests come in very different formats. Classic tests are usually administered in person by a trained professional, take considerably longer, and often include verbal sections that depend on language. Quick web quizzes are usually short, rarely explain how they score, and offer little interpretation of the result.",
      "MyIQChecker sits between the two. It uses picture-based items so the test doesn't depend on language, scores results with a published formula normalized to a mean of 100 and a standard deviation of 15, and produces a 10-page report. It offers organization features such as credit pools, bulk invites and branded reports, and charges per test rather than by subscription.",
      "No online test replaces a clinical assessment by a qualified professional. These comparisons are meant to help you choose the right format for your purpose, whether that's personal curiosity, a consistent screening step or a formal evaluation.",
      "Start with purpose. If you need a formal evaluation for an educational, clinical or legal decision, the right route is an individually administered test given by a qualified psychologist, who can also take your history, health and circumstances into account. If you want a structured personal benchmark, or a consistent reasoning measure that a whole group of candidates can take the same way, an online picture-based test can be a practical fit, as long as everyone treats the score as one signal rather than a verdict.",
      "Next, look at how a test explains its scoring. A trustworthy test tells you what scale it uses (for IQ, usually a mean of 100 and a standard deviation of 15), how raw answers become a score, and what the result can and cannot tell you. Be cautious with quizzes that give a number with no explanation, report unusually high scores to almost everyone, or attach labels such as \"genius\" without context. MyIQChecker publishes its formula and its reliability and fairness targets on the Science page.",
      "Then consider language and fairness. Tests that depend on vocabulary or reading speed can underestimate people who are taking them in a second language. Picture-based items reduce that problem, though no format removes every cultural influence, which is why MyIQChecker reviews items for differential functioning across regions and languages.",
      "Finally, compare what you get and what you pay. Some tests give only a single number, others a detailed report. MyIQChecker's trial is free and shows a locked preview, and the full 10-page report is unlocked per test, with no subscription. Organizations can buy credit pools and get branded reports. Read the full comparison below for a side-by-side view of the three formats.",
    ],
    highlights: ["Format and length", "Language independence", "Scoring transparency and reports", "Pricing model", "When to see a professional instead"],
  },
};

export const SECTION_ORDER: SectionKey[] = [
  "platform",
  "individuals",
  "organizations",
  "credits",
  "api-integrations",
  "results",
  "learn",
  "cognitive-skills",
  "guides",
  "help",
  "legal",
  "compare",
];
