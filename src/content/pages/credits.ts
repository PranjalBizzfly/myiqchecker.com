import type { ContentPage, ContentSection } from "../types";

const PRICE_NOTE =
  "Listed prices are $3.99 for a single test and $9.99 for a 3-pack. Your local-currency price is shown at checkout, and the live pricing page is authoritative.";

const base: ContentPage[] = [
  {
    slug: "how-credits-work",
    title: "How credits work",
    metaTitle: "How Test Credits Work: One Credit, One Attempt",
    metaDescription:
      "The basics of test credits: one credit covers one attempt, how individuals and organizations get them, and what happens when credits go unused.",
    eyebrow: "Credits basics",
    intro:
      "Credits are the unit behind every test. The rule is simple: one test attempt uses one credit. Everything else, from buying to transferring to refunds, builds on that.",
    layout: "feature",
    keyPoints: [
      "One credit covers one test attempt",
      "Pay per test, no subscription",
      "Organizations hold credits in pools that never expire",
      "Failed tests caused by platform issues restore the credit automatically",
    ],
    sections: [
      {
        heading: "Why credits instead of a subscription",
        paragraphs: [
          "Most people test occasionally, not every month. Credits let you pay only for the attempts you actually want. There are no recurring charges and nothing to cancel.",
        ],
      },
      {
        heading: "Credits for individuals",
        paragraphs: [
          "Individuals buy a single test or a 3-pack. " + PRICE_NOTE,
          "Individuals can also send a credit to a friend and earn bonus credits through refer & earn when a referred friend takes their first paid test.",
        ],
      },
      {
        heading: "Credits for organizations",
        paragraphs: [
          "Organizations buy credits in bulk into a pool. Pool credits never expire and can be split across roles, teams or campaigns. When a candidate is invited, a credit is reserved; if the candidate does not take the test within 8 days, it returns to the pool.",
        ],
      },
      {
        heading: "When credits come back",
        paragraphs: [
          "If a test fails or a platform issue interrupts it, the credit is restored automatically. Unused credits can also be refunded under the refund policy, which differs for individuals and organizations.",
        ],
      },
    ],
    related: ["/credits/single-test-vs-3-pack", "/credits/organization-credit-pools", "/pricing", "/refund-policy"],
    cta: "learn",
    sourceNote: "myiqchecker.com /for-individuals, /for-organizations, /terms, /refund",
  },
  {
    slug: "single-test-vs-3-pack",
    title: "Single test or 3-pack?",
    metaTitle: "Single IQ Test vs 3-Pack: Which Should You Buy?",
    metaDescription:
      "Compare a single $3.99 test with the $9.99 3-pack, which includes one test you can give to a friend. Local prices are shown at checkout before you pay.",
    eyebrow: "Choosing a bundle",
    intro:
      "Individuals have two options: one test or a pack of three. The right choice depends on whether you expect to retake or share.",
    layout: "article",
    sections: [
      {
        heading: "The two options",
        paragraphs: [PRICE_NOTE],
        bullets: [
          "Single test: one attempt and its 10-page report",
          "3-pack: three tests, one of which can go to a friend",
        ],
      },
      {
        heading: "When a single test fits",
        paragraphs: [
          "If you are mainly curious and want one well-prepared attempt, a single test is the simplest choice. You can always buy another later; there is no subscription and no commitment.",
        ],
      },
      {
        heading: "When the 3-pack fits",
        paragraphs: [
          "The 3-pack suits people who expect to retake, perhaps to compare attempts side by side after some time has passed, or who want to invite a friend to test too. Every retake draws fresh randomized questions, so each extra attempt is a genuine new data point.",
        ],
      },
      {
        heading: "What happens to unused credits",
        paragraphs: [
          "Unused individual credits can be refunded within 30 days, minus a non-recoverable payment processor fee of about 3%. Consumed credits are not refundable. If you are unsure you will use three tests, buying one at a time avoids that question altogether.",
        ],
      },
    ],
    related: ["/credits/buying-credits", "/credits/transferring-credits-to-a-friend", "/pricing", "/individuals/what-you-get-for-3-99"],
    cta: "individual",
    sourceNote: "myiqchecker.com /for-individuals, /refund",
  },
  {
    slug: "buying-credits",
    title: "Buying credits",
    metaTitle: "How to Buy IQ Test Credits Step by Step",
    metaDescription:
      "A simple walkthrough of buying test credits: pick a single test or 3-pack, check the local-currency price at checkout, pay and start your attempt.",
    eyebrow: "Checkout",
    intro:
      "Buying credits is a short process. Here is what happens from choosing an option to starting your test.",
    layout: "steps",
    steps: [
      { title: "Create or sign in to your account", text: "Credits are tied to your account so they stay available until you use them." },
      { title: "Choose a single test or 3-pack", text: "Pick the option that matches how many attempts you expect to take." },
      { title: "Check the price in your currency", text: "Your country is detected automatically and the local-currency price is shown at checkout." },
      { title: "Complete payment", text: "Pay through the checkout. Payment records are kept for 7 years, as stated in the privacy policy." },
      { title: "Use your credit", text: "Start an attempt or unlock your report. One credit covers one attempt." },
    ],
    sections: [
      {
        heading: "Prices",
        paragraphs: [PRICE_NOTE],
      },
      {
        heading: "No subscription",
        paragraphs: [
          "Purchases are one-off. Nothing renews automatically, and you only pay again if you choose to buy more credits.",
        ],
      },
      {
        heading: "Organizations",
        paragraphs: [
          "Organizations buy credits in bulk into a pool rather than through the individual checkout. Organization pricing is not published; teams planning more than 500 candidates can talk to sales about custom pricing.",
        ],
      },
      {
        heading: "Billing questions",
        paragraphs: [
          "For payment or refund questions, contact billing@myiqchecker.com. Refunds are processed within 7 business days once approved.",
        ],
      },
    ],
    related: ["/credits/currencies", "/credits/single-test-vs-3-pack", "/pricing", "/contact"],
    cta: "individual",
    sourceNote: "myiqchecker.com /for-individuals, /for-organizations, /privacy, /contact",
  },
  {
    slug: "currencies",
    title: "Paying in your own currency",
    metaTitle: "IQ Test Prices in INR, USD, GBP, EUR, AED and SGD",
    metaDescription:
      "Your country is detected automatically so prices appear in a familiar currency such as INR, USD, GBP, EUR, AED or SGD. The checkout price is final.",
    eyebrow: "Currencies",
    intro:
      "MyIQChecker supports several currencies and detects your country automatically, so you see prices in a currency you recognise.",
    layout: "faq",
    sections: [
      {
        heading: "Supported currencies",
        paragraphs: [
          "Supported currencies include the following, among others:",
        ],
        bullets: ["INR", "USD", "GBP", "EUR", "AED", "SGD"],
      },
      {
        heading: "How detection works",
        paragraphs: [
          "During signup your country is detected automatically and used to choose the currency. This saves you from converting prices in your head and makes the checkout total clear before you pay.",
        ],
      },
      {
        heading: "Reference prices",
        paragraphs: [
          "Prices are listed in US dollars as $3.99 for a single test and $9.99 for a 3-pack. The local-currency price shown at checkout is what you pay, and the live pricing page is the authoritative source.",
        ],
      },
    ],
    faqs: [
      { q: "Why does my price differ from the dollar figure?", a: "Local-currency prices are set for checkout and may not be a direct conversion. Always rely on the price shown at checkout." },
      { q: "Is my currency missing?", a: "The site lists INR, USD, GBP, EUR, AED, SGD and more. If you have a question about your country, contact billing@myiqchecker.com." },
      { q: "Do refunds come back in the same currency?", a: "Refunds follow the refund policy. For specifics about your payment, contact billing@myiqchecker.com." },
      { q: "Is there a recurring charge?", a: "No. Credits are bought one-off with no subscription." },
    ],
    related: ["/credits/buying-credits", "/pricing", "/refund-policy"],
    cta: "individual",
    sourceNote: "myiqchecker.com /for-individuals, /pricing (currently empty), /contact",
  },
  {
    slug: "transferring-credits-to-a-friend",
    title: "Transferring a credit to a friend",
    metaTitle: "Send an IQ Test Credit to a Friend",
    metaDescription:
      "Individuals can send credits to a friend, and every 3-pack includes one transferable test. Here is how sharing a credit works and what to keep in mind.",
    eyebrow: "Transfers",
    intro:
      "Credits are not only for you. Individuals can send a credit to a friend, and the 3-pack is designed with this in mind: one of its three tests can go to someone else.",
    layout: "feature",
    keyPoints: [
      "Credits can be sent to a friend",
      "A 3-pack includes one transferable test",
      "Your friend takes the test on their own account",
    ],
    sections: [
      {
        heading: "How it works",
        paragraphs: [
          "From your account you can send a credit to a friend. They then use it on their own account, so their attempt and report are theirs, not yours. Your remaining credits stay available to you.",
        ],
      },
      {
        heading: "Why the 3-pack includes a transferable test",
        paragraphs: [
          "Testing is often more enjoyable when someone else is doing it too. Building one transferable test into the 3-pack makes it easy to bring a friend along. " + PRICE_NOTE,
        ],
      },
      {
        heading: "Before you send",
        paragraphs: [
          "Check that your friend is happy to take the test and meets the age rules: the minimum age is 13, and anyone under 18 needs parental consent.",
        ],
        bullets: [
          "Confirm your friend wants the credit",
          "Make sure they will test alone and without aids",
          "Remind them results are informational, not clinical",
        ],
      },
      {
        heading: "Transfers versus referrals",
        paragraphs: [
          "Sending a credit gives away one you already own. Refer & earn is separate: you invite a friend to buy their own test and earn bonus credits once they take their first paid test.",
        ],
      },
    ],
    related: ["/credits/refer-and-earn-credits", "/credits/single-test-vs-3-pack", "/individuals/testing-with-a-friend"],
    cta: "individual",
    sourceNote: "myiqchecker.com /for-individuals, /terms",
  },
  {
    slug: "refer-and-earn-credits",
    title: "Bonus credits from refer & earn",
    metaTitle: "Earning Bonus Credits Through Referrals",
    metaDescription:
      "How referral bonus credits are earned when a friend takes their first paid test, how they sit alongside purchased credits and how to use them well.",
    eyebrow: "Bonus credits",
    intro:
      "Refer & earn adds bonus credits to your account when someone you referred takes their first paid test. This page looks at those credits from the balance side.",
    layout: "article",
    sections: [
      {
        heading: "When bonus credits are earned",
        paragraphs: [
          "The trigger is your friend's first paid test. A signup alone or a free trial does not count. Current bonus details are shown in your account and on the live site, so check there rather than relying on secondhand descriptions.",
        ],
      },
      {
        heading: "How they behave",
        paragraphs: [
          "A bonus credit is used the same way as any other: one credit for one attempt. That makes bonus credits a natural fit for a retake, which draws fresh randomized questions and can be compared side by side with earlier attempts.",
        ],
      },
      {
        heading: "Bonus credits and refunds",
        paragraphs: [
          "The refund policy covers unused purchased credits within 30 days, minus a processor fee of about 3%. Bonus credits were not paid for, so if you have questions about how they are treated, contact billing@myiqchecker.com before assuming anything.",
        ],
      },
      {
        heading: "Referring fairly",
        paragraphs: [
          "Refer people who would genuinely be interested and describe the test accurately. Never share test questions, which would break the honest-use rules for both of you.",
        ],
      },
    ],
    related: ["/individuals/refer-and-earn", "/credits/transferring-credits-to-a-friend", "/credits/how-credits-work"],
    cta: "individual",
    sourceNote: "myiqchecker.com /for-individuals, /refund, /contact",
  },
  {
    slug: "organization-credit-pools",
    title: "Organization credit pools",
    metaTitle: "Organization Credit Pools for IQ Assessment",
    metaDescription:
      "Organizations buy test credits in bulk into a shared pool. Pool credits never expire, can be split across teams and return when invites go untaken.",
    eyebrow: "For organizations",
    intro:
      "Organizations manage testing through a credit pool: a shared balance bought in bulk and drawn on whenever a candidate is invited.",
    layout: "feature",
    keyPoints: [
      "Credits bought in bulk",
      "Credits never expire",
      "Split across roles, teams or campaigns",
      "Untaken invites return credits after 8 days",
    ],
    sections: [
      {
        heading: "Why a pool",
        paragraphs: [
          "Hiring, training and education programmes rarely run at a steady pace. A pool lets an organization buy credits once and use them as needs arise, without tracking dozens of individual purchases.",
        ],
      },
      {
        heading: "Who manages it",
        paragraphs: [
          "Owners handle billing, settings and members. Staff manage candidates, cohorts and reports but have no billing access. That separation keeps purchasing decisions with the people responsible for budgets.",
        ],
      },
      {
        heading: "How credits flow",
        paragraphs: [
          "When a candidate is invited, for example through CSV bulk invites or a magic-link email, a credit is reserved. If the candidate completes the test, the credit is consumed. If they do not test within 8 days, the reserved credit returns to the pool.",
        ],
      },
      {
        heading: "Pricing",
        paragraphs: [
          "Organization prices are not published here. Organizations with more than 500 candidates can contact sales for custom pricing, SSO and white-label options.",
        ],
      },
      {
        heading: "Responsible use",
        paragraphs: [
          "Results are informational, not a clinical assessment, and should not be the sole basis for decisions about people. Use them alongside other information and human judgment.",
        ],
      },
    ],
    related: ["/credits/allocating-credits-across-teams", "/credits/eight-day-reservation-return", "/for-organizations"],
    cta: "organization",
    sourceNote: "myiqchecker.com /for-organizations",
  },
  {
    slug: "allocating-credits-across-teams",
    title: "Allocating credits across teams and campaigns",
    metaTitle: "Split Assessment Credits Across Teams and Campaigns",
    metaDescription:
      "Organization pool credits can be split across roles, teams or campaigns. Practical ways to plan allocations, review them and avoid running short.",
    eyebrow: "For organizations",
    intro:
      "A single pool can serve many purposes. Splitting credits across roles, teams or campaigns helps each group see what it has and keeps spending predictable.",
    layout: "article",
    sections: [
      {
        heading: "Ways to divide a pool",
        paragraphs: [
          "Credits can be split across roles, teams or campaigns. Choose the dimension that matches how your organization plans its work.",
        ],
        bullets: [
          "By role, such as different open positions",
          "By team, such as separate departments",
          "By campaign, such as a seasonal intake or a training cohort",
        ],
      },
      {
        heading: "Planning an allocation",
        paragraphs: [
          "Start from expected invitations rather than expected completions. Since reserved credits return after 8 days when a candidate does not test, over-inviting slightly is less wasteful than it may seem, but it does temporarily tie up credits.",
        ],
      },
      {
        heading: "Reviewing and rebalancing",
        paragraphs: [
          "Because pool credits never expire, an allocation that goes unused is not lost. Review allocations periodically and move capacity toward the groups that need it. The audit log and activity feed help you see where credits went.",
        ],
      },
      {
        heading: "Keeping roles clear",
        paragraphs: [
          "Owners control billing and settings; Staff work with candidates, cohorts and reports. Agree internally who decides on allocations so that Staff are not left waiting on budget changes they cannot make themselves.",
        ],
      },
    ],
    related: ["/credits/organization-credit-pools", "/credits/monitoring-credit-usage", "/for-organizations"],
    cta: "organization",
    sourceNote: "myiqchecker.com /for-organizations",
  },
  {
    slug: "eight-day-reservation-return",
    title: "The 8-day reservation return",
    metaTitle: "8-Day Credit Reservation Return for Invites",
    metaDescription:
      "When an organization invites a candidate, a credit is reserved. If the test is not taken within 8 days, that credit returns to the pool automatically.",
    eyebrow: "For organizations",
    intro:
      "Inviting a candidate reserves a credit from the pool. If the candidate never takes the test, the credit is not lost: after 8 days it returns automatically.",
    layout: "steps",
    steps: [
      { title: "Invite a candidate", text: "Send an invite by CSV bulk upload or magic-link email. Candidates do not need an account." },
      { title: "A credit is reserved", text: "One credit is set aside from the pool for that candidate." },
      { title: "The candidate tests", text: "If they complete the test, the reserved credit is consumed." },
      { title: "Or the window passes", text: "If they do not take the test within 8 days, the reserved credit returns to the pool." },
    ],
    sections: [
      {
        heading: "Why reservations exist",
        paragraphs: [
          "Reserving a credit guarantees that a candidate who opens their invite can actually start the test. Without a reservation, a pool could run dry between sending invites and candidates arriving.",
        ],
      },
      {
        heading: "Why 8 days",
        paragraphs: [
          "The window gives candidates reasonable time to find a quiet slot, while making sure unused credits do not stay locked away indefinitely.",
        ],
      },
      {
        heading: "Practical tips",
        paragraphs: [
          "Tell candidates about the window in your own communication, so they are not surprised if their invite stops working. If a returned credit is still needed, you can invite the candidate again.",
        ],
        bullets: [
          "Mention the timeframe in your invitation message",
          "Send a friendly reminder midway through",
          "Check the activity feed for untaken invites",
        ],
      },
      {
        heading: "Refund policy reference",
        paragraphs: [
          "The refund policy confirms that reserved-but-untaken credits return after 8 days. Separately, unused pool credits can be refunded pro-rata within 90 days.",
        ],
      },
    ],
    related: ["/credits/organization-credit-pools", "/credits/organization-pro-rata-refunds", "/refund-policy"],
    cta: "organization",
    sourceNote: "myiqchecker.com /for-organizations, /refund",
  },
  {
    slug: "organization-to-organization-transfer",
    title: "Transferring credits between organizations",
    metaTitle: "Transfer Assessment Credits Between Organizations",
    metaDescription:
      "Organizations can transfer credits to each other by owner email. Transfers are token-based, carry no fee, can be refunded within 7 days and return if declined.",
    eyebrow: "For organizations",
    intro:
      "Sometimes credits belong better somewhere else, such as a partner organization or a sister entity. Organization-to-organization transfers make that possible.",
    layout: "steps",
    steps: [
      { title: "Identify the receiving owner", text: "Transfers are addressed by the receiving organization's owner email." },
      { title: "Send the transfer", text: "The transfer is created with a token. There is no fee." },
      { title: "The recipient accepts or declines", text: "If the recipient declines, the credits return to the sending organization." },
      { title: "Refund window", text: "A transfer is refundable within 7 days." },
    ],
    sections: [
      {
        heading: "When a transfer helps",
        paragraphs: [
          "Common situations include an agency passing credits to a client, a group moving capacity between subsidiaries, or a team that has more credits than it needs helping a partner that is running short.",
        ],
      },
      {
        heading: "Safeguards built in",
        paragraphs: [
          "Using a token and the owner's email keeps transfers deliberate. The 7-day refund window and automatic return on decline mean a mistaken transfer can be undone.",
        ],
      },
      {
        heading: "Who can transfer",
        paragraphs: [
          "Because transfers move value between accounts, they sit naturally with Owners, who handle billing and settings. Staff, who manage candidates and reports, do not have billing access.",
        ],
      },
      {
        heading: "Keeping a record",
        paragraphs: [
          "Transfers appear in the audit log and activity feed. Organizations on the Pro tier can also receive transfer events through webhooks.",
        ],
      },
    ],
    related: ["/credits/monitoring-credit-usage", "/credits/organization-credit-pools", "/for-organizations"],
    cta: "organization",
    sourceNote: "myiqchecker.com /for-organizations",
  },
  {
    slug: "credits-never-expire",
    title: "Organization credits never expire",
    metaTitle: "Assessment Credits That Never Expire",
    metaDescription:
      "Organization pool credits never expire, so you can buy for the year ahead without a use-it-or-lose-it deadline. What that means for planning and budgets.",
    eyebrow: "For organizations",
    intro:
      "Credits in an organization pool have no expiry date. That changes how you can plan, buy and budget for assessment.",
    layout: "article",
    sections: [
      {
        heading: "What no expiry means",
        paragraphs: [
          "A credit bought today is still usable whenever you need it later. There is no deadline that forces you to invite candidates just to avoid losing credits, and no pressure to buy small amounts repeatedly.",
        ],
      },
      {
        heading: "Planning around uneven demand",
        paragraphs: [
          "Hiring and training tend to come in waves. Non-expiring credits let you buy ahead of a busy period and carry any remainder forward to the next one.",
        ],
        bullets: [
          "Buy ahead of seasonal hiring",
          "Carry leftover credits into the next campaign",
          "Rebalance across teams without time pressure",
        ],
      },
      {
        heading: "Expiry versus refunds",
        paragraphs: [
          "Not expiring is different from being refundable forever. Under the refund policy, unused pool credits can be refunded pro-rata within 90 days. After that window, the credits remain usable but are no longer covered by the refund policy.",
        ],
      },
      {
        heading: "Individuals",
        paragraphs: [
          "Individual reports have lifetime access. For questions about individual credit balances, the terms and the refund policy apply, and billing@myiqchecker.com can help.",
        ],
      },
    ],
    related: ["/credits/organization-pro-rata-refunds", "/credits/organization-credit-pools", "/refund-policy"],
    cta: "organization",
    sourceNote: "myiqchecker.com /for-organizations, /refund",
  },
  {
    slug: "failed-test-credit-restore",
    title: "When a test fails, the credit comes back",
    metaTitle: "Failed Test? Your Credit Is Restored Automatically",
    metaDescription:
      "If a test fails or a platform issue interrupts it, the credit is restored automatically. What counts, what does not and what to do if you need help.",
    eyebrow: "Credit protection",
    intro:
      "Technical problems happen. If a test fails or a platform issue disrupts it, the credit used for that attempt is restored automatically.",
    layout: "faq",
    sections: [
      {
        heading: "What is covered",
        paragraphs: [
          "The refund policy states that a failed test or platform issue restores the credit automatically. You do not need to request it.",
        ],
      },
      {
        heading: "What is not the same thing",
        paragraphs: [
          "An attempt you completed under poor personal conditions, such as being tired or distracted, is not a failed test. That attempt consumes its credit as normal. If you want another reading, you can retake with fresh randomized questions.",
        ],
      },
      {
        heading: "Reducing the chance of problems",
        paragraphs: [
          "A stable internet connection and a quiet space go a long way. Answers save automatically as you go.",
        ],
        bullets: [
          "Avoid unreliable public networks",
          "Close bandwidth-heavy apps",
          "Stay in the test window, since tab switching is tracked",
        ],
      },
    ],
    faqs: [
      { q: "Do I need to contact support for the credit?", a: "No. The credit is restored automatically after a failed test or platform issue." },
      { q: "What if I think the credit was not restored?", a: "Contact support@myiqchecker.com with details of the attempt." },
      { q: "Does this apply to organization candidates?", a: "Yes, the policy applies to failed tests and platform issues generally, so the credit returns to its source." },
    ],
    related: ["/individuals/test-day-checklist", "/credits/individual-refunds", "/refund-policy"],
    cta: "learn",
    sourceNote: "myiqchecker.com /refund, /how-it-works, /contact",
  },
  {
    slug: "individual-refunds",
    title: "Refunds for individual credits",
    metaTitle: "Individual IQ Test Refunds: Unused Credits, 30 Days",
    metaDescription:
      "Unused individual credits can be refunded within 30 days, minus a processor fee of about 3%. Consumed credits are not refundable. How to ask for one.",
    eyebrow: "Refunds",
    intro:
      "If you bought credits you no longer need, the refund policy lets you get money back for unused credits within a set window. This is a plain-language summary; the refund policy is authoritative.",
    layout: "policy",
    sections: [
      {
        heading: "What can be refunded",
        paragraphs: [
          "Unused credits can be refunded within 30 days of purchase. Credits that have been consumed by a test attempt are not refundable.",
        ],
      },
      {
        heading: "The processor fee",
        paragraphs: [
          "Refunds are made minus a non-recoverable payment processor fee of about 3%. This fee is charged by the payment processor and cannot be returned.",
        ],
      },
      {
        heading: "How to request a refund",
        paragraphs: [
          "Email billing@myiqchecker.com with your account email and the purchase you want refunded. Approved refunds are processed within 7 business days. Support hours are Monday to Friday, 9:00 to 18:00 IST.",
        ],
      },
      {
        heading: "Failed tests",
        paragraphs: [
          "If a test failed because of a platform issue, you do not need a refund: the credit is restored automatically.",
        ],
      },
      {
        heading: "Example",
        paragraphs: [
          "If you bought a 3-pack, used one test and changed your mind about the rest within 30 days, the two unused credits fall under the policy. The consumed one does not.",
        ],
      },
    ],
    related: ["/refund-policy", "/credits/failed-test-credit-restore", "/credits/single-test-vs-3-pack"],
    cta: "learn",
    sourceNote: "myiqchecker.com /refund, /contact",
  },
  {
    slug: "organization-pro-rata-refunds",
    title: "Pro-rata refunds for organizations",
    metaTitle: "Organization Credit Refunds: Pro-Rata Within 90 Days",
    metaDescription:
      "Organizations can have unused pool credits refunded pro-rata within 90 days. How that relates to reservations, transfers and non-expiring credits.",
    eyebrow: "Refunds",
    intro:
      "Organizations sometimes over-buy. The refund policy allows unused pool credits to be refunded pro-rata within 90 days. This summary does not replace the refund policy itself.",
    layout: "policy",
    sections: [
      {
        heading: "The core rule",
        paragraphs: [
          "Unused credits in an organization pool can be refunded pro-rata within 90 days. Pro-rata means the refund reflects the proportion of credits that remain unused.",
        ],
      },
      {
        heading: "Reserved credits",
        paragraphs: [
          "Credits reserved for invited candidates are not available to refund while they are reserved. If a candidate does not test within 8 days, the reserved credit returns to the pool and becomes unused again.",
        ],
      },
      {
        heading: "Transferred credits",
        paragraphs: [
          "Organization-to-organization transfers have their own 7-day refund window, and credits return automatically if a transfer is declined.",
        ],
      },
      {
        heading: "After 90 days",
        paragraphs: [
          "Pool credits never expire, so credits outside the refund window remain usable for future testing even though they are no longer refundable under the policy.",
        ],
      },
      {
        heading: "Requesting a refund",
        paragraphs: [
          "The organization's Owner, who holds billing access, should contact billing@myiqchecker.com. Approved refunds are processed within 7 business days.",
        ],
      },
    ],
    related: ["/credits/credits-never-expire", "/credits/eight-day-reservation-return", "/refund-policy"],
    cta: "organization",
    sourceNote: "myiqchecker.com /refund, /for-organizations, /contact",
  },
  {
    slug: "monitoring-credit-usage",
    title: "Monitoring credit usage",
    metaTitle: "Track Credit Usage With the Audit Log and Feed",
    metaDescription:
      "Use the audit log and activity feed to see how organization credits are reserved, consumed, returned and transferred, and to keep spending accountable.",
    eyebrow: "For organizations",
    intro:
      "Knowing where credits went is part of running assessments responsibly. The audit log and activity feed give organizations that visibility.",
    layout: "feature",
    keyPoints: [
      "Audit log for an accountable record",
      "Activity feed for day-to-day awareness",
      "Pro-tier webhooks for completion, refund and transfer events",
    ],
    sections: [
      {
        heading: "What to watch",
        paragraphs: [
          "Credits move in a few predictable ways: they are bought into the pool, reserved for invites, consumed by completed tests, returned after 8 days if untaken, transferred to other organizations, or refunded.",
        ],
      },
      {
        heading: "Audit log versus activity feed",
        paragraphs: [
          "The activity feed is useful for keeping up with what is happening now, such as who has completed a test. The audit log is the place to answer questions later, such as who made a change and when.",
        ],
      },
      {
        heading: "A simple review routine",
        paragraphs: [
          "A short regular review keeps surprises away.",
        ],
        bullets: [
          "Check for invites nearing the 8-day window",
          "Compare usage against each team or campaign allocation",
          "Confirm any transfers were intended",
          "Note unused credits still within the 90-day refund window",
        ],
      },
      {
        heading: "Connecting other systems",
        paragraphs: [
          "Organizations on the Pro tier can use the REST API and webhooks, with events for test completion, refunds and transfers, to push results into their own tools. Technical access is arranged on request.",
        ],
      },
    ],
    related: ["/credits/allocating-credits-across-teams", "/credits/organization-to-organization-transfer", "/for-organizations", "/contact"],
    cta: "organization",
    sourceNote: "myiqchecker.com /for-organizations, /refund",
  },
];

