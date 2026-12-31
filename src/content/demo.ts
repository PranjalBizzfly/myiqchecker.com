/**
 * Book a Call settings: the ONE place to change them (page, popup, server check and Salesforge all read this file).
 * The deals pages also use the time zone. Visible texts are in src/locales/<lang>.json under forms.booking.
 * OWNER TO CONFIRM: working days, hours, break, call lengths and topics.
 */
import { SITE } from "../lib/site"; // relative: next.config.ts also reads this file

export const DEMO = {
  brand: SITE.name,
  email: SITE.email.hello,
  privacyPath: "/privacy-policy",

  timeZone: "Asia/Kolkata",
  /** Short name used beside business times. */
  timeZoneName: "India",
  timeZoneAbbr: "IST",
  /** 0 = Sunday. */
  days: [1, 2, 3, 4, 5, 6],
  /** Working hours and breaks in the business time zone. A whole call must fit inside them. */
  open: "10:00",
  close: "18:00",
  breaks: [["13:00", "14:00"]],
  /** Minutes between two start times. */
  step: 30,
  /** Call lengths in minutes. */
  lengths: [15, 30, 45],
  defaultLength: 30,
  /** Bookable days, counted from today (0 = today; times that have passed are never offered) */
  firstDay: 0,
  lastDay: 45,

  /** `label` is what Salesforge receives; the page shows forms.booking.topics.<id>. */
  topics: [
    { id: "demo", label: "Product demo" },
    { id: "pricing", label: "Organization pricing" },
    { id: "candidates", label: "Candidate assessment" },
    { id: "team", label: "Team assessment" },
    { id: "api", label: "API and integrations" },
    { id: "partnership", label: "Partnership" },
    { id: "other", label: "Other" },
  ],
  /** Sent as written. The page translates "Just me". */
  teamSizes: ["Just me", "2–10", "11–50", "51–200", "201–1,000", "1,000+"],
  maxGuests: 5,
} as const;

export const DEMO_PATH = "/book-demo";
