"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight, Check, RotateCcw, X } from "lucide-react";

/**
 * Demonstration questions written for this website to show the *format* of picture-based items.
 * They are NOT MyIQChecker test items, are not calibrated, and produce no score.
 */
type Shape = { kind: "circle" | "square" | "triangle"; fill: boolean; rot?: number; n?: number };
type Item = { prompt: string; sequence: Shape[]; options: Shape[]; answer: number; why: string; skill: string };

const ITEMS: Item[] = [
  {
    skill: "Visual sequencing",
    prompt: "Which shape continues the sequence?",
    sequence: [
      { kind: "triangle", fill: true, rot: 0 },
      { kind: "triangle", fill: true, rot: 90 },
      { kind: "triangle", fill: true, rot: 180 },
    ],
    options: [
      { kind: "triangle", fill: true, rot: 0 },
      { kind: "triangle", fill: true, rot: 270 },
      { kind: "triangle", fill: false, rot: 270 },
      { kind: "square", fill: true, rot: 0 },
    ],
    answer: 1,
    why: "The triangle turns 90° clockwise at each step, so the next one points 270°.",
  },
  {
    skill: "Pattern recognition",
    prompt: "Which tile comes next?",
    sequence: [
      { kind: "circle", fill: true, n: 1 },
      { kind: "circle", fill: true, n: 2 },
      { kind: "circle", fill: true, n: 3 },
    ],
    options: [
      { kind: "circle", fill: false, n: 4 },
      { kind: "circle", fill: true, n: 3 },
      { kind: "circle", fill: true, n: 4 },
      { kind: "square", fill: true, n: 4 },
    ],
    answer: 2,
    why: "Each tile adds one filled circle. Shape and fill stay the same.",
  },
  {
    skill: "Abstract reasoning",
    prompt: "Filled and outlined shapes alternate. What comes next?",
    sequence: [
      { kind: "square", fill: true },
      { kind: "square", fill: false },
      { kind: "square", fill: true },
    ],
    options: [
      { kind: "square", fill: true },
      { kind: "circle", fill: false },
      { kind: "square", fill: false },
      { kind: "triangle", fill: false },
    ],
    answer: 2,
    why: "Two rules hold: the shape stays a square and the fill alternates. The next square is outlined.",
  },
];

function Glyph({ s }: { s: Shape }) {
  const n = s.n ?? 1;
  const fill = s.fill ? "var(--brand-fg)" : "none";
  const one = (cx: number, cy: number, r: number, key: number) => {
    if (s.kind === "circle") return <circle key={key} cx={cx} cy={cy} r={r} fill={fill} stroke="var(--brand-fg)" strokeWidth="3" />;
    if (s.kind === "square")
      return <rect key={key} x={cx - r} y={cy - r} width={r * 2} height={r * 2} rx="3" fill={fill} stroke="var(--brand-fg)" strokeWidth="3" />;
    return (
      <path
        key={key}
        d={`M${cx},${cy - r} L${cx + r},${cy + r} L${cx - r},${cy + r} Z`}
        fill={fill}
        stroke="var(--brand-fg)"
        strokeWidth="3"
        strokeLinejoin="round"
        transform={`rotate(${s.rot ?? 0} ${cx} ${cy})`}
      />
    );
  };
  const positions = n === 1 ? [[40, 40]] : n === 2 ? [[25, 40], [55, 40]] : n === 3 ? [[25, 28], [55, 28], [40, 55]] : [[25, 25], [55, 25], [25, 55], [55, 55]];
  const r = n === 1 ? 22 : 11;
  return (
    <svg viewBox="0 0 80 80" className="size-full" aria-hidden>
      {positions.map(([x, y], i) => one(x, y, r, i))}
    </svg>
  );
}

function describe(s: Shape) {
  return `${s.n && s.n > 1 ? `${s.n} ` : ""}${s.fill ? "filled" : "outlined"} ${s.kind}${s.n && s.n > 1 ? "s" : ""}${s.rot ? ` rotated ${s.rot}°` : ""}`;
}

