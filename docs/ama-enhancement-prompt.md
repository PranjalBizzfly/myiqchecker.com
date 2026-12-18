# Complete AMA Enhancement – Website Knowledge Base + Small Talk Intelligence + Smart Answer Matching + Suggested Questions

## Objective

We already have a fully implemented and working **Ask Me Anything (AMA)** feature on this website. The existing AMA interface and functionality must be preserved.

The goal is to enhance the existing AMA system by combining three capabilities:

1. **Website Knowledge-Based Assistant:** The AMA assistant must understand and answer questions using accurate information extracted from the entire website and project codebase.
2. **Conversational / Small-Talk Intelligence:** The AMA assistant must intelligently respond to greetings, casual conversations, acknowledgements, thanks, farewells, help requests, and casual phrases in English, Hindi, and Marathi before attempting documentation retrieval.
3. **Suggested Questions:** The chat must suggest a few questions before the visitor asks anything, and suggest follow-up questions after every answer.
4. **Live Deal Tag in the Footer (NEW):** The footer's Deals column must mark the deal that is running now with a "Live deal" tag, and move that tag to the next deal as the seasons change.

This must be an enhancement of the existing AMA system, NOT a replacement or a fresh implementation.

---

# PHASE 1: COMPLETE WEBSITE CODEBASE AUDIT

Before making any changes, scan the entire existing project and understand the current architecture.

Inspect:

- All website pages and routes.
- Homepage and inner-page content.
- React components and reusable sections.
- Product features and functionality.
- Pricing pages, plan cards, and pricing tables.
- FAQs and help documentation.
- Policies, terms, privacy information, and disclaimers.
- Integrations, APIs, webhooks, and supported platforms.
- Contact forms, support options, and demo booking functionality.
- Awards, certifications, and recognition sections.
- Header, navigation, footer, and company information.
- Existing AMA frontend, backend, API routes, and knowledge retrieval logic.

Do not rely only on homepage content. Scan the complete website and relevant source files.

**Important:** Only use information that actually exists in the website or project codebase. Never invent prices, features, integrations, policies, awards, contact details, or technical capabilities.

---

# PHASE 2: CREATE A COMPLETE AMA KNOWLEDGE BASE

Create a structured Markdown knowledge document using verified website information.

Preferred location:

`public/docs/ama-knowledge-base.md`

Use a server-side readable location if the existing architecture requires it. Ensure the document is accessible to the backend without creating a public download feature.

The knowledge base must contain:

### 1. Document Metadata
- Project/product name.
- Last updated date.
- Version number.
- Purpose of the document.

### 2. Product / Platform Overview
- What the platform does.
- Who the platform is designed for.
- Main use cases.
- Key benefits and value propositions.

### 3. Core Features & Workflows
- All major features and modules.
- Detailed feature descriptions.
- Step-by-step usage workflows.
- User roles and permissions, if documented.
- Feature availability and limitations.

### 4. Plans, Pricing & Limits
- Exact pricing plans.
- Plan-wise features.
- Free plans and trial details, if available.
- Billing frequency and payment terms.
- Usage limits and restrictions.
- Fair pricing details, if explicitly mentioned.

Never calculate or assume missing prices.

### 5. Integrations & Technical Requirements
- Supported integrations.
- APIs and webhooks.
- Supported platforms and communication channels.
- Setup and configuration requirements.
- Technical prerequisites.

### 6. Security, Privacy & Data Handling
- Security measures.
- Data collection and handling.
- Privacy policies.
- Compliance and certifications.
- Data storage and retention information, if available.

### 7. Support, Contact & Demo Booking
- Available support channels.
- Contact information.
- Contact form categories and options.
- Demo booking process.
- Booking rules and availability.
- Company details.

### 8. Awards & Recognition
Include only awards, certifications, achievements, and recognitions explicitly displayed on the website.

### 9. Comprehensive FAQs & Edge Cases
Create detailed question-and-answer entries.

