import { contributorsApi } from "data/dev";

export type Contributor = {
  login: string;
  avatar_url: string;
  html_url: string;
  contributions: number;
};

// Runs at build time. GitHub rate-limits anonymous calls, so a failed
// request shows an empty list instead of failing the whole build.
export const fetchContributors = async (): Promise<Contributor[]> => {
  try {
    const response = await fetch(contributorsApi);
    if (!response.ok) return [];
    const contributors: Contributor[] = await response.json();
    return contributors.sort((a, b) => b.contributions - a.contributions);
  } catch {
    return [];
  }
};
