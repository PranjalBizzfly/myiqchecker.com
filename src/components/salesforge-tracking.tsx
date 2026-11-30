"use client";

import { useEffect } from "react";

const KEY = "salesforge-utm";
const UTM = ["source", "medium", "campaign", "term", "content"];

/** Keeps the utm_* values of the first landing URL for this visit, so lead forms can send them. */
export function SalesforgeTracking() {
  useEffect(() => {
    try {
      if (sessionStorage.getItem(KEY)) return;
      const q = new URLSearchParams(location.search);
      const utm: Record<string, string> = {};
      for (const k of UTM) {
        const v = q.get(`utm_${k}`);
        if (v) utm[k] = v.slice(0, 200);
      }
      sessionStorage.setItem(KEY, JSON.stringify(utm));
    } catch {}
  }, []);
  return null;
}

/** Page and first-landing UTM data to add to a lead form's JSON. */
export function salesforgeTracking() {
  let utm: Record<string, string> = {};
  try {
    utm = JSON.parse(sessionStorage.getItem(KEY) ?? "{}");
  } catch {}
  return { page: { url: location.href, title: document.title }, utm };
}
