export const eventKinds = [
  "social",
  "academic",
  "industry",
  "conference",
] as const;

export type EventKind = (typeof eventKinds)[number];

export const eventKindLabels: Record<EventKind, string> = {
  social: "Social",
  academic: "Academic",
  industry: "Industry",
  conference: "Conference",
};

export const eventsIntro =
  "Socials, profs-and-pizza nights, industry nights and the trip to CUSEC.";

export const timeZone = "America/Toronto";
