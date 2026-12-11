import type { ContentPage } from "../types";

export const pages: ContentPage[] = [
  {
    slug: "is-the-trial-free",
    title: "Is the trial really free?",
    metaTitle: "Is the IQ Test Trial Free? No Card Needed",
    metaDescription:
      "Yes. The trial is 20 picture-based questions in 20 minutes, with no card needed. Learn what the free trial includes and what unlocking the full report means.",
    eyebrow: "Help centre · Getting started",
    intro:
      "Yes. The trial costs nothing and you do not need to enter a card. It gives you 20 picture-based questions in 20 minutes and ends with a locked preview of your overall score.",
    layout: "faq",
    keyPoints: [
      "20 picture-based questions in 20 minutes",
      "No payment card needed to start",
      "Ends with a locked overall-score preview",
      "The full 10-page report is a paid unlock",
    ],
    sections: [
      {
        heading: "What the free trial includes",
        paragraphs: [
          "The trial is a real sample of the assessment format. You answer 20 picture-based questions within a 20-minute limit. The questions draw on the same kinds of reasoning the full assessment samples: pattern recognition, abstract reasoning, symmetry and visual sequencing.",
          "When you finish, you see a locked preview of your overall score. The trial is designed to let you experience the format and decide whether a full report is worth it to you, without any financial commitment up front.",
        ],
      },
      {
        heading: "What costs money",
        paragraphs: [
          "The full result is a 10-page PDF report with your composite IQ, bell-curve placement, percentile, sub-skill breakdown, geographic benchmark and a written narrative. That report is unlocked by paying for a test.",
          "The /for-individuals page shows a single test at $3.99 and a 3-pack at $9.99, where one of the three tests can go to a friend. Local-currency prices are shown at checkout, and the live pricing page is always authoritative. There is no subscription.",
        ],
        bullets: [
          "Pay per test, no recurring charge",
          "Report access never expires once unlocked",
          "Prices may differ by currency at checkout",
        ],
      },
      {
        heading: "Before you start the trial",
        paragraphs: [
          "Find a quiet space and make sure your internet connection is stable. Answers save automatically, but switching tabs and idle time are tracked, so it is best to give the trial your full attention for the 20 minutes.",
          "Keep in mind that one attempt is a single data point. Fatigue, stress or a poor connection can affect any single result, and the report is informational rather than a clinical assessment.",
        ],
      },
      {
        "heading": "Deciding whether to unlock",
        "paragraphs": [
          "Use the trial to judge whether the format suits you: did the questions feel clear, did you manage the time comfortably, and do you want the detail a full report provides? If the answer is yes, buy a single test or a 3-pack, then take a full attempt when you are rested."
        ]
      },
    ],
    faqs: [
      {
        q: "Do I need to create an account for the trial?",
        a: "The live site is not fully consistent here: /start says no signup, while step one on /how-it-works is signing up. Follow the prompts on the site, and if you are unsure, email support@myiqchecker.com.",
      },
      {
        q: "Will I be charged automatically after the trial?",
        a: "No card is needed for the trial and the product is pay per test with no subscription, so nothing is charged unless you choose to buy a test.",
      },
      {
        "q": "Is the trial score my real IQ?",
        "a": "No. The trial ends with a locked preview of your overall score, based on 20 questions. The full assessment produces a composite IQ normalized to a mean of 100 and a standard deviation of 15, with a capped time bonus, alongside percentile, bell-curve placement and four sub-skill bands in a 10-page PDF report you can download at any time."
      },
      {
        "q": "What happens if my connection drops during the trial?",
        "a": "Answers save automatically as you go, so a brief drop should not wipe your progress. The live site does not say whether an interrupted trial can be resumed or restarted. If you have trouble, email support@myiqchecker.com with your account email, the time it happened, and your device and browser."
      },
    ],
    related: ["/free-sample-test", "/pricing", "/help/creating-an-account", "/sample-report"],
    cta: "individual",
    sourceNote: "Live /start, /for-individuals, /how-it-works and site banner",
  },
  {
    slug: "why-image-based-questions",
    title: "Why are the questions picture-based?",
    metaTitle: "Why the IQ Test Uses Picture-Based Questions",
    metaDescription:
      "The assessment uses picture-based questions that do not depend on language, so reasoning is measured rather than vocabulary. Here is what that means for you.",
    eyebrow: "Help centre · The test",
    intro:
      "Every question in the assessment is built from shapes, patterns and images rather than words. This keeps the test focused on reasoning and reduces how much your reading or language skills affect your result.",
    layout: "faq",
    keyPoints: [
      "Questions do not depend on any particular language",
      "Focus is on reasoning, not vocabulary",
      "Items flagged in fairness reviews are retired",
      "Reports are currently in English",
    ],
    sections: [
      {
        heading: "Reasoning without words",
        paragraphs: [
          "Picture-based items ask you to spot a rule, complete a pattern or predict what comes next. Because the content is visual, a person who reads English slowly is not disadvantaged against a native speaker on the questions themselves.",
          "This approach has a long history in intelligence research. The site's /science page cites Raven (1936) and Cattell (1971) among its references, both associated with non-verbal reasoning measures.",
        ],
      },
      {
        heading: "How fairness is handled",
        paragraphs: [
          "According to /science, items flagged in fairness (DIF) reviews across regions and languages are retired. Item selection aims for a balanced sample across the four sub-skills, with difficulty calibrated on historical attempts and difficulty bands mixed.",
          "The site states reliability goals as targets, not results: Cronbach's alpha of at least 0.85 per sub-skill and a 30-day test-retest correlation of at least 0.80.",
        ],
      },
      {
        heading: "What picture-based does not mean",
        paragraphs: [
          "Visual questions reduce language effects, but no test is free of every outside influence. Familiarity with puzzles, fatigue, stress or a bad connection can still move a single result.",
          "The instructions around the questions and the final report are currently in English. The footer notes that more languages are coming, without a date.",
        ],
        bullets: [
          "Not a clinical or diagnostic assessment",
          "Does not measure creativity, social skills, motivation or domain knowledge",
        ],
      },
      {
        "heading": "Getting comfortable with the format",
        "paragraphs": [
          "If you have never seen picture-based reasoning questions, the free 20-question trial is the simplest way to see the style before paying. Look at how each item is laid out, how answer options are presented and how quickly 20 minutes passes. That familiarity helps you focus on the reasoning itself in a full attempt.",
          "For organizations testing candidates across countries, the visual format is one reason the same assessment can be sent to everyone by magic-link email, without preparing translated question sets."
        ]
      },
    ],
    faqs: [
      {
        q: "Are there any maths or word questions?",
        a: "The live features list describes four picture-based sub-skills: pattern recognition, abstract reasoning, symmetry and visual sequencing. A homepage mock shows other labels, which is an inconsistency on the live site.",
      },
      {
        q: "Can I practise with similar questions?",
        a: "The free 20-question trial uses the same format, so it is the best way to get familiar with it.",
      },
      {
        "q": "Do I need to be good at puzzles to do well?",
        "a": "Not necessarily. The questions sample reasoning skills that most people use every day, such as spotting a rule or predicting a next step. Familiarity with the format can help you feel calmer, which is why the free trial is a useful first step. Your result reflects one attempt under the conditions on that day."
      },
      {
        "q": "Are the questions the same for everyone?",
        "a": "No. Each attempt draws a fresh randomized set, balanced across the four sub-skills with mixed difficulty bands. Difficulty is calibrated on historical attempts, so different question sets are designed to be comparable. That is also why retakes do not simply repeat the questions you saw before."
      },
      {
        "q": "Is a picture-based test suitable for someone with a visual impairment?",
        "a": "The live site does not describe accessibility features or adjustments for the test. Because every question is visual, anyone with a visual impairment, or anyone arranging tests for candidates who need adjustments, should email support@myiqchecker.com before starting so they can get a clear answer first."
      },
    ],
    related: ["/science", "/help/which-sub-skills", "/help/report-languages"],
    cta: "learn",
    sourceNote: "Live /science and /for-individuals",
  },
  {
    slug: "which-sub-skills",
    title: "Which sub-skills does the test measure?",
    metaTitle: "Which Sub-Skills the IQ Assessment Measures",
    metaDescription:
      "The assessment samples four picture-based sub-skills: pattern recognition, abstract reasoning, symmetry and visual sequencing, each reported in a 0 to 4 band.",
    eyebrow: "Help centre · Results",
    intro:
      "Your report breaks your result into four sub-skills: pattern recognition, abstract reasoning, symmetry and visual sequencing. Each one is shown as a band from 0 to 4 alongside your composite IQ.",
    layout: "faq",
    keyPoints: [
      "Four sub-skills, each banded 0 to 4",
      "Questions are balanced across all four",
      "Sub-skill bands appear in the 10-page report",
      "Composite IQ uses mean 100, SD 15",
    ],
    sections: [
      {
        heading: "The four sub-skills",
        paragraphs: [
          "These are the four listed on /science and /for-individuals, and they are what the sample report shows.",
        ],
        bullets: [
          "Pattern recognition: spotting the rule that links a set of images",
          "Abstract reasoning: working with relationships that are not tied to concrete objects",
          "Symmetry: recognising mirrored, rotated or balanced forms",
          "Visual sequencing: predicting the next step in an ordered series",
        ],
      },
      {
        heading: "How bands relate to your overall score",
        paragraphs: [
          "Each sub-skill is reported as a band from 0 to 4, which gives a quick sense of relative strengths. Your composite IQ is a separate figure, normalized to a mean of 100 and a standard deviation of 15, with a capped time bonus. The full formula is published on /science.",
          "Bands are best read as a profile, not as separate verdicts. A lower band in one area on one attempt can reflect the specific questions drawn, time pressure or simple tiredness.",
        ],
      },
      {
        heading: "A note on other labels you may see",
        paragraphs: [
          "The live homepage contains a mock-up that shows five different labels. The dedicated /science page and the sample report both use the four sub-skills above, and that is what this site follows. If anything in your own report looks different, contact support@myiqchecker.com.",
        ],
      },
      {
        "heading": "Using the bands sensibly",
        "paragraphs": [
          "The most useful way to read the four bands is side by side: which areas felt comfortable and which felt slow? If you retake, compare attempts using the side-by-side view rather than memory. For organizations, sub-skill bands appear in branded reports, and they should be read as one input among others, never as an automatic decision rule."
        ]
      },
    ],
    faqs: [
      {
        q: "Can I improve a weak sub-skill?",
        a: "Retakes draw fresh randomized questions, and you can compare attempts side by side. Treat any change as one more data point rather than proof of improvement.",
      },
      {
        q: "Is a band of 0 a failure?",
        a: "No. Bands describe relative performance on that attempt. The report is informational and not a clinical assessment.",
      },
      {
        "q": "Why four sub-skills and not more?",
        "a": "The four sub-skills are what the /science page and the sample report describe, and the question pool is balanced across them. Other cognitive abilities, such as verbal or numerical reasoning, are not reported as separate bands. IQ is also one signal and does not measure creativity, social skills, motivation or domain knowledge."
      },
      {
        "q": "Do the bands add up to my composite IQ?",
        "a": "Not directly. The composite IQ comes from the published formula on /science, which uses your overall accuracy and a time bonus capped between 0.7 and 1.3, then clamps the result between 40 and 200. The bands summarise how you did within each sub-skill area on that attempt."
      },
      {
        "q": "Can an organization see my sub-skill bands?",
        "a": "If an organization invited you, your score and report are shared with it, and the report includes the sub-skill breakdown. External cohort viewers it appoints see the score and report only, without personal data or the PDF. If you test as an individual, your report is yours to share or keep."
      },
    ],
    related: ["/sample-report", "/science", "/help/can-i-retake", "/help/why-image-based-questions"],
    cta: "learn",
    sourceNote: "Live /science, /for-individuals and /sample-report",
  },
  {
    slug: "can-i-retake",
    title: "Can I retake the test?",
    metaTitle: "Retaking the IQ Test: Fresh Questions Each Time",
    metaDescription:
      "You can take the test again. Each attempt draws fresh randomized questions, uses one credit, and can be compared side by side with your earlier results.",
    eyebrow: "Help centre · The test",
    intro:
      "Yes. Each new attempt draws a fresh set of randomized questions, and your attempts can be compared side by side. Every attempt uses one credit.",
    layout: "faq",
    keyPoints: [
      "Fresh randomized questions on every attempt",
      "One credit per attempt",
      "Compare attempts side by side",
      "Each report keeps lifetime access",
    ],
    sections: [
      {
        heading: "How retakes work",
        paragraphs: [
          "When you start another paid attempt, the question set is drawn again from the item pool. The aim is a balanced sample across the four sub-skills with mixed difficulty bands, so you will not simply see the same questions twice.",
          "Under the Terms, one credit is used per attempt. You can buy a single test or a 3-pack; the /for-individuals page shows $3.99 and $9.99 respectively, with local-currency prices at checkout and the live pricing page being authoritative.",
        ],
      },
      {
        heading: "Comparing your attempts",
        paragraphs: [
          "Your attempts can be viewed side by side, so you can see how your composite IQ and sub-skill bands changed between them. Each report remains available to download at any time.",
          "Differences between attempts are normal. Sleep, stress, time of day and connection quality can all move a single result. The site's stated goal for 30-day test-retest correlation is a target, not a published result.",
        ],
      },
      {
        heading: "When to retake",
        paragraphs: [
          "If an attempt was disrupted by a technical problem, that is a different situation: a failed test or platform issue restores the credit automatically. See the page on interrupted tests.",
          "For a normal retake, many people find it more useful to leave some time between attempts and take each one rested, in a quiet space.",
        ],
      },
      {
        "heading": "Planning a retake well",
        "paragraphs": [
          "A retake is most informative when conditions are similar to, or better than, your first attempt. Choose a time when you are rested, close other tabs because tab switching and idle time are tracked, and use a stable connection so automatic saving works as intended.",
          "If you bought a 3-pack, remember that one of the three tests can be sent to a friend, so plan which credits you keep for your own retakes. Refer and earn bonus credits, granted when friends take their first paid test, can also cover a later attempt."
        ],
        "bullets": [
          "Note what was different last time: sleep, noise, device",
          "Take the test at a similar time of day",
          "Review the side-by-side comparison afterwards"
        ]
      },
    ],
    faqs: [
      {
        q: "Is there a waiting period between attempts?",
        a: "The live site does not state one. If you need certainty, email support@myiqchecker.com.",
      },
      {
        q: "Can I retake on another device?",
        a: "The /start page lists one attempt per device but does not explain how that applies to retakes. Ask support@myiqchecker.com.",
      },
      {
        "q": "Will my old report disappear when I retake?",
        "a": "No. Each unlocked report has lifetime access and can be downloaded at any time. A retake creates a new attempt alongside your earlier ones, and the side-by-side comparison lets you look at them together rather than replacing one with another."
      },
      {
        "q": "Is my best score or my latest score the one that counts?",
        "a": "The live site does not describe a single headline score across attempts. Each attempt has its own report. When you share results, it is fairer to say which attempt you are sharing, and a side-by-side comparison often gives a more honest picture than one number."
      },
      {
        "q": "Can an organization candidate retake the test?",
        "a": "Organization tests are sent by invitation, with one reserved credit per invite. Whether a candidate can retake depends on the inviting organization sending another invite. Candidates should ask the organization directly; organizations with questions can email support@myiqchecker.com."
      },
    ],
    related: ["/help/test-interrupted", "/help/one-attempt-per-device", "/pricing", "/sample-report"],
    cta: "individual",
    sourceNote: "Live /for-individuals, /terms and /refund",
  },
  {
    slug: "currencies",
    title: "Which currencies can I pay in?",
    metaTitle: "Supported Currencies and Local Pricing",
    metaDescription:
      "Pay in INR, USD, GBP, EUR, AED, SGD and other currencies. Your country is detected automatically and local prices are shown at checkout before you pay.",
    eyebrow: "Help centre · Billing",
    intro:
      "Prices are shown in several currencies, including INR, USD, GBP, EUR, AED and SGD. Your country is detected automatically so you see a local price at checkout.",
    layout: "faq",
    keyPoints: [
      "INR, USD, GBP, EUR, AED, SGD and more",
      "Country detected automatically",
      "Local price shown at checkout",
      "Live pricing page is authoritative",
    ],
    sections: [
      {
        heading: "How your currency is chosen",
        paragraphs: [
          "When you sign up, your country is auto-detected and used to pick a currency. That is why two people in different countries may see different numbers for the same product.",
          "The US-dollar reference prices on /for-individuals are $3.99 for a single test and $9.99 for a 3-pack. The amount you actually pay is the one shown at checkout, and the live pricing page is authoritative.",
        ],
      },
      {
        heading: "If your currency looks wrong",
        paragraphs: [
          "Automatic detection can occasionally guess wrong, for example when you are travelling or using a network that routes through another country. The live site does not describe a manual currency switch.",
          "If the currency at checkout is not the one you expect, stop before paying and email billing@myiqchecker.com with your account email and the country you are in.",
        ],
      },
      {
        heading: "Fees and refunds across currencies",
        paragraphs: [
          "The Refund Policy says that refunds of unused individual credits within 30 days are subject to a non-recoverable processor fee of about 3%. The live site does not say how exchange-rate differences are handled on refunds; your bank or card issuer may apply its own conversion. Ask billing@myiqchecker.com for specifics.",
        ],
      },
      {
        "heading": "What to include in a billing email",
        "paragraphs": [
          "If you write to billing@myiqchecker.com about currency, include the email on your account, the country you are in, the currency you expected, the currency you were shown, and a screenshot of the checkout page if you have one. If you have already paid, add the date, amount and the last four digits of the card only, never the full number.",
          "Billing replies come during business hours, Monday to Friday, 9:00 to 18:00 IST. Refunds, where they apply, are processed within 7 business days."
        ]
      },
      {
        "heading": "Organizations and currency",
        "paragraphs": [
          "Organizations buy credit pools in bulk, and organization pricing is not published. Teams with more than 500 candidates can discuss custom pricing with sales@myiqchecker.com, which is also the right place to ask about invoicing currency."
        ]
      },
    ],
    faqs: [
      {
        q: "Is my currency supported?",
        a: "The site lists INR, USD, GBP, EUR, AED, SGD and others without a full list. Your checkout will show what is available to you.",
      },
      {
        q: "Do organizations pay in local currency too?",
        a: "Organization pricing is not published. Contact sales@myiqchecker.com.",
      },
      {
        "q": "Why is the price different from what a friend sees?",
        "a": "Prices are shown in local currency based on your auto-detected country, so the figure varies between countries. The US-dollar reference prices on /for-individuals are $3.99 for one test and $9.99 for a 3-pack. Your checkout shows the amount you will actually pay, and the live pricing page is authoritative."
      },
      {
        "q": "Will my bank charge a foreign transaction fee?",
        "a": "That depends on your bank or card issuer, not on the site. Paying in your local currency, where it is offered, may avoid conversion by your bank. The live site does not discuss bank fees, so check with your card issuer if this matters to you."
      },
      {
        "q": "Can I send a credit to a friend in another country?",
        "a": "Individuals can send credits to a friend, and a 3-pack includes one transferable test. The live site does not say whether transfers between countries are restricted. If you run into a problem, email billing@myiqchecker.com with both email addresses and the purchase date."
      },
    ],
    related: ["/pricing", "/help/billing-questions", "/help/refunds"],
    cta: "individual",
    sourceNote: "Live /for-individuals, /pricing and /refund",
  },
  {
    slug: "eight-day-credit-return",
    title: "How does the 8-day credit return work?",
    metaTitle: "The 8-Day Return for Reserved Organization Credits",
    metaDescription:
      "When an invited candidate does not take the test within 8 days, the reserved credit goes back to your organization's pool automatically. Here is how it works.",
    eyebrow: "Help centre · Organizations",
    intro:
      "When you invite a candidate, one credit is reserved for them. If they have not taken the test within 8 days, that credit returns to your organization's pool automatically.",
    layout: "steps",
    keyPoints: [
      "Inviting a candidate reserves one credit",
      "Untaken after 8 days: the credit returns",
      "Pool credits never expire",
      "No manual claim needed",
    ],
    steps: [
      { title: "Invite a candidate", text: "Send an invite by magic-link email or CSV bulk upload. Candidates do not need an account." },
      { title: "A credit is reserved", text: "One credit from your pool is held for that candidate's attempt." },
      { title: "The candidate has 8 days", text: "If they complete the test, the reserved credit is used for that attempt." },
      { title: "Unused credits come back", text: "If they have not taken the test within 8 days, the credit returns to the pool automatically." },
    ],
    sections: [
      {
        heading: "Why reservations exist",
        paragraphs: [
          "Reserving a credit at invite time means you never send more invites than your pool can cover. The 8-day return keeps unused reservations from locking up credits you have paid for.",
          "Because organization credits never expire, a returned credit is simply available again for your next invite, role, team or campaign.",
        ],
      },
      {
        heading: "Tracking what happened",
        paragraphs: [
          "Your organization has an audit log and activity feed, which is the place to check invites, completions and pool changes. Owners and Staff can both work with candidates and cohorts; only Owners see billing.",
        ],
      },
      {
        heading: "What the live site does not say",
        paragraphs: [
          "The site does not describe whether an invite can be resent or extended, or whether reminders are sent before the 8 days run out. For these details, email support@myiqchecker.com. For questions about refunding unused pool credits, see the Refund Policy or email billing@myiqchecker.com.",
        ],
      },
      {
        "heading": "Getting the most from your invites",
        "paragraphs": [
          "Because the return is automatic, the practical work is on the candidate side. Tell candidates in your own communication that the test link will arrive by email, that they do not need an account, and that they should take it within 8 days in a quiet space with stable internet.",
          "Bulk invites by CSV upload are useful for campaigns: you can see how many credits a batch will reserve before sending, and plan for returned credits to flow back into the pool for the next round."
        ],
        "bullets": [
          "Check the pool balance before a large CSV upload",
          "Remind candidates of the 8-day window",
          "Review the activity feed after day 8"
        ]
      },
    ],
    faqs: [
      {
        "q": "Does the 8-day clock start when I send the invite?",
        "a": "The live site says the reserved credit returns if the candidate does not take the test within 8 days, but it does not define the exact starting moment or time zone. For precise timing on a live campaign, email support@myiqchecker.com with the invite date and candidate email."
      },
      {
        "q": "What if a candidate starts but does not finish?",
        "a": "The site does not describe this case separately. If the test failed because of a platform issue, the Refund Policy says the credit is restored automatically. For other partial attempts, contact support@myiqchecker.com with the candidate's email and the time of the attempt."
      },
      {
        "q": "Can returned credits be refunded?",
        "a": "Returned credits go back into the pool, and pool credits never expire. Under the Refund Policy, unused organization pool credits can be refunded pro-rata within 90 days. An Owner can ask billing@myiqchecker.com to confirm the amount for your organization."
      },
      {
        "q": "Who can see that a credit was returned?",
        "a": "The audit log and activity feed record organization activity, so Owners and Staff working with candidates can review what happened to each invite. Only Owners have billing access, so questions about money, rather than credits, should go through them."
      },
    ],
    related: ["/for-organizations", "/help/organization-roles", "/refund-policy", "/help/sending-credits-to-another-organization"],
    cta: "organization",
    sourceNote: "Live /for-organizations and /refund",
  },
  {
    slug: "organization-roles",
    title: "What can Owners and Staff do?",
    metaTitle: "Organization Roles: Owner, Staff and Cohort Viewers",
    metaDescription:
      "Owners manage billing, settings and members. Staff handle candidates, cohorts and reports without billing access. External cohort viewers see scores only.",
    eyebrow: "Help centre · Organizations",
    intro:
      "Organization accounts have two member roles, Owner and Staff, plus a limited external cohort viewer. Each sees only what it needs.",
    layout: "faq",
    keyPoints: [
      "Owner: billing, settings, members",
      "Staff: candidates, cohorts, reports; no billing",
      "Cohort viewers: score and report only",
      "Audit log records activity",
    ],
    sections: [
      {
        heading: "Owner",
        paragraphs: [
          "Owners control billing, organization settings and membership. Credit transfers to another organization are addressed to an owner's email, so the Owner role also matters when sending or receiving credits.",
        ],
      },
      {
        heading: "Staff",
        paragraphs: [
          "Staff members run day-to-day assessment work: inviting candidates, organizing cohorts and reading reports. They have no access to billing, which keeps payment details limited to Owners.",
        ],
      },
      {
        heading: "External cohort viewers",
        paragraphs: [
          "You can give someone outside the organization a view of a cohort. They see the score and report only. They do not see personal data, cannot download the PDF, and their access is revoked automatically.",
          "This suits a hiring manager or panel member who needs to see results without becoming a member of your account.",
        ],
        bullets: ["No personal data", "No PDF download", "Access ends automatically"],
      },
      {
        heading: "Accountability",
        paragraphs: [
          "Every organization has an audit log and activity feed. Remember that scores are one signal: the site's materials describe reports as informational, and decisions about people should not be automated by a score.",
          "When people leave or change jobs, review who holds each role. Removing access promptly keeps candidate reports limited to the people who need them, and the audit log shows what each member did while they had access.",
        ],
      },
      {
        "heading": "Setting up roles in practice",
        "paragraphs": [
          "A common pattern is to keep the Owner role with whoever controls budget and payment, and give recruiters, HR coordinators or educators the Staff role so they can invite candidates, build cohorts and read reports without touching billing. External cohort viewers then cover interviewers or panel members who only need to see results.",
          "Credits can be split across roles, teams or campaigns, which helps Staff work within a set allocation while the Owner keeps oversight of the whole pool."
        ]
      },
      {
        "heading": "Larger teams",
        "paragraphs": [
          "Organizations testing more than 500 candidates can discuss custom pricing, single sign-on (SSO) and white-label options with sales@myiqchecker.com. For questions about roles on an existing account, email support@myiqchecker.com with the organization name and the Owner's email."
        ]
      },
    ],
    faqs: [
      {
        q: "Can there be more than one Owner?",
        a: "The live site does not say. Email support@myiqchecker.com.",
      },
      {
        q: "How long does a cohort viewer keep access?",
        a: "The site says access is revoked automatically but does not give a period. Ask support@myiqchecker.com.",
      },
      {
        "q": "Can Staff buy credits?",
        "a": "No. Billing belongs to the Owner role, and Staff have no billing access. Staff can still invite candidates, manage cohorts and read reports using credits the organization already holds. If a Staff member needs more credits, they should ask the Owner, who can buy credits or transfer some in."
      },
      {
        "q": "Do candidates count as members?",
        "a": "No. Candidates take the test through a magic-link email and do not need an account. They are not Owners or Staff, and they do not see your organization's settings, billing or other candidates. Their score and report are shared with your organization."
      },
      {
        "q": "How do I change who the Owner is?",
        "a": "The live site does not describe how ownership is transferred. Because Owners control billing and credit transfers, email support@myiqchecker.com from the current Owner's address, naming the organization and the person who should take over, before anyone leaves the organization."
      },
    ],
    related: ["/for-organizations", "/help/eight-day-credit-return", "/help/sending-credits-to-another-organization"],
    cta: "organization",
    sourceNote: "Live /for-organizations",
  },
  {
    slug: "sending-credits-to-another-organization",
    title: "Can I send credits to another organization?",
    metaTitle: "Transferring Credits Between Organizations",
    metaDescription:
      "Organizations can transfer credits to each other using the receiving owner's email. Transfers are token-based, carry no fee and are returned if declined.",
    eyebrow: "Help centre · Organizations",
    intro:
      "Yes. An organization can transfer credits to another organization by entering the receiving owner's email. Transfers use a token and there is no fee.",
    layout: "steps",
    keyPoints: [
      "Addressed to the receiving owner's email",
      "Token-based, no transfer fee",
      "Returned if the recipient declines",
      "Webhook event exists for transfers",
    ],
    steps: [
      { title: "Choose the amount", text: "Decide how many credits from your pool to send." },
      { title: "Enter the owner's email", text: "Transfers go to the Owner of the receiving organization." },
      { title: "The recipient responds", text: "The transfer is token-based. If it is declined, the credits come back to you." },
      { title: "Check your records", text: "Use the audit log and activity feed to confirm the change in your pool." },
    ],
    sections: [
      {
        heading: "Useful when",
        paragraphs: [
          "Transfers help when a partner organization, an agency or a sister company needs a few assessments and you have spare credits. Because pool credits never expire, they stay usable after the transfer.",
        ],
      },
      {
        heading: "Refunds on transfers",
        paragraphs: [
          "The live site is inconsistent here. The organization page says credit transfers are refundable for 7 days, while /refund describes pro-rata refunds of unused pool credits within 90 days. The full Refund Policy prevails; for a specific case, email billing@myiqchecker.com.",
        ],
      },
      {
        heading: "Individuals",
        paragraphs: [
          "Individuals can also send a credit to a friend, and a 3-pack includes one transferable test. That is a separate feature from organization-to-organization transfers.",
        ],
      },
      {
        "heading": "Before you send",
        "paragraphs": [
          "Confirm the receiving Owner's exact email address with them first; a typo means the transfer goes nowhere useful until it is declined and returned. Agree in advance how many credits are being sent and why, so both sides recognise the transfer when it appears in their activity feeds.",
          "Only Owners have billing access, so in practice transfers are a decision for the Owner of the sending organization. Staff can still see how the pool is being used through their day-to-day work with candidates and cohorts."
        ],
        "bullets": [
          "Verify the receiving Owner's email",
          "Agree the number of credits",
          "Check the audit log afterwards"
        ]
      },
      {
        "heading": "For integrations",
        "paragraphs": [
          "Organizations using the REST API and webhooks on the Pro tier can receive a transfer event. Technical documentation is not published; ask sales@myiqchecker.com about access."
        ]
      },
    ],
    faqs: [
      {
        q: "Does the recipient need an organization account?",
        a: "Transfers are addressed to an owner's email, which implies an organization. For edge cases, contact support@myiqchecker.com.",
      },
      {
        "q": "What happens if the recipient declines?",
        "a": "The credits are returned to your pool. Transfers are token-based, so nothing moves permanently until the recipient accepts. If you sent to the wrong email, the simplest fix is for that person to decline, after which you can send again to the correct Owner."
      },
      {
        "q": "Is there a fee for transferring credits?",
        "a": "No. The site states that organization-to-organization transfers carry no fee. Pricing and refunds for the original credits are covered by the Refund Policy; transferring credits does not change how much was paid for them."
      },
      {
        "q": "Can an individual send credits to an organization?",
        "a": "The site describes two separate features: individuals sending a credit to a friend, and organizations transferring credits to other organizations by owner email. It does not describe individuals sending credits to an organization. Ask support@myiqchecker.com if you need this."
      },
      {
        "q": "Do transferred credits expire?",
        "a": "Organization pool credits never expire, so credits received from another organization stay available until used. They can be split across roles, teams or campaigns like any other pool credits, and reservations for candidates still return after 8 days if the test is not taken."
      },
    ],
    related: ["/help/organization-roles", "/refund-policy", "/for-organizations"],
    cta: "organization",
    sourceNote: "Live /for-organizations and /refund",
  },
  {
    slug: "how-my-data-is-used",
    title: "How is my data used?",
    metaTitle: "How Your Test Data Is Used and Protected",
    metaDescription:
      "Your data is not sold and answers are not used to train third-party AI models. Learn what is stored, who sees it, and how long results are kept.",
    eyebrow: "Help centre · Privacy",
    intro:
      "Your data is used to run your test and produce your report. The site states that personal data is not sold and individual answers are not used to train third-party AI models.",
    layout: "faq",
    keyPoints: [
      "Personal data is not sold",
      "Answers not used to train third-party AI",
      "Organization candidates' results go to the inviter",
      "Results kept 5 years",
    ],
    sections: [
      {
        heading: "What is collected",
        paragraphs: [
          "At signup you provide your name, email, phone and a password. Your country is auto-detected for currency. During the test, your answers are saved automatically, and tab switching and idle time are tracked.",
        ],
      },
      {
        heading: "Who sees your results",
        paragraphs: [
          "If you test as an individual, your report is yours. If an organization invited you, your score and report are shared with that organization. External cohort viewers it appoints see the score and report only, with no personal data and no PDF.",
        ],
      },
      {
        heading: "Protection and retention",
        paragraphs: [
          "The site states AES-256 encryption at rest and TLS 1.3 in transit, describes itself as GDPR-ready, and pins data to the EU (Frankfurt) or India (Mumbai). Results are kept for 5 years, logs for 30 days and payment records for 7 years.",
          "Material changes to the Privacy Policy come with 14 days' notice.",
        ],
      },
      {
        "heading": "What you can do",
        "paragraphs": [
          "You can limit what you share by testing only through your own account, keeping your login private and downloading your PDF report to hold your own copy. If an organization invites you, ask it how it will use your results before you take the test, since your score and report go to that organization.",
          "To ask what data is held about you, request a correction or raise a concern, email privacy@myiqchecker.com from your account email and describe the request clearly. Include whether you tested as an individual or through an organization, and the organization's name if so."
        ]
      },
      {
        "heading": "Payments",
        "paragraphs": [
          "Payment records are kept for 7 years. Questions about specific charges go to billing@myiqchecker.com rather than privacy@."
        ]
      },
    ],
    faqs: [
      {
        q: "How do I ask about my data?",
        a: "Email privacy@myiqchecker.com. The site says it replies within 30 days.",
      },
      {
        "q": "Are my answers used to train AI?",
        "a": "The Privacy Policy states that individual answers are not used to train third-party AI models. Questions are calibrated on historical attempts, which is how difficulty is set, and items flagged in fairness reviews are retired. For more detail on internal use, ask privacy@myiqchecker.com."
      },
      {
        "q": "Why is my phone number needed?",
        "a": "Phone number is part of the signup form along with name, email and password. The live site does not explain separately what the phone number is used for. If you want to know, email privacy@myiqchecker.com, which says it replies within 30 days."
      },
      {
        "q": "Do you sell my data to employers?",
        "a": "No. Personal data is not sold. The only sharing the site describes is that when an organization invites you, your score and report are shared with that organization. If you test on your own, no organization receives your result unless you send it."
      },
      {
        "q": "Will I be told if the policy changes?",
        "a": "Material changes to the Privacy Policy come with 14 days' notice. The full policy at /privacy is the binding document. Plain-language summaries in the legal section of this site help explain it, but the policy itself prevails."
      },
    ],
    related: ["/privacy-policy", "/legal/data-retention", "/legal/your-data-rights", "/legal/data-location-and-security"],
    cta: "learn",
    sourceNote: "Live /privacy",
  },
  {
    slug: "sharing-my-report",
    title: "How do I share my report?",
    metaTitle: "Downloading and Sharing Your IQ Report",
    metaDescription:
      "Your 10-page PDF report can be downloaded at any time with lifetime access. Here is how sharing works for individuals and for organization candidates.",
    eyebrow: "Help centre · Results",
    intro:
      "Your full report is a 10-page PDF that you can download at any time. Once you have the file, you decide who to share it with.",
    layout: "faq",
    keyPoints: [
      "10-page PDF, downloadable any time",
      "Lifetime access to unlocked reports",
      "Organization candidates' results go to the inviter",
      "Think before sharing personal results",
    ],
    sections: [
      {
        heading: "Downloading your report",
        paragraphs: [
          "Unlocked reports have lifetime access. The PDF includes a cover, composite IQ, bell-curve placement, percentile, sub-skill breakdown, geographic benchmark and a written narrative.",
          "The live site does not describe a public share link for individuals, so sharing means sending the PDF yourself.",
        ],
      },
      {
        heading: "If an organization invited you",
        paragraphs: [
          "Your score and report are shared with the inviting organization as part of the process. The organization's report carries its logo and colours. It may also let external cohort viewers see your score and report, but not your personal data or the PDF.",
        ],
      },
      {
        heading: "Sharing responsibly",
        paragraphs: [
          "Reports are informational and not a clinical assessment. If you share yours, for example with a mentor, add that context: IQ is one signal and does not measure creativity, social skills, motivation or domain knowledge.",
          "If you are an organization candidate and want a copy of your own report, ask the inviting organization first, since it receives the report. The live site does not describe candidates downloading organization reports themselves, so if the organization cannot help, email support@myiqchecker.com with the invite email address and the date you took the test.",
        ],
        bullets: ["Share the PDF, not your login", "Do not share the test questions themselves"],
      },
      {
        "heading": "What the report contains",
        "paragraphs": [
          "Before you share, look through what the recipient will see. The 10 pages include a cover, your composite IQ, a bell-curve placement, your percentile, four sub-skill bands (pattern recognition, abstract reasoning, symmetry, visual sequencing), a geographic benchmark and a written narrative. That is a fairly personal picture, so share it only with people you trust.",
          "If you have several attempts, consider which one to share and whether a side-by-side comparison gives a fairer picture than a single result."
        ]
      },
      {
        "heading": "Questions about sharing",
        "paragraphs": [
          "If you need a report re-sent, think a shared report has been misused, or want to know what an organization can see, email support@myiqchecker.com for account help or privacy@myiqchecker.com for data questions. Include the account email and the date of the attempt."
        ]
      },
    ],
    faqs: [
      {
        q: "Can I remove a report I shared with an organization?",
        a: "The live site does not say. Ask privacy@myiqchecker.com.",
      },
      {
        "q": "Can I share just my score without the full report?",
        "a": "Yes, you can tell anyone your score. If you share the PDF, the recipient sees everything in it, including sub-skill bands and the narrative. There is no published feature for redacting a report, so decide what to share before sending the file."
      },
      {
        "q": "Should I include my report in a job application?",
        "a": "That is your choice. Keep in mind that reports are informational and not a clinical assessment, and IQ is one signal among many. An employer that invites you through its own organization account will receive your score and report directly anyway."
      },
      {
        "q": "Is the shared PDF branded?",
        "a": "Individual reports use the standard design. When an organization invites you, its reports carry the organization's logo and colours at no extra cost. Either way, the contents follow the same 10-page structure shown on /sample-report."
      },
    ],
    related: ["/sample-report", "/help/report-languages", "/help/how-my-data-is-used"],
    cta: "individual",
    sourceNote: "Live /sample-report, /for-organizations and /privacy",
  },
  {
    slug: "report-languages",
    title: "Which languages are reports available in?",
    metaTitle: "Report Languages: English Now, More Coming",
    metaDescription:
      "Reports are currently available in English, and the site says more languages are coming. The picture-based questions themselves do not depend on language.",
    eyebrow: "Help centre · Results",
    intro:
      "Reports are available in English today. The site footer says more languages are coming, without giving a date or a list.",
    layout: "faq",
    keyPoints: [
      "Reports: English only for now",
      "More languages announced, no date",
      "Questions are picture-based",
      "Ask support for updates",
    ],
    sections: [
      {
        heading: "Why English-only matters less than you might think",
        paragraphs: [
          "The questions are picture-based and do not depend on language, so your score is not driven by how well you read English. The language affects the instructions around the test and the written parts of the report.",
        ],
      },
      {
        heading: "Reading an English report",
        paragraphs: [
          "Much of the report is visual: the bell curve, percentile and 0 to 4 sub-skill bands. The narrative summary is text. If a term is unclear, the /science page and the sample report explain the scoring.",
        ],
      },
      {
        heading: "Future languages",
        paragraphs: [
          "The site does not say which languages will come next or when. Signing up for the product-updates newsletter in the footer is one way to hear about changes. For a specific request, email support@myiqchecker.com.",
          "Organizations can also point candidates to the sample report at /sample-report before the test, so they know what the English report will look like.",
        ],
      },
      {
        "heading": "What you can do now",
        "paragraphs": [
          "If English is not your first language, you can still get a lot from the report. The bell curve and percentile show where your score sits; the sub-skill bands give a simple 0 to 4 profile; and the composite IQ is on the familiar scale with a mean of 100 and a standard deviation of 15. Translation tools can help with the narrative, though wording may be imperfect.",
          "Before buying, the free 20-question trial lets you check that the on-screen instructions are clear enough for you."
        ]
      },
      {
        "heading": "For organizations",
        "paragraphs": [
          "Organizations testing candidates in several countries should tell candidates that reports are currently in English. Branded reports carry your logo and colours, but the language is the same. For questions about language plans, contact sales@myiqchecker.com or support@myiqchecker.com."
        ]
      },
    ],
    faqs: [
      {
        q: "Can I get my report translated?",
        a: "The live site does not offer translation. Ask support@myiqchecker.com.",
      },
      {
        "q": "Is the test itself in English?",
        "a": "The questions are picture-based and do not depend on language. The instructions and interface around them are in English, as is the report. The free trial is a good way to check you are comfortable with the instructions before paying for a full attempt."
      },
      {
        "q": "Will my old reports be translated when new languages arrive?",
        "a": "The live site does not say. It only states that more languages are coming. If this matters to you, email support@myiqchecker.com, and keep your downloaded PDFs, which have lifetime access in any case."
      },
      {
        "q": "How do I hear when a new language is added?",
        "a": "The site footer has a newsletter sign-up described as product updates only. That is the most direct published channel for news about changes such as new report languages. You can also check the footer note, which currently reads that reports are available in English."
      },
      {
        "q": "Does the language affect my score?",
        "a": "Your score comes from your answers to picture-based questions and the time taken, using the formula published on /science. The report language does not change the calculation. Reading the instructions slowly may use some time, so read them before you start the timed questions where possible."
      },
    ],
    related: ["/help/why-image-based-questions", "/sample-report", "/help/sharing-my-report"],
    cta: "learn",
    sourceNote: "Live site footer and /sample-report",
  },
  {
    slug: "refunds",
    title: "Can I get a refund?",
    metaTitle: "Refunds for Unused Credits Explained",
    metaDescription:
      "Unused individual credits can be refunded within 30 days minus a processor fee of about 3%. Organization pool credits are refunded pro-rata within 90 days.",
    eyebrow: "Help centre · Billing",
    intro:
      "Refunds depend on whether you are an individual or an organization and whether the credit was used. The Refund Policy at /refund is the authoritative source.",
    layout: "faq",
    keyPoints: [
      "Individuals: unused credits within 30 days",
      "About 3% processor fee is not recoverable",
      "Used credits are not refundable",
      "Failed tests restore the credit automatically",
    ],
    sections: [
      {
        heading: "Individuals",
        paragraphs: [
          "Unused credits can be refunded within 30 days of purchase, minus a non-recoverable payment processor fee of about 3%. Credits that have been used for a test are not refundable.",
          "Note that a FAQ on the /pricing page mentions a 24-hour window. The dedicated Refund Policy is the one this site follows.",
        ],
      },
      {
        heading: "Organizations",
        paragraphs: [
          "Unused pool credits can be refunded pro-rata within 90 days. Credits reserved for a candidate who has not tested return to the pool after 8 days.",
        ],
      },
      {
        heading: "Technical failures",
        paragraphs: [
          "If a test fails or there is a platform issue, the credit is restored automatically. You do not need to request a refund for that.",
        ],
      },
      {
        heading: "How to ask",
        paragraphs: [
          "Email billing@myiqchecker.com with your account email and purchase details. The site says refunds are processed within 7 business days.",
          "For organizations, only the Owner has billing access, so refund requests for pool credits should come from the Owner's email.",
        ],
      },
      {
        "heading": "Writing a refund request",
        "paragraphs": [
          "A complete request gets handled faster. Include the details below, and say whether you are an individual or writing for an organization."
        ],
        "bullets": [
          "The email address on your account",
          "Purchase date, amount and currency",
          "How many credits are unused",
          "For organizations: the organization name and Owner email"
        ]
      },
      {
        "heading": "Which policy applies",
        "paragraphs": [
          "The live site has an inconsistency: a FAQ on /pricing refers to a 24-hour window, and the organization page says credit transfers are refundable for 7 days. The dedicated Refund Policy at /refund is the authoritative source, and billing@ can confirm how it applies to your purchase. Remember the processor fee of about 3% is not recoverable on individual refunds."
        ]
      },
    ],
    faqs: [
      {
        "q": "Can I get a refund after taking the test?",
        "a": "No. Under the Refund Policy, credits that have been used for a test are not refundable. The exception is a failed test or platform issue, where the credit is restored automatically so you can test again."
      },
      {
        "q": "Why is about 3% deducted?",
        "a": "The Refund Policy says individual refunds are subject to a non-recoverable payment processor fee of about 3%. That fee is charged by the payment processor when you pay and cannot be recovered when the money is returned."
      },
      {
        "q": "I bought a 3-pack and used one test. Can I refund the rest?",
        "a": "Unused credits can be refunded within 30 days under the Refund Policy, minus the processor fee. The live site does not explain how a partly used 3-pack is calculated, so email billing@myiqchecker.com with the purchase date and how many tests remain."
      },
      {
        "q": "How long until I see the money?",
        "a": "The site says refunds are processed within 7 business days. After that, the time for the money to appear depends on your bank or card issuer, which the site does not control."
      },
      {
        "q": "What if I gave one of my 3-pack credits to a friend?",
        "a": "A credit you have transferred is no longer in your account. The live site does not describe refunds of transferred credits. Email billing@myiqchecker.com with both email addresses and the purchase date for a definite answer."
      },
    ],
    related: ["/refund-policy", "/help/billing-questions", "/legal/chargebacks-and-disputes", "/help/test-interrupted"],
    cta: "individual",
    sourceNote: "Live /refund and /pricing",
  },
  {
    slug: "signing-in-and-password-reset",
    title: "Signing in and resetting your password",
    metaTitle: "How to Sign In and Reset Your Password",
    metaDescription:
      "Sign in from the header link to the login page. If you forget your password, use the reset option there or contact support for help getting back in.",
    eyebrow: "Help centre · Account",
    intro:
      "You sign in from the Sign in link in the site header, which opens the login page at /login. If you have forgotten your password, start the reset from there.",
    layout: "steps",
    keyPoints: [
      "Sign in via the header link (/login)",
      "Use the email you signed up with",
      "Password reset starts from the login page",
      "Locked out? Email support@",
    ],
    steps: [
      { title: "Open the login page", text: "Click Sign in in the header, which goes to /login." },
      { title: "Enter your details", text: "Use the email and password you chose when you signed up." },
      { title: "Forgot your password?", text: "Use the reset option offered from the login page and follow the instructions sent to your email." },
      { title: "Still stuck", text: "Email support@myiqchecker.com from the address on your account." },
    ],
    sections: [
      {
        heading: "About password reset",
        paragraphs: [
          "The site has a password reset page linked from login. That page was not reviewed for this help centre, so we cannot describe exactly what it asks for or how long reset links stay valid. Follow the on-screen instructions.",
        ],
      },
      {
        heading: "Organization candidates",
        paragraphs: [
          "If an organization invited you by magic-link email, you do not need an account. Use the link in your invitation rather than the login page.",
        ],
      },
      {
        heading: "Keeping your account safe",
        paragraphs: [
          "Use a password you do not use elsewhere, and do not share your login. If you think someone else has accessed your account, contact support@myiqchecker.com, and report suspected vulnerabilities to security@myiqchecker.com.",
        ],
      },
      {
        "heading": "Common sign-in problems",
        "paragraphs": [
          "Most sign-in trouble comes from a few causes. Check that you are using the same email you signed up with, that caps lock is off, and that your browser is not auto-filling an old password. If reset emails do not arrive, look in your spam or promotions folder before trying again."
        ],
        "bullets": [
          "Wrong email address on the login form",
          "Saved password out of date",
          "Reset email filtered as spam"
        ]
      },
      {
        "heading": "What to include when you email support",
        "paragraphs": [
          "Write from the email address on your account if you can. Say what you tried, what you saw on screen, and the device and browser you used. Never send your password. Support works Monday to Friday, 9:00 to 18:00 IST."
        ]
      },
    ],
    faqs: [
      {
        "q": "Can I change the email on my account?",
        "a": "The live site does not describe how to change your account email. Because your email is how you sign in and receive reset messages, email support@myiqchecker.com from your current address, giving the new address you want to use."
      },
      {
        "q": "I signed up with a different email by mistake. Can accounts be merged?",
        "a": "The site does not describe merging accounts. Attempts and reports belong to the account they were taken on. Email support@myiqchecker.com with both addresses and explain what you want to happen."
      },
      {
        "q": "I was invited by an organization and now want my own account.",
        "a": "Organization candidates do not need an account; they test through a magic link and their result goes to the inviting organization. You can create your own individual account to take the trial or buy tests. The site does not say whether past organization results can be moved into it."
      },
      {
        "q": "Is there two-factor authentication?",
        "a": "The live site does not mention two-factor authentication for individual accounts. Organizations with more than 500 candidates can discuss SSO with sales@myiqchecker.com. For everyone else, a strong, unique password is the main protection."
      },
    ],
    related: ["/help/creating-an-account", "/help/contacting-support", "/help/reporting-a-security-issue"],
    cta: "individual",
    sourceNote: "Live header and /login",
  },
  {
    slug: "creating-an-account",
    title: "Creating an account",
    metaTitle: "Creating Your Account: What You Need to Sign Up",
    metaDescription:
      "Sign up with your name, email, phone and a password. Your country is detected automatically to set the currency. You must be 13 or older to use the service.",
    eyebrow: "Help centre · Account",
    intro:
      "Signing up asks for your name, email, phone number and a password. Your country is detected automatically so prices show in a suitable currency.",
    layout: "steps",
    keyPoints: [
      "Name, email, phone and password",
      "Country auto-detected for currency",
      "Minimum age 13; under-18s need parental consent",
      "Organization candidates need no account",
    ],
    steps: [
      { title: "Go to sign up", text: "Use the banner or the Take free test link, which lead to /signup or /start." },
      { title: "Enter your details", text: "Provide your name, email, phone and a password." },
      { title: "Check your currency", text: "Your country is detected automatically and used for pricing." },
      { title: "Start the trial", text: "Take the free 20-question trial, then decide whether to unlock the full report." },
    ],
    sections: [
      {
        heading: "Who can sign up",
        paragraphs: [
          "The minimum age is 13. Anyone under 18 needs a parent or guardian's consent. See the children's privacy summary for more.",
        ],
      },
      {
        heading: "A note on the start flow",
        paragraphs: [
          "The live /start page says no signup is needed, while /how-it-works lists signing up as step one. Follow whichever flow the site shows you; if it is unclear, email support@myiqchecker.com.",
        ],
      },
      {
        heading: "Invited by an organization?",
        paragraphs: [
          "Candidates invited by an organization take the test from a magic-link email and do not need an account. Their score and report go to the inviting organization.",
        ],
      },
      {
        "heading": "Why each detail is asked for",
        "paragraphs": [
          "Your email is how you sign in and receive messages about your account. Your country, detected automatically, sets the currency shown at checkout, from options including INR, USD, GBP, EUR, AED and SGD. Your name and phone are part of the signup form; the Privacy Policy at /privacy explains how personal data is handled."
        ]
      },
      {
        "heading": "After signing up",
        "paragraphs": [
          "Once your account exists you can take the free trial, buy tests, view and compare attempts, download reports, send a credit to a friend and earn bonus credits through refer and earn. If anything in signup fails, email support@myiqchecker.com with the email you used and what you saw on screen."
        ]
      },
    ],
    faqs: [
      {
        "q": "Can I use the service without an account?",
        "a": "Candidates invited by an organization use a magic link and do not need an account. For individuals, the site is inconsistent: /start says no signup, while /how-it-works lists signup as step one. Follow the flow the site shows, and buying tests or keeping reports needs an account."
      },
      {
        "q": "Can I set up an account for my child?",
        "a": "The minimum age is 13, and anyone under 18 needs a parent or guardian's consent. The live site does not describe parent-managed accounts. Email privacy@myiqchecker.com before setting one up if you have questions about consent."
      },
      {
        "q": "Can I create an organization account myself?",
        "a": "The /for-organizations page describes credit pools, roles and bulk invites. Its contact route is via /contact, and teams above 500 candidates should email sales@myiqchecker.com. The live site does not detail the organization signup steps, so ask sales@ or support@ if unsure."
      },
      {
        "q": "Why was my country detected incorrectly?",
        "a": "Country is auto-detected, which can be thrown off by travel or networks routed through another country. It mainly affects the currency shown at checkout. If it is wrong, email billing@myiqchecker.com before paying, with your account email and actual country."
      },
      {
        "q": "Is my password stored safely?",
        "a": "The site states that data is encrypted with AES-256 at rest and TLS 1.3 in transit. It does not publish further detail about password handling. Use a password that you do not reuse anywhere else."
      },
    ],
    related: ["/help/signing-in-and-password-reset", "/help/is-the-trial-free", "/legal/childrens-privacy-and-age"],
    cta: "individual",
    sourceNote: "Live /signup, /start and /how-it-works",
  },
  {
    slug: "test-interrupted",
    title: "My test was interrupted or my connection dropped",
    metaTitle: "Test Interrupted or Connection Lost: What Happens",
    metaDescription:
      "Answers save automatically during the test. If a test fails because of a platform issue, the credit is restored automatically. Here is what to do next.",
    eyebrow: "Help centre · The test",
    intro:
      "Your answers save automatically as you go. If a test fails or a platform issue stops it, the credit you used is restored automatically.",
    layout: "steps",
    keyPoints: [
      "Answers save automatically",
      "Failed tests restore the credit",
      "Idle time is tracked",
      "Contact support with the time and device",
    ],
    steps: [
      { title: "Stay calm", text: "Answers you have already given are saved automatically." },
      { title: "Reconnect", text: "Restore your internet connection and return to the site." },
      { title: "Check your credits", text: "If the test failed because of a platform issue, the credit is restored automatically." },
      { title: "Contact support if needed", text: "Email support@myiqchecker.com with the time and device if anything looks wrong." },
    ],
    sections: [
      {
        heading: "What the site does and does not say",
        paragraphs: [
          "The site confirms that answers save automatically and that a failed test or platform issue restores the credit. It does not describe whether an interrupted attempt can be resumed, or whether the timer keeps running while you are offline. Ask support@myiqchecker.com for your specific case.",
        ],
      },
      {
        heading: "Idle time and the timer",
        paragraphs: [
          "Idle time and tab switching are tracked. A long disconnection may be recorded as idle time. Mention the disconnection when you contact support so it can be taken into account.",
        ],
      },
      {
        heading: "Avoiding interruptions",
        paragraphs: [
          "Before starting, use a stable connection, close other tabs, charge your device and pick a quiet space. A bad connection can affect a single attempt's result.",
          "Keep the invitation email until your result is confirmed, because it holds the magic link you may need.",
        ],
      },
      {
        "heading": "What to put in your support email",
        "paragraphs": [
          "A clear report helps support trace what happened to your attempt."
        ],
        "bullets": [
          "The email on your account (or the invite email, for organization candidates)",
          "Date and approximate time of the interruption, with your time zone",
          "Device, browser and type of connection",
          "What you saw on screen, ideally with a screenshot"
        ]
      },
      {
        "heading": "If an organization invited you",
        "paragraphs": [
          "Contact the organization that invited you as well as support@myiqchecker.com. Organization credits work differently: a credit reserved for you returns to the organization's pool if the test is not taken within 8 days, so the organization may need to re-invite you."
        ]
      },
    ],
    faqs: [
      {
        "q": "Will I lose my answers?",
        "a": "Answers save automatically as you go, so answers you have already given should not be lost because of a dropped connection. What happens to the remaining questions and the timer is not described on the live site, so contact support@myiqchecker.com if your attempt did not finish."
      },
      {
        "q": "Do I have to ask for my credit back?",
        "a": "If the test failed because of a platform issue, the Refund Policy says the credit is restored automatically. Check your account first. If the credit has not come back, or the cause was on your side, email support@myiqchecker.com with the details listed on this page."
      },
      {
        "q": "Will an interruption lower my score?",
        "a": "Possibly. A bad connection is one of the factors the site says can affect a single attempt, along with fatigue and stress. If you think an attempt does not reflect you, a retake draws fresh questions and you can compare attempts side by side."
      },
      {
        "q": "My power went out. Is that a platform issue?",
        "a": "The site does not define which interruptions count as a platform issue. Describe exactly what happened when you email support@myiqchecker.com, and include the time so support can check the attempt against its records."
      },
    ],
    related: ["/help/tab-switching-and-idle-tracking", "/help/refunds", "/help/contacting-support"],
    cta: "individual",
    sourceNote: "Live /how-it-works and /refund",
  },
  {
    slug: "tab-switching-and-idle-tracking",
    title: "Why are tab switching and idle time tracked?",
    metaTitle: "Tab Switching and Idle Time During the Test",
    metaDescription:
      "The test tracks tab switching and idle time to support honest testing. Learn what this means, how to avoid problems and what the site does not specify.",
    eyebrow: "Help centre · The test",
    intro:
      "During the test, switching to another tab and periods of inactivity are tracked. This supports honest testing, where you work alone and without outside aids.",
    layout: "faq",
    keyPoints: [
      "Tab switches are recorded",
      "Idle time is recorded",
      "Supports the honest-use rules",
      "Close other tabs before starting",
    ],
    sections: [
      {
        heading: "Why it is tracked",
        paragraphs: [
          "The honest-use rules ask you to work alone, use no outside aids and not record or share the questions. Tracking tab switches and idle time helps keep results comparable, which matters to you and to any organization that invited you.",
          "Before you begin, read every instruction on screen so you do not need to look anything up mid-test.",
        ],
      },
      {
        heading: "What the site does not specify",
        paragraphs: [
          "The live site does not say how tracked events affect your score, whether they appear in your report, or whether an attempt can be flagged. If you need to know, email support@myiqchecker.com.",
        ],
      },
      {
        heading: "Practical tips",
        paragraphs: ["A few habits avoid accidental events:"],
        bullets: [
          "Close other tabs and apps before you start",
          "Turn off notifications that might pull you away",
          "Use a stable connection so you are not idle while reconnecting",
          "Keep the test window in focus until you finish",
          "Organizations can help candidates by repeating this guidance in their own invitation, so nobody is surprised that tab switching and idle time are tracked during the attempt.",
        ],
      },
      {
        "heading": "If something pulled you away",
        "paragraphs": [
          "Real life sometimes interrupts: a doorbell, a crashed browser, a dropped connection. If something outside your control caused a tab switch or long idle period, email support@myiqchecker.com soon after with the time, what happened and your device. If you were invited by an organization, tell it too.",
          "If the platform itself failed, the Refund Policy says the credit is restored automatically."
        ]
      },
      {
        "heading": "How tracking fits with other test rules",
        "paragraphs": [
          "Tracking sits alongside the other Before you start guidance on /start: a quiet space, stable internet with answers saving automatically, and one attempt per device. Together they aim to make every attempt comparable, which is what makes side-by-side comparison of your attempts, or a cohort's results, meaningful."
        ]
      },
    ],
    faqs: [
      {
        q: "Is my camera or screen recorded?",
        a: "The site mentions tab-switch and idle tracking only. It does not describe camera or screen recording.",
      },
      {
        "q": "Does checking the time on my phone count?",
        "a": "Tracking described on the site covers tab switching and idle time in the test itself. Using another device is not mentioned, but the honest-use rules ask you to use no outside aids, so the simplest approach is to put other devices away while testing."
      },
      {
        "q": "Can I use a second monitor?",
        "a": "The site does not mention monitors. Moving focus away from the test window may register as a tab switch or idle time. Closing other windows and keeping the test in focus is the safest setup."
      },
      {
        "q": "Do organizations see tab-switch data?",
        "a": "The live site does not say whether tracked events are shown to the inviting organization. Organizations receive the candidate's score and report. For a definite answer, candidates can ask support@myiqchecker.com, and organizations can ask about what appears in reports."
      },
      {
        "q": "Is the tracking used to train AI?",
        "a": "The Privacy Policy says individual answers are not used to train third-party AI models and personal data is not sold. Logs are kept for 30 days. Ask privacy@myiqchecker.com for more detail on how tracking data is stored."
      },
    ],
    related: ["/help/test-interrupted", "/legal/acceptable-use-and-honest-testing", "/how-it-works"],
    cta: "learn",
    sourceNote: "Live /how-it-works and /terms",
  },
  {
    slug: "one-attempt-per-device",
    title: "Is there a limit of one attempt per device?",
    metaTitle: "Device Limits and Taking the Test on Shared Devices",
    metaDescription:
      "The start page lists one attempt per device among its before-you-start notes. Here is exactly what is published, and where to send detailed questions.",
    eyebrow: "Help centre · The test",
    intro:
      "Yes. The Before you start notes on the /start page list one attempt per device. The site does not explain the rule further.",
    layout: "faq",
    keyPoints: [
      "Published on /start: one attempt per device",
      "One credit per attempt",
      "Detailed questions go to support@",
    ],
    sections: [
      {
        heading: "What /start publishes",
        paragraphs: ["Under Before you start, the /start page lists:"],
        bullets: [
          "A quiet space",
          "Stable internet; answers save automatically",
          "One attempt per device",
          "Tab switching and idle time are tracked",
          "If the reply changes your plans, for example you need another device, sort that out before buying a test or starting the timed questions.",
        ],
      },
      {
        heading: "Related terms",
        paragraphs: [
          "Under the Terms, one credit covers one attempt.",
        ],
      },
      {
        heading: "Questions about the rule",
        paragraphs: [
          "The site does not explain how the rule applies in specific situations, such as shared devices or retakes, and we will not guess. Email support@myiqchecker.com before testing if you are unsure.",
          "Keep your reply from support, so that if anything is questioned later you can show you checked first.",
        ],
      },
      {
        "heading": "Preparing your device",
        "paragraphs": [
          "Because the guidance is published alongside other preparation steps, it makes sense to get the device ready before you begin: charge it or plug it in, close other tabs and apps, and check your connection. Answers save automatically, and tab switching and idle time are tracked, so a well-prepared device avoids avoidable problems."
        ],
        "bullets": [
          "Charge the device or keep it plugged in",
          "Close other tabs and notifications",
          "Test your internet connection first"
        ]
      },
      {
        "heading": "What to include if you contact support",
        "paragraphs": [
          "Say which device and browser you plan to use, whether anyone else has tested on it, and whether you are an individual or an organization candidate. Include the email on your account or invitation. Support works Monday to Friday, 9:00 to 18:00 IST."
        ]
      },
      {
        "heading": "Organization candidates",
        "paragraphs": [
          "If an organization invited you by magic-link email, check its instructions too, and contact it if you have to change device. Its reserved credit returns to its pool if you do not test within 8 days."
        ]
      },
    ],
    faqs: [
      {
        "q": "Can two people in my household take the test?",
        "a": "The /start page lists one attempt per device but does not say how that applies to households. Each person should use their own account. If you share a single device, email support@myiqchecker.com before testing to confirm what to do."
      },
      {
        "q": "I want to retake on the same device. Is that allowed?",
        "a": "Retakes are a published feature, and the /start note does not explain how it interacts with them. Rather than guess, email support@myiqchecker.com with your account email and device before buying another test."
      },
      {
        "q": "Does this apply to the free trial?",
        "a": "The note appears in the Before you start guidance on /start, which is where the free trial begins. The site does not explain the rule further. Contact support@myiqchecker.com with specific questions."
      },
      {
        "q": "What counts as a device?",
        "a": "The site does not define it, for example whether a different browser on the same computer counts as another device. Do not try to work around the guidance; ask support@myiqchecker.com if your setup is unusual."
      },
      {
        "q": "Can a school or company test many people on shared computers?",
        "a": "Organizations invite candidates by magic-link email. If candidates will use shared computers, such as a lab or an office, the Owner should check the device guidance with support@myiqchecker.com before sending invites, so reserved credits are not wasted."
      },
    ],
    related: ["/help/can-i-retake", "/help/contacting-support", "/legal/acceptable-use-and-honest-testing"],
    cta: "individual",
    sourceNote: "Live /start (Before you start) and /terms",
  },
  {
    slug: "contacting-support",
    title: "Contacting support and our hours",
    metaTitle: "Contact Support: Emails and Business Hours",
    metaDescription:
      "Support is by email, Monday to Friday, 9:00 to 18:00 IST. Find the right address for general help, billing, privacy, security, legal and sales questions.",
    eyebrow: "Help centre · Contact",
    intro:
      "Support is handled by email during business hours, Monday to Friday, 9:00 to 18:00 India Standard Time. There is no published phone number or postal address.",
    layout: "faq",
    keyPoints: [
      "Mon to Fri, 9:00 to 18:00 IST",
      "Email only; no phone published",
      "Pick the address that matches your topic",
      "contact@ replies within one business day",
    ],
    sections: [
      {
        heading: "Which address to use",
        paragraphs: ["All addresses are at myiqchecker.com."],
        bullets: [
          "support@ for help with tests and accounts",
          "billing@ for payments and refunds (processed within 7 business days)",
          "privacy@ for data questions (reply within 30 days)",
          "security@ for vulnerabilities",
          "legal@ for legal matters",
          "sales@ for organization and 500+ candidate enquiries",
          "contact@ for general questions (reply within one business day)",
        ],
      },
      {
        heading: "Getting a faster answer",
        paragraphs: [
          "Write from the email on your account and include what you were doing, the time, your device and browser, and any error you saw. For payments, include the purchase date and amount, but never send full card numbers.",
        ],
      },
      {
        heading: "Response times",
        paragraphs: [
          "The site states response times for contact@ and privacy@, and a processing time for billing@ refunds. It does not state one for support@. Messages sent outside business hours are handled on the next business day.",
          "Keep one email thread per issue and reply within it rather than starting a new message. That keeps the history together, which saves time for you and for the team. If your question spans topics, for example a failed test that also needs a refund, send it to support@ and mention the billing part; the live site does not describe how teams route messages between addresses, so naming both topics clearly is the safest approach.",
        ],
      },
      {
        "heading": "A good support email",
        "paragraphs": [
          "Most questions are resolved faster when the first email has everything needed."
        ],
        "bullets": [
          "A short subject line naming the problem",
          "Your account email, or organization name and Owner email",
          "What you expected and what happened",
          "Date, time and time zone, device and browser",
          "Screenshots where helpful; never passwords or full card numbers"
        ]
      },
      {
        "heading": "Before you write",
        "paragraphs": [
          "Many answers are already on the site. Check the FAQ at /faq, how the test works at /how-it-works, scoring on /science and the policies at /privacy, /terms and /refund. Organizations interested in more than 500 candidates, SSO or white-label should write to sales@ rather than support@."
        ]
      },
    ],
    faqs: [
      {
        "q": "Is there live chat or phone support?",
        "a": "No phone number or postal address is published, and the site does not mention live chat. Support is by email during business hours, Monday to Friday, 9:00 to 18:00 IST."
      },
      {
        "q": "How quickly will support@ reply?",
        "a": "The site does not give a response time for support@. It does say contact@ replies within one business day and privacy@ within 30 days, and billing@ processes refunds within 7 business days. Messages sent at weekends are handled on the next business day."
      },
      {
        "q": "Which address for a refund?",
        "a": "Use billing@myiqchecker.com. Include your account email, purchase date, amount, currency and how many credits are unused. Refunds follow the Refund Policy at /refund."
      },
      {
        "q": "Which address for a data request?",
        "a": "Use privacy@myiqchecker.com, from the email on your account. Say exactly what you are asking for. The site says privacy@ replies within 30 days."
      },
      {
        "q": "I found a bug that exposes data. Who do I tell?",
        "a": "Email security@myiqchecker.com privately, with steps to reproduce. Do not post it publicly or access other people's data while investigating."
      },
    ],
    related: ["/contact", "/help/billing-questions", "/help/reporting-a-security-issue"],
    cta: "learn",
    sourceNote: "Live /contact",
  },
  {
    slug: "billing-questions",
    title: "Billing questions",
    metaTitle: "Billing Help: Payments, Charges and Receipts",
    metaDescription:
      "Questions about a charge, currency or refund go to billing@myiqchecker.com. See what pricing is published, how credits work and what details to include.",
    eyebrow: "Help centre · Billing",
    intro:
      "For anything about payments, charges or refunds, email billing@myiqchecker.com. The site says refunds are processed within 7 business days.",
    layout: "faq",
    keyPoints: [
      "Email billing@myiqchecker.com",
      "Pay per test, no subscription",
      "Local currency at checkout",
      "Refunds processed within 7 business days",
    ],
    sections: [
      {
        heading: "What you pay for",
        paragraphs: [
          "Individuals pay per test with no subscription. The /for-individuals page shows $3.99 for one test and $9.99 for a 3-pack, one of which can go to a friend. Local-currency prices are shown at checkout, and the live pricing page is authoritative; at the time of review it showed no packs available, which is a known inconsistency.",
          "Organization prices are not published. Contact sales@myiqchecker.com.",
        ],
      },
      {
        heading: "Common billing questions",
        paragraphs: [
          "Unfamiliar charge, wrong currency, a refund request or a credit that did not appear after payment: all go to billing@. Include your account email, purchase date, amount and currency.",
          "The live site does not describe invoices or tax receipts. If you need one, ask billing@myiqchecker.com.",
        ],
      },
      {
        heading: "Before disputing a charge",
        paragraphs: [
          "Contact billing@ first. Many issues, including failed tests, are resolved by automatic credit restoration or a refund under the Refund Policy. See the chargebacks summary for more.",
          "Keep your payment confirmation emails together with any replies from billing@. If you later need a refund under the Refund Policy, or need to explain a charge to your bank, having the purchase date, amount and currency in one place makes the process much quicker for everyone involved.",
        ],
      },
      {
        "heading": "Credits, transfers and referrals",
        "paragraphs": [
          "Some billing questions are really about credits. One credit covers one attempt. A 3-pack includes one transferable test you can send to a friend, and refer and earn grants bonus credits when friends take their first paid test. If a credit you expected is missing, say where it should have come from: a purchase, a transfer or a referral.",
          "If a test failed because of a platform issue, the credit is restored automatically, so check your balance before asking for a refund."
        ]
      },
      {
        "heading": "Organizations",
        "paragraphs": [
          "Only Owners have billing access in an organization account. Staff should route billing questions through their Owner. Unused pool credits can be refunded pro-rata within 90 days under the Refund Policy, and billing@ can confirm the amount."
        ]
      },
    ],
    faqs: [
      {
        "q": "Is there a subscription I need to cancel?",
        "a": "No. The product is pay per test with no subscription, so there is nothing recurring to cancel. If you see repeated charges you do not recognise, email billing@myiqchecker.com with the dates and amounts."
      },
      {
        "q": "The pricing page says no packs are available. Can I still buy?",
        "a": "At the time of review, /pricing showed no packs available while /for-individuals showed a $3.99 single test and a $9.99 3-pack. This is a known inconsistency. The live pricing page is authoritative; if you cannot buy, email billing@myiqchecker.com."
      },
      {
        "q": "I paid but my credit did not appear.",
        "a": "Email billing@myiqchecker.com with your account email, payment date, amount and currency, and any confirmation you received. Do not pay a second time until billing has checked the first payment."
      },
      {
        "q": "Can my employer pay for my test?",
        "a": "Employers can use an organization account, buy pooled credits and invite you by magic link, in which case your score and report go to the organization. The site does not describe third-party payment for individual accounts; ask billing@myiqchecker.com."
      },
    ],
    related: ["/help/refunds", "/help/currencies", "/legal/chargebacks-and-disputes", "/pricing"],
    cta: "individual",
    sourceNote: "Live /contact, /pricing, /for-individuals and /refund",
  },
  {
    slug: "reporting-a-security-issue",
    title: "Reporting a security issue",
    metaTitle: "How to Report a Security Vulnerability",
    metaDescription:
      "Found a vulnerability? Email security@myiqchecker.com with clear details. Learn what to include, what to avoid and what the site states about security.",
    eyebrow: "Help centre · Security",
    intro:
      "If you believe you have found a security vulnerability, email security@myiqchecker.com. Please report it privately rather than posting it publicly.",
    layout: "steps",
    keyPoints: [
      "Email security@myiqchecker.com",
      "Report privately",
      "Do not access other people's data",
      "Account problems go to support@",
    ],
    steps: [
      { title: "Write it down", text: "Note what you found, where, and how to reproduce it." },
      { title: "Send it privately", text: "Email security@myiqchecker.com with the details." },
      { title: "Avoid harm", text: "Do not access, change or keep other people's data while testing." },
      { title: "Wait for a reply", text: "Give the team time to investigate before sharing anything publicly." },
    ],
    sections: [
      {
        heading: "What the site states about security",
        paragraphs: [
          "Data is encrypted with AES-256 at rest and TLS 1.3 in transit, and is stored in the EU (Frankfurt) or India (Mumbai). The site does not publish a bug bounty, a disclosure timeline or a response time for security@. We will not guess at those.",
        ],
      },
      {
        heading: "Not a vulnerability?",
        paragraphs: [
          "If you think your own account was accessed without permission, email support@myiqchecker.com. For questions about personal data, email privacy@myiqchecker.com.",
        ],
      },
      {
        heading: "Phishing and impersonation",
        paragraphs: [
          "If you receive a suspicious email claiming to be from the service, do not click its links. Forward it to security@myiqchecker.com.",
          "Write your report in plain language and keep it focused on one issue per email, so each problem can be tracked separately. If you find several issues, list them in separate messages and mention in each that others were sent. Attach screenshots or short recordings of your own account only, never of anyone else's data. Do not include passwords, tokens or personal information belonging to other users in the email itself.",
        ],
      },
      {
        "heading": "What a useful report contains",
        "paragraphs": [
          "Clear, reproducible detail helps the team act quickly."
        ],
        "bullets": [
          "The affected page or feature",
          "Step-by-step reproduction instructions",
          "What an attacker could do and what data could be exposed",
          "Your contact details for follow-up"
        ]
      },
      {
        "heading": "Protecting your own account",
        "paragraphs": [
          "Use a unique password, sign out on shared devices and never send your password by email, including to support or security. If you notice activity you do not recognise, such as attempts you did not take or credits you did not transfer, email support@myiqchecker.com straight away with the details."
        ]
      },
    ],
    faqs: [
      {
        "q": "Is there a bug bounty?",
        "a": "The live site does not publish a bug bounty or reward programme. Report issues to security@myiqchecker.com without expecting payment unless the team tells you otherwise."
      },
      {
        "q": "Can I test the site for vulnerabilities?",
        "a": "The site does not publish rules for security testing. Do not access other people's data, disrupt the service or attempt to read test questions you are not entitled to. If you are unsure whether something is acceptable, ask security@myiqchecker.com first."
      },
      {
        "q": "Can I tell other people about the issue?",
        "a": "Please give the team time to investigate before sharing details publicly. The site does not publish a disclosure timeline, so agree timing with security@myiqchecker.com."
      },
      {
        "q": "How is data protected today?",
        "a": "The site states AES-256 encryption at rest, TLS 1.3 in transit and storage in the EU (Frankfurt) or India (Mumbai). It does not publish security certifications or audit results."
      },
      {
        "q": "I received a suspicious email about my account.",
        "a": "Do not click links or enter your password. Forward the email to security@myiqchecker.com and, if you think your account may be affected, email support@myiqchecker.com from your account address."
      },
    ],
    related: ["/legal/data-location-and-security", "/help/contacting-support", "/privacy-policy"],
    cta: "learn",
    sourceNote: "Live /contact and /privacy",
  },
];
