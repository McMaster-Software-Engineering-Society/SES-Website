// Shared class lists, usable from both .astro and .tsx components.
export const containerClass = "mx-auto w-full max-w-site px-5 sm:px-8";

export const cardClass = "rounded-card bg-white text-ink";

export const headingClass = "font-wide font-extrabold tracking-tight";

export const bandClass = "bg-maroon bg-dots text-white";

export const focusClass =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold";

// A <summary> styled as a button, without the browser's triangle.
export const summaryClass =
  "cursor-pointer list-none [&::-webkit-details-marker]:hidden";

const pill = `inline-flex min-h-11 items-center justify-center gap-1.5 rounded-full px-5 text-sm font-bold motion-safe:transition-colors ${focusClass}`;

export const pillClass = {
  primary: `${pill} bg-maroon text-white hover:bg-maroon-dark`,
  gold: `${pill} bg-gold text-maroon-ink hover:bg-white`,
  ghost: `${pill} border border-white/30 text-white hover:bg-white/10`,
  quiet: `${pill} text-ink hover:bg-paper`,
};

export const linkClass = `inline-flex min-h-11 items-center gap-1 text-sm font-bold text-maroon-link hover:underline ${focusClass}`;

// Markdown bodies: blog posts, event descriptions and page text.
export const proseClass =
  "prose max-w-none prose-headings:font-wide prose-headings:font-extrabold prose-headings:text-ink prose-a:text-maroon-link prose-strong:text-ink";