type Extra = {
  title?: string;
  metaTitle?: string;
  sections: ContentSection[];
  faqs: { q: string; a: string }[];
  paras?: Record<number, string[]>;
};

function makeWithExtras(extras: Record<string, Extra>) {
  return (base: ContentPage[]): ContentPage[] =>
    base.map((p) => {
      const x = extras[p.slug];
      if (!x) return p;
      return {
        ...p,
        title: x.title ?? p.title,
        metaTitle: x.metaTitle ?? p.metaTitle,
        sections: [
          ...p.sections.map((s, i) =>
            x.paras?.[i] ? { ...s, paragraphs: [...s.paragraphs, ...x.paras[i]] } : s
          ),
          ...x.sections,
        ].slice(0, 6),
        faqs: [...(p.faqs ?? []), ...x.faqs].slice(0, 5),
      };
    });
}

const extras: Record<string, Extra> = {
  "how-credits-work": {
    sections: [
      {
        heading: "A credit's life cycle",
        paragraphs: [
          "It helps to picture a credit moving through a few states. It is purchased (or earned as a referral bonus), then held in a balance. For an individual, it is consumed when an attempt is used. For an organization, it is first reserved when a candidate is invited and only consumed when that candidate completes the test.",
          "From any of these states there are defined exits. An unused credit can be refunded within the policy windows, transferred to a friend or another organization, or simply kept. A credit tied to a failed attempt goes back to where it came from automatically.",
        ],
      },
    ],
    faqs: [
      { q: "Does one credit cover both the test and the report?", a: "Yes. One credit covers one attempt, and a paid attempt includes the 10-page PDF report." },
      { q: "Is the free trial charged as a credit?", a: "No. The 20-question trial is free and needs no card." },
      { q: "Where are refund rules explained in full?", a: "The refund policy page is authoritative for both individuals and organizations." },
    ],
  },
  "single-test-vs-3-pack": {
    sections: [
      {
        heading: "A quick way to decide",
        paragraphs: [
          "Ask yourself two questions. First, are you likely to want more than one attempt, for example to see how consistent your results are on different days? Second, is there someone you would enjoy testing alongside? If both answers are no, a single test is enough. If either is yes, the 3-pack is worth a look.",
          "Remember that the 3-pack's value depends on actually using the tests. Each attempt is most useful when taken under good conditions, so plan retakes for days when you are rested rather than using credits back to back.",
        ],
      },
    ],
    faqs: [
      { q: "Do both options include the full report?", a: "Yes. Every paid attempt includes the 10-page PDF report with lifetime access." },
      { q: "Can I upgrade a single test to a 3-pack later?", a: "Purchases are one-off. You can buy more credits whenever you like; check the live pricing page for current options." },
    ],
  },
  "buying-credits": {
    sections: [
      {
        heading: "Before you pay",
        paragraphs: [
          "If you have not tried the format yet, consider starting with the free 20-question trial. It shows you the question style and the timer, so you can be confident a paid test is worthwhile. When you do buy, double-check the option and the local price on the checkout screen before confirming.",
        ],
        bullets: [
          "Confirm you are signed in to the right account",
          "Check whether a single test or 3-pack suits you",
          "Review the local-currency total at checkout",
        ],
      },
    ],
    faqs: [
      { q: "Will I be charged again automatically?", a: "No. There is no subscription; each purchase is one-off." },
      { q: "Can I get a refund if I change my mind?", a: "Unused individual credits can be refunded within 30 days, minus a processor fee of about 3%. Consumed credits are not refundable." },
      { q: "How long do refunds take?", a: "Approved refunds are processed within 7 business days." },
    ],
  },
  currencies: {
    sections: [
      {
        heading: "Why local-currency pricing helps",
        paragraphs: [
          "Seeing a price in your own currency removes guesswork. You know what you will pay before you confirm, rather than discovering a converted amount on a bank statement later. It also makes it easier to compare the single test with the 3-pack.",
          "Local prices are set for checkout rather than calculated live from exchange rates, so they will not always match a currency converter exactly. The amount on the checkout screen is the one that counts.",
        ],
      },
      {
        heading: "Organizations and currency",
        paragraphs: [
          "Organizations buy credits in bulk into a pool. Organization prices are not published on these pages, and those with more than 500 candidates can talk to sales about custom pricing. Billing questions can go to billing@myiqchecker.com during support hours, Monday to Friday, 9:00 to 18:00 IST.",
        ],
      },
    ],
    faqs: [
      { q: "What if my country is detected incorrectly?", a: "Contact support@myiqchecker.com or billing@myiqchecker.com with details so they can help." },
    ],
  },
  "transferring-credits-to-a-friend": {
    sections: [
      {
        heading: "How a transfer affects your balance",
        paragraphs: [
          "A transferred credit leaves your balance and becomes available to your friend. From that point it behaves like any other credit on their account: one credit for one attempt, with their own 10-page report. Your own remaining credits are unaffected.",
          "Because the credit is no longer yours, it is worth confirming your friend actually wants it before sending. A credit sent to someone who never uses it does not help either of you.",
        ],
      },
    ],
    faqs: [
      { q: "Which credits can I send?", a: "Credits can be sent to a friend, and the 3-pack specifically includes one test intended for sharing. Check your account for the transfer options available to you." },
      { q: "Will my friend see my results?", a: "No. Your attempts and reports stay on your account." },
    ],
  },
  "refer-and-earn-credits": {
    sections: [
      {
        heading: "Keeping track of bonus credits",
        paragraphs: [
          "Your account balance is the place to check whether a referral has produced a bonus. Since the trigger is a friend's first paid test, there may be a gap between your friend signing up and the bonus appearing. If a friend tells you they have completed a paid test and you see nothing, contact support@myiqchecker.com rather than guessing.",
          "Treat bonus credits as a pleasant extra rather than something to plan around. The details of the programme are set on the live site and in your account.",
        ],
      },
    ],
    faqs: [
      { q: "Is there a limit on referrals?", a: "Check the current refer & earn details in your account and on the live site." },
      { q: "Can I send a bonus credit to a friend?", a: "Ask support@myiqchecker.com about transfer options for bonus credits." },
    ],
  },
  "organization-credit-pools": {
    title: "How pool credits are counted and consumed",
    metaTitle: "How Organization Pool Credits Are Counted and Used",
    paras: {
      0: [
        "From an accounting point of view, the pool is easiest to understand as a running balance with a few distinct states: credits available to use, credits reserved for outstanding invites, and credits already consumed by completed tests. Purchases add to the available balance; everything else moves credits between these states.",
      ],
      2: [
        "This means the available balance can go down when you send invites even though no test has been taken yet. When reading your balance, always check how many credits are reserved, so that a burst of invitations is not mistaken for spending.",
        "A failed test or platform issue restores the credit automatically, so a technical problem does not cost the organization a credit.",
      ],
      3: [
        "For budgeting, it can help to estimate how many candidates you expect to invite and how many will actually complete, and to buy with some margin, since unused credits never expire.",
      ],
    },
    sections: [],
    faqs: [
      { q: "When exactly is a credit consumed?", a: "When an invited candidate completes the test. Until then, the credit is reserved." },
      { q: "Do reserved credits count as spent?", a: "No. They return to the pool if the candidate does not test within 8 days." },
    ],
  },
  "allocating-credits-across-teams": {
    sections: [
      {
        heading: "A simple allocation example",
        paragraphs: [
          "Imagine an organization running two hiring campaigns and one internal training cohort in the same quarter. It might split its pool into three allocations sized to the expected number of invitations for each. As the quarter progresses, the training cohort finishes with credits left over while one hiring campaign grows. Because credits never expire and can be split as needed, the spare capacity can be moved to the busier campaign.",
          "The key habit is to look at reservations as well as consumption. A campaign that has sent many invites may look nearly empty while most of its credits are simply waiting on candidates.",
        ],
      },
    ],
    faqs: [
      { q: "Who decides allocations?", a: "Owners manage billing and settings. Agree internally how allocation decisions are made and recorded." },
      { q: "Do allocations change the price?", a: "No. Splitting a pool is about organizing credits you already have." },
    ],
  },
  "eight-day-reservation-return": {
    sections: [
      {
        heading: "What the return looks like in your balance",
        paragraphs: [
          "While a credit is reserved, it is not available for new invites. When the 8 days pass without a completed test, the credit moves back to available and can be used for another candidate. The activity feed and audit log help you see these movements, which is useful when reconciling a campaign at its end.",
        ],
      },
    ],
    faqs: [
      { q: "Can a candidate still test after 8 days?", a: "After the window the reserved credit returns to the pool. If you still want that candidate to test, send a new invite." },
      { q: "Do candidates need an account to use an invite?", a: "No. Invites work by magic-link email, and candidates do not need an account." },
      { q: "Does a returned credit expire?", a: "No. Pool credits never expire." },
    ],
  },
  "organization-to-organization-transfer": {
    title: "Credit accounting for organization transfers",
    metaTitle: "Credit Accounting for Transfers Between Organizations",
    sections: [
      {
        heading: "How a transfer shows up on each side",
        paragraphs: [
          "For the sending organization, transferred credits leave the available balance when the transfer is sent. If the receiving owner declines, those credits come back. If the sender requests a refund of the transfer within 7 days, they are also returned. Once accepted and outside that window, they belong to the recipient.",
          "For the receiving organization, accepted credits join the pool and behave like any other pool credits: they can be allocated, reserved for invites, consumed by completed tests, and they never expire. Keeping a short internal note of why each transfer was made makes later reconciliation much easier.",
        ],
      },
    ],
    faqs: [
      { q: "Is there a fee on transfers?", a: "No. Organization-to-organization transfers have no fee." },
      { q: "Can reserved credits be transferred?", a: "Reserved credits are tied to outstanding invites. Transfer from your available balance, or wait for untaken reservations to return after 8 days." },
    ],
  },
  "credits-never-expire": {
    sections: [
      {
        heading: "Good housekeeping with long-lived credits",
        paragraphs: [
          "When credits last indefinitely, it is easy to lose track of them. Record when purchases were made, so you know which credits are still inside the 90-day refund window. Review allocations so that a team's leftover credits are visible to others who might need them.",
          "Organizations with surplus capacity can also transfer credits to another organization by owner email, with no fee.",
        ],
        bullets: [
          "Log purchase dates for refund-window tracking",
          "Review balances at the end of each campaign",
          "Use the audit log to reconcile usage",
        ],
      },
    ],
    faqs: [
      { q: "Do returned reservations reset anything?", a: "A credit that returns after an untaken 8-day reservation goes back to the pool and remains non-expiring." },
      { q: "Do individual unlocked reports expire?", a: "No. Individual reports have lifetime access." },
    ],
  },
  "failed-test-credit-restore": {
    sections: [
      {
        heading: "Why automatic restoration matters",
        paragraphs: [
          "Asking people to file a claim every time a technical problem occurs would add friction at an already frustrating moment. Automatic restoration means the credit is back without paperwork, so you can focus on retaking under better conditions.",
          "For organizations, it also keeps pool accounting clean: a platform issue during a candidate's test does not quietly drain the pool.",
        ],
      },
      {
        heading: "Retaking after a failure",
        paragraphs: [
          "Once the credit is restored, you can start a new attempt when ready. Each attempt draws fresh randomized questions, so the retake is not a repeat of the interrupted one. Before starting, check your connection and close anything that could interfere.",
        ],
      },
    ],
    faqs: [
      { q: "Is a slow connection on my side a platform issue?", a: "If you are unsure whether an interruption qualifies, contact support@myiqchecker.com with the details." },
    ],
  },
  "individual-refunds": {
    paras: {
      0: [
        "In practice, this means the refund policy is about credits you bought but did not use. Once an attempt has been taken, the credit has delivered what it was for, including the 10-page report, and it cannot be refunded.",
      ],
      1: [
        "As a rough illustration, about 3% of a $3.99 single test is around 12 cents, and about 3% of a $9.99 3-pack is around 30 cents. The actual amount depends on the local-currency price you paid at checkout.",
      ],
      2: [
        "Include enough detail to identify the purchase, such as the date and amount, to help billing find it quickly. Email is the stated channel; no phone number is listed.",
      ],
    },
    sections: [],
    faqs: [
      { q: "Can I get a refund after 30 days?", a: "The refund policy covers unused credits within 30 days. Contact billing@myiqchecker.com if you have an unusual situation." },
      { q: "Are consumed credits refundable if I disliked my score?", a: "No. Consumed credits are not refundable." },
      { q: "What about a failed test?", a: "The credit is restored automatically, so no refund request is needed." },
    ],
  },
  "organization-pro-rata-refunds": {
    paras: {
      0: [
        "Because pool credits are often bought ahead of demand, the refund window gives organizations a chance to correct an over-estimate. Reviewing usage before the 90 days pass is the simplest way to make use of it.",
      ],
      1: [
        "If you plan to request a refund near the end of the window, check for outstanding invitations first. Credits tied up in reservations cannot be counted as unused until they return.",
      ],
      3: [
        "In other words, expiry and refundability are separate questions. A credit can be outside the refund window and still be perfectly usable for future candidates or transferable to another organization.",
      ],
      4: [
        "Staff members do not have billing access, so they should route refund questions to an Owner. Including the purchase date and the number of unused credits helps billing process the request.",
      ],
    },
    sections: [],
    faqs: [
      { q: "What does pro-rata mean here?", a: "The refund reflects the proportion of credits in the pool that remain unused." },
      { q: "Can consumed credits be refunded?", a: "No. Only unused pool credits are covered." },
      { q: "Where are the full terms?", a: "The refund policy page is authoritative for organization refunds." },
    ],
  },
  "monitoring-credit-usage": {
    sections: [
      {
        heading: "Questions monitoring can answer",
        paragraphs: [
          "Good monitoring is about answering practical questions quickly. How many credits are available right now? How many are reserved for candidates who have not yet tested? Which team or campaign is using credits fastest? Has anything been transferred out, and was it accepted or declined?",
          "Answering these regularly helps you avoid two common problems: running out of available credits mid-campaign, and leaving large balances idle past the 90-day refund window without realising it.",
        ],
      },
    ],
    faqs: [
      { q: "Who handles billing changes found during a review?", a: "Owners handle billing and settings. Staff work with candidates, cohorts and reports and have no billing access." },
      { q: "Are API details published?", a: "No endpoint or authentication documentation is published. Contact the team to request technical access." },
    ],
  },
};

