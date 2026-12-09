"use client";

import { useMemo, useState } from "react";
import { ChevronDown, MessageCircleQuestion, Search } from "lucide-react";
import { CATEGORIES, toPublic, useHydrated, useQuestions } from "@/lib/ama";

const PAGE = 6;

const fmt = (iso: string | null) =>
  iso ? new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }) : "";

export function AmaPublicList() {
  const hydrated = useHydrated();
  const all = useQuestions();
  const published = useMemo(() => toPublic(all), [all]);
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState("all");
  const [open, setOpen] = useState<string | null>(null);
  const [limit, setLimit] = useState(PAGE);

  const q = query.trim().toLowerCase();
  const shown = published.filter(
    (p) => (cat === "all" || p.category === cat) && (!q || p.question.toLowerCase().includes(q) || p.answer.toLowerCase().includes(q)),
  );
  const cats = CATEGORIES.filter((c) => published.some((p) => p.category === c));

  return (
    <section aria-labelledby="ama-answers" id="answers">
      <h2 id="ama-answers" className="text-3xl font-bold tracking-tight sm:text-4xl">Questions &amp; answers</h2>
      <p className="mt-3 max-w-2xl leading-7 text-ink-2">Every answer below was reviewed and published personally.</p>

      {!hydrated ? (
        <div className="mt-8 space-y-3" aria-hidden>
          {[0, 1, 2].map((i) => <div key={i} className="h-16 animate-pulse rounded-2xl bg-surface-2" />)}
        </div>
      ) : published.length === 0 ? (
        <div className="mt-8 rounded-3xl border border-dashed border-line bg-surface p-10 text-center">
          <MessageCircleQuestion className="mx-auto size-10 text-brand-fg" aria-hidden />
          <h3 className="mt-4 text-xl font-bold">No answers published yet</h3>
          <p className="mx-auto mt-2 max-w-md leading-7 text-ink-2">Be the first to ask. Approved questions and their answers will appear here.</p>
          <a href="#ask" className="mt-5 inline-flex rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-ink">Ask a question</a>
        </div>
      ) : (
        <>
          <div className="mt-8 flex flex-col gap-4">
            <label className="flex h-12 items-center gap-3 rounded-full border border-line bg-surface px-5 focus-within:border-brand/60">
              <Search className="size-4 text-ink-2" aria-hidden />
              <input value={query} onChange={(e) => { setQuery(e.target.value); setLimit(PAGE); }} placeholder="Search questions and answers…" aria-label="Search published questions" className="flex-1 bg-transparent text-base outline-none placeholder:text-muted" />
            </label>
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
              {["all", ...cats].map((c) => (
                <button key={c} type="button" aria-pressed={cat === c} onClick={() => { setCat(c); setLimit(PAGE); }} className={`min-h-10 rounded-full border px-4 text-sm font-semibold transition ${cat === c ? "border-brand bg-brand/10" : "border-line bg-surface hover:border-brand/50"}`}>
                  {c === "all" ? "All" : c}
                </button>
              ))}
            </div>
          </div>

          {shown.length === 0 ? (
            <p className="mt-10 text-center text-ink-2">No questions match your search.</p>
          ) : (
            <ul className="mt-6 space-y-3">
              {shown.slice(0, limit).map((p) => {
                const isOpen = open === p.id;
                return (
                  <li key={p.id} className="rounded-2xl border border-line bg-surface transition hover:border-brand/30">
                    <h3>
                      <button type="button" aria-expanded={isOpen} aria-controls={`ans-${p.id}`} onClick={() => setOpen(isOpen ? null : p.id)} className="flex w-full items-start justify-between gap-4 p-5 text-left">
                        <span>
                          <span className="block text-xs font-semibold uppercase tracking-[0.12em] text-brand-fg">{p.category}</span>
                          <span className="mt-1.5 block text-lg font-semibold leading-snug">{p.question}</span>
                          <span className="mt-1.5 block text-xs text-muted">Asked by {p.author}{p.publishedAt ? ` · ${fmt(p.publishedAt)}` : ""}</span>
                        </span>
                        <ChevronDown className={`mt-1 size-5 shrink-0 text-ink-2 transition-transform ${isOpen ? "rotate-180" : ""}`} aria-hidden />
                      </button>
                    </h3>
                    <div id={`ans-${p.id}`} role="region" hidden={!isOpen} className="border-t border-line px-5 pb-5 pt-4">
                      <p className="whitespace-pre-line leading-7 text-ink-2">{p.answer}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}

          {shown.length > limit && (
            <div className="mt-6 text-center">
              <button type="button" onClick={() => setLimit((l) => l + PAGE)} className="rounded-full border border-line px-6 py-3 text-sm font-semibold transition hover:border-brand/50">
                Load more ({shown.length - limit} remaining)
              </button>
            </div>
          )}
        </>
      )}
    </section>
  );
}
