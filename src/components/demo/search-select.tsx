"use client";

import { useEffect, useId, useMemo, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { Check, ChevronDown, Search } from "lucide-react";
import { t } from "./texts";

const ROWS = 6; // rows in view, and the Page Up / Page Down step
const PANEL = 312; // height of the open list with its search box

export type SelectRow = { id: string; code: string; name: string; note: string };

/**
 * A dropdown with a search box (time zone, country code). `rows(query)` gives the matching rows, best first; it runs
 * only while the list is open. Arrow keys and Page Up/Down move, Enter chooses, Escape closes, a click elsewhere closes.
 */
export function SearchSelect({ value, rows, onChange, label, searchLabel, listLabel, placeholder, className = "", children }: {
  value: string;
  rows: (query: string) => SelectRow[];
  onChange: (id: string) => void;
  /** Accessible name of the button, with the current value */
  label: string;
  searchLabel: string;
  listLabel: string;
  placeholder: string;
  className?: string;
  children: ReactNode;
}) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const [up, setUp] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const results = useMemo(() => (open ? rows(query) : []), [open, rows, query]);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [open]);
  useEffect(() => {
    // Only the list scrolls, never the page behind it
    const row = list.current?.querySelector<HTMLElement>(`[data-index="${active}"]`);
    const box = list.current;
    if (!row || !box) return;
    if (row.offsetTop < box.scrollTop) box.scrollTop = row.offsetTop;
    else if (row.offsetTop + row.offsetHeight > box.scrollTop + box.clientHeight) box.scrollTop = row.offsetTop + row.offsetHeight - box.clientHeight;
  }, [active, open, results]);

  const show = () => {
    const b = button.current!.getBoundingClientRect();
    setUp(innerHeight - b.bottom < PANEL && b.top > innerHeight - b.bottom);
    setQuery("");
    setActive(Math.max(0, rows("").findIndex((r) => r.id === value)));
    setOpen(true);
  };
  const close = () => {
    setOpen(false);
    button.current?.focus();
  };
  const pick = (row: SelectRow | undefined) => {
    if (!row) return;
    onChange(row.id);
    close();
  };
  const onKey = (e: KeyboardEvent) => {
    const last = Math.max(0, results.length - 1);
    if (e.key === "ArrowDown") setActive((a) => Math.min(last, a + 1));
    else if (e.key === "ArrowUp") setActive((a) => Math.max(0, a - 1));
    else if (e.key === "PageDown") setActive((a) => Math.min(last, a + ROWS));
    else if (e.key === "PageUp") setActive((a) => Math.max(0, a - ROWS));
    else if (e.key === "Enter") pick(results[active]);
    else if (e.key === "Escape") {
      e.stopPropagation(); // close the list, not the popup around it
      close();
    } else if (e.key === "Tab") return setOpen(false);
    else return;
    e.preventDefault();
  };

  return (
    <div ref={root} className={`bk-pick ${className}`}>
      <button
        ref={button}
        type="button"
        className="bk-pick-btn"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={label}
        onClick={() => (open ? setOpen(false) : show())}
        onKeyDown={(e) => {
          if (open || (e.key !== "ArrowDown" && e.key !== "ArrowUp")) return;
          e.preventDefault();
          show();
        }}
      >
        {children}
        <ChevronDown className="bk-chevron" aria-hidden />
      </button>
      {open && (
        <div className="bk-pick-panel" data-up={up}>
          <div className="bk-pick-search">
            <Search aria-hidden />
            <input
              autoFocus
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setActive(0);
              }}
              onKeyDown={onKey}
              role="combobox"
              aria-expanded
              aria-autocomplete="list"
              aria-controls={`${id}-list`}
              aria-activedescendant={results[active] ? `${id}-${active}` : undefined}
              aria-label={searchLabel}
              placeholder={placeholder}
              autoComplete="off"
              spellCheck={false}
            />
          </div>
          <ul ref={list} id={`${id}-list`} role="listbox" aria-label={listLabel}>
            {results.map((r, i) => (
              <li
                key={r.id}
                id={`${id}-${i}`}
                data-index={i}
                data-id={r.id}
                data-active={i === active}
                role="option"
                aria-selected={r.id === value}
                onPointerMove={() => setActive(i)}
                onClick={() => pick(r)}
              >
                <span className="bk-code">{r.code || "··"}</span>
                <span className="bk-pick-name">{r.name}</span>
                <bdi dir="ltr">{r.note}</bdi>
                {r.id === value ? <Check aria-hidden /> : <i aria-hidden />}
              </li>
            ))}
          </ul>
          <p role="status" className={results.length ? "sr-only" : "bk-pick-none"}>{results.length ? "" : t("forms.booking.nothingFound")}</p>
        </div>
      )}
    </div>
  );
}
