import type { ContentPage, ContentSection } from "../types";

const SRC_IND = "myiqchecker.com /for-individuals";
const PRICE_NOTE =
  "Prices are listed as $3.99 for a single test and $9.99 for a 3-pack. Your local-currency price is shown at checkout, and the live pricing page is always the authoritative source.";
const NOT_CLINICAL =
  "Your report is informational and is not a clinical assessment. It does not replace an evaluation by a qualified professional.";

const base: ContentPage[] = [
  {
    slug: "personal-iq-test",
    title: "A personal IQ test you can take on your own terms",
    metaTitle: "Personal IQ Test: Start Free, Pay Only Per Test",
    metaDescription:
      "Take a personal, picture-based IQ test online. Start with a free 20-question trial, then unlock a 10-page report only if you want it. No subscription.",
    eyebrow: "For individuals",
    intro:
      "MyIQChecker is built for people who are curious about their reasoning skills and want a structured, private way to explore them. You start free, decide later whether to pay, and keep full control over when and how often you test.",
    layout: "feature",
    keyPoints: [
      "Free 20-question trial with no card required",
      "Picture-based questions that do not depend on language",
      "10-page PDF report with lifetime access",
      "Pay per test, with no subscription",
    ],
    sections: [
      {
        heading: "Who a personal test is for",
        paragraphs: [
          "Many people take an IQ test simply out of curiosity. Others want a snapshot of how they handle patterns and abstract problems, or a reference point they can revisit later. A personal test suits all of these goals because it is self-paced in timing: you choose the day, the place and whether you want to go further after the trial.",
          "The assessment focuses on non-verbal reasoning. Questions are visual, so you are not judged on vocabulary, reading speed in a particular language or school knowledge.",
        ],
      },
      {
        heading: "What the experience looks like",
        paragraphs: [
          "You begin with a free trial of 20 picture-based questions in 20 minutes. At the end you see a locked preview of your overall score. If you want the full picture, you unlock a 10-page PDF report covering your composite IQ, percentile, bell-curve placement, sub-skill breakdown, a geographic benchmark and a written summary.",
        ],
        bullets: [
          "Pattern recognition",
          "Abstract reasoning",
          "Symmetry",
          "Visual sequencing",
        ],
      },
      {
        heading: "How scoring works",
        paragraphs: [
          "Scores are normalized to a mean of 100 and a standard deviation of 15, with a capped time bonus. The formula is published on the science page, so you can see exactly how accuracy and timing combine. Each of the four sub-skills is shown in a band from 0 to 4.",
        ],
      },
      {
        heading: "Pricing without commitment",
        paragraphs: [
          PRICE_NOTE,
          "There is no subscription. You pay for a test when you want one, and one credit covers one attempt.",
        ],
      },
      {
        heading: "Keeping the result in perspective",
        paragraphs: [
          "IQ is one signal among many. It does not measure creativity, social skills, motivation or what you know about a subject. A single attempt can also be affected by fatigue, stress or a poor connection. " +
            NOT_CLINICAL,
        ],
      },
    ],
    related: ["/individuals/free-trial-walkthrough", "/individuals/what-you-get-for-3-99", "/sample-report", "/science"],
    cta: "individual",
    sourceNote: SRC_IND + ", /science",
  },
  {
    slug: "online-iq-testing",
    title: "What to expect from online IQ testing",
    metaTitle: "Online IQ Testing: What It Can and Cannot Tell You",
    metaDescription:
      "A balanced look at online IQ testing: how a browser-based reasoning test works, what makes results meaningful, and the limits you should keep in mind.",
    eyebrow: "Understanding the format",
    intro:
      "Online IQ tests range from quick quizzes to structured assessments with published scoring. This page explains what an online test can reasonably offer, how MyIQChecker approaches it and where its limits are.",
    layout: "article",
    sections: [
      {
        heading: "Online versus in-person assessment",
        paragraphs: [
          "Formal intelligence assessments are usually administered one-to-one by a trained professional, often across several types of tasks, and they may be used alongside interviews and other information. An online test is different: you take it alone, in a browser, on your own schedule.",
          "That makes online testing convenient and private, but it also means it should be treated as an informational snapshot rather than a professional evaluation. MyIQChecker reports are explicitly not a clinical assessment.",
        ],
      },
      {
        heading: "What makes an online test more meaningful",
        paragraphs: [
          "A few features separate a structured test from a casual quiz. Transparent scoring is one: MyIQChecker publishes its formula, which normalizes results to a mean of 100 and a standard deviation of 15. Balanced item selection is another: questions are sampled across four sub-skills, with difficulty calibrated on historical attempts and difficulty bands mixed.",
          "Fairness reviews matter too. Items flagged in reviews across regions and languages are retired, and norms are refreshed every quarter.",
        ],
      },
      {
        heading: "Conditions you control",
        paragraphs: [
          "Because you are the proctor, your environment matters. A quiet space and a stable internet connection help. Answers save automatically, while switching tabs and idle time are tracked, so it is best to stay focused on the test window.",
        ],
        bullets: [
          "Work alone and without outside aids",
          "Do not record or share the questions",
          "Choose a time when you are rested",
        ],
      },
      {
        heading: "Limits worth remembering",
        paragraphs: [
          "No single test captures everything about how a person thinks. IQ does not measure creativity, social skills, motivation or domain knowledge, and one attempt can be pulled down by fatigue, stress or a bad connection. If you need an assessment for clinical, educational or legal purposes, speak to a qualified professional.",
        ],
      },
    ],
    related: ["/individuals/personal-iq-test", "/individuals/test-day-checklist", "/science", "/how-it-works"],
    cta: "learn",
    sourceNote: SRC_IND + ", /science, /how-it-works; general context is educational",
  },
  {
    slug: "free-trial-walkthrough",
    title: "Walking through the free trial, step by step",
    metaTitle: "Free IQ Trial Walkthrough: 20 Questions, 20 Minutes",
    metaDescription:
      "A step-by-step guide to the free IQ trial: 20 picture-based questions in 20 minutes, no card needed, ending with a locked preview of your overall score.",
    eyebrow: "Free trial",
    intro:
      "The free trial lets you experience the real question format before spending anything. Here is what happens from the moment you start to the moment you see your locked score preview.",
    layout: "steps",
    steps: [
      { title: "Set up your space", text: "Find a quiet spot and check that your internet connection is stable. Close other tabs so you are not tempted to switch away." },
      { title: "Start the trial", text: "Open the free sample test. No payment card is needed to begin." },
      { title: "Answer 20 picture-based questions", text: "You have 20 minutes. Each question is visual, so you reason about shapes, patterns and sequences rather than words." },
      { title: "Let answers save as you go", text: "Answers save automatically. Switching tabs and idle time are tracked, so stay with the test window." },
      { title: "See your locked preview", text: "When you finish, you see a locked preview of your overall score and can decide whether to unlock the full report." },
    ],
    sections: [
      {
        heading: "Why the trial exists",
        paragraphs: [
          "Paying for something you have never tried is a leap. The trial removes that leap: you get a feel for the question style, the timer and the interface, and only then decide whether a full report is worth it to you.",
          "It also helps you judge whether the conditions were right. If you were interrupted or tired, you know that before you pay for anything.",
        ],
      },
      {
        heading: "What the questions test",
        paragraphs: [
          "Questions draw on four sub-skills: pattern recognition, abstract reasoning, symmetry and visual sequencing. Because they are picture-based, they do not depend on a particular language.",
        ],
      },
      {
        heading: "Pacing yourself",
        paragraphs: [
          "Twenty questions in twenty minutes averages a minute per question, but some items will take longer than others. A sensible approach is to avoid getting stuck: give each question honest effort, and keep moving. Timing plays a part in scoring through a capped time bonus, but accuracy matters most.",
        ],
      },
      {
        heading: "After the preview",
        paragraphs: [
          "The preview is intentionally locked. If you want the detail, you can unlock a 10-page PDF report. If not, you have lost nothing but twenty minutes, and you have a clear sense of the format.",
        ],
      },
    ],
    related: ["/free-sample-test", "/individuals/locked-preview-explained", "/individuals/unlocking-the-full-report"],
    cta: "individual",
    sourceNote: SRC_IND + ", /free-sample-test, /how-it-works",
  },
  {
    slug: "unlocking-the-full-report",
    title: "Unlocking your full report",
    metaTitle: "Unlock Your Full IQ Report: The 10-Page PDF",
    metaDescription:
      "Learn what unlocking the full report gives you: composite IQ, percentile, bell curve, sub-skill bands, geographic benchmark and a written summary for life.",
    eyebrow: "Full report",
    intro:
      "The trial ends with a locked preview. Unlocking turns that preview into a complete 10-page PDF report that stays available to you for good.",
    layout: "feature",
    keyPoints: [
      "10-page PDF report",
      "Composite IQ, percentile and bell-curve placement",
      "Sub-skill breakdown in bands from 0 to 4",
      "Lifetime access, downloadable any time",
    ],
    sections: [
      {
        heading: "What is inside",
        paragraphs: [
          "The report opens with a cover page and then presents your composite IQ alongside your percentile and your position on the bell curve. A sub-skill breakdown shows how you did in pattern recognition, abstract reasoning, symmetry and visual sequencing, each in a band from 0 to 4.",
          "A geographic benchmark adds context, and a written narrative summary pulls the numbers together in plain language.",
        ],
      },
      {
        heading: "Why the detail matters",
        paragraphs: [
          "A single number is easy to over-interpret. The sub-skill bands and narrative help you see the shape of your performance rather than just its total. You might notice, for example, that you were stronger on symmetry items than on sequences, which is more useful for reflection than a lone score.",
        ],
      },
      {
        heading: "How unlocking works",
        paragraphs: [
          "Unlocking uses a test credit. " + PRICE_NOTE,
          "Once unlocked, the report is yours to download whenever you like. Access never expires.",
        ],
      },
      {
        heading: "Reading it responsibly",
        paragraphs: [
          NOT_CLINICAL +
            " IQ is one signal and does not capture creativity, social skills, motivation or domain knowledge.",
        ],
      },
    ],
    related: ["/sample-report", "/individuals/what-you-get-for-3-99", "/individuals/locked-preview-explained"],
    cta: "individual",
    sourceNote: SRC_IND + ", /sample-report",
  },
  {
    slug: "signup-process",
    title: "How signing up works",
    metaTitle: "IQ Test Signup: What Details You Need to Provide",
    metaDescription:
      "Creating an account takes a name, email, phone and password. Your country is detected automatically so prices appear in your currency. Here is why.",
    eyebrow: "Getting started",
    intro:
      "Creating an account is short and asks only for what is needed to run your tests, deliver your report and bill you in the right currency.",
    layout: "steps",
    steps: [
      { title: "Enter your name", text: "Your name is used on your account and report." },
      { title: "Add your email", text: "Your email is how you sign in and how account messages reach you." },
      { title: "Add your phone number", text: "A phone number is part of the standard signup details." },
      { title: "Choose a password", text: "Pick a strong, unique password you do not use elsewhere." },
      { title: "Let your country be detected", text: "Your country is detected automatically so prices are shown in your local currency." },
    ],
    sections: [
      {
        heading: "Why each detail is asked for",
        paragraphs: [
          "The signup details tie your test attempts, credits and reports to one account. That is what lets you come back months later, download a report again or compare attempts side by side.",
          "Automatic country detection is about currency. Supported currencies include INR, USD, GBP, EUR, AED, SGD and others, so you see a familiar price at checkout.",
        ],
      },
      {
        heading: "Age requirements",
        paragraphs: [
          "The minimum age is 13. Anyone under 18 needs parental consent to use the service.",
        ],
      },
      {
        heading: "Good account habits",
        paragraphs: [
          "Use an email address you check regularly and a password manager if you have one. Keep your login private: honest use means the person taking the test is the account holder, working alone.",
        ],
        bullets: [
          "Use a unique password",
          "Keep your email up to date",
          "Do not share your account for test-taking",
        ],
      },
      {
        heading: "How your data is handled",
        paragraphs: [
          "Data is encrypted with AES-256 at rest and TLS 1.3 in transit, and personal data is not sold. The privacy policy explains retention and your rights in full.",
        ],
      },
    ],
    related: ["/individuals/privacy-for-individuals", "/individuals/free-trial-walkthrough", "/privacy-policy", "/terms-of-service"],
    cta: "individual",
    sourceNote: SRC_IND + ", /terms, /privacy",
  },
  {
    slug: "locked-preview-explained",
    title: "The locked score preview, explained",
    metaTitle: "Locked IQ Score Preview: What It Means",
    metaDescription:
      "Why the free trial ends with a locked overall-score preview, what it tells you, what stays hidden, and how to decide whether to unlock the full report.",
    eyebrow: "Free trial",
    intro:
      "When the free trial ends, you see a locked preview of your overall score rather than the full result. Here is why it works that way and how to use it.",
    layout: "faq",
    sections: [
      {
        heading: "What the preview is",
        paragraphs: [
          "The preview is a teaser of your overall score after 20 picture-based questions. It confirms that your attempt was recorded and scored, while the detailed breakdown stays in the full report.",
        ],
      },
      {
        heading: "What the full report adds",
        paragraphs: [
          "Unlocking gives you the 10-page PDF: composite IQ, percentile, bell-curve placement, four sub-skill bands, a geographic benchmark and a written narrative. Access never expires.",
        ],
      },
      {
        heading: "Deciding whether to unlock",
        paragraphs: [
          "Ask yourself whether the conditions were fair. If you were rested, undisturbed and on a stable connection, the attempt is a reasonable snapshot. If not, you might prefer to wait and take a fresh paid test later, since retakes draw new randomized questions.",
          "There is no pressure or deadline to decide.",
        ],
      },
    ],
    faqs: [
      { q: "Is the preview my real score?", a: "It is drawn from your trial attempt. The full report provides the composite IQ with percentile, bell curve and sub-skill context." },
      { q: "Do I need a card to see the preview?", a: "No. The trial is free and needs no card." },
      { q: "Is the preview a diagnosis?", a: "No. Neither the preview nor the full report is a clinical assessment." },
      { q: "Can I see a sample of the full report first?", a: "Yes, the sample report page shows what the full report looks like." },
    ],
    related: ["/individuals/unlocking-the-full-report", "/individuals/free-trial-walkthrough", "/sample-report"],
    cta: "individual",
    sourceNote: SRC_IND + ", /free-sample-test",
  },
  {
    slug: "retaking-the-test",
    title: "Retaking the test",
    metaTitle: "Retaking an IQ Test: Fresh Questions Every Time",
    metaDescription:
      "Each retake draws fresh randomized questions. Learn when a retake makes sense, how to prepare, and how to think about differences between your attempts.",
    eyebrow: "Retakes",
    intro:
      "You can take the test again whenever you choose. Each attempt draws fresh randomized questions, so a retake is a new data point rather than a repeat of the same items.",
    layout: "article",
    sections: [
      {
        heading: "Why fresh questions matter",
        paragraphs: [
          "If you saw the exact same items twice, your second result would partly reflect memory of the answers. Drawing fresh randomized questions from a balanced sample across the four sub-skills keeps each attempt about reasoning rather than recall.",
        ],
      },
      {
        heading: "Good reasons to retake",
        paragraphs: [
          "People retake for different reasons. Perhaps the first attempt was interrupted, the connection dropped or you were exhausted. Perhaps you simply want a second reading to see how consistent your results are.",
        ],
        bullets: [
          "Your first attempt happened under poor conditions",
          "You want a second data point for comparison",
          "Some time has passed and you are curious",
        ],
      },
      {
        heading: "Setting realistic expectations",
        paragraphs: [
          "Scores naturally vary somewhat between attempts. Sleep, stress, focus and familiarity with the format all play a part. A small difference between two attempts is normal and should not be over-read. Looking at the sub-skill bands across attempts is often more informative than fixating on the composite.",
        ],
      },
      {
        heading: "What a retake costs",
        paragraphs: [
          "One credit covers one attempt. " + PRICE_NOTE + " If you expect to retake, a 3-pack can be the more economical option.",
        ],
      },
    ],
    related: ["/individuals/comparing-attempts", "/individuals/tracking-over-time", "/credits/single-test-vs-3-pack"],
    cta: "individual",
    sourceNote: SRC_IND + ", /terms",
  },
  {
    slug: "tracking-over-time",
    title: "Tracking your results over time",
    metaTitle: "Track Your IQ Results Over Time, Responsibly",
    metaDescription:
      "How to use repeated attempts and lifetime report access to build a personal record over time, and how to interpret change without over-reading it.",
    eyebrow: "Progress",
    intro:
      "Because reports never expire and retakes use fresh questions, you can build a personal record over months or years. The value lies in reading that record thoughtfully.",
    layout: "article",
    sections: [
      {
        heading: "Building a personal record",
        paragraphs: [
          "Every unlocked report stays in your account with lifetime access, so earlier results are always available to revisit or download. Over time this becomes a simple log of how you performed on different days and in different circumstances.",
        ],
      },
      {
        heading: "Spacing your attempts",
        paragraphs: [
          "Testing very frequently mostly measures day-to-day noise and growing familiarity with the format. Leaving a meaningful gap between attempts tends to make each one a more independent snapshot. There is no fixed rule; choose a rhythm that matches why you are testing.",
        ],
      },
      {
        heading: "Keeping notes alongside scores",
        paragraphs: [
          "A short note with each attempt makes patterns easier to interpret later. Context often explains more than the number itself.",
        ],
        bullets: [
          "How well you slept the night before",
          "Time of day and device used",
          "Any interruptions or connection problems",
          "How you felt about the questions",
        ],
      },
      {
        heading: "Interpreting change",
        paragraphs: [
          "Norms are refreshed every quarter and every attempt uses different questions, so some movement between results is expected. Treat a trend across several attempts as more meaningful than a single jump in either direction, and remember that IQ is one signal that does not capture creativity, motivation or knowledge.",
        ],
      },
    ],
    related: ["/individuals/comparing-attempts", "/individuals/retaking-the-test", "/science"],
    cta: "learn",
    sourceNote: SRC_IND + ", /science",
  },
  {
    slug: "comparing-attempts",
    title: "Comparing attempts side by side",
    metaTitle: "Compare IQ Test Attempts Side by Side",
    metaDescription:
      "See how side-by-side comparison of your attempts works, which parts of the report to compare first, and how to avoid over-reading small differences.",
    eyebrow: "Comparison",
    intro:
      "Once you have more than one attempt, you can compare them side by side. This page suggests what to look at and how to keep the comparison fair.",
    layout: "feature",
    keyPoints: [
      "Attempts can be viewed side by side",
      "Each attempt uses fresh randomized questions",
      "Sub-skill bands often reveal more than the composite",
    ],
    sections: [
      {
        heading: "What you can compare",
        paragraphs: [
          "Each attempt has its own composite IQ, percentile and sub-skill bands for pattern recognition, abstract reasoning, symmetry and visual sequencing. Placing attempts next to each other makes it easy to spot where results are steady and where they move.",
        ],
      },
      {
        heading: "Start with the sub-skills",
        paragraphs: [
          "Because bands run from 0 to 4, a shift of one band in a single sub-skill is easy to see. Consistent strengths across attempts are usually more telling than one standout result. If one area varies a lot, that may reflect the particular items drawn rather than a real change.",
        ],
      },
      {
        heading: "Compare like with like",
        paragraphs: [
          "A comparison is fairest when conditions were similar. If one attempt was taken late at night on a shaky connection and another on a rested morning, the difference may say more about circumstances than ability.",
        ],
        bullets: [
          "Note the conditions of each attempt",
          "Avoid reading meaning into small gaps",
          "Look for consistent patterns over several attempts",
        ],
      },
      {
        heading: "A reminder on scope",
        paragraphs: [NOT_CLINICAL],
      },
    ],
    related: ["/individuals/tracking-over-time", "/individuals/retaking-the-test", "/sample-report"],
    cta: "individual",
    sourceNote: SRC_IND,
  },
  {
    slug: "testing-with-a-friend",
    title: "Testing alongside a friend",
    metaTitle: "Take an IQ Test With a Friend Using a 3-Pack",
    metaDescription:
      "A 3-pack includes one test you can pass to a friend. Here is how sharing works and how to keep testing honest, independent and fun for both of you.",
    eyebrow: "Share a test",
    intro:
      "Testing with someone else can make the experience more enjoyable. A 3-pack includes one transferable test, so you can send a credit to a friend and both take your own attempts.",
    layout: "article",
    sections: [
      {
        heading: "How the transferable credit works",
        paragraphs: [
          "The 3-pack is priced at $9.99 and one of its tests can go to a friend. Credits can be sent to a friend from your account, and they then take the test under their own login. Local-currency prices appear at checkout, and the live pricing page is authoritative.",
        ],
      },
      {
        heading: "Test separately, compare afterwards",
        paragraphs: [
          "Honest use means each person works alone, without outside aids, and does not record or share the questions. Sitting side by side and discussing answers would make both results meaningless. Take your attempts independently, then compare reports afterwards if you both want to.",
        ],
      },
      {
        heading: "Keep it friendly",
        paragraphs: [
          "Comparing scores can be fun, but it can also feel competitive. Remember that a single attempt can be affected by fatigue or stress, and that IQ says nothing about creativity, kindness or motivation. Agree beforehand that you are sharing out of curiosity, not to rank each other.",
        ],
        bullets: [
          "Agree what you will share before testing",
          "Focus on sub-skill differences rather than winners",
          "Respect a friend who prefers to keep results private",
        ],
      },
      {
        heading: "Age and consent",
        paragraphs: [
          "The minimum age is 13, and anyone under 18 needs parental consent. Keep this in mind before sending a credit to a younger friend or relative.",
        ],
      },
    ],
    related: ["/credits/transferring-credits-to-a-friend", "/credits/single-test-vs-3-pack", "/individuals/refer-and-earn"],
    cta: "individual",
    sourceNote: SRC_IND + ", /terms",
  },
  {
    slug: "refer-and-earn",
    title: "Refer & earn for individuals",
    metaTitle: "Refer & Earn: Bonus Credits When Friends Test",
    metaDescription:
      "Invite friends and earn bonus credits when they take their first paid test. Learn how refer & earn works and how to share invitations responsibly.",
    eyebrow: "Referrals",
    intro:
      "If you think a friend would enjoy the test, you can refer them. When a referred friend takes their first paid test, you earn bonus credits.",
    layout: "feature",
    keyPoints: [
      "Refer friends from your account",
      "Bonus credits are earned when a friend takes their first paid test",
      "Bonus credits can be used for your own future attempts",
    ],
    sections: [
      {
        heading: "How it works",
        paragraphs: [
          "Refer & earn rewards you for introducing someone new. The bonus is triggered when your friend completes their first paid test, not just when they sign up or try the free trial. The current details of the bonus are shown in your account and on the live site.",
        ],
      },
      {
        heading: "Referral versus transfer",
        paragraphs: [
          "Referring is different from transferring. A transfer sends one of your existing credits to a friend, such as the transferable test included in a 3-pack. A referral invites a friend to buy their own test and rewards you with bonus credits once they do.",
        ],
      },
      {
        heading: "Sharing responsibly",
        paragraphs: [
          "Only refer people who would genuinely be interested, and be honest about what the test is: an informational, picture-based reasoning assessment, not a clinical evaluation. Avoid spamming contacts or posting referral links where they are unwelcome.",
        ],
        bullets: [
          "Share with people you know",
          "Describe the test accurately",
          "Never share actual test questions",
        ],
      },
      {
        heading: "Using your bonus credits",
        paragraphs: [
          "Bonus credits work like other credits: one credit covers one attempt. They are a natural way to fund a retake and add another data point to your record.",
        ],
      },
    ],
    related: ["/credits/refer-and-earn-credits", "/individuals/testing-with-a-friend", "/pricing"],
    cta: "individual",
    sourceNote: SRC_IND,
  },
  {
    slug: "for-students",
    title: "IQ testing for students",
    metaTitle: "IQ Testing for Students: A Practical Guide",
    metaDescription:
      "A practical guide for students curious about their reasoning skills: age rules, consent, good testing conditions and keeping a result in perspective.",
    eyebrow: "Students",
    intro:
      "Students often take an IQ test out of curiosity or as a way to reflect on how they approach problems. Here is how to do that sensibly, and what a result can and cannot tell you.",
    layout: "article",
    sections: [
      {
        heading: "Age and consent",
        paragraphs: [
          "The minimum age to use MyIQChecker is 13. If you are under 18, you need a parent or guardian's consent before signing up. This is an individual service; it is not a school product.",
        ],
      },
      {
        heading: "Why the picture-based format suits students",
        paragraphs: [
          "The questions are visual and do not depend on language, so they do not reward subject knowledge or vocabulary. You reason about patterns, symmetry, sequences and abstract relationships, skills that are useful across many subjects.",
        ],
      },
      {
        heading: "Fitting a test into a busy schedule",
        paragraphs: [
          "Exam periods are rarely the best time. Fatigue and stress can lower a single attempt. Pick a calm day when you are not cramming, and start with the free 20-question trial to see whether you want to go further.",
        ],
        bullets: [
          "Avoid testing late at night after studying",
          "Use a quiet room and a stable connection",
          "Work alone without any aids",
        ],
      },
      {
        heading: "What a score does not decide",
        paragraphs: [
          "A score is not a verdict on your future, your grades or your worth. It does not measure creativity, motivation, social skills or what you have learned. Effort, curiosity and good study habits matter enormously, and none of them appear in an IQ number. The report is informational and not a clinical assessment.",
        ],
      },
    ],
    related: ["/individuals/choosing-a-good-time-to-test", "/individuals/free-trial-walkthrough", "/faq"],
    cta: "individual",
    sourceNote: SRC_IND + ", /terms; guidance is educational",
  },
  {
    slug: "adults-returning-to-testing",
    title: "Taking a test again as an adult",
    metaTitle: "IQ Testing for Adults Returning After Years",
    metaDescription:
      "Took an IQ test at school years ago? What to expect from a modern picture-based test as an adult, and why an old score and a new one rarely line up.",
    eyebrow: "Adults",
    intro:
      "Many adults last sat a reasoning test at school or in a job application long ago. Coming back to testing can be interesting, as long as you approach it with fresh expectations.",
    layout: "article",
    sections: [
      {
        heading: "Why an old score is hard to compare",
        paragraphs: [
          "Different tests use different question types, norms and scoring methods. A number from years ago, on another test, is not directly comparable to a new result. Norm groups also shift over time; the rise in average test scores across generations, often called the Flynn effect, is one reason tests are periodically re-normed.",
          "MyIQChecker refreshes its norms every quarter and publishes its scoring formula on the science page.",
        ],
      },
      {
        heading: "Getting comfortable with the format",
        paragraphs: [
          "If you are out of practice with timed tests, the free trial is a low-pressure way back in. It gives you 20 picture-based questions in 20 minutes, with no card required.",
        ],
      },
      {
        heading: "Working around real life",
        paragraphs: [
          "Adult schedules are full. Choose a window when you will not be interrupted by work messages, family or deliveries, and let others know you need twenty minutes of quiet.",
        ],
        bullets: [
          "Silence notifications",
          "Use a device you are comfortable with",
          "Test when you are alert, not at the end of a draining day",
        ],
      },
      {
        heading: "Using the result",
        paragraphs: [
          "Treat a new result as a snapshot of your reasoning today, not a measure of your career, experience or judgment. IQ does not capture domain knowledge or social skills, which often grow throughout adult life. The report is informational, not a clinical assessment.",
        ],
      },
    ],
    related: ["/individuals/online-iq-testing", "/individuals/test-day-checklist", "/science"],
    cta: "individual",
    sourceNote: SRC_IND + ", /science; Flynn effect context is educational",
  },
  {
    slug: "for-self-learners",
    title: "IQ testing for self-learners",
    metaTitle: "IQ Tests for Self-Learners and Lifelong Learners",
    metaDescription:
      "How self-directed learners can use a picture-based reasoning test as a reflective tool, without treating it as a measure of what they have learned.",
    eyebrow: "Self-learners",
    intro:
      "If you enjoy teaching yourself new things, a reasoning test can be an interesting mirror. It shows how you handle unfamiliar visual problems, which is a different thing from what you know.",
    layout: "article",
    sections: [
      {
        heading: "Reasoning versus knowledge",
        paragraphs: [
          "Psychologists often distinguish fluid reasoning, the ability to solve novel problems, from crystallized knowledge built up through learning and experience. This idea is associated with Raymond Cattell. Picture-based matrix-style tasks, in the tradition of Raven's work, lean toward the reasoning side.",
          "That means your reading, courses and projects will not show up directly in a score, and that is fine. The test is looking at something narrower.",
        ],
      },
      {
        heading: "Using sub-skills for reflection",
        paragraphs: [
          "The full report breaks performance into pattern recognition, abstract reasoning, symmetry and visual sequencing, each banded 0 to 4. Self-learners sometimes find it useful to notice which kinds of visual problems felt natural and which felt effortful.",
        ],
      },
      {
        heading: "A healthy mindset",
        paragraphs: [
          "Curiosity is the best reason to test. Avoid turning a score into a label that limits what you attempt to learn next. Motivation and persistence, which IQ tests do not measure, drive most self-directed learning.",
        ],
        bullets: [
          "Test out of interest, not to prove something",
          "Treat a result as one signal among many",
          "Keep learning regardless of the number",
        ],
      },
      {
        heading: "Practical next step",
        paragraphs: [
          "Start with the free 20-question trial. If you decide to unlock the report, you keep lifetime access and can compare future attempts side by side.",
        ],
      },
    ],
    related: ["/individuals/after-the-test-next-steps", "/individuals/free-trial-walkthrough", "/science"],
    cta: "learn",
    sourceNote: SRC_IND + ", /science; Cattell and Raven context is educational",
  },
  {
    slug: "choosing-a-good-time-to-test",
    title: "Choosing a good time to test",
    metaTitle: "When to Take an IQ Test for a Fair Snapshot",
    metaDescription:
      "Fatigue, stress and distractions can affect a single attempt. Practical, non-clinical tips on choosing a time of day and a setting that suits you.",
    eyebrow: "Preparation",
    intro:
      "The test measures reasoning on a particular day. Picking a sensible time helps make sure the result reflects you rather than your circumstances.",
    layout: "article",
    sections: [
      {
        heading: "Why timing matters",
        paragraphs: [
          "A single attempt can be affected by fatigue, stress or a bad connection. None of these say anything about your underlying reasoning, but they can pull a result down. Choosing your moment is the simplest way to reduce that noise.",
        ],
      },
      {
        heading: "Know your own rhythm",
        paragraphs: [
          "Some people think most clearly in the morning, others later in the day. There is no universally best hour. Pick a time when you usually feel alert and are not hungry, rushed or about to be interrupted.",
        ],
        bullets: [
          "After a reasonable night's sleep",
          "Not immediately after a demanding task",
          "With at least half an hour free, to avoid feeling rushed",
        ],
      },
      {
        heading: "Times to avoid",
        paragraphs: [
          "Late at night, during a commute, between meetings or while unwell are all poor choices. So is any time you are on an unreliable network, since a stable connection matters for a timed browser test.",
        ],
      },
      {
        heading: "If things go wrong",
        paragraphs: [
          "If you realise an attempt happened in poor conditions, note it. Retakes use fresh randomized questions, so you can take another attempt later and compare. If a test fails because of a platform issue, the credit is restored automatically.",
        ],
      },
    ],
    related: ["/individuals/test-day-checklist", "/individuals/retaking-the-test", "/credits/failed-test-credit-restore"],
    cta: "learn",
    sourceNote: SRC_IND + ", /refund; timing guidance is educational",
  },
  {
    slug: "test-day-checklist",
    title: "Your test-day checklist",
    metaTitle: "IQ Test-Day Checklist: Prepare in Five Minutes",
    metaDescription:
      "A quick checklist before you start: quiet space, stable internet, notifications off, honest-use rules understood and a clear plan for the full time.",
    eyebrow: "Preparation",
    intro:
      "A few minutes of preparation can prevent the most common problems. Run through these steps before you press start.",
    layout: "steps",
    steps: [
      { title: "Find a quiet space", text: "Choose somewhere you will not be interrupted for the full test time." },
      { title: "Check your connection", text: "A stable internet connection matters. Avoid public networks that drop out." },
      { title: "Silence notifications", text: "Turn off phone and desktop alerts. Switching tabs and idle time are tracked, so stay in the test window." },
      { title: "Clear the desk", text: "You will not need paper or tools. Honest use means no outside aids of any kind." },
      { title: "Start when ready", text: "Answers save automatically, so focus on each question rather than worrying about losing progress." },
    ],
    sections: [
      {
        heading: "The honest-use rules",
        paragraphs: [
          "Work alone, use no outside aids, and do not record or share the questions. These rules protect the meaning of your own score and the fairness of the test for everyone else.",
        ],
      },
      {
        heading: "Device and browser",
        paragraphs: [
          "Use a device you are comfortable with and a screen large enough to see detail in the images clearly. Close unnecessary tabs and apps beforehand so nothing competes for attention or bandwidth.",
        ],
      },
      {
        heading: "Your own state",
        paragraphs: [
          "Have a glass of water, use the bathroom first and make sure you are not hungry. These sound trivial, but small discomforts can distract during a timed test.",
        ],
        bullets: [
          "Rested and alert",
          "Comfortable seating and lighting",
          "No time pressure from other plans",
        ],
      },
      {
        heading: "If something interrupts you",
        paragraphs: [
          "Answers are saved automatically. If a platform issue causes a test to fail, the credit is restored automatically. If your own circumstances spoil an attempt, you can retake with fresh questions later.",
        ],
      },
    ],
    related: ["/individuals/choosing-a-good-time-to-test", "/how-it-works", "/individuals/free-trial-walkthrough"],
    cta: "individual",
    sourceNote: SRC_IND + ", /how-it-works, /terms, /refund",
  },
  {
    slug: "picture-based-format-across-languages",
    title: "A picture-based format that works across languages",
    metaTitle: "Language-Independent IQ Test: Picture-Based Format",
    metaDescription:
      "Why visual, picture-based questions reduce dependence on language and reading, how fairness reviews work, and what this format still cannot remove.",
    eyebrow: "Accessibility",
    intro:
      "All questions are picture-based, so you reason with shapes, patterns and sequences instead of words. This makes the test more accessible to people whatever their first language.",
    layout: "article",
    sections: [
      {
        heading: "Why visuals instead of words",
        paragraphs: [
          "Verbal items depend on vocabulary and reading, which favour people tested in their strongest language. Non-verbal, matrix-style tasks, a tradition going back to John Raven's work in the 1930s, aim to reduce that dependence by presenting problems visually.",
          "MyIQChecker's questions cover pattern recognition, abstract reasoning, symmetry and visual sequencing, none of which require reading a passage.",
        ],
      },
      {
        heading: "Fairness reviews",
        paragraphs: [
          "Picture-based does not automatically mean perfectly fair. Items can still behave differently across groups. MyIQChecker runs fairness reviews, known as differential item functioning (DIF) reviews, across regions and languages, and items flagged in those reviews are retired.",
        ],
      },
      {
        heading: "What the format cannot remove",
        paragraphs: [
          "Familiarity with timed tests, screen use and visual puzzles still varies between people and cultures. Interface text and instructions also need to be understood. Being aware of these factors helps you interpret a result sensibly.",
        ],
        bullets: [
          "Use the free trial to get used to the format",
          "Choose a screen that shows images clearly",
          "Remember results are informational only",
        ],
      },
      {
        heading: "Context in your report",
        paragraphs: [
          "The report includes a geographic benchmark alongside your composite IQ and percentile, adding regional context to the result. Prices are also shown in your local currency, detected automatically.",
        ],
      },
    ],
    related: ["/science", "/individuals/online-iq-testing", "/individuals/personal-iq-test"],
    cta: "learn",
    sourceNote: SRC_IND + ", /science; Raven context is educational",
  },
  {
    slug: "what-you-get-for-3-99",
    title: "What you get for $3.99",
    metaTitle: "What a $3.99 IQ Test Includes",
    metaDescription:
      "A single paid test at $3.99 covers one attempt and a 10-page PDF report with lifetime access. Local prices appear at checkout; the live pricing page rules.",
    eyebrow: "Pricing",
    intro:
      "A single test is listed at $3.99. Here is exactly what that covers, with no subscription and no recurring charge.",
    layout: "feature",
    keyPoints: [
      "One test attempt with fresh randomized questions",
      "A 10-page PDF report",
      "Lifetime access to the report",
      "No subscription",
    ],
    sections: [
      {
        heading: "The attempt",
        paragraphs: [
          "One credit covers one attempt. Questions are picture-based and sampled across pattern recognition, abstract reasoning, symmetry and visual sequencing, with difficulty bands mixed.",
        ],
      },
      {
        heading: "The report",
        paragraphs: [
          "Your report runs to 10 pages: a cover, your composite IQ, percentile, bell-curve placement, sub-skill breakdown with bands from 0 to 4, a geographic benchmark and a written narrative summary. You can download it at any time, and access never expires.",
        ],
      },
      {
        heading: "Price details",
        paragraphs: [
          PRICE_NOTE,
          "Supported currencies include INR, USD, GBP, EUR, AED, SGD and others, detected automatically.",
        ],
      },
      {
        heading: "When a 3-pack makes more sense",
        paragraphs: [
          "If you plan to retake or want to share a test, the 3-pack at $9.99 includes three tests, one of which can go to a friend.",
        ],
      },
      {
        heading: "Refunds",
        paragraphs: [
          "Unused credits can be refunded within 30 days, minus a non-recoverable payment processor fee of about 3%. Consumed credits are not refundable. See the refund policy for full terms.",
        ],
      },
    ],
    related: ["/credits/single-test-vs-3-pack", "/individuals/unlocking-the-full-report", "/pricing", "/refund-policy"],
    cta: "individual",
    sourceNote: SRC_IND + ", /refund, /pricing (currently empty)",
  },
  {
    slug: "privacy-for-individuals",
    title: "Privacy for individual test-takers",
    metaTitle: "Privacy for Individual IQ Test-Takers",
    metaDescription:
      "How individual results are protected: AES-256 encryption, TLS 1.3, EU or India data regions, stated retention periods and no sale of personal data.",
    eyebrow: "Privacy",
    intro:
      "Your results are personal. This page summarizes how MyIQChecker says it protects individual test-takers' data. The privacy policy is the full and authoritative text.",
    layout: "policy",
    sections: [
      {
        heading: "Security measures",
        paragraphs: [
          "Data is encrypted with AES-256 at rest and protected with TLS 1.3 in transit. The service describes itself as GDPR-ready, and data is region-pinned to the EU (Frankfurt) or India (Mumbai).",
        ],
      },
      {
        heading: "How long data is kept",
        paragraphs: ["The stated retention periods are:"],
        bullets: [
          "Results: 5 years",
          "Logs: 30 days",
          "Payment records: 7 years",
        ],
      },
      {
        heading: "What is never done with your data",
        paragraphs: [
          "Personal data is not sold. Your individual answers are not used to train third-party AI models.",
        ],
      },
      {
        heading: "Individual versus organization testing",
        paragraphs: [
          "When you test on your own, your report belongs to your account. If you take a test through an organization's invitation instead, your score and report are shared with that inviting organization.",
        ],
      },
      {
        heading: "Questions and changes",
        paragraphs: [
          "Privacy questions go to privacy@myiqchecker.com, which aims to reply within 30 days. Material policy changes are announced with 14 days' notice.",
        ],
      },
    ],
    related: ["/privacy-policy", "/individuals/signup-process", "/terms-of-service"],
    cta: "learn",
    sourceNote: "myiqchecker.com /privacy, /for-individuals",
  },
  {
    slug: "after-the-test-next-steps",
    title: "After the test: sensible next steps",
    metaTitle: "After Your IQ Test: What to Do Next",
    metaDescription:
      "Finished your test? How to read the report calmly, reflect on sub-skills, decide about retakes and know when to talk to a qualified professional instead.",
    eyebrow: "Next steps",
    intro:
      "Finishing the test is the start of making sense of it. These steps help you get value from your result without reading too much into it.",
    layout: "steps",
    steps: [
      { title: "Read the whole report", text: "Go beyond the composite score. Look at the percentile, bell curve, sub-skill bands and the written summary together." },
      { title: "Note the conditions", text: "Write down when and how you tested, so you can judge the attempt fairly later." },
      { title: "Reflect on sub-skills", text: "Consider which of the four areas felt natural and which felt hard." },
      { title: "Decide on a retake", text: "If conditions were poor, plan a retake later with fresh questions and compare attempts side by side." },
      { title: "Keep it in perspective", text: "Remember the report is informational, not clinical, and IQ is one signal among many." },
    ],
    sections: [
      {
        heading: "Handling a surprising result",
        paragraphs: [
          "Results can be higher or lower than you expected. Either way, avoid big conclusions from one attempt. Fatigue, stress or a bad connection can all shift a single score, and tests differ from one another.",
        ],
      },
      {
        heading: "What a score does not tell you",
        paragraphs: [
          "IQ does not measure creativity, social skills, motivation or domain knowledge. It is not a forecast of success and not a measure of personal worth.",
        ],
      },
      {
        heading: "When to seek professional advice",
        paragraphs: [
          "If you have concerns about learning, attention, memory or wellbeing, or you need an assessment for an educational, clinical or legal purpose, talk to a qualified professional. An online test does not replace a professional assessment.",
        ],
      },
      {
        heading: "Keeping your report",
        paragraphs: [
          "Your report has lifetime access and can be downloaded at any time, so you can revisit it whenever you want to reflect again.",
        ],
      },
    ],
    related: ["/individuals/comparing-attempts", "/individuals/tracking-over-time", "/sample-report", "/faq"],
    cta: "learn",
    sourceNote: SRC_IND + "; interpretation guidance is educational",
  },
];


