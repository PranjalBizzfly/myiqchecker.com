# Component Architecture

| Component | File | Type | Purpose |
|---|---|---|---|
| Header (desktop dropdowns + mobile menu) | components/header.tsx | Client | Sticky nav, trial banner; closes on route change and Escape |
| Footer | components/footer.tsx | Server | Four link columns, contacts, social links, disclaimer |
| Logo | components/logo.tsx | Server | Placeholder mark + wordmark |
| Container, Eyebrow, Button, Breadcrumbs (+ BreadcrumbList JSON-LD), PageHero, FaqList (+ FAQPage JSON-LD), CtaBand, Testimonial, LinkCard, JsonLd | components/ui.tsx | Server | Shared building blocks |
| ContentPageView | components/content-page.tsx | Server | Template for all 273 content pages; varies by `layout` (feature, article, steps, faq, policy), with a table of contents, key points, related links and the CTA type for the section |
| BellCurve, ReportPreview | components/visuals.tsx | Server | SVG normal curve; illustrative report mock (labelled) |
| SampleQuestions | components/sample-questions.tsx | Client | 3-item demo: answer selection, instant feedback, previous/next, progress bar, completion screen; no score |
| ContactForm | components/contact-form.tsx | Client | Validation, then opens the email app with the message pre-filled |
| PolicyPage | components/policy.tsx | Server | Numbered layout for legal pages |

Hand-built pages (home, for-individuals, for-organizations, pricing, sample-report, science, how-it-works, about, contact) each have their own layout. They don't share the content template.
