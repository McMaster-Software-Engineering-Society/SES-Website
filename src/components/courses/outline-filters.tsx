import ChoiceGroup from "@components/ui/choice-group";
import { focusClass } from "@components/ui/styles";
import type { Course } from "@utils/past-outlines";
import { courseLevels, seasons, type OutlineFilter } from "@utils/outlines";

type Props = {
  courses: Course[];
  filter: OutlineFilter;
  onChange: (filter: OutlineFilter) => void;
};

export default function OutlineFilters({
  courses,
  filter,
  onChange,
}: Readonly<Props>) {
  const levels = [
    { value: null, label: "All levels" },
    ...courseLevels(courses).map((value) => ({
      value,
      label: `Level ${value}`,
    })),
  ];
  const terms = [
    { value: null, label: "Any term" },
    ...seasons.map((value) => ({ value, label: value })),
  ];

  return (
    <div className="flex flex-col gap-4">
      <div>
        <label htmlFor="outline-search" className="mb-2 block font-bold">
          Course code
        </label>
        <input
          id="outline-search"
          type="search"
          value={filter.query}
          onChange={(event) =>
            onChange({ ...filter, query: event.target.value })
          }
          placeholder="e.g. 2C03"
          className={`w-full rounded-full border border-rule px-5 py-3 font-code placeholder:text-ink-muted ${focusClass}`}
        />
      </div>
      <ChoiceGroup
        label="Level"
        tone="card"
        options={levels}
        selected={filter.level}
        onSelect={(level) => onChange({ ...filter, level })}
      />
      <ChoiceGroup
        label="Term"
        tone="card"
        options={terms}
        selected={filter.season}
        onSelect={(season) => onChange({ ...filter, season })}
      />
    </div>
  );
}
