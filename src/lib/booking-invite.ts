/** Calendar entries for a requested call. They are tentative: the team still has to confirm the time. */
export type Invite = { start: number; length: number; title: string; text: string; organizer: string; brand: string };

const stamp = (at: number) => new Date(at).toISOString().replace(/[-:]|\.\d{3}/g, "");
const end = (i: Invite) => i.start + i.length * 60000;

export function googleCalendarUrl(i: Invite): string {
  const q = new URLSearchParams({ action: "TEMPLATE", text: i.title, dates: `${stamp(i.start)}/${stamp(end(i))}`, details: i.text });
  return `https://calendar.google.com/calendar/render?${q}`;
}

const escape = (s: string) => s.replace(/[\\;,]/g, (c) => `\\${c}`).replace(/\r?\n/g, "\\n");
/** Lines may hold 75 bytes; longer ones continue on the next line after a space. */
function fold(line: string): string {
  const out: string[] = [];
  let cur = "", size = 0;
  for (const ch of line) {
    const n = new TextEncoder().encode(ch).length;
    if (size + n > 74) {
      out.push(cur);
      cur = " ";
      size = 1;
    }
    cur += ch;
    size += n;
  }
  return [...out, cur].join("\r\n");
}

export function inviteFile(i: Invite, now: number = Date.now()): string {
  return [
    "BEGIN:VCALENDAR", "VERSION:2.0", `PRODID:-//${i.brand}//Book a Call//EN`, "CALSCALE:GREGORIAN", "METHOD:PUBLISH", "BEGIN:VEVENT",
    `UID:${stamp(i.start)}-${stamp(now)}@${i.organizer.split("@")[1]}`, `DTSTAMP:${stamp(now)}`, `DTSTART:${stamp(i.start)}`, `DTEND:${stamp(end(i))}`,
    `SUMMARY:${escape(i.title)}`, `DESCRIPTION:${escape(i.text)}`, `ORGANIZER;CN=${i.brand}:mailto:${i.organizer}`, "STATUS:TENTATIVE", "END:VEVENT", "END:VCALENDAR", "",
  ].map(fold).join("\r\n");
}
