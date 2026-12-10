import { focusClass, linkClass } from "@components/ui/styles";
import { pastOutlineDropbox } from "data/forms";
import type { Course } from "@utils/past-outlines";

type Props = {
  courses: Course[];
  selectedId?: number;
  onSelect: (id: number) => void;
};

export default function OutlineList({
  courses,
  selectedId,
  onSelect,
}: Readonly<Props>) {
  if (courses.length === 0) {
    return (
      <p className="text-ink-muted">
        Sorry, no past outlines were found.{" "}
        <a href={pastOutlineDropbox} className={linkClass}>
          Consider sending us yours!
        </a>
      </p>
    );
  }
  return (
    <ul className="max-h-[70vh] divide-y divide-rule-soft overflow-y-auto rounded-xl border border-rule">
      {courses.map((course) => (
        <li key={course.id} className="flex items-center">
          <button
            type="button"
            aria-pressed={course.id === selectedId}
            onClick={() => onSelect(course.id)}
            className={`flex min-h-11 grow flex-col px-4 py-2 text-left hover:bg-paper aria-pressed:bg-paper ${focusClass}`}>
            <span className="font-code font-bold">{course.courseCode}</span>
            <span className="text-sm text-ink-muted">{course.term}</span>
          </button>
          <a
            href={course.pdfPath}
            target="_blank"
            rel="noopener"
            className={`${linkClass} px-4`}>
            PDF
          </a>
        </li>
      ))}
    </ul>
  );
}
