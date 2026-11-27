# Deployment Guide

## Requirements
Node.js 20.9 or later (built and tested on Node 24.20, npm 11.19).

## Commands
```bash
npm ci
npm run validate     # content QA (must pass)
npm run typecheck
npm run lint
npm run build        # prerenders all 300 routes
npm start            # serves on :3000
```

## Environment
| Variable | Default | Purpose |
|---|---|---|
| NEXT_PUBLIC_SITE_URL | https://myiqchecker.com | Canonical, sitemap and JSON-LD base URL. Set it to the staging URL on staging. |

## Hosting notes
- Any Next.js host works (Vercel, Node server, container). No database or secrets are needed.
- **Routing with the product app:** this site links to `/start`, `/signup` and `/login` on myiqchecker.com, and to `/forgot-password` through the app. If this site takes over the apex domain, those paths (plus `/dashboard`, `/api` and the other app routes) must still be routed to the product app, for example with a reverse proxy or Next.js `rewrites` to the app's origin. Otherwise the buttons will 404. Agree on this with the product team before cutover.
- After launch, submit `https://myiqchecker.com/sitemap.xml` in Search Console.

## Before go-live
- Replace the placeholder logo with official brand assets.
- Confirm prices ($3.99 / $9.99), refund terms and the score range with the owner (conflicts are listed in reference-website-audit.md).
- Choose a backend for the contact form if the email-app approach isn't acceptable.
- Have legal review the policy pages. They reproduce the key provisions found in the audit, not the full legal text.
