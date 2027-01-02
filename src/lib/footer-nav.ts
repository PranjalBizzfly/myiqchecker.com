import { DEALS_PATH, NAV, type NavColumn, type NavItem } from "./nav";

/**
 * The footers' sections, read from the header menu (NAV): menu > group > pages. A page can therefore never sit
 * in one section of the header and another of the footer. To move, add or remove a page, change NAV only.
 */
export type FooterGroup = {
  column: NavColumn;
  /** Address of the "All …" button; none when the heading has no page or that page is already in the list. */
  all?: string;
};
export type FooterMenu = { item: NavItem; groups: FooterGroup[] };

export const FOOTER_MENUS: FooterMenu[] = NAV.filter((item) => item.columns).map((item) => ({
  item,
  groups: (item.columns ?? []).map((column) => ({
    column,
    all: column.href && !column.links.some((l) => l.href === column.href) ? column.href : undefined,
  })),
}));

/** Every page of the header menu: the footer's extra groups leave these out. */
export const HEADER_PAGES = new Set(NAV.flatMap((i) => i.columns ?? []).flatMap((c) => [...(c.href ? [c.href] : []), ...c.links.map((l) => l.href)]));

/** About and Contact Us stand beside the menus in the header; the short footer lists them under Resources. */
const ABOUT: { label: string; href: string }[] = [
  { label: "About", href: "/about" },
  { label: "Contact Us", href: "/contact" },
  { label: "Awards & Recognition", href: "/recognition" },
];

/** Short footer (deal pages): a few pages of each menu. The names come from NAV. */
const SHORT: [menu: string, pages: string[]][] = [
  ["Individuals", ["/how-it-works", "/free-sample-test", "/sample-report"]],
  ["Organizations", ["/for-organizations", "/api-integrations"]],
  ["Learn", ["/learn/what-is-iq", "/science"]],
  ["Resources", ["/help", "/faq", "/refund-policy", "/about", "/contact", "/recognition"]],
  ["Pricing", ["/pricing", DEALS_PATH, "/pricing/fair-price-guarantee"]],
];

/** `column` is set when the link is a column's own heading page. */
export type ShortLink = { href: string; label: string; column?: NavColumn };

export const SHORT_GROUPS: { item: NavItem; links: ShortLink[] }[] = SHORT.map(([menu, pages]) => {
  const item = NAV.find((i) => i.label === menu);
  if (!item) throw new Error(`footer-nav: no "${menu}" menu in the header`);
  const columns = item.columns ?? [];
  const links = pages.map((href): ShortLink => {
    const link = [...columns.flatMap((c) => c.links), ...(menu === "Resources" ? ABOUT : [])].find((l) => l.href === href);
    if (link) return link;
    const column = columns.find((c) => c.href === href);
    if (!column) throw new Error(`footer-nav: ${href} is not in the header's "${menu}" menu`);
    return { href, label: column.title, column };
  });
  return { item, links };
});
