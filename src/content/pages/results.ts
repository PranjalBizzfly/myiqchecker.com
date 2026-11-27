import type { ContentPage } from "../types";

const NOT_CLINICAL =
  "MyIQChecker reports are informational and are not a clinical assessment. IQ is one signal; it does not measure creativity, social skills, motivation or domain knowledge.";

const basePages: ContentPage[] = [
  {
    slug: "composite-iq-score",
    title: "Your composite IQ score, explained",
    metaTitle: "What Your Composite IQ Score Means",
    metaDescription:
      "How the composite IQ in your MyIQChecker report is calculated from accuracy and a capped time bonus, what the 100/15 scale means and how to read it sensibly.",
    eyebrow: "Reading your report",
    intro:
      "The composite IQ is the headline number in your report. It summarises how you performed across all four picture-based sub-skills on a scale where 100 is the average.",
    layout: "feature",
    keyPoints: [
      "Scale has a mean of 100 and a standard deviation of 15",
      "Built from accuracy plus a time bonus capped between 0.7 and 1.3",
      "Reported between 40 and 200, rounded to a whole number",
      "The full formula is published on the science page",
    ],
    sections: [
      {
        heading: "How the number is built",
        paragraphs: [
          "MyIQChecker publishes its scoring formula. Your raw accuracy is the share of questions answered correctly. A time bonus compares your time with the expected time and is clamped between 0.7 and 1.3, so speed can help or hurt, but only within limits.",
          "Accuracy is centred on 50% and scaled so that each 15% step corresponds to 15 IQ points, multiplied by the time bonus and added to 100. The result is kept between 40 and 200 and rounded.",
        ],
      },
      {
        heading: "What the 100 and 15 mean",
        paragraphs: [
          "A score of 100 sits at the middle of the reference group. The standard deviation of 15 tells you how spread out scores are: a score of 115 is one standard deviation above the middle, and 85 is one below. Norms are refreshed every quarter so the reference stays current.",
        ],
      },
      {
        heading: "Accuracy matters more than rushing",
        paragraphs: [
          "Because the time bonus is capped, answering quickly cannot make up for many wrong answers. Working carefully and steadily is the best approach. Switching tabs and idle time are tracked, so take the test in a quiet place with a stable connection.",
        ],
      },
      {
        heading: "Keep it in perspective",
        paragraphs: [NOT_CLINICAL + " A single attempt can also be affected by fatigue, stress or a bad connection."],
      },
    ],
    related: ["/results/percentile-rank", "/results/bell-curve-placement", "/science"],
    cta: "individual",
    sourceNote: "Live /science page (published scoring formula, mean 100, SD 15, range 40–200, quarterly norms) and report disclaimers.",
  },
  {
    slug: "percentile-rank",
    title: "Your percentile rank",
    metaTitle: "Understanding the Percentile in Your Report",
    metaDescription:
      "What the percentile in your MyIQChecker report tells you, how it differs from the IQ number and from a percentage score, and common misreadings to avoid.",
    eyebrow: "Reading your report",
    intro:
      "Alongside the composite IQ, your report shows a percentile. It answers a different question: not how many points you scored, but where you stand relative to the reference group.",
    layout: "article",
    sections: [
      {
        heading: "Percentile versus percentage",
        paragraphs: [
          "A percentile is not the percentage of questions you got right. A percentile of 70 means your score was higher than roughly 70% of the reference group. You could reach that percentile with a very different share of correct answers depending on how others performed.",
        ],
      },
      {
        heading: "How it links to the IQ number",
        paragraphs: [
          "Because composite scores follow a scale with mean 100 and standard deviation 15, every score corresponds to a position on the bell curve, and that position can be expressed as a percentile. A score of 100 sits at the 50th percentile, the middle of the group.",
          "Percentiles change quickly near the middle and slowly at the extremes. A few points near 100 can move your percentile noticeably, while the same few points far above or below the average make a smaller difference.",
        ],
      },
      {
        heading: "Common misreadings",
        paragraphs: ["Percentiles are intuitive, but they are easy to over-interpret."],
        bullets: [
          "A high percentile is not a diagnosis or a label",
          "A low percentile on one attempt does not fix your ability",
          "Small percentile differences between two people are rarely meaningful",
          "Percentiles describe test performance, not worth or potential",
        ],
      },
      {
        heading: "Context matters",
        paragraphs: [
          "Your percentile is relative to the reference group used for scoring, which is refreshed every quarter. The geographic benchmark section of your report offers a second point of comparison. " + NOT_CLINICAL,
        ],
      },
    ],
    related: ["/results/composite-iq-score", "/results/geographic-benchmark", "/results/score-bands"],
    cta: "learn",
    sourceNote: "Live report description (percentile section) and /science (scale and quarterly norms); percentile concepts are educational.",
  },
  {
    slug: "bell-curve-placement",
    title: "Where you sit on the bell curve",
    metaTitle: "Bell-Curve Placement in Your IQ Report",
    metaDescription:
      "How to read the bell-curve chart in your MyIQChecker report, why scores cluster around 100, and what your marker's position does and does not tell you.",
    eyebrow: "Reading your report",
    intro:
      "Your report includes a bell curve with your composite score marked on it. It is a picture of the same information as your IQ and percentile, designed to be understood at a glance.",
    layout: "feature",
    keyPoints: [
      "The curve shows how scores are spread across the reference group",
      "The peak sits at 100, the average",
      "Your marker shows your composite score's position",
      "Most people score within 15 points of the middle",
    ],
    sections: [
      {
        heading: "Why the curve has that shape",
        paragraphs: [
          "Scores on standardized tests tend to bunch around the middle and thin out toward the edges. Drawn as a chart, that produces the familiar bell. On a scale with mean 100 and standard deviation 15, roughly two-thirds of people fall between 85 and 115, which is why the curve is tallest there.",
        ],
      },
      {
        heading: "Reading your marker",
        paragraphs: [
          "The marker shows where your composite IQ lands. The area to its left represents the share of the reference group you scored above, which is your percentile. Near the peak, small moves along the curve pass a lot of people; out in the tails, the same move passes far fewer.",
        ],
      },
      {
        heading: "What the chart cannot show",
        paragraphs: [
          "The curve is a summary of one attempt. It does not show your sub-skill pattern, which is covered on a separate page of the report, and it does not account for a tired or distracted day. If you retake the test, each attempt gets its own curve, and you can compare attempts side by side.",
          NOT_CLINICAL,
        ],
      },
    ],
    related: ["/results/percentile-rank", "/results/score-bands", "/results/comparing-attempts"],
    cta: "learn",
    sourceNote: "Live report description (bell-curve placement) and /science (mean 100, SD 15); distribution properties are educational.",
  },
  {
    slug: "score-bands",
    title: "Score bands: ranges, not ranks",
    metaTitle: "IQ Score Ranges and How to Read Them",
    metaDescription:
      "Why it helps to read an IQ result as a range rather than a single exact point, and how standard-deviation bands around 100 give useful, honest context.",
    eyebrow: "Reading your report",
    intro:
      "A single number feels precise, but every test score carries some uncertainty. Thinking in ranges, or bands, gives a more honest picture of what your composite IQ says.",
    layout: "article",
    sections: [
      {
        heading: "Why ranges beat single points",
        paragraphs: [
          "If you took the test twice under similar conditions, you would rarely get exactly the same number. Fresh randomized questions, your focus on the day and your connection all play a part. A band acknowledges that the true picture is somewhere around your score, not at one exact point.",
        ],
      },
      {
        heading: "Bands based on standard deviations",
        paragraphs: [
          "The simplest bands use the scale itself. With mean 100 and standard deviation 15, these general ranges are widely used in educational writing about IQ. The wording in your own report may differ, and the report is the authoritative source for your result.",
        ],
        bullets: [
          "85 to 115: within one standard deviation of the average, where most people score",
          "115 to 130 and 70 to 85: between one and two standard deviations from the average",
          "Above 130 or below 70: more than two standard deviations from the average",
        ],
      },
      {
        heading: "Bands are not labels",
        paragraphs: [
          "Historically, some tests attached descriptive labels to these ranges. We encourage you not to adopt any label as an identity. An online picture-based test samples a narrow set of reasoning skills, and it does not replace a professional assessment.",
          NOT_CLINICAL,
        ],
      },
      {
        heading: "Using bands with retakes",
        paragraphs: [
          "When you compare attempts, ask whether a new score falls in a different band, not whether it moved by a point or two. Small moves within a band are usually ordinary variation.",
        ],
      },
    ],
    related: ["/results/why-scores-vary", "/results/bell-curve-placement", "/results/composite-iq-score"],
    cta: "learn",
    sourceNote: "Educational, built on the /science scale (mean 100, SD 15). No band labels claimed for the product report.",
  },
  {
    slug: "sub-skill-bands-overview",
    title: "Sub-skill bands from 0 to 4",
    metaTitle: "Sub-Skill Bands 0–4: An Overview",
    metaDescription:
      "How MyIQChecker reports pattern recognition, abstract reasoning, symmetry and visual sequencing on a 0–4 band scale, and how to use the pattern they form.",
    eyebrow: "Sub-skills",
    intro:
      "Beneath the composite score, your report breaks performance into four picture-based sub-skills. Each is shown as a band from 0 to 4, giving you a profile rather than a single number.",
    layout: "feature",
    keyPoints: [
      "Four sub-skills: pattern recognition, abstract reasoning, symmetry, visual sequencing",
      "Each is banded from 0 to 4",
      "Questions are balanced across all four",
      "The profile shows relative strengths, not fixed traits",
    ],
    sections: [
      {
        heading: "Why bands instead of points",
        paragraphs: [
          "Each sub-skill is measured by a share of the questions, not all of them, so a precise point score for each would overstate how exact it is. A five-step band from 0 to 4 is a coarser, more honest summary. Higher bands indicate stronger performance on that kind of question in this attempt.",
        ],
      },
      {
        heading: "How questions are balanced",
        paragraphs: [
          "Items are selected to give a balanced sample across the four sub-skills, with difficulty calibrated on historical attempts and difficulty levels mixed. Items flagged in fairness reviews across regions and languages are retired.",
        ],
      },
      {
        heading: "Reading the profile",
        paragraphs: [
          "Look at the shape before the numbers. An even profile suggests similar performance across question types; an uneven one points to where you were relatively stronger or weaker on the day. Each sub-skill has its own page in this section explaining what it samples.",
        ],
        bullets: [
          "Pattern recognition",
          "Abstract reasoning",
          "Symmetry",
          "Visual sequencing",
        ],
      },
      {
        heading: "Limits of a band",
        paragraphs: [
          "A one-band difference between sub-skills, or between two attempts, can reflect ordinary variation. Treat bands as a starting point for reflection. " + NOT_CLINICAL,
        ],
      },
    ],
    related: ["/results/pattern-recognition-result", "/results/abstract-reasoning-result", "/science"],
    cta: "individual",
    sourceNote: "Live /science and /for-individuals (four sub-skills, 0–4 bands, item selection and DIF retirement).",
  },
  {
    slug: "pattern-recognition-result",
    title: "Your pattern recognition result",
    metaTitle: "Reading Your Pattern Recognition Band",
    metaDescription:
      "What the pattern recognition band in your MyIQChecker report reflects, what kind of picture questions feed it, and sensible ways to interpret a high or low band.",
    eyebrow: "Sub-skills",
    intro:
      "Pattern recognition is one of the four sub-skills in your report. It reflects how well you spotted regularities in the picture-based questions designed for it.",
    layout: "article",
    sections: [
      {
        heading: "What it samples",
        paragraphs: [
          "Pattern-recognition questions ask you to notice what repeats or stays consistent in a set of images and to pick the option that fits. The questions are visual rather than verbal, so they do not depend on reading a particular language.",
        ],
      },
      {
        heading: "Reading your band",
        paragraphs: [
          "Your band from 0 to 4 summarises performance on this question type in this attempt. A higher band means you answered more of these items correctly, relative to the scoring reference. Compare it with your other three bands to see whether pattern recognition was a relative strength.",
        ],
      },
      {
        heading: "If your band is lower than expected",
        paragraphs: ["A lower band on one attempt has many possible explanations."],
        bullets: [
          "Time pressure led to quick guesses on harder items",
          "Fatigue or distraction partway through the test",
          "A different mix of difficulty in this attempt's randomized questions",
          "Simple unfamiliarity with this kind of puzzle",
        ],
      },
      {
        heading: "Perspective",
        paragraphs: [
          "Pattern recognition in this test means a specific kind of visual puzzle. It is not a measure of how perceptive you are in everyday life or at work. " + NOT_CLINICAL,
        ],
      },
    ],
    related: ["/results/sub-skill-bands-overview", "/results/abstract-reasoning-result", "/results/why-scores-vary"],
    cta: "individual",
    sourceNote: "Live /science and /for-individuals (pattern recognition as a 0–4 banded sub-skill; language-independent picture questions).",
  },
  {
    slug: "abstract-reasoning-result",
    title: "Your abstract reasoning result",
    metaTitle: "Reading Your Abstract Reasoning Band",
    metaDescription:
      "How to interpret the abstract reasoning band in your MyIQChecker report, what the related picture questions ask of you and how to read it with other bands.",
    eyebrow: "Sub-skills",
    intro:
      "Abstract reasoning questions ask you to work out a rule that is not shown directly and apply it. Your report summarises how you did on them as a band from 0 to 4.",
    layout: "feature",
    keyPoints: [
      "Focuses on inferring and applying unstated rules",
      "Uses picture-based items, not words or numbers",
      "Reported as a band from 0 to 4",
      "Best read alongside the other three bands",
    ],
    sections: [
      {
        heading: "What these questions ask",
        paragraphs: [
          "Where pattern recognition is about noticing what repeats, abstract reasoning goes a step further: you infer the rule behind a change, such as how shapes transform from one panel to the next, and then predict what comes next or what is missing. This kind of task is often linked in the research literature to fluid reasoning, a concept associated with Cattell's work.",
        ],
      },
      {
        heading: "Reading your band",
        paragraphs: [
          "A higher band means more of these items were answered correctly in this attempt. Because abstract-reasoning items can take longer, they are also where time pressure tends to show. Your composite score includes a capped time bonus, but the band itself reflects your answers on this question type.",
        ],
      },
      {
        heading: "Comparing with other sub-skills",
        paragraphs: [
          "Many people find their abstract reasoning band close to their pattern recognition band, since the skills overlap. A large gap is worth noting but not over-reading; on a single attempt it may reflect where you happened to slow down.",
        ],
      },
      {
        heading: "Perspective",
        paragraphs: [NOT_CLINICAL],
      },
    ],
    related: ["/results/sub-skill-bands-overview", "/results/symmetry-result", "/results/comparing-attempts"],
    cta: "individual",
    sourceNote: "Live /science (abstract reasoning sub-skill, 0–4 bands, Cattell 1971 cited); explanation of the task type is educational.",
  },
  {
    slug: "symmetry-result",
    title: "Your symmetry result",
    metaTitle: "Reading Your Symmetry Sub-Skill Band",
    metaDescription:
      "What the symmetry band in a MyIQChecker report covers, the kinds of mirror and rotation reasoning involved, and how to read a strong or weak result fairly.",
    eyebrow: "Sub-skills",
    intro:
      "Symmetry is the sub-skill most tied to spatial judgement. Your report shows it as a band from 0 to 4, based on the picture questions that focus on balance, reflection and orientation.",
    layout: "article",
    sections: [
      {
        heading: "What it samples",
        paragraphs: [
          "Symmetry items ask you to judge whether shapes mirror each other, how a figure would look when reflected or turned, or which option completes a balanced design. They rely on holding an image in mind and mentally checking it, rather than on any written instruction.",
        ],
      },
      {
        heading: "Reading your band",
        paragraphs: [
          "As with the other sub-skills, a higher band means more correct answers on this question type in this attempt. If symmetry stands out as higher or lower than your other bands, it suggests a relative difference in how you handled spatial items on that day.",
        ],
      },
      {
        heading: "Things that can affect it",
        paragraphs: ["Spatial items are sensitive to conditions."],
        bullets: [
          "Screen size: a very small display can make fine details harder to compare",
          "Rushing: mirror and rotation checks benefit from a second look",
          "Fatigue: spatial work feels harder late in a session",
        ],
      },
      {
        heading: "Perspective",
        paragraphs: [
          "A symmetry band says nothing about artistic ability, design taste or practical skills. It describes performance on a specific set of puzzles. " + NOT_CLINICAL,
        ],
      },
    ],
    related: ["/results/sub-skill-bands-overview", "/results/visual-sequencing-result", "/how-it-works"],
    cta: "individual",
    sourceNote: "Live /science and /for-individuals (symmetry sub-skill banded 0–4); description of item types and conditions is educational.",
  },
  {
    slug: "visual-sequencing-result",
    title: "Your visual sequencing result",
    metaTitle: "Reading Your Visual Sequencing Band",
    metaDescription:
      "How the visual sequencing band in your MyIQChecker report reflects reasoning about ordered image series, and how to read it alongside your other sub-skills.",
    eyebrow: "Sub-skills",
    intro:
      "Visual sequencing questions show a series of images that change in order. Your task is to follow the progression and choose what comes next. The report summarises this sub-skill as a band from 0 to 4.",
    layout: "feature",
    keyPoints: [
      "Centres on ordered series of images",
      "Asks you to track change step by step",
      "Reported as a band from 0 to 4",
      "Overlaps with pattern recognition and abstract reasoning",
    ],
    sections: [
      {
        heading: "What makes sequencing distinct",
        paragraphs: [
          "Sequencing adds the dimension of order. More than one thing may change at each step, at different rates, and you need to keep track of all of them to predict the next frame. It rewards methodical checking of each element in turn.",
        ],
      },
      {
        heading: "Reading your band",
        paragraphs: [
          "A higher band means you answered more sequencing items correctly in this attempt. Because sequencing draws on noticing patterns and inferring rules, it often moves together with your pattern recognition and abstract reasoning bands. When it differs, the difference may relate to how carefully you tracked several changes at once.",
        ],
      },
      {
        heading: "Using it with retakes",
        paragraphs: [
          "Retakes draw fresh randomized questions, so you will not see the same sequences twice. If you compare attempts side by side, look for consistent patterns across several attempts rather than reacting to one band moving by a step.",
        ],
      },
      {
        heading: "Perspective",
        paragraphs: [NOT_CLINICAL],
      },
    ],
    related: ["/results/sub-skill-bands-overview", "/results/pattern-recognition-result", "/results/tracking-progress-over-time"],
    cta: "individual",
    sourceNote: "Live /science and /for-individuals (visual sequencing banded 0–4, fresh randomized retakes, side-by-side comparison).",
  },
  {
    slug: "geographic-benchmark",
    title: "The geographic benchmark section",
    metaTitle: "The Geographic Benchmark in Your Report",
    metaDescription:
      "What the geographic benchmark section of the MyIQChecker report shows, why regional comparison is only context, and how to avoid drawing the wrong conclusions.",
    eyebrow: "Reading your report",
    intro:
      "Your report includes a geographic benchmark: a regional point of comparison for your result. It is a section of the report, not a separate product, and it is best read as context.",
    layout: "article",
    sections: [
      {
        heading: "What it is",
        paragraphs: [
          "The geographic benchmark places your result alongside a regional comparison, in addition to the overall reference used for your composite IQ and percentile. It appears as one of the sections in the 10-page PDF.",
        ],
      },
      {
        heading: "Why it is only context",
        paragraphs: [
          "Comparisons between regions are shaped by many things unrelated to individual ability: who chooses to take an online test, internet access, familiarity with puzzle formats and more. A benchmark describes test-takers, not populations, and it should never be read as a statement about any country or group.",
          "MyIQChecker uses picture-based questions that do not depend on language, and retires items flagged in fairness reviews across regions and languages. Those steps reduce, but cannot remove, the influence of background on any test.",
        ],
      },
      {
        heading: "How to use it well",
        paragraphs: ["A few habits keep the benchmark useful."],
        bullets: [
          "Read your overall percentile first; the benchmark is secondary",
          "Treat regional differences in either direction as context, not ranking",
          "Avoid sharing benchmark comparisons as claims about places or people",
        ],
      },
      {
        heading: "Perspective",
        paragraphs: [NOT_CLINICAL],
      },
    ],
    related: ["/results/percentile-rank", "/results/narrative-summary", "/sample-report"],
    cta: "learn",
    sourceNote: "Live report description (geographic benchmark section) and /science (DIF retirement, language-independent items); feature inventory confirms it is a report section only.",
  },
  {
    slug: "narrative-summary",
    title: "The written narrative in your report",
    metaTitle: "The Written Summary Section of Your Report",
    metaDescription:
      "What the narrative section of the MyIQChecker report does, how it ties your numbers together in plain language, and how to read it alongside the charts.",
    eyebrow: "Reading your report",
    intro:
      "Numbers and charts are only half of a report. The narrative section puts your result into words, connecting the composite score, percentile and sub-skill bands into a readable summary.",
    layout: "feature",
    keyPoints: [
      "A plain-language written summary of your attempt",
      "Draws together composite IQ, percentile and sub-skills",
      "Part of the 10-page PDF report",
      "Informational, not a clinical interpretation",
    ],
    sections: [
      {
        heading: "Why a narrative helps",
        paragraphs: [
          "Most people are not used to reading standard scores or percentiles. A written summary translates them into sentences, so you can understand your result without working through every chart first. It is also the easiest part of the report to revisit later.",
        ],
      },
      {
        heading: "How to read it",
        paragraphs: [
          "Read the narrative alongside the charts rather than instead of them. If the summary mentions a relative strength, find that sub-skill's band and see how it compares to the others. If it mentions your place on the bell curve, check the marker. Doing this once makes the whole report clearer.",
        ],
      },
      {
        heading: "What it does not do",
        paragraphs: [
          "The narrative describes this attempt. It does not diagnose anything, predict your future, or tell you what job or course to choose. It cannot account for factors such as fatigue, stress or a poor connection on the day.",
          NOT_CLINICAL,
        ],
      },
      {
        heading: "See an example",
        paragraphs: [
          "The sample report page shows how the narrative fits alongside the other sections of the 10-page PDF.",
        ],
      },
    ],
    related: ["/sample-report", "/results/sub-skill-bands-overview", "/results/locked-preview-vs-full-report"],
    cta: "individual",
    sourceNote: "Live /for-individuals and /sample-report (10-page PDF includes a written summary); report disclaimers.",
  },
  {
    slug: "locked-preview-vs-full-report",
    title: "Locked preview versus the full report",
    metaTitle: "Free Trial Preview vs the Full 10-Page Report",
    metaDescription:
      "What you see at the end of the free 20-question trial, what the full 10-page MyIQChecker report adds, and how unlocking works on a pay-per-test basis.",
    eyebrow: "Getting your report",
    intro:
      "The free trial ends with a locked preview of your overall score. The full report is a 10-page PDF with much more detail. This page explains the difference so you know what you are deciding on.",
    layout: "steps",
    steps: [
      { title: "Take the free trial", text: "20 picture-based questions in 20 minutes, with no card needed." },
      { title: "See the locked preview", text: "The trial ends with a locked preview of your overall score." },
      { title: "Decide whether to unlock", text: "Unlocking uses a paid test. There is no subscription; you pay per test." },
      { title: "Receive the 10-page PDF", text: "Your full report is available to view and download, with no expiry." },
    ],
    sections: [
      {
        heading: "What the preview gives you",
        paragraphs: [
          "The preview is a way to try the format and see that the test works for you before spending anything. It is deliberately limited: it shows that an overall score exists without the detail of the full report.",
        ],
      },
      {
        heading: "What the full report adds",
        paragraphs: ["The 10-page PDF contains:"],
        bullets: [
          "A cover page",
          "Your composite IQ and percentile",
          "Bell-curve placement",
          "A sub-skill breakdown with 0–4 bands",
          "A geographic benchmark",
          "A written narrative summary",
        ],
      },
      {
        heading: "Pricing in brief",
        paragraphs: [
          "The /for-individuals page shows $3.99 for a single test and $9.99 for a 3-pack, one of which can go to a friend. Local-currency prices are shown at checkout, and the live pricing page is authoritative.",
        ],
      },
    ],
    related: ["/free-sample-test", "/sample-report", "/pricing"],
    cta: "individual",
    sourceNote: "Live /for-individuals (free trial, locked preview, 10-page report, $3.99 / $9.99) and /sample-report.",
  },
  {
    slug: "downloading-your-pdf",
    title: "Downloading your PDF report, any time",
    metaTitle: "Downloading Your PDF Report With Lifetime Access",
    metaDescription:
      "How to download your 10-page MyIQChecker PDF report, why access never expires, and practical tips for storing and finding your reports later on.",
    eyebrow: "Getting your report",
    intro:
      "Your full report is a 10-page PDF that you can download whenever you like. Access never expires, so you can return to it next week or years from now.",
    layout: "feature",
    keyPoints: [
      "The report is a 10-page PDF",
      "Download it at any time from your account",
      "Access to the report never expires",
      "Each attempt has its own report",
    ],
    sections: [
      {
        heading: "Finding your report",
        paragraphs: [
          "Sign in to the account you used for the test and open your results. Each attempt you have unlocked has its own report, available to view and download. If you have taken several tests, they are listed separately so you can compare them.",
        ],
      },
      {
        heading: "What lifetime access means",
        paragraphs: [
          "Once you have unlocked a report, you do not need to pay again to see it, and there is no subscription to keep active. The site describes access as never expiring. Results themselves are retained for 5 years under the privacy policy, so downloading a copy is a good habit if you want your own permanent record.",
        ],
      },
      {
        heading: "Storage tips",
        paragraphs: ["Treat your report like any other personal document."],
        bullets: [
          "Save it with a clear file name, including the date of the attempt",
          "Keep it in a private folder rather than a shared drive",
          "Think before emailing it; see our guide to sharing responsibly",
        ],
      },
      {
        heading: "Trouble downloading?",
        paragraphs: [
          "If the download does not start or the file will not open, contact support@myiqchecker.com from the email address on your account. Support hours are Monday to Friday, 9:00 to 18:00 IST.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can organization candidates download a PDF?",
        a: "Reports for organization candidates are shared with the inviting organization. External cohort viewers can see the score and report but cannot download the PDF.",
      },
      {
        q: "Will my report change when norms are refreshed?",
        a: "Norms are refreshed quarterly. Your report describes your attempt as it was scored; check with support if you have questions about a specific report.",
      },
    ],
    related: ["/results/sharing-your-report-responsibly", "/results/result-privacy-and-retention", "/sample-report"],
    cta: "individual",
    sourceNote: "Live /for-individuals (10-page PDF, lifetime access, downloadable any time), /privacy (5-year retention), /contact (support@, hours).",
  },
  {
    slug: "sharing-your-report-responsibly",
    title: "Sharing your report responsibly",
    metaTitle: "How to Share an IQ Report Responsibly",
    metaDescription:
      "Practical guidance on whether, when and how to share your MyIQChecker report with others, including privacy, context and the informational nature of results.",
    eyebrow: "Using your report",
    intro:
      "Your report is yours to keep, and whether you share it is your choice. A few considerations help you share it in a way that is accurate and protects your privacy.",
    layout: "article",
    sections: [
      {
        heading: "Ask why you are sharing",
        paragraphs: [
          "Sharing with a friend out of curiosity is very different from attaching a report to a job application. Before sending it anywhere, consider what the recipient will do with it and whether a summary would be enough.",
        ],
      },
      {
        heading: "Include the context",
        paragraphs: [
          "If you share your result, share it honestly. The report is informational and not a clinical assessment, and an online picture-based test does not replace a professional assessment. Mentioning that helps the reader interpret the number sensibly instead of treating it as a verdict.",
        ],
      },
      {
        heading: "Protect your personal details",
        paragraphs: ["Reports can include your name and other details."],
        bullets: [
          "Share with specific people rather than posting publicly",
          "Avoid uploading reports to open forums or social media",
          "Remove or crop personal details if you only want to show a score",
          "Remember that once sent, a file can be forwarded",
        ],
      },
      {
        heading: "Do not share the questions",
        paragraphs: [
          "Honest-use rules ask test-takers not to record or share the questions. Sharing your result is fine; sharing screenshots of items is not. This protects the fairness of the test for everyone else.",
        ],
      },
      {
        heading: "If you tested through an organization",
        paragraphs: [
          "When an organization invites you, your score and report are shared with that organization as part of the process. Ask the organization how it uses and stores results if you want to know more.",
        ],
      },
    ],
    related: ["/results/downloading-your-pdf", "/privacy-policy", "/terms-of-service"],
    cta: "learn",
    sourceNote: "Live /terms (honest-use rules), /privacy (organization sharing) and report disclaimers; sharing advice is educational.",
  },
  {
    slug: "comparing-attempts",
    title: "Reading the attempt comparison view",
    metaTitle: "How to Read the Attempt Comparison View",
    metaDescription:
      "How the side-by-side comparison of MyIQChecker attempts works, what to look at first, and how to tell meaningful differences from ordinary variation.",
    eyebrow: "Retakes",
    intro:
      "If you take the test more than once, you can compare attempts side by side. Each retake uses fresh randomized questions, so every attempt is a new data point rather than a repeat.",
    layout: "steps",
    steps: [
      { title: "Open your results", text: "Sign in and go to the list of your attempts." },
      { title: "Choose attempts to compare", text: "Select the attempts you want to view next to each other." },
      { title: "Start with the composite", text: "Look at the composite IQ and percentile for each attempt." },
      { title: "Then check sub-skills", text: "Compare the 0–4 bands to see which areas moved and which stayed steady." },
    ],
    sections: [
      {
        heading: "What counts as a real difference",
        paragraphs: [
          "A few points on the composite, or one band on a sub-skill, is often ordinary variation. Larger, consistent shifts across several attempts are more informative than a single change between two.",
        ],
      },
      {
        heading: "Record the conditions",
        paragraphs: [
          "Comparisons are most useful when you know how each attempt went. Make a note of the time of day, how rested you were and whether there were interruptions. Switching tabs and idle time are tracked during the test, and conditions like these can explain a lot.",
        ],
      },
      {
        heading: "Each attempt costs a credit",
        paragraphs: [
          "Every attempt uses one credit. There is no subscription; you pay per test, and a 3-pack is available on the individuals page. Local-currency prices are shown at checkout.",
        ],
      },
    ],
    related: ["/results/why-scores-vary", "/results/tracking-progress-over-time", "/for-individuals"],
    cta: "individual",
    sourceNote: "Live /for-individuals (fresh randomized retakes, side-by-side comparison, pay per test) and /terms (one credit per attempt).",
  },
  {
    slug: "tracking-progress-over-time",
    title: "Interpreting trends and measurement error",
    metaTitle: "Score Trends and Measurement Error Explained",
    metaDescription:
      "How to use repeated MyIQChecker attempts as a long-term record, how often retesting makes sense, and how to keep expectations realistic about change.",
    eyebrow: "Retakes",
    intro:
      "Some people return to the test every so often to see how their results look over months or years. Done thoughtfully, this builds a personal record. Done too often, it mostly measures familiarity and mood.",
    layout: "article",
    sections: [
      {
        heading: "Set realistic expectations",
        paragraphs: [
          "Scores on reasoning tests tend to be fairly stable for adults. You should not expect steady upward progress, and a flat line is a normal result. The value of tracking lies in seeing a range you typically fall within, not in chasing a higher number.",
        ],
      },
      {
        heading: "Space your attempts",
        paragraphs: [
          "Retakes use fresh randomized questions, but familiarity with the format still helps a little at first. Spacing attempts by weeks or months rather than days gives a cleaner picture. MyIQChecker states a target for 30-day test-retest consistency, which reflects the idea that a month apart is a reasonable interval to compare.",
        ],
      },
      {
        heading: "Keep a simple log",
        paragraphs: ["Alongside the side-by-side comparison in your account, a personal log adds context."],
        bullets: [
          "Date and time of each attempt",
          "Sleep, stress and anything unusual that day",
          "Composite score, percentile and the four sub-skill bands",
          "Device and connection used",
        ],
      },
      {
        heading: "Retention to keep in mind",
        paragraphs: [
          "Results are kept for 5 years. If you want a record that lasts longer, download each PDF and store it yourself. " + NOT_CLINICAL,
        ],
      },
    ],
    related: ["/results/comparing-attempts", "/results/why-scores-vary", "/results/result-privacy-and-retention"],
    cta: "individual",
    sourceNote: "Live /for-individuals (retakes, comparison), /science (30-day test-retest stated as a target) and /privacy (5-year retention); stability guidance is educational.",
  },
  {
    slug: "why-scores-vary",
    title: "Why scores vary between attempts",
    metaTitle: "Why IQ Scores Differ From One Attempt to the Next",
    metaDescription:
      "The ordinary reasons a MyIQChecker score can change between attempts, from randomized questions and timing to fatigue and connection, and how to respond.",
    eyebrow: "Retakes",
    intro:
      "It is normal for your score to differ from one attempt to the next. Understanding why helps you read changes calmly instead of over-reacting to them.",
    layout: "faq",
    sections: [
      {
        heading: "Sources of variation",
        paragraphs: ["Several ordinary factors can move a score in either direction."],
        bullets: [
          "Fresh randomized questions: each attempt draws a different mix of items",
          "Timing: the capped time bonus rewards or penalises pace within limits",
          "Condition on the day: fatigue, stress and focus all matter",
          "Environment: interruptions, noise or an unstable connection",
          "Familiarity: the first attempt may feel less comfortable than later ones",
        ],
      },
      {
        heading: "How to respond to a change",
        paragraphs: [
          "Look at whether the new score falls in a different broad range, not whether it moved by a few points. Check whether the sub-skill pattern stayed similar. If one attempt looks unusual, consider the conditions before drawing conclusions.",
        ],
      },
      {
        heading: "When something went wrong",
        paragraphs: [
          "If a test fails because of a platform issue, the credit is restored automatically under the refund policy. For anything else that seemed off, contact support@myiqchecker.com.",
        ],
      },
    ],
    faqs: [
      {
        q: "My second score was lower. Did I get worse?",
        a: "Almost certainly not. A single lower attempt usually reflects conditions or the particular question mix, not a change in ability.",
      },
      {
        q: "Which attempt is my real score?",
        a: "None is more real than the others. Several attempts together give a better sense of your typical range than any single one.",
      },
      {
        q: "Can I improve by retaking many times quickly?",
        a: "You may gain familiarity with the format, but that is not the same as a change in reasoning ability. Spacing attempts gives a fairer picture.",
      },
    ],
    related: ["/results/score-bands", "/results/comparing-attempts", "/how-it-works"],
    cta: "learn",
    sourceNote: "Live /science (time bonus, randomized items), /refund (automatic credit restore on failure) and site disclaimers on fatigue, stress and connection.",
  },
  {
    slug: "organization-report-management",
    title: "Managing candidate reports as an organization",
    metaTitle: "Managing Candidate Reports in an Organization",
    metaDescription:
      "How organizations view, share and control candidate reports on MyIQChecker using Owner and Staff roles, cohort viewers and the audit log and activity feed.",
    eyebrow: "For organizations",
    intro:
      "When an organization invites candidates, their scores and reports come back to the organization's dashboard. Roles, cohort viewers and an audit log help you keep access to those reports under control.",
    layout: "feature",
    keyPoints: [
      "Candidate scores and reports are shared with the inviting organization",
      "Staff manage candidates, cohorts and reports; Owners also handle billing",
      "External cohort viewers see score and report only",
      "An audit log and activity feed record what happens",
    ],
    sections: [
      {
        heading: "Who can see what",
        paragraphs: [
          "The Owner role covers billing, settings and members. Staff can work with candidates, cohorts and reports but have no billing access. External cohort viewers, such as a hiring manager outside your team, see only the score and report: no personal data, no PDF, and their access is revoked automatically.",
        ],
      },
      {
        heading: "Organizing reports by cohort",
        paragraphs: [
          "Grouping candidates into cohorts, for example by role, intake or campaign, keeps reports easy to find and lets you share a specific group with an external viewer without exposing everything else.",
        ],
      },
      {
        heading: "Keeping a record",
        paragraphs: [
          "The audit log and activity feed show actions taken in your organization. They are useful for answering questions such as who viewed or shared a cohort, and for internal reviews.",
        ],
      },
      {
        heading: "Using reports fairly",
        paragraphs: [
          "Reports are informational and not a clinical assessment. Use them as one input alongside interviews and other evidence, and never as the sole basis for an automated decision. Tell candidates how their results will be used.",
        ],
      },
    ],
    related: ["/results/branded-organization-reports", "/for-organizations", "/api-integrations/sending-results-to-your-tools"],
    cta: "organization",
    sourceNote: "Live /for-organizations (roles, external cohort viewers, audit log, activity feed) and /privacy (results shared with inviting organization).",
  },
  {
    slug: "branded-organization-reports",
    title: "Branded reports for organizations",
    metaTitle: "Logo and Colours on Candidate Result Reports",
    metaDescription:
      "Organization reports on MyIQChecker carry your logo and colours at no extra cost. Learn what branding covers and how it differs from white-label options.",
    eyebrow: "For organizations",
    intro:
      "Reports produced for an organization's candidates carry that organization's logo and colours. Branding is included at no extra cost, so candidates see a report that matches the rest of your process.",
    layout: "article",
    sections: [
      {
        heading: "What branding covers",
        paragraphs: [
          "Your logo and colours appear on the reports your candidates generate. The content is the same as any full report: composite IQ, percentile, bell-curve placement, sub-skill bands, geographic benchmark and a written narrative.",
        ],
      },
      {
        heading: "Why it matters to candidates",
        paragraphs: [
          "Candidates reach the test through a magic-link email and do not need an account. A report in your colours reinforces that the assessment is part of your process, which helps them trust where their results are going.",
        ],
      },
      {
        heading: "Branding versus white-label",
        paragraphs: [
          "Branded reports are standard for organizations. Fuller white-label arrangements, together with custom pricing and SSO, are discussed through sales for organizations assessing more than 500 candidates. Contact sales@myiqchecker.com to talk about those options.",
        ],
      },
      {
        heading: "A note on presentation",
        paragraphs: [
          "Branding changes how the report looks, not what it says. The report remains informational and is not a clinical assessment, and candidates should know how you will use it.",
        ],
        bullets: [
          "Keep the informational disclaimer intact when you share reports",
          "Explain in your invitation how results feed into your process",
          "Use results alongside other evidence, never alone",
        ],
      },
    ],
    related: ["/results/organization-report-management", "/for-organizations", "/sample-report"],
    cta: "organization",
    sourceNote: "Live /for-organizations (logo and colours at no extra cost; 500+ white-label, SSO, custom pricing via sales; magic links).",
  },
  {
    slug: "result-privacy-and-retention",
    title: "Result privacy and retention",
    metaTitle: "How Long Results Are Kept and Who Sees Them",
    metaDescription:
      "How MyIQChecker protects your results: encryption, EU or India data regions, 5-year result retention, no sale of personal data and how to ask privacy questions.",
    eyebrow: "Privacy",
    intro:
      "Your results are personal. This page summarises how they are protected, who can see them and how long they are kept, based on the live privacy policy, which remains the authoritative source.",
    layout: "policy",
    sections: [
      {
        heading: "How results are protected",
        paragraphs: [
          "The site states that data is encrypted with AES-256 at rest and TLS 1.3 in transit, and that it is stored in the EU (Frankfurt) or India (Mumbai). The platform describes itself as \"GDPR-ready\".",
        ],
      },
      {
        heading: "How long results are kept",
        paragraphs: ["Retention periods differ by type of record."],
        bullets: [
          "Test results: 5 years",
          "Logs: 30 days",
          "Payment records: 7 years",
        ],
      },
      {
        heading: "Who can see your results",
        paragraphs: [
          "If you test as an individual, your results are in your account. If an organization invited you, your score and report are shared with that organization, and it may let external cohort viewers see the score and report, without personal data or the PDF.",
          "Personal data is not sold, and individual answers are not used to train third-party AI models.",
        ],
      },
      {
        heading: "Changes and questions",
        paragraphs: [
          "Material changes to the privacy policy are announced with 14 days' notice. For questions or requests about your data, write to privacy@myiqchecker.com, which aims to reply within 30 days.",
        ],
      },
    ],
    related: ["/privacy-policy", "/results/downloading-your-pdf", "/api-integrations/security-and-data-handling"],
    cta: "learn",
    sourceNote: "Live /privacy (encryption, regions, retention periods, no sale of data, AI training statement, 14-day notice) and /contact (privacy@).",
  },
];

const EXTRA: Record<string, ContentPage["sections"]> = {
  "composite-iq-score": [
    {
      heading: "A worked illustration",
      paragraphs: [
        "Suppose someone answers 65% of questions correctly and finishes exactly on the expected time, so the time bonus is 1.0. Accuracy is 15 percentage points above the 50% centre, which is one step of 0.15, so the formula adds 15 points to 100 and the composite is 115. The same accuracy with a slower pace would lower the multiplier, but never below 0.7.",
        "This is an illustration of the published arithmetic, not a prediction for any real attempt. Your report shows the result of your own answers and timing.",
      ],
    },
  ],
  "percentile-rank": [
    {
      heading: "A few reference points",
      paragraphs: [
        "On a scale with mean 100 and standard deviation 15, some positions are easy to remember. A score of 115 sits around the 84th percentile, 130 around the 98th, 85 around the 16th and 70 around the 2nd. These follow from the shape of the normal distribution, and they show why percentiles stretch out quickly as scores move away from the middle.",
        "Use these as orientation, not as a promise about your report. The percentile printed in your report is the one that applies to your attempt, based on the current reference group.",
      ],
    },
  ],
  "bell-curve-placement": [
    {
      heading: "Two people, one curve",
      paragraphs: [
        "Imagine two people who score 98 and 104. On the chart their markers look close, and they are: both sit in the broad middle where most scores fall. Yet the percentile gap between them is noticeably larger than it would be for two people at 128 and 134, because the curve is so much taller in the middle. The chart makes this visible in a way a table of numbers does not.",
        "That is why it is wise not to make much of small differences near the peak. Fresh randomized questions and the conditions on the day can easily move a score by a few points.",
      ],
    },
    {
      heading: "Using the chart with the rest of the report",
      paragraphs: [
        "Read the curve together with the sub-skill breakdown and the written narrative. The curve tells you where your overall result sits; the bands tell you how it was made up; the narrative puts both into words. Together they give a fuller picture than any single page.",
      ],
    },
  ],
  "score-bands": [
    {
      heading: "Measurement error in plain terms",
      paragraphs: [
        "Every test has some measurement error: the gap between the score you got and the score you would get on average if you could take many equivalent versions. Error is not a mistake by you or the test; it is the ordinary noise of sampling a limited number of questions on a single day.",
        "MyIQChecker states reliability targets, such as an internal consistency of at least 0.85 per sub-skill and a 30-day test-retest correlation of at least 0.80. These are published as targets, not as results, but they show the intent: scores should be consistent enough to be useful while still carrying some uncertainty. A band is the natural way to respect that uncertainty.",
      ],
    },
  ],
  "sub-skill-bands-overview": [
    {
      heading: "How bands relate to the composite",
      paragraphs: [
        "The composite IQ reflects performance across all questions together, plus the capped time bonus. The bands look at each question type separately. So it is possible to have a composite near the average with one band clearly higher than the others, or a high composite with a fairly even profile. Neither pattern is better; they simply describe different shapes of the same overall result.",
        "Because each band rests on fewer items than the composite, bands are naturally less stable from one attempt to the next. If you retake the test, expect some movement in individual bands even when the composite barely changes, and focus on patterns that repeat across several attempts.",
      ],
    },
  ],
  "pattern-recognition-result": [
    {
      heading: "How it connects to the other bands",
      paragraphs: [
        "Pattern recognition is in some ways the foundation for the other question types. Abstract reasoning asks you to find a rule, and visual sequencing asks you to follow change over steps; both start with noticing what is regular. It is common for these bands to move together, so a pattern-recognition band that differs sharply from the rest is worth a second look rather than an immediate conclusion.",
        "One practical check is to recall how the test felt. If the early questions felt comfortable and later ones rushed, time pressure may explain more than skill does.",
      ],
    },
    {
      heading: "Language-independent by design",
      paragraphs: [
        "Because these items are pictures, they aim to reduce the influence of reading ability and native language. Items flagged in fairness reviews across regions and languages are retired. That makes the band a cleaner view of visual reasoning, though no test can remove the effect of familiarity with puzzle formats entirely.",
      ],
    },
  ],
  "abstract-reasoning-result": [
    {
      heading: "Why these items can feel hardest",
      paragraphs: [
        "Abstract-reasoning items often require you to hold several possible rules in mind and test each against the images. That takes working memory and patience, and it is where many people feel the clock most. Difficulty is calibrated on historical attempts and mixed across difficulty bands, so most people meet some items that feel easy and some that feel very hard.",
        "Reaching a hard item and moving on is a reasonable strategy. Because the time bonus is capped, spending a little longer to get an item right is generally better than guessing quickly.",
      ],
    },
  ],
  "symmetry-result": [
    {
      heading: "Reading a gap between symmetry and other bands",
      paragraphs: [
        "Symmetry tends to be the most distinct of the four question types, because it leans on mental rotation and reflection more than on finding rules. A symmetry band that differs from your other three by one step is common and usually not meaningful on its own. A two-step gap that appears in several attempts is a more consistent signal of a relative strength or weakness in this kind of puzzle.",
        "Remember that relative weakness here is relative to your own other bands, not a judgement about practical spatial ability.",
      ],
    },
    {
      heading: "Preparing for a fair attempt",
      paragraphs: [
        "If you plan a retake, use a screen large enough to see detail clearly, take the test in a quiet space with a stable connection, and avoid switching tabs, which is tracked. Answers save automatically, so a short pause to look again at a mirrored figure costs nothing but a little time.",
      ],
    },
  ],
  "visual-sequencing-result": [
    {
      heading: "A useful way to approach sequences",
      paragraphs: [
        "When a sequence looks confusing, it often helps to follow one feature at a time: first the shape, then its position, then its shading or size. Many sequencing items combine two or three simple changes, and treating them separately makes the next step easier to predict. This is general test-taking advice, not a guarantee of a higher band.",
        "If your sequencing band is lower than your other bands, consider whether you tried to solve items all at once. Methodical checking takes slightly longer, but the time bonus is capped, so accuracy usually matters more than speed.",
      ],
    },
    {
      heading: "What the band does not tell you",
      paragraphs: [
        "Visual sequencing in this test is about ordered image series. It does not measure planning ability, organisation at work or how well you follow instructions in daily life.",
      ],
    },
  ],
  "geographic-benchmark": [
    {
      heading: "Why population comparisons are hard",
      paragraphs: [
        "Researchers have long debated what differences between groups on intelligence tests mean. One well-known finding, described by Flynn in 1987, is that average scores on many tests rose substantially over decades in many countries, far too quickly to reflect anything genetic. That history is a reminder that test scores respond to schooling, health, test familiarity and other environmental factors.",
        "A benchmark in an online report is even further from a population study. It reflects the people who chose to take this test, on their own devices and connections. It can help you see your result from another angle, but it cannot say anything reliable about a country or region as a whole.",
      ],
    },
  ],
  "narrative-summary": [
    {
      heading: "Questions to ask yourself while reading",
      paragraphs: ["The narrative is most useful when you read it actively."],
      bullets: [
        "Does the summary match how the test felt to you?",
        "Which sub-skill does it describe as relatively stronger, and does your band chart agree?",
        "Were there conditions on the day, such as tiredness or interruptions, that it cannot know about?",
        "What would you want to check in a future attempt?",
      ],
    },
    {
      heading: "Sharing the narrative",
      paragraphs: [
        "Because it is written in plain language, the narrative is the section people most often show to others. If you do, share it with its context: it describes one attempt on a picture-based test and is informational, not a diagnosis or a professional assessment.",
      ],
    },
  ],
  "locked-preview-vs-full-report": [
    {
      heading: "Making the trial count",
      paragraphs: [
        "Treat the free trial like a real attempt. Sit somewhere quiet with a stable connection, avoid switching tabs, and work alone without outside aids. Answers save automatically, so a brief interruption does not lose your progress, but steady focus gives the most meaningful preview.",
        "If the preview is lower or higher than you expected, remember that a single attempt can be affected by fatigue, stress or a poor connection. The full report will not change the score, but it will explain how it was made up.",
      ],
    },
    {
      heading: "Who the full report is for",
      paragraphs: [
        "The full report suits people who want to understand their result rather than just see a number: the sub-skill breakdown, the bell curve and the written narrative are where most of the insight sits. If you only wanted to try the format, the preview may be all you need, and there is no obligation to pay. Signup asks for your name, email, phone and a password, and your country is detected automatically for currency.",
      ],
    },
  ],
  "downloading-your-pdf": [
    {
      heading: "Why a PDF",
      paragraphs: [
        "A PDF keeps the report's layout identical on any device and makes it easy to save, print or archive. It also means you are not dependent on signing in every time you want to look at your result. The 10 pages cover the cover sheet, composite IQ and percentile, bell curve, sub-skill bands, geographic benchmark and the written summary, so the file is a complete record of one attempt.",
        "If you take several tests, keep each PDF; together they make side-by-side comparison easier, even outside your account.",
      ],
    },
  ],
  "sharing-your-report-responsibly": [
    {
      heading: "Sharing in education or work settings",
      paragraphs: [
        "If a teacher, mentor or employer asks about your result, it is reasonable to ask what they will use it for and who else will see it. You can choose to share only the composite score, only the narrative, or nothing at all. Test-takers must be at least 13, and under-18s need parental consent, so parents of younger users should be part of any decision to share.",
        "An employer should not rely on an online test alone. If you are asked for a report in a hiring process, it is fair to point out that it is informational and one signal among many.",
      ],
    },
  ],
  "comparing-attempts": [
    {
      heading: "What the comparison view shows",
      paragraphs: [
        "The comparison view puts the key parts of each report next to each other, so you can see changes at a glance instead of flipping between PDFs. Read it from the top down: overall result first, sub-skills second, and only then any detail in the narrative. That order keeps attention on the information that is most stable.",
        "Look at the dates too. Attempts taken days apart reflect much the same person in different moods; attempts months apart are closer to a long-term view.",
      ],
    },
    {
      heading: "Reading sub-skill changes",
      paragraphs: [
        "Sub-skill bands rest on fewer items than the composite, so they move more. A band that rises in one attempt and falls in the next is usually noise. A band that stays higher or lower than the others across three or more attempts is more likely a real feature of your profile. If the composite stayed steady but bands shuffled, the overall picture has not really changed.",
        "If one attempt looks very different from the rest, check your notes on conditions before treating it as meaningful.",
      ],
    },
  ],
  "tracking-progress-over-time": [
    {
      heading: "Signal versus noise",
      paragraphs: [
        "Every score combines your typical level with some random variation from the questions drawn and the conditions on the day. Over several attempts, the variation tends to average out, and your typical range becomes clearer. A trend is only convincing when it persists across multiple attempts and is larger than the ordinary spread you see between back-to-back results.",
        "A useful habit is to look at the middle of your recent attempts rather than the best or worst one. Extreme results are, by nature, more likely to include unusual luck or unusual conditions, and the next attempt is often closer to the middle again. Statisticians call this regression to the mean.",
      ],
    },
  ],
  "why-scores-vary": [
    {
      heading: "How large is ordinary variation?",
      paragraphs: [
        "There is no single number that applies to everyone, but a change of a few points between attempts is common on almost any test. MyIQChecker states a 30-day test-retest target of r of at least 0.80, which expresses the aim that people who score high once tend to score high again, while still allowing individual scores to shift. It is a target, not a published result.",
        "In practice, compare broad ranges and repeated patterns, not single points.",
      ],
    },
    {
      heading: "Reducing avoidable variation",
      paragraphs: ["You cannot remove variation, but you can avoid adding to it."],
      bullets: [
        "Test when rested, at a similar time of day each time",
        "Use the same device and a stable connection",
        "Silence notifications and avoid switching tabs",
        "Work alone and without aids, as the honest-use rules require",
      ],
    },
  ],
  "organization-report-management": [
    {
      heading: "Housekeeping that helps",
      paragraphs: [
        "A little routine keeps report access tidy. Review your member list regularly and remove people who have changed roles. Name cohorts clearly, for example by role and month, so reports are easy to find later. When you share a cohort with an external viewer, share only the cohort they need; their access ends automatically, but narrow sharing still limits exposure.",
        "Results are kept for 5 years. If your organization has its own shorter retention rules for candidate records, apply them to any copies you hold outside the platform, and ask privacy@myiqchecker.com about data held within it.",
      ],
    },
    {
      heading: "Explaining results to candidates",
      paragraphs: [
        "Candidates often want to know what their report means. Point them to the explanatory pages on composite scores, percentiles and sub-skill bands, and remind them that one attempt is one data point.",
      ],
    },
  ],
  "branded-organization-reports": [
    {
      heading: "Setting up your branding",
      paragraphs: [
        "Branding is managed in your organization's settings, which are controlled by the Owner role. Use a clear, high-resolution logo and colours that keep text readable; a report is a document people may print or read on a phone, so contrast matters more than decoration. Once set, branding applies to the reports your candidates generate, without any extra charge.",
        "Staff members can work with candidates and reports but do not manage billing; check with your Owner before changing brand settings that affect everyone.",
      ],
    },
    {
      heading: "Who sees the branded report",
      paragraphs: [
        "Your team sees branded reports in the dashboard. External cohort viewers see the score and report for the cohorts you share with them, but no personal data and no PDF, and their access ends automatically. That lets a hiring manager outside your team review results in your organization's look without receiving downloadable files.",
      ],
    },
  ],
  "result-privacy-and-retention": [
    {
      heading: "Why results are kept for 5 years",
      paragraphs: [
        "Keeping results for a fixed period lets you return to your report, compare later attempts with earlier ones and download your PDF again if you lose it. Logs, which record technical activity, are kept for a much shorter 30 days. Payment records are kept for 7 years, which is typical for financial record-keeping. Each period matches the purpose of the record rather than a single rule for everything.",
        "If you want a copy that outlasts the retention period, download your PDF and store it yourself.",
      ],
    },
    {
      heading: "Your choices",
      paragraphs: ["You stay in control of what happens next."],
      bullets: [
        "Download your reports at any time while they are retained",
        "Decide for yourself whether to share a report, and with whom",
        "Ask privacy@myiqchecker.com about access to or deletion of your data",
        "If an organization invited you, ask it how it handles your results",
      ],
    },
  ],
};

const EXTRA_FAQS: Record<string, NonNullable<ContentPage["faqs"]>> = {
  "sub-skill-bands-overview": [
    { q: "Is a band of 0 a failure?", a: "No. A band of 0 means few items of that type were answered correctly in this attempt. It describes one sitting on one kind of puzzle, not a lack of ability, and it can look different on another day." },
    { q: "Are the four sub-skills weighted equally?", a: "Items are selected to give a balanced sample across the four sub-skills, so each contributes to the composite through the questions you answered." },
  ],
  "pattern-recognition-result": [
    { q: "Can I practise pattern recognition?", a: "Familiarity with puzzle formats can make questions feel easier, especially at first. That is different from a lasting change in reasoning ability, so treat early gains with some caution." },
    { q: "Will I see the same questions if I retake?", a: "No. Each retake draws fresh randomized questions, so you will meet new pattern items each time." },
  ],
  "abstract-reasoning-result": [
    { q: "Does a high abstract reasoning band mean I am good at maths?", a: "Not necessarily. These items are visual and do not use numbers or words. The band describes performance on this puzzle type, not skill in any school subject or profession." },
    { q: "Why is this band lower than my composite suggests?", a: "Abstract items are often where time runs short. One lower band on one attempt is usually ordinary variation rather than a clear weakness. If it stays lower across several spaced attempts, it may reflect a genuine relative difference worth noting." },
  ],
  "symmetry-result": [
    { q: "Does device type affect symmetry items?", a: "It can. Fine detail is easier to judge on a larger, clear screen, so use the same comfortable device if you want attempts to be comparable." },
    { q: "Is symmetry the same as spatial intelligence?", a: "It samples one part of spatial reasoning through a specific puzzle type. It is not a complete measure of spatial ability." },
  ],
  "visual-sequencing-result": [
    { q: "Why do sequencing items take longer?", a: "Several features may change at once, and checking each one carefully takes time. Because the time bonus is capped, careful checking is usually worth it." },
    { q: "Should I compare my band with friends?", a: "Comparisons between people on a single band say very little. Bands rest on a handful of items and vary between attempts, so your own pattern over time is more useful." },
  ],
  "geographic-benchmark": [
    { q: "Which region am I compared with?", a: "Your country is detected automatically at signup for currency purposes. Your report shows the benchmark that applies to you; check the report itself for the comparison used." },
    { q: "Does the benchmark change my IQ score?", a: "No. Your composite IQ and percentile come from the published scoring method. The benchmark is an additional point of context only." },
    { q: "Is the benchmark a ranking of countries?", a: "No. It reflects the people who chose to take this test, not national populations, and it should never be presented as a claim about any country, region or group of people." },
  ],
  "narrative-summary": [
    { q: "Is the narrative written by a psychologist?", a: "The report is informational and is not a clinical assessment. The narrative summarises your results in plain language; it is not a professional interpretation or diagnosis." },
    { q: "Will the narrative differ between attempts?", a: "Yes. It reflects the results of each attempt, so it changes when your scores or sub-skill pattern change." },
    { q: "Can I ask for the narrative to be explained?", a: "Yes. If a sentence is unclear, write to support@myiqchecker.com from your account email, Monday to Friday, 9:00 to 18:00 IST." },
  ],
  "locked-preview-vs-full-report": [
    { q: "Do I need a card for the trial?", a: "No. The free trial of 20 questions in 20 minutes needs no card. Payment is only needed if you choose to unlock a full report." },
    { q: "What currency will I pay in?", a: "Your country is detected automatically and local-currency prices are shown at checkout, with INR, USD, GBP, EUR, AED, SGD and others supported." },
  ],
  "downloading-your-pdf": [
    { q: "Can I print the report?", a: "Yes. It is a standard PDF, so you can print it as you would any document. Keep printed copies somewhere private." },
    { q: "What if I lose access to my account email?", a: "Contact support@myiqchecker.com and explain the situation. Downloading a copy of each report in advance avoids depending on account access." },
  ],
  "sharing-your-report-responsibly": [
    { q: "Can I post my score on social media?", a: "That is your choice. If you do, consider posting the number without the full report, which contains personal details, and include the context that it is informational." },
    { q: "Can someone else take the test for me to share?", a: "No. Honest-use rules require you to work alone without outside aids, and a report only means something if it reflects your own attempt." },
  ],
  "comparing-attempts": [
    { q: "How many attempts should I compare?", a: "Two attempts show a change; three or more start to show a pattern. Spacing them out gives a fairer comparison than taking several in one week." },
    { q: "Do comparisons cost anything extra?", a: "No. Comparing attempts you have already taken is part of your account. Each new attempt uses one credit." },
  ],
  "tracking-progress-over-time": [
    { q: "Should I expect my score to rise?", a: "Not necessarily. Adult scores on reasoning tests are usually fairly stable. A steady range over time is a normal, healthy result." },
    { q: "Does a quarterly norm refresh affect trends?", a: "Norms are refreshed every quarter to keep the reference current. That is one more reason to focus on broad ranges rather than small changes between attempts." },
    { q: "How far apart should attempts be?", a: "Weeks or months apart gives a cleaner picture than days. Very frequent attempts mostly measure growing familiarity with the format and day-to-day mood." },
  ],
  "why-scores-vary": [
    { q: "Does a slow connection lower my score?", a: "It can make the experience harder and affect your pace. Answers save automatically, but a stable connection helps you work without distraction. If the test fails because of a platform issue, the credit is restored automatically." },
  ],
  "organization-report-management": [
    { q: "Can Staff download candidate reports?", a: "Staff can work with candidates, cohorts and reports. Billing remains with the Owner. External cohort viewers, by contrast, cannot download the PDF." },
    { q: "Do candidates need an account?", a: "No. Candidates receive a magic-link email and take the test without creating an account." },
    { q: "What if a candidate never takes the test?", a: "If an invited candidate has not taken the test within 8 days, the reserved credit returns to your pool, and no report is created for them." },
  ],
  "branded-organization-reports": [
    { q: "Is there a charge for branding?", a: "No. Reports carry your organization's logo and colours at no extra cost. Candidate reports use the same credits as any other attempt: one credit per attempt from your pool." },
    { q: "Does branding change the report's content?", a: "No. The sections, scores and narrative are the same as in any full report. Only the visual identity changes, and the informational disclaimer remains." },
    { q: "Can we remove MyIQChecker branding entirely?", a: "Fuller white-label options are discussed through sales for organizations assessing more than 500 candidates. Contact sales@myiqchecker.com." },
  ],
  "composite-iq-score": [
    { q: "Why is the score capped between 40 and 200?", a: "The published formula clamps the result to that range so extreme combinations of accuracy and timing cannot produce implausible numbers. Most scores fall far inside it." },
    { q: "Can speed alone raise my score?", a: "Only a little. The time bonus multiplier cannot exceed 1.3 or fall below 0.7, and it scales how far your accuracy sits from the centre, so accuracy remains the main driver of the result." },
  ],
  "percentile-rank": [
    { q: "Is the 50th percentile a pass mark?", a: "No. There is no pass or fail. The 50th percentile simply marks the middle of the reference group, and every position on the scale is a normal outcome for someone." },
    { q: "Why can my percentile shift without my IQ changing much?", a: "Near the middle of the curve many people share similar scores, so a few points can move you past a large share of the group. Norms are also refreshed every quarter to keep the reference current." },
  ],
  "score-bands": [
    { q: "Which band am I in?", a: "Find your composite IQ in your report and see which range it falls into. Your report is the authoritative description of your result; the ranges here are general educational context." },
    { q: "Does being near a band boundary matter?", a: "Very little. A score just above or below a boundary is well within ordinary variation, which is exactly why ranges are more useful than single points." },
  ],
  "result-privacy-and-retention": [
    { q: "Will I be told if the policy changes?", a: "Material changes to the privacy policy are announced with 14 days' notice, so you have time to review them before they take effect." },
    { q: "Are my answers used to train AI?", a: "The privacy policy states that individual answers are not used to train third-party AI models, and that personal data is not sold." },
    { q: "Where is my data stored?", a: "Data is region-pinned to the EU (Frankfurt) or India (Mumbai), encrypted at rest with AES-256 and in transit with TLS 1.3." },
    { q: "Who do I contact about security concerns?", a: "Write to security@myiqchecker.com for security issues and privacy@myiqchecker.com for questions about your personal data or results." },
  ],
};

const MORE_FAQS: Record<string, NonNullable<ContentPage["faqs"]>> = {
  "bell-curve-placement": [
    { q: "Why does my marker look close to the middle even though my percentile seems high?", a: "Near the peak the curve is crowded, so a short distance on the chart can pass a large share of people. That is a property of the normal distribution, not an error in the chart." },
  ],
  "abstract-reasoning-result": [
    { q: "Is abstract reasoning the same as fluid intelligence?", a: "They are related ideas. Fluid reasoning, a concept associated with Cattell, describes solving new problems without relying on learned knowledge. This band samples one form of it through picture puzzles." },
  ],
  "pattern-recognition-result": [
    { q: "Does a high pattern band predict job performance?", a: "No single band predicts how anyone will do at work. It describes performance on one puzzle type in one attempt, and work depends on many skills the test does not measure." },
  ],
  "symmetry-result": [
    { q: "Why might symmetry differ more than other bands between attempts?", a: "Spatial items are sensitive to screen size, fatigue and rushing, and each band rests on a limited number of items. Both factors add movement from one attempt to the next." },
    { q: "Is a low symmetry band a sign of a learning difficulty?", a: "No. The report is not a clinical assessment and cannot identify any condition. If you have concerns, a qualified professional is the right person to ask." },
  ],
  "visual-sequencing-result": [
    { q: "Can sequencing improve with retakes?", a: "Familiarity with the format may help at first. Each retake uses fresh randomized questions, so look for steady patterns across spaced attempts rather than one jump." },
    { q: "Does this band affect my composite more than others?", a: "Items are balanced across the four sub-skills, so sequencing contributes alongside the other three rather than outweighing them." },
  ],
  "geographic-benchmark": [
    { q: "Why include a benchmark at all?", a: "Some test-takers find a regional comparison a helpful second view of their result. It is offered as context alongside the main percentile." },
  ],
  "narrative-summary": [
    { q: "Does the narrative mention my exact answers?", a: "It summarises results such as your composite, percentile and sub-skill pattern. The test questions themselves are not something you should record or share, under the honest-use rules that every test-taker agrees to." },
  ],
  "locked-preview-vs-full-report": [
    { q: "Can I unlock a report later?", a: "Check the live site for current options. The trial preview shows your overall result is ready; contact support@myiqchecker.com if you have trouble unlocking it." },
  ],
  "downloading-your-pdf": [
    { q: "Does the PDF include my answers?", a: "The report covers your scores, bands, benchmark and narrative. Honest-use rules ask you not to record or share the test questions themselves." },
  ],
  "sharing-your-report-responsibly": [
    { q: "Should I include my report in a job application?", a: "Only if you are asked for it or believe it genuinely helps. If you include it, add the context that it is informational, comes from one attempt, and does not replace a professional assessment." },
    { q: "Can a parent share a teenager's report?", a: "Test-takers must be at least 13, and under-18s need parental consent. Decisions about sharing a young person's report should involve them and respect their privacy." },
    { q: "What if I regret sharing my report?", a: "Ask the recipient to delete it. A file cannot be recalled once sent, which is why careful sharing matters from the start." },
  ],
  "comparing-attempts": [
    { q: "Do all my attempts appear in the comparison view?", a: "Attempts in your account can be compared side by side. Results are kept for 5 years, so download PDFs if you want a longer record." },
  ],
  "why-scores-vary": [
    { q: "Is measurement error the same as a mistake?", a: "No. It is the ordinary uncertainty in any test that samples a limited number of questions on one day, and it applies to every test-taker." },
  ],
  "organization-report-management": [
    { q: "How do we remove an external viewer early?", a: "External cohort viewer access is revoked automatically. If you need help ending access sooner, contact support@myiqchecker.com." },
    { q: "Can we see who viewed a cohort?", a: "The audit log and activity feed record actions in your organization, which helps answer questions about who did what and when." },
  ],
  "branded-organization-reports": [
    { q: "Who can change the brand settings?", a: "Organization settings belong to the Owner role. Staff work with candidates, cohorts and reports but do not manage billing or account-wide settings." },
    { q: "Do candidates see our branding on the test itself?", a: "The site states that reports carry your logo and colours. For anything beyond reports, such as white-label, contact sales@myiqchecker.com." },
  ],
  "result-privacy-and-retention": [
    { q: "What happens to my results after 5 years?", a: "Results are retained for 5 years under the privacy policy. If you want a record beyond that, download your PDFs and keep them yourself. Write to privacy@myiqchecker.com for specific questions about your data; the team aims to reply within 30 days." },
  ],
};

type Next = { heading: string; paragraph: string; bullets: string[] };

const NEXT: Record<string, Next> = {
  "composite-iq-score": {
    heading: "Examples on the 100/15 scale",
    paragraph:
      "Because the scale is fixed, a few reference points make any composite easier to place. These are general properties of a scale with mean 100 and standard deviation 15, not statements about your attempt.",
    bullets: [
      "100: exactly average for the reference group, the 50th percentile",
      "110: about two-thirds of a standard deviation above average, roughly the 75th percentile",
      "90: about two-thirds of a standard deviation below average, roughly the 25th percentile",
      "125: well above average, around the 95th percentile",
      "75: well below average, around the 5th percentile",
    ],
  },
  "percentile-rank": {
    heading: "What to do with your percentile",
    paragraph:
      "A percentile is most useful as orientation. Once you know roughly where you sit, the more interesting questions are in the rest of the report.",
    bullets: [
      "Check the bell-curve page to see your position visually",
      "Look at your four sub-skill bands to see how the result was made up",
      "Read the narrative for a plain-language summary",
      "If you retake later, compare broad ranges rather than exact percentiles",
    ],
  },
  "bell-curve-placement": {
    heading: "How much of the curve sits where",
    paragraph:
      "For any scale with mean 100 and standard deviation 15, the share of people in each region of the curve follows the normal distribution. These approximate shares help you read the chart.",
    bullets: [
      "About 68% of scores fall between 85 and 115",
      "About 95% fall between 70 and 130",
      "About 2% sit above 130, and about 2% below 70",
      "Exactly half sit above 100 and half below",
    ],
  },
  "score-bands": {
    heading: "Interpretation examples",
    paragraph:
      "Here is how a band-based reading looks in practice. Each example is illustrative and uses only the properties of the 100/15 scale.",
    bullets: [
      "A score of 112 sits within one standard deviation of the average, where most people score",
      "Attempts of 104 and 109 both fall in the same broad range, so the change is likely ordinary variation",
      "Attempts of 96 and 121 cross from the middle range into the next one; check conditions before drawing conclusions",
      "A score of 131 is just over two standard deviations above average, but sits close to the boundary",
    ],
  },
  "sub-skill-bands-overview": {
    heading: "Example profiles and how to read them",
    paragraph:
      "Illustrative band patterns show how the same composite can be built differently. None of these is better than another.",
    bullets: [
      "2, 2, 2, 2: an even profile; no sub-skill stands out in this attempt",
      "3, 3, 1, 3: symmetry lower than the rest; check screen size and pace before reading much into it",
      "4, 3, 3, 2: a gentle slope; small step differences are often ordinary variation",
      "1, 4, 2, 3: an uneven profile; worth comparing with a later spaced attempt",
    ],
  },
  "pattern-recognition-result": {
    heading: "",
    paragraph:
      "As a next step, compare this band with your other three, then read the narrative to see how it describes your relative strengths.",
    bullets: [
      "Note whether the band matches how the pattern questions felt",
      "Record test conditions if you plan a retake",
      "Look for a consistent pattern across several spaced attempts",
    ],
  },
  "abstract-reasoning-result": {
    heading: "What to do next",
    paragraph:
      "Use your abstract reasoning band as one piece of the profile rather than a standalone verdict. A few practical steps help you make sense of it.",
    bullets: [
      "Compare it with your pattern recognition and visual sequencing bands, which overlap with it",
      "Recall whether you ran short of time on harder items",
      "If you retake, space the attempt by weeks and keep conditions similar",
      "Read the narrative for how the report describes this area",
    ],
  },
  "symmetry-result": {
    heading: "",
    paragraph:
      "To make the most of your symmetry band, treat it as a prompt for reflection rather than a conclusion.",
    bullets: [
      "Compare it with your three other bands",
      "Note the device and screen you used",
      "Check whether the pattern repeats in a later spaced attempt",
    ],
  },
  "visual-sequencing-result": {
    heading: "",
    paragraph:
      "Next, place this band in context with your full profile and the narrative.",
    bullets: [
      "Compare it with your pattern recognition and abstract reasoning bands",
      "Note whether sequences felt rushed",
      "Look for a repeated pattern before drawing conclusions",
    ],
  },
  "geographic-benchmark": {
    heading: "How to talk about the benchmark",
    paragraph:
      "If you mention the benchmark to anyone, careful wording keeps it accurate and fair.",
    bullets: [
      "Say \"compared with other test-takers in my region\", not \"compared with my country\"",
      "Mention that it is one section of an informational report",
      "Avoid comparing regions with each other",
      "Lead with your overall percentile, which is the main comparison",
    ],
  },
  "narrative-summary": {
    heading: "",
    paragraph:
      "After reading the narrative, a short personal note makes it easier to use later.",
    bullets: [
      "Write down one point that matched your expectations and one that surprised you",
      "Note the date and conditions of the attempt",
      "Keep the PDF with your note for future comparison",
    ],
  },
  "locked-preview-vs-full-report": {
    heading: "Deciding whether to unlock",
    paragraph:
      "There is no right answer; it depends on what you want from the test. These questions help you decide.",
    bullets: [
      "Do you want to know how your result breaks down across the four sub-skills?",
      "Would a written summary help you understand the numbers?",
      "Do you plan to retake and compare attempts later?",
      "Would a 3-pack, with one test you can give to a friend, suit you better than a single test?",
    ],
  },
  "downloading-your-pdf": {
    heading: "A simple archiving routine",
    paragraph:
      "If you take several tests over time, a consistent routine keeps your reports easy to find and compare.",
    bullets: [
      "Download each report soon after unlocking it",
      "Name files with the attempt date first, so they sort in order",
      "Keep them in one private folder with a short note on conditions",
      "Back up the folder the same way you back up other personal documents",
    ],
  },
  "sharing-your-report-responsibly": {
    heading: "",
    paragraph:
      "Before you send anything, run through a quick final check.",
    bullets: [
      "Do I know who will see this and why?",
      "Have I removed details I do not want to share?",
      "Have I included the context that the report is informational?",
    ],
  },
  "comparing-attempts": {
    heading: "Worked comparison examples",
    paragraph:
      "Illustrative pairs show how to read the comparison view. They use the 100/15 scale only and are not predictions.",
    bullets: [
      "102 then 106, bands similar: ordinary variation; the picture is unchanged",
      "98 then 117, bands mostly higher: a notable change; check conditions on both days",
      "110 then 108, one band down a step: steady overall; the band move is likely noise",
      "95, 103, 99 over three attempts: a typical range around the average",
    ],
  },
  "tracking-progress-over-time": {
    heading: "An example trend, read carefully",
    paragraph:
      "Suppose five attempts spaced a month apart read 104, 99, 108, 102 and 105. The middle value is 104 and every result sits within about five points of it. That is a stable range, not a rising or falling trend. If a sixth attempt read 118, the right response would be to look at conditions and wait for another attempt before calling it progress.",
    bullets: [
      "Focus on the middle of several attempts",
      "Treat single outliers with caution",
      "Look for changes that persist across attempts",
    ],
  },
  "why-scores-vary": {
    heading: "Example: two attempts a week apart",
    paragraph:
      "Imagine scores of 108 and 99 a week apart. The second attempt was taken late at night after a long day, with a few interruptions. Both scores sit in the broad middle range of the 100/15 scale, and the conditions alone could explain the gap. The sensible reading is a typical range around 100 to 110, not a decline.",
    bullets: [
      "Note conditions for every attempt",
      "Compare ranges, not single numbers",
      "Wait for a spaced third attempt before concluding anything",
    ],
  },
  "organization-report-management": {
    heading: "",
    paragraph:
      "A quarterly review keeps report access under control as teams change.",
    bullets: [
      "Review Owner and Staff membership",
      "Check which cohorts are shared with external viewers",
      "Scan the audit log for unexpected activity",
    ],
  },
  "branded-organization-reports": {
    heading: "",
    paragraph:
      "Before your first branded campaign, a quick check helps.",
    bullets: [
      "Preview how your logo appears on the sample report layout",
      "Confirm colours remain readable in print",
      "Tell candidates in the invitation that the report will carry your branding",
    ],
  },
  "result-privacy-and-retention": {
    heading: "",
    paragraph:
      "A short personal checklist helps you stay in control of your own results.",
    bullets: [
      "Know which email address your account uses",
      "Keep downloaded PDFs in a private location",
      "Contact privacy@myiqchecker.com with any data request",
    ],
  },
};

function withNext(sections: ContentPage["sections"], n?: Next): ContentPage["sections"] {
  if (!n) return sections;
  if (sections.length < 6 && n.heading) {
    return [...sections, { heading: n.heading, paragraphs: [n.paragraph], bullets: n.bullets }];
  }
  const last = sections[sections.length - 1];
  return [
    ...sections.slice(0, -1),
    {
      ...last,
      paragraphs: last.paragraphs.length < 3 ? [...last.paragraphs, n.paragraph] : last.paragraphs,
      bullets: [...(last.bullets ?? []), ...n.bullets],
    },
  ];
}

export const pages: ContentPage[] = basePages.map((p) => ({
  ...p,
  sections: withNext([...p.sections, ...(EXTRA[p.slug] ?? [])], NEXT[p.slug]),
  faqs: [...(p.faqs ?? []), ...(EXTRA_FAQS[p.slug] ?? []), ...(MORE_FAQS[p.slug] ?? [])],
}));
