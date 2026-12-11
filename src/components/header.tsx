"use client";

import Link from "next/link";
import { useEffect, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { usePathname } from "next/navigation";
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  Brain,
  Building2,
  ChevronDown,
  Code2,
  Coins,
  FlaskConical,
  GraduationCap,
  Info,
  LifeBuoy,
  Lightbulb,
  Menu,
  Puzzle,
  Repeat,
  Rocket,
  ShieldCheck,
  Users,
  X,
  type LucideIcon,
} from "lucide-react";
import { NAV, SITE, type NavIcon, type NavItem } from "@/lib/site";
import { Logo } from "./logo";
import { ThemeToggle } from "./theme-toggle";
import { SiteSearch } from "./site-search";
import { MdHeaderButtons, MdHeaderExtras, MdMobileNav, MdNav, MdTopbar, useMdHeader } from "./md-header";

const ICONS: Record<NavIcon, LucideIcon> = {
  start: Rocket,
  chart: BarChart3,
  guide: BookOpen,
  repeat: Repeat,
  team: Users,
  building: Building2,
  credit: Coins,
  code: Code2,
  brain: Brain,
  theory: Lightbulb,
  puzzle: Puzzle,
  flask: FlaskConical,
  help: LifeBuoy,
  school: GraduationCap,
  shield: ShieldCheck,
  info: Info,
};

const base = (href: string) => href.split("?")[0];

/** Menu column heading: a link when the column has a page of its own, plain text otherwise. */
function ColumnHeading({ href, className, children }: { href?: string; className: string; children: ReactNode }) {
  return href ? <Link href={href} className={className}>{children}</Link> : <p className={className.replace(/\shover:\S+/g, "")}>{children}</p>;
}

function pill(active: boolean) {
  return `tm-nav rounded-full px-3 py-2 text-sm font-medium transition-colors ${
    active ? "bg-brand/10 text-brand-fg ring-1 ring-inset ring-brand/25" : "text-ink-2 hover:bg-surface-2 hover:text-ink"
  }`;
}

/** A top-level item is highlighted when the current page is its hub, a column hub, or one of its links. */
function isActive(item: NavItem, pathname: string) {
  const hrefs = [item.href, ...(item.columns ?? []).flatMap((c) => [...(c.href ? [c.href] : []), ...c.links.map((l) => l.href)])];
  return hrefs.some((h) => {
    const b = base(h);
    return b === pathname || (b !== "/" && pathname.startsWith(b + "/"));
  });
}

