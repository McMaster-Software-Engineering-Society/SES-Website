import { useState } from "react";
import type { Course } from "@utils/past-outlines";
import { filterOutlines, type OutlineFilter } from "@utils/outlines";
import OutlineFilters from "./outline-filters";
import OutlineList from "./outline-list";
import OutlinePreview from "./outline-preview";

type Props = { courses: Course[] };

export default function OutlineExplorer({ courses }: Readonly<Props>) {
  const [filter, setFilter] = useState<OutlineFilter>({
    query: "",
    level: null,
    season: null,
  });
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const shown = filterOutlines(courses, filter);
  const selected = shown.find((course) => course.id === selectedId) ?? shown[0];

  return (
    <div>
      <OutlineFilters courses={courses} filter={filter} onChange={setFilter} />
      <p className="mt-5 font-code text-xs text-ink-muted">
        {shown.length} of {courses.length} outlines
      </p>
      <div className="mt-2 grid gap-6 lg:grid-cols-[22rem_1fr]">
        <OutlineList
          courses={shown}
          selectedId={selected?.id}
          onSelect={setSelectedId}
        />
        {selected && <OutlinePreview course={selected} />}
      </div>
    </div>
  );
}
