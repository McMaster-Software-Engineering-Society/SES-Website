import { timeZone } from "data/events";
import type { SiteEvent } from "types/site-event";
import { compactStamp } from "./calendar-links";

const zoneRules = [
  "BEGIN:VTIMEZONE",
  `TZID:${timeZone}`,
  "BEGIN:DAYLIGHT",
  "DTSTART:19700308T020000",
  "RRULE:FREQ=YEARLY;BYMONTH=3;BYDAY=2SU",
  "TZOFFSETFROM:-0500",
  "TZOFFSETTO:-0400",
  "END:DAYLIGHT",
  "BEGIN:STANDARD",
  "DTSTART:19701101T020000",
  "RRULE:FREQ=YEARLY;BYMONTH=11;BYDAY=1SU",
  "TZOFFSETFROM:-0400",
  "TZOFFSETTO:-0500",
  "END:STANDARD",
  "END:VTIMEZONE",
];

const escapeText = (text: string) =>
  text.replace(/[\\;,]/g, "\\$&").replace(/\r?\n/g, "\\n");

// The format caps lines at 75 bytes; a leading space continues the line.
const fold = (line: string) => {
  const encoder = new TextEncoder();
  let folded = "";
  let size = 0;
  for (const character of line) {
    const bytes = encoder.encode(character).length;
    if (size + bytes > 75) {
      folded += "\r\n ";
      size = 1;
    }
    folded += character;
    size += bytes;
  }
  return folded;
};

export const buildCalendar = (
  events: SiteEvent[],
  site: URL,
  builtAt: Date,
) => {
  const created = `${builtAt.toISOString().slice(0, 19).replace(/[-:]/g, "")}Z`;
  const entries = events.flatMap((event) => [
    "BEGIN:VEVENT",
    `UID:${event.slug}@${site.hostname}`,
    `DTSTAMP:${created}`,
    `DTSTART;TZID=${timeZone}:${compactStamp(event.start)}`,
    `DTEND;TZID=${timeZone}:${compactStamp(event.end)}`,
    `SUMMARY:${escapeText(event.title)}`,
    `LOCATION:${escapeText(event.location)}`,
    `DESCRIPTION:${escapeText(event.summary)}`,
    `URL:${new URL(`/events/${event.slug}/`, site)}`,
    "END:VEVENT",
  ]);
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//McMaster SES//Events//EN",
    "X-WR-CALNAME:McMaster SES",
    ...zoneRules,
    ...entries,
    "END:VCALENDAR",
  ];
  return `${lines.map(fold).join("\r\n")}\r\n`;
};
