import { nextui } from "@nextui-org/react";

/** @type {import('tailwindcss').Config} */
import defaultTheme from "tailwindcss/defaultTheme";
import plugin from "tailwindcss/plugin";
import brand from "./src/data/brand.json";
module.exports = {
  content: [
    "./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}",
    "./node_modules/@nextui-org/theme/dist/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          "Bricolage Grotesque Variable",
          "Inter Variable",
          "Inter",
          ...defaultTheme.fontFamily.sans,
        ],
        londrina: ["Londrina Outline"],
        archivo: ["Archivo Variable", ...defaultTheme.fontFamily.sans],
        code: ["JetBrains Mono Variable", ...defaultTheme.fontFamily.mono],
      },
      colors: {
        primary: "#ba55d3",
        background: "#0f0e17",
        maroon: {
          DEFAULT: brand.maroon,
          dark: "#4A0821",
          ink: "#3A0619",
          link: "#8C1D40",
        },
        gold: "#FDBF57",
        blush: "#E7B9C6",
        paper: "#F3F1EC",
        rule: { DEFAULT: "#DEDAD2", soft: "#EFEDE8" },
        ink: { DEFAULT: "#141416", muted: "#55575C", faint: "#8A8B90" },
      },
      borderRadius: { card: "1.125rem" },
      // Full-bleed blog cover photos.
      minHeight: { cinema: "min(70vh, 44rem)" },
      maxWidth: { site: "77.5rem" },
      fontSize: {
        display: ["clamp(3.25rem, 10vw, 7.5rem)", "1"],
        hero: ["clamp(2.75rem, 7vw, 5.5rem)", "1.05"],
        subdisplay: ["clamp(1.75rem, 4.5vw, 3.25rem)", "1.1"],
        watermark: ["clamp(9rem, 30vw, 22rem)", "0.75"],
      },
      backgroundImage: {
        dots: "radial-gradient(rgb(255 255 255 / 0.09) 1px, transparent 1px)",
      },
      backgroundSize: { dots: "18px 18px" },
    },
  },
  plugins: [
    require("@tailwindcss/typography"),
    require("tailwindcss-displaymodes"),
    nextui(),
    // Tailwind 3 has no font-stretch utility; headings use Archivo's wide cut.
    plugin(({ addUtilities }) =>
      addUtilities({ ".font-wide": { fontStretch: "125%" } }),
    ),
  ],
};
