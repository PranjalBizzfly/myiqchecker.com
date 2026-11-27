import type { CorpPage } from "./types";

const TERMS_PREVAILS =
  "This page is a plain-language summary. The full Terms of Service at /terms are the binding document and prevail over anything written here.";
const PRIVACY_PREVAILS =
  "This page is a plain-language summary. The full Privacy Policy at /privacy is the binding document and prevails over anything written here.";

export const pages: CorpPage[] = [
  {
    path: "/legal/terms-summary",
    navLabel: "Terms Summary",
    title: "Terms of Service: a plain-language summary",
    metaTitle: "Terms of Service Summary in Plain Language",
    metaDescription:
      "Eligibility, honest use, credits, ownership, liability and governing law, summarised in plain English. The full Terms of Service at /terms always prevail.",
    eyebrow: "Legal summary · Terms",
    intro:
      "The Terms of Service set the rules for using MyIQChecker, whether you test as an individual or through an organization. By using the service you accept them. " +
      TERMS_PREVAILS,
    layout: "policy",
    keyPoints: [
      "Minimum age 13, or the digital-consent age where you live",
      "One person per account; work alone, no outside aids",
      "One credit per attempt; credits do not expire while held",
      "Liability capped at 12 months' payments or USD 100, whichever is greater",
      "Indian law, exclusive jurisdiction of Bengaluru courts",
    ],
    sections: [
      {
        heading: "Who can use the service",
        paragraphs: [
          "You must be at least 13, or the age of digital consent where you live, to take a test. If you are under 18, a parent or guardian needs to agree first. These rules apply to the free trial as well as paid attempts.",
          "Each account belongs to one person. Keep your password to yourself, and if you think someone else has got into your account, report it to security@myiqchecker.com straight away.",
        ],
      },
      {
        heading: "Honest testing",
        paragraphs: [
          "A score only means something if the test was taken honestly. The Terms ask you to work alone, not to use outside aids unless they are permitted, and never to record or share the questions.",
          "These rules protect you as well as other test-takers. For organizations, candidates' results are shared with the inviter, so fairness between candidates depends on everyone following them. The /legal/acceptable-use-and-honest-testing summary covers this in more detail.",
        ],
      },
      {
        heading: "Credits",
        paragraphs: [
          "Every test attempt uses one credit. Credits do not expire while they sit in your account or in an organization pool. In a pool, a credit reserved for a candidate is released back to the pool after 8 days if it is not used.",
          "Refunds are covered by the separate Refund Policy at /refund. In short, unused individual credits can be refunded within 30 days of purchase, unused organization pool credits pro-rata within 90 days, and used credits cannot be refunded.",
        ],
      },
      {
        heading: "Ownership and your report",
        paragraphs: [
          "The questions, scoring algorithms and report templates belong to MyIQChecker. You can view your own report under a personal licence that you cannot transfer to someone else.",
          "Reports are informational. They are not a clinical or diagnostic assessment, and they should not be treated as a substitute for a professional evaluation.",
        ],
      },
      {
        heading: "Acceptable use and suspension",
        paragraphs: [
          "Do not scrape, reverse-engineer or probe the service without permission, do not post illegal, defamatory or harassing content, and do not resell or sublicense access without a written commercial agreement.",
          "Accounts that break the Terms can be suspended. If that happens, unused credits are forfeited, so it is worth reading the rules before you test.",
        ],
      },
      {
        heading: "Liability, changes and governing law",
        paragraphs: [
          "The service is provided as is. Total liability is capped at the amount you paid in the previous 12 months or USD 100, whichever is greater.",
          "Changes to the Terms are announced with 14 days' notice. The Terms are governed by the laws of India, and the courts of Bengaluru have exclusive jurisdiction. Legal questions go to legal@myiqchecker.com.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is this summary legally binding?",
        a: "No. Only the full Terms of Service at /terms are binding. If this page and the Terms ever differ, the Terms prevail.",
      },
      {
        q: "Can I share my report with someone else?",
        a: "Your report is under a personal, non-transferable licence. You can view and download your own report; reselling or sublicensing access needs a written commercial agreement. Ask legal@myiqchecker.com if you are unsure.",
      },
      {
        q: "What happens to my credits if my account is suspended?",
        a: "Under the Terms, unused credits are forfeited when an account is suspended for breaking the Terms.",
      },
      {
        q: "How will I hear about changes?",
        a: "Changes to the Terms are announced with 14 days' notice. The binding text is always the current version at /terms.",
      },
    ],
    related: ["/terms-of-service", "/legal/privacy-summary", "/legal/disclaimer", "/refund-policy", "/legal"],
    cta: "individual",
    sourceNote: "Summary of live /terms and /refund",
  },
  {
    path: "/legal/privacy-summary",
    navLabel: "Privacy Summary",
    title: "Privacy Policy: a plain-language summary",
    metaTitle: "Privacy Policy Summary: What We Collect and Why",
    metaDescription:
      "What data is collected, why, where it is stored, how long it is kept and your rights, in plain English. The full Privacy Policy at /privacy always prevails.",
    eyebrow: "Legal summary · Privacy",
    intro:
      "This summary explains what personal data MyIQChecker collects, how it is used and what you can ask for. " +
      PRIVACY_PREVAILS,
    layout: "policy",
    keyPoints: [
      "Personal data is not sold",
      "Answers and scores are not used to train third-party AI models",
      "Stored in the EU (Frankfurt) or India (Mumbai)",
      "Results 5 years, logs 30 days, payment records 7 years",
      "Requests to privacy@myiqchecker.com, reply within 30 days",
    ],
    sections: [
      {
        heading: "What is collected",
        paragraphs: ["To run your account and your test, the Privacy Policy lists these categories:"],
        bullets: [
          "Account data: name, email, hashed password and role",
          "Test data: answers, timing, device fingerprint and scores",
          "Payment data: handled by payment processors; only the last four digits and a processor token are stored",
          "Operational data: IP address, user-agent and request logs, kept for 30 days",
          "Cookies: essential session cookies, plus analytics only with your consent",
        ],
      },
      {
        heading: "How it is used",
        paragraphs: [
          "Your data is used to deliver your test and report, to catch fraud and piracy, and to send transactional emails. Improving the question bank and re-fitting norms uses anonymized data only.",
          "Your personal data is not sold, and your individual answers and scores are not used to train third-party AI models. The legal bases the policy relies on are contract, legitimate interest and consent.",
        ],
      },
      {
        heading: "Who it is shared with",
        paragraphs: [
          "If an organization invited you to take a test, that organization receives your score and report. Otherwise, data is shared only with sub-processors that handle payments, email and error monitoring.",
          "The policy does not name individual sub-processors. If you need that list, for example for your own compliance records, ask privacy@myiqchecker.com.",
        ],
      },
      {
        heading: "Where it is stored and how it is protected",
        paragraphs: [
          "Depending on where your account was created, data is stored in the EU (Frankfurt) or in India (Mumbai). Data and backups are encrypted with AES-256 at rest and TLS 1.3 in transit.",
          "Once you download a PDF report, the copy on your device is in your hands, so store it somewhere secure.",
        ],
      },
      {
        heading: "How long it is kept",
        paragraphs: [
          "Test results are kept for 5 years, operational logs for 30 days and payment records for 7 years for tax purposes. Account data is kept until you delete your account. The /legal/data-retention summary goes into more detail.",
        ],
      },
      {
        heading: "Your rights and policy changes",
        paragraphs: [
          "You can ask to access, export, correct or delete your data, or withdraw consent, by writing to privacy@myiqchecker.com, and you will get a reply within 30 days. You can also complain to a data protection authority.",
          "The service does not knowingly collect data from children under 13. Material changes to the policy are announced 14 days in advance by email and in the app.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is my card number stored?",
        a: "No. Card details stay with the payment processor. Only the last four digits and a processor token are stored.",
      },
      {
        q: "Will an employer see my result?",
        a: "Only if that organization invited you to take the test. In that case your score and report are shared with it.",
      },
      {
        q: "How do I delete my data?",
        a: "Email privacy@myiqchecker.com from your account email and say what you want deleted. You will get a reply within 30 days. Payment records may be kept for 7 years for tax purposes.",
      },
      {
        q: "Which document is binding?",
        a: "The full Privacy Policy at /privacy. This page is only a summary.",
      },
    ],
    related: ["/privacy-policy", "/legal/cookie-notice", "/legal/your-data-rights", "/legal/data-retention", "/legal/data-processing-agreement"],
    cta: "individual",
    sourceNote: "Summary of live /privacy",
  },
  {
    path: "/legal/cookie-notice",
    navLabel: "Cookie Notice",
    title: "Cookies: how they are used",
    metaTitle: "Cookie Notice: Essential and Analytics Cookies",
    metaDescription:
      "Essential session cookies keep you signed in; analytics cookies are used only with your consent. A plain-language cookie notice; the Privacy Policy prevails.",
    eyebrow: "Legal · Cookies",
    intro:
      "MyIQChecker uses essential session cookies to run the service, and analytics cookies only if you consent. " +
      PRIVACY_PREVAILS,
    layout: "policy",
    keyPoints: [
      "Essential session cookies run the service",
      "Analytics cookies only with your consent",
      "Personal data is not sold",
      "Questions to privacy@myiqchecker.com",
    ],
    sections: [
      {
        heading: "What a cookie is",
        paragraphs: [
          "A cookie is a small file a website stores in your browser so it can remember something between page loads, such as the fact that you are signed in. Similar technologies, like browser local storage, can do the same job.",
          "Cookies are usually grouped by purpose: essential cookies that the service cannot work without, and optional ones such as analytics that help a team understand how the site is used.",
        ],
      },
      {
        heading: "What the Privacy Policy says",
        paragraphs: [
          "The Privacy Policy states that the service uses essential session cookies, plus analytics only with your consent. That is the binding commitment, and this page does not add to it.",
          "Essential session cookies are what let you sign in, stay signed in while you move between pages, and keep a test attempt tied to your account.",
        ],
      },
      {
        heading: "Analytics and consent",
        paragraphs: [
          "Analytics cookies are optional. They are used only if you consent, and declining them should not stop you from taking a test or viewing your report.",
          "The policy does not list specific cookie names, providers or lifetimes, and this page does not invent them. If you need that detail, email privacy@myiqchecker.com and the list will be supplied on request, or published here when available.",
        ],
      },
      {
        heading: "Controlling cookies in your browser",
        paragraphs: ["Every major browser lets you manage cookies yourself. You can:"],
        bullets: [
          "View and delete cookies already stored",
          "Block third-party cookies",
          "Block all cookies, though essential ones are needed to sign in",
          "Clear cookies automatically when you close the browser",
        ],
      },
      {
        heading: "Cookies and your other data",
        paragraphs: [
          "Separately from cookies, the service keeps operational data such as IP address, user-agent and request logs for 30 days, and records a device fingerprint as part of test data. Those are covered by the Privacy Policy, not by cookie settings.",
          "Personal data is not sold, whatever your cookie choices.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can I use the service with all cookies blocked?",
        a: "Essential session cookies are needed to sign in and keep your test attached to your account, so blocking them is likely to stop the service working properly.",
      },
      {
        q: "Where is the full list of cookies?",
        a: "A cookie-by-cookie list is not currently published. Ask privacy@myiqchecker.com and it will be supplied on request.",
      },
      {
        q: "How do I withdraw consent to analytics?",
        a: "You can delete or block cookies in your browser settings at any time, and you can write to privacy@myiqchecker.com to withdraw consent, as the Privacy Policy allows.",
      },
    ],
    related: ["/privacy-policy", "/legal/privacy-summary", "/legal/your-data-rights", "/legal"],
    cta: "individual",
    sourceNote: "Summary of live /privacy",
  },
  {
    path: "/legal/accessibility",
    navLabel: "Accessibility",
    title: "Accessibility statement",
    metaTitle: "Accessibility Statement and How to Get Help",
    metaDescription:
      "How the picture-based test approaches accessibility, what is not yet published, and how to report a barrier or ask for help before you take a test.",
    eyebrow: "Legal · Accessibility",
    intro:
      "MyIQChecker is a picture-based, language-independent assessment, and we want as many people as possible to be able to use it. This statement explains our approach and how to report a barrier. It does not claim conformance with any formal accessibility standard.",
    layout: "policy",
    keyPoints: [
      "Picture-based, language-independent questions",
      "No formal conformance claim is published",
      "Report barriers to support@myiqchecker.com",
      "Try the free trial to check the format first",
    ],
    sections: [
      {
        heading: "Our approach",
        paragraphs: [
          "The test uses pictures rather than text-heavy questions, so it does not depend on reading ability in a particular language. That removes one common barrier, though it does not remove every barrier.",
          "Visual reasoning tasks are by nature visual. People with some visual impairments may find the format harder, and a score in that situation may not reflect their ability. Reports are informational and not a clinical or diagnostic assessment.",
        ],
      },
      {
        heading: "What we do not claim",
        paragraphs: [
          "No formal accessibility audit or conformance level is published for the service, and this statement does not claim one. If a formal statement is produced, it will be published on this page.",
          "If your organization needs accessibility documentation for procurement, ask sales@myiqchecker.com or legal@myiqchecker.com, which can tell you what is available.",
        ],
      },
      {
        heading: "Before you take a paid test",
        paragraphs: [
          "The free 20-question trial is the best way to check whether the format works for you with your device, browser settings and any assistive technology you use.",
          "Each paid attempt uses a credit, and used credits are not refundable, so checking first is worthwhile. Tab switching and idle time are tracked during a test; if assistive tools might trigger that, ask support@myiqchecker.com beforehand.",
        ],
      },
      {
        heading: "Reporting a barrier",
        paragraphs: ["If something stops you using the site or the test, email support@myiqchecker.com with:"],
        bullets: [
          "The page or step where the problem happened",
          "Your device, browser and any assistive technology",
          "What you expected and what happened instead",
        ],
      },
      {
        heading: "For organizations",
        paragraphs: [
          "If you invite candidates, consider telling them about the format in advance and offering a way to raise access needs with you. A score is one signal, and decisions about people should not be automated by a score, which matters especially where a candidate's access needs may have affected the result.",
        ],
      },
    ],
    faqs: [
      {
        q: "Does the site conform to a formal accessibility standard?",
        a: "No conformance claim is published, and we do not make one here. Ask legal@myiqchecker.com if you need documentation.",
      },
      {
        q: "Do I need to read a particular language?",
        a: "The questions are picture-based and designed to be language-independent, though the surrounding site and instructions use text.",
      },
      {
        q: "Can I get extra time?",
        a: "The site does not publish adjustments such as extra time. Ask support@myiqchecker.com before your attempt.",
      },
    ],
    related: ["/legal/disclaimer", "/legal/terms-summary", "/terms-of-service", "/legal"],
    cta: "individual",
    sourceNote: "Based on live /how-it-works and /terms; no formal accessibility statement is published",
  },
  {
    path: "/legal/notices",
    navLabel: "Notices",
    title: "Legal notices and how to contact us",
    metaTitle: "Legal Notices, Contacts and Policy Changes",
    metaDescription:
      "Where to send legal, privacy, security and billing notices, how policy changes are announced, and which documents govern the MyIQChecker service.",
    eyebrow: "Legal · Notices",
    intro:
      "This page brings together the addresses for formal notices and explains how changes to the binding documents are announced. The Terms at /terms, Privacy Policy at /privacy and Refund Policy at /refund are the documents that govern the service.",
    layout: "policy",
    keyPoints: [
      "Legal notices to legal@myiqchecker.com",
      "Privacy requests to privacy@myiqchecker.com",
      "Security issues to security@myiqchecker.com",
      "Changes announced with 14 days' notice",
    ],
    sections: [
      {
        heading: "Where to send notices",
        paragraphs: ["Use the address that matches your matter, so it reaches the right team:"],
        bullets: [
          "Legal notices and contract questions: legal@myiqchecker.com",
          "Personal data requests: privacy@myiqchecker.com (reply within 30 days)",
          "Vulnerabilities or account compromise: security@myiqchecker.com",
          "Refunds and charges: billing@myiqchecker.com",
          "Test and account problems: support@myiqchecker.com",
        ],
      },
      {
        heading: "The governing documents",
        paragraphs: [
          "Three documents bind your use of the service: the Terms of Service at /terms, the Privacy Policy at /privacy and the Refund Policy at /refund. Summary pages in this legal section explain them in plain language but never override them.",
          "The Terms are governed by the laws of India, and the courts of Bengaluru have exclusive jurisdiction.",
        ],
      },
      {
        heading: "How changes are announced",
        paragraphs: [
          "Changes to the Terms come with 14 days' notice. Material changes to the Privacy Policy are announced 14 days in advance by email and in the app.",
          "Each policy page shows the date it was last updated, so you can check whether anything has changed since you last read it.",
        ],
      },
      {
        heading: "Company details",
        paragraphs: [
          "Registered company details, such as the legal entity name and registered address, are not published on this site. If you need them for a formal notice, invoice or contract, email legal@myiqchecker.com and they will be supplied on request.",
        ],
      },
      {
        heading: "Making a notice effective",
        paragraphs: [
          "Send formal notices from an address you can be contacted at, and for account matters use the email on your account. State clearly what the notice is about and what you are asking for, and keep a copy.",
          "Organizations should send notices from the account Owner, or with the Owner's agreement, since Owners hold billing access.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is there a postal address for legal notices?",
        a: "A registered address is not published on this site. Email legal@myiqchecker.com and the details will be supplied on request.",
      },
      {
        q: "How do I know if a policy has changed?",
        a: "Changes are announced with 14 days' notice, and material Privacy Policy changes are emailed and shown in the app. Each policy page shows its last-updated date.",
      },
      {
        q: "Who handles copyright or content complaints?",
        a: "Send them to legal@myiqchecker.com with enough detail to identify the content concerned.",
      },
    ],
    related: ["/terms-of-service", "/privacy-policy", "/refund-policy", "/legal/terms-summary", "/legal"],
    cta: "individual",
    sourceNote: "Based on live /terms, /privacy, /refund and /contact",
  },
  {
    path: "/legal/disclaimer",
    navLabel: "Disclaimer",
    title: "Disclaimer: what an IQ report is and is not",
    metaTitle: "Disclaimer: Reports Are Informational, Not Clinical",
    metaDescription:
      "MyIQChecker reports are informational, not a clinical or diagnostic assessment, and the service is provided as is. What that means for you and for employers.",
    eyebrow: "Legal · Disclaimer",
    intro:
      "MyIQChecker reports are informational. They are not a clinical or diagnostic assessment, and the service is provided as is. " +
      TERMS_PREVAILS,
    layout: "policy",
    keyPoints: [
      "Reports are informational, not diagnostic",
      "Not a substitute for a professional evaluation",
      "IQ is one signal among many",
      "Service provided as is, with a liability cap",
    ],
    sections: [
      {
        heading: "Not a clinical assessment",
        paragraphs: [
          "The Terms state that reports are informational and are not a clinical or diagnostic assessment. An online test cannot replace an evaluation by a qualified professional.",
          "If you have concerns about learning, development or cognitive health, for yourself or a child, speak to a qualified professional rather than relying on an online score.",
        ],
      },
      {
        heading: "What a score can and cannot tell you",
        paragraphs: [
          "IQ is one signal. It does not measure creativity, social skills, motivation or domain knowledge, and a single attempt can be affected by tiredness, stress, interruptions or an unfamiliar device.",
          "Treat a result as a snapshot of how you performed on one set of picture-based reasoning tasks on one day, not as a fixed label.",
        ],
      },
      {
        heading: "For organizations",
        paragraphs: [
          "Organizations that invite candidates receive their score and report. A score is one signal, and decisions about people should not be automated by a score.",
          "Use results alongside other evidence, such as interviews, work samples and references, and be ready to explain to candidates how results are used.",
        ],
      },
      {
        heading: "Service provided as is",
        paragraphs: [
          "The service is provided as is. Total liability is capped at the amount you paid in the previous 12 months or USD 100, whichever is greater. The full wording, and any limits on it, are in the Terms at /terms.",
          "If a test fails because of a platform issue, the credit is restored automatically; if it is not, email support@myiqchecker.com with your test ID.",
        ],
      },
      {
        heading: "Educational content",
        paragraphs: [
          "Articles and guides on this site are general information about reasoning, testing and the product. They are not professional, medical or legal advice. For legal questions about the service, contact legal@myiqchecker.com.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can I use my report as a diagnosis?",
        a: "No. Reports are informational and not a clinical or diagnostic assessment.",
      },
      {
        q: "Can an employer rely on my score alone?",
        a: "They should not. A score is one signal, and decisions about people should not be automated by a score.",
      },
      {
        q: "What if I think my score is wrong?",
        a: "A single attempt can be affected by fatigue, stress or interruptions. You can retake with new randomized questions using another credit, or contact support@myiqchecker.com if you suspect a technical problem.",
      },
    ],
    related: ["/terms-of-service", "/legal/terms-summary", "/legal/accessibility", "/legal"],
    cta: "individual",
    sourceNote: "Summary of live /terms and /how-it-works",
  },
  {
    path: "/legal/licenses",
    navLabel: "Licenses",
    title: "Licences and intellectual property",
    metaTitle: "Licences, Ownership and Third-Party Software",
    metaDescription:
      "Who owns the questions, algorithms and report templates, what your personal report licence allows, and how to request third-party software notices.",
    eyebrow: "Legal · Licences",
    intro:
      "This page explains who owns what on MyIQChecker and what you are allowed to do with your report. " +
      TERMS_PREVAILS,
    layout: "policy",
    keyPoints: [
      "Questions, algorithms and templates belong to MyIQChecker",
      "Personal, non-transferable licence to view your report",
      "No resale or sublicensing without a written agreement",
      "Third-party notices available on request",
    ],
    sections: [
      {
        heading: "What MyIQChecker owns",
        paragraphs: [
          "The test items, scoring algorithms and report templates belong to MyIQChecker. They are the core of the assessment, and protecting them keeps results fair for everyone.",
          "That is also why the Terms ask you never to record or share the questions, and not to scrape, reverse-engineer or probe the service without permission.",
        ],
      },
      {
        heading: "Your report licence",
        paragraphs: [
          "You get a personal, non-transferable licence to view your own report. You can download it and keep it for your own use.",
          "Reports are informational and not a clinical or diagnostic assessment, whatever use you put them to.",
        ],
      },
      {
        heading: "Commercial use",
        paragraphs: [
          "Reselling or sublicensing access is not allowed without a written commercial agreement. If you want to offer the assessment to clients or bundle it with your own services, contact sales@myiqchecker.com.",
          "Organizations buying pooled credits use them under the Terms; anything beyond that, such as reselling access, needs a separate written agreement.",
        ],
      },
      {
        heading: "Third-party software",
        paragraphs: [
          "Like most web services, MyIQChecker is built with third-party and open-source software. A list of those components and their licences is not currently published on this site.",
          "If you need the notices, for example for a procurement review, email legal@myiqchecker.com and they will be supplied on request, or published here when available.",
        ],
      },
      {
        heading: "Reporting misuse",
        paragraphs: [
          "If you find test questions or report templates shared online, or believe your own content has been used without permission, email legal@myiqchecker.com with a link and a short description.",
        ],
        bullets: [
          "Where the content appears",
          "What it is and why you believe it is unauthorised",
          "How to contact you",
        ],
      },
    ],
    faqs: [
      {
        q: "Can I post my report on social media?",
        a: "Your report licence is personal and non-transferable. Sharing your own result is your choice, but you must never share the test questions. Ask legal@myiqchecker.com if you are unsure.",
      },
      {
        q: "Can I use MyIQChecker questions in my own course?",
        a: "No. The items belong to MyIQChecker, and resale or sublicensing requires a written commercial agreement.",
      },
      {
        q: "Where are the open-source licences?",
        a: "They are not currently published. Email legal@myiqchecker.com to request them.",
      },
    ],
    related: ["/terms-of-service", "/legal/terms-summary", "/legal/notices", "/legal"],
    cta: "individual",
    sourceNote: "Summary of live /terms",
  },
  {
    path: "/legal/data-processing-agreement",
    navLabel: "Data Processing Agreement",
    title: "Data Processing Agreement (DPA)",
    metaTitle: "Data Processing Agreement for Organizations",
    metaDescription:
      "What a data processing agreement covers for organizations testing candidates, what the Privacy Policy already says, and how to request the DPA text.",
    eyebrow: "Legal · Organizations",
    intro:
      "Organizations that invite candidates often need a data processing agreement before they start. This page explains what a DPA typically covers and what is already published, and how to request the agreement. The binding DPA text is supplied on request from legal@myiqchecker.com.",
    layout: "policy",
    keyPoints: [
      "DPA text supplied on request from legal@",
      "Data in the EU (Frankfurt) or India (Mumbai)",
      "AES-256 at rest, TLS 1.3 in transit",
      "Sub-processors for payments, email and error monitoring",
      "Results 5 years, logs 30 days",
    ],
    sections: [
      {
        heading: "What a DPA is",
        paragraphs: [
          "A data processing agreement sets out how a service handles personal data on behalf of a customer. For an assessment platform, that usually means candidate data: names, emails, answers and scores.",
          "A DPA typically covers the subject matter and duration of processing, the types of data and people involved, security measures, sub-processors, international transfers, assistance with data subject requests, breach notification and what happens to data at the end of the contract.",
        ],
      },
      {
        heading: "What is already published",
        paragraphs: ["The Privacy Policy at /privacy already commits to several points a DPA would address:"],
        bullets: [
          "Storage in the EU (Frankfurt) or India (Mumbai), depending on where the account was created",
          "AES-256 encryption at rest and TLS 1.3 in transit, including backups",
          "Sharing only with sub-processors for payments, email and error monitoring",
          "Test results kept 5 years, logs 30 days, payment records 7 years",
          "No sale of personal data and no training of third-party AI models on answers or scores",
        ],
      },
      {
        heading: "How to request the DPA",
        paragraphs: [
          "The DPA text is not published on this site. Email legal@myiqchecker.com from your organization's Owner account, or with the Owner's agreement, and include your organization name and expected candidate volume.",
          "Ask at the same time for anything else your review needs, such as the list of named sub-processors or security information. Teams above 500 candidates can also discuss requirements with sales@myiqchecker.com.",
        ],
      },
      {
        heading: "Candidate rights",
        paragraphs: [
          "Candidates can ask to access, export, correct or delete their data, or withdraw consent, through privacy@myiqchecker.com, which replies within 30 days. Because your organization receives the score and report, candidates may also come to you directly.",
          "Agree in advance how such requests will be handled between your team and the service, and record it as part of your DPA discussion.",
        ],
      },
      {
        heading: "Your responsibilities as an organization",
        paragraphs: [
          "Tell candidates who will see their results and why. Give the Staff role only to people who need it, review the audit log, and store downloaded reports securely in your own systems.",
          "A score is one signal, and decisions about people should not be automated by a score. Make sure your own policies on how long you keep candidate reports are clear, as these are separate from the service's retention periods.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can I download the DPA?",
        a: "Not from this site. The DPA is supplied on request from legal@myiqchecker.com.",
      },
      {
        q: "Who are the sub-processors?",
        a: "The Privacy Policy says sub-processors handle payments, email and error monitoring, but does not name them. Ask legal@myiqchecker.com or privacy@myiqchecker.com for the list.",
      },
      {
        q: "Can we choose the data region?",
        a: "The Privacy Policy says data is stored in the EU (Frankfurt) or India (Mumbai) depending on where the account was created. Ask privacy@myiqchecker.com about your account's region before inviting candidates.",
      },
      {
        q: "Does the DPA change the Privacy Policy?",
        a: "The Privacy Policy at /privacy continues to apply. How a signed DPA interacts with it will be set out in the agreement itself.",
      },
    ],
    related: ["/privacy-policy", "/legal/privacy-summary", "/legal/data-retention", "/legal/your-data-rights", "/legal/notices"],
    cta: "individual",
    sourceNote: "Based on live /privacy and /for-organizations; DPA text not published",
  },
];
