"use client";

import { Fragment, useEffect, useRef, useState, type FormEvent, type KeyboardEvent, type ReactNode } from "react";
import NextLink from "next/link";
import { Loader2, MessageCircleQuestion, Minus, Send, Sparkles } from "lucide-react";
import Link from "@/components/link";
import { LIMITS } from "@/lib/ama";
import { safeLinks, type AmaLink } from "@/lib/safe-href";
import "./ama-widget.css";

type Msg = { id: number; from: "bot" | "me"; text: string; links?: AmaLink[]; suggestions?: string[]; error?: boolean };
type Starter = { category: string; questions: string[] };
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
 * answers small talk first, then from this website's knowledge base. The reply is { answer, links }.
 * A fresh chat shows a few suggested questions (the rest behind "More questions"), and every answer is followed by
 * questions to ask next. All suggestions are taken from the knowledge base.
 */
export function AmaWidget() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([{ id: 0, from: "bot", text: WELCOME }]);
  const [starters, setStarters] = useState<Starter[]>([]);
  const [moreOpen, setMoreOpen] = useState(false);
  const [question, setQuestion] = useState("");
  const [problem, setProblem] = useState("");
  const [sending, setSending] = useState(false);
  const busy = useRef(false);
  const asked = useRef(false);
  const log = useRef<HTMLDivElement>(null);
  const area = useRef<HTMLTextAreaElement>(null);
  const launcher = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    log.current?.scrollTo({ top: log.current.scrollHeight, behavior: "smooth" });
  }, [msgs, sending]);
  useEffect(() => {
    if (open) setTimeout(() => area.current?.focus({ preventScroll: true }), 250);
  }, [open]);
  // Suggested questions load once, the first time the chat opens. If they cannot load, the chat works without them.
  useEffect(() => {
    if (!open || asked.current) return;
    asked.current = true;
    fetch("/api/ama")
      .then((r) => (r.ok ? r.json() : null))
      .then((d: { starters?: unknown } | null) => {
        if (!Array.isArray(d?.starters)) return;
        setStarters(
          (d.starters as Starter[])
            .filter((s) => s && typeof s.category === "string" && Array.isArray(s.questions))
            .map((s) => ({ category: s.category, questions: s.questions.filter((q) => typeof q === "string").slice(0, 3) }))
            .filter((s) => s.questions.length),
        );
      })
      .catch(() => {});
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

  /** Sends the typed question, or a suggested one when `suggested` is given. */
  async function send(e?: FormEvent, suggested?: string) {
    e?.preventDefault();
    if (busy.current) return; // blocks double sends before state updates
    const text = (suggested ?? question).trim().replace(/\s+/g, " ");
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
    if (suggested === undefined) setQuestion("");
    try {
      const res = await fetch("/api/ama", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ messages: [...history, { role: "user", content: text }] }) });
      const data = (await res.json().catch(() => null)) as { ok?: boolean; answer?: string; links?: unknown; suggestions?: unknown; error?: string } | null;
      const suggestions = Array.isArray(data?.suggestions) ? data.suggestions.filter((q): q is string => typeof q === "string" && q.length > 0 && q.length < 120).slice(0, 3) : [];
      // Links are checked again here: only plain paths inside this site are drawn
      if (res.ok && data?.ok && data.answer) add({ from: "bot", text: data.answer, links: safeLinks(data.links), suggestions });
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
  // Suggestions are for a fresh chat only: they go away after the first question
  const fresh = msgs.length === 1 && !sending;
  // At first only one question from each of the first four topics; "More questions" opens the full list
  const few = starters.slice(0, 4).map((s) => s.questions[0]);
  const lastId = msgs[msgs.length - 1].id;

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
            <div key={m.id} className={`amaw-msg amaw-${m.from}${m.error ? " amaw-bad" : ""}`}>
              {m.from === "bot" && !m.error ? <Rich text={m.text} /> : m.text}
              {m.links && m.links.length > 0 && (
                <nav className="amaw-related" aria-label="Related pages">
                  <span>Related pages</span>
                  {m.links.slice(0, 3).map((l) => (
                    <NextLink key={l.href} href={l.href} className="amaw-link" onClick={() => { if (window.innerWidth <= 520) close(); }}>{l.label}</NextLink>
                  ))}
                </nav>
              )}
            </div>
          ))}
          {fresh && starters.length > 0 && (
            <div className="amaw-starters" aria-label="Suggested questions">
              {!moreOpen ? (
                <div className="amaw-chips">
                  {few.map((q) => (
                    <button key={q} type="button" className="amaw-chip" onClick={() => send(undefined, q)}>{q}</button>
                  ))}
                  {starters.some((s) => s.questions.length > 1) || starters.length > few.length ? (
                    <button type="button" className="amaw-chip amaw-more" aria-expanded={false} onClick={() => setMoreOpen(true)}>More questions ›</button>
                  ) : null}
                </div>
              ) : (
                <>
                  {starters.map((s) => (
                    <div key={s.category} className="amaw-starter-group">
                      <h3>{s.category}</h3>
                      <div className="amaw-chips">
                        {s.questions.map((q) => (
                          <button key={q} type="button" className="amaw-chip" onClick={() => send(undefined, q)}>{q}</button>
                        ))}
                      </div>
                    </div>
                  ))}
                  <button type="button" className="amaw-chip amaw-more" aria-expanded onClick={() => setMoreOpen(false)}>‹ Fewer questions</button>
                </>
              )}
            </div>
          )}
          {!sending && msgs.find((m) => m.id === lastId)?.suggestions?.length ? (
            <div className="amaw-starters amaw-next" aria-label="Questions you could ask next">
              <h3>You could also ask</h3>
              <div className="amaw-chips">
                {msgs.find((m) => m.id === lastId)!.suggestions!.map((q) => (
                  <button key={q} type="button" className="amaw-chip" onClick={() => send(undefined, q)}>{q}</button>
                ))}
              </div>
            </div>
          ) : null}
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
