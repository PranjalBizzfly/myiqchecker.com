import { toUrl } from "@/lib/urls";
import type { Metadata } from "next";
import "./landing.css";
import { MqLanding } from "@/components/landing/mq-landing";

export const metadata: Metadata = {
  title: "MyIQChecker Overview",
  description: "A tour of MyIQChecker: a free 20-question picture-based IQ trial, a 10-page report, attempt comparison and credit pools for organizations.",
  alternates: { canonical: toUrl("/myiqchecker") },
};

export default function Page() {
  return <MqLanding />;
}
