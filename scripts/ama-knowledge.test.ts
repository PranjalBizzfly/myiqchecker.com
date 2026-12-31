/**
 * AMA tests: npm run test:ama
 * Covers small talk (English, Hindi, Marathi), false positives, knowledge retrieval, fallbacks, missing and
 * malformed files, link safety, the API shape and "nothing is publicly downloadable".
 * Needs knowledge-base/ama-knowledge-base.md (npm run kb) and knowledge-base/ama-small-talk.md.
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { copyFileSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, utimesSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { createJiti } from "jiti";

const root = resolve(import.meta.dirname, "..");
type Kb = typeof import("../src/lib/ama-knowledge");
type Talk = typeof import("../src/lib/ama-small-talk");
type Href = typeof import("../src/lib/safe-href");
type Route = typeof import("../src/app/api/ama/route");

/** Loads a fresh copy of a module, as if the server had just started in `cwd`. */
async function load<T>(file: string, cwd = root): Promise<T> {
  const jiti = createJiti(import.meta.url, { moduleCache: false, fsCache: false, alias: { "server-only": join(root, "scripts/stubs/server-only.ts"), "@/": join(root, "src") + "/" } });
  const before = process.cwd();
  process.chdir(cwd);
  try {
    return (await jiti.import(join(root, file))) as T;
  } finally {
    process.chdir(before);
  }
}

const kb = await load<Kb>("src/lib/ama-knowledge.ts");
const talk = await load<Talk>("src/lib/ama-small-talk.ts");
const href = await load<Href>("src/lib/safe-href.ts");
const route = await load<Route>("src/app/api/ama/route.ts");
const FALLBACK = "Please contact us and our team will help you with this.";

const reply = (m: string) => talk.smallTalkReply(m, kb.knownPaths())?.answer ?? null;
let ipCounter = 0;
async function post(body: unknown, headers: Record<string, string> = {}) {
  const res = await route.POST(new Request("http://localhost/api/ama", { method: "POST", headers: { "content-type": "application/json", host: "localhost", "x-forwarded-for": `10.1.${(++ipCounter >> 8) & 255}.${ipCounter & 255}`, ...headers }, body: typeof body === "string" ? body : JSON.stringify(body) }));
  return { status: res.status, json: (await res.json()) as { ok: boolean; answer?: string; links?: { label: string; href: string }[]; error?: string } };
}
const ask = (q: string) => post({ messages: [{ role: "user", content: q }] });

test("the documents exist and the knowledge base is loaded", () => {
  assert.ok(kb.knowledgeAvailable(), "run npm run kb first");
  assert.ok(kb.knownPaths().size > 300);
});

