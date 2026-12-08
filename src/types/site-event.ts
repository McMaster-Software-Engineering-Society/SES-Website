import type { CollectionEntry } from "astro:content";

type EventData = CollectionEntry<"events">["data"];

// Plain strings only, so events can be passed to browser components.
export type SiteEvent = Pick<
  EventData,
  "title" | "kind" | "location" | "price" | "photo"
> & {
  slug: string;
  start: string;
  end: string;
  summary: string;
};
