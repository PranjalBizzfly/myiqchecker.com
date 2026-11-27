# Source Content Inventory and Content Rules

Read this together with `docs/feature-inventory.md` and `docs/reference-website-audit.md`. These three files are the **only** source of product facts.

## Decisions already made by the owner
- **Hitting 300 pages:** about 70 product pages built from verified facts, plus educational guides. Educational pages explain concepts. They never make product claims beyond the feature inventory.
- **When the live site contradicts itself, the dedicated page wins:** scoring comes from /science (mean 100, SD 15, range 40–200, bounded time bonus 0.7–1.3). Refunds come from /refund (individuals: unused credits within 30 days, minus a non-recoverable processor fee of about 3%, consumed credits not refundable; organizations: unused pool credits pro-rata within 90 days, reserved-but-untaken credits return after 8 days; a failed test or platform issue restores the credit automatically).
- **Sub-skills:** use the four on /science and /for-individuals: pattern recognition, abstract reasoning, symmetry, visual sequencing, each banded 0–4.
- **Social proof:** published testimonials only (Priya R., Head of Talent, mid-size SaaS; Aarav S., graduate student, Bangalore; and others). Never use the "Lumen, Northwind…" client names. Never invent quotes.
- **Prices:** $3.99 for a single test and $9.99 for a 3-pack, as shown on /for-individuals. Always add that local-currency prices are shown at checkout and that the live pricing page is authoritative. Never invent organization prices.

## Verified facts used in copy
- Trial: 20 picture-based questions, 20 minutes, free, no card, ends with a locked overall-score preview.
- Full report: 10-page PDF with cover, composite IQ, bell-curve placement, percentile, sub-skill breakdown, geographic benchmark and narrative. Lifetime access, downloadable at any time. Organization reports carry the organization's logo and colours at no extra cost.
- Retakes: each attempt draws fresh randomized questions. Attempts can be compared side by side.
- Before the test: quiet space and stable internet. Answers save automatically. Switching tabs and idle time are tracked.
- Signup: name, email, phone and password. Country is auto-detected for currency.
- Honest use: work alone, use no outside aids, and don't record or share the questions. Minimum age 13; under-18s need parental consent.
- Reports are informational and are **not a clinical assessment**. IQ is one signal and does not measure creativity, social skills, motivation or domain knowledge. Fatigue, stress or a bad connection can affect a single attempt.
- Item selection: a balanced sample across the four sub-skills, difficulty calibrated on historical attempts, difficulty bands mixed. Validity targets (stated as targets, not results): Cronbach's α ≥ 0.85 per sub-skill and 30-day test-retest r ≥ 0.80. Items flagged in fairness (DIF) reviews across regions and languages are retired. References cited: Raven 1936, Cattell 1971, Flynn 1987.
- Scoring formula (published): rawAccuracy = correct/total; timeBonus = clamp(1 + (expected − actual)/expected, 0.7, 1.3); iqRaw = 100 + ((rawAccuracy − 0.5)/0.15) × 15 × timeBonus; iq = round(clamp(iqRaw, 40, 200)).
- Organizations: credit pools (credits never expire), 8-day reservation return, CSV bulk invites, magic-link email (candidates don't need an account), Owner and Staff roles, external cohort viewers (score and report only, no personal data, no PDF, access revoked automatically), organization-to-organization transfers by owner email (token-based, no fee, refundable within 7 days, returned if declined), audit log and activity feed, REST API and webhooks (events: test completion, refund, transfer; "Pro tier"; push results to an ATS, LMS or BI tool), and custom pricing, SSO and white-label above 500 candidates through sales.
- Individuals: refer & earn bonus credits when friends take their first paid test, and transfers of credits to a friend (a 3-pack includes one transferable test).
- Currencies: INR, USD, GBP, EUR, AED, SGD and more, detected automatically.
- Privacy: AES-256 at rest, TLS 1.3 in transit, "GDPR-ready", data region-pinned to the EU (Frankfurt) or India (Mumbai). Retention: results 5 years, logs 30 days, payment records 7 years. No sale of personal data, and individual answers are not used to train third-party AI models. Organization candidates' score and report are shared with the inviting organization. Material policy changes get 14 days' notice.
- Contacts: hello@ (general, reply within one business day), sales@, support@, billing@ (refunds processed within 7 business days), privacy@ (reply within 30 days), security@, legal@, all at myiqchecker.com. Hours Mon–Fri 9:00–18:00 IST.
- Terms: one credit per attempt; liability capped at the amount paid in the previous 12 months or USD 100, whichever is greater; Indian law, Bengaluru courts.

## Forbidden in any copy
New features, API endpoints/auth/parameters/code samples, integration partners by name, accuracy or validation results, user counts, statistics, new testimonials, certifications, organization prices, plans or subscriptions, medical or diagnostic claims, claims that an online test replaces a professional assessment, hiring decisions automated by score, youth "challenges" or school products, family plans, certificates, apps.
