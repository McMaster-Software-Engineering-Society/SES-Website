import AddToCalendar from "@components/ui/add-to-calendar";
import { headingClass, linkClass } from "@components/ui/styles";
import { eventKindLabels } from "data/events";
import type { SiteEvent } from "types/site-event";
import { formatDay } from "@utils/dates";
import { formatEventTime } from "@utils/events";

type Props = { event: SiteEvent };

export default function Ticket({ event }: Readonly<Props>) {
  const details = [formatEventTime(event), event.location, event.price];

  return (
    <div className="flex flex-col md:flex-row">
      <div className="grow p-6 sm:p-10">
        <p className="font-code text-xs uppercase text-maroon-link">
          Next at SES · {eventKindLabels[event.kind]}
        </p>
        <h2 className={`${headingClass} mt-3 text-subdisplay`}>
          {event.title}
        </h2>
        <p className="mt-3 max-w-xl text-ink-muted">{event.summary}</p>
        <ul className="mt-5 flex flex-wrap gap-x-7 gap-y-1 font-code text-sm text-ink-muted">
          {details.filter(Boolean).map((detail) => (
            <li key={detail}>{detail}</li>
          ))}
        </ul>
      </div>
      <div className="flex shrink-0 flex-col justify-center gap-3 border-dashed border-rule p-6 max-md:border-t-2 sm:p-10 md:w-80 md:border-l-2">
        <p className="flex items-end gap-3 text-maroon">
          <span className={`${headingClass} text-display`}>
            {formatDay(event.start, { day: "2-digit" })}
          </span>
          <span className="pb-2 font-code text-sm uppercase text-ink-muted">
            {formatDay(event.start, { weekday: "short" })}
            <br />
            {formatDay(event.start, { month: "short" })}
          </span>
        </p>
        <AddToCalendar event={event} />
        <a
          href={`/events/${event.slug}/`}
          className={`${linkClass} justify-center`}>
          Event details
        </a>
      </div>
    </div>
  );
}
