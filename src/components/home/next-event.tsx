import { cardClass, containerClass } from "@components/ui/styles";
import { useNow } from "@components/ui/use-now";
import type { SiteEvent } from "types/site-event";
import { splitEvents } from "@utils/events";
import NoEventTicket from "./no-event-ticket";
import Ticket from "./ticket";

type Props = { events: SiteEvent[] };

export default function NextEvent({ events }: Readonly<Props>) {
  const now = useNow();
  const next = now ? splitEvents(events, now).upcoming[0] : undefined;

  return (
    <div className={`${containerClass} -mt-20`}>
      <section className={`${cardClass} min-h-64 shadow-xl`}>
        {now && (next ? <Ticket event={next} /> : <NoEventTicket />)}
      </section>
    </div>
  );
}
