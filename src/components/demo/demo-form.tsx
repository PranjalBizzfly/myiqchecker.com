"use client";

import { useRef, useState, useSyncExternalStore, type FormEvent } from "react";
import { ArrowRight, CheckCircle2, ChevronLeft, ChevronRight } from "lucide-react";
import { DEMO } from "@/content/demo";
import { CountryCodeSelect } from "@/components/country-code-select";
import { salesforgeTracking } from "@/components/salesforge-tracking";
import { DEFAULT_COUNTRY, countryByIso } from "@/lib/countries";
import { DEMO_FIELDS, bookableRange, emailSuggestion, isBookable, normalizeDemo, validateDemo, validateDemoField, type DemoErrors, type DemoField, type DemoInput } from "@/lib/demo-validation";
import { SITE } from "@/lib/site";
import { addDays, countryOfZone, formatDay, formatTime, isValidZone, weekday, zoneAbbr, zonedToUtc } from "@/lib/time";
import { TimeZonePicker } from "./time-zone-picker";

const noop = () => () => {};
const browserZone = () => Intl.DateTimeFormat().resolvedOptions().timeZone || DEMO.timeZone;

/** The form needs the visitor's clock and time zone, so it is drawn in the browser only. */
export function DemoForm() {
  const zone = useSyncExternalStore(noop, browserZone, () => null);
  if (!zone) {
    return (
      <div className="rounded-3xl border border-line bg-surface p-6 text-sm text-ink-2">
        The booking calendar needs JavaScript. You can also email{" "}
        <a className="text-brand-fg underline" href={`mailto:${SITE.email.sales}?subject=Demo%20request`}>{SITE.email.sales}</a> to arrange a demo.
      </div>
    );
  }
  return <Booking detected={isValidZone(zone) ? zone : DEMO.timeZone} />;
}

const month = (d: string) => d.slice(0, 7);
const shiftMonth = (m: string, n: number) => {
  const [y, mo] = m.split("-").map(Number);
  return new Date(Date.UTC(y, mo - 1 + n, 1)).toISOString().slice(0, 7);
};
const monthLabel = (m: string) => new Intl.DateTimeFormat("en", { month: "long", year: "numeric", timeZone: "UTC" }).format(Date.parse(`${m}-01T00:00:00Z`));

function Req() {
  return <span className="text-bad" aria-hidden>*</span>;
}

