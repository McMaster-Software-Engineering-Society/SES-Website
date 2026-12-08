import { eventKindLabels, type EventKind } from "data/events";

const colours: Record<EventKind, string> = {
  social: "bg-gold text-maroon-ink",
  academic: "bg-maroon text-white",
  industry: "bg-ink text-white",
  conference: "border border-rule bg-white text-maroon",
};

type Props = { kind: EventKind };

export default function EventTag({ kind }: Readonly<Props>) {
  return (
    <span
      className={`inline-block rounded-full px-3 py-1 font-code text-xs font-bold ${colours[kind]}`}>
      {eventKindLabels[kind]}
    </span>
  );
}
