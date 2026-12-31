"use client";

import "./booking.css";
import { Fragment, useEffect, useId, useMemo, useRef, useState, useSyncExternalStore, type FormEvent, type ReactNode } from "react";
import examples from "libphonenumber-js/examples.mobile.json";
import { getExampleNumber, type CountryCode } from "libphonenumber-js/max";
import { ArrowLeft, CalendarPlus, Check, ChevronLeft, ChevronRight, Clock, Download, Globe, LoaderCircle, Plus, UsersRound, Video, X } from "lucide-react";
import Link from "@/components/link";
import { Logo } from "@/components/logo";
import { salesforgeTracking } from "@/components/salesforge-tracking";
import { DEMO } from "@/content/demo";
import { BOOKING_FIELDS, NOTES_MAX, emailSuggestion, fieldError, guestsError, normalizeBooking, offeredStarts, phoneLengths, readPhone, startsByDay, typingError, validateBooking, type BookingErrors, type BookingField, type BookingInput } from "@/lib/booking";
import { googleCalendarUrl, inviteFile } from "@/lib/booking-invite";
import { DEFAULT_COUNTRY, countryByIso } from "@/lib/countries";
import { addDays, countryOfZone, dateIn, isValidZone, timeIn, weekday } from "@/lib/time";
import { CountrySelect, TimeZoneSelect, sameClock, zoneText } from "./pickers";
import { LANG, fill, regionName, rich, t } from "./texts";

type Step = 1 | 2 | 3;
type Values = Omit<BookingInput, "start" | "length" | "zone" | "guests">;

// ── Dates and times as the visitor reads them: page language, western digits and calendar; each formatter is made once ──
const formats = new Map<string, Intl.DateTimeFormat>();
function format(lang: string, zone: string, kind: string, o: Intl.DateTimeFormatOptions): Intl.DateTimeFormat {
  const key = `${lang}|${zone}|${kind}`;
  let f = formats.get(key);
  if (!f) formats.set(key, (f = new Intl.DateTimeFormat(`${lang === "en" ? "en-US" : lang}-u-ca-gregory-nu-latn`, { timeZone: zone, ...o })));
  return f;
}
const showTime = (lang: string, zone: string, h24: boolean, at: number) => format(lang, zone, h24 ? "h23" : "h12", { hour: "numeric", minute: "2-digit", hourCycle: h24 ? "h23" : "h12" }).format(at);
const showRange = (lang: string, zone: string, h24: boolean, at: number, length: number) => `${showTime(lang, zone, h24, at)} – ${showTime(lang, zone, h24, at + length * 60000)}`;
const showDate = (lang: string, zone: string, at: number) => format(lang, zone, "full", { weekday: "long", day: "numeric", month: "long", year: "numeric" }).format(at);
const noon = (day: string) => Date.parse(`${day}T12:00:00Z`);

// ── Times this browser has already requested ──
const STORE = "booking-requested";
function requested(): number[] {
  try {
    const all = JSON.parse(localStorage.getItem(STORE) ?? "[]") as unknown;
    return Array.isArray(all) ? all.filter((x): x is number => typeof x === "number" && x > Date.now()) : [];
  } catch {
    return [];
  }
}
const remember = (at: number) => {
  try {
    localStorage.setItem(STORE, JSON.stringify([...requested(), at]));
  } catch {}
};

const nothing = () => () => {};
const browserZone = () => Intl.DateTimeFormat().resolvedOptions().timeZone || DEMO.timeZone;

type FlowProps = { popup?: boolean; onClose?: () => void; onDone?: () => void };

/** The booking steps. They need the visitor's clock and time zone, so they are drawn in the browser only. */
export function BookingFlow(props: FlowProps) {
  const zone = useSyncExternalStore(nothing, browserZone, () => null);
  if (!zone)
    return (
      <div className="bk" data-tm-skip>
        <TopBar step={1} />
        <div className="bk-card bk-wait"><noscript>{t("forms.demo.needsJs", { email: DEMO.email })}</noscript></div>
      </div>
    );
  return <Flow {...props} detected={isValidZone(zone) ? zone : DEMO.timeZone} />;
}

