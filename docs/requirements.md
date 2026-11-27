# Requirements

Source: the master development prompt supplied by the owner on 2026-11-26.

| # | Requirement | Status |
|---|---|---|
| 1 | Audit the reference website | Done. See reference-website-audit.md |
| 2 | Use only verified business facts | Done. Rules in source-content-inventory.md; validator flags risky wording |
| 3 | Next.js + TypeScript + React + Tailwind | Done (Next 16.4, React 19.3, Tailwind 4.3) |
| 4 | Exactly 300 routes, unique content on each | Done. Validator enforces count, unique titles and descriptions, minimum length |
| 5 | Separate individual and organizational journeys | Done |
| 6 | Interactive assessment experience without fake scoring | Done: a demo of the question format; the real test is linked |
| 7 | SEO: metadata, canonical URLs, OG tags, sitemap, robots, JSON-LD, breadcrumbs | Done |
| 8 | Responsive design from 320 to 1920 px | Built mobile-first. See testing-report.md for what was verified |
| 9 | Working forms | Contact form validates input, then opens the visitor's email app (no backend exists) |
| 10 | No simulated payments, API calls or test completion | Done |

## Requirements from the brief that are out of scope or unsupported
- Youth IQ challenges, education products, family plans, certificates, API endpoint documentation: not offered on the live site, so not built (see feature-inventory.md).
- Real form submission: needs a backend or email service chosen by the owner.
