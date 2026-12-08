import { focusClass } from "./styles";

type Props<Value> = {
  label: string;
  options: { value: Value; label: string; count?: number }[];
  selected: Value;
  onSelect: (value: Value) => void;
  tone: "band" | "card";
};

const tones = {
  band: {
    on: "bg-gold text-maroon-ink",
    off: "bg-white/10 text-white hover:bg-white/20",
  },
  card: {
    on: "bg-maroon text-white",
    off: "bg-paper text-ink hover:bg-rule-soft",
  },
};

export default function ChoiceGroup<Value extends string | number | null>({
  label,
  options,
  selected,
  onSelect,
  tone,
}: Readonly<Props<Value>>) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2">
      {options.map((option) => (
        <button
          key={String(option.value)}
          type="button"
          aria-pressed={option.value === selected}
          onClick={() => onSelect(option.value)}
          className={`min-h-11 min-w-11 rounded-full px-4 text-sm font-bold motion-safe:transition-colors ${focusClass} ${tones[tone][option.value === selected ? "on" : "off"]}`}>
          {option.label}
          {option.count !== undefined && (
            <span className="ml-1.5 font-code text-xs">{option.count}</span>
          )}
        </button>
      ))}
    </div>
  );
}
