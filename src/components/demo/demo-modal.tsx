"use client";

import { toPath } from "@/lib/urls";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { CalendarDays, X } from "lucide-react";
import { DEMO_PATH } from "@/content/demo";
import { DemoForm } from "./demo-form";

/** Book a Demo popup: opens from any link to /book-demo; closes with X, Escape, a click outside or a page change. */
export function DemoModal() {
  const [open, setOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const pathname = toPath(usePathname());
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a || a.target === "_blank" || a.origin !== location.origin || a.pathname !== DEMO_PATH || location.pathname === DEMO_PATH) return;
      e.preventDefault(); // also tells next/link not to navigate
      setOpen(true);
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  useEffect(() => {
    const d = dialog.current;
    if (!open || !d) return;
    d.showModal();
    const overflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = overflow;
    };
  }, [open]);

  if (!open) return null;
  return (
    <dialog
      ref={dialog}
      aria-labelledby="demo-modal-title"
      onClose={() => setOpen(false)}
      onPointerDown={(e) => {
        if (e.target === e.currentTarget) setOpen(false);
      }}
      className="m-auto max-h-[calc(100dvh-1rem)] w-[min(64rem,calc(100vw-1rem))] max-w-none overflow-y-auto rounded-3xl border border-line bg-bg p-0 text-ink shadow-[0_40px_120px_-30px_rgba(94,106,210,0.65)] backdrop:bg-black/65 backdrop:backdrop-blur-sm"
    >
      <div className="h-1 bg-gradient-to-r from-[#5e6ad2] via-[#a78bfa] to-[#5e6ad2]" aria-hidden />
      <div className="flex items-center gap-3 border-b border-line bg-gradient-to-br from-brand/15 to-transparent px-4 py-3 sm:px-5">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#5e6ad2] to-[#7a5ae0] text-white shadow-lg shadow-brand/30">
          <CalendarDays className="size-5" aria-hidden />
        </span>
        <div className="min-w-0 flex-1">
          <h2 id="demo-modal-title" className="text-lg font-bold leading-tight">Book a Demo</h2>
          <p className="text-xs text-ink-2">Pick a date and time. The team will confirm it by email.</p>
        </div>
        <button type="button" aria-label="Close" onClick={() => setOpen(false)} className="flex size-9 shrink-0 items-center justify-center rounded-full border border-line bg-surface transition hover:rotate-90 hover:border-brand">
          <X className="size-4" aria-hidden />
        </button>
      </div>
      <div className="p-4 sm:px-5">
        <DemoForm />
      </div>
    </dialog>
  );
}