type Extra = {
  title?: string;
  metaTitle?: string;
  sections: ContentSection[];
  faqs: { q: string; a: string }[];
  /** extra paragraphs appended to existing section at index */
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
  "personal-iq-test": {
    sections: [],
    faqs: [
      { q: "Do I have to pay to try the test?", a: "No. The 20-question trial is free and needs no card. You only pay if you decide to unlock the full report." },
      { q: "Can I take the test more than once?", a: "Yes. Each retake draws fresh randomized questions, and you can compare your attempts side by side afterwards." },
    ],
  },
  "online-iq-testing": {
    sections: [
      {
        heading: "Choosing between online tests",
        paragraphs: [
          "If you are comparing online tests, look for signals of care rather than bold promises. Does the provider explain how scores are calculated? Does it say clearly that results are informational? Does it describe how questions are selected and reviewed for fairness? Tests that promise precise, life-defining answers in a few minutes deserve scepticism.",
          "It also helps to check practical details: whether you can try the format for free, whether you pay once or are pulled into recurring billing, and how long you keep access to your results. MyIQChecker offers a free trial, charges per test with no subscription, and gives lifetime access to unlocked reports.",
        ],
      },
    ],
    faqs: [
      { q: "Is an online IQ score the same as one from a psychologist?", a: "No. A professional assessment is administered and interpreted by a trained specialist. An online result is an informational snapshot." },
      { q: "Can I see how the score is calculated?", a: "Yes. The scoring formula is published on the science page, including how the capped time bonus works." },
      { q: "Does the test need a particular language?", a: "No. Questions are picture-based, so they do not rely on reading or vocabulary in any one language." },
    ],
  },
  "free-trial-walkthrough": {
    sections: [
      {
        heading: "Common questions before starting",
        paragraphs: [
          "People often wonder whether the trial is a cut-down version with easier questions. It uses the same picture-based question style as the paid test, so it is a fair preview of what the full experience feels like. The difference is what you see at the end: a locked overall-score preview rather than the full 10-page report.",
          "Others ask whether they need to prepare. There is nothing to study. The most useful preparation is practical: a quiet room, a stable connection, notifications silenced and twenty uninterrupted minutes.",
        ],
      },
    ],
    faqs: [
      { q: "Do I need a payment card for the trial?", a: "No. The trial is free and no card is needed." },
      { q: "Can I pause the trial?", a: "The trial is timed at 20 minutes, and idle time is tracked, so it is best to start only when you can finish in one sitting." },
    ],
  },
  "unlocking-the-full-report": {
    sections: [
      {
        heading: "Getting the most from the report",
        paragraphs: [
          "Read the report in order rather than jumping straight to the headline number. The bell curve and percentile explain where a score sits relative to others, which is often more intuitive than the score itself. A percentile describes the share of people in the comparison group who scored at or below a given level; it is not a percentage of questions answered correctly.",
          "Then spend time with the sub-skill bands and the narrative. They turn a single figure into a profile you can reflect on, and they give you something concrete to compare if you retake later. Because the PDF is yours for life, you can return to it whenever it is useful, and download it again at any time.",
        ],
      },
    ],
    faqs: [
      { q: "Does report access expire?", a: "No. Access to an unlocked report never expires, and you can download it at any time." },
      { q: "Can I preview the report format before paying?", a: "Yes. The sample report page shows the structure and sections of the full report." },
    ],
  },
  "signup-process": {
    sections: [
      {
        heading: "What happens after you sign up",
        paragraphs: [
          "Once your account exists, everything you do is kept together: free trial results, purchased credits, unlocked reports and later attempts. This is what makes side-by-side comparison possible, and it is why the same account should be used each time you test.",
          "If you are buying credits, the checkout shows the price in the currency matched to your detected country. Listed prices are $3.99 for a single test and $9.99 for a 3-pack, and the live pricing page is authoritative. Nothing renews automatically, because there is no subscription.",
        ],
      },
    ],
    faqs: [
      { q: "Why is my phone number needed?", a: "A phone number is one of the standard signup details alongside name, email and password. The privacy policy explains how personal data is handled." },
      { q: "Can someone under 13 sign up?", a: "No. The minimum age is 13, and users under 18 need parental consent." },
      { q: "Where do I go with an account problem?", a: "Contact support@myiqchecker.com. Support hours are Monday to Friday, 9:00 to 18:00 IST." },
    ],
  },
  "locked-preview-explained": {
    sections: [
      {
        heading: "Why the score is locked rather than hidden",
        paragraphs: [
          "Showing a locked preview is a middle ground. You know the trial counted and was scored, but the detailed interpretation, which is where most of the value lies, sits in the full report. That way the free trial stays genuinely free, while people who want the complete picture can choose to pay for it.",
          "A lone overall number without context can also be misleading. The percentile, bell curve and sub-skill bands in the report help explain what a score means, so keeping them together is more responsible than handing out a bare figure.",
        ],
      },
      {
        heading: "If the trial did not go well",
        paragraphs: [
          "Interruptions, a weak connection or simple tiredness can all affect a short timed test. If that happened, there is no need to unlock the preview. You can take a paid test later, under better conditions, with fresh randomized questions. Paid attempts can be compared side by side once you have more than one.",
        ],
      },
    ],
    faqs: [
      { q: "Is there a time limit for unlocking?", a: "There is no pressure to decide immediately. Check the live site for the current unlock options." },
    ],
  },
  "retaking-the-test": {
    sections: [
      {
        heading: "Preparing for a retake",
        paragraphs: [
          "The best preparation for a retake is improving the conditions, not drilling puzzles. Practising very similar items mainly builds familiarity with a format, which can nudge a score without reflecting any change in underlying reasoning. Focus instead on rest, a quiet environment and a stable connection.",
          "It also helps to leave some time between attempts. A retake an hour after the first one mostly tells you how tired you are. A retake on a different, well-rested day gives a more independent data point that is worth comparing.",
        ],
      },
    ],
    faqs: [
      { q: "Will I see the same questions?", a: "No. Each attempt draws fresh randomized questions from a balanced sample across the four sub-skills." },
      { q: "What if a retake fails for technical reasons?", a: "If a test fails or a platform issue interrupts it, the credit is restored automatically." },
    ],
  },
  "tracking-over-time": {
    title: "Building your own testing record",
    sections: [
      {
        heading: "Deciding what you want to learn",
        paragraphs: [
          "Before you build a record, decide what question it is meant to answer. Some people want to know how consistent their results are. Others want to see how conditions such as sleep or time of day relate to their performance. A clear question tells you how often to test and what to note each time.",
          "Keep expectations modest. Reasoning ability in adults is generally fairly stable over short periods, so large swings between attempts are more likely to reflect circumstances, question sampling or norm updates than a real change in ability.",
        ],
      },
    ],
    faqs: [
      { q: "How long are my results kept?", a: "Results are retained for 5 years under the privacy policy, and unlocked reports have lifetime access." },
      { q: "Can I download old reports again?", a: "Yes. Unlocked reports can be downloaded at any time." },
    ],
  },
  "comparing-attempts": {
    title: "How to read two attempts side by side",
    metaTitle: "Reading Two IQ Test Attempts Side by Side",
    sections: [
      {
        heading: "A worked way of comparing",
        paragraphs: [
          "Begin by writing down the conditions of each attempt. Next, compare the composite scores and ask whether the gap is small enough to be ordinary variation. Then move to the sub-skills: did the same areas come out stronger or weaker both times? Finally, read each narrative summary to see whether the overall story is consistent.",
          "This order keeps you from anchoring on the first number you see. Often the most useful conclusion is not 'my score went up' but 'symmetry is consistently my strongest area', which is a more stable and more interesting insight.",
        ],
      },
    ],
    faqs: [
      { q: "Why might two attempts differ?", a: "Fresh questions, conditions such as fatigue or stress, connection quality and quarterly norm refreshes can all contribute." },
      { q: "Do I need a paid report for each attempt I compare?", a: "Comparison is built around your attempts and their reports. Check your account for the attempts available to compare." },
    ],
  },
  "testing-with-a-friend": {
    sections: [
      {
        heading: "Making the comparison meaningful",
        paragraphs: [
          "If you both decide to share results, look at the full reports rather than just the headline score. Two people often have quite different sub-skill profiles even when their composites are close. One might be strongest at visual sequencing and the other at symmetry. Talking about those differences, and about how each of you approached the questions, is usually more interesting than who scored higher.",
          "Keep the questions themselves out of the conversation. Describing specific items breaks the honest-use rules and can spoil future attempts for both of you.",
        ],
      },
    ],
    faqs: [
      { q: "Does my friend need their own account?", a: "Yes. The transferred credit is used on your friend's own account, so the attempt and report are theirs." },
      { q: "Can my friend see my results?", a: "Only if you choose to share them. Your report stays in your account." },
    ],
  },
  "refer-and-earn": {
    sections: [
      {
        heading: "What to tell a friend",
        paragraphs: [
          "A good referral message is short and honest. Explain that the test uses picture-based questions, that there is a free 20-question trial with no card needed, and that the full 10-page report is optional. Mention that results are informational rather than clinical, so expectations stay realistic.",
          "Avoid overselling. Phrases that promise a definitive measure of intelligence or a guaranteed outcome misrepresent what any online test can do, and they tend to disappoint the people you care about.",
        ],
      },
    ],
    faqs: [
      { q: "Do I earn a bonus when my friend tries the free trial?", a: "No. The bonus applies when a referred friend takes their first paid test." },
      { q: "Where can I see current referral terms?", a: "Current refer & earn details are shown in your account and on the live site." },
    ],
  },
  "for-students": {
    sections: [
      {
        heading: "Talking to parents or guardians",
        paragraphs: [
          "If you are under 18, you need parental consent, and it is worth talking it through. Explain what the test is, that the trial is free, and that a paid report is optional. Share the privacy page so they can see how data is handled: AES-256 encryption at rest, TLS 1.3 in transit and no sale of personal data.",
          "If anyone has concerns about learning, attention or wellbeing, the right step is a conversation with a school counsellor, doctor or qualified psychologist, not an online test.",
        ],
      },
    ],
    faqs: [
      { q: "Can my school use this for a class?", a: "MyIQChecker does not offer a school product. Organization features are designed for HR teams, recruiters and educators managing their own programmes." },
      { q: "Will studying improve my score?", a: "The questions do not test subject knowledge. Rest and good testing conditions matter more than revision." },
    ],
  },
  "adults-returning-to-testing": {
    sections: [
      {
        heading: "Common worries and how to handle them",
        paragraphs: [
          "Some adults feel anxious about being tested again, especially if an earlier experience was stressful. It can help to remember that this is a private, informational exercise. Nobody else sees your result unless you share it, and there is no pass or fail.",
          "Others worry that they are out of practice with screens or timed tasks. Using a familiar device and starting with the free trial removes most of that uncertainty. If a technical problem causes a test to fail, the credit is restored automatically.",
        ],
      },
    ],
    faqs: [
      { q: "Is there an upper age limit?", a: "No upper limit is stated. The minimum age is 13." },
      { q: "Will an employer see my result?", a: "Not when you test as an individual. Only tests taken through an organization's invitation share score and report with that organization." },
    ],
  },
  "for-self-learners": {
    sections: [
      {
        heading: "Turning reflection into action",
        paragraphs: [
          "A report can prompt useful questions about how you learn. If visual sequencing felt hard, you might notice that you prefer step-by-step written explanations to diagrams, or the reverse. These are observations about preference and comfort, not fixed limits, and they can guide how you choose learning materials.",
          "Be cautious about 'brain training' claims. Research on whether practising narrow puzzles transfers to broader thinking is mixed. Learning things you genuinely care about, with good sleep and regular practice, is a more reliable path than chasing a higher score.",
        ],
      },
    ],
    faqs: [
      { q: "Does the test measure what I have learned?", a: "No. It focuses on visual reasoning and does not measure domain knowledge." },
      { q: "Should I retake after learning something new?", a: "You can, but changes between attempts mostly reflect conditions and question sampling rather than new knowledge." },
    ],
  },
  "choosing-a-good-time-to-test": {
    sections: [
      {
        heading: "Planning around the rest of your day",
        paragraphs: [
          "Look at your calendar before committing. A test squeezed in before an important meeting tends to be rushed, because part of your mind is already elsewhere. A slot with nothing urgent afterwards lets you settle in and give each question proper attention.",
          "Small physical factors also matter. Light caffeine at your usual level is fine, but a large meal or unusual stimulants right before testing can leave you sluggish or jittery. Comfortable lighting reduces eye strain on image-based questions, and a screen large enough to see detail helps too.",
        ],
      },
    ],
    faqs: [
      { q: "Is morning always best?", a: "No. Pick the time of day when you personally feel most alert." },
      { q: "Should I test while unwell?", a: "It is better to wait. Illness and fatigue can lower a single attempt." },
    ],
  },
  "test-day-checklist": {
    sections: [
      {
        heading: "A one-minute pre-start review",
        paragraphs: [
          "Right before you begin, pause briefly. Ask yourself whether you have the full time free, whether anyone is likely to interrupt, and whether your connection is steady. If any answer is no, it is fine to wait. Starting under poor conditions is the most common reason people feel an attempt did not represent them.",
          "Once you start, keep a steady pace. If a question is taking too long, give it your best answer and move on rather than burning time.",
        ],
      },
    ],
    faqs: [
      { q: "Will I lose answers if my browser hiccups?", a: "Answers save automatically. If a platform issue causes the test to fail, the credit is restored automatically." },
      { q: "Can I use scrap paper?", a: "Honest use means no outside aids. The questions are designed to be reasoned through on screen." },
    ],
  },
  "picture-based-format-across-languages": {
    sections: [
      {
        heading: "Why this matters for people who live across languages",
        paragraphs: [
          "Many people study, work and think in more than one language. On a verbal test, someone tested outside their strongest language can be disadvantaged in ways that have nothing to do with reasoning. A visual format reduces that particular source of error, which makes results easier to interpret for multilingual test-takers.",
          "This is also one reason organizations with international candidates may prefer non-verbal formats. Even so, a picture-based test is one input, and results should always be read alongside other information.",
        ],
      },
    ],
    faqs: [
      { q: "Do I need to read instructions in English?", a: "Questions are picture-based. Interface text and instructions still need to be understood, so allow time to read them carefully." },
      { q: "Are biased questions removed?", a: "Items flagged in fairness (DIF) reviews across regions and languages are retired." },
    ],
  },
  "what-you-get-for-399": {
    paras: {
      0: [
        "Each attempt is timed, and timing feeds into scoring through a capped time bonus, but accuracy carries most of the weight. Answers save automatically while you work, so a brief hiccup does not wipe your progress.",
      ],
      1: [
        "The report is designed to be read, not just glanced at. The percentile and bell curve place your score in context, while the sub-skill bands and narrative show the shape of your performance, which is useful if you later retake and compare attempts side by side.",
      ],
    },
    sections: [
      {
        heading: "What the price does not include",
        paragraphs: [
          "A single purchase is not a clinical assessment and does not include a professional consultation or interpretation session. It is an informational reasoning test with a detailed report. If you need an evaluation for educational, clinical or legal purposes, a qualified professional is the right route.",
        ],
      },
    ],
    faqs: [
      { q: "Is the $3.99 price charged every month?", a: "No. It is a one-off price for one test. There is no subscription." },
      { q: "Why is the price different in my currency?", a: "Local-currency prices are shown at checkout and may not be a direct conversion. The checkout price and the live pricing page are authoritative." },
      { q: "Does the price include the full report?", a: "Yes. A paid test includes the 10-page PDF report with lifetime access." },
      { q: "Can I give my test to someone else?", a: "Credits can be sent to a friend, and a 3-pack includes one test designed to be shared." },
      { q: "What if the test fails technically?", a: "If a test fails or a platform issue occurs, the credit is restored automatically." },
    ],
  },
  "privacy-for-individuals": {
    paras: {
      0: [
        "In plain terms, encryption at rest means stored data is scrambled so it cannot be read without the right keys, while encryption in transit protects information as it travels between your browser and the service. Region pinning means your data is kept in a specific location rather than spread across many countries.",
      ],
      1: [
        "Retention periods differ because the data serves different purposes. Results are kept long enough for you to revisit and compare attempts, operational logs are short-lived, and payment records are held for the longer period typically needed for financial and tax obligations.",
      ],
      3: [
        "Before accepting an invitation from an employer, recruiter or educator, it is reasonable to ask how they will use your result and who will see it. External cohort viewers that an organization adds see only the score and report, with no personal data and no PDF.",
      ],
    },
    sections: [
      {
        heading: "Simple steps you can take",
        paragraphs: [
          "Platform security is only part of privacy. Use a strong, unique password, keep your email address current, and avoid signing in on shared devices. If you download your PDF report, store it somewhere you control, because a downloaded file is outside the platform's protections.",
        ],
      },
    ],
    faqs: [
      { q: "Are my answers used to train AI?", a: "Individual answers are not used to train third-party AI models." },
      { q: "Where is my data stored?", a: "Data is region-pinned to the EU (Frankfurt) or India (Mumbai)." },
      { q: "Who do I contact about my data?", a: "Email privacy@myiqchecker.com. The stated reply time is within 30 days." },
      { q: "Will I be told if the policy changes?", a: "Material policy changes are announced with 14 days' notice." },
    ],
  },
  "after-the-test-next-steps": {
    sections: [
      {
        heading: "Talking about your result with others",
        paragraphs: [
          "Sharing a result is entirely your choice. If you do, share the context as well as the number: the percentile, the sub-skill profile and the conditions you tested under. That helps others understand it the way it was meant, as one snapshot of visual reasoning.",
          "Be careful about using a score to label yourself or anyone else. Strengths in creativity, empathy, persistence and practical knowledge do not show up on a reasoning test, and they often matter just as much in everyday life.",
        ],
      },
    ],
    faqs: [
      { q: "Should I retake straight away?", a: "Usually not. A retake on a different, well-rested day gives a more independent data point." },
      { q: "Is my report a diagnosis?", a: "No. It is informational and not a clinical assessment." },
    ],
  },
};

