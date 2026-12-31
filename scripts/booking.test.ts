/** Book a Call tests: npm run test:booking. Offered times (other zones, clock changes), field rules, invites. Sends nothing. */
import { test } from "node:test";
import assert from "node:assert/strict";
import { join, resolve } from "node:path";
import { readFileSync } from "node:fs";
import { createJiti } from "jiti";
import { getExampleNumber } from "libphonenumber-js/max";
import examples from "libphonenumber-js/examples.mobile.json";

const root = resolve(import.meta.dirname, "..");
const jiti = createJiti(import.meta.url, { alias: { "@/": join(root, "src") + "/" } });
const b = (await jiti.import(join(root, "src/lib/booking.ts"))) as typeof import("../src/lib/booking");
const { DEMO } = (await jiti.import(join(root, "src/content/demo.ts"))) as typeof import("../src/content/demo");
const { dateIn, timeIn, weekday, addDays } = (await jiti.import(join(root, "src/lib/time.ts"))) as typeof import("../src/lib/time");
const { googleCalendarUrl, inviteFile } = (await jiti.import(join(root, "src/lib/booking-invite.ts"))) as typeof import("../src/lib/booking-invite");

const { BOOKING_TEXTS } = (await jiti.import(join(root, "src/content/booking-texts.ts"))) as typeof import("../src/content/booking-texts");
const { COUNTRIES } = (await jiti.import(join(root, "src/lib/countries.ts"))) as typeof import("../src/lib/countries");

const NOW = Date.parse("2026-12-30T06:00:00Z"); // Wed 11:30 in India
const good = b.normalizeBooking({
  name: "Asha Rao", email: "asha@company.com", company: "Rao & Sons", size: "11–50", country: "IN", phone: "9876543210", role: "", purpose: "demo", website: "", notes: "",
  guests: [], consent: true, start: "2026-12-31T04:30:00.000Z", length: 30, zone: "Asia/Kolkata",
});
const err = (patch: Partial<typeof good>, field: Parameters<typeof b.fieldError>[0]) => b.fieldError(field, { ...good, ...patch }, NOW);

test("start times: the whole call fits into the hours and outside the break", () => {
  assert.deepEqual(b.startTimes(30), ["10:00", "10:30", "11:00", "11:30", "12:00", "12:30", "14:00", "14:30", "15:00", "15:30", "16:00", "16:30", "17:00", "17:30"]);
  assert.deepEqual(b.startTimes(15), b.startTimes(30));
  assert.deepEqual(b.startTimes(45), ["10:00", "10:30", "11:00", "11:30", "12:00", "14:00", "14:30", "15:00", "15:30", "16:00", "16:30", "17:00"]);
});

test("offered days: today to 45 days ahead, working days only", () => {
  const days = [...b.startsByDay(b.offeredStarts(30, NOW), DEMO.timeZone).keys()];
  assert.equal(days[0], "2026-12-30");
  assert.equal(days.at(-1), addDays("2026-12-30", 45));
  assert.ok(days.every((d) => (DEMO.days as readonly number[]).includes(weekday(d))));
  assert.ok(!days.includes("2027-01-03")); // Sunday
  assert.deepEqual(b.offeredStarts(20, NOW), []);
  assert.ok(!b.isOffered(NOW, 30, NOW));
  assert.ok(!b.isOffered(Date.parse("2026-12-31T04:35:00Z"), 30, NOW));
});

test("today: only times still to come, and nothing once the last one has passed", () => {
  const today = (time: string, length = 30) => (b.startsByDay(b.offeredStarts(length, Date.parse(`2026-12-31T${time}:00+05:30`)), DEMO.timeZone).get("2026-12-31") ?? []).map((at) => timeIn(DEMO.timeZone, at));
  assert.deepEqual(today("11:33"), ["12:00", "12:30", "14:00", "14:30", "15:00", "15:30", "16:00", "16:30", "17:00", "17:30"]);
  assert.equal(today("08:00").length, 14);
  assert.equal(today("11:29")[0], "11:30");
  assert.equal(today("11:30")[0], "12:00"); // a time that starts now has started
  assert.deepEqual(today("17:31"), []);
  assert.deepEqual(today("17:01", 45), []);
  // The next day starts by itself at midnight, business time
  assert.equal(dateIn(DEMO.timeZone, b.offeredStarts(30, Date.parse("2026-12-31T18:31:00Z"))[0]), "2027-01-01");
  // The server's check
  const at = (time: string) => ({ ...good, start: new Date(Date.parse(`2026-12-31T${time}:00+05:30`)).toISOString() });
  const now = Date.parse("2026-12-31T11:33:00+05:30");
  assert.equal(b.validateBooking(at("10:30"), now).start, "timeGone");
  assert.equal(b.validateBooking(at("12:00"), now).start, undefined);
  assert.equal(b.validateBooking({ ...good, start: "2026-12-30T06:30:00.000Z" }, now).start, "timeGone");
});

