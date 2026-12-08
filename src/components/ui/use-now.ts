import { useEffect, useState } from "react";
import { timeZone } from "data/events";
import { stampIn } from "@utils/dates";

// null at build time, so the page never ships a stale "today".
export const useNow = () => {
  const [now, setNow] = useState<string | null>(null);
  useEffect(() => setNow(stampIn(timeZone)), []);
  return now;
};
