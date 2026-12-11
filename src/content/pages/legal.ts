import type { ContentPage } from "../types";

const PRIVACY_PREVAILS =
  "This page is a plain-language summary. The full Privacy Policy at /privacy is the binding document and prevails over anything written here.";
const TERMS_PREVAILS =
  "This page is a plain-language summary. The full Terms at /terms are the binding document and prevail over anything written here.";
const REFUND_PREVAILS =
  "This page is a plain-language summary. The full Refund Policy at /refund and the Terms at /terms prevail over anything written here.";

export const pages: ContentPage[] = [
  {
    slug: "data-retention",
    title: "Data retention: a summary",
    metaTitle: "Data Retention Summary: How Long Data Is Kept",
    metaDescription:
      "Plain-language summary of data retention: results kept 5 years, logs 30 days and payment records 7 years. The full Privacy Policy always prevails.",
    eyebrow: "Legal summary · Privacy",
    intro:
      "Different kinds of data are kept for different periods. This summary explains them in plain language. " + PRIVACY_PREVAILS,
    layout: "policy",
    keyPoints: ["Test results: 5 years", "Logs: 30 days", "Payment records: 7 years", "Full policy at /privacy prevails"],
    sections: [
      {
        heading: "The retention periods",
        paragraphs: ["According to the Privacy Policy, data is kept for these periods:"],
        bullets: [
          "Test results: 5 years",
          "System logs: 30 days",
          "Payment records: 7 years",
        ],
      },
      {
        heading: "Why periods differ",
        paragraphs: [
          "Results are kept so your report keeps its lifetime access and you can compare attempts over time. Logs are short-lived operational records. Payment records are kept longer, which is typical where financial record-keeping rules apply.",
          "The live site does not explain what happens to a report after the 5-year result retention period ends, or how that interacts with lifetime report access. If this matters to you, download your PDF and ask privacy@myiqchecker.com.",
        ],
      },
      {
        heading: "Organization candidates",
        paragraphs: [
          "If you tested through an organization, your score and report are shared with that organization. The live site does not describe how long the organization itself keeps copies it has received. Ask the organization directly, or privacy@myiqchecker.com for the service's side.",
        ],
      },
      {
        heading: "Deletion and changes",
        paragraphs: [
          "The site does not describe a self-service delete button. Requests about your data go to privacy@myiqchecker.com, which says it replies within 30 days. Material changes to the Privacy Policy come with 14 days' notice.",
          "Retention periods apply whether you tested as an individual or as an organization candidate.",
        ],
      },
      {
        "heading": "Practical steps",
        "paragraphs": [
          "Because unlocked reports can be downloaded at any time, the simplest way to keep your own long-term record is to download each PDF after an attempt and store it securely. If you are comparing attempts over several years, note the dates of each one.",
          "If you have a question about a specific record, include your account email and the date of the attempt when you write to privacy@myiqchecker.com."
        ]
      },
    ],
    faqs: [
      {
        "q": "Is my report deleted after 5 years?",
        "a": "The Privacy Policy says results are kept for 5 years. The live site does not explain how this interacts with lifetime report access. Download your PDF to keep your own copy, and ask privacy@myiqchecker.com if you need a definite answer."
      },
      {
        "q": "Why are payment records kept longer than results?",
        "a": "Payment records are kept for 7 years. The site does not explain the reason; longer periods for financial records are common where accounting or tax rules apply. Ask privacy@myiqchecker.com for the legal basis."
      },
      {
        "q": "What is in the 30-day logs?",
        "a": "The site does not list the contents of logs. Logs are kept for 30 days. Tab switching and idle time are tracked during tests, but the site does not say whether that data sits in logs or results."
      },
      {
        "q": "Can I ask for early deletion?",
        "a": "There is no published self-service deletion. Email privacy@myiqchecker.com from your account email, saying which data you want deleted. Payment records may be subject to their own retention period."
      },
      {
        "q": "Does an organization keep my results for 5 years too?",
        "a": "The 5-year period describes the service's retention. The organization that invited you receives your score and report, and how long it keeps its own copy is a matter for that organization. Ask it directly."
      },
    ],
    related: ["/privacy-policy", "/legal/your-data-rights", "/help/how-my-data-is-used"],
    cta: "learn",
    sourceNote: "Summary of live /privacy",
  },
  {
    slug: "your-data-rights",
    title: "Your data rights: a summary",
    metaTitle: "Your Data Rights in Plain Language",
    metaDescription:
      "A plain-language summary of how to ask about, access or correct your personal data, and who to contact. The full Privacy Policy at /privacy prevails.",
    eyebrow: "Legal summary · Privacy",
    intro: "You can ask what personal data is held about you and raise concerns about it. " + PRIVACY_PREVAILS,
    layout: "policy",
    keyPoints: [
      "Email privacy@myiqchecker.com",
      "Replies within 30 days",
      "Data is not sold",
      "14 days' notice of material changes",
    ],
    sections: [
      {
        heading: "How to make a request",
        paragraphs: [
          "Email privacy@myiqchecker.com from the address on your account. Say what you are asking for, for example a copy of your data, a correction or deletion. The site says privacy@ replies within 30 days.",
          "This summary does not list the specific legal rights that apply to you; that depends on where you live and on the full Privacy Policy. The site describes itself as GDPR-ready, but we do not restate rights the live site does not spell out.",
        ],
      },
      {
        heading: "Commitments the site makes",
        paragraphs: ["The Privacy Policy states that:"],
        bullets: [
          "Personal data is not sold",
          "Individual answers are not used to train third-party AI models",
          "Organization candidates' score and report are shared with the inviting organization",
          "Material policy changes get 14 days' notice",
        ],
      },
      {
        heading: "If an organization invited you",
        paragraphs: [
          "The organization receives your score and report. For requests about how that organization uses your results, contact it directly as well as privacy@myiqchecker.com.",
          "Keep a copy of your request and the reply you receive. If your question relates to a specific charge, include it in a separate email to billing@myiqchecker.com, since payment records follow their own 7-year retention period and are handled by the billing team.",
        ],
      },
      {
        "heading": "Writing a clear request",
        "paragraphs": [
          "A specific request is easier to handle and to verify."
        ],
        "bullets": [
          "Send it from the email on your account",
          "Say exactly what you want: a copy, a correction or deletion",
          "Name the data concerned, for example a particular attempt",
          "Say whether you tested through an organization, and which"
        ]
      },
      {
        "heading": "Where your data is held",
        "paragraphs": [
          "Data is stored in the EU (Frankfurt) or India (Mumbai), encrypted with AES-256 at rest and TLS 1.3 in transit. Retention periods are 5 years for results, 30 days for logs and 7 years for payment records. Legal questions about the policy itself go to legal@myiqchecker.com."
        ]
      },
    ],
    faqs: [
      {
        "q": "How long does a request take?",
        "a": "The site says privacy@ replies within 30 days. Complex requests may involve more than one message, so include all the details on this page in your first email."
      },
      {
        "q": "Can I get a copy of my test answers?",
        "a": "The live site does not say whether individual answers are provided on request. Your reports are downloadable at any time. Ask privacy@myiqchecker.com for anything beyond the report."
      },
      {
        "q": "Can I withdraw a result from an organization?",
        "a": "The site does not describe a way to withdraw a result once shared with the inviting organization. Contact the organization directly and email privacy@myiqchecker.com."
      },
      {
        "q": "Who do I contact about the policy itself?",
        "a": "Use privacy@myiqchecker.com for data questions and legal@myiqchecker.com for legal matters. The full Privacy Policy at /privacy is binding."
      },
      {
        "q": "Does this summary list all my rights?",
        "a": "No. Your rights depend on where you live and on the full Privacy Policy. This page explains how to raise a request and what the site commits to; it does not restate legal rights the live site does not spell out."
      },
    ],
    related: ["/privacy-policy", "/legal/data-retention", "/legal/data-location-and-security"],
    cta: "learn",
    sourceNote: "Summary of live /privacy and /contact",
  },
  {
    slug: "childrens-privacy-and-age",
    title: "Children's privacy and age requirements: a summary",
    metaTitle: "Age Requirements and Children's Privacy",
    metaDescription:
      "Users must be at least 13, and anyone under 18 needs parental consent. A plain-language summary; the full Terms and Privacy Policy always prevail.",
    eyebrow: "Legal summary · Terms",
    intro:
      "The service has a minimum age of 13, and people under 18 need a parent or guardian's consent. This page is a plain-language summary; the full Terms at /terms and Privacy Policy at /privacy prevail.",
    layout: "policy",
    keyPoints: [
      "Minimum age: 13",
      "Under 18: parental consent required",
      "Not a clinical assessment",
      "Questions to privacy@ or legal@",
    ],
    sections: [
      {
        heading: "Who may use the service",
        paragraphs: [
          "You must be at least 13 years old. If you are 13 to 17, a parent or guardian must consent to your use. The live site does not describe how consent is collected or checked; parents with questions should email privacy@myiqchecker.com.",
          "Keep copies of any correspondence about consent.",
        ],
      },
      {
        heading: "For parents",
        paragraphs: [
          "Reports are informational and are not a clinical or diagnostic assessment. An online test does not replace a professional evaluation. IQ is one signal and does not measure creativity, social skills, motivation or domain knowledge, and a single attempt can be affected by tiredness or stress.",
          "The service does not offer youth challenges, school products or family plans.",
        ],
      },
      {
        heading: "If a child under 13 has signed up",
        paragraphs: [
          "The live site does not describe a specific process. Email privacy@myiqchecker.com with the account email so the account and data can be dealt with.",
          "Parents who have concerns about how their teenager's data is handled can contact privacy@myiqchecker.com at any time. Include the account email and say that you are the parent or guardian, so the request can be matched to the right account.",
        ],
      },
      {
        "heading": "Practical guidance for families",
        "paragraphs": [
          "If a teenager wants to take the test, a parent or guardian should review the honest-use rules with them: work alone, use no outside aids and do not record or share the questions. It also helps to talk about the result afterwards, explaining that a single score can be affected by fatigue or stress and is not a measure of creativity, social skills, motivation or knowledge.",
          "The free 20-question trial is a low-pressure way to see the format together before deciding on a paid attempt."
        ]
      },
      {
        "heading": "Data for younger users",
        "paragraphs": [
          "The same protections apply to everyone: personal data is not sold, individual answers are not used to train third-party AI models, and results are kept for 5 years."
        ]
      },
    ],
    faqs: [
      {
        "q": "My child is 12. Can they take the trial?",
        "a": "No. The minimum age is 13 for all use of the service, including the trial."
      },
      {
        "q": "How does a parent give consent?",
        "a": "The live site does not describe the consent process. Email privacy@myiqchecker.com before your teenager signs up, and keep a record of your reply."
      },
      {
        "q": "Can a school test students?",
        "a": "The service does not offer school products or youth challenges. Organization accounts exist for HR teams, recruiters and educators, but age rules still apply. Contact sales@myiqchecker.com and legal@myiqchecker.com before planning any testing of under-18s."
      },
      {
        "q": "Is the report a diagnosis for my child?",
        "a": "No. Reports are informational and not a clinical or diagnostic assessment, and an online test does not replace a professional evaluation. Speak to a qualified professional if you have concerns about development or learning."
      },
      {
        "q": "What if my teen took the test without consent?",
        "a": "Email privacy@myiqchecker.com with the account email and explain the situation. The site does not publish a specific process, so the team will need to advise."
      },
    ],
    related: ["/terms-of-service", "/privacy-policy", "/help/creating-an-account"],
    cta: "learn",
    sourceNote: "Summary of live /terms and /privacy",
  },
  {
    slug: "acceptable-use-and-honest-testing",
    title: "Acceptable use and honest testing: a summary",
    metaTitle: "Honest Testing Rules and Acceptable Use",
    metaDescription:
      "Work alone, use no outside aids and never record or share questions. A plain-language summary of the honest-use rules; the full Terms always prevail.",
    eyebrow: "Legal summary · Terms",
    intro: "Results are only meaningful if everyone tests the same way. " + TERMS_PREVAILS,
    layout: "policy",
    keyPoints: [
      "Work alone",
      "No outside aids",
      "Do not record or share questions",
      "Tab switching and idle time are tracked",
    ],
    sections: [
      {
        heading: "The honest-use rules",
        paragraphs: ["When you take a test, you agree to:"],
        bullets: [
          "Work alone, without help from anyone else",
          "Use no outside aids",
          "Not record, copy or share the questions",
        ],
      },
      {
        heading: "How it is supported",
        paragraphs: [
          "Tab switching and idle time are tracked during the test. The live site does not say what action follows a breach of these rules. For specifics, see the full Terms or email legal@myiqchecker.com.",
        ],
      },
      {
        heading: "Why it matters",
        paragraphs: [
          "For individuals, an aided score is simply a less useful data point. For organizations, candidates' results are shared with the inviter, so fairness to other candidates is at stake. Organizations should also remember that a score is one signal; decisions about people should not be automated by a score.",
        ],
      },
      {
        heading: "Your account",
        paragraphs: [
          "Keep your login to yourself and use your own account, so attempts and reports stay yours.",
          "Honest testing also protects you. A result achieved without help is the only kind that tells you something real about how you reason, and it is the only kind that makes a side-by-side comparison of your attempts meaningful. If something during your attempt made it unrepresentative, such as an interruption, the better option is a fresh retake with new randomized questions, not outside help. Each retake uses one credit, and a failed test caused by a platform issue restores the credit automatically.",
        ],
      },
      {
        "heading": "Preparing to test honestly",
        "paragraphs": [
          "Honest testing is easier when you prepare. Choose a quiet space where you will not be interrupted, check your internet so answers save automatically, close other tabs, and tell people around you that you need the time. The /start page also lists one attempt per device.",
          "If you want practice, use the free 20-question trial rather than searching for questions online."
        ]
      },
      {
        "heading": "For organizations",
        "paragraphs": [
          "Tell candidates the honest-use rules in your own invitation, so they know what to expect before they open the magic link. Use the audit log and activity feed to keep a record of how the assessment was run."
        ]
      },
    ],
    faqs: [
      {
        "q": "Can I use paper to make notes?",
        "a": "The site does not mention scratch paper. It asks you to use no outside aids. If you are unsure whether something counts, ask support@myiqchecker.com before your attempt."
      },
      {
        "q": "Can I discuss the test with friends afterwards?",
        "a": "You can talk about your experience and your result. You must not record or share the questions themselves."
      },
      {
        "q": "What if I accidentally switched tabs?",
        "a": "Tab switches are tracked. If it was accidental or caused by something outside your control, email support@myiqchecker.com with the time and what happened."
      },
      {
        "q": "Can an organization rely on the score alone?",
        "a": "No. Reports are informational, and IQ is one signal that does not measure creativity, social skills, motivation or domain knowledge. Hiring or admissions decisions should not be automated by a score."
      },
      {
        "q": "What happens if the rules are broken?",
        "a": "The live site does not describe consequences. See the full Terms at /terms or email legal@myiqchecker.com."
      },
    ],
    related: ["/terms-of-service", "/help/tab-switching-and-idle-tracking", "/help/one-attempt-per-device"],
    cta: "learn",
    sourceNote: "Summary of live /terms and /how-it-works",
  },
  {
    slug: "credits-and-account-terms",
    title: "Credits and account terms: a summary",
    metaTitle: "Credits and Account Terms in Plain Language",
    metaDescription:
      "One credit per attempt, organization credits never expire, and liability is capped. A plain-language summary of the credit terms; full Terms prevail.",
    eyebrow: "Legal summary · Terms",
    intro: "Credits are how tests are paid for. " + TERMS_PREVAILS,
    layout: "policy",
    keyPoints: [
      "One credit = one attempt",
      "Organization pool credits never expire",
      "Reserved credits return after 8 days",
      "Indian law, Bengaluru courts",
    ],
    sections: [
      {
        heading: "How credits work",
        paragraphs: [
          "Each test attempt uses one credit. Individuals buy single tests or a 3-pack, where one test can be sent to a friend, and can earn bonus credits through refer and earn when friends take their first paid test. There is no subscription.",
          "Organizations buy pooled credits that never expire. A credit reserved for an invited candidate returns to the pool if the test is not taken within 8 days. Organizations can transfer credits to each other by owner email, with no fee.",
        ],
      },
      {
        heading: "If something goes wrong",
        paragraphs: [
          "A failed test or platform issue restores the credit automatically. Refunds of unused credits follow the Refund Policy at /refund.",
        ],
      },
      {
        heading: "Liability and governing law",
        paragraphs: [
          "Liability is capped at the amount you paid in the previous 12 months or USD 100, whichever is greater. The Terms are governed by Indian law, with the courts of Bengaluru having jurisdiction.",
          "Whether individual credits expire is not stated on the live site; ask billing@myiqchecker.com.",
          "Before buying, decide how many tests you are likely to use. A single test suits a one-off check, while a 3-pack suits a retake later or giving one test to a friend. Organizations can split pool credits across roles, teams or campaigns, so it helps to plan allocations before a large round of invites. If you are not sure which option fits, email contact@myiqchecker.com, which replies within one business day.",
        ],
      },
      {
        "heading": "Prices",
        "paragraphs": [
          "The /for-individuals page shows $3.99 for a single test and $9.99 for a 3-pack. Local-currency prices are shown at checkout, and the live pricing page is authoritative. Organization prices are not published; teams above 500 candidates can discuss custom pricing with sales@myiqchecker.com."
        ]
      },
      {
        "heading": "Keeping track of credits",
        "paragraphs": [
          "Individuals see their attempts and can compare them side by side. Organizations have an audit log and activity feed that record invites, returns and transfers. If a balance looks wrong, email billing@myiqchecker.com with your account email and the transaction you expected to see."
        ]
      },
    ],
    faqs: [
      {
        "q": "Do individual credits expire?",
        "a": "The live site states that organization credits never expire but does not say this for individual credits. Ask billing@myiqchecker.com."
      },
      {
        "q": "Can I move credits from my individual account to an organization?",
        "a": "The site does not describe this. Individuals can send credits to a friend, and organizations can transfer credits to other organizations by owner email. Ask support@myiqchecker.com for anything else."
      },
      {
        "q": "What does the liability cap mean for me?",
        "a": "The Terms cap liability at the amount you paid in the previous 12 months or USD 100, whichever is greater. Read the full Terms at /terms, and send legal questions to legal@myiqchecker.com."
      },
      {
        "q": "How do referral credits work?",
        "a": "Refer and earn grants bonus credits when friends take their first paid test. The site does not publish further conditions, such as limits or expiry; ask support@myiqchecker.com."
      },
      {
        "q": "Do the Terms change?",
        "a": "The site gives 14 days' notice for material changes to the Privacy Policy. It does not state a notice period for the Terms in the sources reviewed; check /terms or ask legal@myiqchecker.com."
      },
    ],
    related: ["/terms-of-service", "/refund-policy", "/legal/chargebacks-and-disputes", "/help/refunds"],
    cta: "individual",
    sourceNote: "Summary of live /terms, /refund and /for-organizations",
  },
  {
    slug: "chargebacks-and-disputes",
    title: "Chargebacks and payment disputes: a summary",
    metaTitle: "Chargebacks and Payment Disputes Explained",
    metaDescription:
      "Before disputing a charge with your bank, contact billing@ first. What the live site says, and does not say, about disputes. The full policies prevail.",
    eyebrow: "Legal summary · Billing",
    intro:
      "If a charge looks wrong, the quickest route is usually to contact billing@myiqchecker.com before going to your bank. " + REFUND_PREVAILS,
    layout: "policy",
    keyPoints: [
      "Contact billing@ first",
      "Refunds processed within 7 business days",
      "No chargeback policy is published",
      "Legal questions to legal@",
    ],
    sections: [
      {
        heading: "What the live site says",
        paragraphs: [
          "The live site does not publish a specific chargeback policy. It does publish refund rules: individuals can get unused credits refunded within 30 days, minus a non-recoverable processor fee of about 3%; used credits are not refundable; organizations can get unused pool credits refunded pro-rata within 90 days; and failed tests restore credits automatically. Refunds are processed within 7 business days.",
        ],
      },
      {
        heading: "Before you file a dispute",
        paragraphs: ["Email billing@myiqchecker.com with:"],
        bullets: [
          "Your account email",
          "The date, amount and currency of the charge",
          "What you think went wrong",
        ],
      },
      {
        heading: "What we do not know",
        paragraphs: [
          "The site does not say how a chargeback affects your account, credits or reports. We will not guess. For those questions, email billing@myiqchecker.com, or legal@myiqchecker.com for legal matters. The Terms are governed by Indian law with Bengaluru courts.",
          "Before contacting your bank, check your email for a purchase confirmation and look in your account for the credit or test it paid for. Note whether the credit is unused, used, transferred to a friend or, for organizations, reserved for a candidate. That status determines which part of the Refund Policy applies, and having it ready means billing@ can answer in a single reply rather than several.",
        ],
      },
      {
        "heading": "Why contacting billing first helps",
        "paragraphs": [
          "Many charges that look wrong have a simple explanation: a charge in a currency you did not expect, a 3-pack rather than a single test, or a credit restored automatically after a failed test. Billing can check the purchase against your account and, where the Refund Policy applies, process a refund within 7 business days.",
          "Keep copies of your emails with billing@ in case you later need to show your bank that you tried to resolve the issue directly."
        ]
      },
      {
        "heading": "Organizations",
        "paragraphs": [
          "Only Owners have billing access, so disputes about organization purchases should come from, or be agreed with, the Owner. Unused pool credits are refundable pro-rata within 90 days."
        ]
      },
    ],
    faqs: [
      {
        "q": "Will a chargeback close my account?",
        "a": "The live site does not say. Contact billing@myiqchecker.com before filing a dispute so the issue can be checked first."
      },
      {
        "q": "What happens to my report if I dispute the payment?",
        "a": "The site does not describe this. Ask billing@myiqchecker.com before filing a dispute."
      },
      {
        "q": "I do not recognise a charge.",
        "a": "Check whether you or someone in your household bought a test, a 3-pack or credits, and whether it was charged in another currency. Then email billing@myiqchecker.com with the date, amount and currency."
      },
      {
        "q": "How are disputes resolved legally?",
        "a": "The Terms are governed by Indian law, with the courts of Bengaluru having jurisdiction. Liability is capped at the amount paid in the previous 12 months or USD 100, whichever is greater. Legal questions go to legal@myiqchecker.com."
      },
      {
        "q": "My test failed. Do I need to dispute the charge?",
        "a": "No. A failed test or platform issue restores the credit automatically. If it has not, email support@myiqchecker.com before contacting your bank."
      },
    ],
    related: ["/refund-policy", "/help/billing-questions", "/help/refunds", "/legal/credits-and-account-terms"],
    cta: "learn",
    sourceNote: "Summary of live /refund, /terms and /contact",
  },
  {
    slug: "data-location-and-security",
    title: "Data location and security: a summary",
    metaTitle: "Where Your Data Is Stored and How It Is Secured",
    metaDescription:
      "Data is stored in the EU (Frankfurt) or India (Mumbai), encrypted with AES-256 at rest and TLS 1.3 in transit. Summary only; the Privacy Policy prevails.",
    eyebrow: "Legal summary · Privacy",
    intro: "This summary covers where data is stored and how the site says it is protected. " + PRIVACY_PREVAILS,
    layout: "policy",
    keyPoints: [
      "EU (Frankfurt) or India (Mumbai)",
      "AES-256 at rest, TLS 1.3 in transit",
      "Described as GDPR-ready",
      "Vulnerabilities to security@",
    ],
    sections: [
      {
        heading: "Where data lives",
        paragraphs: [
          "Data is region-pinned to the EU (Frankfurt) or India (Mumbai). The live site does not explain how the region is chosen for a given account or whether you can request one. Ask privacy@myiqchecker.com.",
          "When you download a report, remember that the copy on your own device is outside the service's encryption. Store it in a password-protected folder or a trusted cloud account, and delete copies from shared computers once you have finished with them.",
        ],
      },
      {
        heading: "How it is protected",
        paragraphs: ["The site states:"],
        bullets: [
          "AES-256 encryption at rest",
          "TLS 1.3 encryption in transit",
          "GDPR-ready practices",
          "No sale of personal data",
        ],
      },
      {
        heading: "What this summary does not claim",
        paragraphs: [
          "The site does not publish security certifications or audit results, and this page does not claim any. GDPR-ready is the site's own description.",
        ],
      },
      {
        heading: "Reporting a concern",
        paragraphs: [
          "Report suspected vulnerabilities privately to security@myiqchecker.com. Questions about personal data go to privacy@myiqchecker.com, which replies within 30 days.",
          "Organizations have their own part to play. Owners should give the Staff role only to people who need it, use external cohort viewers for anyone outside the organization, and review the audit log and activity feed regularly. Branded reports that are downloaded as PDFs should be stored securely within the organization's own systems. Teams above 500 candidates that need SSO can discuss it with sales@myiqchecker.com. Questions about how candidate data is handled by the service itself should go to privacy@myiqchecker.com.",
        ],
      },
      {
        "heading": "Your part in keeping data safe",
        "paragraphs": [
          "Platform security works best alongside good habits on your side."
        ],
        "bullets": [
          "Use a unique password and keep it private",
          "Sign out on shared devices",
          "Store downloaded PDF reports somewhere secure",
          "Be wary of emails asking for your password"
        ]
      },
      {
        "heading": "Who can see your results",
        "paragraphs": [
          "Individual reports are yours. If an organization invited you, your score and report are shared with it, and any external cohort viewers it appoints see the score and report only, with no personal data and no PDF, and lose access automatically. Results are kept for 5 years, logs for 30 days and payment records for 7 years."
        ]
      },
    ],
    faqs: [
      {
        "q": "Can I choose where my data is stored?",
        "a": "The site states data is region-pinned to the EU (Frankfurt) or India (Mumbai) but does not say how the region is chosen. Ask privacy@myiqchecker.com."
      },
      {
        "q": "Has the service passed an independent security audit?",
        "a": "The site does not publish any audit results, and this summary does not claim any. GDPR-ready is the site's own description."
      },
      {
        "q": "Is my payment card stored?",
        "a": "The site does not describe card storage. Payment records are kept for 7 years. Never email full card numbers; ask billing@myiqchecker.com about payment details."
      },
      {
        "q": "What does TLS 1.3 mean for me?",
        "a": "It means data travelling between your browser and the service is encrypted in transit, as the site states. Check that your browser shows a secure connection before signing in."
      },
      {
        "q": "Who do I tell about a suspected breach?",
        "a": "Email security@myiqchecker.com for vulnerabilities and privacy@myiqchecker.com for questions about your personal data."
      },
    ],
    related: ["/privacy-policy", "/help/reporting-a-security-issue", "/legal/data-retention"],
    cta: "learn",
    sourceNote: "Summary of live /privacy",
  },
];
