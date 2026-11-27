# Technical Architecture

- **Framework:** Next.js 16.4 App Router, React 19.3, TypeScript 5, Tailwind CSS 4.3, lucide-react. No other runtime dependencies.
- **Rendering:** every route is statically generated at build time. Dynamic segments use `generateStaticParams` with `dynamicParams = false`, so unknown slugs return 404.
- **Content:** `src/content/pages/*.ts` export typed `ContentPage[]` (schema in `src/content/types.ts`). `src/content/index.ts` combines them into `ENTRIES`, adds `section` and `path`, and provides `getEntry`, `sectionEntries`, `relatedFor` (which drops unknown links and fills in siblings) and `KNOWN_PATHS`.
- **Routes:**
  - `src/app/page.tsx` and 14 hand-built folders (`/for-individuals` … `/site-map`)
  - `src/app/[section]/page.tsx`: 12 hubs
  - `src/app/[section]/[slug]/page.tsx`: 273 content pages
  - `src/app/sitemap.ts`, `src/app/robots.ts`, `src/app/not-found.tsx`
- **Config:** `NEXT_PUBLIC_SITE_URL` (default https://myiqchecker.com) sets the canonical, sitemap and JSON-LD URLs. Product app URLs and emails are in `src/lib/site.ts`.
- **QA:** `npm run validate` (scripts/validate-content.mts, run with Node's native TypeScript stripping) checks the 300-route count, duplicate paths, titles and meta, page length, broken related links and risky wording.
- **Security:** there is no backend, no secrets and no user data on this site. JSON-LD output escapes `<`. External links use `rel="noopener noreferrer"`.
