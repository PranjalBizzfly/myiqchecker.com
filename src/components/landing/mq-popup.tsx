"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { SITE } from "@/lib/site";
import { LogoMark } from "@/components/logo";

// Shown once per browser session, about 0.7 seconds after load. Closing it reveals the page underneath.
const KEY = "mq-promo-dismissed";

export function MqPopup({ onExplore }: { onExplore: () => void }) {
  const [open, setOpen] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);

  useEffect(() => {
    let seen = false;
    try { seen = sessionStorage.getItem(KEY) === "1"; } catch {}
    if (seen) return;
    const t = window.setTimeout(() => { lastFocus.current = document.activeElement as HTMLElement | null; setOpen(true); }, 700);
    return () => window.clearTimeout(t);
  }, []);

  const close = useCallback(() => {
    try { sessionStorage.setItem(KEY, "1"); } catch {}
    setLeaving(true);
    window.setTimeout(() => { setOpen(false); setLeaving(false); lastFocus.current?.focus?.(); }, 260);
  }, []);

  useEffect(() => {
    if (!open) return;
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    const f = window.setTimeout(() => closeRef.current?.focus(), 50);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { e.preventDefault(); close(); return; }
      if (e.key !== "Tab" || !cardRef.current) return;
      const items = cardRef.current.querySelectorAll<HTMLElement>("a[href], button:not([disabled])");
      if (!items.length) return;
      const first = items[0], last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener("keydown", onKey);
    return () => { document.documentElement.style.overflow = prev; document.removeEventListener("keydown", onKey); window.clearTimeout(f); };
  }, [open, close]);

  if (!open) return null;
  return (
    <div className="mq-pop-backdrop" data-leaving={leaving} onMouseDown={(e) => { if (e.target === e.currentTarget) close(); }}>
      <div ref={cardRef} role="dialog" aria-modal="true" aria-labelledby="mq-pop-title" aria-describedby="mq-pop-desc" className="mq-pop">
        <button ref={closeRef} type="button" className="mq-pop-close" onClick={close} aria-label="Close and view the MyIQChecker page">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
        </button>

        <div className="mq-pop-visual" aria-hidden="true">
          <div className="mq-pop-glow" />
          <div className="mq-pop-shot">
            <div className="mq-chrome"><i /><i /><i /><span>Illustrative · Question 7 of 20</span></div>
            <div className="mq-pop-puzzle">
              {Array.from({ length: 9 }, (_, i) => (
                <span key={i} className={i === 8 ? "is-missing" : ""}>
                  {i === 8 ? "?" : <svg viewBox="0 0 24 24" style={{ transform: `rotate(${(((i % 3) + Math.floor(i / 3)) * 90) % 360}deg)` }}><path d="M12 3l8 16H4z" fill="currentColor" /></svg>}
                </span>
              ))}
            </div>
          </div>
          <div className="mq-pop-chip mq-pop-chip-a"><b>20 Questions</b> · 20 Minutes</div>
          <div className="mq-pop-chip mq-pop-chip-b"><span className="mq-dot" /> Image-Based</div>
        </div>

        <div className="mq-pop-body">
          <div className="mq-pop-brand"><LogoMark /><span>MyIQChecker</span><em>IQ Assessment</em></div>
          <h2 id="mq-pop-title" className="mq-pop-title">Find out where you <span className="mq-grad">really stand</span>.</h2>
          <p id="mq-pop-desc" className="mq-pop-desc">
            A picture-based, language-independent IQ test. Take the free 20-question trial, then unlock a 10-page report with your composite IQ, percentile rank and sub-skill bands whenever you want.
          </p>
          <ul className="mq-pop-points"><li>Free 20-question trial</li><li>10-page report</li><li>No subscription</li></ul>
          <div className="mq-pop-actions">
            <button type="button" className="mq-btn mq-btn-primary" onClick={() => { close(); window.setTimeout(onExplore, 280); }}>Explore MyIQChecker</button>
            <a className="mq-btn mq-btn-ghost" href={SITE.app.signup} onClick={() => { try { sessionStorage.setItem(KEY, "1"); } catch {} }}>Create Account</a>
          </div>
          <p className="mq-pop-note">No card needed for the free trial</p>
        </div>
      </div>
    </div>
  );
}
