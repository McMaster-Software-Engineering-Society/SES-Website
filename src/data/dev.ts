import { SiAstro } from "@react-icons/all-files/si/SiAstro";
import { SiMdx } from "@react-icons/all-files/si/SiMdx";
import { SiNetlify } from "@react-icons/all-files/si/SiNetlify";
import { SiNextui } from "@react-icons/all-files/si/SiNextui";
import { SiReact } from "@react-icons/all-files/si/SiReact";
import { SiTailwindcss } from "@react-icons/all-files/si/SiTailwindcss";
import { SiTypescript } from "@react-icons/all-files/si/SiTypescript";
import { githubUrl } from "./social-media";

export const repoUrl = `${githubUrl}/SES-Website`;

export const contributorsApi =
  "https://api.github.com/repos/McMaster-Software-Engineering-Society/SES-Website/contributors";

export const technologies = [
  {
    name: "Astro",
    icon: SiAstro,
    description:
      "Astro is the framework that powers the SES website. It is a modern static site generator that allows us to build fast, modern websites with a great developer experience.",
    href: "https://astro.build",
  },
  {
    name: "React",
    icon: SiReact,
    description:
      "React is a JavaScript library that we use to build interactive user interfaces on the SES website. It allows us to create reusable components and manage state in our applications.",
    href: "https://reactjs.org",
  },
  {
    name: "Tailwind CSS",
    icon: SiTailwindcss,
    description:
      "Tailwind CSS is a utility-first CSS framework that we use to style the SES website. It allows us to quickly build custom designs without writing any CSS.",
    href: "https://tailwindcss.com",
  },
  {
    name: "Next UI",
    icon: SiNextui,
    description:
      "Next UI is a component library that we use to build the SES website. It provides a set of pre-designed components that we can use to quickly build pages and layouts.",
    href: "https://nextui.org",
  },
  {
    name: "TypeScript",
    icon: SiTypescript,
    description:
      "TypeScript is a superset of JavaScript that we use to write type-safe code on the SES website. It helps us catch errors early and write more maintainable code.",
    href: "https://www.typescriptlang.org",
  },
  {
    name: "MDX",
    icon: SiMdx,
    description:
      "MDX is a format that allows us to write JSX in Markdown documents on the SES website. It allows us to embed React components and write interactive content in our pages.",
    href: "https://mdxjs.com",
  },
  {
    name: "Netlify",
    icon: SiNetlify,
    description:
      "Netlify is a platform that we use to deploy the SES website. It provides continuous deployment, serverless functions, and other features that help us build and deploy our site.",
    href: "https://www.netlify.com",
  },
];

// The site started from this template.
export const templateCredit = {
  name: "Web3Templates",
  href: "https://web3templates.com/templates/astroship-starter-website-template-for-astro",
};
