import "server-only";
import { readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { safeLinks, type AmaLink } from "./safe-href";

/**
 * Greetings and casual messages, read from knowledge-base/ama-small-talk.md (server only, never served).
 * A message counts as small talk only when, after cleaning, it EQUALS a trigger (filler words aside).
 * A trigger word inside a longer question ("help me understand the pricing plans") never matches.
 */
export const SMALL_TALK_FILE = join(process.cwd(), "knowledge-base", "ama-small-talk.md");

export type Lang = "en" | "hi" | "mr";
type Category = { name: string; triggers: { phrase: string; lang: Lang }[]; replies: Partial<Record<Lang, string>>; links: AmaLink[] };
type Data = { categories: Category[]; exact: Map<string, { category: Category; lang: Lang }>; fillers: Set<string> };

/** Lower case, accents and nukta removed, punctuation gone, repeated Latin letters collapsed ("hiii" reads as "hi"). */
export function normalize(text: string): string {
  return text
    .normalize("NFC")
    .toLowerCase()
    .replace(/[\u093c'’`]/g, "") // nukta (माफ़ = माफ) and apostrophes (what's = whats)
    .replace(/[^\p{L}\p{M}\p{N}\s]/gu, " ")
    .replace(/([a-z])\1+/g, "$1")
    .replace(/\s+/g, " ")
    .trim();
}

function parse(md: string): Data {
  const fillers = new Set<string>();
  const categories: Category[] = [];
  for (const block of md.replace(/\r\n/g, "\n").split(/\n(?=## )/)) {
    if (!block.startsWith("## ")) {
      const f = block.match(/^Fillers:\s*(.+)$/m)?.[1];
      for (const w of f?.split("|") ?? []) if (normalize(w)) fillers.add(normalize(w));
      continue;
    }
    const cat: Category = { name: block.match(/^## (.+)/)![1].trim(), triggers: [], replies: {}, links: [] };
    for (const line of block.split("\n").slice(1)) {
      const m = line.match(/^(Triggers|Reply|Links)(?:-(en|hi|mr))?:\s*(.+)$/);
      if (!m) continue;
      const lang = (m[2] ?? "en") as Lang;
      if (m[1] === "Triggers") for (const p of m[3].split("|")) cat.triggers.push({ phrase: normalize(p), lang });
      else if (m[1] === "Reply") cat.replies[lang] = m[3].trim();
      else cat.links = m[3].split("|").map((x) => { const [href, label] = x.split("="); return { href: (href ?? "").trim(), label: (label ?? "").trim() }; });
    }
    if (cat.triggers.length && cat.replies.en) categories.push(cat);
  }
  const strip = (s: string) => s.split(" ").filter((w) => !fillers.has(w)).join(" ");
  const exact = new Map<string, { category: Category; lang: Lang }>();
  // Earlier categories and languages win when two triggers are the same
  for (const category of categories) for (const t of category.triggers) {
    // The filler-free form is also a key, unless that leaves one word of a longer phrase ("you there" must not make "you" small talk)
    const bare = strip(t.phrase);
    const keys = new Set([t.phrase, ...(bare.split(" ").length >= 2 || t.phrase.split(" ").length === 1 ? [bare] : [])]);
    for (const key of keys) if (key && !exact.has(key)) exact.set(key, { category, lang: t.lang });
  }
  return { categories, exact, fillers };
}

let cache: { mtime: number; data: Data } | null = null;
let warned = false;

/** Parsed small-talk file. A missing or unreadable file gives an empty set, so the assistant still works. */
function load(): Data {
  try {
    const mtime = statSync(SMALL_TALK_FILE).mtimeMs;
    if (!cache || cache.mtime !== mtime) cache = { mtime, data: parse(readFileSync(SMALL_TALK_FILE, "utf8")) };
    warned = false;
    return cache.data;
  } catch {
    if (!warned) console.error("AMA: small-talk file could not be read; small talk is off");
    warned = true;
    cache = null;
    return { categories: [], exact: new Map(), fillers: new Set() };
  }
}

export type TalkReply = { answer: string; links: AmaLink[] };

/**
 * The small-talk reply for a message, or null when it is not small talk.
 * @param known real page paths, so a link to a page that does not exist is dropped
 */
export function smallTalkReply(message: string, known?: ReadonlySet<string>): TalkReply | null {
  const { exact, fillers } = load();
  if (!exact.size || message.length > 120) return null;
  const strip = (s: string) => s.split(" ").filter((w) => !fillers.has(w)).join(" ");
  const find = (text: string) => {
    const n = normalize(text);
    return n ? (exact.get(n) ?? exact.get(strip(n))) : undefined;
  };

  let hits = [find(message)];
  if (!hits[0]) {
    // "hi, how are you?": every part must be small talk
    const parts = message.split(/[,;.!?\n]+|\s(?:and|aur|ani|आणि|और)\s/i).map((p) => p.trim()).filter(Boolean);
    if (parts.length < 2 || parts.length > 3) return null;
    hits = parts.map(find);
    if (hits.some((h) => !h)) return null;
  }
  const seen = new Set<Category>();
  const answers: string[] = [];
  const links: AmaLink[] = [];
  for (const h of hits as { category: Category; lang: Lang }[]) {
    if (seen.has(h.category)) continue;
    seen.add(h.category);
    answers.push(h.category.replies[h.lang] ?? h.category.replies.en ?? "");
    links.push(...h.category.links);
  }
  const answer = answers.filter(Boolean).join(" ");
  return answer ? { answer, links: safeLinks(links, known) } : null;
}
