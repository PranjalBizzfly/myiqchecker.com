import type { ContentPage } from "../types";

export const pages: ContentPage[] = [
  {
    slug: "what-is-iq",
    title: "What Is IQ?",
    metaTitle: "What Is IQ? A Plain-Language Introduction",
    metaDescription:
      "Learn what an IQ score is, how it is calculated against a norm group, what the number 100 means and why an IQ is a relative measure rather than a fixed trait.",
    eyebrow: "Foundations",
    intro:
      "IQ, short for intelligence quotient, is a standardized score that describes how a person performed on a set of reasoning tasks compared with a reference group of people of similar age. It is a useful summary, but it is only one way of describing a mind.",
    layout: "article",
    keyPoints: [
      "IQ is a relative score, comparing you with a norm group.",
      "Modern tests set the average at 100 with a standard deviation of 15.",
      "About two thirds of people score between 85 and 115.",
      "A single score always carries some measurement error.",
    ],
    sections: [
      {
        heading: "A score that compares, not a quantity that counts",
        paragraphs: [
          "An IQ score is not a count of how much intelligence someone has in the way a scale counts kilograms. Instead, it tells you where a performance sits relative to other people who took the same test under similar conditions. If your score is 100, your performance matched the average of the reference group. A score of 115 means you performed one standard deviation above that average.",
          "This relative nature is the most important idea to grasp. The same raw performance could translate into different IQ scores on different tests, or on the same test normed in different decades, because the comparison group changes.",
        ],
      },
      {
        heading: "Where the word quotient comes from",
        paragraphs: [
          "Early twentieth-century psychologists calculated intelligence as a ratio: mental age divided by chronological age, multiplied by 100. A ten-year-old performing like a typical twelve-year-old would receive a ratio IQ of 120. The word quotient survives from that formula.",
          "Today almost all professional tests use a deviation IQ instead, which places a score on a normal distribution for a specific age group. The name stayed, even though the arithmetic changed.",
        ],
      },
      {
        heading: "What the number can and cannot tell you",
        paragraphs: [
          "A well-constructed IQ test samples abilities such as reasoning with novel patterns, working with numbers, verbal understanding, spatial thinking and working memory. The overall score summarizes performance across those tasks on a particular day.",
          "It does not capture creativity, motivation, character, practical wisdom or specific knowledge in depth. It can be affected by fatigue, anxiety, unfamiliarity with the test format and language background. For that reason, psychologists treat a score as an estimate with a margin of error, not a final verdict.",
        ],
        bullets: [
          "Good for: a standardized snapshot of reasoning performance.",
          "Not designed for: judging a person's worth or predicting an individual's future with certainty.",
          "Not a diagnosis: clinical decisions require a qualified professional.",
        ],
      },
      {
        heading: "How to read your own score sensibly",
        paragraphs: [
          "Treat any score as a range rather than a single point, look at the percentile to understand your position, and consider the conditions under which you took the test. An online test can be an interesting, low-stakes look at your reasoning skills, but it is not a substitute for an assessment by a licensed psychologist.",
          "The pages in this learning section explain each of these ideas in more depth, from standard deviations to reliability and norm groups.",
        ],
      },
    ],
    faqs: [
      { q: "Is an IQ score fixed for life?", a: "No. Scores tend to be fairly stable in adulthood, but they can shift with age, education, health, practice and testing conditions. Any single score is best treated as an estimate of current performance rather than a permanent property." },
      { q: "Does a score of 100 mean I got half the questions right?", a: "No. A score of 100 means your performance matched the average of the norm group. On a well-designed test, average performers typically miss a fair number of harder items." },
      { q: "What does an online IQ test tell me?", a: "A well-built online test gives a low-stakes snapshot of reasoning performance under the conditions you took it in. It can be interesting and informative, but it is not a clinical assessment and cannot diagnose anything." },
    ],
    related: ["/learn/what-iq-tests-measure", "/learn/mean-100-sd-15-convention", "/learn/percentiles-explained", "/science"],
    cta: "learn",
    sourceNote: "educational",
  },
  {
    slug: "what-iq-tests-measure",
    title: "What Do IQ Tests Actually Measure?",
    metaTitle: "What IQ Tests Measure and What They Leave Out",
    metaDescription:
      "A clear look at the abilities IQ tests sample, from pattern reasoning to working memory, and the important human qualities that standard tests do not measure.",
    eyebrow: "Foundations",
    intro:
      "IQ tests measure performance on carefully designed cognitive tasks. Knowing which tasks are included, and which qualities are left out, helps you interpret any result with appropriate confidence.",
    layout: "article",
    keyPoints: [
      "Tests sample several cognitive abilities, not every ability.",
      "Common areas include reasoning, verbal, numerical, spatial and memory tasks.",
      "The composite score summarizes performance across subtests.",
      "Many valuable qualities fall outside what IQ tests measure.",
    ],
    sections: [
      {
        heading: "A sample of mental tasks",
        paragraphs: [
          "No test can observe intelligence directly. Instead, test developers build a set of tasks that require thinking, then record how accurately (and sometimes how quickly) people complete them. The test is a sample of behaviour, chosen because performance on these tasks tends to relate to performance on many other intellectual tasks.",
          "Different tests use different mixes of tasks. Comprehensive clinical batteries may include a dozen or more subtests, while shorter screening or online tests focus on a few areas.",
        ],
      },
      {
        heading: "Common ability areas",
        paragraphs: [
          "Most modern tests draw on a familiar set of task types. Each is intended to engage a slightly different aspect of reasoning, and together they provide a broader picture than any single task could.",
        ],
        bullets: [
          "Abstract or pattern reasoning: completing matrices and sequences of shapes.",
          "Verbal reasoning: understanding word relationships, analogies and meanings.",
          "Numerical reasoning: working with number series and quantitative problems.",
          "Spatial reasoning: mentally rotating, folding or assembling figures.",
          "Working memory and processing speed: holding and manipulating information quickly.",
        ],
      },
      {
        heading: "From subtests to a composite",
        paragraphs: [
          "Performance on each subtest is converted into a standard score using norms. These are then combined into index scores and an overall composite, often called the full-scale IQ. The composite is usually more reliable than any individual subtest because it is based on more items.",
          "Looking at the profile of subtest scores can be informative, but differences between subtests should be interpreted cautiously, since each subtest score carries its own measurement error.",
        ],
      },
      {
        heading: "What lies outside the test",
        paragraphs: [
          "IQ tests are not designed to measure creativity, emotional understanding, persistence, curiosity, ethical judgement, artistic or athletic skill, or expertise built over years in a particular field. They also say little about how a person will choose to use their abilities.",
          "Keeping these limits in mind is part of using tests responsibly. A score describes performance on specific tasks under specific conditions, and it works best as one piece of information among many.",
        ],
      },
      {
        heading: "Why task variety matters",
        paragraphs: [
          "Using several task types reduces the chance that a score reflects one narrow skill or a quirk of a single format. Someone who is unfamiliar with number series, for example, will still have the chance to show reasoning on visual or verbal items. Combining many items also averages out some of the random error that affects any single question, which is why longer and more varied tests tend to produce more stable composites.",
          "It also explains why short tests should be read more cautiously. A test with only one item type, or only a handful of items, offers a narrower and less precise sample of behaviour, even when each item is well designed. When comparing two tests, it is worth asking how many tasks and how many items each one uses.",
        ],
      },
    ],
    faqs: [
      { q: "Do IQ tests measure knowledge or reasoning?", a: "Both, depending on the subtest. Vocabulary and general information tasks draw on learned knowledge, while matrix and series tasks emphasise reasoning with new material. Most broad tests include a mix." },
      { q: "Why are some subtests timed?", a: "Some subtests are designed to measure how efficiently people process simple information, so speed is part of what is being assessed. Others use time limits mainly for practical, standardized administration." },
      { q: "Does an online reasoning test measure the same things as a clinical battery?", a: "Usually it measures a narrower subset. A short online test may cover a few task types well, but it will not sample the full range of abilities that a long, individually administered battery does." },
    ],
    related: ["/learn/what-is-iq", "/learn/nonverbal-reasoning-tests", "/learn/validity-in-testing", "/sample-report"],
    cta: "learn",
    sourceNote: "educational",
  },
  {
    slug: "history-of-intelligence-testing",
    title: "A Short History of Intelligence Testing",
    metaTitle: "History of Intelligence Testing: Key Milestones",
    metaDescription:
      "From Galton's early measurements to Binet, Wechsler and modern computerized tests, follow the main milestones in more than a century of intelligence testing.",
    eyebrow: "History",
    intro:
      "Intelligence testing has evolved over more than a century, shaped by practical needs in schools, the military and clinics. Its history includes real scientific progress as well as misuses that still inform how tests are used responsibly today.",
    layout: "article",
    keyPoints: [
      "Francis Galton attempted early measurements of mental ability in the late 1800s.",
      "Alfred Binet and Théodore Simon published the first practical test in 1905.",
      "World War I saw large-scale group testing in the United States.",
      "David Wechsler introduced the deviation IQ approach in the 1930s.",
    ],
    sections: [
      {
        heading: "Early attempts at measurement",
        paragraphs: [
          "In the late nineteenth century, Francis Galton tried to measure mental ability using simple sensory and reaction-time tasks. James McKeen Cattell, who coined the phrase 'mental test', followed a similar approach in the United States. These measures turned out to have little relationship with academic achievement, but they introduced the idea of quantifying individual differences.",
        ],
      },
      {
        heading: "Binet and the first practical test",
        paragraphs: [
          "In 1905 Alfred Binet and Théodore Simon in France created a scale of increasingly difficult tasks to help identify children who needed additional educational support. Their tasks involved judgement, comprehension and reasoning rather than simple sensory skills, and they proved much more useful.",
          "Lewis Terman at Stanford University adapted the scale for American use in 1916. The Stanford-Binet popularized the ratio IQ and became one of the best-known tests of the century.",
        ],
      },
      {
        heading: "Group testing and wider use",
        paragraphs: [
          "During World War I, the US Army administered the Army Alpha and Army Beta tests to large numbers of recruits. This showed that tests could be given to groups quickly, and group tests soon spread to schools and workplaces.",
          "This period also saw serious misuse. Test results were sometimes cited to support discriminatory immigration policies and eugenic programmes, often ignoring the effects of language, schooling and culture. Those failures are an important reason modern practice emphasises fairness and careful interpretation.",
        ],
      },
      {
        heading: "Toward modern testing",
        paragraphs: [
          "In 1939 David Wechsler published a test for adults that reported deviation IQs, comparing people with others of the same age. John C. Raven had introduced his Progressive Matrices in 1938 as a nonverbal measure of reasoning. Later decades brought advances in statistical methods such as item response theory, regular re-norming, the documentation of the Flynn effect, and computer-based administration.",
          "Today, intelligence tests are used in education, clinical assessment and research, governed by professional standards for reliability, validity and fairness.",
        ],
      },
      {
        heading: "Lessons that shaped modern practice",
        paragraphs: [
          "Looking back, several principles emerged from this history. Tests must be standardized, meaning everyone receives the same instructions and conditions. Norms must be representative of the people being tested and kept up to date. Scores must be interpreted with attention to language, schooling and culture, and with awareness of measurement error.",
          "Professional bodies now publish standards covering reliability, validity, fairness and the responsibilities of test users. These standards grew directly out of the problems of earlier decades, and they remain a useful checklist for evaluating any test, including the many reasoning tests now offered online.",
        ],
      },
    ],
    faqs: [
      { q: "Who invented the IQ test?", a: "Alfred Binet and Théodore Simon created the first practical intelligence scale in 1905. The term intelligence quotient came later, from William Stern's proposal, and was popularised by Lewis Terman's Stanford-Binet." },
      { q: "Why do historians emphasise misuse of early tests?", a: "Because early results were sometimes used to justify discrimination while ignoring language, schooling and culture. Those mistakes directly shaped today's standards for fairness and interpretation." },
      { q: "Are today's online tests part of this history?", a: "Yes. Computer-based delivery is the latest step in a long line of changes in format. The same core questions about norms, reliability, validity and fairness still apply." },
    ],
    related: ["/learn/binet-and-simon", "/learn/army-alpha-and-beta", "/learn/wechsler-scales", "/science"],
    cta: "learn",
    sourceNote: "educational",
  },
  {
    slug: "binet-and-simon",
    title: "Alfred Binet, Théodore Simon and the First IQ Test",
    metaTitle: "Binet and Simon: The Origin of the First IQ Test",
    metaDescription:
      "How Alfred Binet and Théodore Simon built the 1905 scale to identify children needing school support, and why Binet warned against treating scores as fixed.",
    eyebrow: "History",
    intro:
      "The first practical intelligence test was created in Paris to solve an educational problem. Its authors, Alfred Binet and Théodore Simon, had a modest and practical goal, and Binet's cautions remain relevant more than a century later.",
    layout: "article",
    keyPoints: [
      "The Binet-Simon scale was published in 1905.",
      "Its purpose was to identify children who needed extra help at school.",
      "Revisions in 1908 and 1911 introduced the idea of mental level by age.",
      "Binet cautioned against seeing intelligence as fixed and single.",
    ],
    sections: [
      {
        heading: "An educational problem",
        paragraphs: [
          "At the start of the twentieth century, France had introduced compulsory schooling, and educators wanted a fair way to identify children who might struggle in ordinary classrooms. Alfred Binet, a psychologist, worked with physician Théodore Simon to develop an objective method that would not depend on a teacher's impressions alone.",
        ],
      },
      {
        heading: "How the scale worked",
        paragraphs: [
          "The 1905 scale contained 30 tasks arranged roughly in order of difficulty. They ranged from following a moving object with the eyes to defining abstract words and completing sentences. Rather than testing isolated sensory skills, the tasks required attention, memory, judgement and reasoning.",
          "In the 1908 revision, tasks were grouped by the age at which typical children could pass them. This allowed a child's performance to be expressed as a mental level, which later writers called mental age. A child who passed the tasks typical of eight-year-olds was said to have a mental level of eight.",
        ],
      },
      {
        heading: "Binet's cautions",
        paragraphs: [
          "Binet did not intend his scale to measure a single, inborn quantity. He argued that intelligence was complex, that the scale was a practical tool for classification, and that children's performance could improve with suitable teaching. He worried that labels could become self-fulfilling and discourage efforts to help children.",
          "Some later users ignored these cautions, treating scores as permanent measures of worth. Binet's original framing, a tool to identify who needs support, is closer to how responsible professionals use tests today.",
        ],
      },
      {
        heading: "Legacy",
        paragraphs: [
          "The Binet-Simon scale established core features of modern testing: tasks of graded difficulty, standardized administration and comparison with age-based expectations. Lewis Terman's American revision became the Stanford-Binet, and the idea of comparing people with age peers continues in today's deviation IQ scores.",
        ],
      },
      {
        heading: "Examples of the kinds of tasks",
        paragraphs: [
          "The original scales included tasks that a modern reader would recognise from many later tests. Children were asked to repeat sequences of digits, name familiar objects in a picture, compare the lengths of lines, define common words, find rhymes, arrange weights in order and explain what was absurd about a short statement. Later items asked older children to answer comprehension questions about everyday situations.",
          "What united these tasks was Binet's view that intelligence involved judgement, adaptation and directed thought. He was less interested in any single skill than in how children reasoned across a range of practical problems, an idea that continues in the broad batteries used today.",
        ],
      },
    ],
    faqs: [
      { q: "Did Binet invent the term IQ?", a: "No. Binet described mental level. The idea of dividing mental age by chronological age came from William Stern, and Lewis Terman popularised the IQ label in America." },
      { q: "Was the Binet-Simon scale meant to rank all children?", a: "Its main purpose was practical: identifying children who might benefit from extra educational support. Binet warned against treating results as a fixed ranking of worth." },
      { q: "Is Binet's caution still relevant today?", a: "Very much so. Modern guidance echoes his view that scores describe current performance, can be influenced by teaching and environment, and should lead to support rather than labels." },
    ],
    related: ["/learn/history-of-intelligence-testing", "/learn/stanford-binet", "/learn/deviation-iq-vs-ratio-iq"],
    cta: "learn",
    sourceNote: "educational",
  },
  {
    slug: "stanford-binet",
    title: "The Stanford-Binet Intelligence Scales",
    metaTitle: "Stanford-Binet Test: History and How It Evolved",
    metaDescription:
      "Learn how Lewis Terman's 1916 Stanford-Binet popularized the ratio IQ, how later editions moved to deviation scores, and what the scale measures today.",
    eyebrow: "History",
    intro:
      "The Stanford-Binet is one of the longest-running intelligence tests. It began as Lewis Terman's American adaptation of the Binet-Simon scale and has been revised several times to reflect advances in theory and statistics.",
    layout: "article",
    keyPoints: [
      "Lewis Terman published the Stanford revision in 1916.",
      "It popularized the ratio IQ: mental age divided by chronological age, times 100.",
      "Later editions adopted deviation scores.",
      "The test is individually administered by trained examiners.",
    ],
    sections: [
      {
        heading: "Terman's adaptation",
        paragraphs: [
          "Lewis Terman, a psychologist at Stanford University, translated and substantially revised the Binet-Simon scale, adding items and standardizing it on American children. Published in 1916, the Stanford-Binet quickly became the dominant individual intelligence test in the United States.",
          "Terman adopted a suggestion from the German psychologist William Stern to express performance as a quotient, and the term intelligence quotient entered everyday language.",
        ],
      },
      {
        heading: "The ratio IQ and its limits",
        paragraphs: [
          "The ratio IQ divided mental age by chronological age and multiplied by 100. It worked reasonably well for children, whose abilities grow quickly with age, but it created problems for adolescents and adults. Mental age does not keep rising steadily throughout adulthood, so the formula produced misleading results for older test-takers.",
          "The spread of ratio scores also varied from one age to another, meaning a given IQ did not always represent the same relative position.",
        ],
      },
      {
        heading: "Revisions over the decades",
        paragraphs: [
          "Later editions addressed these issues. The 1960 revision introduced deviation IQ scores, and subsequent editions updated items, norms and structure. Modern editions organize tasks around several broad factors, such as fluid reasoning, knowledge, quantitative reasoning, visual-spatial processing and working memory, with both verbal and nonverbal versions of tasks.",
          "Each revision has been normed on a new sample, partly because average performance on tests shifts over time.",
        ],
      },
      {
        heading: "How it is used",
        paragraphs: [
          "The Stanford-Binet is administered one-to-one by a qualified examiner, who follows standardized instructions and scoring rules. It is used in educational and clinical settings, including assessments that look at both very high and very low ranges of ability.",
          "As with any test, results are interpreted alongside other information, such as history, observation and the purpose of the assessment.",
        ],
      },
      {
        heading: "Influence beyond the test itself",
        paragraphs: [
          "The Stanford-Binet shaped how the public thought about intelligence for decades. Its use of a single number made results easy to communicate, but also easy to over-interpret. Terman himself launched a long-running study of high-scoring children that became one of the best-known longitudinal projects in psychology.",
          "The test also set expectations for professional practice: trained examiners, standardized wording, rules for where to start and stop, and careful scoring. These procedures, known as basal and ceiling rules, let examiners focus on items near a person's level rather than administering every item, which saves time and reduces frustration. Many later individual tests adopted similar methods.",
        ],
      },
    ],
    faqs: [
      { q: "Is the Stanford-Binet still used?", a: "Yes. Newer editions remain in use in educational and clinical settings, administered individually by trained professionals with up-to-date norms." },
      { q: "Why did old Stanford-Binet scores use an SD of 16?", a: "Earlier editions adopted a standard deviation of 16 points. More recent editions moved to 15, in line with most other tests, which makes comparison easier." },
      { q: "Can I take the Stanford-Binet online?", a: "Not in its professional form. It is a restricted test administered by qualified examiners. Online reasoning tests are different instruments with their own norms." },
    ],
    related: ["/learn/binet-and-simon", "/learn/deviation-iq-vs-ratio-iq", "/learn/wechsler-scales"],
    cta: "learn",
    sourceNote: "educational",
  },
  {
    slug: "wechsler-scales",
    title: "The Wechsler Intelligence Scales",
    metaTitle: "Wechsler Scales Explained: WAIS, WISC and Indexes",
    metaDescription:
      "An overview of David Wechsler's adult and child intelligence scales, the deviation IQ he popularized, and how index scores organize a modern test profile.",
    eyebrow: "History",
    intro:
      "David Wechsler's tests are among the most widely used individual intelligence assessments. His decision to compare people with their age peers using a deviation score shaped how almost every modern IQ test reports results.",
    layout: "article",
    keyPoints: [
      "The Wechsler-Bellevue scale appeared in 1939.",
      "Versions exist for adults (WAIS), children (WISC) and young children (WPPSI).",
      "Wechsler popularized the deviation IQ with mean 100 and SD 15.",
      "Modern editions report a full-scale IQ plus several index scores.",
    ],
    sections: [
      {
        heading: "Why Wechsler built a new test",
        paragraphs: [
          "David Wechsler worked as a clinical psychologist at Bellevue Hospital in New York. He found existing tests, built mainly for children, poorly suited to adults. In 1939 he published the Wechsler-Bellevue Intelligence Scale, designed for adult clients, with tasks that felt less childlike and scores that compared adults with others of the same age.",
          "He defined intelligence broadly as the capacity to act purposefully, think rationally and deal effectively with the environment, and viewed his tests as sampling that capacity rather than capturing it fully.",
        ],
      },
      {
        heading: "The deviation IQ",
        paragraphs: [
          "Instead of a ratio of mental age to chronological age, Wechsler placed each person's score on a distribution for their age group, with an average of 100 and a standard deviation of 15. A score of 130, for example, sits two standard deviations above the average for that age. This approach solved the problems ratio IQs had with adults and became the standard convention.",
        ],
      },
      {
        heading: "A family of tests",
        paragraphs: [
          "The Wechsler family now includes separate scales for different ages. Each has been revised several times with new items and new norm samples.",
        ],
        bullets: [
          "WAIS: Wechsler Adult Intelligence Scale.",
          "WISC: Wechsler Intelligence Scale for Children.",
          "WPPSI: Wechsler Preschool and Primary Scale of Intelligence.",
        ],
      },
      {
        heading: "From verbal and performance to index scores",
        paragraphs: [
          "Early Wechsler tests reported a verbal IQ and a performance IQ alongside the full-scale score. Later editions replaced this split with index scores reflecting research on how abilities cluster, such as verbal comprehension, perceptual or visual-spatial reasoning, working memory and processing speed, with recent children's editions also separating fluid reasoning.",
          "These tests are administered individually by trained professionals and are used in clinical, educational and research contexts. Interpretation considers the whole profile, the margin of error around each score, and the person's background.",
        ],
      },
      {
        heading: "A worked example of index scores",
        paragraphs: [
          "Imagine a profile with verbal comprehension at 112, visual-spatial reasoning at 104, working memory at 96 and processing speed at 101. Each index uses the same mean-100, SD-15 scale, so the verbal index is just under one standard deviation above average, while working memory is slightly below the middle. The full-scale score would fall somewhere in the low 100s, summarising all of these.",
          "A trained examiner would not simply rank these numbers. They would consider the confidence interval around each index, how large the differences are relative to what is common in the norm sample, and whether background factors explain the pattern before drawing any conclusion.",
        ],
      },
    ],
    faqs: [
      { q: "What is the difference between WAIS and WISC?", a: "The WAIS is designed for adults and older adolescents, and the WISC for school-age children. Each has its own items and age-based norms." },
      { q: "Why might index scores differ a lot from each other?", a: "People often have relative strengths and weaknesses. Moderate differences between indexes are common in the general population, so professionals compare differences with norm data before treating them as meaningful." },
      { q: "Is a Wechsler score the same as an online test score?", a: "No. They share the same mean-100, SD-15 scale, but they differ in content, length, norms and administration, so scores are not directly interchangeable." },
    ],
    related: ["/learn/deviation-iq-vs-ratio-iq", "/learn/mean-100-sd-15-convention", "/learn/stanford-binet"],
    cta: "learn",
    sourceNote: "educational",
  },
  {
    slug: "army-alpha-and-beta",
    title: "The Army Alpha and Army Beta Tests",
    metaTitle: "Army Alpha and Beta Tests: Group Testing in WWI",
    metaDescription:
      "How the US Army's Alpha and Beta tests introduced mass group testing in World War I, why a nonverbal version was needed, and the lessons their misuse taught.",
    eyebrow: "History",
    intro:
      "During World War I, the United States Army tested large numbers of recruits using two group tests: the Army Alpha for literate English speakers and the Army Beta for those who could not read English. The project changed testing permanently, for better and worse.",
    layout: "article",
    keyPoints: [
      "Developed in 1917 by a committee led by Robert Yerkes.",
      "Alpha was a written test; Beta used pictures and demonstrations.",
      "They showed tests could be administered to groups efficiently.",
      "Their results were later misused to support discriminatory policies.",
    ],
    sections: [
      {
        heading: "A wartime project",
        paragraphs: [
          "When the United States entered World War I in 1917, psychologists led by Robert Yerkes proposed using tests to help assign recruits to roles. Individual tests like the Stanford-Binet took too long, so the committee, which included Lewis Terman, built tests that could be administered to large groups at once with paper and pencil.",
        ],
      },
      {
        heading: "Two versions for different recruits",
        paragraphs: [
          "The Army Alpha was a written test with sections such as following directions, arithmetic problems, number series, analogies and general information. Recruits who could not read English, or who had little formal schooling, took the Army Beta. It used pictures, mazes, picture completion and other tasks explained by demonstration and gesture rather than written instructions.",
          "The Beta is an early example of an attempt to reduce reliance on language, an idea that later shaped nonverbal and culture-reduced tests.",
        ],
      },
      {
        heading: "Problems with the results",
        paragraphs: [
          "Administration conditions were often poor, instructions could be confusing, and many items, even in the Beta, depended on familiarity with American culture. Recruits who were recent immigrants or who had limited schooling were at a clear disadvantage.",
          "Despite these problems, some writers used the results to make claims about the intelligence of national and ethnic groups, and those claims were cited in debates that led to restrictive immigration laws in the 1920s. Later analyses showed that scores were closely tied to years in the country and schooling, highlighting how strongly environment and familiarity influence test performance.",
        ],
      },
      {
        heading: "Lasting influence",
        paragraphs: [
          "The army tests demonstrated that group testing was practical, and similar formats spread rapidly into schools, universities and employment. They also offer a lasting lesson: a test score reflects the fit between the test and the person taking it, and interpreting differences without considering language, culture and education can cause real harm.",
        ],
      },
      {
        heading: "What the episode teaches about interpretation",
        paragraphs: [
          "The army testing programme is often discussed in psychology courses because it shows how a technically convenient tool can produce harmful conclusions when context is ignored. Scores for recruits who had lived in the country longer were generally higher, a pattern that points to familiarity with language, schooling and culture rather than fixed differences in ability.",
          "Modern practice responds to these lessons in several ways: separate norms where appropriate, fairness reviews of individual items, careful translation and adaptation, and a clear principle that group averages must never be used to make judgements about individuals. These safeguards are now considered basic requirements of responsible testing.",
        ],
      },
    ],
    faqs: [
      { q: "Why was the Beta test created?", a: "Many recruits could not read English or had little schooling. The Beta used pictures and demonstrations so these recruits could be tested without a written test." },
      { q: "Did the Beta remove cultural bias?", a: "No. Many Beta items still assumed familiarity with American objects and situations, so recruits from other backgrounds remained at a disadvantage." },
      { q: "What is the main lesson for modern test-takers?", a: "Scores reflect both ability and familiarity with the test's language, format and content. Reading any result without considering those factors can be misleading." },
    ],
    related: ["/learn/history-of-intelligence-testing", "/learn/culture-fair-tests", "/learn/test-fairness-and-dif"],
    cta: "learn",
    sourceNote: "educational",
  },
  {
    slug: "ravens-progressive-matrices",
    title: "Raven's Progressive Matrices",
    metaTitle: "Raven's Progressive Matrices: How Matrix Tests Work",
    metaDescription:
      "Learn how Raven's Progressive Matrices use visual patterns to assess abstract reasoning, why they reduce language demands, and what their limitations are.",
    eyebrow: "History",
    intro:
      "Raven's Progressive Matrices are among the best-known nonverbal reasoning tests. Each item shows a pattern with a missing piece, and the task is to work out the rule and choose the piece that completes it.",
    layout: "article",
    keyPoints: [
      "Developed by John C. Raven and first published in 1938.",
      "Items are visual matrices with one missing element.",
      "Designed to reduce reliance on language and specific knowledge.",
      "Widely used in research on abstract reasoning.",
    ],
    sections: [
      {
        heading: "Origins",
        paragraphs: [
          "The British psychologist John C. Raven developed the matrices in the 1930s, publishing them in 1938. He wanted a test of a person's capacity to make sense of complexity and find relationships, which he called eductive ability, without depending heavily on vocabulary or schooling.",
        ],
      },
      {
        heading: "How the items work",
        paragraphs: [
          "A typical item shows a grid, often three by three, of shapes that change according to one or more rules across rows and columns. One cell is empty. The test-taker chooses from several options the piece that correctly completes the pattern. Rules might involve progression in size, rotation, addition or subtraction of elements, or the distribution of three values across a row.",
          "Items become progressively harder, which is where the name comes from. Easy items involve a single obvious rule, while difficult items combine several rules that must be held in mind at once.",
        ],
      },
      {
        heading: "Versions of the test",
        paragraphs: [
          "Several forms exist to suit different populations, and they have been revised and re-normed over time.",
        ],
        bullets: [
          "Standard Progressive Matrices for the general population.",
          "Coloured Progressive Matrices for young children and some older adults.",
          "Advanced Progressive Matrices for higher-ability groups.",
        ],
      },
      {
        heading: "Strengths and limitations",
        paragraphs: [
          "Because matrix items need little reading or verbal explanation, they are useful when test-takers speak different languages, and they are widely used in research. Performance on matrix tests tends to relate closely to performance on broader reasoning batteries.",
          "However, matrix tests are not entirely free of cultural influence. Familiarity with abstract visual puzzles, test-taking experience and schooling can still affect scores, and large rises in matrix performance across generations are one of the clearest examples of the Flynn effect. A matrix test also samples only one kind of reasoning, so it is narrower than a full battery.",
        ],
      },
      {
        heading: "A worked example of a matrix rule",
        paragraphs: [
          "Picture a three-by-three grid. In the first row, a circle contains one dot, then two dots, then three. In the second row, a square shows the same progression, and in the third row a triangle shows one dot, two dots and an empty cell. Two rules operate here: the shape stays constant across each row, and the number of dots increases by one from left to right. The correct answer is a triangle with three dots.",
          "Harder items add more rules, such as shading that alternates, elements that rotate or figures that combine. Solving them requires identifying each rule separately and keeping all of them in mind while checking the options.",
        ],
      },
    ],
    faqs: [
      { q: "Can you practise for matrix tests?", a: "Familiarity with the format usually helps a little, particularly at first, because you learn what kinds of rules to look for. That is one reason practice effects matter when interpreting repeated scores." },
      { q: "Are matrix tests completely fair across cultures?", a: "They reduce language demands, but no test is culture-free. Experience with abstract visual tasks and schooling still influence performance." },
      { q: "Why do online tests often use matrix-style items?", a: "Matrix items can be presented visually without translation, scored automatically and calibrated across a wide range of difficulty, which suits online delivery." },
    ],
    related: ["/learn/nonverbal-reasoning-tests", "/learn/culture-fair-tests", "/learn/flynn-effect", "/free-sample-test"],
    cta: "learn",
    sourceNote: "educational",
  },
  {
    slug: "deviation-iq-vs-ratio-iq",
    title: "Deviation IQ vs Ratio IQ",
    metaTitle: "Deviation IQ vs Ratio IQ: What Changed and Why",
    metaDescription:
      "Compare the old ratio IQ formula based on mental age with the modern deviation IQ based on age norms, and see why deviation scores became the standard.",
    eyebrow: "Measurement",
    intro:
      "There are two historical ways to calculate an IQ. The ratio IQ compares mental age with chronological age, while the deviation IQ compares a person with others of the same age on a normal distribution. Modern tests use the deviation method.",
    layout: "article",
    keyPoints: [
      "Ratio IQ = mental age ÷ chronological age × 100.",
      "Deviation IQ places you on a distribution for your age group.",
      "Deviation IQs keep the same meaning at every age.",
      "Very high ratio IQs from older sources are not comparable to modern scores.",
    ],
    sections: [
      {
        heading: "The ratio IQ",
        paragraphs: [
          "Early tests estimated a child's mental age, the age at which typical children performed at the same level. Dividing mental age by chronological age and multiplying by 100 gave the ratio IQ. A six-year-old performing like a typical nine-year-old would have a ratio IQ of 150.",
          "The method was intuitive, but it had two significant weaknesses.",
        ],
        bullets: [
          "Adults: performance on most tasks stops rising steadily in adulthood, so mental age loses meaning and the formula breaks down.",
          "Inconsistent spread: the variability of ratio scores differed between ages, so the same number could mean different relative positions at different ages.",
        ],
      },
      {
        heading: "The deviation IQ",
        paragraphs: [
          "The deviation IQ, popularized by David Wechsler, solves these problems. Test developers gather performance from a large norm sample at each age, then convert raw scores so that each age group has a mean of 100 and a standard deviation of 15. Your score reflects how far you are from the average of your own age group, measured in standard deviations.",
          "Because each age group is standardized separately, a score of 115 always means one standard deviation above the age average, whether you are eight or eighty.",
        ],
      },
      {
        heading: "Why the difference still matters",
        paragraphs: [
          "Historical reports of extraordinarily high IQs, such as scores above 180 or 200, often come from ratio calculations on young children. These figures cannot be directly compared with deviation scores, where values that far from the mean would be extraordinarily rare and are beyond what most tests can measure reliably.",
          "When reading any IQ figure, it helps to ask which method produced it, which test it came from and which norms were used.",
        ],
      },
      {
        heading: "A worked comparison",
        paragraphs: [
          "Consider a twelve-year-old whose performance matches the typical fifteen-year-old. The ratio method gives 15 ÷ 12 × 100 = 125. Under the deviation method, the examiner instead compares the child's raw score with the norm data for twelve-year-olds. If that raw score sits 1.5 standard deviations above the age-group mean, the deviation IQ is 100 + 1.5 × 15 = 122.5, reported as about 122 or 123.",
          "In this case the two numbers are similar, but they need not be. The deviation score has a consistent statistical meaning, roughly the 93rd percentile here, while the ratio score's meaning depends on how spread out performance happens to be at that age.",
        ],
      },
    ],
    faqs: [
      { q: "Do any tests still use ratio IQ?", a: "Professional tests today report deviation scores. Ratio IQs mostly appear in historical sources and older records." },
      { q: "Why can't adults have a meaningful mental age?", a: "Performance on many tasks levels off in adulthood, so there is no steadily rising age scale to compare against. Comparing adults with same-age peers works better." },
      { q: "Should I trust an online score above 160?", a: "Be cautious. Scores that far from the mean are extremely rare and difficult to measure precisely, and most tests do not have enough items or norm data at that level." },
    ],
    related: ["/learn/mean-100-sd-15-convention", "/learn/stanford-binet", "/learn/z-scores-and-standard-scores"],
    cta: "learn",
    sourceNote: "educational",
  },
  {
    slug: "normal-distribution",
    title: "The Normal Distribution and IQ",
    metaTitle: "The Bell Curve: Normal Distribution and IQ Scores",
    metaDescription:
      "Understand the bell-shaped normal distribution, the 68-95-99.7 rule, and why IQ scores are scaled so that most people cluster around the average of 100.",
    eyebrow: "Statistics",
    intro:
      "IQ scores are designed to follow a normal distribution, the familiar bell curve. Understanding its shape makes it much easier to see what a particular score means relative to everyone else.",
    layout: "article",
    keyPoints: [
      "The normal distribution is symmetrical around the mean.",
      "About 68% of scores fall within one standard deviation of the mean.",
      "About 95% fall within two, and about 99.7% within three.",
      "Scores far from the mean become rapidly rarer.",
    ],
    sections: [
      {
        heading: "What the bell curve shows",
        paragraphs: [
          "A normal distribution is a symmetrical, bell-shaped curve. Most values cluster near the middle, and values become progressively less common as you move further away in either direction. Many measured characteristics in large groups approximately follow this pattern, especially when they result from many small influences adding together.",
          "In a normal distribution the mean, median and mode are the same value, sitting at the peak of the curve.",
        ],
      },
      {
        heading: "The 68-95-99.7 rule",
        paragraphs: [
          "A useful shortcut describes how much of a normal distribution falls within a given number of standard deviations of the mean. With IQ scaled to a mean of 100 and standard deviation of 15, the rule translates directly into score ranges.",
        ],
        bullets: [
          "About 68% of people score between 85 and 115.",
          "About 95% score between 70 and 130.",
          "About 99.7% score between 55 and 145.",
        ],
      },
      {
        heading: "Why IQ scores are normally distributed",
        paragraphs: [
          "Raw test scores do not always follow a perfect bell curve. Test developers typically transform raw scores, using the norm sample, so that the resulting standard scores are normally distributed. In other words, the bell shape of IQ is partly a design decision that makes scores easier to compare and interpret.",
          "Real-world distributions can depart slightly from the ideal, particularly at the extremes, where there are fewer people in the norm sample and estimates are less precise.",
        ],
      },
      {
        heading: "Reading your place on the curve",
        paragraphs: [
          "Locating a score on the bell curve shows how common or uncommon it is. A score of 100 sits right in the middle. A score of 130 lies two standard deviations above, in a region that contains only around 2% of people. Many score reports, including bell-curve charts, use this picture to show where a result falls.",
        ],
      },
      {
        heading: "Worked examples on the curve",
        paragraphs: [
          "Because the curve is symmetrical, you can reason about the tails easily. If about 68% of people fall between 85 and 115, the remaining 32% are split equally, so about 16% score above 115 and about 16% below 85. Similarly, about 95% fall between 70 and 130, leaving roughly 2.5% in each tail beyond those points.",
          "This also shows why extreme scores are hard to estimate precisely. Beyond three standard deviations, above 145 or below 55, the curve contains only a fraction of a percent of people. A norm sample of a few thousand may include very few individuals in that region, so test publishers often limit the range of scores they report.",
        ],
      },
    ],
    faqs: [
      { q: "Are IQ scores exactly normally distributed?", a: "Close to it by design, because scores are often normalized during scaling. Real data can deviate slightly, especially in the extreme tails." },
      { q: "Why is the middle of the curve so crowded?", a: "Most people perform near the average, so small score differences in the middle correspond to large numbers of people." },
      { q: "What does the bell curve in a score report show?", a: "It shows where a result falls relative to the norm group, making it easy to see whether the score is near the middle or towards one of the tails." },
    ],
    related: ["/learn/standard-deviation", "/learn/mean-100-sd-15-convention", "/learn/percentiles-explained", "/sample-report"],
    cta: "learn",
    sourceNote: "educational",
  },
  {
    slug: "standard-deviation",
    title: "Standard Deviation, Explained Simply",
    metaTitle: "Standard Deviation Explained for IQ Scores",
    metaDescription:
      "What standard deviation means, how it is calculated in plain terms, and why a 15-point standard deviation is the key to interpreting IQ scores correctly.",
    eyebrow: "Statistics",
    intro:
      "The standard deviation measures how spread out scores are around the average. For IQ tests it is the unit that turns a raw number into a meaningful statement about relative standing.",
    layout: "article",
    keyPoints: [
      "Standard deviation measures typical distance from the mean.",
      "A small SD means scores cluster closely; a large SD means they spread widely.",
      "Most IQ tests use an SD of 15 points.",
      "A score's distance from 100 in SD units tells you how unusual it is.",
    ],
    sections: [
      {
        heading: "The idea behind it",
        paragraphs: [
          "Imagine two classes that both average 70% on an exam. In one, nearly everyone scored between 65% and 75%. In the other, scores ranged from 30% to 100%. The averages match, but the spread is very different. Standard deviation is the number that captures that difference: roughly, how far a typical score sits from the mean.",
        ],
      },
      {
        heading: "How it is calculated",
        paragraphs: [
          "You do not need to calculate it by hand to use it, but the steps are straightforward.",
        ],
        bullets: [
          "Find the mean of all scores.",
          "Subtract the mean from each score to get each deviation.",
          "Square each deviation so negatives do not cancel positives.",
          "Average the squared deviations to get the variance.",
          "Take the square root of the variance to get the standard deviation.",
        ],
      },
      {
        heading: "Standard deviation in IQ scoring",
        paragraphs: [
          "Most modern IQ tests are scaled so that the standard deviation is 15 points. That means a score of 115 is one SD above the mean, 130 is two SDs above, and 85 is one SD below. Some older tests and certain scales used 16 or 24, which is why the same IQ number can mean different things on different tests.",
          "Because IQ distributions are designed to be normal, knowing how many SDs a score is from the mean tells you what proportion of people score lower or higher.",
        ],
      },
      {
        heading: "Why it matters for interpretation",
        paragraphs: [
          "A five-point difference between two people sounds meaningful, but it is only a third of a standard deviation and may fall within the measurement error of the test. Thinking in SD units helps keep score differences in perspective and discourages over-reading small gaps.",
        ],
      },
      {
        heading: "A short worked example",
        paragraphs: [
          "Take five scores: 90, 95, 100, 105 and 110. The mean is 100. The deviations are −10, −5, 0, 5 and 10, which square to 100, 25, 0, 25 and 100. Their average is 250 ÷ 5 = 50, the variance, and the square root of 50 is about 7.1. So the standard deviation of this small set is roughly 7 points.",
          "Now take 70, 85, 100, 115 and 130. The mean is still 100, but the squared deviations are 900, 225, 0, 225 and 900, averaging 450, with a square root of about 21. Same average, three times the spread. (Statisticians often divide by one less than the number of scores when estimating a population value from a sample, which makes estimates slightly larger.)",
        ],
      },
    ],
    faqs: [
      { q: "Is a bigger standard deviation better?", a: "Neither better nor worse. It simply describes how spread out scores are. For IQ the SD is fixed by convention at 15." },
      { q: "What is the difference between variance and standard deviation?", a: "Variance is the average squared deviation; standard deviation is its square root, which puts it back in the original score units." },
      { q: "How should I use SD when reading my score?", a: "Divide the distance from 100 by 15. A score of 107 is about half an SD above average, which is well within the typical range." },
    ],
    related: ["/learn/normal-distribution", "/learn/z-scores-and-standard-scores", "/learn/standard-error-of-measurement"],
    cta: "learn",
    sourceNote: "educational",
  },
  {
    slug: "mean-100-sd-15-convention",
    title: "Why IQ Uses a Mean of 100 and an SD of 15",
    metaTitle: "Mean 100, SD 15: The IQ Scaling Convention",
    metaDescription:
      "Why modern IQ tests set the average at 100 and the standard deviation at 15, how that convention arose, and how to convert between common score scales.",
    eyebrow: "Statistics",
    intro:
      "Almost every modern IQ test reports scores on the same scale: an average of 100 and a standard deviation of 15. That choice is a convention, and knowing why it exists helps you compare scores across tests.",
    layout: "article",
    keyPoints: [
      "100 was retained from the ratio IQ, where average performance equalled 100.",
      "An SD of 15 was popularized by the Wechsler scales.",
      "Some older tests used an SD of 16 or 24.",
      "Always check which scale a reported score uses.",
    ],
    sections: [
      {
        heading: "Where 100 comes from",
        paragraphs: [
          "Under the old ratio formula, a child whose mental age matched their actual age received a score of exactly 100. When tests switched to deviation scores, developers kept 100 as the average so that the new scores would look familiar and roughly comparable.",
        ],
      },
      {
        heading: "Why 15 points",
        paragraphs: [
          "The standard deviation of 15 was adopted by David Wechsler, partly because it was close to the spread observed in ratio IQ scores for many ages. Its widespread use in Wechsler tests made it the de facto standard, and most modern tests now follow it.",
          "There is nothing magical about 15. The choice is a scaling decision, much like choosing to measure temperature in Celsius or Fahrenheit. What matters is that everyone uses the same scale when comparing scores.",
        ],
      },
      {
        heading: "Other scales you may see",
        paragraphs: [
          "Different scales express the same relative position with different numbers. Two standard deviations above the mean, for example, corresponds to 130 with an SD of 15, 132 with an SD of 16, and 148 with an SD of 24.",
        ],
        bullets: [
          "SD 15: used by most current tests.",
          "SD 16: used by older editions of the Stanford-Binet.",
          "SD 24: used by some other scales, such as Cattell's Culture Fair test.",
          "T-scores (mean 50, SD 10) and scaled scores (mean 10, SD 3): used for subtests.",
        ],
      },
      {
        heading: "Converting between scales",
        paragraphs: [
          "To convert, first find how many standard deviations a score is from its mean (a z-score), then apply the new mean and SD. A score of 132 on an SD-16 scale is (132 − 100) ÷ 16 = 2 SDs above average, which equals 100 + 2 × 15 = 130 on an SD-15 scale. Percentiles stay the same regardless of scale, which is why they are a helpful common language.",
        ],
      },
      {
        heading: "Why a common convention helps",
        paragraphs: [
          "A shared scale makes communication easier for everyone who reads score reports, from psychologists to teachers to test-takers. When most tests use mean 100 and SD 15, a reader can quickly recognise that 85 is one standard deviation below the average and that 145 is three above, without looking up each test's manual.",
          "The convention does not make different tests interchangeable, though. Two tests on the same scale can still differ in content, norm groups, reliability and the abilities they emphasise. A score of 120 on a brief nonverbal test and a 120 on a comprehensive battery share a scale, but not necessarily the same meaning or precision.",
        ],
      },
    ],
    faqs: [
      { q: "Is a 130 on every test equally rare?", a: "Only if the test uses an SD of 15 and has representative norms. On an SD-24 scale, 130 is only 1.25 SDs above the mean, around the 89th percentile." },
      { q: "Why do some websites report very different numbers?", a: "They may use different SDs, different norm groups or unvalidated scoring. Checking the scale and the percentile helps make sense of the number." },
      { q: "Does the convention change between countries?", a: "The mean-100, SD-15 scale is used internationally, but norms are usually built for specific populations, so the comparison group can differ." },
    ],
    related: ["/learn/standard-deviation", "/learn/z-scores-and-standard-scores", "/learn/percentiles-explained"],
    cta: "learn",
    sourceNote: "educational",
  },
  {
    slug: "percentiles-explained",
    title: "Percentiles and IQ Scores",
    metaTitle: "IQ Percentiles Explained With Worked Examples",
    metaDescription:
      "Learn what a percentile rank means, how IQ scores map to percentiles on a normal curve, and why percentiles are often easier to understand than raw IQ numbers.",
    eyebrow: "Statistics",
    intro:
      "A percentile rank tells you the percentage of people in the norm group who scored at or below a particular level. For many people it is the most intuitive way to understand an IQ score.",
    layout: "article",
    keyPoints: [
      "The 50th percentile is the average, an IQ of 100.",
      "An IQ of 115 is around the 84th percentile.",
      "An IQ of 130 is around the 98th percentile.",
      "Percentile gaps are larger near the middle than at the extremes.",
    ],
    sections: [
      {
        heading: "What a percentile rank means",
        paragraphs: [
          "If you are at the 75th percentile, your score was equal to or higher than about 75% of people in the reference group. Percentiles describe relative position, so they do not depend on the scale of the test. Whether a test uses an SD of 15 or 16, the same relative position gives the same percentile.",
        ],
      },
      {
        heading: "Common IQ-to-percentile reference points",
        paragraphs: [
          "Because IQ scores are scaled to a normal distribution with mean 100 and SD 15, each score corresponds to an approximate percentile.",
        ],
        bullets: [
          "IQ 70: about the 2nd percentile.",
          "IQ 85: about the 16th percentile.",
          "IQ 100: the 50th percentile.",
          "IQ 115: about the 84th percentile.",
          "IQ 130: about the 98th percentile.",
        ],
      },
      {
        heading: "Percentiles are not evenly spaced",
        paragraphs: [
          "Near the middle of the bell curve, many people are packed into a small range of scores. Moving from IQ 100 to 105 shifts you from the 50th to roughly the 63rd percentile. Near the tails, the same five points move you only a small number of percentile places, because few people score there.",
          "This means percentile differences in the middle can look dramatic even when the underlying score difference is small and within measurement error. It is wise to look at both the score and the percentile, and to remember the confidence interval around each.",
        ],
      },
      {
        heading: "Using percentiles in a report",
        paragraphs: [
          "Many score reports show a percentile alongside the IQ estimate and a bell-curve chart. The percentile answers the question 'how does my result compare?' in everyday terms, which is often more useful than the IQ number on its own. Keep in mind that the comparison is only as meaningful as the norm group behind it.",
        ],
      },
      {
        heading: "Percentiles below the average",
        paragraphs: [
          "The same logic applies below the mean. A score of 90 sits two thirds of a standard deviation below 100, around the 25th percentile, meaning roughly a quarter of the norm group scored at or below that level. A score of 95 is around the 37th percentile. Both are within the broad range where most people score.",
          "Percentiles also make it easy to state rarity. A score at the 98th percentile is reached or exceeded by about 2 in 100 people in the norm group. This kind of statement is accurate only for the population the norms represent, which is why knowing the norm group matters as much as knowing the number.",
        ],
      },
    ],
    faqs: [
      { q: "Is the 99th percentile the highest possible?", a: "Many reports cap at the 99th or 99.9th percentile, because finer distinctions at the extreme are not reliable with typical norm samples." },
      { q: "Can two people with different scores have the same percentile?", a: "On the same test, small score differences may round to the same percentile, especially near the tails." },
      { q: "Should I compare percentiles from different online tests?", a: "Only cautiously. Each percentile depends on that test's norm group, so the same percentile may represent different populations." },
    ],
    related: ["/learn/percentile-vs-percentage-correct", "/learn/normal-distribution", "/learn/norming-and-norm-groups", "/sample-report"],
    cta: "learn",
    sourceNote: "educational",
  },
  {
    slug: "percentile-vs-percentage-correct",
    title: "Percentile vs Percentage Correct",
    metaTitle: "Percentile vs Percentage Correct: Key Differences",
    metaDescription:
      "A percentile compares you with other people; a percentage correct counts your right answers. Learn why confusing the two leads to misreading test results.",
    eyebrow: "Statistics",
    intro:
      "Two numbers that both end in a percent sign are easy to mix up. Percentage correct tells you how many items you answered correctly, while a percentile tells you how your performance compares with other people.",
    layout: "article",
    keyPoints: [
      "Percentage correct is about the test; percentile is about the people.",
      "60% correct could be a high or low percentile depending on difficulty.",
      "IQ scores are based on comparison, so percentiles are more relevant.",
      "Hard tests are designed so that few people get everything right.",
    ],
    sections: [
      {
        heading: "Two different questions",
        paragraphs: [
          "Percentage correct answers the question: of all the items on this test, what share did I get right? If you answered 30 of 40 items correctly, your percentage correct is 75%.",
          "A percentile answers a different question: of all the people in the reference group, what share scored at or below my level? A 75th-percentile result means you scored at least as well as three quarters of the group.",
        ],
      },
      {
        heading: "Why they can differ a lot",
        paragraphs: [
          "The link between them depends on how difficult the test is. On a very hard test, answering 50% of items correctly might place someone well above the average. On an easy test, 90% correct might be only average.",
          "IQ tests are deliberately designed with a wide range of difficulty, including items that very few people solve. That allows the test to distinguish between people across the full range of ability. As a result, missing a number of items is normal and expected, even for people who score well above average.",
        ],
      },
      {
        heading: "Common misunderstandings",
        paragraphs: [
          "Some test-takers feel discouraged when they cannot solve the hardest items, assuming that missing questions means a poor result. Others assume that a percentile of 60 means they 'got 60% right'. Neither interpretation is correct.",
        ],
        bullets: [
          "A low percentage correct on a hard test does not mean a low percentile.",
          "A percentile of 60 does not mean 60% of answers were correct.",
          "IQ scores are derived from comparisons with norms, not from percentage correct alone.",
        ],
      },
      {
        heading: "Which one to focus on",
        paragraphs: [
          "For understanding an IQ-style result, the percentile and the standard score are the meaningful numbers, because they express relative standing. Percentage correct is mostly useful for understanding the test itself, such as how difficult a section felt.",
        ],
      },
      {
        heading: "A worked illustration",
        paragraphs: [
          "Suppose two people take different 40-item tests. Alex answers 32 items correctly on an easy test where the norm group averaged 34. Sam answers 22 items correctly on a hard test where the norm group averaged 18. Alex has the higher percentage correct (80% versus 55%), but scored below the group average, while Sam scored above it.",
          "If both tests have a standard deviation of about 4 raw points, Alex is half a standard deviation below the mean (around the 31st percentile) and Sam is one standard deviation above it (around the 84th percentile). The percentile, not the percentage, captures relative standing.",
        ],
      },
    ],
    faqs: [
      { q: "Why didn't I get most questions right?", a: "Reasoning tests deliberately include difficult items so they can distinguish across the full range. Missing many hard items is normal." },
      { q: "Can a score report show both numbers?", a: "Some reports show raw correct answers alongside standard scores and percentiles. The percentile is the one that indicates relative standing." },
      { q: "Is 50% correct average?", a: "Not necessarily. Whether 50% correct is average depends on how difficult the test is for the norm group." },
    ],
    related: ["/learn/percentiles-explained", "/learn/z-scores-and-standard-scores", "/learn/norming-and-norm-groups"],
    cta: "learn",
    sourceNote: "educational",
  },
  {
    slug: "z-scores-and-standard-scores",
    title: "Z-Scores and Standard Scores",
    metaTitle: "Z-Scores and Standard Scores in Psychometrics",
    metaDescription:
      "How z-scores express distance from the mean in standard deviations, and how IQ, T-scores and scaled scores are simply rescaled versions of the same idea.",
    eyebrow: "Statistics",
    intro:
      "A z-score tells you how many standard deviations a result lies above or below the mean. IQ scores, T-scores and subtest scaled scores are all standard scores built from this same idea, just placed on different scales.",
    layout: "article",
    keyPoints: [
      "z = (score − mean) ÷ standard deviation.",
      "A z-score of 0 is exactly average; +1 is one SD above.",
      "IQ = 100 + 15 × z on the usual scale.",
      "Standard scores make different tests comparable.",
    ],
    sections: [
      {
        heading: "The z-score",
        paragraphs: [
          "To calculate a z-score, subtract the mean from a score and divide by the standard deviation. If a test has a mean of 40 points and an SD of 8, a raw score of 52 gives z = (52 − 40) ÷ 8 = 1.5. That person scored one and a half standard deviations above average.",
          "Z-scores are unitless, which makes them a universal language for comparing results from tests with different raw-score ranges.",
        ],
      },
      {
        heading: "Turning z-scores into other scales",
        paragraphs: [
          "Because negative numbers and decimals are awkward in reports, z-scores are usually rescaled. The general formula is: new score = new mean + new SD × z.",
        ],
        bullets: [
          "IQ-style standard score: 100 + 15 × z.",
          "T-score: 50 + 10 × z.",
          "Scaled score (common for subtests): 10 + 3 × z.",
          "Stanine: a nine-point scale with mean 5 and SD of about 2.",
        ],
      },
      {
        heading: "A worked example",
        paragraphs: [
          "Suppose someone has a z-score of 1.5. On the IQ scale that becomes 100 + 15 × 1.5 = 122.5, usually reported as 122 or 123. As a T-score it is 50 + 10 × 1.5 = 65, and as a scaled score 10 + 3 × 1.5 = 14.5. All four numbers describe the same relative position, roughly the 93rd percentile.",
        ],
      },
      {
        heading: "Normalized versus linear standard scores",
        paragraphs: [
          "A linear transformation keeps the shape of the original raw-score distribution. Many IQ tests instead use normalized standard scores, where raw scores are first converted to percentiles in the norm sample and then mapped onto a normal curve. This ensures the final scores follow the bell shape even if raw scores were slightly skewed.",
          "Either way, the purpose is the same: to express performance relative to a reference group in a consistent, interpretable form.",
        ],
      },
      {
        heading: "Negative z-scores and percentiles",
        paragraphs: [
          "Z-scores below zero work the same way. A z of −1 corresponds to an IQ-style score of 85, a T-score of 40 and a scaled score of 7, all around the 16th percentile. A z of −2 corresponds to 70, 30 and 4, around the 2nd percentile.",
          "Because the normal curve is well defined, each z-score maps to a specific percentile. A z of 0.5 is about the 69th percentile, 1 is about the 84th, and 2 is about the 98th. These conversions are why standard scores and percentiles can be used together in reports: they express the same position in two complementary ways.",
        ],
      },
    ],
    faqs: [
      { q: "Why use z-scores at all?", a: "They provide a universal way to compare results from tests with different raw-score scales by expressing everything in standard deviation units." },
      { q: "Can a z-score be larger than 3?", a: "Yes, but such results are very rare, and tests are rarely precise enough at those extremes to distinguish reliably." },
      { q: "How do I convert my IQ score to a z-score?", a: "Subtract 100 and divide by 15. A score of 112 gives a z of 0.8, around the 79th percentile." },
    ],
    related: ["/learn/standard-deviation", "/learn/mean-100-sd-15-convention", "/learn/percentiles-explained"],
    cta: "learn",
    sourceNote: "educational",
  },
  {
    slug: "norming-and-norm-groups",
    title: "Norming and Norm Groups",
    metaTitle: "Test Norms and Norm Groups: Why They Matter",
    metaDescription:
      "Learn how test developers build norm groups, what makes a norm sample representative, and why every IQ score depends on who it is being compared with.",
    eyebrow: "Measurement",
    intro:
      "Every IQ score is a comparison, and the norm group is the group you are being compared with. How that group was chosen determines what a score really means.",
    layout: "article",
    keyPoints: [
      "Norms convert raw scores into standard scores and percentiles.",
      "Good norm samples are large and representative of the target population.",
      "Norms are usually broken down by age.",
      "A score is only meaningful relative to its norm group.",
    ],
    sections: [
      {
        heading: "What norms are",
        paragraphs: [
          "When a test is developed, it is administered under standardized conditions to a large sample of people. Their scores form the norms: tables or models that show how common each raw score is. When you take the test later, your raw score is looked up against these norms to produce a standard score and percentile.",
        ],
      },
      {
        heading: "What makes a good norm group",
        paragraphs: [
          "Professional test developers aim for norm samples that mirror the population the test will be used with. For a national clinical test, that often means sampling to match census proportions on characteristics such as age, sex, region and education level.",
        ],
        bullets: [
          "Size: enough people at each age band for stable estimates.",
          "Representativeness: matching the target population on relevant characteristics.",
          "Recency: norms collected recently enough to reflect current performance.",
          "Standardized conditions: everyone took the test the same way.",
        ],
      },
      {
        heading: "Age-based norms",
        paragraphs: [
          "Cognitive performance changes across childhood and across the adult lifespan, so tests usually provide separate norms for different age bands. A child is compared with children of the same age, often in bands of a few months, while adults are compared with adults in broader age groups.",
        ],
      },
      {
        heading: "Why the comparison group matters",
        paragraphs: [
          "The same raw performance can produce different scores depending on the norm group. Compared with a highly selected group, such as university graduates, a performance looks less exceptional than when compared with the general population. Online tests that norm on their own users are comparing you with people who chose to take that test, which may differ from the general population.",
          "When interpreting a result, it is reasonable to ask who was in the norm group, how many people it included and when the data were collected.",
        ],
      },
      {
        heading: "A worked example of norm dependence",
        paragraphs: [
          "Suppose a raw score of 30 points sits exactly at the mean of a general-population norm group, giving a standard score of 100. If the same raw score is compared with a group of experienced puzzle enthusiasts whose average is 34 points with an SD of 4, it falls one standard deviation below their mean, which would be reported as 85.",
          "Nothing about the test-taker's performance changed; only the reference group did. This is why reports should name the norm group and why scores from tests normed on very different populations should not be compared directly.",
        ],
      },
    ],
    faqs: [
      { q: "How large should a norm group be?", a: "There is no single number, but professional tests aim for enough people at each age band to produce stable estimates, often in the thousands overall." },
      { q: "What is a self-selected norm group?", a: "One made up of people who chose to take the test, such as online users. It may differ from the general population in age, education or interest in puzzles." },
      { q: "Why do reports mention age?", a: "Many tests use age-specific norms because performance on some tasks changes across the lifespan." },
    ],
    related: ["/learn/re-norming-tests", "/learn/flynn-effect", "/learn/percentiles-explained", "/how-it-works"],
    cta: "learn",
    sourceNote: "educational",
  },
  {
    slug: "re-norming-tests",
    title: "Why Tests Are Re-Normed",
    metaTitle: "Re-Norming IQ Tests: Why Norms Need Updating",
    metaDescription:
      "Why intelligence tests are periodically re-normed on new samples, how outdated norms can inflate scores, and what re-norming means for comparing results.",
    eyebrow: "Measurement",
    intro:
      "Norms age. As populations change, a test standardized decades ago may no longer reflect how people perform today. Re-norming means collecting fresh data so scores stay accurate.",
    layout: "article",
    keyPoints: [
      "Re-norming collects a new standardization sample.",
      "Outdated norms tend to inflate scores when average performance has risen.",
      "Major tests are typically revised and re-normed every one to two decades.",
      "Scores from different editions may not be directly comparable.",
    ],
    sections: [
      {
        heading: "Norms are a snapshot in time",
        paragraphs: [
          "A norm group describes how a population performed at the time the data were collected. Over the years, education, familiarity with test formats, health and many other factors change. If average performance shifts, old norms no longer represent the current population, and scores drift away from their intended meaning.",
        ],
      },
      {
        heading: "How outdated norms affect scores",
        paragraphs: [
          "Throughout much of the twentieth century, average raw performance on many intelligence tests rose over time, a pattern known as the Flynn effect. When people today are scored against norms from decades earlier, they tend to receive higher IQ scores than they would on current norms, because they are being compared with a lower-performing reference group.",
          "This has practical consequences. In settings where a score near a particular cut-off influences decisions, outdated norms can change the outcome. That is one reason professional guidelines recommend using the most recent edition of a test.",
        ],
      },
      {
        heading: "What re-norming involves",
        paragraphs: [
          "Re-norming usually happens as part of a broader revision. Developers update items that have become dated, review content for fairness, collect a new representative sample, and rebuild the score conversion tables.",
        ],
        bullets: [
          "Reviewing and refreshing item content.",
          "Sampling a new, representative standardization group.",
          "Recalculating standard scores and percentiles.",
          "Studying how scores on the new edition relate to the old one.",
        ],
      },
      {
        heading: "Comparing across editions",
        paragraphs: [
          "Because norms and content change, a score on one edition is not automatically equivalent to a score on another. When looking at someone's results over time, professionals consider which edition and norms were used before drawing conclusions about change. The same caution applies when comparing scores from completely different tests.",
        ],
      },
      {
        heading: "A worked example of norm drift",
        paragraphs: [
          "Imagine a test normed so that a raw score of 40 equalled the average, a standard score of 100. Years later, suppose the typical person in the population scores 42 on the same items, with the same spread of 6 raw points. Under the old norms, today's average person receives a score of about 105, one third of a standard deviation above the intended mean, simply because the reference group is out of date.",
          "Re-norming corrects this by resetting the average to current performance. After re-norming, a raw score of 42 would once again correspond to 100. The example is illustrative, but it shows why the date of the norms matters when reading any score.",
        ],
      },
    ],
    faqs: [
      { q: "How often are tests re-normed?", a: "Major professional tests are typically revised every one to two decades, although the exact timing varies." },
      { q: "Can old scores be converted to new norms?", a: "Sometimes approximately, using linking studies, but exact equivalence is rarely possible because content also changes." },
      { q: "Do online tests need re-norming?", a: "Yes, if they norm on their own users, comparisons can drift as the user population changes, so periodic recalibration is good practice." },
    ],
    related: ["/learn/norming-and-norm-groups", "/learn/flynn-effect", "/learn/stanford-binet"],
    cta: "learn",
    sourceNote: "educational",
  },
  {
    slug: "flynn-effect",
    title: "The Flynn Effect",
    metaTitle: "The Flynn Effect: Rising Test Scores Over Time",
    metaDescription:
      "What the Flynn effect is, how James Flynn documented rising IQ test performance across generations, proposed explanations, and why it matters for norms.",
    eyebrow: "Measurement",
    intro:
      "The Flynn effect refers to the substantial rise in average performance on intelligence tests observed across many countries during the twentieth century. It is named after the researcher James Flynn, who documented it extensively in the 1980s.",
    layout: "article",
    keyPoints: [
      "Average raw scores on many IQ tests rose across generations.",
      "James Flynn documented the pattern in widely cited work, including a 1987 study across 14 nations.",
      "Gains were often largest on abstract reasoning tests such as matrices.",
      "Some countries have shown a slowing or reversal in recent decades.",
    ],
    sections: [
      {
        heading: "What was observed",
        paragraphs: [
          "When tests are re-normed, researchers can compare how new samples perform on older norms. Across many countries and decades, people consistently outperformed earlier generations. The rise was often described as roughly three IQ points per decade on many tests, though the size varied by test, country and period.",
          "Flynn's work showed the pattern was widespread rather than limited to a single test or nation. Others had noticed similar trends earlier, but his analyses brought the phenomenon to wide attention.",
        ],
      },
      {
        heading: "Where gains were largest",
        paragraphs: [
          "The increases tended to be larger on tests of abstract and fluid reasoning, such as Raven's Progressive Matrices, than on tests of vocabulary or general knowledge. This was surprising, because matrix tests had been designed partly to be less influenced by schooling and culture.",
        ],
      },
      {
        heading: "Proposed explanations",
        paragraphs: [
          "Because the changes happened too quickly to be explained by genetic change, researchers have focused on environmental factors. No single explanation is universally accepted, and several factors probably contributed.",
        ],
        bullets: [
          "Expanded and longer schooling.",
          "Improved nutrition and health.",
          "Greater familiarity with abstract thinking and test-like tasks.",
          "Smaller families and changes in the home environment.",
        ],
      },
      {
        heading: "Why it matters",
        paragraphs: [
          "The Flynn effect is a key reason tests need regular re-norming: scoring people against old norms tends to overstate their relative standing. It also reminds us that test scores reflect environment as well as individual ability. Research from some countries since the 1990s suggests the rise has slowed, stalled or reversed, which remains an active area of study.",
        ],
      },
      {
        heading: "What it does and does not imply",
        paragraphs: [
          "The Flynn effect describes changes in average performance across groups and generations. It does not mean that any individual's ability changes in the same way, and it does not mean earlier generations were less capable in everyday life. Researchers have debated whether the gains reflect changes in the underlying abilities that tests aim to measure or changes in specific skills and habits of thought that tests happen to reward.",
          "Flynn himself argued that modern societies increasingly encourage abstract, classification-based thinking. Whatever the explanation, the phenomenon shows that test scores are sensitive to social change, and that norms collected in one era may not fit another.",
        ],
      },
    ],
    faqs: [
      { q: "Does the Flynn effect mean people are smarter?", a: "Researchers disagree. Performance on tests rose, but whether that reflects broad ability or specific skills remains debated." },
      { q: "Is the Flynn effect still happening?", a: "Findings vary by country. Some data since the 1990s suggest slowing, stalling or reversal in certain places." },
      { q: "How does it affect my score?", a: "If a test uses old norms, scores may be inflated. Recent norms reduce this problem." },
      { q: "Why does the Flynn effect matter for comparing generations?", a: "Because norms age, comparing a grandparent's old score with a grandchild's recent score can mislead. The two results were scored against different reference groups, so the numbers do not describe the same relative position." },
    ],
    related: ["/learn/re-norming-tests", "/learn/ravens-progressive-matrices", "/learn/norming-and-norm-groups", "/science"],
    cta: "learn",
    sourceNote: "educational",
  },
  {
    slug: "reliability-in-testing",
    title: "Reliability: How Consistent Is a Test?",
    metaTitle: "Test Reliability Explained: Consistency in Scores",
    metaDescription:
      "Learn what reliability means in psychometrics, the main ways it is estimated, how coefficients are read, and why reliable scores are not automatically valid.",
    eyebrow: "Measurement",
    intro:
      "Reliability is about consistency. A reliable test produces similar results when the same ability is measured again under similar conditions. Without reliability, a score cannot be trusted to mean much at all.",
    layout: "article",
    keyPoints: [
      "Reliability describes consistency, not correctness.",
      "Coefficients range from 0 to 1, with higher values meaning more consistency.",
      "Common types include internal consistency, test-retest and inter-rater reliability.",
      "Longer tests are generally more reliable than shorter ones.",
    ],
    sections: [
      {
        heading: "Consistency as the foundation",
        paragraphs: [
          "Every observed score combines a person's true level on what is being measured with some random error. Reliability estimates how much of the variation in scores reflects real differences between people rather than error. A highly reliable test produces scores that would change little if the measurement were repeated.",
        ],
      },
      {
        heading: "Ways to estimate reliability",
        paragraphs: [
          "Different methods look at different sources of inconsistency.",
        ],
        bullets: [
          "Internal consistency: do items within the test agree with each other?",
          "Test-retest: do people get similar scores on two occasions?",
          "Alternate forms: do two versions of a test give similar results?",
          "Inter-rater: do different scorers give the same score to the same responses?",
        ],
      },
      {
        heading: "Reading a reliability coefficient",
        paragraphs: [
          "Reliability is usually expressed as a coefficient between 0 and 1. A value of 0.90 means that, in principle, about 90% of score variance reflects true differences and 10% reflects error. For high-stakes individual decisions, professionals generally look for coefficients of around 0.90 or above for composite scores. Lower values may be acceptable for research or low-stakes uses.",
          "Composite scores built from many items tend to be more reliable than individual subtests, which is one reason interpretation focuses on the overall and index scores.",
        ],
      },
      {
        heading: "Reliable is not the same as valid",
        paragraphs: [
          "A bathroom scale that always reads three kilograms too heavy is perfectly consistent but wrong. Likewise, a test can be reliable without measuring what it claims to measure. Reliability is necessary for validity, but it is not sufficient. Both need to be considered when judging a test.",
        ],
      },
      {
        heading: "Factors that affect reliability",
        paragraphs: [
          "Several features of a test and its administration influence reliability. Understanding them helps explain why two tests of similar abilities may differ in how much confidence their scores deserve.",
          "Clear instructions, standardized timing and objective scoring all reduce error. Items that are ambiguous, or that depend on guessing, add noise. The range of ability in the sample also matters: reliability estimates tend to be lower in groups where everyone scores similarly, because there are fewer true differences to detect.",
        ],
        bullets: [
          "Test length: more good items generally means higher reliability.",
          "Item quality: clear, well-targeted items reduce random error.",
          "Conditions: quiet, consistent settings reduce error from distraction.",
          "Sample range: restricted ability ranges lower reliability estimates.",
        ],
      },
    ],
    faqs: [
      { q: "What is a good reliability coefficient?", a: "It depends on use. Values around 0.90 are often expected for important individual decisions, while lower values may suffice for research or low-stakes use." },
      { q: "Can a short online test be reliable?", a: "It can be reasonably reliable if items are well designed, but shorter tests generally have more measurement error than long batteries." },
      { q: "How does reliability affect my score report?", a: "Lower reliability means a wider confidence interval, so your score should be read as a broader range." },
      { q: "Is reliability a property of the test or of the scores?", a: "Strictly, of the scores obtained in a particular group and setting. The same test can show different reliability estimates in different populations or under different administration conditions." },
    ],
    related: ["/learn/internal-consistency-cronbachs-alpha", "/learn/test-retest-reliability", "/learn/validity-in-testing", "/science"],
    cta: "learn",
    sourceNote: "educational",
  },
  {
    slug: "internal-consistency-cronbachs-alpha",
    title: "Internal Consistency and Cronbach's Alpha",
    metaTitle: "Cronbach's Alpha and Internal Consistency Explained",
    metaDescription:
      "What Cronbach's alpha measures, how to interpret common values, the factors that raise or lower it, and the limits of alpha as a sole reliability index.",
    eyebrow: "Measurement",
    intro:
      "Internal consistency asks whether the items on a test hang together, measuring the same underlying ability. Cronbach's alpha is the most widely used statistic for estimating it.",
    layout: "article",
    keyPoints: [
      "Alpha estimates how consistently items measure the same construct.",
      "Values range up to 1; higher means more consistency.",
      "Alpha rises as the number of items increases.",
      "A high alpha does not prove a test measures only one thing.",
    ],
    sections: [
      {
        heading: "What internal consistency means",
        paragraphs: [
          "If a set of items all reflect the same ability, people who do well on some items should tend to do well on others. Internal consistency measures how strongly items relate to each other within a single test administration. It is convenient because it needs only one sitting, unlike test-retest reliability.",
        ],
      },
      {
        heading: "Cronbach's alpha",
        paragraphs: [
          "Lee Cronbach introduced coefficient alpha in 1951. Conceptually, it compares the variance of individual items with the variance of the total score. When items share a lot of common variance, the total score varies more than the sum of item variances alone would suggest, and alpha is high.",
          "Before alpha, a related approach called split-half reliability correlated scores on two halves of a test. Alpha can be thought of as the average of all possible split-half estimates, under certain assumptions.",
        ],
      },
      {
        heading: "Interpreting the value",
        paragraphs: [
          "There are no universal cut-offs, but commonly cited rules of thumb are used as rough guides. The right standard depends on how the scores will be used.",
        ],
        bullets: [
          "Around 0.70: often considered a minimum for research use.",
          "Around 0.80: generally regarded as good.",
          "Around 0.90 or higher: often expected for important individual decisions.",
          "Extremely high values can sometimes indicate redundant items.",
        ],
      },
      {
        heading: "Limitations",
        paragraphs: [
          "Alpha increases with test length, so a long test can achieve a high value even when items are only modestly related. It assumes, among other things, that items contribute roughly equally to the underlying trait; when that assumption does not hold, alternative coefficients such as omega may give a better estimate.",
          "A high alpha also does not show that a test is unidimensional or valid. It indicates consistency, which should be considered alongside evidence about what the test actually measures.",
        ],
      },
      {
        heading: "A simple illustration",
        paragraphs: [
          "Imagine a ten-item reasoning scale. If people who solve the first few items reliably also tend to solve the later ones, item scores rise and fall together across the group, and alpha is high. If instead success on one item tells you almost nothing about success on another, perhaps because some items depend on an unrelated skill or are confusingly worded, alpha will be low.",
          "Test developers use this information to improve a scale. Statistics such as item-total correlations show which items fit poorly with the rest. Rewriting or removing those items, and adding well-functioning ones, is a common way to improve internal consistency during development.",
        ],
      },
    ],
    faqs: [
      { q: "Is a higher alpha always better?", a: "Not always. Very high alpha can signal redundant items that ask nearly the same thing repeatedly." },
      { q: "Does alpha tell me if a test is accurate?", a: "No. Alpha describes consistency among items, not whether the test measures the intended ability." },
      { q: "Why might a provider state alpha targets per sub-skill?", a: "Reporting alpha by sub-skill shows how consistently each section's items work together, which matters if sub-skill scores are reported separately." },
    ],
    related: ["/learn/reliability-in-testing", "/learn/test-retest-reliability", "/learn/standard-error-of-measurement", "/science"],
    cta: "learn",
    sourceNote: "educational",
  },
  {
    slug: "test-retest-reliability",
    title: "Test-Retest Reliability",
    metaTitle: "Test-Retest Reliability: Stability Across Sittings",
    metaDescription:
      "How test-retest reliability measures the stability of scores over time, why practice effects matter, and how to choose a sensible interval between sittings.",
    eyebrow: "Measurement",
    intro:
      "Test-retest reliability looks at whether people receive similar scores when they take the same test on two occasions. It tells you how stable a score is likely to be over time.",
    layout: "article",
    keyPoints: [
      "Measured by correlating scores from two sittings.",
      "The time interval affects the result.",
      "Practice effects can raise scores on a second attempt.",
      "Stability supports confidence that a score is not a one-off.",
    ],
    sections: [
      {
        heading: "How it is measured",
        paragraphs: [
          "A group of people takes the same test twice, separated by a chosen interval. The correlation between their first and second scores is the test-retest reliability coefficient. If people keep roughly the same rank order across the two sittings, the coefficient is high.",
          "Note that a high correlation does not require identical scores. If everyone improves by a similar amount, the correlation can still be high even though average scores rose.",
        ],
      },
      {
        heading: "Choosing the interval",
        paragraphs: [
          "If the interval is too short, people may remember specific items, which inflates consistency. If it is too long, real change in ability, particularly in children, can lower the coefficient. Intervals of a few weeks to a few months are common in test manuals, though the appropriate interval depends on the purpose.",
        ],
      },
      {
        heading: "Practice effects",
        paragraphs: [
          "People often score somewhat higher the second time they take a cognitive test, especially on tasks involving novel problem-solving. Familiarity with the format, reduced anxiety and memory of strategies all play a part. This is called a practice effect.",
          "Practice effects are one reason professionals avoid retesting with the same instrument too soon, and why a rise in score on a repeated test should not automatically be read as a rise in underlying ability.",
        ],
        bullets: [
          "Format familiarity: knowing what to expect.",
          "Strategy learning: recalling approaches that worked.",
          "Lower anxiety: feeling more comfortable on the second attempt.",
        ],
      },
      {
        heading: "What it means for test-takers",
        paragraphs: [
          "If you take a test more than once, some variation is normal. Small differences between sittings are expected and usually fall within the test's measurement error. Looking at the overall pattern across attempts, and considering conditions such as rest and distractions, gives a more balanced picture than focusing on any single result.",
        ],
      },
      {
        heading: "How it relates to other forms of reliability",
        paragraphs: [
          "Internal consistency and test-retest reliability answer different questions. Internal consistency concerns agreement among items at one moment, while test-retest reliability concerns stability across occasions. A test can be internally consistent yet show lower stability if the ability it measures fluctuates with mood, fatigue or practice.",
          "Alternate-form designs offer a middle path: people take two different but equivalent versions of a test, reducing the influence of remembered items while still assessing stability. Many well-documented tests report more than one kind of reliability for this reason, giving users a fuller picture of how much a score can be trusted.",
        ],
      },
    ],
    faqs: [
      { q: "Should I expect the same score if I retake a test?", a: "Expect a similar score, not an identical one. Small changes are normal and often within measurement error." },
      { q: "How long should I wait before retaking?", a: "Waiting several weeks or more reduces the influence of remembered items, although familiarity with the format may still help." },
      { q: "Does a higher second score mean I became smarter?", a: "Not necessarily. Practice effects, rest and reduced anxiety can all raise a second score." },
    ],
    related: ["/learn/reliability-in-testing", "/learn/standard-error-of-measurement", "/learn/internal-consistency-cronbachs-alpha"],
    cta: "learn",
    sourceNote: "educational",
  },
  {
    slug: "standard-error-of-measurement",
    title: "Standard Error of Measurement and Confidence Intervals",
    metaTitle: "Standard Error of Measurement and Score Ranges",
    metaDescription:
      "Why every IQ score carries uncertainty, how the standard error of measurement is calculated from reliability, and how to read a confidence interval sensibly.",
    eyebrow: "Statistics",
    intro:
      "No test measures perfectly. The standard error of measurement (SEM) estimates how much an observed score is likely to differ from a person's true score, and it lets us express a result as a range rather than a single number.",
    layout: "article",
    keyPoints: [
      "SEM = SD × √(1 − reliability).",
      "Higher reliability means a smaller SEM.",
      "A 95% confidence interval is roughly the score ± 2 SEMs.",
      "Small score differences may fall within measurement error.",
    ],
    sections: [
      {
        heading: "The idea of a true score",
        paragraphs: [
          "Classical test theory imagines that each person has a true score: the average they would receive if they could take the test an infinite number of times without fatigue or practice effects. Any single observed score is the true score plus some random error. The SEM describes the typical size of that error.",
        ],
      },
      {
        heading: "Calculating the SEM",
        paragraphs: [
          "The SEM depends on the spread of scores and the reliability of the test. The formula is the standard deviation multiplied by the square root of one minus the reliability coefficient.",
          "For an IQ scale with SD 15 and reliability 0.90, SEM = 15 × √0.10, which is about 4.7 points. With reliability 0.95, the SEM falls to about 3.4 points. With reliability 0.80, it rises to about 6.7 points.",
        ],
      },
      {
        heading: "Confidence intervals",
        paragraphs: [
          "A confidence interval uses the SEM to give a range within which the true score probably lies. Roughly, the observed score plus or minus one SEM gives a 68% interval, and plus or minus about two SEMs (1.96 to be exact) gives a 95% interval.",
          "Using the example above, an observed score of 110 on a test with SEM 4.7 has a 95% confidence interval of roughly 101 to 119. Many professional reports present scores in exactly this way.",
        ],
        bullets: [
          "68% interval: score ± 1 SEM.",
          "90% interval: score ± about 1.64 SEM.",
          "95% interval: score ± about 1.96 SEM.",
        ],
      },
      {
        heading: "Why this matters",
        paragraphs: [
          "Thinking in ranges prevents over-interpretation. Two people scoring 108 and 112 may not truly differ, because their intervals overlap considerably. Likewise, a score just above or below a classification boundary should be understood as being near that boundary rather than firmly on one side.",
        ],
      },
      {
        heading: "Comparing two scores",
        paragraphs: [
          "When comparing two scores, for example from the same person on two subtests or two occasions, the uncertainty of both scores matters. The standard error of the difference combines the error of each score, so differences need to be larger than a single SEM before they are likely to reflect real change.",
          "As a rough worked example, if each of two scores has an SEM of about 4.7, the standard error of their difference is about 4.7 × √2, or roughly 6.6 points. A difference would need to be around 13 points before it is unlikely, at the conventional 95% level, to be due to measurement error alone.",
        ],
      },
    ],
    faqs: [
      { q: "Why do some reports show a range instead of one number?", a: "A range reflects measurement error honestly, showing where the true score most likely falls." },
      { q: "Is a 95% interval always wider than a 68% interval?", a: "Yes. Greater confidence requires a wider range around the observed score." },
      { q: "Does SEM apply to online tests?", a: "Yes. Every test has measurement error, and shorter or less controlled tests generally have more." },
    ],
    related: ["/learn/reliability-in-testing", "/learn/iq-score-ranges-and-labels", "/learn/standard-deviation", "/sample-report"],
    cta: "learn",
    sourceNote: "educational",
  },
  {
    slug: "validity-in-testing",
    title: "Validity: Does a Test Measure What It Claims?",
    metaTitle: "Test Validity: Kinds of Evidence and Why It Matters",
    metaDescription:
      "Learn what validity means for psychological tests, the main sources of validity evidence, and why validity belongs to score interpretations, not tests alone.",
    eyebrow: "Measurement",
    intro:
      "Validity is the most important quality of any test. It concerns whether the interpretations and uses of scores are supported by evidence. A test that is consistent but measures the wrong thing is of little use.",
    layout: "article",
    keyPoints: [
      "Validity concerns interpretations of scores, not just the test itself.",
      "Evidence comes from content, internal structure and relations with other measures.",
      "Validity is a matter of degree, built up over many studies.",
      "A test valid for one purpose may not be valid for another.",
    ],
    sections: [
      {
        heading: "A modern definition",
        paragraphs: [
          "Earlier textbooks described several separate types of validity. Current professional standards, such as the Standards for Educational and Psychological Testing, describe validity as a single concept: the degree to which evidence and theory support the interpretations of scores for a particular use.",
          "This means it is more accurate to ask 'is this interpretation valid for this purpose?' than 'is this test valid?'.",
        ],
      },
      {
        heading: "Sources of validity evidence",
        paragraphs: [
          "Test developers and researchers gather several kinds of evidence, each addressing a different question.",
        ],
        bullets: [
          "Content: do the items adequately represent the ability being measured?",
          "Response processes: do test-takers use the intended mental processes?",
          "Internal structure: do items and subtests group together as expected?",
          "Relations with other variables: do scores relate to similar measures and differ from unrelated ones?",
          "Consequences: are the outcomes of using the scores appropriate and fair?",
        ],
      },
      {
        heading: "Criterion-related evidence",
        paragraphs: [
          "One traditional approach compares test scores with an external criterion. Concurrent evidence examines relationships with a criterion measured at the same time, such as another established test. Predictive evidence looks at how well scores relate to a later outcome. Such evidence is usually expressed as correlations, which describe group-level tendencies rather than certainties for individuals.",
        ],
      },
      {
        heading: "Validity depends on use",
        paragraphs: [
          "A test may support one interpretation well and another poorly. A short reasoning test can be appropriate for a low-stakes self-reflection exercise while being inadequate on its own for clinical diagnosis or important decisions about a person. Responsible use means matching the test to the purpose and recognising what the evidence does and does not support.",
        ],
      },
      {
        heading: "Questions to ask about any test",
        paragraphs: [
          "You do not need to be a psychometrician to think critically about validity. A few practical questions go a long way when deciding how much weight a result deserves.",
          "Good test providers explain what their scores are intended to represent, how items were developed, and what limits apply. Vague claims, or promises that a short test can reveal everything about a person, are a reason for caution.",
        ],
        bullets: [
          "What is the score intended to represent?",
          "What kinds of tasks does the test include, and do they fit that purpose?",
          "Who was in the norm group, and when were the data collected?",
          "What evidence links scores to the abilities or outcomes claimed?",
          "What uses does the provider say the scores are not suitable for?",
        ],
      },
    ],
    faqs: [
      { q: "Can a test be reliable but not valid?", a: "Yes. A test can give consistent scores that do not reflect the intended ability." },
      { q: "Who decides whether a test is valid?", a: "Validity is supported by accumulated evidence reviewed by researchers and practitioners, not by a single authority or study." },
      { q: "Is an online test valid for hiring decisions?", a: "No test should be the sole basis of a significant decision. Any use in hiring requires evidence for that purpose and careful, human judgement." },
    ],
    related: ["/learn/construct-validity", "/learn/reliability-in-testing", "/learn/test-fairness-and-dif", "/science"],
    cta: "learn",
    sourceNote: "educational",
  },
  {
    slug: "construct-validity",
    title: "Construct Validity",
    metaTitle: "Construct Validity in Intelligence Testing",
    metaDescription:
      "What construct validity means, how convergent and discriminant evidence and factor analysis support it, and why it underpins every interpretation of IQ scores.",
    eyebrow: "Measurement",
    intro:
      "A construct is an abstract quality, such as reasoning ability, that cannot be observed directly. Construct validity asks whether a test truly reflects the construct it is meant to measure.",
    layout: "article",
    keyPoints: [
      "Constructs are theoretical qualities inferred from behaviour.",
      "Convergent evidence: scores relate to measures of similar constructs.",
      "Discriminant evidence: scores relate less to measures of different constructs.",
      "Factor analysis tests whether a test's structure matches theory.",
    ],
    sections: [
      {
        heading: "What a construct is",
        paragraphs: [
          "Psychologists cannot see reasoning ability or working memory the way they can see height. They infer these constructs from patterns of behaviour, such as performance on carefully designed tasks. Lee Cronbach and Paul Meehl's 1955 paper on construct validity argued that establishing such inferences requires a network of evidence linking the test to theory.",
        ],
      },
      {
        heading: "Convergent and discriminant evidence",
        paragraphs: [
          "If a new test measures abstract reasoning, its scores should correlate meaningfully with established reasoning tests. That is convergent evidence. At the same time, scores should correlate less with measures of quite different qualities, such as reading speed or personality traits. That is discriminant evidence.",
          "Campbell and Fiske's multitrait-multimethod approach formalized this idea by comparing correlations between different traits measured by different methods.",
        ],
      },
      {
        heading: "Factor analysis and internal structure",
        paragraphs: [
          "Factor analysis is a statistical method for identifying clusters of related items or subtests. If a test is designed with four sub-skills, factor analysis can check whether the data actually form four related groups. A good match between the intended structure and the observed structure supports construct validity.",
        ],
        bullets: [
          "Exploratory factor analysis: finds structure in the data.",
          "Confirmatory factor analysis: tests whether a proposed structure fits.",
        ],
      },
      {
        heading: "Threats to construct validity",
        paragraphs: [
          "Two common problems undermine construct validity. Construct underrepresentation means the test misses important aspects of the construct, for example a reasoning test that only uses one item type. Construct-irrelevant variance means scores are influenced by something unrelated, such as reading difficulty on a test meant to measure spatial reasoning, or unfamiliarity with a device.",
          "Reducing these threats is a central aim of careful test design and review.",
        ],
      },
      {
        heading: "Construct validity in practice",
        paragraphs: [
          "Construct validity is never established by a single study. It accumulates as evidence from many sources lines up with theory. A new reasoning test might show strong correlations with established reasoning tests, weaker correlations with tests of unrelated skills, a factor structure matching its design, and score changes that make sense across age groups.",
          "When some of this evidence fails to appear, the construct or the test may need revision. This iterative process, testing predictions and refining both theory and measurement, is how psychological measurement improves over time.",
        ],
      },
    ],
    faqs: [
      { q: "Is construct validity the same as face validity?", a: "No. Face validity is whether a test looks like it measures something. Construct validity requires empirical evidence." },
      { q: "Why does factor analysis matter?", a: "It checks whether items cluster in the way theory predicts, which supports the claim that scores reflect intended abilities." },
      { q: "How does construct-irrelevant variance show up online?", a: "Slow connections, small screens or unclear instructions can affect scores without reflecting reasoning ability." },
      { q: "Can a test have strong construct validity for one group but not another?", a: "Yes. Evidence gathered in one population does not automatically transfer to another. Studies in each relevant group, including language versions, help show whether scores carry the same meaning." },
      { q: "What is convergent evidence in plain terms?", a: "It is the finding that a new test agrees reasonably well with established tests of the same ability. If a new reasoning test barely related to existing ones, that would raise questions about what it measures." },
    ],
    related: ["/learn/validity-in-testing", "/learn/test-fairness-and-dif", "/learn/what-iq-tests-measure"],
    cta: "learn",
    sourceNote: "educational",
  },
  {
    slug: "test-fairness-and-dif",
    title: "Test Fairness and Differential Item Functioning",
    metaTitle: "Differential Item Functioning and Test Fairness",
    metaDescription:
      "How psychometricians check items for bias using differential item functioning (DIF) analysis, and what fairness means across languages, regions and groups.",
    eyebrow: "Measurement",
    intro:
      "A fair test gives people with the same underlying ability the same chance of success, regardless of group membership. Differential item functioning (DIF) analysis is one of the main statistical tools for checking whether individual items meet that standard.",
    layout: "article",
    keyPoints: [
      "DIF compares people of equal ability from different groups.",
      "An item shows DIF if matched groups have different success rates.",
      "DIF analysis flags items for expert review; it does not prove bias alone.",
      "Fairness also covers access, administration and score use.",
    ],
    sections: [
      {
        heading: "Fairness has several dimensions",
        paragraphs: [
          "Professional standards describe fairness broadly. It includes equal treatment during testing, accessibility for people with different needs, the absence of measurement bias, and appropriate use of scores. A test can be statistically sound and still be used unfairly if results are interpreted without context.",
        ],
      },
      {
        heading: "What DIF analysis does",
        paragraphs: [
          "Simply comparing average scores between groups cannot reveal item bias, because groups may differ for many reasons. DIF analysis instead matches people on overall ability, usually using their total score, and then asks whether a particular item is harder for one group than another among people of the same ability.",
          "If matched groups perform differently on an item, it shows DIF. For example, an item that relies on a word or scenario more familiar in one region may be harder for equally able people from another region.",
        ],
      },
      {
        heading: "Common methods",
        paragraphs: [
          "Several established statistical procedures are used, often in combination.",
        ],
        bullets: [
          "Mantel-Haenszel procedure: compares odds of success across matched ability levels.",
          "Logistic regression: models item success from ability, group and their interaction.",
          "Item response theory methods: compare item parameters across groups.",
        ],
      },
      {
        heading: "From statistics to decisions",
        paragraphs: [
          "A DIF flag is a signal for review, not automatic proof of unfairness. Content experts examine flagged items to understand why they behave differently. Items judged to depend on irrelevant knowledge or language are typically revised or removed.",
          "DIF analysis is one part of a wider fairness process that also includes careful item writing, review by diverse panels, appropriate translation and adaptation, and clear guidance on how scores should and should not be used.",
        ],
      },
      {
        heading: "A worked illustration of DIF",
        paragraphs: [
          "Suppose two groups of test-takers are matched so that, at every total-score level, they have the same overall ability. Among people with a mid-range total score, 60% of group A answer a particular item correctly but only 40% of group B do. Since overall ability is the same, the gap suggests the item measures something beyond the intended ability for one group, perhaps an unfamiliar word or cultural reference.",
          "Contrast this with an item that 60% of each matched group answers correctly. Even if the groups' average total scores differ, that item functions the same way for both, and shows no DIF.",
        ],
      },
    ],
    faqs: [
      { q: "Does a group difference in scores prove a test is biased?", a: "Not on its own. DIF analysis looks at matched ability levels to separate item bias from broader group differences." },
      { q: "What happens to flagged items?", a: "Experts review them, and items judged to depend on irrelevant knowledge are usually revised or retired." },
      { q: "Can online tests use DIF analysis?", a: "Yes. With enough response data from different regions or languages, providers can run the same statistical checks." },
      { q: "Is DIF the same as adverse impact?", a: "No. Adverse impact describes differences in outcomes between groups when scores are used for decisions. DIF concerns whether individual items behave differently for equally able people. They are related but separate questions." },
    ],
    related: ["/learn/culture-fair-tests", "/learn/construct-validity", "/learn/army-alpha-and-beta", "/science"],
    cta: "learn",
    sourceNote: "educational",
  },
  {
    slug: "culture-fair-tests",
    title: "Culture-Fair and Language-Independent Tests",
    metaTitle: "Culture-Fair Tests: Aims, Methods and Limits",
    metaDescription:
      "What culture-fair and language-independent tests try to achieve, how they reduce reliance on vocabulary and knowledge, and why no test is entirely culture-free.",
    eyebrow: "Measurement",
    intro:
      "Culture-fair tests aim to reduce the influence of language, schooling and specific cultural knowledge on scores. They are valuable tools, but researchers broadly agree that no test can be completely free of cultural influence.",
    layout: "article",
    keyPoints: [
      "Culture-fair tests minimize vocabulary and specific knowledge.",
      "They typically use abstract figures, patterns and simple instructions.",
      "Cattell's Culture Fair Intelligence Test and Raven's Matrices are well-known examples.",
      "Culture-reduced is a more accurate term than culture-free.",
    ],
    sections: [
      {
        heading: "The problem they address",
        paragraphs: [
          "Many traditional test items rely on vocabulary, general knowledge or familiar scenarios. People who speak a different language, attended different schools or grew up in a different culture can be disadvantaged by such items, even if their reasoning ability is the same. Early experiences such as the Army Beta test highlighted how much these factors can matter.",
        ],
      },
      {
        heading: "How culture-fair tests are designed",
        paragraphs: [
          "Developers try to rely on materials and tasks that are equally unfamiliar, or equally familiar, to everyone.",
        ],
        bullets: [
          "Abstract shapes and patterns rather than words or pictures of objects.",
          "Instructions given by demonstration or very simple language.",
          "Tasks based on reasoning about relationships rather than recalled facts.",
          "Practice items so everyone understands the task before scoring begins.",
        ],
      },
      {
        heading: "Well-known examples",
        paragraphs: [
          "Raymond Cattell developed the Culture Fair Intelligence Test in the mid-twentieth century, using series, classification, matrices and conditions tasks with figural content. Raven's Progressive Matrices are also widely used for this purpose. Other nonverbal batteries have been developed for assessing people with language or hearing differences.",
        ],
      },
      {
        heading: "Why no test is culture-free",
        paragraphs: [
          "Even abstract puzzles carry cultural assumptions. Experience with paper-and-pencil tasks, timed activities, multiple-choice formats and abstract visual thinking varies across settings and is shaped by education. The large rises in matrix scores over generations, part of the Flynn effect, show that performance on these tests is influenced by environment.",
          "For this reason, many specialists prefer the term culture-reduced. Combining culture-reduced design with fairness reviews, appropriate norms and careful interpretation offers the best route to fairer measurement.",
        ],
      },
      {
        heading: "Language-independent testing in practice",
        paragraphs: [
          "Language-independent tests aim to make the reasoning task itself free from reading or vocabulary demands, but instructions still need to be understood. Common solutions include translated instructions, animated or demonstrated examples, and practice items with feedback before the scored section begins.",
          "Translation and adaptation must be done carefully. Even simple words can carry different connotations, and the layout of a task may suggest a reading direction that is natural in one script but not another. Professional guidelines for test adaptation recommend expert translation, review and statistical checks to confirm that items work similarly across language versions.",
        ],
      },
    ],
    faqs: [
      { q: "Is a culture-free test possible?", a: "Most researchers say no. Every test reflects some assumptions about formats and thinking styles." },
      { q: "Why use culture-reduced tests at all?", a: "They reduce, though do not eliminate, disadvantages caused by language and specific knowledge." },
      { q: "How should I take a test in a second language?", a: "Choose language-light formats where possible, read instructions carefully and remember that language demands may affect the result." },
      { q: "Do culture-reduced tests have separate norms for each country?", a: "Often, yes. Even with language-light items, average performance can differ between populations, so publishers may build or adapt norms for specific countries or regions." },
      { q: "What is the difference between translating and adapting a test?", a: "Translation changes the words. Adaptation goes further, reviewing whether content, examples, formats and instructions make the same sense in the new setting, and checking statistically that items behave similarly." },
    ],
    related: ["/learn/nonverbal-reasoning-tests", "/learn/ravens-progressive-matrices", "/learn/test-fairness-and-dif"],
    cta: "learn",
    sourceNote: "educational",
  },
  {
    slug: "nonverbal-reasoning-tests",
    title: "Nonverbal Reasoning Tests",
    metaTitle: "Nonverbal Reasoning Tests: Item Types and Uses",
    metaDescription:
      "An introduction to nonverbal reasoning tests, the common item types such as matrices and sequences, where they are useful and what they cannot fully capture.",
    eyebrow: "Measurement",
    intro:
      "Nonverbal reasoning tests ask people to solve problems using shapes, patterns and spatial relationships instead of words. They are widely used when language could otherwise get in the way of measuring reasoning.",
    layout: "article",
    keyPoints: [
      "Items use figures and patterns rather than words.",
      "Common formats include matrices, series and odd-one-out tasks.",
      "Useful for people with different language backgrounds.",
      "They measure a specific slice of ability, not everything.",
    ],
    sections: [
      {
        heading: "What makes a test nonverbal",
        paragraphs: [
          "In a nonverbal reasoning test, both the problem and the answer options are presented visually. Instructions may still be given in words, but solving an item does not require reading, vocabulary or verbal expression. The focus is on identifying rules, relationships and transformations.",
        ],
      },
      {
        heading: "Common item types",
        paragraphs: [
          "Several formats appear across many tests.",
        ],
        bullets: [
          "Matrices: complete a grid of figures that follows hidden rules.",
          "Series: identify the next figure in a sequence.",
          "Odd one out: find the figure that does not share a rule with the others.",
          "Analogies: A is to B as C is to which option?",
          "Spatial tasks: mentally rotate, fold or combine shapes.",
        ],
      },
      {
        heading: "Where they are useful",
        paragraphs: [
          "Because they reduce language demands, nonverbal tests are often used with people who are not fluent in the test's language, with some individuals who have language or hearing differences, and in international or multilingual settings. They are also popular in research on abstract reasoning and problem-solving.",
          "Many online reasoning tests include nonverbal sections for similar reasons: the items can be presented consistently to people from different backgrounds.",
        ],
      },
      {
        heading: "Limits to keep in mind",
        paragraphs: [
          "Nonverbal does not mean free of all influence. Familiarity with puzzles, practice with similar items, schooling and comfort with timed tests can all affect performance. Some people also find visual-spatial tasks relatively harder or easier than verbal ones, so a nonverbal test alone gives a narrower picture than a broader battery that includes verbal, numerical and memory tasks.",
          "Used thoughtfully, nonverbal items are a strong component of a balanced assessment rather than a complete measure on their own.",
        ],
      },
      {
        heading: "A worked series example",
        paragraphs: [
          "Consider a series of four squares. In the first, a small black dot sits in the top-left corner. In the second, it has moved to the top-right; in the third, to the bottom-right. The rule is clockwise movement around the corners, so the next square should show the dot in the bottom-left corner.",
          "A harder version might add a second rule: the square's border alternates between solid and dashed. Now the answer must show both the correct dot position and the correct border. Many nonverbal items build difficulty in this way, layering independent rules that each need to be identified and applied together.",
        ],
      },
    ],
    faqs: [
      { q: "Are nonverbal tests easier for everyone?", a: "No. Some people find visual-spatial tasks relatively harder than verbal ones." },
      { q: "Do nonverbal tests need instructions?", a: "Yes, though usually brief. Practice items help ensure everyone understands the task." },
      { q: "How do I approach a nonverbal item?", a: "Look for one rule at a time, such as position, number or shading, then check each option against all rules." },
      { q: "Are nonverbal and spatial reasoning the same thing?", a: "They overlap but are not identical. Spatial tasks focus on mentally manipulating shapes, while many nonverbal items, like matrices, focus on discovering abstract rules that happen to be shown visually." },
      { q: "Can vision or colour differences affect results?", a: "Yes. Items that rely on fine detail or colour may disadvantage people with visual differences. Good test design avoids relying on colour alone and uses clear, high-contrast figures." },
    ],
    related: ["/learn/ravens-progressive-matrices", "/learn/culture-fair-tests", "/learn/what-iq-tests-measure", "/free-sample-test"],
    cta: "learn",
    sourceNote: "educational",
  },
  {
    slug: "timed-vs-untimed-tests",
    title: "Timed vs Untimed Tests",
    metaTitle: "Timed vs Untimed Tests: Speed, Power and Scores",
    metaDescription:
      "Learn the difference between speed and power tests, how time limits shape what a test measures, and how to approach a timed reasoning test calmly.",
    eyebrow: "Measurement",
    intro:
      "Whether a test has a time limit changes what it measures. Psychometricians distinguish between speed tests, where the challenge is working quickly, and power tests, where the challenge is item difficulty.",
    layout: "article",
    keyPoints: [
      "Speed tests use easy items under tight time limits.",
      "Power tests use hard items with generous or no time limits.",
      "Most reasoning tests mix both, with time limits as a practical boundary.",
      "Time pressure can add anxiety that affects some test-takers more than others.",
    ],
    sections: [
      {
        heading: "Speed tests and power tests",
        paragraphs: [
          "In a pure speed test, items are simple enough that almost anyone could answer them correctly given time. Scores mainly reflect how many items a person completes. Processing-speed subtests in clinical batteries work this way.",
          "In a pure power test, there is enough time for nearly everyone to attempt every item, and items vary widely in difficulty. Scores mainly reflect the hardest problems a person can solve.",
        ],
      },
      {
        heading: "Why most tests use some time limit",
        paragraphs: [
          "Few reasoning tests are purely one or the other. Time limits keep administration practical and consistent, and they ensure that everyone in the norm group and every later test-taker work under the same conditions. A test normed with a time limit must be taken with that same limit for the comparison to be meaningful.",
        ],
      },
      {
        heading: "How time pressure affects scores",
        paragraphs: [
          "Adding a time limit introduces speed into what is measured. For most people this has a modest effect, but some test-takers are affected more than others.",
        ],
        bullets: [
          "Careful, accurate people may run out of time before reaching items they could solve.",
          "Test anxiety can increase under visible time pressure.",
          "Unfamiliar devices or interfaces may slow responses.",
          "Some disabilities warrant extended time in professional assessments.",
        ],
      },
      {
        heading: "Approaching a timed test",
        paragraphs: [
          "Read the instructions fully before starting, use any practice items, and avoid spending too long on a single difficult item. Taking the test when you are rested and free from interruptions helps your score reflect your reasoning rather than the conditions. Remember that missing some hard items is normal on well-designed tests.",
        ],
      },
      {
        heading: "What untimed formats offer",
        paragraphs: [
          "Untimed or generously timed formats reduce the influence of speed and can give a clearer view of the most difficult problems a person can solve. They may be preferred when the goal is to measure reasoning depth rather than efficiency, or when time pressure would disadvantage certain test-takers.",
          "The trade-off is practical. Untimed sessions take longer and vary more between people, and fatigue can become a factor. Test developers therefore choose a time limit carefully, often setting it so that most people in the norm group can attempt most items. Whatever the format, comparisons are only meaningful when everyone follows the same rules.",
        ],
      },
    ],
    faqs: [
      { q: "Should I guess if time is running out?", a: "It depends on the scoring rules. If wrong answers are not penalised, an educated guess usually costs nothing." },
      { q: "Does a time limit make a test less fair?", a: "Not necessarily, but it can disadvantage some people. Professional assessments may offer accommodations where appropriate." },
      { q: "How should I pace a timed online test?", a: "Move on from items that stall you and return if time allows, keeping an eye on the timer." },
      { q: "Does working faster always raise my score?", a: "Not necessarily. Rushing can increase careless errors. The best approach is a steady pace that leaves time to check rules carefully without lingering too long on any one item." },
    ],
    related: ["/learn/online-vs-proctored-testing", "/learn/percentile-vs-percentage-correct", "/how-it-works"],
    cta: "learn",
    sourceNote: "educational",
  },
  {
    slug: "iq-score-ranges-and-labels",
    title: "IQ Score Ranges and Classification Labels",
    metaTitle: "IQ Score Ranges and Descriptive Labels, Explained",
    metaDescription:
      "A careful guide to common IQ score ranges, the descriptive labels test publishers use, why labels differ between tests, and why they should be used with care.",
    eyebrow: "Statistics",
    intro:
      "Test publishers often attach descriptive labels to ranges of IQ scores. These labels can help communicate results, but they vary between tests and should never be treated as fixed categories describing a person.",
    layout: "article",
    keyPoints: [
      "Labels describe score ranges, not people.",
      "Different tests use different labels and boundaries.",
      "Ranges are usually based on standard deviations from 100.",
      "Scores near a boundary should be read with their confidence interval.",
    ],
    sections: [
      {
        heading: "How ranges are usually built",
        paragraphs: [
          "Because IQ scores are scaled to a mean of 100 and SD of 15, most descriptive ranges are anchored to standard deviation points. The middle band around the average is wide because most people fall there.",
        ],
        bullets: [
          "Roughly 90–109: often described as average.",
          "Roughly 110–119: often described as high average.",
          "Roughly 120–129: often described as superior or high.",
          "130 and above: often described as very superior or very high.",
          "Roughly 80–89: often described as low average.",
          "Roughly 70–79: often described as borderline or very low.",
        ],
      },
      {
        heading: "Labels vary between tests",
        paragraphs: [
          "The exact boundaries and wording differ between publishers and editions. Some modern manuals have replaced older terms with more neutral descriptions, such as 'extremely high' and 'extremely low', partly because earlier labels carried stigma. Historical terms used in the early twentieth century are now considered offensive and are no longer used in professional practice.",
          "When you see a label, check which test and which system it comes from rather than assuming a universal definition.",
        ],
      },
      {
        heading: "Labels are not diagnoses",
        paragraphs: [
          "Clinical conditions involving intellectual functioning are diagnosed by qualified professionals using multiple sources of information, including adaptive functioning in daily life and developmental history. A score from any single test, and certainly from an online test, cannot establish a diagnosis.",
          "Similarly, a high score range does not by itself define giftedness, which in educational settings is usually assessed through broader criteria.",
        ],
      },
      {
        heading: "Using labels responsibly",
        paragraphs: [
          "Every score carries measurement error, so a result of 119 and one of 121 may fall into different labelled ranges while being statistically indistinguishable. It is more informative to look at the percentile and confidence interval than to focus on a single word. Labels are a shorthand for communication, not a description of a person's potential or worth.",
        ],
      },
      {
        heading: "How many people fall in each range",
        paragraphs: [
          "Because the ranges are anchored to the normal curve, you can estimate the share of the population in each one. Roughly half of people score in the 90–109 band. About 16% score at 115 or above, and about 2% score at 130 or higher. The mirror-image proportions apply below the mean: about 16% score at 85 or below and about 2% at 70 or below.",
          "These proportions come from the definition of the scale, not from any particular study. Actual proportions in a specific group, such as a school or a workplace, can differ considerably from the population figures.",
        ],
      },
    ],
    faqs: [
      { q: "Why do different tests use different labels?", a: "Publishers choose their own terminology and boundaries, and labels have changed over time to be more neutral." },
      { q: "Can a label diagnose a condition?", a: "No. Diagnoses require qualified professionals and multiple sources of information." },
      { q: "What should I focus on instead of the label?", a: "The percentile and confidence interval give a more precise and less loaded description of a result." },
    ],
    related: ["/learn/standard-error-of-measurement", "/learn/percentiles-explained", "/learn/normal-distribution", "/sample-report"],
    cta: "learn",
    sourceNote: "educational",
  },
  {
    slug: "online-vs-proctored-testing",
    title: "Online vs Proctored Intelligence Testing",
    metaTitle: "Online vs Proctored IQ Tests: Key Differences",
    metaDescription:
      "Compare unsupervised online reasoning tests with professionally administered, proctored assessments, including their strengths, limits and appropriate uses.",
    eyebrow: "Measurement",
    intro:
      "Intelligence-style tests are now available both online and through supervised, professional administration. Each format has a place, and understanding the differences helps you choose the right one for your purpose.",
    layout: "article",
    keyPoints: [
      "Proctored tests control conditions and verify identity.",
      "Clinical assessments are given by qualified professionals.",
      "Online tests offer convenience and accessibility.",
      "An online test does not replace a professional assessment.",
    ],
    sections: [
      {
        heading: "What proctoring means",
        paragraphs: [
          "A proctored test is supervised. In a clinical or educational setting, a trained examiner administers the test in person, follows standardized instructions, observes behaviour and scores responses according to the manual. Some remote assessments use live or recorded supervision online. Supervision helps ensure that conditions match those of the norm group and that the person tested is the person who receives the score.",
        ],
      },
      {
        heading: "Strengths of professional assessment",
        paragraphs: [
          "Individually administered batteries are typically longer, sample many abilities and are normed on large representative samples. The examiner can notice fatigue, misunderstanding or anxiety and take them into account. Results are integrated with history, observation and other information. This level of assessment is appropriate when results will inform clinical, educational or other significant decisions.",
        ],
      },
      {
        heading: "Strengths and limits of online tests",
        paragraphs: [
          "Online tests are convenient, often inexpensive and available at any time. They can provide an interesting snapshot of reasoning skills and a structured way to reflect on strengths. Well-designed online tests use standardized instructions, consistent timing and carefully calibrated items.",
          "However, conditions vary: distractions, device differences, internet interruptions and outside help cannot be fully controlled. Norm groups may consist of the test's own users rather than a representative population sample.",
        ],
        bullets: [
          "Good for: personal curiosity, practice and self-reflection.",
          "Use with care for: comparing yourself with others, given norm differences.",
          "Not appropriate for: diagnosis or high-stakes decisions on their own.",
        ],
      },
      {
        heading: "Getting the most from an online test",
        paragraphs: [
          "Choose a quiet time, use a reliable device and connection, follow the instructions closely and work independently. Read the provider's explanation of how scores are calculated and what the norms are based on. If you need an assessment for clinical, legal or educational purposes, consult a licensed psychologist.",
        ],
      },
      {
        heading: "Comparing the two at a glance",
        paragraphs: [
          "The differences come down to control, breadth and purpose. Proctored assessments trade convenience for standardization and professional interpretation, while online tests trade some control for accessibility and speed.",
          "Neither format is simply better. The right choice depends on why you want a result and what you plan to do with it. For curiosity and self-reflection, a carefully built online test can be a reasonable choice. For any decision with real consequences, a professional assessment is the appropriate route.",
        ],
        bullets: [
          "Administration: examiner-led versus self-administered.",
          "Environment: controlled room versus your own setting.",
          "Breadth: many subtests versus a focused set of tasks.",
          "Interpretation: professional integration versus an automated report.",
        ],
      },
    ],
    faqs: [
      { q: "Can an online test replace a psychologist's assessment?", a: "No. Online tests are useful for curiosity and self-reflection, but professional assessment is needed for clinical or high-stakes purposes." },
      { q: "How can I make an online result more meaningful?", a: "Take it in a quiet place, on a reliable device, without help, and read how the provider builds its norms." },
      { q: "What does proctoring add?", a: "Supervision helps confirm identity, standardize conditions and catch problems such as misunderstanding or fatigue." },
    ],
    related: ["/learn/timed-vs-untimed-tests", "/learn/norming-and-norm-groups", "/how-it-works", "/for-individuals"],
    cta: "learn",
    sourceNote: "educational",
  },
];
