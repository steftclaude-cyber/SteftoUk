"use client";

import { useEffect, useState } from "react";
import { DaylightCurves } from "./DaylightCurves";

interface CityRow {
  city: string;
  flag: string;
  label: string;
  leftPct: number;
  widthPct: number;
  barColor: string;
}

const CITY_ROWS: CityRow[] = [
  {
    city: "Gurugram",
    flag: "/images/flag-india.svg",
    label: "09:30 to 18:30 local",
    // IST (UTC+5:30): 09:30–18:30 -> GMT (Belfast): 04:00–13:00
    leftPct: (4 / 24) * 100,
    widthPct: (9 / 24) * 100,
    barColor: "#0c54a0",
  },
  {
    city: "Belfast",
    flag: "/images/flag-uk.svg",
    label: "09:00 to 17:30 local",
    // GMT: 09:00–17:30
    leftPct: (9 / 24) * 100,
    widthPct: (8.5 / 24) * 100,
    barColor: "#5c6884",
  },
  {
    city: "New York",
    flag: "/images/flag-us.svg",
    label: "09:00 to 17:00 local",
    // EST (UTC-5): 09:00–17:00 -> GMT (Belfast): 14:00–22:00
    leftPct: (14 / 24) * 100,
    widthPct: (8 / 24) * 100,
    barColor: "#5c6884",
  },
];

const HOUR_TICKS = [
  { label: "00:00", leftPct: 0 },
  { label: "06:00", leftPct: 25 },
  { label: "12:00", leftPct: 50 },
  { label: "18:00", leftPct: 75 },
];

function getBelfastTimeMarker(): { pct: number; formatted: string } {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/London",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).formatToParts(new Date());

  const hour = Number(parts.find((p) => p.type === "hour")?.value ?? 0) % 24;
  const minute = Number(parts.find((p) => p.type === "minute")?.value ?? 0);
  const pct = ((hour + minute / 60) / 24) * 100;
  const formatted = `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")} Belfast`;
  return { pct, formatted };
}

export function TimezoneSection() {
  // Stable initial position for SSR; updated immediately on client to live Belfast time
  const [marker, setMarker] = useState<{ pct: number; formatted: string }>({
    pct: (7 / 24) * 100,
    formatted: "Current Belfast time",
  });

  useEffect(() => {
    const update = () => setMarker(getBelfastTimeMarker());
    update();
    const id = window.setInterval(update, 60_000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section id="overlap" style={{ background: "#ffffff", color: "#14285f" }}>
      <div className="night-band">
        <div className="night-copy">
          <h2>
            While you sleep,
            <br />
            we reconcile
          </h2>
          <p>
            Our day in India begins while Belfast is still dark, and overlaps with your morning. Hours below are a sample day shift, shown in Belfast time.
          </p>
        </div>
        <DaylightCurves />
      </div>
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "56px 24px 96px" }}>
        {/* Timezone Axis */}
        <div className="tz-row" style={{ display: "grid", gridTemplateColumns: "180px minmax(0, 1fr)", gap: 20, marginBottom: 10 }}>
          <div aria-hidden="true" />
          <div style={{ position: "relative", height: 22 }}>
            {HOUR_TICKS.map((tick) => (
              <span
                key={tick.label}
                style={{
                  position: "absolute",
                  left: `${tick.leftPct}%`,
                  fontSize: 14,
                  fontWeight: 500,
                  color: "#46536f",
                  fontVariantNumeric: "tabular-nums",
                  lineHeight: 1,
                }}
              >
                {tick.label}
              </span>
            ))}
          </div>
        </div>

        {/* City Rows */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {CITY_ROWS.map((row) => (
            <div
              key={row.city}
              className="tz-row"
              style={{
                display: "grid",
                gridTemplateColumns: "180px minmax(0, 1fr)",
                gap: 20,
                alignItems: "center",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <img
                  src={row.flag}
                  alt=""
                  style={{
                    width: 34,
                    height: 23,
                    objectFit: "cover",
                    display: "block",
                    borderRadius: 4,
                    flex: "none",
                  }}
                />
                <span className="tz-city" style={{ fontWeight: 700, fontSize: 17, color: "#14285f" }}>
                  {row.city}
                </span>
              </div>

              <div
                style={{
                  position: "relative",
                  height: 54,
                  background: "#e2e8f3",
                  borderRadius: 12,
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    top: 0,
                    bottom: 0,
                    left: `${row.leftPct}%`,
                    width: `${row.widthPct}%`,
                    background: row.barColor,
                    borderRadius: 12,
                    display: "flex",
                    alignItems: "center",
                    padding: "0 18px",
                    boxSizing: "border-box",
                  }}
                >
                  <span
                    className="tz-bar-label"
                    style={{
                      color: "#ffffff",
                      fontWeight: 700,
                      fontSize: 15,
                      whiteSpace: "nowrap",
                      position: "relative",
                      zIndex: 3,
                    }}
                  >
                    {row.label}
                  </span>
                </div>

                {/* Live Belfast time marker */}
                <div
                  title={marker.formatted}
                  aria-label={marker.formatted}
                  style={{
                    position: "absolute",
                    top: 0,
                    bottom: 0,
                    left: `${marker.pct}%`,
                    width: 3,
                    background: "#dd222d",
                    zIndex: 2,
                    pointerEvents: "none",
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
