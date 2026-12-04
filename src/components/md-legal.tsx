"use client";

/**
 * A legal page's body from Master Dashboard (Site content → pages), else the site's own built-in text.
 * mode "text": its HTML (already sanitized by Master Dashboard) with "Last updated"; mode "link": go
 * there; mode "action" or nothing set / unreachable: the built-in page, exactly as before.
 */
import { useEffect, useState, type ReactNode } from "react";
import { getMdPage, type MdPage } from "@/lib/md";

export function MdLegalBody({ slug, fallback }: { slug: string; fallback: ReactNode }) {
  const [page, setPage] = useState<MdPage | null>(null);
  useEffect(() => {
    let live = true;
    getMdPage(slug).then((p) => {
      if (!live || !p) return;
      if (p.mode === "link" && p.url) window.location.replace(p.url);
      else if (p.mode === "text" && p.html) setPage(p);
    });
    return () => {
      live = false;
    };
  }, [slug]);
  if (!page?.html) return <>{fallback}</>;
  return (
    <div>
      {page.updated && <p className="mb-6 text-sm text-muted">Last updated {page.updated}</p>}
      <div className="prose-md space-y-4 leading-7 text-ink-2" dangerouslySetInnerHTML={{ __html: page.html }} />
    </div>
  );
}

/** A custom page listed only in Master Dashboard (no built-in text). */
export function MdCustomPage({ slug }: { slug: string }) {
  const [state, setState] = useState<"loading" | "missing" | MdPage>("loading");
  useEffect(() => {
    getMdPage(slug).then((p) => {
      if (p?.mode === "link" && p.url) window.location.replace(p.url);
      else setState(p?.html ? p : "missing");
    });
  }, [slug]);
  if (state === "loading") return <p className="text-muted">Loading…</p>;
  if (state === "missing") return <p className="text-muted">This page is not available.</p>;
  return (
    <>
      <h1 className="text-4xl font-bold tracking-tight">{state.title}</h1>
      {state.updated && <p className="mt-3 text-sm text-muted">Last updated {state.updated}</p>}
      <div className="mt-8 space-y-4 leading-7 text-ink-2" dangerouslySetInnerHTML={{ __html: state.html ?? "" }} />
    </>
  );
}
