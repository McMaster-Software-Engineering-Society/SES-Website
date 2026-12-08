import { terms } from "data/terms";
import { daysBetween, startOfWeek } from "./dates";

export const termOn = (day: string) => {
  const term = terms.find(({ start, end }) => day >= start && day <= end);
  if (!term) return null;
  const week = Math.floor(daysBetween(startOfWeek(term.start), day) / 7) + 1;
  return { name: term.name, week };
};
