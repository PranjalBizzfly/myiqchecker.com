"use client";

import { Fragment, useEffect, useRef, useState, type FormEvent, type KeyboardEvent, type ReactNode } from "react";
import { Loader2, MessageCircleQuestion, Minus, Send, Sparkles } from "lucide-react";
import Link from "@/components/link";
import { LIMITS } from "@/lib/ama";
import "./ama-widget.css";

type Msg = { id: number; from: "bot" | "me"; text: string; error?: boolean };
const WELCOME =
  "Hi! Ask me anything about MyIQChecker: the tests, reports, pricing, organizations, policies or how the site works. I answer from this website's own pages.";

/** Answer text: plain paragraphs, "- " bullets and [label](/page) links to this site only. */
function Rich({ text }: { text: string }) {
  const inline = (s: string): ReactNode[] =>
    s.split(/(\[[^\]]+\]\(\/[^)\s]*\))/g).map((part, i) => {
      const m = part.match(/^\[([^\]]+)\]\((\/[^)\s]*)\)$/);
      return m ? <a key={i} href={m[2]} className="amaw-link">{m[1]}</a> : <Fragment key={i}>{part.replace(/\*\*/g, "")}</Fragment>;
    });
  return (
    <>
      {text.split("\n").map((line, i) =>
        /^\s*[-*] /.test(line) ? <div key={i} className="amaw-li">{inline(line.replace(/^\s*[-*] /, ""))}</div> : line.trim() ? <p key={i}>{inline(line)}</p> : null,
      )}
    </>
  );
}

/**
 * Floating "Ask Me" assistant. The visitor's question and the recent conversation go to /api/ama, which
 * searches this website's knowledge base and has Claude answer from it. The answer appears in the chat.
 */
export function AmaWidget() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([{ id: 0, from: "bot", text: WELCOME }]);
  const [question, setQuestion] = useState("");
  const [problem, setProblem] = useState("");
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

  async function send(e?: FormEvent) {
    e?.preventDefault();
    if (busy.current) return; // blocks double sends before state updates
    const text = question.trim().replace(/\s+/g, " ");
    if (!text) return setProblem("Please type your question.");
    if (text.length < 2) return setProblem("Please add a little more detail.");
    if (text.length > LIMITS.question) return setProblem(`Please keep it under ${LIMITS.question} characters.`);
    setProblem("");
    busy.current = true;
    setSending(true);
    // The conversation so far (answers that were errors are left out), so follow-up questions make sense
    const history = msgs.filter((m) => m.id !== 0 && !m.error).slice(-10).map((m) => ({ role: m.from === "me" ? "user" : "assistant", content: m.text }));
    const add = (m: Omit<Msg, "id">) => setMsgs((l) => [...l, { ...m, id: l[l.length - 1].id + 1 }]);
    add({ from: "me", text });
    setQuestion("");
    try {
      const res = await fetch("/api/ama", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ messages: [...history, { role: "user", content: text }] }) });
      const data = (await res.json().catch(() => null)) as { ok?: boolean; answer?: string; error?: string } | null;
      if (res.ok && data?.ok && data.answer) add({ from: "bot", text: data.answer });
      else add({ from: "bot", text: data?.error ?? "Something went wrong. Please try again.", error: true });
    } catch {
      add({ from: "bot", text: "I could not reach the assistant. Check your connection and try again.", error: true });
    } finally {
      busy.current = false;
      setSending(false);
      setTimeout(() => area.current?.focus({ preventScroll: true }), 0);
    }
  }

  const onKey = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault();
      send();
    }
  };
  const left = LIMITS.question - question.length;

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
            <div key={m.id} className={`amaw-msg amaw-${m.from}${m.error ? " amaw-bad" : ""}`}>{m.from === "bot" && !m.error ? <Rich text={m.text} /> : m.text}</div>
          ))}
          {sending && <div className="amaw-msg amaw-bot amaw-typing" aria-label="Finding your answer"><i /><i /><i /></div>}
        </div>

        <form className="amaw-form" onSubmit={send} noValidate aria-busy={sending}>
          <div className="amaw-compose">
            <textarea id="amaw-q" ref={area} rows={2} aria-label="Your question" placeholder="Type your question..." value={question} onChange={(e) => { setQuestion(e.target.value); if (problem) setProblem(""); }} onKeyDown={onKey} maxLength={LIMITS.question} disabled={sending} aria-invalid={!!problem} aria-describedby={problem ? "amaw-question-err" : undefined} />
            <button type="submit" className="amaw-send" aria-label="Send question" disabled={sending}>
              {sending ? <Loader2 className="size-5 animate-spin" aria-hidden /> : <Send className="size-5" aria-hidden />}
            </button>
          </div>
          {problem && <p id="amaw-question-err" role="alert" className="amaw-err">{problem}</p>}
          <p className="amaw-count" aria-live="polite">{left} characters left · Enter to send · <Link className="amaw-link" href="/ama">Submit a question for review</Link></p>
        </form>
      </section>
    </>
  );
}