Include:
- Basic customer questions.
- Casual phrasing.
- Technical questions.
- Feature-specific questions.
- Pricing-related questions.
- Troubleshooting questions.
- Questions about limitations.
- Questions about unavailable features.

Provide direct answers grounded in the website's actual information.

### 10. Strict Fallback Rules
When the answer is not available in the knowledge base:

- Do not guess.
- Do not generate fictional answers.
- Do not assume a feature exists.
- Clearly explain that the information is not currently available in the documentation.
- Direct the user to the appropriate Contact or Support page.

Suggested fallback:

"I couldn't find verified information about this in the current documentation. Please contact our team for accurate assistance."

### 11. Synonyms & Keywords Mapping
Create keyword mappings to improve matching and retrieval.

Examples:

- Cost / Price / Charges / Plans / Subscription → Pricing.
- Login / Sign in / Account access → Authentication.
- API / Webhook / Integration / Connection → Integrations.
- Support / Contact / Assistance / Help → Support.
- Demo / Meeting / Schedule / Booking → Demo Booking.
- Features / Modules / Capabilities / Functions → Core Features.

Include relevant technical and casual terminology.

### 12. Suggested Starter Questions (NEW)
Add a section that lists the suggested questions, grouped by category:

- Getting Started.
- Features & Functionality.
- Pricing & Plans.
- Integrations.
- Security & Privacy.
- Support & Demo Booking.

Rules:

- At least 2 questions per category, written the way a visitor would ask them.
- Every question must be answerable from this document, and must NOT return the fallback reply.
- Store, next to each question, the website page that answers it (for example `- How much does a single test cost? | /pricing`). The follow-up logic below uses this page to avoid suggesting a question about a page the visitor has just been shown.
- Keep a question only if the page that answers it exists.
- No questions about unsupported or invented capabilities.

---

# PHASE 3: SMALL-TALK & CONVERSATIONAL INTELLIGENCE

This is an additional requirement and must work alongside the complete website knowledge base.

Create or update:

`public/docs/ama-small-talk.md`

This file must contain structured small-talk triggers, appropriate replies, and optional validated links.

Include the following categories:

### A. Greetings
Examples:
- Hi
- Hello
- Hey
- Good morning
- Good afternoon
- Good evening
- नमस्कार
- हाय
- कैसे हो

### B. Check-ins
- How are you?
- How's it going?
- What's up?
- Are you there?
- Hope you're doing well.

### C. Thank You
- Thanks
- Thank you
- Thanks a lot
- Appreciate it
- धन्यवाद
- शुक्रिया

### D. Farewells
- Bye
- Goodbye
- See you
- Talk to you later
- अलविदा

### E. Confirmations & Acknowledgements
- OK
- Okay
- Got it
- Sure
- Great
- Perfect
- Understood
- ठीक है
- अच्छा

### F. Apologies
- Sorry
- My bad
- Apologies
- माफ़ कीजिए

### G. Bot Identity & Help
- Who are you?
- What can you do?
- Are you a bot?
- How can you help me?
- What can I ask you?

### H. Humor & Casual Conversation
- Tell me a joke.
- Make me laugh.
- Are you funny?
- Casual conversational messages.

### I. Testing Messages
- Test
- Testing
- Hello test
- Are you working?
- Is this working?

### J. Human Handoff
- I want to talk to a human.
- Can I speak to your team?
- Connect me with support.
- I need human assistance.

### K. Multilingual Casual Phrases
Support common English, Hindi, and Marathi phrases.

Examples:
- Hi / Hello / Hey.
- नमस्कार / हाय.
- कैसे हो?
- धन्यवाद / शुक्रिया.
- कसे आहात?
- छान.
- ठीक आहे.
- मदत करा.

For each category, provide appropriate, friendly, short responses.

Do not make unsupported claims about the product while responding to small-talk messages.

---

# PHASE 4: UPDATE EXISTING AMA BACKEND

First inspect the existing implementation and reuse the current architecture wherever possible.