const more: Record<string, Record<number, string[]>> = {
  "single-test-vs-3-pack": {
    2: [
      "There is also a social reason to choose the pack. One of its three tests can go to a friend, which turns a solitary exercise into something you can talk about afterwards. If you are buying mainly to share, make sure your friend is interested and meets the age requirements before you buy.",
    ],
  },
  "buying-credits": {
    1: [
      "This makes budgeting simple for individuals: the cost of testing is exactly the number of attempts you choose to buy. If you later want another attempt, you return and buy again, at whatever price the live pricing page shows at that time.",
    ],
    3: [
      "Keep your payment confirmation for your records. If you need help with a purchase, having the date and amount to hand makes it much quicker for the billing team to locate it.",
    ],
    2: [
      "Inside an organization, purchasing is handled by Owners, who have billing access. Staff manage candidates, cohorts and reports without seeing billing. Bulk-bought credits sit in the pool and never expire, so organizations can buy ahead of demand.",
    ],
  },
  currencies: {
    0: [
      "The list is not exhaustive; the site states that other currencies are supported as well. What you see depends on the country detected for your account, and the checkout screen always shows the final amount before you confirm.",
    ],
    1: [
      "Detection happens automatically, so most people never need to think about it. If you travel or use a network that appears to be in another country, it is worth glancing at the currency shown at checkout before you confirm a purchase.",
    ],
  },
  "transferring-credits-to-a-friend": {
    0: [
      "Think of a transfer as handing over the right to one attempt. Your friend still needs to sign up with their own details, including name, email, phone and password, so that their attempt and report are properly tied to them.",
    ],
  },
  "refer-and-earn-credits": {
    0: [
      "This design rewards referrals that lead to genuine use. A friend who signs up, tries the trial and decides not to continue has still been introduced to the test, but no bonus is triggered until a paid test is taken.",
    ],
    1: [
      "Bonus credits sit alongside any credits you bought. When you start an attempt, you are using one credit from your balance, whichever way it was obtained. Keeping an eye on your balance in your account is the easiest way to know what you have available.",
    ],
  },
  "organization-credit-pools": {
    1: [
      "Owners are typically the ones who reconcile the pool against purchases, while Staff see the effect of invitations and completions in their day-to-day work.",
    ],
  },
  "allocating-credits-across-teams": {
    3: [
      "Clear ownership also helps candidates. When allocations are well managed, invitations go out on time and nobody is left waiting because a team's share ran out unexpectedly.",
    ],
    0: [
      "Whatever dimension you choose, name allocations clearly so anyone reviewing the audit log later can tell what each one was for.",
    ],
    1: [
      "A useful planning habit is to review completion rates from earlier campaigns, if you have them, and use them as a rough guide. Without history, start conservatively and top up the allocation as needed, since the pool is shared and credits can be moved.",
    ],
  },
  "eight-day-reservation-return": {
    0: [
      "Reservations also make your balance honest. Credits that are already promised to invited candidates are shown as committed, so you do not accidentally invite more people than the pool can support.",
    ],
    1: [
      "From the candidate's side, eight days usually spans at least one weekend, which gives people with busy weekdays a realistic chance to find a calm moment for a timed, picture-based test.",
    ],
  },
  "organization-to-organization-transfer": {
    0: [
      "Whatever the reason, record the business purpose of the transfer internally. When finance teams reconcile credits at the end of a period, a clear reason attached to each outgoing or incoming transfer saves time.",
    ],
    1: [
      "From an accounting perspective, these safeguards mean a transfer has a short period during which it is not final. It is sensible to wait until a transfer has been accepted and the 7-day window has passed before treating the credits as permanently moved in your own records.",
    ],
  },
  "credits-never-expire": {
    0: [
      "For finance teams, this removes a common source of waste. With expiring credits, organizations often rush invitations near a deadline or write off unused balances. With non-expiring credits, the only question is whether the pool is the right size for expected demand.",
    ],
    1: [
      "It also helps when plans change. A hiring freeze or a postponed training programme does not mean lost value; the credits wait until testing resumes, and in the meantime they can be reallocated across roles, teams or campaigns.",
    ],
    2: [
      "This distinction is worth sharing with whoever approves purchases. Buying a larger pool is low risk because credits keep their usefulness, but the refund option only applies within the first 90 days, so a quick review shortly after purchase is a sensible habit.",
    ],
  },
  "failed-test-credit-restore": {
    2: [
      "Using a device you know well and keeping the browser up to date also reduces the chance of unexpected interruptions during a timed attempt.",
    ],
    0: [
      "For individuals, the restored credit returns to your balance. For organizations, it returns to the pool it came from, so the candidate can be invited again if appropriate.",
    ],
    1: [
      "If you are unsure whether an attempt counts as failed, look at whether it was completed. A completed attempt with a disappointing result has been consumed normally; an attempt cut short by a platform problem is the situation the automatic restore is designed for.",
    ],
  },
  "individual-refunds": {
    3: [
      "Automatic restoration is separate from the refund process. A restored credit returns to your balance for another attempt rather than being paid back, so you can retake under better conditions without waiting for a refund to clear.",
    ],
    4: [
      "If you are unsure whether you will use all three tests in a pack, it can be simpler to buy a single test first and decide on more later. There is no subscription, so buying in smaller steps costs nothing in flexibility.",
    ],
  },
  "organization-pro-rata-refunds": {
    5: [],
    1: [
      "Before requesting a refund, it can help to check the activity feed for invitations close to their 8-day limit. Waiting a few days for those to resolve may change how many credits are unused, while still staying inside the 90-day window if timing allows.",
    ],
    2: [
      "Credits that the sending organization has transferred and that were accepted belong to the recipient once the transfer window has passed, and they form part of the recipient's pool from then on.",
    ],
  },
  "monitoring-credit-usage": {
    0: [
      "Each of these movements leaves a trace. Reading them together gives a complete picture of where every credit in the pool came from and where it went.",
    ],
    1: [
      "Together they serve different audiences. Staff running a campaign may glance at the activity feed daily to see who has completed, while an Owner reviewing spend at month end will lean on the audit log for a reliable record.",
    ],
    2: [
      "Choose a cadence that fits your volume. A team sending a handful of invites a month may only need a monthly check, while a busy recruiting campaign may benefit from a quick weekly look.",
    ],
  },
};

