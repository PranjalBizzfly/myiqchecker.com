import type { CorpPage } from "./types";
import type { ContentSection } from "../types";

const SRC = "/pricing, /credits, /for-organizations, /individuals (regular pricing: $3.99 single test, $9.99 3-pack)";

/** Shared "how the offer works" section, phrased per occasion. No invented discounts, codes or dates. */
function offerTerms(occasion: string, extra?: string): ContentSection {
  const paragraphs = [
    `This page is where the ${occasion} offer is announced. When the campaign is running, its exact discount, start and end dates and any conditions are shown on the pricing page and at checkout before you pay. If you arrive outside the campaign window, regular pricing applies: $3.99 for a single test and $9.99 for a 3-pack, listed in USD, with your local-currency price shown at checkout.`,
    "Whatever the season, the core terms stay the same. One credit covers one test attempt, individual credits never expire, and purchases are one-off with nothing renewing automatically. The 3-pack includes one transferable test you can give to someone else, and unused credits can be refunded under the refund policy, minus a non-recoverable processor fee of about 3%.",
  ];
  if (extra) paragraphs.push(extra);
  return {
    heading: "How the offer works and its terms",
    paragraphs,
    bullets: [
      "Campaign discount, dates and conditions: shown on /pricing and at checkout while the campaign runs",
      "Outside the campaign: regular $3.99 single test and $9.99 3-pack apply",
      "Local-currency price confirmed at checkout before payment",
      "Credits never expire and nothing renews automatically",
      "No promo code is needed unless the checkout page says otherwise",
    ],
  };
}

const whatYouGet: ContentSection = {
  heading: "What every test includes",
  paragraphs: [
    "Each attempt is a picture-based assessment: 20 visual questions in 20 minutes, sampled across four sub-skills with mixed difficulty bands. Because the items are shapes, patterns and sequences rather than words, the test works across languages and backgrounds.",
    "Unlocking a result gives a 10-page PDF report with your composite IQ, percentile, bell-curve placement, sub-skill breakdown, a geographic benchmark and a written summary. Scores are normalized to a mean of 100 and a standard deviation of 15 using a published formula, and your report stays available in your account.",
  ],
};

