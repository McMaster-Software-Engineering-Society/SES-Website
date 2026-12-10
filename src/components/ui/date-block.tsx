import { formatDay } from "@utils/dates";

type Props = { day: string; highlighted?: boolean };

export default function DateBlock({ day, highlighted }: Readonly<Props>) {
  return (
    <div
      className={`flex size-16 shrink-0 flex-col items-center justify-center rounded-xl font-code sm:size-20 ${highlighted ? "bg-maroon text-white" : "bg-paper text-ink"}`}>
      <span className="text-xs font-bold uppercase">
        {formatDay(day, { month: "short" })}
      </span>
      <span className="text-2xl font-extrabold">
        {formatDay(day, { day: "2-digit" })}
      </span>
    </div>
  );
}
