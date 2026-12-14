import type { ReactNode } from "react";
import { SITE } from "@/lib/site";

type Network = "facebook" | "instagram" | "linkedin" | "x" | "youtube";

const PATHS: Record<Network, ReactNode> = {
  facebook: <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.5V4.4c-.3 0-1.2-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.8v2.4H8v3h2.6V21h2.9z" fill="currentColor" />,
  instagram: (
    <>
      <rect x="4" y="4" width="16" height="16" rx="4.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="12" cy="12" r="3.6" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="16.9" cy="7.1" r="1.1" fill="currentColor" />
    </>
  ),
  linkedin: <path d="M6.9 8.6H4.1V20h2.8V8.6zM5.5 4a1.6 1.6 0 1 0 0 3.3 1.6 1.6 0 0 0 0-3.3zM20 13.4c0-3-1.6-4.9-4.2-4.9-1.4 0-2.4.8-2.8 1.5V8.6h-2.7V20H13v-6c0-1.5.6-2.6 2-2.6 1.3 0 1.9 1 1.9 2.6v6H20v-6.6z" fill="currentColor" />,
  x: <path d="M17.6 4h2.7l-5.9 6.8L21.3 20h-5.4l-4.3-5.6L6.7 20H4l6.3-7.2L3.7 4h5.5l3.9 5.1L17.6 4zm-1 14.4h1.5L8.3 5.5H6.7l9.9 12.9z" fill="currentColor" />,
  youtube: <path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2 26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.8zM10 15V9l5.2 3L10 15z" fill="currentColor" />,
};

/** All networks, in display order. A blank address in site.ts shows the icon without a link. */
export const SOCIAL_LINKS = (
  [
    ["facebook", SITE.social.facebook, "Facebook"],
    ["instagram", SITE.social.instagram, "Instagram"],
    ["linkedin", SITE.social.linkedin, "LinkedIn"],
    ["x", SITE.social.twitter, "X (Twitter)"],
    ["youtube", SITE.social.youtube, "YouTube"],
  ] as const
)
  .map(([network, url, label]) => ({ network, url: url || null, label }));

export function SocialIcon({ name, className = "size-4" }: { name: Network; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      {PATHS[name]}
    </svg>
  );
}