const more: Record<string, Record<number, string[]>> = {
  "retaking-the-test": {
    2: [
      "A useful way to think about this is that every score carries some uncertainty. Test designers describe this with ideas such as the standard error of measurement: an observed score is best read as a range around a likely value, not a precise point. Two results that sit close together are usually telling the same story, and only a consistent pattern across several attempts deserves much weight.",
    ],
  },
  "tracking-over-time": {
    0: [
      "Keep your records together in one place. Downloading each PDF report and storing it in a dedicated folder, with a file name that includes the date, makes it simple to review your history even outside your account. Pair each report with your notes on conditions so the context stays attached to the number.",
    ],
    2: [
      "Notes do not need to be elaborate. A sentence or two written straight after the attempt, while it is fresh, is enough. Over time these notes often reveal practical lessons, such as which time of day or which device suits you best, that make future attempts fairer snapshots.",
    ],
  },
  "comparing-attempts": {
    0: [
      "Keep in mind that each attempt draws a different set of randomized questions from a balanced sample. Two attempts are therefore two separate samples of your reasoning, not the same exam marked twice, which is exactly why comparing them is informative.",
    ],
  },
  "testing-with-a-friend": {
    0: [
      "Agree on timing before the credit is sent. Some friends like to test on the same day and talk afterwards; others prefer to test whenever suits them and share later. Either way works, as long as each attempt is taken independently and under good conditions.",
    ],
  },
  "refer-and-earn": {
    0: [
      "Because the reward depends on a paid test, the programme naturally favours genuine recommendations over mass sharing. A friend who tries the free trial first and then decides the full report is worthwhile is the kind of referral it is designed for. Many people find it is best to suggest the free trial and let the friend decide in their own time.",
    ],
  },
  "for-students": {
    1: [
      "This also means there is nothing to revise. Unlike a school exam, the most helpful preparation is simply arriving rested and focused. If you have never seen this style of question before, the free trial is a good, low-pressure introduction.",
    ],
  },
  "adults-returning-to-testing": {
    1: [
      "The trial also lets you check practical things: whether your screen shows the images clearly, whether your connection is stable where you plan to test, and how the 20-minute timer feels. Sorting these out in advance means a later paid attempt reflects your reasoning rather than unfamiliarity with the setup.",
    ],
  },
  "for-self-learners": {
    1: [
      "You could, for instance, compare the bands with your own experience of learning. Do you tend to enjoy subjects built on spotting patterns, or ones built on following a sequence of steps? Such comparisons are informal and personal, but they can make the report more meaningful than a single figure.",
    ],
  },
  "choosing-a-good-time-to-test": {
    0: [
      "Timing also matters because the test is timed. A capped time bonus contributes to scoring, so a sluggish day can affect both accuracy and pace. You cannot control everything, but choosing a sensible slot removes the most avoidable sources of noise.",
    ],
    2: [
      "Testing right after exercise, a heavy meal or a stressful conversation is also worth avoiding. Give yourself a few calm minutes beforehand to settle into a focused state.",
    ],
  },
  "test-day-checklist": {
    1: [
      "If you are on a laptop, plug it in so a low battery warning does not interrupt you. Make sure browser zoom shows each image fully without needing to scroll, since scrolling back and forth costs time and attention.",
    ],
  },
  "picture-based-format-across-languages": {
    0: [
      "Visual items can still vary in style and difficulty. Some ask you to continue a sequence, others to find the piece that completes a symmetrical figure, and others to identify an abstract rule linking several shapes. Mixing these types and difficulty bands gives a broader view of non-verbal reasoning than any single item type would.",
    ],
  },
  "after-the-test-next-steps": {
    0: [
      "Give yourself a little time before drawing conclusions. Reading the report a second time a day or two later, when the experience of the test is less fresh, often leads to a calmer and more balanced interpretation.",
    ],
  },
};