// ---------------------------------------------------------------------------------------------------- small talk
const TALK: [string, RegExp][] = [
  // greetings
  ["Hi", /^Hi! I'm the MyIQChecker assistant/], ["hello", /^Hi!/], ["Hey", /^Hi!/], ["Good morning", /^Hi!/], ["Good afternoon", /^Hi!/], ["Good evening", /^Hi!/], ["नमस्कार", /^नमस्कार!/], ["हाय", /^नमस्कार!/],
  // check-ins
  ["How are you?", /doing well/], ["How's it going?", /doing well/], ["What's up?", /doing well/], ["Are you there?", /doing well/], ["Hope you're doing well.", /doing well/],
  // thanks
  ["Thanks", /You're welcome/], ["Thank you", /You're welcome/], ["Thanks a lot", /You're welcome/], ["Appreciate it", /You're welcome/], ["धन्यवाद", /आपका स्वागत/], ["शुक्रिया", /आपका स्वागत/],
  // farewells
  ["Bye", /Thanks for stopping by/], ["Goodbye", /Thanks for stopping by/], ["See you", /Thanks for stopping by/], ["Talk to you later", /Thanks for stopping by/], ["अलविदा", /आने के लिए धन्यवाद/],
  // confirmations
  ["OK", /^Great!/], ["Okay", /^Great!/], ["Got it", /^Great!/], ["Sure", /^Great!/], ["Perfect", /^Great!/], ["Understood", /^Great!/], ["ठीक है", /बढ़िया/], ["अच्छा", /बढ़िया/],
  // apologies
  ["Sorry", /No problem/], ["My bad", /No problem/], ["Apologies", /No problem/], ["माफ़ कीजिए", /कोई बात नहीं/], ["माफ कीजिए", /कोई बात नहीं/],
  // bot identity and help
  ["Who are you?", /automated helper/], ["Are you a bot?", /automated helper/], ["What can you do?", /I can answer questions about MyIQChecker/], ["How can you help me?", /I can answer questions/], ["What can I ask you?", /I can answer questions/], ["Help", /I can answer questions/],
  // humor
  ["Tell me a joke.", /atoms/], ["Make me laugh", /atoms/], ["Are you funny?", /atoms/],
  // testing
  ["Test", /Yes, I'm working/], ["Testing", /Yes, I'm working/], ["Hello test", /Yes, I'm working/], ["Are you working?", /Yes, I'm working/], ["Is this working?", /Yes, I'm working/],
  // human handoff
  ["I want to talk to a human.", /Contact Us page/], ["Can I speak to your team?", /Contact Us page/], ["Connect me with support.", /Contact Us page/], ["I need human assistance.", /Contact Us page/],
  // Hindi and Marathi
  ["कैसे हो", /मैं ठीक हूँ/], ["कसे आहात", /मी छान आहे/], ["कसे आहात?", /मी छान आहे/], ["छान", /^छान!/], ["ठीक आहे", /^छान!/], ["मदत करा", /मी या वेबसाइटवरील माहितीच्या/], ["मला मदत हवी आहे", /मी या वेबसाइटवरील/],
  ["kaise ho", /मैं ठीक हूँ/], ["dhanyavad", /आपका स्वागत/], ["धन्यवाद", /आपका स्वागत/], ["आभारी आहे", /तुमचे स्वागत/], ["पुन्हा भेटू", /भेट दिल्याबद्दल/],
  // spelling and punctuation variants
  ["hiii", /^Hi!/], ["HELLO!!", /^Hi!/], ["   thanks   ", /You're welcome/], ["thank you so much", /You're welcome/], ["Hey there!", /^Hi!/], ["hello team", /^Hi!/],
];
for (const [message, expected] of TALK) test(`small talk: "${message}"`, () => assert.match(reply(message) ?? "(no reply)", expected));

test("small talk: two parts get both replies", () => {
  const r = reply("hi, how are you?");
  assert.match(r ?? "", /^Hi!.*doing well/);
});

test("small talk: Hindi replies stay Hindi and Marathi replies stay Marathi", () => {
  assert.match(reply("कैसे हो") ?? "", /^मैं/);
  assert.match(reply("कसे आहात") ?? "", /^मी/);
});

test("small talk: a handoff links to the real Contact page", () => {
  const r = talk.smallTalkReply("I want to talk to a human", kb.knownPaths());
  assert.deepEqual(r?.links.map((l) => l.href), ["/contact-us"]);
});

// -------------------------------------------------------------------------------------------- false positives
const PRODUCT_QUESTIONS = [
  "Help me understand the pricing plans",
  "Can you help with integrations?",
  "Can you help me with integrations?",
  "Test export functionality",
  "I want to test the platform",
  "Help with pricing",
  "I need help with my account",
  "How are you different from other IQ tests?",
  "Thanks for the report, how do I download it?",
  "Hello, what is the price of a single test?",
  "Is this working for organizations?",
  "Good plan pricing",
  "Test the API",
  "Sorry, how do I get a refund?",
  "Sure, what does the report contain?",
  "Great, can I retake the test?",
];
for (const q of PRODUCT_QUESTIONS) test(`not small talk: "${q}"`, () => assert.equal(reply(q), null));

test("a product question reaches the knowledge base, not a canned reply", () => {
  const a = kb.answerMessage("Help me understand the pricing plans");
  assert.match(a.answer, /\$3\.99/);
  assert.ok(a.links.some((l) => l.href === "/pricing"));
});

// ------------------------------------------------------------------------------------------------ retrieval
const KNOWLEDGE: [string, RegExp][] = [
  ["What is MyIQChecker?", /image-based IQ assessment/],
  ["explain me myiqchceker", /image-based IQ assessment/],
  ["What is in the report?", /10-page/],
  ["How does it work?", /sign|trial|report/i],
  ["How much does a single test cost?", /\$3\.99/],
  ["What is the 3-pack price?", /\$9\.99/],
  ["Is there a subscription?", /subscription/i],
  ["Do you have a free trial?", /free|trial/i],
  ["Do you offer API access?", /API/],
  ["Do you support webhooks?", /webhook/i],
  ["Where is my data stored?", /Frankfurt|stored/i],
  ["How is my data protected?", /encrypt|AES|protect/i],
  ["What is the refund policy?", /refund/i],
  ["What is your privacy policy about children?", /child|age|minor/i],
  ["Can I retake the test?", /retake|attempt|fresh/i],
  ["How do I contact support?", /email|support/i],
  ["What is your email?", /contact@myiqchecker\.com/],
  ["Do you offer phone support?", /email only|phone/i],
  ["How do I book a demo?", /demo/i],
  ["Which payment methods do you accept?", /payment|card|checkout/i],
  ["How long is the test?", /20 minutes|20 picture-based/],
  ["Which currencies do you support?", /INR|USD|currenc/i],
  ["Do credits expire?", /never expire|expire/i],
  ["Do you have any awards?", /award|recogni/i],
];
for (const [q, expected] of KNOWLEDGE) {
  test(`knowledge: "${q}"`, () => {
    const a = kb.answerMessage(q);
    assert.notEqual(a.answer, FALLBACK, "fell back");
    assert.match(a.answer, expected);
    assert.ok(a.links.length >= 1 && a.links.length <= 3, `links: ${a.links.length}`);
  });
}

test("a follow-up question uses the earlier question", () => {
  const a = kb.answerMessage("and the 3-pack?", ["How much does a single test cost?"]);
  assert.match(a.answer, /3-pack|\$9\.99/);
});

test("every starter question gets a real answer with links, and is not small talk", () => {
  const starters = kb.starterQuestions();
  assert.ok(starters.length >= 5, "starters: " + starters.length);
  for (const s of starters) for (const q of s.questions) {
    assert.equal(reply(q), null, q);
    const a = kb.answerMessage(q);
    assert.notEqual(a.answer, FALLBACK, q);
    assert.ok(a.links.length >= 1, q);
  }
});

// -------------------------------------------------------------------------------------------------- fallback
for (const q of ["Who won the 2022 World Cup?", "What is the weather today?", "Write me a poem", "asdfgh qwerty", "????????", "😀😀😀", "what is the capital of France", "क्या टेस्ट मुफ्त है?", "'; DROP TABLE users; --", "<script>alert(1)</script>"]) {
  test(`fallback: "${q}"`, () => {
    const a = kb.answerMessage(q);
    assert.equal(a.answer, FALLBACK);
    assert.deepEqual(a.links, [{ label: "Contact Us", href: "/contact-us" }]);
  });
}

// -------------------------------------------------------------------------------------------------- safe links
test("safeHref refuses unsafe links", () => {
  for (const bad of ["javascript:alert(1)", "JaVaScRiPt:alert(1)", "data:text/html,x", "//evil.com", "https://evil.com", "http://localhost/x", "/\\evil.com", "/a\\b", "/%2F%2Fevil.com", "/%5Cevil", "/a b", "/a\nb", "/x?y=<script>", "", "   ", "pricing", "../etc", "/" + "a".repeat(400), null, undefined, 5, {}, ["/pricing"]]) {
    assert.equal(href.safeHref(bad as never), null, String(bad).slice(0, 30));
  }
});
test("safeHref accepts real internal links", () => {
  for (const ok of ["/", "/pricing", "/contact-us?topic=org", "/resources/help/can-i-retake", "/individuals/for-individuals/what-you-get-for-3-99", "/pricing#plans"]) assert.equal(href.safeHref(ok), ok);
});
test("safeHref can require that the page exists", () => {
  assert.equal(href.safeHref("/pricing", kb.knownPaths()), "/pricing");
  assert.equal(href.safeHref("/contact-us?topic=org", kb.knownPaths()), "/contact-us?topic=org");
  assert.equal(href.safeHref("/no-such-page", kb.knownPaths()), null);
});
test("safeLinks keeps at most 3 valid, distinct links", () => {
  const out = href.safeLinks([{ href: "/pricing", label: "Pricing" }, { href: "javascript:x", label: "Bad" }, { href: "/pricing", label: "Again" }, { href: "/contact-us", label: "Contact" }, { href: "/faq", label: "FAQ" }, { href: "/about", label: "About" }], undefined, 3);
  assert.deepEqual(out.map((l) => l.href), ["/pricing", "/contact-us", "/faq"]);
  assert.deepEqual(href.safeLinks("nope" as never), []);
});
test("every link in every answer is a real page", () => {
  for (const q of [...KNOWLEDGE.map((k) => k[0]), ...PRODUCT_QUESTIONS]) for (const l of kb.answerMessage(q).links) assert.ok(kb.knownPaths().has(l.href.split(/[?#]/)[0]) || l.href === "/contact-us", `${q} -> ${l.href}`);
});

// ------------------------------------------------------------------------------------ missing and bad files
function workDir(files: Record<string, string | "copy">) {
  const dir = mkdtempSync(join(tmpdir(), "ama-test-"));
  mkdirSync(join(dir, "knowledge-base"));
  for (const [name, content] of Object.entries(files)) {
    if (content === "copy") copyFileSync(join(root, "knowledge-base", name), join(dir, "knowledge-base", name));
    else writeFileSync(join(dir, "knowledge-base", name), content);
  }
  return dir;
}

test("a missing knowledge base does not crash: the fallback is returned", async () => {
  const dir = workDir({ "ama-small-talk.md": "copy" });
  try {
    const k = await load<Kb>("src/lib/ama-knowledge.ts", dir);
    assert.equal(k.knowledgeAvailable(), false);
    for (const q of ["What is MyIQChecker?", "hi", "price"]) {
      const a = k.answerMessage(q);
      assert.ok(a.answer.length > 0);
    }
    assert.equal(k.answerMessage("How much does it cost?").answer, FALLBACK);
    assert.deepEqual(k.starterQuestions(), []);
    assert.equal(k.search("price").length, 0);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test("a missing small-talk file does not crash: product questions still work", async () => {
  const dir = workDir({ "ama-knowledge-base.md": "copy" });
  try {
    const k = await load<Kb>("src/lib/ama-knowledge.ts", dir);
    const t = await load<Talk>("src/lib/ama-small-talk.ts", dir);
    assert.equal(t.smallTalkReply("hi"), null);
    assert.match(k.answerMessage("How much does a single test cost?").answer, /\$3\.99/);
    assert.ok(k.answerMessage("hi").answer.length > 0);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test("a malformed small-talk file does not crash", async () => {
  const dir = workDir({ "ama-knowledge-base.md": "copy", "ama-small-talk.md": "\u0000\u0001 garbage\n## \nTriggers-en:\nReply-xx: nope\n## Broken\nTriggers-en: | | |\n" });
  try {
    const t = await load<Talk>("src/lib/ama-small-talk.ts", dir);
    assert.equal(t.smallTalkReply("hi"), null);
    assert.equal(t.smallTalkReply(""), null);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test("a binary or empty knowledge base does not crash", async () => {
  for (const content of ["", "\u0000\u0001\u0002 not markdown", "# only a heading"]) {
    const dir = workDir({ "ama-knowledge-base.md": content, "ama-small-talk.md": "copy" });
    try {
      const k = await load<Kb>("src/lib/ama-knowledge.ts", dir);
      assert.equal(k.answerMessage("What is MyIQChecker?").answer, FALLBACK);
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  }
});

test("invalid links in the small-talk file are dropped, valid ones kept", async () => {
  const file = "# Test\n\n## Greetings\nTriggers-en: hi\nReply-en: Hello from the test.\nLinks: javascript:alert(1) = Bad | //evil.com = Evil | https://evil.com = Remote | /no-such-page = Missing | /contact-us = Contact Us | /pricing = Pricing\n";
  const dir = workDir({ "ama-knowledge-base.md": "copy", "ama-small-talk.md": file });
  try {
    const t = await load<Talk>("src/lib/ama-small-talk.ts", dir);
    const k = await load<Kb>("src/lib/ama-knowledge.ts", dir);
    const r = t.smallTalkReply("hi", k.knownPaths());
    assert.equal(r?.answer, "Hello from the test.");
    assert.deepEqual(r?.links.map((l) => l.href), ["/contact-us", "/pricing"]);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test("edited documents are picked up without a restart", async () => {
  const dir = workDir({ "ama-knowledge-base.md": "copy", "ama-small-talk.md": "## Greetings\nTriggers-en: hi\nReply-en: First reply.\n" });
  try {
    const t = await load<Talk>("src/lib/ama-small-talk.ts", dir);
    assert.equal(t.smallTalkReply("hi")?.answer, "First reply.");
    const file = join(dir, "knowledge-base", "ama-small-talk.md");
    writeFileSync(file, "## Greetings\nTriggers-en: hi\nReply-en: Second reply.\n");
    const later = new Date(Date.now() + 5000);
    utimesSync(file, later, later);
    assert.equal(t.smallTalkReply("hi")?.answer, "Second reply.");
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

// --------------------------------------------------------------------------------------------------- the API
test("API: every kind of reply is { ok, answer, links }", async () => {
  for (const q of ["Hi", "How much does a single test cost?", "Who won the 2022 World Cup?", "कैसे हो"]) {
    const { status, json } = await ask(q);
    assert.equal(status, 200);
    assert.equal(json.ok, true);
    assert.equal(typeof json.answer, "string");
    assert.ok(Array.isArray(json.links), q);
    assert.ok((json.links ?? []).length <= 3);
    for (const l of json.links ?? []) assert.equal(href.safeHref(l.href), l.href);
  }
});

test("API: a follow-up question keeps its context", async () => {
  const { json } = await post({ messages: [{ role: "user", content: "How much does a single test cost?" }, { role: "assistant", content: "..." }, { role: "user", content: "and the 3-pack?" }] });
  assert.match(json.answer ?? "", /3-pack|\$9\.99/);
});

test("API: bad input gets a friendly 400, never a crash", async () => {
  const cases: unknown[] = ["{oops", "null", "[]", {}, { messages: "hi" }, { messages: [] }, { messages: [null] }, { messages: [{ role: "user", content: 5 }] }, { messages: [{ role: "system", content: "x" }] }, { messages: [{ role: "user", content: "" }] }, { messages: [{ role: "user", content: "   " }] }, { messages: [{ role: "user", content: "a" }] }, { messages: [{ role: "user", content: "x".repeat(601) }] }, { messages: [{ role: "assistant", content: "hi" }] }, { messages: Array(13).fill({ role: "user", content: "price" }) }];
  for (const c of cases) {
    const { status, json } = await post(c);
    assert.equal(status, 400, JSON.stringify(c).slice(0, 60));
    assert.equal(json.ok, false);
    assert.doesNotMatch(json.error ?? "", /stack|undefined|TypeError|at |\/Users|C:\\/);
  }
});

test("API: a request from another website is refused", async () => {
  for (const origin of ["https://evil.example", "null", "abc"]) assert.equal((await post({ messages: [{ role: "user", content: "hi" }] }, { origin })).status, 403);
  assert.equal((await post({ messages: [{ role: "user", content: "hi" }] }, { origin: "http://localhost" })).status, 200);
});

test("API: a visitor who asks too fast is slowed down", async () => {
  const codes: number[] = [];
  for (let i = 0; i < 10; i++) codes.push((await post({ messages: [{ role: "user", content: "price" }] }, { "x-forwarded-for": "9.9.9.9" })).status);
  assert.ok(codes.includes(429), codes.join());
  assert.equal(codes[0], 200);
});

test("API: GET returns only the starter questions", async () => {
  const res = route.GET();
  const json = (await res.json()) as { ok: boolean; starters: { category: string; questions: string[] }[] };
  assert.equal(json.ok, true);
  assert.ok(json.starters.length >= 5);
  assert.deepEqual(Object.keys(json).sort(), ["ok", "starters"]);
  const text = JSON.stringify(json);
  assert.ok(text.length < 4000, "GET must not return knowledge base text");
  assert.doesNotMatch(text, /knowledge-base|\.md|C:\\|\/Users/);
});

test("API: AI mode still answers small talk without an AI key, and reports a missing key kindly", async () => {
  const keep = { ai: process.env.AMA_AI, a: process.env.ANTHROPIC_API_KEY, g: process.env.AI_GATEWAY_API_KEY, o: process.env.VERCEL_OIDC_TOKEN };
  process.env.AMA_AI = "on";
  delete process.env.ANTHROPIC_API_KEY; delete process.env.AI_GATEWAY_API_KEY; delete process.env.VERCEL_OIDC_TOKEN;
  try {
    const hi = await ask("Hi");
    assert.equal(hi.status, 200);
    assert.match(hi.json.answer ?? "", /^Hi!/);
    const q = await ask("How much does a single test cost?");
    assert.equal(q.status, 503);
    assert.equal(q.json.ok, false);
    assert.doesNotMatch(q.json.error ?? "", /key|token|sk-|env/i);
  } finally {
    for (const [k, v] of [["AMA_AI", keep.ai], ["ANTHROPIC_API_KEY", keep.a], ["AI_GATEWAY_API_KEY", keep.g], ["VERCEL_OIDC_TOKEN", keep.o]] as const) { if (v === undefined) delete process.env[k]; else process.env[k] = v; }
  }
});

// ------------------------------------------------------------------------------------------ nothing is public
test("the documents are not served: no copy under public/, no download route, no download link", () => {
  const names = /ama-(knowledge-base|small-talk)|website-knowledge-base/i;
  const walk = (dir: string): string[] => (existsSync(dir) ? readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)])) : []);
  assert.deepEqual(walk(join(root, "public")).filter((f) => /\.md$/i.test(f) || names.test(f)), []);
  assert.equal(existsSync(join(root, "public", "docs")), false);
  assert.equal(existsSync(join(root, "public", "downloads")), false);
  // Pages and components never mention the documents; only the server-side loaders and the build files do
  const site = walk(join(root, "src")).filter((f) => /\.(tsx?|css)$/.test(f) && !/[\\/]lib[\\/]ama-/.test(f) && !/[\\/]api[\\/]ama[\\/]/.test(f));
  for (const f of site) assert.doesNotMatch(readFileSync(f, "utf8"), /ama-knowledge-base|ama-small-talk|\/downloads\/ama|website-knowledge-base/, f);
  const widget = readFileSync(join(root, "src/components/ama/ama-widget.tsx"), "utf8");
  assert.doesNotMatch(widget, /\bdownload\b/i);
  assert.doesNotMatch(readFileSync(join(root, "src/components/footer.tsx"), "utf8"), /knowledge/i);
});

test("no secret is read by browser code", () => {
  const widget = readFileSync(join(root, "src/components/ama/ama-widget.tsx"), "utf8");
  assert.doesNotMatch(widget, /process\.env|API_KEY|ANTHROPIC|OIDC/);
  assert.match(readFileSync(join(root, "src/lib/ama-knowledge.ts"), "utf8"), /^import "server-only";/);
  assert.match(readFileSync(join(root, "src/lib/ama-small-talk.ts"), "utf8"), /^import "server-only";/);
});

// ------------------------------------------------------------------------------------------------ follow-ups
test("follow-up suggestions: at most 3, none already asked, none about the page just shown", () => {
  const first = kb.answerMessage("What is MyIQChecker?");
  const next = kb.suggestFollowUps(["What is MyIQChecker?"], first.links);
  assert.ok(next.length >= 1 && next.length <= 3, String(next.length));
  assert.ok(!next.map((q) => q.toLowerCase()).includes("what is myiqchecker?"));
  assert.equal(new Set(next).size, next.length);
  for (const q of next) assert.notEqual(kb.answerMessage(q).answer, FALLBACK, q);
});

test("follow-up suggestions: the same topic comes first, and asked questions are never repeated", () => {
  const price = kb.answerMessage("How much does a single test cost?");
  const next = kb.suggestFollowUps(["How much does a single test cost?"], price.links);
  assert.ok(next.some((q) => /refund/i.test(q)), next.join(" | "));
  const asked = kb.starterQuestions().flatMap((s) => s.questions);
  assert.deepEqual(kb.suggestFollowUps(asked, []), []);
});

test("follow-up suggestions: small talk gets starter questions too", () => {
  const greeting = kb.answerMessage("hi");
  assert.ok(kb.suggestFollowUps(["hi"], greeting.links).length >= 1);
});

test("API: every reply carries up to 3 suggestions", async () => {
  for (const q of ["Hi", "How much does a single test cost?", "Who won the 2022 World Cup?"]) {
    const { json } = await ask(q);
    const s = (json as { suggestions?: string[] }).suggestions;
    assert.ok(Array.isArray(s) && s.length >= 1 && s.length <= 3, q);
    assert.ok(s.every((x) => typeof x === "string" && x.toLowerCase() !== q.toLowerCase()));
  }
});