Review and update these files if they exist:

- `src/lib/ama-knowledge.ts`
- `src/app/api/ama/answer/route.ts`
- `src/app/api/ama/route.ts`
- `src/components/ama/AmaChat.tsx`
- `src/lib/safe-href.ts`

Do not overwrite working functionality unnecessarily.

### 4.1 Knowledge Base Loader

Implement a reliable server-side knowledge loader that:

- Reads `ama-knowledge-base.md`.
- Parses and prepares website information for retrieval.
- Supports relevant keyword and semantic matching using the existing architecture.
- Uses safe caching to avoid unnecessary file reads.
- Handles missing or unreadable files gracefully.
- Refreshes the cache when appropriate.
- Never exposes internal file paths or API keys to the frontend.

### 4.2 Small-Talk Loader

Implement a separate loader for:

`public/docs/ama-small-talk.md`

It must:

- Parse trigger phrases.
- Parse associated replies.
- Parse optional related links.
- Validate links using `src/lib/safe-href.ts`.
- Cache parsed content safely.
- Handle missing or malformed files without crashing the AMA feature.

### 4.3 Correct Response Priority

Implement the following response-processing order:

**Priority 1 – Small Talk Matching**

First normalize the incoming message:

- Convert to lowercase.
- Trim leading and trailing spaces.
- Remove trailing punctuation such as `?`, `!`, and `.`.
- Collapse multiple spaces into one.
- Handle common multilingual phrases.

Then match the message against small-talk triggers.

Support exact and carefully controlled token/phrase matching.

**Important:** Avoid false positives.

Examples:

- "Hi" → Small-talk greeting.
- "How are you?" → Small-talk response.
- "Thanks" → Thank-you response.
- "Help" → General help response.
- "Help me understand the pricing plans" → Website knowledge retrieval.
- "Can you help with integrations?" → Website knowledge retrieval.
- "Test export functionality" → Website knowledge retrieval.
- "I want to test the platform" → Website knowledge retrieval.

A word appearing inside a longer product-related question must not automatically trigger small-talk.

**Priority 2 – Website Knowledge Retrieval**

If no valid small-talk match exists:

- Search the complete AMA knowledge base.
- Identify the relevant section.
- Retrieve the most relevant verified information.
- Generate a clear, direct answer.
- Include relevant internal website links.

**Priority 3 – Strict Fallback**

If neither small-talk matching nor knowledge retrieval finds a reliable answer:

Return the configured fallback message and direct the user to Contact or Support.

Never fabricate information.

### 4.4 Structured API Response

Both conversational and knowledge-based responses must follow a consistent structure:

`{ answer, links, suggestions }`

Where:

- `answer` contains the assistant's response.
- `links` contains an array of validated related website links.
- `suggestions` (NEW) contains up to 3 follow-up questions to offer next (see 4.5).

Ensure the existing API consumers remain compatible or are updated together.

Handle errors gracefully without displaying unnecessary technical error messages to users.

### 4.5 Starter Questions & Follow-Up Suggestions (NEW)

**Starter questions.** Provide the starter questions from section 12 of the knowledge base to the chat (for example with `GET /api/ama`). Return only the categories and the questions: never the knowledge base text, file paths or the answer pages.

**Follow-up suggestions.** Every successful reply (knowledge answer, small-talk reply and fallback reply) includes up to 3 follow-up questions in `suggestions`:

- Taken only from the starter questions of the knowledge base. Never invented.
- Never a question the visitor has already asked in this conversation (compare ignoring case and punctuation).
- Never a question whose answer page is one of the links just shown, so the visitor is not offered what they have just read.
- Questions of the same topic as the answer come first, then one question from each of the other topics in turn.
- Fewer than 3, or none, is fine when nothing suitable is left. Never repeat a question.
- Small talk and fallback replies get suggestions too (for example after "hi", or after "contact us").
- Error replies get none.
- Every suggested question must return a real answer, not the fallback.

