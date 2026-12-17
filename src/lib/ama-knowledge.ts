import "server-only";
import { readFileSync, statSync } from "node:fs";
import { join } from "node:path";

/**
 * Search over this website's knowledge base (knowledge-base/website-knowledge-base.md).
 * The Markdown file is the only source: it is split into small passages and ranked with BM25.
 * Nothing here knows anything about the business, so another website only needs its own file.
 */
export const KB_FILE = join(process.cwd(), "knowledge-base", "website-knowledge-base.md");

type Chunk = { title: string; path: string; boost: number; text: string; tf: Map<string, number>; len: number };
type Index = { chunks: Chunk[]; pages: Map<string, string>; df: Map<string, number>; avg: number; site: string };

const STOP = new Set("a an and are as at be but by can do does did for from has have how i if in is it its me my of on or our so that the their them there these they this to us was we what when where which who why will with you your about tell please much many any some get got am im ive us".split(" "));

function tokens(s: string): string[] {
  return (s.toLowerCase().match(/[\p{L}\p{N}$][\p{L}\p{N}.$'-]*/gu) ?? [])
    .map((t) => t.replace(/^[.'-]+|[.'-]+$/g, ""))
    .filter((t) => t && !STOP.has(t))
    .map((t) => (t.length > 4 ? t.replace(/(ing|ed|es|s|e)$/, "") : t));
}

// Everyday wording that means the same thing on any website, so "how much does it cost" finds pages that say "price"
const SYNONYMS: Record<string, string[]> = { cost: ["price"], costs: ["price"], pay: ["price", "payment"], charge: ["price"], fee: ["price"], fees: ["price"], expensive: ["price"], cheap: ["price"], money: ["price", "refund"], email: ["contact"], reach: ["contact"], phone: ["contact"], help: ["support"], long: ["minutes", "time"], duration: ["minutes", "time"], hours: ["hours"], safe: ["privacy", "security"], data: ["privacy"], rupees: ["price", "inr"], rupee: ["price", "inr"], dollars: ["price"], euros: ["price", "eur"], pounds: ["price", "gbp"] };

const MAX_CHUNK = 1600;

function build(md: string): Index {
  const chunks: Chunk[] = [];
  const pages = new Map<string, string>(); // whole pages, including lines too short to rank
  for (const page of md.split(/\n(?=## )/).slice(1)) {
    const title = page.match(/^## (.+)/)?.[1].trim() ?? "";
    const path = page.match(/^Path: (.+)$/m)?.[1].trim() ?? "";
    const body = page.replace(/^## .+\n/, "").replace(/^Path:.*\n/m, "").trim();
    if (path && !pages.has(path)) pages.set(path, body);
    const parts: string[] = [];
    for (const sec of body.split(/\n(?=### )/)) {
      let cur = "";
      for (const para of sec.split(/\n\n+/)) {
        if (cur && cur.length + para.length > MAX_CHUNK) { parts.push(cur); cur = ""; }
        cur += (cur ? "\n\n" : "") + para;
      }
      if (cur.trim()) parts.push(cur);
    }
    for (const p of parts) {
      // A lone headline or a list of links says nothing, and short passages would otherwise rank too high
      if (!REPLIES_TITLE.test(title) && !statements(p).length) continue;
      const tf = new Map<string, number>();
      // The page title and address count triple so a question about a topic finds that topic's own page
      const head = [...new Set(tokens(`${title} ${path.replace(/[/-]/g, " ")}`))];
      for (const t of [...head, ...head, ...head, ...tokens(p)]) tf.set(t, (tf.get(t) ?? 0) + 1);
      // A passage that states an amount of money is about prices, whatever words it uses
      if (/[$€£₹]\s?\d|\b(USD|INR|GBP|EUR|AED|SGD)\s?\d/.test(p)) tf.set("price", (tf.get("price") ?? 0) + 3);
      let len = 0;
      for (const v of tf.values()) len += v;
      chunks.push({ title, path, boost: path.split("/").filter(Boolean).length <= 1 ? 1.3 : 1, text: p, tf, len });
    }
  }
  const df = new Map<string, number>();
  for (const c of chunks) for (const t of c.tf.keys()) df.set(t, (df.get(t) ?? 0) + 1);
  // The site's own name, from the document heading "# <name> website knowledge base"
  const site = (md.match(/^# (.+?) website knowledge base/m)?.[1] ?? "").toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");
  return { chunks, pages, df, avg: chunks.reduce((n, c) => n + c.len, 0) / Math.max(1, chunks.length), site };
}

let cache: { mtime: number; index: Index } | null = null;
function index(): Index {
  // Re-read only when the file changes, so editing the knowledge base needs no code change
  const mtime = statSync(KB_FILE).mtimeMs;
  if (!cache || cache.mtime !== mtime) cache = { mtime, index: build(readFileSync(KB_FILE, "utf8").replace(/\r\n/g, "\n")) };
  return cache.index;
}

export type Passage = { title: string; path: string; text: string; coverage: number };

/** Each word of the question with its everyday synonyms: a passage "covers" a word if it has any of them. */
function wordGroups(question: string): string[][] {
  return (question.toLowerCase().match(/[\p{L}\p{N}$][\p{L}\p{N}.$'-]*/gu) ?? [])
    .map((w) => [...tokens(w), ...tokens((SYNONYMS[w] ?? []).join(" "))])
    .filter((g) => g.length);
}

/** The passages most relevant to the question; earlier questions in the chat count for less. */
export function search(question: string, earlier: string[] = [], limit = 14, maxChars = 24000): Passage[] {
  const { chunks, df, avg } = index();
  const N = chunks.length;
  const q = new Map<string, number>();
  for (const w of question.toLowerCase().match(/[\p{L}]+/gu) ?? []) for (const t of tokens((SYNONYMS[w] ?? []).join(" "))) q.set(t, Math.max(q.get(t) ?? 0, 0.6));
  for (const t of tokens(question)) q.set(t, (q.get(t) ?? 0) + 1);
  earlier.slice(-2).forEach((e) => { for (const t of tokens(e)) if (!q.has(t)) q.set(t, 0.35); });
  const groups = wordGroups(question);
  const scored = chunks.map((c) => {
    let score = 0;
    for (const [t, w] of q) {
      const f = c.tf.get(t);
      if (!f) continue;
      const idf = Math.log(1 + (N - (df.get(t) ?? 0) + 0.5) / ((df.get(t) ?? 0) + 0.5));
      score += w * idf * ((f * 2.2) / (f + 1.2 * (0.25 + (0.75 * c.len) / avg)));
    }
    const coverage = groups.length ? groups.filter((g) => g.some((t) => c.tf.has(t))).length / groups.length : 0;
    return { c, score: score * c.boost, coverage };
  });
  scored.sort((a, b) => b.score - a.score);
  const out: Passage[] = [];
  let size = 0;
  for (const { c, score, coverage } of scored) {
    if (score <= 0 || out.length >= limit) break;
    if (size + c.text.length > maxChars) continue;
    size += c.text.length;
    out.push({ title: c.title, path: c.path, text: c.text, coverage });
  }
  return out;
}

export const NOT_FOUND = "Please [contact us](/contact) and our team will help you with this.";

const REPLIES_TITLE = /^greetings and small talk$/i;

/** Lower case, no punctuation, repeated letters collapsed, so "Hiii!!" reads as "hi". */
const plain = (s: string) => s.toLowerCase().replace(/[^\p{L}\p{M}\p{N}\s]/gu, "").replace(/(\p{L})\1+/gu, "$1").replace(/\s+/g, " ").trim();

/** Greetings, thanks and the like: the document writes them as "Label (phrase, phrase):" then the reply. */
function smallTalk(question: string): string | null {
  const q = plain(question);
  if (!q) return null;
  const size = q.split(" ").length;
  let best: { length: number; reply: string } | null = null;
  for (const chunk of index().chunks) {
    if (!REPLIES_TITLE.test(chunk.title)) continue;
    for (const block of chunk.text.split(/\n\n+/)) {
      const m = block.match(/^[^\n(]*\(([^)]*)\):\n([\s\S]+)$/);
      if (!m || /^answer not available/i.test(block)) continue;
      for (const phrase of m[1].split(",").map(plain).filter(Boolean)) {
        const words = phrase.split(" ").length;
        // The message is the phrase, plus at most two more words ("thank you so much")
        if ((q === phrase || q.startsWith(phrase + " ")) && size <= words + 2 && (!best || phrase.length > best.length)) best = { length: phrase.length, reply: m[2].trim() };
      }
    }
  }
  return best?.reply ?? null;
}

/**
 * The readable statements of a passage. Menus, link lists and headings are dropped, and an FAQ question
 * is joined to its answer: the question helps matching, only the answer is shown.
 */
function statements(passage: string): { match: string; show: string }[] {
  const lines = passage
    .split(/\n+/)
    .map((x) => x.replace(/^[-*#]+\s+/, "").replace(/\+$/, "").replace(/(\.[a-z]{2,4})(?=[A-Z][a-z])/g, "$1: ").trim())
    .map((x) => x.replace(/^\d{1,2}(?=[A-Z][a-z])/, "").trim()) // "1Open the app" is step 1
    .filter((x) => x && !x.includes("]("));
  const out: { match: string; show: string }[] = [];
  let asked = "";
  for (const line of lines) {
    if (line.endsWith("?")) { asked = line; continue; }
    // A heading: short, no closing punctuation, no price or address
    if (line.length < 60 && !/[.!:]$|[$€£₹@]/.test(line)) continue;
    const parts = line.split(/(?<=[.!?])\s+(?=[A-Z$])/).filter((x) => x.length > 12 && !x.endsWith("?"));
    for (const part of parts) out.push({ match: `${asked} ${part}`, show: part });
    asked = "";
  }
  return out;
}

const pageText = (path: string) => index().pages.get(path) ?? "";
const readMore = (body: string, link: string, path: string) => `${body}\n\nRead more: [${link}](${path})`;
const first = (page: string, n: number) => statements(page).slice(0, n).map((s) => s.show).join(" ");
const numbered = (text: string) => [...text.matchAll(/^- \d{1,2}(.+)$/gm)].map((m, i) => `${i + 1}. ${m[1].trim()}`).join("\n");

/** Installing an app: the Download page's opening line and every step after it (skipped if there is no such page). */
function installAnswer(question: string): string | null {
  if (!/\b(install|download)/i.test(question) || !/\b(app|apk|android)\b/i.test(question)) return null;
  const page = pageText("/download");
  const steps = numbered(page);
  return steps ? readMore(`${first(page, 2)}\n\nAfter installing:\n${steps}`, "Download", "/download") : null;
}

// Words that only phrase a broad question. What is left over names the topic.
const FILLER = new Set("a about am an and any are can could detail details do does explain for get give have how i in info information is it know me more much my of offer offers on our overview platform please provide tell the there this to us want we what which who work works you your".split(" "));

/** "How do I ...?": the numbered steps under the matching "How to ..." heading of a /features/ page. */
function stepsAnswer(question: string): string | null {
  if (!/\bhow (to|do|can)\b/i.test(question)) return null;
  const key = (s: string) => tokens(s).filter((t) => !FILLER.has(t)).sort().join(" ");
  const asked = key(question);
  for (const [path, page] of index().pages) {
    if (!path.startsWith("/features/")) continue;
    for (const section of page.split(/\n(?=### )/)) {
      const heading = section.match(/^### How to (.+)/)?.[1];
      if (!heading || key(heading) !== asked) continue;
      const steps = numbered(section);
      if (steps) return readMore(`To ${heading}:\n${steps}`, "Full guide", path);
    }
  }
  return null;
}

/** `key` words name the topic; `also` words may accompany them. */
type Topic = { key: string; also: string; path: string; link: string; body: (page: string) => string };

/**
 * Broad questions ("what does it cost", "how do I contact you") are answered from the page written for them,
 * because keyword ranking tends to land on a passing mention elsewhere. The text still comes from the document.
 */
const TOPICS: Topic[] = [
  {
    key: "price prices pricing cost costs plan plans charge charges fee fees trial free subscription",
    also: "single test pack 3 individual individuals is",
    path: "/pricing",
    link: "Pricing",
    // One line per plan: its "###" name and the first two lines under it (the amounts)
    body: (p) =>
      p
        .split(/\n(?=### )/)
        .map((section) => {
          const [name, ...lines] = section.split("\n").filter((l) => l.trim() && !l.includes("]("));
          const lead = lines.slice(0, 2).join("; ");
          return name.startsWith("### ") && /\bfree\b|[$€£₹]\s?\d|\bquote\b/i.test(lead) ? `- ${name.slice(4)}: ${lead}` : "";
        })
        .filter(Boolean)
        .join("\n"),
  },
  {
    key: "contact reach email call talk support sales",
    also: "team",
    path: "/contact",
    link: "Contact Us",
    body: (p) => {
      const email = p.match(/[\w.+-]+@[\w-]+\.(com|in|org|net|io)/)?.[0];
      return [email && `Email us at ${email}.`, statements(p).find((s) => /reply|response/i.test(s.show))?.show].filter(Boolean).join(" ");
    },
  },
  {
    key: "report reports",
    also: "sample full pdf 10 page contains included inside",
    path: "/individuals/results/sample-report",
    link: "Sample Report",
    body: (p) => {
      const parts = [...p.split("### 10-page report")[0].matchAll(/^### (.+)$/gm)].map((m) => `- ${m[1]}`);
      const all = parts.length ? parts : [...p.matchAll(/^### (?!10-page)(.+)$/gm)].slice(0, 6).map((m) => `- ${m[1]}`);
      return all.length ? `${first(p, 1)}\n${all.join("\n")}` : "";
    },
  },
  {
    key: "organization organizations company companies hiring recruiters employers",
    also: "teams",
    path: "/organizations/for-organizations",
    link: "For Organizations",
    body: (p) => first(p, 3),
  },
];

/** Letter edits between two words, a swapped pair counting as one. */
function distance(a: string, b: string): number {
  const d = Array.from({ length: a.length + 1 }, (_, i) => Array.from({ length: b.length + 1 }, (_, j) => i || j));
  for (let i = 1; i <= a.length; i++)
    for (let j = 1; j <= b.length; j++) {
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
    }
  return d[a.length][b.length];
}

// How people ask what something is, and words that point at this website without naming it
const ASKING = "what whats is are this that it explain tell me us about can could you u please pls the a an of give info information detail details more who do does i want to know describe define introduce introduction overview".split(" ");
const SUBJECT = "this that it you your website site webpage company platform business app service".split(" ");

/** "What is this?", "explain <name>": answered from the About page, typos in the question or the name included. */
function aboutAnswer(question: string): string | null {
  const words = question.toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? [];
  const rest = words.filter((w) => !SUBJECT.includes(w) && !ASKING.some((a) => a === w || (w.length >= 4 && a.length >= 4 && distance(w, a) <= 1)));
  const { site, pages } = index();
  const name = rest.join("");
  // The name as typed may be split ("my iq checker"), misspelt, or lack a leading "my"
  const named = !!name && [site, site.replace(/^my/, "")].some((n) => n.length > 3 && distance(name, n) <= (n.length > 7 ? 2 : 1));
  const pointed = !rest.length && words.length > 1 && words.some((w) => SUBJECT.includes(w));
  if (!named && !pointed) return null;
  const about = [...pages.keys()].find((p) => /\/about$/.test(p));
  const body = about && statements(pageText(about)).slice(0, 3).map((x) => x.show).join("\n");
  return about && body ? readMore(body, "About Us", about) : null;
}

function topicAnswer(question: string): string | null {
  const rest = (question.toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? []).filter((w) => !FILLER.has(w));
  if (!rest.length) return null;
  const topic = TOPICS.find((t) => {
    const key = t.key.split(" ");
    return rest.some((w) => key.includes(w)) && rest.every((w) => key.includes(w) || t.also.split(" ").includes(w));
  });
  const body = topic?.body(pageText(topic.path));
  return topic && body ? readMore(body, topic.link, topic.path) : null;
}

/**
 * Answers from the knowledge base document alone, with no AI: picks the passage whose statements best match
 * the question, shows those statements and names the page. Every word of the reply comes from the document.
 */
export function answerFromDoc(question: string, earlier: string[] = []): string {
  const talk = smallTalk(question);
  if (talk) return talk;
  const about = aboutAnswer(question);
  if (about) return about;
  const broad = installAnswer(question) ?? stepsAnswer(question) ?? topicAnswer(question);
  if (broad) return broad;

  // "How long" asks for a duration; the word "long" itself would match unrelated text ("a long weekend")
  const asked = question.replace(/\bhow long\b/i, "duration");
  const groups = wordGroups(asked);
  if (!groups.length) return NOT_FOUND;

  const found = search(asked, earlier, 80, 120000).filter((f) => !REPLIES_TITLE.test(f.title) && f.path !== "/");
  // "How many", "how long": the statement that gives a number is the answer
  const wantsNumber = /\bhow (many|long)\b/i.test(question);
  const wantsPrice = groups.some((g) => g.includes("price"));
  const candidates = found
    .filter((f) => f.coverage >= 0.6)
    .map((f, rank) => {
      const titleWords = new Set(tokens(f.title));
      const scored = statements(f.text).map((st, i) => {
        const have = new Set(tokens(st.match));
        const hits = groups.filter((g) => g.some((t) => have.has(t))).length;
        const money = wantsPrice && /[$€£₹]\s?\d/.test(st.show) ? 4 : 0;
        const number = wantsNumber && hits && /\d+\s?(-\s?)?(question|minute|second|hour|day|page|test)/i.test(st.show) ? 4 : 0;
        return { ...st, i, score: hits + money + number };
      });
      const top = scored.filter((r) => r.score > 0).sort((a, b) => b.score - a.score || a.i - b.i).slice(0, 3);
      const inTitle = groups.filter((g) => g.some((t) => titleWords.has(t))).length;
      // Best sentence first, then whether the page is about the topic, then search order
      return { f, top, score: (top[0]?.score ?? 0) * 3 + inTitle * 2 - rank * 0.25 };
    })
    .filter((c) => c.top.length)
    .sort((a, b) => b.score - a.score);
  // A price question is answered with an amount whenever the document has one
  const priced = wantsPrice ? candidates.filter((c) => c.top.some((r) => /[$€£₹]\s?\d/.test(r.show))) : [];
  const best = priced[0] ?? candidates[0];
  if (!best) return NOT_FOUND;

  let body = "";
  for (const r of best.top.sort((a, b) => a.i - b.i)) if ((body + r.show).length < 700 && !body.includes(r.show)) body += (body ? "\n" : "") + r.show;
  if (!body) return NOT_FOUND;
  const pages = [...new Map(candidates.filter((c) => c.f.path).map((c) => [c.f.path, c.f.title])).entries()].slice(0, 2);
  return `${body}\n\nRead more: ${pages.map(([path, title]) => `[${title}](${path})`).join(" · ")}`;
}
