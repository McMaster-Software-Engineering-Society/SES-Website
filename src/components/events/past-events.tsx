import { headingClass } from "@components/ui/styles";
import type { SiteEvent } from "types/site-event";
import { groupByAcademicYear } from "@utils/events";
import { monthsSpanning } from "@utils/months";
import MonthCard from "./month-card";

type Props = { events: SiteEvent[] };

export default function PastEvents({ events }: Readonly<Props>) {
  return (
    <section className="mt-14">
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <h2 className={`${headingClass} text-4xl`}>Past events</h2>
        <p className="font-code text-sm text-ink-muted">
          {events.length} {events.length === 1 ? "event" : "events"}
        </p>
      </div>
      {groupByAcademicYear(events).map(([year, yearEvents]) => (
        <div key={year} className="mt-6">
          <h3 className="border-b-2 border-ink pb-3 font-code text-sm text-maroon-link">
            {year} academic year
          </h3>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {monthsSpanning(
              yearEvents.map((event) => event.start.slice(0, 7)),
            ).map((month) => (
              <MonthCard key={month} month={month} events={yearEvents} />
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}
