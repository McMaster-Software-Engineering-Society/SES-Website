import type { SiteEvent } from "types/site-event";
import { calendarLinks } from "@utils/calendar-links";
import { pillClass, summaryClass } from "./styles";

type Props = { event: SiteEvent };

export default function AddToCalendar({ event }: Readonly<Props>) {
  return (
    <details className="relative">
      <summary className={`${pillClass.primary} ${summaryClass} w-full`}>
        Add to calendar
      </summary>
      <ul className="absolute inset-x-0 top-full z-10 mt-2 min-w-48 rounded-xl border border-rule bg-white p-1 shadow-lg">
        {calendarLinks(event).map((link) => (
          <li key={link.label}>
            <a
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`${pillClass.quiet} w-full`}>
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </details>
  );
}
