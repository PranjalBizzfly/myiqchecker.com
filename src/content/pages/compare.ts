import type { ContentPage } from "../types";

export const pages: ContentPage[] = [
  {
    slug: "myiqchecker-vs-other-iq-tests",
    title: "MyIQChecker compared with other kinds of IQ tests",
    metaTitle: "Online IQ Test Compared: Classic vs Quick Web Tests",
    metaDescription:
      "How a picture-based online IQ test with published scoring compares with classic supervised IQ assessments and quick web quizzes, and when each one fits.",
    eyebrow: "Comparison",
    intro:
      "People who want to know about their reasoning skills usually choose between three options: a classic supervised IQ assessment, a quick free web quiz, or a structured online test like MyIQChecker. Each is built for a different job. This page sets them side by side in general terms, without naming any provider.",
    layout: "article",
    keyPoints: [
      "Classic supervised assessments are given by trained professionals and are the right choice for clinical, educational or legal questions.",
      "Quick web quizzes are fast and free but rarely explain how a score is produced.",
      "MyIQChecker sits in between: picture-based items, a published scoring formula and a 10-page report, without any clinical claims.",
      "No online test replaces a professional assessment.",
    ],
    sections: [
      {
        heading: "Classic supervised IQ assessments",
        paragraphs: [
          "Classic IQ tests are usually given one to one by a psychologist or another qualified examiner. They often include several subtests, such as verbal, numerical and spatial tasks, and are scored against carefully collected norm groups. Because a trained person watches the session, they can also take into account things like fatigue, anxiety or misunderstanding the instructions.",
          "These assessments are the right route when the result will feed into a diagnosis, an educational plan or another important decision. They take longer, cost more and often need an appointment, and that is a fair price for that level of care.",
        ],
      },
      {
        heading: "Quick web quizzes",
        paragraphs: [
          "Many free IQ quizzes online take a few minutes and produce a number at the end. They can be fun, but most don't say how questions were chosen, how the score is calculated or what the number is compared against. Some ask for an email or payment only after you have answered everything.",
          "Without a published method, there is no way to tell what the number means, so it's best to treat these results as entertainment.",
        ],
      },
      {
        heading: "Where MyIQChecker fits",
        paragraphs: [
          "MyIQChecker is an online test that you take on your own. It uses picture-based questions that don't depend on language, and it reports four sub-skills: pattern recognition, abstract reasoning, symmetry and visual sequencing. The scoring formula is published on the science page. Scores are normalized to a mean of 100 and a standard deviation of 15, and reported on a 40 to 200 scale.",
        ],
        bullets: [
          "Free 20-question trial in 20 minutes, no card needed",
          "Pay per test with no subscription; local-currency prices shown at checkout",
          "10-page PDF report with lifetime access",
          "Retakes draw fresh randomized questions, and attempts can be compared side by side",
        ],
      },
      {
        heading: "What none of the online options can do",
        paragraphs: [
          "A MyIQChecker report is for information only and is not a clinical assessment. It can't diagnose a learning difference, support a legal case or replace an evaluation by a qualified professional. IQ is one signal among many. It doesn't measure creativity, social skills, motivation or domain knowledge, and a single attempt can be affected by tiredness, stress or a poor connection.",
          "If you need a formal answer, speak to a licensed professional. If you want a structured, transparent look at your visual reasoning, an online test with a published method is a sensible place to start.",
        ],
      },
    ],
    faqs: [
      { q: "Is an online IQ test as accurate as a supervised one?", a: "They serve different purposes. A supervised assessment by a qualified professional is the right choice for clinical, educational or legal questions. An online test gives an informational view of your visual reasoning." },
      { q: "How can I tell whether an online test is trustworthy?", a: "Look for a published scoring method, a stated scale, clear limits, honest pricing and a privacy policy. MyIQChecker publishes its formula on the science page." },
      { q: "Can I try MyIQChecker without paying?", a: "Yes. The free trial is 20 picture-based questions in 20 minutes, with no card needed, and ends with a locked overall-score preview." },
      { q: "What does a full test cost?", a: "On the for-individuals page, a single test is $3.99 and a 3-pack is $9.99. Local-currency prices are shown at checkout, and the live pricing page is authoritative." },
    ],
    related: ["/platform/scoring-formula", "/platform/what-the-test-does-not-measure", "/science", "/free-sample-test"],
    cta: "individual",
    sourceNote:
      "Product facts from /science, /for-individuals and /sample-report. Descriptions of the classic and quick-web categories are general knowledge. The audit has no comparison table, so no competitor data is used.",
  },
];
