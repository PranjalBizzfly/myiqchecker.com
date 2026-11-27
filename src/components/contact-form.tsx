"use client";

import { useState, type FormEvent } from "react";
import { SITE } from "@/lib/site";

type Errors = Partial<Record<"name" | "email" | "message", string>>;

/**
 * There is no form backend in this project. On submit, the form validates input and then opens the
 * visitor's email app with a pre-filled message to the right address. It never reports a "sent" state.
 */
export function ContactForm({ topic }: { topic?: string }) {
  const isOrg = topic === "org";
  const to = isOrg ? SITE.email.sales : SITE.email.hello;
  const [errors, setErrors] = useState<Errors>({});
  const [opened, setOpened] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const name = String(fd.get("name") ?? "").trim();
    const email = String(fd.get("email") ?? "").trim();
    const company = String(fd.get("company") ?? "").trim();
    const message = String(fd.get("message") ?? "").trim();
    const next: Errors = {};
    if (name.length < 2) next.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = "Please enter a valid email address.";
    if (message.length < 10) next.message = "Please write at least 10 characters.";
    setErrors(next);
    if (Object.keys(next).length) return;
    const subject = isOrg ? `Organization enquiry${company ? ` — ${company}` : ""}` : `Website enquiry from ${name}`;
    const body = `${message}\n\n—\nName: ${name}\nEmail: ${email}${company ? `\nCompany: ${company}` : ""}`;
    window.location.href = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setOpened(true);
  }

  const field = "mt-1.5 w-full rounded-xl border border-line bg-surface px-4 py-3 text-sm outline-none focus:border-brand";
  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5 rounded-3xl border border-line bg-surface p-6 sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block text-sm font-medium">
          Name
          <input name="name" autoComplete="name" className={field} aria-invalid={!!errors.name} aria-describedby="err-name" />
          {errors.name && <span id="err-name" className="mt-1 block text-xs text-bad">{errors.name}</span>}
        </label>
        <label className="block text-sm font-medium">
          Email
          <input name="email" type="email" autoComplete="email" className={field} aria-invalid={!!errors.email} aria-describedby="err-email" />
          {errors.email && <span id="err-email" className="mt-1 block text-xs text-bad">{errors.email}</span>}
        </label>
      </div>
      <label className="block text-sm font-medium">
        Company <span className="text-muted">(optional)</span>
        <input name="company" autoComplete="organization" className={field} />
      </label>
      <label className="block text-sm font-medium">
        Message
        <textarea name="message" rows={5} className={field} aria-invalid={!!errors.message} aria-describedby="err-message" />
        {errors.message && <span id="err-message" className="mt-1 block text-xs text-bad">{errors.message}</span>}
      </label>
      <button type="submit" className="w-full rounded-full bg-brand py-3 text-sm font-semibold text-white hover:bg-brand-ink sm:w-auto sm:px-8">
        Open email to {to}
      </button>
      <p className="text-xs text-muted" aria-live="polite">
        {opened
          ? `Your email app should now open with the message filled in. If it doesn't, write to ${to} directly.`
          : "Submitting opens your email app with this message pre-filled. We reply within one business day."}
      </p>
    </form>
  );
}
