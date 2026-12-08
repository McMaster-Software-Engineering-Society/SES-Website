import { headingClass, pillClass } from "@components/ui/styles";
import { pagesInOrder } from "@utils/outlines";
import type { Course } from "@utils/past-outlines";

type Props = { course: Course };

// Phones open the PDF from the list instead.
export default function OutlinePreview({ course }: Readonly<Props>) {
  return (
    <section className="hidden min-w-0 flex-col gap-3 lg:flex">
      <div className="flex items-center justify-between gap-3">
        <h2 className={`${headingClass} text-xl`}>
          <span className="font-code">{course.courseCode}</span> · {course.term}
        </h2>
        <a
          href={course.pdfPath}
          target="_blank"
          rel="noopener"
          className={pillClass.primary}>
          Open outline
        </a>
      </div>
      {course.pngPaths.length === 0 ? (
        <p className="rounded-xl bg-paper p-10 text-center text-ink-muted">
          Preview is unavailable
        </p>
      ) : (
        <div className="max-h-[70vh] overflow-y-auto rounded-xl border border-rule">
          {pagesInOrder(course).map((path, index) => (
            <img
              key={path}
              src={path}
              loading="lazy"
              alt={`${course.courseCode} ${course.term} outline page ${index + 1}`}
            />
          ))}
        </div>
      )}
    </section>
  );
}
