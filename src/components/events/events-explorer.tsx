import { useState } from "react";
import { containerClass } from "@components/ui/styles";
import { useNow } from "@components/ui/use-now";
import type { SiteEvent } from "types/site-event";
import { filterByKind, splitEvents, type KindFilter } from "@utils/events";
import EventsHero from "./events-hero";
import PastEvents from "./past-events";
import UpcomingPanel from "./upcoming-panel";

type Props = { events: SiteEvent[]; subscribeUrl: string };

export default function EventsExplorer({
  events,
  subscribeUrl,
}: Readonly<Props>) {
  const now = useNow();
  const [kind, setKind] = useState<KindFilter>("all");
  const shown = filterByKind(events, kind);
  const { upcoming, past } = splitEvents(shown, now ?? "");

  return (
    <>
      <EventsHero
        events={events}
        kind={kind}
        onKind={setKind}
        subscribeUrl={subscribeUrl}
      />
      <div className={`${containerClass} -mt-16`}>
        {now && (
          <>
            <UpcomingPanel events={shown} upcoming={upcoming} now={now} />
            <PastEvents events={past} />
          </>
        )}
      </div>
    </>
  );
}
