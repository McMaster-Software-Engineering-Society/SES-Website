import { useEffect, useState } from "react";
import { timeZone } from "data/events";
import { stampIn } from "@utils/dates";

// Starts at the build time so the HTML isn't empty, then corrects on load.
export const useNow = () => {
  const [now, setNow] = useState<string | null>(() =>
    stampIn(timeZone, new Date(__BUILT_AT__)),
  );
  useEffect(() => setNow(stampIn(timeZone)), []);
  return now;
};
