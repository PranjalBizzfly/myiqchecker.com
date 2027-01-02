// Public addresses follow the header menu: /menu/group/page, e.g. /individuals/for-individuals/free-sample-test.
// Route files keep their own paths; next.config.ts rewrites the public address to them.
// Imported by next.config.ts, so only relative imports here.
import { CORP_SECTIONS } from "./corp-urls";
import { DEALS_PATH, NAV } from "./nav";

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const build = () => {
  const map = new Map<string, string>();
  const add = (path: string, parts: string[]) => {
    // Pricing (with its Deals & Offers page) keeps its own address; a repeated name is written once
    if (map.has(path) || path === "/pricing" || path === DEALS_PATH || path === "/contact") return;
    map.set(path, "/" + parts.filter((p, i) => p !== parts[i - 1]).join("/"));
  };
  // These pages keep the addresses of their former menu group
  const ORG = "/organizations/for-organizations";
  map.set("/for-organizations", ORG);
  for (const page of ["team-assessment-overview", "candidate-assessment", "employee-development", "recruitment-workflow", "hr-teams", "recruiters-and-agencies", "educators"]) map.set("/organizations/" + page, `${ORG}/${page}`);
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

/** Pages the header menu does not list: /resources/<footer section>/<page>. */
const SECTIONED = CORP_SECTIONS.flatMap(([, section, pages]) =>
  pages.map((path): [string, string] => {
    const page = path.split("/").pop()!;
    return [path, page === section ? `/resources/${section}` : `/resources/${section}/${page}`];
  }),
);

/** Route path -> public address, for every page above. The last lines make the address match the page's name. */
export const URL_MAP = new Map([
  ...MENU,
  ...SECTIONED,
  ...["site-map", "our-other-products", "recognition"].map((page): [string, string] => ["/" + page, "/resources/about-us/" + page]),
  ["/contact", "/contact-us"],
  ["/about", "/about"],
  ["/myiqchecker", "/resources/about-us/myiqchecker-overview"],
]);

/** Earlier public addresses of renamed pages: they redirect (next.config.ts), and toPath still knows them. */
export const OLD_URLS: [string, string][] = [
  ["/resources/about", "/about"],
  ["/resources/about-us", "/about"],
  // Before the section was part of the address
  ...SECTIONED.filter(([path, url]) => "/resources" + path !== url).map(([path, url]): [string, string] => ["/resources" + path, url]),
  ...["site-map", "our-other-products", "recognition", "myiqchecker-overview"].map((page): [string, string] => ["/resources/about/" + page, "/resources/about-us/" + page]),
  ["/resources/about/myiqchecker", "/resources/about-us/myiqchecker-overview"],
  ["/resources/about/fair-price-guarantee", "/pricing/fair-price-guarantee"],
  ["/resources/ama", "/resources/ask-me-anything"],
  ["/organizations/book-demo", "/organizations/book-a-demo"],
];

/** Section pages such as /results: their other child pages move under the same prefix. */
export const URL_SECTIONS = [...MENU].filter(([path, url]) => path.split("/").length === 2 && path !== url);

// The few pages in neither the menus nor the footer sections sit under the closest menu
const OTHERS: [string, string][] = [
  ["/ecosystem", "/resources/ecosystem"],
  ["/integrations", "/organizations/integrations"],
  ["/ama", "/resources/ask-me-anything"],
  ["/book-demo", "/organizations/book-a-demo"],
];

/** [route prefix, public prefix, whether the prefix page itself moves] */
export const URL_PREFIXES: [string, string, boolean][] = OTHERS.map(([from, to]) => [from, to, true]);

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
