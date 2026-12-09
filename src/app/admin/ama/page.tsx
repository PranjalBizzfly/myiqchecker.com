import type { Metadata } from "next";
import { Container } from "@/components/ui";
import { AmaAdmin } from "@/components/ama/ama-admin";

export const metadata: Metadata = {
  title: "AMA management",
  robots: { index: false, follow: false },
};

export default function Page() {
  return (
    <Container className="py-12">
      <h1 className="text-3xl font-bold tracking-tight">AMA management</h1>
      <p className="mt-2 max-w-2xl text-ink-2">Review, shortlist, answer and publish questions from the Ask Me Anything page.</p>
      <div className="mt-8">
        <AmaAdmin />
      </div>
    </Container>
  );
}
