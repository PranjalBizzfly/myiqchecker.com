import type { CorpPage } from "./types";

export const pages: CorpPage[] = [
  {
    path: "/ecosystem/developers",
    navLabel: "Developers",
    title: "Developers at MyIQChecker",
    metaTitle: "Developers: Building on MyIQChecker",
    metaDescription:
      "Where developers start with MyIQChecker: the REST API, webhooks, documentation on request, and how integrations connect to the organization dashboard.",
    eyebrow: "Ecosystem · developers.myiqchecker.com",
    intro:
      "Large platforms often run a developer hub at an address like developers.myiqchecker.com. On this site, that hub lives here, and it points you to everything developers need to know about connecting MyIQChecker to their own systems. Today that means the organization REST API, webhooks, and technical documentation that is provided on request.",
    layout: "feature",
    keyPoints: [
      "A REST API and webhooks are available to organizations",
      "Three webhook events are named: test completed, refund and credit transfer",
      "Technical documentation is provided on request, not published openly",
      "API access is described as part of a \"Pro tier\" for organizations",
      "Requests go through sales@myiqchecker.com",
    ],
    sections: [
      {
        heading: "What the developer hub is for",
        paragraphs: [
          "Developers who work with MyIQChecker are usually building one thing: a path for assessment results and account events to move from MyIQChecker into a system their organization already uses. That might be an applicant tracking system, a learning platform or a business-intelligence workspace.",
          "This page gathers the starting points for that work in one place. It does not replace the technical documentation, which is shared with approved organizations, but it explains how the pieces fit together so you can plan before you ask for access.",
        ],
      },
      {
        heading: "Who this area serves",
        paragraphs: [
          "The developer area is aimed at engineers, IT teams and integration partners working on behalf of an organization that uses MyIQChecker. Individual test-takers do not need it; their account and PDF report cover everything they use.",
          "It is also useful for non-technical owners, such as HR operations leads, who need to understand what an integration involves before they bring in a developer.",
        ],
        bullets: [
          "In-house engineers connecting results to an ATS, LMS or BI tool",
          "IT and security teams reviewing how data leaves the platform",
          "Operations leads scoping an integration project",
        ],
      },
      {
        heading: "The building blocks",
        paragraphs: [
          "There are two building blocks. The REST API is something your systems contact when they need information. Webhooks work the other way round: MyIQChecker notifies a system you control when something happens.",
          "The live site names three webhook events: a test being completed, a refund, and a credit transfer between organizations. Each is explained in plain language in the API and integrations section of this site.",
        ],
      },
      {
        heading: "How it connects to the rest of the product",
        paragraphs: [
          "The organization dashboard already handles credit pools, CSV bulk invites, magic-link testing, branded reports, roles and an audit log. The API does not change how the test is taken, how it is scored or what the report contains. It moves the outcome of that work into your own workflow.",
          "Because of that, a good integration starts with the dashboard. Teams that understand how invites, credits and reports behave there find it much easier to decide what they want their systems to receive.",
        ],
      },
      {
        heading: "How to get access today",
        paragraphs: [
          "There is no self-service developer portal on this website. Organizations that want API access write to sales@myiqchecker.com, and technical documentation is provided to organizations approved for access.",
          "Before you write, work through the integration planning checklist in the API and integrations section. It will help you describe what you want to build and who will own it.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is there a public developer portal?",
        a: "Not on this website. Technical documentation is provided on request to organizations approved for API access.",
      },
      {
        q: "Which programming languages are supported?",
        a: "The site does not list SDKs or languages. Ask sales@myiqchecker.com for the technical documentation.",
      },
      {
        q: "Can individuals use the API?",
        a: "No. The API and webhooks are described as organization features.",
      },
    ],
    related: ["/api-integrations", "/api-integrations/webhooks-overview", "/for-organizations", "/ecosystem/docs"],
    cta: "organization",
    sourceNote: "Live /for-organizations page (REST API, webhooks, three events, \"Pro tier\"); /api-integrations content in this repo. No developer portal is published.",
  },
  {
    path: "/ecosystem/docs",
    navLabel: "Docs",
    title: "MyIQChecker documentation",
    metaTitle: "Documentation Hub for MyIQChecker",
    metaDescription:
      "How MyIQChecker documentation is organized: product guides on this site, the science pages, and technical API documentation shared with approved organizations.",
    eyebrow: "Ecosystem · docs.myiqchecker.com",
    intro:
      "Many SaaS companies publish documentation at an address such as docs.myiqchecker.com. MyIQChecker's documentation is split between the guides on this website, which anyone can read, and technical API documentation, which is provided on request to approved organizations. This page explains where each kind of information lives.",
    layout: "feature",
    keyPoints: [
      "Product and test guides are published openly on this site",
      "Science and scoring explanations live under /science",
      "Technical API documentation is provided on request",
      "Policies are in the Privacy Policy, Terms and Refund pages",
      "Questions go to support@myiqchecker.com",
    ],
    sections: [
      {
        heading: "What documentation covers",
        paragraphs: [
          "Documentation for MyIQChecker falls into three groups: how the product works for test-takers and organizations, the science behind the test and its scoring, and the technical details organizations need to integrate the platform with their own systems.",
          "The first two groups are published on this website in plain language. The third is shared privately, because it is only useful to organizations that have been approved for API access.",
        ],
      },
      {
        heading: "Where to find each kind",
        paragraphs: [
          "Rather than a separate documentation site, the guides are organized into sections of this website. Each section has its own index and links to related pages.",
        ],
        bullets: [
          "/platform: how the picture-based test works and what it measures",
          "/science: the reasoning behind the assessment and its scoring",
          "/api-integrations: plain-language guides to the API and webhooks",
          "/for-organizations: dashboard, credit pools and team features",
          "/privacy, /terms and /refund: the policies that govern use",
        ],
      },
      {
        heading: "Technical documentation for integrations",
        paragraphs: [
          "Detailed technical documentation, such as delivery formats and configuration steps, is not published on this website. It is provided on request to organizations approved for API access through sales@myiqchecker.com.",
          "We do not reproduce endpoint lists or authentication details here. If you see such details elsewhere claiming to describe MyIQChecker, confirm them with the team before relying on them.",
        ],
      },
      {
        heading: "Who the docs are for",
        paragraphs: [
          "Individuals preparing for a test will find what they need in the platform and results guides. HR teams, educators and managers will get more from the organization pages. Developers should start with the API section and then request the technical documentation.",
          "Every page notes where its product facts come from, so you can tell the difference between a description of the live product and general educational content.",
        ],
      },
      {
        heading: "Getting help when the docs don't answer",
        paragraphs: [
          "If a guide does not answer your question, write to support@myiqchecker.com. Support hours are Monday to Friday, 9:00 to 18:00 IST.",
          "Billing questions go to billing@myiqchecker.com, privacy questions to privacy@myiqchecker.com and security questions to security@myiqchecker.com.",
        ],
      },
    ],
    faqs: [
      {
        q: "Will docs.myiqchecker.com exist as a separate site?",
        a: "No separate documentation site is live today. The guides on this website serve that purpose.",
      },
      {
        q: "How do I get the API documentation?",
        a: "Write to sales@myiqchecker.com. It is shared with organizations approved for API access.",
      },
      {
        q: "Are the guides kept current?",
        a: "Each page carries a source note describing which live page its product facts come from. If something looks out of date, tell support@myiqchecker.com.",
      },
    ],
    related: ["/platform", "/science", "/api-integrations", "/faq"],
    cta: "learn",
    sourceNote: "Site structure in this repo; /api-integrations states technical docs are provided on request via sales. Contact details from site configuration.",
  },
  {
    path: "/ecosystem/api",
    navLabel: "API",
    title: "The MyIQChecker API",
    metaTitle: "MyIQChecker API: Overview and Access",
    metaDescription:
      "An overview of the MyIQChecker REST API and webhooks for organizations: what they do, the three named events, and how to request access and documentation.",
    eyebrow: "Ecosystem · api.myiqchecker.com",
    intro:
      "On a large platform, the API is often referenced by an address like api.myiqchecker.com. This page is the plain-language home for the MyIQChecker REST API and webhooks, which let organizations move results and account events into their own systems. Access and technical documentation are arranged through sales.",
    layout: "feature",
    keyPoints: [
      "REST API and webhooks for organizations",
      "Webhook events: test completed, refund, credit transfer",
      "Described as part of a \"Pro tier\"",
      "Endpoints and authentication are documented privately",
      "Request access at sales@myiqchecker.com",
    ],
    sections: [
      {
        heading: "What the API does",
        paragraphs: [
          "The MyIQChecker API exists for organizations that assess people regularly and want results to land in a system of record, rather than be copied out of a dashboard by hand.",
          "It is a way to move information out of MyIQChecker. It does not change the test experience, the scoring or the 10-page report that each test-taker receives.",
        ],
      },
      {
        heading: "Webhooks alongside the API",
        paragraphs: [
          "Webhooks complement the API. Instead of your system repeatedly asking whether anything has changed, MyIQChecker notifies your system when a named event occurs.",
        ],
        bullets: [
          "Test completed: a candidate or learner has finished an attempt",
          "Refund: a refund affecting credits has been processed",
          "Transfer: credits have moved between organizations",
        ],
      },
      {
        heading: "Who should use it",
        paragraphs: [
          "The API is most useful for organizations with an applicant tracking system, learning platform or analytics workspace that already holds candidate or learner records. If you only invite a few people occasionally, the dashboard and PDF reports are usually enough.",
          "Individuals do not get API access. The API and webhooks are described as organization features.",
        ],
      },
      {
        heading: "What we don't publish here",
        paragraphs: [
          "This page deliberately does not list endpoints, request formats, rate limits, authentication methods or SDKs. Those details are in the technical documentation that is provided on request.",
          "Keeping that information private means approved organizations get accurate, current details directly from the team, and it avoids out-of-date copies circulating on the open web.",
        ],
      },
      {
        heading: "Responsible use of results",
        paragraphs: [
          "When results flow automatically into other tools, it becomes easy to treat a score as a decision. We encourage organizations to keep a person in the loop and to use results alongside other information, not as the sole basis for hiring or placement.",
          "Plan who in your organization can see results once they arrive in other systems, and make sure that matches what candidates were told when they were invited.",
        ],
      },
      {
        heading: "Requesting access",
        paragraphs: [
          "Write to sales@myiqchecker.com describing your organization, the system you want to connect and what you want it to receive. Organization pricing is not published on this site, and the sales team can explain how API access fits the plan you need.",
          "Security questions about the API can go to security@myiqchecker.com, and data-protection questions to privacy@myiqchecker.com.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is the API free?",
        a: "API access is described as part of a \"Pro tier\". Organization pricing is not published here; ask sales@myiqchecker.com.",
      },
      {
        q: "Can I receive results automatically when a test is finished?",
        a: "Yes, that is what the test-completed webhook event is for.",
      },
      {
        q: "Where are rate limits documented?",
        a: "In the technical documentation provided to approved organizations. They are not published on this website.",
      },
    ],
    related: ["/api-integrations", "/api-integrations/webhooks-overview", "/api-integrations/api-access-pro-tier", "/ecosystem/developers"],
    cta: "organization",
    sourceNote: "Live /for-organizations page (REST API, webhooks, events, \"Pro tier\"); /api-integrations content in this repo.",
  },
  {
    path: "/ecosystem/status",
    navLabel: "Status",
    title: "Service status for MyIQChecker",
    metaTitle: "Service Status Page: Planned for MyIQChecker",
    metaDescription:
      "A public status page for MyIQChecker is planned. Learn what it will show, how to report a problem today, and who to contact during a suspected outage.",
    eyebrow: "Ecosystem · status.myiqchecker.com",
    intro:
      "Many online services publish a status page at an address like status.myiqchecker.com. MyIQChecker does not run a public status page yet; it is planned. Until it exists, this page explains how to check whether a problem is on your side and how to reach the team.",
    layout: "feature",
    keyPoints: [
      "A public status page is planned, not live",
      "No uptime figures are published on this site",
      "Report problems to support@myiqchecker.com",
      "Organizations can raise urgent issues through their usual contact",
      "Security incidents go to security@myiqchecker.com",
    ],
    sections: [
      {
        heading: "What a status page is for",
        paragraphs: [
          "A status page tells users, at a glance, whether a service is working normally, partly degraded or unavailable. It saves people from wondering whether a problem is caused by their own device or network.",
          "For an assessment platform, that matters. A test-taker partway through an attempt, or an HR team about to send a batch of invitations, wants to know quickly whether to wait or carry on.",
        ],
      },
      {
        heading: "What the planned page will cover",
        paragraphs: [
          "The intention is a simple page showing the current state of the main parts of the service and notices about planned maintenance or incidents. We will not describe its exact design or launch date until it is ready.",
        ],
        bullets: [
          "The test experience for individuals",
          "The organization dashboard and invitations",
          "Report generation and downloads",
          "API and webhook delivery for organizations",
        ],
      },
      {
        heading: "Checking your own setup first",
        paragraphs: [
          "Many problems that look like outages are local. Try refreshing the page, using a different browser, or switching from a work network that may block some sites to a home or mobile connection.",
          "If you were using a magic link sent by an organization, check that you opened the most recent invitation and that it has not already been used or expired.",
        ],
      },
      {
        heading: "Reporting a problem today",
        paragraphs: [
          "Write to support@myiqchecker.com with what you were doing, the time it happened, your browser and device, and any error message you saw. Support hours are Monday to Friday, 9:00 to 18:00 IST.",
          "Organizations whose integrations depend on webhooks should also note which events they expected and did not receive. That helps the team trace the problem faster.",
        ],
      },
      {
        heading: "Security and data incidents",
        paragraphs: [
          "If you believe you have found a security vulnerability or see signs that data has been exposed, do not post details publicly. Write to security@myiqchecker.com.",
          "For questions about how personal data is handled, privacy@myiqchecker.com aims to reply within 30 days.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is status.myiqchecker.com live?",
        a: "No. A public status page is planned. Until then, contact support@myiqchecker.com.",
      },
      {
        q: "What uptime does MyIQChecker guarantee?",
        a: "This site does not publish uptime figures. Organizations with specific requirements should ask sales@myiqchecker.com.",
      },
      {
        q: "What if my test was interrupted?",
        a: "Write to support@myiqchecker.com with the time and details. The team can look into what happened with your attempt.",
      },
    ],
    related: ["/contact", "/faq", "/trust", "/ecosystem/changelog"],
    cta: "learn",
    sourceNote: "No status page exists in this repo; described as planned. Contact details and hours from site configuration.",
  },
  {
    path: "/ecosystem/integrations",
    navLabel: "Integrations",
    title: "Integrations with MyIQChecker",
    metaTitle: "Integrations: Connecting MyIQChecker to Your Tools",
    metaDescription:
      "How MyIQChecker connects to ATS, LMS and BI tools through its REST API and webhooks, what to plan before integrating, and how to request access.",
    eyebrow: "Ecosystem · integrations.myiqchecker.com",
    intro:
      "SaaS companies often list connectors in a directory such as integrations.myiqchecker.com. MyIQChecker does not offer a marketplace of prebuilt connectors; organizations integrate through the REST API and webhooks. This page explains which kinds of tools are typically connected and how to plan the work.",
    layout: "feature",
    keyPoints: [
      "Integrations are built on the REST API and webhooks",
      "Typical destinations are ATS, LMS and BI tools",
      "No prebuilt connector marketplace is published",
      "We do not name or endorse specific vendors",
      "Plan ownership and data access before you build",
    ],
    sections: [
      {
        heading: "What integrating means here",
        paragraphs: [
          "An integration moves information from MyIQChecker into another system your organization relies on. The most common goal is getting a completed result attached to the right candidate or learner record without anyone copying it by hand.",
          "Because there is no catalog of ready-made connectors, integrations are built by your team or a partner using the API and webhooks, with technical documentation provided on request.",
        ],
      },
      {
        heading: "Typical destinations",
        paragraphs: [
          "The site describes the API as a way to push results into an ATS, LMS or BI tool. Each serves a different purpose.",
        ],
        bullets: [
          "Applicant tracking systems: attach results to candidate profiles during hiring",
          "Learning management systems: record assessments alongside training activity",
          "Business-intelligence tools: analyze aggregated results across teams or cohorts",
        ],
      },
      {
        heading: "Events that drive integrations",
        paragraphs: [
          "Three webhook events are available: test completed, refund and credit transfer. The first is usually the trigger for sending results onward. The other two help finance and operations keep credit records in step.",
          "Designing around events, rather than checking for changes on a schedule, keeps your records current and reduces unnecessary work for both systems.",
        ],
      },
      {
        heading: "Planning before you build",
        paragraphs: [
          "Most integration problems are planning problems. Decide who owns the connection, who can see results once they arrive, how long they should be kept, and what happens if a notification is missed.",
          "The integration planning checklist in the API and integrations section walks through these questions with the people who will build, own and use the connection.",
        ],
      },
      {
        heading: "How it connects to the dashboard",
        paragraphs: [
          "Integrations sit on top of the organization dashboard rather than replacing it. Credit pools, bulk invites, branded reports, roles and the audit log still live in MyIQChecker.",
          "Many teams start with the dashboard alone and add an integration once their assessment volume makes manual handling slow.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is there a prebuilt connector for my ATS?",
        a: "The site does not list prebuilt connectors. Integrations use the REST API and webhooks.",
      },
      {
        q: "Can a partner build the integration for us?",
        a: "Ask sales@myiqchecker.com about how documentation is shared with a partner working on your behalf.",
      },
      {
        q: "Do integrations change the report?",
        a: "No. The test, scoring and report stay the same; integrations only move information into your tools.",
      },
    ],
    related: ["/api-integrations/sending-results-to-your-tools", "/api-integrations", "/for-organizations", "/ecosystem/api"],
    cta: "organization",
    sourceNote: "Live /for-organizations page (API, webhooks, ATS/LMS/BI destinations, events); /api-integrations content in this repo.",
  },
  {
    path: "/ecosystem/sandbox",
    navLabel: "Sandbox",
    title: "A developer sandbox for MyIQChecker",
    metaTitle: "Developer Sandbox: Planned for MyIQChecker",
    metaDescription:
      "A MyIQChecker developer sandbox is planned. See what it will be for, how organizations test integrations safely today, and how to ask about early access.",
    eyebrow: "Ecosystem · sandbox.myiqchecker.com",
    intro:
      "Developer platforms often provide a test environment at an address like sandbox.myiqchecker.com. MyIQChecker does not offer a public sandbox today; one is planned. This page explains what it would be for and how organizations can test an integration safely in the meantime.",
    layout: "feature",
    keyPoints: [
      "A public sandbox is planned, not live",
      "It would let developers test without using real credits or data",
      "Today, testing arrangements are discussed with sales",
      "Never test with real candidates' personal data",
      "Ask at sales@myiqchecker.com",
    ],
    sections: [
      {
        heading: "Why a sandbox matters",
        paragraphs: [
          "A sandbox is a separate environment where developers can try an integration without affecting real accounts. It lets them send test requests and receive test notifications while they build.",
          "For an assessment platform, it also protects people. Test data should never be confused with a real candidate's result, and nobody's real information should be used to check that a connection works.",
        ],
      },
      {
        heading: "What the planned sandbox would cover",
        paragraphs: [
          "We are not announcing a design or date. The general intent is an environment where approved organizations can exercise the same building blocks they will use in production.",
        ],
        bullets: [
          "Trying API requests against test data",
          "Receiving sample webhook notifications for the three named events",
          "Checking that results map to the right fields in your tools",
        ],
      },
      {
        heading: "Testing safely today",
        paragraphs: [
          "Until a sandbox exists, organizations approved for API access should discuss testing with the team through sales@myiqchecker.com. The technical documentation provided on request is the place to look for any testing guidance.",
          "Inside your own systems, use a staging copy of your ATS, LMS or BI tool where possible, so test results never mix with live records.",
        ],
      },
      {
        heading: "Protecting personal data during testing",
        paragraphs: [
          "Do not invite real candidates purely to test a connection, and do not copy real results into a test environment. Use colleagues who have agreed to help, or placeholder records your team controls.",
          "If you have questions about data handling during a pilot, write to privacy@myiqchecker.com.",
        ],
      },
      {
        heading: "How it fits the wider ecosystem",
        paragraphs: [
          "A sandbox would sit alongside the API, webhooks and documentation described in the developer area. It would not change the live product; it would just make building against it easier.",
          "Interest from organizations helps shape what gets built, so tell the team if a sandbox would make a difference to your project.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can I get sandbox credentials?",
        a: "No public sandbox is live. Ask sales@myiqchecker.com how testing is handled for your project.",
      },
      {
        q: "Can I use the free sample test to try things out?",
        a: "The free sample test lets anyone experience the test format. It is not a developer testing environment.",
      },
      {
        q: "Will there be a launch announcement?",
        a: "If the sandbox launches, it will be described on this page. We are not giving a date.",
      },
    ],
    related: ["/ecosystem/developers", "/api-integrations", "/free-sample-test", "/ecosystem/api"],
    cta: "organization",
    sourceNote: "No sandbox exists in this repo; described as planned. API facts from /api-integrations content.",
  },
  {
    path: "/ecosystem/labs",
    navLabel: "Labs",
    title: "MyIQChecker Labs",
    metaTitle: "MyIQChecker Labs: Planned Experiments Area",
    metaDescription:
      "MyIQChecker Labs is a planned space for experimental features and research previews. Learn what it would include and how to share ideas with the team.",
    eyebrow: "Ecosystem · labs.myiqchecker.com",
    intro:
      "Some companies show early experiments at an address like labs.myiqchecker.com. MyIQChecker Labs is planned rather than live. This page describes what it is meant for and how you can share ideas in the meantime.",
    layout: "feature",
    keyPoints: [
      "Labs is planned, not live",
      "Experiments would be clearly separated from the scored test",
      "The official assessment and report are not affected by Labs",
      "The science behind the test is explained under /science",
      "Ideas and feedback go to contact@myiqchecker.com",
    ],
    sections: [
      {
        heading: "What Labs is meant for",
        paragraphs: [
          "Labs would be a place to try ideas before they become part of the product: new ways to present results, practice formats, or tools that help people understand what a reasoning assessment measures.",
          "Anything in Labs would be labeled as experimental. It would not change how the official picture-based test is scored or what the 10-page report contains.",
        ],
      },
      {
        heading: "What it would not be",
        paragraphs: [
          "Labs would not be a back door to alternative scores or unofficial IQ numbers. A result only means something when it comes from the assessment as designed and normed.",
          "It would also not be a place to test people without their knowledge. Any experiment involving participants would make that clear up front.",
        ],
      },
      {
        heading: "Possible areas of exploration",
        paragraphs: [
          "No experiments are announced. These are the kinds of areas such a space typically explores; they are illustrations, not commitments.",
        ],
        bullets: [
          "Clearer explanations of results for test-takers",
          "Learning material about pattern recognition and reasoning",
          "Accessibility improvements to the picture-based format",
          "Tools that help organizations use results responsibly",
        ],
      },
      {
        heading: "How Labs connects to the science",
        paragraphs: [
          "Experiments would build on the same foundations explained in the science section: a language-independent, image-based format and careful reporting of what a score can and cannot tell you.",
          "If you are interested in the reasoning behind the test today, the /science and /platform pages are the best places to start.",
        ],
      },
      {
        heading: "Sharing ideas now",
        paragraphs: [
          "If you have an idea you would like to see explored, write to contact@myiqchecker.com. Organizations with a specific need can also raise it with sales@myiqchecker.com.",
          "We read suggestions, but we cannot promise that any particular idea will appear in Labs or in the product.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can I join Labs?",
        a: "Labs is not live. If it launches, this page will explain how to take part.",
      },
      {
        q: "Will Labs experiments affect my IQ score?",
        a: "No. The official test and report are separate from any experimental feature.",
      },
      {
        q: "Where do I send ideas?",
        a: "Write to contact@myiqchecker.com.",
      },
    ],
    related: ["/science", "/platform", "/ecosystem/changelog", "/about"],
    cta: "learn",
    sourceNote: "No Labs area exists in this repo; described as planned. Product facts from /platform and /science content.",
  },
  {
    path: "/ecosystem/changelog",
    navLabel: "Changelog",
    title: "The MyIQChecker changelog",
    metaTitle: "Changelog: Planned Product Updates Log",
    metaDescription:
      "A public MyIQChecker changelog is planned to record product and policy updates. Learn what it will include and how to stay informed until it launches.",
    eyebrow: "Ecosystem · changelog.myiqchecker.com",
    intro:
      "Software companies often keep a running record of updates at an address like changelog.myiqchecker.com. MyIQChecker does not publish a changelog yet; one is planned. Until then, this page explains where changes are reflected today.",
    layout: "feature",
    keyPoints: [
      "A public changelog is planned, not live",
      "Policy pages show their own last-updated date",
      "API changes are communicated to approved organizations",
      "Product guides on this site note their sources",
      "Questions about changes go to support@myiqchecker.com",
    ],
    sections: [
      {
        heading: "Why a changelog helps",
        paragraphs: [
          "A changelog gives users a single place to see what has changed and when. Test-takers can see if the experience has been improved, organizations can check whether a dashboard feature has changed, and developers can watch for anything that affects their integrations.",
          "It is also a matter of trust. Recording changes openly makes it easier to understand why something looks different from last time.",
        ],
      },
      {
        heading: "What the planned changelog would record",
        paragraphs: [
          "We are not committing to a format or date. The intent is a plain, dated list of meaningful changes.",
        ],
        bullets: [
          "Improvements to the test experience and reports",
          "New or changed organization dashboard features",
          "Changes relevant to the API and webhooks",
          "Updates to policies such as privacy, terms and refunds",
        ],
      },
      {
        heading: "Where changes show up today",
        paragraphs: [
          "Policy pages carry a last-updated date, so you can tell when the Privacy Policy or Terms were last revised. The guides on this site each include a source note describing which live page their product facts come from.",
          "Organizations approved for API access receive technical documentation directly, and that is where integration-relevant details are kept.",
        ],
      },
      {
        heading: "Changes that affect test results",
        paragraphs: [
          "Changes to how a test is scored or normed are significant, because they affect how results compare over time. Any such change would be described carefully, not tucked into a list of minor fixes.",
          "If you are comparing results taken at different times and are unsure whether anything changed in between, ask support@myiqchecker.com.",
        ],
      },
      {
        heading: "Staying informed now",
        paragraphs: [
          "Until the changelog launches, follow MyIQChecker on its social channels or write to support@myiqchecker.com with specific questions.",
          "Organizations can ask their sales contact at sales@myiqchecker.com about upcoming changes relevant to their account.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is there an RSS feed of updates?",
        a: "No. The changelog itself is planned, not live.",
      },
      {
        q: "How do I know when the Privacy Policy changed?",
        a: "The policy pages show a last-updated date.",
      },
      {
        q: "Will API changes be announced?",
        a: "Integration-relevant details are shared with approved organizations through the technical documentation and their sales contact.",
      },
    ],
    related: ["/privacy-policy", "/terms-of-service", "/ecosystem/status", "/api-integrations"],
    cta: "learn",
    sourceNote: "No changelog exists in this repo; described as planned. Policy last-updated date from site configuration.",
  },
  {
    path: "/ecosystem/careers",
    navLabel: "Careers",
    title: "Careers at MyIQChecker",
    metaTitle: "Careers Hub: Working With MyIQChecker",
    metaDescription:
      "The MyIQChecker careers area explains how to express interest in working with the team, what kind of work happens here, and why no openings are listed.",
    eyebrow: "Ecosystem · careers.myiqchecker.com",
    intro:
      "Larger companies often run a jobs site at an address like careers.myiqchecker.com. On this site, careers information is gathered at /careers, and this page explains how it fits into the wider ecosystem. No specific job openings are listed here.",
    layout: "feature",
    keyPoints: [
      "Careers information lives at /careers",
      "No specific openings are listed on this page",
      "Interest can be expressed through contact@myiqchecker.com",
      "Work spans assessment science, product and customer support",
      "We do not ask candidates to pay for anything",
    ],
    sections: [
      {
        heading: "What this area is for",
        paragraphs: [
          "The careers area is for people who want to know what it is like to build an image-based, language-independent assessment, and how to get in touch about working with the team.",
          "It is not a job board. We do not list roles here unless they genuinely exist, and this page does not claim any current openings.",
        ],
      },
      {
        heading: "The kind of work involved",
        paragraphs: [
          "Running an assessment platform for individuals and organizations touches several disciplines. These are the areas the product depends on, not a list of vacancies.",
        ],
        bullets: [
          "Assessment design and the science behind scoring",
          "Product, design and engineering for the test and dashboard",
          "Security and data protection",
          "Customer support for individuals and organizations",
        ],
      },
      {
        heading: "How to express interest",
        paragraphs: [
          "Visit /careers for the latest information. If there is nothing that fits, you can write to contact@myiqchecker.com with a short note about yourself and the kind of work you are interested in.",
          "We cannot promise a reply to every message, but we read them.",
        ],
      },
      {
        heading: "Protecting yourself from recruitment scams",
        paragraphs: [
          "Genuine contact from MyIQChecker will come from an @myiqchecker.com address. We do not ask candidates to pay fees, buy equipment or share bank details to apply.",
          "If you receive a suspicious message claiming to be from MyIQChecker, report it to security@myiqchecker.com.",
        ],
      },
      {
        heading: "A note on using our test in hiring",
        paragraphs: [
          "If you arrived here because an employer asked you to take a MyIQChecker test, that is a different matter. The organization invited you, and questions about their hiring process should go to them.",
          "Questions about the test itself, or about your data, can go to support@myiqchecker.com or privacy@myiqchecker.com.",
        ],
      },
    ],
    faqs: [
      {
        q: "Are you hiring right now?",
        a: "This page does not list openings. Check /careers for current information.",
      },
      {
        q: "Do you accept speculative applications?",
        a: "You can write to contact@myiqchecker.com. We read messages but cannot reply to every one.",
      },
      {
        q: "Will I need to take an IQ test to apply?",
        a: "This page does not describe any hiring process. Ask about it if you are contacted for a role.",
      },
    ],
    related: ["/careers", "/about", "/contact", "/science"],
    cta: "learn",
    sourceNote: "No job openings exist in this repo. Contact details from site configuration; /careers referenced as the main careers page.",
  },
  {
    path: "/ecosystem/trust",
    navLabel: "Trust",
    title: "The MyIQChecker Trust Center",
    metaTitle: "Trust Center: Security, Privacy and Data",
    metaDescription:
      "The MyIQChecker trust area: data stored in Frankfurt or Mumbai, AES-256 and TLS 1.3 encryption, retention periods, and who to contact about security.",
    eyebrow: "Ecosystem · trust.myiqchecker.com",
    intro:
      "Many SaaS companies run a trust center at an address such as trust.myiqchecker.com. MyIQChecker's trust information lives at /trust and in the Privacy Policy, and this page summarizes how it fits together. It covers where data is stored, how it is protected and who to contact.",
    layout: "feature",
    keyPoints: [
      "Data stored in the EU (Frankfurt) or India (Mumbai)",
      "AES-256 encryption at rest and TLS 1.3 in transit",
      "Retention: 5 years for results, 30 days for logs, 7 years for payment records",
      "Described as GDPR-ready",
      "Security: security@myiqchecker.com; privacy: privacy@myiqchecker.com",
    ],
    sections: [
      {
        heading: "What the trust area covers",
        paragraphs: [
          "Trust information answers the questions people reasonably ask before they hand over personal data: where it goes, how it is protected, how long it is kept and who they can ask about it.",
          "For organizations, the same information supports procurement and security reviews. For individuals, it explains what happens to their result after they finish the test.",
        ],
      },
      {
        heading: "Where data is stored and how it is protected",
        paragraphs: [
          "Data is stored in the EU (Frankfurt) or India (Mumbai). It is encrypted with AES-256 at rest and TLS 1.3 in transit.",
          "Once you download a report, the copy on your own device is outside the service's encryption. Store it somewhere safe and delete copies from shared computers.",
        ],
      },
      {
        heading: "How long data is kept",
        paragraphs: [
          "The Privacy Policy sets out retention periods. This is a summary; the policy itself prevails.",
        ],
        bullets: [
          "Results: 5 years",
          "Logs: 30 days",
          "Payment records: 7 years",
        ],
      },
      {
        heading: "Controls for organizations",
        paragraphs: [
          "Organizations have roles and an audit log with an activity feed, which help them see who did what within their account. Those controls matter as much as encryption when results are shared within a team.",
          "If results flow into other systems through the API, your organization becomes responsible for protecting them there as well. Plan access and retention in those tools to match.",
        ],
      },
      {
        heading: "What we don't claim",
        paragraphs: [
          "The site describes MyIQChecker as GDPR-ready. This page does not claim specific third-party certifications or audit reports, because the repo does not state them.",
          "If your organization requires particular assurances, ask sales@myiqchecker.com or security@myiqchecker.com what documentation can be provided.",
        ],
      },
      {
        heading: "Contacts",
        paragraphs: [
          "Report security concerns or suspected vulnerabilities to security@myiqchecker.com. Data-protection questions go to privacy@myiqchecker.com, which aims to reply within 30 days. Questions about the legal terms go to legal@myiqchecker.com.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is MyIQChecker certified to a security standard?",
        a: "This site does not claim specific certifications. Ask security@myiqchecker.com about available documentation.",
      },
      {
        q: "Can I choose where my data is stored?",
        a: "Data is stored in Frankfurt or Mumbai. Organizations with a preference should raise it with sales.",
      },
      {
        q: "How do I report a vulnerability?",
        a: "Write to security@myiqchecker.com and avoid posting details publicly.",
      },
    ],
    related: ["/trust", "/privacy-policy", "/terms-of-service", "/api-integrations"],
    cta: "organization",
    sourceNote: "Privacy summary content in this repo (storage locations, AES-256, TLS 1.3, retention, GDPR-ready); contacts from site configuration.",
  },
  {
    path: "/ecosystem/media",
    navLabel: "Media",
    title: "Media and press at MyIQChecker",
    metaTitle: "Media and Press Resources for MyIQChecker",
    metaDescription:
      "The MyIQChecker media area: how journalists can describe the picture-based IQ assessment accurately, where to find facts, and how to make a press enquiry.",
    eyebrow: "Ecosystem · media.myiqchecker.com",
    intro:
      "Companies often keep a press room at an address like media.myiqchecker.com. MyIQChecker's media information is gathered at /media, and this page explains how journalists and researchers can find accurate facts. It also explains how to describe the test fairly.",
    layout: "feature",
    keyPoints: [
      "Press information lives at /media",
      "Facts about the test are on /platform and /science",
      "Describe it as image-based and language-independent",
      "Enquiries go to contact@myiqchecker.com",
      "We avoid overstated claims about what IQ scores mean",
    ],
    sections: [
      {
        heading: "What the media area is for",
        paragraphs: [
          "The media area helps journalists, bloggers, educators and researchers describe MyIQChecker accurately. It points to the pages that hold verified product facts and explains how to get in touch.",
          "It is not a place for press releases about results we cannot support. We would rather give you fewer, accurate facts than impressive claims that do not hold up.",
        ],
      },
      {
        heading: "Describing MyIQChecker accurately",
        paragraphs: [
          "MyIQChecker is an online, picture-based IQ assessment for individuals and organizations. Its items use images rather than words, which makes the format language-independent.",
        ],
        bullets: [
          "Individuals take the test and receive a 10-page report",
          "Organizations use a dashboard with credit pools, bulk invites and branded reports",
          "A free sample test lets anyone try the format",
          "Organizations can connect results to their tools through an API and webhooks",
        ],
      },
      {
        heading: "Reporting on IQ responsibly",
        paragraphs: [
          "IQ scores are easy to sensationalize. A score describes performance on a particular test at a particular time; it is not a measure of a person's worth or a fixed prediction of their future.",
          "The /science section explains what the test measures and the limits of any single result. We are happy to point you to it when you are writing about intelligence testing.",
        ],
      },
      {
        heading: "Where to find facts",
        paragraphs: [
          "The /platform pages describe how the test works, /science explains the reasoning behind it, and /pricing and /for-organizations cover what individuals and organizations pay for. Each guide carries a source note.",
          "If you need a figure that is not on the site, ask. We will not supply statistics we cannot stand behind.",
        ],
      },
      {
        heading: "Making an enquiry",
        paragraphs: [
          "Write to contact@myiqchecker.com with your publication, deadline and questions. Office hours are Monday to Friday, 9:00 to 18:00 IST.",
          "Questions about data or privacy in a story can be directed to privacy@myiqchecker.com.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is there a press kit?",
        a: "Check /media for what is currently available, or ask at contact@myiqchecker.com.",
      },
      {
        q: "Can you share user statistics?",
        a: "We only share figures we can stand behind. Ask, and we will tell you what is available.",
      },
      {
        q: "Can I take the test for a review?",
        a: "Anyone can try the free sample test. For a full review, contact contact@myiqchecker.com.",
      },
    ],
    related: ["/media", "/about", "/science", "/free-sample-test"],
    cta: "learn",
    sourceNote: "Product facts from /platform, /for-organizations and /api-integrations content; contacts from site configuration.",
  },
  {
    path: "/ecosystem/investors",
    navLabel: "Investors",
    title: "Investor information for MyIQChecker",
    metaTitle: "Investor Relations Hub for MyIQChecker",
    metaDescription:
      "Where investor information about MyIQChecker lives, what the business does for individuals and organizations, and how to make an investor enquiry.",
    eyebrow: "Ecosystem · investors.myiqchecker.com",
    intro:
      "Public and growth-stage companies often run an investor site at an address like investors.myiqchecker.com. MyIQChecker's investor information is gathered at /investors, and this page explains how it relates to the rest of the site. It does not publish financial figures.",
    layout: "feature",
    keyPoints: [
      "Investor information lives at /investors",
      "No financial figures are published here",
      "The business serves individuals and organizations",
      "Revenue comes from individual tests and organization credits",
      "Enquiries go to contact@myiqchecker.com",
    ],
    sections: [
      {
        heading: "What this area is for",
        paragraphs: [
          "The investor area gives a factual overview of what MyIQChecker does and how to make contact. It is meant for people evaluating the company, not for promoting it.",
          "We do not publish revenue, user numbers, valuations or forecasts on this site, and nothing here is an offer of securities or financial advice.",
        ],
      },
      {
        heading: "The business in brief",
        paragraphs: [
          "MyIQChecker offers an image-based, language-independent IQ assessment online. Individuals pay for a test and receive a 10-page report. Organizations buy credit pools to assess candidates or learners in bulk.",
        ],
        bullets: [
          "Individual tests with a detailed report",
          "Organization credit pools that never expire",
          "Dashboard features: bulk invites, branded reports, roles and audit log",
          "A REST API and webhooks for organization integrations",
        ],
      },
      {
        heading: "Why language independence matters",
        paragraphs: [
          "Because the items use pictures rather than words, the same assessment format can be offered to people who speak different languages. That is central to how the product is positioned for both individuals and organizations.",
          "The /science and /platform sections explain this in more depth, including what language independence does and does not mean.",
        ],
      },
      {
        heading: "Responsibility and trust",
        paragraphs: [
          "An assessment business depends on trust. Data is stored in Frankfurt or Mumbai and encrypted with AES-256 at rest and TLS 1.3 in transit, and the trust area explains retention and contacts.",
          "We also encourage organizations to use results alongside other information, rather than as the sole basis for decisions about people.",
        ],
      },
      {
        heading: "Making contact",
        paragraphs: [
          "Investor enquiries can be sent to contact@myiqchecker.com. Please include who you represent and what you would like to discuss.",
          "Legal questions can go to legal@myiqchecker.com.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is MyIQChecker publicly listed?",
        a: "This site does not describe any listing. Ask at contact@myiqchecker.com.",
      },
      {
        q: "Where can I see financial results?",
        a: "Financial figures are not published on this site.",
      },
      {
        q: "Who should I contact about investment?",
        a: "Write to contact@myiqchecker.com.",
      },
    ],
    related: ["/investors", "/about", "/for-organizations", "/ecosystem/trust"],
    cta: "learn",
    sourceNote: "Business model facts from /platform, /for-organizations and privacy content in this repo; no financial data exists in the repo.",
  },
  {
    path: "/ecosystem/sustainability",
    navLabel: "Sustainability",
    title: "Sustainability at MyIQChecker",
    metaTitle: "Sustainability and Responsible Operations",
    metaDescription:
      "The MyIQChecker sustainability area: how a fully online, paperless assessment fits responsible operations, what we don't claim, and how to ask questions.",
    eyebrow: "Ecosystem · sustainability.myiqchecker.com",
    intro:
      "Some companies publish environmental and social commitments at an address like sustainability.myiqchecker.com. MyIQChecker's sustainability information lives at /sustainability, and this page explains how it fits the wider ecosystem. It makes no claims about emissions figures or certifications.",
    layout: "feature",
    keyPoints: [
      "Sustainability information lives at /sustainability",
      "The test is fully online, with no paper booklets",
      "Reports are digital PDFs",
      "No emissions figures or environmental certifications are claimed",
      "Questions go to contact@myiqchecker.com",
    ],
    sections: [
      {
        heading: "What this area is for",
        paragraphs: [
          "The sustainability area describes how MyIQChecker thinks about its environmental and social footprint. It is meant for customers, partners and anyone who wants to understand the company's approach.",
          "We prefer modest, accurate statements to broad promises. Where we have no data, we say so.",
        ],
      },
      {
        heading: "A digital-first assessment",
        paragraphs: [
          "MyIQChecker is taken online. There are no printed booklets, answer sheets or test centers to travel to, and reports are delivered as PDFs.",
          "For organizations, magic-link invitations and CSV bulk invites replace paper forms and in-person sessions. That does not make the service free of impact, since computing has a footprint, but it avoids several sources of waste found in traditional testing.",
        ],
      },
      {
        heading: "What we don't claim",
        paragraphs: [
          "This page does not state carbon emissions, energy use, offsets or environmental certifications, because the repo does not contain that information.",
        ],
        bullets: [
          "No published emissions figures",
          "No carbon-neutral or net-zero claim",
          "No third-party environmental certification",
        ],
      },
      {
        heading: "Social responsibility",
        paragraphs: [
          "Sustainability also includes how a product treats people. A language-independent, picture-based format is designed so that the test does not depend on reading in a particular language.",
          "We also encourage organizations to use results fairly, alongside other information, and to be transparent with candidates about how results will be used.",
        ],
      },
      {
        heading: "Asking questions",
        paragraphs: [
          "If your organization needs sustainability information for a supplier review, write to sales@myiqchecker.com. General questions can go to contact@myiqchecker.com.",
          "We will tell you what we know and be clear about what we do not.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is MyIQChecker carbon neutral?",
        a: "We make no such claim. No emissions data is published on this site.",
      },
      {
        q: "Can I get a printed report?",
        a: "Reports are provided as PDFs. You can print your own copy if you need one.",
      },
      {
        q: "Who handles supplier questionnaires?",
        a: "Write to sales@myiqchecker.com.",
      },
    ],
    related: ["/sustainability", "/about", "/ecosystem/trust", "/platform"],
    cta: "learn",
    sourceNote: "Product facts (online test, PDF reports, bulk invites, magic links) from repo content; no environmental data exists in the repo.",
  },
];
