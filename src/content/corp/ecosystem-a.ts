import type { CorpPage } from "./types";

type Sec = CorpPage["sections"][number];
const s = (heading: string, paragraphs: string[], bullets?: string[]): Sec =>
  bullets ? { heading, paragraphs, bullets } : { heading, paragraphs };

const PLANNED_NOTE =
  "This area is planned and is not live yet. Nothing described here should be read as an available feature until it is announced on this site.";

export const pages: CorpPage[] = [
  // ---------------------------------------------------------------- ACCOUNT
  {
    path: "/ecosystem/account",
    navLabel: "Account",
    title: "Your MyIQChecker account",
    metaTitle: "Account Area: Sign-In, Profile and Your Test History",
    metaDescription:
      "What the MyIQChecker account area covers: signing up, signing in, password reset, your credits and reports, and how organization candidates differ.",
    eyebrow: "Ecosystem · account.myiqchecker.com",
    intro:
      "Larger platforms often run sign-in and profile management on a subdomain such as account.myiqchecker.com. At MyIQChecker the account area is part of the live app today, reached through the sign-up page at https://myiqchecker.com/signup and the login page at https://myiqchecker.com/login. This page explains what your account holds and how it connects to tests, credits and reports.",
    layout: "feature",
    keyPoints: [
      "Live today at /signup and /login on the main app",
      "Sign up with name, email, phone and a password",
      "Your country is detected to set the pricing currency",
      "Organization candidates test by magic link and need no account",
      "Account help is by email at support@myiqchecker.com",
    ],
    sections: [
      s("What the account area is for", [
        "Your account is the identity that ties everything else together. Credits you buy, the free 20-question trial, full test attempts and the reports that follow all belong to the account they were taken on. Signing in is how you get back to those results later.",
        "In a larger ecosystem this would sit on its own subdomain, account.myiqchecker.com. Today the same job is done inside the main app, so you do not need to visit a separate address. The sign-in link in the site header takes you to the login page.",
      ]),
      s(
        "Creating an account",
        [
          "Signing up asks for your name, email, phone number and a password. Your country is detected automatically so that prices show in a suitable currency at checkout. The minimum age is 13, and anyone under 18 needs a parent or guardian's consent.",
          "Once the account exists you can take the free trial and then decide whether to unlock a full test and its report. The live start flow may present sign-up at a slightly different point; follow whatever the app shows you.",
        ],
        ["Name and email", "Phone number", "Password", "Country detected automatically"],
      ),
      s("Signing in and resetting a password", [
        "Use the email and password you chose when you signed up. If you forget your password, start the reset from the login page and follow the instructions sent to your email. Check spam or promotions folders if a reset email does not arrive.",
        "If you are still locked out, email support@myiqchecker.com from the address on your account. Describe what you tried and what you saw on screen, and never send your password.",
      ]),
      s("Individual accounts and organization access", [
        "Individuals use the account to buy credits, take tests and read their own reports. Organization members, Owners and Staff, sign in to manage candidates, cohorts, credit pools and reports for their organization.",
        "Candidates invited by an organization are different. They take the test from a magic-link email and do not need an account at all, and their score and report go to the inviting organization. If you were invited, use the link in your invitation rather than the login page.",
      ]),
      s("Keeping your account safe", [
        "Use a password you do not use anywhere else and do not share your login. The live site does not describe two-factor authentication for individual accounts, so a strong, unique password is the main protection. Organizations testing more than 500 candidates can discuss single sign-on (SSO) with sales@myiqchecker.com.",
        "If you think someone else has accessed your account, contact support@myiqchecker.com. Report suspected vulnerabilities privately to security@myiqchecker.com rather than posting them publicly.",
      ]),
      s("How the account connects to the rest of the product", [
        "Credits, billing and reports all hang off your account. Purchases appear against it, refunds are checked against it, and support will usually ask for the account email first. Data requests go to privacy@myiqchecker.com from the email on the account.",
        "If a dedicated account subdomain is introduced later, the expectation is that it would hold the same profile, security and history functions described here. Until then, the main app is the single place to manage them.",
      ]),
    ],
    faqs: [
      {
        q: "Is account.myiqchecker.com a separate site I need to visit?",
        a: "No. It is the name a dedicated account area would use. Today sign-up and sign-in are part of the main app at https://myiqchecker.com/signup and https://myiqchecker.com/login.",
      },
      {
        q: "Can I change the email on my account?",
        a: "The live site does not describe a self-service email change. Email support@myiqchecker.com from your current address and give the new address you want to use.",
      },
      {
        q: "Do I need an account if an employer invited me?",
        a: "No. Invited candidates take the test from a magic-link email and their result goes to the inviting organization.",
      },
      {
        q: "How old do I need to be?",
        a: "The minimum age is 13. Anyone under 18 needs consent from a parent or guardian.",
      },
    ],
    related: ["/help/creating-an-account", "/help/signing-in-and-password-reset", "/ecosystem/billing", "/ecosystem/portal"],
    cta: "individual",
    sourceNote: "Live /signup, /login and help centre account pages; subdomain naming is descriptive",
  },
  // ---------------------------------------------------------------- PORTAL
  {
    path: "/ecosystem/portal",
    navLabel: "Portal",
    title: "The organization portal",
    metaTitle: "Organization Portal: Candidates, Cohorts and Credit Pools",
    metaDescription:
      "The organization portal is where Owners and Staff invite candidates, organize cohorts, manage credit pools and read reports. Here is what it covers today.",
    eyebrow: "Ecosystem · portal.myiqchecker.com",
    intro:
      "A large SaaS would usually put its customer dashboard on a subdomain such as portal.myiqchecker.com. For MyIQChecker the organization dashboard is part of the live app, reached by signing in at https://myiqchecker.com/login with an organization account. It is where teams invite candidates, organize cohorts, manage credits and read reports.",
    layout: "feature",
    keyPoints: [
      "Live today inside the main app after sign-in",
      "Invite candidates by magic link, including CSV bulk invites",
      "Credit pools never expire and can be split across teams",
      "Owner and Staff roles, plus external cohort viewers",
      "Audit log and activity feed for accountability",
    ],
    sections: [
      s("What the portal is for", [
        "The portal is the working space for organizations that assess candidates or employees. Rather than one person taking one test, an organization runs many invitations, tracks who has completed, and reviews results across groups.",
        "Everything here is tied to an organization account, which is separate from an individual's personal account. Members sign in through the normal login page and see the organization tools that their role allows.",
      ]),
      s(
        "Inviting candidates",
        [
          "Candidates are invited by magic-link email and do not need to create an account. You can invite people one at a time or upload a CSV for bulk invitations. When an invitation is sent, a credit is reserved from the pool.",
          "If a candidate does not take the test within 8 days, the reserved credit returns to the pool automatically. That means unused invitations do not quietly drain your balance.",
        ],
        ["Magic-link invitations", "CSV bulk invites", "Credit reserved on invite", "Returned to the pool after 8 days if unused"],
      ),
      s("Cohorts, credit pools and reports", [
        "Cohorts let you group candidates by role, intake, class or campaign so results are easier to compare. Credit pools hold the organization's purchased credits; they never expire and can be split across roles, teams or campaigns.",
        "Reports for completed tests are available to members with access. Scores are one signal among many, and the site's materials describe reports as informational, so decisions about people should not be automated by a score.",
      ]),
      s(
        "Roles and access",
        [
          "Owners control billing, organization settings and membership. Staff handle day-to-day work such as inviting candidates, organizing cohorts and reading reports, without billing access.",
          "External cohort viewers can see the score and report for a cohort without becoming members. They do not see personal data, cannot download the PDF, and their access is revoked automatically. Every organization also has an audit log and activity feed.",
        ],
        ["Owner: billing, settings, members", "Staff: candidates, cohorts, reports", "Cohort viewers: scores and reports only"],
      ),
      s("Larger deployments", [
        "Organizations planning to test more than 500 candidates can discuss custom pricing, single sign-on (SSO) and white-label options with sales@myiqchecker.com. These are arranged through sales rather than switched on from the dashboard.",
        "If a dedicated portal subdomain is introduced later, it would be expected to carry the same functions. Until then, sign in to the main app to use them.",
      ]),
    ],
    faqs: [
      {
        q: "Do candidates see the portal?",
        a: "No. Candidates use the link in their invitation email to take the test. They do not see your organization's settings, billing or other candidates.",
      },
      {
        q: "Can Staff buy credits in the portal?",
        a: "No. Billing belongs to the Owner role. Staff work with credits the organization already holds.",
      },
      {
        q: "Do pool credits expire?",
        a: "No. Organization pool credits never expire.",
      },
    ],
    related: ["/organizations/credit-pools", "/organizations/csv-bulk-invites", "/help/organization-roles", "/help/eight-day-credit-return", "/ecosystem/onboarding"],
    cta: "organization",
    sourceNote: "Live /for-organizations and help centre organization pages; subdomain naming is descriptive",
  },
  // ---------------------------------------------------------------- SUPPORT
  {
    path: "/ecosystem/support",
    navLabel: "Support",
    title: "Support and help centre",
    metaTitle: "Support Area: Help Centre, Email Support and Hours",
    metaDescription:
      "How MyIQChecker support works today: a help centre on this site, email support Monday to Friday 9:00 to 18:00 IST, and the right address for each topic.",
    eyebrow: "Ecosystem · support.myiqchecker.com",
    intro:
      "Many SaaS companies run a ticketing desk on a subdomain like support.myiqchecker.com. MyIQChecker support today is a help centre on this site plus email support, Monday to Friday, 9:00 to 18:00 IST. This page explains where to look first and who to write to.",
    layout: "feature",
    keyPoints: [
      "Help centre articles live at /help on this site",
      "Email support at support@myiqchecker.com",
      "Hours: Monday to Friday, 9:00 to 18:00 IST",
      "No published phone number or live chat",
      "Separate addresses for billing, privacy and security",
    ],
    sections: [
      s("What the support area covers", [
        "Support covers questions about tests, accounts, credits, reports and organization tools. The first stop is the help centre, which answers common questions about signing in, interrupted tests, retakes, refunds, roles and more.",
        "A separate support subdomain with a ticket portal is not live. Today, if the help centre does not answer your question, you email the team and the conversation happens in your inbox.",
      ]),
      s(
        "Which address to use",
        [
          "All addresses are at myiqchecker.com. Picking the right one helps your message reach the people who can answer it.",
          "The site states that contact@ replies within one business day, privacy@ within 30 days, and that refunds handled by billing@ are processed within 7 business days. It does not state a response time for support@.",
        ],
        [
          "support@ for tests and accounts",
          "billing@ for payments and refunds",
          "privacy@ for data requests",
          "security@ for vulnerabilities",
          "sales@ for organizations and 500+ candidates",
          "contact@ for general questions",
        ],
      ),
      s(
        "Writing a good support email",
        [
          "Write from the email on your account, or give the organization name and Owner's email. Say what you expected, what happened, and when, along with the device and browser you used.",
          "Keep one thread per issue and reply within it. Never send passwords or full card numbers; screenshots are fine where they help.",
        ],
        ["Short subject naming the problem", "Account email or organization details", "Date, time and time zone", "Device and browser"],
      ),
      s("Common issues the help centre already covers", [
        "If a test fails or a platform issue interrupts it, the credit is restored automatically. The help centre also explains tab-switching and idle tracking, one attempt per device, report languages and how to share a report.",
        "For organizations, there are articles on roles, the 8-day credit return for unused invitations and transferring credits to another organization. Reading these first often saves a round trip by email.",
      ]),
      s("How support connects to the rest of the ecosystem", [
        "Support works alongside the account area, billing and the organization portal. Most answers start by looking up your account or organization, which is why the account email matters.",
        "Planned community and academy areas would add peer answers and learning material, but they are not live. Email remains the official channel.",
      ]),
    ],
    faqs: [
      {
        q: "Is there live chat or phone support?",
        a: "No phone number is published and the site does not mention live chat. Support is by email during business hours.",
      },
      {
        q: "I emailed at the weekend. When will I hear back?",
        a: "Messages sent outside business hours are handled on the next business day.",
      },
      {
        q: "Where do I report a security problem?",
        a: "Email security@myiqchecker.com privately with steps to reproduce. Do not post it publicly.",
      },
    ],
    related: ["/help/contacting-support", "/help/test-interrupted", "/help/billing-questions", "/contact", "/ecosystem/feedback"],
    cta: "learn",
    sourceNote: "Live /contact and help centre; subdomain naming is descriptive",
  },
  // ---------------------------------------------------------------- COMMUNITY
  {
    path: "/ecosystem/community",
    navLabel: "Community",
    title: "MyIQChecker community (planned)",
    metaTitle: "Community Area: Planned Space for Test Takers and Teams",
    metaDescription:
      "The planned MyIQChecker community would host discussion about cognitive skills, test preparation and team assessment. It isn't live; register interest by email.",
    eyebrow: "Ecosystem · community.myiqchecker.com",
    intro:
      "community.myiqchecker.com is the planned home for discussion between test takers, educators and teams who use MyIQChecker. It is not live yet. This page describes what it is intended to cover and how to register interest.",
    layout: "feature",
    keyPoints: [
      "Planned, not live",
      "Intended for discussion, not official support",
      "Would cover cognitive skills, results and team practice",
      "Would follow the same privacy principles as the product",
      "Register interest at contact@myiqchecker.com",
    ],
    sections: [
      s("What the community is meant to be", [
        PLANNED_NOTE,
        "The idea is a place where people can talk about the things that surround a test: what the sub-skills mean, how to prepare sensibly, how picture-based questions work, and how organizations use results responsibly. It would complement the help centre rather than replace it.",
      ]),
      s(
        "Who it would be for",
        [
          "Individuals curious about their results, educators who use assessments with students, and HR or recruiting teams who run candidate assessment would each have something to gain from talking to peers.",
          "Because the test is image-based and language-independent, the audience is international. A community would need to welcome people writing in different languages and from different contexts.",
        ],
        ["Individual test takers", "Educators and trainers", "HR and recruiting teams", "Researchers interested in assessment"],
      ),
      s("What it would not be", [
        "A community would not be a support channel. Account, billing and data questions would still go to the relevant email address, because they need access to your records.",
        "It would also not be a place to share someone else's results. Reports are personal, and organizations should never post candidate data. Moderation would be built around those rules.",
      ]),
      s("How it would connect to the rest of the product", [
        "The expectation is that community members could sign in with their existing MyIQChecker account rather than creating a new one. Links from help articles and learning material could point to relevant discussions.",
        "Ideas raised in the community would feed into the feedback process described on the feedback page. None of this exists yet, and details may change before launch.",
      ]),
      s("How to register interest", [
        "If you would like to take part, or help shape how the community works, email contact@myiqchecker.com with a short note about who you are and what you would want from it. The site says contact@ replies within one business day.",
        "Until a community exists, the help centre, the learning material on this site and email support are the places to go.",
      ]),
    ],
    faqs: [
      {
        q: "Is there a forum I can join now?",
        a: "No. The community is planned and not live.",
      },
      {
        q: "Will I need a separate account?",
        a: "The intention is to reuse your MyIQChecker account, but nothing is final until launch.",
      },
      {
        q: "Can I get account help in the community?",
        a: "Account and billing questions would still go to support@ and billing@, because they need access to your records.",
      },
    ],
    related: ["/ecosystem/feedback", "/ecosystem/academy", "/ecosystem/support", "/contact"],
    cta: "learn",
    sourceNote: "Planned area; no live community exists on myiqchecker.com",
  },
  // ---------------------------------------------------------------- ACADEMY
  {
    path: "/ecosystem/academy",
    navLabel: "Academy",
    title: "MyIQChecker Academy (planned)",
    metaTitle: "Academy: Planned Learning Hub for Assessment and Skills",
    metaDescription:
      "The planned MyIQChecker Academy would offer structured learning on cognitive skills, reading reports and running fair assessments. Register interest by email.",
    eyebrow: "Ecosystem · academy.myiqchecker.com",
    intro:
      "academy.myiqchecker.com is the planned learning hub for people who want to understand cognitive assessment in more depth. It is not live yet. Today, the guides and learning articles on this site cover much of the same ground.",
    layout: "feature",
    keyPoints: [
      "Planned, not live",
      "Structured learning for individuals and organizations",
      "Would build on existing guides and science pages",
      "No certifications are offered today",
      "Register interest at contact@myiqchecker.com",
    ],
    sections: [
      s("What the academy is meant to be", [
        PLANNED_NOTE,
        "The academy would turn scattered articles into structured learning paths: short courses on what each sub-skill measures, how to read a report, and how to think about scores as one signal among many.",
      ]),
      s(
        "Learning paths it could offer",
        [
          "For individuals, paths would focus on understanding results and building cognitive habits sensibly. For organizations, they would focus on running fair, consistent assessments and communicating results responsibly to candidates.",
          "Any course would be grounded in the same explanations already published on the science and learning pages, and would avoid promising score gains.",
        ],
        ["Understanding your report", "Picture-based reasoning explained", "Fair candidate assessment", "Using results in development conversations"],
      ),
      s("What exists today", [
        "You do not have to wait for the academy to learn. The site already publishes material on how the test works, the science behind it, the sub-skills it reports on and how organizations use it.",
        "The sample report also shows what a full report looks like, which is a useful starting point for anyone new to the product.",
      ]),
      s("Certifications and claims", [
        "MyIQChecker does not offer certifications, accredited courses or continuing education credits today. If the academy ever offers completion records, their scope will be stated clearly at that time.",
        "Nothing in a future course would change how the test is scored. Learning about a test format is different from changing what it measures, and the academy would be honest about that.",
      ]),
      s("How to register interest", [
        "Email contact@myiqchecker.com if you would like to hear when the academy opens or have a topic you want covered. Organizations interested in training for their teams can write to sales@myiqchecker.com.",
        "Feedback on the existing guides is also welcome, since those will form the basis of any academy content.",
      ]),
    ],
    faqs: [
      {
        q: "Can I take a course now?",
        a: "No. The academy is planned. The guides and science pages on this site are available today.",
      },
      {
        q: "Will courses cost money?",
        a: "No pricing has been set. Any costs would be published before launch.",
      },
      {
        q: "Will the academy help me raise my score?",
        a: "It would explain what the test measures and how to approach it calmly. It would not promise score gains.",
      },
    ],
    related: ["/ecosystem/community", "/ecosystem/onboarding", "/science", "/sample-report"],
    cta: "learn",
    sourceNote: "Planned area; existing learning content on this site",
  },
  // ---------------------------------------------------------------- BILLING
  {
    path: "/ecosystem/billing",
    navLabel: "Billing",
    title: "Billing and payments",
    metaTitle: "Billing Area: Credits, Checkout, Receipts and Refunds",
    metaDescription:
      "How billing works at MyIQChecker today: pay-per-test credits, local currency at checkout, organization credit pools, refunds and the billing@ contact.",
    eyebrow: "Ecosystem · billing.myiqchecker.com",
    intro:
      "Larger platforms often run invoices and payment settings on a subdomain such as billing.myiqchecker.com. At MyIQChecker billing is part of the live app checkout, and questions go to billing@myiqchecker.com. This page explains how payments, credits and refunds fit together.",
    layout: "feature",
    keyPoints: [
      "Pay per test with credits; no subscription",
      "$3.99 single test or $9.99 3-pack for individuals",
      "Local-currency price shown at checkout",
      "Organization pool credits never expire",
      "Refunds processed within 7 business days via billing@",
    ],
    sections: [
      s("What the billing area covers", [
        "Billing is where money turns into credits. One credit covers one test attempt. Individuals buy credits at checkout in the app; organizations buy credits in bulk into a pool that their Owner controls.",
        "There is no separate billing subdomain today. Purchases happen in the main app after you sign in, and anything that needs a human goes to billing@myiqchecker.com.",
      ]),
      s(
        "Prices for individuals",
        [
          "Listed prices are $3.99 for a single test and $9.99 for a 3-pack, one test of which can go to a friend. Your local-currency price is shown at checkout before you pay, and the live pricing page is authoritative.",
          "There are no recurring charges and nothing to cancel. Most people test occasionally, so paying per attempt keeps costs tied to actual use.",
        ],
        ["Single test: $3.99", "3-pack: $9.99", "Local currency at checkout", "No subscription"],
      ),
      s("Organizations and credit pools", [
        "Organizations hold credits in pools that never expire and can be split across roles, teams or campaigns. Billing belongs to the Owner role; Staff can use credits but cannot buy them.",
        "Organizations testing more than 500 candidates can discuss custom pricing with sales@myiqchecker.com. Credits can also be transferred to another organization, addressed to that organization's Owner email.",
      ]),
      s("Refunds and restored credits", [
        "If a test fails or a platform issue interrupts it, the credit is restored automatically. Unused individual credits can be refunded within 30 days, minus a non-recoverable payment processor fee of about 3%; consumed credits are not refundable.",
        "Organizations follow their own refund terms in the refund policy. The site says refunds are processed within 7 business days once approved.",
      ]),
      s(
        "Contacting billing",
        [
          "Email billing@myiqchecker.com with your account email, the purchase date, the amount and currency, and how many credits are unused. Never send full card numbers.",
          "Billing works within the same business hours as the rest of the team, Monday to Friday, 9:00 to 18:00 IST.",
        ],
        ["Account email", "Purchase date and amount", "Currency", "Number of unused credits"],
      ),
    ],
    faqs: [
      {
        q: "Is there a subscription?",
        a: "No. You pay per test with credits, and there is nothing to cancel.",
      },
      {
        q: "Why is my price different from $3.99?",
        a: "Your local-currency price is shown at checkout. The live pricing page is authoritative.",
      },
      {
        q: "Can I get invoices from a billing portal?",
        a: "A dedicated billing portal is not live. Email billing@myiqchecker.com for help with receipts and payment records.",
      },
    ],
    related: ["/credits/how-credits-work", "/pricing", "/help/billing-questions", "/help/refunds", "/ecosystem/procurement"],
    cta: "individual",
    sourceNote: "Live /pricing, /refund, /for-individuals and /for-organizations; subdomain naming is descriptive",
  },
  // ---------------------------------------------------------------- ONBOARDING
  {
    path: "/ecosystem/onboarding",
    navLabel: "Onboarding",
    title: "Getting started with MyIQChecker",
    metaTitle: "Onboarding: First Steps for Individuals and Organizations",
    metaDescription:
      "A step-by-step start for new users: create an account, take the free 20-question trial, buy credits, or set up an organization and invite candidates.",
    eyebrow: "Ecosystem · onboarding.myiqchecker.com",
    intro:
      "A dedicated onboarding subdomain such as onboarding.myiqchecker.com is how larger platforms guide new users. MyIQChecker's onboarding happens in the live app today, starting at https://myiqchecker.com/start. These steps walk you through the first session for individuals and organizations.",
    layout: "steps",
    keyPoints: [
      "Start at /start or /signup in the live app",
      "Free 20-question trial before you pay",
      "One credit per full test attempt",
      "Organizations invite candidates by magic link",
    ],
    steps: [
      { title: "Create your account", text: "Sign up with your name, email, phone and a password. Your country is detected to set the currency." },
      { title: "Take the free trial", text: "Try the 20-question picture-based trial to see how the questions work." },
      { title: "Choose a credit option", text: "Buy a single test or a 3-pack. The local-currency price is shown at checkout." },
      { title: "Take the full test", text: "Find a quiet place, stay on the test tab and work through the randomized questions." },
      { title: "Read your report", text: "Open your report from your account and look at the sub-skill breakdown, not just the headline score." },
    ],
    sections: [
      s("Preparing for your first test", [
        "Pick a time when you will not be interrupted. The test tracks tab-switching and idle time, so staying on the test page gives the cleanest result. Use a device and browser you are comfortable with.",
        "Questions are picture-based and language-independent, which means you do not need strong reading skills in any particular language. The free trial is the best way to get used to the format.",
      ]),
      s(
        "Onboarding an organization",
        [
          "Organizations start by creating an organization account. The Owner buys credits into a pool, adds Staff members and sets up cohorts for roles, teams or intakes.",
          "Candidates are then invited by magic-link email, one at a time or by CSV upload. A credit is reserved per invitation and returns to the pool if the candidate does not test within 8 days.",
        ],
        ["Create the organization", "Buy credits into the pool", "Add Staff members", "Create cohorts", "Invite candidates"],
      ),
      s("If something goes wrong", [
        "If a test fails or a platform issue interrupts it, the credit is restored automatically. The help centre explains what to do after an interrupted test and why attempts are limited per device.",
        "For anything else, email support@myiqchecker.com with your account email and a short description. Support works Monday to Friday, 9:00 to 18:00 IST.",
      ]),
      s("After your first report", [
        "Reports are informational. Read the sub-skill breakdown alongside the overall score, and remember that a single test is one data point. If you retake, each attempt draws fresh randomized questions.",
        "You can share your report, send a test to a friend from a 3-pack, or join refer & earn to earn bonus credits when a referred friend takes their first paid test.",
      ]),
      s("Larger rollouts", [
        "Organizations planning more than 500 candidates, or needing single sign-on (SSO) or white-label reports, should talk to sales@myiqchecker.com before inviting at scale.",
        "A guided onboarding programme on its own subdomain is not live. The steps above, the help centre and email support cover onboarding today.",
      ]),
    ],
    faqs: [
      {
        q: "Is the trial really free?",
        a: "Yes. The 20-question trial is free; full tests and reports use credits.",
      },
      {
        q: "Do candidates need to go through onboarding?",
        a: "No. Invited candidates just follow the magic link in their email.",
      },
      {
        q: "Can I retake if my first attempt went badly?",
        a: "Yes, with another credit. Each retake draws fresh randomized questions.",
      },
    ],
    related: ["/help/creating-an-account", "/help/is-the-trial-free", "/ecosystem/account", "/ecosystem/portal", "/pricing"],
    cta: "individual",
    sourceNote: "Live /start, /signup, /how-it-works and /for-organizations; subdomain naming is descriptive",
  },
  // ---------------------------------------------------------------- FEEDBACK
  {
    path: "/ecosystem/feedback",
    navLabel: "Feedback",
    title: "Product feedback",
    metaTitle: "Feedback: How to Suggest Improvements to MyIQChecker",
    metaDescription:
      "How to send product feedback today by email, what helps the team act on it, and the planned feedback board that would let users vote on ideas.",
    eyebrow: "Ecosystem · feedback.myiqchecker.com",
    intro:
      "Many products run a public idea board on a subdomain like feedback.myiqchecker.com. MyIQChecker does not have a public board yet; feedback is collected by email today. This page explains how to send useful feedback and what a future board would add.",
    layout: "feature",
    keyPoints: [
      "Feedback is collected by email today",
      "General ideas: contact@myiqchecker.com",
      "Bugs and test problems: support@myiqchecker.com",
      "A public voting board is planned, not live",
      "Security issues go privately to security@",
    ],
    sections: [
      s("Where to send feedback today", [
        "Suggestions about the test, reports, pricing or the website can go to contact@myiqchecker.com, which the site says replies within one business day. If your feedback is about something that broke during a test or in your account, send it to support@myiqchecker.com so it can be investigated.",
        "Organizations with feedback about the portal, roles or invitations can write to support@ for current problems and sales@ for larger needs such as SSO or white-label.",
      ]),
      s(
        "What makes feedback useful",
        [
          "Describe the problem you were trying to solve, not only the feature you want. That helps the team find the best fix, which may be different from the first idea.",
          "Concrete examples help: what you were doing, what you expected and what happened. Screenshots are welcome, but never include passwords, card numbers or other people's personal data.",
        ],
        ["The goal you had", "What got in the way", "How often it happens", "Who else it affects"],
      ),
      s("The planned feedback board", [
        PLANNED_NOTE,
        "A board would let signed-in users post ideas, vote on others' suggestions and see what has been considered. It would sit alongside the planned community and use your existing account.",
      ]),
      s("What happens to feedback", [
        "Feedback is read by the team and weighed against other priorities, including accuracy, fairness, privacy and accessibility. Not every suggestion can be built, and the team cannot promise timelines in reply to individual messages.",
        "Feedback about how assessment is used, for example fairness to candidates, is especially valuable, because it shapes guidance for organizations as well as the product itself.",
      ]),
      s("Feedback that should go elsewhere", [
        "Security vulnerabilities should be reported privately to security@myiqchecker.com, not posted on any board. Data requests go to privacy@myiqchecker.com, and payment disputes to billing@myiqchecker.com.",
        "Keeping these separate protects you and other users, and gets your issue to the people who can act on it.",
      ]),
    ],
    faqs: [
      {
        q: "Will I get a reply to my suggestion?",
        a: "contact@ aims to reply within one business day. A reply does not guarantee the idea will be built.",
      },
      {
        q: "Can I vote on ideas now?",
        a: "No. A public board is planned but not live.",
      },
      {
        q: "I found a bug. Is that feedback?",
        a: "Send bugs to support@myiqchecker.com so they can be investigated, and security bugs to security@myiqchecker.com.",
      },
    ],
    related: ["/ecosystem/community", "/ecosystem/support", "/help/reporting-a-security-issue", "/contact"],
    cta: "learn",
    sourceNote: "Live /contact; feedback board is planned",
  },
  // ---------------------------------------------------------------- PARTNERS
  {
    path: "/ecosystem/partners",
    navLabel: "Partners",
    title: "Partner hub (planned)",
    metaTitle: "Partner Hub: Planned Portal for MyIQChecker Partners",
    metaDescription:
      "The planned partner hub would give partners resources, referral tracking and co-marketing materials. It is not live; contact sales@myiqchecker.com to discuss.",
    eyebrow: "Ecosystem · partners.myiqchecker.com",
    intro:
      "partners.myiqchecker.com is the planned portal for organizations that work alongside MyIQChecker, such as consultancies, training providers and platforms. It is not live yet. Partnership conversations happen by email with the sales team today.",
    layout: "feature",
    keyPoints: [
      "Planned, not live",
      "For consultancies, educators and platforms",
      "Partnership enquiries: sales@myiqchecker.com",
      "No partner names or commission rates are published",
      "Would use existing organization accounts and credit pools",
    ],
    sections: [
      s("What a partner hub would be for", [
        PLANNED_NOTE,
        "A partner hub would give partners one place to find product materials, track the organizations they introduce, and coordinate with the MyIQChecker team. It would sit next to the organization portal rather than replace it.",
      ]),
      s(
        "Who partners might be",
        [
          "The kinds of organizations that might partner include HR and recruiting consultancies, schools and training providers, coaching practices and software platforms that want to offer assessment to their own users.",
          "No partner programme terms, partner names or commission rates are published, and this page does not imply any existing partnerships.",
        ],
        ["HR and recruiting consultancies", "Education and training providers", "Coaching practices", "Software platforms"],
      ),
      s("How partners work with the product today", [
        "A partner that assesses candidates on behalf of clients can use an ordinary organization account today: buy credits into a pool, split it by client or campaign, and invite candidates by magic link.",
        "External cohort viewers let a client see scores and reports for a cohort without becoming members, and credits can be transferred to another organization when a client wants its own account.",
      ]),
      s("Larger and white-label arrangements", [
        "Partners expecting more than 500 candidates can discuss custom pricing, single sign-on (SSO) and white-label options with sales@myiqchecker.com. These arrangements are agreed case by case.",
        "Integrations with other software are covered on the API and integrations pages; what is available depends on what has been agreed with the team.",
      ]),
      s("How to register interest", [
        "Email sales@myiqchecker.com with your organization's name, what you do, who your clients are and how you would use assessment. The team will tell you what is possible today.",
        "If you mainly want to recommend MyIQChecker to individuals rather than run assessments, the affiliates and refer & earn options may fit better.",
      ]),
    ],
    faqs: [
      {
        q: "Is there a partner programme I can join today?",
        a: "There is no published self-service programme. Contact sales@myiqchecker.com to discuss a partnership.",
      },
      {
        q: "Can I run assessments for my clients?",
        a: "Yes, using an organization account and credit pool. Larger or white-label arrangements go through sales.",
      },
      {
        q: "How is a partner different from a reseller?",
        a: "Partners work alongside MyIQChecker in their services. Resellers would buy and resell credits; that programme is also planned.",
      },
    ],
    related: ["/partners", "/ecosystem/resellers", "/ecosystem/affiliates", "/organizations", "/contact"],
    cta: "organization",
    sourceNote: "Planned area; organization features from live /for-organizations",
  },
  // ---------------------------------------------------------------- VENDORS
  {
    path: "/ecosystem/vendors",
    navLabel: "Vendors",
    title: "Vendor portal (planned)",
    metaTitle: "Vendor Portal: Planned Area for MyIQChecker Suppliers",
    metaDescription:
      "The planned vendor portal would handle onboarding, documents and payments for suppliers to MyIQChecker. It is not live; vendors can contact contact@ or legal@.",
    eyebrow: "Ecosystem · vendors.myiqchecker.com",
    intro:
      "vendors.myiqchecker.com is the planned area for companies and freelancers who supply services to MyIQChecker, rather than customers who buy tests. It is not live yet. Vendor contact happens by email today.",
    layout: "feature",
    keyPoints: [
      "Planned, not live",
      "For suppliers to MyIQChecker, not customers",
      "General vendor enquiries: contact@myiqchecker.com",
      "Contracts and terms: legal@myiqchecker.com",
      "Security and data handling would be part of vendor review",
    ],
    sections: [
      s("What the vendor portal would be for", [
        PLANNED_NOTE,
        "A vendor portal would give suppliers one place to submit company details, share documents such as security questionnaires, and track the status of their engagements and payments.",
      ]),
      s(
        "Who counts as a vendor",
        [
          "Vendors are organizations or individuals that provide services to MyIQChecker, for example design, translation of reports, content, infrastructure or research support.",
          "This is different from the procurement area, which is about customers buying MyIQChecker through their own purchasing process.",
        ],
        ["Service providers", "Freelancers and contractors", "Technology suppliers", "Research collaborators"],
      ),
      s("Data protection expectations", [
        "MyIQChecker handles assessment results, which are personal. Any vendor that touches personal data would be expected to meet appropriate privacy and security requirements before work begins.",
        "Questions about data handling go to privacy@myiqchecker.com, and security matters to security@myiqchecker.com.",
      ]),
      s("How vendors make contact today", [
        "Introduce your services to contact@myiqchecker.com, which the site says replies within one business day. Contract and legal questions go to legal@myiqchecker.com, and invoice queries for existing engagements to billing@myiqchecker.com.",
        "Unsolicited pitches are read, but there is no guarantee of a response beyond acknowledgement when there is no current need.",
      ]),
      s("How the portal would connect to the ecosystem", [
        "A vendor account would be separate from customer accounts, so suppliers would not see customer data or the organization portal. Access would be limited to what each engagement needs.",
        "Until the portal exists, email keeps vendor communication simple and traceable.",
      ]),
    ],
    faqs: [
      {
        q: "Can I register as a vendor online?",
        a: "Not yet. The vendor portal is planned. Email contact@myiqchecker.com to introduce your services.",
      },
      {
        q: "Who do I send an invoice query to?",
        a: "billing@myiqchecker.com, with your engagement details.",
      },
      {
        q: "Is a vendor the same as a reseller?",
        a: "No. Vendors supply MyIQChecker; resellers would sell MyIQChecker to others.",
      },
    ],
    related: ["/vendors", "/ecosystem/procurement", "/ecosystem/partners", "/contact"],
    cta: "learn",
    sourceNote: "Planned area; contact addresses from live /contact",
  },
  // ---------------------------------------------------------------- AFFILIATES
  {
    path: "/ecosystem/affiliates",
    navLabel: "Affiliates",
    title: "Affiliate dashboard (planned)",
    metaTitle: "Affiliates Area: Planned Dashboard and Refer & Earn Today",
    metaDescription:
      "The planned affiliate dashboard would track referrals from creators and sites. Today, individuals can use refer & earn for bonus credits. Here is how both work.",
    eyebrow: "Ecosystem · affiliates.myiqchecker.com",
    intro:
      "affiliates.myiqchecker.com is the planned dashboard for creators, publishers and websites that recommend MyIQChecker. It is not live yet. Individuals can already use refer & earn inside the app to earn bonus credits.",
    layout: "feature",
    keyPoints: [
      "Affiliate dashboard is planned, not live",
      "Refer & earn is available to individuals today",
      "Refer & earn pays bonus credits, not cash",
      "No affiliate commission rates are published",
      "Register interest at contact@myiqchecker.com",
    ],
    sections: [
      s("Refer & earn, available today", [
        "Individuals can invite a friend to buy their own test and earn bonus credits once that friend takes their first paid test. This is separate from sending a credit from a 3-pack, which gives a friend a test directly.",
        "Refer & earn works inside your normal account. There is no separate dashboard or sign-up to use it.",
      ]),
      s("The planned affiliate dashboard", [
        PLANNED_NOTE,
        "An affiliate dashboard would serve people who recommend MyIQChecker at a larger scale, such as bloggers, educators or creators. It would track referrals, show results and hold the materials affiliates need to describe the product accurately.",
      ]),
      s(
        "Describing MyIQChecker accurately",
        [
          "Anyone recommending the product would be expected to describe it honestly: a picture-based, language-independent assessment with a free 20-question trial and paid full tests and reports.",
          "Affiliates should not promise particular scores, present results as clinical diagnoses or quote prices other than those on the live pricing page.",
        ],
        ["Picture-based and language-independent", "Free 20-question trial", "Pay per test, no subscription", "Reports are informational"],
      ),
      s("Terms and payouts", [
        "No affiliate commission rates, payout schedules or cookie windows are published, and this page does not promise any. If a programme launches, its terms will be published before anyone joins.",
        "Refer & earn bonus credits are the only referral reward described on the live site today.",
      ]),
      s("How to register interest", [
        "Email contact@myiqchecker.com with a link to your site or channel, your audience and how you would like to feature MyIQChecker. Organizations that want to offer assessment to clients should look at the partner hub instead.",
        "If you mostly want to share with friends, refer & earn already covers that.",
      ]),
    ],
    faqs: [
      {
        q: "Can I earn money by referring people?",
        a: "Not today. Refer & earn gives bonus credits. A paid affiliate programme is planned but has no published terms.",
      },
      {
        q: "When do I get refer & earn credits?",
        a: "Once your referred friend takes their first paid test.",
      },
      {
        q: "Is refer & earn the same as giving a friend a test?",
        a: "No. Sending a credit from a 3-pack gives a friend a test; refer & earn rewards you when a friend buys their own.",
      },
    ],
    related: ["/affiliates", "/credits", "/ecosystem/partners", "/ecosystem/resellers"],
    cta: "individual",
    sourceNote: "Refer & earn from live /for-individuals; affiliate dashboard is planned",
  },
  // ---------------------------------------------------------------- RESELLERS
  {
    path: "/ecosystem/resellers",
    navLabel: "Resellers",
    title: "Reseller programme (planned)",
    metaTitle: "Resellers: Planned Programme for Selling MyIQChecker Credits",
    metaDescription:
      "The planned reseller area would support organizations that buy and resell MyIQChecker assessments. It is not live; discuss options with sales@myiqchecker.com.",
    eyebrow: "Ecosystem · resellers.myiqchecker.com",
    intro:
      "resellers.myiqchecker.com is the planned home for organizations that would buy MyIQChecker assessments and resell them to their own customers. It is not live yet. Larger and white-label arrangements are discussed with the sales team today.",
    layout: "feature",
    keyPoints: [
      "Planned, not live",
      "For organizations reselling assessments to their clients",
      "No reseller discounts or margins are published",
      "500+ candidates, SSO and white-label via sales@",
      "Credit transfers between organizations exist today",
    ],
    sections: [
      s("What a reseller programme would cover", [
        PLANNED_NOTE,
        "A reseller area would support organizations that package MyIQChecker assessments into their own offering, with tools to manage client accounts, allocate credits and track usage across clients.",
      ]),
      s(
        "What resellers can do with today's features",
        [
          "An organization account can buy credits into a pool that never expires and split it across clients or campaigns. Credits can also be transferred to another organization, addressed to that organization's Owner email.",
          "External cohort viewers let a client see scores and reports for a cohort without seeing personal data or downloading the PDF.",
        ],
        ["Non-expiring credit pools", "Split credits by client", "Transfer credits to another organization", "External cohort viewers"],
      ),
      s("White-label and volume", [
        "Organizations testing more than 500 candidates can discuss custom pricing, SSO and white-label options with sales@myiqchecker.com. These are the closest thing to reseller terms that exist today.",
        "No reseller discounts, margins or exclusivity are published, and none are implied here.",
      ]),
      s("Responsibilities toward candidates", [
        "A reseller would remain responsible for how its clients use results. Reports are informational and decisions about people should not be automated by a score.",
        "Candidates should know who is assessing them and why, and data requests should be routed to privacy@myiqchecker.com where they concern MyIQChecker's records.",
      ]),
      s("How to register interest", [
        "Email sales@myiqchecker.com with your organization, the clients you serve, expected volumes and whether you need white-label reports. The team will explain what can be arranged today.",
        "If you would rather refer clients than resell, the partner hub and affiliates pages describe those routes.",
      ]),
    ],
    faqs: [
      {
        q: "Can I buy credits and resell them now?",
        a: "There is no published reseller programme. Talk to sales@myiqchecker.com about your use case before reselling.",
      },
      {
        q: "Can my clients have their own accounts?",
        a: "Yes. Each client can have an organization account, and credits can be transferred to it.",
      },
      {
        q: "Is white-label available?",
        a: "White-label is offered through sales for organizations testing more than 500 candidates.",
      },
    ],
    related: ["/ecosystem/partners", "/ecosystem/marketplace", "/help/sending-credits-to-another-organization", "/organizations", "/pricing"],
    cta: "organization",
    sourceNote: "Planned area; organization features from live /for-organizations",
  },
  // ---------------------------------------------------------------- MARKETPLACE
  {
    path: "/ecosystem/marketplace",
    navLabel: "Marketplace",
    title: "Marketplace (planned)",
    metaTitle: "Marketplace: Planned Directory of Integrations and Services",
    metaDescription:
      "The planned MyIQChecker marketplace would list integrations and partner services around assessment. It is not live; register interest by email today.",
    eyebrow: "Ecosystem · marketplace.myiqchecker.com",
    intro:
      "marketplace.myiqchecker.com is the planned directory of integrations, add-ons and partner services that work with MyIQChecker. It is not live yet, and no listings exist. This page describes what it would hold and how to register interest.",
    layout: "feature",
    keyPoints: [
      "Planned, not live; no listings exist",
      "Would list integrations and partner services",
      "Listings would be reviewed for accuracy and privacy",
      "Integration questions today: sales@myiqchecker.com",
      "General interest: contact@myiqchecker.com",
    ],
    sections: [
      s("What the marketplace would be", [
        PLANNED_NOTE,
        "A marketplace would help organizations find tools and services that connect to MyIQChecker, such as recruiting systems, learning platforms or consultants who help interpret results.",
      ]),
      s(
        "Kinds of listings it could hold",
        [
          "Listings would fall into a few groups: software integrations, professional services and educational resources. Each listing would explain what it does and what data, if any, it exchanges with MyIQChecker.",
          "No listings, integrations or partners are announced, and this page should not be read as implying any.",
        ],
        ["Software integrations", "Professional services", "Educational resources"],
      ),
      s("Review standards", [
        "Because assessment results are personal, any listing that handles candidate data would need to meet privacy and security expectations. Listings would also need to describe MyIQChecker accurately and not make claims about scores the product does not support.",
        "Customers would remain responsible for choosing tools that suit their own legal and policy requirements.",
      ]),
      s("What exists today", [
        "Organizations can already invite candidates by magic link or CSV, manage cohorts and credit pools, and read reports in the organization portal. The API and integrations pages on this site describe what can be discussed for connecting other systems.",
        "Larger deployments needing SSO or white-label go through sales@myiqchecker.com.",
      ]),
      s("How to register interest", [
        "Builders and service providers who would like to be listed can email contact@myiqchecker.com. Organizations looking for a specific integration can write to sales@myiqchecker.com describing the system and workflow.",
        "That interest helps decide what the marketplace should include first.",
      ]),
    ],
    faqs: [
      {
        q: "Can I install integrations from a marketplace now?",
        a: "No. The marketplace is planned and has no listings.",
      },
      {
        q: "Who do I ask about connecting our recruiting system?",
        a: "Email sales@myiqchecker.com with the system and workflow you have in mind.",
      },
      {
        q: "Will listings cost money?",
        a: "No terms have been set. Any fees would be published before launch.",
      },
    ],
    related: ["/ecosystem/partners", "/ecosystem/resellers", "/ecosystem/vendors", "/organizations"],
    cta: "organization",
    sourceNote: "Planned area; no marketplace exists on myiqchecker.com",
  },
  // ---------------------------------------------------------------- PROCUREMENT
  {
    path: "/ecosystem/procurement",
    navLabel: "Procurement",
    title: "Procurement centre (planned)",
    metaTitle: "Procurement: Buying MyIQChecker Through Your Organization",
    metaDescription:
      "How organizations can buy MyIQChecker through procurement today via sales@ and billing@, and the planned procurement centre for documents and quotes.",
    eyebrow: "Ecosystem · procurement.myiqchecker.com",
    intro:
      "procurement.myiqchecker.com is the planned self-service area for purchasing teams that need documents, quotes and supplier details before buying. It is not live yet. Organizations can work through procurement by email today.",
    layout: "feature",
    keyPoints: [
      "Planned, not live",
      "Quotes and volume: sales@myiqchecker.com",
      "Payments and receipts: billing@myiqchecker.com",
      "Policies are public at /privacy, /terms and /refund",
      "Pool credits never expire",
    ],
    sections: [
      s("What the procurement centre would be for", [
        PLANNED_NOTE,
        "A procurement centre would let purchasing teams download standard documents, request quotes and track the status of a purchase without a long email chain. It would serve buyers; suppliers to MyIQChecker belong in the vendor portal.",
      ]),
      s(
        "Buying through procurement today",
        [
          "Smaller organizations can buy credits directly in the organization account. The Owner role controls billing, and pool credits never expire, so a single purchase can cover several campaigns.",
          "Organizations testing more than 500 candidates, or needing custom pricing, SSO or white-label, should start with sales@myiqchecker.com, who can discuss terms before purchase.",
        ],
        ["Small teams: buy credits in the app", "Large volumes: sales@", "Payments and receipts: billing@"],
      ),
      s("Documents your team may need", [
        "The privacy policy, terms of service and refund policy are published on this site and can be reviewed before purchase. Security questions can go to security@myiqchecker.com and data protection questions to privacy@myiqchecker.com.",
        "If your procurement process requires specific forms or questionnaires, send them to sales@myiqchecker.com. The live site does not list certifications, so ask directly rather than assume.",
      ]),
      s("Payments and refunds", [
        "Individual prices are listed at $3.99 for a single test and $9.99 for a 3-pack; organization pricing depends on volume and is shown at checkout or agreed with sales. The live pricing page is authoritative.",
        "Refunds follow the refund policy and are processed within 7 business days once approved. Unused invitations return their reserved credit to the pool after 8 days.",
      ]),
      s("How to register interest", [
        "If a self-service procurement centre would help your organization, email sales@myiqchecker.com describing what your purchasing team needs. That feedback shapes what the centre would include.",
        "In the meantime, the sales team is the single point of contact for quotes and paperwork.",
      ]),
    ],
    faqs: [
      {
        q: "Can I get a formal quote?",
        a: "Email sales@myiqchecker.com with your expected volume and requirements.",
      },
      {
        q: "Do credits expire while procurement approves the next budget?",
        a: "No. Organization pool credits never expire.",
      },
      {
        q: "Where are the terms and policies?",
        a: "They are published at /terms, /privacy and /refund on this site.",
      },
      {
        q: "Who handles payment questions after purchase?",
        a: "billing@myiqchecker.com.",
      },
    ],
    related: ["/ecosystem/billing", "/ecosystem/vendors", "/pricing", "/organizations", "/contact"],
    cta: "organization",
    sourceNote: "Planned area; pricing and policies from live /pricing, /terms, /privacy, /refund",
  },
];
