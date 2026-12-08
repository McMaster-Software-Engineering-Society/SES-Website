import { focusClass } from "@components/ui/styles";
import { eventKindLabels } from "data/events";
import type { SiteEvent } from "types/site-event";
import { formatTime } from "@utils/dates";

type Props = { event: SiteEvent; highlighted?: boolean; when?: string };

export default function StripEvent({
  event,
  highlighted,
  when = formatTime(event.start),
}: Readonly<Props>) {
  return (
    <a
      href={`/events/${event.slug}/`}
      className={`mt-2 block min-h-11 break-words rounded-xl p-3 motion-safe:transition-colors ${focusClass} ${highlighted ? "bg-gold text-maroon-ink hover:bg-white" : "bg-white/10 hover:bg-white/20"}`}>
      <span className="block font-code text-xs">
        {when} · {eventKindLabels[event.kind].toLowerCase()}
      </span>
      <span className="mt-1 block text-sm font-bold">{event.title}</span>
    </a>
  );
}
