"use client";

import { useEffect, useId, useMemo, useRef, useState, type KeyboardEvent } from "react";
import { Check, ChevronDown, Search } from "lucide-react";
import { countryName, countryOfZone, utcOffsetLabel, zoneAbbr, zoneCity } from "@/lib/time";

type Zone = { id: string; code: string; country: string; city: string; abbr: string; offset: string; search: string };

function describe(id: string, at: number): Zone {
  const code = countryOfZone(id) ?? "";
  const country = countryName(code || null);
  const city = zoneCity(id);
  const abbr = zoneAbbr(id, at);
  const offset = utcOffsetLabel(id, at);
  return { id, code, country, city, abbr, offset, search: `${country} ${code} ${city} ${abbr} ${offset} ${offset.replace("UTC", "GMT")} ${id}`.toLowerCase() };
}

/** Every zone the browser supports, sorted by country then city. */
function allZones(selected: string, at: number): Zone[] {
  const ids = new Set(typeof Intl.supportedValuesOf === "function" ? Intl.supportedValuesOf("timeZone") : []);
  ids.add(selected);
  return [...ids].map((z) => describe(z, at)).sort((a, b) => a.country.localeCompare(b.country) || a.city.localeCompare(b.city));
}

const label = (z: Zone) => `${z.country} - ${z.city} · ${[z.abbr, z.offset].filter(Boolean).join(", ")}`;

function matches(z: Zone, q: string) {
  return !q || (/^[a-z]{2}$/.test(q) && z.code.toLowerCase() === q) || q.split(/\s+/).every((w) => z.search.includes(w));
}

/** Searchable time zone list. `at` picks the offsets for the chosen date. */
export function TimeZonePicker({ value, onChange, at }: { value: string; onChange: (zone: string) => void; at: number }) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const list = useRef<HTMLUListElement>(null);

  const zones = useMemo(() => (open ? allZones(value, at) : []), [open, value, at]);
  const q = query.trim().toLowerCase();
  const results = useMemo(() => {
    const found = zones.filter((z) => matches(z, q));
    // An exact country code ("IN") or zone name ("EST") goes first, ahead of partial hits such as "AEST"
    const exact = (z: Zone) => Number(z.code.toLowerCase() === q || z.abbr.toLowerCase() === q);
    return found.sort((a, b) => exact(b) - exact(a));
  }, [zones, q]);
  const current = describe(value, at);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [open]);
  useEffect(() => {
    list.current?.querySelector(`[data-index="${active}"]`)?.scrollIntoView({ block: "nearest" });
  }, [active, open, results]);

  const openList = () => {
    setQuery("");
    setActive(Math.max(0, allZones(value, at).findIndex((z) => z.id === value)));
    setOpen(true);
  };
  const close = () => {
    setOpen(false);
    button.current?.focus();
  };
  const pick = (zone: string) => {
    onChange(zone);
    close();
  };
  const onKey = (e: KeyboardEvent) => {
    if (e.key === "ArrowDown") setActive((a) => Math.min(results.length - 1, a + 1));
    else if (e.key === "ArrowUp") setActive((a) => Math.max(0, a - 1));
    else if (e.key === "Enter") {
      if (results[active]) pick(results[active].id);
    } else if (e.key === "Escape") {
      e.stopPropagation(); // close the list, not the popup around it
      close();
    } else if (e.key === "Tab") return setOpen(false);
    else return;
    e.preventDefault();
  };

  return (
    <div ref={root} className="relative">
      <button
        ref={button}
        type="button"
        data-tz-button
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`Country / Time Zone: ${label(current)}`}
        onClick={() => (open ? setOpen(false) : openList())}
        onKeyDown={(e) => {
          if (e.key === "ArrowDown" || e.key === "ArrowUp") {
            e.preventDefault();
            openList();
          }
        }}
        className="flex w-full items-center gap-2 rounded-xl border border-line bg-surface px-3 py-1.5 text-left text-sm outline-none focus:border-brand"
      >
        <span className="rounded-md bg-brand-soft px-1.5 py-0.5 text-[11px] font-bold text-brand-fg">{current.code || "··"}</span>
        <span className="min-w-0 flex-1 truncate"><strong className="font-semibold">{current.country}</strong> <span className="text-ink-2">· {current.city}</span></span>
        <span className="shrink-0 rounded-full border border-line px-2 py-0.5 text-[11px] text-ink-2">{[current.abbr, current.offset].filter(Boolean).join(" · ")}</span>
        <ChevronDown className="size-4 shrink-0 text-muted" aria-hidden />
      </button>
      {open && (
        <div className="absolute inset-x-0 top-full z-30 mt-1 overflow-hidden rounded-2xl border border-line bg-bg shadow-2xl">
          <div className="flex items-center gap-2 border-b border-line px-3">
            <Search className="size-4 shrink-0 text-muted" aria-hidden />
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
              aria-controls={`${id}-list`}
              aria-activedescendant={results[active] ? `${id}-${active}` : undefined}
              aria-label="Search time zones by country, code, city, zone or UTC offset"
              placeholder="Country, code, city, EST or UTC+5:30"
              className="w-full bg-transparent py-2 text-sm outline-none"
            />
          </div>
          <ul ref={list} id={`${id}-list`} role="listbox" aria-label="Time zones" className="max-h-56 overflow-y-auto overscroll-contain py-1">
            {results.length === 0 && <li className="px-4 py-3 text-sm text-muted">No time zone matches “{query}”.</li>}
            {results.map((z, i) => (
              <li
                key={z.id}
                id={`${id}-${i}`}
                data-index={i}
                data-zone={z.id}
                role="option"
                aria-selected={z.id === value}
                onPointerMove={() => setActive(i)}
                onClick={() => pick(z.id)}
                className={`flex cursor-pointer items-center gap-2 px-3 py-1.5 text-sm ${i === active ? "bg-surface-2" : ""}`}
              >
                <span className="min-w-0 flex-1">{label(z)}</span>
                {z.id === value && <Check className="size-4 shrink-0 text-brand-fg" aria-hidden />}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
