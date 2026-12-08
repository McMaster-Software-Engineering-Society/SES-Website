import type { APIRoute } from "astro";
import { getSiteEvents } from "@utils/event-data";
import { buildCalendar } from "@utils/ics";

export const GET: APIRoute = async ({ site }) => {
  if (!site) throw new Error("Set `site` in astro.config.mjs");
  return new Response(buildCalendar(await getSiteEvents(), site, new Date()), {
    headers: { "Content-Type": "text/calendar; charset=utf-8" },
  });
};
