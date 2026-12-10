import type { CollectionEntry } from "astro:content";
import { teamIds, teamNames } from "data/teams";

type Member = CollectionEntry<"profileCards">;

const byName = (a: Member, b: Member) => a.data.name.localeCompare(b.data.name);

const isPresident = (member: Member) => member.data.title === "President";

export const groupByTeam = (members: Member[]) => {
  const sorted = [...members].sort(byName);
  const teams = teamIds.map((id) => ({
    name: teamNames[id],
    members: sorted
      .filter((member) => member.data.teams.includes(id))
      .sort(
        (a, b) =>
          Number(b.data.leads.includes(id)) - Number(a.data.leads.includes(id)),
      ),
  }));
  return [
    { name: "President", members: sorted.filter(isPresident) },
    ...teams,
    {
      name: "Other executives",
      members: sorted.filter(
        (member) => !isPresident(member) && member.data.teams.length === 0,
      ),
    },
  ].filter((group) => group.members.length > 0);
};
