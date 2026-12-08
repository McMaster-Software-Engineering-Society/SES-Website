import { useState } from "react";
import ChoiceGroup from "@components/ui/choice-group";
import { cardClass, headingClass } from "@components/ui/styles";
import type { SiteEvent } from "types/site-event";
import CalendarView from "./calendar-view";
import UpcomingList from "./upcoming-list";

type Props = { events: SiteEvent[]; upcoming: SiteEvent[]; now: string };

const views = [
  { value: "list", label: "List" },
  { value: "calendar", label: "Calendar" },
] as const;

type View = (typeof views)[number]["value"];

export default function UpcomingPanel({
  events,
  upcoming,
  now,
}: Readonly<Props>) {
  const [view, setView] = useState<View>("list");

  return (
    <section className={`${cardClass} p-5 shadow-xl sm:p-8`}>
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-rule-soft pb-4">
        <h2 className={`${headingClass} text-2xl`}>Upcoming</h2>
        <ChoiceGroup<View>
          label="View"
          tone="card"
          options={[...views]}
          selected={view}
          onSelect={setView}
        />
      </div>
      {view === "list" ? (
        <UpcomingList events={upcoming} />
      ) : (
        <CalendarView events={events} today={now} />
      )}
    </section>
  );
}
