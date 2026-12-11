"use client";

import { useSyncExternalStore } from "react";

/**
 * AMA data layer (frontend only). Questions live in this browser's localStorage, so the public page
 * and the admin page only share data on the same browser. Every function here is the seam where a
 * real API call goes once a backend exists; the UI never touches storage directly.
 */

export const CATEGORIES = [
  "Personal Experiences",
  "Professional Journey",
  "Business & Entrepreneurship",
  "Knowledge & Expertise",
  "Career & Growth",
  "General Questions",
  "Other",
] as const;
export type Category = (typeof CATEGORIES)[number];

export const STATUSES = ["pending", "shortlisted", "approved", "answered", "published", "rejected", "archived"] as const;
export type Status = (typeof STATUSES)[number];
export const STATUS_LABEL: Record<Status, string> = {
  pending: "Pending Review",
  shortlisted: "Shortlisted",
  approved: "Approved",
  answered: "Answered",
  published: "Published",
  rejected: "Rejected",
  archived: "Archived",
};

export const LIMITS = { name: 60, email: 120, question: 600, minQuestion: 10, answer: 4000 };

export type AmaQuestion = {
  id: string;
  question: string;
  name: string;
  email: string;
  anonymous: boolean;
  category: Category;
  status: Status;
  shortlisted: boolean;
  answer: string;
  /** Admin opt-in to show the submitter's name publicly (only ever honoured when not anonymous) */
  showName: boolean;
  createdAt: string;
  updatedAt: string;
  publishedAt: string | null;
  adminId: string | null;
};

const KEY = "ama.questions.v1";
const LAST_KEY = "ama.lastSubmit.v1";
const EVENT = "ama:change";
const EMPTY: AmaQuestion[] = [];

let cacheRaw: string | null = null;
let cacheVal: AmaQuestion[] = EMPTY;

function read(): AmaQuestion[] {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw === cacheRaw) return cacheVal;
    cacheRaw = raw;
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    cacheVal = Array.isArray(parsed) ? (parsed as AmaQuestion[]) : EMPTY;
    return cacheVal;
  } catch {
    return EMPTY;
  }
}

function write(list: AmaQuestion[]) {
  try {
    localStorage.setItem(KEY, JSON.stringify(list));
  } catch {
    throw new Error("Could not save. Browser storage is unavailable or full.");
  }
  window.dispatchEvent(new Event(EVENT));
}

function subscribe(cb: () => void) {
  window.addEventListener(EVENT, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(EVENT, cb);
    window.removeEventListener("storage", cb);
  };
}

/** All questions. Empty during server render and the first client render. */
export function useQuestions(): AmaQuestion[] {
  return useSyncExternalStore(subscribe, read, () => EMPTY);
}

/** True once running in the browser (avoids flashing an empty state before storage is read). */
export function useHydrated(): boolean {
  return useSyncExternalStore(() => () => {}, () => true, () => false);
}

/** Public view: published only, with private fields removed. */
export type PublicQuestion = Pick<AmaQuestion, "id" | "question" | "answer" | "category" | "publishedAt"> & { author: string };

export function toPublic(list: AmaQuestion[]): PublicQuestion[] {
  return list
    .filter((q) => q.status === "published" && q.answer.trim())
    .map((q) => ({
      id: q.id,
      question: q.question,
      answer: q.answer,
      category: q.category,
      publishedAt: q.publishedAt,
      author: !q.anonymous && q.showName && q.name ? q.name : "Anonymous",
    }))
    .sort((a, b) => (b.publishedAt ?? "").localeCompare(a.publishedAt ?? ""));
}

/** Strip control characters and tags, collapse whitespace. React escapes output too; this keeps stored data clean. */
export function clean(s: string, max: number): string {
  return s
    .replace(/<[^>]*>/g, "")
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .replace(/[ \t]+/g, " ")
    .trim()
    .slice(0, max);
}

export type SubmitInput = { name: string; email: string; category: string; question: string; anonymous: boolean; website?: string };
export type SubmitErrors = Partial<Record<"name" | "email" | "category" | "question" | "form", string>>;

