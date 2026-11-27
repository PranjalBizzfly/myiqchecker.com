import type { ContentPage, ContentSection } from "../types";

const base = {
  layout: "article" as const,
  sourceNote: "educational",
  cta: "learn" as const,
  eyebrow: "Learn",
};

const basePages: ContentPage[] = [
  {
    ...base,
    slug: "general-intelligence-g-factor",
    title: "General Intelligence and the g Factor",
    metaTitle: "The g Factor: Spearman's General Intelligence Explained",
    metaDescription:
      "Learn what the g factor is, how Charles Spearman discovered it through test correlations, and what general intelligence can and cannot tell you about a person.",
    intro:
      "In the early twentieth century, Charles Spearman noticed that people who did well on one kind of mental test tended to do well on others. He proposed a single underlying factor to explain this pattern and called it g, for general intelligence.",
    keyPoints: [
      "g is a statistical summary of the positive correlations among mental tests.",
      "It was proposed by Charles Spearman in 1904.",
      "g explains shared variance, not everything a person can do.",
      "Most modern theories keep g at the top of a hierarchy of abilities.",
    ],
    sections: [
      {
        heading: "Where the idea came from",
        paragraphs: [
          "Spearman studied school children's results on tasks as different as vocabulary, arithmetic and pitch discrimination. He found that the scores were all positively correlated: a child above average on one task was, on balance, more likely to be above average on the others. Psychologists now call this pattern the positive manifold.",
          "To explain it, Spearman developed an early form of factor analysis. He argued that each test score reflects two things: a general factor shared by all tests, and a specific factor unique to that test. The general factor became known as g.",
        ],
      },
      {
        heading: "What g is, and what it is not",
        paragraphs: [
          "It helps to remember that g is a statistical construct. It describes what different tests have in common; it is not a physical object you can point to in the brain. Researchers continue to debate what biological and psychological processes give rise to it, with proposals including processing speed, working memory capacity and the efficiency of neural networks.",
          "Tests that demand reasoning with new information, such as matrix puzzles or complex analogies, tend to reflect g strongly. Simple tasks, such as reaction to a single light, reflect it only weakly. This is why full-scale IQ scores are built from several varied subtests rather than a single task.",
        ],
      },
      {
        heading: "Criticisms and refinements",
        paragraphs: [
          "Not everyone accepted a single general factor. Louis Thurstone argued for several primary mental abilities, such as verbal comprehension and spatial visualisation. Later work showed that his primary abilities were themselves correlated, which pointed back to a general factor above them.",
          "Today most researchers use hierarchical models. These place g at the top, broad abilities in the middle and narrow skills at the bottom. This compromise recognises both the common thread across tests and the real differences between abilities.",
        ],
        bullets: [
          "Spearman: one general factor plus specific factors.",
          "Thurstone: several primary abilities.",
          "Hierarchical models: both, arranged in levels.",
        ],
      },
      {
        heading: "Why it matters for understanding scores",
        paragraphs: [
          "When you see a composite IQ, you are looking at something close to an estimate of g. That is useful as a broad summary, but it hides the shape of a person's profile. Two people with the same composite can have very different strengths across verbal, numerical, spatial and memory tasks.",
          "Reading the composite alongside the sub-skill breakdown gives a fuller picture. And neither replaces the many qualities that tests do not measure, such as motivation, creativity, social skill and knowledge built over years of experience.",
        ],
      },
    ],
    related: ["/learn/cattell-horn-carroll-theory", "/learn/fluid-vs-crystallized-intelligence", "/science"],
  },
  {
    ...base,
    slug: "cattell-horn-carroll-theory",
    title: "The Cattell-Horn-Carroll (CHC) Theory of Intelligence",
    metaTitle: "Cattell-Horn-Carroll Theory: A Layered Model of Ability",
    metaDescription:
      "An accessible guide to the Cattell-Horn-Carroll model, which arranges human cognitive abilities into narrow, broad and general levels used by many modern tests.",
    intro:
      "The Cattell-Horn-Carroll theory, usually shortened to CHC, is one of the most widely used frameworks for describing human cognitive abilities. It combines decades of research into a single layered map.",
    keyPoints: [
      "CHC merges the Cattell-Horn fluid and crystallized model with John Carroll's three-stratum survey.",
      "It has three levels: narrow abilities, broad abilities and general ability.",
      "Many contemporary professional tests are designed with CHC in mind.",
      "The model is a working framework that continues to be revised.",
    ],
    sections: [
      {
        heading: "Two traditions meet",
        paragraphs: [
          "Raymond Cattell proposed that intelligence has two major parts: fluid intelligence, the ability to reason with new problems, and crystallized intelligence, the knowledge and skills built through learning. His student John Horn extended this work and identified several further broad abilities.",
          "Separately, John Carroll reanalysed a very large body of existing test data and published his three-stratum theory in 1993. Because the Cattell-Horn and Carroll models described broadly similar structures, researchers combined them into what is now called CHC theory.",
        ],
      },
      {
        heading: "The three strata",
        paragraphs: [
          "At the bottom are narrow abilities, very specific skills such as spelling, mental arithmetic or recognising rotated shapes. In the middle are broad abilities that group related narrow skills. At the top, in Carroll's version, sits general ability, similar to Spearman's g.",
          "Commonly listed broad abilities include the following, although names and exact lists have changed as the model has been revised.",
        ],
        bullets: [
          "Fluid reasoning (Gf)",
          "Comprehension-knowledge (Gc)",
          "Visual-spatial processing (Gv)",
          "Short-term or working memory (Gsm/Gwm)",
          "Long-term storage and retrieval (Glr)",
          "Processing speed (Gs)",
          "Auditory processing (Ga) and quantitative knowledge (Gq)",
        ],
      },
      {
        heading: "How CHC shapes testing",
        paragraphs: [
          "Test developers use CHC as a checklist. If a battery aims to describe someone's cognitive profile, it should sample several broad abilities rather than relying on a single type of puzzle. Psychologists also use the model to interpret patterns in results and to compare findings across different tests.",
          "Shorter tests cannot cover every broad ability. They typically focus on a handful of areas, such as reasoning, verbal, numerical and memory tasks, and combine them into a composite. It is worth knowing which abilities a given test samples before reading too much into its results.",
        ],
      },
      {
        heading: "Limits of the model",
        paragraphs: [
          "CHC is descriptive: it organises abilities based on how test scores cluster. It does not by itself explain why those clusters exist or how they develop. Researchers still debate how many broad abilities there are and whether g should sit at the top.",
          "Even so, it offers a useful common vocabulary. When you see terms like fluid reasoning or processing speed, CHC is often the framework in the background.",
        ],
      },
    ],
    related: ["/learn/general-intelligence-g-factor", "/learn/fluid-vs-crystallized-intelligence", "/science"],
  },
  {
    ...base,
    slug: "fluid-vs-crystallized-intelligence",
    title: "Fluid vs Crystallized Intelligence",
    metaTitle: "Fluid vs Crystallized Intelligence: Key Differences",
    metaDescription:
      "Understand the difference between fluid reasoning and crystallized knowledge, how each tends to change with age, and how tests try to measure them separately.",
    intro:
      "Raymond Cattell divided intelligence into two broad parts. Fluid intelligence is reasoning with new problems; crystallized intelligence is the knowledge and skill you have accumulated. Both matter, and they behave differently across life.",
    keyPoints: [
      "Fluid intelligence: solving unfamiliar problems without relying on prior knowledge.",
      "Crystallized intelligence: vocabulary, facts and learned procedures.",
      "The two are correlated but distinct.",
      "They tend to follow different paths across adulthood.",
    ],
    sections: [
      {
        heading: "Fluid intelligence",
        paragraphs: [
          "Fluid intelligence is the ability to spot patterns, form rules and reason through situations you have not met before. Classic measures include matrix puzzles, series completion and abstract analogies, which are designed to reduce the advantage of specific schooling.",
          "Fluid reasoning is closely linked with working memory, the capacity to hold and manipulate information for a short time. Problems that require keeping several rules in mind at once lean heavily on both.",
        ],
      },
      {
        heading: "Crystallized intelligence",
        paragraphs: [
          "Crystallized intelligence is the store of knowledge and skills you build through education, reading, work and culture. Vocabulary tests, general information questions and familiar arithmetic procedures are typical measures.",
          "Because it depends on exposure, crystallized intelligence is more tied to a person's language, schooling and environment. That makes it valuable as a measure of acquired knowledge, but it also means comparisons across very different backgrounds require care.",
        ],
      },
      {
        heading: "How they change across life",
        paragraphs: [
          "Cross-sectional and longitudinal research generally finds that fluid abilities peak in early adulthood and decline gradually over later decades, while crystallized abilities often stay stable or keep growing well into later life. Individuals vary widely around these average trends.",
          "This pattern helps explain why experienced professionals can outperform younger colleagues on tasks that rely on knowledge and judgment, even if younger people solve novel puzzles faster.",
        ],
      },
      {
        heading: "Why the distinction is useful",
        paragraphs: [
          "Knowing which type of ability a task draws on helps you interpret results. A lower score on unfamiliar puzzles alongside strong vocabulary tells a different story from the reverse. Neither pattern is better; they simply describe different strengths.",
          "It also helps with learning. Fluid reasoning helps you pick up new material, and what you learn then becomes crystallized knowledge that supports future reasoning. The two work together rather than in competition.",
        ],
      },
    ],
    related: ["/learn/cattell-horn-carroll-theory", "/learn/iq-and-age", "/learn/iq-vs-knowledge-and-education"],
  },
  {
    ...base,
    slug: "gardner-multiple-intelligences",
    title: "Gardner's Multiple Intelligences and Its Critiques",
    metaTitle: "Multiple Intelligences: Gardner's Theory and Its Critics",
    metaDescription:
      "Explore Howard Gardner's theory of multiple intelligences, why it became popular in education, and why many researchers question it as a scientific model.",
    intro:
      "In 1983 Howard Gardner proposed that people have several relatively independent intelligences rather than one general ability. The idea was enormously popular with teachers and the public, and it remains debated among researchers.",
    keyPoints: [
      "Gardner originally listed seven intelligences and later added an eighth.",
      "The theory widened discussion of talent beyond academic tests.",
      "Critics note limited empirical support for independent intelligences.",
      "Learning-styles teaching is often linked to it, though Gardner distinguishes the two.",
    ],
    sections: [
      {
        heading: "The proposed intelligences",
        paragraphs: [
          "In Frames of Mind, Gardner described intelligences drawn from evidence such as brain injury cases, prodigies, and evolutionary plausibility. His list has become well known.",
        ],
        bullets: [
          "Linguistic",
          "Logical-mathematical",
          "Spatial",
          "Musical",
          "Bodily-kinaesthetic",
          "Interpersonal",
          "Intrapersonal",
          "Naturalistic (added later)",
        ],
      },
      {
        heading: "Why it resonated",
        paragraphs: [
          "Many people recognise talent that academic tests do not capture, such as a gifted musician, athlete or mediator. Gardner's framework gave a vocabulary for valuing these strengths, and educators used it to design varied lessons and to encourage students who did not shine in traditional subjects.",
          "That broader view of human ability is a lasting contribution, whatever one concludes about the theory's scientific status.",
        ],
      },
      {
        heading: "The main criticisms",
        paragraphs: [
          "Researchers have raised several concerns. Gardner did not develop standard tests for each intelligence, which makes the theory hard to check. When measures of several of the intelligences are given, scores often correlate with each other and with general ability, which is not what fully independent intelligences would predict.",
          "Others argue that some of the listed intelligences are better described as talents or skills, and that calling them intelligences changes the meaning of the word rather than adding new knowledge. Gardner has responded to these points, and the debate continues.",
        ],
      },
      {
        heading: "Multiple intelligences and learning styles",
        paragraphs: [
          "The theory is often confused with the idea that students learn best when teaching matches a preferred style, such as visual or auditory. Reviews of research have generally not supported that matching idea, and Gardner himself has said multiple intelligences and learning styles are different concepts.",
          "A balanced takeaway: people have varied strengths worth recognising, and IQ tests capture only part of them. At the same time, the evidence for a general factor across mental tests remains strong.",
        ],
      },
    ],
    related: ["/learn/sternberg-triarchic-theory", "/learn/emotional-intelligence-vs-iq", "/learn/general-intelligence-g-factor"],
  },
  {
    ...base,
    slug: "sternberg-triarchic-theory",
    title: "Sternberg's Triarchic Theory of Intelligence",
    metaTitle: "Sternberg's Triarchic Theory of Intelligence Explained",
    metaDescription:
      "Robert Sternberg's triarchic theory describes analytical, creative and practical intelligence. Learn what each means and how the model is viewed today.",
    intro:
      "Robert Sternberg argued in the 1980s that traditional tests capture only part of intelligence. His triarchic theory describes three linked aspects: analytical, creative and practical ability.",
    keyPoints: [
      "Analytical intelligence: evaluating, comparing and solving well-defined problems.",
      "Creative intelligence: dealing with novelty and generating ideas.",
      "Practical intelligence: adapting to everyday environments.",
      "Sternberg later framed this within a theory of successful intelligence.",
    ],
    sections: [
      {
        heading: "Three aspects of intelligence",
        paragraphs: [
          "Analytical intelligence is closest to what conventional IQ tests measure. It involves breaking problems into parts, judging the quality of ideas and reasoning step by step.",
          "Creative intelligence concerns how people handle new situations and produce original solutions. Practical intelligence is about applying knowledge in real settings, including understanding unwritten rules at work, which Sternberg called tacit knowledge.",
        ],
      },
      {
        heading: "Successful intelligence",
        paragraphs: [
          "Sternberg later described intelligence as the ability to achieve one's goals within one's sociocultural context, by building on strengths and compensating for weaknesses. On this view, someone succeeds not by excelling at everything but by finding a fit between their abilities and their environment.",
          "This framing moves attention from a single score towards how people use their abilities over time.",
        ],
      },
      {
        heading: "How the theory has been received",
        paragraphs: [
          "The theory is influential in education and in discussions about admissions and assessment. It encourages teaching that asks students to analyse, create and apply, not just recall.",
          "Critics have questioned whether practical and creative intelligence are really separate from general ability, pointing to correlations between Sternberg's measures and conventional tests. Others note that measuring practical and creative abilities reliably is difficult. As with Gardner's theory, the debate concerns how far intelligence should be defined beyond what standard tests capture.",
        ],
      },
      {
        heading: "What it means for you",
        paragraphs: [
          "A practical lesson from Sternberg's work is that an IQ score mostly reflects analytical reasoning. It says little about how you generate ideas or handle real-world situations, both of which matter in daily life.",
          "If you take a reasoning test, it makes sense to treat the result as one view of your analytical strengths rather than a complete description of your abilities.",
        ],
      },
    ],
    related: ["/learn/gardner-multiple-intelligences", "/learn/iq-and-creativity", "/learn/iq-and-success"],
  },
  {
    ...base,
    slug: "emotional-intelligence-vs-iq",
    title: "Emotional Intelligence vs IQ",
    metaTitle: "Emotional Intelligence vs IQ: How They Differ",
    metaDescription:
      "What is emotional intelligence, how does it differ from IQ, and what does research say about measuring it? A balanced look at two different ideas.",
    intro:
      "Emotional intelligence, often called EI or EQ, refers to abilities involving emotions: noticing them, understanding them and managing them. It became popular in the 1990s, partly as a counterweight to an exclusive focus on IQ.",
    keyPoints: [
      "EI was introduced academically by Peter Salovey and John Mayer in 1990.",
      "Daniel Goleman's 1995 book brought it to a wide audience.",
      "Ability-based EI and trait-based EI are measured very differently.",
      "IQ and EI are related only modestly and describe different things.",
    ],
    sections: [
      {
        heading: "Defining emotional intelligence",
        paragraphs: [
          "Salovey and Mayer described EI as the ability to perceive emotions, use them to support thinking, understand emotional meanings and manage emotions in oneself and others. Goleman's popular account widened the idea to include traits like self-motivation and social skill.",
          "These different definitions matter, because they lead to different ways of measuring EI and different conclusions about what it predicts.",
        ],
      },
      {
        heading: "Ability EI vs trait EI",
        paragraphs: [
          "Ability models test EI with problems that have better and worse answers, such as identifying the emotion in a face or choosing an effective response to a situation. Trait models use self-report questionnaires about how people see their own emotional tendencies.",
          "Trait EI questionnaires tend to overlap with established personality traits, such as emotional stability and extraversion. Ability EI measures tend to correlate modestly with general cognitive ability. Neither is the same as IQ.",
        ],
      },
      {
        heading: "Common claims to treat carefully",
        paragraphs: [
          "Popular articles sometimes say EI matters more than IQ for success. Such sweeping claims go beyond the evidence. Research suggests both cognitive ability and emotional and social skills can contribute to outcomes, and the contribution of each depends on the setting and how it is measured.",
          "It is more accurate to see them as complementary. Reasoning ability helps solve problems; emotional skills help work with people and cope with pressure.",
        ],
      },
      {
        heading: "What IQ tests leave out",
        paragraphs: [
          "IQ tests are built to measure reasoning, knowledge, memory and similar abilities. They do not attempt to measure empathy, self-awareness or social judgment. A high or low IQ score therefore says little about someone's emotional strengths.",
          "If you are curious about your emotional and social skills, feedback from people who know you, reflection and well-validated instruments used by qualified professionals are better guides than any reasoning test.",
        ],
      },
    ],
    related: ["/learn/gardner-multiple-intelligences", "/learn/iq-and-success", "/learn/common-iq-myths"],
  },
  {
    ...base,
    slug: "iq-vs-knowledge-and-education",
    title: "IQ vs Knowledge and Education",
    metaTitle: "IQ, Knowledge and Education: How They Relate",
    metaDescription:
      "IQ, knowledge and education are linked but not the same. Learn how schooling relates to test scores and why reasoning ability differs from what you know.",
    intro:
      "People often treat intelligence, knowledge and education as the same thing. They are related, but they are not interchangeable, and confusing them leads to misreading test results.",
    keyPoints: [
      "Knowledge is what you have learned; reasoning is how you work with information.",
      "Education and measured IQ influence each other.",
      "Research suggests schooling can raise test performance.",
      "Degrees and scores each capture only part of a person.",
    ],
    sections: [
      {
        heading: "Knowing vs reasoning",
        paragraphs: [
          "Knowledge includes facts, vocabulary and procedures. Reasoning is the ability to work out relationships, solve problems and draw conclusions. A person can know a great deal about a subject yet find abstract puzzles hard, and vice versa.",
          "Many IQ tests include both kinds of items. Vocabulary and general information tasks lean on knowledge, while matrix and pattern tasks are designed to rely less on it.",
        ],
      },
      {
        heading: "A two-way relationship",
        paragraphs: [
          "Higher reasoning ability can make learning easier, which can lead to more years in school. At the same time, schooling teaches skills and ways of thinking that tests reward, such as working with abstract categories and focusing on timed tasks.",
          "Researchers have used natural experiments, such as changes in compulsory schooling laws, to study this question. Their findings generally suggest that additional schooling is associated with higher test scores, though the size and durability of the effect are still discussed.",
        ],
      },
      {
        heading: "What this means for interpreting scores",
        paragraphs: [
          "Because tests draw partly on learned skills, scores are influenced by educational opportunity. Someone with limited schooling may score lower than their underlying potential, especially on verbal and numerical sections.",
          "This is one reason professional assessments consider a person's background, and why scores should not be used to judge someone's worth or potential in isolation.",
        ],
      },
      {
        heading: "Degrees are not IQ, and IQ is not a degree",
        paragraphs: [
          "Educational attainment reflects many factors besides reasoning ability, including opportunity, finances, motivation, health and family circumstances. Equally, a reasoning score cannot tell you what someone has studied or mastered.",
          "The healthiest view treats education, knowledge and reasoning as separate threads that support one another. Lifelong learning builds knowledge at any age, whatever a test says.",
        ],
      },
    ],
    related: ["/learn/fluid-vs-crystallized-intelligence", "/learn/curiosity-and-lifelong-learning", "/learn/can-you-raise-your-iq"],
  },
  {
    ...base,
    slug: "iq-and-age",
    title: "IQ and Age: Stability and Change Across Life",
    metaTitle: "How IQ Changes With Age: Stability Across the Lifespan",
    metaDescription:
      "Does IQ change as you get older? Learn how scores are age-normed, how stable they tend to be, and how different abilities follow different paths over time.",
    intro:
      "IQ scores are compared with people of the same age, so a stable score does not mean abilities stay frozen. Some abilities grow, others slow, and individuals differ a great deal.",
    keyPoints: [
      "Most IQ scores are age-normed: you are compared with your own age group.",
      "Rank order tends to be fairly stable in adulthood, less so in early childhood.",
      "Knowledge often grows with age; processing speed tends to slow.",
      "Health, activity and learning all play a part.",
    ],
    sections: [
      {
        heading: "What age-norming means",
        paragraphs: [
          "On many professional tests, raw performance is converted into a score by comparing it with others of similar age. A ten-year-old and a forty-year-old with the same IQ score have performed similarly relative to their peers, not identically in absolute terms.",
          "This means a person's raw abilities can change across life even if their standardised score stays similar.",
        ],
      },
      {
        heading: "Childhood and adolescence",
        paragraphs: [
          "Scores from very young children are less predictive of later scores than those from older children and adults. Development is rapid and uneven, and testing young children is difficult. That is one reason professionals are cautious about labelling young children on the basis of a single assessment.",
          "Through later childhood and adolescence, scores become more stable, though meaningful individual changes still occur.",
        ],
      },
      {
        heading: "Adulthood and later life",
        paragraphs: [
          "Research generally finds that abilities like processing speed and fluid reasoning reach their peak in early adulthood and decline gradually, while vocabulary and general knowledge remain stable or grow into later life. Average trends hide large individual differences.",
          "Factors associated with better cognitive ageing in research include physical activity, education, social engagement and managing cardiovascular health, although cause and effect are hard to separate.",
        ],
      },
      {
        heading: "When change deserves attention",
        paragraphs: [
          "Ordinary variation from one test to another is expected. A single lower result after a bad night's sleep is not cause for concern. However, noticeable and persistent changes in memory or thinking that affect daily life are worth discussing with a doctor, who can consider many possible causes.",
          "An online reasoning test is not a tool for detecting cognitive decline and should never be used that way.",
        ],
      },
    ],
    related: ["/learn/fluid-vs-crystallized-intelligence", "/learn/when-to-see-a-psychologist", "/learn/interpreting-a-single-iq-score"],
  },
  {
    ...base,
    slug: "heritability-and-environment",
    title: "Heritability, Environment and Intelligence",
    metaTitle: "Is Intelligence Genetic? Heritability and Environment",
    metaDescription:
      "A careful explanation of what heritability means for intelligence, why it is often misunderstood, and how genes and environment work together over a lifetime.",
    intro:
      "Few topics in psychology are as misunderstood as the heritability of intelligence. The mainstream picture is that both genes and environment matter, and that heritability is a population statistic, not a statement about individuals.",
    keyPoints: [
      "Twin and adoption studies indicate genetic differences contribute to differences in IQ.",
      "Heritability describes a population in a given environment, not a person.",
      "High heritability does not mean a trait is fixed or unchangeable.",
      "Environment, including education and health, also matters substantially.",
    ],
    sections: [
      {
        heading: "What heritability means",
        paragraphs: [
          "Heritability is the proportion of variation in a trait within a particular population that is associated with genetic differences. It does not tell you what share of one person's intelligence comes from their genes; that question does not have a meaningful answer.",
          "Because heritability depends on the population and its environments, it can differ between groups, countries and eras. When environments become more equal, heritability estimates can rise, simply because less of the remaining variation is environmental.",
        ],
      },
      {
        heading: "What research suggests",
        paragraphs: [
          "Studies of twins and adopted children consistently indicate that genetic differences contribute to differences in measured intelligence. Many researchers also report that heritability estimates tend to increase from childhood into adulthood.",
          "Modern genetic research shows that intelligence is influenced by a very large number of genetic variants, each with a tiny effect. There is no single gene for intelligence.",
        ],
      },
      {
        heading: "Why environment still matters",
        paragraphs: [
          "Heritable does not mean fixed. Height is highly heritable, yet average heights rose markedly as nutrition improved. Similarly, schooling, nutrition, health care and stimulating surroundings are associated with cognitive development.",
          "Genes and environments also interact. Children may seek out experiences that suit their abilities, and families pass on both genes and surroundings, which makes the two hard to separate.",
        ],
      },
      {
        heading: "Common misreadings to avoid",
        paragraphs: [
          "Heritability within groups does not explain average differences between groups, a point widely emphasised by researchers. Nor does it justify fatalism about any individual, whose development depends on countless circumstances.",
          "A responsible conclusion is modest: both biology and experience shape how abilities develop, and good environments are worth investing in for everyone.",
        ],
      },
    ],
    related: ["/learn/intelligence-across-cultures", "/learn/common-iq-myths", "/learn/misuse-of-iq-in-history"],
  },
  {
    ...base,
    slug: "can-you-raise-your-iq",
    title: "Can You Raise Your IQ?",
    metaTitle: "Can You Raise Your IQ? Practice Effects vs Real Ability",
    metaDescription:
      "Can IQ be increased? Learn the difference between practice effects and real ability change, and which habits genuinely support thinking and learning.",
    intro:
      "Many people want to know whether they can raise their IQ. The honest answer has two parts: scores can rise with familiarity, and broader abilities can be supported over time, but quick fixes are not supported by evidence.",
    keyPoints: [
      "Retaking similar tests often raises scores through practice effects.",
      "Practice gains do not necessarily reflect a change in underlying ability.",
      "Education is associated with higher measured scores.",
      "Sleep, health and learning support everyday thinking.",
    ],
    sections: [
      {
        heading: "Practice effects",
        paragraphs: [
          "When people take the same or a similar test again, their scores often improve. They are more familiar with the item types, less anxious and better at pacing. Psychologists call this a practice effect, and professional testers take it into account when retesting.",
          "Practice gains mainly reflect test familiarity. A higher score after studying puzzle types is not the same as a broad improvement in reasoning across unfamiliar situations.",
        ],
      },
      {
        heading: "What has more lasting support",
        paragraphs: [
          "Research on schooling suggests that education is associated with higher measured intelligence. Reading widely, learning new subjects and building skills also expand crystallized knowledge, which contributes to many test scores and to everyday competence.",
          "Childhood environments matter too. Good nutrition, health care and rich learning opportunities are associated with healthy cognitive development.",
        ],
      },
      {
        heading: "Supporting your thinking day to day",
        paragraphs: [
          "Even if your underlying ability changes slowly, your performance on a given day can vary a lot. These habits support clear thinking.",
        ],
        bullets: [
          "Regular, sufficient sleep",
          "Physical activity",
          "Managing stress",
          "Taking breaks during demanding mental work",
          "Learning things that genuinely interest you",
        ],
      },
      {
        heading: "Setting realistic expectations",
        paragraphs: [
          "Be cautious about products promising large IQ gains in weeks. Claims like these are generally not supported by independent research. A more useful goal is to keep learning, stay healthy and develop skills that matter to you.",
          "If you retake a test, compare results with care and remember that some improvement may simply reflect familiarity.",
        ],
      },
    ],
    related: ["/learn/brain-training-claims", "/learn/sleep-stress-and-test-performance", "/learn/curiosity-and-lifelong-learning"],
  },
  {
    ...base,
    slug: "brain-training-claims",
    title: "Brain Training Claims: What the Evidence Says",
    metaTitle: "Does Brain Training Work? A Cautious Look at Evidence",
    metaDescription:
      "Brain training games promise sharper minds. Learn what research suggests about near and far transfer, and how to evaluate bold claims about cognitive training.",
    intro:
      "Brain training apps and games became popular with the promise of a sharper mind. Research suggests people usually get better at the games they practise, but evidence that this spreads to general intelligence is much weaker.",
    keyPoints: [
      "Near transfer: improvement on the trained task or very similar tasks.",
      "Far transfer: improvement on different abilities or real-life functioning.",
      "Evidence for far transfer from commercial games is limited and contested.",
      "Some regulators have challenged exaggerated marketing claims.",
    ],
    sections: [
      {
        heading: "Near and far transfer",
        paragraphs: [
          "Practising a memory game usually makes you better at that game. This is near transfer. The bigger question is whether practice improves other abilities, such as reasoning, school performance or everyday memory. That is far transfer.",
          "Most of the scientific debate about brain training concerns far transfer, because that is what marketing often implies.",
        ],
      },
      {
        heading: "What reviews have found",
        paragraphs: [
          "Over the past two decades, many studies and reviews have examined working-memory training and commercial brain games. Overall, researchers have found reliable gains on trained tasks but limited and inconsistent evidence of gains in general intelligence. Some early positive findings were not consistently replicated.",
          "In 2014, groups of scientists published statements disagreeing about the evidence, illustrating how contested the field has been. Regulators in some countries have also acted against companies for unsupported claims.",
        ],
      },
      {
        heading: "Questions to ask about any claim",
        paragraphs: [
          "When a product promises to boost your brain, a few questions help.",
        ],
        bullets: [
          "Were results tested against an active control group?",
          "Were improvements measured on tasks different from the training?",
          "Have independent researchers replicated the findings?",
          "Are benefits described specifically or in vague terms?",
        ],
      },
      {
        heading: "Better uses of your time",
        paragraphs: [
          "If you enjoy puzzle games, there is nothing wrong with playing them. Just keep expectations realistic. Activities with broader benefits include learning a skill you value, physical exercise, social activity and good sleep.",
          "Practising reasoning puzzles before a test may also raise your score through familiarity, which is worth keeping in mind when interpreting results.",
        ],
      },
    ],
    related: ["/learn/can-you-raise-your-iq", "/learn/common-iq-myths", "/learn/metacognition"],
  },
  {
    ...base,
    slug: "sleep-stress-and-test-performance",
    title: "Sleep, Stress and Test Performance",
    metaTitle: "How Sleep and Stress Affect Your Test Performance",
    metaDescription:
      "Tiredness, stress and distractions can lower performance on any reasoning test. Learn how they affect thinking and how to give yourself fair testing conditions.",
    intro:
      "A test measures what you do on one occasion. Sleep, stress, hunger and distractions can all pull that performance below what you are usually capable of.",
    keyPoints: [
      "Sleep loss is associated with weaker attention and working memory.",
      "Acute stress can disrupt concentration.",
      "A quiet, uninterrupted setting helps.",
      "One off day does not define your ability.",
    ],
    sections: [
      {
        heading: "Why sleep matters",
        paragraphs: [
          "Research consistently links sleep deprivation with poorer attention, slower responses and reduced working memory, all of which matter for timed reasoning tasks. Sleep also supports memory consolidation, helping new learning stick.",
          "Taking a test late at night or after several short nights can lower your score in ways unrelated to your underlying ability.",
        ],
      },
      {
        heading: "Stress and the thinking brain",
        paragraphs: [
          "Moderate arousal can help focus, but high stress tends to narrow attention and make it harder to hold several pieces of information in mind. Worry also consumes mental resources that would otherwise go to the task.",
          "Life events, deadlines or simply feeling rushed before starting can all affect results.",
        ],
      },
      {
        heading: "Setting up fair conditions",
        paragraphs: [
          "You can't control everything, but simple steps help.",
        ],
        bullets: [
          "Choose a time when you are rested and alert.",
          "Eat and drink normally beforehand.",
          "Silence notifications and close other tabs.",
          "Use a stable internet connection for online tests.",
          "Allow enough uninterrupted time to finish.",
        ],
      },
      {
        heading: "Interpreting results with this in mind",
        paragraphs: [
          "If you took a test while tired or stressed, treat the result as a lower-bound snapshot rather than a definitive measure. Reports that describe results as informational, not clinical, reflect this reality.",
          "And if sleep problems or stress are affecting your daily life, that matters far more than any test score. A doctor or mental health professional can help.",
        ],
      },
    ],
    related: ["/learn/test-anxiety", "/learn/motivation-and-effort-in-testing", "/free-sample-test"],
  },
  {
    ...base,
    slug: "test-anxiety",
    title: "Test Anxiety: What It Is and How to Manage It",
    metaTitle: "Test Anxiety: Causes, Effects and Practical Coping Tips",
    metaDescription:
      "Test anxiety can lower scores and make testing unpleasant. Learn what it is, how it affects thinking, and practical ways to approach a test more calmly.",
    intro:
      "Many people feel nervous before tests. For some, the worry becomes strong enough to interfere with thinking. This is commonly called test anxiety, and it is well studied in educational psychology.",
    keyPoints: [
      "Test anxiety has worry-related and physical components.",
      "Worry can take up working memory needed for the task.",
      "Preparation, familiarity and reframing can help.",
      "Persistent or severe anxiety deserves professional support.",
    ],
    sections: [
      {
        heading: "What test anxiety looks like",
        paragraphs: [
          "Researchers often describe two parts. The cognitive part includes worrying thoughts, such as fearing failure or comparing yourself with others. The physical part includes a racing heart, tension or an upset stomach.",
          "Some nervousness is normal and can even sharpen attention. Test anxiety becomes a problem when it consistently disrupts performance or causes significant distress.",
        ],
      },
      {
        heading: "Why it lowers scores",
        paragraphs: [
          "One influential explanation is that worry competes for working memory, the mental workspace needed for reasoning. When part of that space is occupied by anxious thoughts, less remains for solving problems.",
          "This means an anxious test-taker's score may understate their actual ability.",
        ],
      },
      {
        heading: "Practical strategies",
        paragraphs: [
          "Approaches with research support or broad practical use include the following.",
        ],
        bullets: [
          "Become familiar with the format through a short practice run.",
          "Use slow breathing before you begin.",
          "Remind yourself that the result is information, not a verdict.",
          "Skip and return to items that cause you to freeze.",
          "Write down worries briefly before starting, which some studies suggest can help.",
        ],
      },
      {
        heading: "Keeping it in perspective",
        paragraphs: [
          "An online reasoning test taken for curiosity has no bearing on your worth. If you notice anxiety affecting your result, it is reasonable to retake the test later in calmer conditions, while remembering that practice effects can also lift a second score.",
          "If anxiety affects exams, work or everyday life, a counsellor or psychologist can offer effective support.",
        ],
      },
    ],
    related: ["/learn/sleep-stress-and-test-performance", "/learn/motivation-and-effort-in-testing", "/learn/when-to-see-a-psychologist"],
  },
  {
    ...base,
    slug: "motivation-and-effort-in-testing",
    title: "Motivation and Effort in Cognitive Testing",
    metaTitle: "Motivation and Effort: Why They Change Test Scores",
    metaDescription:
      "Test scores depend partly on how much effort you put in. Learn why motivation matters, how it can skew results, and how to approach a test in a balanced way.",
    intro:
      "Cognitive tests assume that people are trying their best. When effort drops, scores drop too, which means a result reflects both ability and engagement on the day.",
    keyPoints: [
      "Low effort can noticeably reduce scores.",
      "Research suggests incentives can change test performance.",
      "Too much pressure can backfire, just like too little.",
      "Steady, focused effort gives the most informative result.",
    ],
    sections: [
      {
        heading: "Effort is part of every score",
        paragraphs: [
          "A reasoning test can only show what someone does during the test. If they rush, guess or lose interest, the score falls below what they could achieve. Professional assessors watch for signs of low effort for this reason.",
          "Studies have found that offering incentives can raise average scores on cognitive tests, suggesting that motivation explains part of the variation between test-takers. Researchers debate how large these effects are.",
        ],
      },
      {
        heading: "The pressure balance",
        paragraphs: [
          "Motivation helps, but heavy pressure can reduce performance through anxiety. The ideal state is engaged and attentive without feeling that everything rides on the result.",
          "For a test taken out of curiosity, the goal is simply to try properly so the result is informative.",
        ],
      },
      {
        heading: "Signs your effort slipped",
        paragraphs: [
          "Reflect honestly after a test.",
        ],
        bullets: [
          "You finished much faster than the time allowed.",
          "You guessed on many items without reading them fully.",
          "You were multitasking or interrupted.",
          "You lost interest partway through.",
        ],
      },
      {
        heading: "What this means for interpretation",
        paragraphs: [
          "If your effort was uneven, treat the score with caution. It may underestimate your reasoning ability. Conversely, motivation is itself an important quality: the persistence that helps on a test also helps in learning and work.",
          "Remember that IQ results do not measure motivation, which is one of many traits that shape what people achieve.",
        ],
      },
    ],
    related: ["/learn/test-anxiety", "/learn/interpreting-a-single-iq-score", "/how-it-works"],
  },
  {
    ...base,
    slug: "iq-and-creativity",
    title: "IQ and Creativity",
    metaTitle: "IQ and Creativity: Related but Different Abilities",
    metaDescription:
      "Are intelligent people more creative? Learn how researchers measure creativity, how it relates to IQ, and why a test score cannot capture creative potential.",
    intro:
      "Creativity and intelligence are often mentioned together, but they are different. Research suggests they are related, yet a high IQ score does not guarantee creativity and a modest one does not rule it out.",
    keyPoints: [
      "Creativity usually means producing ideas that are both novel and useful.",
      "Divergent thinking tasks are a common research measure.",
      "IQ and creativity measures tend to correlate modestly.",
      "IQ tests are not designed to measure creativity.",
    ],
    sections: [
      {
        heading: "Defining creativity",
        paragraphs: [
          "Psychologists commonly define creativity as producing ideas or work that are original and appropriate to a task. It shows up in art and science, but also in everyday problem-solving, cooking, teaching and conversation.",
          "J. P. Guilford distinguished convergent thinking, which finds the single best answer, from divergent thinking, which generates many possible answers. IQ tests mostly reward convergent thinking.",
        ],
      },
      {
        heading: "How the two are related",
        paragraphs: [
          "Studies generally report modest positive correlations between intelligence and divergent-thinking scores. Reasoning ability and knowledge seem to provide useful raw material for creative work.",
          "Some researchers proposed a threshold idea, suggesting that intelligence matters for creativity up to a point and less beyond it. Evidence for this threshold has been mixed and depends on how creativity is measured.",
        ],
      },
      {
        heading: "What else drives creativity",
        paragraphs: [
          "Creative achievement depends on many factors beyond reasoning ability.",
        ],
        bullets: [
          "Openness to experience and curiosity",
          "Deep domain knowledge built over years",
          "Persistence through failed attempts",
          "Supportive environments and collaboration",
        ],
      },
      {
        heading: "Reading your score with creativity in mind",
        paragraphs: [
          "An IQ score summarises performance on reasoning tasks with right and wrong answers. It does not measure creativity. If you value creative work, your score is not a guide to your potential there.",
          "The best evidence of creativity is what you make and explore over time.",
        ],
      },
    ],
    related: ["/learn/sternberg-triarchic-theory", "/learn/curiosity-and-lifelong-learning", "/learn/genius-labels"],
  },
  {
    ...base,
    slug: "iq-and-success",
    title: "IQ and Success: What Correlations Can and Can't Tell You",
    metaTitle: "IQ and Success: What Correlations Really Mean",
    metaDescription:
      "IQ scores correlate with some life outcomes on average, but correlations cannot predict an individual's future. Learn how to read these findings responsibly.",
    intro:
      "Research has found that IQ scores correlate with outcomes such as educational attainment and job performance. These are real findings, but they describe averages across many people. They say much less about any single person.",
    keyPoints: [
      "Correlations describe group trends, not individual destinies.",
      "Many factors besides IQ contribute to life outcomes.",
      "Correlation does not establish cause.",
      "Success itself has many definitions.",
    ],
    sections: [
      {
        heading: "What the research shows on average",
        paragraphs: [
          "Across many studies, higher cognitive test scores are associated on average with more years of education, better school grades and better performance on complex jobs. These associations are among the more consistent findings in psychology.",
          "But associations are not certainties. Among people with similar scores, outcomes vary enormously.",
        ],
      },
      {
        heading: "Why correlations can't predict you",
        paragraphs: [
          "A correlation tells you how two variables move together across a group. Even a substantial correlation leaves most of the differences between individuals unexplained. Plenty of people with modest scores flourish, and plenty with high scores struggle.",
          "Correlation also does not prove causation. Family resources, schooling and health can influence both test scores and outcomes.",
        ],
      },
      {
        heading: "Other ingredients",
        paragraphs: [
          "Research and everyday experience point to many contributors to how life goes.",
        ],
        bullets: [
          "Conscientiousness and persistence",
          "Social and emotional skills",
          "Opportunity, support and timing",
          "Health and wellbeing",
          "Interests and values that guide choices",
        ],
      },
      {
        heading: "A healthier way to use a score",
        paragraphs: [
          "Use a score to understand how you approach reasoning tasks today, not to forecast your future. Sub-skill patterns can be more useful than the headline number, for example in noticing where you enjoy challenge.",
          "Success, whether measured in relationships, contribution, meaning or income, is shaped by far more than any test captures.",
        ],
      },
    ],
    related: ["/learn/iq-in-the-workplace", "/learn/interpreting-a-single-iq-score", "/learn/emotional-intelligence-vs-iq"],
  },
  {
    ...base,
    slug: "iq-in-the-workplace",
    title: "Cognitive Ability Tests in the Workplace",
    metaTitle: "Cognitive Ability Tests in Hiring: Using Them Responsibly",
    metaDescription:
      "Employers sometimes use cognitive ability tests in hiring. Learn what they can show, their limits, fairness concerns and how to use them responsibly.",
    intro:
      "Many organisations use cognitive ability tests as part of recruitment. Used well, they add structured information. Used badly, they can be unfair or misleading.",
    keyPoints: [
      "Cognitive tests are one of several common selection methods.",
      "They work best combined with interviews and work samples.",
      "Fairness and adverse impact must be monitored.",
      "Scores should inform human decisions, never replace them.",
    ],
    sections: [
      {
        heading: "Why organisations use them",
        paragraphs: [
          "Industrial-organisational psychology research has found that cognitive ability measures are associated with job performance on average, especially in roles involving complex information. They are also standardised, so every candidate faces the same tasks.",
          "Researchers continue to debate the size of these relationships, and recent analyses have suggested earlier estimates may have been too high. The responsible view is that tests contribute useful information, not definitive answers.",
        ],
      },
      {
        heading: "Fairness concerns",
        paragraphs: [
          "Cognitive tests can produce different average results across demographic groups, which can lead to adverse impact in hiring. Many jurisdictions regulate this, and employers have obligations to ensure selection methods are job-relevant and fair.",
          "Accessibility matters too. Candidates with disabilities may need adjustments, and test conditions should be consistent and clear.",
        ],
      },
      {
        heading: "Principles for responsible use",
        paragraphs: [
          "Good practice in selection generally includes the following.",
        ],
        bullets: [
          "Link the test to the actual demands of the role.",
          "Combine it with other methods, such as structured interviews and work samples.",
          "Tell candidates how results will be used and protect their data.",
          "Monitor outcomes for fairness across groups.",
          "Keep a human decision-maker accountable for every hiring choice.",
        ],
      },
      {
        heading: "For candidates",
        paragraphs: [
          "If you are asked to take a cognitive test, prepare as you would for any assessment: rest well, find a quiet space and read instructions carefully. Ask the employer how results will be used if it is not clear.",
          "Remember that a test samples only some abilities. Your experience, skills and character are just as relevant to a role.",
        ],
      },
    ],
    related: ["/learn/ethics-of-intelligence-testing", "/learn/iq-and-success", "/how-it-works"],
  },
  {
    ...base,
    slug: "ethics-of-intelligence-testing",
    title: "The Ethics of Intelligence Testing",
    metaTitle: "Ethics of IQ Testing: Consent, Fairness and Privacy",
    metaDescription:
      "Intelligence testing raises ethical questions about consent, fairness, privacy and labelling. Learn principles that guide responsible use of cognitive tests.",
    intro:
      "Intelligence tests can inform decisions about education, work and care. Because the stakes can be high, their use raises ethical questions that psychologists and test users take seriously.",
    keyPoints: [
      "People should understand and agree to how a test will be used.",
      "Tests should be fair and appropriate for the person taking them.",
      "Results deserve privacy and careful communication.",
      "Scores should never be used to judge a person's worth.",
    ],
    sections: [
      {
        heading: "Informed consent and purpose",
        paragraphs: [
          "Professional ethics codes emphasise that test-takers should know why they are being assessed, how results will be used and who will see them. A test taken for curiosity is very different from one used in a hiring or educational decision.",
          "Clear purpose also guides test choice. A quick screening tool is not appropriate for decisions that require a full professional evaluation.",
        ],
      },
      {
        heading: "Fairness and appropriateness",
        paragraphs: [
          "Tests can disadvantage people whose language, culture or schooling differs from those the test was developed with. Responsible developers review items for bias, and responsible users consider whether a test suits the person in front of them.",
          "Accommodations for disabilities and language needs are part of fair testing, not special favours.",
        ],
      },
      {
        heading: "Privacy and communication",
        paragraphs: [
          "Scores are personal data. They should be stored securely, shared only with appropriate parties and explained in plain language. Poorly communicated results can cause unnecessary worry or false confidence.",
        ],
        bullets: [
          "Explain what the score does and does not measure.",
          "Present uncertainty honestly.",
          "Avoid labels that follow a person unfairly.",
        ],
      },
      {
        heading: "Learning from history",
        paragraphs: [
          "Intelligence tests have been misused in the past, including to justify discrimination and coercive policies. These episodes are a reminder that how tests are used matters as much as how they are built.",
          "Modern ethical practice rests on respect for the individual: tests serve people, and no score defines anyone's value.",
        ],
      },
    ],
    related: ["/learn/misuse-of-iq-in-history", "/learn/iq-in-the-workplace", "/science"],
  },
  {
    ...base,
    slug: "misuse-of-iq-in-history",
    title: "How IQ Tests Have Been Misused",
    metaTitle: "The Misuse of IQ Tests: Lessons From the Past",
    metaDescription:
      "IQ tests were sometimes used to justify discrimination, including eugenics and restrictive policies. Learn what went wrong and the lessons for today.",
    intro:
      "Alongside their legitimate uses, intelligence tests have a troubling history. In the early twentieth century, test results were used to support discriminatory policies. Understanding this history helps explain why careful, ethical practice matters today.",
    keyPoints: [
      "Alfred Binet designed his early test to help children who needed support.",
      "Some later advocates treated scores as fixed and inherited.",
      "Test results were used to support eugenics and discriminatory policy.",
      "Modern ethics codes were shaped partly by these failures.",
    ],
    sections: [
      {
        heading: "A helpful origin",
        paragraphs: [
          "Alfred Binet and Théodore Simon developed their scale in France in the early 1900s to identify children who might need additional help at school. Binet cautioned against treating the results as a fixed measure of innate worth.",
          "That caution was often ignored when the tests spread to other countries.",
        ],
      },
      {
        heading: "Tests and the eugenics movement",
        paragraphs: [
          "In the United States and elsewhere, some influential psychologists promoted testing as evidence for ranking people and groups. Test results were cited in support of eugenics policies, including compulsory sterilisation laws in some states.",
          "Army testing during the First World War was also cited in debates that led to restrictive immigration laws in the 1920s, even though the tests were affected by language, schooling and cultural familiarity.",
        ],
      },
      {
        heading: "What went wrong",
        paragraphs: [
          "Several errors combined.",
        ],
        bullets: [
          "Treating scores as fixed, innate and purely hereditary.",
          "Ignoring the effects of language, education and culture.",
          "Leaping from group averages to judgments about individuals.",
          "Using science to lend authority to existing prejudices.",
        ],
      },
      {
        heading: "Lessons for today",
        paragraphs: [
          "Modern testing standards emphasise fairness, informed consent, cultural sensitivity and limits on interpretation. Researchers now stress that a score is a measurement with uncertainty, influenced by environment, and that it must never be used to deny anyone's dignity or rights.",
          "Remembering this history is part of using tests responsibly, whether in a clinic, a school or online.",
        ],
      },
    ],
    related: ["/learn/ethics-of-intelligence-testing", "/learn/intelligence-across-cultures", "/learn/heritability-and-environment"],
  },
  {
    ...base,
    slug: "common-iq-myths",
    title: "Common IQ Myths, Explained",
    metaTitle: "Common IQ Myths and What Research Actually Says",
    metaDescription:
      "From fixed IQ at birth to the idea that one number defines you, we explain common myths about intelligence and what mainstream psychology actually says.",
    intro:
      "Intelligence attracts strong opinions and plenty of misinformation. Here are some of the most common myths, along with a more accurate picture drawn from mainstream psychology.",
    keyPoints: [
      "IQ is not fixed at birth.",
      "A single score does not capture all your abilities.",
      "Online quizzes are not equivalent to professional assessments.",
      "Famous people's IQs are usually guesses.",
    ],
    sections: [
      {
        heading: "Myth: IQ is fixed from birth",
        paragraphs: [
          "Scores in early childhood are only moderately predictive of adult scores, and environments such as schooling are associated with measured intelligence. Rank order becomes more stable in adulthood, but abilities still change across life.",
        ],
      },
      {
        heading: "Myth: IQ measures everything that matters",
        paragraphs: [
          "IQ tests sample reasoning, knowledge, memory and speed. They do not measure creativity, empathy, practical wisdom, motivation or character. Many valuable qualities are entirely outside their scope.",
        ],
      },
      {
        heading: "Myth: a quick quiz gives your true IQ",
        paragraphs: [
          "Short web quizzes often lack proper norms and can inflate scores. Even well-built online tests give an estimate, not a clinical result. Only qualified professionals can provide formal assessments.",
        ],
      },
      {
        heading: "More myths worth retiring",
        paragraphs: [
          "Several other ideas circulate widely.",
        ],
        bullets: [
          "We only use ten percent of our brains: not supported by neuroscience.",
          "Listening to classical music makes you smarter: early findings were small, short-lived and not consistently replicated.",
          "Historic geniuses had known IQs: most such figures are retrospective estimates.",
          "A high IQ guarantees success: outcomes depend on many factors.",
        ],
      },
      {
        heading: "Why myths persist",
        paragraphs: [
          "Simple stories are memorable, and intelligence is personal. Being curious about the evidence, and comfortable with uncertainty, is the best defence against misinformation.",
        ],
      },
    ],
    related: ["/learn/why-web-quizzes-inflate-scores", "/learn/genius-labels", "/learn/brain-training-claims"],
  },
  {
    ...base,
    slug: "genius-labels",
    title: "The Trouble With Genius Labels",
    metaTitle: "Genius Labels: Why IQ Cutoffs Mislead",
    metaDescription:
      "Calling someone a genius based on an IQ score is common but misleading. Learn where these labels came from and why achievement depends on much more.",
    intro:
      "Popular media often uses an IQ cutoff to label someone a genius. The label is catchy, but it blurs important differences between a test score, talent and real-world achievement.",
    keyPoints: [
      "Score-band labels like genius are informal, not diagnostic terms.",
      "Historic genius IQs are mostly retrospective guesses.",
      "Exceptional achievement involves sustained work and opportunity.",
      "Labels can create pressure as well as pride.",
    ],
    sections: [
      {
        heading: "Where the label came from",
        paragraphs: [
          "Some early twentieth-century test manuals used descriptive terms for score ranges, including words like genius. Modern professional tests have moved to neutral descriptors, such as very superior or extremely high, and avoid the word genius.",
          "Popular culture, however, kept the label, often attaching it to a particular number.",
        ],
      },
      {
        heading: "Estimated IQs of famous people",
        paragraphs: [
          "Claims about the IQs of historic figures are usually estimates made long after their deaths, based on biographies and accomplishments. Such numbers can be entertaining but are not measurements.",
          "Their achievements came from deep knowledge, years of focused work, collaboration and the circumstances of their time.",
        ],
      },
      {
        heading: "Score vs achievement",
        paragraphs: [
          "A high score describes performance on test items. Genius in the everyday sense refers to exceptional, often transformative contribution. The second needs much more than the first.",
        ],
        bullets: [
          "Expertise built over many years",
          "Motivation and persistence",
          "Creativity and willingness to take risks",
          "Opportunity, mentors and resources",
        ],
      },
      {
        heading: "The cost of labels",
        paragraphs: [
          "Labels can shape how people see themselves. Psychologists studying mindsets have suggested that praising fixed traits rather than effort may make some people more cautious about challenges. Findings in this area are debated, but the caution about labels is sensible.",
          "A better approach treats a score as one piece of information and values curiosity, effort and contribution.",
        ],
      },
    ],
    related: ["/learn/giftedness", "/learn/common-iq-myths", "/learn/iq-and-creativity"],
  },
  {
    ...base,
    slug: "giftedness",
    title: "Understanding Giftedness",
    metaTitle: "What Is Giftedness? A Descriptive Overview",
    metaDescription:
      "Giftedness is defined in different ways by schools and researchers. Learn the common approaches, why definitions vary and what a formal identification involves.",
    intro:
      "Giftedness usually refers to unusually high ability or potential in one or more areas. There is no single definition, and schools, researchers and countries use different approaches.",
    keyPoints: [
      "Definitions range from IQ cutoffs to broader models of talent.",
      "Formal identification usually involves several sources of information.",
      "Gifted individuals have varied needs, strengths and challenges.",
      "An online score is not a formal identification.",
    ],
    sections: [
      {
        heading: "Different definitions",
        paragraphs: [
          "Some programmes have used IQ thresholds. Others use broader frameworks. Joseph Renzulli's three-ring model, for example, describes gifted behaviour as the interaction of above-average ability, creativity and task commitment. Françoys Gagné distinguished natural gifts from talents developed through learning and practice.",
          "These differences mean a child might be considered gifted in one school system but not another.",
        ],
      },
      {
        heading: "How identification usually works",
        paragraphs: [
          "Formal identification is typically carried out by schools or qualified psychologists. It may draw on several sources.",
        ],
        bullets: [
          "Individually administered ability tests",
          "Achievement and academic records",
          "Teacher and parent observations",
          "Portfolios or evidence of talent in specific domains",
        ],
      },
      {
        heading: "A varied group",
        paragraphs: [
          "Gifted people are not a uniform group. Some excel broadly; others show uneven profiles with strengths in one area and difficulties in another. Some have learning differences alongside high ability, sometimes described as twice-exceptional.",
          "Emotional and social experiences vary too. Supportive environments that offer challenge and understanding tend to help.",
        ],
      },
      {
        heading: "Online scores and giftedness",
        paragraphs: [
          "An online reasoning test can be interesting, but it is not a formal identification of giftedness and should not be used for educational placement. If you are considering an assessment for a child, speak with the school or a qualified psychologist.",
          "For adults, high scores are worth seeing as one data point about reasoning, not a label.",
        ],
      },
    ],
    related: ["/learn/genius-labels", "/learn/when-to-see-a-psychologist", "/learn/cognitive-diversity"],
  },
  {
    ...base,
    slug: "when-to-see-a-psychologist",
    title: "When to See a Professional Psychologist",
    metaTitle: "Online Test or Psychologist? Knowing When to Get Help",
    metaDescription:
      "Online tests are informational. See when a formal assessment by a qualified psychologist is the right step and what a professional evaluation usually involves.",
    intro:
      "Online reasoning tests can satisfy curiosity, but some questions need a qualified professional. Knowing the difference helps you get the right kind of help.",
    keyPoints: [
      "Formal assessments are needed for diagnosis, accommodations or placement.",
      "Professionals interpret scores alongside history and observation.",
      "Persistent memory or thinking changes warrant a medical visit.",
      "Online results can be a conversation starter, not a substitute.",
    ],
    sections: [
      {
        heading: "Situations that call for a professional",
        paragraphs: [
          "Consider seeing a qualified psychologist or doctor in situations like these.",
        ],
        bullets: [
          "Concerns about a learning difficulty or developmental condition",
          "Requests for academic or workplace accommodations",
          "Educational placement decisions, including gifted programmes",
          "Noticeable changes in memory, attention or thinking",
          "Legal, medical or clinical questions",
        ],
      },
      {
        heading: "What a professional assessment involves",
        paragraphs: [
          "A formal evaluation is usually administered one-to-one using standardised tests with established norms. The psychologist observes how you approach tasks, reviews your history and may gather information from others.",
          "They then interpret results in context, often producing a report with recommendations. That context is what distinguishes clinical assessment from any self-administered test.",
        ],
      },
      {
        heading: "Changes in memory or thinking",
        paragraphs: [
          "If you or someone close to you notices persistent changes in memory or thinking, start with a doctor. Many causes, from sleep problems and medication effects to mood and medical conditions, can affect cognition, and some are treatable.",
          "Online tests are not designed to detect cognitive decline or any medical condition.",
        ],
      },
      {
        heading: "Using online results sensibly",
        paragraphs: [
          "An online result can prompt reflection and conversation. You can mention it to a professional, but expect them to rely on their own assessment.",
          "If a result causes worry, remember it is informational, affected by conditions on the day, and not a diagnosis.",
        ],
      },
    ],
    related: ["/learn/interpreting-a-single-iq-score", "/learn/online-iq-tests-what-to-look-for", "/learn/test-anxiety"],
  },
  {
    ...base,
    slug: "online-iq-tests-what-to-look-for",
    title: "Online IQ Tests: What to Look For",
    metaTitle: "Choosing an Online IQ Test: What to Look For",
    metaDescription:
      "Not all online IQ tests are equal. Learn the signs of a thoughtfully built test, from transparent methods and timing to clear limits and privacy practices.",
    intro:
      "Online IQ tests range from carefully designed assessments to entertainment quizzes. A few questions can help you tell them apart and set realistic expectations.",
    keyPoints: [
      "Look for an explanation of method, not just a number.",
      "Varied item types sample more than one ability.",
      "Clear statements about limitations are a good sign.",
      "Check privacy practices before sharing data.",
    ],
    sections: [
      {
        heading: "Transparency about method",
        paragraphs: [
          "A thoughtful test explains what abilities it samples, how items are chosen, how scores are calculated and what research it draws on. If a site offers only a number with no explanation, treat that number with caution.",
          "Stated goals for reliability and fairness, framed honestly as targets or results, show that the developer has considered measurement quality.",
        ],
      },
      {
        heading: "Test design",
        paragraphs: [
          "Better tests usually share certain features.",
        ],
        bullets: [
          "Several item types, such as reasoning, verbal, numerical and memory tasks",
          "A mix of difficulty levels",
          "Time limits that are consistent for everyone",
          "Enough items to reduce the effect of lucky guesses",
          "Results that explain a profile, not just a total",
        ],
      },
      {
        heading: "Honest limits",
        paragraphs: [
          "A trustworthy provider says clearly that an online result is informational and not a clinical assessment. It should acknowledge that fatigue, stress or technical issues can affect a single attempt, and that IQ is only one signal among many.",
          "Be wary of sites that promise a precise true IQ, promise to declare you a genius, or make medical claims.",
        ],
      },
      {
        heading: "Privacy and pricing",
        paragraphs: [
          "Check what data is collected, where it is stored and whether it is sold or shared. Look for clear pricing before you start rather than a surprise paywall after investing time.",
          "Trying a free sample first is a sensible way to see the format before deciding whether a fuller test is worthwhile.",
        ],
      },
    ],
    related: ["/learn/why-web-quizzes-inflate-scores", "/free-sample-test", "/science", "/sample-report"],
  },
  {
    ...base,
    slug: "why-web-quizzes-inflate-scores",
    title: "Why Quick Web Quizzes Often Inflate Scores",
    metaTitle: "Why Quick Online IQ Quizzes Often Inflate Scores",
    metaDescription:
      "Many quick online IQ quizzes give flattering results. Learn the design and incentive reasons scores get inflated and how to spot a quiz built for clicks.",
    intro:
      "It is common to finish a short online quiz and be told your IQ is well above average. That can be fun, but there are good reasons to doubt flattering numbers from quick quizzes.",
    keyPoints: [
      "Many quizzes lack proper norms from a representative group.",
      "Too few or too easy items make high scores common.",
      "Flattering results are shared more often.",
      "Retakes and practice raise scores further.",
    ],
    sections: [
      {
        heading: "Missing or unclear norms",
        paragraphs: [
          "An IQ score only makes sense in comparison with a reference group. Professional tests are normed on carefully selected samples. Many web quizzes do not explain how, or whether, they established norms, so the number may not correspond to any real comparison.",
          "If a quiz's takers are self-selected people who enjoy puzzles, comparisons can also be distorted.",
        ],
      },
      {
        heading: "Design shortcuts",
        paragraphs: [
          "Quick quizzes often cut corners.",
        ],
        bullets: [
          "Very few items, so luck plays a big role",
          "Mostly easy items that don't separate higher performers",
          "No time limit or an unclear one",
          "A single item type that is easy to learn",
        ],
      },
      {
        heading: "Incentives for flattery",
        paragraphs: [
          "People are more likely to share and return to a site that tells them they are brilliant. That creates an incentive, conscious or not, to produce high results. A suspiciously large share of takers being told they are in the top few percent is a warning sign.",
        ],
      },
      {
        heading: "Practice and retakes",
        paragraphs: [
          "Taking several quizzes in a row, or the same quiz twice, usually raises scores through familiarity. This is a normal practice effect, not a change in ability.",
          "For a more realistic estimate, choose a test that explains its method and limits, take it once under good conditions and read the result as an estimate, not a verdict.",
        ],
      },
    ],
    related: ["/learn/online-iq-tests-what-to-look-for", "/learn/common-iq-myths", "/learn/interpreting-a-single-iq-score"],
  },
  {
    ...base,
    slug: "interpreting-a-single-iq-score",
    title: "Interpreting a Single IQ Score Responsibly",
    metaTitle: "How to Interpret a Single IQ Score Responsibly",
    metaDescription:
      "One test score is a snapshot with uncertainty. Learn how to read your result in context, what measurement error means and why the profile matters more.",
    intro:
      "A single IQ score can feel definitive. In reality it is one measurement taken on one day, with natural uncertainty. Reading it responsibly makes it more useful and less stressful.",
    keyPoints: [
      "Every score contains measurement error.",
      "Think of a range rather than a precise point.",
      "Conditions on the day affect results.",
      "The sub-skill profile often says more than the total.",
    ],
    sections: [
      {
        heading: "Scores have error",
        paragraphs: [
          "No test measures perfectly. Professional reports often show a confidence interval, a range in which a person's score is likely to fall, rather than a single exact number. A difference of a few points between two attempts is usually not meaningful.",
          "Thinking in ranges protects you from over-reading small differences.",
        ],
      },
      {
        heading: "Context matters",
        paragraphs: [
          "Ask yourself a few questions.",
        ],
        bullets: [
          "Was I rested and focused?",
          "Were there interruptions or technical problems?",
          "Was this my first time with this kind of test?",
          "Did I try consistently throughout?",
        ],
      },
      {
        heading: "Look at the profile",
        paragraphs: [
          "If your result includes a breakdown by sub-skill, it can be more informative than the composite. You might find stronger verbal than spatial performance, for instance. Such patterns can point to interests and learning approaches without defining your limits.",
          "Percentiles and bell-curve placements show where a score sits relative to a reference group, which is easier to understand than the number alone.",
        ],
      },
      {
        heading: "What a score cannot tell you",
        paragraphs: [
          "A score does not measure creativity, social skill, motivation or knowledge in specific domains. It cannot predict your individual future, and it is not a clinical assessment.",
          "Use it as information: something to be curious about, not a label to carry.",
        ],
      },
    ],
    related: ["/sample-report", "/learn/iq-and-success", "/learn/when-to-see-a-psychologist"],
  },
  {
    ...base,
    slug: "cognitive-diversity",
    title: "Cognitive Diversity: Many Ways of Thinking",
    metaTitle: "Cognitive Diversity: Why Different Minds Matter",
    metaDescription:
      "People think in different ways, with different strengths. Learn what cognitive diversity means, how it relates to ability profiles and why it matters for teams.",
    intro:
      "Even people with similar test scores can think in very different ways. Cognitive diversity refers to variation in how people perceive, reason, remember and solve problems.",
    keyPoints: [
      "Ability profiles vary even among people with the same composite.",
      "Neurodiversity describes natural variation in brain function.",
      "Diverse perspectives can help groups solve complex problems.",
      "Diversity of thinking needs inclusive environments to help.",
    ],
    sections: [
      {
        heading: "Different profiles, same total",
        paragraphs: [
          "Two people with the same composite score can have very different profiles: one strong in verbal reasoning, another in spatial or numerical tasks. Composite scores summarise but also hide this variation.",
          "Recognising profiles helps people play to their strengths and find strategies that work for them.",
        ],
      },
      {
        heading: "Neurodiversity",
        paragraphs: [
          "The concept of neurodiversity describes natural variation in how human brains work, including conditions such as autism, ADHD and dyslexia. The perspective emphasises that differences include strengths as well as challenges, and that environments can be adapted to suit different minds.",
          "Standard tests may not capture some strengths well, and some test formats can disadvantage certain people. Professional assessments consider this carefully.",
        ],
      },
      {
        heading: "Diversity in teams",
        paragraphs: [
          "Research on group problem-solving suggests that teams bringing different perspectives and approaches can sometimes outperform more uniform groups on complex tasks, though results depend on how well the team communicates and collaborates.",
        ],
        bullets: [
          "Different people notice different problems.",
          "Varied approaches widen the range of solutions.",
          "Inclusive practices help everyone contribute.",
        ],
      },
      {
        heading: "Applying this to yourself",
        paragraphs: [
          "If your results show uneven strengths, that is normal. Most people have a profile, not a flat line. Understanding yours can inform how you learn, work and collaborate.",
          "Valuing different kinds of minds is good practice in schools, workplaces and everyday life.",
        ],
      },
    ],
    related: ["/learn/gardner-multiple-intelligences", "/learn/intelligence-across-cultures", "/for-individuals"],
  },
  {
    ...base,
    slug: "intelligence-across-cultures",
    title: "Intelligence Across Cultures",
    metaTitle: "Intelligence Across Cultures: Meaning and Measurement",
    metaDescription:
      "Cultures emphasise different qualities when they talk about intelligence. Learn how this affects testing, and why fair comparisons across cultures are hard.",
    intro:
      "What people mean by intelligence varies around the world. Testing across cultures therefore raises questions about meaning, fairness and comparison.",
    keyPoints: [
      "Cultural ideas of intelligence differ in emphasis.",
      "Test content and format can favour familiar experiences.",
      "Developers review items for bias across groups.",
      "Cross-cultural comparisons require great caution.",
    ],
    sections: [
      {
        heading: "Different ideas of intelligence",
        paragraphs: [
          "Research on everyday beliefs suggests that many Western descriptions of intelligence emphasise speed and analytical reasoning, while some other cultural traditions place more emphasis on social responsibility, wisdom or practical skill. These are broad tendencies, and every culture contains varied views.",
          "Sternberg and colleagues have studied such implicit theories in several countries, finding that local ideas of intelligence often include social and practical dimensions.",
        ],
      },
      {
        heading: "How culture affects testing",
        paragraphs: [
          "Tests reflect the setting in which they were built. Vocabulary depends on language; puzzle formats may be more familiar to people with certain schooling; timed tasks assume that speed is valued.",
        ],
        bullets: [
          "Language and translation",
          "Familiarity with test-taking",
          "Education and exposure to abstract tasks",
          "Expectations about speed and accuracy",
        ],
      },
      {
        heading: "Reducing bias",
        paragraphs: [
          "Developers use methods such as differential item functioning analysis to find items that behave differently across groups after accounting for overall ability. Such items can be revised or removed. Nonverbal formats are sometimes used to reduce language demands, although no test is entirely culture-free.",
          "Local norms, built from the population being tested, also improve the meaning of scores.",
        ],
      },
      {
        heading: "Interpreting comparisons",
        paragraphs: [
          "Average score differences between countries or groups are influenced by education, health, economic conditions and test familiarity, and they reveal nothing about any individual. Careful researchers treat such comparisons with great caution.",
          "For individuals, the key point is that your background shapes your experience with tests, and that a score should be read in that context.",
        ],
      },
    ],
    related: ["/learn/cognitive-diversity", "/learn/misuse-of-iq-in-history", "/science"],
  },
  {
    ...base,
    slug: "curiosity-and-lifelong-learning",
    title: "Curiosity and Lifelong Learning",
    metaTitle: "Curiosity and Lifelong Learning for a Sharper Mind",
    metaDescription:
      "Curiosity drives learning at every age. Learn how intellectual engagement relates to knowledge and thinking, and practical ways to keep learning for life.",
    intro:
      "Whatever a test says, your capacity to learn continues across life. Curiosity, the desire to know and understand, is one of the most reliable engines of that learning.",
    keyPoints: [
      "Curiosity is linked with learning and engagement.",
      "Knowledge can keep growing well into later life.",
      "Intellectual engagement is associated with healthy ageing in research.",
      "Small, regular habits sustain learning.",
    ],
    sections: [
      {
        heading: "Why curiosity matters",
        paragraphs: [
          "Psychological research links curiosity with deeper engagement and better retention of information. When we are curious, we pay closer attention and are more likely to seek out explanations, which strengthens memory.",
          "Some researchers have proposed that intellectual curiosity, alongside ability and effort, contributes to academic performance.",
        ],
      },
      {
        heading: "Learning across life",
        paragraphs: [
          "Crystallized knowledge often keeps growing into later adulthood. Learning a language, an instrument or a new subject continues to build skills at any age, even when speed of processing slows.",
          "Studies have associated intellectually engaging activities with better cognitive outcomes in older age. Cause and effect are hard to separate, but there is little downside to staying engaged.",
        ],
      },
      {
        heading: "Practical habits",
        paragraphs: [
          "Curiosity grows with use.",
        ],
        bullets: [
          "Follow questions that genuinely interest you.",
          "Read outside your usual topics.",
          "Learn alongside others through classes or groups.",
          "Explain what you learn to someone else.",
          "Accept mistakes as part of learning.",
        ],
      },
      {
        heading: "Curiosity and test scores",
        paragraphs: [
          "A reasoning test captures a moment. Curiosity shapes a lifetime of learning. If you are interested in how your mind works, a test result can become a starting point for exploring topics like memory, reasoning and metacognition.",
          "Treat any score as an invitation to learn, not a ceiling.",
        ],
      },
    ],
    related: ["/learn/metacognition", "/learn/iq-vs-knowledge-and-education", "/learn/can-you-raise-your-iq"],
  },
  {
    ...base,
    slug: "metacognition",
    title: "Metacognition: Thinking About Your Thinking",
    metaTitle: "Metacognition: How Thinking About Thinking Helps You",
    metaDescription:
      "Metacognition is awareness and control of your own thinking. Learn what it involves, how it supports learning and problem-solving, and how to practise it.",
    intro:
      "Metacognition means thinking about your own thinking: knowing how you learn, noticing when you are confused and choosing strategies to improve. It is one of the most practical ideas in educational psychology.",
    keyPoints: [
      "The term was popularised by John Flavell in the 1970s.",
      "It includes knowledge of your thinking and regulation of it.",
      "Metacognitive strategies are linked with better learning.",
      "It can be practised and improved.",
    ],
    sections: [
      {
        heading: "Two parts of metacognition",
        paragraphs: [
          "Metacognitive knowledge is what you know about how you think: which tasks you find hard, which strategies work for you and what conditions help you focus. Metacognitive regulation is how you use that knowledge: planning, monitoring progress and evaluating results.",
          "Together, they help you steer your own learning rather than simply reacting.",
        ],
      },
      {
        heading: "Why it helps",
        paragraphs: [
          "Education research has repeatedly found that teaching students to plan, monitor and evaluate their learning is associated with better outcomes. Good metacognition also helps you notice when you are confidently wrong, a common trap in problem-solving.",
          "Research on confidence has found that people's estimates of their own performance are often imperfect, which is another reason careful self-monitoring is valuable.",
        ],
      },
      {
        heading: "Metacognition during a test",
        paragraphs: [
          "Metacognitive habits can make test-taking smoother.",
        ],
        bullets: [
          "Read the instructions fully before starting.",
          "Notice when you are stuck and move on rather than freezing.",
          "Check that an answer fits all parts of a pattern.",
          "Keep track of time without obsessing over it.",
        ],
      },
      {
        heading: "Practising metacognition",
        paragraphs: [
          "After learning something, ask yourself what you understood, what remains unclear and how you could test yourself. Retrieval practice and explaining ideas aloud reveal gaps you might otherwise miss.",
          "Reflecting on a test result in the same way, asking what went well and what conditions affected you, turns a score into useful self-knowledge.",
        ],
      },
    ],
    related: ["/learn/curiosity-and-lifelong-learning", "/learn/interpreting-a-single-iq-score", "/learn/test-anxiety"],
  },
];

