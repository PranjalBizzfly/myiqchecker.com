"use client";

import { useRef, useState, type FormEvent } from "react";
import { CheckCircle2 } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { SelectMenu } from "./select-menu";
import { CountryCodeSelect } from "./country-code-select";
import { salesforgeTracking } from "./salesforge-tracking";
import { DEFAULT_COUNTRY } from "@/lib/countries";
import { SITE } from "@/lib/site";
import {
  FIELD_ORDER,
  MESSAGE_MAX,
  TOPICS,
  normalize,
  validateAll,
  validateField,
  type ContactErrors,
  type ContactField,
  type ContactInput,
} from "@/lib/contact-validation";

function Req() {
  return <span className="text-bad" aria-hidden>*</span>;
}

/**
 * Contact form. Fields are checked as you type (only once something is typed wrong; empty fields wait
 * until you leave them or submit), then re-checked by /api/contact. The confirmation is shown only when
 * the server reports the message was delivered; otherwise the visitor can retry or email us.
 */
export function ContactForm({ topic }: { topic?: string }) {
  const initialTopic = TOPICS.some((t) => t.value === topic) ? (topic as string) : "general";
  const [values, setValues] = useState<ContactInput>({ name: "", email: "", country: DEFAULT_COUNTRY, phone: "", company: "", topic: initialTopic, otherTopic: "", message: "" });
  const reduced = useReducedMotion();
  const [touched, setTouched] = useState<Partial<Record<ContactField, boolean>>>({});
  const [submitted, setSubmitted] = useState(false);
  const [serverErrors, setServerErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const form = useRef<HTMLFormElement>(null);

  const clean = normalize(values);
  const shown = (f: ContactField): string | undefined => {
    const err = validateField(f, clean);
    if (!err) return undefined;
    const typed = values[f].trim() !== "";
    return submitted || touched[f] || typed ? err : serverErrors[f];
  };

  const set = (f: ContactField, v: string) => {
    setValues((s) => ({ ...s, [f]: v }));
    setServerErrors((e) => ({ ...e, [f]: undefined }));
  };
  const blur = (f: ContactField) => setTouched((t) => (t[f] ? t : { ...t, [f]: true }));

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
    const errs = validateAll(clean);
    const first = FIELD_ORDER.find((f) => errs[f]);
    if (first) {
      form.current?.querySelector<HTMLElement>(`[data-field="${first}"]`)?.focus();
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...clean, ...salesforgeTracking() }) });
      const json = (await res.json()) as { ok: boolean; errors?: ContactErrors };
      if (json.ok) {
        setStatus("sent");
        return;
      }
      setServerErrors(json.errors ?? {});
      setStatus("failed");
      const bad = FIELD_ORDER.find((f) => json.errors?.[f]);
      if (bad) form.current?.querySelector<HTMLElement>(`[data-field="${bad}"]`)?.focus();
    } catch {
      setStatus("failed");
    }
  }

  if (status === "sent") {
    return (
      <div role="status" className="flex flex-col items-start gap-4 rounded-3xl border border-line bg-surface p-6 sm:p-8">
        <CheckCircle2 className="size-8 text-brand-fg" aria-hidden />
        <h2 className="text-2xl font-bold">Thank You, {clean.name.split(" ")[0]}</h2>
        <p className="leading-7 text-ink-2">Your message has been received. We reply within one business day to {clean.email}.</p>
        <button
          type="button"
          onClick={() => {
            setValues((v) => ({ ...v, message: "" }));
            setSubmitted(false);
            setTouched({});
            setStatus("idle");
          }}
          className="rounded-full border border-line px-5 py-2.5 text-sm font-semibold hover:border-brand/50"
        >
          Send Another Message
        </button>
      </div>
    );
  }

  const base = "mt-1.5 w-full rounded-xl border bg-surface px-4 py-3 text-sm outline-none focus:border-brand";
  const cls = (f: ContactField) => `${base} ${shown(f) ? "border-bad" : "border-line"}`;
  const a11y = (f: ContactField) => ({
    id: `cf-${f}`,
    "data-field": f,
    "aria-invalid": !!shown(f),
    "aria-describedby": shown(f) ? `cf-${f}-err` : undefined,
    onBlur: () => blur(f),
  });
  const err = (f: ContactField) =>
    shown(f) ? (
      <p id={`cf-${f}-err`} className="mt-1.5 text-xs font-medium text-bad">
        {shown(f)}
      </p>
    ) : null;

  return (
    <form ref={form} onSubmit={onSubmit} noValidate className="space-y-5 rounded-3xl border border-line bg-surface p-5 sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="cf-name" className="text-sm font-medium">Name <Req /></label>
          <input {...a11y("name")} required value={values.name} onChange={(e) => set("name", e.target.value)} autoComplete="name" maxLength={80} className={cls("name")} />
          {err("name")}
        </div>
        <div>
          <label htmlFor="cf-email" className="text-sm font-medium">Email <Req /></label>
          <input {...a11y("email")} required value={values.email} onChange={(e) => set("email", e.target.value)} type="email" inputMode="email" autoComplete="email" maxLength={254} className={cls("email")} />
          {err("email")}
        </div>
      </div>

      <div>
        <label htmlFor="cf-phone" className="text-sm font-medium">Phone <Req /></label>
        <div className="mt-1.5 grid grid-cols-[auto_1fr] gap-2">
          <CountryCodeSelect value={values.country} onChange={(iso) => set("country", iso)} onBlur={() => blur("country")} invalid={!!shown("country")} />
          <input
            {...a11y("phone")} required
            value={values.phone}
            onChange={(e) => set("phone", e.target.value.replace(/\D/g, ""))}
            onKeyDown={(e) => {
              if (e.key.length === 1 && !/\d/.test(e.key) && !e.ctrlKey && !e.metaKey) e.preventDefault();
            }}
            type="tel"
            inputMode="numeric"
            autoComplete="tel-national"
            maxLength={15}
            aria-describedby={shown("phone") || shown("country") ? `cf-phone-err cf-country-err` : undefined}
            className={`${cls("phone")} mt-0`}
          />
        </div>
        {err("country")}
        {err("phone")}
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="cf-topic" className="text-sm font-medium">Topic <Req /></label>
          <SelectMenu
            id="cf-topic"
            field="topic"
            value={values.topic}
            options={TOPICS}
            onChange={(v) => set("topic", v)}
            onBlur={() => blur("topic")}
            invalid={!!shown("topic")}
            describedBy={shown("topic") ? "cf-topic-err" : undefined}
            className="mt-1.5"
          />
          {err("topic")}
        </div>
        <div>
          <label htmlFor="cf-company" className="text-sm font-medium">
            Company {values.topic === "org" ? <Req /> : <span className="text-muted">(optional)</span>}
          </label>
          <input {...a11y("company")} value={values.company} onChange={(e) => set("company", e.target.value)} autoComplete="organization" maxLength={120} className={cls("company")} />
          {err("company")}
        </div>
      </div>

      <AnimatePresence initial={false}>
        {values.topic === "other" && (
          <motion.div
            key="other-topic"
            initial={reduced ? { opacity: 0 } : { opacity: 0, height: 0 }}
            animate={reduced ? { opacity: 1 } : { opacity: 1, height: "auto" }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, height: 0 }}
            transition={{ duration: reduced ? 0.1 : 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="-m-1 overflow-hidden p-1"
          >
            <label htmlFor="cf-otherTopic" className="text-sm font-medium">Your Topic <Req /></label>
            <input {...a11y("otherTopic")} required value={values.otherTopic} onChange={(e) => set("otherTopic", e.target.value)} maxLength={80} placeholder="What is your message about?" autoComplete="off" className={cls("otherTopic")} />
            {err("otherTopic")}
          </motion.div>
        )}
      </AnimatePresence>

      <div>
        <label htmlFor="cf-message" className="text-sm font-medium">Message <Req /></label>
        <textarea {...a11y("message")} required value={values.message} onChange={(e) => set("message", e.target.value)} rows={5} maxLength={MESSAGE_MAX} className={cls("message")} />
        <div className="flex items-start justify-between gap-3">
          {err("message")}
          <span aria-live="polite" className={`ml-auto mt-1.5 shrink-0 text-xs tabular-nums ${clean.message.length >= MESSAGE_MAX ? "font-semibold text-bad" : clean.message.length > MESSAGE_MAX * 0.9 ? "text-brand-fg" : "text-muted"}`}>{values.message.length}/{MESSAGE_MAX}</span>
        </div>
      </div>

      <button
        type="submit"
        disabled={status === "sending"}
        className="w-full rounded-full bg-brand py-3 text-sm font-semibold text-white hover:bg-brand-ink disabled:opacity-60 sm:w-auto sm:px-8"
      >
        {status === "sending" ? "Sending…" : "Send Message"}
      </button>
      <div aria-live="polite">
        {status === "failed" && !Object.values(serverErrors).some(Boolean) ? (
          <p role="alert" className="text-sm font-medium text-bad">
            Your message was not delivered. Press Send Message to try again, or email{" "}
            <a className="underline" href={`mailto:${SITE.email.hello}?subject=${encodeURIComponent("Website enquiry")}&body=${encodeURIComponent(clean.message)}`}>{SITE.email.hello}</a>.
          </p>
        ) : (
          <p className="text-xs text-muted">
            {status === "failed" ? "Please fix the highlighted fields and send again." : "Fields marked * are required. We reply within one business day."}
          </p>
        )}
      </div>
    </form>
  );
}
