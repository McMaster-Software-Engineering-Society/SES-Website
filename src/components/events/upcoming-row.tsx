import AddToCalendar from "@components/ui/add-to-calendar";
import DateBlock from "@components/ui/date-block";
import { focusClass, headingClass } from "@components/ui/styles";
import { eventKindLabels } from "data/events";
import type { SiteEvent } from "types/site-event";
import { formatEventTime } from "@utils/events";

type Props = { event: SiteEvent; isNext: boolean };

export default function UpcomingRow({ event, isNext }: Readonly<Props>) {
  return (
    <li className="flex flex-wrap items-center gap-4 py-4 sm:flex-nowrap sm:gap-7">
      <DateBlock day={event.start} highlighted={isNext} />
      <a
        href={`/events/${event.slug}/`}
        className={`min-w-0 flex-1 hover:text-maroon-link ${focusClass}`}>
        <span className="block font-code text-xs text-maroon-link">
          {eventKindLabels[event.kind]} · {formatEventTime(event)}
        </span>
        <span className={`${headingClass} block text-lg`}>{event.title}</span>
        <span className="block text-sm text-ink-muted">{event.location}</span>
      </a>
      <div className="max-sm:w-full">
        <AddToCalendar event={event} />
      </div>
    </li>
  );
}
