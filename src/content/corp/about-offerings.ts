import type { CorpPage } from "./types";

export const pages: CorpPage[] = [
  {
    path: "/about/our-story",
    navLabel: "Our Story",
    title: "Our story: a real number without the theatre",
    metaTitle: "Our Story: Why MyIQChecker Was Built",
    metaDescription: "Why MyIQChecker exists: a picture-based, language-independent IQ test with a published scoring formula, honest reports and pay-per-test pricing.",
    eyebrow: "About",
    intro: "MyIQChecker began with a simple frustration: most online IQ tests either flatter people with inflated numbers or hide their method behind marketing. We set out to build an image-based assessment that is fair across languages, quick to take and backed by a report worth reading.",
    layout: "article",
    keyPoints: [
      "Built around picture-based items so language is not a barrier",
      "Scoring formula published openly on the Science page",
      "No gamification, streaks or false praise in results",
      "Serves both curious individuals and organizations assessing groups",
      "Pay per test, with lifetime access to reports"
    ],
    sections: [
      {
        heading: "The problem we wanted to fix",
        paragraphs: [
          "Search for an online IQ test and you will find plenty of quizzes that ask a handful of questions, then demand payment before showing a suspiciously flattering score. Few explain how the number was calculated, and many rely on vocabulary or general knowledge that quietly favours native speakers of one language.",
          "That leaves people with a number they cannot interpret and organizations with results they cannot defend. We thought a reasoning assessment should do the opposite: show its working, treat every test-taker the same way and be clear about what it does not measure."
        ]
      },
      {
        heading: "Why we chose pictures over words",
        paragraphs: [
          "Every MyIQChecker question is built from figures linked by a rule. You find the piece that completes the pattern. Because nothing depends on reading or vocabulary, the same test works for people in different regions and with different first languages.",
          "Each test draws a balanced sample across four sub-skills: pattern recognition, abstract reasoning, symmetry and visual sequencing. Item difficulty is calibrated on historical attempts, and each retake draws a fresh, randomized set of questions."
        ]
      },
      {
        heading: "Choosing transparency as a feature",
        paragraphs: [
          "We publish the scoring formula. Accuracy is combined with a time bonus bounded between 0.7 and 1.3, then placed on a scale with a mean of 100 and a standard deviation of 15, bounded between 40 and 200. Norms are re-fit every quarter.",
          "Reliability and validity figures on the Science page are labelled clearly as targets rather than presented as study results. We would rather be precise about what we know than impressive about what we do not."
        ]
      },
      {
        heading: "From individuals to organizations",
        paragraphs: [
          "The product started with individuals who wanted a standardized number with an explanation behind it. They can try 20 questions free, then unlock a 10-page PDF report and compare attempts side by side over time.",
          "HR teams, recruiters and educators asked for the same assessment at scale, so the organization workspace added credit pools that never expire, bulk invites by CSV or magic link, Owner and Staff roles, an audit log and reports carrying the organization's own logo and colours."
        ]
      },
      {
        heading: "Where the story goes next",
        paragraphs: [
          "We keep improving the question bank using anonymized aggregates only. Individual results are never sold, and individual answers are never used to train third-party AI models.",
          "Company milestones and history beyond what is described here are published on this site as they become available. If you have a question about MyIQChecker's background, write to contact@myiqchecker.com."
        ]
      }
    ],
    faqs: [
      { q: "What makes MyIQChecker different from other online IQ tests?", a: "It uses only picture-based items, publishes its scoring formula, re-fits norms quarterly and avoids gamified or flattering results. Reports state plainly that they are informational, not clinical." },
      { q: "Is MyIQChecker a clinical assessment?", a: "No. Reports are informational. IQ does not measure creativity, social skills, motivation or domain knowledge, and the site says so plainly." },
      { q: "Who can I contact about the company?", a: "General questions go to contact@myiqchecker.com. Press, partnership and organizational enquiries can also start there or through the contact page." }
    ],
    related: ["/about", "/about/mission-and-vision", "/about/values", "/science", "/how-it-works"],
    cta: "learn",
    sourceNote: "myiqchecker.com /about and /science pages"
  },
  {
    path: "/about/mission-and-vision",
    navLabel: "Mission & Vision",
    title: "Our mission and vision",
    metaTitle: "Mission and Vision | Fair, Transparent IQ Testing",
    metaDescription: "MyIQChecker's mission is fair, transparent reasoning assessment for everyone. Read the vision behind picture-based items, open scoring and privacy-first design.",
    eyebrow: "About",
    intro: "Our mission is to give individuals and organizations a fair, transparent measure of visual reasoning that anyone can take regardless of language. Our vision is an assessment people can understand, trust and use responsibly.",
    layout: "article",
    keyPoints: [
      "Mission: fair, language-independent reasoning assessment",
      "Vision: scores people can understand and verify",
      "Privacy-first handling of every result",
      "Honest limits stated alongside every report"
    ],
    sections: [
      {
        heading: "Our mission",
        paragraphs: [
          "MyIQChecker exists to provide an image-based IQ assessment that is fair across languages, quick to take and backed by a report worth reading. That means removing vocabulary and cultural knowledge from the questions and keeping the focus on reasoning with shapes, patterns and sequences.",
          "It also means giving people a standardized number with an explanation behind it: a composite IQ, a percentile, bell-curve placement, sub-skill bands, a geographic benchmark and a written narrative in a 10-page PDF report."
        ]
      },
      {
        heading: "Our vision",
        paragraphs: [
          "We want online cognitive assessment to be something people can check rather than simply believe. A published formula, quarterly norm updates and clearly labelled quality targets are the foundation of that vision.",
          "For organizations, the vision is consistency: every candidate, student or employee sees the same style of test and every reviewer sees the same report format, so results can sit fairly alongside interviews and work samples."
        ]
      },
      {
        heading: "What we will not do",
        paragraphs: [
          "A clear mission includes clear limits. We will not pretend a 20-minute test captures anyone's full potential, and we will not add streaks, badges or false praise to make a result feel more exciting than it is.",
          "We do not sell individual results, and individual answers are never used to train third-party AI models. Only anonymized aggregates are used to improve the question bank."
        ],
        bullets: [
          "No inflated or flattering scores",
          "No subscription traps: pay per test",
          "No clinical claims"
        ]
      },
      {
        heading: "How the mission shows up in the product",
        paragraphs: [
          "Fairness shows up in picture-based items and a balanced sample across four sub-skills. Transparency shows up in the Science page. Privacy shows up in AES-256 encryption at rest, TLS 1.3 in transit and data storage in the EU (Frankfurt) or India (Mumbai).",
          "Fair pricing shows up too: individuals pay per test with lifetime access to reports, organization credits never expire, and if a test fails because of a platform issue the credit is restored automatically."
        ]
      },
      {
        heading: "Holding ourselves accountable",
        paragraphs: [
          "If you think something on the site or in a report falls short of this mission, we want to hear about it. Product feedback can go to contact@myiqchecker.com, and privacy concerns to privacy@myiqchecker.com.",
          "We review feedback during business hours, Monday to Friday, 9:00 to 18:00 IST, and update public pages when our approach changes."
        ]
      }
    ],
    faqs: [
      { q: "Why is language independence part of the mission?", a: "Questions that rely on vocabulary favour people who know the test language well. Picture-based items let the same assessment work across regions and first languages." },
      { q: "Does MyIQChecker claim to measure intelligence completely?", a: "No. IQ is one signal. It does not measure creativity, social skills, motivation or domain knowledge." },
      { q: "Where can I read the scoring method?", a: "The full formula and the quality targets are published on the Science page." }
    ],
    related: ["/about/our-story", "/about/values", "/science", "/privacy-policy", "/about"],
    cta: "learn",
    sourceNote: "myiqchecker.com /about and /science pages"
  },
  {
    path: "/about/values",
    navLabel: "Values",
    title: "The values behind MyIQChecker",
    metaTitle: "Our Values: Honesty, Transparency and Privacy",
    metaDescription: "The principles that guide MyIQChecker: honest standardized scoring, transparent math, privacy-first handling of results and fair pay-per-test pricing.",
    eyebrow: "About",
    intro: "Principles only matter if they show up in the product. These are the four values that shape how MyIQChecker builds questions, scores answers, handles data and charges for tests.",
    layout: "feature",
    keyPoints: [
      "Honest scoring: mean 100, SD 15, range 40 to 200",
      "Transparent math published on the Science page",
      "Privacy first: results never sold",
      "Fair pricing with lifetime report access",
      "Plain statements about what IQ does not measure"
    ],
    sections: [
      {
        heading: "Honest, standardized scoring",
        paragraphs: [
          "Scores are placed on a standard scale with a mean of 100 and a standard deviation of 15, bounded between 40 and 200, and norms are re-fit every quarter. That keeps results comparable over time instead of drifting upward to keep customers happy.",
          "We avoid gamification, streaks and false praise. A report describes where a result sits and what it means, without dressing it up."
        ]
      },
      {
        heading: "Transparent math",
        paragraphs: [
          "The scoring formula is public. Accuracy is combined with a time bonus bounded between 0.7 and 1.3 before normalization, so anyone can see how speed and correctness interact.",
          "Reliability and validity figures are labelled as targets, not presented as study results. Being transparent includes being transparent about what is still a goal."
        ]
      },
      {
        heading: "Privacy-first handling",
        paragraphs: [
          "Data is encrypted with AES-256 at rest and TLS 1.3 in transit, and stored in the EU (Frankfurt) or India (Mumbai). Results are kept for 5 years.",
          "Individual results are never sold, and individual answers are never used to train third-party AI models. If an organization invites you, your score and report are shared with that organization; external cohort viewers see scores and reports only, never personal data."
        ]
      },
      {
        heading: "Fair pricing",
        paragraphs: [
          "Individuals pay per test with no subscription, and keep lifetime access to their reports. Unused individual credits are refundable within 30 days, and a test that fails because of a platform issue has its credit restored automatically.",
          "Organization credits never expire, and credits reserved for invitees who do not take the test within 8 days return to the pool."
        ]
      },
      {
        heading: "Responsible use",
        paragraphs: [
          "Reports are informational, not clinical. IQ does not measure creativity, social skills, motivation or domain knowledge, and we say so on the site and in our guidance to organizations.",
          "We encourage employers and educators to treat a score as one input alongside interviews, work samples and human judgment, never as the sole basis for a decision."
        ]
      }
    ],
    faqs: [
      { q: "Are these values enforced in the product?", a: "Yes. Each value maps to concrete behaviour: a published formula, encryption and regional storage, refund and credit-restoration rules, and plain limits stated in every report." },
      { q: "Can I get a refund?", a: "Unused individual credits are refundable within 30 days. Billing questions go to billing@myiqchecker.com." },
      { q: "Who sees my results?", a: "You do. If an organization invited you, that organization also sees your score and report. Results are never sold." }
    ],
    related: ["/about/mission-and-vision", "/science", "/privacy-policy", "/pricing", "/terms-of-service"],
    cta: "individual",
    sourceNote: "myiqchecker.com /about page"
  },
  {
    path: "/about/leadership",
    navLabel: "Leadership",
    title: "Leadership at MyIQChecker",
    metaTitle: "Leadership | How MyIQChecker Is Run",
    metaDescription: "How MyIQChecker is led: the responsibilities leadership owns, the principles it answers to, and how to reach the company with questions in the meantime.",
    eyebrow: "Company",
    intro: "This page describes how MyIQChecker is led and what leadership is accountable for. Individual leadership profiles are published here as they become available.",
    layout: "article",
    keyPoints: [
      "Leadership is accountable to the published principles",
      "Scoring, privacy and pricing decisions are documented publicly",
      "Profiles are added as they are published",
      "Questions can go to contact@myiqchecker.com today"
    ],
    sections: [
      {
        heading: "What this page covers",
        paragraphs: [
          "Visitors, candidates and organizations often want to know who stands behind an assessment before they rely on it. This page is where MyIQChecker publishes information about its leadership and the responsibilities they hold.",
          "We have not yet published individual biographies. Rather than fill the page with placeholders, we describe how decisions are made and where to direct questions. Profiles will be added here when they are ready."
        ]
      },
      {
        heading: "What leadership is accountable for",
        paragraphs: [
          "For an assessment company, the most important decisions concern measurement quality, data handling and fair commercial terms. Those decisions are reflected in public commitments rather than kept internal.",
          "That is why the scoring formula, quality targets, data locations, retention period and refund rules are all published on the site, where anyone can hold the company to them."
        ],
        bullets: [
          "Measurement: item selection, calibration and quarterly norm updates",
          "Privacy and security: encryption, regional storage and retention",
          "Commercial fairness: pay-per-test pricing, refunds and credit rules",
          "Responsible use: clear statements that reports are not clinical"
        ]
      },
      {
        heading: "How decisions are made public",
        paragraphs: [
          "Changes to how scores are calculated appear on the Science page. Changes to how data is handled appear in the Privacy Policy, and changes to commercial terms appear in the Terms and on the Pricing page.",
          "Policy pages carry an updated date so you can see when something last changed."
        ]
      },
      {
        heading: "Contacting leadership",
        paragraphs: [
          "General and press enquiries go to contact@myiqchecker.com. Organizational and partnership discussions go to sales@myiqchecker.com. Legal matters go to legal@myiqchecker.com, and security reports to security@myiqchecker.com.",
          "Messages are reviewed Monday to Friday, 9:00 to 18:00 IST, and routed to the right person."
        ]
      },
      {
        heading: "What to expect on this page",
        paragraphs: [
          "As profiles are published, each will describe the person's role and areas of responsibility. We will not list honours, affiliations or claims we cannot support.",
          "Until then, the best picture of how MyIQChecker is run comes from its principles on the About page and its published method on the Science page."
        ]
      }
    ],
    faqs: [
      { q: "Why are there no leadership bios yet?", a: "We publish only verified information. Profiles will appear on this page once they are ready." },
      { q: "How can I reach someone senior about a partnership?", a: "Email sales@myiqchecker.com or use the contact page, and your message will be routed appropriately." },
      { q: "Where are company decisions documented?", a: "On the Science, Privacy, Terms and Pricing pages, which change when the underlying decisions change." }
    ],
    related: ["/about/team", "/about/values", "/about", "/contact", "/science"],
    cta: "learn",
    sourceNote: "myiqchecker.com /about page; contact details from site configuration"
  },
  {
    path: "/about/team",
    navLabel: "Team",
    title: "The team behind MyIQChecker",
    metaTitle: "Our Team | The People Building MyIQChecker",
    metaDescription: "The kinds of work behind MyIQChecker: item design, scoring, engineering, privacy and support, plus how to reach the team and what is published next.",
    eyebrow: "Company",
    intro: "Building a fair reasoning assessment takes several kinds of work: designing picture-based items, calibrating scores, running a secure platform and helping the people who use it. This page explains how that work is organized and how to reach the team.",
    layout: "article",
    keyPoints: [
      "Item design and calibration across four sub-skills",
      "Engineering focused on security and reliability",
      "Support available Mon-Fri, 9:00-18:00 IST",
      "Team profiles published as they become available"
    ],
    sections: [
      {
        heading: "Assessment and item design",
        paragraphs: [
          "The core of the product is the question bank. Items are picture-based and cover pattern recognition, abstract reasoning, symmetry and visual sequencing. Difficulty is calibrated on historical attempts so easier and harder items can be mixed fairly within each test.",
          "Fairness reviews and quarterly norm updates are part of this ongoing work, using anonymized aggregates rather than any individual's answers."
        ]
      },
      {
        heading: "Platform and security",
        paragraphs: [
          "The platform delivers tests, scores them with the published formula and produces a 10-page PDF report. It also runs the organization workspace: credit pools, CSV invites, magic links, branded reports, roles and audit logs.",
          "Security work covers AES-256 encryption at rest, TLS 1.3 in transit and storage in the EU (Frankfurt) or India (Mumbai). Vulnerability reports go to security@myiqchecker.com."
        ]
      },
      {
        heading: "Support and customer success",
        paragraphs: [
          "Support helps individuals with tests, reports and billing, and helps organizations set up pools, invites and branding. The support team is reachable at support@myiqchecker.com, Monday to Friday, 9:00 to 18:00 IST.",
          "Billing questions go to billing@myiqchecker.com and privacy requests to privacy@myiqchecker.com, so each message reaches people who can resolve it."
        ]
      },
      {
        heading: "How we work",
        paragraphs: [
          "The team works to the same principles shown on the About page: honest scoring, transparent math, privacy-first handling and fair pricing. If a proposed feature would conflict with those, it does not ship.",
          "That includes resisting features common elsewhere, such as streaks, badges or flattering scores, that would make the product less honest."
        ]
      },
      {
        heading: "Team profiles and careers",
        paragraphs: [
          "Individual team profiles are not yet published. When they are, they will appear on this page with each person's role.",
          "If you are interested in working with MyIQChecker, write to contact@myiqchecker.com with a short note about the kind of work you do."
        ]
      }
    ],
    faqs: [
      { q: "How do I reach support?", a: "Email support@myiqchecker.com. The team responds Monday to Friday, 9:00 to 18:00 IST." },
      { q: "Does the team see my individual answers?", a: "Question-bank improvements use anonymized aggregates. Individual answers are never sold or used to train third-party AI models." },
      { q: "Is MyIQChecker hiring?", a: "Openings are posted when available. You can send an introduction to contact@myiqchecker.com." }
    ],
    related: ["/about/leadership", "/about/our-story", "/help", "/contact", "/about"],
    cta: "learn",
    sourceNote: "myiqchecker.com /about and /science pages; contact details from site configuration"
  },
  {
    path: "/about/locations",
    navLabel: "Locations",
    title: "Where MyIQChecker operates",
    metaTitle: "Locations, Data Regions and Support Hours",
    metaDescription: "Where MyIQChecker operates online: data stored in the EU (Frankfurt) or India (Mumbai), support hours in IST, and how to reach us from any country.",
    eyebrow: "Company",
    intro: "MyIQChecker is an online service, so you can take a test from anywhere with a browser. This page explains where your data is stored, when support is available and how to reach the right team.",
    layout: "article",
    keyPoints: [
      "Fully online: no test centre visit required",
      "Data stored in the EU (Frankfurt) or India (Mumbai)",
      "Support hours: Mon-Fri, 9:00-18:00 IST",
      "Local-currency prices shown at checkout"
    ],
    sections: [
      {
        heading: "An online-first service",
        paragraphs: [
          "Every MyIQChecker test is taken in the browser. Individuals start at the free trial and organizations send magic-link invites, so candidates can take the assessment wherever they are without creating an account.",
          "Because the questions are picture-based, the same test works for people in different regions and with different first languages. There is no regional version to choose."
        ]
      },
      {
        heading: "Data regions",
        paragraphs: [
          "Assessment data is stored in one of two regions: the EU (Frankfurt) or India (Mumbai). Data is encrypted with AES-256 at rest and TLS 1.3 in transit.",
          "Organizations with specific data-residency questions can discuss them with sales@myiqchecker.com, and privacy questions can go to privacy@myiqchecker.com."
        ]
      },
      {
        heading: "Support hours and time zone",
        paragraphs: [
          "Support operates Monday to Friday, 9:00 to 18:00 IST. Messages sent outside those hours are answered on the next business day.",
          "For the fastest help, use the address that matches your question so it goes straight to the right team."
        ],
        bullets: [
          "General: contact@myiqchecker.com",
          "Support: support@myiqchecker.com",
          "Sales and organizations: sales@myiqchecker.com",
          "Billing: billing@myiqchecker.com"
        ]
      },
      {
        heading: "Pricing across countries",
        paragraphs: [
          "On myiqchecker.com a single test is listed at $3.99 and a 3-pack at $9.99 in USD. Your local-currency price appears at checkout, and the live pricing is always authoritative.",
          "Organizations buy credits in bulk into a pool that never expires, which can be used for candidates in any country."
        ]
      },
      {
        heading: "Offices",
        paragraphs: [
          "We do not publish office addresses on this site at present. Correspondence and enquiries are handled by email and through the contact page.",
          "If office details are published in the future, they will appear on this page."
        ]
      }
    ],
    faqs: [
      { q: "Can I take the test from any country?", a: "Yes. The test runs in a browser and is picture-based, so it does not depend on language." },
      { q: "Can my organization choose where data is stored?", a: "Data is stored in the EU (Frankfurt) or India (Mumbai). Contact sales@myiqchecker.com to discuss residency needs." },
      { q: "Is there a physical office I can visit?", a: "Office addresses are not published at present. Please reach us by email or the contact page." }
    ],
    related: ["/contact", "/privacy-policy", "/pricing", "/help", "/about"],
    cta: "individual",
    sourceNote: "myiqchecker.com /about page and site configuration"
  },
  {
    path: "/about/awards-and-recognition",
    navLabel: "Awards & Recognition",
    title: "Awards and recognition",
    metaTitle: "Awards and Recognition | MyIQChecker",
    metaDescription: "How MyIQChecker approaches awards and recognition: what we will publish, what we will never claim, and the evidence you can check for yourself today.",
    eyebrow: "Company",
    intro: "This page lists awards and recognition MyIQChecker has received. None are listed at present; anything we add will be verifiable, and in the meantime you can judge the product by evidence that is already public.",
    layout: "article",
    keyPoints: [
      "No awards are claimed at present",
      "Only verifiable recognition will be listed",
      "The scoring formula is public for anyone to check",
      "Quality figures are labelled as targets, not results"
    ],
    sections: [
      {
        heading: "Our approach to recognition",
        paragraphs: [
          "Assessment companies sometimes lean on badges and accolades to build trust. We would rather earn trust through transparency, so we only list recognition that can be verified by a reader.",
          "No awards are listed on this page today. When MyIQChecker receives recognition, it will be added here with enough detail for you to confirm it."
        ]
      },
      {
        heading: "What we will never claim",
        paragraphs: [
          "We will not display certifications we do not hold, imply endorsements we have not received or present targets as achieved results. The Science page already follows this rule by labelling reliability and validity figures as targets.",
          "We also will not describe the test as clinical. Reports are informational and say so plainly."
        ]
      },
      {
        heading: "Evidence you can check today",
        paragraphs: [
          "Instead of awards, you can evaluate the product directly. Take the free 20-question trial, read the published scoring formula and review the privacy commitments.",
          "Organizations can run a small pilot with a credit pool before committing more widely, since credits never expire."
        ],
        bullets: [
          "Published scoring: mean 100, SD 15, range 40 to 200",
          "Norms re-fit every quarter",
          "AES-256 at rest, TLS 1.3 in transit",
          "Free trial with no card needed"
        ]
      },
      {
        heading: "Media and nominations",
        paragraphs: [
          "If you are a journalist, researcher or organizer who would like information about MyIQChecker, write to contact@myiqchecker.com. We can explain the method and share publicly available material.",
          "We respond Monday to Friday, 9:00 to 18:00 IST."
        ]
      },
      {
        heading: "Keeping this page current",
        paragraphs: [
          "This page will be updated as recognition is received. Each entry will state what was awarded and by whom, so it can be checked independently.",
          "Until then, the About and Science pages remain the best summary of what MyIQChecker stands for."
        ]
      }
    ],
    faqs: [
      { q: "Has MyIQChecker won any awards?", a: "None are listed at present. Verified recognition will be added to this page as it is received." },
      { q: "Does MyIQChecker hold security certifications?", a: "We do not claim any certifications on this site. Our published security measures include AES-256 encryption at rest, TLS 1.3 in transit and regional storage. Questions go to security@myiqchecker.com." },
      { q: "How can I evaluate quality without awards?", a: "Read the published formula on the Science page and try the free 20-question trial." }
    ],
    related: ["/science", "/about/values", "/about", "/how-it-works", "/contact"],
    cta: "learn",
    sourceNote: "myiqchecker.com /about and /science pages"
  },
  {
    path: "/products",
    navLabel: "Products",
    title: "MyIQChecker products",
    metaTitle: "Products: IQ Tests, Reports and Org Credits",
    metaDescription: "Everything MyIQChecker offers: a free 20-question trial, paid IQ tests with a 10-page PDF report, 3-packs, and pooled credits for organizations.",
    eyebrow: "Products",
    intro: "MyIQChecker offers one core assessment packaged for two audiences. Individuals can try it free and pay per test, while organizations buy pooled credits and manage many test-takers in one workspace.",
    layout: "feature",
    keyPoints: [
      "Free trial: 20 picture-based questions in 20 minutes",
      "Single test listed at $3.99, 3-pack at $9.99 (USD)",
      "10-page PDF report with lifetime access",
      "Organization credit pools that never expire",
      "Branded reports at no extra cost"
    ],
    sections: [
      {
        heading: "The core assessment",
        paragraphs: [
          "Every product is built on the same picture-based IQ test. Each question shows figures linked by a rule, and you choose the piece that completes the pattern. Tests draw a balanced sample across pattern recognition, abstract reasoning, symmetry and visual sequencing.",
          "Answers are scored with a published formula, normalized to a mean of 100 and a standard deviation of 15, with a bounded time bonus. Norms are re-fit every quarter."
        ]
      },
      {
        heading: "Free trial",
        paragraphs: [
          "The free trial is 20 picture-based questions in 20 minutes, with no card needed. It ends with a locked preview of your overall score.",
          "You decide whether to unlock the full report. There is no automatic charge and no subscription."
        ]
      },
      {
        heading: "Individual tests and 3-packs",
        paragraphs: [
          "On myiqchecker.com a single test is listed at $3.99 and a 3-pack at $9.99 in USD. Your local-currency price appears at checkout, and the live pricing is always authoritative.",
          "A 3-pack includes one test you can transfer to a friend. Retakes draw fresh, randomized questions and attempts can be compared side by side. Refer and earn adds bonus credits when friends take their first paid test."
        ]
      },
      {
        heading: "The 10-page report",
        paragraphs: [
          "Each paid test produces a 10-page PDF report with a composite IQ, percentile, bell-curve placement, sub-skill bands, a geographic benchmark and a written narrative.",
          "You keep lifetime access and can download it at any time. Reports are informational, not clinical."
        ]
      },
      {
        heading: "Organization credits",
        paragraphs: [
          "Organizations buy credits in bulk into a pool that never expires and can split them across roles, teams or campaigns. One test attempt uses one credit.",
          "Staff invite candidates individually or by CSV, candidates test via magic link without an account, and reports carry the organization's logo and colours. Credits reserved for no-shows return after 8 days."
        ],
        bullets: [
          "Owner and Staff roles",
          "Audit log and activity feed",
          "External cohort viewers who see scores and reports only"
        ]
      }
    ],
    faqs: [
      { q: "Is there a subscription?", a: "No. Individuals pay per test, and organization credits never expire." },
      { q: "What happens if a test fails?", a: "If a test fails because of a platform issue, the credit is restored automatically." },
      { q: "Can I get a refund on unused credits?", a: "Unused individual credits are refundable within 30 days." }
    ],
    related: ["/pricing", "/how-it-works", "/for-organizations", "/services", "/solutions"],
    cta: "individual",
    sourceNote: "myiqchecker.com /pricing, /about and section overviews"
  },
  {
    path: "/services",
    navLabel: "Services",
    title: "Services for individuals and organizations",
    metaTitle: "Services: Assessment, Reporting and Support",
    metaDescription: "The services around MyIQChecker tests: online delivery, standardized scoring, branded reporting, workspace administration, integrations and support.",
    eyebrow: "Services",
    intro: "Beyond the test itself, MyIQChecker provides the services that make an assessment usable: secure delivery, standardized scoring, clear reporting and help when you need it. Here is what is included and how to get it.",
    layout: "feature",
    keyPoints: [
      "Online test delivery with magic-link invites",
      "Standardized scoring with quarterly norm updates",
      "Branded 10-page reports for organizations",
      "Email support Mon-Fri, 9:00-18:00 IST"
    ],
    sections: [
      {
        heading: "Assessment delivery",
        paragraphs: [
          "Tests run in the browser. Individuals start from the free trial, and organization candidates receive a magic-link email so they can take the test without creating an account.",
          "Each test draws a fresh, randomized set of picture-based items, so retakes and different candidates do not see an identical paper."
        ]
      },
      {
        heading: "Scoring and reporting",
        paragraphs: [
          "Scoring uses the published formula, with a bounded time bonus and normalization to a mean of 100 and standard deviation of 15. Norms are re-fit every quarter so scores stay comparable.",
          "Reports arrive as a 10-page PDF with a composite IQ, percentile, sub-skill bands, a geographic benchmark and a written narrative. Organization reports carry your logo and colours at no extra cost."
        ]
      },
      {
        heading: "Workspace administration",
        paragraphs: [
          "Organizations get a workspace for managing credits, candidates, cohorts and reports. Owners control billing, settings and members; Staff manage candidates, cohorts and reports.",
          "An audit log and activity feed record what happened and when, and external cohort viewers can be given access to scores and reports without seeing personal data."
        ]
      },
      {
        heading: "Integrations",
        paragraphs: [
          "Teams that want to connect assessment results to their own systems can read about the options on the API and integrations page.",
          "For integration questions specific to your setup, contact sales@myiqchecker.com."
        ]
      },
      {
        heading: "Support",
        paragraphs: [
          "Help is available by email, Monday to Friday, 9:00 to 18:00 IST. The Help Center and FAQ answer common questions about tests, reports, credits and billing.",
          "Use the right address so your message reaches the right team."
        ],
        bullets: [
          "Tests and reports: support@myiqchecker.com",
          "Billing and refunds: billing@myiqchecker.com",
          "Privacy requests: privacy@myiqchecker.com",
          "Organization setup: sales@myiqchecker.com"
        ]
      }
    ],
    faqs: [
      { q: "Do you offer custom consulting or interpretation sessions?", a: "We do not advertise custom consulting on this site. For organizational needs, contact sales@myiqchecker.com to discuss what is available." },
      { q: "Do candidates need an account?", a: "No. Organization candidates test via a magic link without creating an account." },
      { q: "Is branded reporting extra?", a: "No. Organization reports carry your logo and colours at no extra cost." }
    ],
    related: ["/products", "/solutions", "/api-integrations", "/help", "/contact"],
    cta: "organization",
    sourceNote: "myiqchecker.com section overviews and /about page"
  },
  {
    path: "/solutions",
    navLabel: "Solutions",
    title: "Solutions by goal",
    metaTitle: "Solutions: Self-Insight, Hiring and Education",
    metaDescription: "How MyIQChecker fits different goals: personal self-insight, consistent candidate screening, classroom and cohort assessment, and tracking change over time.",
    eyebrow: "Solutions",
    intro: "The same picture-based assessment can serve quite different goals. This page maps common needs to the parts of MyIQChecker that address them, along with the limits worth keeping in mind.",
    layout: "feature",
    keyPoints: [
      "Self-insight with a free trial and 10-page report",
      "Consistent candidate screening with credit pools",
      "Cohort assessment for educators",
      "Tracking change with side-by-side attempts",
      "Always one input, never the sole basis for decisions"
    ],
    sections: [
      {
        heading: "Personal self-insight",
        paragraphs: [
          "For people curious about their reasoning, the free 20-question trial is the starting point. If the preview is useful, a paid test unlocks the full 10-page report with sub-skill bands and a written narrative.",
          "There is no subscription, and reports remain available for life."
        ]
      },
      {
        heading: "Candidate screening",
        paragraphs: [
          "Recruiters and HR teams can give every shortlisted candidate the same assessment. Upload a CSV, send magic-link invites and watch completions in the activity feed.",
          "Because items are picture-based, candidates are not disadvantaged by the language of the test. Scores should sit alongside interviews and work samples rather than replace them."
        ]
      },
      {
        heading: "Education and cohorts",
        paragraphs: [
          "Educators can organize students into cohorts, give external viewers access to scores and reports without personal data, and keep an audit trail of activity.",
          "Credits never expire, so a pool bought for one term can be used later."
        ]
      },
      {
        heading: "Tracking change over time",
        paragraphs: [
          "Retakes draw fresh, randomized questions, and attempts can be compared side by side. Several data points tell you more than any single sitting.",
          "Quarterly norm updates keep scores on a consistent scale across attempts."
        ]
      },
      {
        heading: "Limits to keep in mind",
        paragraphs: [
          "Reports are informational, not clinical. IQ does not measure creativity, social skills, motivation or domain knowledge.",
          "If your goal is a clinical or diagnostic evaluation, consult a qualified professional. MyIQChecker is not a substitute for that."
        ]
      }
    ],
    faqs: [
      { q: "Can I use MyIQChecker for hiring decisions?", a: "It can be one input. Treat scores alongside interviews, work samples and human judgment, never as the sole basis." },
      { q: "Is it suitable for students?", a: "Educators use cohorts, bulk invites and external viewers to assess groups consistently. Reports are informational, not clinical." },
      { q: "Which solution should I start with?", a: "Individuals can start with the free trial. Organizations can contact sales@myiqchecker.com or start with a small credit pool." }
    ],
    related: ["/industries", "/products", "/for-organizations", "/how-it-works", "/pricing"],
    cta: "organization",
    sourceNote: "myiqchecker.com section overviews and /about page"
  },
  {
    path: "/industries",
    navLabel: "Industries",
    title: "Industries that use picture-based assessment",
    metaTitle: "Industries: HR, Recruiting, Education and More",
    metaDescription: "How HR teams, recruiters, educators and training providers can use MyIQChecker's language-independent reasoning test, and what to consider in each setting.",
    eyebrow: "Industries",
    intro: "MyIQChecker's organization offering is built for HR, recruiters and educators. This page describes how the assessment fits each setting and the responsible-use questions each should consider.",
    layout: "feature",
    keyPoints: [
      "HR and talent teams assessing many people consistently",
      "Recruiting agencies screening across languages",
      "Schools and educators assessing cohorts",
      "Training providers tracking reasoning skills",
      "Same rules everywhere: informational, not clinical"
    ],
    sections: [
      {
        heading: "Human resources",
        paragraphs: [
          "Internal HR teams use pooled credits split across roles, teams or campaigns. Owners control billing and members, while Staff run invites and review reports.",
          "The audit log and activity feed give HR a tidy record of who was invited and who finished, which helps with internal review."
        ]
      },
      {
        heading: "Recruitment and staffing",
        paragraphs: [
          "Recruiters working with candidates from different regions benefit from picture-based items that do not depend on reading or vocabulary. Every candidate sees the same style of test.",
          "Branded reports carry the agency's own logo and colours, and credits reserved for no-shows return to the pool after 8 days."
        ]
      },
      {
        heading: "Education",
        paragraphs: [
          "Educators can group students into cohorts and grant external cohort viewers access to scores and reports without exposing personal data.",
          "Because reports are informational, they work best as a conversation starter about reasoning skills rather than as a placement or diagnostic tool."
        ]
      },
      {
        heading: "Training and development",
        paragraphs: [
          "Organizations running learning programmes can use retakes, which draw fresh randomized items, to look at results before and after a programme.",
          "Sub-skill bands for pattern recognition, abstract reasoning, symmetry and visual sequencing add detail beyond a single number."
        ]
      },
      {
        heading: "Considerations for every industry",
        paragraphs: [
          "Whatever the setting, IQ is one signal. It does not measure creativity, social skills, motivation or domain knowledge, and should be combined with other evidence.",
          "If an organization invites someone, that person's score and report are shared with the organization. Make sure participants understand this before they begin. Questions about your sector can go to sales@myiqchecker.com."
        ]
      }
    ],
    faqs: [
      { q: "Is MyIQChecker only for large organizations?", a: "No. Credit pools can be any size and never expire, so small teams can buy what they need." },
      { q: "Does it work for candidates who speak different languages?", a: "Yes. Items are picture-based, so the same test works across first languages." },
      { q: "Can I see a list of customers in my industry?", a: "We do not publish customer names. Contact sales@myiqchecker.com to discuss your use case." }
    ],
    related: ["/solutions", "/for-organizations", "/products", "/api-integrations", "/contact"],
    cta: "organization",
    sourceNote: "myiqchecker.com organizations section and /about page"
  }
];
