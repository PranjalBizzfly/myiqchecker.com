# SEO Strategy

## Technical
- A unique `<title>` (template "%s | MyIQChecker") and meta description on every route, enforced by `npm run validate` for content pages.
- Every route has a canonical URL (`alternates.canonical`), Open Graph and Twitter card defaults, and `metadataBase` from `NEXT_PUBLIC_SITE_URL`.
- `/sitemap.xml` lists all 300 URLs on the real domain. `/robots.txt` keeps the live site's disallow list and points at the correct sitemap. This fixes the live site's `localhost:3100` misconfiguration.
- JSON-LD: Organization (home), BreadcrumbList (every inner page), FAQPage (pages with FAQs), HowTo (/how-it-works), Article or WebPage (content pages).
- One H1 per page, with H2/H3 below it. Semantic landmarks (header, nav, main, footer, aside, article). No noindex anywhere.
- A custom 404 page. Unknown dynamic slugs 404 rather than rendering empty pages.

## Topic clusters (hub → spokes)
| Cluster | Hub | Spokes |
|---|---|---|
| Online IQ test / individual assessment | /for-individuals, /individuals | individuals, guides (test takers), help |
| Free IQ sample test | /free-sample-test | individuals/free-trial-walkthrough, cognitive-skills item pages |
| IQ scores and reports | /sample-report, /results | results, learn (statistics) |
| Organizational IQ testing | /for-organizations, /organizations | organizations, guides (HR/educators) |
| Bulk assessment credits | /credits | credits, pricing |
| Test invitations and API | /api-integrations | API pages, organizations invite pages |
| IQ education | /learn, /cognitive-skills | 60 learn + 30 skills pages |

Every content page links to 2–4 related pages, its hub (breadcrumb), and a call to action for its section.

## Redirects
Every live URL (/, /for-individuals, /for-organizations, /pricing, /sample-report, /science, /how-it-works, /faq, /about, /contact, /privacy, /terms, /refund) keeps the same path, so no redirects are needed. /signup, /login and /start belong to the product app and must stay served by it (see deployment-guide.md).
