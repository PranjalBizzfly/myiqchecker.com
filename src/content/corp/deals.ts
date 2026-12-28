import { OFFERS, type OfferSlug } from "../offers";
import { DEALS_PATH } from "../../lib/nav";
import type { CorpPage } from "./types";
import { MORE_DETAILS } from "./deals-more";

const SRC = "/pricing, /credits, /for-organizations, /individuals (regular pricing: $3.99 single test, $9.99 3-pack)";

/** A flip card: `title` on the front, `text` on the back. */
export type OfferCard = { title: string; text: string };
export type OfferPage = CorpPage & { slug: OfferSlug; perk: OfferCard };

/** The Deals & Offers page itself. */
export const DEALS_HUB = {
  path: DEALS_PATH,
  title: "Deals & Offers",
  metaTitle: "Deals and seasonal offers",
  intro:
    "Seasonal campaigns for individuals, teams and small businesses. When a campaign is running, its exact offer and conditions are shown at checkout; otherwise regular pricing applies.",
};

/** Texts shared by every offer page. No invented discounts, codes or dates. */
export const OFFER_COMMON = {
  terms: [
    { title: "Three tests for $9.99", text: "The 3-pack is $9.99 in USD, while three single tests at $3.99 come to $11.97. Your local-currency price is shown at checkout before you pay." },
    { title: "Exact terms before you pay", text: "Any campaign discount, with its dates and conditions, is shown on the pricing page and at checkout while the offer runs. Outside those dates, regular pricing applies." },
    { title: "One-off billing", text: "You pay once per purchase. There is no subscription and nothing renews automatically. No promo code is needed unless the checkout page says otherwise." },
    { title: "Credits never expire", text: "Buy during the offer and use each credit whenever it suits you. One credit covers one test attempt." },
    { title: "Refunds on unused credits", text: "Unused credits can be refunded within 30 days under the refund policy, minus a non-recoverable processor fee of about 3%." },
  ] as OfferCard[],
  steps: [
    { title: "Create your account", text: "Sign up with your email address. You can try the free sample test first; no card is needed." },
    { title: "Choose a single test or a 3-pack", text: "Check the price and any offer terms shown at checkout, then pay once. The credits appear in your account." },
    { title: "Take the test or give one away", text: "Use a credit when you have 20 quiet minutes, or transfer one test from the 3-pack to someone else." },
  ] as OfferCard[],
  plans: { single: { label: "Single test" }, pack: { label: "3-pack" }, included: { label: "Included" }, notIncluded: { label: "Not included" } },
  compare: [
    { label: "Full 10-page report for each test", single: true, pack: true },
    { label: "Credits that never expire", single: true, pack: true },
    { label: "One test you can transfer to someone else", single: false, pack: true },
    { label: "A spare credit for a later retest", single: false, pack: true },
  ],
};

export type OfferDetails = Omit<OfferPage, "path" | "navLabel" | "title" | "slug">;

