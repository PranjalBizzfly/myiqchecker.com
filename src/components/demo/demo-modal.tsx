"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { LoaderCircle, X } from "lucide-react";
import { DEMO_PATH } from "@/content/demo";
import { toPath } from "@/lib/urls";

// The booking code is fetched on the first click on a booking link, not with every page
const BookingFlow = dynamic(() => import("./booking-flow").then((m) => m.BookingFlow), {
  ssr: false,
  loading: () => <div className="grid min-h-[60dvh] place-items-center text-muted"><LoaderCircle className="size-7 animate-spin" aria-hidden /></div>,
});

/**
 * The booking popup: opens from any link to /book-demo; closes with X, Escape, a click outside or a page change.
 * It stays in the page after closing, so what the visitor typed is still there when they open it again.
 */
export function DemoModal() {
  const [open, setOpen] = useState(false);
  const [round, setRound] = useState(0); // 0: never opened; a new number starts an empty booking
  const finished = useRef(false);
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
      // Links carry the public address (/organizations/book-a-demo); compare route paths, not raw pathnames
      if (!a || a.target === "_blank" || a.origin !== location.origin || toPath(a.pathname) !== DEMO_PATH || toPath(location.pathname) === DEMO_PATH) return;
      e.preventDefault(); // also tells next/link not to navigate
      const fresh = finished.current;
      finished.current = false;
      setRound((r) => (r === 0 || fresh ? r + 1 : r));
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
      if (d.open) d.close();
    };
  }, [open]);

  if (!round) return null;
  return (
    <dialog
      ref={dialog}
      aria-label="Book a Demo"
      onClose={() => setOpen(false)}
      onPointerDown={(e) => {
        if (e.target === e.currentTarget) setOpen(false);
      }}
      className="m-auto max-h-[calc(100dvh-1rem)] w-[min(1088px,calc(100vw-1rem))] max-w-none overflow-y-auto overflow-x-clip overscroll-contain rounded-[22px] border border-line bg-bg p-0 text-ink shadow-2xl backdrop:bg-black/65 backdrop:backdrop-blur-sm"
    >
      <button type="button" aria-label="Close" onClick={() => setOpen(false)} className="absolute inset-e-3 top-3 z-40 flex size-11 items-center justify-center rounded-full border border-line bg-surface text-ink hover:border-brand sm:inset-e-4 sm:top-4">
        <X className="size-4" aria-hidden />
      </button>
      <BookingFlow key={round} popup onClose={() => setOpen(false)} onDone={() => { finished.current = true; }} />
    </dialog>
  );
}