type Faq = { q: string; a: string };

const faqs: Record<string, Faq[]> = {
  "general-intelligence-g-factor": [
    { q: "Is g the same as IQ?", a: "Not exactly. A full-scale IQ score is a practical estimate that is strongly related to g, but g is a statistical factor that describes what many different tests have in common." },
    { q: "Does g mean everyone is good or bad at everything?", a: "No. The correlations between tests are positive but far from perfect, so most people show a mix of relative strengths and weaknesses alongside the general factor." },
  ],
  "cattell-horn-carroll-theory": [
    { q: "Is CHC the only accepted model of intelligence?", a: "No. It is widely used in test design and interpretation, but researchers continue to propose alternatives and refinements, and debate how many broad abilities exist." },
    { q: "Does a short test cover all CHC abilities?", a: "Usually not. Short tests sample a few broad abilities. It is useful to check which areas a test covers before drawing conclusions about your full profile." },
  ],
  "fluid-vs-crystallized-intelligence": [
    { q: "Which is more important, fluid or crystallized intelligence?", a: "Neither is more important in general. Fluid reasoning helps with new problems, while crystallized knowledge supports expertise and judgment. Everyday life draws on both." },
    { q: "Can crystallized intelligence keep growing?", a: "Research suggests vocabulary and general knowledge often remain stable or increase well into later adulthood, especially for people who keep reading and learning." },
  ],
  "gardner-multiple-intelligences": [
    { q: "Is the theory of multiple intelligences proven?", a: "It is influential but contested. Many researchers point to limited empirical support for independent intelligences, while others value the broader view of talent it encourages." },
    { q: "Should teaching match a student's intelligence type?", a: "Research has generally not supported matching instruction to a preferred learning style, and Gardner has said his theory should not be read that way." },
  ],
  "sternberg-triarchic-theory": [
    { q: "Which part of the triarchic theory do IQ tests measure?", a: "Conventional IQ tests mainly reflect analytical intelligence. Creative and practical abilities are harder to measure and are largely outside their scope." },
    { q: "What is tacit knowledge?", a: "Sternberg used the term for practical, often unspoken know-how about how to succeed in a setting, such as understanding how decisions really get made at work." },
  ],
  "emotional-intelligence-vs-iq": [
    { q: "Can an IQ test measure emotional intelligence?", a: "No. IQ tests focus on reasoning, knowledge and memory. Emotional abilities need different methods, and even those methods are still debated by researchers." },
    { q: "Is EQ more important than IQ?", a: "Sweeping claims either way go beyond the evidence. Both cognitive and emotional skills can matter, and their importance depends on the situation." },
  ],
  "iq-vs-knowledge-and-education": [
    { q: "Does more school raise IQ?", a: "Studies using natural experiments generally suggest additional schooling is associated with higher test scores, though researchers still discuss the size and durability of the effect." },
    { q: "Can someone with little formal education score highly?", a: "Yes. Reasoning ability is not limited to the educated, although tests with verbal or numerical content can understate the ability of people with less schooling." },
  ],
  "iq-and-age": [
    { q: "Is my childhood IQ the same as my adult IQ?", a: "Not necessarily. Scores from early childhood are only moderately predictive of adult scores, and meaningful individual changes can occur through development." },
    { q: "Can an online test tell me if my memory is declining?", a: "No. Online reasoning tests are not designed to detect cognitive decline. Persistent changes in memory or thinking should be discussed with a doctor." },
  ],
  "heritability-and-environment": [
    { q: "If intelligence is heritable, can it change?", a: "Yes. Heritability describes variation in a population, not whether a trait can change. Height is highly heritable yet rose with better nutrition." },
    { q: "Is there a gene for intelligence?", a: "No single gene determines intelligence. Research indicates a very large number of genetic variants each have tiny effects, interacting with environments throughout life." },
  ],
  "can-you-raise-your-iq": [
    { q: "Why did my score go up the second time?", a: "Retaking similar tests usually raises scores through familiarity with item types, better pacing and less anxiety. This practice effect does not necessarily mean your ability changed." },
    { q: "Are there supplements that raise IQ?", a: "Be sceptical. Claims of rapid IQ boosts from products are generally not supported by independent research. Sleep, health and learning are better investments." },
  ],
  "brain-training-claims": [
    { q: "Will brain games make me smarter?", a: "You will probably get better at the games you practise. Evidence that this transfers to general intelligence or everyday functioning is limited and contested." },
    { q: "Is brain training harmful?", a: "Generally not, if you enjoy it. The main risk is spending time or money expecting benefits the evidence does not clearly support." },
  ],
  "sleep-stress-and-test-performance": [
    { q: "Should I retake a test I took while tired?", a: "You can, ideally when rested. Keep in mind that a second attempt may also benefit from practice effects, so compare the two results with care." },
    { q: "What time of day is best for a test?", a: "Choose a time when you usually feel alert and are unlikely to be interrupted. This differs from person to person." },
  ],
  "test-anxiety": [
    { q: "Is some nervousness before a test normal?", a: "Yes. Mild nerves are common and can even help focus. It becomes a concern when anxiety regularly disrupts performance or causes significant distress." },
    { q: "Who can help with severe test anxiety?", a: "School counsellors, psychologists and other mental health professionals can offer effective approaches, especially if anxiety affects exams, work or daily life." },
  ],
  "motivation-and-effort-in-testing": [
    { q: "Do IQ tests measure motivation?", a: "No. They assume you are trying your best, and low effort lowers scores, but motivation itself is not what they are designed to measure." },
    { q: "How can I give my best effort?", a: "Take the test when you have time and energy, remove distractions, read each item properly and pace yourself rather than rushing to finish." },
  ],
  "iq-and-creativity": [
    { q: "Do high-IQ people tend to be more creative?", a: "Research typically finds modest positive correlations, but many highly creative people have average scores, and a high score does not guarantee creative output." },
    { q: "How is creativity measured in research?", a: "Common methods include divergent-thinking tasks, such as listing unusual uses for an object, along with ratings of creative products and records of creative achievement." },
  ],
  "iq-and-success": [
    { q: "Can my IQ score predict my career?", a: "No. Correlations describe group averages. Individual outcomes depend on many factors, including effort, skills, opportunity, health and the choices you make." },
    { q: "Why do studies find links with outcomes, then?", a: "Across large groups, reasoning ability is associated with some outcomes on average. Those averages still leave most individual differences unexplained." },
  ],
  "iq-in-the-workplace": [
    { q: "Should hiring decisions be made on test scores alone?", a: "No. Good practice combines tests with other methods and keeps a human decision-maker accountable. A score should inform, not automate, a hiring choice." },
    { q: "Can I ask for adjustments on a workplace test?", a: "Yes. If you have a disability or other need, ask the employer about adjustments. Many jurisdictions require reasonable accommodations." },
  ],
  "ethics-of-intelligence-testing": [
    { q: "Who should see my test results?", a: "Only those you have agreed to share them with, for the purpose you understood. Responsible providers explain this clearly before you begin." },
    { q: "Is it ethical to label people by IQ?", a: "Labels can follow people unfairly and oversimplify. Ethical practice uses scores as information within context, never as a measure of a person's worth." },
  ],
  "misuse-of-iq-in-history": [
    { q: "Did Binet believe intelligence was fixed?", a: "Binet cautioned against treating his scale as a measure of fixed, innate worth. His aim was to identify children who would benefit from extra help." },
    { q: "Are modern tests free of these problems?", a: "Modern standards address fairness and consent far more carefully, but no test is perfect. Responsible use and interpretation remain essential." },
  ],
  "common-iq-myths": [
    { q: "Does the Mozart effect make you smarter?", a: "The original findings were small and short-lived, and later studies did not consistently replicate them. Music has many benefits, but a lasting IQ boost is not established." },
    { q: "Is IQ the most important thing about a person?", a: "No. It summarises performance on certain reasoning tasks and leaves out creativity, character, kindness and many other qualities that matter." },
  ],
  "genius-labels": [
    { q: "Is there an official genius IQ score?", a: "No. Modern professional tests use neutral descriptors for score ranges and do not define genius. Popular cutoffs are informal." },
    { q: "Were famous geniuses ever tested?", a: "Most historic figures were never given IQ tests. Published numbers are usually retrospective estimates based on biographies." },
  ],
  giftedness: [
    { q: "Can an online test identify my child as gifted?", a: "No. Formal identification is done by schools or qualified psychologists using several sources of information, and online results should not be used for placement." },
    { q: "What does twice-exceptional mean?", a: "It describes people who show high ability alongside a learning difference or disability, which can mask both strengths and challenges." },
  ],
  "when-to-see-a-psychologist": [
    { q: "Can an online IQ result be used for accommodations?", a: "Generally not. Accommodations and diagnoses usually require a formal assessment by a qualified professional using standardised, individually administered tests." },
    { q: "Who should I see about memory concerns?", a: "Start with a doctor, who can consider medical, medication, sleep and mood-related causes and refer you to specialists if needed." },
  ],
  "online-iq-tests-what-to-look-for": [
    { q: "Are paid online tests always better than free ones?", a: "Not automatically. Look at transparency, test design, stated limits and privacy practices rather than price alone." },
    { q: "Can an online test replace a professional assessment?", a: "No. Even a well-designed online test gives an informational estimate. Formal assessments require a qualified professional." },
  ],
  "why-web-quizzes-inflate-scores": [
    { q: "Why did a quiz say my IQ was 150?", a: "Short quizzes often lack proper norms, use few or easy items and have incentives to flatter. Treat very high results from quick quizzes with scepticism." },
    { q: "How can I get a more realistic estimate?", a: "Take one well-explained test under good conditions, avoid repeated retakes and read the result as an estimate with a range rather than an exact number." },
  ],
  "interpreting-a-single-iq-score": [
    { q: "Is a five-point difference between two attempts meaningful?", a: "Usually not. Small differences often fall within normal measurement error, practice effects and day-to-day variation." },
    { q: "What does a percentile tell me?", a: "A percentile shows the share of a reference group scoring at or below a given level, which is often easier to understand than the score itself." },
  ],
  "cognitive-diversity": [
    { q: "Is an uneven ability profile a problem?", a: "No. Most people have relative strengths and weaknesses. An uneven profile is normal and can help you understand how you learn best." },
    { q: "What is neurodiversity?", a: "It is a perspective describing natural variation in how brains work, including conditions such as autism, ADHD and dyslexia, with attention to both strengths and challenges." },
  ],
  "intelligence-across-cultures": [
    { q: "Are any tests culture-free?", a: "No test is entirely culture-free. Nonverbal formats can reduce language demands, but familiarity with test-taking and schooling still play a role." },
    { q: "Do country averages say anything about individuals?", a: "No. Group averages are shaped by education, health and many other conditions and reveal nothing about any particular person." },
  ],
  "curiosity-and-lifelong-learning": [
    { q: "Is it too late to start learning something new?", a: "No. Knowledge and skills can keep growing throughout life, even if learning feels different than it did when you were younger." },
    { q: "Can curiosity be developed?", a: "Many people find curiosity grows when they follow genuine interests, ask questions and spend time with others who enjoy learning." },
  ],
  metacognition: [
    { q: "Is metacognition the same as intelligence?", a: "No. It is awareness and regulation of your own thinking. It supports learning and problem-solving and can be practised by anyone." },
    { q: "What is a simple way to practise metacognition?", a: "After studying, test yourself without notes and note what you could not recall. That reveals gaps and helps you plan what to review." },
  ],
};

