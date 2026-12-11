import type { CorpPage } from "./types";

export const pages: CorpPage[] = [
  {
    path: "/feedback",
    navLabel: "Feedback",
    title: "Share Your Feedback With MyIQChecker",
    metaTitle: "Share Feedback on the MyIQChecker IQ Assessment",
    metaDescription:
      "Tell us what works and what does not in the MyIQChecker assessment, reports or website. Learn where to send feedback by email and what to include.",
    eyebrow: "Feedback",
    intro:
      "Feedback from test-takers, HR teams and educators shapes how MyIQChecker improves. This page explains what kinds of feedback help most, where to send it, and what happens after you do.",
    layout: "feature",
    keyPoints: [
      "General feedback goes to contact@myiqchecker.com",
      "Problems with a test or account go to support@myiqchecker.com",
      "Specific examples help far more than general impressions",
      "Formal complaints have their own process at /feedback/complaints",
      "Messages are read during business hours, Mon-Fri, 9:00-18:00 IST",
    ],
    sections: [
      {
        heading: "Why feedback matters",
        paragraphs: [
          "MyIQChecker is an image-based, language-independent assessment. That design choice is meant to make the test fairer for people from different language backgrounds, but the only way to know whether it works in practice is to hear from the people who take it and the teams who use it.",
          "Feedback tells us where instructions are unclear, where a question felt ambiguous, where a report was hard to read, or where the website made something harder than it needed to be. Even short notes add up to a clearer picture over time.",
        ],
      },
      {
        heading: "What kinds of feedback help",
        paragraphs: [
          "Useful feedback is specific. Instead of saying the test was confusing, say which part, on what device, and what you expected to happen. Instead of saying the report was unclear, say which section and what question it left unanswered.",
          "We welcome positive feedback too. Knowing what works helps us avoid changing it by accident.",
        ],
        bullets: [
          "The test experience: timing, instructions, image clarity, device issues",
          "Reports and results: what was clear, what was missing",
          "Organization tools: inviting candidates, credits, roles",
          "The website: navigation, help articles, accessibility",
          "Pricing and checkout: anything that felt confusing",
        ],
      },
      {
        heading: "Where to send it",
        paragraphs: [
          "This site has no feedback form. For general suggestions and comments, email contact@myiqchecker.com. If something is actually broken, such as a test that would not load or a report that did not arrive, email support@myiqchecker.com so it reaches the people who can fix it.",
          "Billing comments go to billing@myiqchecker.com, privacy comments to privacy@myiqchecker.com, and anything that looks like a security weakness to security@myiqchecker.com.",
        ],
      },
      {
        heading: "What to include",
        paragraphs: [
          "Include the email address on your account if your feedback relates to a specific test or purchase, the device and browser you used, and roughly when it happened. Screenshots help, but please do not send passwords or full card numbers.",
          "If you are writing on behalf of an organization, mention your organization name and your role so the reply can be pitched at the right level.",
        ],
      },
      {
        heading: "What happens next",
        paragraphs: [
          "Messages are read by the team during business hours, Monday to Friday, 9:00 to 18:00 IST. Not every suggestion gets an individual reply, and we cannot promise every idea will be built, but feedback is reviewed and recurring themes are taken seriously.",
          "If your feedback is really a complaint that you want formally looked into, use the complaints process instead, which asks for a little more detail so it can be investigated properly.",
        ],
      },
    ],
    faqs: [
      { q: "Is there a feedback form?", a: "No. This site has no backend forms, so feedback goes by email to contact@myiqchecker.com, or to support@myiqchecker.com if something is not working." },
      { q: "Will I get a reply?", a: "Messages are read during business hours. Questions and problems get a reply; general suggestions may not always get an individual response, but they are reviewed." },
      { q: "Can feedback change my score?", a: "No. Feedback about a question does not change a completed result. If you believe a result is wrong because of a technical fault, contact support@myiqchecker.com with details." },
    ],
    related: ["/feedback/complaints", "/support", "/contact", "/help/contacting-support", "/faq"],
    cta: "learn",
    sourceNote: "Contact addresses and hours from src/lib/site.ts; no feedback form exists on the live site.",
  },
  {
    path: "/feedback/complaints",
    navLabel: "Complaints",
    title: "How to Make a Complaint",
    metaTitle: "Make a Complaint About MyIQChecker",
    metaDescription:
      "How to raise a complaint about a test, result, charge or service from MyIQChecker by email, what details to include, and how to escalate if unresolved.",
    eyebrow: "Feedback",
    intro:
      "If something went wrong and you want it formally looked into, this page explains how to make a complaint by email. A clear, complete first message is the fastest route to a resolution.",
    layout: "steps",
    keyPoints: [
      "Complaints are made by email; there is no web form",
      "Pick the address that matches the issue: support, billing or privacy",
      "Put \"Complaint\" in the subject line",
      "Include dates, account email and what outcome you want",
      "Escalate to legal@myiqchecker.com if a complaint is not resolved",
    ],
    steps: [
      { title: "Choose the right address", text: "Use support@myiqchecker.com for tests, results and accounts, billing@myiqchecker.com for charges and refunds, and privacy@myiqchecker.com for personal data." },
      { title: "Start the subject with \"Complaint\"", text: "A clear subject such as \"Complaint: report not received\" helps the message get routed and tracked." },
      { title: "Describe what happened", text: "Give dates, the account email, any order or invite details, and what you saw. Attach screenshots if useful." },
      { title: "Say what you want", text: "State the outcome you are looking for, such as a retest, a refund under the Refund Policy, a correction or an explanation." },
      { title: "Keep the thread together", text: "Reply in the same email thread with any follow-up so the full history stays in one place." },
      { title: "Escalate if needed", text: "If you are not satisfied with the response, forward the thread to legal@myiqchecker.com and explain why." },
    ],
    sections: [
      {
        heading: "When to use the complaints process",
        paragraphs: [
          "Use this process when you want something formally investigated and answered: a charge you believe is wrong, a result you think was affected by a technical fault, a support interaction that did not go well, or concerns about how your data was handled.",
          "For quick questions or suggestions, ordinary support or feedback is usually faster. A complaint is about asking us to look into something and give you a considered answer.",
        ],
      },
      {
        heading: "Where to send your complaint",
        paragraphs: [
          "Sending your complaint to the address that matches the topic means it reaches the people who can actually resolve it, instead of being forwarded around.",
        ],
        bullets: [
          "Tests, results, reports, accounts: support@myiqchecker.com",
          "Charges, credits, refunds: billing@myiqchecker.com",
          "Personal data and privacy requests: privacy@myiqchecker.com",
          "Security concerns: security@myiqchecker.com",
          "Unresolved complaints and legal matters: legal@myiqchecker.com",
        ],
      },
      {
        heading: "What a complete complaint looks like",
        paragraphs: [
          "A complete complaint lets us start investigating without needing to come back with questions. Include the email address on your account, the date and approximate time of the issue, the device and browser if it was technical, and any reference such as an invite or payment confirmation.",
          "Please do not send passwords or full card numbers. If billing records are needed, the last four digits of the card and the payment date are normally enough.",
        ],
      },
      {
        heading: "How complaints are handled",
        paragraphs: [
          "Complaints are read during business hours, Monday to Friday, 9:00 to 18:00 IST. We will look into what happened, check relevant records, and reply with what we found and what we can do.",
          "Where a remedy is available under our published policies, such as a refund under the Refund Policy, the reply will explain it. Where we cannot give the outcome you asked for, we will explain why.",
        ],
      },
      {
        heading: "If you are not satisfied",
        paragraphs: [
          "If the reply does not resolve your complaint, forward the whole thread to legal@myiqchecker.com with a short note on why you remain dissatisfied. Keeping the original thread means nothing needs to be repeated.",
          "Depending on where you live, you may also have rights to approach a consumer or data protection authority. We do not give legal advice, so check what applies in your country if you want to go further.",
        ],
      },
    ],
    faqs: [
      { q: "Is there a complaint form?", a: "No. Complaints are made by email to the address that matches the issue. This keeps a written record for both sides." },
      { q: "Can I complain about a test result?", a: "Yes, if you believe a technical fault affected it. Email support@myiqchecker.com with the date, device and what went wrong. Disagreeing with a score on its own is not usually grounds to change it." },
      { q: "Can I get a refund through a complaint?", a: "Refunds follow the Refund Policy. If your complaint concerns a charge, send it to billing@myiqchecker.com and the reply will explain what the policy allows." },
    ],
    related: ["/feedback", "/help/contacting-support", "/help/billing-questions", "/refund-policy", "/privacy-policy"],
    cta: "learn",
    sourceNote: "Email addresses and hours from src/lib/site.ts; refund terms from /refund.",
  },
  {
    path: "/speak-up",
    navLabel: "Speak Up",
    title: "Speak Up: Raising Concerns at MyIQChecker",
    metaTitle: "Speak Up: Report Concerns to MyIQChecker",
    metaDescription:
      "How to raise concerns about ethics, misconduct, misuse of assessments or workplace issues at MyIQChecker, including anonymous options and their limits.",
    eyebrow: "Speak Up",
    intro:
      "Speak Up is how anyone can raise a concern about wrongdoing connected to MyIQChecker, whether they are a test-taker, customer, partner or team member. It explains the routes available, including how to report with less identification and what the limits of that are.",
    layout: "feature",
    keyPoints: [
      "Anyone can raise a concern, not only staff",
      "Concerns are raised by email to legal@myiqchecker.com",
      "Security vulnerabilities go to security@myiqchecker.com",
      "Anonymous reporting is possible but has real limits",
      "Retaliation against good-faith reporters is not acceptable",
    ],
    sections: [
      {
        heading: "What Speak Up covers",
        paragraphs: [
          "Speak Up is for concerns that go beyond ordinary customer service: suspected fraud, misuse of assessment results, unfair or discriminatory use of the test, data handled improperly, dishonest marketing, or behaviour by anyone connected to MyIQChecker that seems unethical or unlawful.",
          "If your issue is a broken test link, a billing question or a product suggestion, the support and feedback pages are faster routes.",
        ],
        bullets: [
          "Ethics and integrity concerns: /speak-up/ethics",
          "Workplace concerns: /speak-up/workplace",
          "Whistleblowing on serious wrongdoing: /speak-up/whistleblower",
          "Reporting with less identification: /speak-up/anonymous-report",
        ],
      },
      {
        heading: "Who can raise a concern",
        paragraphs: [
          "Anyone. Test-takers, candidates invited by an employer, customers, organization admins, partners, contractors and team members can all raise concerns. You do not need an account.",
          "Candidates in particular sometimes see how an assessment is being used from the outside. If you believe an employer is using MyIQChecker results in a way that seems unfair, tell us.",
        ],
      },
      {
        heading: "How to raise a concern",
        paragraphs: [
          "This site has no reporting form or hotline. Concerns are raised by email to legal@myiqchecker.com. Put \"Speak Up\" in the subject line and describe what you saw, when, and who was involved, as far as you know.",
          "For a suspected security vulnerability or data exposure, email security@myiqchecker.com. For a concern about your own personal data, privacy@myiqchecker.com is the right address.",
        ],
      },
      {
        heading: "Confidentiality and anonymity",
        paragraphs: [
          "Reports are shared only with the people who need to see them to look into the concern. That said, an investigation may make it possible for others to guess where a report came from, and we cannot fully control that.",
          "Email always shows a sender address. If you want to report without being identified, read the anonymous reporting page, which explains practical options and their limits honestly.",
        ],
      },
      {
        heading: "Good faith and retaliation",
        paragraphs: [
          "You do not need proof to raise a concern, only an honest belief that something may be wrong. Raising a concern in good faith that turns out to be mistaken is not misconduct.",
          "Retaliating against someone for raising a concern in good faith is not acceptable at MyIQChecker. Legal protections for reporters vary by country, so if you need certainty about your rights, take independent advice.",
        ],
      },
    ],
    faqs: [
      { q: "Is there a hotline?", a: "No. MyIQChecker does not run a phone hotline or third-party reporting platform. Concerns are raised by email to legal@myiqchecker.com." },
      { q: "Do I need evidence?", a: "No. An honest, reasonable belief is enough. Share whatever details you have." },
      { q: "Can I report anonymously?", a: "To a degree. Email reveals a sender address, but you can use a separate account. See /speak-up/anonymous-report for the options and limits." },
    ],
    related: ["/speak-up/anonymous-report", "/speak-up/ethics", "/speak-up/whistleblower", "/speak-up/workplace", "/contact"],
    cta: "learn",
    sourceNote: "Email addresses from src/lib/site.ts; no hotline or third-party platform exists.",
  },
  {
    path: "/speak-up/anonymous-report",
    navLabel: "Anonymous Report",
    title: "How to Report a Concern Anonymously",
    metaTitle: "Report a Concern Anonymously to MyIQChecker",
    metaDescription:
      "Options for raising a concern with MyIQChecker without revealing your identity, how to protect yourself by email, and the honest limits of anonymity.",
    eyebrow: "Speak Up",
    intro:
      "You can raise a concern without giving your name. Because reports come in by email, staying anonymous takes a few deliberate steps, and it is important to understand what anonymity can and cannot protect.",
    layout: "steps",
    keyPoints: [
      "Reports go by email to legal@myiqchecker.com",
      "Your normal email address identifies you, so consider a separate account",
      "Details in the report itself can reveal who you are",
      "Anonymous reports are harder to investigate fully",
      "There is no hotline or third-party anonymous platform",
    ],
    steps: [
      { title: "Decide how anonymous you need to be", text: "Consider whether a confidential named report would work. Named reports are easier to follow up and investigate." },
      { title: "Create a separate email account", text: "Use a new account from a free email provider that does not include your name, and avoid linking it to your phone or main email if you can." },
      { title: "Use a personal device and network", text: "Avoid work computers, work networks or shared devices, which may be monitored or logged." },
      { title: "Write the report carefully", text: "Describe what happened, when and who was involved, but leave out details only you would know if they would identify you." },
      { title: "Send it to legal@myiqchecker.com", text: "Put \"Speak Up - anonymous\" in the subject line so it is handled with care." },
      { title: "Check the account for replies", text: "We may need to ask follow-up questions. Keeping the account open lets us reach you without knowing who you are." },
    ],
    sections: [
      {
        heading: "Why email is not automatically anonymous",
        paragraphs: [
          "MyIQChecker does not run an anonymous hotline or third-party reporting platform. Concerns come in by email, and every email shows a sender address. If that address contains your name, or is your work or main personal email, you are identified.",
          "Emails can also carry other information, such as a display name, a signature, or attachments containing author names in their file properties. Check those before sending.",
        ],
      },
      {
        heading: "Practical ways to reduce identification",
        paragraphs: [
          "The most practical option is a separate email account created only for the report. Choose a neutral address, do not put your name in the account profile, and send from a personal device on a network that is not your employer's.",
        ],
        bullets: [
          "Remove signatures and display names that reveal you",
          "Strip author details from documents, or paste text instead of attaching files",
          "Crop screenshots to remove names, usernames or notification banners",
          "Avoid mentioning conversations only you took part in",
        ],
      },
      {
        heading: "The honest limits of anonymity",
        paragraphs: [
          "Even with a separate account, anonymity is not guaranteed. Email providers keep their own records, and the content of a report can point to the person who wrote it, especially when few people knew about an issue.",
          "We will not try to identify anonymous reporters, but we cannot promise that people involved in a matter will never guess who raised it. If being identified would put you at serious risk, consider taking independent legal advice before reporting.",
        ],
      },
      {
        heading: "How anonymous reports are handled",
        paragraphs: [
          "Anonymous reports are taken seriously and assessed on their content. Specific, checkable details such as dates, systems or documents make it possible to look into a concern without knowing who sent it.",
          "Investigations can be limited when we cannot ask follow-up questions. That is why we recommend keeping the separate email account open and checking it for replies.",
        ],
      },
      {
        heading: "Confidential reporting as an alternative",
        paragraphs: [
          "Confidential reporting means you give your name, but it is shared only with the people who need it to look into the concern. This usually allows a more thorough investigation and lets us keep you informed.",
          "You can also start anonymously and choose to identify yourself later if you become comfortable doing so.",
        ],
      },
    ],
    faqs: [
      { q: "Can MyIQChecker trace a separate email account?", a: "We will not try to identify anonymous reporters. Email providers keep their own logs, which is outside our control, so anonymity cannot be absolutely guaranteed." },
      { q: "Will I get updates on an anonymous report?", a: "Only if you give us a way to reply, such as a separate email account that you check. What we can share may be limited by confidentiality." },
      { q: "Is there a phone line instead?", a: "No. MyIQChecker does not operate a reporting hotline. Email to legal@myiqchecker.com is the route." },
    ],
    related: ["/speak-up", "/speak-up/whistleblower", "/speak-up/ethics", "/privacy-policy"],
    cta: "learn",
    sourceNote: "Educational guidance; reporting address from src/lib/site.ts. No hotline or third-party platform exists.",
  },
  {
    path: "/speak-up/ethics",
    navLabel: "Ethics",
    title: "Raising Ethics and Integrity Concerns",
    metaTitle: "Ethics and Integrity Concerns at MyIQChecker",
    metaDescription:
      "How MyIQChecker handles ethics concerns, from misuse of IQ results to misleading claims and data misuse, and how to raise one by email in confidence.",
    eyebrow: "Speak Up",
    intro:
      "Cognitive assessment carries real responsibility. This page sets out the ethical standards MyIQChecker aims to hold, the kinds of concerns we want to hear about, and the procedure for raising and handling them.",
    layout: "policy",
    keyPoints: [
      "Covers misuse of results, misleading claims, data misuse and conflicts of interest",
      "Raise concerns by email to legal@myiqchecker.com",
      "Reports are shared only with those who need to know",
      "Good-faith reporters must not face retaliation",
      "Outcomes may include corrections, policy changes or ending a relationship",
    ],
    sections: [
      {
        heading: "Purpose and scope",
        paragraphs: [
          "This procedure applies to concerns about the integrity of MyIQChecker's products, marketing, data handling and business conduct, and about how customers and partners use the assessment. It applies whoever raises the concern: test-taker, customer, partner or team member.",
          "Personal workplace grievances are covered by the workplace page, and serious wrongdoing that may involve breaking the law is covered by the whistleblower procedure.",
        ],
      },
      {
        heading: "Standards we hold ourselves to",
        paragraphs: [
          "An IQ score is one piece of information, not a complete measure of a person. MyIQChecker aims to describe its assessment accurately, publish how scores are calculated, and avoid claims the evidence does not support.",
        ],
        bullets: [
          "Accurate descriptions of what the assessment can and cannot show",
          "Respect for test-takers' personal data under the Privacy Policy",
          "No discriminatory or deceptive use of results",
          "Honest pricing and refund terms",
          "Disclosure of conflicts of interest",
        ],
      },
      {
        heading: "Examples of ethics concerns",
        paragraphs: [
          "Examples include an organization using results as the sole basis for rejecting candidates in a way that seems discriminatory, marketing that overstates what a score means, test content being shared or sold, results being disclosed without consent, or someone at MyIQChecker or a partner acting with an undeclared conflict of interest.",
          "If you are unsure whether something counts, raise it anyway. It is better for us to hear about something minor than to miss something serious.",
        ],
      },
      {
        heading: "How to raise a concern",
        paragraphs: [
          "Email legal@myiqchecker.com with \"Speak Up - ethics\" in the subject line. Describe what happened, when, who was involved and any evidence you have. You do not need proof, only an honest belief.",
          "If you want to limit what identifies you, follow the guidance on the anonymous reporting page before you send.",
        ],
      },
      {
        heading: "How concerns are assessed and handled",
        paragraphs: [
          "Each concern is read and assessed to decide whether it needs investigation, and who should handle it. Anyone named in a concern is not involved in handling it. Information is shared only with those who need it.",
          "Possible outcomes include correcting content or marketing, changing a policy or process, speaking with a customer about how they use results, or ending a relationship. Where it is appropriate and you can be contacted, we will tell you that the concern has been dealt with, though confidentiality may limit the detail.",
        ],
      },
      {
        heading: "Protection for those who speak up",
        paragraphs: [
          "Retaliation against anyone who raises a concern in good faith, or helps with an investigation, is not acceptable and is itself treated as a serious concern.",
          "Deliberately false reports made to harm someone are not made in good faith. Legal protections for reporters depend on where you are, so take independent advice if you need certainty.",
        ],
      },
    ],
    faqs: [
      { q: "Can I report how an employer used my result?", a: "Yes. If you believe a customer is using MyIQChecker results unfairly, email legal@myiqchecker.com with what you know." },
      { q: "Will the person I report be told?", a: "They may need to be told about the substance of a concern to respond to it, but your identity is shared only where necessary." },
      { q: "What if the concern is about my own data?", a: "Email privacy@myiqchecker.com, which says it replies within 30 days." },
    ],
    related: ["/speak-up", "/speak-up/whistleblower", "/speak-up/anonymous-report", "/privacy-policy", "/terms-of-service"],
    cta: "learn",
    sourceNote: "Procedure is MyIQChecker policy guidance; addresses from src/lib/site.ts and privacy reply time from /privacy.",
  },
  {
    path: "/speak-up/workplace",
    navLabel: "Workplace",
    title: "Raising Workplace Concerns",
    metaTitle: "Raise a Workplace Concern at MyIQChecker",
    metaDescription:
      "How team members, contractors and partners can raise concerns about harassment, discrimination, safety or unfair treatment at MyIQChecker by email.",
    eyebrow: "Speak Up",
    intro:
      "Everyone who works with MyIQChecker deserves a respectful, fair and safe working environment. This page explains how to raise a workplace concern and what to expect when you do.",
    layout: "steps",
    keyPoints: [
      "For team members, contractors and partners working with MyIQChecker",
      "Covers harassment, discrimination, bullying, safety and unfair treatment",
      "Raise concerns by email to legal@myiqchecker.com",
      "You can report confidentially or with a separate email account",
      "Retaliation for good-faith reports is not acceptable",
    ],
    steps: [
      { title: "Note what happened", text: "Write down dates, times, what was said or done, who was present and any messages, while it is fresh." },
      { title: "Decide how to report", text: "You can speak to your manager if you are comfortable, or report directly by email, confidentially or anonymously." },
      { title: "Email legal@myiqchecker.com", text: "Use \"Speak Up - workplace\" in the subject line and describe the concern and what outcome you hope for." },
      { title: "Answer follow-up questions", text: "We may ask for more detail. Keep the email thread open so you can respond." },
      { title: "Hear the outcome", text: "Where you can be contacted, you will be told when the matter is concluded, within the limits of others' confidentiality." },
    ],
    sections: [
      {
        heading: "What counts as a workplace concern",
        paragraphs: [
          "Workplace concerns are about how people are treated while working with MyIQChecker. They include harassment, sexual harassment, bullying, discrimination, threats, unsafe practices, and unfair treatment in pay, workload or decisions.",
          "Concerns can involve colleagues, managers, contractors, partners or customers. You can raise a concern about something that happened to you or something you witnessed.",
        ],
        bullets: [
          "Harassment, bullying or intimidation",
          "Discrimination on any protected or personal characteristic",
          "Unsafe conditions or practices",
          "Abuse of authority or unfair treatment",
          "Retaliation for raising an earlier concern",
        ],
      },
      {
        heading: "Raising it informally",
        paragraphs: [
          "Some concerns can be resolved by a direct conversation or by speaking to your manager. That is often quickest, but it is never required. If the concern involves your manager, or you are not comfortable, go straight to the formal route.",
        ],
      },
      {
        heading: "Raising it formally",
        paragraphs: [
          "Email legal@myiqchecker.com with \"Speak Up - workplace\" in the subject line. Include what happened, when, who was involved, any witnesses and any messages or documents. Say what outcome you would like, if you know.",
          "Use a personal email account and device if you prefer that your report is not visible on work systems. The anonymous reporting page explains how to report without giving your name and what the limits are.",
        ],
      },
      {
        heading: "What happens after you report",
        paragraphs: [
          "The concern is assessed and handled by someone who is not involved in it. Depending on the situation, this may involve speaking with you, the people concerned and any witnesses, and reviewing records.",
          "Where interim steps are needed to protect someone, such as changing reporting lines, these can be considered while a matter is looked into. Outcomes can range from guidance and training to formal action or ending a working relationship.",
        ],
      },
      {
        heading: "Support and protection",
        paragraphs: [
          "Raising a concern in good faith should never count against you. Retaliation, whether obvious or subtle, is not acceptable and should itself be reported.",
          "If you are in immediate danger, contact local emergency services first. Employment rights depend on your country and contract, so take independent advice if you need it.",
        ],
      },
    ],
    faqs: [
      { q: "Can contractors raise workplace concerns?", a: "Yes. Anyone working with MyIQChecker, including contractors and partner staff, can use this process." },
      { q: "Will my manager find out?", a: "Only if they need to be involved in handling the matter. Information is shared on a need-to-know basis." },
      { q: "Is there an HR hotline?", a: "No. Workplace concerns are raised by email to legal@myiqchecker.com." },
    ],
    related: ["/speak-up", "/speak-up/anonymous-report", "/speak-up/ethics", "/about"],
    cta: "learn",
    sourceNote: "Procedure is MyIQChecker policy guidance; reporting address from src/lib/site.ts.",
  },
  {
    path: "/speak-up/whistleblower",
    navLabel: "Whistleblower",
    title: "Whistleblower Policy and Procedure",
    metaTitle: "Whistleblower Policy and Reporting Procedure",
    metaDescription:
      "MyIQChecker's whistleblower procedure: what serious wrongdoing to report, how to report by email, how reports are handled and how reporters are protected.",
    eyebrow: "Speak Up",
    intro:
      "This policy explains how to report serious wrongdoing connected to MyIQChecker, such as fraud, illegal activity or data breaches, and how those reports are received, investigated and protected.",
    layout: "policy",
    keyPoints: [
      "For serious wrongdoing: fraud, illegal conduct, data breaches, cover-ups",
      "Report by email to legal@myiqchecker.com",
      "Security incidents also go to security@myiqchecker.com",
      "Reports are handled confidentially and independently of those involved",
      "Retaliation against whistleblowers is prohibited",
    ],
    sections: [
      {
        heading: "Purpose",
        paragraphs: [
          "MyIQChecker wants to know about serious wrongdoing as early as possible so it can be stopped and put right. This policy gives a clear route for reporting it and sets out how reporters are treated.",
          "It complements, and does not replace, any rights you may have under the law where you live to report to a regulator or other authority.",
        ],
      },
      {
        heading: "What to report",
        paragraphs: [
          "Whistleblowing concerns are about wrongdoing that affects others or the public interest, rather than a personal grievance.",
        ],
        bullets: [
          "Fraud, bribery, corruption or financial misconduct",
          "Breaches of law or regulation",
          "Misuse, sale or unauthorised disclosure of personal data or test results",
          "Security breaches that have been hidden or not addressed",
          "Dangers to health and safety",
          "Deliberate concealment of any of the above",
        ],
      },
      {
        heading: "How to report",
        paragraphs: [
          "Email legal@myiqchecker.com with \"Whistleblower\" in the subject line. Describe the wrongdoing, when and where it happened, who was involved and any evidence. Do not gather evidence in ways that break the law or put you at risk; that is our job once a report is made.",
          "If the concern involves an active security problem or data exposure, also email security@myiqchecker.com so it can be contained quickly. MyIQChecker does not operate a hotline or third-party platform; email is the route. To report without giving your name, see the anonymous reporting page.",
        ],
      },
      {
        heading: "How reports are handled",
        paragraphs: [
          "Reports are acknowledged where a reply address is available, then assessed to decide the appropriate investigation. Anyone implicated is excluded from handling the report. Where needed, external advisers may be engaged.",
          "Investigations aim to establish facts fairly, giving people who are accused the chance to respond. Where wrongdoing is found, action is taken to stop it, put it right and prevent it happening again, which may include reporting to authorities where required.",
        ],
      },
      {
        heading: "Confidentiality",
        paragraphs: [
          "The identity of a whistleblower is shared only with those who need to know to handle the report, unless the law requires otherwise or you agree.",
          "We cannot guarantee that others will not draw their own conclusions about who made a report, particularly where few people knew the facts. Email also reveals a sender address unless you use a separate account.",
        ],
      },
      {
        heading: "Protection from retaliation",
        paragraphs: [
          "No one who reports in good faith will be dismissed, disadvantaged or treated badly by MyIQChecker for doing so, even if the concern turns out to be unfounded. Anyone who retaliates against a whistleblower may face action.",
          "Whistleblower laws differ by country and situation. This policy does not promise any specific statutory protection; if you need to know your legal position, take independent legal advice.",
        ],
      },
    ],
    faqs: [
      { q: "What is the difference between whistleblowing and a complaint?", a: "A complaint is usually about something that affected you as a customer. Whistleblowing is about serious wrongdoing that affects others or the public interest." },
      { q: "Can I go to a regulator instead?", a: "This policy does not stop you from contacting a regulator or authority where you have the right to do so." },
      { q: "Do I need proof?", a: "No. A reasonable, honest belief is enough. Share what you know and let the investigation establish the facts." },
      { q: "Is there an external hotline?", a: "No. Reports are made by email to legal@myiqchecker.com." },
    ],
    related: ["/speak-up", "/speak-up/anonymous-report", "/speak-up/ethics", "/privacy-policy", "/terms-of-service"],
    cta: "learn",
    sourceNote: "Procedure is MyIQChecker policy guidance; addresses from src/lib/site.ts. No hotline or statutory guarantees are claimed.",
  },
  {
    path: "/support",
    navLabel: "Support",
    title: "MyIQChecker Support",
    metaTitle: "MyIQChecker Support: Get Help With Your Test",
    metaDescription:
      "Get help with MyIQChecker tests, reports, accounts, credits and organization tools. Find the help centre, FAQs and the right support email address.",
    eyebrow: "Support",
    intro:
      "Support covers everything from starting your first test to managing candidate invites for an organization. Start with the help centre for quick answers, or email the team if you need a person.",
    layout: "feature",
    keyPoints: [
      "Help centre articles answer most common questions",
      "Email support@myiqchecker.com for tests, results and accounts",
      "Email billing@myiqchecker.com for payments and refunds",
      "Support hours: Mon-Fri, 9:00-18:00 IST",
      "No phone or live chat; email keeps a written record",
    ],
    sections: [
      {
        heading: "Start with self-service",
        paragraphs: [
          "The help centre has step-by-step articles on taking the test, reading your report, buying credits, refunds, and running assessments for an organization. The FAQ page answers short common questions.",
          "Checking these first is usually the fastest way to an answer, especially outside business hours.",
        ],
      },
      {
        heading: "Help for individuals",
        paragraphs: [
          "Individual test-takers most often ask about the free trial, test timing, device requirements, report delivery and credits. If a test would not load or a report did not arrive, email support@myiqchecker.com with your account email and the date.",
        ],
        bullets: [
          "Starting and completing a test",
          "Understanding your score and report",
          "Account login and password",
          "Credits, payments and refunds",
        ],
      },
      {
        heading: "Help for organizations",
        paragraphs: [
          "Organization admins ask about inviting candidates, credit pools, roles and transfers. Reserved credits for candidates who do not test within 8 days return to the pool automatically, which is often the answer to missing-credit questions.",
          "For questions about larger volumes or a new deployment, sales@myiqchecker.com can help before you buy.",
        ],
      },
      {
        heading: "Contacting the team",
        paragraphs: [
          "Support is by email. Use support@myiqchecker.com for tests, results and accounts, billing@myiqchecker.com for payments, privacy@myiqchecker.com for personal data, and security@myiqchecker.com for vulnerabilities.",
          "The team works Monday to Friday, 9:00 to 18:00 IST. Messages sent outside those hours are picked up on the next working day.",
        ],
      },
      {
        heading: "Feedback and complaints",
        paragraphs: [
          "If you want to suggest an improvement, see the feedback page. If something went wrong and you want it formally looked into, the complaints page explains how to raise it so it can be investigated properly.",
        ],
      },
    ],
    faqs: [
      { q: "Is there live chat or phone support?", a: "No. Support is by email so there is a written record. Use support@myiqchecker.com." },
      { q: "When is support available?", a: "Monday to Friday, 9:00 to 18:00 IST. The help centre is available any time." },
      { q: "Where do billing questions go?", a: "To billing@myiqchecker.com. See /help/billing-questions for common answers first." },
    ],
    related: ["/support/help-centre", "/support/support-faq", "/support/contact-support", "/help", "/feedback"],
    cta: "individual",
    sourceNote: "Addresses and hours from src/lib/site.ts; credit return rule from the help centre.",
  },
  {
    path: "/support/help-centre",
    navLabel: "Help Centre",
    title: "Help Centre Overview",
    metaTitle: "MyIQChecker Help Centre: Guides and How-Tos",
    metaDescription:
      "Find MyIQChecker help centre guides on taking the test, reading results, accounts, credits, refunds and organization assessments in one place.",
    eyebrow: "Support",
    intro:
      "The help centre collects practical guides for test-takers and organizations. This page shows what is covered and how to find the right article quickly.",
    layout: "feature",
    keyPoints: [
      "Guides for both individuals and organizations",
      "Covers tests, results, accounts, billing and privacy",
      "Articles are based on what the live site states",
      "Gaps and inconsistencies on the live site are flagged honestly",
      "Email support@myiqchecker.com if an article does not answer you",
    ],
    sections: [
      {
        heading: "What the help centre covers",
        paragraphs: [
          "The help centre at /help is organised by task. Each article explains one thing, such as taking the free trial, understanding your report, or getting unused credits back, with clear steps and the relevant policy.",
        ],
        bullets: [
          "Getting started and the free trial",
          "Taking the test and technical requirements",
          "Results, reports and score explanations",
          "Accounts, login and data",
          "Credits, payments and refunds",
          "Organization invites, pools and roles",
        ],
      },
      {
        heading: "For test-takers",
        paragraphs: [
          "If you are about to take a test, the getting-started articles explain the format, timing and what device and connection to use. After testing, the results articles explain how the composite score is calculated and what the sub-skill bands mean.",
        ],
      },
      {
        heading: "For organizations",
        paragraphs: [
          "Admins will find guides to inviting candidates, how credits are reserved and returned, transferring credits, and the difference between Owner and Staff roles. These are written to help you run assessment campaigns smoothly.",
        ],
      },
      {
        heading: "How articles are written",
        paragraphs: [
          "Help articles are based on what the live myiqchecker.com site states. Where the live site is unclear or inconsistent, articles say so rather than guessing, and point you to the right email address for a definitive answer.",
          "This means you can trust that an article is not inventing a rule. If something has changed, tell us at support@myiqchecker.com.",
        ],
      },
      {
        heading: "When to contact support",
        paragraphs: [
          "If no article answers your question, or you need something done on your account, email support@myiqchecker.com. Include your account email and as much detail as you can. Support works Monday to Friday, 9:00 to 18:00 IST.",
        ],
      },
    ],
    faqs: [
      { q: "Where is the help centre?", a: "At /help. It is organised into topics for individuals and organizations." },
      { q: "Is the help centre available outside business hours?", a: "Yes. Articles are available any time; only email replies follow business hours." },
      { q: "What if an article is wrong?", a: "Email support@myiqchecker.com with the article link and what you saw, so it can be checked and corrected." },
    ],
    related: ["/help", "/support", "/support/support-faq", "/help/contacting-support", "/help/billing-questions"],
    cta: "learn",
    sourceNote: "Summarises src/content/pages/help.ts; addresses and hours from src/lib/site.ts.",
  },
  {
    path: "/support/support-faq",
    navLabel: "Support FAQ",
    title: "Support FAQ",
    metaTitle: "Support FAQ: Common MyIQChecker Questions",
    metaDescription:
      "Quick answers to common MyIQChecker support questions on contacting the team, hours, reports, credits, refunds, privacy requests and security reports.",
    eyebrow: "Support",
    intro:
      "These are the questions people most often ask about getting support from MyIQChecker. For broader product questions, see the main FAQ.",
    layout: "faq",
    keyPoints: [
      "Support is by email, not phone or chat",
      "Hours are Mon-Fri, 9:00-18:00 IST",
      "Use the address that matches your issue",
      "Privacy requests go to privacy@myiqchecker.com",
    ],
    sections: [
      {
        heading: "Contacting support",
        paragraphs: [
          "Support is provided by email so that both sides keep a written record. Use support@myiqchecker.com for tests, results and accounts. The team works Monday to Friday, 9:00 to 18:00 IST.",
          "There is no phone line or live chat. Messages sent outside business hours are read on the next working day.",
        ],
      },
      {
        heading: "Tests and reports",
        paragraphs: [
          "If a test would not load, was interrupted or your report did not arrive, email support with your account email, the date and time, and the device and browser you used. Check your spam folder for report emails first.",
        ],
      },
      {
        heading: "Credits and billing",
        paragraphs: [
          "Billing questions go to billing@myiqchecker.com. Under the Refund Policy, unused individual credits can be refunded within 30 days minus a processor fee of about 3%, and unused organization pool credits can be refunded pro-rata within 90 days.",
          "Refunds that apply are processed within 7 business days.",
        ],
      },
      {
        heading: "Privacy and data",
        paragraphs: [
          "To access, correct or delete your personal data, email privacy@myiqchecker.com. The privacy policy says it replies within 30 days.",
        ],
      },
      {
        heading: "Security",
        paragraphs: [
          "If you think you have found a security vulnerability, email security@myiqchecker.com with steps to reproduce. Please do not test against other people's accounts or data.",
        ],
      },
    ],
    faqs: [
      { q: "How do I contact support?", a: "Email support@myiqchecker.com. Support is by email only." },
      { q: "What are support hours?", a: "Monday to Friday, 9:00 to 18:00 IST." },
      { q: "My report did not arrive. What should I do?", a: "Check your spam folder, then email support@myiqchecker.com with your account email and test date." },
      { q: "How do I delete my data?", a: "Email privacy@myiqchecker.com. The privacy policy says it replies within 30 days." },
    ],
    related: ["/faq", "/support", "/support/contact-support", "/refund-policy", "/privacy-policy"],
    cta: "learn",
    sourceNote: "Facts from src/lib/site.ts, /refund and /privacy as summarised in the help centre.",
  },
  {
    path: "/support/contact-support",
    navLabel: "Contact Support",
    title: "Contact MyIQChecker Support",
    metaTitle: "Contact Support by Email at MyIQChecker",
    metaDescription:
      "How to email MyIQChecker support, which address to use for tests, billing, privacy or security, and what to include so your issue is solved faster.",
    eyebrow: "Support",
    intro:
      "Support is handled by email. Choosing the right address and including the right details means your message reaches the right person and needs fewer back-and-forth replies.",
    layout: "steps",
    keyPoints: [
      "support@myiqchecker.com for tests, results and accounts",
      "billing@myiqchecker.com for payments and refunds",
      "privacy@myiqchecker.com for personal data",
      "security@myiqchecker.com for vulnerabilities",
      "Hours: Mon-Fri, 9:00-18:00 IST",
    ],
    steps: [
      { title: "Check the help centre", text: "Many questions are answered at /help and /faq, available any time." },
      { title: "Pick the right address", text: "Support, billing, privacy or security, depending on your issue." },
      { title: "Write a clear subject", text: "For example \"Report not received - test on 3 May\"." },
      { title: "Include key details", text: "Account email, dates, device and browser, and screenshots if helpful. Never send passwords." },
      { title: "Wait for a reply", text: "The team replies during business hours, Monday to Friday, 9:00 to 18:00 IST." },
    ],
    sections: [
      {
        heading: "Which address to use",
        paragraphs: [
          "Each address goes to the people who handle that topic, which avoids delays from forwarding.",
        ],
        bullets: [
          "support@myiqchecker.com: tests, results, reports, login, organization tools",
          "billing@myiqchecker.com: payments, invoices, credits, refunds",
          "privacy@myiqchecker.com: access, correction or deletion of personal data",
          "security@myiqchecker.com: suspected vulnerabilities",
          "sales@myiqchecker.com: buying for an organization",
        ],
      },
      {
        heading: "What to include",
        paragraphs: [
          "Include the email address on your account, what you were trying to do, what happened instead, and when. For technical issues, the device, operating system and browser matter. For organization issues, include the organization name and, if relevant, the candidate's email.",
          "Do not include passwords or full card numbers. Support will never ask for your password.",
        ],
      },
      {
        heading: "Support hours",
        paragraphs: [
          "The team works Monday to Friday, 9:00 to 18:00 IST. Messages sent at weekends or overnight are read on the next working day. Busy periods can mean longer waits, so a complete first message helps.",
        ],
      },
      {
        heading: "Why email only",
        paragraphs: [
          "Email gives both you and MyIQChecker a written record of what was asked and agreed, which matters for refunds, data requests and result queries. This site has no contact forms, phone line or live chat.",
        ],
      },
      {
        heading: "If you are not happy with the response",
        paragraphs: [
          "Reply in the same thread to explain what is still unresolved. If you want the matter formally reviewed, follow the complaints process at /feedback/complaints.",
        ],
      },
    ],
    faqs: [
      { q: "Can I call support?", a: "No. Support is email only." },
      { q: "Do I need an account to contact support?", a: "No. Anyone can email. If your issue is about an account, include its email address." },
      { q: "Will support ask for my password?", a: "Never. Do not send it in any message." },
    ],
    related: ["/contact", "/help/contacting-support", "/support/support-faq", "/feedback/complaints", "/help/billing-questions"],
    cta: "learn",
    sourceNote: "Addresses and hours from src/lib/site.ts.",
  },
  {
    path: "/contact/sales",
    navLabel: "Sales",
    title: "Contact Sales for Organizations",
    metaTitle: "Contact MyIQChecker Sales for Organizations",
    metaDescription:
      "Talk to MyIQChecker sales about using picture-based IQ assessments for hiring, schools or teams. Email sales@ with your volumes and goals to get started.",
    eyebrow: "Contact",
    intro:
      "If you are considering MyIQChecker for hiring, education or team development, the sales team can help you work out whether it fits and how to set it up. Here is how to get in touch and what to send.",
    layout: "steps",
    keyPoints: [
      "Email sales@myiqchecker.com",
      "Share your use case, expected volumes and timeline",
      "Organization accounts use a shared credit pool",
      "Pool credits never expire",
      "Replies during business hours, Mon-Fri, 9:00-18:00 IST",
    ],
    steps: [
      { title: "Describe your use case", text: "Hiring, education, research or team development, and the roles or groups you want to assess." },
      { title: "Estimate volumes", text: "Roughly how many candidates or participants, and over what period." },
      { title: "Note your requirements", text: "Languages, devices, data protection questions or procurement steps you need to follow." },
      { title: "Email sales@myiqchecker.com", text: "Include your name, organization and role so the reply is relevant." },
      { title: "Discuss and set up", text: "Sales will answer your questions and help you get an organization account running." },
    ],
    sections: [
      {
        heading: "Who sales can help",
        paragraphs: [
          "Sales works with employers, recruiters, schools, universities and other organizations that want to assess groups of people. If you only want to test yourself, you can start directly on the site without contacting sales.",
        ],
      },
      {
        heading: "How organization accounts work",
        paragraphs: [
          "Organizations buy credits into a shared pool. Inviting a candidate reserves one credit; if the candidate does not take the test within 8 days, the credit returns to the pool. Pool credits never expire, and unused pool credits can be refunded pro-rata within 90 days under the Refund Policy.",
          "Owners and Staff roles let you control who can invite candidates and manage credits.",
        ],
      },
      {
        heading: "Why a language-independent test",
        paragraphs: [
          "Because the assessment is picture-based, candidates are not disadvantaged by reading in a second language. That can make it easier to compare people from different backgrounds on reasoning rather than vocabulary.",
          "An IQ score should be one input among several. Sales can talk through how organizations combine it with interviews and other evidence responsibly.",
        ],
      },
      {
        heading: "What to send",
        paragraphs: [
          "The more context you give, the more useful the first reply will be.",
        ],
        bullets: [
          "Organization name and your role",
          "Use case and the groups you want to assess",
          "Approximate volumes and timeline",
          "Any security, privacy or procurement requirements",
        ],
      },
      {
        heading: "Existing customers",
        paragraphs: [
          "If you already have an organization account and need help with the product, email support@myiqchecker.com. For invoices and refunds, use billing@myiqchecker.com.",
        ],
      },
    ],
    faqs: [
      { q: "Is there a demo call?", a: "Email sales@myiqchecker.com with your use case and the team will suggest the best next step." },
      { q: "Do credits expire?", a: "Organization pool credits never expire." },
      { q: "Can I try the test first?", a: "Yes. The free trial lets you see the question format before committing." },
    ],
    related: ["/contact", "/contact/partnerships", "/support", "/refund-policy", "/terms-of-service"],
    cta: "organization",
    sourceNote: "Organization credit rules from the help centre and /refund; address and hours from src/lib/site.ts.",
  },
  {
    path: "/contact/media",
    navLabel: "Media",
    title: "Media and Press Enquiries",
    metaTitle: "Media and Press Enquiries for MyIQChecker",
    metaDescription:
      "Journalists and researchers can contact MyIQChecker about press enquiries, interviews and information on its image-based IQ assessment via contact@.",
    eyebrow: "Contact",
    intro:
      "Journalists, bloggers and researchers writing about cognitive testing can contact MyIQChecker for information and comment. This page explains how to make a media enquiry.",
    layout: "steps",
    keyPoints: [
      "Media enquiries go to contact@myiqchecker.com",
      "Put \"Media\" and your deadline in the subject line",
      "How scores are calculated is published on /science",
      "We do not share individual test-takers' results",
    ],
    steps: [
      { title: "Check published information", text: "The about and science pages explain what MyIQChecker is and how scores are calculated." },
      { title: "Prepare your request", text: "Outlet, topic, angle, the questions you want answered and your deadline." },
      { title: "Email contact@myiqchecker.com", text: "Start the subject with \"Media\" and include your deadline." },
      { title: "Agree the format", text: "Written answers or a conversation, depending on what the team can offer." },
    ],
    sections: [
      {
        heading: "Who should use this page",
        paragraphs: [
          "This page is for journalists, editors, podcasters, bloggers and academic researchers who want information about MyIQChecker or comment on cognitive assessment. Customers with product questions should use support instead.",
        ],
      },
      {
        heading: "Published information you can use",
        paragraphs: [
          "The about page explains who MyIQChecker is for. The science page publishes the composite score formula, which combines overall accuracy with a capped time bonus and clamps results between 40 and 200. Quoting these pages directly is the most accurate way to describe the product.",
        ],
      },
      {
        heading: "What to include",
        paragraphs: [
          "Tell us your outlet, the story you are working on, the specific questions you have and your deadline. Replies come during business hours, Monday to Friday, 9:00 to 18:00 IST, so allow time for that.",
        ],
        bullets: [
          "Your name, outlet and role",
          "Topic and angle",
          "Specific questions",
          "Deadline and time zone",
        ],
      },
      {
        heading: "What we will not share",
        paragraphs: [
          "We do not share individual test-takers' results or personal data, including with media. Requests for customer names or case studies need the customer's agreement first.",
          "We also avoid claims that go beyond the evidence, such as suggesting an IQ score defines a person's potential.",
        ],
      },
      {
        heading: "Research enquiries",
        paragraphs: [
          "Researchers interested in using MyIQChecker in a study can use the same address. Describe your study, ethics approval status and what you need, and the team will reply with what is possible.",
        ],
      },
    ],
    faqs: [
      { q: "Is there a press office phone number?", a: "No. Media enquiries are handled by email at contact@myiqchecker.com." },
      { q: "Can I take the test for a review?", a: "Mention this in your email; the team can discuss access for review purposes." },
      { q: "Can you share average scores?", a: "Ask by email. We do not share individual results, and any aggregate figures would only be shared if the team can stand behind them." },
    ],
    related: ["/contact", "/about", "/contact/partnerships", "/privacy-policy"],
    cta: "learn",
    sourceNote: "Score formula from /science; address and hours from src/lib/site.ts.",
  },
  {
    path: "/contact/partnerships",
    navLabel: "Partnerships",
    title: "Partnership Enquiries",
    metaTitle: "Partner With MyIQChecker: Partnership Enquiries",
    metaDescription:
      "Explore a partnership with MyIQChecker as a recruiter, HR platform, school or reseller. Learn what to send and how partnership enquiries are handled.",
    eyebrow: "Contact",
    intro:
      "MyIQChecker is open to working with organizations that serve test-takers, employers and educators. If you have a partnership idea, this page explains how to propose it.",
    layout: "steps",
    keyPoints: [
      "Partnership enquiries go to sales@myiqchecker.com",
      "Recruiters, HR platforms, educators and resellers are welcome to ask",
      "Explain the value for test-takers and customers",
      "Partners are expected to follow the ethics standards on /speak-up/ethics",
    ],
    steps: [
      { title: "Outline your idea", text: "Who you are, who you serve and what kind of partnership you have in mind." },
      { title: "Explain the benefit", text: "Describe how it helps test-takers, employers or educators." },
      { title: "Email sales@myiqchecker.com", text: "Use \"Partnership\" in the subject line and include your organization details." },
      { title: "Discuss next steps", text: "If there is a fit, the team will follow up to explore details and terms." },
    ],
    sections: [
      {
        heading: "Types of partnership",
        paragraphs: [
          "We are interested in hearing from organizations whose customers could benefit from a language-independent reasoning assessment. Every proposal is considered on its merits; we do not run a fixed partner programme.",
        ],
        bullets: [
          "Recruitment agencies and staffing firms",
          "HR and applicant tracking platforms",
          "Schools, universities and training providers",
          "Resellers and consultants",
          "Research collaborations",
        ],
      },
      {
        heading: "What makes a strong proposal",
        paragraphs: [
          "A strong proposal is clear about who benefits and how. Explain your audience, the problem the partnership solves, how results would be used and how test-takers' data would be protected.",
          "Partnerships must be consistent with the Privacy Policy and the Terms of Service. Proposals that involve sharing test-takers' data need a clear legal basis and consent.",
        ],
      },
      {
        heading: "Responsible use",
        paragraphs: [
          "MyIQChecker expects partners to use results responsibly: as one input among several, never as the only reason to exclude someone, and never in a discriminatory way. Concerns about partner conduct can be raised through Speak Up.",
        ],
      },
      {
        heading: "How enquiries are handled",
        paragraphs: [
          "Partnership enquiries are read during business hours, Monday to Friday, 9:00 to 18:00 IST. Not every proposal will be a fit, but each is considered and you will be told if we decide not to proceed.",
        ],
      },
      {
        heading: "Other enquiries",
        paragraphs: [
          "If you simply want to buy assessments for your own organization, see Contact Sales. For press, see Media Enquiries. Existing customers needing help should email support@myiqchecker.com.",
        ],
      },
    ],
    faqs: [
      { q: "Is there a formal partner programme?", a: "No published programme exists. Proposals are discussed individually by email." },
      { q: "Can I resell MyIQChecker?", a: "Email sales@myiqchecker.com with your proposal and the team will discuss whether it is possible." },
      { q: "Is there an API?", a: "The site does not publish one. Ask sales@myiqchecker.com about your integration needs." },
    ],
    related: ["/contact/sales", "/contact/media", "/contact", "/speak-up/ethics", "/terms-of-service"],
    cta: "organization",
    sourceNote: "Address and hours from src/lib/site.ts; no published partner programme or API.",
  },
  {
    path: "/contact/locations",
    navLabel: "Locations",
    title: "Where MyIQChecker Operates",
    metaTitle: "MyIQChecker Locations and Service Availability",
    metaDescription:
      "MyIQChecker is an online IQ assessment with no walk-in offices. See how the online service works across countries, support hours in IST and how to reach us.",
    eyebrow: "Contact",
    intro:
      "MyIQChecker is delivered online, so you can take the test wherever you have a device and a stable internet connection. This page explains how the service is offered across locations and how to reach the team.",
    layout: "feature",
    keyPoints: [
      "Fully online: no test centres or walk-in offices",
      "Picture-based test works across language backgrounds",
      "Support hours are Mon-Fri, 9:00-18:00 IST",
      "All contact is by email",
      "Legal correspondence goes to legal@myiqchecker.com",
    ],
    sections: [
      {
        heading: "An online-only service",
        paragraphs: [
          "MyIQChecker does not run test centres or offices open to visitors. The assessment, reports and organization tools are all delivered through the website, so there is nowhere you need to travel to.",
          "That makes it practical for remote hiring and for organizations with people in many countries.",
        ],
      },
      {
        heading: "Taking the test from anywhere",
        paragraphs: [
          "Because the questions are image-based, they do not depend on reading a particular language. You need a device with a reasonably sized screen, a modern browser, a stable connection and a quiet place to concentrate.",
          "Availability can still depend on local factors such as payment methods or internet restrictions. If you have trouble accessing the site from your location, email support@myiqchecker.com.",
        ],
      },
      {
        heading: "Support time zone",
        paragraphs: [
          "The support team works Monday to Friday, 9:00 to 18:00 India Standard Time (IST, UTC+5:30). If you are in another time zone, expect replies during those hours.",
        ],
        bullets: [
          "Tests and accounts: support@myiqchecker.com",
          "Organizations: sales@myiqchecker.com",
          "Billing: billing@myiqchecker.com",
          "General: contact@myiqchecker.com",
        ],
      },
      {
        heading: "Written and legal correspondence",
        paragraphs: [
          "For legal notices or formal correspondence, email legal@myiqchecker.com. Please do not send physical mail without first confirming by email where and whether it should be sent.",
        ],
      },
      {
        heading: "Data and location",
        paragraphs: [
          "How your personal data is handled, including any transfers between countries, is described in the Privacy Policy. Questions about where data is processed should go to privacy@myiqchecker.com.",
        ],
      },
    ],
    faqs: [
      { q: "Can I visit an office?", a: "No. MyIQChecker is an online service and does not have offices open to visitors." },
      { q: "Is the test available in my country?", a: "It is online and picture-based, so it is designed to work broadly. If you cannot access it, email support@myiqchecker.com." },
      { q: "What time zone is support in?", a: "IST (UTC+5:30), Monday to Friday, 9:00 to 18:00." },
    ],
    related: ["/contact", "/support/contact-support", "/contact/sales", "/privacy-policy", "/about"],
    cta: "individual",
    sourceNote: "Hours and addresses from src/lib/site.ts; no physical locations are published on the live site.",
  },
];