---

# PHASE 5: AMA CHAT UI ENHANCEMENTS

Update the existing AMA chat interface without replacing its current design.

File:

`src/components/ama/AmaChat.tsx` (in this project: the existing widget file, for example `ama-widget.tsx`)

### 5.1 Starter Questions Before Asking (UPDATED)

When a user opens a fresh AMA session, show a short list of suggested questions before they submit their first question. **Do not show all questions at once.**

First view (compact):

- Show only 4 questions: the first question of each of the first 4 categories.
- Add a "More questions ›" button after them.
- Choosing "More questions" opens the full list, grouped by category (Getting Started, Features & Functionality, Pricing & Plans, Integrations, Security & Privacy, Support & Demo Booking), with a "‹ Fewer questions" button to go back to the short list.
- The "More questions" button must look quieter than the question buttons (for example a dashed border) and must have `aria-expanded`.

Generate the questions from actual knowledge base content.

Requirements:

- Clicking a question sends it directly. Users must still be able to type their own questions.
- Keep the starter questions relevant to the current website.
- Do not display invented questions about unsupported capabilities.
- After the first question is sent, the starter list disappears and is not shown again after every message.
- If the questions cannot be loaded, the chat must still work normally without them.
- Support fresh sessions and appropriate empty states.
- On small phones and phones held sideways the short list must still fit without hiding the input box.

### 5.2 Answers & Related Links

Every assistant response must support:

1. Grounded answer.
2. Related website links.

Display related links below the assistant's answer in a clean, readable format.

Requirements:

- Maximum 3 relevant links per response.
- Links must point to real website routes or anchors.
- Validate every link using the safe-href utility.
- Do not generate broken or imaginary routes.
- Hide the related-links section when no relevant links exist.

Clicking a related link should navigate to the appropriate website page.

### 5.3 Follow-Up Suggestions After Every Answer (NEW)

Below the latest assistant answer (and below its related links), show a row titled "You could also ask" with the follow-up questions from `suggestions` as clickable buttons.

Requirements:

- Show at most 3 questions, in the same button style as the starter questions.
- Clicking one sends it as the visitor's question, exactly as if they had typed it.
- Show the row under the **latest** answer only. When a new answer arrives, the previous row disappears and the new one appears under the new answer.
- Hide the row while an answer is loading, after an error, and when there are no suggestions.
- Never show the question the visitor has just asked.
- The row must be keyboard accessible (real buttons, visible focus) and wrap properly on small screens.
- It must not push the input box off the screen: it scrolls with the conversation.

### 5.4 Preserve Existing Chat Functionality

Preserve existing features such as:

- Chat input.
- Send button.
- Message bubbles.
- Loading indicators.
- Conversation history.
- Error handling.
- Scroll behavior.
- Responsive design.
- Existing chat interactions.

Do not remove or regress any working feature.

---

# PHASE 6: LIGHT MODE & DARK MODE

The enhanced AMA interface must work perfectly in both themes.

### Light Mode
- Maintain the existing light theme.
- Ensure readable text and contrast.
- Use clean backgrounds and borders.
- Style suggested questions (starter, "More questions" and follow-up) consistently.
- Make related links clearly identifiable.

### Dark Mode
- Maintain the existing dark theme.
- Ensure proper text contrast.
- Avoid white backgrounds appearing unexpectedly.
- Style message bubbles, suggestions, links, and loading states correctly.

Use existing theme variables and design tokens.

Do not introduce an unrelated new visual design.

---

# PHASE 7: SECURITY & PERFORMANCE

- Keep all LLM API keys on the server.
- Never expose secrets in client-side code.
- Validate user input.
- Validate all generated links.
- Prevent unsafe external URLs and malicious protocols.
- Use safe file reading.
- Implement caching without stale or corrupted data issues.
- Avoid unnecessary repeated documentation parsing.
- Preserve existing API authentication and rate-limiting rules, if implemented.
- Do not create a public download endpoint for knowledge documents.

