"use client";

import { useEffect, useState } from "react";

interface LocalTimeProps {
  timeZone?: string;
}

export function LocalTime({ timeZone = "Europe/London" }: LocalTimeProps) {
  const [time, setTime] = useState<string>("");

  useEffect(() => {
    const formatter = new Intl.DateTimeFormat("en-GB", {
      timeZone,
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    });

    const update = () => setTime(formatter.format(new Date()));
    update();

    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, [timeZone]);

  return (
    <time dateTime={time} className="font-mono text-sm tabular-nums text-zinc-400">
      {time || "—:—:—"}
    </time>
  );
}
