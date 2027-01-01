"use client";

import { toPath } from "@/lib/urls";
import Link from "@/components/link";
import { DEALS_PATH } from "@/lib/nav";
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
import { usePlan, useRememberedCode } from "@/lib/applied-offer";
import { isPlan, startHref } from "@/lib/offer-code";
import { Logo } from "./logo";
import { PanelHead, SingleGroupPanel, triggerAria, useDropdown } from "./nav-dropdown";
import { ThemeToggle } from "./theme-toggle";
import { SiteSearch } from "./site-search";
import { AnimatedButtonText } from "./type/split-text";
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
  return `tm-nav whitespace-nowrap rounded-xl px-3 py-2.5 text-[15px] font-medium transition-colors ${
    active ? "tm-nav-active bg-brand/12 text-brand-fg" : "text-ink hover:bg-surface-2 hover:text-brand-fg"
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

const linkCount = (item: NavItem) => (item.columns ?? []).reduce((n, c) => n + c.links.length, 0);

export function Header() {
  const [open, setOpen] = useState(false);
  const { open: openGroup, setRoot, close, closeSoon, keep, trig, panelProps } = useDropdown("mega-menu");
  // Close menus whenever the route changes (state adjusted during render, per React guidance)
  const pathname = toPath(usePathname());
  // A claimed offer stays with the visitor on every page
  const offerCode = useRememberedCode();
  const offerPlan = usePlan();
  const signup = offerCode ? startHref(offerCode, isPlan(offerPlan) ? offerPlan : undefined) : SITE.app.signup;
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
    close();
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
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
  const plainLabel = ({ "/": "Home", "/about": "About", "/pricing": "Pricing", "/contact": "Contact Us" } as Record<string, string>)[pathname];
  const activeLabel =
    plainLabel
      ? plainLabel
      : pathname === DEALS_PATH || pathname.startsWith(DEALS_PATH + "/")
      ? "Pricing"
      : (NAV.find((item) => !item.columns && base(item.href) === pathname) ?? NAV.find((item) => isActive(item, pathname)))?.label;
  const openItem = NAV.find((i) => i.label === openGroup && i.columns);
  const mdh = useMdHeader();

  return (
    <header className="sticky top-0 z-40">
      <MdTopbar />
      <div ref={setRoot} className="relative border-b border-line bg-bg/90 backdrop-blur-xl backdrop-saturate-150" onMouseEnter={keep} onMouseLeave={closeSoon}>
        <div className="mx-auto flex h-[4.5rem] max-w-[107rem] items-center justify-between gap-6 px-4 max-[429px]:gap-2 max-[389px]:px-3 min-[1400px]:px-5">
          <Link href="/" aria-label="MyIQChecker home" className="shrink-0">
            <Logo />
          </Link>

          {mdh.nav ? <MdNav items={mdh.nav} pathname={pathname} /> : <nav aria-label="Main" className="mr-6 hidden flex-1 items-center justify-end gap-4 min-[1400px]:flex">
            <Link
              href="/"
              onMouseEnter={closeSoon}
              aria-current={activeLabel === "Home" ? "page" : undefined}
              className={pill(activeLabel === "Home")}
            >
              Home
            </Link>
            <Link
              href="/about"
              onMouseEnter={closeSoon}
              aria-current={activeLabel === "About" ? "page" : undefined}
              className={pill(activeLabel === "About")}
            >
              About
            </Link>
            {NAV.map((item) => {
              const active = activeLabel === item.label || openGroup === item.label;
              return item.columns ? (
                <button
                  key={item.label}
                  {...triggerAria(item.label, openGroup, "mega-menu")} {...trig}
                  className={`${pill(active)} flex items-center gap-0.5`}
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
                  onMouseEnter={closeSoon}
                  aria-current={activeLabel === item.label ? "page" : undefined}
                  className={pill(activeLabel === item.label)}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>}

          <div className="flex shrink-0 items-center gap-3 max-[429px]:gap-1 min-[1400px]:gap-6" onMouseEnter={closeSoon}>
            <Link
              href="/contact"
              aria-current={activeLabel === "Contact Us" ? "page" : undefined}
              className={`${pill(activeLabel === "Contact Us")} hidden min-[1400px]:-mr-3 min-[1400px]:block`}
            >
              Contact Us
            </Link>
            <Link
              href="/book-demo"
              className="tm-btn-host hidden h-9 items-center whitespace-nowrap rounded-full border border-brand/60 px-3.5 text-[13px] font-semibold text-brand-fg hover:border-brand hover:bg-brand/10 min-[1400px]:flex"
            >
              <AnimatedButtonText>Book A Demo</AnimatedButtonText>
            </Link>
            <SiteSearch placeholder={mdh.search_placeholder} />
            <MdHeaderExtras />
            <ThemeToggle />
            <MdHeaderButtons buttons={mdh.buttons} fallback={<>
            <a
              href={SITE.app.login}
              className="hidden whitespace-nowrap py-2 text-[15px] font-medium text-ink transition-colors hover:text-brand-fg min-[1400px]:block"
            >
              Sign In
            </a>
            <a
              href={signup}
              className="group hidden shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-linear-to-r from-brand to-[#7a5ae0] h-9 pl-3.5 pr-1 text-[13px] font-semibold text-white shadow-[0_8px_28px_-6px_rgba(122,90,224,0.75)] transition hover:brightness-110 min-[1400px]:flex"
            >
              Get Started
              <span className="flex size-7 items-center justify-center rounded-full bg-white/20 transition group-hover:translate-x-0.5">
                <ArrowRight className="size-4" aria-hidden />
              </span>
            </a>
            </>} />
            <button
              type="button"
              className="rounded-md p-2 min-[1400px]:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-nav"
              onClick={() => setOpen(!open)}
            >
              {open ? <X className="size-6" /> : <Menu className="size-6" />}
            </button>
          </div>
        </div>

        {/* Desktop mega menu: centred under the bar, never over the logo or header buttons */}
        {openItem?.columns && (
          <div {...panelProps} className="absolute inset-x-0 top-full hidden px-6 pt-2 min-[1400px]:block">
            {openItem.columns.length === 1 ? (
              <SingleGroupPanel title={openItem.label} href={openItem.href} links={openItem.columns[0].links} />
            ) : (
              <div className="mx-auto max-h-[calc(100dvh-6rem)] max-w-6xl overflow-y-auto rounded-2xl border border-line bg-surface p-6 shadow-2xl">
                <PanelHead title={openItem.label} count={linkCount(openItem)} href={openItem.href} />
                <div className="grid grid-cols-4 items-start gap-x-8 gap-y-6">
                  {openItem.columns.map((col) => {
                    const Icon = ICONS[col.icon];
                    return (
                      <div key={col.title}>
                        <div className="flex min-h-[3.25rem] items-center gap-3 border-b border-line pb-3">
                          <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-brand/10 text-brand-fg ring-1 ring-inset ring-brand/20">
                            <Icon className="size-4" aria-hidden />
                          </span>
                          <div className="min-w-0 flex-1">
                            <ColumnHeading href={col.href} className="block text-[15px] font-bold leading-tight tracking-tight text-ink hover:text-brand-fg">{col.title}</ColumnHeading>
                            <span className="mt-0.5 block text-[11px] font-medium text-muted">{col.links.length} {col.links.length === 1 ? "item" : "items"}</span>
                          </div>
                          {col.href && (
                            <Link href={col.href} aria-label={`View all ${col.title}`} className="inline-flex shrink-0 items-center gap-1 rounded-full border border-brand/40 px-2.5 py-1 text-[11px] font-semibold text-brand-fg transition hover:bg-brand hover:text-white">
                              View All <ArrowRight className="size-3" aria-hidden />
                            </Link>
                          )}
                        </div>
                        <ul className="mt-3 space-y-1">
                          {col.links.map((l) => (
                            <li key={l.href}>
                              <Link
                                href={l.href}
                                aria-current={pathname === l.href ? "page" : undefined}
                                className={`block rounded-lg px-2.5 py-2 text-[13.5px] leading-snug transition-colors hover:bg-surface-2 hover:text-ink ${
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
                <p className="mt-5 border-t border-line pt-4 text-sm text-ink-2">Not sure where to start? Try 20 free questions first.</p>
              </div>
            )}
          </div>
        )}

        {open && createPortal(
          <div className="fixed inset-0 z-50 min-[1400px]:hidden">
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
              <li className="py-3">
                <Link href="/about" className="font-semibold">
                  About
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
                        <span className="flex items-center gap-2">
                          {item.label}
                          <span className="rounded-full bg-brand/10 px-2 py-0.5 text-[11px] text-brand-fg">{linkCount(item)}</span>
                        </span>
                        <ChevronDown className="size-4 transition-transform group-open:rotate-180" aria-hidden />
                      </summary>
                      <Link href={item.href} className="mb-3 inline-flex rounded-full border border-brand/40 px-3 py-1 text-xs font-semibold text-brand-fg">
                        View All {item.label}
                      </Link>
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
                <Link href="/book-demo" className="font-semibold">
                  Book A Demo
                </Link>
              </li>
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
              <a href={signup} className="flex-1 rounded-full bg-brand py-2.5 text-center text-sm font-semibold text-white">
                Get Started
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