export const pages: CorpPage[] = [
  {
    path: "/deals/black-friday",
    navLabel: "Black Friday",
    title: "Black Friday IQ Test Offer",
    metaTitle: "Black Friday IQ Test Offer | Credits for the Year",
    metaDescription:
      "The MyIQChecker Black Friday page: see this year's offer on IQ test credits at checkout, stock up on credits that never expire, and share a test with a friend.",
    eyebrow: "Seasonal offer · Black Friday",
    intro:
      "Black Friday is when many people stock up on things they plan to use later, and test credits suit that habit well because they never expire. This page announces the MyIQChecker Black Friday offer; the live terms appear on the pricing page and at checkout while it runs.",
    keyPoints: [
      "The Black Friday offer, when running, is shown on the pricing page and at checkout",
      "Credits bought now never expire, so there is no rush to use them",
      "The 3-pack includes a transferable test for a friend or family member",
      "Regular pricing is $3.99 for one test and $9.99 for a 3-pack",
      "Organizations can add credits to a pool that also never expires",
    ],
    sections: [
      {
        heading: "Why Black Friday suits test credits",
        paragraphs: [
          "Most Black Friday purchases are about timing: buying once at a good moment for something you will use over the following months. IQ test credits fit that pattern because nothing about them is time-limited. A credit bought in November can be used next spring, next summer or whenever you feel ready to sit a focused 20-minute test.",
          "That also removes the pressure that usually comes with seasonal deals. You do not need to take the test on the day you buy it, and you do not need to plan around an expiry. If you think you might want a retest later in the year, or want to give someone else the chance to try, a pack bought during the campaign covers that.",
        ],
      },
      {
        heading: "Choosing between a single test and a 3-pack",
        paragraphs: [
          "A single test is the simplest option if you only want your own result. The 3-pack is designed for people who expect to use more than one attempt: one now, one as a later retest to see how rested conditions affect your score, and one transferable test you can hand to someone else.",
          "Because unused individual credits can be refunded within 30 days under the refund policy, the 3-pack is low risk if your plans change. Even so, if you are confident you only want one result, a single test avoids the question entirely.",
        ],
        bullets: [
          "Single test: one attempt and one full report",
          "3-pack: three attempts, including one you can give away",
          "Both: local-currency price at checkout, credits that never expire",
        ],
      },
      whatYouGet,
      offerTerms("Black Friday"),
      {
        heading: "Black Friday for teams and organizations",
        paragraphs: [
          "Organizations planning next year's hiring or development programmes can use the season to top up their credit pool. Pool credits never expire and can be split across roles, teams or campaigns, so buying ahead does not lock you into a schedule.",
          "When a candidate is invited, a credit is reserved; if they do not take the test within 8 days, it returns to the pool. Organization pricing is not published, and teams planning more than 500 candidates can talk to sales about custom terms.",
        ],
      },
    ],
    faqs: [
      { q: "Where do I find the Black Friday discount?", a: "When the campaign is running, the exact discount, dates and conditions are shown on the pricing page and at checkout. Outside that window, regular pricing applies." },
      { q: "Do I have to use my credits during Black Friday?", a: "No. Individual credits never expire, so you can take the test whenever you are ready." },
      { q: "Can I give a test to someone else?", a: "Yes. The 3-pack includes one transferable test you can send to a friend or family member." },
    ],
    related: ["/pricing", "/deals/cyber-monday", "/credits", "/individuals/testing-with-a-friend", "/free-sample-test"],
    cta: "individual",
    sourceNote: SRC,
    layout: "feature",
  },
  {
    path: "/deals/cyber-monday",
    navLabel: "Cyber Monday",
    title: "Cyber Monday IQ Test Offer",
    metaTitle: "Cyber Monday IQ Test Offer | Online Cognitive Test",
    metaDescription:
      "MyIQChecker's Cyber Monday campaign page for an online, picture-based IQ test. Check the live offer at checkout and use credits whenever suits you.",
    eyebrow: "Seasonal offer · Cyber Monday",
    intro:
      "Cyber Monday celebrates things you can buy and use entirely online, and MyIQChecker is built that way from start to finish. This page announces the Cyber Monday offer; its exact terms appear on the pricing page and at checkout during the campaign.",
    keyPoints: [
      "A fully online test: no app install, no appointment, no paperwork",
      "Cyber Monday terms are shown on the pricing page and at checkout while live",
      "Try the free sample test before you buy anything",
      "Instant 10-page PDF report after unlocking",
      "Credits never expire and purchases never auto-renew",
    ],
    sections: [
      {
        heading: "An assessment that lives entirely online",
        paragraphs: [
          "MyIQChecker runs in the browser. You sign up, answer 20 picture-based questions in 20 minutes and see a preview of your score straight away. If you unlock it, the full report is generated as a PDF you can download and keep.",
          "That makes it a natural Cyber Monday purchase: there is nothing to ship and nothing to wait for. You can buy on the day and start immediately, or hold the credit until you have a quiet 20 minutes away from distractions, which is the better choice for a fair result.",
        ],
      },
      {
        heading: "Start with the free sample",
        paragraphs: [
          "Before you buy anything, you can take the free trial. It shows you the question style and ends with a locked preview of your overall score, so you know what you are paying to unlock.",
          "If the format suits you, the Cyber Monday offer lets you continue with a paid credit on the terms shown at checkout. If it does not, you have spent nothing.",
        ],
      },
      whatYouGet,
      {
        heading: "Getting the most from an online test",
        paragraphs: [
          "Online tests are convenient, but conditions still matter. Use a laptop or tablet with a stable connection, close other tabs and silence notifications. A rested mind tends to perform closer to its usual level than a tired one.",
          "Do not record or share the questions. Item exposure weakens any test for everyone, and the platform's scoring assumes you are seeing the items for the first time.",
        ],
        bullets: ["Stable connection and a larger screen", "Notifications off for 20 minutes", "Take it when rested, not at the end of a long day"],
      },
      offerTerms("Cyber Monday"),
    ],
    faqs: [
      { q: "Is the Cyber Monday offer the same as Black Friday?", a: "Each campaign's terms are set separately and shown on the pricing page and at checkout while it runs. Check there for the current details." },
      { q: "Do I need to install anything?", a: "No. The test runs in a modern web browser." },
      { q: "What if I miss the campaign?", a: "Regular pricing applies: $3.99 for a single test and $9.99 for a 3-pack, with your local-currency price shown at checkout." },
    ],
    related: ["/pricing", "/free-sample-test", "/deals/black-friday", "/credits"],
    cta: "individual",
    sourceNote: SRC + ", /free-sample-test",
    layout: "feature",
  },
  {
    path: "/deals/11-11-singles-day",
    navLabel: "11.11 Singles' Day",
    title: "11.11 Singles' Day IQ Test Offer",
    metaTitle: "11.11 Singles' Day Offer | Invest in Yourself",
    metaDescription:
      "Celebrate 11.11 Singles' Day with something just for you: a picture-based IQ test and detailed report. Check the live campaign terms at MyIQChecker checkout.",
    eyebrow: "Seasonal offer · 11.11 Singles' Day",
    intro:
      "Singles' Day on 11 November has grown into a celebration of treating yourself, and few purchases are as personal as learning more about how you think. This page announces the MyIQChecker 11.11 offer; the exact terms appear on the pricing page and at checkout while it runs.",
    keyPoints: [
      "A purchase that is entirely about you: your reasoning, your report",
      "11.11 terms are shown on the pricing page and checkout during the campaign",
      "Prices appear in your local currency, including INR, SGD, AED and more",
      "A single test is enough for a self-check; a 3-pack allows a retest later",
      "Credits never expire",
    ],
    sections: [
      {
        heading: "A self-investment, not another gadget",
        paragraphs: [
          "Much of the 11.11 shopping season is about objects. A cognitive assessment is different: what you buy is information about yourself, presented as a percentile, a bell-curve placement and a sub-skill breakdown that you can reflect on long after the sale ends.",
          "Used well, that information is a starting point rather than a verdict. It can show where your visual reasoning is strongest, which sub-skills lag behind, and how you compare with a broad reference group.",
        ],
      },
      {
        heading: "Built for a global audience",
        paragraphs: [
          "Singles' Day is celebrated across Asia and beyond, and MyIQChecker is designed for that kind of audience. Picture-based questions do not depend on reading a particular language, so the test measures reasoning rather than vocabulary.",
          "Your country is detected automatically and prices are shown in a familiar currency, such as INR, SGD, AED, GBP, EUR or USD. The checkout total is final, so you know exactly what you are paying before you confirm.",
        ],
      },
      whatYouGet,
      {
        heading: "Planning a retest",
        paragraphs: [
          "Some people like to take one test now and another a few months later. A 3-pack supports this: one attempt for today, one for later, and one transferable test for someone else.",
          "When you retest, try to match conditions: similar time of day, similar rest, the same device. That makes the comparison more meaningful.",
        ],
      },
      offerTerms("11.11 Singles' Day"),
    ],
    faqs: [
      { q: "Is the 11.11 offer available in my country?", a: "Campaign availability and conditions are shown on the pricing page and at checkout while it runs. Prices always appear in your local currency." },
      { q: "Do I need a promo code?", a: "Only if the checkout page asks for one. Otherwise any campaign pricing is applied as shown." },
      { q: "Can I take the test in my own language?", a: "The questions are picture-based, so they do not rely on reading a particular language." },
    ],
    related: ["/pricing", "/free-sample-test", "/credits", "/deals/black-friday"],
    cta: "individual",
    sourceNote: SRC + ", /credits/currencies",
    layout: "feature",
  },
  {
    path: "/deals/christmas",
    navLabel: "Christmas",
    title: "Christmas IQ Test Gift Offer",
    metaTitle: "Christmas IQ Test Gift | Give a Test This Season",
    metaDescription:
      "Looking for a different Christmas gift? Give an IQ test with the MyIQChecker 3-pack transferable test. See the live Christmas offer terms at checkout.",
    eyebrow: "Seasonal offer · Christmas",
    intro:
      "A curious mind is easy to buy for once you think beyond objects. The MyIQChecker 3-pack includes a transferable test, which makes it a simple digital gift, and this page announces our Christmas offer with exact terms shown at checkout while it runs.",
    keyPoints: [
      "The 3-pack includes one transferable test you can give as a gift",
      "Digital and instant: no shipping deadlines to worry about",
      "Christmas offer terms appear on the pricing page and at checkout",
      "Credits never expire, so the recipient can take it in January or later",
      "Test together over the holidays and compare reports",
    ],
    sections: [
      {
        heading: "A gift for the puzzle lover",
        paragraphs: [
          "Most families have someone who finishes the crossword first, enjoys logic puzzles or argues happily about brain teasers. A picture-based IQ test gives them a structured challenge and a detailed report to read afterwards, which is more lasting than another box of puzzles.",
          "Because the gift is digital, it also avoids the usual December shipping cut-offs. You can buy on Christmas Eve and still give it on the day.",
        ],
      },
      {
        heading: "How gifting works",
        paragraphs: [
          "The 3-pack contains three credits. One of them can be transferred to another person, who then uses it from their own account. Their attempt and report are private to them unless they choose to share it.",
          "If you want to give more than one test, buying additional packs works the same way. And because credits never expire, the recipient does not need to use the gift during the holidays.",
        ],
        bullets: ["Buy a 3-pack", "Transfer one credit to the recipient", "They take the test whenever they like and keep their own report"],
      },
      {
        heading: "Testing together over the holidays",
        paragraphs: [
          "Some families turn it into a holiday activity: everyone takes the test in a quiet room on the same afternoon, then compares percentiles and sub-skill strengths. It works best when people treat it as a friendly look at different thinking styles rather than a contest.",
          "Each person should take the test alone, without help, so the result reflects their own reasoning. Talking about it afterwards is the fun part.",
        ],
      },
      whatYouGet,
      offerTerms("Christmas", "If the gift was not what the recipient wanted, unused credits remain refundable within 30 days under the refund policy for the purchaser."),
    ],
    faqs: [
      { q: "Can I send a test as a Christmas gift?", a: "Yes. The 3-pack includes one transferable test you can give to another person." },
      { q: "Does the gift expire?", a: "No. Individual credits never expire, so the recipient can take the test whenever suits them." },
      { q: "Where are the Christmas offer terms?", a: "On the pricing page and at checkout while the campaign runs. Otherwise regular pricing applies." },
    ],
    related: ["/pricing", "/individuals/testing-with-a-friend", "/deals/valentines-day", "/deals/boxing-day", "/credits"],
    cta: "individual",
    sourceNote: SRC + ", /credits/transferring-credits-to-a-friend",
    layout: "feature",
  },
  {
    path: "/deals/new-year",
    navLabel: "New Year",
    title: "New Year Self-Benchmark Offer",
    metaTitle: "New Year IQ Test Offer | Benchmark Your Thinking",
    metaDescription:
      "Start the year with a baseline: take a picture-based IQ test, get a full report and plan a retest. See MyIQChecker's New Year offer terms at checkout.",
    eyebrow: "Seasonal offer · New Year",
    intro:
      "The new year is when people set baselines for fitness, finances and habits, and your reasoning can have one too. This page announces the MyIQChecker New Year offer; its exact terms are shown on the pricing page and at checkout while the campaign runs.",
    keyPoints: [
      "Set a January baseline with a full report",
      "Use a 3-pack for a mid-year retest under similar conditions",
      "New Year terms are shown at checkout during the campaign",
      "Sub-skill breakdown helps you choose what to practise",
      "Credits never expire, so the retest can wait as long as you like",
    ],
    sections: [
      {
        heading: "Why a baseline helps",
        paragraphs: [
          "Resolutions work better when you know your starting point. A report that shows your composite score, percentile and sub-skill profile gives you a reference you can return to rather than a vague sense of how sharp you feel.",
          "It is worth being realistic about what a baseline means. Measured reasoning is fairly stable in adults, and short-term changes often reflect sleep, stress and familiarity with the format. A baseline is most useful for understanding your profile, not for chasing a number.",
        ],
      },
      {
        heading: "Planning a fair retest",
        paragraphs: [
          "If you want to compare later in the year, plan the retest now. Choose a similar time of day, the same device and a period when you are rested. The 3-pack covers a January attempt and a later retest, with a third test you can give to someone joining your resolution.",
          "Leave a reasonable gap between attempts. Taking a second test too soon mostly measures familiarity with the format.",
        ],
        bullets: ["Same time of day and device", "Similar sleep and stress levels", "A gap of several months between attempts"],
      },
      {
        heading: "Turning results into resolutions",
        paragraphs: [
          "The sub-skill breakdown is the most practical part of the report. If one area trails the others, you might choose activities that exercise it, such as visual puzzles, pattern games or structured reading. Treat these as enjoyable habits rather than guaranteed score boosters.",
          "Pair any cognitive goal with the basics that support thinking: regular sleep, movement and fewer interruptions during focused work.",
        ],
      },
      whatYouGet,
      offerTerms("New Year"),
    ],
    faqs: [
      { q: "Will practising raise my score?", a: "Familiarity with the format can shift scores a little, but measured reasoning is fairly stable in adults. Use the report to understand your profile rather than to chase a number." },
      { q: "How do I get the New Year offer?", a: "When it is running, its terms are shown on the pricing page and at checkout. Otherwise regular pricing applies." },
      { q: "Can I use the retest credit next year?", a: "Yes. Individual credits never expire." },
    ],
    related: ["/pricing", "/free-sample-test", "/deals/year-end-clearance", "/individuals/testing-with-a-friend", "/credits"],
    cta: "individual",
    sourceNote: SRC,
    layout: "feature",
  },
  {
    path: "/deals/boxing-day",
    navLabel: "Boxing Day",
    title: "Boxing Day IQ Test Offer",
    metaTitle: "Boxing Day IQ Test Offer | Quiet Days, Clear Thinking",
    metaDescription:
      "Use the quiet days after Christmas for a focused 20-minute IQ test. See MyIQChecker's Boxing Day offer at checkout, or send a test to a friend you missed.",
    eyebrow: "Seasonal offer · Boxing Day",
    intro:
      "The days after Christmas are often the calmest of the year, which makes them a good time for a focused 20-minute test. This page announces the MyIQChecker Boxing Day offer, with exact terms shown on the pricing page and at checkout while it runs.",
    keyPoints: [
      "Quiet holiday days are ideal test conditions",
      "Boxing Day terms are shown on the pricing page and checkout",
      "A late gift: send a transferable test to someone you missed",
      "Redeem a gifted test you received at Christmas",
      "Credits never expire",
    ],
    sections: [
      {
        heading: "The best time of year to test",
        paragraphs: [
          "Test conditions matter more than most people expect. Fatigue, noise and interruptions can pull a result below your usual level. For many people, the stretch between Boxing Day and the new year is the one time when work emails stop and there is space to concentrate.",
          "If that describes your week, it is a good moment to sit the test: pick a morning, find a quiet room and give it 20 uninterrupted minutes.",
        ],
      },
      {
        heading: "Late gifts and gift redemption",
        paragraphs: [
          "If you forgot someone before Christmas, a transferable test from a 3-pack is a gift you can send instantly. And if you received a test as a gift, this is a good week to use it, though there is no deadline because credits never expire.",
          "Each person takes the test from their own account and keeps their own report private unless they choose to share it.",
        ],
      },
      {
        heading: "Making it a family afternoon",
        paragraphs: [
          "Families with older children and adults sometimes take turns sitting the test on a quiet afternoon. Keep it light, make sure everyone tests alone, and compare sub-skill profiles afterwards rather than ranking people.",
        ],
        bullets: ["One person at a time in a quiet room", "No help or hints during the test", "Share reports only if each person wants to"],
      },
      whatYouGet,
      offerTerms("Boxing Day"),
    ],
    faqs: [
      { q: "Is the Boxing Day offer the same as the Christmas one?", a: "Each campaign's terms are set separately and shown on the pricing page and at checkout while it runs." },
      { q: "I received a test as a gift. When must I use it?", a: "Whenever you like. Individual credits never expire." },
      { q: "Can I buy a gift after Christmas?", a: "Yes. A 3-pack includes a transferable test you can send at any time." },
    ],
    related: ["/pricing", "/deals/christmas", "/deals/new-year", "/individuals/testing-with-a-friend"],
    cta: "individual",
    sourceNote: SRC,
    layout: "feature",
  },
  {
    path: "/deals/year-end-clearance",
    navLabel: "Year-End Clearance",
    title: "Year-End Offer on IQ Test Credits",
    metaTitle: "Year-End IQ Test Credit Offer | Plan Ahead for Next Year",
    metaDescription:
      "Close the year by planning next year's testing. See MyIQChecker's year-end offer at checkout, and use individual or organization credits that never expire.",
    eyebrow: "Seasonal offer · Year-end",
    intro:
      "Year-end is when individuals tidy up personal goals and organizations use remaining budgets. Because MyIQChecker credits never expire, both can buy now and use later; this page announces the year-end offer, with exact terms shown on the pricing page and at checkout.",
    keyPoints: [
      "Credits never expire, unlike many year-end deals",
      "Organizations can add to a credit pool before the budget year closes",
      "Year-end offer terms appear on the pricing page and at checkout",
      "Pool credits can be split across roles, teams and campaigns",
      "Individuals can plan a January baseline and a later retest",
    ],
    sections: [
      {
        heading: "Clearance without the catch",
        paragraphs: [
          "Year-end clearances usually mean selling off stock before it goes stale. Test credits do not go stale. Whatever you buy in December remains usable next year and the year after, so a year-end purchase is simply buying ahead rather than buying something that will lose value.",
          "That also means there is no reason to overbuy. Estimate what you will realistically use and buy that.",
        ],
      },
      {
        heading: "Using remaining budget wisely",
        paragraphs: [
          "Many organizations have learning, development or recruitment budgets that must be committed before the financial year ends. Adding credits to a MyIQChecker pool turns that budget into screening capacity you can use across next year's hiring rounds.",
          "Credits are reserved only when a candidate is invited, and return to the pool if the candidate does not take the test within 8 days. Pool credits never expire.",
        ],
        bullets: ["Split credits across roles or departments", "Reserve on invite; unused invites return after 8 days", "Custom pricing for programmes above 500 candidates"],
      },
      {
        heading: "Year-end for individuals",
        paragraphs: [
          "For individuals, year-end is a natural point to buy a test for a January baseline, especially if you want to start the year with a clear picture of your reasoning profile. A 3-pack adds a later retest and one test you can give to a friend.",
        ],
      },
      whatYouGet,
      offerTerms("year-end"),
    ],
    faqs: [
      { q: "Do year-end credits expire at the end of next year?", a: "No. Individual and organization pool credits never expire." },
      { q: "Can my company invoice credits before year-end?", a: "Organizations buy credits in bulk into a pool. Contact sales for purchasing details, especially for programmes above 500 candidates." },
      { q: "Where are the year-end terms?", a: "On the pricing page and at checkout while the campaign runs." },
    ],
    related: ["/pricing", "/for-organizations", "/credits", "/deals/new-year", "/deals/startups-and-small-business"],
    cta: "organization",
    sourceNote: SRC + ", /credits/organization-credit-pools",
    layout: "feature",
  },
  {
    path: "/deals/easter",
    navLabel: "Easter",
    title: "Easter IQ Test Offer",
    metaTitle: "Easter IQ Test Offer | A Spring Puzzle for the Holidays",
    metaDescription:
      "Hunting for something beyond chocolate this Easter? Try a picture-based IQ test and share one with family. See MyIQChecker's Easter offer at checkout.",
    eyebrow: "Seasonal offer · Easter",
    intro:
      "Easter is about hunting for hidden things, and a picture-based IQ test is, in its way, a hunt for hidden patterns. This page announces the MyIQChecker Easter offer; its exact terms appear on the pricing page and at checkout while the campaign runs.",
    keyPoints: [
      "Pattern-finding puzzles that suit a long holiday weekend",
      "Easter terms appear on the pricing page and at checkout",
      "Start free with the sample test",
      "Share a transferable test from the 3-pack with family",
      "Credits never expire",
    ],
    sections: [
      {
        heading: "Pattern hunting for grown-ups",
        paragraphs: [
          "The test asks you to spot the rule behind a sequence of shapes, complete a visual matrix or notice which figure does not belong. It is the same instinct an egg hunt rewards: noticing what others miss.",
          "A long weekend offers the time and calm to do it well. Twenty minutes in a quiet room is all it takes.",
        ],
      },
      {
        heading: "Try the free sample first",
        paragraphs: [
          "If you are not sure whether the format suits you, start with the free trial. It shows the question style and gives a locked preview of your overall score, with no card needed.",
          "If you want the full report, the Easter offer, when running, applies at checkout.",
        ],
      },
      {
        heading: "A family activity for the long weekend",
        paragraphs: [
          "Adults visiting family over Easter sometimes take the test one after another and then compare sub-skill profiles. The transferable test in a 3-pack makes it easy to include someone else without them buying their own.",
        ],
        bullets: ["Each person tests alone", "Compare strengths, not just scores", "Keep reports private unless people choose to share"],
      },
      whatYouGet,
      offerTerms("Easter"),
    ],
    faqs: [
      { q: "Is the test suitable for children?", a: "MyIQChecker is designed for adults. Check the site's terms for age requirements before giving a test to a younger family member." },
      { q: "Where can I see the Easter discount?", a: "On the pricing page and at checkout while the campaign runs." },
      { q: "Can I try before buying?", a: "Yes. The free sample test shows the format and a locked preview of your score." },
    ],
    related: ["/pricing", "/free-sample-test", "/deals/spring-sale", "/individuals/testing-with-a-friend"],
    cta: "individual",
    sourceNote: SRC + ", /free-sample-test",
    layout: "feature",
  },
  {
    path: "/deals/valentines-day",
    navLabel: "Valentine's Day",
    title: "Valentine's Day IQ Test for Two",
    metaTitle: "Valentine's Day IQ Test for Two | Gift Offer",
    metaDescription:
      "Take an IQ test together this Valentine's Day. Use the 3-pack transferable test to gift one to your partner, and see MyIQChecker's live offer at checkout.",
    eyebrow: "Seasonal offer · Valentine's Day",
    intro:
      "Valentine's Day does not have to mean flowers and chocolate; for some couples, a friendly challenge is more fun. This page announces the MyIQChecker Valentine's offer, and the 3-pack's transferable test makes testing as a pair simple.",
    keyPoints: [
      "Gift a test to your partner with the 3-pack's transferable test",
      "Each person keeps a private report unless they choose to share",
      "Valentine's terms appear on the pricing page and checkout",
      "Compare thinking styles, not just scores",
      "Credits never expire",
    ],
    sections: [
      {
        heading: "A different kind of date night",
        paragraphs: [
          "Couples who enjoy quizzes, escape rooms or board games often like the idea of taking a test together. Each person sits it alone for 20 minutes, then you read your reports side by side and talk about where your thinking differs.",
          "The most interesting part is usually the sub-skill breakdown. One person may be quicker with spatial patterns, the other with sequences. That conversation tends to be more memorable than the headline numbers.",
        ],
      },
      {
        heading: "How to test as a pair",
        paragraphs: [
          "Buy a 3-pack, transfer one credit to your partner, and each take the test from your own account. You keep the third credit for a later retest or for a friend.",
          "Take the test separately and without help. A result only means something if it reflects your own reasoning.",
        ],
        bullets: ["Buy a 3-pack", "Transfer one credit to your partner", "Test separately, then compare reports"],
      },
      {
        heading: "Keep it kind",
        paragraphs: [
          "IQ scores measure a narrow slice of ability under time pressure. They say nothing about kindness, humour or the many things that make a relationship work. Treat the results as a fun insight, not a ranking.",
          "Privacy is respected: neither of you can see the other's report unless it is shared.",
        ],
      },
      whatYouGet,
      offerTerms("Valentine's Day"),
    ],
    faqs: [
      { q: "Can I buy a test for my partner?", a: "Yes. The 3-pack includes a transferable test you can send to them." },
      { q: "Will my partner see my score?", a: "Only if you choose to share your report." },
      { q: "Where are the Valentine's terms?", a: "On the pricing page and at checkout while the campaign runs. Otherwise regular pricing applies." },
    ],
    related: ["/individuals/testing-with-a-friend", "/pricing", "/deals/christmas", "/credits"],
    cta: "individual",
    sourceNote: SRC + ", /individuals/testing-with-a-friend",
    layout: "feature",
  },
  {
    path: "/deals/summer-sale",
    navLabel: "Summer Sale",
    title: "Summer Sale on IQ Test Credits",
    metaTitle: "Summer Sale IQ Test Offer | Test on Your Own Schedule",
    metaDescription:
      "Summer means time off and fresh focus. Take a picture-based IQ test on holiday or after, and check MyIQChecker's summer sale terms at checkout.",
    eyebrow: "Seasonal offer · Summer sale",
    intro:
      "Summer holidays bring rest, and a rested mind is the right one for a reasoning test. This page announces the MyIQChecker summer sale; its exact terms appear on the pricing page and at checkout while it runs.",
    keyPoints: [
      "Rested conditions help results reflect your usual level",
      "Summer sale terms appear on the pricing page and at checkout",
      "Test from anywhere with a browser and a quiet room",
      "Students can benchmark before the new academic year",
      "Credits never expire",
    ],
    sections: [
      {
        heading: "Rested minds, fairer results",
        paragraphs: [
          "Fatigue is one of the biggest sources of noise in any timed test. After a few days off, many people find it easier to concentrate for 20 minutes than in the middle of a busy work week.",
          "If you are on holiday, choose a morning with a stable connection and no distractions, rather than squeezing the test in between plans.",
        ],
      },
      {
        heading: "Students and the summer break",
        paragraphs: [
          "For adult students, summer is a natural pause between academic years. A report showing your reasoning profile can be an interesting reference point before a new course, though it is not a substitute for any formal admissions assessment.",
        ],
        bullets: ["Picture-based, so not tied to a subject or language", "Sub-skill breakdown shows relative strengths", "Not an admissions or clinical assessment"],
      },
      {
        heading: "Summer travel and currencies",
        paragraphs: [
          "Prices are shown in your local currency based on your detected country, and the checkout total is final. If you are travelling, the currency shown reflects where you are detected at signup.",
        ],
      },
      whatYouGet,
      offerTerms("summer sale"),
    ],
    faqs: [
      { q: "Can I take the test on my phone while travelling?", a: "A larger screen and stable connection give the best experience, so a laptop or tablet is recommended." },
      { q: "How long does the summer sale last?", a: "Dates and conditions are shown on the pricing page and at checkout while it runs." },
      { q: "Is this an official academic test?", a: "No. It is an online cognitive assessment for personal insight and organizational screening, not an admissions or clinical test." },
    ],
    related: ["/pricing", "/free-sample-test", "/deals/spring-sale", "/deals/back-to-business"],
    cta: "individual",
    sourceNote: SRC,
    layout: "feature",
  },
  {
    path: "/deals/back-to-business",
    navLabel: "Back to Business",
    title: "Back-to-Business Team Screening Offer",
    metaTitle: "Back-to-Business Offer | Team Cognitive Screening",
    metaDescription:
      "Restart hiring after the summer with picture-based cognitive screening. Top up your MyIQChecker credit pool and see back-to-business terms on pricing.",
    eyebrow: "Seasonal offer · Back to business",
    intro:
      "September is when hiring plans restart and teams return to full strength. This page announces the MyIQChecker back-to-business offer for organizations, with exact terms shown on the pricing page and at checkout or through sales while it runs.",
    keyPoints: [
      "Restart autumn hiring with consistent cognitive screening",
      "Pool credits never expire and split across roles",
      "Invites reserve a credit; unused invites return after 8 days",
      "Language-independent, picture-based questions",
      "Programmes above 500 candidates can request custom pricing",
    ],
    sections: [
      {
        heading: "Why screening matters when hiring restarts",
        paragraphs: [
          "After a summer slowdown, many teams open several roles at once and applications arrive in bursts. A short, consistent cognitive screen helps recruiters compare candidates on the same footing before interviews take up everyone's time.",
          "MyIQChecker's picture-based format means candidates are not disadvantaged by the language of the test, which matters for international or multilingual hiring.",
        ],
      },
      {
        heading: "How organization credits work",
        paragraphs: [
          "Organizations buy credits in bulk into a pool. When you invite a candidate, a credit is reserved. If they do not take the test within 8 days, the credit returns to the pool automatically.",
          "Pool credits never expire and can be split across roles, teams or campaigns, so you can buy for the whole autumn without guessing exactly how each role will progress.",
        ],
        bullets: ["Bulk credits into a shared pool", "Reserve on invite, return after 8 days if unused", "Split across roles, teams and campaigns"],
      },
      {
        heading: "Using results responsibly",
        paragraphs: [
          "A cognitive score is one signal among several. Use it alongside structured interviews and work samples, apply the same process to every candidate for a role, and avoid hard cut-offs that are not justified by the job.",
          "Candidates should be told how the assessment fits into your process. Transparency improves completion rates and candidate experience.",
        ],
      },
      {
        heading: "Team development, not only hiring",
        paragraphs: [
          "Some organizations also use the start of the business year for development programmes. Aggregate results can inform training discussions, as long as individual results are handled confidentially and with consent.",
        ],
      },
      offerTerms(
        "back-to-business",
        "Organization pricing is not published. When the campaign is running for teams, its terms are confirmed on the pricing page or by the sales team; teams planning more than 500 candidates can request custom pricing at any time.",
      ),
    ],
    faqs: [
      { q: "Do pool credits expire?", a: "No. Organization pool credits never expire." },
      { q: "What happens if a candidate never takes the test?", a: "The reserved credit returns to your pool after 8 days." },
      { q: "Is organization pricing published?", a: "No. Contact sales, especially for programmes above 500 candidates." },
    ],
    related: ["/for-organizations", "/pricing", "/credits", "/deals/startups-and-small-business", "/deals/world-productivity-day"],
    cta: "organization",
    sourceNote: SRC + ", /credits/organization-credit-pools",
    layout: "feature",
  },
  {
    path: "/deals/spring-sale",
    navLabel: "Spring Sale",
    title: "Spring Sale on IQ Test Credits",
    metaTitle: "Spring Sale IQ Test Offer | A Fresh Look at Your Mind",
    metaDescription:
      "Spring clean your goals with a fresh look at how you think. See MyIQChecker's spring sale at checkout and get a detailed picture-based IQ report.",
    eyebrow: "Seasonal offer · Spring sale",
    intro:
      "Spring is a season for fresh starts and clearing out old assumptions, including assumptions about how you think. This page announces the MyIQChecker spring sale; its exact terms are shown on the pricing page and at checkout while it runs.",
    keyPoints: [
      "Replace guesswork with a structured reasoning profile",
      "Spring sale terms appear on the pricing page and at checkout",
      "Transparent scoring with a published formula",
      "Refer friends and earn bonus credits",
      "Credits never expire",
    ],
    sections: [
      {
        heading: "Spring cleaning your self-image",
        paragraphs: [
          "Many people carry around a rough idea of their abilities from school days or online quizzes. A structured test with transparent scoring gives a more grounded picture: a composite score, percentile and sub-skill profile based on a consistent method.",
          "That can confirm what you suspected or surprise you. Either way, it replaces guesswork with something concrete.",
        ],
      },
      {
        heading: "Transparent scoring",
        paragraphs: [
          "MyIQChecker publishes its scoring formula. Results are normalized to a mean of 100 and a standard deviation of 15, and questions are sampled across four sub-skills with difficulty calibrated on historical attempts.",
          "Timing plays a part through a capped time bonus, but accuracy matters most, so careful reasoning is rewarded over rushing.",
        ],
      },
      {
        heading: "Bring friends along",
        paragraphs: [
          "Spring is also a good time to share. Refer & earn gives you bonus credits when a referred friend takes their first paid test, and the 3-pack's transferable test lets you invite someone directly.",
        ],
        bullets: ["Refer & earn: bonus credits after a friend's first paid test", "3-pack: one transferable test included"],
      },
      whatYouGet,
      offerTerms("spring sale"),
    ],
    faqs: [
      { q: "How is my score calculated?", a: "Using a published formula that normalizes results to a mean of 100 and a standard deviation of 15." },
      { q: "Can I combine the spring sale with refer & earn?", a: "Any combination rules are shown with the campaign terms at checkout. Refer & earn bonus credits follow their own programme rules." },
      { q: "When does the spring sale run?", a: "Dates are shown on the pricing page and at checkout while it is live." },
    ],
    related: ["/pricing", "/individuals/refer-and-earn", "/deals/easter", "/deals/summer-sale", "/free-sample-test"],
    cta: "individual",
    sourceNote: SRC + ", /individuals/refer-and-earn",
    layout: "feature",
  },
  {
    path: "/deals/anniversary",
    navLabel: "Anniversary",
    title: "MyIQChecker Anniversary Offer",
    metaTitle: "MyIQChecker Anniversary Offer | Celebrate With Us",
    metaDescription:
      "Celebrate the MyIQChecker anniversary with our community. See the anniversary offer at checkout and explore what a picture-based IQ report includes.",
    eyebrow: "Seasonal offer · Anniversary",
    intro:
      "Each year we mark the MyIQChecker anniversary by thanking the people who have taken the test, shared it and given feedback. This page announces the anniversary offer; its exact terms are shown on the pricing page and at checkout while it runs.",
    keyPoints: [
      "A thank-you to individuals and organizations who use MyIQChecker",
      "Anniversary terms appear on the pricing page and at checkout",
      "Returning users can plan a retest under similar conditions",
      "Refer & earn rewards you for bringing friends",
      "Credits never expire",
    ],
    sections: [
      {
        heading: "Why we celebrate",
        paragraphs: [
          "MyIQChecker was built on a simple idea: a picture-based, transparently scored assessment that anyone can take online, with a clear report and fair pricing. The anniversary is our chance to thank the community that has made it work.",
          "Feedback from test-takers and organizations shapes how we improve question calibration, reports and the testing experience.",
        ],
      },
      {
        heading: "For returning test-takers",
        paragraphs: [
          "If you tested in the past, the anniversary is a reasonable moment for a retest. Your earlier report is still in your account, so you can compare results directly. Keep conditions similar for a fair comparison.",
          "Remember that scores naturally vary a little between attempts. Small differences usually reflect conditions rather than real change.",
        ],
      },
      {
        heading: "Sharing the anniversary",
        paragraphs: [
          "Refer & earn gives you bonus credits when a referred friend takes their first paid test. The 3-pack's transferable test is another simple way to bring someone in.",
        ],
        bullets: ["Your earlier reports remain in your account", "Refer & earn bonus credits", "Transferable test in every 3-pack"],
      },
      whatYouGet,
      offerTerms("anniversary"),
    ],
    faqs: [
      { q: "When is the MyIQChecker anniversary?", a: "The campaign dates are shown on the pricing page and at checkout while the anniversary offer runs." },
      { q: "Can I still see my old report?", a: "Yes. Reports stay available in your account." },
      { q: "Is there an anniversary code?", a: "Only if the checkout page asks for one; otherwise campaign pricing is applied as shown." },
    ],
    related: ["/pricing", "/individuals/refer-and-earn", "/deals/founders-day", "/credits"],
    cta: "individual",
    sourceNote: SRC,
    layout: "feature",
  },
  {
    path: "/deals/founders-day",
    navLabel: "Founders' Day",
    title: "Founders' Day Offer",
    metaTitle: "Founders' Day Offer | The Ideas Behind MyIQChecker",
    metaDescription:
      "Founders' Day at MyIQChecker celebrates fair, transparent cognitive testing. Read the principles behind the product and see the live offer at checkout.",
    eyebrow: "Seasonal offer · Founders' Day",
    intro:
      "Founders' Day is when we revisit the principles MyIQChecker was built on: fair questions, transparent scoring and honest pricing. This page announces the Founders' Day offer, with exact terms shown on the pricing page and at checkout while it runs.",
    keyPoints: [
      "Picture-based questions that do not depend on language",
      "A published scoring formula, not a black box",
      "Simple credits instead of subscriptions",
      "Founders' Day terms appear on the pricing page and at checkout",
      "Credits never expire",
    ],
    sections: [
      {
        heading: "Fair questions",
        paragraphs: [
          "The founding idea was that a reasoning test should measure reasoning, not reading ability or cultural knowledge. Picture-based items about shapes, patterns and sequences make that possible across languages and backgrounds.",
          "Questions are sampled across four sub-skills with mixed difficulty bands, so no two attempts are identical.",
        ],
      },
      {
        heading: "Transparent scoring",
        paragraphs: [
          "Many online IQ quizzes never explain how a number is produced. MyIQChecker publishes its formula: results are normalized to a mean of 100 and a standard deviation of 15, with a capped time bonus and accuracy weighted most.",
        ],
      },
      {
        heading: "Honest pricing",
        paragraphs: [
          "Credits replace subscriptions. You pay once, nothing renews automatically, and credits never expire. Failed tests caused by platform issues restore the credit automatically, and unused credits can be refunded under the refund policy.",
        ],
        bullets: ["No subscriptions or auto-renewal", "Credits restored after platform failures", "Refunds for unused credits under policy"],
      },
      whatYouGet,
      offerTerms("Founders' Day"),
    ],
    faqs: [
      { q: "Why credits rather than a subscription?", a: "Most people test occasionally. Credits let you pay only for what you use, with no renewals." },
      { q: "Where are the Founders' Day terms?", a: "On the pricing page and at checkout while the campaign runs." },
      { q: "Is the scoring method public?", a: "Yes. MyIQChecker publishes its scoring formula." },
    ],
    related: ["/pricing", "/credits", "/deals/anniversary", "/free-sample-test"],
    cta: "learn",
    sourceNote: SRC + ", /how-it-works",
    layout: "feature",
  },
  {
    path: "/deals/flash-sale",
    navLabel: "Flash Sale",
    title: "Flash Sale on IQ Test Credits",
    metaTitle: "Flash Sale IQ Test Credits | Short-Window Offers",
    metaDescription:
      "MyIQChecker flash sales are short-window offers on test credits. When one is live, its terms and end time are shown on the pricing page and at checkout.",
    eyebrow: "Seasonal offer · Flash sale",
    intro:
      "Flash sales are short campaigns announced at short notice. When one is live, this page and the pricing page say so, and the exact terms and end time are shown at checkout before you pay.",
    keyPoints: [
      "Short-window offers announced here when running",
      "Terms and end time are shown on the pricing page and at checkout",
      "No need to rush the test itself: credits never expire",
      "Outside a flash sale, regular pricing applies",
      "Local-currency price confirmed before payment",
    ],
    sections: [
      {
        heading: "What a flash sale is",
        paragraphs: [
          "A flash sale is a time-limited campaign that may run for a short period. Unlike seasonal campaigns tied to a calendar date, flash sales are not scheduled in advance on this page.",
          "If no flash sale is live when you visit, regular pricing applies. We do not show countdown timers that are not tied to a real campaign.",
        ],
      },
      {
        heading: "Buy fast, test slowly",
        paragraphs: [
          "The time pressure in a flash sale applies only to the purchase. Your credit never expires, so you do not need to take the test immediately. In fact, you should wait for a calm, rested moment: a rushed test is a less accurate one.",
        ],
        bullets: ["Buy within the sale window", "Test when you are rested and undisturbed", "Your credit and report do not expire"],
      },
      {
        heading: "Avoiding regret purchases",
        paragraphs: [
          "Short windows can push people to buy more than they need. Unused individual credits can be refunded within 30 days under the refund policy, minus a processor fee of about 3%, but the simplest protection is to buy only what you expect to use.",
          "If you are unsure whether the test is for you, take the free sample first.",
        ],
      },
      whatYouGet,
      offerTerms("flash sale"),
    ],
    faqs: [
      { q: "How will I know when a flash sale is live?", a: "It is announced on this page and shown on the pricing page and at checkout while it runs." },
      { q: "Do flash-sale credits expire faster?", a: "No. Individual credits never expire, regardless of when they were bought." },
      { q: "Can I get a refund on flash-sale credits?", a: "Unused credits follow the normal refund policy unless the campaign terms at checkout say otherwise." },
    ],
    related: ["/pricing", "/free-sample-test", "/credits", "/deals/secret-deal"],
    cta: "individual",
    sourceNote: SRC + ", /refund",
    layout: "feature",
  },
  {
    path: "/deals/lifetime-deal",
    navLabel: "Lifetime Deal",
    title: "The MyIQChecker Lifetime Deal, Explained",
    metaTitle: "Lifetime Deal | Lifetime Reports and Credits That Last",
    metaDescription:
      "What lifetime means at MyIQChecker: reports stay in your account and credits never expire. No unlimited-test plan, just value that does not run out.",
    eyebrow: "Seasonal offer · Lifetime deal",
    intro:
      "Many products sell lifetime deals as unlimited access for a single payment. At MyIQChecker, lifetime value is built into every purchase: your reports stay in your account and your credits never expire. This page explains what that means and announces any lifetime-themed campaign.",
    keyPoints: [
      "Every report already has lifetime access in your account",
      "Credits never expire, whenever they were bought",
      "There is no unlimited-tests plan: one credit covers one attempt",
      "Any lifetime-themed campaign terms appear on the pricing page and at checkout",
      "No subscriptions and no auto-renewal",
    ],
    sections: [
      {
        heading: "What lifetime means here",
        paragraphs: [
          "Two things at MyIQChecker never run out. First, once a report is unlocked, it stays available in your account so you can return to it or download it again. Second, credits you buy never expire, so an unused attempt is still there years later.",
          "That is the honest version of a lifetime deal: what you pay for stays yours.",
        ],
      },
      {
        heading: "What it does not mean",
        paragraphs: [
          "There is no plan that gives unlimited tests for one payment. One credit covers one attempt. This is deliberate: frequent repeat testing mostly measures familiarity with the format rather than your reasoning, so unlimited attempts would make results less meaningful.",
        ],
        bullets: ["Not unlimited attempts", "Not a subscription", "One credit, one attempt, one report"],
      },
      {
        heading: "Getting long-term value",
        paragraphs: [
          "If you want results across a longer period, a 3-pack is the closest thing to a long-term bundle: a baseline now, a retest later and one transferable test for someone else. Space attempts months apart and keep conditions similar.",
          "Organizations get the same principle at scale: pool credits never expire and can be used across many hiring rounds.",
        ],
      },
      whatYouGet,
      offerTerms(
        "lifetime-themed",
        "Any campaign run under the lifetime banner is still a credit offer: it does not create unlimited access. Its exact terms are stated on the pricing page and at checkout.",
      ),
    ],
    faqs: [
      { q: "Is there an unlimited lifetime plan?", a: "No. One credit covers one attempt. Lifetime refers to your reports staying in your account and credits never expiring." },
      { q: "Will my report disappear?", a: "No. Unlocked reports remain available in your account." },
      { q: "Do credits ever expire?", a: "No. Individual credits and organization pool credits never expire." },
    ],
    related: ["/pricing", "/credits", "/deals/anniversary", "/for-organizations"],
    cta: "individual",
    sourceNote: SRC,
    layout: "feature",
  },
  {
    path: "/deals/startups-and-small-business",
    navLabel: "Startups & Small Business",
    title: "Startup and Small Business Credits Offer",
    metaTitle: "Startup & Small Business Offer | Org Test Credits",
    metaDescription:
      "Small teams hire carefully. MyIQChecker organization credits never expire and scale with you. See startup and small business offer terms via pricing or sales.",
    eyebrow: "Seasonal offer · Startups and small business",
    intro:
      "Small companies make every hire count, but rarely have budget for heavyweight assessment platforms. This page announces the MyIQChecker startup and small business offer; exact terms are shown on the pricing page or confirmed by sales while it runs.",
    keyPoints: [
      "Organization credit pools that never expire",
      "Buy what you need now and top up as you grow",
      "Language-independent screening for remote and global hires",
      "Unused invites return credits after 8 days",
      "Offer terms confirmed on pricing or by sales",
    ],
    sections: [
      {
        heading: "Why small teams need consistent screening",
        paragraphs: [
          "In a ten-person company, one hire changes the culture and the output of the whole team. A short, consistent cognitive screen gives founders a common reference point across candidates, especially when interviewers are busy doing their actual jobs.",
          "It is not a replacement for interviews or work samples, but it helps structure decisions that would otherwise rest on gut feel.",
        ],
      },
      {
        heading: "Credit pools that suit irregular hiring",
        paragraphs: [
          "Startups hire in bursts: three roles one quarter, none the next. Because pool credits never expire, you can buy a modest pool and draw on it whenever a role opens.",
          "Credits are reserved only when you invite a candidate, and return to the pool if the candidate does not test within 8 days.",
        ],
        bullets: ["No expiry on pool credits", "Split across roles and campaigns", "Reserved on invite, returned if unused after 8 days"],
      },
      {
        heading: "Remote and international hiring",
        paragraphs: [
          "Small companies increasingly hire across borders. Picture-based questions reduce the advantage of native speakers, and candidates take the test online from wherever they are.",
        ],
      },
      {
        heading: "Fair use of results",
        paragraphs: [
          "Tell candidates how the test fits into your process, apply it consistently to everyone for a role, and treat the score as one input. These practices protect candidates and make your decisions easier to explain.",
        ],
      },
      offerTerms(
        "startup and small business",
        "Organization pricing is not published. When this campaign is running, eligibility and terms are confirmed on the pricing page or by the sales team. As your hiring grows, programmes above 500 candidates can request custom pricing.",
      ),
    ],
    faqs: [
      { q: "Who counts as a startup or small business?", a: "Eligibility is stated with the campaign terms on the pricing page or by sales while it runs." },
      { q: "Do we need a subscription?", a: "No. Organizations buy credits into a pool, and pool credits never expire." },
      { q: "Can founders use individual tests instead?", a: "Individuals can buy single tests or 3-packs, but organization pools are designed for inviting and tracking candidates." },
    ],
    related: ["/for-organizations", "/pricing", "/credits", "/deals/back-to-business", "/deals/world-productivity-day"],
    cta: "organization",
    sourceNote: SRC + ", /credits/organization-credit-pools",
    layout: "feature",
  },
  {
    path: "/deals/world-productivity-day",
    navLabel: "World Productivity Day",
    title: "World Productivity Day Offer",
    metaTitle: "World Productivity Day Offer | Cognitive Skills at Work",
    metaDescription:
      "Mark World Productivity Day by understanding the cognitive skills behind good work. Individual and team offers from MyIQChecker, with terms at checkout.",
    eyebrow: "Seasonal offer · World Productivity Day",
    intro:
      "World Productivity Day, marked on 20 June, is a reminder that good work depends on how we think as much as how many hours we put in. This page announces the MyIQChecker World Productivity Day offer for individuals and teams, with exact terms shown on the pricing page and at checkout while it runs.",
    keyPoints: [
      "Understand the reasoning skills behind productive work",
      "Sub-skill breakdown highlights relative strengths",
      "Individual and organization options",
      "Offer terms shown on pricing and at checkout while live",
      "Credits never expire",
    ],
    sections: [
      {
        heading: "Productivity is partly cognitive",
        paragraphs: [
          "Productivity advice usually focuses on tools and schedules. Underneath, much knowledge work relies on pattern recognition, holding information in mind and spotting the rule behind a messy situation. Those are the kinds of skills a reasoning test samples.",
          "Knowing your profile does not make you more productive by itself, but it can help you match tasks to strengths and plan focused time for work that taxes your weaker areas.",
        ],
      },
      {
        heading: "Conditions that help thinking",
        paragraphs: [
          "The same factors that affect a test score affect a working day: sleep, interruptions and multitasking. Taking the test in calm conditions is a small reminder of how much better focused work feels.",
        ],
        bullets: ["Protect blocks of uninterrupted time", "Silence notifications during deep work", "Rest matters as much as effort"],
      },
      {
        heading: "For teams",
        paragraphs: [
          "Organizations can use credit pools for hiring or, with consent, for development programmes that explore cognitive strengths across a team. Aggregate insights can shape training, while individual results stay confidential.",
          "Pool credits never expire, so a World Productivity Day purchase can support initiatives throughout the year.",
        ],
      },
      whatYouGet,
      offerTerms("World Productivity Day"),
    ],
    faqs: [
      { q: "Will knowing my IQ make me more productive?", a: "Not directly. It can help you understand your strengths and plan work accordingly." },
      { q: "Can teams take part?", a: "Yes. Organizations use credit pools that never expire; contact sales for organization terms." },
      { q: "Where are the offer terms?", a: "On the pricing page and at checkout while the campaign runs." },
    ],
    related: ["/for-organizations", "/pricing", "/free-sample-test", "/deals/back-to-business", "/deals/startups-and-small-business"],
    cta: "organization",
    sourceNote: SRC,
    layout: "feature",
  },
  {
    path: "/deals/halloween",
    navLabel: "Halloween",
    title: "Halloween IQ Test Offer",
    metaTitle: "Halloween IQ Test Offer | A Puzzle That Is No Trick",
    metaDescription:
      "Trick or think? Take a picture-based IQ test this Halloween and share one with a friend. See MyIQChecker's Halloween offer terms at checkout.",
    eyebrow: "Seasonal offer · Halloween",
    intro:
      "Halloween is full of tricks, but a fair reasoning test should never be one. This page announces the MyIQChecker Halloween offer, with exact terms shown on the pricing page and at checkout while it runs.",
    keyPoints: [
      "No tricks: transparent scoring and clear pricing",
      "Halloween terms appear on the pricing page and at checkout",
      "Challenge a friend with the 3-pack's transferable test",
      "Free sample test to see the format first",
      "Credits never expire",
    ],
    sections: [
      {
        heading: "Trick or think",
        paragraphs: [
          "Plenty of online IQ quizzes are tricks of their own: flattering scores, hidden subscriptions and paywalls sprung at the end. MyIQChecker aims for the opposite. You see the price before you start, scoring follows a published formula, and nothing renews automatically.",
        ],
        bullets: ["Price shown before payment", "No hidden subscriptions", "Published scoring formula"],
      },
      {
        heading: "A spooky-season challenge",
        paragraphs: [
          "The questions ask you to find hidden rules in sequences and matrices of shapes. Some feel easy, others are genuinely puzzling. If you enjoy escape rooms or mystery games, the format will feel familiar.",
          "Challenge a friend with the transferable test from a 3-pack, then compare sub-skill profiles once you both have your reports.",
        ],
      },
      {
        heading: "Start with a free sample",
        paragraphs: [
          "If you want to see the format before paying, the free trial gives you the question style and a locked preview of your overall score, with no card required.",
        ],
      },
      whatYouGet,
      offerTerms("Halloween"),
    ],
    faqs: [
      { q: "Are there hidden charges?", a: "No. Purchases are one-off, the price is shown at checkout, and nothing renews automatically." },
      { q: "Where can I see the Halloween discount?", a: "On the pricing page and at checkout while the campaign runs." },
      { q: "Can I challenge a friend?", a: "Yes. The 3-pack includes a transferable test." },
    ],
    related: ["/pricing", "/free-sample-test", "/individuals/testing-with-a-friend", "/deals/black-friday"],
    cta: "individual",
    sourceNote: SRC + ", /free-sample-test",
    layout: "feature",
  },
  {
    path: "/deals/secret-deal",
    navLabel: "Secret Deal",
    title: "Invitation-Only Secret Deal",
    metaTitle: "Secret Deal | Invitation and Referral Offers",
    metaDescription:
      "MyIQChecker secret deals are invitation and referral based. Conditions arrive with your invitation and are confirmed at checkout. Here is how they work.",
    eyebrow: "Seasonal offer · Secret deal",
    intro:
      "Some MyIQChecker offers are not advertised publicly; they are shared by invitation or through referrals. This page explains how secret deals work, and the conditions of any specific offer are given with your invitation and confirmed at checkout.",
    keyPoints: [
      "Invitation or referral based, not publicly listed",
      "Conditions are given with the invitation itself",
      "Final terms are confirmed at checkout before payment",
      "Refer & earn is the most reliable way to get invited and rewarded",
      "Without an invitation, regular pricing applies",
    ],
    sections: [
      {
        heading: "How secret deals reach people",
        paragraphs: [
          "Secret deals are sent to specific people: for example, existing users, people referred by a friend or members of a partner community. The invitation itself contains the conditions, such as eligibility and how long it is valid.",
          "If you have not received an invitation, there is no hidden code to search for. Regular pricing applies, and seasonal campaigns are announced openly on their own pages.",
        ],
      },
      {
        heading: "Verifying an invitation",
        paragraphs: [
          "Genuine offers are always confirmed on myiqchecker.com at checkout. Be cautious of messages that ask you to pay on another site or share login details. MyIQChecker will never ask for your password.",
        ],
        bullets: ["Check the link goes to myiqchecker.com", "Confirm the price at checkout before paying", "Never share your password"],
      },
      {
        heading: "Referrals: the open door",
        paragraphs: [
          "Refer & earn is the public side of invitation offers. When a friend you refer takes their first paid test, you earn bonus credits. It is the simplest way to be rewarded for spreading the word.",
          "The 3-pack's transferable test is another way to invite someone directly.",
        ],
      },
      whatYouGet,
      offerTerms(
        "secret deal",
        "For secret deals specifically, the conditions are stated in your invitation and must match what checkout shows. If they differ, checkout is authoritative; contact support before paying.",
      ),
    ],
    faqs: [
      { q: "How do I get a secret deal?", a: "By invitation or referral. The conditions come with the invitation." },
      { q: "Is there a public secret-deal code?", a: "No. Without an invitation, regular pricing applies." },
      { q: "How do I know an invitation is genuine?", a: "It leads to myiqchecker.com and the terms are confirmed at checkout before you pay." },
    ],
    related: ["/individuals/refer-and-earn", "/pricing", "/deals/flash-sale", "/individuals/testing-with-a-friend"],
    cta: "individual",
    sourceNote: SRC + ", /individuals/refer-and-earn",
    layout: "feature",
  },
];
