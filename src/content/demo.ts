/**
 * Book a Demo schedule: the ONE place to change it.
 * The time zone follows the site's published hours ("Mon–Fri · 9:00–18:00 IST").
 * OWNER TO CONFIRM: demo days (Monday to Saturday) and the start times.
 */
export const DEMO = {
  timeZone: "Asia/Kolkata",
  /** Short name used in "India time (IST)". */
  timeZoneName: "India",
  timeZoneAbbr: "IST",
  /** 0 = Sunday. */
  days: [1, 2, 3, 4, 5, 6],
  /** Start times in the business time zone. */
  slots: ["10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00"],
  /** Bookable window, counted from today in the business time zone. */
  firstDay: 1,
  lastDay: 45,
} as const;

export const DEMO_PATH = "/book-demo";