function TopBar({ step, popup }: { step: Step; popup?: boolean }) {
  const names = [t("forms.booking.stepTime"), t("forms.booking.stepDetails"), t("forms.booking.stepDone")];
  return (
    <div className="bk-top">
      {popup ? <Logo /> : <Link href="/" aria-label={DEMO.brand}><Logo /></Link>}
      <ol aria-label={t("forms.booking.stepsLabel")}>
        {names.map((name, i) => {
          const done = i + 1 < step || step === 3;
          return (
            <li key={name} data-state={done ? "done" : i + 1 === step ? "now" : "next"} aria-current={i + 1 === step ? "step" : undefined}>
              <b aria-hidden>{done ? <Check /> : i + 1}</b><span>{name}</span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

function Team({ heading: H = "h2", children }: { heading?: "h1" | "h2"; children?: ReactNode }) {
  return (
    <>
      <div className="bk-team"><span aria-hidden><UsersRound /></span><p><b>{t("forms.booking.team")}</b>{DEMO.brand}</p></div>
      <H className="bk-call">{t("forms.booking.callName")}</H>
      {children}
    </>
  );
}

function Flow({ detected, popup, onClose, onDone }: FlowProps & { detected: string }) {
  const lang = LANG;
  const [now, setNow] = useState(() => Date.now());
  const [step, setStep] = useState<Step>(1);
  const [zone, setZone] = useState(detected);
  const [length, setLength] = useState<number>(DEMO.defaultLength);
  const [start, setStart] = useState<number | null>(null);
  const [h24, setH24] = useState(() => new Intl.DateTimeFormat(undefined, { hour: "numeric" }).resolvedOptions().hour12 === false);
  const [gone, setGone] = useState(false);
  const [taken] = useState(requested);
  const [values, setValues] = useState<Values>(() => {
    const c = countryOfZone(detected);
    return { name: "", email: "", company: "", size: "", country: c && countryByIso(c) ? c : DEFAULT_COUNTRY, phone: "", role: "", purpose: "", website: "", notes: "", consent: false };
  });
  const [guests, setGuests] = useState<string[]>([]);
  const [draft, setDraft] = useState("");
  const root = useRef<HTMLDivElement>(null);

  const starts = useMemo(() => offeredStarts(length, now).filter((at) => !taken.includes(at)), [length, now, taken]);
  const days = useMemo(() => startsByDay(starts, zone), [starts, zone]);

  // The clock moves on while the page is open: times that pass leave the list, and midnight starts a new day
  useEffect(() => {
    const tick = () => setNow((n) => (Math.floor(n / 60000) === Math.floor(Date.now() / 60000) ? n : Date.now()));
    const timer = setInterval(tick, 5000);
    document.addEventListener("visibilitychange", tick);
    return () => {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", tick);
    };
  }, []);
  // A chosen time that passes during step 1 is no longer chosen (in step 2, Submit checks it and explains)
  if (step === 1 && start !== null && start <= now) setStart(null);

  // A new step opens at its top, and screen readers start at its heading
  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    (root.current?.closest("dialog") ?? window).scrollTo({ top: 0 });
    root.current?.querySelector<HTMLElement>("[data-step-heading]")?.focus({ preventScroll: true });
  }, [step]);

  const chooseLength = (n: number) => {
    setLength(n);
    if (start !== null && !offeredStarts(n, now).includes(start)) setStart(null);
  };
  const timeGone = () => {
    setNow(Date.now());
    setStart(null);
    setGone(true);
    setStep(1);
  };
  const shared = { lang, zone, length, h24 };

  return (
    <div ref={root} className="bk" data-step={step} data-tm-skip>
      <TopBar step={step} popup={popup} />
      {step === 1 && (
        <PickTime
          {...shared} days={days} today={dateIn(zone, now)} start={start} gone={gone} popup={popup}
          onZone={setZone} onLength={chooseLength} onClock={setH24}
          onStart={(at) => { setStart(at); setGone(false); }}
          onNext={() => setStep(2)}
        />
      )}
      {step === 2 && start !== null && (
        <Details
          {...shared} start={start} popup={popup} values={values} setValues={setValues} guests={guests} setGuests={setGuests} draft={draft} setDraft={setDraft}
          onBack={() => setStep(1)} onTimeGone={timeGone}
          onSent={(all) => { setGuests(all); setDraft(""); remember(start); setStep(3); onDone?.(); }}
        />
      )}
      {step === 3 && start !== null && <Done {...shared} start={start} values={values} guests={guests} popup={popup} onClose={onClose} />}
    </div>
  );
}

type Shared = { lang: string; zone: string; length: number; h24: boolean; popup?: boolean };

// ── Step 1 ──
const monthOf = (day: string) => day.slice(0, 7);
const shiftMonth = (month: string, n: number) => {
  const [y, m] = month.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1 + n, 1)).toISOString().slice(0, 7);
};

function PickTime({ lang, zone, length, h24, popup, days, today, start, gone, onZone, onLength, onClock, onStart, onNext }: Shared & {
  days: Map<string, number[]>; today: string; start: number | null; gone: boolean;
  onZone: (z: string) => void; onLength: (n: number) => void; onClock: (h24: boolean) => void; onStart: (at: number) => void; onNext: () => void;
}) {
  const dayList = [...days.keys()];
  const [picked, setPicked] = useState<string | null>(start !== null ? dateIn(zone, start) : null);
  // Today can always be opened, also when its last time has passed
  const day = picked && (days.has(picked) || picked === today) ? picked : dayList[0];
  const [shown, setShown] = useState<string | null>(null);
  const [firstMonth, lastMonth] = [monthOf(today), monthOf(dayList[dayList.length - 1] ?? "")];
  const month = shown && shown >= firstMonth && shown <= lastMonth ? shown : monthOf(day ?? "");
  const times = useRef<HTMLDivElement>(null);

  const cells: (string | null)[] = [];
  if (day) {
    for (let i = weekday(`${month}-01`); i > 0; i--) cells.push(null);
    for (let d = `${month}-01`; monthOf(d) === month; d = addDays(d, 1)) cells.push(d);
  }
  // Sunday first; narrow names where the short ones do not fit
  const week = (["short", "narrow"] as const).map((w) => [4, 5, 6, 7, 8, 9, 10].map((d) => format(lang, "UTC", w, { weekday: w }).format(Date.UTC(2024, 1, d))));
  const heads = week[0].every((n) => n.length <= 3) ? week[0] : week[1];
  const parts = [["morning", 0, 12], ["afternoon", 12, 17], ["evening", 17, 24]] as const;
  const list = day ? days.get(day) ?? [] : [];
  const heading = day ? format(lang, "UTC", "day", { weekday: "short", month: "short", day: "numeric" }).format(noon(day)) : "";

  return (
    <div className="bk-card bk-one">
      <section className="bk-side">
        <div className="bk-side-text">
          <Team heading={popup ? "h2" : "h1"}><p className="bk-intro">{t("forms.booking.intro", { brand: DEMO.brand })}</p></Team>
          <ul className="bk-facts">
            <li><Clock aria-hidden />{t("forms.booking.minutes", { count: length })}</li>
            <li><Video aria-hidden /><span>{t("forms.booking.online")}<small>{t("forms.booking.linkByEmail")}</small></span></li>
          </ul>
        </div>
        <div className="bk-side-set">
          <div role="group" aria-label={t("forms.booking.length")}>
            <p className="bk-small">{t("forms.booking.length")}</p>
            <div className="bk-lengths">
              {DEMO.lengths.map((n) => <button key={n} type="button" aria-pressed={n === length} onClick={() => onLength(n)}>{t("forms.booking.minutesShort", { count: n })}</button>)}
            </div>
          </div>
          <div>
            <p className="bk-small">{t("forms.booking.zone")}</p>
            <TimeZoneSelect value={zone} onChange={onZone} />
          </div>
        </div>
      </section>

      {day ? (
        <>
          <section className="bk-cal">
            {gone && <p role="alert" className="bk-gone">{t("forms.booking.errors.timeGone")}</p>}
            <div className="bk-month">
              <h2 tabIndex={-1} data-step-heading aria-live="polite">{format(lang, "UTC", "month", { month: "long", year: "numeric" }).format(noon(`${month}-01`))}</h2>
              <button type="button" aria-label={t("forms.demo.previousMonth")} disabled={month <= firstMonth} onClick={() => setShown(shiftMonth(month, -1))}><ChevronLeft className="rtl:rotate-180" aria-hidden /></button>
              <button type="button" aria-label={t("forms.demo.nextMonth")} disabled={month >= lastMonth} onClick={() => setShown(shiftMonth(month, 1))}><ChevronRight className="rtl:rotate-180" aria-hidden /></button>
            </div>
            <div className="bk-days">
              {heads.map((h, i) => <span key={i} aria-hidden>{h}</span>)}
              {cells.map((d, i) => d ? (
                <button
                  key={d} type="button" data-date={d} data-today={d === today} data-none={!days.has(d)} disabled={!days.has(d) && d !== today} aria-pressed={d === day}
                  aria-current={d === today ? "date" : undefined} aria-label={showDate(lang, "UTC", noon(d))}
                  onClick={() => {
                    setPicked(d);
                    // In one column the times are below the calendar: bring them into view
                    if (innerWidth < 760) requestAnimationFrame(() => times.current?.scrollIntoView({ block: "nearest", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }));
                  }}
                >{Number(d.slice(8))}</button>
              ) : <i key={`e${i}`} />)}
            </div>
            <p className="bk-key"><span data-k="free">{t("forms.booking.available")}</span><span data-k="on">{t("forms.booking.selected")}</span></p>
          </section>

          <section className="bk-times" ref={times} aria-labelledby="bk-day">
            <div className="bk-times-head">
              <h2 id="bk-day" aria-live="polite">{lang === "en" ? heading.replace(",", "") : heading}</h2>
              <div className="bk-switch" role="group" aria-label={t("forms.booking.clock")}>
                <button type="button" aria-pressed={!h24} onClick={() => onClock(false)}>{t("forms.booking.clock12")}</button>
                <button type="button" aria-pressed={h24} onClick={() => onClock(true)}>{t("forms.booking.clock24")}</button>
              </div>
            </div>
            <div className="bk-list" tabIndex={-1}>
              {list.length === 0 && <p className="bk-nothing">{t("forms.booking.noneToday")}</p>}
              {parts.map(([name, from, to]) => {
                const group = list.filter((at) => { const h = Number(timeIn(zone, at).slice(0, 2)); return h >= from && h < to; });
                return group.length > 0 && (
                  <div key={name} role="group" aria-label={t(`forms.booking.${name}`)}>
                    <p className="bk-small">{t(`forms.booking.${name}`)}</p>
                    {group.map((at) => (
                      <div key={at} className="bk-slot" data-on={at === start}>
                        <button type="button" data-at={new Date(at).toISOString()} aria-pressed={at === start} onClick={() => onStart(at)}><i aria-hidden /><bdi>{showTime(lang, zone, h24, at)}</bdi></button>
                        {at === start && <button type="button" className="bk-next" onClick={onNext}>{t("forms.booking.next")}</button>}
                      </div>
                    ))}
                  </div>
                );
              })}
            </div>
          </section>
        </>
      ) : <p className="bk-none">{t("forms.booking.noTimes", { email: DEMO.email })}</p>}
    </div>
  );
}

// ── Step 2 ──
function Details({ lang, zone, length, h24, popup, start, values, setValues, guests, setGuests, draft, setDraft, onBack, onTimeGone, onSent }: Shared & {
  start: number; values: Values; setValues: (f: (v: Values) => Values) => void;
  guests: string[]; setGuests: (g: string[]) => void; draft: string; setDraft: (s: string) => void;
  onBack: () => void; onTimeGone: () => void; onSent: (guests: string[]) => void;
}) {
  const uid = useId();
  const form = useRef<HTMLFormElement>(null);
  const sending = useRef(false);
  const [status, setStatus] = useState<"idle" | "sending" | "failed">("idle");
  const [touched, setTouched] = useState<Partial<Record<BookingField, boolean>>>({});
  const [submitted, setSubmitted] = useState(false);
  const [server, setServer] = useState<BookingErrors>({});
  const [guestIssue, setGuestIssue] = useState(false);

  // An address typed in the colleague box but not added yet still counts
  const clean = normalizeBooking({ ...values, guests: draft.trim() ? [...guests, draft] : guests, start: new Date(start).toISOString(), length, zone });
  const set = <K extends keyof Values>(k: K, v: Values[K]) => {
    setValues((s) => ({ ...s, [k]: v }));
    setServer((e) => ({ ...e, [k]: undefined }));
  };
  // A message that appears while the mouse is down moves the form, and the click misses its target: wait for the release
  const pressed = useRef(false);
  useEffect(() => {
    const down = () => { pressed.current = true; };
    const up = () => { pressed.current = false; };
    addEventListener("pointerdown", down, true);
    addEventListener("pointerup", up, true);
    addEventListener("pointercancel", up, true);
    return () => {
      removeEventListener("pointerdown", down, true);
      removeEventListener("pointerup", up, true);
      removeEventListener("pointercancel", up, true);
    };
  }, []);
  const leave = (f: BookingField) => {
    const mark = () => setTouched((s) => (s[f] ? s : { ...s, [f]: true }));
    if (pressed.current) addEventListener("pointerup", () => setTimeout(mark), { once: true });
    else mark();
  };
  const errorOf = (f: BookingField) => server[f] ?? (submitted || touched[f] || (f === "guests" && guestIssue) ? fieldError(f, clean) : typingError(f, clean));
  const country = countryByIso(values.country);
  const errorText = (f: BookingField) => {
    const e = errorOf(f);
    const [min, max] = phoneLengths(values.country);
    const count = f === "phone" ? clean.phone.length : e === "notesLong" ? NOTES_MAX : DEMO.maxGuests;
    return e && t(e.includes(".") ? `validation.${e}` : `forms.booking.errors.${e}`, { country: regionName(lang, values.country, country?.name ?? ""), min, max, count });
  };
  const wrong = BOOKING_FIELDS.filter((f) => f !== "start" && (server[f] ?? fieldError(f, clean)));
  const suggestion = emailSuggestion(values.email);
  const example = useMemo(() => getExampleNumber(values.country as CountryCode, examples)?.nationalNumber ?? "", [values.country]);

  const id = (f: BookingField) => `${uid}-${f}`;
  const control = (f: BookingField, required = false) => {
    const e = errorOf(f);
    return { id: id(f), name: f, "data-field": f, "aria-required": required || undefined, "aria-invalid": !!e, "aria-describedby": e ? `${id(f)}-e` : undefined, onBlur: () => leave(f) };
  };
  const problem = (f: BookingField) => {
    const text = errorText(f);
    return text ? <p id={`${id(f)}-e`} className="bk-error">{text}</p> : null;
  };
  const label = (f: BookingField, text: string, required = false) => (
    <label htmlFor={id(f)}><span>{text}{required && <em aria-hidden>*</em>}</span>{!required && <small>{t("forms.booking.optional")}</small>}</label>
  );
  const text = (f: "name" | "email" | "company" | "role" | "website", required: boolean, more: React.InputHTMLAttributes<HTMLInputElement>) => (
    <div className="bk-field">
      {label(f, t(`forms.booking.${f}`), required)}
      <input {...control(f, required)} value={values[f]} onChange={(e) => set(f, e.target.value)} {...more} />
      {problem(f)}
      {f === "email" && suggestion && <button type="button" className="bk-suggest" onClick={() => set("email", suggestion)}>{t("forms.demo.useSuggestion", { email: suggestion })}</button>}
    </div>
  );

  const addGuest = () => {
    const g = draft.trim();
    if (!g) return;
    if (guestsError([...guests, g], clean.email)) return setGuestIssue(true);
    setGuests([...guests, g]);
    setDraft("");
    setGuestIssue(false);
  };

  async function send(e?: FormEvent) {
    e?.preventDefault();
    if (sending.current) return; // a double click sends once
    setSubmitted(true);
    const errors = validateBooking(clean);
    const firstWrong = BOOKING_FIELDS.find((f) => f !== "start" && errors[f]);
    if (firstWrong) {
      setStatus("idle");
      form.current?.querySelector<HTMLElement>(`[data-field="${firstWrong}"]`)?.focus();
      return;
    }
    if (errors.start) return onTimeGone();
    sending.current = true;
    setStatus("sending");
    setServer({});
    try {
      const res = await fetch("/api/demo", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...clean, ...salesforgeTracking() }) });
      const json = (await res.json()) as { ok: boolean; errors?: BookingErrors };
      if (json.ok) return onSent(clean.guests);
      if (json.errors?.start) return onTimeGone();
      if (json.errors && Object.keys(json.errors).length) {
        setServer(json.errors);
        setStatus("idle");
      } else setStatus("failed");
    } catch {
      setStatus("failed");
    } finally {
      sending.current = false;
    }
  }

  const H = popup ? "h2" : "h1";
  const range = showRange(lang, zone, h24, start, length);
  const busy = status === "sending";
  return (
    <div className="bk-card bk-two">
      <section className="bk-side">
        <Team>
          <div className="bk-chosen">
            <b>{showDate(lang, zone, start)}</b>
            <bdi>{range}</bdi>
            <ul>
              <li><Clock aria-hidden />{t("forms.booking.minutes", { count: length })}</li>
              <li><Video aria-hidden />{t("forms.booking.online")}</li>
              <li><Globe aria-hidden />{zoneText(zone, lang, start)}</li>
              {!sameClock(zone, DEMO.timeZone, start) && (
                <li><Clock aria-hidden />{t("forms.booking.businessTime", {
                  time: `${format(lang, DEMO.timeZone, "day", { weekday: "short", month: "short", day: "numeric" }).format(start)}, ${showRange(lang, DEMO.timeZone, h24, start, length)}`,
                  place: `${regionName(lang, countryOfZone(DEMO.timeZone) ?? "", DEMO.timeZoneName)} (${DEMO.timeZoneAbbr})`,
                })}</li>
              )}
            </ul>
          </div>
          <button type="button" className="bk-link" onClick={onBack}>{t("forms.booking.changeTime")}</button>
        </Team>
      </section>

      <form ref={form} className="bk-form" onSubmit={send} noValidate>
        <H tabIndex={-1} data-step-heading>{t("forms.booking.stepDetails")}</H>
        <p className="bk-lead">{t("forms.booking.linkToYou")}</p>

        <fieldset className="bk-how">
          <legend>{t("forms.booking.how")}</legend>
          <label data-on="true"><input type="radio" name="meet" defaultChecked /><span><b>{t("forms.booking.atTime")}</b>{format(lang, zone, "day", { weekday: "short", month: "short", day: "numeric" }).format(start)}, {showTime(lang, zone, h24, start)}</span></label>
          <label data-off="true"><input type="radio" name="meet" disabled /><span><b>{t("forms.booking.meetNow")}</b>{t("forms.booking.meetNowOff")}</span></label>
        </fieldset>

        <div className="bk-grid">
          {text("name", true, { autoComplete: "name", maxLength: 100 })}
          {text("email", true, { type: "email", inputMode: "email", autoComplete: "email", maxLength: 260, placeholder: t("forms.demo.emailPlaceholder") })}
          {text("company", true, { autoComplete: "organization", maxLength: 140 })}
          <div className="bk-field">
            {label("size", t("forms.booking.size"), true)}
            <select {...control("size", true)} value={values.size} onChange={(e) => set("size", e.target.value)}>
              <option value="" disabled>{t("forms.booking.choose")}</option>
              {DEMO.teamSizes.map((s) => <option key={s} value={s}>{s === "Just me" ? t("forms.booking.justMe") : s}</option>)}
            </select>
            {problem("size")}
          </div>
          <div className="bk-row">
          <div className="bk-field">
            {label("phone", t("forms.booking.phone"), true)}
            <div className="bk-phone">
              <CountrySelect value={values.country} onChange={(iso) => set("country", iso)} />
              <input
                {...control("phone", true)} type="tel" inputMode="tel" autoComplete="tel" dir="ltr" placeholder={example} value={values.phone}
                onChange={(e) => {
                  const next = readPhone(e.target.value, values.country);
                  setValues((s) => ({ ...s, ...next }));
                  setServer((s) => ({ ...s, phone: undefined }));
                }}
              />
            </div>
            {problem("phone")}
          </div>
          {text("role", false, { autoComplete: "organization-title", maxLength: 100 })}
          </div>
          <div className="bk-field">
            {label("purpose", t("forms.booking.purpose"), true)}
            <select {...control("purpose", true)} value={values.purpose} onChange={(e) => set("purpose", e.target.value)}>
              <option value="" disabled>{t("forms.booking.choose")}</option>
              {DEMO.topics.map((x) => <option key={x.id} value={x.id}>{t(`forms.booking.topics.${x.id}`)}</option>)}
            </select>
            {problem("purpose")}
          </div>
          {text("website", false, { inputMode: "url", autoComplete: "url", maxLength: 220, placeholder: "example.com", dir: "ltr" })}
          <div className="bk-field bk-wide">
            {label("notes", t("forms.booking.notes"))}
            <textarea {...control("notes")} rows={3} maxLength={NOTES_MAX} value={values.notes} onChange={(e) => set("notes", e.target.value)} />
            <p className="bk-count" dir="ltr" aria-hidden>{values.notes.length}/{NOTES_MAX}</p>
            {problem("notes")}
          </div>
          <div className="bk-field bk-wide">
            {label("guests", t("forms.booking.guests", { count: DEMO.maxGuests }))}
            {guests.length > 0 && (
              <ul className="bk-guests">
                {guests.map((g) => <li key={g}><bdi>{g}</bdi><button type="button" aria-label={t("forms.booking.removeGuest", { email: g })} onClick={() => { setGuests(guests.filter((x) => x !== g)); setGuestIssue(false); }}><X aria-hidden /></button></li>)}
              </ul>
            )}
            <div className="bk-add">
              <input
                {...control("guests")} onBlur={() => draft.trim() && leave("guests")} type="email" inputMode="email" autoComplete="off" value={draft} placeholder={t("forms.demo.emailPlaceholder")}
                onChange={(e) => { setDraft(e.target.value); setGuestIssue(false); setServer((s) => ({ ...s, guests: undefined })); }}
                onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); addGuest(); } }}
              />
              <button type="button" onClick={addGuest} disabled={guests.length >= DEMO.maxGuests}><Plus aria-hidden />{t("forms.booking.add")}</button>
            </div>
            {problem("guests")}
          </div>
          <div className="bk-field bk-wide">
            <div className="bk-consent">
              <input {...control("consent", true)} type="checkbox" checked={values.consent} onChange={(e) => set("consent", e.target.checked)} />
              <label htmlFor={id("consent")}>
                {rich(t("forms.booking.consent", { brand: DEMO.brand }), { link: (c) => <Link href={DEMO.privacyPath} target="_blank">{c}</Link> })}<em aria-hidden>*</em>
              </label>
            </div>
            {problem("consent")}
          </div>
        </div>

        {status === "failed" && (
          <p role="alert" className="bk-failed">
            <b>{t("forms.booking.failedTitle")}</b>{" "}
            {rich(t("forms.booking.failedBody"), {
              retry: (c) => <button type="button" onClick={() => send()}>{c}</button>,
              mail: () => <a href={`mailto:${DEMO.email}`}>{DEMO.email}</a>,
            })}
          </p>
        )}
        <div className="bk-actions">
          <button type="button" className="bk-back" onClick={onBack} disabled={busy}><ArrowLeft className="rtl:rotate-180" aria-hidden />{t("forms.booking.back")}</button>
          <p role="alert" className="bk-error">{submitted && !busy && wrong.length > 0 ? t("forms.booking.fixCount", { count: wrong.length }) : ""}</p>
          <button type="submit" className="bk-main" disabled={busy}>{busy && <LoaderCircle className="bk-spin" aria-hidden />}{t(busy ? "forms.booking.submitting" : "forms.booking.submit")}</button>
        </div>
      </form>
    </div>
  );
}

