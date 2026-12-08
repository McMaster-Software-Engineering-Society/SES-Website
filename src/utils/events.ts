import type { EventKind } from "data/events";
import type { SiteEvent } from "types/site-event";
import { addDays, daysBetween, formatDay, formatTime } from "./dates";

export type KindFilter = EventKind | "all";

export const splitEvents = (events: SiteEvent[], now: string) => {
  const sorted = [...events].sort((a, b) => a.start.localeCompare(b.start));
  return {
    upcoming: sorted.filter((event) => event.end >= now),
    past: sorted.filter((event) => event.end < now).reverse(),
  };
};

export const filterByKind = (events: SiteEvent[], kind: KindFilter) =>
  kind === "all" ? events : events.filter((event) => event.kind === kind);

// 24 hours or more. A party that ends after midnight still belongs to one day.
const isMultiDay = ({ start, end }: SiteEvent) => {
  const days = daysBetween(start, end);
  return days > 1 || (days === 1 && end.slice(11) >= start.slice(11));
};

export const eventDays = (event: SiteEvent) => {
  const length = isMultiDay(event) ? daysBetween(event.start, event.end) : 0;
  return Array.from({ length: length + 1 }, (_, index) =>
    addDays(event.start, index),
  );
};

export const eventsOn = (events: SiteEvent[], day: string) =>
  events.filter((event) => eventDays(event).includes(day));

export const formatEventTime = (event: SiteEvent) =>
  isMultiDay(event)
    ? "All day"
    : `${formatTime(event.start)} – ${formatTime(event.end)}`;

export const formatEventDate = (event: SiteEvent) => {
  const first = formatDay(event.start, { month: "short", day: "numeric" });
  const year = event.start.slice(0, 4);
  if (!isMultiDay(event)) return `${first} · ${year}`;
  const sameMonth = event.start.slice(0, 7) === event.end.slice(0, 7);
  const last = formatDay(event.end, {
    month: sameMonth ? undefined : "short",
    day: "numeric",
  });
  return `${first}–${last} · ${year}`;
};

const academicYear = (stamp: string) => {
  const year = Number(stamp.slice(0, 4));
  const first = Number(stamp.slice(5, 7)) >= 9 ? year : year - 1;
  return `${first}–${String(first + 1).slice(2)}`;
};

export const groupByAcademicYear = (events: SiteEvent[]) => {
  const groups = new Map<string, SiteEvent[]>();
  for (const event of events) {
    const year = academicYear(event.start);
    groups.set(year, [...(groups.get(year) ?? []), event]);
  }
  return [...groups];
};
