"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Check, ChevronDown } from "lucide-react";

export type SelectOption = { value: string; label: string };

/**
 * Animated single-select (button + listbox) that replaces the browser's own dropdown.
 * Keys: ↑ ↓ Home End move, Enter / Space pick, Esc closes, typing jumps to a match, Tab leaves.
 * Pass `id` and `data-field` so a form can label and focus it like a native control.
 */
export function SelectMenu({
  id,
  value,
  options,
  onChange,
  onBlur,
  invalid,
  describedBy,
  field,
  className = "",
}: {
  id: string;
  value: string;
  options: readonly SelectOption[];
  onChange: (value: string) => void;
  onBlur?: () => void;
  invalid?: boolean;
  describedBy?: string;
  field?: string;
  className?: string;
}) {
  const listId = useId();
  const reduced = useReducedMotion();
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const typed = useRef({ text: "", timer: 0 });
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const selected = options.findIndex((o) => o.value === value);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) {
        setOpen(false);
        onBlur?.();
      }
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [open, onBlur]);

  useEffect(() => {
    if (open) list.current?.querySelector<HTMLElement>(`[data-index="${active}"]`)?.scrollIntoView({ block: "nearest" });
  }, [active, open]);

  const show = () => {
    setActive(Math.max(0, selected));
    setOpen(true);
  };
  const pick = (i: number) => {
    onChange(options[i].value);
    setOpen(false);
    button.current?.focus();
  };

  function onKey(e: KeyboardEvent) {
    const last = options.length - 1;
    if (e.key === "Tab") {
      if (open) setOpen(false);
      return;
    }
    if (e.key === "Escape") {
      if (open) {
        e.preventDefault();
        setOpen(false);
      }
      return;
    }
    const move = (i: number) => {
      e.preventDefault();
      if (!open) show();
      setActive(Math.min(last, Math.max(0, i)));
    };
    if (e.key === "ArrowDown") return move(open ? active + 1 : Math.max(0, selected));
    if (e.key === "ArrowUp") return move(open ? active - 1 : Math.max(0, selected));
    if (e.key === "Home") return move(0);
    if (e.key === "End") return move(last);
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      if (open) pick(active);
      else show();
      return;
    }
    if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
      const t = typed.current;
      window.clearTimeout(t.timer);
      t.text += e.key.toLowerCase();
      t.timer = window.setTimeout(() => (t.text = ""), 600);
      const hit = options.findIndex((o) => o.label.toLowerCase().startsWith(t.text));
      if (hit >= 0) {
        if (open) setActive(hit);
        else onChange(options[hit].value);
      }
    }
  }

  return (
    <div ref={root} className={`relative ${className}`}>
      <button
        ref={button}
        id={id}
        data-field={field}
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-invalid={invalid || undefined}
        aria-describedby={describedBy}
        aria-activedescendant={open ? `${listId}-${active}` : undefined}
        onClick={() => (open ? setOpen(false) : show())}
        onKeyDown={onKey}
        onBlur={(e) => {
          if (!root.current?.contains(e.relatedTarget as Node)) onBlur?.();
        }}
        className={`flex w-full items-center justify-between gap-3 rounded-xl border bg-surface px-4 py-3 text-left text-sm outline-none transition-colors focus:border-brand focus-visible:ring-2 focus-visible:ring-brand/30 ${
          invalid ? "border-bad" : open ? "border-brand" : "border-line hover:border-brand/50"
        }`}
      >
        <span className="truncate">{options[selected]?.label ?? "Select…"}</span>
        <motion.span animate={{ rotate: open ? 180 : 0 }} transition={{ duration: reduced ? 0 : 0.22, ease: [0.22, 1, 0.36, 1] }} className="flex shrink-0 text-ink-2">
          <ChevronDown className="size-4" aria-hidden />
        </motion.span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            ref={list}
            id={listId}
            role="listbox"
            tabIndex={-1}
            initial={reduced ? { opacity: 0 } : { opacity: 0, y: -6, scale: 0.97 }}
            animate={reduced ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, y: -4, scale: 0.98 }}
            transition={{ duration: reduced ? 0.1 : 0.18, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: "top" }}
            className="absolute inset-x-0 top-full z-30 mt-2 max-h-64 overflow-y-auto rounded-xl border border-line bg-surface p-1.5 shadow-2xl shadow-black/20"
          >
            {options.map((o, i) => {
              const isSel = i === selected;
              return (
                <li
                  key={o.value}
                  id={`${listId}-${i}`}
                  data-index={i}
                  role="option"
                  aria-selected={isSel}
                  onPointerEnter={() => setActive(i)}
                  onPointerDown={(e) => e.preventDefault()}
                  onClick={() => pick(i)}
                  className={`flex cursor-pointer items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors ${
                    i === active ? "bg-brand/12 text-brand-fg" : "text-ink"
                  } ${isSel ? "font-semibold" : ""}`}
                >
                  {o.label}
                  {isSel && <Check className="size-4 shrink-0 text-brand-fg" aria-hidden />}
                </li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