const moreFaqs: Record<string, Faq[]> = {
  "general-intelligence-g-factor": [
    { q: "Where in the brain is g located?", a: "No single location. Neuroscience research links general ability to the efficiency of networks spread across many brain regions, particularly frontal and parietal areas, rather than to one centre. Researchers are still working out how these networks give rise to the statistical pattern." },
    { q: "Why do tests use many different subtests?", a: "Each subtest contains some general ability and some specific skill, plus measurement error. Combining varied tasks averages out the specific parts and the error, so the composite gives a steadier estimate of general ability than any single task." },
    { q: "Is g useful outside psychology research?", a: "It is a helpful summary for researchers studying how abilities relate to each other and to outcomes. For an individual, the composite is a broad description and is best read alongside the sub-skill pattern and real-life experience." },
  ],
  "cattell-horn-carroll-theory": [
    { q: "What does the letter G mean in abbreviations like Gf and Gc?", a: "The G stands for a general or broad ability, and the second letter names the area, such as f for fluid reasoning or c for crystallized knowledge. The notation comes from the Cattell-Horn tradition." },
    { q: "Why do different sources list different broad abilities?", a: "The model has been revised several times as new research appeared, and authors sometimes merge or split categories. The core idea of narrow, broad and general levels is more stable than any particular list." },
    { q: "Is processing speed the same as intelligence?", a: "No. Processing speed is one broad ability in the model. It relates to performance on many timed tasks, but people can reason very well while working at a careful, unhurried pace." },
  ],
  "fluid-vs-crystallized-intelligence": [
    { q: "Do matrix puzzles measure only fluid intelligence?", a: "They are designed to rely mainly on fluid reasoning, but no task is perfectly pure. Familiarity with abstract puzzles, attention and working memory also influence performance on them." },
    { q: "Can I strengthen my fluid reasoning?", a: "Evidence that specific training produces broad, lasting gains is limited. Practice improves performance on familiar puzzle types, and good sleep, health and focused attention help you reason well on any given day." },
    { q: "Why might my verbal and puzzle scores differ?", a: "Verbal items draw heavily on vocabulary and reading built over years, while puzzles draw on reasoning with new material. Differences between them are common and simply describe a profile of relative strengths." },
  ],
  "gardner-multiple-intelligences": [
    { q: "Did Gardner create a test for each intelligence?", a: "No. Gardner has generally been cautious about standardised testing of the intelligences, preferring assessment in meaningful contexts. Critics argue this makes the theory difficult to evaluate scientifically." },
    { q: "Is existential intelligence part of the theory?", a: "Gardner has discussed a possible existential intelligence, concerned with deep questions about life and meaning, but he has not fully added it to the list because he felt the evidence was not strong enough." },
    { q: "Can multiple intelligences coexist with g?", a: "Many researchers think so in a looser sense: people have distinct talents, and a general factor also shows up across cognitive tests. The dispute is mainly about whether talents should be called separate intelligences." },
  ],
  "sternberg-triarchic-theory": [
    { q: "How does Sternberg's theory differ from Gardner's?", a: "Gardner lists separate domains such as musical or spatial intelligence. Sternberg describes processes, analytical, creative and practical, that can apply across many domains, and focuses on how people adapt to their environments." },
    { q: "Has Sternberg's work influenced admissions?", a: "Sternberg and colleagues have explored assessments of creative and practical skills as additions to traditional admissions tests. These efforts are part of a wider discussion about what selection processes should measure." },
    { q: "Can practical intelligence be learned?", a: "Much of it seems to come from experience and observation in a setting, such as learning how a workplace operates. Mentoring and reflection on experience can help people pick up this knowledge more quickly." },
  ],
  "emotional-intelligence-vs-iq": [
    { q: "Are people with high IQ less emotionally skilled?", a: "There is no good evidence for that stereotype. The two are only modestly related, so people can be strong in both, one or neither. Fiction exaggerates the cold genius figure." },
    { q: "Should employers test emotional intelligence?", a: "Caution is wise. Self-report measures can be influenced by how people want to appear, and ability measures are still debated. Any such tool should be job-relevant and combined with other evidence." },
    { q: "Is empathy the same as emotional intelligence?", a: "Empathy, sensing and sharing others' feelings, overlaps with emotional intelligence, but most models of EI also include understanding emotions and managing your own, which go beyond empathy." },
  ],
  "iq-vs-knowledge-and-education": [
    { q: "Is a vocabulary test really an intelligence measure?", a: "Vocabulary correlates well with overall test performance, partly because learning words from context draws on reasoning. But it also depends heavily on reading habits, language and schooling, so it reflects knowledge as much as reasoning." },
    { q: "Why do some smart people struggle at school?", a: "School success depends on many factors besides reasoning, including interest, organisation, teaching fit, health, learning differences and life circumstances. A gap between ability and grades is common and worth exploring supportively." },
    { q: "Does studying for an IQ test count as cheating?", a: "Not for a test taken out of curiosity, but heavy practice on the same item types can raise a score through familiarity, making it a less accurate estimate of reasoning on unfamiliar material." },
  ],
  "iq-and-age": [
    { q: "At what age do people perform best on reasoning puzzles?", a: "On average, performance on speeded, novel reasoning tasks tends to peak in early adulthood. Knowledge-based abilities often peak much later. Individual differences are large, so averages say little about any one person." },
    { q: "Do older adults perform worse on online tests?", a: "Timed tasks and unfamiliar interfaces can be harder for some older adults, which may lower raw performance. That reflects test conditions as well as ability, and age-normed scoring is designed to account for typical age differences." },
    { q: "Does staying mentally active protect thinking?", a: "Research associates mentally and socially active lifestyles with better cognitive outcomes, but it is hard to show cause and effect. Staying engaged is worthwhile for its own sake regardless." },
  ],
  "heritability-and-environment": [
    { q: "Why do adopted children resemble both families?", a: "Adoption studies compare children with biological and adoptive relatives. Resemblance to biological relatives suggests genetic influence, while effects of adoptive homes show the role of environment. Both are typically observed." },
    { q: "Does heritability change with age?", a: "Many studies report that heritability estimates for cognitive ability rise from childhood to adulthood. One proposed explanation is that people increasingly choose environments that match their tendencies as they gain independence." },
    { q: "Can DNA tests predict a person's IQ?", a: "Current genetic scores explain only a small part of individual differences and are far from reliable predictors for a single person. They are research tools, not personal forecasts." },
  ],
  "can-you-raise-your-iq": [
    { q: "Do IQ scores rise across generations?", a: "Average raw performance on many tests rose during the twentieth century, a pattern known as the Flynn effect. This shows that environments matter for measured scores, even though explanations for the rise are still debated." },
    { q: "Will learning an instrument raise my IQ?", a: "Evidence for broad IQ gains from music lessons is mixed. Learning an instrument builds musical skill, discipline and enjoyment, which are good reasons on their own." },
    { q: "How long should I wait before retaking a test?", a: "There is no universal rule, but leaving a substantial gap reduces practice effects. Professionals often wait many months before readministering the same test to an individual." },
  ],
  "brain-training-claims": [
    { q: "What is an active control group?", a: "It is a comparison group that does a different but equally engaging activity. Without one, gains could reflect expectations, motivation or simply being in a study rather than the training itself." },
    { q: "Can brain training help older adults?", a: "Some studies report improvements on trained skills in older adults, and a few suggest benefits in specific everyday tasks. Broad effects on general intelligence remain unproven, so claims should be read carefully." },
    { q: "Are puzzles like crosswords and sudoku worthwhile?", a: "They are enjoyable and build skill in those puzzles. Evidence that they protect general thinking ability is limited, but there is no harm in doing them for pleasure." },
  ],
  "sleep-stress-and-test-performance": [
    { q: "Does caffeine help on a test?", a: "Caffeine can increase alertness in people who are tired, but too much can cause jitteriness and anxiety. If you use it normally, keep to your usual amount rather than experimenting on test day." },
    { q: "Can one night of poor sleep really matter?", a: "Yes. Even a single short night can reduce attention and working memory for some people, which can show up on timed reasoning tasks." },
    { q: "Is it better to test in the morning or evening?", a: "It depends on your own rhythm. Some people are sharper early, others later. Pick a time when you typically feel alert and have no competing demands." },
  ],
  "test-anxiety": [
    { q: "Does practice reduce test anxiety?", a: "For many people, familiarity reduces uncertainty, which can ease anxiety. A short practice run with the format lets you know what to expect so that less attention is spent worrying about the unknown." },
    { q: "Should I avoid tests if I get anxious?", a: "Avoidance can make anxiety stronger over time. Low-stakes practice, coping strategies and support often work better. If anxiety is severe, professional help is a good step." },
    { q: "Can anxiety make a score meaningless?", a: "Not meaningless, but it can make the score an underestimate. Note that anxiety was present and interpret the result with that in mind." },
  ],
  "motivation-and-effort-in-testing": [
    { q: "Why do professionals check for effort?", a: "If someone is not engaging, scores can badly understate ability and lead to wrong conclusions. Assessors therefore observe behaviour and sometimes use specific checks so that results reflect genuine performance." },
    { q: "Is guessing a sign of low effort?", a: "Not always. Educated guessing on hard items when time is short is a reasonable strategy. Random guessing without reading the items is what undermines a result." },
    { q: "Does boredom lower test scores?", a: "It can. When attention drifts, careless mistakes increase. Taking a test when you are interested and fresh helps keep engagement steady throughout." },
  ],
  "iq-and-creativity": [
    { q: "What is the alternative uses task?", a: "It asks people to list as many unusual uses as they can for a common object, such as a brick. Responses are scored for number, variety and originality as a measure of divergent thinking." },
    { q: "Is creativity linked to mental illness?", a: "This is a popular idea with a complicated and debated research record. Romanticising mental illness as a source of creativity is unhelpful; most creative work comes from skill, effort and wellbeing." },
    { q: "Can creativity be taught?", a: "Techniques such as brainstorming rules, deliberately combining ideas and seeking diverse input can help people generate more options. Domain knowledge and practice also support creative output." },
  ],
  "iq-and-success": [
    { q: "Do high scorers earn more?", a: "Research finds a positive average association between cognitive scores and income, but it is modest and many other factors matter. Individuals at every score level have widely varied incomes." },
    { q: "Is conscientiousness as important as IQ?", a: "Studies of personality and outcomes often find conscientiousness, being organised and persistent, relates to performance in school and work. It is a different trait from cognitive ability and contributes separately." },
    { q: "Should I set goals based on my score?", a: "It is better to set goals based on your interests, values and the skills you are willing to build. A score can inform self-understanding, but it should not limit what you try." },
  ],
  "iq-in-the-workplace": [
    { q: "What is adverse impact?", a: "It describes a selection method that results in substantially different selection rates for different groups. Employers are often required to monitor for it and to justify methods as job-related." },
    { q: "Are work samples better than cognitive tests?", a: "They measure different things. Work samples show how someone performs realistic tasks, while cognitive tests sample general reasoning. Many organisations find combining methods gives a fuller picture." },
    { q: "Can I prepare for a workplace reasoning test?", a: "Becoming familiar with the format, resting well and reading instructions carefully all help. Familiarity reduces anxiety and avoids losing points to misunderstanding the task." },
  ],
  "ethics-of-intelligence-testing": [
    { q: "What are professional testing standards?", a: "Professional bodies publish guidance on test development and use, covering validity, fairness, test-taker rights and qualifications of users. These standards inform responsible practice in many countries." },
    { q: "Should children be told their IQ scores?", a: "Many professionals prefer to share results with children in age-appropriate, descriptive terms, focusing on strengths and support rather than a number that could become a label." },
    { q: "Is online testing ethically different?", a: "Similar principles apply: clear purpose, honest limits, fair design and privacy. Online providers should be especially clear that results are informational and not a professional assessment." },
  ],
  "misuse-of-iq-in-history": [
    { q: "What was the Army Alpha and Beta testing?", a: "During the First World War, the US Army tested many recruits with a written test, Alpha, and a nonverbal version, Beta. Results were later cited in debates despite serious problems with conditions and cultural bias." },
    { q: "When did eugenics lose support?", a: "Eugenics was increasingly discredited in the mid-twentieth century, especially after the atrocities of Nazi Germany. Some sterilisation laws nonetheless remained in place for decades." },
    { q: "Why learn this history?", a: "It shows how scientific tools can be misused to support prejudice. Understanding those failures helps people recognise and resist similar misuse of data today." },
  ],
  "common-iq-myths": [
    { q: "Is IQ just a measure of how well you take tests?", a: "Test-taking skill plays a part, but scores also relate to performance on many tasks outside tests. The fairer view is that IQ measures certain abilities well and others not at all." },
    { q: "Are left-brained people more logical?", a: "The idea of left-brained and right-brained personalities is a popular oversimplification. Both hemispheres work together in most tasks, including logic and creativity." },
    { q: "Do men and women differ in average IQ?", a: "Many studies find little or no difference in overall averages on modern tests, which are often designed to balance item content. Any differences in specific abilities tend to be small relative to the variation within each group." },
  ],
  "genius-labels": [
    { q: "What did Lewis Terman's study of gifted children show?", a: "Terman followed a group of high-scoring Californian children through life. Many did well, but few became eminent, and two later Nobel laureates had been tested and not selected, a reminder that scores do not determine achievement." },
    { q: "Is being called a genius helpful for children?", a: "It can create pressure and fear of failure. Many educators prefer praising specific efforts, strategies and progress, which encourage children to tackle challenges." },
    { q: "What do high-IQ societies require?", a: "Such societies typically set a cutoff on accepted tests. Membership reflects a test result, not achievement, and is a social choice rather than a scientific category." },
  ],
  giftedness: [
    { q: "Can adults be identified as gifted?", a: "Formal identification is most common in schools, but adults can seek assessments from psychologists. For adults, the label usually matters less than understanding strengths and finding fulfilling challenges." },
    { q: "Do gifted children always do well at school?", a: "No. Boredom, perfectionism, learning differences or a poor fit with teaching can all lead to underachievement. Support that matches the child's needs often helps." },
    { q: "Is giftedness the same as high achievement?", a: "Not necessarily. Giftedness usually describes high ability or potential, while achievement depends on opportunity, effort and support. Some gifted people achieve highly; others follow different paths." },
  ],
  "when-to-see-a-psychologist": [
    { q: "How long does a professional assessment take?", a: "It varies with the questions being asked. Some assessments take a few hours, others are split across sessions, followed by time for scoring, interpretation and a feedback meeting." },
    { q: "Will I get an exact IQ number?", a: "Often you receive scores along with confidence ranges and descriptive interpretation. Good professionals emphasise the overall picture and recommendations rather than a single number." },
    { q: "Can a psychologist assess adults for ADHD or learning difficulties?", a: "Yes. Qualified professionals assess adults for these and other conditions. Such assessments involve interviews, history and specific measures, not just an IQ test." },
  ],
  "online-iq-tests-what-to-look-for": [
    { q: "How many questions should a decent test have?", a: "There is no magic number, but very short quizzes leave too much to chance. A test needs enough items across different abilities and difficulty levels to give a stable estimate." },
    { q: "Should a test be timed?", a: "Consistent time limits make results more comparable, because everyone works under the same conditions. Untimed quizzes can be fun but are harder to interpret." },
    { q: "What should a good results page include?", a: "Look for a clear explanation of the score, its comparison group, sub-skill information and honest statements about what the test cannot tell you." },
  ],
  "why-web-quizzes-inflate-scores": [
    { q: "What does 'norms' mean?", a: "Norms are the reference results that a score is compared with, gathered from a defined group of test-takers. Without them, a number like 130 has no real meaning." },
    { q: "Why are puzzle enthusiasts a biased comparison group?", a: "People who seek out IQ quizzes may enjoy and practise puzzles more than the general population, which changes how any comparison should be read." },
    { q: "Is a high quiz score always wrong?", a: "Not necessarily. Some people genuinely score highly. The problem is that a poorly built quiz cannot tell you whether a high number is accurate." },
  ],
  "interpreting-a-single-iq-score": [
    { q: "What is a confidence interval?", a: "It is a range around a score in which the true score is likely to lie, given the test's measurement error. It reminds you that a score is an estimate, not an exact value." },
    { q: "Should I share my score with others?", a: "That is your choice. Many people find it more useful to discuss what they learned about their strengths than to share a number that others may over-interpret." },
    { q: "What if my score is lower than I expected?", a: "Consider the conditions, your effort and familiarity with the format. Remember that the score covers only certain reasoning tasks and says nothing about your worth or your many other abilities." },
  ],
  "cognitive-diversity": [
    { q: "Do IQ tests disadvantage neurodivergent people?", a: "Some formats can, for example strict time limits or complex instructions. Professional assessments consider adjustments and interpret results with a person's profile in mind." },
    { q: "Is cognitive diversity the same as demographic diversity?", a: "No. Cognitive diversity refers to differences in thinking styles and approaches. Demographic diversity can bring different perspectives, but the two concepts are distinct." },
    { q: "How can I learn about my own thinking style?", a: "Reflection, feedback from others and noticing which tasks energise or drain you are useful starting points. Test profiles can add one more source of information." },
  ],
  "intelligence-across-cultures": [
    { q: "Are matrix tests fair across cultures?", a: "They reduce reliance on language, which helps, but they still assume familiarity with abstract visual puzzles and timed testing. They are less culture-loaded, not culture-free." },
    { q: "Why do tests need local norms?", a: "Comparing someone with a reference group from a very different setting can mislead. Local norms make the comparison group more relevant to the person being tested." },
    { q: "Is translation enough to adapt a test?", a: "No. Adaptation also checks whether items mean the same thing, are equally familiar and behave similarly in the new population. Some items need replacing entirely." },
  ],
  "curiosity-and-lifelong-learning": [
    { q: "Is curiosity a personality trait?", a: "Psychologists often link it to openness to experience, one of the major personality dimensions. People differ in baseline curiosity, but situations and habits also shape how curious we feel." },
    { q: "What learning methods are most effective?", a: "Research in learning science supports practices such as testing yourself, spacing study over time and mixing related topics. These tend to build longer-lasting knowledge than rereading." },
    { q: "Does learning slow down with age?", a: "Some aspects, like speed, may slow, but adults bring prior knowledge that helps them connect and organise new information. Many older adults learn new skills successfully." },
  ],
  metacognition: [
    { q: "Can children learn metacognitive skills?", a: "Yes. Teachers often model thinking aloud, ask students to plan and check their work and encourage reflection. These habits can develop from an early age." },
    { q: "What is the illusion of knowing?", a: "It is the feeling that you understand something because it seems familiar, even when you cannot explain or recall it. Self-testing helps reveal it." },
    { q: "How does metacognition help at work?", a: "It helps you estimate task time, notice when you need more information and learn from projects through reflection. These habits improve planning and decision-making." },
  ],
};

