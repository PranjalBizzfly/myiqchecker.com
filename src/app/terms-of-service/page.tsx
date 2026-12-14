import { toUrl } from "@/lib/urls";
import type { Metadata } from "next";
import { PolicyPage } from "@/components/policy";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "MyIQChecker Terms of Service: eligibility, accounts, honest use, credits, intellectual property, acceptable use, liability and governing law.",
  alternates: { canonical: toUrl("/terms-of-service") },
};

export default function Page() {
  return (
    <PolicyPage
      slug="terms"
      crumb="Terms Of Service"
      title="Terms Of Service"
      intro="The rules for using MyIQChecker. By using the service you accept these terms."
      sections={[
        { h: "Eligibility", items: ["You must be at least 13, or the digital-consent age where you live, to take the test.", "Under-18s need parental consent."] },
        { h: "Your account", items: ["Keep your password confidential.", "Report a suspected compromise to security@myiqchecker.com.", "One person per account."] },
        { h: "Honest use", items: ["Work alone.", "Don't use outside aids unless they're permitted.", "Don't record or distribute test items."] },
        { h: "Credits", items: ["Each test attempt uses one credit.", "Credits never expire while they're in your account or an organization pool.", "Organization-pool reservations expire after 8 days and the credit returns to the pool."] },
        { h: "Intellectual property", items: ["Items, algorithms and templates are owned by MyIQChecker.", "You get a personal, non-transferable licence to view your own report."] },
        { h: "Not a clinical assessment", items: ["Reports are informational. They are not a clinical or diagnostic assessment."] },
        { h: "Acceptable use", items: ["No reverse-engineering or scraping.", "No unauthorized probing of the service.", "No illegal, defamatory or harassing content.", "No resale or sublicensing without a written commercial agreement."] },
        { h: "Termination", items: ["Accounts that violate these terms can be suspended. Unused credits are forfeited in that case."] },
        { h: "Liability", items: ["The service is provided \"as is\".", "Total liability is capped at the amount you paid in the previous 12 months or USD 100, whichever is greater."] },
        { h: "Changes and governing law", items: ["Changes are announced with 14 days' notice.", "These terms are governed by the laws of India. The courts of Bengaluru have exclusive jurisdiction.", "Contact: legal@myiqchecker.com."] },
      ]}
      plain={[
        "You need to be at least 13, or the age of digital consent where you live, to take a test. If you are under 18, a parent or guardian needs to agree first.",
        "Each account belongs to one person. Keep your password to yourself, and if you think someone else has got into your account, tell security@myiqchecker.com.",
        "A score only means something if the test was taken honestly. That's why you're asked to work alone, not use outside aids unless they're permitted, and never record or share the questions.",
        "Every test attempt uses one credit. Credits don't expire while they sit in your account or in an organization pool. In a pool, a credit reserved for a candidate is released back to the pool after 8 days if it isn't used.",
        "The questions, scoring algorithms and report templates belong to MyIQChecker. You can view your own report under a personal licence that you can't transfer to someone else. Reports are informational and are not a clinical or diagnostic assessment.",
        "Don't scrape, reverse-engineer or probe the service without permission, don't post illegal or abusive content, and don't resell access without a written commercial agreement. Breaking these terms can lead to suspension, and unused credits are forfeited if that happens.",
        "The service is provided as is. Liability is capped at what you paid in the previous 12 months or USD 100, whichever is greater. Changes to these terms come with 14 days' notice, and the terms are governed by the laws of India, with the courts of Bengaluru having exclusive jurisdiction.",
      ]}
      related={[
        { href: "/legal/acceptable-use-and-honest-testing", label: "Summary: acceptable use and honest testing", text: "The honest-use rules in plain language." },
        { href: "/legal/credits-and-account-terms", label: "Summary: credits and account terms", text: "How credits and accounts work." },
        { href: "/legal/childrens-privacy-and-age", label: "Summary: children's privacy and age", text: "Age limits and parental consent." },
        { href: "/legal/chargebacks-and-disputes", label: "Summary: chargebacks and disputes", text: "Disputing a charge and what follows." },
        { href: "/privacy-policy", label: "Privacy Policy", text: "How your data is collected, stored and protected." },
        { href: "/refund-policy", label: "Refund Policy", text: "When credits can be refunded." },
      ]}
    />
  );
}
