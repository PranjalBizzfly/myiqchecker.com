import type { Metadata } from "next";
import { Container } from "@/components/ui";
import { MdCustomPage } from "@/components/md-legal";

export const metadata: Metadata = { robots: { index: false } };

/** Extra legal pages written only in Master Dashboard (Site content → pages, mode "text"). */
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return (
    <Container className="max-w-3xl py-16">
      <MdCustomPage slug={slug} />
    </Container>
  );
}
