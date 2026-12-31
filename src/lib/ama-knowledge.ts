import "server-only";
import { readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { safeLinks, type AmaLink } from "./safe-href";
import { smallTalkReply } from "./ama-small-talk";

/**
 * Search over this website's knowledge base (knowledge-base/ama-knowledge-base.md, server only, never served).
 * The Markdown file is the only source. Its numbered sections give the assistant its fallback reply, its synonyms
 * and its starter questions; its "## " entries are split into small passages and ranked with BM25.
 * Nothing here knows anything about the business, so another website only needs its own file.
 */
export const KB_FILE = join(process.cwd(), "knowledge-base", "ama-knowledge-base.md");

export type Answer = { answer: string; links: AmaLink[] };
export type Starter = { category: string; questions: string[] };

type Chunk = { title: string; path: string; boost: number; text: string; tf: Map<string, number>; len: number };
type Index = {
  chunks: Chunk[];
  pages: Map<string, string>; // the full text of each page, by path
  titles: Map<string, string>; // the name of each page, by path
  known: Set<string>; // every real page path
  df: Map<string, number>;
  avg: number;
  site: string;
  synonyms: Map<string, string>; // word -> search terms to add
  fallback: string;
  starters: { category: string; items: { question: string; path: string }[] }[];
};

const DEFAULT_FALLBACK = "Please [contact us](/contact-us) and our team will help you with this.";

const STOP = new Set("a an and are as at be but by can do does did for from has have how i if in is it its me my of on or our so that the their them there these they this to us was we what when where which who why will with you your about tell please much many any some get got am im ive us".split(" "));

const WORD = /[\p{L}\p{N}$][\p{L}\p{M}\p{N}.$'-]*/gu;

function tokens(s: string): string[] {
  return (s.toLowerCase().match(WORD) ?? [])
    .map((t) => t.replace(/^[.'-]+|[.'-]+$/g, ""))
    .filter((t) => t && !STOP.has(t))
    .map((t) => (t.length > 4 ? t.replace(/(ing|ed|es|s|e)$/, "") : t));
}

// Everyday wording that means the same thing on any website, so "how much does it cost" finds pages that say "price".
// The knowledge base adds its own groups in section 11.
const SYNONYMS: Record<string, string[]> = { cost: ["price"], costs: ["price"], pay: ["price", "payment"], charge: ["price"], fee: ["price"], fees: ["price"], expensive: ["price"], cheap: ["price"], money: ["price", "refund"], email: ["contact"], reach: ["contact"], phone: ["contact"], help: ["support"], long: ["minutes", "time"], duration: ["minutes", "time"], hours: ["hours"], safe: ["privacy", "security"], data: ["privacy"], rupees: ["price", "inr"], rupee: ["price", "inr"], dollars: ["price"], euros: ["price", "eur"], pounds: ["price", "gbp"] };

const MAX_CHUNK = 1600;

function section(md: string, number: number): string {
  return md.match(new RegExp(`^# ${number}\\. .*\\n([\\s\\S]*?)(?=^# |(?![\\s\\S]))`, "m"))?.[1] ?? "";
}

function build(md: string): Index {
  const chunks: Chunk[] = [];
  const pages = new Map<string, string>();
  const titles = new Map<string, string>();
  const known = new Set<string>();
  let source = false; // the "Source page text" section holds each page whole
  for (const piece of md.split(/\n(?=#{1,2} )/)) {
    if (!piece.startsWith("## ")) {
      source = /^# \d+\. Source page text/i.test(piece);
      continue;
    }
    const title = piece.match(/^## (.+)/)?.[1].trim() ?? "";
    const path = piece.match(/^Path: (.+)$/m)?.[1].trim() ?? "";
    const body = piece.replace(/^## .+\n/, "").replace(/^Path:.*\n/m, "").trim();
    if (path) known.add(path);
    if (path && source && !pages.has(path)) { pages.set(path, body); titles.set(path, title); }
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
      if (!statements(p).length) continue;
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

  // Section 11: "- Topic (terms to add): words people use"
  const synonyms = new Map<string, string>();
  for (const m of section(md, 11).matchAll(/^- [^(\n]*\(([^)]*)\):\s*(.+)$/gm)) for (const w of m[2].split(",")) if (w.trim() && !w.includes(" ")) synonyms.set(w.trim().toLowerCase(), m[1]);

  // Section 12: "### Category" then "- question | /page" lines
  const starters: Index["starters"] = [];
  for (const block of section(md, 12).split(/\n(?=### )/)) {
    const category = block.match(/^### (.+)/)?.[1].trim();
    const items = [...block.matchAll(/^- (.+)$/gm)].map((m) => { const [question, path = ""] = m[1].split(" | "); return { question: question.trim(), path: path.trim() }; });
    if (category && items.length) starters.push({ category, items });
  }

  return {
    chunks,
    pages,
    titles,
    known,
    df,
    avg: chunks.reduce((n, c) => n + c.len, 0) / Math.max(1, chunks.length),
    site: (md.match(/^# (.+?) (?:AMA|website) knowledge base/m)?.[1] ?? "").toLowerCase().replace(/[^\p{L}\p{N}]/gu, ""),
    synonyms,
    fallback: section(md, 10).match(/^Fallback reply:\s*(.+)$/m)?.[1].trim() || DEFAULT_FALLBACK,
    starters,
  };
}

const EMPTY: Index = { chunks: [], pages: new Map(), titles: new Map(), known: new Set(), df: new Map(), avg: 1, site: "", synonyms: new Map(), fallback: DEFAULT_FALLBACK, starters: [] };
let cache: { mtime: number; index: Index } | null = null;
let warned = false;

/** The parsed knowledge base. A missing or unreadable file gives an empty one, so the API still answers. */
function index(): Index {
  try {
    // Re-read only when the file changes, so editing the knowledge base needs no code change
    const mtime = statSync(KB_FILE).mtimeMs;
    if (!cache || cache.mtime !== mtime) cache = { mtime, index: build(readFileSync(KB_FILE, "utf8").replace(/\r\n/g, "\n")) };
    warned = false;
    return cache.index;
  } catch {
    if (!warned) console.error("AMA: knowledge base could not be read");
    warned = true;
    cache = null;
    return EMPTY;
  }
}

/** True when the knowledge base file was read and has content. */
export const knowledgeAvailable = () => index().chunks.length > 0;
/** Real page paths of this website, from the knowledge base. */
export const knownPaths = (): ReadonlySet<string> => index().known;
/** Suggested questions by category, for a fresh chat. */
export const starterQuestions = (): Starter[] => index().starters.map((s) => ({ category: s.category, questions: s.items.map((i) => i.question) }));

const plainQuestion = (q: string) => q.toLowerCase().replace(/[^\p{L}\p{N}\s]/gu, "").replace(/\s+/g, " ").trim();

/**
 * Up to `max` questions to offer next: none already asked, none about a page the answer just linked, those of
 * the same topic first, then one from each other topic in turn.
 */
export function suggestFollowUps(asked: string[], links: AmaLink[] = [], max = 3): string[] {
  const done = new Set(asked.map(plainQuestion));
  const shown = new Set(links.map((l) => l.href.split(/[?#]/)[0]));
  const topics = index().starters.map((s) => ({ ...s, items: s.items.filter((i) => !done.has(plainQuestion(i.question)) && !shown.has(i.path)) }));
  const home = index().starters.findIndex((s) => s.items.some((i) => shown.has(i.path)));
  const order = home >= 0 ? [topics[home], ...topics.filter((_, i) => i !== home)] : topics;
  const out: string[] = [];
  for (let round = 0; out.length < max; round++) {
    let any = false;
    for (const t of order) {
      if (t.items[round]) { any = true; if (out.length < max) out.push(t.items[round].question); }
    }
    if (!any) break;
  }
  return out;
}

const synonymsOf = (w: string): string[] => [...(SYNONYMS[w] ?? []), ...tokens(index().synonyms.get(w) ?? "")];

export type Passage = { title: string; path: string; text: string; coverage: number };

/** Each word of the question with its everyday synonyms: a passage "covers" a word if it has any of them. */
function wordGroups(question: string): string[][] {
  return (question.toLowerCase().match(WORD) ?? []).map((w) => [...tokens(w), ...synonymsOf(w)]).filter((g) => g.length);
}

/** The passages most relevant to the question; earlier questions in the chat count for less. */
export function search(question: string, earlier: string[] = [], limit = 14, maxChars = 24000): Passage[] {
  const { chunks, df, avg } = index();
  const N = chunks.length;
  const q = new Map<string, number>();
  for (const w of question.toLowerCase().match(/[\p{L}\p{M}]+/gu) ?? []) for (const t of synonymsOf(w)) q.set(t, Math.max(q.get(t) ?? 0, 0.6));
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

/** Text with [label](/page) links turned into plain text plus a list of valid links (at most 3). */
export function splitLinks(markdown: string): Answer {
  const found: AmaLink[] = [];
  const answer = markdown
    .replace(/\[([^\]]+)\]\(([^)\s]*)\)/g, (_, label: string, href: string) => { found.push({ label, href }); return label; })
    .replace(/\*\*/g, "")
    .trim();
  return { answer, links: safeLinks(found, index().known.size ? index().known : undefined) };
}

/** The reply when the document has no answer: the fallback line of section 10, linked to the Contact page. */
export function notFound(): Answer {
  const { answer, links } = splitLinks(index().fallback);
  return { answer, links: [{ label: "Contact Us", href: links[0]?.href ?? "/contact-us" }] };
}

/** The readable statements of a passage. Menus, link lists and headings are dropped, and an FAQ question
 *  is joined to its answer: the question helps matching, only the answer is shown. */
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
/** An answer with up to three links to real pages. */
function ans(body: string, ...pages: [path: string, label: string][]): Answer {
  // A link is labelled with the name of the page it opens
  const { known, titles } = index();
  return { answer: body, links: safeLinks(pages.map(([href, label]) => ({ href, label: titles.get(href) ?? label })), known) };
}
const first = (page: string, n: number) => statements(page).slice(0, n).map((s) => s.show).join(" ");
const numbered = (text: string) => [...text.matchAll(/^- \d{1,2}(.+)$/gm)].map((m, i) => `${i + 1}. ${m[1].trim()}`).join("\n");

/** Installing an app: the Download page's opening line and every step after it (skipped if there is no such page). */
function installAnswer(question: string): Answer | null {
  if (!/\b(install|download)/i.test(question) || !/\b(app|apk|android)\b/i.test(question)) return null;
  const page = pageText("/download");
  const steps = numbered(page);
  return steps ? ans(`${first(page, 2)}\n\nAfter installing:\n${steps}`, ["/download", "Download"]) : null;
}

// Words that only phrase a broad question. What is left over names the topic.
const FILLER = new Set("a about am an and any are can could detail details do does explain for get give have how i in info information is it know me more much my of offer offers on our overview platform please provide tell the there this to us want we what which who work works you your help understand show describe list see find need looking like would with into regarding".split(" "));

/** "How do I ...?": the numbered steps under the matching "How to ..." heading of a /features/ page. */
function stepsAnswer(question: string): Answer | null {
  if (!/\bhow (to|do|can)\b/i.test(question)) return null;
  const key = (s: string) => tokens(s).filter((t) => !FILLER.has(t)).sort().join(" ");
  const asked = key(question);
  for (const [path, page] of index().pages) {
    if (!path.startsWith("/features/")) continue;
    for (const sec of page.split(/\n(?=### )/)) {
      const heading = sec.match(/^### How to (.+)/)?.[1];
      if (!heading || key(heading) !== asked) continue;
      const steps = numbered(sec);
      if (steps) return ans(`To ${heading}:\n${steps}`, [path, "Full guide"]);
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
        .map((sec) => {
          const [name, ...lines] = sec.split("\n").filter((l) => l.trim() && !l.includes("]("));
          const lead = lines.slice(0, 2).join("; ");
          return name.startsWith("### ") && /\bfree\b|[$€£₹]\s?\d|\bquote\b/i.test(lead) ? `- ${name.slice(4)}: ${lead}` : "";
        })
        .filter(Boolean)
        .join("\n"),
  },
  {
    key: "contact reach email call talk support sales",
    also: "team",
    path: "/contact-us",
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
function aboutAnswer(question: string): Answer | null {
  const words = question.toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? [];
  const rest = words.filter((w) => !SUBJECT.includes(w) && !ASKING.some((a) => a === w || (w.length >= 4 && a.length >= 4 && distance(w, a) <= 1)));
  const { site, pages } = index();
  const name = rest.join("");
  // The name as typed may be split ("my iq checker"), misspelt, or lack a leading "my"
  const named = !!name && [site, site.replace(/^my/, "")].some((n) => n.length > 3 && distance(name, n) <= (n.length > 7 ? 2 : 1));
  const pointed = !rest.length && words.length > 1 && words.some((w) => SUBJECT.includes(w));
  if (!named && !pointed) return null;
  const about = [...pages.keys()].find((p) => /\/about(-us)?$/.test(p));
  const body = about && statements(pageText(about)).slice(0, 3).map((x) => x.show).join("\n");
  return about && body ? ans(body, [about, "About Us"]) : null;
}

function topicAnswer(question: string): Answer | null {
  const rest = (question.toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? []).filter((w) => !FILLER.has(w));
  if (!rest.length) return null;
  const topic = TOPICS.find((t) => {
    const key = t.key.split(" ");
    return rest.some((w) => key.includes(w)) && rest.every((w) => key.includes(w) || t.also.split(" ").includes(w));
  });
  const page = topic ? pageText(topic.path) : "";
  let body = topic?.body(page) ?? "";
  if (topic && body) {
    const wanted = new Set(rest.filter((w) => !topic.key.split(" ").includes(w) || w === "subscription").flatMap((w) => tokens(w)));
    const extra = statements(page).map((s) => s.show).filter((s) => !body.includes(s) && tokens(s).some((t) => wanted.has(t))).slice(0, 2);
    if (extra.length) body += "\n" + extra.join("\n");
  }
  return topic && body ? ans(body, [topic.path, topic.link]) : null;
}

/** "How does it work?": the numbered steps of the page about it. */
function workAnswer(question: string): Answer | null {
  if (!/^\s*how\s+(does\s+|do\s+)?(it|this|that|the\s+\w+|\w+)\s+works?\s*[?!.]*\s*$/i.test(question)) return null;
  const path = [...index().pages.keys()].find((p) => /\/how-it-works$/.test(p));
  const page = path ? pageText(path) : "";
  const steps = (page.split(/\n(?=### )/).find((s) => /steps/i.test(s.split("\n")[0])) ?? "").matchAll(/^#### (.+)\n(.+)$/gm);
  const lines = [...steps].filter((m) => !m[2].startsWith("#") && !m[2].includes("](")).map((m, i) => `${i + 1}. ${m[1]}: ${m[2]}`);
  return path && lines.length ? ans(lines.join("\n"), [path, "How It Works"]) : null;
}

/**
 * Answers from the knowledge base document alone, with no AI: picks the passage whose statements best match
 * the question, shows those statements and links the pages. Every word of the reply comes from the document.
 */
export function answerFromDoc(question: string, earlier: string[] = []): Answer {
  if (!knowledgeAvailable()) return notFound();
  const broad = aboutAnswer(question) ?? workAnswer(question) ?? installAnswer(question) ?? stepsAnswer(question) ?? topicAnswer(question);
  if (broad) return broad;

  // "How long" asks for a duration; the word "long" itself would match unrelated text ("a long weekend")
  const asked = question.replace(/\bhow long\b/i, "duration");
  const groups = wordGroups(asked);
  if (!groups.length) return notFound();

  const found = search(asked, earlier, 80, 120000).filter((f) => !f.title.startsWith("Company details: footer"));
  // "How many", "how long": the statement that gives a number is the answer
  const wantsNumber = /\bhow (many|long)\b/i.test(question);
  const wantsPrice = groups.some((g) => g.includes("price"));
  const candidates = found
    .filter((f) => f.coverage >= 0.6)
    .map((f, rank) => {
      const titleWords = new Set(tokens(f.title));
      const matchedByTitle = f.title.endsWith("?") ? groups.filter((g) => g.some((t) => titleWords.has(t))).length : 0;
      const sameQuestion = matchedByTitle > 0 && matchedByTitle / Math.max(groups.length, titleWords.size) >= 0.6;
      const scored = statements(f.text).map((st, i) => {
        // An FAQ entry is titled with its question. When that question is close to the visitor's own, its answer counts as matching too.
        const have = new Set(tokens(st.match));
        const own = groups.filter((g) => g.some((t) => have.has(t))).length;
        const viaTitle = sameQuestion ? groups.length - own : 0;
        const hits = own + viaTitle;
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
  if (!best) return notFound();

  let body = "";
  for (const r of best.top.sort((a, b) => a.i - b.i)) if ((body + r.show).length < 700 && !body.includes(r.show)) body += (body ? "\n" : "") + r.show;
  if (!body) return notFound();
  const pages = [...new Map([best, ...candidates].filter((c) => c.f.path).map((c) => [c.f.path, c.f.title])).entries()].slice(0, 3);
  return ans(body, ...pages.map(([path, title]) => [path, title] as [string, string]));
}

/**
 * The one entry point for a visitor's message. Order of priority:
 *   1. small talk (greetings, thanks...), only when the whole message is small talk
 *   2. the knowledge base
 *   3. the fallback reply
 */
export function answerMessage(question: string, earlier: string[] = []): Answer {
  const talk = smallTalkReply(question, index().known.size ? index().known : undefined);
  if (talk) return talk;
  return answerFromDoc(question, earlier);
}
