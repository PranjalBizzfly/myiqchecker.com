export type NavIcon =
  | "start" | "chart" | "guide" | "repeat"
  | "team" | "building" | "credit" | "code"
  | "brain" | "theory" | "puzzle" | "flask"
  | "help" | "school" | "shield" | "info";

export type NavColumn = {
  title: string;
  href: string;
  icon: NavIcon;
  links: { label: string; href: string }[];
};

export type NavItem = { label: string; href: string; columns?: NavColumn[] };

/** Header mega menus: each top item opens a panel of up to 4 columns. */
export const NAV: NavItem[] = [
  {
    label: "Individuals",
    href: "/for-individuals",
    columns: [
      {
        title: "Getting Started",
        href: "/for-individuals",
        icon: "start",
        links: [
          { label: "For Individuals Overview", href: "/for-individuals" },
          { label: "Free Sample Test", href: "/free-sample-test" },
          { label: "How It Works", href: "/how-it-works" },
          { label: "Personal IQ Test", href: "/individuals/personal-iq-test" },
          { label: "Free Trial Walkthrough", href: "/individuals/free-trial-walkthrough" },
          { label: "How Signing Up Works", href: "/individuals/signup-process" },
          { label: "What You Get for $3.99", href: "/individuals/what-you-get-for-399" },
          { label: "IQ Testing for Students", href: "/individuals/for-students" },
        ],
      },
      {
        title: "Your Results",
        href: "/results",
        icon: "chart",
        links: [
          { label: "Composite IQ Score", href: "/results/composite-iq-score" },
          { label: "Percentile Rank", href: "/results/percentile-rank" },
          { label: "Bell Curve Placement", href: "/results/bell-curve-placement" },
          { label: "Score Bands", href: "/results/score-bands" },
          { label: "Sub-Skill Bands (0 to 4)", href: "/results/sub-skill-bands-overview" },
          { label: "Geographic Benchmark", href: "/results/geographic-benchmark" },
          { label: "Downloading Your PDF", href: "/results/downloading-your-pdf" },
          { label: "Sample Report", href: "/sample-report" },
        ],
      },
      {
        title: "Test Day Guides",
        href: "/guides",
        icon: "guide",
        links: [
          { label: "How to Prepare", href: "/guides/how-to-prepare-for-an-online-iq-test" },
          { label: "The Night Before", href: "/guides/the-night-before-your-iq-test" },
          { label: "Setting Up Your Test Space", href: "/guides/setting-up-your-test-space" },
          { label: "Device & Connection Checklist", href: "/guides/device-and-connection-checklist" },
          { label: "Pacing a 20-Minute Test", href: "/guides/pacing-a-20-minute-test" },
          { label: "Handling Hard Questions", href: "/guides/handling-hard-questions" },
          { label: "Staying Calm", href: "/guides/staying-calm-during-an-iq-test" },
        ],
      },
      {
        title: "Retakes & Progress",
        href: "/individuals",
        icon: "repeat",
        links: [
          { label: "Retaking the Test", href: "/individuals/retaking-the-test" },
          { label: "Tracking Results Over Time", href: "/individuals/tracking-over-time" },
          { label: "Comparing Attempts", href: "/individuals/comparing-attempts" },
          { label: "Why Scores Vary", href: "/results/why-scores-vary" },
          { label: "Reading Your Report", href: "/guides/reading-your-report-step-by-step" },
          { label: "Testing With a Friend", href: "/individuals/testing-with-a-friend" },
          { label: "Refer & Earn", href: "/individuals/refer-and-earn" },
        ],
      },
    ],
  },
  {
    label: "Organizations",
    href: "/for-organizations",
    columns: [
      {
        title: "Hiring & Teams",
        href: "/for-organizations",
        icon: "team",
        links: [
          { label: "For Organizations Overview", href: "/for-organizations" },
          { label: "Team IQ Assessment", href: "/organizations/team-assessment-overview" },
          { label: "Candidate Assessment", href: "/organizations/candidate-assessment" },
          { label: "Employee Development", href: "/organizations/employee-development" },
          { label: "Recruitment Workflow", href: "/organizations/recruitment-workflow" },
          { label: "For HR Teams", href: "/organizations/hr-teams" },
          { label: "Recruiters & Agencies", href: "/organizations/recruiters-and-agencies" },
          { label: "For Educators", href: "/organizations/educators" },
        ],
      },
      {
        title: "Managing Your Organization",
        href: "/organizations",
        icon: "building",
        links: [
          { label: "Bulk Testing", href: "/organizations/bulk-testing" },
          { label: "CSV Bulk Invites", href: "/organizations/csv-bulk-invites" },
          { label: "Magic-Link Invitations", href: "/organizations/magic-link-invitations" },
          { label: "Branded Reports", href: "/organizations/branded-reports" },
          { label: "Owner & Staff Roles", href: "/organizations/owner-role" },
          { label: "Audit Log", href: "/organizations/audit-log" },
          { label: "Enterprise (500+ Candidates)", href: "/organizations/enterprise" },
          { label: "Talk to Sales", href: "/contact?topic=org" },
        ],
      },
      {
        title: "Credits & Billing",
        href: "/credits",
        icon: "credit",
        links: [
          { label: "How Credits Work", href: "/credits/how-credits-work" },
          { label: "Organization Credit Pools", href: "/credits/organization-credit-pools" },
          { label: "Allocating Credits Across Teams", href: "/credits/allocating-credits-across-teams" },
          { label: "8-Day Reservation Return", href: "/credits/eight-day-reservation-return" },
          { label: "Credits Never Expire", href: "/credits/credits-never-expire" },
          { label: "Pro-Rata Refunds", href: "/credits/organization-pro-rata-refunds" },
          { label: "Multi-Currency Billing", href: "/organizations/multi-currency-billing" },
        ],
      },
      {
        title: "API & Integrations",
        href: "/api-integrations",
        icon: "code",
        links: [
          { label: "REST API Overview", href: "/api-integrations/api-overview" },
          { label: "Webhooks Overview", href: "/api-integrations/webhooks-overview" },
          { label: "Test-Completion Event", href: "/api-integrations/test-completion-event" },
          { label: "Sending Results to Your Tools", href: "/api-integrations/sending-results-to-your-tools" },
          { label: "Planning an Integration", href: "/api-integrations/planning-an-integration" },
          { label: "Security & Data Handling", href: "/api-integrations/security-and-data-handling" },
          { label: "API vs Bulk CSV Invites", href: "/api-integrations/api-vs-bulk-csv-invites" },
        ],
      },
    ],
  },
  {
    label: "Learn",
    href: "/learn",
    columns: [
      {
        title: "IQ Basics",
        href: "/learn",
        icon: "brain",
        links: [
          { label: "What Is IQ?", href: "/learn/what-is-iq" },
          { label: "What IQ Tests Measure", href: "/learn/what-iq-tests-measure" },
          { label: "History of IQ Testing", href: "/learn/history-of-intelligence-testing" },
          { label: "IQ Score Ranges & Labels", href: "/learn/iq-score-ranges-and-labels" },
          { label: "Percentiles Explained", href: "/learn/percentiles-explained" },
          { label: "The Normal Distribution", href: "/learn/normal-distribution" },
          { label: "The Flynn Effect", href: "/learn/flynn-effect" },
          { label: "Common IQ Myths", href: "/learn/common-iq-myths" },
        ],
      },
      {
        title: "Theories of Intelligence",
        href: "/learn",
        icon: "theory",
        links: [
          { label: "The g Factor", href: "/learn/general-intelligence-g-factor" },
          { label: "CHC Theory", href: "/learn/cattell-horn-carroll-theory" },
          { label: "Fluid vs Crystallized", href: "/learn/fluid-vs-crystallized-intelligence" },
          { label: "Multiple Intelligences", href: "/learn/gardner-multiple-intelligences" },
          { label: "Emotional Intelligence vs IQ", href: "/learn/emotional-intelligence-vs-iq" },
          { label: "Can You Raise Your IQ?", href: "/learn/can-you-raise-your-iq" },
          { label: "Raven's Progressive Matrices", href: "/learn/ravens-progressive-matrices" },
        ],
      },
      {
        title: "Cognitive Skills",
        href: "/cognitive-skills",
        icon: "puzzle",
        links: [
          { label: "Pattern Recognition", href: "/cognitive-skills/pattern-recognition" },
          { label: "Abstract Reasoning", href: "/cognitive-skills/abstract-reasoning" },
          { label: "Spatial Reasoning", href: "/cognitive-skills/spatial-reasoning" },
          { label: "Working Memory", href: "/cognitive-skills/working-memory" },
          { label: "Processing Speed", href: "/cognitive-skills/processing-speed" },
          { label: "Logical Reasoning", href: "/cognitive-skills/logical-reasoning" },
          { label: "Matrix Reasoning", href: "/cognitive-skills/matrix-reasoning" },
          { label: "Problem Solving", href: "/cognitive-skills/problem-solving" },
        ],
      },
      {
        title: "Platform & Science",
        href: "/platform",
        icon: "flask",
        links: [
          { label: "The Science", href: "/science" },
          { label: "Picture-Based Questions", href: "/platform/picture-based-questions" },
          { label: "The Scoring Formula", href: "/platform/scoring-formula" },
          { label: "Quarterly Norm Refresh", href: "/platform/quarterly-norm-refresh" },
          { label: "Inside the 10-Page Report", href: "/platform/ten-page-report" },
          { label: "Fairness Reviews", href: "/platform/fairness-review" },
          { label: "Compare Test Formats", href: "/compare" },
        ],
      },
    ],
  },
  {
    label: "Resources",
    href: "/help",
    columns: [
      {
        title: "Help Centre",
        href: "/help",
        icon: "help",
        links: [
          { label: "Is the Trial Free?", href: "/help/is-the-trial-free" },
          { label: "Can I Retake the Test?", href: "/help/can-i-retake" },
          { label: "Creating an Account", href: "/help/creating-an-account" },
          { label: "Signing In & Password Reset", href: "/help/signing-in-and-password-reset" },
          { label: "Test Was Interrupted", href: "/help/test-interrupted" },
          { label: "Billing Questions", href: "/help/billing-questions" },
          { label: "Contacting Support", href: "/help/contacting-support" },
          { label: "FAQ", href: "/faq" },
        ],
      },
      {
        title: "Guides for Educators",
        href: "/guides",
        icon: "school",
        links: [
          { label: "Assessments in a Learning Context", href: "/guides/using-assessments-in-a-learning-context" },
          { label: "Cohort Testing Setup", href: "/guides/cohort-testing-setup-for-educators" },
          { label: "Consent in Education", href: "/guides/consent-for-assessment-in-education" },
          { label: "Discussing Results With Learners", href: "/guides/discussing-results-with-learners" },
          { label: "Avoiding Labelling Learners", href: "/guides/avoiding-labelling-learners" },
          { label: "Age & Parental Consent", href: "/guides/age-and-parental-consent-rules" },
          { label: "Hiring With Assessments", href: "/guides/using-cognitive-assessments-responsibly-in-hiring" },
        ],
      },
      {
        title: "Privacy & Policies",
        href: "/legal",
        icon: "shield",
        links: [
          { label: "Privacy Policy", href: "/privacy" },
          { label: "Terms of Service", href: "/terms" },
          { label: "Refund Policy", href: "/refund" },
          { label: "Your Data Rights", href: "/legal/your-data-rights" },
          { label: "Data Retention", href: "/legal/data-retention" },
          { label: "Data Location & Security", href: "/legal/data-location-and-security" },
          { label: "Children's Privacy", href: "/legal/childrens-privacy-and-age" },
        ],
      },
      {
        title: "Company",
        href: "/about",
        icon: "info",
        links: [
          { label: "About Us", href: "/about" },
          { label: "Contact", href: "/contact" },
          { label: "Pricing", href: "/pricing" },
          { label: "Sample Report", href: "/sample-report" },
          { label: "Free Sample Test", href: "/free-sample-test" },
          { label: "Site Map", href: "/site-map" },
        ],
      },
    ],
  },
  { label: "Pricing", href: "/pricing" },
];
