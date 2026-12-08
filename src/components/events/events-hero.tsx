import ChoiceGroup from "@components/ui/choice-group";
import {
  bandClass,
  containerClass,
  headingClass,
  pillClass,
} from "@components/ui/styles";
import { eventKindLabels, eventKinds, eventsIntro } from "data/events";
import type { SiteEvent } from "types/site-event";
import { filterByKind, type KindFilter } from "@utils/events";

type Props = {
  events: SiteEvent[];
  kind: KindFilter;
  onKind: (kind: KindFilter) => void;
  subscribeUrl: string;
};

export default function EventsHero({
  events,
  kind,
  onKind,
  subscribeUrl,
}: Readonly<Props>) {
  const options = (["all", ...eventKinds] as const).map((value) => ({
    value,
    label: value === "all" ? "All" : eventKindLabels[value],
    count: filterByKind(events, value).length,
  }));

  return (
    <div className={`${bandClass} pb-24 pt-8`}>
      <div className={containerClass}>
        <h1 className={`${headingClass} text-hero`}>Events</h1>
        <div className="mt-4 flex flex-wrap items-end justify-between gap-6">
          <p className="max-w-lg text-lg text-blush">{eventsIntro}</p>
          <div className="flex flex-wrap gap-3">
            <a href={subscribeUrl} className={pillClass.gold}>
              Subscribe to calendar
            </a>
            <a href="/contact/suggestions/" className={pillClass.ghost}>
              Suggest an event
            </a>
          </div>
        </div>
        <div className="mt-7">
          <ChoiceGroup
            label="Event type"
            tone="band"
            options={options}
            selected={kind}
            onSelect={onKind}
          />
        </div>
      </div>
    </div>
  );
}
