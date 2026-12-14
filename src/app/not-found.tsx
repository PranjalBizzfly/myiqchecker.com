import Link from "@/components/link";
import { Container } from "@/components/ui";

export default function NotFound() {
  return (
    <Container className="flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <p className="font-display text-7xl font-bold text-brand-fg">404</p>
      <h1 className="mt-4 text-3xl font-bold">This page doesn&apos;t exist</h1>
      <p className="mt-3 max-w-md text-ink-2">The link may be outdated or mistyped. These pages might help:</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/" className="rounded-full bg-brand px-5 py-3 text-sm font-semibold text-white">Home</Link>
        <Link href="/site-map" className="rounded-full border border-line px-5 py-3 text-sm font-semibold">Site map</Link>
        <Link href="/help" className="rounded-full border border-line px-5 py-3 text-sm font-semibold">Help centre</Link>
      </div>
    </Container>
  );
}
