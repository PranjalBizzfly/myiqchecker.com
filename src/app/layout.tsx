import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import "./sections.css";
import "./premium-3d.css";
import "./intro.css";
import "./typography.css";
import "./footer-recognition.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { SITE } from "@/lib/site";
import { MD_MODE_INIT_SCRIPT, THEME_INIT_SCRIPT } from "@/components/theme-toggle";
import { MD_DASHBOARD_URL, MD_PUBLIC_KEY } from "@/lib/md-config";
import { AnimationGate } from "@/components/fx/animation-gate";
import { TextMotion } from "@/components/type/text-motion";
import { RouteScrollReset } from "@/components/route-scroll-reset";
import { AmaWidget } from "@/components/ama/ama-widget";
import { SalesforgeTracking } from "@/components/salesforge-tracking";
import { DemoModal } from "@/components/demo/demo-modal";
import { SiteChrome } from "@/components/demo/site-chrome";
import { FloatingActions } from "@/components/offers/floating-actions";

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fafafc" },
    { media: "(prefers-color-scheme: dark)", color: "#08090a" },
  ],
};

// Typography: Space Grotesk (display), Inter (reading), JetBrains Mono (scores, numbers, indicators)
const body = Inter({ variable: "--font-body", subsets: ["latin"], display: "swap" });
const display = Space_Grotesk({ variable: "--font-display", subsets: ["latin"], display: "swap" });
const mono = JetBrains_Mono({ variable: "--font-mono", subsets: ["latin"], display: "swap", weight: ["400", "500", "700"] });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "MyIQChecker — Know your real IQ in 20 minutes",
    template: "%s | MyIQChecker",
  },
  description:
    "Image-based, language-independent IQ assessment for individuals and organizations. Free 20-question trial, 10-page report, pay per test.",
  openGraph: { siteName: SITE.name, type: "website", locale: "en" },
  twitter: { card: "summary_large_image", site: "@myiqchecker" },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${body.variable} ${display.variable} ${mono.variable} antialiased`}
      // Next 16: lets the router turn off CSS smooth scrolling during navigation, so new pages open at the top
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        {/* Master Dashboard: starting theme for Help, then the one connector tag (every page, signed out too) */}
        <script dangerouslySetInnerHTML={{ __html: MD_MODE_INIT_SCRIPT }} />
        {MD_PUBLIC_KEY && <script src={`${MD_DASHBOARD_URL}/md.js`} data-key={MD_PUBLIC_KEY} defer />}
      </head>
      <body className="flex min-h-screen flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-surface focus:px-4 focus:py-2"
        >
          Skip to content
        </a>
        <SiteChrome><Header /></SiteChrome>
        <main id="main" className="flex-1">
          {children}
        </main>
        <SiteChrome><Footer /></SiteChrome>
        <AnimationGate />
        <TextMotion />
        <RouteScrollReset />
        <SalesforgeTracking />
        <SiteChrome><AmaWidget /><FloatingActions /></SiteChrome>
        <DemoModal />
      </body>
    </html>
  );
}
