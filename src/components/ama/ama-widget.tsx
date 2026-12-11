"use client";

import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { ChevronUp, Loader2, MessageCircleQuestion, Minus, Send, ShieldCheck, Sparkles } from "lucide-react";
import { CATEGORIES, LIMITS, submitQuestion, validate, type SubmitErrors } from "@/lib/ama";
import "./ama-widget.css";

type Msg = { id: number; from: "bot" | "me"; text: string; error?: boolean };
const WELCOME =
  "Hi! Ask me anything about MyIQChecker, IQ testing, cognitive skills, careers or how the assessment works. Selected questions are reviewed, answered and published.";

/**
 * Floating "Ask Me" chatbot. It is the existing AMA form in a chat layout: every question goes through
 * the same validate() + submitQuestion() as the /ama page, so storage, the honeypot, anonymous mode and
 * the admin review/approve/publish workflow are unchanged.
 */
export function AmaWidget() {
  const [open, setOpen] = useState(false);
  const [detailsOpen, setDetailsOpen] = useState(true);
  const [msgs, setMsgs] = useState<Msg[]>([{ id: 0, from: "bot", text: WELCOME }]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [category, setCategory] = useState("");
  const [question, setQuestion] = useState("");
  const [anonymous, setAnonymous] = useState(false);
  const [website, setWebsite] = useState(""); // honeypot
  const [serverErrors, setErrors] = useState<SubmitErrors>({});
  const [attempted, setAttempted] = useState(false);
  const [touched, setTouched] = useState<Partial<Record<keyof SubmitErrors, boolean>>>({});
  const [sending, setSending] = useState(false);
  const busy = useRef(false);
  const log = useRef<HTMLDivElement>(null);
  const area = useRef<HTMLTextAreaElement>(null);
  const launcher = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    log.current?.scrollTo({ top: log.current.scrollHeight, behavior: "smooth" });
  }, [msgs, sending]);
  useEffect(() => {
    if (open) setTimeout(() => area.current?.focus({ preventScroll: true }), 250);
  }, [open]);
  useEffect(() => {
    if (!open) return;
    const esc = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  });

  function close() {
    setOpen(false);
    launcher.current?.focus({ preventScroll: true });
  }
  const push = (m: Omit<Msg, "id">) => setMsgs((l) => [...l, { ...m, id: l.length ? l[l.length - 1].id + 1 : 1 }]);

  async function send(e?: FormEvent) {
    e?.preventDefault();
    if (busy.current) return; // blocks double sends before state updates
    const input = { name, email, category, question: question.trim(), anonymous, website };
    setAttempted(true);
    const found = validate(input);
    setErrors(found);
    if (Object.keys(found).length) {
      if (found.category || found.email || found.name) setDetailsOpen(true);
      setTimeout(() => document.getElementById(found.question ? "amaw-q" : found.category ? "amaw-cat" : found.name ? "amaw-name" : "amaw-email")?.focus(), 0);
      return;
    }
    busy.current = true;
    setSending(true);
    try {
      const res = await submitQuestion(input);
      if (res.ok) {
        push({ from: "me", text: input.question });
        push({ from: "bot", text: "Thank you! Your question has been submitted. It will be reviewed before being published, and selected questions are answered on the Ask Me Anything page." });
        setQuestion("");
        setErrors({});
        setAttempted(false);
        setTouched({});
      } else {
        setErrors(res.errors);
        if (res.errors.category || res.errors.email) setDetailsOpen(true);
      }
    } catch {
      push({ from: "bot", text: "Something went wrong while sending. Please try again.", error: true });
    } finally {
      busy.current = false;
      setSending(false);
    }
  }

  const onKey = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault();
      send();
    }
  };
  const left = LIMITS.question - question.length;
  // Live rules: a field shows its error once it was left (or typed wrong), or after a send attempt
  const live = validate({ name, email, category, question, anonymous });
  const typed: Record<string, string> = { name, email, question };
  const errors: SubmitErrors = { form: serverErrors.form };
  for (const k of ["name", "email", "category", "question"] as const) {
    const show = attempted || touched[k] || (k !== "category" && typed[k]?.trim() && k !== "question");
    errors[k] = show ? live[k] : serverErrors[k];
  }
  const blur = (k: keyof SubmitErrors) => () => setTouched((t) => (t[k] ? t : { ...t, [k]: true }));
  const err = (k: keyof SubmitErrors) => (errors[k] ? <p id={`amaw-${k}-err`} role="alert" className="amaw-err">{errors[k]}</p> : null);

  return (
    <>
      <button ref={launcher} type="button" className="amaw-launcher" data-hidden={open} aria-haspopup="dialog" aria-expanded={open} aria-controls="amaw-panel" onClick={() => setOpen(true)} tabIndex={open ? -1 : 0}>
        <span className="amaw-launcher-ico"><MessageCircleQuestion className="size-5" aria-hidden /></span>
        <span className="amaw-launcher-txt">Ask Me</span>
      </button>

      <section id="amaw-panel" className="amaw-panel" data-open={open} role="dialog" aria-modal="false" aria-label="Ask Me Anything" aria-hidden={!open} inert={!open}>
        <header className="amaw-head">
          <span className="amaw-head-ico"><Sparkles className="size-5" aria-hidden /></span>
          <div className="min-w-0 flex-1">
            <h2>Ask Me Anything</h2>
            <p>MyIQChecker</p>
          </div>
          <button type="button" className="amaw-min" aria-label="Minimize chat" onClick={close}><Minus className="size-5" aria-hidden /></button>
        </header>

        <div ref={log} className="amaw-log" role="log" aria-live="polite">
          {msgs.map((m) => (
            <div key={m.id} className={`amaw-msg amaw-${m.from}${m.error ? " amaw-bad" : ""}`}>{m.text}</div>
          ))}
          {sending && <div className="amaw-msg amaw-bot amaw-typing" aria-label="Sending"><i /><i /><i /></div>}
        </div>

        <form className="amaw-form" onSubmit={send} noValidate aria-busy={sending}>
          <button type="button" className="amaw-details-btn" aria-expanded={detailsOpen} onClick={() => setDetailsOpen((v) => !v)}>
            <ShieldCheck className="size-4" aria-hidden /> <span>Your details · Choose a category</span>
            <ChevronUp className={`ml-auto size-4 transition-transform ${detailsOpen ? "" : "rotate-180"}`} aria-hidden />
          </button>
          {detailsOpen && (
            <div className="amaw-details">
              <label className="amaw-anon">
                <input type="checkbox" checked={anonymous} onChange={(e) => setAnonymous(e.target.checked)} disabled={sending} />
                <span><b>Ask anonymously</b><small>(name and email are not stored)</small></span>
              </label>
              <div className="amaw-row">
                <input id="amaw-name" aria-label="Your name" placeholder="Your name" onBlur={blur("name")} aria-invalid={!!errors.name} value={name} onChange={(e) => setName(e.target.value)} maxLength={LIMITS.name} autoComplete="name" disabled={anonymous || sending} />
                <input id="amaw-email" aria-label="Email" type="email" inputMode="email" placeholder="you@company.com" value={email} onChange={(e) => setEmail(e.target.value)} maxLength={LIMITS.email} autoComplete="email" disabled={anonymous || sending} aria-invalid={!!errors.email} onBlur={blur("email")} />
              </div>
              {err("name")}
              {err("email")}
              <select id="amaw-cat" aria-label="Category" value={category} onChange={(e) => setCategory(e.target.value)} disabled={sending} aria-invalid={!!errors.category} onBlur={blur("category")}>
                <option value="">Select a category</option>
                {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
              {err("category")}
            </div>
          )}
          {errors.form && <p role="alert" className="amaw-err">{errors.form}</p>}
          <div className="amaw-compose">
            <textarea id="amaw-q" ref={area} rows={2} aria-label="Your question" placeholder="Type your question..." value={question} onChange={(e) => setQuestion(e.target.value)} onKeyDown={onKey} maxLength={LIMITS.question} disabled={sending} aria-invalid={!!errors.question} aria-describedby={errors.question ? "amaw-question-err" : undefined} onBlur={blur("question")} />
            <button type="submit" className="amaw-send" aria-label="Send question" disabled={sending}>
              {sending ? <Loader2 className="size-5 animate-spin" aria-hidden /> : <Send className="size-5" aria-hidden />}
            </button>
          </div>
          {err("question")}
          <p className="amaw-count" aria-live="polite">{left} characters left · Enter to send</p>
          {/* Honeypot: hidden from people, tempting to bots */}
          <div aria-hidden="true" className="amaw-hp"><label>Website<input tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} /></label></div>
        </form>
      </section>
    </>
  );
}
