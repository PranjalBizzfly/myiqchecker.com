// Public addresses follow the header menu: /menu/group/page, e.g. /individuals/for-individuals/free-sample-test.
// Route files keep their own paths; next.config.ts rewrites the public address to them.
// Imported by next.config.ts, so only relative imports here.
import { DEALS_PATH, NAV } from "./nav";

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const build = () => {
  const map = new Map<string, string>();
  const add = (path: string, parts: string[]) => {
    // Pricing (with its Deals & Offers page) keeps its own address; a repeated name is written once
    if (map.has(path) || path === "/pricing" || path === DEALS_PATH || path === "/contact") return;
    map.set(path, "/" + parts.filter((p, i) => p !== parts[i - 1]).join("/"));
  };
  for (const item of NAV) {
    for (const column of item.columns ?? []) {
      const base = [slug(item.label), slug(column.title)];
      if (column.href) add(column.href, base);
      for (const link of column.links) add(link.href, [...base, link.href.split("/").pop()!]);
    }
  }
  return map;
};

const MENU = build();

/** Route path -> public address, for every page the menu lists. The last lines make the address match the page's name. */
export const URL_MAP = new Map([
  ...MENU,
  ["/contact", "/contact-us"],
  ["/about", "/resources/about-us"],
  ["/myiqchecker", "/resources/about/myiqchecker-overview"],
]);

/** Earlier public addresses of renamed pages: they redirect (next.config.ts), and toPath still knows them. */
export const OLD_URLS: [string, string][] = [
  ["/resources/about", "/resources/about-us"],
  ["/resources/about/myiqchecker", "/resources/about/myiqchecker-overview"],
  ["/resources/ama", "/resources/ask-me-anything"],
  ["/organizations/book-demo", "/organizations/book-a-demo"],
];

/** Section pages such as /results: their other child pages move under the same prefix. */
export const URL_SECTIONS = [...MENU].filter(([path, url]) => path.split("/").length === 2 && path !== url);

// Pages the header menu does not list (the footer groups and a few others) sit under the closest menu
const RESOURCES = "affiliates blog careers case-studies csr customers ecosystem esg events feedback governance industries insights investors media news partners products reports services solutions speak-up success-stories support sustainability testimonials trust vendors webinars whitepapers".split(" ");
const OTHERS: [string, string][] = [
  ...RESOURCES.map((s): [string, string] => [`/${s}`, `/resources/${s}`]),
  ["/integrations", "/organizations/integrations"],
  ["/ama", "/resources/ask-me-anything"],
  ["/book-demo", "/organizations/book-a-demo"],
];

/** [route prefix, public prefix, whether the prefix page itself moves] */
export const URL_PREFIXES: [string, string, boolean][] = [
  ...OTHERS.map(([from, to]): [string, string, boolean] => [from, to, true]),
  ["/contact", "/resources/contact", false], // /contact itself is /contact-us (above); its child pages move here
];

const moved = (value: string, from: 0 | 1) => URL_PREFIXES.find((p) => value.startsWith(p[from] + "/") || (p[2] && value === p[from]));

const PATHS = new Map([...URL_MAP].map(([path, url]) => [url, path]));
const OLD = new Map(OLD_URLS);
// Longest address first: /learn/platform/compare before /learn/platform
const BY_ADDRESS = [...URL_SECTIONS].sort((a, b) => b[1].length - a[1].length);

const split = (href: string) => {
  const i = href.search(/[?#]/);
  return i < 0 ? [href, ""] : [href.slice(0, i), href.slice(i)];
};

/** The address to show for a route path (query and hash are kept). */
export function toUrl(href: string): string {
  const [path, tail] = split(href);
  const hit = URL_MAP.get(path);
  if (hit) return hit + tail;
  const section = URL_SECTIONS.find(([from]) => path.startsWith(from + "/"));
  if (section) return section[1] + path.slice(section[0].length) + tail;
  const other = moved(path, 0);
  return other ? other[1] + path.slice(other[0].length) + tail : href;
}

/** The reverse of toUrl, for comparing the current address with route paths. */
export function toPath(address: string): string {
  const url = OLD.get(address) ?? address;
  const hit = PATHS.get(url);
  if (hit) return hit;
  const section = BY_ADDRESS.find(([, to]) => url.startsWith(to + "/"));
  if (section) return section[0] + url.slice(section[1].length);
  const other = moved(url, 1);
  return other ? other[0] + url.slice(other[1].length) : url;
}
