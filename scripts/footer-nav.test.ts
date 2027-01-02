/** Header, footer, addresses and breadcrumbs must agree: npm run test:footer-nav */
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createJiti } from "jiti";
import { join } from "node:path";

const root = process.cwd();
const jiti = createJiti(import.meta.url, { alias: { "@": join(root, "src") }, jsx: true } as never);
const load = <T>(file: string) => jiti.import(join(root, file)) as Promise<T>;

async function main() {
  const { NAV, DEALS_PATH } = await load<typeof import("../src/lib/nav")>("src/lib/nav.ts");
  const { FOOTER_MENUS, HEADER_PAGES, SHORT_GROUPS } = await load<typeof import("../src/lib/footer-nav")>("src/lib/footer-nav.ts");
  const { KNOWN_PATHS, pageName } = await load<typeof import("../src/content")>("src/content/index.ts");
  const { CORP_GROUPS } = await load<typeof import("../src/content/corp")>("src/content/corp/index.ts");
  const { CORP_SECTIONS } = await load<typeof import("../src/lib/corp-urls")>("src/lib/corp-urls.ts");
  const { slugify } = await load<typeof import("../src/lib/page-name")>("src/lib/page-name.ts");
  const { toPath, toUrl } = await load<typeof import("../src/lib/urls")>("src/lib/urls.ts");
  const { menuOf, parentsOf } = await load<typeof import("../src/lib/trail")>("src/lib/trail.ts");

  const menus = NAV.filter((i) => i.columns);
  const tree = (title: string, links: { label: string; href: string }[]) => [title, links.map((l) => [l.label, l.href])];
  assert.deepEqual(
    FOOTER_MENUS.map((m) => [m.item.label, m.item.href, m.groups.map((g) => tree(g.column.title, g.column.links))]),
    menus.map((i) => [i.label, i.href, (i.columns ?? []).map((c) => tree(c.title, c.links))]),
    "footer sections equal the header menu",
  );

  // Every menu name opens the page with that name and address
  for (const i of menus) assert.ok(KNOWN_PATHS.has(i.href) && pageName(i.href) === i.label && toUrl(i.href) === "/" + i.label.toLowerCase(), `${i.label} opens its own page`);
  for (const path of HEADER_PAGES) assert.ok(KNOWN_PATHS.has(path), `${path} is a page`);
  for (const i of menus) for (const c of i.columns ?? []) for (const l of c.links) assert.equal(l.label, pageName(l.href), `${l.href} has its page's name`);

  // One address per page, below the menu that lists it; the breadcrumb starts with that menu
  const top = new Set(["/", "/about", "/contact", ...menus.map((i) => i.href)]);
  const seen = new Set<string>();
  for (const path of KNOWN_PATHS) {
    const url = toUrl(path);
    assert.ok(!seen.has(url), `${url} belongs to one page`);
    seen.add(url);
    assert.equal(toPath(url), path, `${url} opens ${path}`);
    if (top.has(path)) continue;
    const listed = menus.filter((i) => (i.columns ?? []).some((c) => c.href === path || c.links.some((l) => l.href === path)));
    const menu = menuOf(path);
    assert.ok(menu && (!listed.length || listed.includes(menu)), `${path} is addressed below its menu`);
    const parents = parentsOf(path);
    assert.equal(parents[0]?.item, menu, `the breadcrumb of ${path} starts with its menu`);
    for (const p of parents) assert.ok(!p.href || (KNOWN_PATHS.has(p.href) && p.href !== path), `${path}: ${p.label} is another page`);
  }

  // The footer's extra groups: deals below Pricing, all others below Resources
  for (const g of CORP_GROUPS)
    for (const p of g.pages) if (!HEADER_PAGES.has(p.path)) assert.equal(menuOf(p.path)?.label, p.path.startsWith(DEALS_PATH) ? "Pricing" : "Resources", p.path);

  // Their addresses carry the footer section: /resources/<section>/<page>
  assert.deepEqual(
    CORP_SECTIONS,
    CORP_GROUPS.filter((g) => g.key !== "deals").map((g) => [g.key, slugify(g.label), g.pages.map((p) => p.path).filter((p) => !HEADER_PAGES.has(p) && p !== "/resources")]),
    "corp-urls.ts lists every section and page",
  );
  for (const [, section, pages] of CORP_SECTIONS) for (const p of pages) assert.ok((toUrl(p) + "/").startsWith(`/resources/${section}/`), `${p} carries its section`);

  for (const { item, links } of SHORT_GROUPS) {
    const menu = new Set((item.columns ?? []).flatMap((c) => [c.href, ...c.links.map((l) => l.href)]));
    for (const l of links) {
      assert.ok(menu.has(l.href) || l.href === "/about" || l.href === "/contact" || menuOf(l.href) === item, `${l.href} belongs to ${item.label}`);
      assert.equal(l.label, l.column ? l.column.title : pageName(l.href), `${l.href} has its page's name`);
    }
  }
  assert.deepEqual(SHORT_GROUPS.map((g) => g.item.label), menus.map((i) => i.label), "short footer has every menu, in order");

  const source = readFileSync(join(root, "src/components/footer.tsx"), "utf8");
  assert.ok(source.includes("FOOTER_MENUS.map") && source.includes("SHORT_GROUPS.map"), "both footers are built from the header menu");
  console.log(`footer-nav: ${menus.length} menus, ${HEADER_PAGES.size} header pages, ${seen.size} addresses, all agree`);
}
main().catch((e) => {
  console.error(e);
  process.exit(1);
});