// ── Step 3 ──
function Done({ lang, zone, length, h24, popup, start, values, guests, onClose }: Shared & { start: number; values: Values; guests: string[]; onClose?: () => void }) {
  const H = popup ? "h2" : "h1";
  const invite = { start, length, title: `${t("forms.booking.callName")} · ${DEMO.brand}`, text: t("forms.booking.linkLater"), organizer: DEMO.email, brand: DEMO.brand };
  const email = values.email.trim();
  const rows: [string, ReactNode][] = [
    [t("forms.booking.what"), <b key="v">{t("forms.booking.callName")} ({t("forms.booking.minutesShort", { count: length })})</b>],
    [t("forms.booking.when"), <Fragment key="v"><b>{showDate(lang, zone, start)} · <bdi>{showRange(lang, zone, h24, start, length)}</bdi></b><span>{zoneText(zone, lang, start)}</span></Fragment>],
    [t("forms.booking.who"), <Fragment key="v"><b>{values.name.trim()} · {values.company.trim()}</b>{guests.map((g) => <span key={g}>+ <bdi>{g}</bdi></span>)}</Fragment>],
    [t("forms.booking.about"), <b key="v">{t(`forms.booking.topics.${values.purpose}`)}</b>],
    [t("forms.booking.link"), <span key="v">{t("forms.booking.linkLater")}</span>],
  ];
  const download = () => {
    const url = URL.createObjectURL(new Blob([inviteFile(invite)], { type: "text/calendar;charset=utf-8" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = `${DEMO.brand.toLowerCase()}-call.ics`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };
  return (
    <div className="bk-card bk-three">
      <div className="bk-done">
        <span className="bk-tick" aria-hidden><Check /></span>
        <H tabIndex={-1} data-step-heading>{t("forms.booking.doneTitle")}</H>
        <p className="bk-lead">{fill(t("forms.booking.doneNote"), { email: <b><bdi>{email}</bdi></b> })}</p>
        <dl>{rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
        <div className="bk-after">
          <a className="bk-main" href={googleCalendarUrl(invite)} target="_blank" rel="noopener noreferrer"><CalendarPlus aria-hidden />{t("forms.booking.google")}</a>
          <button type="button" className="bk-back" onClick={download}><Download aria-hidden />{t("forms.booking.ics")}</button>
          {popup ? <button type="button" className="bk-quiet" onClick={onClose}>{t("forms.demo.close")}</button> : <Link className="bk-quiet" href="/">{t("forms.booking.home")}</Link>}
        </div>
      </div>
      <div className="bk-then">
        <h3>{t("forms.booking.nextTitle")}</h3>
        <ul>
          <li><p><b>{t("forms.booking.toTeam")}</b><small>{t("forms.booking.callName")}</small></p><span data-ok="true">{t("forms.booking.sent")}</span></li>
          <li><p><b>{t("forms.booking.toYou")}</b><small><bdi>{email}</bdi></small></p><span>{t("forms.booking.follow")}</span></li>
        </ul>
      </div>
    </div>
  );
}
