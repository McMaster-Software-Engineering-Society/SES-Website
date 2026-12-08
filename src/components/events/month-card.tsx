import { headingClass } from "@components/ui/styles";
import type { SiteEvent } from "types/site-event";
import { formatDay } from "@utils/dates";
import { eventsOn } from "@utils/events";
import { monthCells } from "@utils/months";
import CalendarDay from "./calendar-day";
import MonthEvents from "./month-events";

type Props = { month: string; events: SiteEvent[] };

const weekdays = ["S", "M", "T", "W", "T", "F", "S"];

export default function MonthCard({ month, events }: Readonly<Props>) {
  const inMonth = events
    .filter((event) => event.start.startsWith(month))
    .sort((a, b) => a.start.localeCompare(b.start));

  return (
    <div className="h-full rounded-card border border-rule p-4">
      <h3 className={`${headingClass} text-lg`}>
        {formatDay(`${month}-01`, { month: "long", year: "numeric" })}
      </h3>
      <div className="mt-3 grid grid-cols-7 gap-1 text-center font-code text-xs">
        {weekdays.map((weekday, index) => (
          <span key={index} aria-hidden="true" className="text-ink-muted">
            {weekday}
          </span>
        ))}
        {monthCells(month).map((day, index) =>
          day ? (
            <CalendarDay
              key={day}
              day={day}
              events={eventsOn(events, day)}
              column={index % 7}
            />
          ) : (
            <span key={index} />
          ),
        )}
      </div>
      <MonthEvents events={inMonth} />
    </div>
  );
}
