import type { CorpPage } from "./types";

export const pages: CorpPage[] = [
  {
    path: "/partners",
    navLabel: "Partners",
    title: "Partner with MyIQChecker",
    metaTitle: "Partner Programme: Work With MyIQChecker",
    metaDescription:
      "Explore how HR consultancies, recruiters, educators and technology teams can partner with MyIQChecker to offer picture-based IQ assessment to clients.",
    eyebrow: "Partners",
    intro:
      "MyIQChecker works with organizations that want to bring a picture-based, language-independent reasoning assessment to the people they serve. This page explains who the partner programme is for, what a partnership can look like and how to start a conversation with our team.",
    layout: "feature",
    keyPoints: [
      "For consultancies, recruiters, educators and technology providers",
      "Built on the same platform organizations already use: credit pools, bulk invites and branded reports",
      "Partnership terms are agreed individually and confirmed in writing",
      "Start the conversation by emailing sales@myiqchecker.com",
      "Responsible use of scores is a condition of every partnership",
    ],
    sections: [
      {
        heading: "Who the partner programme is for",
        paragraphs: [
          "Our partners are organizations that already advise, hire, teach or build software for other people. Typical examples are HR and talent consultancies that run assessment projects for clients, recruitment agencies that screen candidates for several employers, education providers that work with many schools or cohorts, and software teams whose products sit next to hiring or learning workflows.",
          "What these organizations have in common is that they would use MyIQChecker repeatedly and on behalf of others. A partnership gives that relationship a clear shape: who buys credits, who invites candidates, who sees reports and how the work is supported.",
        ],
        bullets: [
          "HR, talent and organizational-psychology consultancies",
          "Recruitment and staffing agencies",
          "Schools, training providers and education networks",
          "Software providers in applicant tracking, learning or analytics",
        ],
      },
      {
        heading: "What partners build on",
        paragraphs: [
          "Partners use the same organization features available to every MyIQChecker customer. Credits are bought in bulk into a pool that never expires and can be split across roles, teams or campaigns. Staff invite candidates one at a time or in bulk with a CSV upload, and each candidate receives a magic-link email so they can test without creating an account.",
          "Inviting someone reserves a credit, and if they don't take the test within 8 days, the credit returns to the pool automatically. Completed reports carry your organization's logo and colours at no extra cost, which matters when you deliver results to your own clients.",
          "For technical partners, MyIQChecker offers a REST API and webhooks on its Pro tier, with events for test completion, refunds and credit transfers. Technical documentation is shared with organizations that agree integration access with sales.",
        ],
      },
      {
        heading: "Kinds of partnership",
        paragraphs: [
          "Partnerships are not one-size-fits-all. A consultancy might simply want a dependable way to run assessments for client projects under its own branding. A larger programme might need custom pricing, single sign-on or white-label options, which MyIQChecker discusses with sales for programmes above 500 candidates.",
          "A technology partner might focus on moving results into another system through the API and webhooks. We talk through what you need first, then agree what the partnership includes. Any commercial terms are confirmed in writing before work starts.",
        ],
      },
      {
        heading: "Our expectations of partners",
        paragraphs: [
          "Every partner represents the product to people who may never visit our site, so we ask partners to describe MyIQChecker accurately. It is an informational, picture-based reasoning assessment, not a clinical evaluation, and a score should never be the only basis for a decision about a person.",
          "Partners must also handle candidate data carefully, tell candidates that their score and report will be shared with the inviting organization, and follow our Terms of Service and Privacy Policy. The minimum age to take a test is 13, and anyone under 18 needs parental consent.",
        ],
        bullets: [
          "Accurate, non-clinical descriptions of the test",
          "Clear candidate communication about who sees results",
          "Careful handling of personal data",
          "Scores used as one input among several",
        ],
      },
      {
        heading: "How to start",
        paragraphs: [
          "If you already know you want to partner, read the application steps on the become-a-partner page and then email sales@myiqchecker.com. If you are a client looking for someone to run assessments for you, the find-a-partner page explains how we can help.",
          "The sales team works Monday to Friday, 9:00 to 18:00 IST. Tell us who you are, who you serve and roughly how you expect to use the assessment, and we will reply with next steps.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is there a fee to become a partner?",
        a: "Partnership terms are agreed individually. Any commercial arrangement is discussed with sales and confirmed in writing before anything starts, so nothing is charged without a written agreement.",
      },
      {
        q: "Can partners deliver reports under their own branding?",
        a: "Completed reports carry your organization's logo and colours at no extra cost. Full white-label options can be discussed with sales for programmes above 500 candidates.",
      },
      {
        q: "Do partners get API access?",
        a: "The REST API and webhooks are available to organizations on the Pro tier. Technical documentation is shared once integration access is agreed with sales.",
      },
    ],
    related: ["/partners/become-a-partner", "/partners/find-a-partner", "/for-organizations", "/api-integrations", "/contact"],
    cta: "organization",
    sourceNote: "myiqchecker.com organization features, API page and contact details; partnership terms are agreed individually",
  },
  {
    path: "/partners/become-a-partner",
    navLabel: "Become a Partner",
    title: "Become a MyIQChecker partner",
    metaTitle: "Become a Partner: How to Apply to MyIQChecker",
    metaDescription:
      "Step-by-step guide to applying as a MyIQChecker partner: what to include in your email to sales, how we review applications and how terms are agreed.",
    eyebrow: "Partners",
    intro:
      "Applying to become a partner is a conversation, not a form. You email our sales team with a short description of your organization and plans, we review it and talk it through with you, and any agreed terms are confirmed in writing.",
    layout: "steps",
    keyPoints: [
      "Apply by email to sales@myiqchecker.com",
      "Describe who you serve and how you plan to use the assessment",
      "Expect a reply with next steps during business hours",
      "Terms are agreed individually and confirmed in writing",
    ],
    steps: [
      {
        title: "Check the fit",
        text: "Read the partners overview and make sure your organization advises, hires, teaches or builds software for others in a way that would use MyIQChecker repeatedly.",
      },
      {
        title: "Prepare your details",
        text: "Gather your organization name, website, country, a contact person, the kinds of clients or candidates you serve and a rough sense of the volume you expect.",
      },
      {
        title: "Email the sales team",
        text: "Send your application to sales@myiqchecker.com with the subject line 'Partner application' and the details above. Mention whether you need branding, API access, SSO or white-label.",
      },
      {
        title: "Discovery conversation",
        text: "The team reviews your email and arranges a conversation to understand your workflow, data handling and how scores will be used, then outlines what a partnership could include.",
      },
      {
        title: "Written terms",
        text: "If both sides want to proceed, the partnership terms, including any pricing or support arrangements, are confirmed in writing before work begins.",
      },
      {
        title: "Set up and launch",
        text: "Create or use your organization account, invite your staff with the right roles, buy credits into your pool and run a small pilot before your first full campaign.",
      },
    ],
    sections: [
      {
        heading: "What to include in your application",
        paragraphs: [
          "A good application is short and specific. We want to understand who you are, who you work with and what problem MyIQChecker would solve for them. There is no need for a formal proposal at this stage.",
          "If you already know you will need particular features, say so up front. That lets us route your application and prepare the right information for the first conversation.",
        ],
        bullets: [
          "Organization name, website and country",
          "Main contact and their role",
          "Who you serve: employers, candidates, students or software users",
          "Expected use: occasional projects, regular campaigns or integration",
          "Any needs around branding, API access, SSO or white-label",
        ],
      },
      {
        heading: "How we review applications",
        paragraphs: [
          "We look at whether a partnership would serve test takers well. That means checking that the intended use is appropriate, that candidates will be told clearly how their results are shared, and that scores will be treated as one input among several rather than the basis for automated decisions.",
          "We also look at practical fit: whether the existing organization features cover your workflow, or whether options such as custom pricing, SSO or white-label are worth discussing. Those options are available to discuss for programmes above 500 candidates.",
        ],
      },
      {
        heading: "Response times",
        paragraphs: [
          "The team works Monday to Friday, 9:00 to 18:00 IST. General messages receive a reply within one business day, though a full partnership discussion naturally takes longer because it involves a conversation and written terms.",
          "If you have not heard back, check your spam folder and then reply to your original email rather than sending a new one, so the context stays together.",
        ],
      },
      {
        heading: "How terms are agreed",
        paragraphs: [
          "We do not publish standard partner rates or discounts on this site, because every partnership is different. Pricing, support commitments and any branding or integration arrangements are agreed individually and confirmed in writing.",
          "Until terms are confirmed in writing, the standard organization pricing and the Terms of Service apply to any credits you buy. That keeps things simple if you want to start with a pilot while discussions continue.",
        ],
      },
      {
        heading: "Running a pilot first",
        paragraphs: [
          "Many organizations find it useful to run a small pilot before committing to a partnership. Buy a modest number of credits into your pool, invite a handful of volunteers with magic links and review the branded reports they produce.",
          "A pilot shows you how candidates experience the test, how reports look with your branding and how your staff work with roles and the audit log. It also gives both sides real information for the partnership discussion.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is there an online application form?",
        a: "No. This site has no backend form, so applications are made by email to sales@myiqchecker.com.",
      },
      {
        q: "Can individuals apply to be partners?",
        a: "The partner programme is for organizations. Individuals who want to share MyIQChecker with friends can use refer & earn from their account instead.",
      },
      {
        q: "What happens if my application is not a fit?",
        a: "We will tell you, and where possible suggest another route, such as using a standard organization account or the affiliate programme.",
      },
    ],
    related: ["/partners", "/partners/find-a-partner", "/affiliates", "/for-organizations", "/pricing"],
    cta: "organization",
    sourceNote: "myiqchecker.com contact details, organization features and pricing; partnership terms are agreed individually",
  },
  {
    path: "/partners/find-a-partner",
    navLabel: "Find a Partner",
    title: "Find a partner to run your assessments",
    metaTitle: "Find a Partner to Run IQ Assessments for You",
    metaDescription:
      "Need help running a picture-based IQ assessment programme? Learn how MyIQChecker can connect you with support and what to ask any assessment partner.",
    eyebrow: "Partners",
    intro:
      "Some organizations prefer to have a consultant or agency run assessments on their behalf. We do not publish a public partner directory, but our sales team can talk through your needs and point you to the right kind of support.",
    layout: "feature",
    keyPoints: [
      "No public directory: contact sales@myiqchecker.com for an introduction",
      "You can always run assessments yourself with an organization account",
      "Ask any partner how they explain results and handle data",
      "Scores should be one input among several, whoever runs the test",
    ],
    sections: [
      {
        heading: "When working with a partner makes sense",
        paragraphs: [
          "MyIQChecker is designed so that HR teams, recruiters and educators can run assessments themselves. Credit pools, CSV bulk invites, magic links and branded reports mean most teams do not need outside help.",
          "A partner can still be useful if you lack the time or in-house expertise to design an assessment process, if you want an independent party to manage a campaign, or if you need results combined with other assessments and interviews into a broader recommendation.",
        ],
        bullets: [
          "You are running a large or one-off hiring campaign",
          "You want independent advice on fair assessment design",
          "You need results interpreted alongside other evidence",
          "You do not have staff available to manage invites and follow-up",
        ],
      },
      {
        heading: "How to request an introduction",
        paragraphs: [
          "Email sales@myiqchecker.com with a short description of your organization, what you want to assess and roughly how many candidates, students or employees are involved. Mention your country and any language considerations; the test itself is picture-based and language-independent.",
          "The team will reply during business hours, Monday to Friday, 9:00 to 18:00 IST, and discuss whether a partner, a standard organization account or a mix of the two would suit you best.",
        ],
      },
      {
        heading: "Questions to ask any assessment partner",
        paragraphs: [
          "Whoever runs your assessment, you remain responsible for how results are used in your organization. Before engaging a partner, ask how they plan the process and how they protect candidates.",
          "Good partners will be happy to answer these questions in writing and will be clear about what they can and cannot conclude from a reasoning score.",
        ],
        bullets: [
          "How will candidates be told who sees their score and report?",
          "Who holds the organization account, and which roles will your staff have?",
          "How will candidate data be stored and shared after the test?",
          "How will scores be combined with other evidence?",
          "What happens to unused credits at the end of the project?",
        ],
      },
      {
        heading: "Keeping control of your data",
        paragraphs: [
          "MyIQChecker's roles help you keep control. Owners manage billing, settings and members, while staff handle candidates, cohorts and reports without seeing billing. External cohort viewers see scores and reports only, with no personal data, and their access is revoked automatically.",
          "An audit log and activity feed record what happens, which makes it easier to review a partner's work. Consider whether your partner should be added as staff on your account or should run a separate account and share reports with you.",
        ],
      },
      {
        heading: "Doing it yourself",
        paragraphs: [
          "If you decide to run assessments in-house, start with the organizations overview and the pricing page. Buy credits into a pool that never expires, invite candidates with magic links and let unused reservations return automatically after 8 days.",
          "Our guides for HR teams, recruiters and educators explain how to give everyone the same conditions and communicate clearly with candidates.",
        ],
      },
    ],
    faqs: [
      {
        q: "Does MyIQChecker publish a list of certified partners?",
        a: "No. We do not publish a public partner directory. Contact sales@myiqchecker.com and the team will discuss options with you directly.",
      },
      {
        q: "Will a partner see my candidates' data?",
        a: "That depends on how you set things up. You can add a partner as staff on your account, give them viewer access to a cohort, or have them run their own account. Agree this in writing with the partner.",
      },
      {
        q: "Is the test suitable for candidates who speak different languages?",
        a: "The questions are picture-based and language-independent, so they do not depend on vocabulary or subject knowledge.",
      },
    ],
    related: ["/partners", "/partners/become-a-partner", "/for-organizations", "/organizations", "/contact"],
    cta: "organization",
    sourceNote: "myiqchecker.com organization roles, credit pool and contact details",
  },
  {
    path: "/vendors",
    navLabel: "Vendors",
    title: "Vendors and suppliers",
    metaTitle: "Vendors and Suppliers: Working With MyIQChecker",
    metaDescription:
      "How suppliers of software, services and content can work with MyIQChecker, what we look for in vendors and how to introduce your company to our team.",
    eyebrow: "Vendors",
    intro:
      "MyIQChecker relies on suppliers for parts of how the service is built, run and supported. This page explains the kinds of vendors we work with, what we expect from them and how to get in touch if you would like to supply us.",
    layout: "feature",
    keyPoints: [
      "We consider suppliers of software, infrastructure, services and content",
      "Data protection and security are central to every vendor decision",
      "Introductions go to contact@myiqchecker.com",
      "Requirements and policies are published on this site",
      "No engagement is final until terms are agreed in writing",
    ],
    sections: [
      {
        heading: "Who we buy from",
        paragraphs: [
          "Running an online assessment platform involves more than the test itself. We need reliable hosting, payment processing, email delivery, security tooling, design and writing support, and specialist advice from time to time.",
          "We do not publish a list of current vendors. If your company offers something that could help us serve test takers and organizations better, we are open to hearing about it.",
        ],
        bullets: [
          "Software and infrastructure services",
          "Security, privacy and compliance support",
          "Content, design, translation and research services",
          "Professional services such as legal or accounting advice",
        ],
      },
      {
        heading: "What we look for",
        paragraphs: [
          "Our users trust us with personal data and test results, including data about candidates invited by organizations and, with parental consent, people aged 13 to 17. Any vendor that touches that data must meet a high standard of care.",
          "Beyond security, we value clear pricing, honest communication, reliable support and an approach that fits how a small, focused team works. We would rather work with a supplier who tells us plainly what they can and cannot do.",
        ],
      },
      {
        heading: "How to introduce your company",
        paragraphs: [
          "Email contact@myiqchecker.com with a short introduction: what you offer, who you already serve, and why you think it is relevant to MyIQChecker. Please avoid large attachments in a first message; a link to your website or a short summary is enough.",
          "If there is a potential fit, we will reply and ask for more detail. The become-a-vendor page sets out the process step by step.",
        ],
      },
      {
        heading: "Requirements and policies",
        paragraphs: [
          "Before we engage a supplier, we check that they can meet our vendor requirements around data protection, security, legal compliance and service quality. Those requirements are summarized on the vendor requirements page.",
          "Once engaged, vendors are expected to follow our vendor policies on confidentiality, conduct, communication and invoicing. Specific obligations are always set out in the written agreement for each engagement.",
        ],
      },
      {
        heading: "Security reports are different",
        paragraphs: [
          "If you have found a security issue in MyIQChecker, please do not use the vendor process. Email security@myiqchecker.com directly so the report reaches the right people quickly.",
          "Likewise, privacy questions go to privacy@myiqchecker.com, and billing questions from existing customers go to billing@myiqchecker.com.",
        ],
      },
    ],
    faqs: [
      {
        q: "Do you accept unsolicited sales calls?",
        a: "We prefer a short email to contact@myiqchecker.com. It lets us review your offer properly and reply when there is a genuine fit.",
      },
      {
        q: "How long does vendor review take?",
        a: "It depends on what you supply. Services that handle personal data need a more thorough review than, for example, a one-off design project.",
      },
      {
        q: "Will you sign our standard contract?",
        a: "We review every agreement. Terms that affect data protection, confidentiality or liability may need changes before we can sign.",
      },
    ],
    related: ["/vendors/become-a-vendor", "/vendors/vendor-requirements", "/vendors/vendor-policies", "/privacy-policy", "/contact"],
    cta: "learn",
    sourceNote: "myiqchecker.com contact details and Privacy Policy; vendor terms are agreed per engagement",
  },
  {
    path: "/vendors/become-a-vendor",
    navLabel: "Become a Vendor",
    title: "Become a MyIQChecker vendor",
    metaTitle: "Become a Vendor: How to Supply MyIQChecker",
    metaDescription:
      "The steps to becoming a MyIQChecker supplier: introduce your company by email, share security and data details, agree terms in writing and onboard.",
    eyebrow: "Vendors",
    intro:
      "Becoming a supplier to MyIQChecker starts with a short email. If there is a fit, we ask for the information we need to assess security and data handling, agree terms in writing and then onboard you.",
    layout: "steps",
    keyPoints: [
      "Start with an introduction to contact@myiqchecker.com",
      "Be ready to describe how you handle data and security",
      "Terms are agreed and signed before any work begins",
      "Invoices follow the process set out in your agreement",
    ],
    steps: [
      {
        title: "Read the requirements",
        text: "Review the vendor requirements and vendor policies pages so you know what we expect around data protection, security, conduct and invoicing.",
      },
      {
        title: "Send an introduction",
        text: "Email contact@myiqchecker.com with the subject line 'Vendor introduction', a short summary of what you offer, relevant experience and a link to your website.",
      },
      {
        title: "Initial review",
        text: "We check whether your offer meets a real need. If it does, we reply with questions about scope, pricing and, where relevant, how you would handle personal data.",
      },
      {
        title: "Security and data review",
        text: "Vendors that would process or access personal data share details of their security practices, data locations and sub-processors so we can assess the risk.",
      },
      {
        title: "Agree terms in writing",
        text: "Scope, pricing, confidentiality, data processing terms and payment arrangements are agreed in a written contract before any work starts.",
      },
      {
        title: "Onboarding",
        text: "We share the contacts, access and information you need, limited to what the work requires, and agree how progress and issues will be reported.",
      },
    ],
    sections: [
      {
        heading: "Writing a useful introduction",
        paragraphs: [
          "Your first email should let us decide quickly whether to continue. Explain the problem you solve, the kinds of customers you serve and why you think MyIQChecker in particular would benefit.",
          "Keep it short. A clear paragraph and a link are more useful than a long brochure, and we will ask for detail if we want it.",
        ],
        bullets: [
          "Company name, website and country",
          "What you offer, in one or two sentences",
          "Whether the service would touch personal data",
          "A named contact and how to reach them",
        ],
      },
      {
        heading: "Why data handling matters so much",
        paragraphs: [
          "MyIQChecker holds account details, test answers and reports for individuals and for candidates invited by organizations. Some users are 13 to 17 years old and test with parental consent. Any supplier who could access that data becomes part of how we protect it.",
          "For that reason, vendors in this category go through a more thorough review and must agree data processing terms consistent with our Privacy Policy. Vendors who never touch personal data, such as some design or research work, have a lighter process.",
        ],
      },
      {
        heading: "Pricing and proposals",
        paragraphs: [
          "Please be clear about pricing from the start, including any minimum terms, renewal conditions and costs that depend on usage. Hidden or unclear charges are a common reason we decline to proceed.",
          "If your pricing depends on our usage, tell us what information you need to estimate it, and we will share what we reasonably can under a confidentiality agreement.",
        ],
      },
      {
        heading: "After you are onboarded",
        paragraphs: [
          "Once engaged, you work to the agreement and to our vendor policies. Access is limited to what the work requires and is removed when the engagement ends.",
          "We review suppliers from time to time, especially those that handle personal data, and may ask for updated security information when your service or our use of it changes.",
        ],
      },
      {
        heading: "If we decide not to proceed",
        paragraphs: [
          "We receive more offers than we can take up, and a decision not to proceed is usually about timing or fit rather than quality. Where we can, we will say so briefly.",
          "You are welcome to get in touch again if your offer changes significantly or if our needs are likely to have changed.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is there a supplier registration portal?",
        a: "No. This site has no backend form, so introductions are made by email to contact@myiqchecker.com.",
      },
      {
        q: "Do you require a confidentiality agreement?",
        a: "Where we need to share non-public information, we will ask for one before doing so.",
      },
      {
        q: "Can I report a security issue through this process?",
        a: "Please don't. Email security@myiqchecker.com directly so the report reaches the right people quickly.",
      },
    ],
    related: ["/vendors", "/vendors/vendor-requirements", "/vendors/vendor-policies", "/privacy-policy", "/terms-of-service"],
    cta: "learn",
    sourceNote: "myiqchecker.com contact details and Privacy Policy; vendor terms are agreed per engagement",
  },
  {
    path: "/vendors/vendor-requirements",
    navLabel: "Vendor Requirements",
    title: "Vendor requirements",
    metaTitle: "Vendor Requirements for MyIQChecker Suppliers",
    metaDescription:
      "What MyIQChecker expects of suppliers before engagement: data protection, security practices, legal compliance, service reliability and clear pricing.",
    eyebrow: "Vendors",
    intro:
      "These are the kinds of requirements we check before engaging a supplier. The exact obligations for each vendor depend on the service and are set out in the written agreement.",
    layout: "policy",
    keyPoints: [
      "Requirements scale with how much personal data a vendor touches",
      "Security and data protection practices must be documented",
      "Vendors must comply with applicable law",
      "Pricing and service levels must be clear and in writing",
    ],
    sections: [
      {
        heading: "Data protection",
        paragraphs: [
          "Any vendor that processes personal data on our behalf must handle it in a way consistent with the MyIQChecker Privacy Policy and applicable data protection law. That includes processing only on our instructions, keeping data confidential and helping us respond to data rights requests.",
          "We ask such vendors to tell us where data is stored and processed, which sub-processors they use and how they will notify us of changes or incidents.",
        ],
        bullets: [
          "Process personal data only as instructed",
          "Disclose data locations and sub-processors",
          "Support access, correction and deletion requests",
          "Return or delete data when the engagement ends",
        ],
      },
      {
        heading: "Security",
        paragraphs: [
          "Vendors must protect the systems and data they use for our work with appropriate technical and organizational measures. We expect access controls, encryption where appropriate, staff confidentiality and a defined process for handling security incidents.",
          "We may ask for a description of these practices or for evidence of independent assessments where the vendor has them. Where a vendor has no formal certification, we assess the practices themselves.",
        ],
      },
      {
        heading: "Children and sensitive contexts",
        paragraphs: [
          "The minimum age to use MyIQChecker is 13, and anyone under 18 needs parental consent. Vendors whose work could involve data about younger users must take particular care and must not use that data for any purpose outside the engagement.",
          "Test results can feel personal, and in organizational settings they may relate to hiring or education. Vendors must never use test data for their own marketing, profiling or model training.",
        ],
      },
      {
        heading: "Legal and ethical compliance",
        paragraphs: [
          "Vendors must comply with the laws that apply to their business and to the services they provide, including employment, tax, anti-bribery and sanctions rules.",
          "We also expect honest marketing. A vendor must not describe its relationship with MyIQChecker publicly, or use our name or logo, without our written permission.",
        ],
      },
      {
        heading: "Service quality and pricing",
        paragraphs: [
          "We need to know what we are buying. Vendors should state clearly what is included, any service levels or support hours, how pricing works and what happens at renewal or termination.",
          "These points are confirmed in the written agreement. Where a service is critical to keeping MyIQChecker running, we also discuss how outages and changes will be communicated.",
        ],
      },
    ],
    faqs: [
      {
        q: "Do all vendors need to meet every requirement?",
        a: "No. Requirements scale with risk. A supplier that never touches personal data has far fewer obligations than one that processes it.",
      },
      {
        q: "Do you require a particular certification?",
        a: "We do not require a specific certification for every vendor. We assess actual practices, and may ask for evidence of independent assessments where they exist.",
      },
      {
        q: "Where are the binding terms?",
        a: "Binding obligations are set out in each vendor's written agreement. This page summarizes the kinds of conditions we apply.",
      },
    ],
    related: ["/vendors", "/vendors/become-a-vendor", "/vendors/vendor-policies", "/privacy-policy", "/terms-of-service"],
    cta: "learn",
    sourceNote: "myiqchecker.com Privacy Policy and Terms of Service; vendor obligations are set per agreement",
  },
  {
    path: "/vendors/vendor-policies",
    navLabel: "Vendor Policies",
    title: "Vendor policies",
    metaTitle: "Vendor Policies: Conduct, Confidentiality, Invoicing",
    metaDescription:
      "Policies MyIQChecker suppliers follow during an engagement: confidentiality, conduct, use of our name, communication, invoicing and ending the work.",
    eyebrow: "Vendors",
    intro:
      "These policies describe how we expect suppliers to work with us once engaged. Where a written agreement says something different or more specific, the agreement takes precedence.",
    layout: "policy",
    keyPoints: [
      "Keep our information and our users' data confidential",
      "Do not use the MyIQChecker name or logo without written permission",
      "Invoice as set out in your agreement, to billing@myiqchecker.com",
      "Report incidents promptly to security@myiqchecker.com",
      "Return or delete data when the work ends",
    ],
    sections: [
      {
        heading: "Confidentiality",
        paragraphs: [
          "Vendors may learn non-public information about MyIQChecker, our product plans or our users. That information must be used only for the engagement and shared only with people who need it for the work.",
          "Confidentiality continues after the engagement ends. If you are unsure whether something is confidential, treat it as confidential and ask.",
        ],
      },
      {
        heading: "Conduct",
        paragraphs: [
          "We expect suppliers to treat our team, our users and each other with respect. Harassment, discrimination, bribery or offering inappropriate gifts are not acceptable and can end an engagement.",
          "Vendors must not contact MyIQChecker users or candidates directly unless the agreement specifically requires it, and then only in the way the agreement describes.",
        ],
        bullets: [
          "Respectful, professional communication",
          "No gifts or payments intended to influence decisions",
          "No direct contact with users unless agreed",
          "Declare conflicts of interest promptly",
        ],
      },
      {
        heading: "Use of our name and brand",
        paragraphs: [
          "Vendors may not list MyIQChecker as a customer, publish case studies, or use our name, logo or screenshots in marketing without our written permission.",
          "We are generally happy to consider reasonable requests, but we want to review how we are described before anything is published.",
        ],
      },
      {
        heading: "Incidents and changes",
        paragraphs: [
          "If a vendor becomes aware of a security incident or data breach that could affect MyIQChecker or its users, it must tell us without undue delay at security@myiqchecker.com, and then cooperate with our response.",
          "Vendors should also tell us in advance about material changes to their service, data locations or sub-processors that could affect us.",
        ],
      },
      {
        heading: "Invoicing and payment",
        paragraphs: [
          "Invoices should be sent to billing@myiqchecker.com and must match the pricing and schedule in your agreement. Include a clear description of the work, the period covered and any reference we have given you.",
          "Payment terms are set in each agreement. If an invoice is disputed, we will raise it promptly and pay the undisputed portion as the agreement provides.",
        ],
      },
      {
        heading: "Ending an engagement",
        paragraphs: [
          "When an engagement ends, vendors must return or securely delete our data and confirm they have done so, unless the law requires them to keep it. Access to our systems is removed.",
          "We aim to end engagements in an orderly way, with reasonable notice as set out in the agreement, so that our users are not affected.",
        ],
      },
    ],
    faqs: [
      {
        q: "What if my contract conflicts with this page?",
        a: "The written agreement takes precedence. This page describes our general expectations.",
      },
      {
        q: "Where do I send invoices?",
        a: "To billing@myiqchecker.com, following the schedule and format set out in your agreement.",
      },
      {
        q: "Can I mention MyIQChecker on my website?",
        a: "Only with our written permission. Email contact@myiqchecker.com to ask.",
      },
    ],
    related: ["/vendors", "/vendors/become-a-vendor", "/vendors/vendor-requirements", "/privacy-policy", "/terms-of-service"],
    cta: "learn",
    sourceNote: "myiqchecker.com contact details, Privacy Policy and Terms of Service; vendor obligations are set per agreement",
  },
  {
    path: "/affiliates",
    navLabel: "Affiliates",
    title: "The MyIQChecker affiliate programme",
    metaTitle: "Affiliate Programme: Recommend MyIQChecker",
    metaDescription:
      "Learn how publishers, creators and educators can recommend MyIQChecker as affiliates, how it differs from refer & earn, and how to apply by email.",
    eyebrow: "Affiliates",
    intro:
      "The affiliate programme is for publishers, creators and communities that want to recommend MyIQChecker to their audience. It is separate from refer & earn, which lets any account holder invite friends and earn bonus credits.",
    layout: "feature",
    keyPoints: [
      "For websites, creators, newsletters and communities",
      "Different from refer & earn for individual account holders",
      "Rewards and conditions are confirmed in writing on application",
      "Honest, non-clinical descriptions of the test are required",
      "Apply by emailing contact@myiqchecker.com",
    ],
    sections: [
      {
        heading: "Who affiliates are",
        paragraphs: [
          "Affiliates are people and organizations with an audience who might genuinely be interested in a picture-based reasoning assessment. That might be a blog about puzzles and learning, a newsletter about careers, a video channel about psychology or a community for curious minds.",
          "The programme suits audiences who would enjoy the test for what it is: an informational, language-independent assessment of pattern and abstract reasoning, with a free trial and pay-per-test pricing.",
        ],
        bullets: [
          "Publishers and bloggers",
          "Video and social media creators",
          "Newsletter writers and podcasters",
          "Online communities and educators",
        ],
      },
      {
        heading: "Affiliates versus refer & earn",
        paragraphs: [
          "Every MyIQChecker account holder can use refer & earn. You invite friends from your account, and when a referred friend takes their first paid test, you earn bonus credits that work like other credits: one credit covers one attempt.",
          "The affiliate programme is designed for people who recommend MyIQChecker to a wider audience rather than to friends. Because that is a different kind of relationship, affiliate rewards and conditions are agreed separately and confirmed in writing on application.",
        ],
      },
      {
        heading: "What you would be recommending",
        paragraphs: [
          "MyIQChecker offers a free trial, then pay-per-test pricing with no subscription. On myiqchecker.com a single test is listed at $3.99 and a 3-pack at $9.99 in USD, with local-currency prices shown at checkout; the live pricing page is always authoritative.",
          "The full report includes a composite IQ, percentile, bell curve, sub-skill bands, a geographic benchmark and a written summary. Retakes draw fresh randomized questions. The report is informational and not a clinical assessment.",
        ],
      },
      {
        heading: "Our standards for affiliates",
        paragraphs: [
          "Affiliates must describe MyIQChecker honestly. That means no claims that the test diagnoses anything, predicts success or measures a person's worth, and no invented statistics or guarantees. Any affiliate relationship must be disclosed to your audience in line with the rules that apply where you publish.",
          "We also do not allow spam, misleading ads, bidding on our brand name without permission, or targeting content at children. The minimum age is 13, and under-18s need parental consent.",
        ],
      },
      {
        heading: "How to join",
        paragraphs: [
          "Read the affiliate terms summary and the joining steps, then email contact@myiqchecker.com with details of your audience and how you plan to recommend MyIQChecker. The team works Monday to Friday, 9:00 to 18:00 IST.",
          "If your application is accepted, the specific rewards, tracking arrangements and conditions are confirmed in writing before you start.",
        ],
      },
    ],
    faqs: [
      {
        q: "What commission do affiliates earn?",
        a: "Rewards are not published on this site. The exact terms are confirmed in writing when your application is accepted.",
      },
      {
        q: "Can I use refer & earn instead?",
        a: "Yes, if you are recommending MyIQChecker to friends. Refer & earn is available from your account and rewards you with bonus credits when a friend takes their first paid test.",
      },
      {
        q: "Can I promote MyIQChecker as a clinical IQ test?",
        a: "No. The test is informational and not a clinical assessment, and affiliates must describe it accurately.",
      },
    ],
    related: ["/affiliates/join-affiliates", "/affiliates/affiliate-terms", "/individuals/refer-and-earn", "/pricing", "/credits"],
    cta: "individual",
    sourceNote: "myiqchecker.com pricing, report contents and refer & earn; affiliate terms are confirmed in writing on application",
  },
  {
    path: "/affiliates/join-affiliates",
    navLabel: "Join Affiliates",
    title: "Join the affiliate programme",
    metaTitle: "Join the MyIQChecker Affiliate Programme",
    metaDescription:
      "How to apply to the MyIQChecker affiliate programme by email: what to tell us about your audience, how we review applications and how terms are confirmed.",
    eyebrow: "Affiliates",
    intro:
      "Joining the affiliate programme takes a short email and a review. We look at your audience and how you plan to describe MyIQChecker, and if it is a fit, we confirm the rewards and conditions in writing.",
    layout: "steps",
    keyPoints: [
      "Apply by email to contact@myiqchecker.com",
      "Tell us about your audience and channels",
      "We review fit and how the product will be described",
      "Rewards and conditions are confirmed in writing before you start",
    ],
    steps: [
      {
        title: "Try the product",
        text: "Take the free trial so you can describe the experience honestly. Knowing what the test is, and is not, makes your recommendations more credible.",
      },
      {
        title: "Read the terms summary",
        text: "Review the affiliate terms page so you understand the kinds of conditions that apply, including disclosure, honest claims and prohibited promotion methods.",
      },
      {
        title: "Email your application",
        text: "Send an email to contact@myiqchecker.com with the subject line 'Affiliate application', your name, links to your channels, a description of your audience and how you plan to promote MyIQChecker.",
      },
      {
        title: "Review",
        text: "We review your channels and planned approach. We may ask follow-up questions, for example about your audience's age range or the countries you reach.",
      },
      {
        title: "Written confirmation",
        text: "If accepted, you receive the specific rewards, tracking arrangements and conditions in writing. Nothing is agreed until this confirmation is sent.",
      },
      {
        title: "Start recommending",
        text: "Use the materials and links provided, disclose the affiliate relationship clearly, and contact us if you are unsure whether a piece of content fits the terms.",
      },
    ],
    sections: [
      {
        heading: "What makes a strong application",
        paragraphs: [
          "We are most interested in affiliates whose audience would genuinely enjoy a picture-based reasoning test. Size matters less than fit and trust: a small, engaged community can be a better match than a large, unrelated audience.",
          "Be specific about where and how you would recommend MyIQChecker. A clear plan helps us review quickly.",
        ],
        bullets: [
          "Links to your website, channels or newsletter",
          "Who your audience is and roughly where they are",
          "The types of content you plan to create",
          "Whether you have run affiliate partnerships before",
        ],
      },
      {
        heading: "Who we may not accept",
        paragraphs: [
          "We may decline applications where the audience is mainly under 13, where content makes clinical or exaggerated claims about IQ, or where promotion relies on spam, misleading ads or incentivized sign-ups.",
          "We may also decline if your plan depends on bidding on the MyIQChecker brand name in search ads without permission, or on presenting yourself as MyIQChecker.",
        ],
      },
      {
        heading: "Describing the test accurately",
        paragraphs: [
          "MyIQChecker is a picture-based, language-independent assessment of pattern and abstract reasoning. There is a free trial, then pay-per-test pricing with no subscription. The report is informational and not a clinical assessment.",
          "Please avoid claims about what a score means for someone's future, career or worth. A score does not measure creativity, motivation, social skills or what someone has learned.",
        ],
      },
      {
        heading: "Disclosure",
        paragraphs: [
          "If you are accepted, you must clearly disclose your affiliate relationship wherever you recommend MyIQChecker, in a way that meets the rules that apply in your country and on your platform.",
          "Disclosure should be easy to see and understand, not hidden at the bottom of a page or in a long list of hashtags.",
        ],
      },
      {
        heading: "Timing and follow-up",
        paragraphs: [
          "The team works Monday to Friday, 9:00 to 18:00 IST, and general messages receive a reply within one business day. A full review can take longer, especially if we have follow-up questions.",
          "If you have not heard back, reply to your original email rather than starting a new thread.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is there an online sign-up form?",
        a: "No. This site has no backend form, so affiliate applications are made by email to contact@myiqchecker.com.",
      },
      {
        q: "Do I need a minimum audience size?",
        a: "We do not publish a minimum. We look at fit and trust as much as reach.",
      },
      {
        q: "When will I know my rewards?",
        a: "Specific rewards and conditions are confirmed in writing if your application is accepted, before you start promoting.",
      },
    ],
    related: ["/affiliates", "/affiliates/affiliate-terms", "/individuals/refer-and-earn", "/pricing", "/contact"],
    cta: "individual",
    sourceNote: "myiqchecker.com contact details, pricing and product facts; affiliate terms are confirmed in writing on application",
  },
  {
    path: "/affiliates/affiliate-terms",
    navLabel: "Affiliate Terms",
    title: "Affiliate programme terms",
    metaTitle: "Affiliate Terms: Conditions for MyIQChecker Affiliates",
    metaDescription:
      "A plain-language summary of the conditions that apply to MyIQChecker affiliates: eligibility, honest promotion, disclosure, rewards, data and termination.",
    eyebrow: "Affiliates",
    intro:
      "This page summarizes the kinds of conditions that apply to MyIQChecker affiliates. The binding terms, including the exact rewards, are confirmed in writing when your application is accepted.",
    layout: "policy",
    keyPoints: [
      "This is a summary; binding terms are confirmed in writing",
      "Promotion must be honest, disclosed and non-clinical",
      "Spam, misleading ads and targeting children are prohibited",
      "Rewards apply only to qualifying activity defined in your agreement",
      "Either side can end the relationship under the agreed terms",
    ],
    sections: [
      {
        heading: "Eligibility",
        paragraphs: [
          "Affiliates must be adults able to enter into an agreement, or organizations represented by someone authorized to do so. Applications are reviewed individually, and acceptance is at MyIQChecker's discretion.",
          "Affiliates must also comply with the MyIQChecker Terms of Service and with the laws that apply where they publish.",
        ],
      },
      {
        heading: "Honest promotion",
        paragraphs: [
          "Affiliates must describe MyIQChecker accurately: a picture-based, language-independent reasoning assessment with an informational report that is not a clinical evaluation. Prices should be referred to as shown on the live pricing page, which is always authoritative.",
          "Affiliates must not invent statistics, guarantee outcomes, imply endorsement by MyIQChecker beyond the affiliate relationship, or suggest that a score determines someone's future or worth.",
        ],
        bullets: [
          "No clinical or diagnostic claims",
          "No invented statistics or guarantees",
          "No out-of-date or made-up prices or discounts",
          "No impersonation of MyIQChecker",
        ],
      },
      {
        heading: "Prohibited methods",
        paragraphs: [
          "Some promotion methods are not allowed because they mislead people or damage trust. These include unsolicited bulk messages, misleading or clickbait ads, cookie stuffing, self-referrals and incentivizing people to buy solely to generate a reward.",
          "Content must not target children. The minimum age to use MyIQChecker is 13, and anyone under 18 needs parental consent. Bidding on the MyIQChecker brand name in paid search is only allowed with written permission.",
        ],
      },
      {
        heading: "Disclosure",
        paragraphs: [
          "Affiliates must clearly disclose their relationship with MyIQChecker wherever they recommend it, in line with the advertising and consumer protection rules that apply to them.",
          "Disclosures must be prominent and understandable. Failing to disclose is a breach of the affiliate terms.",
        ],
      },
      {
        heading: "Rewards",
        paragraphs: [
          "The type and amount of any reward, what counts as qualifying activity, how it is tracked and when it is paid or credited are set out in the written terms you receive on acceptance. We do not publish standard rates on this site.",
          "Rewards generally do not apply to purchases that are refunded, charged back or found to be fraudulent. Individual credits can be refunded within 30 days of purchase if unused, so the written terms explain how refunds affect rewards.",
        ],
      },
      {
        heading: "Data, changes and termination",
        paragraphs: [
          "Affiliates do not receive personal data about people who follow their links beyond what the written terms describe, and test results are never shared with affiliates. Any data an affiliate does receive must be handled lawfully and confidentially.",
          "MyIQChecker may update the programme with notice as described in the written terms. Either side can end the relationship under those terms, and we may end it immediately for serious breaches such as fraud or misleading promotion.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is this page the full contract?",
        a: "No. It is a plain-language summary. The binding terms, including rewards, are confirmed in writing when your application is accepted.",
      },
      {
        q: "Do refunded purchases count toward rewards?",
        a: "Generally no. The written terms explain exactly how refunds, chargebacks and fraud affect rewards.",
      },
      {
        q: "Will I see the test results of people I refer?",
        a: "No. Test results are never shared with affiliates.",
      },
      {
        q: "Who do I contact with questions about the terms?",
        a: "Email contact@myiqchecker.com, or legal@myiqchecker.com for questions about the written agreement itself.",
      },
    ],
    related: ["/affiliates", "/affiliates/join-affiliates", "/terms-of-service", "/privacy-policy", "/individuals/refer-and-earn"],
    cta: "learn",
    sourceNote: "myiqchecker.com Terms of Service, Refund Policy, age rules and pricing; affiliate terms are confirmed in writing on application",
  },
];
