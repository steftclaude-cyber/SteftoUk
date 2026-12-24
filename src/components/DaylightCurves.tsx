// Daylight over 24 hours of Belfast time, drawn like the engraving on a bank note.
// Each line is the sun's height for one place between Gurugram and New York; the three cities are the bold ones.

const W = 1440;
const HORIZON = 232;
const LINES = 46;
const CURSOR = 4; // 04:00 in Belfast is 09:30 in Gurugram

const NOON = { gurugram: 6.5, belfast: 12, newYork: 17 };

const mix = (a: number[], b: number[], t: number) => a.map((v, i) => Math.round(v + (b[i] - v) * t));
const colour = (t: number) => {
  const stops = [[255, 201, 77], [240, 110, 110], [110, 150, 240]];
  const [r, g, b] = t < 0.5 ? mix(stops[0], stops[1], t * 2) : mix(stops[1], stops[2], t * 2 - 1);
  return `rgb(${r} ${g} ${b})`;
};

const heightAt = (hour: number, noon: number, size = 1) =>
  HORIZON - 148 * size * Math.cos(((hour - noon) / 24) * 2 * Math.PI);

const curve = (noon: number, size = 1) =>
  Array.from({ length: 61 }, (_, i) => {
    const hour = (i / 60) * 24;
    return `${i ? "L" : "M"}${(hour / 24) * W} ${heightAt(hour, noon, size).toFixed(1)}`;
  }).join("");

function Marker({ noon, city, time, below = false }: { noon: number; city: string; time: string; below?: boolean }) {
  const x = (CURSOR / 24) * W;
  const y = heightAt(CURSOR, noon);
  return (
    <g>
      <circle cx={x} cy={y} r={13} fill="#ffffff" opacity={0.18} />
      <circle cx={x} cy={y} r={6} fill="#ffffff" />
      <text x={x + 24} y={below ? y + 34 : 58} className="dl-text">
        <tspan fontWeight={800}>{time}</tspan>
        <tspan>{` ${city}`}</tspan>
      </text>
    </g>
  );
}

export function DaylightCurves() {
  const x = (CURSOR / 24) * W;
  return (
    <svg
      className="daylight"
      viewBox={`0 0 ${W} 420`}
      preserveAspectRatio="xMinYMid slice"
      role="img"
      aria-label="Daylight curves: at 04:00 in Belfast the sun is still down, while in Gurugram it is 09:30 and full day"
    >
      <defs>
        <linearGradient id="dl-night" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#071336" stopOpacity={0.75} />
          <stop offset="1" stopColor="#071336" />
        </linearGradient>
      </defs>
      <rect y={HORIZON} width={W} height={420 - HORIZON} fill="url(#dl-night)" />

      <g fill="none" strokeWidth={0.9}>
        {Array.from({ length: LINES }, (_, i) => {
          const t = i / (LINES - 1);
          const noon = NOON.gurugram + t * (NOON.newYork - NOON.gurugram);
          return <path key={i} d={curve(noon, 1 - 0.32 * Math.sin(t * Math.PI))} stroke={colour(t)} opacity={0.62} />;
        })}
      </g>

      <path d={`M0 ${HORIZON}H${W}`} stroke="#ffffff" strokeWidth={1} opacity={0.5} />
      <g fill="none" strokeWidth={3}>
        <path d={curve(NOON.belfast)} stroke="#ffffff" />
        <path d={curve(NOON.gurugram)} stroke={colour(0)} />
      </g>

      <path d={`M${x} 24V396`} stroke="#ffffff" strokeWidth={1} strokeDasharray="2 6" />
      <Marker noon={NOON.gurugram} city="Gurugram, at work" time="09:30" />
      <Marker noon={NOON.belfast} city="Belfast, still dark" time="04:00" below />
    </svg>
  );
}