test("another zone: times and days move to the visitor's calendar", () => {
  const first = b.offeredStarts(30, NOW)[0];
  assert.equal(new Date(first).toISOString(), "2026-12-30T06:30:00.000Z"); // 12:00 in India
  assert.equal(`${dateIn("America/Los_Angeles", first)} ${timeIn("America/Los_Angeles", first)}`, "2026-12-29 22:30");
  const la = b.startsByDay(b.offeredStarts(30, NOW), "America/Los_Angeles");
  assert.equal([...la.keys()][0], "2026-12-29");
  assert.equal([...la.values()].flat().length, b.offeredStarts(30, NOW).length);
  assert.equal(timeIn("Asia/Kathmandu", first), "12:15");
});

test("clock changes: the visitor's time moves by an hour, the business time does not", () => {
  // New York: 14 Mar 2027; London: 28 Mar 2027 and back 31 Oct 2027
  const at = (now: string, day: string, zone: string) => {
    const s = b.offeredStarts(30, Date.parse(now)).find((x) => dateIn(DEMO.timeZone, x) === day)!;
    assert.equal(timeIn(DEMO.timeZone, s), "10:00");
    return timeIn(zone, s);
  };
  assert.equal(at("2027-03-10T06:00:00Z", "2027-03-13", "America/New_York"), "23:30");
  assert.equal(at("2027-03-10T06:00:00Z", "2027-03-16", "America/New_York"), "00:30");
  assert.equal(at("2027-03-20T06:00:00Z", "2027-03-27", "Europe/London"), "04:30");
  assert.equal(at("2027-03-20T06:00:00Z", "2027-03-29", "Europe/London"), "05:30");
  assert.equal(at("2027-10-20T06:00:00Z", "2027-10-30", "Europe/London"), "05:30");
  assert.equal(at("2027-10-20T06:00:00Z", "2027-11-01", "Europe/London"), "04:30");
});

test("a complete request has no errors; an empty one names every required field", () => {
  assert.deepEqual(b.validateBooking(good, NOW), {});
  assert.deepEqual(b.validateBooking(b.normalizeBooking({}), NOW), {
    name: "nameRequired", email: "emailRequired", company: "companyRequired", size: "sizeRequired", phone: "phoneRequired", purpose: "purposeRequired", consent: "consentRequired", start: "timeGone",
  });
});

test("name, email, company, role", () => {
  for (const name of ["Asha Rao", "Seán O'Brien", "अनीता राव", "Jean-Luc", "Li"]) assert.equal(err({ name }, "name"), undefined, name);
  for (const [name, e] of [["A", "name.length"], ["Ab ".repeat(21), "name.length"], ["aaaa", "name.fake"], ["Asha 2", "nameChars"], ["<b>Asha</b>", "nameChars"], ["asha@x.com", "nameChars"]]) assert.equal(err({ name }, "name"), e, name);
  for (const email of ["a.b+c@company.co.in", "x@sub.company.com"]) assert.equal(err({ email }, "email"), undefined, email);
  for (const [email, e] of [["asha", "emailAt"], ["a@", "emailDomain"], ["a@b", "emailDomain"], ["a@b.", "emailDomain"], ["a b@c.com", "emailSpace"], ["a@@c.com", "emailInvalid"], ["a..b@c.com", "emailInvalid"], ["a@gmail.con", "emailInvalid"], ["@c.com", "emailInvalid"]]) assert.equal(err({ email }, "email"), e, email);
  assert.equal(err({ email: "a@mailinator.com" }, "email"), "emailTemporary");
  assert.equal(b.emailSuggestion("a@gmial.com"), "a@gmail.com");
  assert.equal(b.emailSuggestion("a@gmail.con"), "a@gmail.com");
  assert.equal(b.emailSuggestion("a@gmail.com"), null);
  for (const company of ["3M", "Booking.com", "Rao & Sons (Pvt.) Ltd.", "राव एंड संस", "HP"]) assert.equal(err({ company }, "company"), undefined, company);
  for (const [company, e] of [["https://spam.com", "company.links"], ["<b>x</b>", "company.chars"], ["12345", "company.noLetter"], ["--", "company.noLetter"], ["x", "company.length"], ["Ab ".repeat(40), "company.length"], ["aaaaaaa", "company.repeatedChars"]]) assert.equal(err({ company }, "company"), e, company);
  assert.equal(err({ role: "HR <b>" }, "role"), "plainText");
  assert.equal(err({ role: "" }, "role"), undefined);
});

