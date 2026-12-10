import { daysBetween, formatDay, toDay } from "./dates";

type Dated = { data: { date?: string } };

// Dated entries first, soonest first.
export const byDate = (a: Dated, b: Dated) =>
  (a.data.date ? toDay(a.data.date) : "9999").localeCompare(
    b.data.date ? toDay(b.data.date) : "9999",
  );

export const startsIn = (day: string, today: string) => {
  const days = daysBetween(today, day);
  if (days < 0) return "";
  if (days === 0) return "Today";
  if (days === 1) return "Tomorrow";
  if (days > 31) return `Starts in ${formatDay(day, { month: "long" })}`;
  return `Starts in ${days} days`;
};

// MLH seasons run July to June and are named for the year they end.
export const mlhSeason = (today: string) => {
  const year = Number(today.slice(0, 4));
  return Number(today.slice(5, 7)) <= 6 ? year : year + 1;
};
