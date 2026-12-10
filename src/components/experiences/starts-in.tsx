import { useNow } from "@components/ui/use-now";
import { dayOf } from "@utils/dates";
import { startsIn } from "@utils/experiences";

type Props = { day: string };

export default function StartsIn({ day }: Readonly<Props>) {
  const now = useNow();
  const label = now ? startsIn(day, dayOf(now)) : "";
  return label && <span className="font-code text-xs text-ink">{label}</span>;
}
