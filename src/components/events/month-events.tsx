import { focusClass } from "@components/ui/styles";
import type { SiteEvent } from "types/site-event";
import { formatDay } from "@utils/dates";

type Props = { events: SiteEvent[] };

export default function MonthEvents({ events }: Readonly<Props>) {
  return (
    <ul className="mt-3 border-t border-rule-soft pt-2 text-sm">
      {events.length === 0 && <li className="text-ink-muted">No events</li>}
      {events.map((event) => (
        <li key={event.slug}>
          <a
            href={`/events/${event.slug}/`}
            className={`flex min-h-11 items-center gap-3 hover:underline ${focusClass}`}>
            <span className="w-14 shrink-0 font-code text-xs font-bold text-maroon-link">
              {formatDay(event.start, { month: "short", day: "numeric" })}
            </span>
            {event.title}
          </a>
        </li>
      ))}
    </ul>
  );
}