const deep: Record<string, ContentSection> = {
  "personal-iq-test": {
    heading: "A typical path",
    paragraphs: [
      "Most people follow a similar route. They take the free trial on a quiet evening, see the locked preview, and decide whether the full report is worth it. Those who unlock it read the composite score alongside the percentile and sub-skill bands, then come back weeks or months later for a retake with fresh questions to see how consistent their results are.",
      "Nothing in that path is compulsory. You can stop after the trial, unlock a single report and never return, or build a longer personal record over time.",
    ],
  },
  "online-iq-testing": {
    heading: "Next steps",
    paragraphs: [
      "If you are curious, start with the free trial and judge the format for yourself. Read the science page to understand how scores are calculated, and look at the sample report to see what the full result contains. That way you know exactly what you are getting before you spend anything.",
    ],
  },
  "free-trial-walkthrough": {
    heading: "Scenario: a trial that was interrupted",
    paragraphs: [
      "You start the trial, and halfway through a delivery arrives and you step away for several minutes. Idle time is tracked, and you finish feeling the attempt was not your best. That is useful information: you have learned what the format feels like and what to change next time. If you later buy a test, choose a slot with no expected interruptions and silence your phone first.",
      "If the trial went smoothly instead, the preview is a fair sign of how a paid attempt would feel.",
    ],
  },
  "unlocking-the-full-report": {
    heading: "Scenario: reading the report for the first time",
    paragraphs: [
      "You unlock your report and see your composite IQ. Instead of stopping there, you check the percentile to understand where it sits, then look at the bell curve for a visual sense of the distribution. The sub-skill bands show symmetry at a higher band than visual sequencing, and the narrative summary ties these observations together.",
      "You save the PDF to a folder with the date in the file name and jot down the conditions you tested under. If you retake later, you now have everything needed for a fair side-by-side comparison.",
    ],
  },
  "signup-process": {
    heading: "Troubleshooting common signup issues",
    paragraphs: [
      "If you do not receive account emails, check your spam or promotions folder and make sure the address was typed correctly. If the currency shown later looks wrong, for example because you signed up while travelling, contact support before paying. If you are under 18, make sure a parent or guardian has agreed before you create the account.",
      "For anything else, support@myiqchecker.com is the right contact, Monday to Friday, 9:00 to 18:00 IST.",
    ],
  },
  "locked-preview-explained": {
    heading: "What to do next",
    paragraphs: [
      "If you are happy with how the trial went, the simplest next step is to look at the sample report and decide whether the full breakdown is worth it to you. If you are unsure, take a day to think. If the trial conditions were poor, plan a better-prepared paid attempt later.",
      "Whichever you choose, remember that the preview and the full report are informational, not a clinical assessment, and that IQ is one signal among many.",
    ],
  },
  "retaking-the-test": {
    heading: "Scenario: a disappointing first attempt",
    paragraphs: [
      "You took your first paid test late in the evening after a long day and felt rushed. The result was lower than you expected. Two weeks later, on a rested Saturday morning with your phone silenced, you use a second credit. The new attempt draws fresh questions, and the composite comes out somewhat higher, with the same sub-skill showing as your strongest.",
      "The sensible reading is not that your ability changed, but that conditions matter and that your sub-skill profile is fairly consistent.",
    ],
  },
  "tracking-over-time": {
    heading: "Scenario: a year of occasional testing",
    paragraphs: [
      "Someone tests three times over a year, each attempt a few months apart, and notes sleep, time of day and device each time. Their composite scores land close together, while one attempt taken on a phone during a busy week sits a little lower. The lesson they draw is practical: test on a larger screen on a calm day. That is a more useful outcome than chasing a particular number.",
    ],
  },
  "comparing-attempts": {
    heading: "Scenario: two similar scores, different profiles",
    paragraphs: [
      "Your two composites are close, but in one attempt abstract reasoning is a band higher and in the other pattern recognition is. Rather than concluding that you improved in one area and declined in another, you note that different random questions were drawn each time. A third attempt later on would show whether either difference persists. Until then, the safest conclusion is that your overall performance was consistent.",
    ],
  },
  "testing-with-a-friend": {
    heading: "Scenario: an evening with a friend",
    paragraphs: [
      "You bought a 3-pack and sent the transferable credit to a friend. You agree to test on the same evening in separate rooms, each with phones silenced. Afterwards you share reports over dinner. Your composites are similar, but your friend's visual sequencing band is higher while yours is stronger on symmetry. You talk about how you each approached the puzzles, without discussing specific questions, and agree it was an interesting comparison rather than a contest.",
    ],
  },
  "refer-and-earn": {
    heading: "Scenario: a referral that works well",
    paragraphs: [
      "A colleague asks what the test is like after you mention it. You explain the picture-based format, suggest they try the free trial and share your referral. They take the trial, decide they want the full report and take their first paid test. Bonus credits are then added to your account under the current terms, and you later use one for a retake. Nobody was pressured, and the recommendation was honest.",
    ],
  },
  "for-students": {
    heading: "Scenario: testing during a school break",
    paragraphs: [
      "A 16-year-old is curious after a class discussion about intelligence. They talk to a parent, who reads the privacy page and gives consent. During a holiday week, they take the free trial in a quiet room in the morning, then decide together whether to unlock the full report. They treat the result as an interesting snapshot of visual reasoning, not as something that defines their studies or future plans.",
    ],
  },
  "adults-returning-to-testing": {
    heading: "Scenario: returning after many years",
    paragraphs: [
      "An adult remembers a score from a school test decades ago and wonders how they would do now. They take the free trial on a weekend, find the format comfortable, and unlock a full report. The new result differs from the old number, which is unsurprising given different tests and norms. Instead of comparing the two directly, they focus on the sub-skill profile and the percentile, which describe today's result in its own context.",
    ],
  },
  "for-self-learners": {
    heading: "Scenario: using the report as a prompt",
    paragraphs: [
      "A self-taught programmer takes the test out of curiosity. The report shows pattern recognition as a relative strength and symmetry as less strong. They do not set out to train symmetry puzzles. Instead, they reflect that they enjoy spotting recurring structures in code, and that diagrams with mirrored layouts sometimes slow them down. The report becomes a prompt for self-reflection rather than a target to chase.",
    ],
  },
  "choosing-a-good-time-to-test": {
    heading: "Scenario: picking a slot in a busy week",
    paragraphs: [
      "You have a demanding work week ahead. Rather than squeezing the test into a lunch break between meetings, you look at your calendar and choose Saturday morning after breakfast, when nothing else is planned. You tell your household you need half an hour of quiet, silence notifications and sit at a desk with a larger screen. The attempt then reflects a typical good day for you, which is the most useful kind of snapshot.",
    ],
  },
  "test-day-checklist": {
    heading: "Scenario: a smooth test session",
    paragraphs: [
      "Ten minutes before starting, you plug in your laptop, close other tabs, silence your phone and put a glass of water within reach. You read the instructions once, start the test and keep a steady pace, moving on when a question takes too long. Answers save as you go. When you finish, you note the time, how you felt and any distractions, ready for future comparison.",
    ],
  },
  "picture-based-format-across-languages": {
    heading: "Scenario: a multilingual test-taker",
    paragraphs: [
      "Someone who grew up speaking one language and now works in another wonders whether a test would be fair to them. Because the questions are picture-based, they reason with shapes and patterns rather than words. They read the instructions carefully, take the free trial to get used to the format, and later read their report knowing that vocabulary in a second language was not part of the score.",
    ],
  },
  "what-you-get-for-399": {
    heading: "Scenario: one test, start to finish",
    paragraphs: [
      "You buy a single test, see the local-currency price at checkout and pay once. On a quiet afternoon you take the attempt, then open your 10-page report: composite IQ, percentile, bell curve, four sub-skill bands, geographic benchmark and a written summary. You download the PDF and keep it. A year later you can still open it in your account, because access never expires.",
    ],
  },
  "privacy-for-individuals": {
    heading: "Scenario: asking about your data",
    paragraphs: [
      "You want to know what is stored about you. You email privacy@myiqchecker.com from the address linked to your account and describe your question clearly. The stated reply time is within 30 days. Meanwhile, you review the privacy policy, which describes encryption, data regions and retention periods. If the policy changes materially, you will receive 14 days' notice.",
    ],
  },
  "after-the-test-next-steps": {
    heading: "Scenario: a result that raises questions",
    paragraphs: [
      "Someone finishes the test and finds the result has made them wonder about difficulties they have noticed with concentration at work. They recognise that an online reasoning test cannot answer that question. They save their report, note the conditions and book a conversation with their doctor, who can suggest a proper assessment if appropriate. The test prompted reflection; the professional provides the answers.",
    ],
  },
};

