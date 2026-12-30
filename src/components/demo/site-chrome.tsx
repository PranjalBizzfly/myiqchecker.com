"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { DEMO_PATH } from "@/content/demo";
import { toPath } from "@/lib/urls";

/** The site header, footer and floating buttons: on every page except the booking page, which shows only its steps. */
export function SiteChrome({ children }: { children: ReactNode }) {
  return toPath(usePathname()) === DEMO_PATH ? null : children;
}
