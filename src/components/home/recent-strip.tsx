import { instagramHandle, instagramUrl } from "data/social-media";
import type { SiteEvent } from "types/site-event";
import { formatEventDate } from "@utils/events";
import StripEvent from "./strip-event";

type Props = { events: SiteEvent[] };

export default function RecentStrip({ events }: Readonly<Props>) {
  return (
    <div className="mt-8 border-t border-white/20 pt-4">
      <p className="text-sm text-blush">
        Recent events. New ones are announced on{" "}
        <a href={instagramUrl} className="font-bold text-gold underline">
          Instagram {instagramHandle}
        </a>
        .
      </p>
      <div className="mt-2 grid gap-x-3 md:grid-cols-3">
        {events.map((event) => (
          <StripEvent
            key={event.slug}
            event={event}
            when={formatEventDate(event)}
          />
        ))}
      </div>
    </div>
  );
}
