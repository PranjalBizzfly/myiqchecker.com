"use client";

import dynamic from "next/dynamic";

/** Client-only loader so the intro (and its three.js chunk) never affects server HTML or SEO. */
const IntroExperience = dynamic(() => import("./intro-experience"), { ssr: false });

export function IntroGate() {
  return <IntroExperience />;
}
