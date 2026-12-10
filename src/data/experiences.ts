import type { IconType } from "@react-icons/all-files";
import { FaBriefcase } from "@react-icons/all-files/fa/FaBriefcase";
import { FaGraduationCap } from "@react-icons/all-files/fa/FaGraduationCap";
import { FaLaptop } from "@react-icons/all-files/fa/FaLaptop";
import { FaPeopleCarry } from "@react-icons/all-files/fa/FaPeopleCarry";
import { FaPersonChalkboard } from "@react-icons/all-files/fa6/FaPersonChalkboard";
import type { CollectionKey } from "astro:content";

type ExperienceLink = {
  title: string;
  description: string;
  icon: IconType;
  href: string;
  // Counted to show how many entries the page lists.
  collections: CollectionKey[];
  unit: string;
};

export const experienceLinks: ExperienceLink[] = [
  {
    title: "Internships",
    description: "Find internship and co-op postings.",
    icon: FaBriefcase,
    href: "/experiences/internships/",
    collections: ["internshipLists"],
    unit: "lists",
  },
  {
    title: "New Grad Postings",
    description: "Find new grad postings.",
    icon: FaGraduationCap,
    href: "/experiences/newGrad/",
    collections: ["newGradLists"],
    unit: "lists",
  },
  {
    title: "Clubs and Teams",
    description: "Get involved with extra-curriculars.",
    icon: FaPeopleCarry,
    href: "/experiences/clubs-and-teams/",
    collections: ["technicalTeams", "technicalClubs", "otherClubs"],
    unit: "clubs and teams",
  },
  {
    title: "Hackathons",
    description: "Challenge yourself and build projects.",
    icon: FaLaptop,
    href: "/experiences/hackathons/",
    collections: ["mcmasterHackathons", "externalHackathons"],
    unit: "hackathons",
  },
  {
    title: "Conferences",
    description: "Attend conferences and workshops.",
    icon: FaPersonChalkboard,
    href: "/experiences/conferences/",
    collections: ["conferences"],
    unit: "conferences",
  },
];

export const clubSections = [
  { title: "Technical Teams", collection: "technicalTeams" },
  { title: "Technical Clubs", collection: "technicalClubs" },
  { title: "Other Clubs", collection: "otherClubs" },
] as const;
