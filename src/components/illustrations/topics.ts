/** Topic matching for content-page illustrations. Plain TS so scripts can import it too. */
import type { SectionKey } from "../../content/sections";

export type Topic =
  | "bell" | "reliability" | "validity" | "timeline" | "pattern" | "abstract" | "symmetry" | "sequence"
  | "rotation" | "memory" | "timer" | "logic" | "credits" | "coins" | "network" | "invites" | "roles"
  | "shield" | "report" | "compare" | "people" | "matrix";

const RULES: [Topic, RegExp][] = [
  ["symmetry", /symmetr/],
  ["sequence", /sequenc|series-completion/],
  ["pattern", /pattern/],
  ["abstract", /abstract|analog|rule-discovery|inductive|odd-one/],
  ["rotation", /spatial|rotation|visual-perception|mental-rot/],
  ["memory", /memory|attention|focus/],
  ["timer", /speed|time|pacing|timed|night|sleep|stress|anxiety|calm|hard-questions/],
  ["logic", /deductive|logical|problem-solving|planning|executive|metacognition|flexib|numerical|verbal|curiosity/],
  ["timeline", /history|binet|stanford|wechsler|army|misuse|flynn|renorm|norming|ethics/],
  ["reliability", /reliab|consistency|retest|error-of-measurement|why-scores-vary/],
  ["validity", /validity|g-factor|cattell|carroll|theory|triarchic|multiple-intell|fluid|crystal|emotional|creativity|knowledge/],
  ["bell", /percentile|deviation|normal-distribution|z-score|score-band|composite|mean-100|range|classif|bell|ratio-iq|labels|genius|gifted|interpreting|what-is-iq|measure/],
  ["network", /api|webhook|event|integration|sending-results|tools/],
  ["invites", /invite|csv|magic-link|candidate|no-show|reservation|onboarding|checklist|pilot/],
  ["roles", /owner|staff|role|viewer|audit|activity|team|hr-|recruit|hiring|structured|managers|employee/],
  ["coins", /currenc|billing|price|399|pay|buying|what-you-get|single-test/],
  ["credits", /credit|pool|refund|transfer|refer|expire|allocat|chargeback|enterprise|sales/],
  ["shield", /privacy|security|data|gdpr|retention|residen|location|minor|children|consent|legal|acceptable|terms|integrity|fair|bias|dif/],
  ["report", /report|pdf|narrative|brand|preview|download|shar|unlock|lifetime|benchmark|result/],
  ["compare", /compar|retake|progress|tracking|trend|attempt|spacing|deciding/],
  ["people", /educat|learner|student|teen|parent|label|adult|self-learner|friend|age|young|cultur|divers|cohort|workplace|success/],
];

export function pickTopic(slug: string, section: SectionKey): Topic {
  for (const [topic, re] of RULES) if (re.test(slug)) return topic;
  const fallback: Partial<Record<SectionKey, Topic>> = {
    organizations: "roles", credits: "credits", "api-integrations": "network", results: "report",
    learn: "bell", "cognitive-skills": "logic", legal: "shield", help: "matrix",
  };
  return fallback[section] ?? "matrix";
}
