"use client";

import { useEffect, useState } from "react";

const clock = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Karachi",
  hour: "2-digit",
  minute: "2-digit",
});

/** The time where the team is. Empty in the served HTML: a built page cannot know it. */
export function LocalTime({ template }: { template: string }) {
  const [time, setTime] = useState("");
  useEffect(() => {
    const tick = () => setTime(clock.format(new Date()));
    tick();
    const id = setInterval(tick, 10_000);
    return () => clearInterval(id);
  }, []);
  return <span className="tabular-nums">{time && template.replace("{time}", time)}</span>;
}
