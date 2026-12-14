import { toUrl } from "@/lib/urls";
import type { Metadata } from "next";
import { PolicyPage } from "@/components/policy";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How MyIQChecker collects, uses, stores and protects account, test and payment data, where it is stored, how long it is kept and your rights.",
  alternates: { canonical: toUrl("/privacy-policy") },
};

export default function Page() {
  return (
    <PolicyPage
      slug="privacy"
      crumb="Privacy Policy"
      title="Privacy Policy"
      intro="What data MyIQChecker collects, why, where it's stored, and the rights you have over it."
      sections={[
        { h: "Data we collect", items: ["Account data: name, email, hashed password and role.", "Test data: answers, timing, device fingerprint and scores.", "Payment data is handled by payment processors. We store only the last four digits and a processor token.", "Operational data: IP address, user-agent and request logs, kept for 30 days.", "Cookies: essential session cookies, plus analytics only with your consent."] },
        { h: "How we use it", items: ["To deliver your test and report.", "To improve the question bank and re-fit norms, using anonymized data only.", "To detect fraud and piracy.", "To send transactional emails.", "We do not sell personal data, and we do not use individual answers or scores to train third-party AI models."] },
        { h: "Lawful bases (GDPR)", items: ["Contract, legitimate interest and consent."] },
        { h: "Sharing", items: ["With sub-processors for payments, email and error monitoring.", "If an organization invited you to take a test, your score and report are shared with that organization."] },
        { h: "Where data is stored and how it's protected", items: ["Data is stored in the EU (Frankfurt) or India (Mumbai), depending on where your account was created.", "Data and backups are encrypted with AES-256 at rest and TLS 1.3 in transit."] },
        { h: "Retention", items: ["Account data: until you delete your account.", "Test results: 5 years.", "Operational logs: 30 days.", "Payment records: 7 years, for tax purposes."] },
        { h: "Your rights", items: ["Access and export, correction, deletion, withdrawal of consent, and the right to complain to a data protection authority.", "Contact privacy@myiqchecker.com. We reply within 30 days."] },
        { h: "Children", items: ["We do not knowingly collect data from children under 13. To request deletion, email privacy@myiqchecker.com."] },
        { h: "Changes", items: ["We announce material changes 14 days in advance by email and in the app."] },
      ]}
      plain={[
        "To run your account and your test, MyIQChecker keeps your name, email, a hashed version of your password and your role, along with your answers, timings, a device fingerprint and your scores. Card details stay with the payment processor. Only the last four digits and a processor token are stored.",
        "Your data is used to deliver your test and report, to catch fraud and piracy, and to send transactional emails. Improving the question bank and re-fitting norms only uses anonymized data. Your personal data is not sold, and your individual answers and scores are not used to train third-party AI models.",
        "If an organization invited you to take the test, that organization receives your score and report. Otherwise, data is shared only with the sub-processors that handle payments, email and error monitoring.",
        "Depending on where your account was created, your data is stored in the EU (Frankfurt) or in India (Mumbai). It's encrypted with AES-256 at rest and TLS 1.3 in transit.",
        "Test results are kept for 5 years, operational logs for 30 days and payment records for 7 years for tax purposes. Account data is kept until you delete your account.",
        "You can ask to access, export, correct or delete your data, or withdraw consent, by writing to privacy@myiqchecker.com, and you'll get a reply within 30 days. You can also complain to a data protection authority. Material changes to this policy are announced 14 days in advance by email and in the app.",
      ]}
      related={[
        { href: "/legal/your-data-rights", label: "Summary: your data rights", text: "How to access, export, correct or delete your data." },
        { href: "/legal/data-retention", label: "Summary: data retention", text: "How long each kind of data is kept." },
        { href: "/legal/data-location-and-security", label: "Summary: data location and security", text: "Where data is stored and how it's protected." },
        { href: "/legal/childrens-privacy-and-age", label: "Summary: children's privacy and age", text: "Age limits and deletion requests." },
        { href: "/help/how-my-data-is-used", label: "Help: how my data is used", text: "A short help-centre answer." },
        { href: "/contact", label: "Contact the team", text: "Privacy requests go to privacy@myiqchecker.com." },
      ]}
    />
  );
}
