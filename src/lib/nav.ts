export type NavIcon =
  | "start" | "chart" | "guide" | "repeat"
  | "team" | "building" | "credit" | "code"
  | "brain" | "theory" | "puzzle" | "flask"
  | "help" | "school" | "shield" | "info";

export type NavColumn = {
  title: string;
  /** When set, the heading links to this page and `title` is that page's name. Without it, the heading is plain text. */
  href?: string;
  icon: NavIcon;
  links: { label: string; href: string }[];
};

export type NavItem = { label: string; href: string; columns?: NavColumn[] };

/** The Deals & Offers page; each offer sits below it (/pricing/deals_and_offers/<offer_slug>). */
export const DEALS_PATH = "/pricing/deals_and_offers";

/** Header mega menus: each top item opens a panel of up to 4 columns. */
export const NAV: NavItem[] = [
  {
    label: "Individuals",
    href: "/for-individuals",
    columns: [
      {
        title: "For Individuals",
        href: "/for-individuals",
        icon: "start",
        links: [
          { label: "For Individuals", href: "/for-individuals" },
          { label: "Free Sample Test", href: "/free-sample-test" },
          { label: "How It Works", href: "/how-it-works" },
          { label: "Personal IQ Test", href: "/individuals/personal-iq-test" },
          { label: "Free Trial Walkthrough", href: "/individuals/free-trial-walkthrough" },
          { label: "Signup Process", href: "/individuals/signup-process" },
          { label: "What You Get For $3.99", href: "/individuals/what-you-get-for-3-99" },
          { label: "For Students", href: "/individuals/for-students" },
        ],
      },
      {
        title: "Results",
        href: "/results",
        icon: "chart",
        links: [
          { label: "Composite IQ Score", href: "/results/composite-iq-score" },
          { label: "Percentile Rank", href: "/results/percentile-rank" },
          { label: "Bell Curve Placement", href: "/results/bell-curve-placement" },
          { label: "Score Bands", href: "/results/score-bands" },
          { label: "Sub-Skill Bands Overview", href: "/results/sub-skill-bands-overview" },
          { label: "Geographic Benchmark", href: "/results/geographic-benchmark" },
          { label: "Downloading Your PDF", href: "/results/downloading-your-pdf" },
          { label: "Sample Report", href: "/sample-report" },
        ],
      },
      {
        title: "Guides",
        href: "/guides",
        icon: "guide",
        links: [
          { label: "How To Prepare For An Online IQ Test", href: "/guides/how-to-prepare-for-an-online-iq-test" },
          { label: "The Night Before Your IQ Test", href: "/guides/the-night-before-your-iq-test" },
          { label: "Setting Up Your Test Space", href: "/guides/setting-up-your-test-space" },
          { label: "Device And Connection Checklist", href: "/guides/device-and-connection-checklist" },
          { label: "Pacing A 20-Minute Test", href: "/guides/pacing-a-20-minute-test" },
          { label: "Handling Hard Questions", href: "/guides/handling-hard-questions" },
          { label: "Staying Calm During An IQ Test", href: "/guides/staying-calm-during-an-iq-test" },
        ],
      },
      {
        title: "Individuals",
        href: "/individuals",
        icon: "repeat",
        links: [
          { label: "Retaking The Test", href: "/individuals/retaking-the-test" },
          { label: "Tracking Over Time", href: "/individuals/tracking-over-time" },
          { label: "Comparing Attempts", href: "/individuals/comparing-attempts" },
          { label: "Why Scores Vary", href: "/results/why-scores-vary" },
          { label: "Reading Your Report Step By Step", href: "/guides/reading-your-report-step-by-step" },
          { label: "Testing With A Friend", href: "/individuals/testing-with-a-friend" },
          { label: "Refer And Earn", href: "/individuals/refer-and-earn" },
        ],
      },
    ],
  },
  {
    label: "Organizations",
    href: "/for-organizations",
    columns: [
      {
        title: "For Organizations",
        href: "/for-organizations",
        icon: "team",
        links: [
          { label: "For Organizations", href: "/for-organizations" },
          { label: "Team Assessment Overview", href: "/organizations/team-assessment-overview" },
          { label: "Candidate Assessment", href: "/organizations/candidate-assessment" },
          { label: "Employee Development", href: "/organizations/employee-development" },
          { label: "Recruitment Workflow", href: "/organizations/recruitment-workflow" },
          { label: "HR Teams", href: "/organizations/hr-teams" },
          { label: "Recruiters And Agencies", href: "/organizations/recruiters-and-agencies" },
          { label: "Educators", href: "/organizations/educators" },
        ],
      },
      {
        title: "Organizations",
        href: "/organizations",
        icon: "building",
        links: [
          { label: "Bulk Testing", href: "/organizations/bulk-testing" },
          { label: "CSV Bulk Invites", href: "/organizations/csv-bulk-invites" },
          { label: "Magic-Link Invitations", href: "/organizations/magic-link-invitations" },
          { label: "Branded Reports", href: "/organizations/branded-reports" },
          { label: "Owner Role", href: "/organizations/owner-role" },
          { label: "Audit Log", href: "/organizations/audit-log" },
          { label: "Enterprise", href: "/organizations/enterprise" },
          { label: "Sales", href: "/contact/sales" },
        ],
      },
      {
        title: "Credits",
        href: "/credits",
        icon: "credit",
        links: [
          { label: "How Credits Work", href: "/credits/how-credits-work" },
          { label: "Organization Credit Pools", href: "/credits/organization-credit-pools" },
          { label: "Allocating Credits Across Teams", href: "/credits/allocating-credits-across-teams" },
          { label: "Eight-Day Reservation Return", href: "/credits/eight-day-reservation-return" },
          { label: "Credits Never Expire", href: "/credits/credits-never-expire" },
          { label: "Organization Pro-Rata Refunds", href: "/credits/organization-pro-rata-refunds" },
          { label: "Multi-Currency Billing", href: "/organizations/multi-currency-billing" },
        ],
      },
      {
        title: "API Integrations",
        href: "/api-integrations",
        icon: "code",
        links: [
          { label: "API Overview", href: "/api-integrations/api-overview" },
          { label: "Webhooks Overview", href: "/api-integrations/webhooks-overview" },
          { label: "Test-Completion Event", href: "/api-integrations/test-completion-event" },
          { label: "Sending Results To Your Tools", href: "/api-integrations/sending-results-to-your-tools" },
          { label: "Planning An Integration", href: "/api-integrations/planning-an-integration" },
          { label: "Security And Data Handling", href: "/api-integrations/security-and-data-handling" },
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
        title: "Learn",
        href: "/learn",
        icon: "brain",
        links: [
          { label: "What Is IQ?", href: "/learn/what-is-iq" },
          { label: "What IQ Tests Measure", href: "/learn/what-iq-tests-measure" },
          { label: "History Of Intelligence Testing", href: "/learn/history-of-intelligence-testing" },
          { label: "IQ Score Ranges And Labels", href: "/learn/iq-score-ranges-and-labels" },
          { label: "Percentiles Explained", href: "/learn/percentiles-explained" },
          { label: "Normal Distribution", href: "/learn/normal-distribution" },
          { label: "Flynn Effect", href: "/learn/flynn-effect" },
          { label: "Common IQ Myths", href: "/learn/common-iq-myths" },
        ],
      },
      {
        title: "Theories Of Intelligence",
        icon: "theory",
        links: [
          { label: "General Intelligence (g Factor)", href: "/learn/general-intelligence-g-factor" },
          { label: "Cattell-Horn-Carroll Theory", href: "/learn/cattell-horn-carroll-theory" },
          { label: "Fluid vs Crystallized Intelligence", href: "/learn/fluid-vs-crystallized-intelligence" },
          { label: "Gardner Multiple Intelligences", href: "/learn/gardner-multiple-intelligences" },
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
        title: "Platform",
        href: "/platform",
        icon: "flask",
        links: [
          { label: "Science", href: "/science" },
          { label: "Picture-Based Questions", href: "/platform/picture-based-questions" },
          { label: "Scoring Formula", href: "/platform/scoring-formula" },
          { label: "Quarterly Norm Refresh", href: "/platform/quarterly-norm-refresh" },
          { label: "Ten-Page Report", href: "/platform/ten-page-report" },
          { label: "Fairness Review", href: "/platform/fairness-review" },
          { label: "Compare", href: "/compare" },
        ],
      },
    ],
  },
  {
    label: "Resources",
    href: "/help",
    columns: [
      {
        title: "Help",
        href: "/help",
        icon: "help",
        links: [
          { label: "Is The Trial Free?", href: "/help/is-the-trial-free" },
          { label: "Can I Retake?", href: "/help/can-i-retake" },
          { label: "Creating An Account", href: "/help/creating-an-account" },
          { label: "Signing In And Password Reset", href: "/help/signing-in-and-password-reset" },
          { label: "Test Interrupted", href: "/help/test-interrupted" },
          { label: "Billing Questions", href: "/help/billing-questions" },
          { label: "Contacting Support", href: "/help/contacting-support" },
          { label: "FAQ", href: "/faq" },
        ],
      },
      {
        title: "Guides",
        href: "/guides",
        icon: "school",
        links: [
          { label: "Using Assessments In A Learning Context", href: "/guides/using-assessments-in-a-learning-context" },
          { label: "Cohort Testing Setup For Educators", href: "/guides/cohort-testing-setup-for-educators" },
          { label: "Consent For Assessment In Education", href: "/guides/consent-for-assessment-in-education" },
          { label: "Discussing Results With Learners", href: "/guides/discussing-results-with-learners" },
          { label: "Avoiding Labelling Learners", href: "/guides/avoiding-labelling-learners" },
          { label: "Age And Parental Consent Rules", href: "/guides/age-and-parental-consent-rules" },
          { label: "Using Cognitive Assessments Responsibly In Hiring", href: "/guides/using-cognitive-assessments-responsibly-in-hiring" },
        ],
      },
      {
        title: "Legal",
        href: "/legal",
        icon: "shield",
        links: [
          { label: "Privacy Policy", href: "/privacy-policy" },
          { label: "Terms Of Service", href: "/terms-of-service" },
          { label: "Refund Policy", href: "/refund-policy" },
          { label: "Your Data Rights", href: "/legal/your-data-rights" },
          { label: "Data Retention", href: "/legal/data-retention" },
          { label: "Data Location And Security", href: "/legal/data-location-and-security" },
          { label: "Children's Privacy And Age", href: "/legal/childrens-privacy-and-age" },
        ],
      },
      {
        title: "About",
        href: "/about",
        icon: "info",
        links: [
          { label: "About Us", href: "/about" },
          { label: "Contact Us", href: "/contact" },
          { label: "Pricing", href: "/pricing" },
          { label: "Sample Report", href: "/sample-report" },
          { label: "Free Sample Test", href: "/free-sample-test" },
          { label: "Site Map", href: "/site-map" },
          { label: "Our Other Products", href: "/our-other-products" },
          { label: "Awards & Recognition", href: "/recognition" },
          { label: "Fair Price Guarantee", href: "/pricing/fair-price-guarantee" },
          { label: "MyIQChecker Overview", href: "/myiqchecker" },
        ],
      },
    ],
  },
  {
    label: "Pricing",
    href: "/pricing",
    columns: [
      {
        title: "Pricing",
        href: "/pricing",
        icon: "credit",
        links: [
          { label: "Pricing", href: "/pricing" },
          { label: "Deals & Offers", href: DEALS_PATH },
          { label: "Fair Price Guarantee", href: "/pricing/fair-price-guarantee" },
        ],
      },
    ],
  },
];
