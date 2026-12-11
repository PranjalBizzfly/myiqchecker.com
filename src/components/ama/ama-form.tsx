"use client";

import { useRef, useState, type FormEvent } from "react";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { CATEGORIES, LIMITS, submitQuestion, validate, type SubmitErrors } from "@/lib/ama";

const field = "mt-2 w-full rounded-xl border border-line bg-bg px-4 py-3 text-base text-ink outline-none transition placeholder:text-muted focus:border-brand/60 focus:ring-2 focus:ring-brand/20 disabled:opacity-60";

export function AmaForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [category, setCategory] = useState("");
  const [question, setQuestion] = useState("");
  const [anonymous, setAnonymous] = useState(false);
  const [website, setWebsite] = useState(""); // honeypot
  const [errors, setErrors] = useState<SubmitErrors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const busy = useRef(false);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (busy.current) return; // blocks repeated clicks before state updates
    const input = { name, email, category, question, anonymous, website };
    const found = validate(input);
    setErrors(found);
    if (Object.keys(found).length) {
      document.getElementById(found.question ? "ama-question" : found.category ? "ama-category" : "ama-email")?.focus();
      return;
    }
    busy.current = true;
    setStatus("sending");
    try {
      const res = await submitQuestion(input);
      if (res.ok) {
        setStatus("sent");
        setName(""); setEmail(""); setCategory(""); setQuestion(""); setAnonymous(false);
      } else {
        setErrors(res.errors);
        setStatus("idle");
      }
    } catch {
      setErrors({ form: "Something went wrong while sending. Please try again." });
      setStatus("idle");
    } finally {
      busy.current = false;
    }
  }

  if (status === "sent") {
    return (
      <div role="status" className="rounded-3xl border border-brand/30 bg-surface p-8 text-center sm:p-10">
        <span className="mx-auto flex size-14 items-center justify-center rounded-full bg-brand/10 ring-1 ring-inset ring-brand/25">
          <CheckCircle2 className="size-7 text-brand-fg" aria-hidden />
        </span>
        <h3 className="mt-5 text-2xl font-bold">Thank you for your question!</h3>
        <p className="mt-3 leading-7 text-ink-2">
          Your question has been submitted successfully. It will be reviewed before being published.
        </p>
        <button type="button" onClick={() => setStatus("idle")} className="mt-6 rounded-full border border-line px-5 py-2.5 text-sm font-semibold transition hover:border-brand/50">
          Ask another question
        </button>
      </div>
    );
  }

  const err = (k: keyof SubmitErrors) =>
    errors[k] ? <p id={`ama-${k}-err`} role="alert" className="mt-1.5 text-sm text-bad">{errors[k]}</p> : null;
  const left = LIMITS.question - question.length;

  return (
    <form onSubmit={onSubmit} noValidate aria-busy={status === "sending"} className="rounded-3xl border border-line bg-surface p-6 sm:p-8">
      <h2 className="text-2xl font-bold">Submit your question</h2>
      <p className="mt-2 text-sm leading-6 text-ink-2">Only the question is required. Questions are reviewed before anything is published.</p>

      {errors.form && <p role="alert" className="mt-5 rounded-xl border border-bad/40 bg-bad/10 px-4 py-3 text-sm text-bad">{errors.form}</p>}

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="ama-name" className="text-sm font-semibold">Your name <span className="font-normal text-muted">(optional)</span></label>
          <input id="ama-name" aria-invalid={!!errors.name} value={name} onChange={(e) => setName(e.target.value)} maxLength={LIMITS.name} autoComplete="name" disabled={anonymous || status === "sending"} placeholder={anonymous ? "Hidden for anonymous questions" : "Your name"} className={field} />
          {err("name")}
        </div>
        <div>
          <label htmlFor="ama-email" className="text-sm font-semibold">Email <span className="font-normal text-muted">(optional, for follow-up)</span></label>
          <input id="ama-email" type="email" inputMode="email" value={email} onChange={(e) => setEmail(e.target.value)} maxLength={LIMITS.email} autoComplete="email" disabled={anonymous || status === "sending"} aria-invalid={!!errors.email} aria-describedby={errors.email ? "ama-email-err" : undefined} placeholder={anonymous ? "Not collected" : "you@example.com"} className={field} />
          {err("email")}
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor="ama-category" className="text-sm font-semibold">Category</label>
        <select id="ama-category" value={category} onChange={(e) => setCategory(e.target.value)} disabled={status === "sending"} aria-invalid={!!errors.category} aria-describedby={errors.category ? "ama-category-err" : undefined} className={field}>
          <option value="">Choose a category</option>
          {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
        {err("category")}
      </div>

      <div className="mt-5">
        <div className="flex items-baseline justify-between gap-3">
          <label htmlFor="ama-question" className="text-sm font-semibold">Your question</label>
          <span aria-live="polite" className={`text-xs ${left < 40 ? "text-bad" : "text-muted"}`}>{left} left</span>
        </div>
        <textarea id="ama-question" rows={5} value={question} onChange={(e) => setQuestion(e.target.value)} maxLength={LIMITS.question} disabled={status === "sending"} aria-required="true" aria-invalid={!!errors.question} aria-describedby={errors.question ? "ama-question-err" : undefined} placeholder="What would you like to ask?" className={`${field} resize-y`} />
        {err("question")}
      </div>

      <label className="mt-5 flex cursor-pointer items-start gap-3 rounded-xl border border-line bg-bg p-4">
        <input type="checkbox" checked={anonymous} onChange={(e) => setAnonymous(e.target.checked)} disabled={status === "sending"} className="mt-1 size-4 accent-[var(--brand)]" />
        <span className="text-sm leading-6">
          <span className="font-semibold">Submit anonymously</span>
          <span className="block text-ink-2">Your name and email are not saved with the question, and it is shown publicly as &ldquo;Anonymous&rdquo;. We will not be able to follow up with you.</span>
        </span>
      </label>

      {/* Honeypot: hidden from people, tempting to bots */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>Website<input tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} /></label>
      </div>

      <button type="submit" disabled={status === "sending"} className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-brand px-6 py-3 font-semibold text-white transition hover:bg-brand-ink disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto">
        {status === "sending" ? <><Loader2 className="size-4 animate-spin" aria-hidden /> Sending…</> : <><Send className="size-4" aria-hidden /> Submit question</>}
      </button>
    </form>
  );
}
