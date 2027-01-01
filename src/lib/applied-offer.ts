"use client";

import { useSyncExternalStore } from "react";
import type { PriceKey } from "@/content/pricing";
import type { AppliedOffer, CodeCheck } from "./offer-code";

/**
 * The offer the visitor has claimed: kept for the whole visit (sessionStorage), so it survives moving between pages.
 * Only the code is stored. Its discount always comes from the server's check, never from the address or the storage.
 */
export type OfferState = { status: "none" | "checking" | "applied" | "upcoming" | "unavailable" | "failed"; code: string; offer?: AppliedOffer; start?: string };

const KEY = "offer-code";
const NONE: OfferState = { status: "none", code: "" };
let state = NONE;
let run = 0;
let timer = 0;
const listeners = new Set<() => void>();
const set = (next: OfferState) => {
  state = next;
  listeners.forEach((l) => l());
};
const store = (code: string) => {
  try {
    if (code) sessionStorage.setItem(KEY, code);
    else sessionStorage.removeItem(KEY);
  } catch {
    /* storage blocked: the code stays in the address */
  }
};
const stored = () => {
  try {
    return sessionStorage.getItem(KEY) ?? "";
  } catch {
    return "";
  }
};

/** True once the visitor has claimed an offer, or arrives with a code in the address. */
export const hasClaimed = () => Boolean(stored()) || new URLSearchParams(window.location.search).has("coupon");

/** Asks the server about a code. A remembered code that is no longer valid is dropped without a message. */
export async function applyCode(code: string, remembered = false) {
  const id = ++run;
  window.clearTimeout(timer);
  if (state.status !== "applied" || state.code !== code) set({ status: "checking", code });
  let next: OfferState;
  try {
    const res = await fetch("/api/offer-code?" + new URLSearchParams({ code }), { cache: "no-store" });
    if (!res.ok) throw new Error(String(res.status));
    const r = (await res.json()) as CodeCheck;
    if (r.ok) next = { status: "applied", code: r.offer.code, offer: r.offer };
    else if (r.reason === "upcoming") next = { status: "upcoming", code, start: r.start };
    else next = { status: "unavailable", code };
  } catch {
    next = { status: "failed", code };
  }
  if (id !== run) return; // a newer code was chosen meanwhile
  if (next.status !== "failed") store(next.status === "applied" ? next.code : "");
  // Check again when the offer ends, for a page that stays open
  if (next.offer) timer = window.setTimeout(() => void applyCode(code), Math.min(2 ** 31 - 1, Math.max(1000, next.offer.endsAt - Date.now() + 1000)));
  set(remembered && (next.status === "upcoming" || next.status === "unavailable") ? NONE : next);
}

/** The code remembered from an earlier page of this visit. */
export function applyRemembered() {
  const code = stored();
  if (code) void applyCode(code, true);
}

export function removeOffer() {
  run++;
  window.clearTimeout(timer);
  store("");
  set(NONE);
}

const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => listeners.delete(l);
};
export const useAppliedOffer = () => useSyncExternalStore(subscribe, () => state, () => NONE);

/** Only the remembered code, for links on other pages; the server checks it when such a link is used. */
export const useRememberedCode = () => useSyncExternalStore(subscribe, stored, () => "");

// ── The plan chosen for the offer, kept for the visit like the code ──
const PLAN_KEY = "offer-plan";
let plan = "";
const planNow = () => {
  if (!plan)
    try {
      plan = sessionStorage.getItem(PLAN_KEY) ?? "";
    } catch {
      /* storage blocked */
    }
  return plan;
};
export function setPlan(next: PriceKey) {
  plan = next;
  try {
    sessionStorage.setItem(PLAN_KEY, next);
  } catch {
    /* storage blocked: kept until the page is reloaded */
  }
  listeners.forEach((l) => l());
}
export const usePlan = () => useSyncExternalStore(subscribe, planNow, () => "");
