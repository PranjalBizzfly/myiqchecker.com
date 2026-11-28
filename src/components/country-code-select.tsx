"use client";

import { useEffect, useId, useMemo, useRef, useState, type KeyboardEvent } from "react";
import { ChevronDown, Search } from "lucide-react";
import { COUNTRIES, countryByIso, searchCountries } from "@/lib/countries";

/**
 * Searchable country dial-code picker (combobox + listbox). Type a name ("ind") or a code ("+91", "91").
 * Arrow keys move, Enter picks, Esc closes; clicking outside closes it too.
 */
export function CountryCodeSelect({
  value,
  onChange,
  onBlur,
  invalid,
}: {
  value: string;
  onChange: (iso: string) => void;
  onBlur?: () => void;
  invalid?: boolean;
}) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const search = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const current = countryByIso(value);
  const results = useMemo(() => searchCountries(query), [query]);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) {
        setOpen(false);
        onBlur?.();
      }
    };
    document.addEventListener("pointerdown", onDown);
    search.current?.focus();
    return () => document.removeEventListener("pointerdown", onDown);
  }, [open, onBlur]);

  useEffect(() => {
    list.current?.querySelector<HTMLElement>(`[data-index="${active}"]`)?.scrollIntoView({ block: "nearest" });
  }, [active, open]);

  function openList() {
    setQuery("");
    setActive(Math.max(0, COUNTRIES.findIndex((c) => c.iso === value)));
    setOpen(true);
  }
  function pick(iso: string) {
    onChange(iso);
    setOpen(false);
    button.current?.focus();
  }
  function onKey(e: KeyboardEvent) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => Math.min(results.length - 1, a + 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => Math.max(0, a - 1));
    } else if (e.key === "Home") {
      e.preventDefault();
      setActive(0);
    } else if (e.key === "End") {
      e.preventDefault();
      setActive(results.length - 1);
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (results[active]) pick(results[active].iso);
    } else if (e.key === "Escape") {
      e.preventDefault();
      setOpen(false);
      button.current?.focus();
    } else if (e.key === "Tab") {
      setOpen(false);
    }
  }

  return (
    <div ref={root} className="relative">
      <button
        ref={button}
        type="button"
        id={`${id}-btn`}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`Country code: ${current ? `${current.name} +${current.dial}` : "not chosen"}`}
        onClick={() => (open ? setOpen(false) : openList())}
        onKeyDown={(e) => {
          if (e.key === "ArrowDown" || e.key === "ArrowUp") {
            e.preventDefault();
            openList();
          }
        }}
        onBlur={(e) => {
          if (!open && !root.current?.contains(e.relatedTarget as Node)) onBlur?.();
        }}
        className={`flex h-full min-h-[46px] w-full items-center gap-1.5 rounded-xl border bg-surface px-3 text-sm outline-none focus:border-brand ${invalid ? "border-bad" : "border-line"}`}
      >
        <span aria-hidden className="text-base leading-none">{current?.flag ?? "🌐"}</span>
        <span className="font-medium">+{current?.dial ?? "?"}</span>
        <ChevronDown aria-hidden className={`ml-auto size-4 text-muted transition-transform ${open ? "rotate-180" : ""}`} />
      </button>

      {open && (
        <div className="absolute left-0 top-full z-30 mt-2 w-[min(20rem,calc(100vw-3rem))] overflow-hidden rounded-2xl border border-line bg-surface shadow-2xl shadow-black/30">
          <div className="flex items-center gap-2 border-b border-line px-3">
            <Search aria-hidden className="size-4 shrink-0 text-muted" />
            <input
              ref={search}
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setActive(0);
              }}
              onKeyDown={onKey}
              role="combobox"
              aria-expanded
              aria-controls={`${id}-list`}
              aria-activedescendant={results[active] ? `${id}-${results[active].iso}` : undefined}
              aria-autocomplete="list"
              aria-label="Search countries by name or code"
              placeholder="Search country or code"
              className="w-full bg-transparent py-3 text-sm outline-none"
            />
          </div>
          <ul ref={list} id={`${id}-list`} role="listbox" aria-label="Countries" className="max-h-64 overflow-y-auto overscroll-contain py-1">
            {results.length === 0 && <li className="px-4 py-3 text-sm text-muted">No country matches “{query}”.</li>}
            {results.map((c, i) => (
              <li
                key={c.iso}
                id={`${id}-${c.iso}`}
                data-index={i}
                role="option"
                aria-selected={c.iso === value}
                onPointerMove={() => setActive(i)}
                onClick={() => pick(c.iso)}
                className={`flex cursor-pointer items-center gap-2.5 px-4 py-2 text-sm ${i === active ? "bg-surface-2" : ""} ${c.iso === value ? "font-semibold" : ""}`}
              >
                <span aria-hidden className="text-base leading-none">{c.flag}</span>
                <span className="min-w-0 flex-1 truncate">{c.name}</span>
                <span className="shrink-0 text-muted">+{c.dial}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