const deep: Record<string, ContentSection> = {
  "how-credits-work": {
    heading: "Worked scenarios",
    paragraphs: [
      "You buy a 3-pack. You use one credit for your first attempt and unlock its 10-page report. A month later you take a second attempt on a rested morning and compare both side by side. You send the third credit to a friend, who uses it on their own account. All three credits have been used exactly once, for three separate attempts.",
      "An organization buys a pool and invites twenty candidates. Twenty credits are reserved straight away. Seventeen candidates complete the test, so seventeen credits are consumed. Two do not respond within 8 days, so their credits return to the pool. One test is interrupted by a platform issue, so its credit is restored automatically and the candidate can be invited again.",
    ],
  },
  "single-test-vs-3-pack": {
    heading: "Scenarios to help you choose",
    paragraphs: [
      "You want one careful attempt to satisfy your curiosity. A single test fits: you get one attempt and its report, and nothing is left unused. If you change your mind later, you can simply buy another single test.",
      "You bought a 3-pack, took your first attempt and found it interesting. A few weeks later you use the second credit for a retake with fresh questions and compare results side by side. The third goes to a sibling or friend who has been curious about the format. In this case every credit in the pack has a clear purpose, which is when the pack is at its best.",
      "If you bought a 3-pack and then decide you will not use the remaining credits, check the date: unused credits can be refunded within 30 days, minus the processor fee of about 3%.",
    ],
  },
  "buying-credits": {
    heading: "What to do next after buying",
    paragraphs: [
      "Once the credit is in your account, plan when to use it rather than starting immediately out of habit. Pick a time when you are rested, with a quiet space and a stable connection, and run through a short checklist before starting. The credit will wait for you.",
      "If you bought a 3-pack, decide early whether one test will go to a friend, and check with them first. If something goes wrong technically during your attempt, the credit is restored automatically, so there is no need to buy again.",
    ],
  },
  currencies: {
    heading: "A practical example",
    paragraphs: [
      "Suppose you live in India and sign up from home. Your country is detected and checkout shows prices in INR. If you sign up while travelling, detection may pick up the country you are visiting, so check the currency before confirming. If it looks wrong, pause and contact support or billing instead of paying in a currency you did not expect.",
      "Whatever currency appears, the reference prices are $3.99 for a single test and $9.99 for a 3-pack, and the live pricing page is authoritative.",
    ],
  },
  "transferring-credits-to-a-friend": {
    heading: "Scenario: sharing a 3-pack",
    paragraphs: [
      "You bought a 3-pack and want to share one test with a colleague who is curious about reasoning tests. You confirm they are interested and over 13, then send the transferable credit. They create their own account with their own details, take the test alone in a quiet place, and receive their own 10-page report. You keep your two remaining credits for your own first attempt and a later retake.",
      "Afterwards, you might compare sub-skill profiles if you both want to. Neither of you discusses specific questions, and each report stays private unless its owner chooses to share it.",
    ],
  },
  "refer-and-earn-credits": {
    heading: "Scenario: from referral to bonus",
    paragraphs: [
      "You mention the test to a friend and share your referral. They sign up and take the free 20-question trial. A week later they decide to unlock a full report and take their first paid test. At that point, the referral is complete and bonus credits are added to your account under the programme's current terms.",
      "You then use a bonus credit for a retake on a calm weekend morning. The attempt draws fresh randomized questions, and you compare it side by side with your earlier result. If a bonus does not appear when you expected, contact support with the details rather than referring the same person again.",
    ],
  },
  "organization-credit-pools": {
    heading: "Scenario: one month in a pool",
    paragraphs: [
      "An organization starts the month with a pool of available credits. It invites a cohort of candidates by CSV upload, and the matching number of credits move from available to reserved. Over the next week most candidates complete the test, so those credits move from reserved to consumed. A few do not respond, and after 8 days their credits move back to available.",
      "At month end, the Owner reviews the audit log: purchases in, credits consumed, credits returned, and any transfers. Because nothing expires, the remaining available balance simply carries forward to next month.",
    ],
  },
  "allocating-credits-across-teams": {
    heading: "What to do when an allocation runs low",
    paragraphs: [
      "First, check how many of the allocation's credits are merely reserved. If several invites are close to their 8-day window, credits may come back soon on their own. Second, look at other allocations for spare capacity that can be moved. Only if the whole pool is genuinely short does an Owner need to buy more credits.",
      "Communicating early helps. A short message from the team running a campaign to the Owner, before invites stall, prevents candidates from waiting on an empty allocation.",
    ],
  },
  "eight-day-reservation-return": {
    heading: "Scenario: an invite that goes unanswered",
    paragraphs: [
      "You invite a candidate on a Monday. The credit is reserved immediately. You send a friendly reminder on Thursday, but the candidate is travelling and does not respond. By the following Tuesday the 8 days have passed, and the reserved credit returns to your pool automatically, ready for another invitation.",
      "When the candidate gets back in touch, you send a fresh invite, which reserves a credit again. Nothing was lost in between, and your balance stayed accurate throughout.",
    ],
  },
  "organization-to-organization-transfer": {
    heading: "Scenario: reconciling a transfer",
    paragraphs: [
      "An agency has surplus credits after a campaign ends and agrees to pass some to a client organization. The agency's Owner sends the transfer to the client Owner's email. The client accepts, and the credits appear in the client's pool. The agency records the transfer, the date and the reason internally, and treats it as final once the 7-day refund window has passed.",
      "Had the client declined, the credits would have returned to the agency automatically, and the agency's records would simply show a transfer sent and returned.",
    ],
  },
  "credits-never-expire": {
    heading: "Scenario: a postponed programme",
    paragraphs: [
      "An organization buys credits for a training cohort that is then postponed by several months. Nothing is lost: the credits remain in the pool. Within the first 90 days, the Owner could choose a pro-rata refund of unused credits. They decide instead to keep the credits, because the cohort will run later in the year. When it does, Staff invite participants as usual and the credits are reserved and consumed normally.",
    ],
  },
  "failed-test-credit-restore": {
    heading: "What to do next after a failed test",
    paragraphs: [
      "Take a short break before trying again, especially if the interruption was stressful. Check your connection and device, then start a new attempt when you feel settled. If you are an organization candidate, let the inviting organization know what happened so they understand why your completion was delayed.",
      "If anything about the restored credit looks wrong in your account, contact support@myiqchecker.com during support hours, Monday to Friday, 9:00 to 18:00 IST.",
    ],
  },
  "individual-refunds": {
    heading: "Scenario: changing your mind about a 3-pack",
    paragraphs: [
      "You bought a 3-pack, used one credit and decided the other two are not for you. Within 30 days of purchase, you email billing@myiqchecker.com with the purchase details. The two unused credits are refunded, minus the non-recoverable processor fee of about 3%, and the approved refund is processed within 7 business days. The credit you used, and its report, stay with you.",
      "Before asking for a refund, consider whether a friend would like one of the credits, since a 3-pack includes a transferable test.",
    ],
  },
  "organization-pro-rata-refunds": {
    heading: "Scenario: an over-estimated campaign",
    paragraphs: [
      "An organization buys a pool for a hiring campaign that ends up smaller than planned. Five weeks after purchase, the Owner checks the activity feed, waits for a few outstanding reservations to resolve, and then contacts billing about the unused credits. Because the request falls inside 90 days, the unused portion is eligible for a pro-rata refund under the policy.",
    ],
  },
  "monitoring-credit-usage": {
    heading: "Scenario: a monthly review",
    paragraphs: [
      "At the start of each month, an Owner opens the audit log and lists the previous month's purchases, consumed credits, returned reservations and transfers. They compare consumption with each team's allocation, note any credits still inside the 90-day refund window, and share a short summary with the Staff running campaigns. The whole review takes a few minutes and keeps everyone aligned on what remains.",
    ],
  },
};

