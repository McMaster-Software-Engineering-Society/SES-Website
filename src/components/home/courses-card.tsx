import { useEffect, useState } from "react";
import ChoiceGroup from "@components/ui/choice-group";
import HubCard from "@components/ui/hub-card";
import { courseLevels, latestOutlines } from "@utils/outlines";
import type { Course } from "@utils/past-outlines";

type Props = { courses: Course[] };

const storageKey = "ses-year";

export default function CoursesCard({ courses }: Readonly<Props>) {
  const [level, setLevel] = useState<number | null>(null);

  useEffect(() => {
    try {
      const saved = Number(localStorage.getItem(storageKey));
      if (saved) setLevel(saved);
    } catch {
      // Storage can be blocked; the picker then just isn't remembered.
    }
  }, []);

  const choose = (value: number | null) => {
    setLevel(value);
    try {
      localStorage.setItem(storageKey, String(value ?? ""));
    } catch {
      // Same as above.
    }
  };

  const options = [
    { value: null, label: "Any year" },
    ...courseLevels(courses).map((value) => ({ value, label: `Y${value}` })),
  ];
  const newest = latestOutlines(courses, null, 1)[0];

  return (
    <HubCard
      title="Courses"
      note={newest && `New for ${newest.term}`}
      monospace
      rows={latestOutlines(courses, level, 5).map((course) => ({
        href: course.pdfPath,
        title: course.courseCode,
        detail: course.term,
      }))}
      links={[
        {
          href: "/courses/past-outlines/",
          label: `All ${courses.length} outlines`,
        },
      ]}>
      <div className="mt-4">
        <ChoiceGroup
          label="Your year"
          tone="card"
          options={options}
          selected={level}
          onSelect={choose}
        />
      </div>
    </HubCard>
  );
}
