import type { ContentPage } from "../types";

export const pages: ContentPage[] = [
  {
    slug: "team-assessment-overview",
    title: "Team IQ assessment, explained",
    metaTitle: "Team IQ Assessment Overview for Organizations",
    metaDescription: "How organizations use pooled credits, bulk invites, branded reports and team roles to run picture-based cognitive assessments for groups of people.",
    eyebrow: "Overview",
    intro: "The organization side of MyIQChecker is built for running the same picture-based assessment across many people at once. You buy credits into a shared pool, invite people in bulk and review standardized results in one place.",
    layout: "feature",
    keyPoints: [
      "Credits are bought in bulk into a pool and never expire",
      "Invite people by CSV upload with magic-link emails",
      "Reports carry your logo and colours at no extra cost",
      "Owner and Staff roles plus an audit log and activity feed"
    ],
    sections: [
      {
        heading: "What the organization workspace does",
        paragraphs: [
          "An organization account gathers everything needed to assess a group: a credit pool, a list of invited candidates, cohorts, reports and the people on your team who manage them. One test attempt uses one credit, just as it does for individuals.",
          "Each candidate takes the same style of test as everyone else: picture-based questions that do not depend on language, covering pattern recognition, abstract reasoning, symmetry and visual sequencing."
        ]
      },
      {
        heading: "How the pieces fit together",
        paragraphs: [
          "Owners handle billing, settings and members. Staff handle candidates, cohorts and reports. When you invite someone, a credit is reserved for them; if they do not take the test within 8 days, that credit returns to the pool automatically.",
          "Results come back as a standardized score and a 10-page report carrying your organization's branding, so reviewers see a consistent format for every person."
        ],
        bullets: [
          "Credit pool: buy once, split across roles, teams or campaigns",
          "Invites: CSV upload, magic link, no candidate account needed",
          "Oversight: audit log, activity feed and external cohort viewers"
        ]
      },
      {
        heading: "Who it is for",
        paragraphs: [
          "The site describes the organization offering as built for HR, recruiters and educators. In practice that means anyone who needs to give a consistent reasoning assessment to a group and keep a tidy record of who was invited and who finished."
        ]
      },
      {
        heading: "Use results responsibly",
        paragraphs: [
          "A MyIQChecker report is informational and is not a clinical assessment. IQ is one signal; it does not measure creativity, social skills, motivation or domain knowledge. Treat scores as one input alongside interviews, work samples and human judgment.",
          "The lead then reads each report alongside interview notes and work samples, and the hiring panel makes the decision together. Any credits reserved for applicants who did not start return to the pool after 8 days, ready for the next role."
        ]
      },
      {
        heading: "How scores are produced",
        paragraphs: [
          "Each attempt is scored with a published formula: accuracy is combined with a time bonus capped between 0.7 and 1.3, then placed on a scale with a mean of 100 and a standard deviation of 15, bounded between 40 and 200.",
          "Norms are refreshed every quarter, and the formula is available on the science page, so reviewers can understand exactly what a number means before relying on it.",
          "A worked example: a team lead buys a pool, creates a cohort for a new role, uploads a CSV of shortlisted applicants and sends magic-link invites. Over the next week, completions appear in the activity feed and reports arrive with the organization's branding."
        ]
      }
    ],
    faqs: [
      {
        q: "Do candidates need to create an account?",
        a: "No. Candidates receive a magic-link email and can start the test without signing up."
      },
      {
        q: "Where do I find organization pricing?",
        a: "Organization credit pricing is not published on this page. Contact sales@myiqchecker.com for a quote."
      },
      {
        q: "Can we try the test before inviting candidates?",
        a: "Yes. The free sample test gives 20 picture-based questions in 20 minutes with no card needed, so your team can see the question style first."
      }
    ],
    related: [
      "/for-organizations",
      "/organizations/credit-pools",
      "/organizations/csv-bulk-invites",
      "/sample-report"
    ],
    cta: "organization",
    sourceNote: "/for-organizations, /privacy and /refund on myiqchecker.com"
  },
  {
    slug: "candidate-assessment",
    title: "Assessing candidates with a picture-based IQ test",
    metaTitle: "Candidate Cognitive Assessment with Picture Questions",
    metaDescription: "Invite job or programme candidates to a language-neutral, picture-based reasoning test and receive a standardized score and branded 10-page report.",
    eyebrow: "Candidates",
    intro: "Candidate assessment is the most common organizational use: you invite applicants, they take a short picture-based reasoning test, and you receive a standardized result to consider alongside everything else you know about them.",
    layout: "article",
    keyPoints: [
      "Questions are picture-based and do not depend on language",
      "Scores use mean 100 and standard deviation 15",
      "Each candidate gets fresh randomized questions",
      "Results are one signal, never the whole decision"
    ],
    sections: [
      {
        heading: "What candidates actually take",
        paragraphs: [
          "Every attempt draws a balanced sample of items across four sub-skills: pattern recognition, abstract reasoning, symmetry and visual sequencing. Difficulty bands are mixed, and items are calibrated on historical attempts.",
          "Because the questions are visual, candidates do not need to read long passages in a particular language to show how they reason."
        ]
      },
      {
        heading: "What you get back",
        paragraphs: [
          "Each completed attempt produces an overall IQ score, normalized to a mean of 100 and a standard deviation of 15, with a capped time bonus. The scoring formula is published on the science page so you can see exactly how it works.",
          "You also receive a 10-page report with a bell-curve placement, percentile, sub-skill breakdown, geographic benchmark and written summary, carrying your organization's logo and colours."
        ]
      },
      {
        heading: "Setting candidates up for a fair attempt",
        paragraphs: [
          "Tell candidates in advance to find a quiet space with a stable internet connection. Answers save automatically, and switching tabs and idle time are tracked. Honest use means working alone, using no outside aids and not recording or sharing the questions."
        ]
      },
      {
        heading: "Keep humans in charge",
        paragraphs: [
          "A single attempt can be affected by fatigue, stress or a bad connection, and the report is not a clinical assessment. Use the score as one piece of evidence and keep hiring or admission decisions with people who can weigh context.",
          "A typical scenario is a graduate intake where many applicants have similar qualifications. A short reasoning assessment adds a consistent data point, but the panel still reviews applications, interviews candidates and considers each person's circumstances before deciding.",
          "Whatever the scenario, write down beforehand what the score will and will not be used for. That record keeps the process consistent across reviewers and makes it easier to answer candidates' questions honestly."
        ]
      },
      {
        heading: "Retakes and repeat candidates",
        paragraphs: [
          "If a candidate takes the test again, each attempt draws fresh randomized questions, so they do not simply see the same items twice. Attempts can be compared side by side.",
          "When two attempts differ, treat the difference with caution. Day-to-day variation is normal for any test, and a single result should never be read as a fixed measure of a person.",
          "Before inviting candidates, decide who will read the results and how they will be combined with other evidence. Agreeing this in advance makes it less likely that a single number quietly dominates a decision."
        ]
      }
    ],
    faqs: [
      {
        q: "Can candidates see their own result?",
        a: "The score and report are shared with the inviting organization. How you share feedback with candidates is a decision for your own process, and being open about it builds trust."
      },
      {
        q: "Does the test diagnose anything?",
        a: "No. The report is informational and is not a clinical assessment. It should not be used to identify conditions or learning differences."
      },
      {
        q: "Are the questions the same for every candidate?",
        a: "No. Each attempt draws fresh randomized questions from a balanced sample across pattern recognition, abstract reasoning, symmetry and visual sequencing."
      }
    ],
    related: [
      "/science",
      "/organizations/candidate-experience",
      "/organizations/recruitment-workflow",
      "/sample-report"
    ],
    cta: "organization",
    sourceNote: "/for-organizations, /privacy and /refund on myiqchecker.com and /science"
  },
  {
    slug: "employee-development",
    title: "Reasoning assessments in employee development",
    metaTitle: "Using IQ Assessments in Employee Development",
    metaDescription: "How a reasoning assessment can fit into employee development conversations, with practical guidance on consent, framing and avoiding misuse of scores.",
    eyebrow: "Development",
    intro: "Some organizations use reasoning assessments with existing staff, for example as part of a learning programme or a self-reflection exercise. Handled well, a result can start a useful conversation. Handled poorly, it can feel like a label.",
    layout: "article",
    keyPoints: [
      "Explain the purpose before inviting anyone",
      "Make clear how results will and will not be used",
      "Sub-skill bands give a richer picture than one number",
      "Scores are not a measure of overall worth or potential"
    ],
    sections: [
      {
        heading: "Why context matters",
        paragraphs: [
          "Cognitive test scores reflect performance on a specific set of tasks on a specific day. They say nothing about motivation, collaboration, creativity or job knowledge, all of which matter for how someone develops at work.",
          "For that reason, development use works best when the assessment is optional, clearly explained and paired with other sources of insight."
        ]
      },
      {
        heading: "Good practice for development use",
        paragraphs: [
          "Before sending invites, write down what the exercise is for and share it with participants. Tell them who will see their score and report, because organization candidates' results are shared with the inviting organization."
        ],
        bullets: [
          "Keep participation voluntary where you can",
          "Avoid ranking colleagues against one another",
          "Discuss sub-skills rather than a single headline number",
          "Never tie scores alone to pay, promotion or performance ratings"
        ]
      },
      {
        heading: "Reading the sub-skill breakdown",
        paragraphs: [
          "The report bands four sub-skills from 0 to 4: pattern recognition, abstract reasoning, symmetry and visual sequencing. These bands can prompt conversation about how someone approaches problems, but they are not a diagnosis of strengths or weaknesses."
        ]
      },
      {
        heading: "Repeat attempts",
        paragraphs: [
          "Retakes draw fresh randomized questions, and attempts can be compared side by side. Small differences between attempts are normal and should not be over-interpreted.",
          "A worked example: a team runs an optional learning workshop on problem-solving. Participants who choose to take the assessment discuss their sub-skill bands privately with a facilitator, focusing on how they approach puzzles rather than on the headline number.",
          "Nothing from the exercise feeds into performance reviews, and participants are told this in writing before they start. That clear boundary is what makes honest participation possible."
        ]
      },
      {
        heading: "Handling results after the exercise",
        paragraphs: [
          "Decide in advance how long your organization will keep development results and who can access them. On the platform side, results are retained for 5 years, so your own internal policy should cover what happens to copies you hold.",
          "Offer participants a chance to discuss their result with someone who can put it in context. A short, supportive conversation usually does more good than a report sent without explanation.",
          "Finally, check that managers understand the limits of the result before they discuss it with anyone. A manager who presents a score as a verdict can undo much of the good that a thoughtful development programme achieves."
        ]
      }
    ],
    faqs: [
      {
        q: "Should employees be required to take the test?",
        a: "Wherever possible, keep development use voluntary and explain the purpose clearly. Required testing of existing staff deserves careful review against your policies and local law."
      },
      {
        q: "Can scores improve over time?",
        a: "Retakes use fresh randomized questions and attempts can be compared side by side. Small changes between attempts are normal and should not be over-read in either direction."
      },
      {
        q: "Who sees an employee's result?",
        a: "The score and report are shared with the inviting organization. Decide internally which people need access and tell participants before they start."
      }
    ],
    related: [
      "/organizations/hr-teams",
      "/organizations/candidate-privacy",
      "/science"
    ],
    cta: "organization",
    sourceNote: "educational, with product facts from /for-organizations and /science"
  },
  {
    slug: "bulk-testing",
    title: "Bulk testing for large groups",
    metaTitle: "Bulk IQ Testing for Groups and Cohorts",
    metaDescription: "Run picture-based IQ tests for many candidates at once using a shared credit pool, CSV bulk invites, cohorts and automatic credit returns for no-shows.",
    eyebrow: "Scale",
    intro: "When you need to assess dozens or hundreds of people, the organization tools are designed to remove repetitive work: one pool of credits, one upload of names and one place to watch progress.",
    layout: "feature",
    keyPoints: [
      "Upload a CSV instead of inviting people one by one",
      "Group candidates into cohorts for each role or campaign",
      "Unused reservations return to the pool after 8 days",
      "Above 500 candidates, talk to sales about bespoke terms"
    ],
    sections: [
      {
        heading: "Built around a shared pool",
        paragraphs: [
          "Bulk testing starts with credits bought in bulk into your organization pool. Credits never expire, so you can buy ahead of a hiring season or intake and draw them down as invites go out.",
          "Each invite reserves one credit. If the candidate takes the test, that credit is used; if they do not take it within 8 days, the reservation lapses and the credit returns to the pool."
        ]
      },
      {
        heading: "Inviting many people at once",
        paragraphs: [
          "Upload a CSV of candidates and each person receives a magic-link email. They do not need to create an account, which keeps drop-off low for large groups."
        ]
      },
      {
        heading: "Keeping large groups organized",
        paragraphs: [
          "Staff members can manage candidates, cohorts and reports. Splitting a campaign into cohorts makes it easier to follow completion, share results with external viewers where appropriate and keep different roles apart.",
          "The audit log and activity feed record what happened and when, which helps when several people on your team are working on the same campaign."
        ]
      },
      {
        heading: "Very large programmes",
        paragraphs: [
          "For more than 500 candidates, the site offers bespoke pricing, SSO and white-label options through the sales team at sales@myiqchecker.com.",
          "A worked example: an organization hiring for several locations creates one cohort per location, uploads a CSV for each and staggers sends across a week. Staff watch completions in the activity feed and send one reminder per wave.",
          "Hiring panels at each location then review reports as part of their usual process. Reserved credits from candidates who never started return after 8 days, and the pool is ready for the next round."
        ]
      },
      {
        heading: "Pacing a large campaign",
        paragraphs: [
          "Sending every invite at once can overwhelm the people who review results. Many teams prefer to invite in waves, for example by role or by location, so that reports arrive at a manageable rate.",
          "Waves also make reminders simpler, since each group shares a completion window. Because untaken reservations return after 8 days, a wave that underperforms does not lock up credits for long.",
          "Before a large campaign, test the whole flow with a small group of colleagues. This shows you what candidates will see and helps you catch unclear instructions while they are still cheap to fix."
        ]
      }
    ],
    faqs: [
      {
        q: "Is there a limit to how many candidates we can invite?",
        a: "Invites draw on your credit pool, one credit per invite. For programmes above 500 candidates, bespoke pricing, SSO and white-label are offered through sales."
      },
      {
        q: "Do bulk candidates take the same test?",
        a: "Every candidate takes the same style of test, but each attempt draws fresh randomized questions from a balanced sample across the four sub-skills."
      },
      {
        q: "Can different teams run separate campaigns at once?",
        a: "Yes. Credits can be split across roles, teams or campaigns, and cohorts keep each group's candidates and reports apart."
      }
    ],
    related: [
      "/organizations/csv-bulk-invites",
      "/organizations/no-show-credit-returns",
      "/organizations/enterprise",
      "/pricing"
    ],
    cta: "organization",
    sourceNote: "/for-organizations, /privacy and /refund on myiqchecker.com"
  },
  {
    slug: "credit-pools",
    title: "Credit pools for organization teams",
    metaTitle: "How Organization Credit Pools Work",
    metaDescription: "Organization credits are bought in bulk into one pool, never expire, and can be split across roles, teams or campaigns. One attempt uses one credit.",
    eyebrow: "Credits",
    intro: "A credit pool is the shared balance your organization draws from whenever it invites someone to take a test. One test attempt uses one credit.",
    layout: "feature",
    keyPoints: [
      "Credits are bought in bulk and never expire",
      "Split credits across roles, teams or campaigns",
      "Invites reserve a credit; no-shows return it after 8 days",
      "Unused pool credits can be refunded pro-rata within 90 days"
    ],
    sections: [
      {
        heading: "One balance, many uses",
        paragraphs: [
          "Instead of paying per candidate at the moment of invite, your organization buys credits up front into a pool. The pool can then be split across roles, teams or campaigns, so different hiring managers or programmes can share one budget.",
          "Credits in the pool never expire, which means there is no pressure to use them before an arbitrary deadline."
        ]
      },
      {
        heading: "What happens when you invite someone",
        paragraphs: [
          "Sending an invite reserves one credit for that candidate. When they finish the test, the credit is consumed. If they have not taken it within 8 days, the reserved credit returns to the pool automatically. If a test fails because of a platform issue, the credit is restored automatically too."
        ]
      },
      {
        heading: "Refunds and transfers",
        paragraphs: [
          "Under the refund policy, unused pool credits can be refunded pro-rata within 90 days. Owners can also transfer credits to another organization by owner email, using a token-based transfer with no fee."
        ]
      },
      {
        heading: "Who manages the pool",
        paragraphs: [
          "Billing sits with the Owner role. Staff can invite candidates and work with cohorts and reports, but they do not have billing access.",
          "A worked example: an HR team buys one pool at the start of the year and agrees informal allocations for engineering, sales and operations. Staff in each area invite candidates as needed, and the Owner reviews usage each quarter.",
          "When one team finishes its hiring early, its remaining credits simply stay in the pool for others to use, because credits never expire and are shared across the organization."
        ]
      },
      {
        heading: "Planning how many credits to buy",
        paragraphs: [
          "A simple estimate is the number of candidates you expect to invite, plus a margin for retakes you may choose to allow. Because credits never expire, buying slightly ahead of need carries little risk.",
          "If you split a pool across teams, agree in advance how credits are allocated so that one busy campaign does not leave others short. Owners can review spending through billing and the audit log.",
          "It also helps to name one person as the contact for credit questions. When a hiring manager needs more invites than expected, a clear route to the Owner avoids delays and keeps spending visible."
        ]
      }
    ],
    faqs: [
      {
        q: "Do pool credits expire?",
        a: "No. Organization credits never expire."
      },
      {
        q: "What does a credit cost for organizations?",
        a: "Organization prices are not listed publicly. Contact sales@myiqchecker.com for current terms."
      },
      {
        q: "Can credits be moved to another organization?",
        a: "Yes. Owners can transfer credits to another organization by owner email, with no fee. Transfers are refundable within 7 days and return if declined."
      },
      {
        q: "What happens to credits if a test fails?",
        a: "A failed test or platform issue restores the credit automatically, so a technical problem does not cost your organization a credit."
      },
      {
        q: "Can Staff see how many credits remain?",
        a: "Staff work with candidates and invitations, while billing sits with the Owner. Agree how pool levels are shared with Staff so campaigns are not interrupted."
      }
    ],
    related: [
      "/organizations/no-show-credit-returns",
      "/organizations/org-to-org-transfers",
      "/refund-policy"
    ],
    cta: "organization",
    sourceNote: "/for-organizations, /privacy and /refund on myiqchecker.com"
  },
  {
    slug: "csv-bulk-invites",
    title: "Inviting candidates by CSV",
    metaTitle: "CSV Bulk Invites for Candidate Testing",
    metaDescription: "Upload a CSV to invite many candidates at once. Each person receives a magic-link email and can start the picture-based test without creating an account.",
    eyebrow: "Invites",
    intro: "CSV bulk invites let you send test invitations to a whole list of people in one step, rather than typing each address by hand.",
    layout: "steps",
    keyPoints: [
      "Prepare one row per candidate",
      "Each invite reserves one credit from the pool",
      "Candidates receive a magic-link email",
      "Track progress from your dashboard and activity feed"
    ],
    steps: [
      {
        title: "Check your pool",
        text: "Make sure your organization has enough credits, because each invite reserves one."
      },
      {
        title: "Prepare the file",
        text: "Export or build a spreadsheet with one candidate per row and save it as CSV."
      },
      {
        title: "Upload and review",
        text: "Upload the file, check the list for typos or duplicates and choose the cohort."
      },
      {
        title: "Send invites",
        text: "Each candidate receives a magic-link email to start the test without signing up."
      },
      {
        title: "Follow completion",
        text: "Watch who has finished. Untaken reservations return to the pool after 8 days."
      }
    ],
    sections: [
      {
        heading: "Why CSV instead of manual invites",
        paragraphs: [
          "When a campaign involves many candidates, manual entry is slow and error-prone. A CSV lets you reuse the list you already keep in a spreadsheet or applicant tracking process and send everything at once."
        ]
      },
      {
        heading: "Tidy data before you upload",
        paragraphs: [
          "Most invite problems come from the source file. Before uploading, remove duplicate rows, check email addresses for obvious typos and make sure each row really belongs in the campaign you are about to send."
        ],
        bullets: [
          "One candidate per row",
          "Remove duplicates so you do not reserve extra credits",
          "Double-check spelling of email domains"
        ]
      },
      {
        heading: "Tell candidates what to expect",
        paragraphs: [
          "An email arriving from an unfamiliar sender can be ignored. It helps to let candidates know beforehand that an assessment invitation is coming, why you are asking them to take it and that their score and report will be shared with your organization.",
          "A worked example: a recruiter exports a shortlist of applicants, removes two duplicate rows and one incomplete entry, then uploads the file to a new cohort. Candidates are told the night before that an invitation is coming.",
          "Most candidates complete within a few days. One email bounced because of a typo; the recruiter corrects the address and re-invites, while the unused reservation returns to the pool after 8 days."
        ]
      },
      {
        heading: "After the upload",
        paragraphs: [
          "Once invites are sent, each one reserves a credit from your pool. Watch the activity feed in the first day or two to confirm that candidates are starting, which can reveal a problem with the list early.",
          "If a row was wrong, the reserved credit for an untaken invite returns to the pool after 8 days, so a typo costs time rather than credits. Fix the source file so the same mistake does not recur.",
          "Finally, keep a copy of the file you uploaded along with the date it was sent. If questions arise later about who was invited, that record and the audit log together give a clear answer."
        ]
      }
    ],
    faqs: [
      {
        q: "What if I upload the same person twice?",
        a: "Each invite reserves a credit. If a duplicate invite is never used, its credit returns to the pool after 8 days, but it is better to remove duplicates before uploading."
      },
      {
        q: "Who can upload a CSV?",
        a: "Staff members manage candidates, so they can handle invitations. Owners can as well, along with billing and settings."
      },
      {
        q: "Do candidates know a CSV was used?",
        a: "No. Each candidate simply receives their own magic-link email, just as if they had been invited individually."
      }
    ],
    related: [
      "/organizations/magic-link-invitations",
      "/organizations/tracking-candidate-completion",
      "/organizations/bulk-testing"
    ],
    cta: "organization",
    sourceNote: "/for-organizations, /privacy and /refund on myiqchecker.com"
  },
  {
    slug: "magic-link-invitations",
    title: "Magic-link invitations",
    metaTitle: "Magic-Link Test Invitations for Candidates",
    metaDescription: "Candidates invited by an organization receive a magic-link email that opens their test directly, with no password or account creation required.",
    eyebrow: "Invites",
    intro: "A magic link is a personal link sent by email that takes a candidate straight to their assessment. There is no username or password to set up.",
    layout: "article",
    keyPoints: [
      "Sent by email to each invited candidate",
      "No account or password required",
      "Works alongside CSV bulk invites",
      "Unused invites free their credit after 8 days"
    ],
    sections: [
      {
        heading: "How magic links work in general",
        paragraphs: [
          "Magic-link sign-in is a common pattern across the web. Instead of asking someone to remember a password, a service emails them a unique link. Opening it proves they control that inbox and lets them continue.",
          "Because each link is tied to one invitation, candidates should be told not to forward it to anyone else."
        ]
      },
      {
        heading: "Why it helps candidates",
        paragraphs: [
          "Asking candidates to register before an assessment adds friction, and some will drop out. With a magic link, the candidate opens the email, reads any instructions and begins when ready."
        ]
      },
      {
        heading: "Practical tips",
        paragraphs: [
          "Ask candidates to check spam or promotions folders if the email does not appear. Remind them to start only when they have a quiet space and a stable connection, since tab switching and idle time are tracked during the test."
        ],
        bullets: [
          "Warn candidates the email is coming",
          "Ask them not to share the link",
          "Suggest a time window to complete the test"
        ]
      },
      {
        heading: "If a candidate never opens it",
        paragraphs: [
          "If the test is not taken within 8 days, the credit reserved for that invite returns to your pool automatically, so an ignored email does not cost you a credit.",
          "When writing the message that accompanies or precedes the invite, explain what the assessment is, how long candidates should allow and when you would like it completed. Mention that their score and report will be shared with your organization.",
          "Keep the tone welcoming. Candidates who understand the purpose of an assessment and feel respected by the process tend to engage with it more calmly."
        ]
      },
      {
        heading: "Security considerations",
        paragraphs: [
          "A magic link works like a key to one invitation, so it should be treated with care. Encourage candidates to open it on a device they control and not to post or forward it.",
          "On the platform side, data is encrypted with TLS 1.3 in transit and AES-256 at rest. Organizations can add to that protection simply by sending invites only to verified email addresses.",
          "Including the name of your organization and a contact person in your pre-invite message also helps candidates recognise the magic-link email as genuine rather than as an unexpected or suspicious message."
        ]
      }
    ],
    faqs: [
      {
        q: "What if a candidate loses the email?",
        a: "Ask them to search their inbox, spam and promotions folders first. If it cannot be found, contact support@myiqchecker.com for help."
      },
      {
        q: "Can a candidate use the link on a phone?",
        a: "Candidates should use a device with a stable connection in a quiet place. Whatever device they choose, they should avoid switching tabs, which is tracked."
      },
      {
        q: "Does the link work for anyone who has it?",
        a: "Each link is tied to one invitation, which is why candidates should keep it private and not forward it."
      },
      {
        q: "Can the same link be used twice?",
        a: "Each link belongs to one invitation. If a candidate needs another attempt, send a new invite, which reserves a fresh credit and draws new randomized questions."
      }
    ],
    related: [
      "/organizations/candidate-experience",
      "/organizations/csv-bulk-invites",
      "/organizations/no-show-credit-returns"
    ],
    cta: "organization",
    sourceNote: "/for-organizations, /privacy and /refund on myiqchecker.com"
  },
  {
    slug: "candidate-experience",
    title: "The candidate experience",
    metaTitle: "What Invited Candidates Experience, Step by Step",
    metaDescription: "What an invited candidate sees: a magic-link email, no sign-up, picture-based questions, automatic saving and a clear expectation of honest, solo work.",
    eyebrow: "Candidates",
    intro: "A smooth experience for candidates reflects well on your organization and helps produce a result that represents them fairly. Here is what an invited candidate goes through.",
    layout: "steps",
    steps: [
      {
        title: "Receive the email",
        text: "The candidate gets a magic-link invitation from the organization."
      },
      {
        title: "Open the link",
        text: "No account is needed; the link opens their assessment directly."
      },
      {
        title: "Prepare",
        text: "They find a quiet space with stable internet before starting."
      },
      {
        title: "Take the test",
        text: "Picture-based questions, with answers saved automatically as they go."
      },
      {
        title: "Finish",
        text: "The score and report are shared with the inviting organization."
      }
    ],
    sections: [
      {
        heading: "No sign-up barrier",
        paragraphs: [
          "Candidates invited by an organization do not need to create an account. Removing that step means fewer abandoned invitations and less confusion for people who may only take one test."
        ]
      },
      {
        heading: "Language-neutral questions",
        paragraphs: [
          "Questions are visual rather than text-heavy, covering pattern recognition, abstract reasoning, symmetry and visual sequencing. This reduces the extent to which reading ability in a particular language affects the result."
        ]
      },
      {
        heading: "Expectations of honest use",
        paragraphs: [
          "Candidates should work alone, use no outside aids and not record or share the questions. Switching tabs and idle time are tracked, so it is worth telling candidates this up front to avoid surprises."
        ]
      },
      {
        heading: "Being transparent with candidates",
        paragraphs: [
          "Let candidates know why you are asking them to take the test, how the result fits into your process and that their score and report will be shared with your organization. Clear communication builds trust and reduces anxiety."
        ]
      },
      {
        heading: "Supporting candidates who need adjustments",
        paragraphs: [
          "Some candidates may need reasonable adjustments, such as extra flexibility on timing for when they start, or an alternative arrangement altogether. Give candidates a contact person they can approach before beginning.",
          "Remember that the score includes a capped time bonus. If a candidate's circumstances affect speed, take that into account when reading their result rather than relying on the number alone.",
          "Consider the experience from the candidate's side: an unexpected email, an unfamiliar test, and uncertainty about how the result will be used. Each of these can raise anxiety, and anxiety can affect performance."
        ]
      },
      {
        heading: "Communicating before the test",
        paragraphs: [
          "A short, friendly message before the invite arrives sets the tone. Explain why you are asking for the assessment, roughly how it fits into your process and when you would like it completed.",
          "Include a named contact for questions or adjustment requests. Candidates who feel informed tend to approach the test calmly, which helps produce a result that reflects how they actually reason.",
          "After the test, let candidates know when they can expect to hear about next steps. Silence after an assessment is one of the most common complaints in any selection process, and a simple timeline avoids it."
        ]
      }
    ],
    faqs: [
      {
        q: "How long does the test take?",
        a: "The free sample test is 20 questions in 20 minutes. Tell candidates the expected time for the assessment you send so they can plan around it."
      },
      {
        q: "What should candidates do if their connection drops?",
        a: "Answers save automatically. Candidates should reconnect and continue; if a platform issue causes a failed test, the credit is restored automatically."
      },
      {
        q: "Can candidates practise first?",
        a: "The free sample test offers 20 picture-based questions in 20 minutes with no card needed, which shows the question style."
      },
      {
        q: "What if a candidate feels unwell on the day?",
        a: "Encourage them to wait until they feel ready within the completion window, since fatigue or stress can affect a single attempt."
      }
    ],
    related: [
      "/organizations/magic-link-invitations",
      "/organizations/candidate-privacy",
      "/how-it-works"
    ],
    cta: "organization",
    sourceNote: "/for-organizations, /privacy and /refund on myiqchecker.com and /how-it-works"
  },
  {
    slug: "branded-reports",
    title: "Reports with your organization's branding",
    metaTitle: "Org Reports Branded with Your Logo at No Extra Cost",
    metaDescription: "Organization reports carry your logo and colours at no extra cost, presenting each candidate's 10-page result in a format that matches your brand.",
    eyebrow: "Reports",
    intro: "Every report produced for your candidates carries your organization's logo and colours. Branding is included at no extra cost.",
    layout: "feature",
    keyPoints: [
      "Your logo and colours on every report",
      "No extra charge for branding",
      "Same 10-page structure as individual reports",
      "Full white-label is available for 500+ candidates via sales"
    ],
    sections: [
      {
        heading: "What is in each report",
        paragraphs: [
          "The 10-page report includes a cover, the overall IQ score, bell-curve placement and percentile, a sub-skill breakdown, a geographic benchmark and a written summary. Organization versions follow the same structure with your branding applied."
        ]
      },
      {
        heading: "Why branding matters",
        paragraphs: [
          "A consistent, branded document looks like part of your own process rather than a third-party add-on. That helps when results are shared internally or reviewed by colleagues who were not involved in setting up the assessment."
        ]
      },
      {
        heading: "Branding versus white-label",
        paragraphs: [
          "Standard branding adds your logo and colours. Fuller white-label arrangements are offered for programmes above 500 candidates through the sales team, alongside bespoke pricing and SSO."
        ]
      },
      {
        heading: "Sharing reports responsibly",
        paragraphs: [
          "Reports contain personal results. Share them only with people who need them for a legitimate purpose. When you need outside reviewers, external cohort viewers can see the score and report without personal data and without PDF download.",
          "Because every report follows the same structure, reviewers quickly learn where to find the bell curve, percentile and sub-skill bands, which reduces the temptation to focus on one number alone."
        ]
      },
      {
        heading: "Setting up your branding",
        paragraphs: [
          "Add your logo and colours when setting up the organization, ideally before the first invites go out, so that every report in a campaign looks the same. Use a clear, high-contrast logo that reads well on a printed page.",
          "Branding changes how a report looks, not what it says. The scoring, sub-skill bands and written summary are produced in the same standardized way for every candidate.",
          "A worked example: an HR team adds its logo and colours before a hiring round. Reports arrive in a consistent format, and the hiring panel reads each one in full, starting with the written summary before looking at the headline score."
        ]
      },
      {
        heading: "Reading a branded report",
        paragraphs: [
          "Branded reports are best read in full. The overall score sits alongside the bell-curve placement, percentile, sub-skill bands from 0 to 4 and a written summary, each of which adds context.",
          "Reviewers should remember that the report is informational and not a clinical assessment. It describes performance on picture-based reasoning tasks on one occasion, not a person's overall ability or future performance.",
          "Agree internally who receives reports and in what form. Keeping reports inside your organization's normal access controls, rather than forwarding them widely by email, protects candidates and keeps your process tidy."
        ]
      }
    ],
    faqs: [
      {
        q: "Does branding cost extra?",
        a: "No. Organization reports carry your logo and colours at no extra cost."
      },
      {
        q: "Can we remove MyIQChecker branding entirely?",
        a: "Fuller white-label arrangements are offered for programmes above 500 candidates through sales@myiqchecker.com."
      },
      {
        q: "Do branded reports expire?",
        a: "Report access never expires, so results remain available for later review in line with the stated retention periods."
      },
      {
        q: "What sections does the report include?",
        a: "A cover, overall IQ score, bell-curve placement and percentile, sub-skill breakdown, geographic benchmark and written summary."
      },
      {
        q: "Can candidates receive a branded report?",
        a: "Reports are shared with the inviting organization. Whether and how to share feedback with candidates is a decision for your own process."
      }
    ],
    related: [
      "/sample-report",
      "/organizations/external-cohort-viewers",
      "/organizations/enterprise"
    ],
    cta: "organization",
    sourceNote: "/for-organizations, /privacy and /refund on myiqchecker.com and /sample-report"
  },
  {
    slug: "owner-role",
    title: "The Owner role",
    metaTitle: "Owner Role: Billing, Settings and Members",
    metaDescription: "Owners control an organization's billing, settings and members on MyIQChecker, and are the identity used for organization-to-organization credit transfers.",
    eyebrow: "Roles",
    intro: "The Owner role holds the keys to an organization account: billing, settings and who is a member.",
    layout: "feature",
    keyPoints: [
      "Manages billing and credit purchases",
      "Controls organization settings",
      "Adds and removes members",
      "Credit transfers between organizations go by owner email"
    ],
    sections: [
      {
        heading: "What Owners are responsible for",
        paragraphs: [
          "Owners manage billing, which includes buying credits into the pool. They also control organization settings and decide who belongs to the organization as a member.",
          "Because the Owner role carries financial and access control, it is worth limiting it to the people who genuinely need it."
        ]
      },
      {
        heading: "Owners and transfers",
        paragraphs: [
          "Credit transfers between organizations are addressed by owner email. A transfer uses a token, carries no fee, can be refunded within 7 days and is returned if the receiving organization declines it."
        ]
      },
      {
        heading: "Good practice for Owners",
        paragraphs: [
          "Treat the Owner account the way you would treat any account with billing access.",
          "When a Staff member leaves, the Owner removes their access the same day. This small routine keeps billing, access and governance under clear, accountable control."
        ],
        bullets: [
          "Use a strong, unique password",
          "Review the member list regularly and remove people who have left",
          "Give day-to-day users the Staff role instead",
          "Check the audit log after significant changes"
        ]
      },
      {
        heading: "Continuity planning",
        paragraphs: [
          "If only one person holds the Owner role and they leave suddenly, billing and membership changes can stall. Plan how ownership would be handed over and who should be contacted in that situation.",
          "Keep a record of the Owner email used for the organization, since credit transfers from other organizations are addressed to it. Billing questions can be sent to billing@myiqchecker.com.",
          "A worked example: the Owner buys a pool, invites three Staff members and writes a one-page policy on how results are used. Each quarter, the Owner reviews the member list, checks credit usage and reads a sample of audit log entries."
        ]
      },
      {
        heading: "Owners and governance",
        paragraphs: [
          "Owners are often the natural point of accountability for how assessment is used across an organization. That makes the role a good home for responsibilities beyond billing, such as maintaining a written policy on when tests are used and who can see results.",
          "Owners can also coordinate periodic reviews: checking who has access, confirming that results are being shared appropriately and making sure scores are treated as one signal alongside human judgment.",
          "Documenting these responsibilities in a short note makes it easier to hand the role over cleanly if the Owner changes, and helps new members understand who to ask about policy questions."
        ]
      }
    ],
    faqs: [
      {
        q: "Can Staff members see billing?",
        a: "No. Billing access is limited to Owners. Staff work with candidates, cohorts and reports."
      },
      {
        q: "Can there be more than one Owner?",
        a: "Ask support@myiqchecker.com about ownership arrangements for your organization. Whatever the setup, keep billing access limited to the people who need it."
      },
      {
        q: "What can Owners do that Staff cannot?",
        a: "Owners manage billing, settings and members. Staff manage candidates, cohorts and reports without billing access."
      },
      {
        q: "Should the Owner review results too?",
        a: "That depends on your organization. Many Owners focus on governance and billing while Staff handle day-to-day review of reports."
      },
      {
        q: "What should a new Owner check first?",
        a: "Review the member list, the current credit pool, your branding settings and recent audit log entries, then read the organization's internal policy on using results."
      }
    ],
    related: [
      "/organizations/staff-role",
      "/organizations/audit-log",
      "/organizations/org-to-org-transfers"
    ],
    cta: "organization",
    sourceNote: "/for-organizations, /privacy and /refund on myiqchecker.com"
  },
  {
    slug: "staff-role",
    title: "The Staff role",
    metaTitle: "Staff Role: Candidates, Cohorts and Reports",
    metaDescription: "Staff members manage candidates, cohorts and reports in an organization account without access to billing, keeping day-to-day work separate from spending.",
    eyebrow: "Roles",
    intro: "The Staff role is designed for the people who run assessments day to day: inviting candidates, organizing cohorts and reviewing reports, without touching billing.",
    layout: "feature",
    keyPoints: [
      "Manage candidates and invitations",
      "Organize cohorts",
      "View and work with reports",
      "No billing access"
    ],
    sections: [
      {
        heading: "What Staff can do",
        paragraphs: [
          "Staff members handle the operational side of assessment. They can manage candidates, set up and work with cohorts and access reports. This covers most of what recruiters, coordinators or programme leads need."
        ]
      },
      {
        heading: "What Staff cannot do",
        paragraphs: [
          "Staff do not have billing access. Buying credits, managing payment details and other billing tasks sit with the Owner. Settings and membership are also Owner responsibilities."
        ]
      },
      {
        heading: "Why separate the roles",
        paragraphs: [
          "Separating everyday work from spending and access control follows the principle of least privilege: people get the access they need for their job and no more. It reduces the chance of accidental changes and makes accountability clearer.",
          "Combined with the audit log, role separation makes it easier to understand who did what across a busy team."
        ]
      },
      {
        heading: "Onboarding new Staff",
        paragraphs: [
          "When adding a Staff member, explain your organization's rules for sharing reports and handling candidate data. Tools are only as responsible as the people using them.",
          "When the pool runs low, they ask the Owner to buy more credits rather than looking for a workaround. Clear boundaries like this keep everyday work efficient and spending accountable."
        ]
      },
      {
        heading: "Working well as a Staff team",
        paragraphs: [
          "Agree on cohort naming conventions and on who is responsible for each campaign. Clear ownership prevents two people sending reminders to the same candidates or reviewing the same reports twice.",
          "When a Staff member changes jobs or leaves, ask the Owner to remove their access promptly. Reviewing the member list regularly is a simple, effective habit.",
          "A worked example: a Staff member runs a hiring campaign from start to finish. They create the cohort, upload the CSV, send reminders, read each report in full and write a short note for the hiring panel summarizing the result alongside other evidence."
        ]
      },
      {
        heading: "Handling results as Staff",
        paragraphs: [
          "Staff members are usually the people closest to candidates and reports, so they set the tone for responsible use. Read reports in full, note any circumstances that may have affected an attempt and avoid sharing results beyond the people who need them.",
          "When presenting results to hiring managers or programme leads, describe the score as one input. Pair it with interview notes, work samples or other evidence so that decisions remain with people who can weigh the whole picture.",
          "If a result surprises you, look first for practical explanations such as interruptions or connection problems before drawing conclusions, and record anything relevant alongside the report."
        ]
      }
    ],
    faqs: [
      {
        q: "Can Staff buy credits?",
        a: "No. Billing sits with the Owner. Staff can ask the Owner to top up the pool when a campaign needs more credits."
      },
      {
        q: "Can Staff add external viewers?",
        a: "Staff work with cohorts and reports. Check with your Owner on your organization's rules for external sharing before adding anyone from outside."
      },
      {
        q: "Can a Staff member become an Owner?",
        a: "Membership and roles are managed by the Owner. Contact support@myiqchecker.com if you need help changing roles."
      },
      {
        q: "Should Staff make final decisions from scores?",
        a: "No. Staff help gather and present evidence; decisions should be made by people weighing the full picture, with the score as one input."
      }
    ],
    related: [
      "/organizations/owner-role",
      "/organizations/activity-feed",
      "/organizations/security-for-organizations"
    ],
    cta: "organization",
    sourceNote: "/for-organizations, /privacy and /refund on myiqchecker.com"
  },
  {
    slug: "external-cohort-viewers",
    title: "External cohort viewers",
    metaTitle: "Share Cohort Results with External Viewers",
    metaDescription: "External cohort viewers can see scores and reports for a cohort without personal data or PDF downloads, and their access is revoked automatically.",
    eyebrow: "Sharing",
    intro: "Sometimes people outside your team need to see results, such as a hiring partner or programme reviewer. External cohort viewers give them limited, temporary access.",
    layout: "feature",
    keyPoints: [
      "Viewers see score and report only",
      "No personal data is shown",
      "No PDF download",
      "Access is revoked automatically"
    ],
    sections: [
      {
        heading: "What viewers can see",
        paragraphs: [
          "An external cohort viewer can see the score and report for candidates in a cohort. They cannot see personal data and cannot download PDFs. This lets outside reviewers contribute without receiving more information than they need."
        ]
      },
      {
        heading: "Automatic revocation",
        paragraphs: [
          "Access for external viewers is revoked automatically, so you do not have to remember to remove people once their review is complete. Time-limited access is a widely recommended practice for sharing sensitive information."
        ]
      },
      {
        heading: "When to use it",
        paragraphs: [
          "Viewers suit situations where a second opinion is useful but the reviewer should not handle candidates' identities."
        ],
        bullets: [
          "An external panel member reviewing a shortlist",
          "A client reviewing a cohort assessed by an agency",
          "A partner institution reviewing anonymized results"
        ]
      },
      {
        heading: "Responsible sharing",
        paragraphs: [
          "Even without personal data, results are about real people. Share only the cohorts that are relevant, and make sure viewers understand that scores are one signal and not a clinical assessment.",
          "Before adding a viewer, confirm with your Owner or policy that external sharing is appropriate for that cohort, and note the purpose and expected end of the review in your records."
        ]
      },
      {
        heading: "Briefing an external viewer",
        paragraphs: [
          "Before granting access, explain to the viewer what the score scale means: a mean of 100, a standard deviation of 15 and a capped time bonus. Point them to the science page if they want the full formula.",
          "Ask viewers not to copy results into other systems and to raise questions through you rather than contacting candidates directly. Clear expectations protect both candidates and your organization.",
          "A worked example: an organization wants an independent panel member to review a shortlist. Staff add the panel member as an external viewer for that cohort only. The reviewer sees scores and reports without personal data, comments through the usual channel, and access ends automatically."
        ]
      },
      {
        heading: "Governance for external sharing",
        paragraphs: [
          "Keep a simple record of who was given viewer access, for which cohort and why. Combined with the audit log, this makes it easy to answer questions later about who saw which results.",
          "Tell candidates in your invitation if results may be reviewed by people outside your organization. Even though viewers do not see personal data, transparency about the review process is good practice.",
          "Once a review is complete, ask the viewer to confirm they have finished. Even with automatic revocation, closing the loop explicitly is a good habit and keeps your records complete."
        ]
      }
    ],
    faqs: [
      {
        q: "Can a viewer download reports?",
        a: "No. External cohort viewers see the score and report on screen only, with no PDF download."
      },
      {
        q: "Do I need to remove viewers manually?",
        a: "No. Viewer access is revoked automatically."
      },
      {
        q: "Is viewer access suitable for sharing with candidates?",
        a: "Viewers are designed for outside reviewers. How you share feedback with candidates themselves is a separate decision for your process."
      },
      {
        q: "Can viewers see other cohorts?",
        a: "Viewer access is given for a cohort, so share only the cohort the reviewer actually needs."
      }
    ],
    related: [
      "/organizations/candidate-privacy",
      "/organizations/recruiters-and-agencies",
      "/organizations/branded-reports"
    ],
    cta: "organization",
    sourceNote: "/for-organizations, /privacy and /refund on myiqchecker.com"
  },
  {
    slug: "org-to-org-transfers",
    title: "Sending credits to another organization",
    metaTitle: "Organization-to-Organization Credit Transfers",
    metaDescription: "Owners can transfer credits to another organization by owner email. Transfers use a token, carry no fee, are refundable within 7 days and return if declined.",
    eyebrow: "Credits",
    intro: "Credits are not locked to the organization that bought them. Owners can send credits to another organization when that makes sense, for example between a parent company and a subsidiary or an agency and a client.",
    layout: "faq",
    keyPoints: [
      "Sent by owner email",
      "Token-based, no fee",
      "Refundable within 7 days",
      "Returned automatically if declined"
    ],
    sections: [
      {
        heading: "How transfers work",
        paragraphs: [
          "The sending Owner addresses the transfer to the receiving organization's owner email. The transfer uses a token, and there is no fee for sending credits.",
          "Transfers are useful when organizations work together but keep separate accounts, since each side keeps its own roles, cohorts, branding and audit records while credits move between them as needed."
        ]
      },
      {
        heading: "If something changes",
        paragraphs: [
          "A transfer can be refunded within 7 days. If the receiving organization declines it, the credits are returned to the sender.",
          "Both Owners can then confirm the outcome in their audit logs."
        ]
      },
      {
        heading: "Before you send",
        paragraphs: [
          "Confirm the recipient's owner email directly with them, ideally through a channel other than the one you are reviewing, and record the reason for the transfer internally. Transfers also appear in your audit records.",
          "The client's Owner, expecting the transfer, accepts it, and the credits join the client's pool, where they never expire.",
          "If the transfer is part of a wider handover, share any useful context with the receiving Owner, such as which roles or campaigns the credits were intended for and any internal guidance on responsible use."
        ]
      },
      {
        heading: "Common reasons to transfer",
        paragraphs: [
          "Transfers suit situations where assessment moves between organizations, for example when an agency hands a programme back to a client, or when one part of a group has spare credits another part needs.",
          "Transferred credits behave like any other pool credits for the receiving organization. Keeping a brief internal note of why each transfer was made helps later reviews of the audit log.",
          "A worked example: an agency has run assessments for a client, and the client now wants to continue in-house. The agency's Owner confirms the client's owner email by phone, sends the remaining credits by transfer and notes the reason in internal records."
        ]
      },
      {
        heading: "Transfers and governance",
        paragraphs: [
          "Because transfers move value between organizations, agree internally who may approve them. Many teams require a second person to confirm the recipient's owner email and the number of credits before the Owner sends a transfer.",
          "On the receiving side, the Owner should check that the transfer was expected before accepting it. If it was not, declining returns the credits to the sender, which is the safest response to anything unexpected.",
          "Record each transfer in your own records with the approver, the recipient and the reason. Together with the audit log, this gives a clear account of where credits went if questions arise later."
        ]
      }
    ],
    faqs: [
      {
        q: "Who can send a transfer?",
        a: "Transfers are handled by the organization Owner, since they relate to billing and credits."
      },
      {
        q: "Is there a fee?",
        a: "No. Organization-to-organization transfers have no fee."
      },
      {
        q: "What if I send credits to the wrong organization?",
        a: "Transfers are refundable within 7 days. Contact support@myiqchecker.com if you need help."
      },
      {
        q: "What happens if the recipient declines?",
        a: "Declined transfers are returned to the sending organization."
      },
      {
        q: "Do transferred credits expire?",
        a: "No. Organization credits never expire, including credits received by transfer."
      }
    ],
    related: [
      "/organizations/credit-pools",
      "/organizations/owner-role",
      "/refund-policy"
    ],
    cta: "organization",
    sourceNote: "/for-organizations, /privacy and /refund on myiqchecker.com"
  },
  {
    slug: "audit-log",
    title: "The organization audit log",
    metaTitle: "Audit Log for Organization Accountability",
    metaDescription: "The audit log records actions taken in your organization account, helping Owners review changes and keep accountability clear across the team.",
    eyebrow: "Oversight",
    intro: "An audit log is a record of actions taken in your organization account. It answers the question every administrator eventually asks: who changed this, and when?",
    layout: "article",
    keyPoints: [
      "A record of actions in your organization",
      "Supports accountability across roles",
      "Useful after billing or membership changes",
      "Complements the day-to-day activity feed"
    ],
    sections: [
      {
        heading: "Why audit logs matter",
        paragraphs: [
          "In any shared system, mistakes and disputes happen. An audit log provides a trail that can be reviewed calmly after the fact, instead of relying on memory. It is a standard control in software that handles personal data or money."
        ]
      },
      {
        heading: "How to use it well",
        paragraphs: [
          "Audit logs are most valuable when someone actually looks at them. Owners may want to review the log at regular intervals and after notable events."
        ],
        bullets: [
          "After members are added or removed",
          "After credit purchases or transfers",
          "When a candidate or colleague raises a question about a result",
          "As part of internal compliance reviews"
        ]
      },
      {
        heading: "Audit log versus activity feed",
        paragraphs: [
          "The activity feed is a quick view of recent events for day-to-day awareness. The audit log is the place to investigate. Both are available to organizations."
        ]
      },
      {
        heading: "Part of a wider approach",
        paragraphs: [
          "An audit log works best alongside clear roles, careful sharing and good password hygiene. Security questions can be sent to security@myiqchecker.com.",
          "Because logs are retained for 30 days, the Owner also keeps a brief written note of the review in internal records.",
          "Agree in advance which events always trigger a review, such as new Owners or large credit movements, so that checks happen reliably rather than only when someone remembers."
        ]
      },
      {
        heading: "Responding to a query with the log",
        paragraphs: [
          "When a candidate or colleague questions what happened, start with the facts in the log: who acted, what changed and when. A calm, documented answer resolves most disputes quickly.",
          "If the log suggests unauthorized access, change passwords, review members and report the issue to security@myiqchecker.com. Note that system logs are retained for 30 days, so investigate promptly.",
          "A worked example: a candidate asks who viewed their report. The Owner checks the audit log for actions relating to that cohort, confirms which team members were involved and replies with a clear, factual answer."
        ]
      },
      {
        heading: "Building review into governance",
        paragraphs: [
          "A log only helps if someone is responsible for it. Name a person, often the Owner, who reviews it on a set schedule and after notable events, and record what was checked.",
          "Use the review to confirm that access matches current roles, that credit movements match approved plans and that results were shared appropriately. Over time, these short reviews build confidence that assessment is being handled responsibly.",
          "Keep notes from each review in a simple shared document. Those notes become valuable evidence of good governance if your organization is ever asked how assessment data is controlled."
        ]
      }
    ],
    faqs: [
      {
        q: "Who can see the audit log?",
        a: "Ask support@myiqchecker.com for details for your organization. In general, oversight tools are most useful in the hands of the people accountable for the account."
      },
      {
        q: "How long are logs kept?",
        a: "The privacy policy states that logs are retained for 30 days, so review anything important promptly."
      },
      {
        q: "Should we export or copy log entries?",
        a: "If your governance requires records beyond the 30-day log retention, keep a written summary of reviews in your own systems, following your data policies."
      }
    ],
    related: [
      "/organizations/activity-feed",
      "/organizations/security-for-organizations",
      "/organizations/owner-role"
    ],
    cta: "organization",
    sourceNote: "/for-organizations, /privacy and /refund on myiqchecker.com"
  },
  {
    slug: "activity-feed",
    title: "The activity feed",
    metaTitle: "Activity Feed for Day-to-Day Team Awareness",
    metaDescription: "The organization activity feed shows recent events in your account so the whole team can see what is happening with invites, candidates and credits.",
    eyebrow: "Oversight",
    intro: "The activity feed gives your team a running view of what is happening in the organization account, so nobody has to ask around to find out where a campaign stands.",
    layout: "feature",
    keyPoints: [
      "A running view of recent events",
      "Helps teams coordinate without extra meetings",
      "Pairs with the audit log for deeper review",
      "Useful for spotting stalled campaigns"
    ],
    sections: [
      {
        heading: "Shared awareness",
        paragraphs: [
          "When several Staff members work on the same hiring round or programme, it is easy to duplicate effort. A shared feed of recent events reduces that risk by showing everyone the same picture."
        ]
      },
      {
        heading: "Everyday uses",
        paragraphs: [
          "Teams typically glance at the feed at the start of the day or before a review meeting."
        ],
        bullets: [
          "Seeing which candidates have recently finished",
          "Noticing that a batch of invites has gone out",
          "Spotting credit movements, such as returns or transfers"
        ]
      },
      {
        heading: "When to switch to the audit log",
        paragraphs: [
          "The feed is designed for quick awareness. If you need to investigate a particular change, the audit log is the better tool, because it is intended as a record for review."
        ]
      },
      {
        heading: "Keep it meaningful",
        paragraphs: [
          "An activity feed is most useful when your team works in clearly named cohorts. Consistent naming makes events easier to read at a glance.",
          "By midweek, completions resume. A quick glance at the feed caught the issue days earlier than it would otherwise have surfaced."
        ]
      },
      {
        heading: "Using the feed in team routines",
        paragraphs: [
          "A short weekly review of recent activity can replace status emails. One person summarizes what has moved, which cohorts are complete and where reminders are needed.",
          "The feed is not a substitute for reading reports properly. Use it to decide where attention is needed, then open the relevant candidates for a careful review.",
          "A worked example: on Monday, a Staff lead scans the feed and sees that one cohort has had no completions since invites went out. They check the invite list, discover an outdated deadline in the instructions and send a corrected reminder."
        ]
      },
      {
        heading: "Spotting problems early",
        paragraphs: [
          "The feed can reveal issues before they grow. A batch of invites with no completions after a few days might point to a problem with email delivery, an unclear instruction or a deadline that clashes with other commitments.",
          "When something looks off, check the invite list and your instructions first, then send a short, clear reminder. If a technical problem is suspected, contact support@myiqchecker.com; a failed test caused by a platform issue restores the credit automatically.",
          "Over time, patterns in the feed also show which instructions and reminder timings work best for your candidates, which helps you improve future campaigns."
        ]
      }
    ],
    faqs: [
      {
        q: "Is the activity feed the same as the audit log?",
        a: "No. The feed gives quick, day-to-day awareness of recent events, while the audit log is intended as a record for investigation and review."
      },
      {
        q: "Who can see the activity feed?",
        a: "The feed is part of the organization workspace used by your team. Contact support@myiqchecker.com for details about access in your account."
      },
      {
        q: "Does the feed show candidate answers?",
        a: "The feed is for awareness of recent events such as invites and completions. Results are reviewed in each candidate's report."
      },
      {
        q: "How often should we check the feed?",
        a: "Many teams glance at it daily during an active campaign and weekly otherwise. Adjust to the size and pace of your campaigns."
      }
    ],
    related: [
      "/organizations/audit-log",
      "/organizations/tracking-candidate-completion",
      "/organizations/staff-role"
    ],
    cta: "organization",
    sourceNote: "/for-organizations, /privacy and /refund on myiqchecker.com"
  },
  {
    slug: "tracking-candidate-completion",
    title: "Tracking candidate completion",
    metaTitle: "Tracking Who Has Completed Their Assessment",
    metaDescription: "Follow which invited candidates have finished their test, plan reminders, and understand how untaken invites return their credit after 8 days.",
    eyebrow: "Workflow",
    intro: "Once invites are out, the practical question becomes who has finished and who has not. Keeping track helps you plan reminders and decisions without chasing people unnecessarily.",
    layout: "steps",
    steps: [
      {
        title: "Set a window",
        text: "Tell candidates when you would like the test completed, within the 8-day reservation period."
      },
      {
        title: "Check progress",
        text: "Use your organization dashboard and activity feed to see who has finished."
      },
      {
        title: "Send a reminder",
        text: "A short, polite reminder midway through often helps."
      },
      {
        title: "Review results",
        text: "Open reports for completed candidates as they arrive."
      },
      {
        title: "Close the round",
        text: "Untaken reservations return to the pool automatically after 8 days."
      }
    ],
    sections: [
      {
        heading: "Why completion tracking matters",
        paragraphs: [
          "A campaign is only as useful as the number of people who complete it. Knowing your completion status lets you decide whether to wait, remind or move ahead with the information you have."
        ]
      },
      {
        heading: "Writing a good reminder",
        paragraphs: [
          "Keep reminders short and supportive. Restate the deadline, remind candidates that no account is needed and suggest they choose a quiet time with stable internet."
        ]
      },
      {
        heading: "Treat non-completion fairly",
        paragraphs: [
          "People miss emails for many reasons. Before drawing conclusions, consider whether the invite reached them, whether they had time, and whether they need an accommodation. Non-completion is not a reasoning score.",
          "Candidates who missed the window are contacted once to check whether something went wrong, and any who still wish to take part can be re-invited."
        ]
      },
      {
        heading: "Interpreting partial completion",
        paragraphs: [
          "If most of a cohort has finished but a few have not, decide whether to wait for them or proceed. Proceeding without some candidates is fine as long as missing results are not counted against them.",
          "Record your decision so the process is consistent across campaigns. Consistency is one of the simplest ways to make an assessment process fairer.",
          "A worked example: a campaign sends invites on a Monday with a Friday deadline. On Wednesday, Staff send one friendly reminder to those who have not started. By Friday most have finished, and the panel proceeds with the results available, noting who did not take part."
        ]
      },
      {
        heading: "Designing a fair completion window",
        paragraphs: [
          "Choose a window that gives candidates a realistic chance to find a quiet time, taking into account time zones, working hours and holidays. Stating the deadline clearly in the invitation reduces uncertainty.",
          "Apply the same window and reminder schedule to everyone in a cohort. If you extend the deadline for one candidate for a good reason, consider whether the same flexibility should be offered to others in similar situations.",
          "Write the window and reminder schedule into your process notes so that every campaign follows the same pattern, regardless of which Staff member runs it."
        ]
      }
    ],
    faqs: [
      {
        q: "What happens to the credit if someone never starts?",
        a: "If the test is not taken within 8 days, the reserved credit returns to your pool automatically."
      },
      {
        q: "Should a late completion count against a candidate?",
        a: "Timeliness and reasoning are different things. Decide in advance how late completions are handled and apply that rule consistently."
      },
      {
        q: "How often should we send reminders?",
        a: "One clear reminder midway through the window is often enough. Too many messages can feel like pressure and add to test anxiety."
      },
      {
        q: "Can we extend a deadline?",
        a: "You can set your own completion window. Remember that reserved credits for untaken tests return to the pool after 8 days, after which a new invite is needed."
      }
    ],
    related: [
      "/organizations/no-show-credit-returns",
      "/organizations/activity-feed",
      "/organizations/magic-link-invitations"
    ],
    cta: "organization",
    sourceNote: "/for-organizations, /privacy and /refund on myiqchecker.com"
  },
  {
    slug: "no-show-credit-returns",
    title: "Automatic credit returns for no-shows",
    metaTitle: "No-Show Credits Return to the Pool After 8 Days",
    metaDescription: "If an invited candidate does not take the test within 8 days, the reserved credit returns to your organization pool automatically, with no action needed.",
    eyebrow: "Credits",
    intro: "Not every invited candidate will take the test. When that happens, you do not lose the credit: it returns to your pool automatically after 8 days.",
    layout: "faq",
    keyPoints: [
      "Each invite reserves one credit",
      "Untaken after 8 days: the credit returns",
      "No manual request needed",
      "Platform failures also restore credits automatically"
    ],
    sections: [
      {
        heading: "How reservations work",
        paragraphs: [
          "When you invite a candidate, one credit is reserved for them so that it is available when they start. If they complete the test, the credit is consumed."
        ]
      },
      {
        heading: "The 8-day rule",
        paragraphs: [
          "If the candidate has not taken the test within 8 days, the reservation ends and the credit goes back into your pool. You can then use it for another candidate. The refund policy also states that reserved-but-untaken credits return after 8 days."
        ]
      },
      {
        heading: "Planning around it",
        paragraphs: [
          "Because untaken credits come back, you can invite generously without worrying that every ignored email costs you. It still helps to set a clear completion window so campaigns do not drift.",
          "The process costs no extra credits for the missed invites, and every candidate is treated the same way.",
          "Keep a neutral note of who did not complete in your campaign records. This keeps follow-ups consistent and makes clear that non-completion was not treated as a reflection of anyone's ability."
        ]
      },
      {
        heading: "Re-inviting after a return",
        paragraphs: [
          "If a candidate who missed the window still wants to take the test, you can send a new invite. That reserves a fresh credit, with the same 8-day window.",
          "Before re-inviting, check that the original email reached the right address and ask whether anything prevented them from starting. A short check often avoids a second missed invitation.",
          "A worked example: a cohort of applicants is invited, and a few never open the email. After 8 days, their reserved credits return to the pool. Staff send one neutral follow-up asking whether they are still interested, and re-invite anyone who replies."
        ]
      },
      {
        heading: "Talking to candidates who did not start",
        paragraphs: [
          "A missed invitation is rarely a sign of disinterest. Emails get filtered, schedules change and some people feel anxious about tests. A brief, neutral follow-up message asking whether they still want to take part is usually enough.",
          "Avoid treating a no-show as evidence about the candidate's ability. If your process needs a decision without a result, base it on the other information you have and record why.",
          "Consistency matters here too. Apply the same approach to every candidate who misses the window, so that no one is treated differently because of who happened to follow up."
        ]
      }
    ],
    faqs: [
      {
        q: "Do I need to cancel an invite to get the credit back?",
        a: "No. The reserved credit returns automatically after 8 days if the test has not been taken."
      },
      {
        q: "What if a test fails partway because of a technical problem?",
        a: "A failed test or platform issue restores the credit automatically."
      },
      {
        q: "Can a returned credit expire?",
        a: "No. Organization credits never expire."
      },
      {
        q: "Can we see which credits came back?",
        a: "Credit movements such as returns are visible in your organization's records, including the activity feed and audit log."
      },
      {
        q: "Is the 8-day period the same for every invite?",
        a: "Yes. Reserved credits for untaken tests return to the pool after 8 days, as stated in the refund policy."
      }
    ],
    related: [
      "/organizations/credit-pools",
      "/organizations/tracking-candidate-completion",
      "/refund-policy"
    ],
    cta: "organization",
    sourceNote: "/for-organizations, /privacy and /refund on myiqchecker.com"
  },
  {
    slug: "comparing-candidates-fairly",
    title: "Comparing candidates fairly",
    metaTitle: "Comparing Candidates Fairly with Normalized Scores",
    metaDescription: "Why normalized scores make candidate comparisons more consistent, and the responsible-use limits you should apply before comparing any two people.",
    eyebrow: "Responsible use",
    intro: "Because every candidate's result is placed on the same normalized scale, scores can be compared on an apples-to-apples basis. That consistency is useful, but it is not the same as a complete picture of a person.",
    layout: "article",
    keyPoints: [
      "All scores use mean 100 and SD 15",
      "The scoring formula is published",
      "Small score gaps are not meaningful on their own",
      "Combine scores with other evidence"
    ],
    sections: [
      {
        heading: "What normalization gives you",
        paragraphs: [
          "Every attempt is scored with the same published formula and placed on a scale with a mean of 100 and a standard deviation of 15, bounded between 40 and 200, with a capped time bonus. Norms are refreshed every quarter. This means two candidates' results are expressed in the same units."
        ]
      },
      {
        heading: "What it does not give you",
        paragraphs: [
          "A common scale does not remove measurement error. Any single test score carries some uncertainty, and a candidate's result can be affected by fatigue, stress or a poor connection. Small differences between two people are therefore not good grounds for choosing one over the other.",
          "Scores also leave out much of what matters at work or in study: creativity, social skills, motivation and domain knowledge."
        ]
      },
      {
        heading: "Responsible comparison",
        paragraphs: [
          "Use scores to inform, not to rank mechanically.",
          "Recording the reasoning behind each decision also helps you spot inconsistencies across panels over time."
        ],
        bullets: [
          "Compare candidates for the same role under similar conditions",
          "Look at sub-skill bands as context, not verdicts",
          "Avoid hard cut-offs that ignore other evidence",
          "Watch for patterns that could disadvantage particular groups, and follow applicable employment law"
        ]
      },
      {
        heading: "Fairness in item design",
        paragraphs: [
          "Items flagged in fairness reviews across regions and languages are retired, and questions are picture-based. These steps aim to reduce bias, but no test is perfectly free of it, which is another reason to keep people in charge of decisions.",
          "A worked example: two finalists score a few points apart. Rather than choosing the higher score, the panel notes that the difference is within normal variation and decides based on interviews, work samples and references, with the reports as supporting context.",
          "Panels that agree in advance how much weight the assessment carries find these moments much easier to handle consistently."
        ]
      },
      {
        heading: "Look at the whole report",
        paragraphs: [
          "The report includes more than a single number: bell-curve placement, percentile, sub-skill bands and a written summary. Reading the whole report gives a fuller sense of performance than comparing headline scores.",
          "Where candidates' circumstances differed, for example a poor connection or an unusually stressful day, note that alongside the result. Context is part of a fair comparison.",
          "Finally, keep a record of how comparisons were made and which other evidence was considered, so your decisions can be explained to candidates or reviewers if asked."
        ]
      }
    ],
    faqs: [
      {
        q: "Is a higher score always better for a role?",
        a: "Not necessarily. Reasoning is only one of many qualities that matter, and the right candidate depends on the whole picture."
      },
      {
        q: "Should we set a minimum score?",
        a: "Hard cut-offs ignore measurement error and other evidence. If you use any threshold, keep a human review of candidates near it."
      },
      {
        q: "Are scores comparable between quarters?",
        a: "Norms are refreshed every quarter and the same published formula is used for every attempt. As with any comparison, treat small differences with caution."
      }
    ],
    related: [
      "/science",
      "/organizations/recruitment-workflow",
      "/organizations/multi-region-hiring"
    ],
    cta: "learn",
    sourceNote: "/science and /for-organizations on myiqchecker.com, plus educational guidance"
  },
  {
    slug: "recruitment-workflow",
    title: "Fitting an IQ test into your recruitment workflow",
    metaTitle: "Where a Reasoning Test Fits in Recruitment",
    metaDescription: "A practical outline for placing a reasoning assessment in a hiring process, keeping human decision-making central and treating the score as one signal.",
    eyebrow: "Recruitment",
    intro: "A reasoning test can add a consistent data point to hiring. The key is to place it thoughtfully and make sure people, not scores, make the decisions.",
    layout: "steps",
    steps: [
      {
        title: "Define the role",
        text: "Decide whether reasoning ability is genuinely relevant to the job."
      },
      {
        title: "Choose the stage",
        text: "Pick where in the process the assessment adds value without excessive burden."
      },
      {
        title: "Invite candidates",
        text: "Send magic-link invites, with a clear explanation of purpose."
      },
      {
        title: "Review in context",
        text: "Read results alongside interviews, work samples and references."
      },
      {
        title: "Decide as people",
        text: "Hiring managers make the decision; the score is one input."
      }
    ],
    sections: [
      {
        heading: "Start with relevance",
        paragraphs: [
          "Before adding any assessment, ask whether the skill it measures matters for the role. Using tests without a clear link to the job can be unfair to candidates and may create legal risk in some jurisdictions."
        ]
      },
      {
        heading: "The score is one signal",
        paragraphs: [
          "MyIQChecker produces a score and a report; it does not make hiring decisions. IQ does not measure creativity, social skills, motivation or domain knowledge, and the report is not a clinical assessment. A structured interview and relevant work samples remain essential."
        ]
      },
      {
        heading: "Be transparent",
        paragraphs: [
          "Tell candidates that results are shared with your organization and how they will be used. Offer a contact for questions and consider reasonable adjustments for candidates who need them."
        ]
      },
      {
        heading: "Review your process",
        paragraphs: [
          "After a hiring round, look back at how the assessment was used. Did it help? Did it create barriers for anyone? Adjust the stage, the explanation or the weight it carries accordingly.",
          "After the round, the team reviews whether the assessment helped and whether any candidates faced barriers, and adjusts for next time."
        ]
      },
      {
        heading: "Documenting your approach",
        paragraphs: [
          "Write a short description of how the assessment is used in each hiring process: the stage, who reviews results and the weight they carry. This makes the process easier to explain to candidates and auditors.",
          "Keep the description up to date as roles change. A clearly documented, consistently applied process is a cornerstone of fair recruitment.",
          "A worked example: a team adds the assessment after an initial application screen and before interviews. Candidates are told why, results are read by the panel alongside the application, and interviewers explore problem-solving with structured questions."
        ]
      },
      {
        heading: "Monitoring fairness over time",
        paragraphs: [
          "After several hiring rounds, look at how candidates moved through each stage. If people from particular groups consistently drop out at the assessment stage, investigate whether instructions, timing or access could be the cause.",
          "Bring in your legal or HR advisers when reviewing outcomes, since employment rules differ by country. Changes might include clearer communication, more flexible windows or giving the score less weight.",
          "Share what you learn with everyone involved in hiring, so improvements become part of the standard process rather than depending on one person's memory."
        ]
      }
    ],
    faqs: [
      {
        q: "Can the platform decide who to hire?",
        a: "No. MyIQChecker provides scores and reports. Hiring decisions stay with people."
      },
      {
        q: "When is the best stage to test?",
        a: "That depends on your process. Testing should come at a point where the result adds information without putting an unreasonable burden on candidates."
      },
      {
        q: "Should every role use the assessment?",
        a: "Only where reasoning ability is genuinely relevant to the work. Applying it everywhere by default can add burden without improving decisions."
      }
    ],
    related: [
      "/organizations/comparing-candidates-fairly",
      "/organizations/candidate-assessment",
      "/organizations/hr-teams"
    ],
    cta: "organization",
    sourceNote: "educational, with product facts from /for-organizations"
  },
  {
    slug: "hr-teams",
    title: "For HR teams",
    metaTitle: "Cognitive Assessment Tools for HR Teams",
    metaDescription: "How HR teams can run consistent, picture-based reasoning assessments with pooled credits, role-based access, branded reports and an audit trail.",
    eyebrow: "Audiences",
    intro: "HR teams need tools that are consistent, accountable and simple to administer across many hiring managers. The organization features are built with those needs in mind.",
    layout: "feature",
    keyPoints: [
      "One pool of credits for many teams",
      "Owner and Staff roles separate billing from daily work",
      "Audit log and activity feed for accountability",
      "Branded reports at no extra cost"
    ],
    sections: [
      {
        heading: "Central budget, distributed use",
        paragraphs: [
          "HR can hold a single credit pool and split it across roles, teams or campaigns. Credits never expire, and reserved credits for untaken tests return after 8 days."
        ]
      },
      {
        heading: "Access that matches responsibility",
        paragraphs: [
          "Owners manage billing, settings and members, while Staff manage candidates, cohorts and reports without billing access. This makes it straightforward to give recruiters or coordinators what they need."
        ]
      },
      {
        heading: "Accountability and records",
        paragraphs: [
          "The audit log and activity feed help HR answer questions about who invited whom and when. That record supports internal reviews and helps resolve candidate queries."
        ]
      },
      {
        heading: "Policy and responsible use",
        paragraphs: [
          "HR teams are often responsible for making sure assessments are used fairly. Write a short internal guideline covering when the test is used, who sees results and how much weight they carry, and make clear the score supports rather than replaces human judgment.",
          "Twice a year, HR reviews access, credit usage and candidate feedback, then updates the policy where needed.",
          "Sharing a summary of each review with hiring managers keeps everyone aligned on how assessment is used."
        ]
      },
      {
        heading: "Supporting hiring managers",
        paragraphs: [
          "Many hiring managers have not used reasoning tests before. A brief internal guide explaining the score scale, the sub-skills and the limits of any single test helps them read reports sensibly.",
          "Encourage managers to bring questions to HR rather than drawing conclusions on their own. That keeps interpretation consistent across the organization.",
          "A worked example: HR holds the pool, gives recruiters Staff access and publishes a short policy. Hiring managers receive branded reports with a note reminding them that the score is one signal."
        ]
      },
      {
        heading: "Writing an internal policy",
        paragraphs: [
          "A one-page policy goes a long way. Cover the purpose of the assessment, which roles use it, who can view results, how long your organization keeps copies and how candidates can ask questions.",
          "Include a clear statement that scores are one signal and that decisions are made by people. Revisit the policy at least once a year, or whenever your use of the assessment changes.",
          "Make the policy easy to find, for example in the same place as your other hiring guidance, and point new Staff members to it during their onboarding."
        ]
      }
    ],
    faqs: [
      {
        q: "Does MyIQChecker connect to our HR software?",
        a: "Ask the sales team about technical options for your organization. This page does not cover integrations."
      },
      {
        q: "Can we split credits between departments?",
        a: "Yes. Pool credits can be split across roles, teams or campaigns."
      },
      {
        q: "Can HR limit who sees results?",
        a: "Yes. Use Owner and Staff roles thoughtfully, and use external cohort viewers when outside reviewers need access without personal data."
      },
      {
        q: "Is the report a clinical assessment?",
        a: "No. Reports are informational and are not a clinical assessment. IQ is one signal among many."
      },
      {
        q: "How should HR handle a candidate complaint about the test?",
        a: "Listen, check the audit log and campaign records, explain how the result was used and consider whether a fresh attempt or alternative evidence is appropriate."
      }
    ],
    related: [
      "/for-organizations",
      "/organizations/recruitment-workflow",
      "/organizations/employee-development"
    ],
    cta: "organization",
    sourceNote: "/for-organizations, /privacy and /refund on myiqchecker.com"
  },
  {
    slug: "recruiters-and-agencies",
    title: "For recruiters and agencies",
    metaTitle: "Candidate Assessment for Recruiters and Agencies",
    metaDescription: "Recruiters and agencies can invite candidates in bulk, organize cohorts per client, share results through external viewers and move credits by transfer.",
    eyebrow: "Audiences",
    intro: "Recruiters juggle many roles and many clients. Bulk invites, cohorts and controlled sharing help keep each search organized.",
    layout: "feature",
    keyPoints: [
      "Organize candidates into cohorts per client or role",
      "Bulk invites with no candidate sign-up",
      "External cohort viewers for client review",
      "Credit transfers between organizations by owner email"
    ],
    sections: [
      {
        heading: "One cohort per search",
        paragraphs: [
          "Grouping candidates into cohorts keeps each client's search separate. Staff members can manage invitations and reports for each cohort without mixing results.",
          "Recruiters can also use the activity feed to see at a glance which shortlisted candidates have completed the assessment, which makes progress updates to clients quicker and more accurate."
        ]
      },
      {
        heading: "Sharing with clients",
        paragraphs: [
          "External cohort viewers let a client see scores and reports for a cohort without personal data and without PDF downloads. Access is revoked automatically, so shared views do not linger after a search closes."
        ]
      },
      {
        heading: "Moving credits",
        paragraphs: [
          "If a client organization wants to run assessments itself, credits can move between organizations by owner email. Transfers have no fee, use a token, are refundable within 7 days and are returned if declined."
        ]
      },
      {
        heading: "Representing results honestly",
        paragraphs: [
          "When presenting candidates to clients, describe scores accurately: a standardized reasoning result that is one signal among many. Avoid presenting a score as a guarantee of performance.",
          "The agency's recommendation to each client combines interviews, references and the assessment, and explains clearly how each was weighed."
        ]
      },
      {
        heading: "Keeping clients and candidates informed",
        paragraphs: [
          "Tell candidates which organization will see their result. When an agency invites a candidate, the score and report are shared with that inviting organization, so be clear about any onward sharing with clients.",
          "With clients, agree up front how results will be presented and how much they should count. Writing this into your engagement avoids misunderstandings later.",
          "A worked example: an agency running searches for two clients creates a cohort for each. Shortlisted candidates are invited by CSV, completions are tracked in the activity feed, and each client reviews its cohort through external viewer access."
        ]
      },
      {
        heading: "A workflow for agencies",
        paragraphs: [
          "A typical agency workflow is to create a cohort per client search, invite shortlisted candidates by CSV, track completion in the activity feed and share the cohort with the client through an external viewer once results are in.",
          "Throughout, keep the client's decision-makers informed about what the score measures and its limits. Recommending a candidate should rest on the full set of evidence you have gathered, with the assessment as one supporting element.",
          "Keeping a short note of how the assessment influenced each recommendation also helps if a client or candidate later asks how a decision was reached."
        ]
      }
    ],
    faqs: [
      {
        q: "Can clients see candidate names through viewer access?",
        a: "No. External cohort viewers see score and report only, with no personal data."
      },
      {
        q: "Are there fees for sending credits to a client organization?",
        a: "No. Organization-to-organization transfers have no fee."
      },
      {
        q: "Can we brand reports for our agency?",
        a: "Reports carry your organization's logo and colours at no extra cost."
      },
      {
        q: "What if a client declines a credit transfer?",
        a: "Declined transfers are returned to the sending organization, and transfers are refundable within 7 days."
      },
      {
        q: "Should agencies share scores with candidates?",
        a: "Agree this with clients in advance. Whatever you decide, tell candidates up front who will see their result."
      }
    ],
    related: [
      "/organizations/external-cohort-viewers",
      "/organizations/org-to-org-transfers",
      "/organizations/comparing-candidates-fairly"
    ],
    cta: "organization",
    sourceNote: "/for-organizations, /privacy and /refund on myiqchecker.com"
  },
  {
    slug: "educators",
    title: "For educators",
    metaTitle: "Reasoning Assessments for Educators and Programmes",
    metaDescription: "How educators and programme leaders can use organization tools to invite adult participants, review standardized results and share responsibly.",
    eyebrow: "Audiences",
    intro: "The organization offering is described as built for HR, recruiters and educators. For educators, the same tools support inviting groups, reviewing results and keeping a clear record.",
    layout: "article",
    keyPoints: [
      "Invite a group by CSV with magic links",
      "Picture-based, language-neutral questions",
      "Branded reports and cohort organization",
      "Age rules: minimum 13, under-18s need parental consent"
    ],
    sections: [
      {
        heading: "Using the organization tools in education",
        paragraphs: [
          "Programme leaders can organize participants into cohorts, invite them in bulk and review standardized reports. The same credit pool, roles and audit features apply as for any other organization."
        ]
      },
      {
        heading: "Age and consent",
        paragraphs: [
          "The minimum age is 13, and under-18s need parental consent. Check your own institution's policies too, and be especially careful about how results for younger people are discussed and stored."
        ]
      },
      {
        heading: "Framing results for learners",
        paragraphs: [
          "Reasoning scores can feel personal. Present results as a snapshot of performance on a specific set of visual puzzles, not a fixed measure of ability or a prediction of future success. Emphasize that effort, learning and many other qualities matter."
        ]
      },
      {
        heading: "Not a clinical tool",
        paragraphs: [
          "Reports are informational and are not a clinical or diagnostic assessment. They should not be used to identify learning differences or make placement decisions on their own; those require qualified professionals.",
          "Participants who prefer not to take part should be able to decline without any consequence for their course.",
          "Educators should also agree who can view results and keep that group as small as practical."
        ]
      },
      {
        heading: "Practical setup for a group",
        paragraphs: [
          "Create one cohort per class, course or intake so results stay organized. Staff roles let teaching assistants or coordinators manage invitations without having billing access.",
          "Give participants a clear time window and remind them to find a quiet place with a stable connection. Answers save automatically, which helps if a short interruption occurs.",
          "A worked example: an adult education programme invites a new cohort to an optional reasoning exercise at the start of a course. Results are discussed privately and used only to prompt conversation about study approaches, never to sort or exclude participants."
        ]
      },
      {
        heading: "Communicating with participants and families",
        paragraphs: [
          "Explain to participants, and to parents or guardians where relevant, why the assessment is being used, who will see results and how they will be discussed. Avoid framing it as a test that can be passed or failed.",
          "Results can be emotionally significant, so share them privately and with context. Encourage participants to see the outcome as one snapshot, influenced by things like rest and focus on the day.",
          "If a participant is upset by a result, listen first and remind them of its limits. Point them to other evidence of their progress, such as coursework, rather than focusing on the score."
        ]
      }
    ],
    faqs: [
      {
        q: "Is there a school product?",
        a: "No. Educators use the same organization tools as other organizations."
      },
      {
        q: "Can participants retake the test?",
        a: "Retakes use fresh randomized questions, and each attempt uses one credit."
      },
      {
        q: "Do participants need an account?",
        a: "No. Invited participants receive a magic-link email and can start without signing up."
      },
      {
        q: "What is the minimum age?",
        a: "The minimum age is 13, and under-18s need parental consent."
      },
      {
        q: "Can educators use results for placement?",
        a: "Reports are not a clinical assessment and should not be used on their own for placement decisions. Combine them with other evidence and qualified judgment."
      }
    ],
    related: [
      "/for-organizations",
      "/organizations/candidate-privacy",
      "/terms-of-service"
    ],
    cta: "organization",
    sourceNote: "/for-organizations, /privacy and /refund on myiqchecker.com and /terms"
  },
  {
    slug: "multi-region-hiring",
    title: "Multi-region and language-neutral hiring",
    metaTitle: "Language-Neutral Assessment for Multi-Region Hiring",
    metaDescription: "Picture-based questions, fairness-reviewed items and automatic currency detection help organizations assess candidates across regions and languages.",
    eyebrow: "Global",
    intro: "Hiring across countries raises a practical challenge: how do you give everyone a comparable assessment when they speak different languages? Picture-based questions are one answer.",
    layout: "article",
    keyPoints: [
      "Questions are visual and do not depend on language",
      "Items flagged in regional fairness reviews are retired",
      "Reports include a geographic benchmark",
      "Data is stored in the EU (Frankfurt) or India (Mumbai)"
    ],
    sections: [
      {
        heading: "Why language-neutral matters",
        paragraphs: [
          "Text-heavy tests partly measure reading ability in the test's language. For candidates working in a second language, that can understate their reasoning. Visual items reduce that effect, though cultural familiarity with certain kinds of puzzles can still play a role."
        ]
      },
      {
        heading: "Fairness reviews",
        paragraphs: [
          "Items flagged in differential item functioning (DIF) reviews across regions and languages are retired. DIF analysis is a standard psychometric method for checking whether an item behaves differently for groups of equal ability."
        ]
      },
      {
        heading: "Context in the report",
        paragraphs: [
          "Each report includes a geographic benchmark alongside the overall score and percentile. Use it as context, and be careful not to read regional comparisons as statements about individuals.",
          "Where hiring rules differ between countries, take local advice before applying one approach everywhere."
        ]
      },
      {
        heading: "Practical considerations",
        paragraphs: [
          "Instructions and invitation emails still need to be understood, so consider adding a short note in the candidate's language. Check local employment and data protection rules in each country where you hire.",
          "Both hiring panels use the same internal guide to read results, so candidates in each location are assessed against the same expectations.",
          "Reminders should also respect local holidays and time zones."
        ]
      },
      {
        heading: "Billing and data across regions",
        paragraphs: [
          "Prices can be shown in several currencies, including INR, USD, GBP, EUR, AED and SGD, detected automatically. This helps when different parts of an organization buy credits locally.",
          "Data is stored in the EU (Frankfurt) or India (Mumbai). If your organization has requirements about where candidate data lives, raise them with sales or privacy@myiqchecker.com before launching.",
          "A worked example: a company hiring in two countries creates one cohort per country, sends invites timed for local working hours and includes a short note in each local language explaining the process."
        ]
      },
      {
        heading: "Coordinating a multi-region campaign",
        paragraphs: [
          "Running assessment across regions is easier with one cohort per region or role, a shared timeline and clear owners for each group. Time zones matter for completion windows and reminders.",
          "Agree centrally how results will be read, so that hiring teams in different countries apply the same standards. A consistent internal guide prevents different offices from drawing different conclusions from the same score.",
          "Review outcomes by region after each campaign. If one location shows unusual completion or result patterns, check practical factors such as invitation timing and instructions before drawing any other conclusions."
        ]
      }
    ],
    faqs: [
      {
        q: "Are the questions translated?",
        a: "The questions are picture-based and do not depend on language, so they are the same for everyone."
      },
      {
        q: "Does the geographic benchmark affect the score?",
        a: "The benchmark is a report section that adds context. The overall score is calculated with the same published formula for every candidate."
      },
      {
        q: "Do candidates in different regions pay?",
        a: "No. Organization invites draw on your organization's credit pool."
      },
      {
        q: "Do candidates need to read English to take the test?",
        a: "The questions are picture-based and do not depend on language, though invitation instructions should be clear to each candidate."
      }
    ],
    related: [
      "/organizations/comparing-candidates-fairly",
      "/organizations/multi-currency-billing",
      "/science"
    ],
    cta: "organization",
    sourceNote: "/science, /privacy and /for-organizations on myiqchecker.com, plus educational context"
  },
  {
    slug: "candidate-privacy",
    title: "Privacy for invited candidates",
    metaTitle: "Candidate Privacy When an Organization Invites You",
    metaDescription: "When an organization invites a candidate, the score and report are shared with that organization. Here is what that means and how data is protected.",
    eyebrow: "Privacy",
    intro: "Candidates deserve to know where their results go. When an organization invites someone to take a test, that candidate's score and report are shared with the inviting organization.",
    layout: "policy",
    keyPoints: [
      "Score and report are shared with the inviting organization",
      "AES-256 encryption at rest, TLS 1.3 in transit",
      "Results are kept for 5 years",
      "Personal data is not sold"
    ],
    sections: [
      {
        heading: "What is shared",
        paragraphs: [
          "For candidates invited by an organization, the score and report are shared with that organization. External cohort viewers the organization adds see the score and report only, without personal data or PDF downloads."
        ]
      },
      {
        heading: "How data is protected",
        paragraphs: [
          "Data is encrypted with AES-256 at rest and TLS 1.3 in transit, and stored in the EU (Frankfurt) or India (Mumbai). Personal data is not sold, and individual answers are not used to train third-party AI models."
        ]
      },
      {
        heading: "Retention",
        paragraphs: [
          "Results are kept for 5 years, logs for 30 days and payment records for 7 years. Material changes to the privacy policy come with 14 days' notice."
        ]
      },
      {
        heading: "Organizations' responsibilities",
        paragraphs: [
          "Organizations should tell candidates why they are being assessed, who will see results and how long they keep them on their side. Privacy questions for MyIQChecker can go to privacy@myiqchecker.com, which replies within 30 days.",
          "When a candidate later asks how their result was used, the organization can answer clearly because these decisions were made and written down in advance.",
          "These steps also make internal audits simpler."
        ]
      },
      {
        heading: "Questions candidates commonly ask",
        paragraphs: [
          "Candidates often want to know who will see their result and for how long. The honest answer is that the inviting organization sees the score and report, and MyIQChecker retains results for 5 years.",
          "Candidates with questions about the organization's own use of their result should ask that organization. Questions about MyIQChecker's handling of data can go to privacy@myiqchecker.com.",
          "A worked example: before inviting candidates, an organization updates its privacy notice to mention reasoning assessments, limits report access to the hiring panel and sets an internal rule for deleting downloaded copies after the hiring round closes."
        ]
      },
      {
        heading: "Good practice for organizations",
        paragraphs: [
          "Collect only what you need, tell candidates clearly how their result will be used and limit internal access to people involved in the decision. These are widely accepted data protection principles.",
          "Make sure your own privacy notice covers assessment results, including any sharing with clients or external reviewers. If candidates ask to understand or challenge how their result was used, have a clear route for them to do so.",
          "Train the people who handle results to treat them as confidential personal information, and to delete local copies when they are no longer needed under your own policy."
        ]
      }
    ],
    faqs: [
      {
        q: "Are candidate answers used to train AI?",
        a: "Individual answers are not used to train third-party AI models."
      },
      {
        q: "Is candidate data sold?",
        a: "No. Personal data is not sold."
      },
      {
        q: "Can candidates contact MyIQChecker about their data?",
        a: "Yes. Privacy questions can be sent to privacy@myiqchecker.com, which replies within 30 days."
      },
      {
        q: "How much notice is given for policy changes?",
        a: "Material changes to the privacy policy come with 14 days' notice."
      },
      {
        q: "How long are results kept?",
        a: "Results are retained for 5 years. Organizations should also set their own retention rules for any copies they keep."
      }
    ],
    related: [
      "/privacy-policy",
      "/organizations/external-cohort-viewers",
      "/organizations/security-for-organizations"
    ],
    cta: "learn",
    sourceNote: "/privacy-policy and /for-organizations on myiqchecker.com"
  },
  {
    slug: "multi-currency-billing",
    title: "Multi-currency billing for organizations",
    metaTitle: "Multi-Currency Billing for Organization Accounts",
    metaDescription: "Organizations can pay in INR, USD, GBP, EUR, AED, SGD and more, with currency detected automatically. Billing questions go to billing@myiqchecker.com.",
    eyebrow: "Billing",
    intro: "Organizations operate in many countries, so billing supports several currencies, detected automatically.",
    layout: "faq",
    keyPoints: [
      "Currencies include INR, USD, GBP, EUR, AED and SGD",
      "Currency is detected automatically",
      "Billing is managed by the Owner",
      "Refunds are processed within 7 business days"
    ],
    sections: [
      {
        heading: "Supported currencies",
        paragraphs: [
          "Prices can be shown in INR, USD, GBP, EUR, AED, SGD and other currencies. The currency is detected automatically, and local-currency prices are shown at checkout.",
          "Local-currency prices are shown at checkout, and the live pricing page is authoritative. Keeping receipts with your finance team's records makes later reconciliation straightforward."
        ]
      },
      {
        heading: "Who handles billing",
        paragraphs: [
          "Billing is an Owner responsibility. Staff members cannot access billing, which keeps purchasing under clear control.",
          "Because only Owners can buy credits, it is worth agreeing internally how purchase requests reach them. A simple request route, such as a shared inbox or ticket, keeps spending traceable and avoids campaigns stalling while waiting for credits.",
          "Keep the billing contact details current."
        ]
      },
      {
        heading: "Refunds",
        paragraphs: [
          "Unused organization pool credits can be refunded pro-rata within 90 days. Refunds are processed within 7 business days by the billing team.",
          "When a subsidiary later wants its own account, credits are moved by an organization-to-organization transfer, which has no fee.",
          "Before a large purchase, agree with finance which currency and entity will be used, so the receipt matches your internal accounts from the start."
        ]
      },
      {
        heading: "Keeping finance teams informed",
        paragraphs: [
          "Share the billing contact, billing@myiqchecker.com, with your finance team so invoice questions reach the right place quickly. Hours are Monday to Friday, 9:00 to 18:00 IST.",
          "If several departments draw from one pool, agree internally how costs are allocated. The audit log and activity feed can help reconcile which campaigns used which credits.",
          "A worked example: a company with offices in two countries decides to buy one central pool. The Owner purchases credits in the detected currency, finance records the receipt, and teams in both countries invite candidates from the shared pool."
        ]
      },
      {
        heading: "Budgeting across currencies",
        paragraphs: [
          "If your organization operates in several countries, decide whether credits will be bought centrally in one currency or locally by each region. Central buying simplifies oversight; local buying can align with regional budgets.",
          "Because organization credits never expire and can be split across roles, teams or campaigns, a central pool shared across regions is often simpler. Credit transfers between organizations are another option when separate entities need their own balance.",
          "Whichever approach you choose, document it and keep billing access with the Owner, so that purchases remain traceable and spending decisions sit with a clearly accountable person."
        ]
      }
    ],
    faqs: [
      {
        q: "Can I choose a different currency?",
        a: "Currency is detected automatically. If you have a specific billing need, contact billing@myiqchecker.com."
      },
      {
        q: "Where can I see organization prices?",
        a: "Organization prices are not published here. Contact sales@myiqchecker.com for a quote."
      },
      {
        q: "Who do I contact about an invoice?",
        a: "Email billing@myiqchecker.com. Hours are Monday to Friday, 9:00 to 18:00 IST."
      },
      {
        q: "Are individual and organization prices the same?",
        a: "Individual prices are shown on the for-individuals page. Organization prices are not published; contact sales@myiqchecker.com for a quote."
      },
      {
        q: "Do credits bought in one currency work everywhere?",
        a: "Credits sit in your organization pool and can be split across roles, teams or campaigns wherever your candidates are based."
      }
    ],
    related: [
      "/pricing",
      "/organizations/credit-pools",
      "/refund-policy"
    ],
    cta: "organization",
    sourceNote: "/for-organizations, /privacy and /refund on myiqchecker.com and /contact"
  },
  {
    slug: "enterprise",
    title: "Enterprise programmes (500+ candidates)",
    metaTitle: "Enterprise Assessment: SSO, White-Label, Bespoke Pricing",
    metaDescription: "For programmes above 500 candidates, MyIQChecker offers bespoke pricing, single sign-on and white-label options arranged through the sales team.",
    eyebrow: "Enterprise",
    intro: "Large programmes have needs that standard self-serve accounts may not cover. Above 500 candidates, bespoke terms are available through sales.",
    layout: "feature",
    keyPoints: [
      "Bespoke pricing above 500 candidates",
      "Single sign-on (SSO) for your team",
      "White-label options",
      "Arranged through sales@myiqchecker.com"
    ],
    sections: [
      {
        heading: "What changes at enterprise scale",
        paragraphs: [
          "At high volumes, organizations typically need pricing that reflects their scale, tighter control over how staff sign in and a candidate experience that fits closely with their own brand. These are offered for programmes of more than 500 candidates."
        ]
      },
      {
        heading: "Single sign-on",
        paragraphs: [
          "SSO lets your team sign in using your organization's existing identity system rather than separate passwords. In general, this simplifies access management and makes it easier to remove access when people leave.",
          "For your security team, SSO also means sign-in policies such as multi-factor requirements can be managed in one place. Discuss your identity setup with sales early, so that it is ready before Staff members are invited."
        ]
      },
      {
        heading: "White-label",
        paragraphs: [
          "Every organization gets reports with its logo and colours. White-label arrangements go further and are discussed individually with the sales team."
        ]
      },
      {
        heading: "Getting started",
        paragraphs: [
          "Email sales@myiqchecker.com with an outline of your programme: approximate candidate numbers, regions and timelines. Specific terms are agreed directly with the sales team.",
          "Lessons from the pilot shape candidate communication and internal guidance before the programme reaches every business unit.",
          "A phased rollout also gives teams time to learn the tools."
        ]
      },
      {
        heading: "Preparing for an enterprise conversation",
        paragraphs: [
          "Gather the basics before contacting sales: approximate candidate volumes over the year, the regions involved, data location needs and whether your team needs SSO.",
          "Also prepare your internal policy on responsible use. Large programmes reach many people, so clarity about how scores are used matters even more at scale.",
          "A worked example: a large organization planning several thousand candidates over a year contacts sales with expected volumes, regions and SSO requirements. Terms are agreed, branding and sign-in are set up, and a pilot cohort runs before the full launch."
        ]
      },
      {
        heading: "Governance at scale",
        paragraphs: [
          "Large programmes affect many people, so governance becomes more important. Define who owns the programme, how results are used in each business unit and how candidates can raise concerns.",
          "Plan periodic reviews of outcomes and access, using the audit log, and make sure every team using results understands that scores support human decisions rather than replacing them.",
          "It is also worth planning how SSO and white-label will be rolled out, who will be trained first and how candidate communication will be adapted to your brand. Clear plans make a large launch far smoother."
        ]
      }
    ],
    faqs: [
      {
        q: "What counts as enterprise?",
        a: "The site offers bespoke pricing, SSO and white-label for programmes above 500 candidates."
      },
      {
        q: "Are enterprise prices published?",
        a: "No. Terms are agreed with the sales team at sales@myiqchecker.com."
      },
      {
        q: "Do enterprise customers get the same report format?",
        a: "Every organization's reports follow the standard 10-page structure. White-label options for larger programmes are discussed with sales."
      },
      {
        q: "Can we start before reaching 500 candidates?",
        a: "Yes. Organizations of any size can buy a credit pool and use the standard organization features; enterprise terms apply to larger programmes."
      },
      {
        q: "Who should join the first sales conversation?",
        a: "Ideally someone from HR or the programme team, plus whoever manages identity and security if SSO is needed."
      }
    ],
    related: [
      "/organizations/talking-to-sales",
      "/organizations/branded-reports",
      "/organizations/security-for-organizations"
    ],
    cta: "organization",
    sourceNote: "/for-organizations, /privacy and /refund on myiqchecker.com"
  },
  {
    slug: "onboarding-your-organization",
    title: "Onboarding your organization",
    metaTitle: "How to Onboard Your Organization, Step by Step",
    metaDescription: "A step-by-step guide to setting up an organization account: assigning roles, buying a credit pool, branding reports and sending your first invites.",
    eyebrow: "Setup",
    intro: "Setting up an organization takes a little planning. Following these steps in order helps your first campaign run smoothly.",
    layout: "steps",
    steps: [
      {
        title: "Choose your Owner",
        text: "Decide who will manage billing, settings and members."
      },
      {
        title: "Add Staff",
        text: "Invite colleagues who will manage candidates, cohorts and reports."
      },
      {
        title: "Buy credits",
        text: "Purchase a credit pool; credits never expire."
      },
      {
        title: "Set branding",
        text: "Add your logo and colours so reports match your organization."
      },
      {
        title: "Create a cohort",
        text: "Group candidates for your first role or programme."
      },
      {
        title: "Send invites",
        text: "Upload a CSV and send magic-link invitations."
      }
    ],
    sections: [
      {
        heading: "Plan before you click",
        paragraphs: [
          "Decide in advance what the assessment is for, which roles or groups will take it and who on your team will review results. A short written plan avoids confusion later."
        ]
      },
      {
        heading: "Agree internal rules",
        paragraphs: [
          "Write down who can see reports, whether external viewers will be used, and how much weight scores carry. Make sure everyone understands the score is one signal and not a clinical assessment."
        ]
      },
      {
        heading: "Run a small pilot",
        paragraphs: [
          "Consider inviting a handful of colleagues first. A pilot shows you what candidates experience and helps you write clearer instructions before inviting a larger group."
        ]
      },
      {
        heading: "Getting help",
        paragraphs: [
          "Support questions can go to support@myiqchecker.com, and sales questions to sales@myiqchecker.com. Hours are Monday to Friday, 9:00 to 18:00 IST.",
          "Record what you change after the pilot so the reasoning is clear to future team members. Include who approved the changes and when they took effect."
        ]
      },
      {
        heading: "Reviewing your first campaign",
        paragraphs: [
          "After your first campaign closes, gather quick feedback from Staff and, where appropriate, candidates. Ask what was confusing and what took longer than expected.",
          "Use what you learn to update your invitation text, internal guidelines and cohort structure before the next round. Small improvements early save effort later.",
          "A worked example: a small team appoints its HR lead as Owner, adds two recruiters as Staff, buys a modest pool and runs a pilot with five colleagues. Their feedback leads to clearer invitation wording before the first real campaign."
        ]
      },
      {
        heading: "Communicating the launch internally",
        paragraphs: [
          "Tell hiring managers or programme leads that the assessment is coming, what they will receive and how to read it. A short briefing prevents misunderstandings when the first reports arrive.",
          "Share your internal guidelines on responsible use at the same time. Make it clear that reports support conversations and decisions, and that questions about interpretation should go to a named person.",
          "After the briefing, give managers a single person to contact with questions. Consistent answers from one source keep interpretation aligned across teams."
        ]
      }
    ],
    faqs: [
      {
        q: "How long does setup take?",
        a: "It depends on your organization, but most of the work is planning: roles, credits, branding and candidate communication."
      },
      {
        q: "Can we start small?",
        a: "Yes. Buying a modest pool and running a small pilot is a sensible first step, and credits never expire."
      },
      {
        q: "Can we change branding later?",
        a: "Contact support@myiqchecker.com if you need to update your organization's logo or colours after setup."
      },
      {
        q: "Do candidates need to be onboarded too?",
        a: "No account is needed. Candidates simply receive a magic-link email, so a clear invitation message is all the preparation they require."
      },
      {
        q: "What should our first campaign look like?",
        a: "Keep it small and well-defined: one role or group, one cohort, clear instructions and a named person reviewing results."
      }
    ],
    related: [
      "/organizations/getting-started-checklist",
      "/organizations/owner-role",
      "/how-it-works"
    ],
    cta: "organization",
    sourceNote: "/for-organizations, /privacy and /refund on myiqchecker.com and /contact"
  },
  {
    slug: "getting-started-checklist",
    title: "Organization getting-started checklist",
    metaTitle: "Getting Started Checklist for Organizations",
    metaDescription: "A practical checklist to confirm before your first assessment campaign: roles, credits, branding, candidate communication, privacy and responsible use.",
    eyebrow: "Checklist",
    intro: "Use this checklist before launching your first campaign. Each item is quick to confirm and prevents the most common problems.",
    layout: "article",
    keyPoints: [
      "Roles assigned and reviewed",
      "Enough credits in the pool",
      "Candidates told what to expect",
      "A written rule on how scores are used"
    ],
    sections: [
      {
        heading: "Account and access",
        paragraphs: [
          "Make sure the right people have the right access before anything else.",
          "If several people will share Owner-level responsibilities, agree how decisions about billing and membership are made and recorded before the first campaign begins."
        ],
        bullets: [
          "Owner identified and using a strong password",
          "Staff added for day-to-day work",
          "Member list checked for anyone who should not be there"
        ]
      },
      {
        heading: "Credits and branding",
        paragraphs: [
          "Confirm the practical setup for your campaign."
        ],
        bullets: [
          "Credit pool covers the number of invites (each invite reserves one credit)",
          "Logo and colours added for branded reports",
          "Cohort created and clearly named"
        ]
      },
      {
        heading: "Candidate communication",
        paragraphs: [
          "Candidates who know what to expect tend to complete more reliably and produce more representative results."
        ],
        bullets: [
          "Purpose of the assessment explained",
          "Completion window stated, within 8 days",
          "Quiet space and stable internet recommended",
          "Honest-use rules shared: work alone, no aids, no recording",
          "Notice that score and report are shared with your organization"
        ]
      },
      {
        heading: "Responsible use",
        paragraphs: [
          "Agree how results fit into decisions before they arrive.",
          "Ten minutes of checking prevents an awkward correction once invites have gone out.",
          "Assign an owner to each item so nothing is left unchecked."
        ],
        bullets: [
          "Scores treated as one signal among several",
          "No automatic cut-offs without human review",
          "Report sharing limited to those who need it"
        ]
      },
      {
        heading: "After launch",
        paragraphs: [
          "Keep checking a few items once invites are out.",
          "Monitor the activity feed for completions, send a reminder midway through the window, and review the audit log after any membership or billing changes.",
          "A worked example: before launch, a team walks through this checklist in a short meeting. They notice the invitation does not mention that results are shared with the organization, add a sentence, and confirm who will review reports."
        ]
      },
      {
        heading: "Governance",
        paragraphs: [
          "Decide who is accountable for the assessment programme as a whole, often the Owner. That person keeps the internal policy current and checks that the process is followed.",
          "Schedule a review after the first campaign. Check access, look at completion and candidate feedback, and confirm that results were used as one signal with people making the final decisions.",
          "Update this checklist with anything you learn. A checklist that reflects your own experience is far more useful than a generic one, and it helps new team members run campaigns consistently."
        ]
      }
    ],
    faqs: [
      {
        q: "Do we need everything on this list before launching?",
        a: "The essentials are roles, credits and clear candidate communication. The rest makes your process stronger and fairer."
      },
      {
        q: "Where can we get help?",
        a: "Email support@myiqchecker.com for product help or sales@myiqchecker.com for commercial questions."
      },
      {
        q: "Should we tell candidates about the 8-day window?",
        a: "It helps to state a clear completion window within 8 days, since untaken reservations return to the pool after that period."
      },
      {
        q: "Can Staff complete the checklist?",
        a: "Most items can be handled by Staff, but billing and member changes belong to the Owner."
      },
      {
        q: "How often should we revisit the checklist?",
        a: "Before each new type of campaign and after any change to roles, policies or how results are used."
      }
    ],
    related: [
      "/organizations/onboarding-your-organization",
      "/organizations/candidate-experience",
      "/organizations/comparing-candidates-fairly"
    ],
    cta: "organization",
    sourceNote: "/for-organizations, /privacy and /refund on myiqchecker.com"
  },
  {
    slug: "security-for-organizations",
    title: "Security for organizations",
    metaTitle: "Security and Data Protection for Organizations",
    metaDescription: "How organization data is protected: AES-256 at rest, TLS 1.3 in transit, EU or India data regions, role-based access and an audit log.",
    eyebrow: "Security",
    intro: "Organizations handle results for many people, so security matters. Here is what the platform states about protection, and what your team can do on its side.",
    layout: "policy",
    keyPoints: [
      "AES-256 encryption at rest",
      "TLS 1.3 encryption in transit",
      "Data stored in Frankfurt (EU) or Mumbai (India)",
      "Role separation and an audit log"
    ],
    sections: [
      {
        heading: "Platform protections",
        paragraphs: [
          "Data is encrypted with AES-256 at rest and TLS 1.3 in transit. The site describes itself as GDPR-ready, and data is region-pinned to the EU (Frankfurt) or India (Mumbai).",
          "Encryption protects data stored on and moving through the platform, but it does not control who in your organization can see results. That part depends on roles, sharing decisions and good everyday habits."
        ]
      },
      {
        heading: "Access controls in your account",
        paragraphs: [
          "Owner and Staff roles separate billing and membership from day-to-day work. External cohort viewers see only scores and reports, with no personal data or PDFs, and their access is revoked automatically. The audit log records actions for later review."
        ]
      },
      {
        heading: "Your team's part",
        paragraphs: [
          "Security is shared. Simple habits make a big difference."
        ],
        bullets: [
          "Use strong, unique passwords",
          "Remove members promptly when they leave",
          "Share reports only with people who need them",
          "Review the audit log periodically"
        ]
      },
      {
        heading: "Reporting a concern",
        paragraphs: [
          "Security issues can be reported to security@myiqchecker.com. For data protection questions, contact privacy@myiqchecker.com. Larger programmes can ask sales about SSO.",
          "Because steps were written down in advance, the response took minutes rather than hours."
        ]
      },
      {
        heading: "Retention and deletion",
        paragraphs: [
          "Results are retained for 5 years, logs for 30 days and payment records for 7 years. Factor these periods into your own data protection documentation.",
          "If your organization keeps downloaded reports outside the platform, apply your own retention rules to those copies. Personal data is not sold, and individual answers are not used to train third-party AI models.",
          "A worked example: a Staff member reports a suspicious login email. The Owner changes passwords, reviews the member list and audit log, finds nothing unusual and still reports the email to security@myiqchecker.com for awareness."
        ]
      },
      {
        heading: "Incident readiness",
        paragraphs: [
          "Decide in advance what your team will do if an account may have been compromised: who changes passwords, who reviews the member list and audit log, and who contacts security@myiqchecker.com.",
          "Writing these steps down takes little time and makes a calm, quick response much more likely. Combine it with regular access reviews so that former colleagues do not keep access by accident.",
          "Treat assessment results like any other confidential personnel information. Store any downloaded reports in systems with appropriate access controls, and avoid sending them as open email attachments where you can."
        ]
      }
    ],
    faqs: [
      {
        q: "Is the platform certified?",
        a: "The site describes itself as GDPR-ready and lists its encryption and data-region practices. For specific security questions, contact security@myiqchecker.com."
      },
      {
        q: "Can we use single sign-on?",
        a: "SSO is offered for programmes above 500 candidates through sales."
      },
      {
        q: "Where is our data stored?",
        a: "Data is region-pinned to the EU (Frankfurt) or India (Mumbai)."
      },
      {
        q: "How long are payment records kept?",
        a: "Payment records are retained for 7 years, results for 5 years and logs for 30 days."
      },
      {
        q: "What should we do when a Staff member leaves?",
        a: "Ask the Owner to remove their access promptly and check the audit log for any recent activity that needs follow-up."
      }
    ],
    related: [
      "/privacy-policy",
      "/organizations/audit-log",
      "/organizations/candidate-privacy",
      "/organizations/enterprise"
    ],
    cta: "organization",
    sourceNote: "/privacy, /for-organizations and /contact on myiqchecker.com"
  },
  {
    slug: "talking-to-sales",
    title: "Talking to sales",
    metaTitle: "Contacting Sales About Organization Assessment",
    metaDescription: "When and how to contact the MyIQChecker sales team about organization credits, large programmes, SSO and white-label, and what details to include.",
    eyebrow: "Contact",
    intro: "Organization prices are not published on the site, so the sales team is the place to go for a quote or to discuss larger programmes.",
    layout: "faq",
    keyPoints: [
      "Email sales@myiqchecker.com",
      "Hours: Monday to Friday, 9:00 to 18:00 IST",
      "Bespoke pricing, SSO and white-label above 500 candidates",
      "No phone line; contact is by email"
    ],
    sections: [
      {
        heading: "When to contact sales",
        paragraphs: [
          "Reach out when you want pricing for an organization credit pool, when you expect more than 500 candidates, or when you need SSO or white-label options.",
          "Smaller organizations are welcome to get in touch too. Even if you expect only a modest number of candidates, sales can explain how credit pools work for your situation."
        ]
      },
      {
        heading: "What to include",
        paragraphs: [
          "A clear first email helps the team respond usefully.",
          "Keep a copy of the agreed terms with your internal records, alongside the name of the person at your organization who approved them and the date they take effect."
        ],
        bullets: [
          "Your organization and the purpose of the assessment",
          "Approximate number of candidates",
          "Regions where candidates are based",
          "Timeline and any requirements such as SSO"
        ]
      },
      {
        heading: "Other contacts",
        paragraphs: [
          "For general questions, contact@myiqchecker.com aims to reply within one business day. Billing questions go to billing@, support issues to support@, and privacy questions to privacy@myiqchecker.com.",
          "Preparing those details in the first message usually shortens the back-and-forth considerably.",
          "If you are unsure what to ask, start with candidate numbers, regions and timeline; the sales team can guide the rest."
        ]
      },
      {
        heading: "What to expect",
        paragraphs: [
          "Sales conversations happen by email during business hours, Monday to Friday, 9:00 to 18:00 IST. Specific terms, including for programmes above 500 candidates, are agreed directly with the team.",
          "If you want to see the candidate experience first, the free sample test and sample report show the question style and report format before you commit.",
          "A worked example: an HR lead emails sales@myiqchecker.com with expected candidate numbers, the regions involved and a question about SSO. The reply arrives during business hours, and a follow-up conversation clarifies credits, data region and next steps."
        ]
      },
      {
        heading: "Questions worth asking",
        paragraphs: [
          "Use the conversation to understand how the organization tools fit your process. Useful topics include how credits will be split across teams, which data region suits you, and what candidates will see.",
          "It is also worth discussing your responsible-use plans. A clear picture of how results will inform human decisions helps both sides set the assessment up in a way that is fair to candidates.",
          "Bring a colleague from HR or your programme team if you can. Having the people who will run the assessment in the conversation makes it easier to agree on a setup that works in practice."
        ]
      }
    ],
    faqs: [
      {
        q: "Is there a phone number?",
        a: "No phone number is listed. Contact is by email."
      },
      {
        q: "Can sales automate our hiring decisions?",
        a: "No. MyIQChecker provides scores and reports; decisions stay with your people."
      },
      {
        q: "How quickly will sales reply?",
        a: "Replies come during business hours, Monday to Friday, 9:00 to 18:00 IST. General questions to contact@ aim for a reply within one business day."
      },
      {
        q: "Can we try the product before speaking to sales?",
        a: "Yes. The free sample test and the sample report show the question style and report format."
      },
      {
        q: "Is there an organization subscription?",
        a: "Organizations buy credits into a pool; credits never expire. Ask sales@myiqchecker.com for current terms."
      }
    ],
    related: [
      "/contact",
      "/organizations/enterprise",
      "/pricing"
    ],
    cta: "organization",
    sourceNote: "/contact and /for-organizations on myiqchecker.com"
  }
];
