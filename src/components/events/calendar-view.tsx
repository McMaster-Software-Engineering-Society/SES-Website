import { useState } from "react";
import { pillClass } from "@components/ui/styles";
import type { SiteEvent } from "types/site-event";
import { addMonths } from "@utils/months";
import MonthCard from "./month-card";

type Props = { events: SiteEvent[]; today: string };

export default function CalendarView({ events, today }: Readonly<Props>) {
  const [offset, setOffset] = useState(0);
  const months = [0, 1, 2].map((index) =>
    addMonths(today.slice(0, 7), offset + index),
  );

  return (
    <div className="pt-4">
      <div className="flex justify-between">
        <button
          type="button"
          className={pillClass.quiet}
          onClick={() => setOffset(offset - 1)}>
          ← Earlier
        </button>
        <button
          type="button"
          className={pillClass.quiet}
          onClick={() => setOffset(offset + 1)}>
          Later →
        </button>
      </div>
      <div className="mt-2 grid gap-4 md:grid-cols-3">
        {months.map((month, index) => (
          <div key={month} className={index > 0 ? "max-md:hidden" : ""}>
            <MonthCard month={month} events={events} />
          </div>
        ))}
      </div>
    </div>
  );
}
