import type { CorpPage } from "./types";

export const pages: CorpPage[] = [
  {
    path: "/careers",
    navLabel: "Careers",
    title: "Careers at MyIQChecker",
    metaTitle: "Careers at MyIQChecker: Working With Us",
    metaDescription:
      "How MyIQChecker thinks about hiring, the kinds of skills an assessment platform needs, and how to get in touch about future roles at contact@myiqchecker.com.",
    eyebrow: "Company",
    intro:
      "MyIQChecker builds a picture-based, language-independent IQ assessment used by individuals and organizations. This page explains how we approach hiring and the kind of work involved. We do not list open roles here unless they exist, and none are published at the moment.",
    layout: "feature",
    keyPoints: [
      "No open roles are published right now",
      "Roles are posted here when they open, with full details",
      "Speculative interest can go to contact@myiqchecker.com",
      "We never charge candidates or ask for payment to apply",
      "Hiring follows the same fairness thinking as our product",
    ],
    sections: [
      {
        heading: "Where things stand",
        paragraphs: [
          "We are not advertising any vacancies at the moment. When a role opens, it will be posted on this page with a real title, a description of the work, the location or remote arrangement and how to apply. If you see a MyIQChecker job advert elsewhere that is not reflected here, treat it with caution and check with us first.",
          "We would rather say plainly that nothing is open than keep a page of evergreen listings that never get filled. That respects your time and keeps our recruiting honest.",
        ],
      },
      {
        heading: "The kind of work an assessment platform needs",
        paragraphs: [
          "Running an online cognitive assessment touches several disciplines at once. Item design and psychometrics decide whether questions measure what they claim to. Engineering keeps tests reliable across devices and delivers a 10-page PDF report quickly. Security and privacy work protects results that people consider sensitive.",
          "Alongside those, customer support, billing and organization onboarding help individuals and employers use the service well. Any future role is likely to sit in one of these areas.",
        ],
        bullets: [
          "Psychometrics, item writing and fairness review",
          "Web engineering, reliability and report generation",
          "Security, privacy and data protection",
          "Customer support and organization success",
        ],
      },
      {
        heading: "How we would hire",
        paragraphs: [
          "Our product is built around reducing bias from language and culture, and we hold our own hiring to a similar standard. That means structured interviews, clear criteria agreed before we meet candidates, and work samples that reflect the actual job rather than puzzles for their own sake.",
          "We will not ask applicants to take a MyIQChecker test as a condition of applying. A single score is never a complete picture of a person, and we say the same to the organizations that use our platform.",
        ],
      },
      {
        heading: "Registering interest",
        paragraphs: [
          "If you would like to be considered when something opens, email contact@myiqchecker.com with a short note about the area you work in and a link to your CV or portfolio. Please keep it brief; we read everything but may not be able to reply individually while there are no open roles.",
          "We keep speculative applications only as long as needed to consider them, and you can ask privacy@myiqchecker.com to delete your details at any time.",
        ],
      },
      {
        heading: "Recruitment scams",
        paragraphs: [
          "We will never ask a candidate to pay a fee, buy equipment, or share bank details before an offer. Genuine contact from us comes from an @myiqchecker.com address.",
          "If you receive a suspicious offer using our name, do not respond with personal information. Forward it to security@myiqchecker.com so we can look into it.",
        ],
      },
    ],
    faqs: [
      { q: "Are you hiring?", a: "No roles are published at the moment. Any opening will be listed on this page with full details." },
      { q: "Can I send my CV anyway?", a: "Yes. Email contact@myiqchecker.com with a short note and a link to your CV. We may not reply individually while nothing is open." },
      { q: "Do you offer internships?", a: "None are published. If that changes, they will appear here." },
      { q: "Someone offered me a job and asked for a fee. Is it real?", a: "No. We never charge candidates. Forward the message to security@myiqchecker.com." },
    ],
    related: ["/about", "/governance", "/trust", "/contact"],
    cta: "learn",
    sourceNote: "Company contact details from the live site; no open roles are published",
  },
  {
    path: "/news",
    navLabel: "News",
    title: "News and updates",
    metaTitle: "MyIQChecker News: Product and Policy Updates",
    metaDescription:
      "Where MyIQChecker publishes product, policy and service updates, what kinds of change get announced, and how to ask about anything you cannot find here.",
    eyebrow: "Company",
    intro:
      "This is where MyIQChecker publishes announcements about the product, its policies and the service. We only post genuine updates, so this page stays short until there is something worth saying.",
    layout: "feature",
    keyPoints: [
      "Product, policy and service updates are posted here",
      "Policy changes are also reflected in the policy's updated date",
      "No announcements are published yet",
      "Press questions go to contact@myiqchecker.com",
    ],
    sections: [
      {
        heading: "What gets announced",
        paragraphs: [
          "We will use this page for changes that matter to people taking the test or organizations using it: new report features, changes to pricing or credits, updates to the Privacy Policy or Terms, and anything that affects how data is handled.",
          "Minor fixes and visual tweaks do not usually warrant an announcement. If something changes how a result is calculated or presented, it does.",
        ],
        bullets: [
          "Changes to the test, scoring or the 10-page report",
          "Pricing, credits and billing changes",
          "Privacy Policy and Terms updates",
          "Security and data-location changes",
        ],
      },
      {
        heading: "Policy changes",
        paragraphs: [
          "Every policy page shows the date it was last updated. When a policy changes in a way that affects your rights or how your data is used, we aim to summarise the change in plain language here as well as updating the policy itself.",
          "The full policy text always prevails over any summary on this page. If a change concerns you, read the current /privacy and /terms pages and contact legal@myiqchecker.com with questions.",
        ],
      },
      {
        heading: "Why the page is quiet",
        paragraphs: [
          "No announcements have been published here yet. We would rather leave the page sparse than fill it with promotional posts or invented milestones.",
          "If you are looking for a specific change and cannot find it, it may simply not have been announced. Ask support@myiqchecker.com and we will tell you what we can.",
        ],
      },
      {
        heading: "For journalists and researchers",
        paragraphs: [
          "If you are writing about online IQ testing or cognitive assessment and want to understand how MyIQChecker works, the /science and /media pages are the best starting points. They describe the test format and its limits without marketing gloss.",
          "Requests for comment can go to contact@myiqchecker.com. Please include your publication, deadline and the questions you want answered.",
        ],
      },
      {
        heading: "Staying informed",
        paragraphs: [
          "If you have an account, important changes to the service or policies that affect you may also be communicated by email to the address you signed up with.",
          "We do not run a newsletter from this page. Checking back here, or the policy updated dates, is the reliable way to see what has changed.",
        ],
      },
    ],
    faqs: [
      { q: "How will I know if the Privacy Policy changes?", a: "The policy shows its last-updated date, and material changes will be summarised here." },
      { q: "Is there a press release archive?", a: "Not yet. Nothing has been published as a press release." },
      { q: "Who handles press enquiries?", a: "Email contact@myiqchecker.com with your publication and deadline." },
    ],
    related: ["/media", "/privacy-policy", "/terms-of-service", "/about"],
    cta: "learn",
    sourceNote: "Educational; no announcements are published on the live site",
  },
  {
    path: "/media",
    navLabel: "Media",
    title: "Media and press resources",
    metaTitle: "Media Resources: Facts About MyIQChecker for Press",
    metaDescription:
      "Accurate facts for journalists writing about MyIQChecker: how the picture-based test works, what it does not claim, data handling and how to request comment.",
    eyebrow: "Company",
    intro:
      "If you are writing about MyIQChecker, this page gives you the facts we stand behind and the claims we do not make. Press enquiries go to contact@myiqchecker.com.",
    layout: "feature",
    keyPoints: [
      "Picture-based, language-independent IQ assessment",
      "Results delivered as a 10-page PDF report",
      "AES-256 at rest, TLS 1.3 in transit",
      "Data stored in the EU (Frankfurt) or India (Mumbai)",
      "Enquiries to contact@myiqchecker.com",
    ],
    sections: [
      {
        heading: "What MyIQChecker is",
        paragraphs: [
          "MyIQChecker is an online, image-based IQ assessment for individuals and organizations. Questions use pictures and patterns rather than words, which reduces how much language and reading skill affect the result.",
          "Results arrive as a 10-page PDF report with a composite IQ, percentile, bell-curve placement, sub-skill bands, a geographic benchmark and a written narrative.",
        ],
      },
      {
        heading: "Accurate ways to describe it",
        paragraphs: [
          "We ask that coverage describe the product as an online cognitive assessment, not a clinical or diagnostic instrument. It is not a substitute for an assessment by a qualified psychologist.",
          "Please avoid describing a score as a fixed measure of a person's worth or potential. Our /science page explains what a single test can and cannot tell you.",
        ],
        bullets: [
          "Use: online, picture-based IQ assessment",
          "Avoid: clinical diagnosis, guaranteed accuracy",
          "Avoid: claims we have not made about validation studies",
        ],
      },
      {
        heading: "Data and security facts",
        paragraphs: [
          "Data is encrypted with AES-256 at rest and TLS 1.3 in transit, and stored in the EU (Frankfurt) or India (Mumbai). Results are retained for 5 years, logs for 30 days and payment records for 7 years.",
          "We do not claim third-party security certifications. If a story depends on certification status, read /trust/certifications for our current position.",
        ],
      },
      {
        heading: "What we do not publish",
        paragraphs: [
          "We do not publish user counts, revenue, funding or investor information on this site. If you need a figure for a story and it is not on a public page, ask us directly and we will tell you whether we can share it.",
          "Please do not attribute numbers to us that we have not stated in writing.",
        ],
      },
      {
        heading: "Requesting comment or assets",
        paragraphs: [
          "Email contact@myiqchecker.com with your name, publication, deadline and questions. Our hours are Mon-Fri, 9:00-18:00 IST, so allow for time zones on short deadlines.",
          "A formal press kit with logos and screenshots is not yet published. Ask for specific assets and we will share what is available.",
        ],
      },
    ],
    faqs: [
      { q: "Can I take the test to review it?", a: "Yes. The free 20-question trial is available to anyone. For full report access for review purposes, email contact@myiqchecker.com." },
      { q: "Is there a press kit?", a: "Not yet published. Ask contact@myiqchecker.com for specific assets." },
      { q: "Is the test clinically validated?", a: "Please rely only on what /science states. Do not describe it as a clinical instrument." },
    ],
    related: ["/news", "/science", "/about", "/trust"],
    cta: "learn",
    sourceNote: "Live homepage, /science and /privacy",
  },
  {
    path: "/investors",
    navLabel: "Investors",
    title: "Investor information",
    metaTitle: "Investor Information for MyIQChecker",
    metaDescription:
      "MyIQChecker does not publish financial or investor information. Learn what is and is not available here and where to direct business enquiries about the company.",
    eyebrow: "Company",
    intro:
      "MyIQChecker does not publish financial results, funding details or investor reports on this site. This page explains what that means and where to send genuine enquiries.",
    layout: "feature",
    keyPoints: [
      "No financial or funding information is published",
      "No shares are offered through this website",
      "Business enquiries go to contact@myiqchecker.com",
      "Beware of anyone offering investment in our name",
    ],
    sections: [
      {
        heading: "What is published",
        paragraphs: [
          "We do not publish revenue, user numbers, valuations, funding rounds or investor names. Nothing on this site should be read as a statement about the company's financial position.",
          "If that changes, information will be posted here and dated, and it will be the only official source.",
        ],
      },
      {
        heading: "No investment offers",
        paragraphs: [
          "MyIQChecker does not offer shares, tokens or any other investment through this website, social media or unsolicited messages. Any approach claiming to sell an investment in MyIQChecker should be treated as suspicious.",
          "Forward suspicious offers to security@myiqchecker.com and, where appropriate, report them to your local financial regulator.",
        ],
      },
      {
        heading: "Business and partnership enquiries",
        paragraphs: [
          "If you are interested in working with us, for example as a partner, reseller or organization customer, email sales@myiqchecker.com. For general company enquiries, use contact@myiqchecker.com.",
          "Please describe who you are and what you are proposing. We read every message, though we may not be able to respond to every approach.",
        ],
      },
      {
        heading: "How we think about the business",
        paragraphs: [
          "Our model is straightforward: individuals pay to unlock a full report after a free trial, and organizations buy credits to invite candidates. Pricing is shown on the live site in your local currency.",
          "We believe trust is the core asset of an assessment business. That is why our trust pages state only what we can stand behind.",
        ],
      },
      {
        heading: "Governance",
        paragraphs: [
          "For how decisions about the test, data and policies are made, see /governance. It describes our approach rather than naming individuals, because we do not publish board or leadership details on this site.",
        ],
      },
    ],
    faqs: [
      { q: "Is MyIQChecker publicly traded?", a: "We do not publish any information about listing or shareholding on this site." },
      { q: "Can I invest?", a: "No investment is offered through this website. Treat unsolicited offers as suspicious." },
      { q: "Who should I contact about a partnership?", a: "Email sales@myiqchecker.com." },
    ],
    related: ["/governance", "/about", "/contact", "/trust"],
    cta: "learn",
    sourceNote: "Educational; no investor information is published on the live site",
  },
  {
    path: "/sustainability",
    navLabel: "Sustainability",
    title: "Sustainability",
    metaTitle: "Sustainability at MyIQChecker: Our Approach",
    metaDescription:
      "How a fully digital assessment service thinks about environmental impact, why we do not publish carbon figures yet, and what we will report as data becomes available.",
    eyebrow: "Responsibility",
    intro:
      "MyIQChecker is a fully online service, so its footprint comes mainly from computing, storage and data transfer. We have not measured or published carbon figures, and we will not estimate them here.",
    layout: "feature",
    keyPoints: [
      "Fully digital: no paper tests or travel to test centres",
      "No carbon figures have been measured or published",
      "Efficient software and short log retention help",
      "Figures will be published here if and when measured",
    ],
    sections: [
      {
        heading: "Where the footprint comes from",
        paragraphs: [
          "An online assessment has no printed booklets, no physical venues and no shipping. Its environmental impact sits in the servers that host the test and reports, the data transferred to your device and the devices themselves.",
          "Data is stored in the EU (Frankfurt) or India (Mumbai). We have not published information about the energy sources used by those facilities.",
        ],
      },
      {
        heading: "Practical choices that reduce waste",
        paragraphs: [
          "Some decisions made for privacy also reduce unnecessary storage. Logs are kept for 30 days rather than indefinitely, and the report is a single PDF you can download once and keep offline.",
          "The test itself uses images rather than video, which keeps pages lighter to load on mobile networks.",
        ],
        bullets: [
          "Logs retained for 30 days",
          "Single downloadable PDF report",
          "Image-based questions rather than heavy media",
        ],
      },
      {
        heading: "Why we do not publish numbers yet",
        paragraphs: [
          "Credible carbon reporting needs measured data and a stated method. We have neither published, so any figure we offered now would be a guess. We would rather tell you that plainly.",
          "If we measure our footprint, we will publish the method, the scope covered and the result on this page.",
        ],
      },
      {
        heading: "For organization customers",
        paragraphs: [
          "If your organization needs supplier sustainability information for procurement, email sales@myiqchecker.com with your questionnaire. We will answer accurately, including saying where we do not yet have data.",
        ],
      },
      {
        heading: "Related commitments",
        paragraphs: [
          "Our broader environmental, social and governance approach is summarised on /esg. Social responsibility, including fairness in testing, is covered on /csr and /platform/fairness-review.",
        ],
      },
    ],
    faqs: [
      { q: "What is your carbon footprint?", a: "It has not been measured or published. We will post figures and method here if we do." },
      { q: "Are your data centres renewable-powered?", a: "We have not published that information." },
      { q: "Can you complete our supplier sustainability questionnaire?", a: "Yes. Send it to sales@myiqchecker.com and we will answer accurately." },
    ],
    related: ["/esg", "/csr", "/legal/data-location-and-security", "/governance"],
    cta: "learn",
    sourceNote: "Educational; data location and retention from live /privacy",
  },
  {
    path: "/esg",
    navLabel: "ESG",
    title: "Environmental, social and governance",
    metaTitle: "ESG Approach: Environment, Social and Governance",
    metaDescription:
      "MyIQChecker's ESG approach in plain terms: digital-only delivery, fairness in testing, data protection and governance, and what is not yet measured or reported.",
    eyebrow: "Responsibility",
    intro:
      "This page summarises how MyIQChecker approaches environmental, social and governance questions. We describe what we do and say clearly where nothing has been measured or published.",
    layout: "feature",
    keyPoints: [
      "Environment: digital-only service, no figures yet",
      "Social: language-independent, picture-based testing",
      "Governance: published policies and clear contacts",
      "No ESG rating or certification is claimed",
    ],
    sections: [
      {
        heading: "Environment",
        paragraphs: [
          "The service is delivered entirely online. There is no paper and no travel to test centres. We have not measured our energy use or emissions and do not publish carbon figures.",
          "Details are on /sustainability, and will be expanded there if measurements are made.",
        ],
      },
      {
        heading: "Social: fairness in assessment",
        paragraphs: [
          "The most significant social effect of an IQ test is how its results are used. Picture-based questions reduce the advantage of native speakers and strong readers, which matters when organizations assess people from different backgrounds.",
          "We also say clearly that a score should never be the only basis for a hiring or education decision. The /platform/fairness-review page describes how questions are reviewed for bias.",
        ],
      },
      {
        heading: "Social: privacy and age limits",
        paragraphs: [
          "Users must be 13 or older, and under-18s need parental consent. Personal data is encrypted with AES-256 at rest and TLS 1.3 in transit, and individuals can exercise data rights by emailing privacy@myiqchecker.com.",
        ],
      },
      {
        heading: "Governance",
        paragraphs: [
          "Our Privacy Policy and Terms are published with an updated date, and there are dedicated contacts for privacy, security, legal and billing questions. See /governance for how we approach oversight and decision-making.",
        ],
        bullets: [
          "privacy@myiqchecker.com for data rights",
          "security@myiqchecker.com for vulnerabilities",
          "legal@myiqchecker.com for policy questions",
        ],
      },
      {
        heading: "What we do not claim",
        paragraphs: [
          "We do not hold an ESG rating, have not published an ESG report and do not claim alignment with any reporting framework. If that changes, this page will link to the published material.",
        ],
      },
    ],
    faqs: [
      { q: "Do you publish an ESG report?", a: "No. Nothing has been published yet." },
      { q: "Do you have an ESG rating?", a: "No rating is claimed." },
      { q: "Where can I send an ESG questionnaire?", a: "Email sales@myiqchecker.com." },
    ],
    related: ["/sustainability", "/csr", "/governance", "/platform/fairness-review"],
    cta: "learn",
    sourceNote: "Live /privacy and /terms; otherwise educational",
  },
  {
    path: "/csr",
    navLabel: "CSR",
    title: "Corporate social responsibility",
    metaTitle: "Social Responsibility: How MyIQChecker Acts",
    metaDescription:
      "How MyIQChecker approaches social responsibility through fair, language-independent testing, honest use of scores and protecting young users and personal data.",
    eyebrow: "Responsibility",
    intro:
      "For an assessment company, social responsibility starts with the product: how fair the test is and how results are used. We do not publish charitable donations or community programmes, and we do not claim any.",
    layout: "feature",
    keyPoints: [
      "Fairness of the test is our main responsibility",
      "Scores should never be the sole basis for decisions",
      "Users must be 13+; under-18s need parental consent",
      "No donations or programmes are claimed",
    ],
    sections: [
      {
        heading: "Responsibility through the product",
        paragraphs: [
          "IQ scores can affect how people see themselves and how others treat them. That gives us a responsibility to make the test as fair as we can and to explain results honestly.",
          "Using pictures instead of words reduces the influence of language and reading ability. It does not remove every source of bias, and we say so.",
        ],
      },
      {
        heading: "Guidance on using scores",
        paragraphs: [
          "We tell organizations that a score is one piece of evidence, not a verdict. It should sit alongside interviews, work samples and other information, and it should not be used to exclude people on grounds unrelated to the job.",
        ],
        bullets: [
          "Use scores alongside other evidence",
          "Tell candidates how results will be used",
          "Do not treat a single score as fixed ability",
        ],
      },
      {
        heading: "Protecting young people",
        paragraphs: [
          "The minimum age is 13, and anyone under 18 needs parental consent. Reports for younger users should be read with an adult who can put the result in context.",
        ],
      },
      {
        heading: "Honest communication",
        paragraphs: [
          "We avoid exaggerated claims about what an online test can tell you. Our /science page explains the method and its limits in plain language.",
        ],
      },
      {
        heading: "Community and giving",
        paragraphs: [
          "We have not published any charitable partnerships, donations or volunteering programmes. If we start one, it will be described here with real details. Ideas or partnership proposals can go to contact@myiqchecker.com.",
        ],
      },
    ],
    faqs: [
      { q: "Do you donate tests to schools or charities?", a: "No such programme is published. Proposals can be sent to contact@myiqchecker.com." },
      { q: "Is the test fair to non-native speakers?", a: "It is picture-based to reduce language effects. See /platform/fairness-review for how bias is reviewed." },
      { q: "Can children take the test?", a: "Users must be 13 or older, and under-18s need parental consent." },
    ],
    related: ["/esg", "/platform/fairness-review", "/science", "/sustainability"],
    cta: "learn",
    sourceNote: "Live /science, /terms and /privacy; otherwise educational",
  },
  {
    path: "/governance",
    navLabel: "Governance",
    title: "Corporate governance",
    metaTitle: "Governance at MyIQChecker: Policies and Oversight",
    metaDescription:
      "How MyIQChecker approaches governance: published policies, clear contacts for privacy, security and legal questions, and how changes to the test are handled.",
    eyebrow: "Company",
    intro:
      "Good governance for an assessment platform means clear policies, accountable contacts and careful handling of changes to the test and to personal data. This page describes that approach; we do not publish board or leadership names here.",
    layout: "policy",
    keyPoints: [
      "Privacy Policy and Terms are published with update dates",
      "Dedicated contacts for privacy, security, legal and billing",
      "Changes to scoring or reports are announced",
      "No board or leadership details are published on this site",
    ],
    sections: [
      {
        heading: "Published policies",
        paragraphs: [
          "Our Privacy Policy and Terms of Service set the rules for the service. Each shows the date it was last updated, and the full policy always prevails over any summary on this site.",
          "Plain-language summaries of retention, data rights and data location are on the /legal pages, so people can understand the rules without reading every clause.",
        ],
      },
      {
        heading: "Accountable contacts",
        paragraphs: [
          "Different questions go to the people best placed to answer them. Using the right address gets you a faster and more accurate response.",
        ],
        bullets: [
          "privacy@myiqchecker.com: personal data and data rights",
          "security@myiqchecker.com: vulnerabilities and phishing",
          "legal@myiqchecker.com: policy and legal questions",
          "billing@myiqchecker.com: payments and refunds",
          "support@myiqchecker.com: account and test help",
        ],
      },
      {
        heading: "Changes to the assessment",
        paragraphs: [
          "Changes to how questions are scored or how results are presented can affect how people understand their reports. We treat those as significant changes and announce them on /news.",
          "Questions are reviewed for fairness before use, as described on /platform/fairness-review.",
        ],
      },
      {
        heading: "Data protection oversight",
        paragraphs: [
          "Personal data is stored in the EU (Frankfurt) or India (Mumbai), encrypted with AES-256 at rest and TLS 1.3 in transit. Retention periods are fixed in the Privacy Policy: 5 years for results, 30 days for logs and 7 years for payment records.",
        ],
      },
      {
        heading: "Leadership and structure",
        paragraphs: [
          "We do not publish board members, leadership biographies or ownership details on this site. If you need corporate information for contracting or due diligence, email legal@myiqchecker.com.",
        ],
      },
    ],
    faqs: [
      { q: "Who is on your board?", a: "We do not publish board details on this site. Contracting questions can go to legal@myiqchecker.com." },
      { q: "Where are your policies?", a: "See /privacy and /terms. Each shows its last-updated date." },
      { q: "Who handles complaints about data use?", a: "Email privacy@myiqchecker.com." },
    ],
    related: ["/trust", "/trust/compliance", "/privacy-policy", "/terms-of-service", "/legal/your-data-rights"],
    cta: "learn",
    sourceNote: "Live /privacy, /terms and /contact",
  },
  {
    path: "/trust",
    navLabel: "Trust",
    title: "Trust center",
    metaTitle: "Trust Center: Security, Privacy and Compliance",
    metaDescription:
      "One place for how MyIQChecker protects your data: AES-256 and TLS 1.3 encryption, EU or India storage, retention periods, compliance stance and how to report issues.",
    eyebrow: "Trust",
    intro:
      "People share sensitive results with us, and organizations trust us with candidate data. This trust center brings together what we do to protect that data and states clearly what we do not claim.",
    layout: "feature",
    keyPoints: [
      "AES-256 encryption at rest, TLS 1.3 in transit",
      "Data stored in the EU (Frankfurt) or India (Mumbai)",
      "Results 5 years, logs 30 days, payments 7 years",
      "No third-party certifications claimed",
      "Report vulnerabilities to security@myiqchecker.com",
    ],
    sections: [
      {
        heading: "Security",
        paragraphs: [
          "Data is encrypted with AES-256 at rest and TLS 1.3 in transit. Details, and what is not published, are on /trust/security.",
        ],
      },
      {
        heading: "Privacy",
        paragraphs: [
          "We collect what the service needs, keep it for fixed periods and let you exercise your rights by email. A summary is on /trust/privacy and the full policy on /privacy.",
        ],
        bullets: ["Results kept 5 years", "Logs kept 30 days", "Payment records kept 7 years"],
      },
      {
        heading: "Compliance and certifications",
        paragraphs: [
          "We publish our policies and data-handling facts. We do not currently claim any third-party security certifications or audit reports, and /trust/certifications explains why we say so plainly.",
        ],
      },
      {
        heading: "Reporting a problem",
        paragraphs: [
          "If you find a vulnerability, email security@myiqchecker.com and follow /trust/responsible-disclosure. Account access problems go to support@myiqchecker.com and data questions to privacy@myiqchecker.com.",
        ],
      },
      {
        heading: "For organizations doing due diligence",
        paragraphs: [
          "If your procurement team has a security or privacy questionnaire, send it to sales@myiqchecker.com. We will answer from the facts on these pages and tell you where information is not yet available.",
        ],
      },
    ],
    faqs: [
      { q: "Is my data encrypted?", a: "Yes. AES-256 at rest and TLS 1.3 in transit." },
      { q: "Where is my data stored?", a: "In the EU (Frankfurt) or India (Mumbai)." },
      { q: "Are you SOC 2 or ISO 27001 certified?", a: "We do not claim either. See /trust/certifications." },
      { q: "How do I report a vulnerability?", a: "Email security@myiqchecker.com. See /trust/responsible-disclosure." },
    ],
    related: ["/trust/security", "/trust/privacy", "/trust/compliance", "/trust/certifications", "/trust/responsible-disclosure"],
    cta: "organization",
    sourceNote: "Live /privacy and homepage security facts",
  },
  {
    path: "/trust/security",
    navLabel: "Security",
    title: "Security at MyIQChecker",
    metaTitle: "Security: Encryption, Storage and Reporting Issues",
    metaDescription:
      "Security facts for MyIQChecker: AES-256 encryption at rest, TLS 1.3 in transit, EU or India storage, 30-day logs, and how to report vulnerabilities safely.",
    eyebrow: "Trust",
    intro:
      "This page sets out the security measures MyIQChecker publishes and the things it does not. Data is encrypted with AES-256 at rest and TLS 1.3 in transit, and stored in the EU (Frankfurt) or India (Mumbai).",
    layout: "policy",
    keyPoints: [
      "AES-256 encryption at rest",
      "TLS 1.3 encryption in transit",
      "Region-pinned storage: EU (Frankfurt) or India (Mumbai)",
      "Logs retained for 30 days",
      "Vulnerabilities to security@myiqchecker.com",
    ],
    sections: [
      {
        heading: "Encryption",
        paragraphs: [
          "Stored data, including results and reports, is encrypted with AES-256. Data moving between your browser and the service is protected with TLS 1.3, the current version of the protocol behind HTTPS.",
          "In practice this means someone intercepting your connection cannot read your answers, and stored data is not readable without the keys.",
        ],
      },
      {
        heading: "Where data lives",
        paragraphs: [
          "Data is region-pinned to the EU (Frankfurt) or India (Mumbai). The live site does not explain how the region is chosen for a given account; ask privacy@myiqchecker.com if it matters to you.",
        ],
      },
      {
        heading: "Logs and retention",
        paragraphs: [
          "Logs are kept for 30 days. Results are kept for 5 years and payment records for 7 years. Shorter log retention limits how much operational data exists at any time.",
        ],
      },
      {
        heading: "What you can do",
        paragraphs: [
          "Most account compromises start with reused passwords or phishing. A few habits protect you well.",
        ],
        bullets: [
          "Use a unique, strong password for your account",
          "Only sign in at myiqchecker.com/login",
          "Forward suspicious emails to security@myiqchecker.com",
          "Download your PDF report and store it safely",
        ],
      },
      {
        heading: "What is not published",
        paragraphs: [
          "We do not publish a penetration-testing schedule, a bug bounty, a response time for security reports or third-party certifications. We will not guess at those. Details will be added here as they become available.",
        ],
      },
    ],
    faqs: [
      { q: "Is TLS 1.3 secure?", a: "It is the current version of TLS and is widely regarded as the strongest standard for protecting data in transit." },
      { q: "Do you have two-factor authentication?", a: "The live site does not describe it. Ask support@myiqchecker.com." },
      { q: "Do you run a bug bounty?", a: "No bug bounty is published. Report issues to security@myiqchecker.com." },
    ],
    related: ["/trust", "/trust/responsible-disclosure", "/legal/data-location-and-security", "/help/reporting-a-security-issue"],
    cta: "organization",
    sourceNote: "Live /privacy and homepage security facts",
  },
  {
    path: "/trust/privacy",
    navLabel: "Privacy",
    title: "Privacy at MyIQChecker",
    metaTitle: "Privacy Overview: How We Handle Your Test Data",
    metaDescription:
      "A plain-language overview of MyIQChecker privacy: what is kept and for how long, where it is stored, your data rights and how to contact privacy@myiqchecker.com.",
    eyebrow: "Trust",
    intro:
      "IQ results are personal, and we treat them that way. This page summarises how MyIQChecker handles personal data; the full Privacy Policy always prevails.",
    layout: "policy",
    keyPoints: [
      "Results kept 5 years, logs 30 days, payments 7 years",
      "Stored in the EU (Frankfurt) or India (Mumbai)",
      "Encrypted with AES-256 and TLS 1.3",
      "Data rights via privacy@myiqchecker.com",
      "Minimum age 13; under-18s need parental consent",
    ],
    sections: [
      {
        heading: "What we collect",
        paragraphs: [
          "Signing up asks for your name, email, phone and a password, and your country is detected to set the currency. Taking the test creates answers and results, which produce your report.",
          "Organization candidates take the test by invitation and do not need an account; the inviting organization receives their score and report.",
        ],
      },
      {
        heading: "How long it is kept",
        paragraphs: [
          "Retention periods are set in the Privacy Policy. See /legal/data-retention for a fuller summary.",
        ],
        bullets: ["Results: 5 years", "Logs: 30 days", "Payment records: 7 years"],
      },
      {
        heading: "Where and how it is protected",
        paragraphs: [
          "Data is stored in the EU (Frankfurt) or India (Mumbai), encrypted with AES-256 at rest and TLS 1.3 in transit.",
        ],
      },
      {
        heading: "Your rights",
        paragraphs: [
          "You can ask for access to, correction of or deletion of your data by emailing privacy@myiqchecker.com from your account email. There is no published self-service deletion. Payment records may need to be kept for their own retention period.",
          "If you tested for an organization, it holds its own copy of your report and you should ask it directly about how it keeps that copy.",
        ],
      },
      {
        heading: "Young users",
        paragraphs: [
          "The minimum age is 13, and users under 18 need parental consent.",
        ],
      },
    ],
    faqs: [
      { q: "Can I delete my results?", a: "Email privacy@myiqchecker.com from your account email saying what you want deleted." },
      { q: "Does my employer see my score?", a: "If an organization invited you, it receives your score and report." },
      { q: "Do you sell my data?", a: "Read /privacy for the authoritative answer on how data is used and shared." },
    ],
    related: ["/privacy-policy", "/legal/your-data-rights", "/legal/data-location-and-security", "/trust"],
    cta: "individual",
    sourceNote: "Live /privacy",
  },
  {
    path: "/trust/compliance",
    navLabel: "Compliance",
    title: "Compliance",
    metaTitle: "Compliance: Our Data Protection Approach",
    metaDescription:
      "How MyIQChecker approaches compliance: published policies, fixed retention, regional storage, data rights by email and support for organization due diligence.",
    eyebrow: "Trust",
    intro:
      "Compliance for us means following our published policies, honouring data rights and giving organizations accurate answers for their own obligations. We do not claim certifications or audits we do not hold.",
    layout: "policy",
    keyPoints: [
      "Policies published with update dates",
      "Fixed retention periods",
      "Regional storage in the EU or India",
      "Data rights handled via privacy@myiqchecker.com",
      "No third-party audit reports claimed",
    ],
    sections: [
      {
        heading: "Our approach",
        paragraphs: [
          "We build compliance from concrete commitments: what we collect, how long we keep it, where it is stored and how people can exercise their rights. These are written into the Privacy Policy and Terms.",
          "Where an organization has its own obligations, for example under employment or data protection law in its country, it remains responsible for how it uses candidate results.",
        ],
      },
      {
        heading: "Data protection building blocks",
        paragraphs: ["The facts organizations most often ask about are published."],
        bullets: [
          "Storage: EU (Frankfurt) or India (Mumbai)",
          "Encryption: AES-256 at rest, TLS 1.3 in transit",
          "Retention: results 5 years, logs 30 days, payments 7 years",
          "Rights requests: privacy@myiqchecker.com",
        ],
      },
      {
        heading: "Organizations using candidate assessments",
        paragraphs: [
          "If you use MyIQChecker in hiring, tell candidates how their results will be used, use scores alongside other evidence and keep your copies of reports only as long as you need them.",
          "Questions about contractual terms or data processing arrangements go to legal@myiqchecker.com.",
        ],
      },
      {
        heading: "What we do not claim",
        paragraphs: [
          "We do not publish third-party audit reports or certifications such as SOC 2 or ISO 27001, and we do not claim compliance with sector frameworks such as HIPAA. If that changes, details will be published on /trust/certifications.",
        ],
      },
      {
        heading: "Questionnaires and due diligence",
        paragraphs: [
          "Send security and privacy questionnaires to sales@myiqchecker.com. We answer from published facts and say plainly where information is not available.",
        ],
      },
    ],
    faqs: [
      { q: "Do you sign data processing agreements?", a: "Ask legal@myiqchecker.com about contractual terms for your organization." },
      { q: "Are you GDPR compliant?", a: "Data can be stored in the EU and rights are handled via privacy@myiqchecker.com. For specific legal questions, ask legal@myiqchecker.com." },
      { q: "Who is responsible for how we use candidate scores?", a: "Your organization is responsible for how it uses results in its decisions." },
    ],
    related: ["/trust/certifications", "/governance", "/legal/your-data-rights", "/terms-of-service"],
    cta: "organization",
    sourceNote: "Live /privacy and /terms",
  },
  {
    path: "/trust/certifications",
    navLabel: "Certifications",
    title: "Certifications and audits",
    metaTitle: "Certifications: What MyIQChecker Does and Does Not Hold",
    metaDescription:
      "MyIQChecker does not currently claim SOC 2, ISO 27001 or other certifications. See the security facts that are published and how to ask about due diligence.",
    eyebrow: "Trust",
    intro:
      "MyIQChecker does not currently claim any third-party security or privacy certifications. This page explains that plainly, lists what is published instead and says how certification details will be shared if they are obtained.",
    layout: "policy",
    keyPoints: [
      "No SOC 2, ISO 27001 or similar certification claimed",
      "No third-party audit reports published",
      "Published facts: AES-256, TLS 1.3, EU or India storage",
      "Any future certification will be listed here",
    ],
    sections: [
      {
        heading: "Our current position",
        paragraphs: [
          "We hold no certifications that we can list here. That includes SOC 2, ISO 27001 and HIPAA, which we do not claim. If you see a badge or claim suggesting otherwise, it is not from us.",
          "We think saying this clearly is more useful to you than vague language that implies certification.",
        ],
      },
      {
        heading: "What is published instead",
        paragraphs: ["These facts are stated in our policies and can be relied on."],
        bullets: [
          "AES-256 encryption at rest",
          "TLS 1.3 encryption in transit",
          "Storage in the EU (Frankfurt) or India (Mumbai)",
          "Retention: results 5 years, logs 30 days, payments 7 years",
        ],
      },
      {
        heading: "How to read certifications generally",
        paragraphs: [
          "A certification shows that an auditor checked certain controls at a point in time against a named standard. It is useful evidence, but it is worth checking the scope, the date and the issuing body for any vendor.",
        ],
      },
      {
        heading: "If we obtain one",
        paragraphs: [
          "Any certification or audit will be listed here with its standard, scope and date, and announced on /news. Reports that can be shared will be available on request.",
        ],
      },
      {
        heading: "Due diligence today",
        paragraphs: [
          "If your procurement process requires certification, tell us early. Email sales@myiqchecker.com with your requirements and we will answer accurately so you can decide.",
        ],
      },
    ],
    faqs: [
      { q: "Are you SOC 2 certified?", a: "No. We do not claim SOC 2." },
      { q: "Are you ISO 27001 certified?", a: "No. We do not claim ISO 27001." },
      { q: "Can I see an audit report?", a: "No third-party audit reports are published." },
    ],
    related: ["/trust", "/trust/compliance", "/trust/security", "/legal/data-location-and-security"],
    cta: "organization",
    sourceNote: "Live /privacy; no certifications are published",
  },
  {
    path: "/trust/responsible-disclosure",
    navLabel: "Responsible Disclosure",
    title: "Responsible disclosure",
    metaTitle: "Responsible Disclosure: Reporting Vulnerabilities",
    metaDescription:
      "Found a security vulnerability in MyIQChecker? Report it privately to security@myiqchecker.com. What to include, testing rules and what to expect after reporting.",
    eyebrow: "Trust",
    intro:
      "If you believe you have found a security vulnerability in MyIQChecker, please report it privately to security@myiqchecker.com. This page explains how to report and how to test responsibly.",
    layout: "steps",
    keyPoints: [
      "Report privately to security@myiqchecker.com",
      "Never access or keep other people's data",
      "One issue per email, with reproduction steps",
      "No bug bounty is published",
    ],
    steps: [
      { title: "Confirm the issue", text: "Check it using only your own account and data, with the minimum testing needed." },
      { title: "Write it down", text: "Note the affected URL or feature, the steps to reproduce it and the impact you believe it has." },
      { title: "Report privately", text: "Email security@myiqchecker.com, one issue per message, with screenshots of your own account only." },
      { title: "Keep it confidential", text: "Do not share details publicly while the team investigates and fixes the issue." },
      { title: "Follow up if needed", text: "If you have more information, reply on the same email thread so the report stays together." },
    ],
    sections: [
      {
        heading: "What to report",
        paragraphs: [
          "Report anything that could expose personal data, results or payment information, let someone act as another user or bypass access controls.",
        ],
        bullets: [
          "Access to another user's data or reports",
          "Authentication or session weaknesses",
          "Injection or cross-site scripting issues",
          "Phishing or impersonation using our name",
        ],
      },
      {
        heading: "Testing rules",
        paragraphs: [
          "Test only against your own account. Do not access, change, download or keep other people's data. Stop and report as soon as you see data that is not yours.",
          "Do not run denial-of-service tests, spam, social engineering against staff or users, or automated scanning that could degrade the service.",
        ],
      },
      {
        heading: "What to include",
        paragraphs: [
          "A clear report helps us fix things quickly: what you found, where, how to reproduce it, and what an attacker could do with it. Do not include passwords, tokens or other users' personal information.",
        ],
      },
      {
        heading: "What is not published",
        paragraphs: [
          "We do not publish a bug bounty, reward amounts, a response-time commitment or a disclosure timeline. We will not invent them here. Details will be added to this page if they are introduced.",
        ],
      },
      {
        heading: "Not a vulnerability?",
        paragraphs: [
          "If your own account was accessed without permission, email support@myiqchecker.com. Questions about personal data go to privacy@myiqchecker.com.",
        ],
      },
    ],
    faqs: [
      { q: "Do you pay rewards?", a: "No bug bounty or rewards are published." },
      { q: "How quickly will you respond?", a: "No response time is published. Please allow time for investigation before following up." },
      { q: "Can I publish my findings?", a: "Please keep details private while we investigate and fix the issue." },
    ],
    related: ["/help/reporting-a-security-issue", "/trust/security", "/trust", "/contact"],
    cta: "learn",
    sourceNote: "Live /contact and /privacy; help article on reporting security issues",
  },
];
