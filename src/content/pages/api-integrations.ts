import type { ContentPage } from "../types";

const DOCS_NOTE =
  "Detailed technical documentation is not published on the website. It is provided on request to organizations that are approved for API access, through sales@myiqchecker.com.";

const basePages: ContentPage[] = [
  {
    slug: "api-overview",
    title: "The MyIQChecker REST API: an overview",
    metaTitle: "REST API Overview for Organizations",
    metaDescription:
      "What the MyIQChecker REST API is for, who it serves, which events it pairs with and how organizations request the technical documentation through sales.",
    eyebrow: "API & integrations",
    intro:
      "Organizations that assess candidates at volume often want results to land in their own systems instead of being copied out of a dashboard. MyIQChecker offers a REST API and webhooks for exactly that purpose. This page explains what they are for, in plain language.",
    layout: "feature",
    keyPoints: [
      "A REST API and webhooks are available to organizations",
      "Webhook events cover test completion, refunds and transfers",
      "The site describes API access as part of a \"Pro tier\"",
      "Technical documentation is provided on request, not published",
    ],
    sections: [
      {
        heading: "What the API is for",
        paragraphs: [
          "The organization dashboard already handles credit pools, CSV bulk invites, magic-link testing, branded reports, roles and an audit log. The API exists for teams that want the outcome of that work to flow into the tools they already run, such as an applicant tracking system, a learning platform or a business-intelligence workspace.",
          "In other words, the API is a way to move results and account events out of MyIQChecker and into your own workflow. It does not change how the test is taken, how it is scored or what the 10-page report contains.",
        ],
      },
      {
        heading: "How the API and webhooks fit together",
        paragraphs: [
          "An API is something your systems contact when they need information. Webhooks work the other way round: MyIQChecker notifies your systems when something happens. The live site names three webhook events: a test being completed, a refund, and a credit transfer.",
          "Most integrations use both ideas together. A notification tells your system that something changed, and your system then records or acts on it according to your own rules.",
        ],
      },
      {
        heading: "What we deliberately do not publish here",
        paragraphs: [
          "You will not find endpoint lists, authentication methods, parameters, payload formats or code samples on this website. None of these are published publicly. " + DOCS_NOTE,
          "Keeping these details out of public pages means the documentation you receive is current and matched to your account, rather than a snapshot that may have drifted.",
        ],
      },
      {
        heading: "Who should consider it",
        paragraphs: [
          "The API is most useful when you run assessments regularly and already have a system of record for candidates or learners. If you invite a handful of people now and then, the dashboard and the PDF reports are usually enough.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can I read the API documentation before talking to sales?",
        a: "No. The documentation is not public. Write to sales@myiqchecker.com describing your use case and it is shared once access is arranged.",
      },
      {
        q: "Do individuals get API access?",
        a: "The API and webhooks are described as organization features. Individual test-takers use their account and PDF report instead.",
      },
    ],
    related: ["/api-integrations/webhooks-overview", "/api-integrations/api-access-pro-tier", "/for-organizations"],
    cta: "organization",
    sourceNote: "Live /for-organizations page (REST API and webhooks, events, \"Pro tier\"); feature inventory confirms no endpoint or authentication docs are published.",
  },
  {
    slug: "webhooks-overview",
    title: "Webhooks: getting notified when something happens",
    metaTitle: "Webhooks Overview: Event Notifications",
    metaDescription:
      "A plain-language guide to MyIQChecker webhooks: what an event notification is, the three events available to organizations, and how to plan for them.",
    eyebrow: "API & integrations",
    intro:
      "A webhook is a notification that MyIQChecker sends to a system you control when a specific event occurs. Instead of checking the dashboard repeatedly, your tools hear about changes as they happen.",
    layout: "article",
    sections: [
      {
        heading: "The idea in one paragraph",
        paragraphs: [
          "Think of a webhook as a doorbell rather than a window. Polling means looking out of the window every few minutes to see whether anyone has arrived. A webhook rings the bell when someone does. For an organization running many assessments, that difference saves effort and keeps records up to date.",
        ],
      },
      {
        heading: "The three events",
        paragraphs: [
          "The live site lists three webhook events for organizations. Each has its own page in this section explaining what it means for your records.",
        ],
        bullets: [
          "Test completion: a candidate has finished an attempt and a result exists.",
          "Refund: credits have been refunded under the refund policy.",
          "Transfer: credits have moved between organizations.",
        ],
      },
      {
        heading: "What your side needs",
        paragraphs: [
          "To receive webhooks you need a system that can accept incoming notifications and someone who owns what happens next. That might be a small internal service, an automation layer your IT team already runs, or a feature of the platform you want results to reach.",
          "The exact delivery format, security measures and configuration steps are part of the technical documentation, which is not published on this website. It is provided on request to organizations with API access.",
        ],
      },
      {
        heading: "Designing for real-world delivery",
        paragraphs: [
          "Whatever the technical details, sound integrations share a few habits. They record each notification they receive, they tolerate receiving the same event more than once, and they can catch up if their own system was offline for a while. Your developers will recognise these as general good practice for any event-driven integration.",
          "It also helps to decide in advance who is alerted when notifications stop arriving, so a quiet failure does not go unnoticed for weeks.",
        ],
      },
    ],
    related: ["/api-integrations/test-completion-event", "/api-integrations/refund-event", "/api-integrations/transfer-event"],
    cta: "organization",
    sourceNote: "Live /for-organizations page lists webhooks and the three events; delivery details are not published, so general integration practice is described as educational.",
  },
  {
    slug: "test-completion-event",
    title: "The test-completion event",
    metaTitle: "Test-Completion Webhook Event Explained",
    metaDescription:
      "What the test-completion webhook event signals, what a finished attempt means for your records, and how teams typically use it without automating decisions.",
    eyebrow: "Webhook events",
    intro:
      "The test-completion event tells your system that a candidate has finished an attempt. It is the event most organizations care about first, because it marks the moment a result and report exist.",
    layout: "feature",
    keyPoints: [
      "Fires when a candidate finishes an assessment",
      "Marks the point where a result and branded report exist",
      "Useful for updating candidate status in your own tools",
      "Should inform people, not replace human judgement",
    ],
    sections: [
      {
        heading: "What has happened when it fires",
        paragraphs: [
          "Candidates invited by an organization reach the test through a magic link and do not need an account. When they finish, their attempt is scored on the published scale (mean 100, standard deviation 15) and a report is produced carrying your organization's logo and colours.",
          "The completion event is the signal that this has happened. Your system can then mark the candidate as finished, notify a recruiter or educator, or record the result alongside other information you hold.",
        ],
      },
      {
        heading: "Typical uses",
        paragraphs: ["Teams use the completion event for practical housekeeping rather than decisions."],
        bullets: [
          "Moving a candidate from \"invited\" to \"assessed\" in an applicant tracking system",
          "Telling the hiring manager or course lead that a report is ready to review",
          "Closing a reminder sequence so finished candidates stop receiving nudges",
          "Feeding completion counts into a cohort dashboard",
        ],
      },
      {
        heading: "Keep humans in the loop",
        paragraphs: [
          "An IQ score is one signal. It does not measure creativity, social skills, motivation or domain knowledge, and a single attempt can be affected by fatigue, stress or a poor connection. MyIQChecker reports are informational and are not a clinical assessment.",
          "For that reason we recommend against wiring the completion event into automatic accept or reject rules. Use it to route the result to a person who considers it alongside everything else.",
        ],
      },
      {
        heading: "Technical details",
        paragraphs: [DOCS_NOTE],
      },
    ],
    related: ["/api-integrations/webhooks-overview", "/api-integrations/sending-results-to-your-tools", "/results/composite-iq-score"],
    cta: "organization",
    sourceNote: "Live /for-organizations (test completion event, magic links, branded reports) and /science (scale); responsible-use guidance from site disclaimers.",
  },
  {
    slug: "refund-event",
    title: "The refund event",
    metaTitle: "Refund Webhook Event for Organizations",
    metaDescription:
      "How the refund webhook event helps finance and operations teams keep credit records aligned with MyIQChecker's refund policy for organization credit pools.",
    eyebrow: "Webhook events",
    intro:
      "The refund event lets your systems know when credits have been refunded. It is mainly of interest to finance, procurement and anyone who reconciles credit balances outside the dashboard.",
    layout: "article",
    sections: [
      {
        heading: "Why a refund needs its own signal",
        paragraphs: [
          "If you mirror your credit pool in a spreadsheet, finance system or internal dashboard, a refund changes the numbers. Without a notification, someone has to notice the change and update records by hand. The refund event removes that step.",
        ],
      },
      {
        heading: "What the refund policy says",
        paragraphs: [
          "The /refund page is the authoritative source. In summary, organizations can request a pro-rata refund of unused pool credits within 90 days. Credits reserved for a candidate who never takes the test return to the pool after 8 days, and a failed test or platform issue restores the credit automatically. Refunds are handled by billing@myiqchecker.com and processed within 7 business days.",
          "Note the difference between a refund and a credit simply returning to the pool. A returned reservation keeps the credit in your pool; a refund returns money for unused credits.",
        ],
      },
      {
        heading: "How teams use it",
        paragraphs: [
          "Common uses include updating the remaining-credit figure in an internal budget tracker, adding an entry to a finance reconciliation log, and alerting the account owner that a refund has completed. Because only the Owner role has billing access in the dashboard, it is sensible to route refund notifications to the same people.",
        ],
      },
      {
        heading: "Technical details",
        paragraphs: [DOCS_NOTE],
      },
    ],
    related: ["/refund-policy", "/api-integrations/transfer-event", "/api-integrations/webhooks-overview"],
    cta: "organization",
    sourceNote: "Live /for-organizations (refund event, Owner billing role) and /refund (90-day pro-rata, 8-day return, 7 business days).",
  },
  {
    slug: "transfer-event",
    title: "The transfer event",
    metaTitle: "Credit Transfer Webhook Event Explained",
    metaDescription:
      "Understand the transfer webhook event: how organization-to-organization credit transfers work and why your systems may want to hear about them right away.",
    eyebrow: "Webhook events",
    intro:
      "Organizations can send credits to one another. The transfer event tells your systems when such a movement happens, so balances recorded elsewhere stay accurate.",
    layout: "steps",
    steps: [
      { title: "Owner starts a transfer", text: "An organization owner sends credits to another organization by entering that organization owner's email address." },
      { title: "A token secures it", text: "The transfer uses a token and carries no fee." },
      { title: "The recipient accepts or declines", text: "If the transfer is declined, the credits return to the sender." },
      { title: "Your systems are notified", text: "The transfer event lets connected tools update balances and logs without manual checks." },
    ],
    sections: [
      {
        heading: "When transfers happen",
        paragraphs: [
          "Transfers are useful when a group runs several organizations, for example separate business units or partner teams, and wants to move unused capacity to where it is needed. Credits never expire, so moving them is often better than leaving them idle.",
          "Transfers between organizations are refundable within 7 days, according to the site.",
        ],
      },
      {
        heading: "Why notify your systems",
        paragraphs: [
          "If you track credit budgets per team or campaign outside MyIQChecker, a transfer changes those budgets on both sides. A notification lets each side update its records promptly and gives finance a dated trail to match against the audit log in the dashboard.",
        ],
      },
      {
        heading: "Good practice",
        paragraphs: [
          "Decide who owns transfer records on each side. Make sure the people receiving notifications are the same people who hold the Owner role, since owners are the ones who start transfers and manage billing.",
        ],
      },
      {
        heading: "Technical details",
        paragraphs: [DOCS_NOTE],
      },
    ],
    related: ["/api-integrations/refund-event", "/api-integrations/webhooks-overview", "/for-organizations"],
    cta: "organization",
    sourceNote: "Live /for-organizations: transfer event, owner-email transfers, token, no fee, returned if declined, refundable within 7 days.",
  },
  {
    slug: "sending-results-to-your-tools",
    title: "Sending results to your ATS, LMS or BI tool",
    metaTitle: "Sending Assessment Results to Your Own Tools",
    metaDescription:
      "Conceptual guide to pushing MyIQChecker results into an applicant tracking system, learning platform or business-intelligence tool, and what to plan first.",
    eyebrow: "Integration patterns",
    intro:
      "The site describes the API as a way to push results into an ATS, LMS or BI tool. This page explains what each of those destinations is typically used for and what to think about before connecting them. We do not name or endorse specific vendors.",
    layout: "article",
    sections: [
      {
        heading: "Applicant tracking systems",
        paragraphs: [
          "Recruiting teams usually want a candidate's status and a link to, or summary of, the result attached to the candidate record they already use. The aim is fewer tabs, not automated decisions. The score should sit next to interviews, work samples and references, where a person weighs it.",
        ],
      },
      {
        heading: "Learning management systems",
        paragraphs: [
          "Educators and training teams may want to record that a learner completed an assessment, or to compare cohorts over time. Keep in mind that test-takers must be at least 13, and under-18s need parental consent. MyIQChecker does not offer a school product, so treat any education use as an organization account like any other.",
        ],
      },
      {
        heading: "Business-intelligence tools",
        paragraphs: [
          "Analytics teams often want aggregate views: completion rates per campaign, how quickly invited candidates take the test, or how credit usage tracks against budget. Aggregates are usually more appropriate here than individual-level data, which keeps exposure of personal information low.",
        ],
      },
      {
        heading: "Questions to settle first",
        paragraphs: ["Whatever the destination, agree on these before anyone writes code."],
        bullets: [
          "Which fields does the destination actually need?",
          "Who in your organization may see individual results there?",
          "How long will the destination keep the data, and does that match your own policies?",
          "Who maintains the connection when either system changes?",
        ],
      },
      {
        heading: "Getting the details",
        paragraphs: [DOCS_NOTE],
      },
    ],
    related: ["/api-integrations/planning-an-integration", "/api-integrations/security-and-data-handling", "/api-integrations/test-completion-event"],
    cta: "organization",
    sourceNote: "Live /for-organizations (\"push results to an ATS, LMS or BI tool\"); age rules from /terms. Destination descriptions are educational; no partners named.",
  },
  {
    slug: "planning-an-integration",
    title: "Planning an integration: a checklist for your team",
    metaTitle: "Integration Planning Checklist for Teams",
    metaDescription:
      "A practical checklist for planning a MyIQChecker integration inside your organization: goals, owners, data scope, testing, monitoring and change handling.",
    eyebrow: "Integration patterns",
    intro:
      "Most integration problems are planning problems. Before you request API access, work through this checklist with the people who will build, own and use the connection.",
    layout: "steps",
    steps: [
      { title: "Write down the goal", text: "One or two sentences on what should happen automatically, and why the dashboard alone is not enough." },
      { title: "Name an owner", text: "Pick a person responsible for the integration after launch, not only during the build." },
      { title: "Choose the events", text: "Decide which of the three events matter to you: test completion, refund and transfer." },
      { title: "Limit the data", text: "List the fields each destination needs and leave out everything else." },
      { title: "Plan testing", text: "Agree how you will check the integration before real candidates flow through it." },
      { title: "Plan monitoring", text: "Decide how you will notice if notifications stop or records fall out of step." },
    ],
    sections: [
      {
        heading: "Involve the right people early",
        paragraphs: [
          "A good integration usually needs someone from the team that uses the results (HR, recruiting or learning), someone technical, and someone who understands your privacy obligations. If billing events are involved, include the account Owner, since only that role has billing access.",
        ],
      },
      {
        heading: "Decide what stays manual",
        paragraphs: [
          "Not everything needs automating. Reviewing a report, discussing it with a candidate and making a decision are human steps and should stay that way. Automation works best for status updates, notifications and record-keeping.",
        ],
      },
      {
        heading: "Plan for change",
        paragraphs: [
          "Systems on both sides evolve. Keep a short internal note describing what the integration does, where it runs and who to call. When either side changes, that note saves hours.",
        ],
      },
      {
        heading: "Then request access",
        paragraphs: [
          "With the checklist done, write to sales@myiqchecker.com with your goal and expected volume. Detailed technical documentation is provided on request; it is not published on the website.",
        ],
      },
    ],
    related: ["/api-integrations/api-access-pro-tier", "/api-integrations/security-and-data-handling", "/api-integrations/api-vs-bulk-csv-invites"],
    cta: "organization",
    sourceNote: "Educational checklist; product facts (three events, Owner billing role, sales@ contact) from live /for-organizations and /contact.",
  },
  {
    slug: "security-and-data-handling",
    title: "Security and data handling for integrators",
    metaTitle: "Security and Data Handling for Integrators",
    metaDescription:
      "What MyIQChecker states about encryption, data regions and retention, and the responsibilities your team takes on once results leave the platform.",
    eyebrow: "Integration patterns",
    intro:
      "When results flow into your systems, protecting them becomes partly your job. This page sets out what MyIQChecker states about its own safeguards and what integrators should consider on their side.",
    layout: "feature",
    keyPoints: [
      "AES-256 encryption at rest and TLS 1.3 in transit",
      "Data region-pinned to the EU (Frankfurt) or India (Mumbai)",
      "Results kept for 5 years; logs for 30 days",
      "Security questions go to security@myiqchecker.com",
    ],
    sections: [
      {
        heading: "What MyIQChecker states",
        paragraphs: [
          "The site states that data is encrypted with AES-256 at rest and TLS 1.3 in transit, that the platform is \"GDPR-ready\", and that data is stored in the EU (Frankfurt) or India (Mumbai). Results are kept for 5 years, logs for 30 days and payment records for 7 years. Personal data is not sold, and individual answers are not used to train third-party AI models.",
        ],
      },
      {
        heading: "Your responsibilities once data leaves",
        paragraphs: [
          "Copies of results inside your ATS, LMS or analytics tool are governed by your own policies. Consider whether your retention periods, access controls and data location rules are consistent with what candidates were told when they took the test.",
        ],
        bullets: [
          "Store only the fields you need",
          "Restrict who can view individual scores",
          "Keep credentials for the integration out of shared documents and code repositories",
          "Delete copies when your own retention period ends",
        ],
      },
      {
        heading: "Candidate transparency",
        paragraphs: [
          "Candidates invited by an organization have their score and report shared with that organization. If you move results onward into other systems, tell candidates in your own privacy notice. Be clear that the report is informational and not a clinical assessment.",
        ],
      },
      {
        heading: "Where to ask",
        paragraphs: [
          "Technical security details for the API are part of the documentation provided on request. For security questions write to security@myiqchecker.com; for data-protection questions write to privacy@myiqchecker.com, which aims to reply within 30 days.",
        ],
      },
    ],
    related: ["/privacy-policy", "/results/result-privacy-and-retention", "/api-integrations/planning-an-integration"],
    cta: "organization",
    sourceNote: "Live /privacy and /security statements (encryption, regions, retention, no sale of data) and /contact addresses.",
  },
  {
    slug: "api-access-pro-tier",
    title: "API access and the Pro tier",
    metaTitle: "How to Request API Access (Pro Tier)",
    metaDescription:
      "How organizations request MyIQChecker API and webhook access, described on the site as a Pro tier feature, and what to include when you contact sales.",
    eyebrow: "Getting access",
    intro:
      "The live site lists the REST API and webhooks under a \"Pro tier\". Access is arranged through the sales team rather than switched on from the dashboard, and pricing for it is not published.",
    layout: "faq",
    sections: [
      {
        heading: "How access works",
        paragraphs: [
          "Write to sales@myiqchecker.com. The team will discuss your use case, confirm whether API access fits, and share the technical documentation once access is arranged. Office hours are Monday to Friday, 9:00 to 18:00 IST.",
          "We do not publish prices or a plan list for API access on this website. Any terms are agreed directly with sales.",
        ],
      },
      {
        heading: "What to include in your email",
        paragraphs: ["A short, specific message speeds things up."],
        bullets: [
          "Your organization name and the account Owner's email",
          "What you want to connect (for example an ATS, LMS or BI tool, described generically)",
          "Which events you need: test completion, refund, transfer",
          "Roughly how many candidates you assess per month",
          "A technical contact on your side",
        ],
      },
      {
        heading: "Larger programmes",
        paragraphs: [
          "Organizations assessing more than 500 candidates can also discuss custom pricing, SSO and white-label options with sales. These are arranged case by case.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is there a self-serve way to switch on the API?",
        a: "Not according to the live site. API access is requested through sales@myiqchecker.com.",
      },
      {
        q: "Can I see the documentation first to judge effort?",
        a: "The documentation is not published publicly. Sales can talk through scope with your technical contact before access is arranged.",
      },
      {
        q: "Does API access change how candidates take the test?",
        a: "No. Candidates still receive a magic link, take the same picture-based test and receive the same branded report.",
      },
    ],
    related: ["/api-integrations/api-overview", "/contact", "/api-integrations/planning-an-integration"],
    cta: "organization",
    sourceNote: "Live /for-organizations (\"Pro tier\", 500+ candidates via sales) and /contact (sales@, hours). No pricing or plans invented.",
  },
  {
    slug: "api-vs-bulk-csv-invites",
    title: "API or bulk CSV invites: which should you use?",
    metaTitle: "API vs Bulk CSV Invites: When to Use Which",
    metaDescription:
      "Compare the dashboard's CSV bulk invites with an API integration so your organization picks the simplest approach that fits its assessment volume and tools.",
    eyebrow: "Choosing an approach",
    intro:
      "Many organizations never need the API. CSV bulk invites in the dashboard already handle large cohorts. This page helps you decide whether an integration is worth the effort.",
    layout: "article",
    sections: [
      {
        heading: "What CSV bulk invites already do",
        paragraphs: [
          "From the dashboard you upload a CSV of candidates, and each receives a magic-link email. Candidates do not need an account. Each invite reserves a credit, which returns to the pool if the candidate has not taken the test within 8 days. Staff can follow progress, view branded reports and manage cohorts, and every action appears in the audit log.",
        ],
      },
      {
        heading: "When CSV is the right choice",
        paragraphs: ["CSV invites are usually enough when most of these are true."],
        bullets: [
          "You assess in batches, such as a hiring round or a course intake",
          "Results are reviewed by people inside the dashboard or from the PDF reports",
          "You have no system that needs results automatically",
          "You want to start this week without technical work",
        ],
      },
      {
        heading: "When the API is worth it",
        paragraphs: ["An integration starts to pay off when several of these apply."],
        bullets: [
          "Assessments run continuously rather than in batches",
          "Results must appear in another system of record without copying",
          "Finance needs refunds and transfers reflected automatically",
          "You have a technical owner who will maintain the connection",
        ],
      },
      {
        heading: "A sensible path",
        paragraphs: [
          "Start with CSV invites. After a few cycles you will know exactly what you copy by hand and where it goes, which is the best possible brief for an integration. When you are ready, contact sales@myiqchecker.com; detailed technical documentation is provided on request.",
        ],
      },
    ],
    related: ["/for-organizations", "/api-integrations/api-access-pro-tier", "/api-integrations/planning-an-integration"],
    cta: "organization",
    sourceNote: "Live /for-organizations: CSV bulk invites, magic links, 8-day reservation return, roles, audit log, API and webhooks.",
  },
];

const EXTRA: Record<string, ContentPage["sections"]> = {
  "webhooks-overview": [
    {
      heading: "Choosing which events to act on",
      paragraphs: [
        "Not every organization needs all three events. A recruiting team may only care about test completion, because that is the moment a candidate's status changes. A finance or procurement team may care mostly about refunds and transfers, because those change the credit balance it reports on. Deciding this up front keeps the integration small and easier to maintain.",
        "It is also worth deciding what should not happen automatically. A notification is a prompt to update a record or tell a person; it is not a reason to take a decision about a candidate. Reports are informational and are not a clinical assessment, so a human should always review results before anything consequential happens.",
      ],
    },
  ],
  "test-completion-event": [
    {
      heading: "Completion versus abandoned invitations",
      paragraphs: [
        "Not every invitation ends in a completed test. If a candidate has not taken the test within 8 days, the credit reserved for them returns to your organization's pool. That return is not a completion, so your records should be able to show candidates who were invited but never finished, and keep them separate from those who did.",
        "Many teams keep three simple statuses in their own tools: invited, completed and expired. The completion event moves a candidate to the second; your own follow-up rules decide whether to re-invite anyone who reaches the third. The dashboard and audit log remain the reference if records ever disagree.",
      ],
    },
  ],
  "refund-event": [
    {
      heading: "Reconciling with the dashboard",
      paragraphs: [
        "Even with notifications in place, it helps to reconcile your own records against the dashboard on a regular schedule, for example monthly. The audit log and activity feed show what happened inside your organization, and comparing them with your finance records catches anything a connection may have missed while your own systems were offline.",
        "Keep in mind the different timelines involved. A refund request is handled by billing@myiqchecker.com and processed within 7 business days, while a reserved credit simply returns to the pool after 8 days if a candidate does not take the test. Treating those as separate kinds of entry in your records avoids double counting.",
        "If anything about a refund looks wrong, the Owner should contact billing directly rather than rely on an automated record alone.",
      ],
    },
  ],
  "transfer-event": [
    {
      heading: "Records on both sides",
      paragraphs: [
        "A transfer involves two organizations, and each keeps its own books. The sending side sees credits leave its pool; the receiving side sees them arrive once accepted. If both organizations mirror balances in other tools, each needs its own way of recording the change, and each should agree internally on who confirms that the figures match.",
        "Declines and the 7-day refund window are the cases most likely to confuse records. A declined transfer returns credits to the sender, and a refunded transfer reverses the movement. Logging the date and the counterparty for every transfer makes these situations easy to trace later, and the audit log in the dashboard provides the authoritative history if questions arise.",
        "Because transfers are started by owners using an owner's email address, it is sensible to limit transfer notifications to people with the same responsibility.",
      ],
    },
  ],
  "sending-results-to-your-tools": [
    {
      heading: "Aggregate or individual data?",
      paragraphs: [
        "A useful rule is to send the least detailed data that still answers your question. A hiring manager may need an individual result next to a candidate's record. A leadership dashboard almost never does; completion counts and credit usage by campaign are usually enough. Choosing aggregates where possible reduces who can see personal results and simplifies your privacy notice.",
        "Remember that candidates are told their score and report are shared with the inviting organization. Moving results onward into other tools is your organization's decision, so make sure your own notice to candidates covers it and that retention in each destination is no longer than you need.",
      ],
    },
  ],
  "planning-an-integration": [
    {
      heading: "Common pitfalls to avoid",
      paragraphs: [
        "Integrations tend to fail in predictable ways. A project starts without a clear owner and quietly stops working when a colleague changes role. Data flows into a destination that nobody checks. Or an automation is extended, step by step, until it is effectively making decisions that should belong to a person.",
        "A short review three months after launch helps catch these problems. Ask whether the integration still saves time, whether the right people still receive notifications, and whether the data held in each destination is still needed. If the answer to any of these is no, simplify before adding anything new.",
        "Finally, keep the dashboard in your team's routine. Credit pools, cohorts, roles and the audit log all live there, and they remain the reference point if records elsewhere disagree.",
      ],
    },
  ],
  "security-and-data-handling": [
    {
      heading: "Handling incidents and questions",
      paragraphs: [
        "Agree internally what happens if you suspect a problem, such as credentials for the integration being exposed or results appearing somewhere they should not. Typical steps are to stop the connection, notify your own security contact, and write to security@myiqchecker.com so the issue can be looked at from both sides.",
        "Logs on the MyIQChecker side are kept for 30 days, so reporting promptly matters. Keep your own records of when the integration was changed and by whom; combined with the audit log in the dashboard, that history makes it much easier to work out what happened and to reassure candidates if needed.",
      ],
    },
  ],
  "api-access-pro-tier": [
    {
      heading: "What happens after you write in",
      paragraphs: [
        "Expect a conversation rather than a form. Sales will want to understand what you assess, how often, and which systems you hope to connect. Having your technical contact ready to join a call usually shortens the process, and replies follow the Monday to Friday office hours.",
        "Once access is arranged, the technical documentation is shared with your team. Until then, you can keep using every dashboard feature: credit pools, CSV bulk invites, magic links, branded reports, roles and the audit log all work without the API, so there is no need to pause assessments while access is discussed.",
        "If it turns out that your needs are met by the dashboard alone, that is a perfectly good outcome; many organizations never need an integration.",
      ],
    },
  ],
  "api-vs-bulk-csv-invites": [
    {
      heading: "Costs and effort to weigh",
      paragraphs: [
        "Both approaches use the same credits: one credit per attempt, drawn from a pool that never expires. The difference is in effort. CSV invites need someone to prepare a file and check the dashboard. An integration needs development time up front and someone to maintain it afterwards, but less routine copying once it runs.",
        "A simple test is to estimate how many hours a month your team spends moving results between systems by hand. If that number is small, CSV invites and PDF reports are likely the better choice. If it is large and growing, the conversation with sales is worth having.",
        "Whichever you choose, candidates see the same experience: a magic-link email, no account to create and a report in your organization's colours.",
      ],
    },
  ],
};

const EXTRA_FAQS: Record<string, NonNullable<ContentPage["faqs"]>> = {
  "test-completion-event": [
    { q: "Does completion mean the candidate passed?", a: "No. There is no pass or fail. Completion only means an attempt finished and a result and report exist for your team to review." },
  ],
  "refund-event": [
    { q: "Are individual refunds covered by this event?", a: "The webhook events are described as organization features. Individuals request refunds of unused credits within 30 days through billing@myiqchecker.com, minus a non-recoverable processor fee of about 3%." },
    { q: "Who can request an organization refund?", a: "Billing sits with the Owner role, so the Owner contacts billing@myiqchecker.com. Refunds are processed within 7 business days." },
  ],
  "transfer-event": [
    { q: "Is there a fee to transfer credits?", a: "No. Organization-to-organization transfers carry no fee, use a token for security and can be refunded within 7 days." },
    { q: "Do transferred credits expire?", a: "Organization credits never expire, so credits received by transfer can be used whenever the receiving organization needs them." },
  ],
  "sending-results-to-your-tools": [
    { q: "Which tools are supported?", a: "We do not name integration partners. The API is designed for organizations to connect their own systems; discuss your specific setup with sales@myiqchecker.com." },
    { q: "Can results trigger hiring decisions automatically?", a: "We advise against it. Results are informational and one signal among many, so a person should always review them." },
  ],
  "planning-an-integration": [
    { q: "How long does planning take?", a: "For most teams, working through this checklist takes a meeting or two. The time is well spent, because it becomes the brief for sales and your developers." },
  ],
  "security-and-data-handling": [
    { q: "Where can I read the full privacy policy?", a: "The /privacy page is authoritative. Material changes to it are announced with 14 days' notice." },
    { q: "Are API security details published?", a: "No. They are part of the technical documentation provided on request to organizations with API access." },
  ],
  "api-access-pro-tier": [
    { q: "How quickly will sales reply?", a: "The team works Monday to Friday, 9:00 to 18:00 IST. General enquiries to contact@myiqchecker.com receive a reply within one business day." },
    { q: "Is API access priced publicly?", a: "No. Organization pricing is not published on the website; it is agreed directly with sales." },
  ],
  "api-vs-bulk-csv-invites": [
    { q: "Can I use both approaches?", a: "Yes. Many organizations keep using CSV invites for batch campaigns even after setting up an integration for results and account events." },
    { q: "Do candidates notice any difference?", a: "No. Either way they receive a magic-link email, need no account and take the same picture-based test." },
  ],
};

const MORE_FAQS: Record<string, NonNullable<ContentPage["faqs"]>> = {
  "webhooks-overview": [
    { q: "Do I need webhooks to use MyIQChecker as an organization?", a: "No. Credit pools, bulk invites, branded reports, roles and the audit log all work from the dashboard without any integration." },
  ],
  "sending-results-to-your-tools": [
    { q: "Should candidates be told results are copied to other systems?", a: "Yes. Candidates know their results are shared with the inviting organization; anything beyond that should be covered in your own privacy notice." },
    { q: "Can we send only completion status, not scores?", a: "Deciding which fields each destination receives is part of planning. Discuss your needs with sales when requesting access." },
  ],
  "security-and-data-handling": [
    { q: "Where is our candidates' data stored?", a: "The site states data is region-pinned to the EU (Frankfurt) or India (Mumbai)." },
  ],
  "api-vs-bulk-csv-invites": [
    { q: "Is there a limit on CSV upload size?", a: "No limit is published on the site. For very large programmes above 500 candidates, talk to sales about custom arrangements." },
  ],
};

type Next = { heading: string; paragraph: string; bullets: string[] };

const NEXT: Record<string, Next> = {
  "api-overview": {
    heading: "What to do next",
    paragraph:
      "If you think the API may suit your organization, a little preparation makes the first conversation with sales far more productive. None of these steps require technical work.",
    bullets: [
      "List the systems where assessment results currently get copied by hand",
      "Note which of the three events (completion, refund, transfer) would remove that manual work",
      "Estimate how many candidates you assess per month and whether that is growing",
      "Name an internal owner for the integration after launch",
      "Write to sales@myiqchecker.com with that summary to request access and documentation",
    ],
  },
  "webhooks-overview": {
    heading: "A readiness checklist for webhooks",
    paragraph:
      "Before asking for webhook access, check that your organization can actually act on notifications when they arrive. If several answers are no, the dashboard alone may serve you better for now.",
    bullets: [
      "Is there a system ready to receive notifications and keep a record of them?",
      "Does each event have a named person or team responsible for the follow-up?",
      "Can your side cope if the same notification arrives twice?",
      "Will someone notice if notifications stop arriving altogether?",
      "Have you agreed how often records will be checked against the dashboard?",
    ],
  },
  "test-completion-event": {
    heading: "Planning the follow-up for each completion",
    paragraph:
      "The value of the completion event lies in what your team does next. Agree the follow-up steps before candidates start testing, so every finished attempt is handled consistently and fairly.",
    bullets: [
      "Who reviews the branded report, and within what time frame?",
      "How is the result weighed alongside interviews, work samples and references?",
      "What does the candidate hear from you, and when?",
      "Where is the result stored, and for how long under your own policy?",
      "Who can view individual results in each connected system?",
    ],
  },
  "refund-event": {
    heading: "Checklist for finance teams",
    paragraph:
      "Finance and procurement teams usually own the records a refund affects. A short checklist keeps those records clean.",
    bullets: [
      "Record each refund with its date, the number of credits and the amount returned",
      "Keep refunds separate from reserved credits returning to the pool after 8 days",
      "Keep refunds separate from credits restored automatically after a failed test",
      "Match each entry against the dashboard's audit log at month end",
      "Route any discrepancy to the Owner, who contacts billing@myiqchecker.com",
    ],
  },
  "transfer-event": {
    heading: "Before you transfer credits",
    paragraph:
      "A transfer is simple to start, but a moment of preparation avoids confusion on both sides, especially when budgets are tracked in separate tools.",
    bullets: [
      "Confirm the receiving organization owner's email address exactly",
      "Agree the number of credits and the reason with the other owner in advance",
      "Tell your finance contact so internal budgets can be adjusted",
      "Remember the 7-day window in which a transfer can be refunded",
      "Check the audit log afterwards to confirm the transfer was accepted",
    ],
  },
  "sending-results-to-your-tools": {
    heading: "",
    paragraph:
      "A short data map, written before any development starts, keeps every destination honest about what it holds and why.",
    bullets: [
      "Destination name and the team that owns it",
      "The exact fields it will receive, and why each is needed",
      "Who can see individual results there",
      "How long records are kept before deletion",
    ],
  },
  "planning-an-integration": {
    heading: "Success criteria to agree up front",
    paragraph:
      "It is hard to judge an integration without saying in advance what success looks like. Write down a few measurable outcomes and review them a few months after launch.",
    bullets: [
      "Hours per month no longer spent copying results by hand",
      "Time between a candidate finishing and the right person seeing the report",
      "Number of mismatches found when records are checked against the dashboard",
      "Whether candidate status in your own tools is consistently up to date",
      "Whether the people receiving notifications still find them useful",
    ],
  },
  "security-and-data-handling": {
    heading: "An integrator's security checklist",
    paragraph:
      "These general practices apply to almost any integration that handles personal results. They are not MyIQChecker requirements, but they reflect sensible care for candidate data.",
    bullets: [
      "Limit integration credentials to the people and systems that need them",
      "Rotate credentials when team members with access leave",
      "Keep a written record of where results are copied and why",
      "Apply your retention rules to every copy, not just the main system",
      "Review access to individual results at least once a year",
    ],
  },
  "api-access-pro-tier": {
    heading: "Preparing for the sales conversation",
    paragraph:
      "The more concrete your description, the faster sales can tell you whether API access fits. It also helps to be clear about what you already do in the dashboard and what still feels manual. Bring examples: the systems involved, the people who handle results today, and the volume you expect over the next year. If you are approaching 500 candidates, mention it, since custom pricing, SSO and white-label options are discussed at that scale.",
    bullets: [
      "Current process, step by step",
      "Where time is lost today",
      "Who will own the integration",
    ],
  },
  "api-vs-bulk-csv-invites": {
    heading: "Tips for running CSV invites well",
    paragraph:
      "If CSV invites are the right choice for now, a few habits make campaigns smoother and keep credits working for you rather than sitting reserved.",
    bullets: [
      "Check email addresses carefully before uploading, since magic links go to them directly",
      "Group each upload into a clearly named cohort",
      "Tell candidates in advance that the invitation is coming and how long they have",
      "Follow up before day 8, when reserved credits return to the pool",
      "Review the audit log after each campaign",
    ],
  },
};

function withNext(sections: ContentPage["sections"], n?: Next): ContentPage["sections"] {
  if (!n) return sections;
  if (sections.length < 6) {
    return [...sections, { heading: n.heading, paragraphs: [n.paragraph], bullets: n.bullets }];
  }
  const last = sections[sections.length - 1];
  return [
    ...sections.slice(0, -1),
    {
      ...last,
      paragraphs: last.paragraphs.length < 3 ? [...last.paragraphs, n.paragraph] : last.paragraphs,
      bullets: [...(last.bullets ?? []), ...n.bullets],
    },
  ];
}

export const pages: ContentPage[] = basePages.map((p) => ({
  ...p,
  sections: withNext([...p.sections, ...(EXTRA[p.slug] ?? [])], NEXT[p.slug]),
  faqs: [...(p.faqs ?? []), ...(EXTRA_FAQS[p.slug] ?? []), ...(MORE_FAQS[p.slug] ?? [])],
}));
