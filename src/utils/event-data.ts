import { getCollection, type CollectionEntry } from "astro:content";
import type { SiteEvent } from "types/site-event";
import { toStamp } from "./dates";

const oneHour = 60 * 60 * 1000;

export const toSiteEvent = ({
  slug,
  body,
  data,
}: CollectionEntry<"events">): SiteEvent => ({
  slug,
  title: data.title,
  kind: data.kind,
  location: data.location,
  price: data.price,
  photo: data.photo,
  start: toStamp(data.startDateTime),
  end: toStamp(
    data.endDateTime ?? new Date(data.startDateTime.valueOf() + oneHour),
  ),
  summary: body.trim().split(/\r?\n\r?\n/)[0],
});

export const getSiteEvents = async () =>
  (await getCollection("events")).map(toSiteEvent);
