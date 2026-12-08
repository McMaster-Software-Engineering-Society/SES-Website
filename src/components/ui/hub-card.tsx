import type { ReactNode } from "react";
import LinkRows, { type LinkRow } from "./link-rows";
import { cardClass, headingClass, linkClass } from "./styles";

type Props = {
  title: string;
  note?: string;
  rows: LinkRow[];
  links: { href: string; label: string }[];
  monospace?: boolean;
  children?: ReactNode;
};

export default function HubCard({
  title,
  note,
  rows,
  links,
  monospace,
  children,
}: Readonly<Props>) {
  return (
    <section className={`${cardClass} flex h-full flex-col p-6`}>
      <div className="flex items-baseline justify-between gap-3">
        <h2 className={`${headingClass} text-xl`}>{title}</h2>
        {note && (
          <span className="font-code text-xs text-maroon-link">{note}</span>
        )}
      </div>
      {children}
      <div className="mt-4 grow">
        <LinkRows rows={rows} monospace={monospace} />
      </div>
      <div className="mt-2 flex flex-wrap gap-x-6">
        {links.map((link) => (
          <a key={link.href} href={link.href} className={linkClass}>
            {link.label} →
          </a>
        ))}
      </div>
    </section>
  );
}