export function validate(i: SubmitInput): SubmitErrors {
  const e: SubmitErrors = {};
  const q = clean(i.question, LIMITS.question + 1);
  if (!q) e.question = "Please type your question.";
  else if (q.length < LIMITS.minQuestion) e.question = `Please add a little more detail (at least ${LIMITS.minQuestion} characters, ${q.length} so far).`;
  else if (q.length > LIMITS.question) e.question = `Please keep it under ${LIMITS.question} characters.`;
  else if ((q.match(/\p{L}/gu) ?? []).length < 5 || q.split(" ").filter((w) => /\p{L}/u.test(w)).length < 2) e.question = "Please write your question in words, at least two of them.";
  else if (/(.)\1{7,}/u.test(q)) e.question = "That looks like repeated characters. Please rephrase your question.";
  else if ((q.match(/https?:\/\/|www\./gi) ?? []).length > 1) e.question = "Please include at most one link in your question.";
  const name = i.name.trim();
  if (!i.anonymous && name && (name.length < 2 || name.length > LIMITS.name || !/^[\p{L}][\p{L}\s'.-]*$/u.test(name))) e.name = "Use 2 to 60 letters, spaces, apostrophes, hyphens or full stops.";
  const em = i.email.trim();
  if (!i.anonymous && em && (em.length > LIMITS.email || !/^[^\s@]+@[^\s@.]+(\.[^\s@.]+)*\.[^\s@.]{2,}$/.test(em) || /\.\./.test(em))) e.email = "Please enter a valid email, like name@example.com.";
  if (!CATEGORIES.includes(i.category as Category)) e.category = "Please choose a category.";
  return e;
}

const newId = () => (crypto.randomUUID ? crypto.randomUUID() : `q_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`);

/** Simulated network latency so loading states are real and double-clicks are visible. */
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

export async function submitQuestion(i: SubmitInput): Promise<{ ok: true } | { ok: false; errors: SubmitErrors }> {
  await wait(600);
  // Honeypot: bots fill the hidden field. Pretend success, store nothing.
  if (i.website) return { ok: true };
  const errors = validate(i);
  if (Object.keys(errors).length) return { ok: false, errors };

  const last = Number(localStorage.getItem(LAST_KEY) ?? 0);
  if (Date.now() - last < 15_000) return { ok: false, errors: { form: "You are submitting too quickly. Please wait a few seconds and try again." } };

  const text = clean(i.question, LIMITS.question);
  const list = read();
  if (list.some((q) => q.question.toLowerCase() === text.toLowerCase() && Date.now() - Date.parse(q.createdAt) < 86_400_000)) {
    return { ok: false, errors: { form: "That exact question was already submitted. Thank you, it is in the review queue." } };
  }
  const now = new Date().toISOString();
  const item: AmaQuestion = {
    id: newId(),
    question: text,
    // Anonymous submissions never keep identity at all
    name: i.anonymous ? "" : clean(i.name, LIMITS.name),
    email: i.anonymous ? "" : clean(i.email, LIMITS.email),
    anonymous: i.anonymous,
    category: i.category as Category,
    status: "pending",
    shortlisted: false,
    answer: "",
    showName: false,
    createdAt: now,
    updatedAt: now,
    publishedAt: null,
    adminId: null,
  };
  try {
    write([item, ...list]);
    localStorage.setItem(LAST_KEY, String(Date.now()));
  } catch (err) {
    return { ok: false, errors: { form: err instanceof Error ? err.message : "Something went wrong. Please try again." } };
  }
  return { ok: true };
}

const ADMIN_ID = "admin";

export function updateQuestion(id: string, patch: Partial<AmaQuestion>) {
  const now = new Date().toISOString();
  write(
    read().map((q) => {
      if (q.id !== id) return q;
      const next = { ...q, ...patch, updatedAt: now, adminId: ADMIN_ID };
      // Never allow a name to be shown for an anonymous submission
      if (next.anonymous) next.showName = false;
      return next;
    }),
  );
}

export function bulkUpdate(ids: string[], patch: Partial<AmaQuestion>) {
  const set = new Set(ids);
  const now = new Date().toISOString();
  write(read().map((q) => (set.has(q.id) ? { ...q, ...patch, updatedAt: now, adminId: ADMIN_ID } : q)));
}

export function deleteQuestions(ids: string[]) {
  const set = new Set(ids);
  write(read().filter((q) => !set.has(q.id)));
}

export function setShortlist(ids: string[], on: boolean) {
  const set = new Set(ids);
  const now = new Date().toISOString();
  write(
    read().map((q) => {
      if (!set.has(q.id)) return q;
      const status: Status = on ? (q.status === "pending" ? "shortlisted" : q.status) : q.status === "shortlisted" ? "pending" : q.status;
      return { ...q, shortlisted: on, status, updatedAt: now, adminId: ADMIN_ID };
    }),
  );
}

/** Save the answer. Drafts stay unpublished; a saved answer on an approved/shortlisted item marks it Answered. */
export function saveAnswer(id: string, answer: string) {
  const text = clean(answer, LIMITS.answer);
  const q = read().find((x) => x.id === id);
  if (!q) return;
  const status: Status = q.status === "published" ? "published" : text ? (q.status === "rejected" || q.status === "archived" ? q.status : "answered") : q.status === "answered" ? "approved" : q.status;
  updateQuestion(id, { answer: text, status });
}

export function publish(id: string) {
  const q = read().find((x) => x.id === id);
  if (!q || !q.answer.trim()) throw new Error("Write an answer before publishing.");
  updateQuestion(id, { status: "published", publishedAt: q.publishedAt ?? new Date().toISOString() });
}

export function unpublish(id: string) {
  updateQuestion(id, { status: "answered", publishedAt: null });
}
