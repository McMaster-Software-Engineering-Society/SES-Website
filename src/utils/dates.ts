// A "stamp" is wall-clock time as "YYYY-MM-DDTHH:mm" and a "day" is its first
// ten characters. They sort as text and need no timezone maths.

const pad = (value: number) => String(value).padStart(2, "0");

export const toStamp = (date: Date) =>
  `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;

export const stampIn = (timeZone: string, date: Date = new Date()) => {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    hourCycle: "h23",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  }).formatToParts(date);
  const get = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((part) => part.type === type)?.value ?? "";
  return `${get("year")}-${get("month")}-${get("day")}T${get("hour")}:${get("minute")}`;
};

export const dayOf = (stamp: string) => stamp.slice(0, 10);

const asUtc = (day: string) => new Date(`${dayOf(day)}T00:00:00Z`);

export const addDays = (day: string, count: number) => {
  const date = asUtc(day);
  date.setUTCDate(date.getUTCDate() + count);
  return date.toISOString().slice(0, 10);
};

export const daysBetween = (from: string, to: string) =>
  Math.round((asUtc(to).valueOf() - asUtc(from).valueOf()) / 864e5);

export const startOfWeek = (day: string) =>
  addDays(day, -((asUtc(day).getUTCDay() + 6) % 7));

export const formatDay = (day: string, options: Intl.DateTimeFormatOptions) =>
  asUtc(day).toLocaleDateString("en-US", { ...options, timeZone: "UTC" });

export const formatTime = (stamp: string) => {
  const [hour, minute] = stamp.slice(11).split(":").map(Number);
  return `${hour % 12 || 12}:${pad(minute)} ${hour < 12 ? "AM" : "PM"}`;
};

// Content dates are written by hand, sometimes without zero padding.
export const toDay = (written: string) => {
  const [year, month, day] = written.split("-").map(Number);
  return `${year}-${pad(month)}-${pad(day)}`;
};
