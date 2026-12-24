// The globe seen from above Europe. Cities sit at their real latitude and longitude, and the route is a great circle.

const RADIUS = 280;
const RAD = Math.PI / 180;
const VIEW = { lat: 40 * RAD, lon: 4 * RAD };

type Point = [number, number, number];

const CITIES = {
  gurugram: [28.46, 77.03],
  uk: [54.6, -5.93],
} as const;

const toVector = (lat: number, lon: number): Point => {
  const a = lat * RAD;
  const b = lon * RAD - VIEW.lon;
  const x = Math.cos(a) * Math.sin(b);
  const y = Math.sin(a);
  const z = Math.cos(a) * Math.cos(b);
  return [x, y * Math.cos(VIEW.lat) - z * Math.sin(VIEW.lat), y * Math.sin(VIEW.lat) + z * Math.cos(VIEW.lat)];
};

const toScreen = ([x, y]: Point, lift = 1) => `${(x * RADIUS * lift).toFixed(1)} ${(-y * RADIUS * lift).toFixed(1)}`;

/** Joins the points on the near side, leaving a gap where the line goes behind the globe */
function nearSide(points: Point[]) {
  let path = "";
  let drawing = false;
  for (const p of points) {
    if (p[2] >= 0) path += (drawing ? "L" : "M") + toScreen(p);
    drawing = p[2] >= 0;
  }
  return path;
}

const range = (from: number, to: number, step: number) =>
  Array.from({ length: Math.floor((to - from) / step) + 1 }, (_, i) => from + i * step);

const GRID = [
  ...range(-180, 170, 10).map((lon) => nearSide(range(-80, 80, 5).map((lat) => toVector(lat, lon)))),
  ...range(-80, 80, 10).map((lat) => nearSide(range(-180, 180, 5).map((lon) => toVector(lat, lon)))),
].join("");

function route(from: readonly [number, number], to: readonly [number, number]) {
  const a = toVector(from[0], from[1]);
  const b = toVector(to[0], to[1]);
  const angle = Math.acos(a[0] * b[0] + a[1] * b[1] + a[2] * b[2]);
  return range(0, 48, 1)
    .map((i) => {
      const t = i / 48;
      const p = a.map(
        (v, k) => (v * Math.sin((1 - t) * angle) + b[k] * Math.sin(t * angle)) / Math.sin(angle),
      ) as Point;
      return (i ? "L" : "M") + toScreen(p, 1 + 0.16 * Math.sin(t * Math.PI));
    })
    .join("");
}

const ROUTE = route(CITIES.uk, CITIES.gurugram);

const LABELS = [
  { key: "uk", name: "Belfast", dx: -18, dy: 32, anchor: "end" },
  { key: "gurugram", name: "Gurugram", dx: 6, dy: 46, anchor: "end" },
] as const;

/** Colours come from CSS: `.globe` for light backgrounds, `.globe[data-dark]` for dark ones */
export function Globe({ dark = false }: { dark?: boolean }) {
  return (
    <svg
      className="globe"
      data-dark={dark || undefined}
      viewBox="-300 -312 600 612"
      role="img"
      aria-label="Globe with a route from Belfast to Gurugram in India"
    >
      <circle className="globe-sea" r={RADIUS} />
      <path className="globe-grid" d={GRID} />
      <circle className="globe-edge" r={RADIUS} />
      <path className="globe-route" d={ROUTE} />
      <path className="globe-parcel" pathLength={100} d={ROUTE} />
      {LABELS.map((c) => {
        const [x, y] = toScreen(toVector(CITIES[c.key][0], CITIES[c.key][1])).split(" ").map(Number);
        return (
          <g key={c.key} className="globe-city">
            <circle cx={x} cy={y} r={14} opacity={0.22} />
            <circle cx={x} cy={y} r={6.5} />
            <text x={x + c.dx} y={y + c.dy} textAnchor={c.anchor}>
              {c.name}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
