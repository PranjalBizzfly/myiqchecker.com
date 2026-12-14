import Link from "@/components/link";
import { CalendarDays } from "lucide-react";
import { DEMO_PATH } from "@/content/demo";

/**
 * A real link to the Book a Demo page. <DemoModal/> (in the layout) turns a plain left click into the
 * popup; new-tab clicks and visitors without JavaScript get the page.
 */
export function BookDemoButton({ className }: { className?: string }) {
  return (
    <Link href={DEMO_PATH} className={className ?? "tm-btn-host inline-flex items-center justify-center gap-2 rounded-full bg-brand px-5 py-3 text-sm font-semibold text-white hover:bg-brand-ink"}>
      <CalendarDays className="size-4" aria-hidden /> Book a Demo
    </Link>
  );
}
