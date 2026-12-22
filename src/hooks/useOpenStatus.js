import { useEffect, useState } from "react";
import { SITE } from "../data/site";

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const getStatus = () => {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: SITE.timeZone,
    weekday: "short",
    hour: "numeric",
    hourCycle: "h23",
  }).formatToParts(new Date());
  const get = (type) => parts.find((p) => p.type === type).value;
  const day = DAYS.indexOf(get("weekday"));
  const hour = Number(get("hour"));
  const openToday = day !== SITE.closedDay;

  if (openToday && hour >= SITE.openHour && hour < SITE.closeHour) {
    return { open: true, label: "Open now, until 10pm" };
  }
  if (openToday && hour < SITE.openHour) {
    return { open: false, label: "Opens today at 11am" };
  }
  const opensTomorrow = (day + 1) % 7 !== SITE.closedDay;
  return {
    open: false,
    label: opensTomorrow ? "Closed, opens tomorrow at 11am" : "Closed, opens Tuesday at 11am",
  };
};

/** Live open/closed state in the restaurant's own time zone. */
export default function useOpenStatus() {
  const [status, setStatus] = useState(getStatus);
  useEffect(() => {
    const id = setInterval(() => setStatus(getStatus()), 60_000);
    return () => clearInterval(id);
  }, []);
  return status;
}
