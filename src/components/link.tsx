import NextLink from "next/link";
import type { ComponentProps } from "react";
import { toUrl } from "@/lib/urls";

/** next/link that writes the menu-shaped public address for internal hrefs. */
export default function Link({ href, ...props }: ComponentProps<typeof NextLink>) {
  return <NextLink href={typeof href === "string" ? toUrl(href) : href} {...props} />;
}
