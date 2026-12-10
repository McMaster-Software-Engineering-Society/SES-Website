export const teamIds = ["events", "website", "merch", "year-reps"] as const;

export type TeamId = (typeof teamIds)[number];

export const teamNames: Record<TeamId, string> = {
  events: "Events",
  website: "Website",
  merch: "Merch",
  "year-reps": "Year reps",
};
