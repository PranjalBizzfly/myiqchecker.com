"use client";

import { toUrl } from "@/lib/urls";
import { useEffect, useRef, useState } from "react";
import Link from "@/components/link";
import { createPortal } from "react-dom";
import { useRouter } from "next/navigation";
import { ArrowRight, LayoutGrid, Search } from "lucide-react";

type Item = { title: string; path: string; group: string };

const START_HERE: Item[] = [
  { title: "Free Sample Test", path: "/free-sample-test", group: "Pages" },
  { title: "How It Works", path: "/how-it-works", group: "Pages" },
  { title: "Sample Report", path: "/sample-report", group: "Pages" },
  { title: "The Science", path: "/science", group: "Pages" },
  { title: "Pricing", path: "/pricing", group: "Pages" },
  { title: "For Organizations", path: "/for-organizations", group: "Pages" },
];

/** Search pill for the header. Press "/" anywhere to open it. */
export function SiteSearch({ placeholder }: { placeholder?: string } = {}) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [items, setItems] = useState<Item[] | null>(null);
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      const typing = t.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(t.tagName);
      if (e.key === "/" && !typing) {
        e.preventDefault();
        setOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    if (!items) {
      fetch("/search-index.json")
        .then((r) => r.json())
        .then(setItems)
        .catch(() => setItems([]));
    }
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open, items]);

  const q = query.trim().toLowerCase();
  const results = q
    ? (items ?? []).filter((i) => i.title.toLowerCase().includes(q) || i.group.toLowerCase().includes(q)).slice(0, 12)
    : START_HERE;

  function close() {
    setOpen(false);
    setQuery("");
    setActive(0);
  }

  function go(path: string) {
    close();
    router.push(toUrl(path));
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Search the site (press /)"
        title="Search (/)"
        className="flex size-10 shrink-0 items-center justify-center rounded-full border border-transparent bg-brand/12 text-brand-fg transition hover:border-brand/50 hover:bg-brand/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
      >
        <Search className="size-[18px]" aria-hidden />
      </button>

      {/* Portalled to <body>: the header's backdrop blur would otherwise make "fixed" relative to the header */}
      {open && createPortal(
        <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/60 px-4 pt-[10vh] backdrop-blur-md" onMouseDown={close}>
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Search"
            className="w-full max-w-2xl overflow-hidden rounded-2xl border border-line bg-surface shadow-2xl"
            onMouseDown={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 border-b border-line px-4">
              <Search className="size-5 text-ink-2" aria-hidden />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActive(0);
                }}
                onKeyDown={(e) => {
                  if (e.key === "Escape") close();
                  else if (e.key === "ArrowDown") {
                    e.preventDefault();
                    setActive((a) => Math.min(a + 1, results.length - 1));
                  } else if (e.key === "ArrowUp") {
                    e.preventDefault();
                    setActive((a) => Math.max(a - 1, 0));
                  } else if (e.key === "Enter" && results[active]) go(results[active].path);
                }}
                placeholder={placeholder || "Search tests, reports, guides..."}
                aria-label="Search pages"
                className="h-14 min-w-0 flex-1 bg-transparent text-base text-ink outline-none focus-visible:outline-none placeholder:text-ink-2"
              />
              <button
                type="button"
                onClick={close}
                aria-label="Close search"
                className="rounded-lg border border-line bg-surface-2 px-2.5 py-1 text-xs font-semibold text-ink-2 hover:text-ink"
              >
                Esc
              </button>
            </div>
            <div className="max-h-[60vh] overflow-y-auto p-3">
              {!q && <p className="px-3 pb-2 pt-1 text-xs font-bold uppercase tracking-[0.14em] text-brand-fg">Start here</p>}
              {q && items === null && <p className="px-3 py-6 text-center text-sm text-ink-2">Loading…</p>}
              {q && items !== null && results.length === 0 && (
                <p className="px-3 py-6 text-center text-sm text-ink-2">No pages match “{query}”.</p>
              )}
              <ul>
                {results.map((r, i) => (
                  <li key={r.path}>
                    <button
                      type="button"
                      onMouseEnter={() => setActive(i)}
                      onClick={() => go(r.path)}
                      className={`flex w-full items-center justify-between gap-4 rounded-lg px-3 py-3 text-left text-[15px] font-semibold transition ${i === active ? "bg-brand/15 text-brand-fg" : "text-ink"}`}
                    >
                      <span className="truncate">{r.title}</span>
                      <span className="flex shrink-0 items-center gap-3">
                        {q && <span className="text-xs font-normal text-ink-2">{r.group}</span>}
                        <ArrowRight className={`size-4 ${i === active ? "text-brand-fg" : "text-ink-2"}`} aria-hidden />
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
              {!q && (
                <p className="px-3 pb-2 pt-4 text-sm text-ink-2">Type to search every page on the site. Use ↑ ↓ to move, Enter to open.</p>
              )}
            </div>
            <Link
              href="/site-map"
              onClick={close}
              className="group flex items-center justify-between border-t border-line px-6 py-4 hover:bg-surface-2"
            >
              <span className="flex items-center gap-3 text-[15px] font-semibold text-ink">
                <LayoutGrid className="size-4 text-brand-fg" aria-hidden />
                Explore All Pages
              </span>
              <span className="flex items-center gap-1 text-sm text-ink-2 group-hover:text-brand-fg">
                {items ? `${items.length} Pages` : "All Pages"}
                <ArrowRight className="size-4 text-brand-fg" aria-hidden />
              </span>
            </Link>
          </div>
        </div>,
        document.body,
      )}
    </>
  );
}
