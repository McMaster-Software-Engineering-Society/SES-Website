import { focusClass } from "@components/ui/styles";
import type { SiteEvent } from "types/site-event";
import { formatDay } from "@utils/dates";
import EventPreview from "./event-preview";

type Props = { day: string; events: SiteEvent[]; column: number };

// Rows are at least 44px tall so a day is easy to tap on small phones; the
// visible square stays square inside it.
const rowClass = "flex min-h-11 items-center";
const squareClass =
  "flex aspect-square w-full items-center justify-center rounded-lg";

export default function CalendarDay({ day, events, column }: Readonly<Props>) {
  const date = Number(day.slice(8));
  if (events.length === 0)
    return (
      <span className={rowClass}>
        <span className={squareClass}>{date}</span>
      </span>
    );

  const label = `${formatDay(day, { month: "long", day: "numeric" })}: ${events.map((event) => event.title).join(", ")}`;
  return (
    <span className="group relative">
      <a
        href={`/events/${events[0].slug}/`}
        aria-label={label}
        className={`${rowClass} group/day rounded-lg ${focusClass}`}>
        <span
          className={`${squareClass} bg-maroon font-bold text-white group-hover/day:bg-maroon-link`}>
          {date}
        </span>
      </a>
      <EventPreview events={events} column={column} />
    </span>
  );
}
