import { linkClass } from "@components/ui/styles";
import { useNow } from "@components/ui/use-now";
import { mlhSeason } from "@utils/experiences";

export default function MlhLink() {
  const now = useNow();
  if (!now) return null;
  return (
    <a
      href={`https://mlh.io/seasons/${mlhSeason(now)}/events`}
      target="_blank"
      rel="noopener"
      className={linkClass}>
      View more hackathons from MLH →
    </a>
  );
}
