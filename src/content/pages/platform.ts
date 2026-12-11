import type { ContentPage } from "../types";

const SCIENCE = "/science, /for-individuals and /how-it-works";

export const pages: ContentPage[] = [
  {
    slug: "picture-based-questions",
    title: "Picture-based questions that don't depend on language",
    metaTitle: "Picture-Based IQ Questions Without Language Barriers",
    metaDescription:
      "Why MyIQChecker uses picture-based questions: less reliance on vocabulary, reading speed or a first language, so the test focuses on visual reasoning.",
    eyebrow: "Question design",
    intro:
      "Every MyIQChecker question is built from shapes, figures and visual arrangements rather than words. That design choice keeps the focus on how you reason, not on how well you read a particular language.",
    layout: "feature",
    keyPoints: [
      "All questions are picture-based",
      "Little reading needed to answer an item",
      "Covers four visual sub-skills",
      "Reports are currently available in English",
    ],
    sections: [
      {
        heading: "Why pictures instead of words",
        paragraphs: [
          "Many traditional reasoning tests mix verbal items, such as analogies and vocabulary, with non-verbal ones. Verbal items work well when everyone taking the test shares the same language and schooling. When test-takers come from many countries, though, a vocabulary question can end up measuring familiarity with a language as much as reasoning ability.",
          "Picture-based items reduce that problem. A sequence of shapes or a grid with a missing piece can be understood by someone in Bengaluru, Berlin or Dubai without translation. This tradition of non-verbal reasoning items goes back to the matrix-style tests Raven described in 1936, one of the references cited on the science page.",
        ],
      },
      {
        heading: "What language independence does and doesn't mean",
        paragraphs: [
          "Language independence means the content of each question doesn't rely on words. It doesn't mean culture has no effect at all. Familiarity with puzzles, time pressure and on-screen tests can still play a part, which is one reason MyIQChecker runs fairness reviews and retires items that behave differently across regions and languages.",
          "Instructions, the website and the 10-page report are currently in English. The site says more languages are coming, but for now you should be comfortable reading short English instructions before you start.",
        ],
      },
      {
        heading: "Four skills, one visual format",
        paragraphs: [
          "Using the same visual format, the test samples four sub-skills: pattern recognition, abstract reasoning, symmetry and visual sequencing. Each is reported separately in your report on a band from 0 to 4, so you can see which kinds of visual problems came most easily to you.",
        ],
        bullets: [
          "Pattern recognition: spotting the rule that repeats",
          "Abstract reasoning: working with relationships between figures",
          "Symmetry: judging balance, reflection and rotation",
          "Visual sequencing: predicting what comes next",
        ],
      },
      {
        heading: "Trying it before you pay",
        paragraphs: [
          "The free trial uses the same picture-based format: 20 questions in 20 minutes with no card needed. It ends with a locked preview of your overall score, so you can see what the questions feel like before deciding on a full test.",
        ],
      },
      {
        heading: "How to approach a picture-based item",
        paragraphs: [
          "Visual items reward a methodical approach. Start by describing to yourself what you can see: how many shapes there are, which way they face, what is shaded and what is empty. Then ask what changes between figures and what stays the same. Only once you have a candidate rule is it worth looking at the answer options, because reading the options too early can pull you toward an attractive but wrong choice.",
          "If two options both seem to fit, go back to the figures and look for the one detail that tells them apart. This habit of checking a rule against every part of the image is useful across all four sub-skills, and it costs very little time once it becomes routine.",
        ],
      },
    ],
    faqs: [
      { q: "Do I need good English to take the test?", a: "The questions themselves are visual, so they don't depend on vocabulary. The instructions, website and report are currently in English, so you need to be able to read short English instructions." },
      { q: "Are there any number or word puzzles?", a: "No. Every item is picture-based and covers one of four visual sub-skills: pattern recognition, abstract reasoning, symmetry or visual sequencing." },
      { q: "Can I see example questions first?", a: "Yes. The free trial gives you 20 picture-based questions in 20 minutes, with no card needed, and ends with a locked preview of your overall score." },
    ],
    related: ["/platform/pattern-recognition", "/platform/fairness-review", "/free-sample-test", "/science"],
    cta: "individual",
    sourceNote: `Product facts from ${SCIENCE}, plus the site footer ("Reports available in English. More languages coming."). Background on non-verbal items is educational.`,
  },
  {
    slug: "pattern-recognition",
    title: "Pattern recognition on MyIQChecker",
    metaTitle: "Pattern Recognition Sub-Skill: What the Test Looks At",
    metaDescription:
      "What pattern recognition means in a picture-based IQ test, how MyIQChecker reports it on a 0 to 4 band, and how to read that band in your report.",
    eyebrow: "Sub-skill",
    intro:
      "Pattern recognition is the first of the four sub-skills MyIQChecker reports. It is about noticing regularities in visual material, the repeating rule hidden in a set of figures, and using that rule to choose the right answer.",
    layout: "article",
    sections: [
      {
        heading: "What pattern recognition means",
        paragraphs: [
          "In psychology, pattern recognition broadly describes the ability to detect structure: repetition, alternation, grouping or progression. In a visual test, that might mean noticing that a shape gains one side in each step, that colours alternate along a row, or that one element stays fixed while another moves.",
          "It is closely linked to what researchers call fluid reasoning, the capacity to solve new problems without relying on learned facts. Cattell's 1971 work on fluid and crystallized intelligence, cited on the science page, is a classic reference for this distinction.",
        ],
      },
      {
        heading: "How it appears in the test",
        paragraphs: [
          "MyIQChecker selects a balanced sample of items across its four sub-skills, so pattern recognition questions are mixed in with the others rather than grouped in a single block. Difficulty bands are mixed too, so you may meet an easy pattern item right after a hard one.",
          "Every item is picture-based. You don't need to know any particular vocabulary or mathematical notation to answer, only to look carefully and test your idea against all the figures shown.",
        ],
      },
      {
        heading: "How it is reported",
        paragraphs: [
          "Your report gives pattern recognition its own band from 0 to 4 in the sub-skill breakdown, alongside your overall IQ score. The band describes how you did on this group of items relative to the rest of your performance and to the norms. It isn't a separate IQ score.",
          "A high band suggests you picked up visual rules quickly on this attempt. A lower band simply shows where the test found more difficulty. It isn't a judgement of your ability in daily life or at work.",
        ],
      },
      {
        heading: "Reading the result sensibly",
        paragraphs: [
          "Sub-skill bands are based on fewer questions than the overall score, so they move around more from one attempt to the next. If you retake the test, you'll get fresh questions and can compare attempts side by side to see whether a pattern holds.",
        ],
        bullets: [
          "Look at trends across attempts, not one band",
          "Remember that fatigue and distractions affect results",
          "Use the band as a prompt for reflection, not a label",
        ],
      },
      {
        heading: "Everyday pattern habits",
        paragraphs: [
          "Pattern recognition isn't something that only happens on tests. People use it when they notice a recurring problem in a spreadsheet, a rhythm in music or a familiar layout on a new website. Activities like logic puzzles, tiling games or drawing repeated designs exercise the same habit of looking for structure. They won't guarantee a particular score, but they make the format of visual reasoning items feel less unfamiliar, which can reduce anxiety on test day.",
        ],
      },
    ],
    faqs: [
      { q: "Is pattern recognition the same as IQ?", a: "No. It's one of four sub-skills that feed into the overall score. Your report shows it as its own band from 0 to 4, next to the composite IQ." },
      { q: "Can I practise pattern recognition?", a: "General puzzle practice can make the format feel familiar. Retakes always use fresh randomized questions, so memorizing items isn't possible or useful." },
      { q: "Why did my band change between attempts?", a: "Sub-skill bands rest on fewer items than the overall score, so they vary more. Fresh questions, conditions on the day and quarterly norm updates can all play a part." },
    ],
    related: ["/platform/abstract-reasoning", "/platform/compare-attempts", "/sample-report"],
    cta: "individual",
    sourceNote: `Sub-skill list and 0-4 banding from ${SCIENCE}. Explanation of pattern recognition is educational.`,
  },
  {
    slug: "abstract-reasoning",
    title: "Abstract reasoning on MyIQChecker",
    metaTitle: "Abstract Reasoning Sub-Skill in a Visual IQ Test",
    metaDescription:
      "How MyIQChecker looks at abstract reasoning with picture-based items, what the skill involves, and how the 0 to 4 band in your report should be read.",
    eyebrow: "Sub-skill",
    intro:
      "Abstract reasoning is about working with relationships rather than surface features. On MyIQChecker it's one of four sub-skills, tested entirely with visual figures and reported on its own band from 0 to 4.",
    layout: "article",
    sections: [
      {
        heading: "Relationships, not appearances",
        paragraphs: [
          "Two figures can look very different yet follow the same rule, while two that look alike can follow different rules. Abstract reasoning is the ability to look past appearance and grasp the relationship: what changes, what stays constant and how the parts relate to the whole.",
          "Psychologists often treat this as a core part of general reasoning because it transfers across situations. The same habit of asking \"what is the underlying rule?\" helps with unfamiliar puzzles, new software or a new kind of problem at work.",
        ],
      },
      {
        heading: "How the items work",
        paragraphs: [
          "Abstract reasoning items on MyIQChecker show figures connected by a rule you have to infer. Some combine two rules at once, which is one way difficulty is raised. Questions are drawn from a calibrated bank, and the difficulty of each item is estimated from historical attempts.",
          "Because the items are visual, there are no word definitions to memorize. What matters is careful comparison and the willingness to test more than one idea before committing to an answer.",
        ],
      },
      {
        heading: "Pattern recognition versus abstract reasoning",
        paragraphs: [
          "The two skills overlap, and that's normal. Pattern recognition leans toward spotting a regularity. Abstract reasoning leans toward understanding and applying a relationship, sometimes in a new context. Reporting them separately gives a little more detail than a single overall number would.",
        ],
      },
      {
        heading: "Making sense of your band",
        paragraphs: [
          "The report places abstract reasoning on a band from 0 to 4 next to the other sub-skills. Treat it as one view of how you did on this attempt. A band from one session says nothing about your potential, your education or your value at work.",
        ],
        bullets: [
          "Compare bands across attempts before drawing conclusions",
          "Consider conditions on the day: sleep, stress, interruptions",
          "Remember that IQ doesn't measure creativity or motivation",
        ],
      },
      {
        heading: "Strategies that tend to help",
        paragraphs: [
          "When an abstract item looks confusing, break it down. List each feature that could carry a rule, such as number, size, position, orientation and shading, and check them one at a time. Many hard items combine two simple rules, and spotting the first often makes the second obvious.",
          "It also helps to predict the answer before looking at the options. If your prediction matches one option exactly, that is good evidence. If none match, a rule is probably missing, and it is worth looking again at the feature you set aside. If you're still stuck after a reasonable effort, make your best choice and move on, since difficulty bands are mixed and an easier item may be next.",
        ],
      },
    ],
    faqs: [
      { q: "Does abstract reasoning need maths knowledge?", a: "No. The items are visual figures. They ask you to infer relationships, not to calculate or recall formulas." },
      { q: "What does a band of 0 to 4 mean?", a: "It's a simple scale for how you did on that sub-skill in that attempt. A higher band shows a relative strength. It isn't a separate IQ score." },
      { q: "Is a low band a cause for concern?", a: "Not on its own. The report is informational, not clinical, and one attempt can be affected by fatigue, stress or a poor connection. If you have real concerns, speak to a qualified professional." },
    ],
    related: ["/platform/pattern-recognition", "/platform/symmetry", "/platform/what-the-test-does-not-measure"],
    cta: "individual",
    sourceNote: `Sub-skill list, banding and calibration facts from ${SCIENCE}. Description of abstract reasoning is educational.`,
  },
  {
    slug: "symmetry",
    title: "Symmetry on MyIQChecker",
    metaTitle: "Symmetry Sub-Skill: Spatial Balance in an IQ Test",
    metaDescription:
      "What the symmetry sub-skill covers on MyIQChecker: reflection, rotation and visual balance, tested with picture-based items and reported on a 0 to 4 band.",
    eyebrow: "Sub-skill",
    intro:
      "Symmetry items ask you to judge how figures mirror, rotate or balance one another. It is the most spatial of MyIQChecker's four sub-skills, and it gets its own band in the report.",
    layout: "feature",
    keyPoints: [
      "Covers reflection, rotation and balance",
      "Tested with picture-based items only",
      "Reported as a 0 to 4 band",
      "Mixed in with other sub-skills during the test",
    ],
    sections: [
      {
        heading: "What symmetry tasks involve",
        paragraphs: [
          "In general terms, symmetry tasks ask whether one part of an image matches another after a transformation: a mirror flip across a line, a turn around a point, or a repeat at regular intervals. A typical question might show half a design and ask which option completes it correctly, or show a figure and ask which choice is its rotated version.",
          "These tasks draw on mental imagery, the ability to hold a shape in mind and transform it. People who work with maps, diagrams, design or mechanical parts often use this skill every day, but it can be practised by anyone.",
        ],
      },
      {
        heading: "Why it is reported separately",
        paragraphs: [
          "Spatial ability is often discussed as its own strand of intelligence, partly separate from verbal and numerical reasoning. Giving symmetry its own band lets you see whether spatial transformation questions were a relative strength or a relative challenge compared with the other three sub-skills.",
        ],
      },
      {
        heading: "Common pitfalls",
        paragraphs: [
          "The most common mistake on symmetry items is confusing a reflection with a rotation, since the two can look alike at a glance. Another is checking only the outline of a figure and missing an inner detail that breaks the symmetry. Slowing down enough to check every element usually helps more than rushing.",
          "Time still counts through a bounded time bonus, so the aim is steady, careful work rather than either rushing or overthinking.",
        ],
      },
      {
        heading: "Reading your symmetry band",
        paragraphs: [
          "Your band from 0 to 4 reflects this attempt only. Sub-skill bands rest on fewer questions than the composite score, so expect some variation between attempts. Retakes use fresh randomized questions, which makes comparisons over time more informative than repeating the same items would be.",
        ],
      },
      {
        heading: "Building spatial confidence",
        paragraphs: [
          "Spatial skills respond to familiarity. Activities such as assembling flat-pack furniture from diagrams, reading maps, sketching objects from different angles or playing block-rotation puzzles all involve the mental transformations that symmetry items use. None of them is a shortcut to a higher score, and the test doesn't require any special preparation, but people who rarely work with shapes sometimes find the first few items feel strange.",
          "The free trial is a low-pressure way to get used to the format before a full test. It has 20 picture-based questions in 20 minutes, with no card needed.",
        ],
      },
    ],
    faqs: [
      { q: "What's the difference between reflection and rotation?", a: "A reflection flips a figure across a line, like a mirror, and reverses its left-right order. A rotation turns it around a point without flipping it. Checking an asymmetric detail is the quickest way to tell them apart." },
      { q: "Is symmetry tested on its own?", a: "Symmetry items are mixed in with the other three sub-skills during the test, then reported as their own band from 0 to 4." },
      { q: "Do I need special preparation?", a: "No. A quiet space, a stable connection and a rested mind matter more than any preparation." },
    ],
    related: ["/platform/visual-sequencing", "/platform/time-bonus", "/platform/retakes-with-fresh-questions"],
    cta: "individual",
    sourceNote: `Sub-skill list and banding from ${SCIENCE}. Description of symmetry tasks is educational.`,
  },
  {
    slug: "visual-sequencing",
    title: "Visual sequencing on MyIQChecker",
    metaTitle: "Visual Sequencing Sub-Skill: Predicting the Next Step",
    metaDescription:
      "Visual sequencing on MyIQChecker asks you to follow how figures change step by step and predict what comes next. Here is what it covers and how it is reported.",
    eyebrow: "Sub-skill",
    intro:
      "Visual sequencing is about order and change over steps. You follow how a figure develops across a series and work out the next step, or the missing one. It's the fourth of MyIQChecker's sub-skills.",
    layout: "article",
    sections: [
      {
        heading: "Following change across steps",
        paragraphs: [
          "A sequence item shows a series of images in which something changes from one to the next: a dot moves round a square, lines are added, a shape grows or shrinks. Your task is to find the rule of change and apply it once more. Harder items may combine two changes running at different speeds.",
          "This draws on working memory as well as reasoning, since you need to keep track of several changes while checking the answer options.",
        ],
      },
      {
        heading: "How it differs from pattern recognition",
        paragraphs: [
          "Pattern recognition is about finding a regularity anywhere in a set of figures. Visual sequencing focuses on the order of steps and the direction of change. In practice the two overlap, and good habits for one usually help the other.",
        ],
      },
      {
        heading: "A practical approach",
        paragraphs: [
          "Many people find it helps to track one feature at a time: first position, then number, then shading. Once each feature has a rule, combine them and check the result against every option. If two options look right, look for the single detail that separates them.",
        ],
        bullets: [
          "Isolate each changing feature",
          "Check whether changes repeat in cycles",
          "Confirm your answer against the whole series",
        ],
      },
      {
        heading: "In your report",
        paragraphs: [
          "Visual sequencing appears as a band from 0 to 4 in the sub-skill breakdown of the 10-page report, next to pattern recognition, abstract reasoning and symmetry. Together the four bands give a rough profile of your visual reasoning on that attempt.",
          "A profile isn't a diagnosis and doesn't predict how well you'll do at a particular job or course. It's an informational view of a narrow set of reasoning tasks, measured on one day under the conditions you had.",
        ],
      },
      {
        heading: "Why sequences can feel hard",
        paragraphs: [
          "Sequences with one change are usually quick to solve. Difficulty rises when several features change at once, especially if they follow different cycles, for example a shape that rotates every step while a dot moves only every second step. Working memory then has to hold more than one rule, which is where many errors creep in.",
          "Holding everything in mind is part of the task, so the best support is a calm environment. Choose a quiet place, close other tabs and silence notifications before you begin. Answers save automatically, so you can concentrate on the items rather than on your progress.",
        ],
      },
      {
        heading: "What to do after your result",
        paragraphs: [
          "If visual sequencing was a relative strength, it's simply one part of your profile worth noticing. If it was lower, check the conditions first: were you tired, interrupted or rushed? A retake with fresh questions after some rest is the fairest way to see whether the band holds. In either case, read it alongside the other three bands and the overall score rather than on its own.",
        ],
      },
    ],
    faqs: [
      { q: "Can I use paper to track the sequence?", a: "The honest-use rules ask you to work alone with no outside aids, so plan to work things out in your head." },
      { q: "Are sequence items harder than the others?", a: "Not as a group. Difficulty bands are mixed across all four sub-skills, and each item's difficulty is calibrated on historical attempts." },
      { q: "Where do I see my sequencing result?", a: "In the sub-skill breakdown of your 10-page report, as a band from 0 to 4." },
    ],
    related: ["/platform/symmetry", "/platform/ten-page-report", "/sample-report"],
    cta: "individual",
    sourceNote: `Sub-skill list and banding from ${SCIENCE} and /sample-report. Description of sequencing tasks is educational.`,
  },
  {
    slug: "item-selection-and-difficulty",
    title: "How questions are selected and calibrated",
    metaTitle: "Item Selection and Difficulty Calibration Explained",
    metaDescription:
      "How MyIQChecker builds each test: a balanced sample across four sub-skills, difficulty calibrated on historical attempts, and mixed difficulty bands.",
    eyebrow: "Method",
    intro:
      "Each MyIQChecker test is put together from a bank of picture-based items, following a few published rules. Knowing them helps explain why two attempts never look the same and why an easy question can follow a hard one.",
    layout: "steps",
    steps: [
      {
        title: "Balance the sub-skills",
        text: "Items are sampled so pattern recognition, abstract reasoning, symmetry and visual sequencing are all represented in a balanced way.",
      },
      {
        title: "Use calibrated difficulty",
        text: "The difficulty of each item is estimated from historical attempts, based on how test-takers have actually answered it.",
      },
      {
        title: "Mix the difficulty bands",
        text: "Easy, medium and hard items are mixed rather than arranged from easiest to hardest.",
      },
      {
        title: "Randomize for every attempt",
        text: "Retakes draw fresh randomized questions, so each attempt is a new sample from the bank.",
      },
    ],
    sections: [
      {
        heading: "Why a balanced sample matters",
        paragraphs: [
          "If a test leaned heavily toward one kind of item, someone who happened to be strong in that one area would get an inflated overall score. Balancing items across the four sub-skills gives each area a fair share of the composite and makes the sub-skill breakdown more meaningful.",
        ],
      },
      {
        heading: "What calibration means",
        paragraphs: [
          "In test design, calibration means estimating how hard an item really is from response data rather than from the designer's guess. An item that most people get right is easy, and one that few get right is hard. MyIQChecker says its item difficulties are calibrated on historical attempts.",
          "Calibration also helps catch problem items. An item that behaves oddly, for example one answered differently across regions or languages, can be flagged for review. Items flagged in fairness reviews are retired.",
        ],
      },
      {
        heading: "Why difficulty is mixed",
        paragraphs: [
          "Mixing difficulty bands means you won't hit a wall of hard questions at the end when you're most tired. It also means a hard item isn't a sign that you're doing well or badly. If you get stuck, it's usually best to make your best choice and move on.",
        ],
      },
      {
        heading: "Targets, stated as targets",
        paragraphs: [
          "The science page lists reliability targets for the test: Cronbach's alpha of at least 0.85 per sub-skill and a 30-day test-retest correlation of at least 0.80. These are design goals, not published results, and they should be read that way.",
        ],
      },
      {
        heading: "What this means on test day",
        paragraphs: [
          "In practice, the selection rules mean that no two attempts are identical, that you will meet all four kinds of item, and that hard questions are scattered through the test. It is normal to feel unsure on several items, and that feeling doesn't tell you how well the attempt is going overall.",
          "The references cited on the science page, Raven (1936), Cattell (1971) and Flynn (1987), give the background to this approach: non-verbal matrix-style items, the idea of fluid reasoning, and the need to keep norms current.",
        ],
      },
    ],
    faqs: [
      { q: "Does the test get harder as I answer correctly?", a: "The published method describes a balanced, mixed-difficulty sample. It doesn't describe questions adapting to your answers, so expect easy and hard items throughout." },
      { q: "Will I ever see the same question twice?", a: "Each attempt draws fresh randomized questions, so retakes aren't a repeat of your earlier test." },
      { q: "Are the reliability figures proven results?", a: "No. Alpha of 0.85 or more per sub-skill and a 30-day test-retest correlation of 0.80 or more are stated as targets, not published results." },
    ],
    related: ["/platform/fairness-review", "/platform/scoring-formula", "/platform/retakes-with-fresh-questions", "/science"],
    cta: "learn",
    sourceNote: "Item selection rules, calibration and validity targets from /science. Explanation of calibration is educational.",
  },
  {
    slug: "scoring-formula",
    title: "The published scoring formula",
    metaTitle: "How Your IQ Score Is Calculated: The Formula",
    metaDescription:
      "MyIQChecker publishes its scoring formula. Here is each step, from raw accuracy and time bonus to the final IQ value on a 40 to 200 scale, explained plainly.",
    eyebrow: "Scoring",
    intro:
      "Many online IQ tests produce a number without saying how they got it. MyIQChecker publishes its formula on the science page. Here it is step by step, in plain language.",
    layout: "steps",
    steps: [
      {
        title: "Raw accuracy",
        text: "rawAccuracy = correct / total. This is the share of questions you answered correctly.",
      },
      {
        title: "Time bonus",
        text: "timeBonus = clamp(1 + (expected - actual) / expected, 0.7, 1.3). Finishing faster than expected raises it, slower lowers it, and it never goes outside 0.7 to 1.3.",
      },
      {
        title: "Raw IQ",
        text: "iqRaw = 100 + ((rawAccuracy - 0.5) / 0.15) x 15 x timeBonus. Accuracy is centred on 50% and scaled to the familiar IQ metric.",
      },
      {
        title: "Final score",
        text: "iq = round(clamp(iqRaw, 40, 200)). The result is kept within 40 to 200 and rounded to a whole number.",
      },
    ],
    sections: [
      {
        heading: "Reading the formula",
        paragraphs: [
          "The core idea is simple. A test-taker who answers half the questions correctly lands at 100, the mean. Every 15 percentage points of accuracy above or below 50% moves the score by roughly 15 IQ points, one standard deviation, before the time bonus is applied. The time bonus then scales that distance from the mean up or down within fixed limits.",
        ],
      },
      {
        heading: "Worked examples",
        paragraphs: [
          "These examples use the published formula with illustrative numbers. They aren't statistics about real test-takers.",
        ],
        bullets: [
          "80% correct, time as expected (bonus 1.0): 100 + 2 x 15 = 130",
          "80% correct, fast (bonus 1.3): 100 + 2 x 15 x 1.3 = 139",
          "80% correct, slow (bonus 0.7): 100 + 2 x 15 x 0.7 = 121",
          "50% correct, any time: 100",
        ],
      },
      {
        heading: "A detail worth noticing",
        paragraphs: [
          "Because the time bonus multiplies the distance from the halfway mark, speed only helps when more than half the answers are correct. Below that point, a larger multiplier pushes the score further below 100. In other words, rushing through questions you're guessing at doesn't pay. Accuracy comes first.",
        ],
      },
      {
        heading: "Why publish it",
        paragraphs: [
          "Publishing the formula lets anyone check how a score was produced and makes it clear that the result comes from a fixed rule, not a hidden adjustment. Norms behind the scale are refreshed every quarter, as described separately.",
        ],
      },
      {
        heading: "From number to report",
        paragraphs: [
          "The formula produces your overall IQ value, but the report adds context around it. It shows your percentile, your position on the bell curve, a band from 0 to 4 for each sub-skill, a geographic benchmark and a written summary. Together these explain more than the number alone.",
          "Remember that the result describes one attempt under the conditions on that day. Fatigue, stress or a poor connection can lower it, and retakes with fresh questions let you check whether a result is typical for you.",
        ],
      },
    ],
    faqs: [
      { q: "Where can I check the formula myself?", a: "It's published on the science page, together with the mean of 100, standard deviation of 15 and the 40 to 200 range." },
      { q: "What score does half the questions correct give?", a: "Exactly 100, whatever your time, because the time bonus multiplies the distance from that halfway point and that distance is zero." },
      { q: "Why is the result rounded?", a: "The final step rounds to a whole number, the usual way IQ scores are reported. Differences of a point or two are well within normal variation anyway." },
    ],
    related: ["/platform/time-bonus", "/platform/score-range-40-to-200", "/platform/quarterly-norm-refresh", "/science"],
    cta: "learn",
    sourceNote: "Formula, mean 100, SD 15, bounds and range quoted from /science. Worked examples are computed from the formula and are illustrative only.",
  },
  {
    slug: "time-bonus",
    title: "The time bonus, and why it is capped",
    metaTitle: "Time Bonus in IQ Scoring: Capped at 0.7 to 1.3",
    metaDescription:
      "How the MyIQChecker time bonus works, why it is limited to between 0.7 and 1.3, and why accuracy still matters far more than raw speed on the test.",
    eyebrow: "Scoring",
    intro:
      "Speed plays a part in a MyIQChecker score, but only within tight limits. The time bonus is a multiplier between 0.7 and 1.3, based on how your time compares with the expected time.",
    layout: "faq",
    sections: [
      {
        heading: "How the multiplier is calculated",
        paragraphs: [
          "The published rule is timeBonus = clamp(1 + (expected - actual) / expected, 0.7, 1.3). If you take exactly the expected time, the bonus is 1.0 and has no effect. Finishing faster raises it, taking longer lowers it, and the clamp keeps it between 0.7 and 1.3 however fast or slow you are.",
        ],
      },
      {
        heading: "Why speed counts at all",
        paragraphs: [
          "Processing speed has long been studied alongside reasoning, and many timed tests include it in some form. Two people who reach the same answers, one quickly and one slowly, are showing slightly different things. A modest time factor captures some of that difference.",
        ],
      },
      {
        heading: "Why it is capped",
        paragraphs: [
          "Without limits, speed could swamp accuracy. Someone guessing at random but very fast, or someone briefly interrupted, could see a wildly distorted score. The cap means time can adjust a score, but never decide it.",
          "The bonus also scales the distance from the halfway mark, not the score itself. With more than half correct, speed raises your result. With fewer than half correct, a larger multiplier lowers it further. Guessing quickly doesn't help.",
        ],
      },
      {
        heading: "Practical advice",
        paragraphs: [
          "Work steadily. Find a quiet space with a stable internet connection, read each item carefully, and don't spend minutes stuck on one question. Answers save automatically, so a brief connection problem won't wipe out your progress.",
        ],
      },
      {
        heading: "Pacing without pressure",
        paragraphs: [
          "A simple pacing approach works for most people: give each item a fair look, decide, and keep moving. If an item is clearly taking much longer than the others, choose the option that best fits your current rule and continue. Spending a long time on one question uses time that might earn more on later items, and the bounded bonus means a slower pace costs you only a limited amount.",
          "The free trial gives you a feel for pacing, with 20 questions in 20 minutes.",
        ],
      },
      {
        heading: "A worked comparison",
        paragraphs: [
          "Using the published formula with illustrative numbers: two people each get 70% of the questions right. One finishes exactly on the expected time, so their bonus is 1.0 and their raw score is 100 + (0.2 / 0.15) x 15 = about 120. The other takes a quarter longer than expected, so their bonus is 0.75 and the result is about 115. The faster pace earns a few points, but accuracy still accounts for most of the distance from 100.",
        ],
      },
    ],
    faqs: [
      {
        q: "Will I be penalized for taking the full time?",
        a: "Taking longer than the expected time lowers the multiplier, but never below 0.7, and accuracy still counts for more.",
      },
      {
        q: "Does speed help if I'm unsure of the answers?",
        a: "No. With fewer than half the answers correct, a higher multiplier pushes the score further from 100 in the wrong direction.",
      },
      {
        q: "Is the expected time the same as the time limit?",
        a: "They are separate ideas. The time limit is how long you have; the expected time is the reference the formula compares you against.",
      },
    ],
    related: ["/platform/scoring-formula", "/platform/test-integrity", "/how-it-works"],
    cta: "learn",
    sourceNote: "Time bonus rule and 0.7-1.3 bounds from /science. Before-the-test advice from /how-it-works. Rationale is educational.",
  },
  {
    slug: "quarterly-norm-refresh",
    title: "Norms refreshed every quarter",
    metaTitle: "Why IQ Test Norms Are Refreshed Every Quarter",
    metaDescription:
      "MyIQChecker re-fits its score norms every quarter. Learn what norms are, why they drift over time, and what a refresh means for your existing report.",
    eyebrow: "Scoring",
    intro:
      "An IQ score only means something relative to a reference group. MyIQChecker refreshes the norms behind its scale every quarter, so the comparison keeps up with the people actually taking the test.",
    layout: "article",
    sections: [
      {
        heading: "What norms are",
        paragraphs: [
          "Norms are the reference data used to turn performance into a standard score. On the IQ scale, the norm group's average is set to 100 and its spread to a standard deviation of 15. A score of 115 means one standard deviation above that reference average. A percentile tells you what share of the reference group scored below you.",
        ],
      },
      {
        heading: "Why norms drift",
        paragraphs: [
          "Reference data doesn't stay accurate forever. The best-known example is the Flynn effect, described by Flynn in 1987 and cited on the science page. Average raw scores on many intelligence tests rose over decades in many countries, so older norms made people look better than a current comparison would.",
          "For an online test the population also changes as new people arrive from different regions and age groups. Refreshing the norms helps keep 100 meaning \"typical for the current reference group\".",
        ],
      },
      {
        heading: "How often MyIQChecker re-fits",
        paragraphs: [
          "MyIQChecker says its norms are refreshed every quarter. That's more frequent than classic printed tests, which may go many years between restandardizations, and it suits an online platform where new attempts are added continually.",
        ],
      },
      {
        heading: "What this means for you",
        paragraphs: [
          "Your report reflects the norms in place when you took the test. If you retake later, the new score is set against the current norms, which is one reason small differences between attempts shouldn't be over-interpreted. Normal day-to-day variation, fresh questions and norm updates all play a part.",
        ],
        bullets: [
          "Norms set the meaning of 100 and the spread of 15",
          "Refreshes keep the reference group current",
          "Compare attempts for trends, not single-point changes",
        ],
      },
      {
        heading: "Norms and the geographic benchmark",
        paragraphs: [
          "The report also includes a geographic benchmark, which places your score in a regional context alongside the overall comparison. It is another way of reading the same result, not a separate test, and like the overall score it depends on reference data that changes as more people take the test.",
          "Whichever comparison you look at, the principle is the same: a score is always relative to a reference group, and the reference group is only as current as its most recent update. A quarterly refresh keeps that gap short.",
        ],
      },
      {
        heading: "Why not keep norms fixed?",
        paragraphs: [
          "Fixed norms have one advantage: a given raw performance always maps to the same score. The drawback is that the comparison slowly goes out of date. MyIQChecker has chosen to refresh more often, accepting small shifts in exchange for a reference group that reflects the people taking the test now.",
        ],
      },
      {
        heading: "What to do with this",
        paragraphs: [
          "When you compare attempts taken in different quarters, expect small shifts that come from the norms as well as from your own performance. Focus on consistent patterns across several attempts, and use the percentile in each report as the plainest guide to where you stood at the time.",
        ],
      },
    ],
    faqs: [
      { q: "Will my old report change after a norm refresh?", a: "Your report reflects the norms in place when you took the test. A refresh affects how new attempts are scored." },
      { q: "Does a refresh make the test easier or harder?", a: "It doesn't change the questions. It updates the reference data that turns performance into a standard score." },
    ],
    related: ["/platform/scoring-formula", "/platform/score-range-40-to-200", "/platform/compare-attempts"],
    cta: "learn",
    sourceNote: "Quarterly norm refresh, mean 100, SD 15 and the Flynn 1987 citation from /science and /for-individuals. Explanation of norms is educational.",
  },
  {
    slug: "score-range-40-to-200",
    title: "Understanding the 40 to 200 score range",
    metaTitle: "IQ Score Range 40 to 200: How to Read Your Number",
    metaDescription:
      "MyIQChecker reports scores from 40 to 200 on a mean-100, SD-15 scale. Here is how to read your number, its percentile and the bell curve in your report.",
    eyebrow: "Scoring",
    intro:
      "MyIQChecker reports overall scores on a scale from 40 to 200, centred on 100 with a standard deviation of 15. Here's how to read a number on that scale and why most results cluster near the middle.",
    layout: "feature",
    keyPoints: [
      "Mean 100, standard deviation 15",
      "Scores kept within 40 to 200",
      "Percentile and bell-curve placement shown in the report",
      "Small differences are within normal variation",
    ],
    sections: [
      {
        heading: "The shape of the scale",
        paragraphs: [
          "IQ scales are built so that scores in the reference group follow a roughly bell-shaped curve. In a normal distribution, about two-thirds of people fall within one standard deviation of the mean, which on this scale is 85 to 115, and about 95% fall within two, 70 to 130. These proportions are properties of the normal curve, not statistics about MyIQChecker users.",
        ],
      },
      {
        heading: "Why the range is bounded",
        paragraphs: [
          "The final step of the formula clamps the raw value between 40 and 200 and rounds it. The bounds stop extreme or unusual results from producing meaningless numbers. Scores far from the mean are always less precise than scores near it, on any test, because there is less reference data out there.",
          "You may see other ranges quoted elsewhere online. For MyIQChecker, the science page is the authoritative source, and it gives 40 to 200.",
        ],
      },
      {
        heading: "Percentiles are often clearer",
        paragraphs: [
          "Your report shows a percentile and your placement on the bell curve as well as the number. A percentile answers a plainer question: what share of the reference group scored below you? Many people find that easier to interpret than the raw IQ value.",
        ],
      },
      {
        heading: "Keep the number in perspective",
        paragraphs: [
          "A difference of a few points between two people, or between two of your own attempts, is usually within normal variation. The score reflects visual reasoning on one occasion. It is informational, not clinical, and leaves out creativity, social skills, motivation and knowledge.",
        ],
      },
      {
        heading: "Why scores far from 100 are less precise",
        paragraphs: [
          "Every test score carries some measurement error. Near the middle of the scale, plenty of reference data and many items of moderate difficulty help pin a score down. At the extremes there are fewer comparison cases and fewer items that discriminate well, so the same raw difference can move the score more. This is true of IQ tests generally, not just online ones.",
          "In practice that means a very high or very low result is best treated with extra caution, and a retake with fresh questions is a sensible check before drawing any conclusions.",
        ],
      },
    ],
    faqs: [
      { q: "What does a score of 115 mean?", a: "It's one standard deviation above the mean of 100. On a normal curve, roughly 84% of a reference group falls below that point. That's a property of the curve, not a statistic about test-takers." },
      { q: "Why do other sites quote different ranges?", a: "Different tests use different scales. For MyIQChecker, the science page is authoritative and gives 40 to 200 with mean 100 and SD 15." },
      { q: "Is a higher score always better?", a: "It means stronger performance on these visual reasoning tasks in that attempt. It says nothing about creativity, social skills, motivation or knowledge." },
    ],
    related: ["/platform/scoring-formula", "/platform/ten-page-report", "/platform/what-the-test-does-not-measure", "/sample-report"],
    cta: "learn",
    sourceNote: "Range 40-200, mean 100 and SD 15 from /science, /about and /for-individuals. Normal-curve proportions are general statistical knowledge.",
  },
  {
    slug: "ten-page-report",
    title: "Inside the 10-page PDF report",
    metaTitle: "What Is in the 10-Page IQ Report PDF",
    metaDescription:
      "A tour of the 10-page MyIQChecker PDF report: cover, composite IQ, bell-curve placement, percentile, sub-skill breakdown, geographic benchmark and narrative.",
    eyebrow: "Report",
    intro:
      "A full MyIQChecker test ends with a 10-page PDF report. It turns a single number into a structured picture of your result, with context you can come back to.",
    layout: "feature",
    keyPoints: [
      "10-page downloadable PDF",
      "Composite IQ with percentile and bell curve",
      "Four sub-skill bands from 0 to 4",
      "Geographic benchmark and written summary",
      "Available in English",
    ],
    sections: [
      {
        heading: "What each part covers",
        paragraphs: [
          "The report is laid out so you can read the headline result first and the detail afterwards.",
        ],
        bullets: [
          "Cover: your name and the attempt the report describes",
          "Composite IQ: your overall score on the mean-100, SD-15 scale",
          "Bell-curve placement: where your score sits on the distribution",
          "Percentile: the share of the reference group below you",
          "Sub-skill breakdown: bands for pattern recognition, abstract reasoning, symmetry and visual sequencing",
          "Geographic benchmark: how your score compares within a regional context",
          "Narrative: a written summary in plain language",
        ],
      },
      {
        heading: "Why a report and not just a number",
        paragraphs: [
          "A bare number invites over-interpretation. The report puts the score in context with its percentile, its place on the curve and a breakdown that shows relative strengths. The written summary is there to help you read it all together.",
        ],
      },
      {
        heading: "Organization-branded reports",
        paragraphs: [
          "When an organization invites candidates, the reports carry that organization's logo and colours at no extra cost. The content and scoring are the same as an individual report.",
        ],
      },
      {
        heading: "Language and limits",
        paragraphs: [
          "Reports are currently available in English. The site says more languages are coming. Every report is informational and is not a clinical assessment. It doesn't diagnose anything and doesn't replace an evaluation by a qualified professional.",
          "You can see the layout before you buy on the sample report page.",
        ],
      },
      {
        heading: "How to read it in order",
        paragraphs: [
          "Start with the composite score and percentile to get the headline, then look at the bell curve to see where that sits. Next, read the sub-skill bands to see which kinds of items were relative strengths. The geographic benchmark adds regional context, and the narrative ties it together in plain language.",
          "If anything looks surprising, think about the conditions on the day before drawing conclusions, and consider a retake with fresh questions if the session was disrupted. A single attempt can be affected by tiredness, stress or a poor connection.",
        ],
      },
      {
        heading: "Keeping and sharing your report",
        paragraphs: [
          "The report is a downloadable PDF, and access never expires, so you can return to it whenever you need. Because it contains your name and results, share it thoughtfully. If you took the test through an organization's invitation, your score and report are shared with that organization.",
          "For organizations, external cohort viewers can see the score and report but not personal data or the PDF, and their access is revoked automatically.",
        ],
      },
    ],
    faqs: [
      { q: "Can I see a report before I pay?", a: "Yes. The sample report page shows the layout and sections of the full PDF." },
      { q: "Does the free trial give me a report?", a: "No. The trial ends with a locked overall-score preview. The 10-page report comes with a full paid test." },
      { q: "Is the report a clinical document?", a: "No. It is informational and not a clinical assessment. It can't be used as a diagnosis." },
    ],
    related: ["/platform/lifetime-report-access", "/platform/score-range-40-to-200", "/sample-report"],
    cta: "individual",
    sourceNote: "Report contents from /sample-report and /for-individuals. Branding from /for-organizations. Language note from the site footer.",
  },
  {
    slug: "lifetime-report-access",
    title: "Lifetime access to your reports",
    metaTitle: "Lifetime Report Access: Download Your IQ Report Anytime",
    metaDescription:
      "MyIQChecker reports don't expire. Download your PDF whenever you need it, and see how retention, account access and your own copies fit together.",
    eyebrow: "Report",
    intro:
      "Once your report is generated, access to it doesn't expire. You can sign in and download the PDF whenever you need it, without paying again.",
    layout: "article",
    sections: [
      {
        heading: "What lifetime access means",
        paragraphs: [
          "Your report stays linked to your account and can be downloaded at any time. There's no subscription to keep up and no fee for opening an old report. If you take several tests, each attempt keeps its own report, so you can look back at earlier results.",
        ],
      },
      {
        heading: "How it fits with data retention",
        paragraphs: [
          "The privacy policy says results are kept for 5 years. In practice, downloading your PDF and saving a copy somewhere you control is a sensible habit. A file you keep yourself stays available regardless of retention schedules or account changes.",
        ],
        bullets: [
          "Download the PDF after each attempt",
          "Store it somewhere safe and private",
          "Treat it as personal data; share it only on purpose",
        ],
      },
      {
        heading: "Sharing your report",
        paragraphs: [
          "Because the report is a standard PDF, you decide who sees it. Think before posting it publicly. It contains your name and results, and an IQ score is easily misread without context. If you took the test through an organization's invitation, your score and report are shared with that organization as part of the process.",
        ],
      },
      {
        heading: "If something goes wrong",
        paragraphs: [
          "If you can't find a report or a download fails, contact support@myiqchecker.com. Support hours are Monday to Friday, 9:00 to 18:00 IST. If a test failed because of a platform issue, the credit is restored automatically so you can take it again.",
        ],
      },
      {
        heading: "Several attempts, several reports",
        paragraphs: [
          "Each attempt produces its own report, and all of them stay available. That makes it easy to look back over time, and the side-by-side comparison view lets you put attempts next to each other without opening each PDF separately.",
          "Because retakes draw fresh randomized questions, each report describes performance on a different sample of items. Keeping all of them gives you a fuller picture than any single one.",
        ],
      },
      {
        heading: "Your account details",
        paragraphs: [
          "Access depends on your account, which you set up with your name, email, phone number and a password. Keep your sign-in details secure and up to date so you can always reach your reports. If you lose access, support@myiqchecker.com can help.",
        ],
      },
      {
        heading: "A simple routine",
        paragraphs: [
          "After each attempt, download the PDF, give the file a clear name that includes the date, and store it in a private folder you back up. That keeps your history in order even if you change email address or devices, and makes it easy to find a specific report later.",
        ],
      },
    ],
    faqs: [
      { q: "Do I pay again to download an old report?", a: "No. Access never expires, and you can download your PDF at any time without a further charge." },
      { q: "How long are my results kept?", a: "The privacy policy states that results are kept for 5 years, so it's sensible to keep your own copy of each PDF." },
      { q: "Can I give someone else access to my account?", a: "It's better to share the PDF itself, deliberately, than to share your sign-in. Your account holds your personal details and all your reports." },
      { q: "I took the test through an employer. Can I see my report?", a: "Organization candidates take the test from a magic-link email without needing an account, and their score and report are shared with the inviting organization. Ask the organization or support@myiqchecker.com about access." },
    ],
    related: ["/platform/ten-page-report", "/platform/privacy-and-security", "/platform/compare-attempts", "/contact"],
    cta: "individual",
    sourceNote: "Lifetime access from /for-individuals and /sample-report. Retention and sharing from /privacy. Contacts from /contact. Credit restore from /refund.",
  },
  {
    slug: "retakes-with-fresh-questions",
    title: "Retakes with fresh randomized questions",
    metaTitle: "Retaking an IQ Test With Fresh Randomized Questions",
    metaDescription:
      "Each MyIQChecker retake draws fresh randomized questions, so you meet new items rather than repeating old ones. When retaking helps, and how to do it well.",
    eyebrow: "Retakes",
    intro:
      "If you take MyIQChecker more than once, each attempt draws a fresh randomized set of questions. You aren't shown the same items again, which keeps a retake meaningful.",
    layout: "steps",
    steps: [
      {
        title: "Use a credit",
        text: "Each attempt uses one credit. A 3-pack is useful if you plan to retake.",
      },
      {
        title: "Prepare the conditions",
        text: "Pick a quiet space, a stable connection and a time when you are rested.",
      },
      {
        title: "Take the new set",
        text: "Questions are freshly sampled across the four sub-skills with mixed difficulty.",
      },
      {
        title: "Compare the results",
        text: "Put your attempts side by side to see what changed and what stayed steady.",
      },
    ],
    sections: [
      {
        heading: "Why fresh questions matter",
        paragraphs: [
          "If a retake repeated the same items, a higher score might only reflect remembering the answers. Drawing a fresh randomized sample means each attempt measures reasoning on items you haven't seen, so comparisons between attempts are more informative.",
          "Some familiarity with the format, such as knowing the item types and the pace, can still help on later attempts. That's a well-known practice effect in testing and worth keeping in mind when you read a change in score.",
        ],
      },
      {
        heading: "Good reasons to retake",
        paragraphs: [
          "A retake makes sense if your first attempt was disrupted by fatigue, stress, noise or a poor connection. These are all factors the site recognizes can affect a single attempt. Some people also like to retake after a few months to see how stable their profile is.",
        ],
      },
      {
        heading: "Good habits",
        paragraphs: [
          "Retaking many times in a short period rarely tells you much more. Leaving some time between attempts, and keeping conditions similar, makes the comparison cleaner. The same honest-use rules apply every time: work alone and use no outside aids.",
        ],
      },
      {
        heading: "Pricing",
        paragraphs: [
          "There is no subscription. A single test is $3.99 and a 3-pack is $9.99, as shown on the for-individuals page, and one test in a 3-pack can be passed to a friend. Local-currency prices are shown at checkout, and the live pricing page is authoritative.",
        ],
      },
      {
        heading: "How many retakes make sense",
        paragraphs: [
          "There's no single right number. For most people, one or two well-prepared retakes give enough information to see whether a first result was typical. Beyond that, the extra value of each attempt falls, and day-to-day variation becomes the main thing you are measuring.",
          "Retakes are also useful if a first attempt went wrong for technical reasons. If a test fails because of a platform issue, the credit is restored automatically, so you don't lose an attempt to a fault that wasn't yours.",
        ],
      },
      {
        heading: "Getting the most from a retake",
        paragraphs: [
          "Before a retake, look again at your previous report and note which sub-skill bands you want to watch. Afterwards, use the side-by-side comparison to check them. Pay more attention to changes that show up across several sub-skills, or across several attempts, than to a single movement in one band.",
        ],
      },
    ],
    faqs: [
      { q: "Does a retake cost a credit?", a: "Yes. Each attempt uses one credit. A 3-pack is $9.99 compared with $3.99 for a single test, as listed on the for-individuals page, with local prices shown at checkout." },
      { q: "Is my best score the one that counts?", a: "Every attempt keeps its own report. It's more informative to look at all of them together than to focus on the highest one." },
      { q: "Should I retake immediately?", a: "Usually not. Leaving some time between attempts and keeping conditions similar makes the comparison cleaner." },
    ],
    related: ["/platform/compare-attempts", "/platform/item-selection-and-difficulty", "/pricing"],
    cta: "individual",
    sourceNote: "Retake behaviour from /for-individuals and /how-it-works. Prices from /for-individuals. Practice-effect explanation is educational.",
  },
  {
    slug: "compare-attempts",
    title: "Compare your attempts side by side",
    metaTitle: "How the Attempt Comparison View Works",
    metaDescription:
      "See your MyIQChecker attempts next to each other to spot real trends in your overall score and sub-skill bands, and learn how to interpret the differences.",
    eyebrow: "Retakes",
    intro:
      "If you have taken more than one test, you can view your attempts side by side. Looking across attempts is often more informative than any single result.",
    layout: "feature",
    keyPoints: [
      "View attempts next to each other",
      "Compare overall scores and sub-skill bands",
      "Look for consistent patterns, not single swings",
    ],
    sections: [
      {
        heading: "What you can compare",
        paragraphs: [
          "The side-by-side view puts your results from different attempts together, so you can see the overall score and the four sub-skill bands for each one. Because every attempt draws fresh randomized questions, you're comparing performance on different item samples, which is exactly what a fair comparison needs.",
        ],
      },
      {
        heading: "Signal versus noise",
        paragraphs: [
          "Every measurement has some error. Your result on a given day reflects your reasoning plus a share of chance: which items came up, how alert you felt, whether you were interrupted. When two scores differ by only a few points, that difference may be nothing more than normal variation.",
          "Patterns repeated over several attempts are more meaningful. If symmetry is your highest band every time, that's a more trustworthy observation than a single high band.",
        ],
      },
      {
        heading: "Questions to ask yourself",
        paragraphs: [
          "When you compare attempts, think about the context as well as the numbers.",
        ],
        bullets: [
          "Were the conditions similar: time of day, rest, quiet?",
          "Did a connection problem or distraction affect one attempt?",
          "Is the change consistent across sub-skills or concentrated in one?",
          "Could familiarity with the format explain a small rise?",
        ],
      },
      {
        heading: "Use comparisons kindly",
        paragraphs: [
          "Comparing attempts is a tool for curiosity, not self-criticism. A lower score on one day says nothing about your worth or potential. The reports are informational, and IQ is just one signal among many.",
        ],
      },
      {
        heading: "How the comparison view is built",
        paragraphs: [
          "The platform keeps every attempt and its report linked to your account, and report access never expires. The comparison view draws on those stored results, so earlier attempts remain available to compare however long ago you took them.",
          "Each attempt is scored with the same published formula and placed on the same mean-100, SD-15 scale. Norms are refreshed every quarter, so attempts taken months apart are each set against the norms current at the time.",
        ],
      },
      {
        heading: "Planning attempts to compare",
        paragraphs: [
          "If you want a clean comparison, plan ahead. Take attempts at a similar time of day, in a similar setting, and leave some time between them. A 3-pack is a practical option if you know you want more than one attempt, and one of its tests can be sent to a friend.",
        ],
      },
      {
        heading: "Reading a comparison step by step",
        paragraphs: [
          "Start with the overall scores and ask whether the gap is more than a few points. Then look at each sub-skill band across attempts and note any that stay consistently high or low. Finally, add what you remember about each session's conditions. A conclusion that survives all three checks is worth taking seriously.",
        ],
      },
    ],
    faqs: [
      { q: "How many attempts can I compare?", a: "Every attempt you take keeps its own report, and those attempts can be compared side by side." },
      { q: "Why did my score go down?", a: "Fresh questions, fatigue, stress, distractions or a poor connection can all lower a single attempt. Look for a pattern across several attempts before drawing conclusions." },
      { q: "Do comparisons use the same scale?", a: "Yes. Every attempt is scored with the same published formula on the same mean-100, SD-15 scale, set against the norms current when it was taken." },
    ],
    related: ["/platform/retakes-with-fresh-questions", "/platform/quarterly-norm-refresh", "/platform/pattern-recognition"],
    cta: "individual",
    sourceNote: "Side-by-side comparison and fresh questions from /for-individuals. Measurement-error explanation is educational.",
  },
  {
    slug: "multi-currency-billing",
    title: "Pay in your local currency",
    metaTitle: "Multi-Currency Billing With Automatic Detection",
    metaDescription:
      "MyIQChecker detects your country and shows prices in currencies such as INR, USD, GBP, EUR, AED and SGD. Pay per test with no subscription to manage.",
    eyebrow: "Billing",
    intro:
      "MyIQChecker detects your country automatically and shows prices in a matching currency, including INR, USD, GBP, EUR, AED, SGD and others. You pay per test, with no subscription.",
    layout: "faq",
    sections: [
      {
        heading: "How currency detection works",
        paragraphs: [
          "When you sign up you provide your name, email, phone number and a password. Your country is detected automatically and used to choose the currency. Seeing prices in a familiar currency makes the cost clearer and cuts the guesswork of conversion.",
        ],
      },
      {
        heading: "Pay per test",
        paragraphs: [
          "There are no plans or subscriptions. On the for-individuals page a single test is listed at $3.99 and a 3-pack at $9.99. One test in a 3-pack can be sent to a friend. The local-currency price is shown at checkout, and the live pricing page is the authoritative source for current prices.",
          "Each attempt uses one credit. You can also earn bonus credits through refer & earn when friends take their first paid test, and send credits to a friend.",
        ],
      },
      {
        heading: "Refunds",
        paragraphs: [
          "Under the refund policy, individuals can get unused credits refunded within 30 days, minus a non-recoverable payment processor fee of about 3%. Credits that have been used aren't refundable. If a test fails or there's a platform issue, the credit is restored automatically. Refunds are processed within 7 business days, and billing questions go to billing@myiqchecker.com.",
        ],
      },
      {
        heading: "Sharing and earning credits",
        paragraphs: [
          "Credits aren't only for your own use. A 3-pack includes one transferable test you can give to a friend, and you can send credits to someone else. With refer & earn, you receive bonus credits when friends you refer take their first paid test.",
          "Each attempt uses one credit, whichever currency you paid in.",
        ],
      },
      {
        heading: "Organizations",
        paragraphs: [
          "Organizations buy credit pools in bulk. Pool credits never expire and can be split across roles, teams or campaigns, and a credit reserved for a candidate who doesn't take the test within 8 days returns to the pool. Unused pool credits can be refunded pro-rata within 90 days. Organization pricing isn't published here; sales@myiqchecker.com can help, and above 500 candidates custom pricing is available.",
        ],
      },
      {
        heading: "Before you pay",
        paragraphs: [
          "Check the local-currency price shown at checkout, and decide whether a single test or a 3-pack suits you better. If you only want to try the format, start with the free trial: 20 questions in 20 minutes with no card needed. If you have a billing question, billing@myiqchecker.com handles payment and refund queries, and general questions go to contact@myiqchecker.com, which replies within one business day. Hours are Monday to Friday, 9:00 to 18:00 IST.",
        ],
      },
      {
        heading: "Why currency detection helps",
        paragraphs: [
          "Seeing prices in a familiar currency makes it easier to judge the cost and avoids surprises from manual conversion. Your card provider may still apply its own terms to international or currency transactions, which is outside MyIQChecker's control, so it's worth checking those with your bank if you're unsure. If the detected currency looks wrong, contact billing@myiqchecker.com before paying.",
        ],
      },
    ],
    faqs: [
      {
        q: "Which currencies are supported?",
        a: "INR, USD, GBP, EUR, AED, SGD and more, chosen automatically from your detected country.",
      },
      {
        q: "Is there a monthly fee?",
        a: "No. You pay per test, with no subscription.",
      },
      {
        q: "Why might the price differ from the dollar figure?",
        a: "Prices are shown in your local currency at checkout, and the live pricing page is authoritative.",
      },
    ],
    related: ["/pricing", "/refund-policy", "/platform/retakes-with-fresh-questions"],
    cta: "individual",
    sourceNote: "Currencies and auto-detection from /for-individuals and /signup. Prices from /for-individuals. Refund terms from /refund. Billing contact from /contact.",
  },
  {
    slug: "privacy-and-security",
    title: "Privacy and security",
    metaTitle: "How Your IQ Test Data Is Protected and Used",
    metaDescription:
      "Encryption at rest and in transit, no sale of personal data, no third-party AI training on your answers, and clear retention periods for test results.",
    eyebrow: "Trust",
    intro:
      "A reasoning test produces personal data, so it should be handled with care. Here's what MyIQChecker says about how it protects and uses your information.",
    layout: "policy",
    keyPoints: [
      "AES-256 encryption at rest, TLS 1.3 in transit",
      "Personal data is not sold",
      "Answers are not used to train third-party AI models",
      "14 days' notice of material policy changes",
    ],
    sections: [
      {
        heading: "Encryption",
        paragraphs: [
          "Stored data is encrypted with AES-256, and data moving between your browser and the platform is protected with TLS 1.3. Both are widely used industry standards. Encryption at rest protects stored data, and encryption in transit protects it on its way across the network.",
        ],
      },
      {
        heading: "How your data is used",
        paragraphs: [
          "MyIQChecker says it doesn't sell personal data, and that individual answers aren't used to train third-party AI models. The site describes itself as \"GDPR-ready\". If you take a test through an organization's invitation, your score and report are shared with that organization.",
        ],
      },
      {
        heading: "How long data is kept",
        paragraphs: [
          "The privacy policy sets out separate retention periods for different kinds of records.",
        ],
        bullets: [
          "Test results: 5 years",
          "Logs: 30 days",
          "Payment records: 7 years",
        ],
      },
      {
        heading: "Changes and contacts",
        paragraphs: [
          "Material changes to the privacy policy come with 14 days' notice. Privacy questions go to privacy@myiqchecker.com, which aims to reply within 30 days. Security concerns go to security@myiqchecker.com.",
          "The full privacy policy is the authoritative document. This page is a summary.",
        ],
      },
      {
        heading: "Organization candidates",
        paragraphs: [
          "If an organization invites you, you receive a magic-link email and don't need to create an account. Your score and report are shared with the inviting organization. Staff members see candidates, cohorts and reports, while billing is limited to the Owner. External cohort viewers can see scores and reports but no personal data and no PDF, and their access is revoked automatically.",
          "Organizations also have an audit log and activity feed, which help them see who did what within their account.",
        ],
      },
      {
        heading: "Your part in protecting your data",
        paragraphs: [
          "Strong platform security works best alongside good personal habits. Use a unique password for your account, keep your email secure since it gives access to your reports, and think before sharing a downloaded PDF. If you suspect a security problem, report it to security@myiqchecker.com.",
        ],
      },
      {
        heading: "What the retention periods mean in practice",
        paragraphs: [
          "Different records are kept for different reasons. Test results are kept for 5 years so your reports remain available. Logs, which help with operations and security, are kept for only 30 days. Payment records are kept for 7 years, a typical period for financial record-keeping. Knowing these periods helps you decide whether to keep your own copies of anything important, such as your report PDFs. For anything not covered here, the full privacy policy is the authoritative reference, and privacy@myiqchecker.com can answer specific questions.",
        ],
      },
    ],
    faqs: [
      { q: "Is my data sold to advertisers?", a: "No. MyIQChecker states that it does not sell personal data." },
      { q: "Are my answers used to train AI?", a: "Individual answers are not used to train third-party AI models, according to the privacy policy." },
      { q: "Where is my data stored?", a: "In a fixed region: the EU (Frankfurt) or India (Mumbai)." },
      { q: "How do I make a privacy request?", a: "Email privacy@myiqchecker.com. The stated response time is within 30 days." },
      { q: "Will I be told if the policy changes?", a: "Yes. Material changes to the privacy policy come with 14 days' notice." },
    ],
    related: ["/platform/data-residency", "/privacy-policy", "/platform/lifetime-report-access"],
    cta: "learn",
    sourceNote: "All facts from /privacy and /contact as stated on the live site.",
  },
  {
    slug: "data-residency",
    title: "Data residency in the EU or India",
    metaTitle: "Data Residency: EU (Frankfurt) or India (Mumbai)",
    metaDescription:
      "MyIQChecker stores data in region-pinned locations: the EU in Frankfurt or India in Mumbai. What data residency means and why organizations ask about it.",
    eyebrow: "Trust",
    intro:
      "MyIQChecker stores data in a fixed region: either the EU, in Frankfurt, or India, in Mumbai. This is often called data residency, and it matters to many individuals and organizations.",
    layout: "article",
    sections: [
      {
        heading: "What data residency means",
        paragraphs: [
          "Data residency describes where data is physically stored and processed. Pinning data to a region means it is kept in data centres in that location rather than spread across arbitrary global sites. For many organizations, knowing the storage location is part of meeting their own legal, contractual or internal policy duties.",
        ],
      },
      {
        heading: "The two regions",
        paragraphs: [
          "MyIQChecker states that data is region-pinned to the EU (Frankfurt) or India (Mumbai). Both are established hosting locations close to large groups of users, which can also help keep the test responsive.",
        ],
        bullets: [
          "EU: Frankfurt",
          "India: Mumbai",
        ],
      },
      {
        heading: "Why organizations ask",
        paragraphs: [
          "Teams that invite candidates or employees often need to answer residency questions in procurement or security reviews. Knowing the storage region, along with encryption standards and retention periods, helps them complete those reviews. Organizations with specific needs, particularly above 500 candidates, can talk to sales@myiqchecker.com about custom arrangements.",
        ],
      },
      {
        heading: "Residency is one part of privacy",
        paragraphs: [
          "Where data lives is only part of the picture. How it's encrypted, who can access it and how long it's kept matter just as much. MyIQChecker uses AES-256 at rest and TLS 1.3 in transit, keeps results for 5 years and doesn't sell personal data. For residency or compliance questions, privacy@myiqchecker.com is the right contact.",
        ],
      },
      {
        heading: "Questions worth asking any provider",
        paragraphs: [
          "Whether you are an individual or a procurement team, a few general questions help when assessing any online assessment service. Where is the data stored? How is it encrypted? How long is it kept? Who inside a customer organization can see it? Is it sold or used to train third-party AI models?",
          "For MyIQChecker, the answers are on the privacy page: EU or India storage, AES-256 at rest and TLS 1.3 in transit, results kept for 5 years, logs for 30 days and payment records for 7 years, no sale of personal data, and no use of individual answers to train third-party AI models. Material policy changes come with 14 days' notice.",
        ],
      },
      {
        heading: "For individuals",
        paragraphs: [
          "Most individual test-takers never need to think about data residency, but it still affects you. Knowing your results sit in an established region, encrypted at rest and in transit, and aren't sold or used to train third-party AI models, is part of deciding whether you're comfortable taking an online test at all. If you'd like to know more about how your own data is handled, privacy@myiqchecker.com aims to reply within 30 days.",
        ],
      },
    ],
    faqs: [
      { q: "Can I choose which region my data is stored in?", a: "The site states that data is region-pinned to the EU (Frankfurt) or India (Mumbai). It doesn't describe a self-service region choice. Organizations with specific requirements should contact sales@myiqchecker.com." },
      { q: "Is data encrypted in both regions?", a: "Yes. Data is encrypted with AES-256 at rest and protected with TLS 1.3 in transit." },
      { q: "Does MyIQChecker hold formal compliance credentials?", a: "The site describes itself as \"GDPR-ready\" and doesn't list any formal compliance credentials. Ask privacy@myiqchecker.com about specific compliance questions." },
      { q: "How long do logs stay in the region?", a: "Logs are kept for 30 days, results for 5 years and payment records for 7 years." },
    ],
    related: ["/platform/privacy-and-security", "/for-organizations", "/privacy-policy"],
    cta: "organization",
    sourceNote: "Regions, encryption and retention from /privacy. Sales path above 500 candidates from /for-organizations. Explanation of residency is educational.",
  },
  {
    slug: "test-integrity",
    title: "Test integrity and honest use",
    metaTitle: "Test Integrity: Tab Switching, Idle Time and Fair Play",
    metaDescription:
      "How MyIQChecker supports a fair test: tab switches and idle time are tracked, answers autosave, and the honest-use rules everyone agrees to before starting.",
    eyebrow: "Integrity",
    intro:
      "A score is only useful if it reflects your own work. MyIQChecker keeps track of a few session signals and asks everyone to follow simple honest-use rules.",
    layout: "policy",
    keyPoints: [
      "Tab switches and idle time are tracked",
      "Answers save automatically",
      "Work alone, with no outside aids",
      "Don't record or share questions",
    ],
    sections: [
      {
        heading: "What is tracked during a session",
        paragraphs: [
          "While you take the test, switching to another browser tab and periods of idle time are tracked. These signals give context about how the session went. Leaving the test window repeatedly, or going idle for a long time, may suggest distraction or outside help, and either can make a result less meaningful.",
          "Answers save automatically as you go, so a brief interruption doesn't erase your progress.",
        ],
      },
      {
        heading: "The honest-use rules",
        paragraphs: [
          "Everyone taking the test agrees to the same simple rules.",
        ],
        bullets: [
          "Work alone",
          "Use no outside aids",
          "Don't record, screenshot or share the questions",
          "Minimum age 13; under-18s need parental consent",
        ],
      },
      {
        heading: "Why it matters",
        paragraphs: [
          "Shared questions damage the item bank for everyone, and outside help produces a score that describes someone else's reasoning. For individuals, an inflated result is simply misleading. For organizations, honest conditions are part of treating every candidate fairly.",
        ],
      },
      {
        heading: "Setting yourself up well",
        paragraphs: [
          "Most integrity issues are accidental. Before you start, close other tabs, silence notifications, find a quiet space and check your connection. If a technical problem stops a test, the credit is restored automatically under the refund policy.",
        ],
      },
      {
        heading: "For organizations",
        paragraphs: [
          "When an organization invites candidates, honest conditions matter for fairness between people. Candidates follow the same rules as individuals. Organizations should still treat a score as one piece of evidence alongside interviews and other information, and shouldn't make automated decisions on it alone.",
          "If a candidate has a technical problem, it is worth letting them retry rather than reading too much into a disrupted session. A credit reserved for a candidate who doesn't take the test within 8 days returns to the pool.",
        ],
      },
      {
        heading: "A note on age",
        paragraphs: [
          "The test is for people aged 13 and over, and anyone under 18 needs parental consent. Parents who help a teenager set up should make sure they understand the honest-use rules and that the report is informational, not a judgement of ability or potential.",
        ],
      },
      {
        heading: "A checklist before you start",
        paragraphs: [
          "Running through a few checks takes a minute and avoids most problems.",
          "Close other tabs and apps, silence your phone, tell others in the room you need quiet time, plug in your laptop, and check your internet connection. Then start the test when you're ready to give it your full attention for the whole session.",
        ],
      },
    ],
    faqs: [
      { q: "What happens if I accidentally switch tabs?", a: "Tab switches are tracked as part of the session record. Closing other tabs and silencing notifications before you start helps avoid accidental switches." },
      { q: "What if my internet drops mid-test?", a: "Answers save automatically. If a test fails because of a platform issue, the credit is restored automatically." },
      { q: "Can I take screenshots to review later?", a: "No. The honest-use rules ask you not to record or share questions. Your report covers your results instead." },
      { q: "Can someone help me with hard questions?", a: "No. You agree to work alone and use no outside aids, so that the score reflects your own reasoning." },
    ],
    related: ["/platform/time-bonus", "/how-it-works", "/terms-of-service"],
    cta: "learn",
    sourceNote: "Tracking, autosave, honest-use rules and age requirements from /how-it-works and /terms. Credit restoration from /refund.",
  },
  {
    slug: "fairness-review",
    title: "Fairness reviews and item retirement",
    metaTitle: "Fairness and DIF Reviews: Retiring Biased Items",
    metaDescription:
      "How MyIQChecker uses differential item functioning (DIF) reviews across regions and languages, retiring flagged items to keep the test as fair as it can be.",
    eyebrow: "Method",
    intro:
      "A fair test should measure the same thing for everyone who takes it. MyIQChecker reviews its items for differential item functioning, or DIF, across regions and languages, and retires items that get flagged.",
    layout: "article",
    sections: [
      {
        heading: "What DIF means",
        paragraphs: [
          "Differential item functioning is a standard idea in test design. An item shows DIF when people of the same overall ability but from different groups have different chances of answering it correctly. For example, if test-takers from one region find a question much harder than equally able people elsewhere, the question may be measuring something other than reasoning, perhaps a cultural reference or an unfamiliar convention.",
          "DIF doesn't mean groups must score identically. It looks for items that behave inconsistently after overall ability is taken into account.",
        ],
      },
      {
        heading: "What MyIQChecker does",
        paragraphs: [
          "MyIQChecker runs fairness reviews across regions and languages. Items flagged in these reviews are retired from the bank, so they no longer appear in tests. Together with calibrating difficulty on historical attempts, this helps keep the item bank healthy over time.",
        ],
      },
      {
        heading: "How picture-based items help",
        paragraphs: [
          "Picture-based questions already remove much of the language dependence found in verbal items, which reduces one major source of unfairness. They don't remove every influence, though. Familiarity with puzzles or on-screen testing can still play a part, which is why ongoing review matters.",
        ],
      },
      {
        heading: "Honest limits",
        paragraphs: [
          "No test is perfectly fair, and fairness review is an ongoing process rather than a one-off sign-off. MyIQChecker reports are informational and shouldn't be the only basis for important decisions about any person. Organizations using the test should weigh scores alongside other evidence and human judgement, and shouldn't automate decisions on a score alone.",
        ],
      },
      {
        heading: "How DIF is usually checked",
        paragraphs: [
          "In general practice, a DIF analysis compares how people from different groups who have similar overall scores answered a particular item. If the item is noticeably easier or harder for one group at the same ability level, it is flagged. Reviewers then look at the flagged item to decide whether something in its content, such as an unfamiliar symbol or convention, could explain the difference.",
          "On MyIQChecker, items flagged in these reviews are retired, so the bank keeps improving as more attempts are recorded.",
        ],
      },
      {
        heading: "What test-takers can do",
        paragraphs: [
          "If a question seems confusing for reasons unrelated to reasoning, such as a display problem, you can raise it with support@myiqchecker.com. Feedback like this helps any test provider catch problems that numbers alone might miss.",
        ],
      },
      {
        heading: "Why fairness matters for everyone",
        paragraphs: [
          "For individuals, fair items mean your score reflects your reasoning rather than unfamiliarity with a particular convention. For organizations inviting candidates from several countries, fairness reviews support consistent treatment across a diverse group. In both cases, the review works together with picture-based items and calibration on historical attempts. No single measure is enough on its own, which is why the process continues as new attempts come in.",
        ],
      },
    ],
    faqs: [
      { q: "Does fairness review mean every group scores the same?", a: "No. DIF looks for individual items that behave inconsistently between groups of similar ability. It doesn't force group averages to match." },
      { q: "Which groups are compared?", a: "MyIQChecker describes fairness reviews across regions and languages." },
      { q: "What happens to a flagged item?", a: "Items flagged in fairness reviews are retired and no longer appear in tests." },
    ],
    related: ["/platform/item-selection-and-difficulty", "/platform/picture-based-questions", "/science"],
    cta: "learn",
    sourceNote: "DIF review and item retirement from /science. Explanation of DIF is educational.",
  },
  {
    slug: "what-the-test-does-not-measure",
    title: "What the test does not measure",
    metaTitle: "Limits of an Online IQ Test: What It Cannot Tell You",
    metaDescription:
      "IQ is one signal. MyIQChecker does not measure creativity, social skills, motivation or knowledge, is not clinical, and a single attempt can be affected.",
    eyebrow: "Limits",
    intro:
      "A good test is honest about its limits. MyIQChecker measures visual reasoning on four sub-skills. This page covers what it doesn't measure and what a report can't be used for.",
    layout: "article",
    keyPoints: [
      "Not a clinical assessment",
      "Doesn't measure creativity, social skills, motivation or knowledge",
      "A single attempt can be affected by fatigue, stress or connection",
      "Doesn't replace a professional evaluation",
    ],
    sections: [
      {
        heading: "One signal among many",
        paragraphs: [
          "IQ tests capture a particular kind of reasoning, and MyIQChecker focuses on the visual side of it: pattern recognition, abstract reasoning, symmetry and visual sequencing. Plenty of qualities that shape a life, a career or a relationship fall outside that.",
        ],
        bullets: [
          "Creativity and original thinking",
          "Social and emotional skills",
          "Motivation, persistence and character",
          "Knowledge and expertise in a field",
          "Verbal and numerical skills not covered by the four sub-skills",
        ],
      },
      {
        heading: "Not clinical, not diagnostic",
        paragraphs: [
          "MyIQChecker reports are for information only and aren't a clinical assessment. They can't identify or rule out a learning difference, a developmental condition or any medical issue. If you have concerns of that kind, a licensed psychologist or another qualified professional is the right person to see. An online test doesn't replace their evaluation.",
        ],
      },
      {
        heading: "One day, one set of conditions",
        paragraphs: [
          "Any single attempt reflects the conditions on that day. Fatigue, stress, illness, distractions or a poor internet connection can all lower a result. That's why retakes use fresh questions and attempts can be compared side by side.",
        ],
      },
      {
        heading: "Using scores responsibly",
        paragraphs: [
          "For individuals, a score is a prompt for curiosity, not a label. For organizations, scores should sit alongside interviews, work samples and human judgement. No hiring decision should be automated on an IQ score alone.",
        ],
      },
      {
        heading: "Where a score can be useful",
        paragraphs: [
          "Knowing the limits doesn't make the result worthless. Many people take the test out of curiosity, to see how they approach unfamiliar visual problems, or to compare their own attempts over time. The sub-skill bands can prompt useful reflection about which kinds of puzzles feel natural and which feel harder.",
          "Organizations may use scores as one input among several when they need a consistent, language-light reasoning measure across candidates in different countries.",
        ],
      },
      {
        heading: "When to look elsewhere",
        paragraphs: [
          "If you need a formal evaluation for school support, workplace adjustments, a medical question or a legal matter, speak to a qualified professional. Those settings need a supervised assessment and expert interpretation that an online test can't provide.",
        ],
      },
      {
        heading: "A balanced way to talk about your score",
        paragraphs: [
          "If you share your result, it helps to describe it accurately: a score on an online, picture-based reasoning test, taken on a particular day, with a percentile and sub-skill profile. That framing avoids overstating what the number means and keeps the conversation useful, whether you're talking to friends, family or a colleague. It also leaves room for everything the score doesn't cover.",
        ],
      },
    ],
    faqs: [
      { q: "Can this test diagnose a learning difference?", a: "No. Reports are informational and not a clinical assessment. A qualified professional is the right person for that question." },
      { q: "Should an employer hire on this score alone?", a: "No. A score should sit alongside interviews, work samples and human judgement, and decisions shouldn't be automated on it." },
      { q: "What about verbal or numerical reasoning?", a: "They aren't among the four sub-skills tested, which are all visual: pattern recognition, abstract reasoning, symmetry and visual sequencing." },
    ],
    related: ["/platform/score-range-40-to-200", "/platform/compare-attempts", "/platform/fairness-review", "/faq"],
    cta: "learn",
    sourceNote: "Limits and the non-clinical disclaimer from /science, /faq and /sample-report. Guidance on responsible use is educational.",
  },
];
