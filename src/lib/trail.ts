import { KNOWN_PATHS, pageName } from "@/content";
import { CORP_GROUPS } from "@/content/corp";
import { CORP_SECTIONS } from "./corp-urls";
import { NAV, type NavColumn, type NavItem } from "./nav";
import { toPath, toUrl } from "./urls";

/** One step above a page: a header menu (`item`), a group of that menu (`column`), a footer section (`group`: its key) or another page. */
export type Parent = { label: string; href?: string; item?: NavItem; column?: NavColumn; group?: string };

/** The header menu a page belongs to: the first part of its public address. Home, Contact Us and the like have none. */
export const menuOf = (path: string) => NAV.find((i) => i.columns && toUrl(i.href) === "/" + toUrl(path).split("/")[1]);

/** The pages above `path`, read from its public address, so breadcrumb, address and menus always agree. */
export function parentsOf(path: string): Parent[] {
  const parts = toUrl(path).split("/").filter(Boolean);
  const item = menuOf(path);
  return parts.slice(0, -1).flatMap((part, i): Parent[] => {
    if (i === 0 && item) return [{ label: item.label, href: item.href, item }];
    const address = "/" + parts.slice(0, i + 1).join("/");
    const href = toPath(address);
    const column = item?.columns?.find((c) => c.href === href);
    if (column) return [{ label: column.title, href, column }];
    if (KNOWN_PATHS.has(href)) return [{ label: pageName(href) ?? href, href }];
    // A group without a page of its own, such as Theories Of Intelligence
    const group = item?.columns?.find((c) => !c.href && c.title.toLowerCase().replace(/[^a-z0-9]+/g, "-") === part);
    if (group) return [{ label: group.title, column: group }];
    const key = CORP_SECTIONS.find(([, section]) => address === "/resources/" + section)?.[0];
    const corp = CORP_GROUPS.find((g) => g.key === key);
    // The ecosystem sections share an overview page
    return corp ? [{ label: corp.label, group: corp.key, href: corp.href === "/ecosystem" ? corp.href : undefined }] : [];
  });
}