The knowledge base must be consumed internally by the backend.

---

# PHASE 8: TESTING & VALIDATION

Update or create:

`scripts/ama-knowledge.test.ts`

Add tests covering:

### Small-Talk Tests
- Greetings.
- Check-ins.
- Thank-you messages.
- Farewells.
- Confirmations.
- Apologies.
- Bot identity.
- Help queries.
- Humor.
- Testing phrases.
- Human handoff.
- Hindi phrases.
- Marathi phrases.

### Knowledge Retrieval Tests
- Product overview.
- Features.
- Pricing.
- Integrations.
- Security.
- Policies.
- FAQs.
- Support.
- Contact information.

### False-Positive Tests
Ensure that:

- "Help with pricing" does not trigger generic small-talk.
- "Test export" does not trigger generic testing responses.
- "Can you help me with integrations?" reaches documentation retrieval.
- Longer technical questions are never incorrectly classified as greetings or acknowledgements.

### Fallback Tests
- Unknown questions return the correct fallback.
- Missing knowledge-base files do not crash the API.
- Missing small-talk files do not crash the API.
- Invalid links are rejected.
- API responses consistently return `{ answer, links, suggestions }`.

### Suggested-Question Tests (NEW)
- Every starter question returns a real answer (not the fallback) with at least one link, and is not treated as small talk.
- There are at least 5 starter categories.
- Follow-up suggestions: at most 3, no duplicates, never a question already asked, never a question about a page that was just linked.
- Same-topic questions come first (for example after a pricing answer, the refund question is offered).
- When every question has been asked, no suggestions are returned.
- Small talk and fallback replies also carry suggestions.
- The `GET` response contains only categories and questions (no knowledge base text, no file paths).

### UI Tests
- A fresh session shows only 4 starter questions plus a "More questions" button (not the full list).
- "More questions" opens every question grouped by category, and "Fewer questions" goes back.
- Selecting a starter question works, and the starter list disappears after the first question.
- Custom questions can be submitted.
- 1 to 3 follow-up questions appear under every answer, never include the question just asked, and appear under the latest answer only.
- Choosing a follow-up question sends it.
- The chat still works when the starter questions cannot be loaded.
- Related links render correctly, and an unsafe link in a reply is not drawn.
- Both Light and Dark modes work (button and bubble colours follow the theme).
- Desktop, phone and phone-sideways layouts work with no sideways scrolling and the input box always on screen.
- Existing AMA functionality remains intact.

Run the relevant test suite, linting, type checks, and production build.

---

# PHASE 9: STRICT IMPLEMENTATION RULES

1. Do not rebuild the AMA feature from scratch.
2. Do not remove existing AMA functionality.
3. Do not modify unrelated website pages or sections.
4. Do not change the existing website's branding, layout, or global theme.
5. Do not invent content, prices, policies, integrations, or features.
6. Do not expose the knowledge base through a download endpoint.
7. Do not add any knowledge-base download button or icon.
8. Do not add a footer download link.
9. Do not create `/downloads/ama-knowledge-base.md`.
10. Do not expose LLM API keys in the frontend.
11. Do not allow small-talk matching to override genuine product questions.
12. Do not remove existing light/dark theme support.
13. Preserve existing routes, components, and working functionality.
14. Do not show all suggested questions at once in the first view, and do not repeat the starter list after the first question.
15. Do not suggest a follow-up question the visitor has already asked, and do not invent suggested questions.
16. Do not shorten, reorder or otherwise change the footer's Deals list. The only change is the "Live deal" tag.
17. Do not invent deal dates. A deal gets the tag only when its dates were approved and are set in the one offers file.

---

# PHASE 10: LIVE DEAL TAG IN THE FOOTER (NEW)

The website footer has a Deals column (for example "Deals & Offers") that links to every deal and campaign page. Mark the deal that is running now with a small "Live deal" tag, like the "LIVE DEAL" badge on the current offer in other footers (for example: `Christmas ● LIVE DEAL`).

