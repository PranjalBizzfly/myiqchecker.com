/** Recognition data. `verifiedAwards` stays EMPTY until an award is issued and can be checked on the issuer's site. */
export type Recognition = {
  id: string;
  platform: string;
  mark: string;
  title: string;
  category: string;
  description: string;
  status: "verified" | "potential";
  year?: number;
  proofUrl?: string;
};

export const verifiedAwards: Recognition[] = [];

const P = (id: string, platform: string, mark: string, title: string, category: string, description: string): Recognition => ({ id, platform, mark, title, category, description, status: "potential" });

export const recognitionPlatforms: Recognition[] = [
  P("g2", "G2", "G2", "Software Reviews", "Peer review marketplace", "A peer review marketplace where verified users rate B2B software."),
  P("capterra", "Capterra", "Ca", "Software Reviews", "Software directory", "A software directory with user reviews to help businesses compare tools."),
  P("getapp", "GetApp", "GA", "Software Reviews", "App discovery", "A business app discovery site with user reviews and comparisons."),
  P("software-advice", "Software Advice", "SA", "Software Reviews", "Software advisory", "A software review and advisory platform for business buyers."),
  P("clutch", "Clutch", "Cl", "B2B Service Reviews", "B2B ratings", "A B2B ratings and reviews platform based on verified client interviews."),
  P("goodfirms", "GoodFirms", "GF", "B2B Service Reviews", "Research and reviews", "A research and review platform for service providers and software."),
  P("designrush", "DesignRush", "DR", "Agency Directory", "B2B marketplace", "A B2B marketplace that lists and ranks agencies by service."),
];

export const recognitionThemes: { title: string; description: string; platforms: string[]; icon: string }[] = [
  { title: "Industry Awards", description: "Independent industry programmes that recognise IQ assessment.", platforms: ["G2", "Clutch"], icon: "M12 15a6 6 0 1 0 0-12 6 6 0 0 0 0 12zM8.5 13.9 7 22l5-3 5 3-1.5-8.1" },
  { title: "Best Service Provider", description: "Recognition earned through verified client feedback on delivery and support.", platforms: ["Clutch", "GoodFirms"], icon: "M12 2l3 6.5 7 .8-5.2 4.8 1.4 7L12 17.6 5.8 21.1l1.4-7L2 9.3l7-.8z" },
  { title: "Best IQ Assessment Company", description: "Category listings for IQ assessment providers.", platforms: ["DesignRush", "Clutch"], icon: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10zM12 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2z" },
  { title: "B2B Service Excellence", description: "Signals of consistent quality for business customers.", platforms: ["Clutch", "GoodFirms"], icon: "M3 21h18M5 21V8l7-5 7 5v13M9 21v-6h6v6" },
  { title: "Customer Choice Awards", description: "Recognition driven by what real users say in public reviews.", platforms: ["Capterra", "GetApp", "Software Advice"], icon: "M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8z" },
  { title: "Industry Rankings", description: "Category rankings that compare providers on public review data.", platforms: ["G2", "DesignRush"], icon: "M4 20V10M10 20V4M16 20v-7M22 20H2" },
  { title: "Software & Platform Review Recognition", description: "Badges awarded by software review platforms to well reviewed products.", platforms: ["G2", "Capterra", "GetApp"], icon: "M4 4h16v12H4zM8 20h8M12 16v4M8 10l2.5 2.5L16 7" },
];
