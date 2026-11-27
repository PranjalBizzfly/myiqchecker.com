# Reference Website Audit — myiqchecker.com

Audited 2026-11-26 using page fetches (text extraction). Every page listed returned HTTP 200.

## Public pages found
/, /for-individuals, /for-organizations, /pricing, /sample-report, /science, /how-it-works, /faq, /about, /contact, /privacy, /terms, /refund, /signup, /login, /start
Not fetched: /forgot-password, /contact?topic=org. No signed-in pages (dashboard, reports, checkout) were accessed.

## Shared header and footer
- Banner: "Free 20-question trial. No card needed. Take it now →" links to /signup
- Header: For individuals, For organizations, Pricing, Sample report, Science | Sign in (/login), Take free test (/start)
- Footer: Product (How it works, Sample report, Pricing, FAQ); Company (About, Contact); Legal (Privacy, Terms, Refund policy); Social (twitter.com/myiqchecker, linkedin.com/company/myiqchecker); newsletter box ("Product updates only"); "Reports available in English. More languages coming."

## robots.txt and sitemap.xml
- robots.txt allows /. It disallows /admin, /super, /superadmin, /api, /test and /post-login. **The Host and Sitemap lines point to http://localhost:3100, which is a misconfiguration.**
- sitemap.xml lists 15 URLs, all on localhost:3100. /start is missing.

## Conflicts on the live site (the owner needs to decide)
1. Individual refunds: the /pricing FAQ says within 24 h if no test was started. /refund says unused credits within 30 days, minus a ~3% fee.
2. Organization refunds: credit transfers are "refundable for 7 days". /refund says pro-rata within 90 days.
3. Score scale: /start says 55–145. /science, /about and /for-individuals say 40–200 (mean 100, SD 15).
4. Number of sub-skills: four in the features list and sample report. Five in the homepage mock (Abstract, Pattern, Deductive, Numerical, Flexibility).
5. Pricing: /for-individuals shows $3.99 single and $9.99 3-pack. /pricing shows "No packs available right now."
6. Homepage counters show "0+".
7. /start says "No signup", but step 01 of /how-it-works is signing up.
8. "Trusted by hiring teams at" Lumen, Northwind, Vertex and others: these are plain text names. Nothing confirms they are real clients.

## Not readable through text fetch
Meta descriptions, OG tags, logo and image URLs, CSS colours and fonts, 11 of the 12 FAQ answers, and the tick marks in the pricing table.
