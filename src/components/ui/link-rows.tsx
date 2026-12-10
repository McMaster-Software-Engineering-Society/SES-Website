import { focusClass } from "./styles";

export type LinkRow = { href: string; title: string; detail: string };

type Props = { rows: LinkRow[]; monospace?: boolean };

export default function LinkRows({ rows, monospace }: Readonly<Props>) {
  return (
    <ul className="divide-y divide-rule-soft border-t border-rule-soft">
      {rows.map((row) => (
        <li key={row.href}>
          <a
            href={row.href}
            className={`flex min-h-11 items-center justify-between gap-3 py-2 hover:text-maroon-link ${focusClass}`}>
            <span
              className={`text-sm font-bold ${monospace ? "font-code" : ""}`}>
              {row.title}
            </span>
            <span className="shrink-0 text-xs text-ink-muted">
              {row.detail}
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
