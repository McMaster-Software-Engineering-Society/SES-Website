import type { Course } from "./past-outlines";

export const seasons = ["Winter", "Spring", "Summer", "Fall"];

const termOrder = (term: string) => {
  const [season, year] = term.split(" ");
  return Number(year) * 10 + seasons.indexOf(season);
};

const isSoftware = (course: Course) =>
  Number(course.courseCode.startsWith("SFWRENG"));

// Newest first with software courses ahead, one row per course.
export const latestOutlines = (
  courses: Course[],
  level: number | null,
  count: number,
) => {
  const matching = courses
    .filter((course) => level === null || course.level === level)
    .sort(
      (a, b) =>
        termOrder(b.term) - termOrder(a.term) ||
        isSoftware(b) - isSoftware(a) ||
        a.courseCode.localeCompare(b.courseCode),
    );
  const unique = new Map<string, Course>();
  for (const course of matching) {
    if (!unique.has(course.courseCode)) unique.set(course.courseCode, course);
  }
  return [...unique.values()].slice(0, count);
};

export const courseLevels = (courses: Course[]) =>
  [...new Set(courses.map((course) => course.level))].sort();

export type OutlineFilter = {
  query: string;
  level: number | null;
  season: string | null;
};

// Every outline that matches, grouped by course, newest term first.
export const filterOutlines = (
  courses: Course[],
  { query, level, season }: OutlineFilter,
) =>
  courses
    .filter(
      (course) =>
        (level === null || course.level === level) &&
        (season === null || course.term.startsWith(season)) &&
        course.courseCode.toLowerCase().includes(query.trim().toLowerCase()),
    )
    .sort(
      (a, b) =>
        a.courseCode.localeCompare(b.courseCode) ||
        termOrder(b.term) - termOrder(a.term),
    );

const pageNumber = (path: string) => Number(path.match(/-(\d+)\.png$/)?.[1]);

// Files arrive in text order, which puts page 10 before page 2.
export const pagesInOrder = (course: Course) =>
  [...course.pngPaths].sort((a, b) => pageNumber(a) - pageNumber(b));
