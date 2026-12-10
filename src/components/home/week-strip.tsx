import type { SiteEvent } from "types/site-event";
import { addDays, formatDay, startOfWeek } from "@utils/dates";
import { eventsOn } from "@utils/events";
import StripEvent from "./strip-event";

type Props = { events: SiteEvent[]; today: string; nextSlug?: string };

export default function WeekStrip({
  events,
  today,
  nextSlug,
}: Readonly<Props>) {
  const days = Array.from({ length: 7 }, (_, index) =>
    addDays(startOfWeek(today), index),
  );

  return (
    <ol className="mt-8 grid border-t border-white/20 md:grid-cols-7">
      {days.map((day) => {
        const dayEvents = eventsOn(events, day);
        const isToday = day === today;
        // Phones stack the days, so empty ones are left out there.
        const hidden = dayEvents.length === 0 && !isToday;
        return (
          <li
            key={day}
            className={`min-w-0 border-white/15 py-3 max-md:border-b md:min-h-44 md:border-r md:px-2 md:last:border-r-0 ${isToday ? "bg-white/5 max-md:px-2" : ""} ${hidden ? "max-md:hidden" : ""}`}>
            <p
              className={`font-code text-xs uppercase ${isToday ? "text-gold" : "text-blush"}`}>
              {formatDay(day, { weekday: "short" })}
              {isToday && " · today"}
            </p>
            {dayEvents.map((event) => (
              <StripEvent
                key={event.slug}
                event={event}
                highlighted={event.slug === nextSlug}
              />
            ))}
          </li>
        );
      })}
    </ol>
  );
}