export function SampleQuestions() {
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<(number | null)[]>(ITEMS.map(() => null));
  const [done, setDone] = useState(false);
  const item = ITEMS[i];
  const choice = picked[i];
  const answered = picked.filter((p) => p !== null).length;

  if (done) {
    return (
      <div className="rounded-3xl border border-line bg-surface p-6 text-center sm:p-10">
        <p className="text-sm font-semibold uppercase tracking-wider text-brand-fg">Demo complete</p>
        <h3 className="mt-2 text-2xl font-bold">You&apos;ve seen how picture-based items work</h3>
        <p className="mx-auto mt-3 max-w-lg text-ink-2">
          These three practice items are demonstrations only. They aren&apos;t scored and don&apos;t estimate your IQ. For a real,
          standardized result, take the free 20-question trial.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <a href="https://myiqchecker.com/start" className="rounded-full bg-brand px-5 py-3 text-sm font-semibold text-white hover:bg-brand-ink">
            Take the free 20-question trial
          </a>
          <button
            type="button"
            onClick={() => {
              setPicked(ITEMS.map(() => null));
              setI(0);
              setDone(false);
            }}
            className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-3 text-sm font-semibold"
          >
            <RotateCcw className="size-4" /> Try again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-3xl border border-line bg-surface p-5 sm:p-8">
      <div className="flex items-center justify-between text-sm">
        <span className="font-semibold text-brand-fg">{item.skill}</span>
        <span className="text-muted">
          Demo item {i + 1} of {ITEMS.length}
        </span>
      </div>
      <div className="mt-3 flex gap-1.5" role="progressbar" aria-valuemin={0} aria-valuemax={ITEMS.length} aria-valuenow={answered} aria-label="Answered">
        {ITEMS.map((_, k) => (
          <span key={k} className="h-1.5 flex-1 overflow-hidden rounded-full bg-surface-2">
            <span className={`block h-full rounded-full transition-all duration-500 ${picked[k] !== null ? "w-full bg-gradient-to-r from-[#5e6ad2] to-[#a48bf2]" : k === i ? "w-1/3 bg-brand/50" : "w-0"}`} />
          </span>
        ))}
      </div>

      <div key={i} className="q-enter">
      <h3 className="mt-6 text-xl font-bold">{item.prompt}</h3>
      <div className="mt-5 flex items-center gap-2 sm:gap-4">
        {item.sequence.map((s, k) => (
          <div key={k} className="aspect-square w-16 rounded-xl border border-line bg-surface-2 p-1.5 shadow-sm transition-transform hover:-translate-y-1 sm:w-20" role="img" aria-label={describe(s)}>
            <Glyph s={s} />
          </div>
        ))}
        <div className="flex aspect-square w-16 items-center justify-center rounded-xl border-2 border-dashed border-brand/40 font-display text-2xl text-brand-fg sm:w-20 glyph-blink" aria-label="Missing tile">
          ?
        </div>
      </div>

      <fieldset className="mt-6">
        <legend className="sr-only">Answer options</legend>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {item.options.map((o, k) => {
            const isPicked = choice === k;
            const correct = k === item.answer;
            const state = choice === null ? "idle" : correct ? "correct" : isPicked ? "wrong" : "dim";
            return (
              <button
                key={k}
                type="button"
                disabled={choice !== null}
                onClick={() => setPicked((p) => p.map((v, j) => (j === i ? k : v)))}
                aria-label={`Option ${String.fromCharCode(65 + k)}: ${describe(o)}`}
                className={`relative rounded-xl border-2 p-2 transition duration-300 ${isPicked || (choice !== null && correct) ? "opt-pop " : ""}${
                  state === "idle"
                    ? "border-line hover:-translate-y-0.5 hover:border-brand hover:shadow-lg hover:shadow-brand/20"
                    : state === "correct"
                      ? "border-ok bg-ok/5"
                      : state === "wrong"
                        ? "border-bad bg-bad/5"
                        : "border-line opacity-50"
                }`}
              >
                <span className="absolute left-2 top-1 text-xs font-semibold text-muted">{String.fromCharCode(65 + k)}</span>
                <div className="mx-auto aspect-square w-16">
                  <Glyph s={o} />
                </div>
              </button>
            );
          })}
        </div>
      </fieldset>
      </div>

      {choice !== null && (
        <div className={`mt-5 flex gap-3 rounded-xl p-4 text-sm leading-6 ${choice === item.answer ? "bg-ok/10" : "bg-bad/10"}`} aria-live="polite">
          {choice === item.answer ? <Check className="size-5 shrink-0 text-ok" /> : <X className="size-5 shrink-0 text-bad" />}
          <p>
            <strong>{choice === item.answer ? "Correct." : "Not quite."}</strong> {item.why}
          </p>
        </div>
      )}

      <div className="mt-6 flex justify-between">
        <button
          type="button"
          onClick={() => setI(i - 1)}
          disabled={i === 0}
          className="inline-flex items-center gap-1 rounded-full px-4 py-2 text-sm font-semibold disabled:opacity-40"
        >
          <ArrowLeft className="size-4" /> Previous
        </button>
        {i < ITEMS.length - 1 ? (
          <button type="button" onClick={() => setI(i + 1)} className="inline-flex items-center gap-1 rounded-full bg-brand px-4 py-2 text-sm font-semibold text-white hover:bg-brand-ink">
            Next <ArrowRight className="size-4" />
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setDone(true)}
            disabled={answered < ITEMS.length}
            className="inline-flex items-center gap-1 rounded-full bg-brand px-4 py-2 text-sm font-semibold text-white disabled:opacity-40"
          >
            Finish demo
          </button>
        )}
      </div>
      <p className="mt-4 text-xs text-muted">Practice items made for this page to show the format. Not part of the real test, and not scored.</p>
    </div>
  );
}