const tail: Record<string, string> = {
  "signup-process":
    "Once you are signed in, a good first step is the free 20-question trial. It confirms everything works on your device and shows you the question format before you decide on a paid test.",
  "locked-preview-explained":
    "If you decide to unlock, set aside a little time to read the report properly rather than skimming it, so the extra detail actually adds to your understanding.",
  "comparing-attempts":
    "If you do take a third attempt, try to match the conditions of your best-prepared earlier attempt, such as time of day and device, so the comparison is as fair as possible.",
  "testing-with-a-friend":
    "If one of you would rather keep a result private, that is completely fine. The value of the exercise lies in each person's own reflection, not in comparing numbers.",
  "refer-and-earn":
    "If your colleague had decided the test was not for them after the trial, that would also have been a fine outcome. A good referral gives people the information to choose for themselves.",
  "for-students":
    "If questions about learning or attention come up along the way, the student and parent speak with the school or a qualified professional, since an online test is not designed to answer those questions.",
  "adults-returning-to-testing":
    "If they test again in the future, they will compare like with like: the same test format, similar conditions and the side-by-side comparison view.",
  "for-self-learners":
    "Months later, they take a second attempt out of curiosity and compare the two reports side by side. The overall shape is similar, which they find reassuring rather than limiting. Their learning goals stay focused on projects they care about, and the reports remain a pleasant point of reflection along the way.",
  "choosing-a-good-time-to-test":
    "If an unexpected interruption still occurs, you note it and, if needed, plan a retake on another calm day. Over time you learn which slots suit you best, and future attempts become easier to schedule.",
  "test-day-checklist":
    "If a platform problem had interrupted the session, the credit would have been restored automatically. Because you prepared well, the result reflects your reasoning on a normal good day, and your notes make later comparisons more meaningful.",
  "picture-based-format-across-languages":
    "They still keep the usual caveats in mind: familiarity with timed visual puzzles varies between people, and the report is informational rather than clinical. Within those limits, the picture-based format gives them a more comparable snapshot than a word-heavy test in their second language would. If they retake later, the same format keeps the comparison consistent.",
  "privacy-for-individuals":
    "If you have tested through an organization's invitation as well as on your own, mention this when you write, since results from invited tests are shared with the inviting organization. For security concerns, such as a suspected vulnerability, the separate security@myiqchecker.com address is the right channel. Keeping your own records of what you asked and when makes any follow-up straightforward.",
  "after-the-test-next-steps":
    "Meanwhile, they keep their report as a personal reference, treating it as one piece of information rather than a conclusion. If they test again in future, they will compare attempts side by side under similar conditions, and they will continue to read each result in the context of everything else they know about themselves.",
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