const extraSections: Record<string, ContentSection> = {
  "general-intelligence-g-factor": {
    heading: "g in everyday language",
    paragraphs: [
      "People sometimes use phrases like being quick on the uptake or a fast learner. These everyday ideas overlap with what researchers mean by general ability: the capacity to understand complex ideas, reason and learn from experience. The overlap is useful, but everyday judgments are also shaped by confidence, fluency and social impressions that tests deliberately try to set aside.",
      "Keeping that distinction in mind helps avoid confusing how clever someone seems with how they perform on carefully designed tasks. Neither impression nor score is the whole story.",
    ],
  },
  "cattell-horn-carroll-theory": {
    heading: "Reading a profile through CHC",
    paragraphs: [
      "When a report breaks results into areas such as reasoning, verbal, numerical and memory tasks, CHC offers a way to think about what each area samples. A relatively strong memory result alongside a weaker reasoning result, for example, describes a pattern of strengths, not a fixed ceiling.",
      "Professionals look at such patterns cautiously, because differences between areas on a single occasion can partly reflect chance, fatigue or unfamiliarity with an item type. Patterns that repeat across careful assessments carry more weight than a one-off gap.",
    ],
  },
  "fluid-vs-crystallized-intelligence": {
    heading: "Examples from daily life",
    paragraphs: [
      "Working out how to use an unfamiliar app with no instructions leans on fluid reasoning. Explaining a concept from your field, recalling the right word in a conversation or applying a familiar method at work leans on crystallized knowledge.",
      "Most real tasks mix the two. A doctor diagnosing an unusual case uses medical knowledge and reasoning together, and a student solving a new maths problem relies on learned procedures as well as insight.",
    ],
  },
  "gardner-multiple-intelligences": {
    heading: "A balanced way to use the idea",
    paragraphs: [
      "You do not have to accept every claim of the theory to benefit from its message. Recognising musical, physical or interpersonal talent can motivate learners and help adults value skills that schools and tests often overlook.",
      "At the same time, it is wise to avoid turning the intelligences into new labels, such as deciding a child is simply not logical. Abilities develop with practice, and most people show a mix of strengths rather than a single type.",
    ],
  },
  "sternberg-triarchic-theory": {
    heading: "Using all three in practice",
    paragraphs: [
      "Sternberg suggested that successful people tend to know their strengths and weaknesses and act on that knowledge. In practice that might mean using analytical skills to evaluate options, creative skills to generate alternatives and practical skills to put a plan into action with other people.",
      "Asking which of these you rely on most, and which you could develop, can be more useful than focusing on any single score.",
    ],
  },
  "emotional-intelligence-vs-iq": {
    heading: "Developing emotional skills",
    paragraphs: [
      "Whatever one concludes about measurement, many emotional and social skills can be practised. Naming emotions precisely, pausing before responding under stress, and listening to understand rather than to reply are examples that people often find helpful.",
      "Programmes that teach social and emotional skills are widely used in schools, and their quality varies. As with brain training, it is reasonable to look for clear goals and independent evaluation before accepting strong claims.",
    ],
  },
  "iq-vs-knowledge-and-education": {
    heading: "Learning outside formal education",
    paragraphs: [
      "Knowledge does not only come from classrooms. Apprenticeships, reading, travel, hobbies, conversation and work experience all build skills and understanding. Many capable people have learned a great deal outside formal education.",
      "If you want to build knowledge, regular reading and deliberate practice in areas that interest you are reliable routes, whatever your schooling or test results.",
    ],
  },
  "iq-and-age": {
    heading: "Experience as an asset",
    paragraphs: [
      "Older adults often bring accumulated knowledge, perspective and judgment that are not fully captured by timed reasoning tasks. Some researchers studying wisdom have argued that qualities like weighing multiple viewpoints and recognising uncertainty can develop with life experience.",
      "Speed-based tasks may therefore understate what an experienced person contributes in real settings, where knowledge, preparation and good habits often compensate for slower processing.",
    ],
  },
  "heritability-and-environment": {
    heading: "Why the topic needs care",
    paragraphs: [
      "Discussions of genes and intelligence have a long history of misuse, which is one reason scientists urge precise language. Careless claims can be used to justify unfairness or to discourage people from learning.",
      "A useful habit is to ask what exactly a claim refers to: individuals or groups, which population, which environment and which measure. Answers to those questions often reveal that a striking headline says much less than it seems.",
    ],
  },
  "can-you-raise-your-iq": {
    heading: "Ability versus performance",
    paragraphs: [
      "It helps to separate two ideas. Ability is your broad capacity to reason and learn, which changes slowly if at all in adulthood. Performance is what you show on a particular day, which can vary noticeably with rest, focus, familiarity and mood.",
      "Most of what people can influence quickly is performance. That is still worth caring about, because the same habits that help on a test, such as good sleep, steady attention and calm pacing, help with study, work and decision-making too. Over longer periods, education and continued learning broaden knowledge and skills, which shape how capably you handle real problems.",
    ],
  },
  "brain-training-claims": {
    heading: "Why transfer is hard",
    paragraphs: [
      "Skills tend to be more specific than people expect. Chess experts, for example, have excellent memory for chess positions but not necessarily for other material. Practising one task builds strategies and familiarity tied to that task.",
      "General abilities, by contrast, are shaped over long periods by many experiences. That makes it unsurprising that a few weeks of a single game rarely changes them. Learning broad, meaningful skills, such as a language or an instrument, at least gives you something valuable in itself, whatever its effect on test scores.",
    ],
  },
  "sleep-stress-and-test-performance": {
    heading: "Other everyday factors",
    paragraphs: [
      "Sleep and stress are not the only influences on a single attempt. Hunger, dehydration, illness, some medications, a noisy room, an uncomfortable chair or a slow connection can all pull attention away from the task.",
      "None of these change your underlying ability, but they can change your result. Before a test, a quick check of your physical state and surroundings takes only a minute. If something is clearly off, such as a headache or a deadline looming, it is usually better to choose another time than to push through and then over-interpret a disappointing number.",
    ],
  },
  "test-anxiety": {
    heading: "Thinking about the result differently",
    paragraphs: [
      "Some research on stress suggests that how people interpret their physical arousal matters. Seeing a racing heart as the body preparing to perform, rather than as a sign of failure, may help some people stay focused, though effects vary between individuals.",
      "Another helpful step is lowering the stakes in your own mind. A reasoning test taken out of interest is an opportunity to learn something about how you approach problems. Treating it as information rather than judgment often makes it easier to think clearly, and makes a disappointing result easier to put in perspective.",
    ],
  },
  "motivation-and-effort-in-testing": {
    heading: "Interest and engagement",
    paragraphs: [
      "Motivation is not only about rewards. People tend to try harder on tasks they find interesting and meaningful. Puzzles that feel like games can draw sustained effort, while long or repetitive tasks can lead attention to drift.",
      "If you know your attention fades over long sessions, start a test when you feel fresh and give yourself a clear reason to engage, such as curiosity about your own reasoning style. Treating the test as a challenge rather than a judgment can help keep effort steady from the first item to the last, which makes the result more informative.",
    ],
  },
  "iq-and-creativity": {
    heading: "Nurturing creativity",
    paragraphs: [
      "Creativity tends to grow with knowledge and practice in a domain. Writers read widely, designers study many designs and scientists immerse themselves in a field before they make original contributions. Expertise gives creative ideas something to work with.",
      "Environments matter too. Time to explore, permission to make mistakes and feedback that encourages improvement all support creative work. These conditions are available to people across the full range of test scores, which is one more reason not to treat a reasoning score as a verdict on creative potential.",
    ],
  },
  "iq-and-success": {
    heading: "Ranges, not destinies",
    paragraphs: [
      "Imagine plotting test scores against an outcome such as income for thousands of people. Even when the overall trend slopes upward, the cloud of points is wide. At any given score, outcomes span a huge range, and the lines of people with high and low scores overlap substantially.",
      "That picture is a helpful corrective to headlines. It shows why researchers talk about probabilities across groups rather than predictions for individuals. Your own path will be shaped by your choices, your circumstances and the people around you, not by where you happen to sit on one axis of a chart.",
    ],
  },
  "iq-in-the-workplace": {
    heading: "Beyond hiring",
    paragraphs: [
      "Cognitive results are sometimes discussed for development rather than selection, for example to help someone understand how they approach learning new material. Used this way, the emphasis should be on growth and support, with the person in control of their own information.",
      "Organisations should be cautious about using scores to sort existing employees or to make promotion decisions without other evidence. Performance on the job, feedback from colleagues and demonstrated skills are usually more relevant to those decisions than a test taken on a single day.",
    ],
  },
  "ethics-of-intelligence-testing": {
    heading: "Questions to ask before any test",
    paragraphs: [
      "Whether you are taking a test or asking someone else to, a few questions help keep the process ethical.",
    ],
    bullets: [
      "Why is this test being used, and is it suited to that purpose?",
      "Does the person understand and agree to how results will be used?",
      "Is the test appropriate for their language, background and needs?",
      "How will results be stored, shared and explained?",
      "What other information will be considered alongside the score?",
    ],
  },
  "misuse-of-iq-in-history": {
    heading: "Recognising echoes today",
    paragraphs: [
      "Some of the same errors can still appear in modern discussions: treating a score as a final verdict on a person, ignoring the circumstances in which it was obtained, or using averages to make claims about individuals.",
      "Being alert to these patterns is a practical skill. When you read a claim about intelligence, ask who is being described, what was measured, under what conditions and what decision the claim is being used to support. Those questions protect against repeating old mistakes in new forms.",
    ],
  },
  "common-iq-myths": {
    heading: "How to check a claim yourself",
    paragraphs: [
      "When you meet a striking claim about intelligence online, a few habits help. Look for the original source rather than a summary of a summary. Notice whether the claim is about individuals or group averages. Check whether findings have been repeated by independent researchers, and whether the effect is described as large and lasting or small and temporary.",
      "Be particularly cautious when a claim is attached to something for sale, flatters the reader or offers a simple answer to a complicated question. Most solid findings in psychology come with qualifications, and a claim with no caveats at all is a reason to look more closely.",
    ],
  },
  "genius-labels": {
    heading: "Talent develops over time",
    paragraphs: [
      "Research on expertise, including work associated with K. Anders Ericsson, emphasises that high-level performance in fields such as music, sport and science typically follows years of focused practice with feedback. Researchers debate how much practice explains compared with other factors, but sustained effort is a consistent feature of outstanding achievement.",
      "Seen this way, the most interesting question is rarely whether someone counts as a genius. It is what they are curious about, what they are willing to work at and what support helps them grow. Those questions apply to everyone, whatever their test scores, and they shift attention from a fixed label to the work that produces achievement.",
    ],
  },
  giftedness: {
    heading: "Supporting gifted learners",
    paragraphs: [
      "Approaches commonly used in schools include enrichment, which adds depth and breadth to the curriculum, and acceleration, which lets students move through material faster, for example by skipping a grade or taking advanced courses. Which approach fits depends on the individual, the school and the family.",
      "Beyond academics, gifted learners benefit from the same things as everyone else: encouragement to take on challenges, chances to fail safely and learn from mistakes, and relationships with peers who share their interests. Praise for effort and strategy, rather than for being clever, may help them keep stretching themselves.",
    ],
  },
  "when-to-see-a-psychologist": {
    heading: "Finding the right professional",
    paragraphs: [
      "Different questions call for different specialists. Educational psychologists often assess learning needs in children and students. Clinical psychologists and neuropsychologists assess thinking in relation to mental health, injury or medical conditions. A family doctor is usually the best first step for health-related concerns and can arrange referrals.",
      "When choosing a professional, check that they are appropriately qualified and registered in your country, ask what the assessment will involve and how long it takes, and find out what kind of report you will receive. A good assessor will explain the purpose, process and limits of their tests clearly before starting.",
    ],
  },
  "online-iq-tests-what-to-look-for": {
    heading: "Red flags to watch for",
    paragraphs: [
      "Some warning signs suggest a test is built for clicks rather than measurement.",
      "None of these signs proves a test is worthless, but several together suggest the number it produces deserves little weight. A careful provider is usually happy to explain how its test works, what it cannot tell you and how your data is handled.",
    ],
    bullets: [
      "A precise score after only a handful of questions",
      "No information about who created the test or how it works",
      "Payment demanded only after you finish, with no price shown up front",
      "Claims that the result diagnoses a condition or replaces a professional",
      "Pressure to share results publicly in exchange for your score",
    ],
  },
  "why-web-quizzes-inflate-scores": {
    heading: "Why it matters",
    paragraphs: [
      "An inflated score might seem harmless, but it can mislead. People may compare quiz results with properly normed assessments, set expectations based on an unrealistic number or feel confused when a more careful test gives a lower result.",
      "A lower but more realistic estimate is more useful, because it reflects genuine comparison with a reference group. Remember too that any score, high or low, describes only certain reasoning tasks. Its value lies in understanding, not in flattering or discouraging you.",
    ],
  },
  "interpreting-a-single-iq-score": {
    heading: "Comparing results over time",
    paragraphs: [
      "If you take more than one test, resist reading too much into differences. Different tests use different items, norms and scoring, so scores from two providers are not directly comparable. Even retaking the same test brings practice effects that can raise a second score.",
      "Consistent patterns are more meaningful than single numbers. If several careful attempts under good conditions point in the same direction, you can be more confident in that general picture. And if a result surprises or worries you, talking it through with someone knowledgeable can help you put it in context. A qualified psychologist is the right person if the result relates to an important decision.",
    ],
  },
  "cognitive-diversity": {
    heading: "Practical ways to value different minds",
    paragraphs: [
      "In learning and work, small adjustments can let more people contribute their strengths. Offering information in more than one format, allowing time to think before responding, and being clear about expectations helps many people, not only those with a diagnosis.",
      "In teams, inviting quieter members to share ideas, separating idea generation from evaluation and welcoming disagreement in a respectful way can make better use of varied thinking. The aim is not to treat everyone identically but to create conditions in which different kinds of minds can do their best work.",
    ],
  },
  "intelligence-across-cultures": {
    heading: "Reading research with care",
    paragraphs: [
      "When you encounter claims comparing groups or countries, look at how the samples were chosen, whether the tests were adapted and normed locally and what other differences, such as schooling and health, might explain results. Researchers in this area emphasise that measured differences can change over time as conditions change.",
      "Above all, remember that every group contains enormous individual variation. Knowing someone's background tells you very little about their particular abilities, interests or potential. Fair interpretation always starts with the individual and the conditions in which they were tested.",
    ],
  },
  "curiosity-and-lifelong-learning": {
    heading: "Overcoming common barriers",
    paragraphs: [
      "Adults often say they lack time, feel too old to start or worry about looking foolish as a beginner. Small steps help with all three. Ten or fifteen minutes a day on something you enjoy adds up over months, and many people find that being a beginner again is refreshing once the first awkwardness passes.",
      "Choosing a learning format that suits your life also helps, whether that is books, podcasts, local classes, online courses or learning from a friend. Tracking what you have learned, even in a simple notebook, makes progress visible and can sustain motivation when enthusiasm dips. Sharing what you learn with others adds another layer of reinforcement and connection.",
    ],
  },
  metacognition: {
    heading: "Common metacognitive traps",
    paragraphs: [
      "One common trap is mistaking familiarity for understanding. Rereading notes can make material feel known, but testing yourself often reveals that recall is weaker than it seemed. Another is planning optimistically and underestimating how long tasks take.",
      "Simple countermeasures help: test before you assume you know something, compare your predictions with what actually happened and adjust next time. Over time this feedback loop sharpens your sense of what you know and what you still need to learn.",
    ],
  },
};

export const pages: ContentPage[] = basePages.map((p) => ({
  ...p,
  sections: extraSections[p.slug] ? [...p.sections, extraSections[p.slug]] : p.sections,
  faqs: [...(faqs[p.slug] ?? p.faqs ?? []), ...(moreFaqs[p.slug] ?? [])],
}));
