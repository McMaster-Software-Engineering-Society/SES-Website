import { timeZone } from "data/events";
import type { SiteEvent } from "types/site-event";

export const compactStamp = (stamp: string) =>
  `${stamp.replace(/[-:]/g, "")}00`;

export const calendarLinks = (event: SiteEvent) => {
  const google = new URLSearchParams({
    action: "TEMPLATE",
    text: event.title,
    dates: `${compactStamp(event.start)}/${compactStamp(event.end)}`,
    ctz: timeZone,
    details: event.summary,
    location: event.location,
  });
  // Outlook has no timezone parameter and reads these as the visitor's time.
  const outlook = new URLSearchParams({
    subject: event.title,
    startdt: `${event.start}:00`,
    enddt: `${event.end}:00`,
    body: event.summary,
    location: event.location,
  });
  return [
    {
      label: "Google Calendar",
      href: `https://www.google.com/calendar/render?${google}`,
    },
    {
      label: "Outlook",
      href: `https://outlook.live.com/calendar/0/deeplink/compose?${outlook}`,
    },
  ];
};
