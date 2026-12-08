import { bandClass, containerClass, headingClass } from "@components/ui/styles";
import { useNow } from "@components/ui/use-now";
import type { SiteEvent } from "types/site-event";
import { dayOf } from "@utils/dates";
import { splitEvents } from "@utils/events";
import { termOn } from "@utils/terms";
import RecentStrip from "./recent-strip";
import WeekStrip from "./week-strip";

type Props = { events: SiteEvent[] };

export default function HomeHero({ events }: Readonly<Props>) {
  const now = useNow();
  const term = now ? termOn(dayOf(now)) : null;
  const { upcoming, past } = splitEvents(events, now ?? "");
  const quiet = !term || upcoming.length === 0;

  return (
    <div className={`${bandClass} min-h-96 pb-28 pt-8`}>
      {now && (
        <div className={containerClass}>
          <h1 className={`${headingClass} text-display`}>
            {term ? (
              <>
                Week <span className="text-gold">{term.week}</span>
              </>
            ) : (
              "Between terms"
            )}
          </h1>
          <p className="mt-3 font-wide text-subdisplay font-medium text-blush">
            {term ? `${term.name} at SES` : "at SES"}
          </p>
          {quiet ? (
            <RecentStrip events={past.slice(0, 3)} />
          ) : (
            <WeekStrip
              events={events}
              today={dayOf(now)}
              nextSlug={upcoming[0].slug}
            />
          )}
        </div>
      )}
    </div>
  );
}
