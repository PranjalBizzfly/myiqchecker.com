"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { DEALS_PATH } from "@/lib/nav";
import { toPath } from "@/lib/urls";

/** The landing page of one offer ends with the short footer; every other page keeps the full one. */
export function FooterSwitch({ full, short }: { full: ReactNode; short: ReactNode }) {
  return toPath(usePathname()).startsWith(`${DEALS_PATH}/`) ? short : full;
}
