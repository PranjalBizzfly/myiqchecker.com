"use client";

/**
 * Header parts that read Site content → Header from Master Dashboard: the top bar, the menu, the
 * buttons beside it, the search hint, socials and contact. Anything Master Dashboard does not set keeps
 * the built-in header. The theme switch, search and mobile-menu button always stay the site's own.
 */
import Link from "next/link";
import { useState, type ReactNode } from "react";
import { ArrowRight, ChevronDown, Mail, Phone } from "lucide-react";
import { isPlaceholder, useMdSocials, useSiteContent, type MdButton, type MdLink, type MdNavItem } from "@/lib/md";

const isExternal = (u: string) => /^(https?:|mailto:|tel:)/.test(u);

function Go({ link, className, children, onMouseEnter }: { link: MdLink; className: string; children?: ReactNode; onMouseEnter?: () => void }) {
  const body = children ?? link.label;
  if (!link.url) return <span className={className}>{body}</span>;
  if (isExternal(link.url) || link.new_tab)
    return (
      <a href={link.url} className={className} onMouseEnter={onMouseEnter} {...(link.new_tab ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
        {body}
      </a>
    );
  return <Link href={link.url} className={className} onMouseEnter={onMouseEnter}>{body}</Link>;
}

export function useMdHeader() {
  return useSiteContent().header ?? {};
}

function pill(active: boolean) {
  return `tm-nav rounded-full px-3 py-2 text-sm font-medium transition-colors ${
    active ? "bg-brand/10 text-brand-fg ring-1 ring-inset ring-brand/25" : "text-ink-2 hover:bg-surface-2 hover:text-ink"
  }`;
}

/** The strip above the header. */
export function MdTopbar() {
  const t = useMdHeader().topbar;
  if (!t?.text || isPlaceholder(t.text)) return null;
  return (
    <div className="bg-brand px-4 py-2 text-center text-sm font-medium text-white">
      {t.text}
      {t.link?.label && (
        <>
          {" "}
          <Go link={t.link} className="font-semibold underline underline-offset-2" />
        </>
      )}
    </div>
  );
}

/** Desktop menu from Master Dashboard: items, and dropdowns for items with children. */
export function MdNav({ items, pathname }: { items: MdNavItem[]; pathname: string }) {
  const [open, setOpen] = useState<string | null>(null);
  return (
    <nav aria-label="Main" className="hidden items-center gap-0.5 xl:flex" onMouseLeave={() => setOpen(null)}>
      {items.map((item) =>
        item.children?.length ? (
          <div key={item.label} className="relative">
            <button
              type="button"
              aria-expanded={open === item.label}
              onMouseEnter={() => setOpen(item.label)}
              onClick={() => setOpen(open === item.label ? null : item.label)}
              className={`${pill(open === item.label)} flex items-center gap-1`}
            >
              {item.label}
              <ChevronDown className={`size-3.5 transition-transform ${open === item.label ? "rotate-180" : ""}`} aria-hidden />
            </button>
            {open === item.label && (
              <ul className="absolute left-0 top-full z-50 mt-2 min-w-56 rounded-2xl border border-line bg-surface p-2 shadow-2xl">
                {item.url && (
                  <li>
                    <Go link={item} className="block rounded-md px-3 py-2 text-[13px] font-semibold text-ink hover:bg-surface-2" />
                  </li>
                )}
                {item.children.map((c) => (
                  <li key={c.label}>
                    <Go link={c} className="block rounded-md px-3 py-2 text-[13px] text-ink-2 hover:bg-surface-2 hover:text-ink" />
                  </li>
                ))}
              </ul>
            )}
          </div>
        ) : (
          <Go key={item.label} link={item} className={pill(item.url === pathname)} onMouseEnter={() => setOpen(null)} />
        ),
      )}
    </nav>
  );
}

/** Mobile drawer menu from Master Dashboard. */
export function MdMobileNav({ items }: { items: MdNavItem[] }) {
  return (
    <ul className="divide-y divide-line">
      {items.map((item) =>
        item.children?.length ? (
          <li key={item.label} className="py-1">
            <details name="mobile-nav-group" className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between py-2 font-semibold">
                {item.label}
                <ChevronDown className="size-4 transition-transform group-open:rotate-180" aria-hidden />
              </summary>
              <ul className="grid gap-0.5 pb-3 pl-2">
                {item.url && (
                  <li>
                    <Go link={item} className="block py-1 text-sm font-semibold text-ink" />
                  </li>
                )}
                {item.children.map((c) => (
                  <li key={c.label}>
                    <Go link={c} className="block py-1 text-sm text-ink-2" />
                  </li>
                ))}
              </ul>
            </details>
          </li>
        ) : (
          <li key={item.label} className="py-3">
            <Go link={item} className="font-semibold" />
          </li>
        ),
      )}
    </ul>
  );
}

const BUILT_IN_URL = { primary: "https://myiqchecker.com/start", plain: "/contact", other: "https://myiqchecker.com/login" };

/**
 * Buttons beside the menu. A missing list keeps the built-in buttons; an empty list means none.
 * A button with no url keeps the site's own destination for that kind of button.
 */
export function MdHeaderButtons({ buttons, fallback }: { buttons?: MdButton[]; fallback: ReactNode }) {
  if (buttons === undefined) return <>{fallback}</>;
  return (
    <>
      {buttons.slice(0, 3).map((b) => {
        const kind = b.primary ? "primary" : b.plain ? "plain" : "other";
        const link = { ...b, url: b.url || BUILT_IN_URL[kind] };
        if (kind === "primary")
          return (
            <Go key={b.label} link={link} className="group hidden shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-brand py-1.5 pl-4 pr-1.5 text-sm font-semibold text-white shadow-[0_0_24px_var(--brand-glow)] transition hover:bg-brand-ink xl:flex">
              {b.label}
              <span className="flex size-7 items-center justify-center rounded-full bg-white/20 transition group-hover:translate-x-0.5">
                <ArrowRight className="size-4" aria-hidden />
              </span>
            </Go>
          );
        if (kind === "plain")
          return <Go key={b.label} link={link} className="hidden whitespace-nowrap px-3 py-2 text-sm font-semibold text-ink-2 hover:text-ink 2xl:block" />;
        return <Go key={b.label} link={link} className="hidden whitespace-nowrap rounded-full border border-line px-4 py-2 text-sm font-semibold text-ink transition hover:border-brand/50 xl:block" />;
      })}
    </>
  );
}

/** Socials and contact in the header, only when Master Dashboard turns them on. */
export function MdHeaderExtras() {
  const { list, content } = useMdSocials();
  const h = content.header ?? {};
  const email = content.contact?.support_email;
  const phone = content.contact?.phone?.number ? `${content.contact.phone.code ?? ""} ${content.contact.phone.number}`.trim() : "";
  return (
    <>
      {h.show_contact && (
        <span className="hidden items-center gap-3 text-sm text-ink-2 2xl:flex">
          {email && !isPlaceholder(email) && (
            <a href={`mailto:${email}`} className="flex items-center gap-1 hover:text-ink"><Mail className="size-4" aria-hidden /> {email}</a>
          )}
          {phone && !isPlaceholder(phone) && (
            <a href={`tel:${phone.replace(/\s/g, "")}`} className="flex items-center gap-1 hover:text-ink"><Phone className="size-4" aria-hidden /> {phone}</a>
          )}
        </span>
      )}
      {h.show_socials && list.length > 0 && (
        <span className="hidden items-center gap-1 2xl:flex">
          {list.map((s) => {
            const logo = (
              <svg viewBox="0 0 24 24" fill="currentColor" className="size-4" aria-hidden>
                <path d={s.icon} />
              </svg>
            );
            const cls = "flex size-8 items-center justify-center rounded-full text-ink-2 hover:text-ink";
            return s.url ? (
              <a key={s.network} href={s.url} target="_blank" rel="noopener noreferrer" aria-label={s.label} className={cls}>{logo}</a>
            ) : (
              <span key={s.network} role="img" aria-label={s.label} className={cls}>{logo}</span>
            );
          })}
        </span>
      )}
    </>
  );
}