test("phone: real numbers of the chosen country; a pasted dial code is removed", () => {
  assert.equal(b.phoneNumber("9876543210", "IN"), "+919876543210");
  assert.equal(b.phoneNumber("2025550123", "US"), "+12025550123");
  for (const [n, c] of [["12345", "IN"], ["9999999999", "IN"], ["1234567890", "US"], ["9876543210", "XX"], ["", "IN"]]) assert.equal(b.phoneNumber(n, c), null, `${n} ${c}`);
  for (const [phone, country, e] of [["98765", "IN", "phone.lengthCountryExact"], ["98765432101", "IN", "phone.lengthCountryExact"], ["9999999999", "IN", "phone.fake"], ["1234567890", "US", "phone.fake"], ["1000000001", "IN", "phoneInvalid"], ["123", "AT", "phoneInvalid"], ["664123456", "AT", undefined], ["91123456789", "AR", undefined], ["", "IN", "phoneRequired"], ["9876543210", "IN", undefined]] as const) assert.equal(err({ phone, country }, "phone"), e, `${phone} ${country}`);
  assert.deepEqual(b.readPhone("+91 98765-43210", "IN"), { phone: "9876543210", country: "IN" });
  assert.deepEqual(b.readPhone("0091 98765 43210", "IN"), { phone: "9876543210", country: "IN" });
  assert.deepEqual(b.readPhone("919876543210", "IN"), { phone: "9876543210", country: "IN" });
  assert.deepEqual(b.readPhone("+44 7400 123456", "IN"), { phone: "7400123456", country: "GB" });
  assert.deepEqual(b.readPhone("98765abc", "IN"), { phone: "98765", country: "IN" });
});

test("website, notes, colleagues, choices", () => {
  for (const website of ["", "example.com", "https://www.example.co.in/path"]) assert.equal(err({ website }, "website"), undefined, website);
  for (const website of ["example", "javascript:alert(1)", "http://a b.com", "https://u:p@example.com"]) assert.equal(err({ website }, "website"), "websiteInvalid", website);
  assert.equal(err({ notes: "x".repeat(600) }, "notes"), undefined);
  assert.equal(err({ notes: "x".repeat(601) }, "notes"), "notesLong");
  assert.equal(err({ notes: "see https://x.com" }, "notes"), "notesLinks");
  assert.equal(err({ guests: ["b@company.com", "c@company.com"] }, "guests"), undefined);
  assert.equal(err({ guests: ["b@"] }, "guests"), "emailDomain");
  assert.equal(err({ guests: ["b@@c.com"] }, "guests"), "guestInvalid");
  assert.equal(err({ guests: ["b@mailinator.com"] }, "guests"), "emailTemporary");
  assert.equal(err({ guests: ["ASHA@company.com"] }, "guests"), "guestOwn");
  assert.equal(err({ guests: ["b@company.com", "B@company.com"] }, "guests"), "guestTwice");
  assert.equal(err({ guests: [1, 2, 3, 4, 5, 6].map((n) => `p${n}@company.com`) }, "guests"), "guestMax");
  assert.equal(err({ size: "a lot" }, "size"), "sizeRequired");
  assert.equal(err({ purpose: "x" }, "purpose"), "purposeRequired");
  assert.equal(err({ consent: false }, "consent"), "consentRequired");
  assert.equal(err({ zone: "Mars/Base" }, "start"), "timeGone");
});

test("phone lengths in the message fit a real number of every country", () => {
  const wrong = COUNTRIES.filter((c) => {
    const n = getExampleNumber(c.iso as never, examples as never)?.nationalNumber;
    return n && ((b.fieldError("phone", { ...good, phone: "123", country: c.iso }, NOW) !== "phoneInvalid" && (n.length < c.min || n.length > c.max)) || b.fieldError("phone", { ...good, phone: n, country: c.iso }, NOW));
  });
  assert.deepEqual(wrong.map((c) => c.iso + " " + c.min + "-" + c.max + " example " + getExampleNumber(c.iso as never, examples as never)?.nationalNumber), []);
});

test("every message has a text", () => {
  const ids = [...readFileSync(join(root, "src/lib/booking.ts"), "utf8").split("export type BookingError =")[1].split(";")[0].matchAll(/"([\w.]+)"/g)].map((m) => m[1]);
  assert.ok(ids.length > 25);
  for (const id of ids) {
    const path = (id.includes(".") ? "validation." : "forms.booking.errors.") + id;
    assert.equal(typeof path.split(".").reduce<unknown>((x, k) => (x as Record<string, unknown> | undefined)?.[k], BOOKING_TEXTS), "string", path);
  }
});

test("calendar invite: tentative, right times, long lines folded", () => {
  const i = { start: Date.parse("2026-12-31T04:30:00Z"), length: 45, title: "Demo; a, b", text: "Ein sehr langer Text mit Umlauten äöü ".repeat(5), organizer: "x@example.com", brand: "Brand" };
  const file = inviteFile(i, NOW);
  assert.match(file, /DTSTART:20261231T043000Z\r\nDTEND:20261231T051500Z/);
  assert.match(file, /STATUS:TENTATIVE/);
  assert.match(file, /SUMMARY:Demo\\; a\\, b/);
  assert.ok(file.split("\r\n").every((l) => Buffer.byteLength(l) <= 75));
  assert.equal(new URL(googleCalendarUrl(i)).searchParams.get("dates"), "20261231T043000Z/20261231T051500Z");
});
