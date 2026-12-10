import { githubUrl, instagramUrl, linktreeUrl } from "data/social-media";

export type NavLink = { label: string; href: string };

// Also marks the link as current on these paths. A group's pages show as tabs under the header.
type HeaderLink = NavLink & { sections: string[]; pages?: NavLink[] };

const group = (label: string, pages: NavLink[]): HeaderLink => ({
  label,
  href: pages[0].href,
  sections: pages.map((page) => page.href),
  pages,
});

export const headerLinks: HeaderLink[] = [
  { label: "About", href: "/about/", sections: ["/about/"] },
  { label: "Events", href: "/events/", sections: ["/events/"] },
  {
    label: "Courses",
    href: "/courses/past-outlines/",
    sections: ["/courses/"],
  },
  group("Careers", [
    { label: "Internships", href: "/experiences/internships/" },
    { label: "New grad", href: "/experiences/newGrad/" },
  ]),
  group("Community", [
    { label: "Clubs and teams", href: "/experiences/clubs-and-teams/" },
    { label: "Hackathons", href: "/experiences/hackathons/" },
    { label: "Conferences", href: "/experiences/conferences/" },
  ]),
  { label: "Blog", href: "/blog/", sections: ["/blog/"] },
  group("Contact", [
    { label: "Suggestions", href: "/contact/suggestions/" },
    { label: "Sponsor", href: "/contact/sponsorship/" },
    { label: "Academic concerns", href: "/contact/academic-concerns/" },
  ]),
];

const withSlash = (path: string) => (path.endsWith("/") ? path : `${path}/`);

export const isCurrent = (href: string, pathname: string) =>
  withSlash(pathname).startsWith(href);

export const currentHeaderLink = (pathname: string) =>
  headerLinks.find((link) =>
    link.sections.some((section) => isCurrent(section, pathname)),
  );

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