### 10.1 What to build

- Keep the Deals column exactly as it is: the same links, in the same order. Do not shorten it, reorder it, move the live deal to the top, or add extra buttons. The only addition is the tag.
- Put a small pill with the text "Live deal" (and a small pulsing dot) right after the label of the live deal, on the same line. A long label must be cut with an ellipsis, never push the tag onto a second line.
- Reuse the existing offer and campaign data and the existing "is this offer live today?" logic (the same source the offers popup and the Offers & Deals page use). Do not create a second list of deals or a second set of dates.

### 10.2 It must follow the seasons

- A deal is live only while today's date (in the business time zone) is between its start and end date, both inclusive. The dates are set in ONE place, the offers file.
- When the season changes, the tag must move to the next deal by itself, with no code change and no footer edit: only the dates in the offers file decide.
- Outside every deal's dates, no deal shows the tag.
- If two deals are live at the same time, both show the tag.
- A deal with no dates is never shown as live. Never invent dates: leave them empty until the owner approves real ones, and ask for them when they are missing.

### 10.3 How it is worked out

- Work out which deal is live in the browser (client side), not when the page is built, so a saved or cached page can never show an expired deal as live.
- The footer's server-side output stays the plain list. The tag appears after the page loads.
- Links must stay real paths of this website, as before.

### 10.4 Look

- Use the existing theme colours (the brand colour for the pill, white text). It must be readable in Light Mode and Dark Mode, on desktop and on a phone.
- Respect "reduced motion": the dot must not pulse for visitors who ask for less motion.
- No sideways scrolling and no change to the footer's column layout.

### 10.5 Tests

Test with the browser clock set to different dates:

- A date inside a deal's dates: exactly that deal shows the tag.
- A date after the end date and a date before the start date: no deal shows the tag.
- Two overlapping deals: both show the tag.
- The Deals column still lists every deal page, in the same order, in both themes and on a phone.
- Only the live deal has the tag, and every link in the column is a path on this website.
- Nothing scrolls sideways.

---

# PHASE 11: FINAL IMPLEMENTATION REPORT

After implementation, provide a clear report containing:

1. Exact path of the generated AMA knowledge base.
2. Exact path of the small-talk document.
3. List of all updated and newly created files.
4. Summary of the complete website information included.
5. Explanation of small-talk matching and response priority.
6. Explanation of documentation retrieval and fallback behavior.
7. How starter questions are generated, how the short first view and "More questions" work, and how they are displayed.
8. How follow-up suggestions are chosen and displayed after each answer.
9. How related page links are retrieved and rendered.
10. How the backend reads and caches both Markdown documents.
11. Confirmation that API keys remain server-side.
12. Confirmation that no download button, download icon, public download endpoint, or download footer link was added.
13. Test results, lint results, type-check results, and production build status.
14. Confirmation that existing AMA functionality, unrelated pages, layouts, themes, and website features remain intact.
15. How the "Live deal" tag is worked out, where the deal dates are set, which deals currently have dates, and which deals still need dates from the owner.
16. Test results for the tag on different dates (inside, before, after and overlapping dates).

## FINAL EXPECTATION

The final result must be one intelligent, reliable, conversational AMA assistant that can:

- Answer questions using the complete and accurate website knowledge base.
- Handle greetings and casual conversations naturally.
- Understand common English, Hindi, and Marathi phrases.
- Distinguish small-talk messages from real product questions.
- Show a few suggested questions when a fresh chat opens, with the rest behind a "More questions" button.
- Suggest relevant follow-up questions under every answer.
- Answer with relevant internal website links.
- Provide safe fallback responses when information is unavailable.
- Work seamlessly in Light Mode and Dark Mode.
- Show a "Live deal" tag in the footer's Deals column on the deal that is running now, moving to the next deal as the seasons change.

**Most importantly, enhance the existing working AMA system rather than replacing it. Every change must be tested and verified before marking the task complete.**
