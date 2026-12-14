import { toUrl } from "@/lib/urls";
import type { Metadata } from "next";
import { PolicyPage } from "@/components/policy";

export const metadata: Metadata = {
  title: "Refund Policy",
  description:
    "MyIQChecker refunds: unused individual credits within 30 days, pro-rata organization pool refunds within 90 days, automatic credit restores and how to request one.",
  alternates: { canonical: toUrl("/refund-policy") },
};

export default function Page() {
  return (
    <PolicyPage
      slug="refund"
      crumb="Refund Policy"
      title="Refund Policy"
      intro="In short: unused credits can be refunded, credits that have been used can't, and the trial is always free."
      sections={[
        { h: "Individuals", items: ["Unused credits are refundable within 30 days of purchase.", "Credits that have been used are not refundable.", "Refunds go to the original payment method, minus the processor's non-recoverable fee (about 3%)."] },
        { h: "Organizations", items: ["Unused pool credits are refundable pro-rata within 90 days of purchase.", "Credits reserved for a candidate who doesn't take the test return to the pool automatically after 8 days."] },
        { h: "Failed tests or platform issues", items: ["If a test fails because of a platform issue, the credit is restored automatically.", "If it isn't, email support@myiqchecker.com with your test ID."] },
        { h: "How to request a refund", items: ["Email billing@myiqchecker.com with your account email and order ID.", "Requests are processed within 7 business days. The money usually arrives 5–10 business days after that."] },
        { h: "Chargebacks", items: ["Please contact us before starting a chargeback.", "Fraudulent chargebacks lead to account suspension and forfeited credits."] },
      ]}
      plain={[
        "If you bought credits as an individual and haven't used them, you can ask for your money back within 30 days of purchase. The refund goes back to the card or method you paid with, less the payment processor's fee of about 3%, which we can't recover. Once a credit has been used for a test attempt, it can't be refunded.",
        "If your organization bought a credit pool, any credits you haven't used can be refunded pro-rata within 90 days of purchase. You don't need to ask for credits that were reserved for a candidate who never took the test: after 8 days they go back into your pool by themselves.",
        "If a test fails because something went wrong on our side, the credit should come back to you automatically. If it doesn't, write to support@myiqchecker.com and include the test ID so the team can find the attempt.",
        "To request a refund, email billing@myiqchecker.com from your account email address and include your order ID. Requests are processed within 7 business days, and banks usually take a further 5 to 10 business days to show the money.",
        "If something looks wrong on your statement, please contact us before opening a chargeback with your bank. Chargebacks found to be fraudulent lead to account suspension and the loss of any remaining credits.",
        "The free trial costs nothing, so there is nothing to refund for it.",
      ]}
      related={[
        { href: "/help/refunds", label: "Help: refunds", text: "Step-by-step answers about asking for a refund." },
        { href: "/help/billing-questions", label: "Help: billing questions", text: "Charges, receipts and payment questions." },
        { href: "/legal/credits-and-account-terms", label: "Summary: credits and account terms", text: "How credits work under the Terms." },
        { href: "/legal/chargebacks-and-disputes", label: "Summary: chargebacks and disputes", text: "What to do before disputing a charge." },
        { href: "/terms-of-service", label: "Terms of Service", text: "The full rules for using MyIQChecker." },
        { href: "/contact", label: "Contact the team", text: "Billing, support and general addresses in one place." },
      ]}
    />
  );
}
