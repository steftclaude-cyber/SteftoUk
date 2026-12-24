"use client";

import { useEffect, useState } from "react";
import { Rosette } from "./Engraving";

const CLOCKS = [
  { city: "Belfast", zone: "Europe/London" },
  { city: "New York", zone: "America/New_York" },
  { city: "Gurugram", zone: "Asia/Kolkata" },
];

function readClock(now: Date, timeZone: string) {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone,
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(now);
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  return { day: get("weekday"), hour: get("hour"), minute: get("minute") };
}

/** Live time in the three cities. The hands appear once the page has loaded in the browser. */
export function WorldClocks() {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    const update = () => setNow(new Date());
    update();
    const id = window.setInterval(update, 10_000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <ul className="clocks">
      {CLOCKS.map(({ city, zone }, i) => {
        const time = now && readClock(now, zone);
        const minutes = time ? Number(time.hour) * 60 + Number(time.minute) : 0;
        return (
          <li key={city}>
            <svg viewBox="-110 -110 220 220" aria-hidden="true">
              <circle r={106} className="clock-face" />
              <g className="clock-lines" strokeWidth={0.8} transform="scale(.74)">
                <Rosette id={`clock-${i}`} petals={12} rings={14} />
              </g>
              <circle r={106} className="clock-rim" />
              <circle r={98} className="clock-rim" strokeWidth={0.8} />
              {Array.from({ length: 60 }, (_, t) => (
                <path
                  key={t}
                  d={t % 5 ? "M0-94v5" : "M0-94v13"}
                  transform={`rotate(${t * 6})`}
                  className="clock-rim"
                  strokeWidth={t % 5 ? 1 : 3}
                />
              ))}
              {time && (
                <g className="clock-hands">
                  <path d="M0 14V-50" strokeWidth={7} transform={`rotate(${minutes / 2})`} />
                  <path d="M0 18V-76" strokeWidth={4} transform={`rotate(${(minutes % 60) * 6})`} />
                  <circle r={7} />
                </g>
              )}
            </svg>
            <b>{city}</b>
            <span>{time ? `${time.day} ${time.hour}:${time.minute}` : "\u00a0"}</span>
          </li>
        );
      })}
    </ul>
  );
}
