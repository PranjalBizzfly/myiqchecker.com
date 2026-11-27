# Assessment Workflow

## The real product flow (from the live site)
1. Sign up (name, email, phone, password; country detected for currency).
2. Free trial: 20 image-based items, 4 sub-skills, 20 minutes. Answers save automatically; tab switches and idle time are tracked; one attempt per device.
3. Locked preview: composite IQ and bell-curve placement.
4. Unlock (one credit): 10-page PDF with lifetime access.
5. Retake: fresh randomized items; side-by-side comparison.

Organizations: buy a pool → invite (CSV or email, magic link) → credit reserved for 8 days → candidate tests → branded report → webhook events (completion, refund, transfer).

Scoring (published on /science): `iq = round(clamp(100 + ((correct/total − 0.5)/0.15) × 15 × timeBonus, 40, 200))`, with `timeBonus` clamped to 0.7–1.3.
Note: by this formula the practical maximum is about 165 (100% correct × 1.3 bonus), so the top of the stated 40–200 range can't be reached. Flagged for the owner.

## What this website implements
- `SampleQuestions` (homepage and /free-sample-test): three practice items written for this site showing the format: question card, four answer options, instant correct/incorrect feedback with reasoning, previous/next, progress bar, completion screen.
- **No score, IQ estimate or result is produced.** The completion screen says so and links to the real trial.
- The report preview uses the live site's own illustrative mock ("Jane Doe", 128, 96th percentile), labelled "Illustrative sample. Not a real result."

## Not implemented (needs the product backend)
Accounts, the real item bank, timing, scoring, payments, reports, dashboards and the API.
