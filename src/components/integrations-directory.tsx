"use client";

import Link from "@/components/link";
import { Fragment, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { ArrowRight, BookOpen, Building2, Code2, FileText, LifeBuoy, Mail, Plug, Search, ShieldCheck, Wallet, X, Zap } from "lucide-react";
import {
  ACTIVE_CATEGORIES, DIRECTORY, KINDS, LETTERS, POPULAR, categoryCount, categoryName, hasLetter, letterOf,
  type CategoryDef, type DirectoryItem, type IntegrationKind,
} from "@/content/integrations-directory";

const ICONS: Record<CategoryDef["icon"], typeof Code2> = { code: Code2, plug: Plug, mail: Mail, file: FileText, wallet: Wallet, shield: ShieldCheck, building: Building2 };
const PAGE = 12;
type Sort = "popular" | "az" | "category";

const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const words = (q: string) => q.toLowerCase().split(/\s+/).filter(Boolean);

function Mark({ text, q }: { text: string; q: string }): ReactNode {
  const w = words(q);
  if (!w.length) return text;
  const re = new RegExp(`(${w.map(esc).join("|")})`, "gi");
  return text.split(re).map((p, i) => (i % 2 ? <mark key={i} className="rounded bg-brand/25 px-0.5 text-inherit">{p}</mark> : <Fragment key={i}>{p}</Fragment>));
}

function score(d: DirectoryItem, w: string[]): number {
  if (!w.length) return 0;
  const name = d.name.toLowerCase(), cat = categoryName(d.category).toLowerCase(), kw = d.keywords.toLowerCase();
  const other = `${d.summary} ${d.audience} ${d.kind}`.toLowerCase();
  let total = 0;
  for (const t of w) {
    if (name.includes(t)) total += 5;
    else if (cat.includes(t) || kw.includes(t)) total += 3;
    else if (other.includes(t)) total += 1;
    else return -1; // every word must match
  }
  return total;
}

function ListBlock({ title, items }: { title: string; items: { key: string; label: string; onClick?: () => void; href?: string }[] }) {
  const [all, setAll] = useState(false);
  const shown = all ? items : items.slice(0, 5);
  return (
    <div>
      <h3 className="text-sm font-semibold uppercase tracking-wider text-muted">{title}</h3>
      <ul className="mt-3 space-y-1">
        {shown.map((i) => (
          <li key={i.key}>
            {i.href ? (
              <Link href={i.href} className="inline-flex min-h-9 items-center text-ink-2 hover:text-brand-fg">{i.label}</Link>
            ) : (
              <button type="button" onClick={i.onClick} className="inline-flex min-h-9 items-center text-left text-ink-2 hover:text-brand-fg">{i.label}</button>
            )}
          </li>
        ))}
      </ul>
      {items.length > 5 && (
        <button type="button" aria-pressed={all} onClick={() => setAll((v) => !v)} className="mt-1 min-h-9 text-sm font-semibold text-brand-fg">
          {all ? "Show less" : `Show more (${items.length - 5})`}
        </button>
      )}
    </div>
  );
}

export function IntegrationsDirectory() {
  const [q, setQ] = useState("");
  const [category, setCategory] = useState("all");
  const [letter, setLetter] = useState("");
  const [kind, setKind] = useState<"all" | IntegrationKind>("all");
  const [sort, setSort] = useState<Sort>("popular");
  const [limit, setLimit] = useState(PAGE);
  const [focus, setFocus] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const ready = useRef(false);

  // Read ?q= ?category= ?letter= once on mount.
  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    const c = p.get("category"), l = p.get("letter");
    const t = window.setTimeout(() => {
      setQ((p.get("q") ?? "").slice(0, 80));
      if (c && ACTIVE_CATEGORIES.some((x) => x.id === c)) setCategory(c);
      if (l && /^([A-Z]|0-9)$/.test(l)) setLetter(l);
      ready.current = true;
    }, 0);
    return () => window.clearTimeout(t);
  }, []);
  // Keep them in the address bar.
  useEffect(() => {
    if (!ready.current) return;
    const p = new URLSearchParams();
    if (q.trim()) p.set("q", q.trim());
    if (category !== "all") p.set("category", category);
    if (letter) p.set("letter", letter);
    const s = p.toString();
    window.history.replaceState(null, "", s ? `?${s}` : window.location.pathname);
  }, [q, category, letter]);

  const w = useMemo(() => words(q), [q]);
  const base = useMemo(
    () => DIRECTORY.filter((d) => (category === "all" || d.category === category) && (!letter || letterOf(d.name) === letter) && score(d, w) >= 0),
    [category, letter, w],
  );
  const list = useMemo(() => {
    const l = base.filter((d) => kind === "all" || d.kind === kind);
    return [...l].sort((a, b) => {
      if (w.length) { const r = score(b, w) - score(a, w); if (r) return r; }
      if (sort === "popular") return (a.popular ?? 99) - (b.popular ?? 99) || a.name.localeCompare(b.name);
      if (sort === "category") return categoryName(a.category).localeCompare(categoryName(b.category)) || a.name.localeCompare(b.name);
      return a.name.localeCompare(b.name);
    });
  }, [base, kind, sort, w]);
  const suggestions = useMemo(() => (w.length ? DIRECTORY.filter((d) => score(d, w) >= 0).sort((a, b) => score(b, w) - score(a, w)).slice(0, 5) : []), [w]);

  const reset = (fn: () => void) => { fn(); setLimit(PAGE); };
  const toResults = () => window.setTimeout(() => document.getElementById("int-results")?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" }), 30);
  const clearAll = () => { setQ(""); setCategory("all"); setLetter(""); setKind("all"); setLimit(PAGE); };
  const filtered = !!q.trim() || category !== "all" || !!letter || kind !== "all";

  const heading = letter ? `Integrations starting with ${letter}` : category !== "all" ? categoryName(category) : "All integrations";
  const shown = list.slice(0, limit);
  const sortLabel = { popular: "most popular", az: "A to Z", category: "category" }[sort];

  const tip = ["api", "webhook", "csv", "pdf", "currency"];
  const topSearches = useMemo(
    () => ["API integrations", "Webhooks", "CSV invites", "PDF reports", "Currency", "Security", "Magic links", "Enterprise"]
      .map((t) => ({ t, q: t.replace(/ integrations$/, "").toLowerCase() }))
      .filter((x) => DIRECTORY.some((d) => score(d, words(x.q)) >= 0)),
    [],
  );

  return (
    <div className="space-y-16">
      {/* search */}
      <div role="search" className="relative">
        <label htmlFor="int-q" className="sr-only">Search integrations</label>
        <Search className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted" aria-hidden />
        <input
          id="int-q" ref={input} type="search" value={q} autoComplete="off"
          onChange={(e) => reset(() => setQ(e.target.value))}
          onFocus={() => setFocus(true)}
          onBlur={() => window.setTimeout(() => setFocus(false), 150)}
          onKeyDown={(e) => { if (e.key === "Escape") reset(() => setQ("")); }}
          placeholder="Search integrations: API, webhooks, CSV, PDF…"
          className="h-14 w-full rounded-2xl border border-line bg-surface pl-12 pr-12 text-base text-ink outline-none transition placeholder:text-muted focus:border-brand focus:ring-2 focus:ring-brand/30 [&::-webkit-search-cancel-button]:hidden"
        />
        {q && (
          <button type="button" aria-label="Clear search" onClick={() => { reset(() => setQ("")); input.current?.focus(); }} className="absolute right-2 top-1/2 flex size-10 -translate-y-1/2 items-center justify-center rounded-full text-muted hover:text-ink">
            <X className="size-5" aria-hidden />
          </button>
        )}
        {focus && suggestions.length > 0 && (
          <ul className="absolute z-20 mt-2 w-full overflow-hidden rounded-2xl border border-line bg-surface shadow-xl">
            {suggestions.map((d) => (
              <li key={d.slug}>
                <Link href={d.href} className="flex min-h-11 items-center justify-between gap-3 px-4 py-2.5 hover:bg-surface-2">
                  <span className="font-medium"><Mark text={d.name} q={q} /></span>
                  <span className="shrink-0 text-xs text-muted">{categoryName(d.category)}</span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* tabs + two columns */}
      <div id="int-results" className="-mt-8 scroll-mt-28">
        <div role="tablist" aria-label="Integration type" className="flex gap-2 overflow-x-auto pb-3">
          {(["all", ...KINDS] as const).map((k) => {
            const n = k === "all" ? base.length : base.filter((d) => d.kind === k).length;
            const on = kind === k;
            return (
              <button key={k} type="button" role="tab" aria-selected={on} onClick={() => reset(() => setKind(k))}
                className={`inline-flex min-h-10 shrink-0 items-center gap-2 rounded-full border px-4 text-sm font-semibold transition ${on ? "border-brand bg-brand text-white" : "border-line bg-surface text-ink-2 hover:border-brand/50"}`}>
                {k === "all" ? "All" : k} <span className={on ? "text-white/80" : "text-muted"}>{n}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-4 grid gap-8 lg:grid-cols-[15rem_1fr]">
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <fieldset>
              <legend className="text-sm font-semibold uppercase tracking-wider text-muted">Sort Integrations By</legend>
              <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 lg:flex-col">
                {([["popular", "Most Popular"], ["az", "A to Z"], ["category", "Category"]] as const).map(([v, l]) => (
                  <label key={v} className="flex min-h-9 cursor-pointer items-center gap-2 text-ink-2">
                    <input type="radio" name="int-sort" checked={sort === v} onChange={() => reset(() => setSort(v))} className="size-4 accent-[var(--brand)]" /> {l}
                  </label>
                ))}
              </div>
            </fieldset>
            <nav aria-label="Categories" className="mt-6">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-muted">Categories</h2>
              <ul className="mt-3 flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:gap-1 lg:overflow-visible">
                {[{ id: "all", name: "All Integrations", n: DIRECTORY.length }, ...ACTIVE_CATEGORIES.map((c) => ({ id: c.id, name: c.name, n: categoryCount(c.id) }))].map((c) => {
                  const on = category === c.id;
                  return (
                    <li key={c.id} className="shrink-0">
                      <button type="button" aria-current={on ? "true" : undefined} onClick={() => reset(() => setCategory(c.id))}
                        className={`flex min-h-10 w-full items-center justify-between gap-3 rounded-lg px-3 text-left text-sm transition ${on ? "bg-brand/15 font-semibold text-brand-fg" : "text-ink-2 hover:bg-surface-2"}`}>
                        <span className="whitespace-nowrap">{c.name}</span><span className="text-muted">{c.n}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </aside>

          <div>
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <h2 className="text-2xl font-bold">{heading}</h2>
                <p aria-live="polite" className="mt-1 text-sm text-muted">
                  {list.length ? `1 - ${Math.min(limit, list.length)} of ${list.length} integrations by ${sortLabel}` : "0 integrations"}
                </p>
              </div>
              {filtered && <button type="button" onClick={clearAll} className="min-h-10 rounded-full border border-line px-4 text-sm font-semibold hover:border-brand/50">Clear filters</button>}
            </div>

            {list.length === 0 ? (
              <div className="mt-6 rounded-2xl border border-dashed border-line p-10 text-center">
                <p className="font-semibold">No integrations match your search.</p>
                <p className="mt-2 text-sm text-ink-2">Try one of these words: {tip.join(", ")}.</p>
                <button type="button" onClick={clearAll} className="mt-5 min-h-11 rounded-full bg-brand px-6 font-semibold text-white hover:bg-brand-ink">Clear filters</button>
              </div>
            ) : (
              <ul className="mt-6 grid gap-4 xl:grid-cols-2">
                {shown.map((d) => {
                  const C = ICONS[ACTIVE_CATEGORIES.find((c) => c.id === d.category)?.icon ?? "plug"];
                  return (
                    <li key={d.slug}>
                      <Link href={d.href} className="group flex h-full gap-4 rounded-2xl border border-line bg-surface p-5 transition hover:border-brand/50">
                        <span className="flex size-16 shrink-0 items-center justify-center rounded-2xl bg-brand/10 ring-1 ring-inset ring-brand/25">
                          <C className="size-7 text-brand-fg" aria-hidden />
                        </span>
                        <span className="min-w-0">
                          <span className="flex flex-wrap items-center gap-2">
                            <span className="font-semibold transition group-hover:text-brand-fg"><Mark text={d.name} q={q} /></span>
                            <span className="rounded-full border border-line px-2 py-0.5 text-xs text-muted">{d.kind}</span>
                          </span>
                          <span className="mt-1.5 block text-sm leading-6 text-ink-2"><Mark text={d.summary} q={q} /></span>
                          <span className="mt-2 block text-xs text-muted">{categoryName(d.category)}</span>
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            )}
            {list.length > limit && (
              <div className="mt-8 flex justify-center">
                <button type="button" onClick={() => setLimit((l) => l + PAGE)} className="min-h-12 rounded-full border border-line px-7 font-semibold hover:border-brand/50">
                  Load more ({list.length - limit} left)
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* looking for something else */}
      <section aria-labelledby="int-else">
        <h2 id="int-else" className="text-2xl font-bold sm:text-3xl">Looking for something else?</h2>
        <div className="mt-6 grid overflow-hidden rounded-2xl border border-line sm:grid-cols-2 lg:grid-cols-4">
          {[
            { Icon: LifeBuoy, t: "Request an integration", d: "Tell us what you need to connect.", href: "/contact" },
            { Icon: Code2, t: "Build on the API", d: "See what the REST API and webhooks cover.", href: "/api-integrations" },
            { Icon: Zap, t: "See what the product does", d: "A walk through the test and report.", href: "/how-it-works" },
            { Icon: BookOpen, t: "Learn more", d: "Guides for individuals and teams.", href: "/guides" },
          ].map(({ Icon, t, d, href }) => (
            <Link key={t} href={href} className="group border-line bg-surface p-6 transition hover:bg-surface-2 [&:not(:first-child)]:border-t sm:[&:nth-child(even)]:border-l sm:[&:nth-child(2)]:border-t-0 lg:[&:not(:first-child)]:border-l lg:[&:not(:first-child)]:border-t-0">
              <Icon className="size-6 text-brand-fg" aria-hidden />
              <span className="mt-3 block font-semibold">{t}</span>
              <span className="mt-1 block text-sm text-ink-2">{d}</span>
              <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-brand-fg">Open <ArrowRight className="size-4 transition group-hover:translate-x-1" aria-hidden /></span>
            </Link>
          ))}
        </div>
      </section>

      {/* by letter */}
      <section aria-labelledby="int-letters">
        <h2 id="int-letters" className="text-center text-2xl font-bold sm:text-3xl">Integrations by title</h2>
        <div className="mt-6 flex flex-wrap justify-center gap-1.5">
          {LETTERS.map((l) => {
            const on = hasLetter(l);
            return (
              <button key={l} type="button" disabled={!on} aria-pressed={letter === l}
                onClick={() => { reset(() => setLetter(letter === l ? "" : l)); toResults(); }}
                className={`flex size-10 items-center justify-center rounded-lg border text-sm font-semibold transition ${letter === l ? "border-brand bg-brand text-white" : on ? "border-line hover:border-brand/50" : "cursor-not-allowed border-transparent text-muted/40"}`}>
                {l}
              </button>
            );
          })}
        </div>
      </section>

      {/* link lists */}
      <section className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3" aria-label="Browse more">
        <ListBlock title="Top searches" items={topSearches.map((x) => ({ key: x.t, label: `${x.t}${/integrations$/i.test(x.t) ? "" : " integrations"}`, onClick: () => { clearAll(); setQ(x.q); toResults(); } }))} />
        <ListBlock title="Popular integrations" items={POPULAR.map((d) => ({ key: d.slug, label: d.name, href: d.href }))} />
        <ListBlock title="Top integrations by category" items={ACTIVE_CATEGORIES.map((c) => ({ key: c.id, label: c.name, onClick: () => { clearAll(); setCategory(c.id); toResults(); } }))} />
      </section>
    </div>
  );
}
