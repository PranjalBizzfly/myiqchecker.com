import { toUrl } from "@/lib/urls";
import type { Metadata } from "next";
import { Container } from "@/components/ui";

export const metadata: Metadata = {
  title: "Our Other Products",
  description: "Other software we build.",
  alternates: { canonical: toUrl("/our-other-products") },
};

/** Filled by Master Dashboard (md.js) inside the placeholder: products, search and filters. */
export default function Page() {
  return (
    <Container className="py-16">
      <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Our Other Products</h1>
      <p className="mt-3 text-lg text-ink-2">Other software we build.</p>
      <div data-md="products" className="mt-10" />
    </Container>
  );
}
