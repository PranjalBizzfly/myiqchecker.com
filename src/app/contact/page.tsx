import type { Metadata } from "next";
import { Suspense } from "react";
import { Clock, Mail, Shield, Wallet } from "lucide-react";
import { Button, Container, FaqList, PageHero } from "@/components/ui";
import { DetailGrid, ProseSection } from "@/components/page-sections";
import { ContactForm } from "@/components/contact-form";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact the MyIQChecker team",
  description:
    "Contact MyIQChecker about organization pricing, partnerships, support, billing or privacy. Email support Mon–Fri 9:00–18:00 IST, replies within one business day.",
  alternates: { canonical: "/contact" },
};

const CHANNELS = [
  { icon: Mail, t: "General", e: SITE.email.hello, d: "We reply within one business day." },
  { icon: Wallet, t: "Sales & partnerships", e: SITE.email.sales, d: "Volume pricing, SSO, white-label." },
  { icon: Wallet, t: "Billing & refunds", e: SITE.email.billing, d: "Include your account email and order ID." },
  { icon: Shield, t: "Privacy", e: SITE.email.privacy, d: "Data requests are answered within 30 days." },
];

const ROUTES = [
  { t: `Test or account problems: ${SITE.email.support}`, d: "Trouble signing in, a test that was interrupted, a credit that wasn't restored after a platform issue, or a report you can't open." },
  { t: `Refunds and charges: ${SITE.email.billing}`, d: "Refund requests for unused credits, questions about a charge, or anything about an order. Write from your account email." },
  { t: `Organizations and partnerships: ${SITE.email.sales}`, d: "Credit pools, volume pricing, and custom pricing, SSO or white-label for programmes above 500 candidates." },
  { t: `Personal data: ${SITE.email.privacy}`, d: "Requests to access, export, correct or delete your data, or to withdraw consent. Replies within 30 days." },
  { t: `Security reports: ${SITE.email.security}`, d: "A suspected compromise of your account, or a vulnerability you have found in the service." },
  { t: `Legal and terms: ${SITE.email.legal}`, d: "Questions about the Terms of Service or other policies. Anything else can go to the general address." },
];

const INCLUDE = [
  { t: "For a test problem", d: "The email on your account, the test ID if you have it, roughly when the problem happened, and what you saw on screen. Mention your browser and device if the test stopped or froze." },
  { t: "For a refund", d: "Send it from your account email and include the order ID. Refunds apply to unused credits within 30 days of purchase for individuals, or pro-rata for unused organization pool credits within 90 days." },
  { t: "For an organization enquiry", d: "Your organization's name, roughly how many candidates you expect to assess, and what you need, such as branded reports, staff roles or credit transfers to a partner organization." },
  { t: "For a data request", d: "Say which right you're using (access, export, correction or deletion) and send it from the email on the account so the request can be matched to your data." },
];

const CONTACT_FAQ = [
  { q: "Is there a phone number?", a: "No. MyIQChecker handles support by email, Monday to Friday, 9:00 to 18:00 IST. General messages get a reply within one business day." },
  { q: "My test stopped halfway. Have I lost my credit?", a: "Answers save automatically. If a test fails because of a platform issue, the credit is restored automatically. If it isn't, email support with your test ID." },
  { q: "I was invited by an employer or school. Who should I contact?", a: "For questions about why you were invited or what happens with your results, contact the organization that invited you. Your score and report are shared with them. For technical problems with the test itself, email support." },
  { q: "Can I get organization pricing without talking to sales?", a: "Organization pricing is quoted by the sales team in your currency. Email sales or use the form above with the organization topic selected." },
];

async function Form({ searchParams }: { searchParams: Promise<{ topic?: string | string[] }> }) {
  const { topic } = await searchParams;
  return <ContactForm topic={typeof topic === "string" ? topic : undefined} />;
}

export default function Page({ searchParams }: PageProps<"/contact">) {
  return (
    <>
      <PageHero eyebrow="Talk to our team" title="Contact" intro="For organization pricing, partnerships, or anything the FAQ doesn't cover." crumbs={[{ label: "Contact" }]} topic="people" calm />
      <Container className="grid gap-12 py-16 lg:grid-cols-[1fr_1.3fr]">
        <div className="space-y-4">
          {CHANNELS.map((c) => (
            <div key={c.e} className="flex gap-4 rounded-2xl border border-line bg-surface p-5">
              <c.icon className="size-5 shrink-0 text-brand-fg" aria-hidden />
              <div>
                <h2 className="font-semibold">{c.t}</h2>
                <a href={`mailto:${c.e}`} className="text-sm text-brand-fg hover:underline">{c.e}</a>
                <p className="mt-1 text-sm text-ink-2">{c.d}</p>
              </div>
            </div>
          ))}
          <p className="flex items-center gap-2 text-sm text-ink-2"><Clock className="size-4" aria-hidden /> Support hours: {SITE.hours}</p>
        </div>
        <Suspense fallback={<div className="h-96 rounded-3xl border border-line bg-surface" />}>
          <Form searchParams={searchParams as Promise<{ topic?: string | string[] }>} />
        </Suspense>
      </Container>
      <Container className="pb-20">
        <DetailGrid
          className="mt-0"
          title="Which address to use"
          intro="Every address is at myiqchecker.com. Writing to the right one first means your message reaches the people who can act on it, without being passed along."
          items={ROUTES}
        />
        <ProseSection
          title="Response times and support hours"
          paras={[
            `The team works ${SITE.hours}. General messages to ${SITE.email.hello} get a reply within one business day, so a message sent on a Friday evening or at the weekend will usually be answered on the next working day.`,
            `Refund requests sent to ${SITE.email.billing} are processed within 7 business days. After that, your bank or card provider typically takes another 5 to 10 business days to show the money. Data requests to ${SITE.email.privacy} are answered within 30 days.`,
            "MyIQChecker supports customers by email only. There is no phone line or walk-in address, so email is always the fastest route. If you have a test ID, an order ID or an invite email, include it: it saves a round of back-and-forth.",
          ]}
        />
        <DetailGrid
          title="What to include in your message"
          cols={2}
          items={INCLUDE}
        />
        <section className="mt-16 max-w-3xl">
          <h2 className="mb-6 text-2xl font-bold sm:text-3xl">Before you write</h2>
          <FaqList faqs={CONTACT_FAQ} />
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="/faq" variant="secondary">Read the FAQ</Button>
            <Button href="/help" variant="ghost">Browse the help centre →</Button>
          </div>
        </section>
      </Container>
    </>
  );
}
