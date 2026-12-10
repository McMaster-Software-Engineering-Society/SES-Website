import { instagramHandle, instagramUrl } from "data/social-media";
import type { SiteEvent } from "types/site-event";
import UpcomingRow from "./upcoming-row";

type Props = { events: SiteEvent[] };

export default function UpcomingList({ events }: Readonly<Props>) {
  if (events.length === 0) {
    return (
      <p className="pt-5 text-ink-muted">
        Nothing scheduled here yet. Follow{" "}
        <a href={instagramUrl} className="font-bold text-maroon-link underline">
          {instagramHandle}
        </a>{" "}
        to catch the next one.
      </p>
    );
  }
  return (
    <ul className="divide-y divide-rule-soft">
      {events.map((event, index) => (
        <UpcomingRow key={event.slug} event={event} isNext={index === 0} />
      ))}
    </ul>
  );
}
