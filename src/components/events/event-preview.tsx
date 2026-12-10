import EventTag from "@components/ui/event-tag";
import { cardClass, focusClass, headingClass } from "@components/ui/styles";
import type { SiteEvent } from "types/site-event";
import { formatEventDate, formatEventTime } from "@utils/events";

type Props = { events: SiteEvent[]; column: number };

// Keeps the card on screen: left days open rightward, right days leftward.
const alignByColumn = (column: number) =>
  column < 3 ? "left-0" : column > 3 ? "right-0" : "left-1/2 -translate-x-1/2";

// The card that opens over a calendar day on hover or keyboard focus.
export default function EventPreview({ events, column }: Readonly<Props>) {
  return (
    <div
      className={`absolute top-full z-20 hidden w-64 pt-2 text-left font-archivo group-focus-within:block group-hover:block ${alignByColumn(column)}`}>
      <ul
        className={`${cardClass} divide-y divide-rule-soft border border-rule shadow-xl`}>
        {events.map((event) => (
          <li key={event.slug}>
            <a
              href={`/events/${event.slug}/`}
              className={`block overflow-hidden hover:text-maroon-link ${focusClass}`}>
              {event.photo && (
                <img
                  src={event.photo.src}
                  alt={event.photo.alt}
                  loading="lazy"
                  className="h-28 w-full rounded-t-card object-cover"
                />
              )}
              <span className="block p-4">
                <EventTag kind={event.kind} />
                <span className={`${headingClass} mt-2 block text-base`}>
                  {event.title}
                </span>
                <span className="mt-1 block font-code text-xs text-ink-muted">
                  {formatEventDate(event)} · {formatEventTime(event)}
                </span>
                <span className="mt-1 block text-sm text-ink-muted">
                  {event.location}
                </span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
