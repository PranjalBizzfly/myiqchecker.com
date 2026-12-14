import { toUrl } from "@/lib/urls";
import type { Metadata } from "next";
import { Container, PageHero } from "@/components/ui";
import { DemoForm } from "@/components/demo/demo-form";

export const metadata: Metadata = {
  title: "Book a Demo",
  description: "Choose a date and time for a MyIQChecker demo in your own time zone, Monday to Saturday.",
  alternates: { canonical: toUrl("/book-demo") },
};

export default function Page() {
  return (
    <>
      <PageHero eyebrow="Talk to our team" title="Book a Demo" intro="Pick a date and time that suits you and the team will confirm it by email." crumbs={[{ label: "Book a Demo" }]} calm />
      <Container className="max-w-5xl py-10">
        <DemoForm />
      </Container>
    </>
  );
}
