"use client";

import { useEffect, useMemo, useState } from "react";
import { Archive, Check, EyeOff, Info, Search, Star, Trash2, X } from "lucide-react";
import {
  CATEGORIES, LIMITS, STATUSES, STATUS_LABEL, bulkUpdate, deleteQuestions, publish, saveAnswer, setShortlist,
  unpublish, updateQuestion, useHydrated, useQuestions, type AmaQuestion, type Status,
} from "@/lib/ama";

const sel = "h-11 rounded-xl border border-line bg-bg px-3 text-sm outline-none focus:border-brand/60";
const btn = "inline-flex min-h-10 items-center justify-center gap-1.5 rounded-full border border-line px-4 text-sm font-semibold transition hover:border-brand/50 disabled:opacity-50";
const fmt = (iso: string) => new Date(iso).toLocaleString("en-GB", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });

const BADGE: Record<Status, string> = {
  pending: "bg-amber-500/15 text-amber-600 dark:text-amber-300",
  shortlisted: "bg-sky-500/15 text-sky-600 dark:text-sky-300",
  approved: "bg-indigo-500/15 text-indigo-600 dark:text-indigo-300",
  answered: "bg-violet-500/15 text-violet-600 dark:text-violet-300",
  published: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-300",
  rejected: "bg-red-500/15 text-red-600 dark:text-red-300",
  archived: "bg-surface-2 text-muted",
};
const Badge = ({ s }: { s: Status }) => <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${BADGE[s]}`}>{STATUS_LABEL[s]}</span>;

export function AmaAdmin() {
  const hydrated = useHydrated();
  const all = useQuestions();
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState("all");
  const [status, setStatus] = useState("all");
  const [sort, setSort] = useState<"new" | "old">("new");
  const [picked, setPicked] = useState<Set<string>>(new Set());
  const [openId, setOpenId] = useState<string | null>(null);

  const q = query.trim().toLowerCase();
  const rows = useMemo(() => {
    const r = all.filter(
      (x) =>
        (cat === "all" || x.category === cat) &&
        (status === "all" || (status === "shortlist" ? x.shortlisted : x.status === status)) &&
        (!q || x.question.toLowerCase().includes(q) || x.name.toLowerCase().includes(q) || x.email.toLowerCase().includes(q)),
    );
    return r.sort((a, b) => (sort === "new" ? b.createdAt.localeCompare(a.createdAt) : a.createdAt.localeCompare(b.createdAt)));
  }, [all, q, cat, status, sort]);

  const ids = [...picked].filter((id) => all.some((x) => x.id === id));
  const open = all.find((x) => x.id === openId) ?? null;
  const toggle = (id: string) => setPicked((p) => { const n = new Set(p); if (n.has(id)) n.delete(id); else n.add(id); return n; });
  const counts = (s: string) => all.filter((x) => (s === "shortlist" ? x.shortlisted : x.status === s)).length;

  return (
    <div>
      <p className="flex gap-3 rounded-2xl border border-amber-500/40 bg-amber-500/10 p-4 text-sm leading-6">
        <Info className="mt-0.5 size-5 shrink-0" aria-hidden />
        <span>
          <strong>Preview mode.</strong> There is no backend yet, so questions are stored in this browser only and this page has no sign-in. Connect an API and
          authentication before using this with real visitors.
        </span>
      </p>

      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
        {["pending", "shortlist", "approved", "answered", "published", "rejected", "archived"].map((s) => (
          <button key={s} type="button" onClick={() => setStatus(status === s ? "all" : s)} aria-pressed={status === s} className={`rounded-2xl border p-3 text-left transition ${status === s ? "border-brand bg-brand/10" : "border-line bg-surface hover:border-brand/40"}`}>
            <span className="block text-2xl font-bold">{counts(s)}</span>
            <span className="text-xs text-ink-2">{s === "shortlist" ? "Shortlist" : STATUS_LABEL[s as Status]}</span>
          </button>
        ))}
      </div>

      <div className="mt-6 flex flex-col gap-3 lg:flex-row">
        <label className="flex h-11 flex-1 items-center gap-2 rounded-xl border border-line bg-surface px-3 focus-within:border-brand/60">
          <Search className="size-4 text-ink-2" aria-hidden />
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search question, name or email" aria-label="Search questions" className="flex-1 bg-transparent text-sm outline-none" />
        </label>
        <select aria-label="Category" value={cat} onChange={(e) => setCat(e.target.value)} className={sel}>
          <option value="all">All categories</option>
          {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
        </select>
        <select aria-label="Status" value={status} onChange={(e) => setStatus(e.target.value)} className={sel}>
          <option value="all">All statuses</option>
          <option value="shortlist">Shortlist (flagged)</option>
          {STATUSES.map((s) => <option key={s} value={s}>{STATUS_LABEL[s]}</option>)}
        </select>
        <select aria-label="Sort" value={sort} onChange={(e) => setSort(e.target.value as "new" | "old")} className={sel}>
          <option value="new">Newest first</option>
          <option value="old">Oldest first</option>
        </select>
      </div>

      {ids.length > 0 && (
        <div className="mt-4 flex flex-wrap items-center gap-2 rounded-2xl border border-brand/30 bg-brand/5 p-3" role="toolbar" aria-label="Bulk actions">
          <span className="px-2 text-sm font-semibold">{ids.length} selected</span>
          <button className={btn} onClick={() => setShortlist(ids, true)}><Star className="size-4" /> Shortlist</button>
          <button className={btn} onClick={() => setShortlist(ids, false)}>Remove from shortlist</button>
          <button className={btn} onClick={() => bulkUpdate(ids, { status: "approved" })}><Check className="size-4" /> Approve</button>
          <button className={btn} onClick={() => bulkUpdate(ids, { status: "rejected" })}><X className="size-4" /> Reject</button>
          <button className={btn} onClick={() => bulkUpdate(ids, { status: "archived" })}><Archive className="size-4" /> Archive</button>
          <button className={`${btn} text-bad`} onClick={() => { if (confirm(`Delete ${ids.length} question(s) permanently?`)) { deleteQuestions(ids); setPicked(new Set()); } }}><Trash2 className="size-4" /> Delete</button>
        </div>
      )}

      {!hydrated ? (
        <div className="mt-6 h-40 animate-pulse rounded-2xl bg-surface-2" aria-hidden />
      ) : rows.length === 0 ? (
        <p className="mt-10 rounded-2xl border border-dashed border-line p-10 text-center text-ink-2">
          {all.length === 0 ? "No questions yet. Submit one from the Ask Me Anything page and it will appear here." : "No questions match these filters."}
        </p>
      ) : (
        <ul className="mt-6 space-y-3">
          <li className="px-2">
            <label className="flex items-center gap-2 text-sm text-ink-2">
              <input type="checkbox" className="size-4 accent-[var(--brand)]" checked={rows.length > 0 && rows.every((r) => picked.has(r.id))} onChange={(e) => setPicked(e.target.checked ? new Set(rows.map((r) => r.id)) : new Set())} />
              Select all {rows.length}
            </label>
          </li>
          {rows.map((r) => (
            <li key={r.id} className="flex gap-3 rounded-2xl border border-line bg-surface p-4">
              <input type="checkbox" aria-label="Select question" checked={picked.has(r.id)} onChange={() => toggle(r.id)} className="mt-1.5 size-4 shrink-0 accent-[var(--brand)]" />
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge s={r.status} />
                  {r.shortlisted && <span className="inline-flex items-center gap-1 text-xs font-semibold text-sky-500"><Star className="size-3.5 fill-current" /> Shortlisted</span>}
                  <span className="text-xs text-muted">{r.category} · {fmt(r.createdAt)}</span>
                  {r.anonymous && <span className="rounded-full bg-surface-2 px-2 py-0.5 text-xs">Anonymous</span>}
                </div>
                <p className="mt-2 break-words font-medium">{r.question}</p>
                {!r.anonymous && (r.name || r.email) && <p className="mt-1 break-all text-xs text-muted">{[r.name, r.email].filter(Boolean).join(" · ")}</p>}
              </div>
              <button className={`${btn} shrink-0 self-start`} onClick={() => setOpenId(r.id)}>Open</button>
            </li>
          ))}
        </ul>
      )}

      {open && <Detail key={open.id} q={open} onClose={() => setOpenId(null)} />}
    </div>
  );
}

function Detail({ q, onClose }: { q: AmaQuestion; onClose: () => void }) {
  const [answer, setAnswer] = useState(q.answer);
  const [preview, setPreview] = useState(false);
  const [msg, setMsg] = useState("");
  const dirty = answer.trim() !== q.answer.trim();

  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", k);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", k); document.body.style.overflow = prev; };
  }, [onClose]);

  const flash = (m: string) => { setMsg(m); setTimeout(() => setMsg(""), 2500); };
  const author = !q.anonymous && q.showName && q.name ? q.name : "Anonymous";

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 backdrop-blur-sm sm:items-center sm:p-6" onMouseDown={onClose}>
      <div role="dialog" aria-modal="true" aria-label="Question details" onMouseDown={(e) => e.stopPropagation()} className="flex max-h-[92dvh] w-full max-w-3xl flex-col overflow-hidden rounded-t-3xl border border-line bg-surface shadow-2xl sm:rounded-3xl">
        <div className="flex items-start justify-between gap-4 border-b border-line p-5">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2"><Badge s={q.status} /><span className="text-xs text-muted">{q.category}</span></div>
            <p className="mt-2 break-words text-lg font-semibold">{q.question}</p>
          </div>
          <button onClick={onClose} aria-label="Close" className="rounded-lg p-2 hover:bg-surface-2"><X className="size-5" /></button>
        </div>

        <div className="space-y-5 overflow-y-auto p-5">
          <dl className="grid gap-3 text-sm sm:grid-cols-2">
            <div><dt className="text-muted">Submitted</dt><dd>{fmt(q.createdAt)}</dd></div>
            <div><dt className="text-muted">Last updated</dt><dd>{fmt(q.updatedAt)}</dd></div>
            <div><dt className="text-muted">Submitter (private)</dt><dd className="break-all">{q.anonymous ? "Anonymous. No identity stored." : [q.name, q.email].filter(Boolean).join(" · ") || "Not provided"}</dd></div>
            <div><dt className="text-muted">Published</dt><dd>{q.publishedAt ? fmt(q.publishedAt) : "No"}</dd></div>
          </dl>

          <div>
            <label className="text-sm font-semibold">Category</label>
            <select value={q.category} onChange={(e) => updateQuestion(q.id, { category: e.target.value as AmaQuestion["category"] })} className={`${sel} mt-1.5 w-full`}>
              {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
            </select>
          </div>

          {!q.anonymous && q.name && (
            <label className="flex items-center gap-3 text-sm">
              <input type="checkbox" checked={q.showName} onChange={(e) => updateQuestion(q.id, { showName: e.target.checked })} className="size-4 accent-[var(--brand)]" />
              Show the asker&rsquo;s name publicly ({q.name})
            </label>
          )}

          <div>
            <div className="flex items-center justify-between">
              <label htmlFor="ama-answer" className="text-sm font-semibold">Answer</label>
              <button type="button" onClick={() => setPreview(!preview)} className="text-sm font-semibold text-brand-fg hover:underline">{preview ? "Edit" : "Preview"}</button>
            </div>
            {preview ? (
              <div className="mt-2 rounded-2xl border border-line bg-bg p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-brand-fg">{q.category}</p>
                <p className="mt-1.5 font-semibold">{q.question}</p>
                <p className="mt-1 text-xs text-muted">Asked by {author}</p>
                <p className="mt-3 whitespace-pre-line leading-7 text-ink-2">{answer.trim() || "No answer yet."}</p>
              </div>
            ) : (
              <>
                <textarea id="ama-answer" rows={8} value={answer} onChange={(e) => setAnswer(e.target.value)} maxLength={LIMITS.answer} placeholder="Write your answer…" className="mt-2 w-full resize-y rounded-xl border border-line bg-bg px-4 py-3 outline-none focus:border-brand/60" />
                <p className="mt-1 text-right text-xs text-muted">{LIMITS.answer - answer.length} left</p>
              </>
            )}
          </div>

          <div role="status" className="min-h-5 text-sm text-emerald-500">{msg}</div>
        </div>

        <div className="flex flex-wrap gap-2 border-t border-line p-4">
          <button className={btn} onClick={() => { saveAnswer(q.id, answer); flash(q.status === "published" ? "Answer updated" : "Draft saved"); }} disabled={!dirty}>Save {q.status === "published" ? "changes" : "draft"}</button>
          {q.status === "published" ? (
            <button className={btn} onClick={() => { unpublish(q.id); flash("Unpublished"); }}><EyeOff className="size-4" /> Unpublish</button>
          ) : (
            <button className={`${btn} bg-brand text-white hover:bg-brand-ink`} onClick={() => { try { saveAnswer(q.id, answer); publish(q.id); flash("Published"); } catch (e) { flash(e instanceof Error ? e.message : "Could not publish"); } }}>Publish</button>
          )}
          <button className={btn} onClick={() => setShortlist([q.id], !q.shortlisted)}><Star className={`size-4 ${q.shortlisted ? "fill-current" : ""}`} /> {q.shortlisted ? "Remove shortlist" : "Shortlist"}</button>
          {q.status !== "approved" && q.status !== "published" && <button className={btn} onClick={() => updateQuestion(q.id, { status: "approved" })}>Approve</button>}
          {q.status !== "rejected" && <button className={btn} onClick={() => updateQuestion(q.id, { status: "rejected" })}>Reject</button>}
          {q.status !== "archived" && <button className={btn} onClick={() => updateQuestion(q.id, { status: "archived" })}>Archive</button>}
          <button className={`${btn} ml-auto text-bad`} onClick={() => { if (confirm("Delete this question permanently?")) { deleteQuestions([q.id]); onClose(); } }}><Trash2 className="size-4" /> Delete</button>
        </div>
      </div>
    </div>
  );
}
