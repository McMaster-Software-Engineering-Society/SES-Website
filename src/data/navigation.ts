import { githubUrl, instagramUrl, linktreeUrl } from "data/social-media";

export type NavLink = { label: string; href: string };

// Also marks the link as current on these paths.
type HeaderLink = NavLink & { sections: string[] };

export const headerLinks: HeaderLink[] = [
  { label: "About", href: "/about/", sections: ["/about/"] },
  { label: "Events", href: "/events/", sections: ["/events/"] },
  {
    label: "Courses",
    href: "/courses/past-outlines/",
    sections: ["/courses/"],
  },
  {
    label: "Careers",
    href: "/experiences/internships/",
    sections: ["/experiences/internships/", "/experiences/newGrad/"],
  },
  {
    label: "Community",
    href: "/experiences/clubs-and-teams/",
    sections: [
      "/experiences/clubs-and-teams/",
      "/experiences/hackathons/",
      "/experiences/conferences/",
    ],
  },
  { label: "Blog", href: "/blog/", sections: ["/blog/"] },
];

export const footerLinks: NavLink[] = [
  { label: "Instagram", href: instagramUrl },
  { label: "Linktree", href: linktreeUrl },
  { label: "GitHub", href: githubUrl },
  { label: "Blog", href: "/blog/" },
  { label: "Experiences", href: "/experiences/" },
  { label: "New grad", href: "/experiences/newGrad/" },
  { label: "Hackathons", href: "/experiences/hackathons/" },
  { label: "Conferences", href: "/experiences/conferences/" },
  { label: "Suggestions", href: "/contact/suggestions/" },
  { label: "Sponsor", href: "/contact/sponsorship/" },
  { label: "Academic concerns", href: "/contact/academic-concerns/" },
  { label: "Made by Website team", href: "/dev/" },
];
