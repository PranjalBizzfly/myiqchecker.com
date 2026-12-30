import type { Metadata } from "next";
import { toUrl } from "@/lib/urls";
import { BookingFlow } from "@/components/demo/booking-flow";

export const metadata: Metadata = {
  title: "Book a Demo",
  description: "Choose a date and time for a MyIQChecker demo in your own time zone, Monday to Saturday.",
  alternates: { canonical: toUrl("/book-demo") },
};

/** Only the logo and the booking steps: SiteChrome (in the layout) leaves out the header, footer and floating buttons here. */
export default function Page() {
  return <BookingFlow />;
}