export function Header() {
  const [open, setOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  // Close menus whenever the route changes (state adjusted during render, per React guidance)
  const pathname = usePathname();
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
    setOpenGroup(null);
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        setOpenGroup(null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Lock page scroll while the mobile drawer is open (keeping the scrollbar gap so nothing jumps)
  useEffect(() => {
    if (!open) return;
    const { overflow, paddingRight } = document.body.style;
    const gap = window.innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = "hidden";
    if (gap > 0) document.body.style.paddingRight = `${gap}px`;
    return () => {
      document.body.style.overflow = overflow;
      document.body.style.paddingRight = paddingRight;
    };
  }, [open]);

  // Only one top-level item is highlighted: the first that matches.
  const activeLabel =
    pathname === "/"
      ? "Home"
      : (NAV.find((item) => !item.columns && base(item.href) === pathname) ?? NAV.find((item) => isActive(item, pathname)))?.label;
  const openItem = NAV.find((i) => i.label === openGroup && i.columns);
  const mdh = useMdHeader();

  return (
    <header className="sticky top-0 z-40">
      <MdTopbar />
      <div className="relative border-b border-line bg-bg/90 backdrop-blur-xl backdrop-saturate-150" onMouseLeave={() => setOpenGroup(null)}>
        <div className="mx-auto flex h-16 max-w-[97.5rem] items-center justify-between gap-4 px-4 sm:px-6">
          <Link href="/" aria-label="MyIQChecker home" className="shrink-0">
            <Logo />
          </Link>

          {mdh.nav ? <MdNav items={mdh.nav} pathname={pathname} /> : <nav aria-label="Main" className="hidden items-center gap-0.5 xl:flex">
            <Link
              href="/"
              onMouseEnter={() => setOpenGroup(null)}
              aria-current={activeLabel === "Home" ? "page" : undefined}
              className={pill(activeLabel === "Home")}
            >
              Home
            </Link>
            {NAV.map((item) => {
              const active = activeLabel === item.label || openGroup === item.label;
              return item.columns ? (
                <button
                  key={item.label}
                  type="button"
                  aria-expanded={openGroup === item.label}
                  aria-controls="mega-menu"
                  onMouseEnter={() => setOpenGroup(item.label)}
                  onClick={() => setOpenGroup(openGroup === item.label ? null : item.label)}
                  className={`${pill(active)} flex items-center gap-1`}
                >
                  {item.label}
                  <ChevronDown
                    className={`size-3.5 transition-transform ${openGroup === item.label ? "rotate-180" : ""}`}
                    aria-hidden
                  />
                </button>
              ) : (
                <Link
                  key={item.label}
                  href={item.href}
                  onMouseEnter={() => setOpenGroup(null)}
                  aria-current={activeLabel === item.label ? "page" : undefined}
                  className={pill(activeLabel === item.label)}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>}

          <div className="flex shrink-0 items-center gap-2" onMouseEnter={() => setOpenGroup(null)}>
            <SiteSearch placeholder={mdh.search_placeholder} />
            <MdHeaderExtras />
            <ThemeToggle />
            <MdHeaderButtons buttons={mdh.buttons} fallback={<>
            <Link href="/contact" className="hidden whitespace-nowrap px-3 py-2 text-sm font-semibold text-ink-2 hover:text-ink 2xl:block">
              Contact Us
            </Link>
            <a
              href={SITE.app.login}
              className="hidden whitespace-nowrap rounded-full border border-line px-4 py-2 text-sm font-semibold text-ink transition hover:border-brand/50 xl:block"
            >
              Sign In
            </a>
            <a
              href={SITE.app.start}
              className="group hidden shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-brand py-1.5 pl-4 pr-1.5 text-sm font-semibold text-white shadow-[0_0_24px_var(--brand-glow)] transition hover:bg-brand-ink xl:flex"
            >
              Take Free Test
              <span className="flex size-7 items-center justify-center rounded-full bg-white/20 transition group-hover:translate-x-0.5">
                <ArrowRight className="size-4" aria-hidden />
              </span>
            </a>
            </>} />
            <button
              type="button"
              className="rounded-md p-2 xl:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-nav"
              onClick={() => setOpen(!open)}
            >
              {open ? <X className="size-6" /> : <Menu className="size-6" />}
            </button>
          </div>
        </div>

        {/* Desktop mega menu */}
        {openItem?.columns && (
          <div id="mega-menu" className="absolute inset-x-0 top-full hidden px-6 pt-2 xl:block">
            <div className="mx-auto max-w-6xl rounded-2xl border border-line bg-surface p-6 shadow-2xl">
              <div className="grid grid-cols-4 gap-6">
                {openItem.columns.map((col) => {
                  const Icon = ICONS[col.icon];
                  return (
                    <div key={col.title}>
                      <ColumnHeading
                        href={col.href}
                        className="flex items-center gap-3 border-b border-line pb-3 text-sm font-bold text-ink hover:text-brand-fg"
                      >
                        <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-brand/10 text-brand-fg ring-1 ring-inset ring-brand/20">
                          <Icon className="size-4" aria-hidden />
                        </span>
                        {col.title}
                      </ColumnHeading>
                      <ul className="mt-3 space-y-0.5">
                        {col.links.map((l) => (
                          <li key={l.href}>
                            <Link
                              href={l.href}
                              aria-current={pathname === l.href ? "page" : undefined}
                              className={`block rounded-md px-2 py-1.5 text-[13px] leading-snug transition-colors hover:bg-surface-2 hover:text-ink ${
                                pathname === l.href ? "bg-brand/10 text-brand-fg" : "text-ink-2"
                              }`}
                            >
                              {l.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  );
                })}
              </div>
              <div className="mt-5 flex items-center justify-between border-t border-line pt-4 text-sm">
                <span className="text-ink-2">Not sure where to start? Try 20 free questions first.</span>
                <Link href={openItem.href} className="font-semibold text-brand-fg hover:underline">
                  View all {openItem.label} →
                </Link>
              </div>
            </div>
          </div>
        )}

        {open && createPortal(
          <div className="fixed inset-0 z-50 xl:hidden">
            <button
              type="button"
              aria-label="Close menu"
              tabIndex={-1}
              onClick={() => setOpen(false)}
              className="mobile-nav-backdrop absolute inset-0 bg-black/55 backdrop-blur-[2px]"
            />
          <nav
            id="mobile-nav"
            aria-label="Mobile"
            role="dialog"
            aria-modal="true"
            className="mobile-nav-drawer absolute right-3 top-3 flex max-h-[calc(100dvh-1.5rem)] w-[72%] max-w-[300px] flex-col overflow-hidden rounded-2xl border border-line bg-bg shadow-2xl"
          >
            <div className="flex h-12 shrink-0 items-center justify-between border-b border-line px-4">
              <span className="text-sm font-semibold text-ink-2">Menu</span>
              <button type="button" autoFocus aria-label="Close menu" onClick={() => setOpen(false)} className="rounded-md p-2">
                <X className="size-6" />
              </button>
            </div>
            <div className="min-h-0 overflow-y-auto overscroll-contain px-4 pb-4">
            {mdh.nav ? <MdMobileNav items={mdh.nav} /> : <ul className="divide-y divide-line">
              <li className="py-3">
                <Link href="/" className="font-semibold">
                  Home
                </Link>
              </li>
              {NAV.map((item) =>
                item.columns ? (
                  <li key={item.label} className="py-1">
                    <details name="mobile-nav-group" className="group">
                      <summary
                        className={`flex cursor-pointer list-none items-center justify-between py-2 font-semibold ${
                          activeLabel === item.label ? "text-brand-fg" : ""
                        }`}
                      >
                        {item.label}
                        <ChevronDown className="size-4 transition-transform group-open:rotate-180" aria-hidden />
                      </summary>
                      <div className="grid gap-5 pb-3 pl-1 sm:grid-cols-2">
                        {item.columns.map((col) => {
                          const Icon = ICONS[col.icon];
                          return (
                            <div key={col.title}>
                              <ColumnHeading href={col.href} className="flex items-center gap-2 text-sm font-semibold text-ink">
                                <Icon className="size-4 text-brand-fg" aria-hidden />
                                {col.title}
                              </ColumnHeading>
                              <ul className="mt-1.5 grid gap-0.5 pl-6">
                                {col.links.map((l) => (
                                  <li key={l.href}>
                                    <Link href={l.href} className="block py-1 text-sm text-ink-2">
                                      {l.label}
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          );
                        })}
                      </div>
                    </details>
                  </li>
                ) : (
                  <li key={item.label} className="py-3">
                    <Link href={item.href} className={`font-semibold ${activeLabel === item.label ? "text-brand-fg" : ""}`}>
                      {item.label}
                    </Link>
                  </li>
                ),
              )}
              <li className="py-3">
                <Link href="/contact" className="font-semibold">
                  Contact Us
                </Link>
              </li>
            </ul>}
            <div className="mt-4 flex gap-3">
              <a href={SITE.app.login} className="flex-1 rounded-full border border-line py-2.5 text-center text-sm font-semibold">
                Sign In
              </a>
              <a href={SITE.app.start} className="flex-1 rounded-full bg-brand py-2.5 text-center text-sm font-semibold text-white">
                Take Free Test
              </a>
            </div>
            </div>
          </nav>
          </div>,
          document.body,
        )}
      </div>
    </header>
  );
}