/** The page texts of each offer. Name, title and dates come from ../offers. */
const DETAILS: Record<OfferSlug, OfferDetails> = {
  ...MORE_DETAILS,
  christmas_offer: {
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
    perk: { title: "Digital and instant: no shipping deadlines to worry about", text: "Because the gift is digital, it also avoids the usual December shipping cut-offs. You can buy on Christmas Eve and still give it on the day." },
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
    ],
    faqs: [
      { q: "Can I send a test as a Christmas gift?", a: "Yes. The 3-pack includes one transferable test you can give to another person." },
      { q: "Does the gift expire?", a: "No. Individual credits never expire, so the recipient can take the test whenever suits them." },
      { q: "Where are the Christmas offer terms?", a: "On the pricing page and at checkout while the campaign runs. Otherwise regular pricing applies." },
    ],
    cta: "individual",
    sourceNote: SRC + ", /credits/transferring-credits-to-a-friend",
    layout: "feature",
  },
  boxing_day_offer: {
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
    perk: { title: "A late gift: send a transferable test to someone you missed", text: "If you forgot someone before Christmas, a transferable test from a 3-pack is a gift you can send instantly. And if you received a test as a gift, this is a good week to use it, though there is no deadline because credits never expire." },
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
    ],
    faqs: [
      { q: "Is the Boxing Day offer the same as the Christmas one?", a: "Each campaign's terms are set separately and shown on the pricing page and at checkout while it runs." },
      { q: "I received a test as a gift. When must I use it?", a: "Whenever you like. Individual credits never expire." },
      { q: "Can I buy a gift after Christmas?", a: "Yes. A 3-pack includes a transferable test you can send at any time." },
    ],
    cta: "individual",
    sourceNote: SRC,
    layout: "feature",
  },
  year_end_clearance: {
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
    perk: { title: "Organizations can add to a credit pool before the budget year closes", text: "Credits are reserved only when a candidate is invited, and return to the pool if the candidate does not take the test within 8 days. Pool credits never expire." },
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
    ],
    faqs: [
      { q: "Do year-end credits expire at the end of next year?", a: "No. Individual and organization pool credits never expire." },
      { q: "Can my company invoice credits before year-end?", a: "Organizations buy credits in bulk into a pool. Contact sales for purchasing details, especially for programmes above 500 candidates." },
      { q: "Where are the year-end terms?", a: "On the pricing page and at checkout while the campaign runs." },
    ],
    cta: "organization",
    sourceNote: SRC + ", /credits/organization-credit-pools",
    layout: "feature",
  },
  new_year_offer: {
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
    perk: { title: "Use a 3-pack for a mid-year retest under similar conditions", text: "If you want to compare later in the year, plan the retest now. Choose a similar time of day, the same device and a period when you are rested. The 3-pack covers a January attempt and a later retest, with a third test you can give to someone joining your resolution." },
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
    ],
    faqs: [
      { q: "Will practising raise my score?", a: "Familiarity with the format can shift scores a little, but measured reasoning is fairly stable in adults. Use the report to understand your profile rather than to chase a number." },
      { q: "How do I get the New Year offer?", a: "When it is running, its terms are shown on the pricing page and at checkout. Otherwise regular pricing applies." },
      { q: "Can I use the retest credit next year?", a: "Yes. Individual credits never expire." },
    ],
    cta: "individual",
    sourceNote: SRC,
    layout: "feature",
  },
  valentines_day_offer: {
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
    perk: { title: "Gift a test to your partner with the 3-pack's transferable test", text: "Buy a 3-pack, transfer one credit to your partner, and each take the test from your own account. You keep the third credit for a later retest or for a friend." },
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
    ],
    faqs: [
      { q: "Can I buy a test for my partner?", a: "Yes. The 3-pack includes a transferable test you can send to them." },
      { q: "Will my partner see my score?", a: "Only if you choose to share your report." },
      { q: "Where are the Valentine's terms?", a: "On the pricing page and at checkout while the campaign runs. Otherwise regular pricing applies." },
    ],
    cta: "individual",
    sourceNote: SRC + ", /individuals/testing-with-a-friend",
    layout: "feature",
  },
  easter_offer: {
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
    perk: { title: "Start free with the sample test", text: "If you are not sure whether the format suits you, start with the free trial. It shows the question style and gives a locked preview of your overall score, with no card needed." },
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
    ],
    faqs: [
      { q: "Is the test suitable for children?", a: "MyIQChecker is designed for adults. Check the site's terms for age requirements before giving a test to a younger family member." },
      { q: "Where can I see the Easter discount?", a: "On the pricing page and at checkout while the campaign runs." },
      { q: "Can I try before buying?", a: "Yes. The free sample test shows the format and a locked preview of your score." },
    ],
    cta: "individual",
    sourceNote: SRC + ", /free-sample-test",
    layout: "feature",
  },
};

export const pages: OfferPage[] = OFFERS.map((o) => ({ ...DETAILS[o.slug], slug: o.slug, path: o.href, navLabel: o.name, title: o.title }));
