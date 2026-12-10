import { headingClass, linkClass, pillClass } from "@components/ui/styles";
import { instagramUrl } from "data/social-media";

export default function NoEventTicket() {
  return (
    <div className="p-6 sm:p-10">
      <p className="font-code text-xs uppercase text-maroon-link">
        Next at SES
      </p>
      <h2 className={`${headingClass} mt-3 text-subdisplay`}>
        Nothing scheduled yet
      </h2>
      <p className="mt-3 max-w-xl text-ink-muted">
        The next event is announced on Instagram first.
      </p>
      <div className="mt-6 flex flex-wrap items-center gap-4">
        <a href={instagramUrl} className={pillClass.primary}>
          Follow on Instagram
        </a>
        <a href="/events/" className={linkClass}>
          Past events →
        </a>
      </div>
    </div>
  );
}
