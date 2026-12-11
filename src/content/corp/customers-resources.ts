import type { CorpPage } from "./types";

export const pages: CorpPage[] = [
  {
    path: "/customers",
    navLabel: "Customers",
    title: "Who uses MyIQChecker",
    metaTitle: "MyIQChecker Customers: Individuals and Organizations",
    metaDescription: "Who MyIQChecker is built for: curious individuals, HR teams, recruiters and educators who need a fair, picture-based, language-independent reasoning test.",
    eyebrow: "Customers",
    intro: "MyIQChecker serves two kinds of customer: individuals who want an honest, standardized read on their reasoning, and organizations that need to give the same fair assessment to many people. Both use the same picture-based test, the same published scoring formula and the same 10-page report.",
    layout: "feature",
    keyPoints: [
      "One picture-based test for individuals and organizations alike",
      "Language-independent items suit people in different regions",
      "Organizations get credit pools, bulk invites and branded reports",
      "Individuals start with a free 20-question trial, no card needed",
      "Results are informational, not a clinical assessment"
    ],
    sections: [
      {
        heading: "Individuals",
        paragraphs: [
          "Most individual customers come to MyIQChecker out of curiosity, to get a reference point before an application, or to track their own reasoning over time. They start with a free trial of 20 picture-based questions in 20 minutes, see a locked preview of their overall score, and decide whether to unlock the full report.",
          "Because the test is pay-per-test with lifetime access to reports, there is no subscription to manage. People can come back for a fresh data point whenever they like and compare attempts side by side."
        ],
        bullets: [
          "Free trial with no card needed",
          "10-page PDF report with composite IQ, percentile and sub-skill bands",
          "Retakes draw a fresh randomized set of calibrated items"
        ]
      },
      {
        heading: "Organizations",
        paragraphs: [
          "The organization offering is built for HR teams, recruiters and educators. They buy credits into a shared pool, invite candidates in bulk by CSV with magic-link emails, and review standardized results in one workspace.",
          "Reports carry the organization's logo and colours at no extra cost, and Owner and Staff roles, an audit log and an activity feed keep the process orderly. If an invited person does not take the test within 8 days, the reserved credit returns to the pool."
        ]
      },
      {
        heading: "Why language independence matters to customers",
        paragraphs: [
          "Every item shows figures linked by a rule and asks you to choose the piece that completes the pattern. Nothing depends on reading or vocabulary, so the same test works for people with different first languages.",
          "For organizations assessing distributed or multilingual groups, this means one consistent instrument instead of several translated versions. Items are also reviewed for differential item functioning across regions and languages, and items with significant DIF are retired."
        ]
      },
      {
        heading: "What every customer gets",
        paragraphs: [
          "Whoever takes the test, scoring follows the same published formula: accuracy combined with a bounded time bonus, normalized to a mean of 100 and a standard deviation of 15, with norms re-fit every quarter.",
          "Data is encrypted with AES-256 at rest and TLS 1.3 in transit and stored in the EU (Frankfurt) or India (Mumbai). Individual results are never sold."
        ]
      },
      {
        heading: "Using results responsibly",
        paragraphs: [
          "IQ is one signal, not destiny. A MyIQChecker report does not measure creativity, social skills, motivation or domain knowledge, and it is not a clinical assessment.",
          "We ask organizational customers in particular to treat scores as one input alongside interviews, work samples and human judgment, never as the sole basis for a decision."
        ]
      }
    ],
    faqs: [
      { q: "Do you publish a list of customer names?", a: "No. We do not publish customer names or logos without permission, and we do not share individual results. Customer stories are published only when a customer agrees to tell theirs." },
      { q: "Is the test different for organizations?", a: "No. Candidates invited by an organization take the same style of picture-based test as individuals, scored with the same formula." },
      { q: "How do I talk to someone about an organization account?", a: "Email sales@myiqchecker.com or use the contact page. The team is available Mon-Fri, 9:00-18:00 IST." }
    ],
    related: ["/for-individuals", "/for-organizations", "/case-studies", "/pricing", "/contact"],
    cta: "organization",
    sourceNote: "myiqchecker.com /for-individuals, /for-organizations, /science and /about"
  },
  {
    path: "/case-studies",
    navLabel: "Case Studies",
    title: "Case studies",
    metaTitle: "Case Studies: How Teams Use MyIQChecker",
    metaDescription: "How MyIQChecker case studies are written, what they cover, and how organizations can run a fair picture-based assessment today while new studies are published.",
    eyebrow: "Customers",
    intro: "Case studies show how an organization set up and ran a picture-based assessment with MyIQChecker, what worked and what they would change. We publish them only with the customer's permission and only with facts they have confirmed, so studies are added as they become available.",
    layout: "article",
    keyPoints: [
      "Published only with the customer's written permission",
      "Focus on process: setup, invitations, review and decisions",
      "No individual candidate results are ever disclosed",
      "Studies are added as they become available",
      "Want to share your experience? Email contact@myiqchecker.com"
    ],
    sections: [
      {
        heading: "What a case study covers",
        paragraphs: [
          "A MyIQChecker case study follows one organization through a real assessment: the goal they had, how they sized and split their credit pool, how they grouped candidates into cohorts, and how reviewers used the reports alongside other evidence.",
          "The emphasis is on process rather than headline numbers. A useful study tells other teams what to copy and what to avoid, such as how long to leave invitations open or how to brief candidates before they start."
        ],
        bullets: [
          "The problem or goal the organization started with",
          "How the workspace, roles and cohorts were set up",
          "How candidates were invited and supported",
          "How results were combined with interviews and work samples",
          "Lessons learned and what the team would change"
        ]
      },
      {
        heading: "How we write them",
        paragraphs: [
          "Every study is drafted with the customer and approved by them before publication. We do not invent figures, rename anonymous customers to sound bigger, or quote people who have not agreed to be quoted.",
          "Aggregate figures appear only if the customer chooses to share them, and individual candidate results never appear. That follows the same rule as the rest of the platform: individual results are never sold or published."
        ]
      },
      {
        heading: "Common scenarios we expect to document",
        paragraphs: [
          "The organization offering is designed for HR teams, recruiters and educators, so studies will typically cover screening for a role, assessing a training cohort, or giving students a consistent reasoning exercise.",
          "Because items are picture-based and language-independent, a recurring theme is assessing people across regions with one instrument rather than several translated tests."
        ]
      },
      {
        heading: "Run your own pilot now",
        paragraphs: [
          "You do not need to wait for a published study to see how the workflow fits your team. Buy a small credit pool, create one cohort, invite a handful of colleagues by CSV and review the branded reports they produce.",
          "Credits never expire, and any credit reserved for an invitee who does not start within 8 days returns to the pool automatically, so a small pilot carries little risk."
        ]
      },
      {
        heading: "Share your story",
        paragraphs: [
          "If your organization has used MyIQChecker and would like to be featured, email contact@myiqchecker.com. We will agree the scope with you, send a draft for review, and publish nothing you have not approved.",
          "You can withdraw a published study at any time by contacting the same address."
        ]
      }
    ],
    faqs: [
      { q: "Why are there few or no case studies listed yet?", a: "We publish studies only with explicit customer permission and verified facts. New studies are added as they become available." },
      { q: "Will my candidates' scores appear in a case study?", a: "No. Individual candidate results are never published. Aggregate figures appear only if the organization chooses to share them." },
      { q: "Can a case study be anonymous?", a: "Yes, if the customer prefers. We will describe the sector and size in general terms without naming the organization." }
    ],
    related: ["/customers", "/success-stories", "/for-organizations", "/how-it-works", "/contact"],
    cta: "organization",
    sourceNote: "myiqchecker.com /for-organizations and /about; editorial policy"
  },
  {
    path: "/testimonials",
    navLabel: "Testimonials",
    title: "Testimonials",
    metaTitle: "MyIQChecker Testimonials and Our Review Policy",
    metaDescription: "Our policy on testimonials: only real, permissioned feedback, never invented quotes or paid praise. Learn how to judge an IQ test yourself and share your view.",
    eyebrow: "Customers",
    intro: "This page is where we publish feedback from people and organizations who have used MyIQChecker. We only show testimonials that are real, attributable with permission and unedited in meaning, so quotes are added as they become available.",
    layout: "article",
    keyPoints: [
      "Only genuine feedback, published with permission",
      "No paid, incentivized or invented testimonials",
      "Critical feedback is welcome and used to improve the test",
      "Judge the test on its published method, not on praise",
      "Send feedback to contact@myiqchecker.com"
    ],
    sections: [
      {
        heading: "Our testimonial policy",
        paragraphs: [
          "Testimonials are easy to fake, and fake praise is common in online testing. MyIQChecker's principles rule out gamification and false praise in the product, and the same standard applies to marketing: we do not write quotes for people, pay for positive reviews or attach invented names and photos to feedback.",
          "A testimonial appears here only when the person has agreed in writing, the wording is theirs, and any edits are limited to length and have been approved by them."
        ],
        bullets: [
          "Real customers only, with written permission",
          "Wording is the customer's own",
          "No rewards offered for positive feedback",
          "Removed on request at any time"
        ]
      },
      {
        heading: "Better than a testimonial: check the method",
        paragraphs: [
          "Praise tells you how someone felt, not whether a score is meaningful. The more useful question is how the test is built. MyIQChecker publishes its scoring formula and validity targets on the science page, including a reliability target of Cronbach's alpha of at least 0.85 per sub-skill and a 30-day test-retest target of r of at least 0.80.",
          "You can also take the free 20-question trial and look at the sample report before paying anything, which lets you judge the experience directly."
        ]
      },
      {
        heading: "What feedback helps most",
        paragraphs: [
          "The most useful feedback is specific: an item that felt ambiguous, a part of the report that was hard to understand, or a step in the organization workflow that slowed your team down.",
          "Anonymized aggregate data is used to improve the question bank, and direct feedback from people helps us decide where explanations and help articles are needed."
        ]
      },
      {
        heading: "Organizations",
        paragraphs: [
          "HR teams, recruiters and educators who would like to share their experience can email contact@myiqchecker.com. We can publish a short attributed comment, or work with you on a fuller case study.",
          "We never publish anything about your candidates, and we will not name your organization without permission."
        ]
      },
      {
        heading: "Complaints and problems",
        paragraphs: [
          "If something went wrong, we would rather hear it directly than in a review. Contact support@myiqchecker.com for help with a test or report, or billing@myiqchecker.com for payment questions.",
          "The support team works Mon-Fri, 9:00-18:00 IST."
        ]
      }
    ],
    faqs: [
      { q: "Do you pay for reviews?", a: "No. We do not pay for or reward positive testimonials." },
      { q: "Can I remove a testimonial I gave?", a: "Yes. Email contact@myiqchecker.com and we will take it down." },
      { q: "How can I judge the test without reviews?", a: "Read the published scoring method on the science page, view the sample report and take the free 20-question trial." }
    ],
    related: ["/customers", "/science", "/sample-report", "/free-sample-test", "/contact"],
    cta: "individual",
    sourceNote: "myiqchecker.com /about and /science; editorial policy"
  },
  {
    path: "/success-stories",
    navLabel: "Success Stories",
    title: "Success stories",
    metaTitle: "Success Stories: Using IQ Results Well",
    metaDescription: "What success looks like with MyIQChecker: using a standardized reasoning score sensibly, for individuals and teams. Stories are published as they become available.",
    eyebrow: "Customers",
    intro: "A success story here is not about a high number. It is about someone using an honest, standardized result well: to understand their strengths, to prepare sensibly, or to run a fairer assessment process. Stories are published with permission as they become available.",
    layout: "article",
    keyPoints: [
      "Success means using a result well, not scoring high",
      "Stories are real and published only with permission",
      "Individual scores are shared only if the person chooses",
      "Guides and articles help you get value from your own report"
    ],
    sections: [
      {
        heading: "How we define success",
        paragraphs: [
          "MyIQChecker's principles include refusing to pretend a 20-minute test captures anyone's full potential. So a success story is never 'I scored X and everything changed'. It is about a person or team who got a clear, standardized data point and used it thoughtfully.",
          "That might be someone who learned that visual sequencing was a relative strength, a person who compared two attempts months apart, or an educator who gave a class a consistent, language-independent exercise."
        ]
      },
      {
        heading: "Kinds of stories we publish",
        paragraphs: [
          "Individual stories describe why someone took the test, what the report showed across the four sub-skills, and what they did with that information. Organization stories describe process improvements such as consistent candidate experience or tidier record keeping.",
          "Every story is told in the person's own words, with their approval, and they decide whether any score is mentioned."
        ],
        bullets: [
          "Understanding a profile across pattern recognition, abstract reasoning, symmetry and visual sequencing",
          "Comparing attempts over time with a fresh randomized item set",
          "Running one fair test across a multilingual group"
        ]
      },
      {
        heading: "Getting value from your own report",
        paragraphs: [
          "The 10-page report includes a composite IQ, percentile, bell-curve placement, sub-skill bands, a geographic benchmark and a written narrative. Reading the sub-skill bands is often more useful than the headline number.",
          "Our guides and learn articles explain how to prepare, how to read each part of the report and what a score does and does not mean."
        ]
      },
      {
        heading: "Keeping it honest",
        paragraphs: [
          "Fatigue, stress or a poor connection can affect a single attempt, and IQ does not measure creativity, social skills, motivation or domain knowledge. Stories that overclaim are not published.",
          "Results are informational and not a clinical assessment. If you have concerns about cognitive health, speak to a qualified professional."
        ]
      },
      {
        heading: "Tell us your story",
        paragraphs: [
          "If MyIQChecker helped you or your team, email contact@myiqchecker.com. We will agree what is shared, send you the draft and publish only with your approval.",
          "You can ask us to remove a published story at any time."
        ]
      }
    ],
    faqs: [
      { q: "Do I have to share my score?", a: "No. You decide whether any number appears in your story." },
      { q: "Can my story be anonymous?", a: "Yes. We can publish it with a first name only or no name at all." },
      { q: "Where are the stories?", a: "They are published here as people agree to share them. Meanwhile, the guides and learn sections help you get the most from your own result." }
    ],
    related: ["/case-studies", "/testimonials", "/guides", "/sample-report", "/learn/what-is-iq"],
    cta: "individual",
    sourceNote: "myiqchecker.com /about, /sample-report and /science; editorial policy"
  },
  {
    path: "/resources",
    navLabel: "Resources",
    title: "Resources",
    metaTitle: "MyIQChecker Resources: Guides, Articles and Help",
    metaDescription: "Every MyIQChecker resource in one place: test guides, learn articles, cognitive skill explainers, the science page, the sample report and the help centre.",
    eyebrow: "Resources",
    intro: "Everything we publish to help people understand IQ testing and get the most from MyIQChecker, in one place. Start with the guides if you are about to take a test, the learn articles if you want background, and the help centre if something is not working.",
    layout: "feature",
    keyPoints: [
      "Guides on preparing for and taking an online IQ test",
      "Learn articles on what IQ is and its history",
      "Explainers for each of the four sub-skills",
      "Published scoring method and a sample report",
      "Help centre and contact options for support"
    ],
    sections: [
      {
        heading: "Before your test",
        paragraphs: [
          "The guides section covers practical preparation: how to prepare for an online IQ test, what to do the night before, how to set up a quiet test space and a device and connection checklist.",
          "These matter because fatigue, stress or a poor connection can affect a single attempt. A few minutes of preparation makes your result more representative."
        ],
        bullets: [
          "How to prepare for an online IQ test",
          "The night before your IQ test",
          "Setting up your test space",
          "Device and connection checklist"
        ]
      },
      {
        heading: "Understanding intelligence testing",
        paragraphs: [
          "The learn section explains what IQ is, what IQ tests measure, and how intelligence testing developed, from Binet and Simon onward.",
          "The cognitive skills section covers the four sub-skills MyIQChecker samples: pattern recognition, abstract reasoning, symmetry perception and visual sequencing."
        ]
      },
      {
        heading: "How the test works",
        paragraphs: [
          "The how-it-works page walks through the test flow, and the science page publishes the scoring formula, validity and reliability targets, fairness reviews and the quarterly norm refresh.",
          "The sample report shows what the 10-page PDF contains before you pay anything, and the free sample test lets you try the format directly."
        ]
      },
      {
        heading: "For organizations",
        paragraphs: [
          "Teams can read the organization overview, pricing and credits pages, and the API and integrations section for connecting the workflow to existing tools.",
          "For a conversation about your needs, email sales@myiqchecker.com."
        ]
      },
      {
        heading: "Help and policies",
        paragraphs: [
          "The help centre and FAQ answer common questions about accounts, tests, reports and billing. Policies are on the privacy, terms and refund pages.",
          "For anything else, contact support@myiqchecker.com, Mon-Fri, 9:00-18:00 IST."
        ]
      }
    ],
    faqs: [
      { q: "Are resources free to read?", a: "Yes. All guides, articles and help pages are free, and so is the 20-question trial." },
      { q: "Do you publish whitepapers or reports?", a: "Long-form research publications are listed on the whitepapers and reports pages as they become available. The science page already publishes the scoring method." },
      { q: "Where do I start?", a: "If you are about to take a test, start with the guides. If you want background, start with the learn articles." }
    ],
    related: ["/guides", "/learn", "/science", "/help", "/blog"],
    cta: "learn",
    sourceNote: "myiqchecker.com /guides, /learn, /cognitive-skills, /science and /help"
  },
  {
    path: "/blog",
    navLabel: "Blog",
    title: "The MyIQChecker blog",
    metaTitle: "MyIQChecker Blog: Reasoning, Testing and Scores",
    metaDescription: "The MyIQChecker blog covers intelligence testing, picture-based reasoning, reading your results and product updates, with links to our in-depth learn articles.",
    eyebrow: "Resources",
    intro: "The blog is where we write about intelligence testing, picture-based reasoning and how MyIQChecker works, in plain language. New posts are published as they are ready, and our in-depth learn, guides and cognitive skills articles are available now.",
    layout: "article",
    keyPoints: [
      "Plain-language writing on IQ and reasoning",
      "Product updates and explanations of how scoring works",
      "Practical advice on preparing for and reading a test",
      "No hype, no false praise, no clickbait score claims"
    ],
    sections: [
      {
        heading: "Editorial themes",
        paragraphs: [
          "Posts fall into a few themes: what intelligence tests actually measure, the history and science behind them, practical advice for test takers, guidance for organizations using assessments, and updates about the platform.",
          "We write for curious readers rather than specialists, but we cite sources and avoid overclaiming. IQ is one signal, and our writing treats it that way."
        ],
        bullets: [
          "Understanding IQ and what it does not measure",
          "Picture-based and language-independent testing",
          "Reading percentiles, bell curves and sub-skill bands",
          "Fair and responsible use of assessments in organizations",
          "Product and methodology updates"
        ]
      },
      {
        heading: "Start with our learn articles",
        paragraphs: [
          "If you are here for depth, the learn section already covers what IQ is, what IQ tests measure and the history of intelligence testing, including the work of Binet and Simon.",
          "The cognitive skills section explains the four areas MyIQChecker samples: pattern recognition, abstract reasoning, symmetry perception and visual sequencing."
        ]
      },
      {
        heading: "Practical guides",
        paragraphs: [
          "For hands-on advice, the guides section explains how to prepare for an online IQ test, how to set up a quiet test space and how to check your device and connection.",
          "These sit alongside the help centre, which answers account, report and billing questions."
        ]
      },
      {
        heading: "Product and methodology updates",
        paragraphs: [
          "When something changes in how the test works, we explain it. The scoring formula and validity targets are published on the science page, and norms are re-fit every quarter using anonymized data.",
          "Policy changes are reflected on the privacy and terms pages, with the date of the last update shown on each."
        ]
      },
      {
        heading: "Suggest a topic",
        paragraphs: [
          "If there is a question about IQ testing or your report that you would like answered, email contact@myiqchecker.com. Common questions often become posts or help articles.",
          "Follow MyIQChecker on Twitter or LinkedIn to hear when new posts go live."
        ]
      }
    ],
    faqs: [
      { q: "How often do you post?", a: "Posts are published when they are ready rather than on a fixed schedule." },
      { q: "Can I republish a post?", a: "Please link to it instead. For other uses, contact legal@myiqchecker.com." },
      { q: "Where are the longer articles?", a: "In the learn, guides and cognitive skills sections." }
    ],
    related: ["/learn", "/guides", "/insights", "/cognitive-skills/pattern-recognition", "/learn/what-iq-tests-measure"],
    cta: "learn",
    sourceNote: "educational; product facts from myiqchecker.com /science and /about"
  },
  {
    path: "/insights",
    navLabel: "Insights",
    title: "Insights",
    metaTitle: "Insights on Reasoning, Assessment and Fairness",
    metaDescription: "MyIQChecker insights explore fair assessment, language-independent testing and how to interpret standardized scores, with links to our learn and guides articles.",
    eyebrow: "Resources",
    intro: "Insights are longer, thoughtful pieces on assessment itself: what makes a reasoning test fair, how standardized scores should be read and how organizations can use them responsibly. New pieces are published as they are ready, and our existing articles cover much of the ground today.",
    layout: "article",
    keyPoints: [
      "Deeper analysis than the blog, still in plain language",
      "Focus on fairness, interpretation and responsible use",
      "Grounded in MyIQChecker's published methodology",
      "No invented statistics; claims are sourced or explained"
    ],
    sections: [
      {
        heading: "What insights cover",
        paragraphs: [
          "Insights look at the questions behind a score. Why does language independence matter? What does a percentile really say? How should a hiring team weigh a reasoning result against interviews and work samples?",
          "Each piece aims to leave the reader better able to judge any assessment, not only ours."
        ]
      },
      {
        heading: "Fairness in testing",
        paragraphs: [
          "MyIQChecker reviews items for differential item functioning across regions and languages. DIF analysis checks whether people of similar overall ability have different chances of getting an item right depending on their group; items with significant DIF are retired.",
          "Picture-based items remove reading and vocabulary from the task, which is one reason the same test can be used across first languages."
        ]
      },
      {
        heading: "Interpreting standardized scores",
        paragraphs: [
          "Scores are normalized to a mean of 100 and a standard deviation of 15, bounded between 40 and 200, and only meaningful relative to a reference group. That is why norms are re-fit every quarter.",
          "Sub-skill bands often say more than a single composite number, and a single attempt can be affected by fatigue, stress or a poor connection."
        ],
        bullets: [
          "Read the percentile alongside the composite score",
          "Look at sub-skill bands, not only the headline",
          "Treat one attempt as one data point"
        ]
      },
      {
        heading: "Responsible use in organizations",
        paragraphs: [
          "A reasoning score does not measure creativity, social skills, motivation or domain knowledge. Organizations should treat it as one input and keep humans responsible for decisions.",
          "Consistent process matters too: the same test, the same instructions and the same report format for every candidate."
        ]
      },
      {
        heading: "Read more now",
        paragraphs: [
          "The science page sets out the scoring formula and validity targets. The learn section explains what IQ tests measure, and the guides explain how to prepare.",
          "To suggest a topic, email contact@myiqchecker.com."
        ]
      }
    ],
    faqs: [
      { q: "How are insights different from the blog?", a: "Insights are longer analytical pieces on assessment and interpretation; the blog includes shorter posts and product updates." },
      { q: "Do insights include research data?", a: "Only when it can be stated accurately. MyIQChecker uses anonymized aggregates to improve the question bank and never publishes individual results." },
      { q: "Can organizations request a topic?", a: "Yes. Email contact@myiqchecker.com or sales@myiqchecker.com." }
    ],
    related: ["/blog", "/science", "/learn/what-iq-tests-measure", "/for-organizations", "/reports"],
    cta: "learn",
    sourceNote: "myiqchecker.com /science and /for-organizations; educational"
  },
  {
    path: "/reports",
    navLabel: "Reports",
    title: "Reports and research publications",
    metaTitle: "MyIQChecker Reports and Research Publications",
    metaDescription: "Where MyIQChecker publishes research reports on its test and norms, how they are prepared from anonymized data, and what you can read about the method today.",
    eyebrow: "Resources",
    intro: "This page lists research reports about the MyIQChecker assessment: its methodology, norms and quality checks. Reports are published as they become available, and the science page already sets out the scoring formula and validity targets. Looking for your personal 10-page test report? See the sample report or sign in to your account.",
    layout: "article",
    keyPoints: [
      "Research reports on method, norms and quality",
      "Prepared from anonymized aggregate data only",
      "Published as they become available",
      "Your personal test report is in your account",
      "The scoring method is already public on the science page"
    ],
    sections: [
      {
        heading: "What these reports are",
        paragraphs: [
          "Research reports describe how the assessment performs and how it is maintained: item calibration, the quarterly norm refresh, reliability checks and fairness reviews.",
          "They are different from the personal 10-page PDF you receive after a test, which covers your composite IQ, percentile, bell-curve placement, sub-skill bands, geographic benchmark and narrative."
        ]
      },
      {
        heading: "How data is handled",
        paragraphs: [
          "Any figures in a research report come from anonymized aggregates. Individual results are never sold or published, and data is encrypted with AES-256 at rest and TLS 1.3 in transit.",
          "Data is stored in the EU (Frankfurt) or India (Mumbai). The privacy policy explains processing in full."
        ]
      },
      {
        heading: "Topics we report on",
        paragraphs: [
          "The science page sets the targets future reports will address: internal consistency of Cronbach's alpha of at least 0.85 per sub-skill, a 30-day test-retest correlation of at least 0.80, and DIF review across regions and languages.",
          "Reports explain these checks in plain language so non-specialists can follow them."
        ],
        bullets: [
          "Item calibration and difficulty bands",
          "Reliability and test-retest consistency",
          "Fairness and DIF reviews",
          "Quarterly norm updates"
        ]
      },
      {
        heading: "Reading the method today",
        paragraphs: [
          "You do not need to wait for a report to understand how scoring works. The science page publishes the formula: accuracy combined with a time bonus capped between 0.7 and 1.3, normalized to a mean of 100 and standard deviation of 15, bounded between 40 and 200.",
          "The how-it-works page covers the test flow from start to report."
        ]
      },
      {
        heading: "Requests",
        paragraphs: [
          "Researchers, educators or organizations with questions about methodology can email contact@myiqchecker.com. Security questions go to security@myiqchecker.com.",
          "We publish only what we can state accurately and support with data."
        ]
      }
    ],
    faqs: [
      { q: "Where is my own test report?", a: "Sign in to your account. You have lifetime access to reports you have unlocked. The sample report shows what one contains." },
      { q: "Are any individual results in research reports?", a: "No. Only anonymized aggregate data is used." },
      { q: "When will the next report be published?", a: "Reports are published as they become available; we do not announce dates in advance." }
    ],
    related: ["/science", "/sample-report", "/whitepapers", "/privacy-policy", "/how-it-works"],
    cta: "learn",
    sourceNote: "myiqchecker.com /science, /sample-report and /privacy"
  },
  {
    path: "/whitepapers",
    navLabel: "Whitepapers",
    title: "Whitepapers",
    metaTitle: "Whitepapers on Picture-Based Cognitive Assessment",
    metaDescription: "MyIQChecker whitepapers explain picture-based, language-independent assessment and its responsible use in organizations. Published as they become available.",
    eyebrow: "Resources",
    intro: "Whitepapers are in-depth documents for decision-makers who want to understand picture-based cognitive assessment before adopting it. They are published as they become available; until then, the science page and organization overview cover the essentials.",
    layout: "article",
    keyPoints: [
      "Written for HR leaders, recruiters and educators",
      "Explain method, fairness, privacy and responsible use",
      "Free to read, no sales pitch disguised as research",
      "Published as they become available",
      "Questions? Email sales@myiqchecker.com"
    ],
    sections: [
      {
        heading: "Who whitepapers are for",
        paragraphs: [
          "Whitepapers are written for people evaluating an assessment on behalf of others: HR and talent teams, recruiters and educators. They need to understand what the test measures, how fair it is and how data is protected.",
          "Each document aims to answer the questions a careful buyer or procurement reviewer would ask."
        ]
      },
      {
        heading: "Planned subject areas",
        paragraphs: [
          "Topics follow the questions organizations ask us most: how picture-based items work, why language independence matters for distributed teams, and how to combine a reasoning score with other evidence.",
          "Privacy and data handling is a recurring theme, covering encryption, data residency and retention."
        ],
        bullets: [
          "Picture-based, language-independent assessment",
          "Fairness reviews and DIF",
          "Responsible use of scores in hiring and education",
          "Privacy, encryption and data residency"
        ]
      },
      {
        heading: "Our standards",
        paragraphs: [
          "Whitepapers state only what is supported by MyIQChecker's published methodology or cited research. We do not invent statistics or present marketing as evidence.",
          "Where a claim depends on a target rather than a measured result, we say so."
        ]
      },
      {
        heading: "What you can read now",
        paragraphs: [
          "The science page covers item selection, reliability and fairness targets and the scoring formula. The organization overview explains credit pools, bulk invites, branded reports, roles and the audit log.",
          "The privacy and terms pages set out how data is handled and the conditions of use."
        ]
      },
      {
        heading: "Request information",
        paragraphs: [
          "If you need specific documentation for a procurement or security review, email sales@myiqchecker.com or security@myiqchecker.com and describe what you need.",
          "The team is available Mon-Fri, 9:00-18:00 IST."
        ]
      }
    ],
    faqs: [
      { q: "Do I need to give my email to download a whitepaper?", a: "Whitepapers are intended to be freely readable." },
      { q: "Are whitepapers peer reviewed?", a: "No, unless a document says otherwise. They explain our method and cite sources where relevant." },
      { q: "Can I get security documentation?", a: "Email security@myiqchecker.com with your request." }
    ],
    related: ["/reports", "/science", "/for-organizations", "/privacy-policy", "/contact"],
    cta: "organization",
    sourceNote: "myiqchecker.com /science, /for-organizations and /privacy"
  },
  {
    path: "/webinars",
    navLabel: "Webinars",
    title: "Webinars",
    metaTitle: "MyIQChecker Webinars and Recorded Walkthroughs",
    metaDescription: "MyIQChecker webinars walk through the organization workspace, scoring and responsible use. Sessions are announced as scheduled; learn the workflow now with our guides.",
    eyebrow: "Resources",
    intro: "Webinars are live or recorded walkthroughs of MyIQChecker for teams and curious individuals. Sessions are announced here as they are scheduled, and recordings are added when available. In the meantime, our guides and how-it-works page cover the same ground.",
    layout: "article",
    keyPoints: [
      "Walkthroughs of the organization workspace",
      "Explanations of scoring and reading reports",
      "Sessions announced here when scheduled",
      "Want a walkthrough for your team? Email sales@myiqchecker.com"
    ],
    sections: [
      {
        heading: "What webinars cover",
        paragraphs: [
          "Sessions focus on practical use. For organizations, that means setting up a workspace, buying and splitting a credit pool, inviting candidates by CSV and reviewing branded reports.",
          "For individuals, sessions explain how the test works, how scoring is calculated and how to read each part of the 10-page report."
        ],
        bullets: [
          "Organization workspace setup and roles",
          "Bulk invitations and cohort management",
          "Understanding the scoring formula",
          "Reading percentiles and sub-skill bands",
          "Using results responsibly"
        ]
      },
      {
        heading: "How sessions are run",
        paragraphs: [
          "Webinars are educational rather than sales calls. Presenters use the published methodology and the sample report, and never show real candidate data.",
          "Where recordings are made available, they are listed on this page."
        ]
      },
      {
        heading: "Learn the workflow now",
        paragraphs: [
          "The organization overview explains credit pools, magic-link invitations, Owner and Staff roles, the audit log and the 8-day return of unused reserved credits.",
          "The how-it-works page and the sample report show the candidate experience and the output."
        ]
      },
      {
        heading: "Private walkthroughs",
        paragraphs: [
          "If your team would like a walkthrough tailored to your process, email sales@myiqchecker.com with a short description of what you are assessing and for whom.",
          "We are available Mon-Fri, 9:00-18:00 IST."
        ]
      },
      {
        heading: "Stay informed",
        paragraphs: [
          "Upcoming sessions are announced on this page and on MyIQChecker's Twitter and LinkedIn accounts.",
          "If you have a topic you would like covered, email contact@myiqchecker.com."
        ]
      }
    ],
    faqs: [
      { q: "Are webinars free?", a: "Educational sessions listed here are intended to be free to attend." },
      { q: "Is anything scheduled right now?", a: "Sessions are listed on this page when scheduled. If none are shown, none are currently announced." },
      { q: "Can I get a private demo?", a: "Yes. Email sales@myiqchecker.com." }
    ],
    related: ["/events", "/how-it-works", "/for-organizations", "/sample-report", "/contact"],
    cta: "organization",
    sourceNote: "myiqchecker.com /for-organizations and /how-it-works"
  },
  {
    path: "/events",
    navLabel: "Events",
    title: "Events",
    metaTitle: "MyIQChecker Events and Speaking Requests",
    metaDescription: "Where MyIQChecker events are announced, what sessions cover and how to invite the team to speak about fair, picture-based assessment. Listed as they are confirmed.",
    eyebrow: "Resources",
    intro: "This page lists events where MyIQChecker is presenting or taking part, and explains how to invite us to speak. Events are listed only once confirmed, so if nothing is shown, nothing is currently announced.",
    layout: "article",
    keyPoints: [
      "Events listed only once confirmed",
      "Topics: fair assessment, language independence, responsible use",
      "Speaking requests to contact@myiqchecker.com",
      "Online webinars are listed separately"
    ],
    sections: [
      {
        heading: "What we talk about",
        paragraphs: [
          "When MyIQChecker takes part in an event, the subject is usually assessment itself: how picture-based items work, why language independence matters and how to use reasoning scores responsibly.",
          "Talks draw on the published methodology on the science page rather than unpublished claims."
        ],
        bullets: [
          "Language-independent reasoning tests",
          "Fairness reviews and DIF",
          "Reading standardized scores",
          "Assessment in hiring and education"
        ]
      },
      {
        heading: "How events are listed",
        paragraphs: [
          "Each listing will show the event name, format, date and how to attend, once confirmed with the organizer.",
          "We do not list tentative appearances, and we remove listings promptly if plans change."
        ]
      },
      {
        heading: "Invite us to speak",
        paragraphs: [
          "If you organize an event for HR, recruiting, education or general audiences interested in cognitive testing, email contact@myiqchecker.com with the audience, format and date.",
          "We will tell you honestly whether we can contribute something useful to your audience."
        ]
      },
      {
        heading: "Online sessions",
        paragraphs: [
          "Online walkthroughs and educational sessions are listed on the webinars page.",
          "For a private session for your organization, contact sales@myiqchecker.com."
        ]
      },
      {
        heading: "Between events",
        paragraphs: [
          "Our guides, learn articles and cognitive skills explainers are available any time, and the free 20-question trial lets anyone try the format.",
          "Follow MyIQChecker on Twitter or LinkedIn for announcements."
        ]
      }
    ],
    faqs: [
      { q: "Are there upcoming events?", a: "Confirmed events are listed on this page. If none are shown, none are currently announced." },
      { q: "Can MyIQChecker run a session at our school or company?", a: "Email contact@myiqchecker.com or sales@myiqchecker.com with details." },
      { q: "Do you sponsor events?", a: "Contact contact@myiqchecker.com and we will reply with what we can offer." }
    ],
    related: ["/webinars", "/resources", "/about", "/contact", "/free-sample-test"],
    cta: "learn",
    sourceNote: "myiqchecker.com /about and /science; editorial policy"
  }
];