const tail: Record<string, string> = {
  "how-credits-work":
    "In each case, the same principle holds: a credit is only consumed when a real attempt is completed, and the rules for returns, restores and refunds exist so that credits are not lost to circumstances outside anyone's control.",
  currencies:
    "If you are buying on behalf of someone else, such as sending a credit to a friend abroad, remember that the purchase is priced in the currency detected for your own account, not theirs.",
  "transferring-credits-to-a-friend":
    "If your friend decides not to test after all, talk to them before doing anything else. For questions about what can be done with a credit that has already been sent, contact support@myiqchecker.com rather than guessing.",
  "refer-and-earn-credits":
    "Over time, referrals and transfers can work together: you might send your 3-pack's transferable test to one friend and refer another, so both can test while you keep credits for your own retakes.",
  "organization-credit-pools":
    "This simple three-state view, available, reserved and consumed, is usually all a finance or HR team needs to explain the pool to anyone who asks where the credits went.",
  "allocating-credits-across-teams":
    "Over several campaigns, these habits build up a picture of how many credits each kind of activity really needs, which makes the next round of purchasing and allocation more accurate.",
  "eight-day-reservation-return":
    "Many teams find it helpful to note the invite date alongside each candidate in their own tracker, so they can see at a glance which reservations are approaching the 8-day mark.",
  "organization-to-organization-transfer":
    "Both organizations can see the movement in their audit logs and activity feeds, which gives each side an independent record if questions come up later.",
  "credits-never-expire":
    "The same flexibility helps when demand surges unexpectedly. Credits left over from a quiet period are ready for a busy one, and if the pool still falls short, the Owner can buy more at that point. Reviewing balances at the end of each campaign keeps everyone clear on what is available, what is reserved and what remains within the 90-day refund window.",
  "failed-test-credit-restore":
    "Keeping a brief note of what happened, such as the time and what you saw on screen, makes any support conversation quicker and helps you choose a better setup next time.",
  "individual-refunds":
    "Refunds return money for unused credits only; your reports from completed attempts are not affected and remain available in your account.",
  "organization-pro-rata-refunds":
    "Had the Owner waited until after the 90 days, the unused credits would no longer be refundable under the policy, but they would still be available for future candidates because pool credits never expire. The decision then becomes simple: refund within the window if the credits will not be needed, or keep them for later use. Either way, the Owner should record the decision so the pool's history stays clear to anyone reviewing the audit log.",
  "monitoring-credit-usage":
    "Over time, these monthly summaries become a useful record in their own right. They show how many credits each campaign actually needed, how often invitations went untaken, and whether transfers or refunds were used, which makes the next purchase easier to size. Organizations on the Pro tier that use webhooks for completion, refund and transfer events may also reflect these movements in their own reporting tools.",
};

const withExtras = makeWithExtras(extras);

const stage1: ContentPage[] = withExtras(base).map((p) => {
  const m = more[p.slug];
  if (!m) return p;
  return { ...p, sections: p.sections.map((s, i) => (m[i] ? { ...s, paragraphs: [...s.paragraphs, ...m[i]] } : s)) };
});


const stage2: ContentPage[] = stage1.map((p) => {
  const d = deep[p.slug];
  if (!d) return p;
  if (p.sections.length < 6) return { ...p, sections: [...p.sections, d] };
  const last = p.sections[p.sections.length - 1];
  return { ...p, sections: [...p.sections.slice(0, -1), { ...last, paragraphs: [...last.paragraphs, ...d.paragraphs] }] };
});

export const pages: ContentPage[] = stage2.map((p) => {
  const t = tail[p.slug];
  if (!t) return p;
  const last = p.sections[p.sections.length - 1];
  return { ...p, sections: [...p.sections.slice(0, -1), { ...last, paragraphs: [...last.paragraphs, t] }] };
});
