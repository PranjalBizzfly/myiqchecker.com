# Project Overview

A new marketing and information website for MyIQChecker (https://myiqchecker.com/), built with Next.js 16 (App Router), TypeScript, React 19 and Tailwind CSS 4.

## What it is
- 300 statically generated routes: 15 hand-built pages, 12 section hubs and 273 content pages served from typed content files.
- Two separate user journeys: **individuals** (/for-individuals, /individuals, /results, /guides) and **organizations** (/for-organizations, /organizations, /credits, /api-integrations).
- Every business fact comes from the live site audit (docs/reference-website-audit.md, docs/feature-inventory.md). Rules and the owner's decisions are in docs/source-content-inventory.md.

## What it is not
- It is not the assessment application. Test-taking, accounts, checkout, dashboards and the API live in the existing product. All "Take free test", "Sign in" and "Create account" buttons link to https://myiqchecker.com/start, /login and /signup.
- The interactive demo on /free-sample-test and the homepage uses three practice items written for this site. They are clearly labelled, unscored and produce no IQ estimate.

## Owner decisions (2026-11-26)
1. Reach 300 pages with verified product pages plus responsible educational guides.
2. When the live site contradicts itself, the dedicated page wins: /science for scoring, /refund for refunds.
3. Keep the published testimonials. Drop the unverified "Trusted by" client-name strip.
