"use client";

import { useMemo, useState } from "react";
import Link from "@/components/link";
import { ChevronDown, Search } from "lucide-react";

export type DirGroup = { key: string; title: string; pages: { title: string; path: string }[] };

/** Filterable, collapsible list of every page, grouped by section. */
export function PageDirectory({ groups }: { groups: DirGroup[] }) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("all");
  const [collapsed, setCollapsed] = useState<Set<string>>(new Set());

  const total = groups.reduce((n, g) => n + g.pages.length, 0);
  const q = query.trim().toLowerCase();

  const shown = useMemo(
    () =>
      groups
        .filter((g) => filter === "all" || g.key === filter)
        .map((g) => ({ ...g, pages: q ? g.pages.filter((p) => p.title.toLowerCase().includes(q)) : g.pages }))
        .filter((g) => g.pages.length > 0),
    [groups, filter, q],
  );
  const shownCount = shown.reduce((n, g) => n + g.pages.length, 0);
  const allCollapsed = shown.length > 0 && shown.every((g) => collapsed.has(g.key));

  function toggle(key: string) {
    setCollapsed((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  }

  const chip = (key: string, label: string, count: number) => (
    <button
      key={key}
      type="button"
      onClick={() => setFilter(key)}
      aria-pressed={filter === key}
      className={`flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition ${
        filter === key ? "border-brand bg-brand/10 text-ink" : "border-line bg-surface text-ink hover:border-brand/50"
      }`}
    >
      {label}
      <span className="text-xs font-medium text-ink-2">{count}</span>
    </button>
  );

  return (
    <>
      <div className="rounded-3xl border border-line bg-surface-2/50 p-4 sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <label className="flex h-12 flex-1 items-center gap-3 rounded-full border border-line bg-surface px-5 focus-within:border-brand/60">
            <Search className="size-4 text-ink-2" aria-hidden />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search pages..."
              aria-label="Search pages"
              className="flex-1 bg-transparent text-base text-ink outline-none placeholder:text-ink-2"
            />
          </label>
          <div className="flex items-center justify-between gap-6 sm:justify-start">
            <span className="text-sm font-bold uppercase tracking-[0.12em] text-ink">{shownCount} Pages</span>
            <button
              type="button"
              onClick={() => setCollapsed(allCollapsed ? new Set() : new Set(shown.map((g) => g.key)))}
              className="border-b-2 border-brand pb-0.5 text-sm font-semibold text-ink hover:text-brand-fg"
            >
              {allCollapsed ? "Expand All" : "Collapse All"}
            </button>
          </div>
        </div>
        <div className="mt-5 flex flex-wrap gap-2.5">
          {chip("all", "All", total)}
          {groups.map((g) => chip(g.key, g.title, g.pages.length))}
        </div>
      </div>

      {shown.length === 0 && <p className="mt-16 text-center text-ink-2">No pages match “{query}”.</p>}

      {shown.map((g) => {
        const isOpen = !collapsed.has(g.key);
        return (
          <section key={g.key} className="mt-16">
            <div className="flex items-end justify-between gap-4 border-b border-line pb-4">
              <div className="min-w-0">
                <h2 className="text-3xl font-bold tracking-tight sm:text-5xl">{g.title}</h2>
                <span className="mt-3 block h-1 w-12 rounded-full bg-brand" aria-hidden />
              </div>
              <button
                type="button"
                onClick={() => toggle(g.key)}
                aria-expanded={isOpen}
                className="flex shrink-0 items-center gap-1.5 whitespace-nowrap text-sm font-bold text-ink hover:text-brand-fg"
              >
                {g.pages.length} Pages
                <ChevronDown className={`size-4 transition ${isOpen ? "rotate-180" : ""}`} aria-hidden />
              </button>
            </div>
            {isOpen && (
              <ul className="mt-6 grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
                {g.pages.map((p) => (
                  <li key={p.path}>
                    <Link href={p.path} className="font-semibold text-ink transition hover:text-brand-fg">
                      {p.title}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </section>
        );
      })}
    </>
  );
}