function Booking({ detected }: { detected: string }) {
  const range = bookableRange();
  const detectedCountry = countryOfZone(detected);
  const [values, setValues] = useState<DemoInput>(() => ({
    name: "", email: "", country: detectedCountry && countryByIso(detectedCountry) ? detectedCountry : DEFAULT_COUNTRY, phone: "", company: "", notes: "", timeZone: detected, date: "", slot: "",
  }));
  const [mine, setMine] = useState(true);
  const [shownMonth, setShownMonth] = useState(month(range.min));
  const [touched, setTouched] = useState<Partial<Record<DemoField, boolean>>>({});
  const [submitted, setSubmitted] = useState(false);
  const [serverErrors, setServerErrors] = useState<DemoErrors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const form = useRef<HTMLFormElement>(null);

  const clean = normalizeDemo(values);
  const set = (f: DemoField, v: string) => {
    setValues((s) => ({ ...s, [f]: v }));
    setServerErrors((e) => ({ ...e, [f]: undefined }));
    if (status === "failed") setStatus("idle");
  };
  const blur = (f: DemoField) => setTouched((t) => (t[f] ? t : { ...t, [f]: true }));
  // While typing, only flag input that more typing can't fix; unfinished input waits for blur or submit
  const wrongAlready = (f: DemoField) => {
    const v = clean[f];
    if (!v) return false;
    if (f === "name") return /[^\p{L}\p{M}\s'.-]/u.test(v) || /(.)\1{3,}/u.test(v) || v.length > 60;
    if (f === "email") return /\s|@.*@|\.\.|[,;<>()]/.test(v) || (!!emailSuggestion(v) && v.endsWith(".con"));
    if (f === "phone") return v.length > (countryByIso(clean.country)?.max ?? 15) || /^(\d)\1{5,}$/.test(v);
    if (f === "company") return /[<>]|https?:|www\./i.test(v);
    if (f === "notes") return v.length > 500 || (/https?:|www\.|<\/?[a-z!]/i.test(v));
    return false;
  };
  const shown = (f: DemoField) => serverErrors[f] ?? (submitted || touched[f] || wrongAlready(f) ? validateDemoField(f, clean) : undefined);

  // Offsets for the chosen date (or the first bookable one), so daylight saving is right
  const refDate = values.date || range.min;
  const refAt = zonedToUtc(refDate, DEMO.slots[0], DEMO.timeZone);
  const myAbbr = zoneAbbr(values.timeZone, refAt);
  const myLabel = `My time${myAbbr ? ` (${myAbbr})` : ""}`;
  const bizLabel = `${DEMO.timeZoneName} time (${DEMO.timeZoneAbbr})`;
  const chosen = values.date && values.slot ? zonedToUtc(values.date, values.slot, DEMO.timeZone) : null;
  const inZone = (at: number, zone: string) => `${formatDay(at, zone)}, ${formatTime(at, zone)} ${zoneAbbr(zone, at) || zone}`;

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitted(true);
    const errs = validateDemo(clean);
    const first = DEMO_FIELDS.find((f) => errs[f]);
    if (first) {
      form.current?.querySelector<HTMLElement>(`[data-field="${first}"]`)?.focus();
      return;
    }
    setStatus("sending");
    setServerErrors({});
    try {
      const res = await fetch("/api/demo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...clean, localSlot: inZone(chosen!, clean.timeZone), ...salesforgeTracking() }),
      });
      const json = (await res.json()) as { ok: boolean; errors?: DemoErrors };
      if (json.ok) return setStatus("sent");
      setServerErrors(json.errors ?? {});
      setStatus("failed");
    } catch {
      setStatus("failed");
    }
  }

  if (status === "sent" && chosen) {
    return (
      <div role="status" className="flex flex-col items-start gap-3 rounded-3xl border border-line bg-surface p-6">
        <CheckCircle2 className="size-8 text-brand-fg" aria-hidden />
        <h3 className="text-xl font-bold">Demo request sent</h3>
        <p className="text-ink-2">
          Your time: <strong className="text-ink">{inZone(chosen, clean.timeZone)}</strong>
          <br />
          {bizLabel}: <strong className="text-ink">{inZone(chosen, DEMO.timeZone)}</strong>
        </p>
        <p className="text-sm text-ink-2">The team will confirm it by email at {clean.email}.</p>
      </div>
    );
  }

  const input = "mt-1 w-full rounded-xl border bg-surface px-3 py-2 text-sm outline-none transition placeholder:text-muted/70 hover:border-brand/50 focus:border-brand focus:ring-4 focus:ring-brand/15";
  const card = "min-w-0 rounded-2xl border border-line bg-surface/40 p-3.5";
  const step = (n: number, title: string) => (
    <legend className="float-left mb-2 flex w-full items-center gap-2 text-sm font-bold">
      <span className="flex size-5 items-center justify-center rounded-full bg-brand text-[11px] text-white" aria-hidden>{n}</span>
      {title}
    </legend>
  );
  const attrs = (f: DemoField) => ({
    id: `demo-${f}`,
    "data-field": f,
    "aria-invalid": !!shown(f),
    "aria-describedby": shown(f) ? `demo-${f}-err` : undefined,
    onBlur: () => blur(f),
    className: `${input} ${shown(f) ? "border-bad" : "border-line"}`,
  });
  const err = (f: DemoField) => (shown(f) ? <p id={`demo-${f}-err`} className="mt-0.5 text-xs font-medium text-bad">{shown(f)}</p> : null);
  const lab = "block text-xs font-semibold text-ink-2";
  const suggestion = emailSuggestion(clean.email);

  const firstOfMonth = `${shownMonth}-01`;
  const lead = (weekday(firstOfMonth) + 6) % 7; // Monday first
  const cells: (string | null)[] = Array<null>(lead).fill(null);
  for (let d = firstOfMonth; month(d) === shownMonth; d = addDays(d, 1)) cells.push(d);

  return (
    <form ref={form} onSubmit={onSubmit} noValidate className="grid gap-3 lg:grid-cols-2 lg:gap-x-4">
      <fieldset className={`${card} space-y-2.5`}>
        {step(1, "Your Details")}
        <div className="clear-both">
          <label htmlFor="demo-name" className={lab}>Name <Req /></label>
          <input {...attrs("name")} required autoComplete="name" maxLength={60} placeholder="Your full name" value={values.name} onChange={(e) => set("name", e.target.value)} />
          {err("name")}
        </div>
        <div>
          <label htmlFor="demo-email" className={lab}>Email <Req /></label>
          <input {...attrs("email")} required type="email" autoComplete="email" maxLength={254} placeholder="name@company.com" value={values.email} onChange={(e) => set("email", e.target.value)} />
          {err("email")}
          {suggestion && shown("email") && (
            <button type="button" className="text-xs font-semibold text-brand-fg underline" onClick={() => set("email", suggestion)}>Use {suggestion}</button>
          )}
        </div>
        <div>
          <label htmlFor="demo-phone" className={lab}>Phone <Req /></label>
          <div className="mt-0.5 grid grid-cols-[auto_1fr] gap-2 [&_button]:min-h-0">
            <CountryCodeSelect value={values.country} onChange={(iso) => set("country", iso)} invalid={!!shown("country")} />
            <input {...attrs("phone")} required type="tel" inputMode="numeric" autoComplete="tel-national" maxLength={15} placeholder="Phone number" value={values.phone} onChange={(e) => set("phone", e.target.value.replace(/\D/g, ""))} />
          </div>
          {err("country")}
          {err("phone")}
        </div>
        <div>
          <label htmlFor="demo-company" className={lab}>Company <span className="font-normal text-muted">(optional)</span></label>
          <input {...attrs("company")} autoComplete="organization" maxLength={100} placeholder="Company name" value={values.company} onChange={(e) => set("company", e.target.value)} />
          {err("company")}
        </div>
        <div>
          <label htmlFor="demo-notes" className={lab}>Notes <span className="font-normal text-muted">(optional)</span></label>
          <textarea {...attrs("notes")} rows={3} maxLength={600} placeholder="What would you like to see?" value={values.notes} onChange={(e) => set("notes", e.target.value)} />
          {err("notes")}
        </div>
      </fieldset>

      <fieldset className={`${card} space-y-2`}>
        {step(2, "Appointment")}
        <div data-field="timeZone" tabIndex={-1} className="clear-both">
          <p className={`${lab} mb-0.5`}>Country / Time Zone <Req /></p>
          <TimeZonePicker value={values.timeZone} onChange={(z) => set("timeZone", z)} at={refAt} />
          {err("timeZone")}
        </div>
        <div className="flex gap-1 rounded-full border border-line bg-surface p-0.5" role="group" aria-label="Show times in">
          {([[true, myLabel], [false, bizLabel]] as const).map(([v, text]) => (
            <button key={String(v)} type="button" aria-pressed={mine === v} onClick={() => setMine(v)} className={`flex-1 rounded-full px-3 py-1 text-xs font-semibold transition ${mine === v ? "bg-gradient-to-r from-[#5e6ad2] to-[#7a5ae0] text-white shadow-md shadow-brand/30" : "text-ink-2 hover:text-ink"}`}>
              {text}
            </button>
          ))}
        </div>
        <p className="text-[11px] leading-4 text-muted">Pick in your own time or in {DEMO.timeZoneName} time; we show the matching {DEMO.timeZoneAbbr} time as you choose.</p>

        <div className="rounded-2xl border border-line bg-surface p-1.5" data-field="date" tabIndex={-1} role="group" aria-label="Date">
          <div className="flex items-center justify-between">
            <button type="button" aria-label="Previous month" disabled={shownMonth <= month(range.min)} onClick={() => setShownMonth(shiftMonth(shownMonth, -1))} className="rounded-md p-0.5 disabled:opacity-30"><ChevronLeft className="size-4" aria-hidden /></button>
            <span className="text-xs font-semibold" aria-live="polite">{monthLabel(shownMonth)}</span>
            <button type="button" aria-label="Next month" disabled={shownMonth >= month(range.max)} onClick={() => setShownMonth(shiftMonth(shownMonth, 1))} className="rounded-md p-0.5 disabled:opacity-30"><ChevronRight className="size-4" aria-hidden /></button>
          </div>
          <div className="grid grid-cols-7 gap-0.5 text-center text-xs">
            {["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"].map((d) => <span key={d} className="font-semibold text-muted">{d}</span>)}
            {cells.map((d, i) =>
              d ? (
                <button
                  key={d}
                  type="button"
                  data-date={d}
                  disabled={!isBookable(d)}
                  aria-pressed={values.date === d}
                  aria-label={formatDay(Date.parse(`${d}T12:00:00Z`), "UTC")}
                  onClick={() => set("date", d)}
                  className={`mx-auto size-7 rounded-full transition ${values.date === d ? "bg-brand font-bold text-white shadow-md shadow-brand/40" : "enabled:bg-brand/10 enabled:font-semibold enabled:hover:bg-brand/30"} disabled:cursor-not-allowed disabled:opacity-30`}
                >
                  {Number(d.slice(8))}
                </button>
              ) : (
                <span key={`e${i}`} />
              ),
            )}
          </div>
        </div>
        {err("date")}

        <div className="grid grid-cols-4 gap-1" role="group" aria-label="Time" data-field="slot" tabIndex={-1}>
          {DEMO.slots.map((s) => {
            const at = zonedToUtc(refDate, s, DEMO.timeZone);
            const local = formatTime(at, values.timeZone);
            const biz = formatTime(at, DEMO.timeZone);
            // The visitor's calendar day can differ from the business day (e.g. the Americas)
            const otherDay = formatDay(at, values.timeZone) !== formatDay(at, DEMO.timeZone);
            const dayNote = otherDay ? ` · ${formatDay(at, values.timeZone).replace(/^\w+,? /, "")}` : "";
            return (
              <button key={s} type="button" data-slot={s} aria-pressed={values.slot === s} onClick={() => set("slot", s)} className={`rounded-xl border px-0.5 py-1 text-center leading-tight transition hover:-translate-y-0.5 ${values.slot === s ? "border-brand bg-brand text-white shadow-md shadow-brand/40" : "border-line bg-surface hover:border-brand hover:bg-brand/10"}`}>
                {/* The day note always sits beside the visitor's own time, never beside the business time */}
                <span className="block text-[13px] font-bold">
                  {mine ? local : biz}
                  {mine && <span className="text-[9px] font-normal">{dayNote}</span>}
                </span>
                <span className="block text-[10px] opacity-75">{mine ? `${biz} ${DEMO.timeZoneAbbr}` : `${local} ${myAbbr}${dayNote}`}</span>
              </button>
            );
          })}
        </div>
        {err("slot")}
      </fieldset>

      <div className={`flex flex-wrap items-center justify-between gap-3 rounded-2xl border p-3 transition lg:col-span-2 ${chosen ? "border-brand/60 bg-brand/10" : "border-line bg-surface/40"}`}>
        <p className="min-w-0 flex-1 text-sm text-ink-2" aria-live="polite" data-summary>
          {chosen ? (
            <>
              <strong className="text-ink">{inZone(chosen, values.timeZone)}</strong> your time · <strong className="text-ink">{inZone(chosen, DEMO.timeZone)}</strong> {DEMO.timeZoneName} time
            </>
          ) : (
            "Choose a date and a time. Fields marked * are required."
          )}
        </p>
        <button type="submit" disabled={status === "sending"} className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#5e6ad2] to-[#7a5ae0] px-7 py-2.5 text-sm font-semibold text-white shadow-lg shadow-brand/40 transition hover:-translate-y-0.5 hover:brightness-110 disabled:opacity-60">
          {status === "sending" ? "Sending…" : status === "failed" ? "Try Again" : "Request Demo"}
          <ArrowRight className="size-4" aria-hidden />
        </button>
        {submitted && status === "idle" && Object.keys(validateDemo(clean)).length > 0 && (
          <p role="alert" className="w-full text-sm font-medium text-bad">
            Please fix {Object.keys(validateDemo(clean)).length === 1 ? "the highlighted field" : `the ${Object.keys(validateDemo(clean)).length} highlighted fields`} to continue.
          </p>
        )}
        {status === "failed" && (
          <p role="alert" className="w-full text-sm font-medium text-bad">
            {Object.values(serverErrors).some(Boolean) ? (
              "Please fix the highlighted fields and send again."
            ) : (
              <>
                Your request was not delivered. Try again, or email{" "}
                <a className="underline" href={`mailto:${SITE.email.sales}?subject=${encodeURIComponent("Demo request")}&body=${encodeURIComponent(chosen ? `${inZone(chosen, values.timeZone)} / ${inZone(chosen, DEMO.timeZone)}` : "")}`}>{SITE.email.sales}</a>.
              </>
            )}
          </p>
        )}
      </div>
    </form>
  );
}
