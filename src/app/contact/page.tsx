import { toUrl } from "@/lib/urls";
import type { Metadata } from "next";
import { Suspense } from "react";
import { Mail } from "lucide-react";
import { Button, Container, FaqList, PageHero } from "@/components/ui";
import { DetailGrid, ProseSection } from "@/components/page-sections";
import { ContactForm } from "@/components/contact-form";
import { BookDemoButton } from "@/components/demo/book-demo-button";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Us about organization pricing, partnerships, support, billing or privacy. Email support Mon–Fri 9:00–18:00 IST, replies within one business day.",
  alternates: { canonical: toUrl("/contact") },
};

const EMAIL = SITE.email.hello;

const INCLUDE = [
  { t: "For a test problem", d: "The email on your account, the test ID if you have it, roughly when the problem happened, and what you saw on screen. Mention your browser and device if the test stopped or froze." },
  { t: "For a refund", d: "Send it from your account email and include the order ID. Refunds apply to unused credits within 30 days of purchase for individuals, or pro-rata for unused organization pool credits within 90 days." },
  { t: "For an organization enquiry", d: "Your organization's name, roughly how many candidates you expect to assess, and what you need, such as branded reports, staff roles or credit transfers to a partner organization." },
  { t: "For a data request", d: "Say which right you're using (access, export, correction or deletion) and send it from the email on the account so the request can be matched to your data." },
];

const CONTACT_FAQ = [
  { q: "Is there a phone number?", a: "No. MyIQChecker handles support by email, Monday to Friday, 9:00 to 18:00 IST. Messages get a reply within one business day." },
  { q: "My test stopped halfway. Have I lost my credit?", a: "Answers save automatically. If a test fails because of a platform issue, the credit is restored automatically. If it isn't, send us your test ID using the form above." },
  { q: "I was invited by an employer or school. Who should I contact?", a: "For questions about why you were invited or what happens with your results, contact the organization that invited you. Your score and report are shared with them. For technical problems with the test itself, use the form above." },
  { q: "Can I get organization pricing without talking to sales?", a: "Organization pricing is quoted by the sales team in your currency. Use the form above with the organization topic selected." },
];

async function Form({ searchParams }: { searchParams: Promise<{ topic?: string | string[] }> }) {
  const { topic } = await searchParams;
  return <ContactForm topic={typeof topic === "string" ? topic : undefined} />;
}

export default function Page({ searchParams }: PageProps<"/contact">) {
  return (
    <>
      <PageHero eyebrow="Talk to our team" title="Contact Us" intro="For organization pricing, partnerships, or anything the FAQ doesn't cover." crumbs={[{ label: "Contact Us" }]} topic="people" calm>
        <BookDemoButton />
      </PageHero>
      <Container className="grid gap-12 py-16 lg:grid-cols-[1fr_1.3fr]">
        <div className="order-2 space-y-4 lg:order-1">
          <div className="flex gap-4 rounded-2xl border border-line bg-surface p-5">
            <Mail className="size-5 shrink-0 text-brand-fg" aria-hidden />
            <div>
              <h2 className="font-semibold">Email</h2>
              <a href={`mailto:${EMAIL}`} className="text-sm text-brand-fg hover:underline">{EMAIL}</a>
              <p className="mt-1 text-sm text-ink-2">For anything: support, billing, organizations, partnerships or data requests. We reply within one business day.</p>
            </div>
          </div>
        </div>
        <div className="order-1 lg:order-2">
          <Suspense fallback={<div className="h-96 rounded-3xl border border-line bg-surface" />}>
            <Form searchParams={searchParams as Promise<{ topic?: string | string[] }>} />
          </Suspense>
        </div>
      </Container>
      <Container className="pb-20">
        <ProseSection
          title="Response times and support hours"
          paras={[
            `The team works ${SITE.hours}. Messages get a reply within one business day, so a message sent on a Friday evening or at the weekend will usually be answered on the next working day.`,
            "Refund requests are processed within 7 business days. After that, your bank or card provider typically takes another 5 to 10 business days to show the money. Data requests are answered within 30 days.",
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
