// Fine-line rosettes, like the ones on bank notes and share certificates.

const TURN = 2 * Math.PI;

function petalRing(radius: number, depth: number, petals: number) {
  const points = Array.from({ length: 480 }, (_, i) => {
    const a = (i / 480) * TURN;
    const r = radius + depth * Math.cos(petals * a);
    return `${(r * Math.cos(a)).toFixed(1)} ${(r * Math.sin(a)).toFixed(1)}`;
  });
  return `M${points.join("L")}Z`;
}

interface RosetteProps {
  id: string;
  petals: number;
  rings?: number;
}

/** Drawn around 0,0 with a radius of about 100 */
export function Rosette({ id, petals, rings = 22 }: RosetteProps) {
  return (
    <g fill="none" stroke="currentColor">
      <defs>
        <path id={id} d={petalRing(78, 22, petals)} vectorEffect="non-scaling-stroke" />
      </defs>
      {Array.from({ length: rings }, (_, i) => {
        const t = i / rings;
        return (
          <use
            key={i}
            href={`#${id}`}
            transform={`rotate(${((i * 360) / petals / rings) * 2}) scale(${(1 - t * 0.78).toFixed(3)})`}
          />
        );
      })}
    </g>
  );
}

/** Stands in for a leader's photo until the real one arrives */
export function Monogram({ name, index }: { name: string; index: number }) {
  const parts = name.split(" ");
  return (
    <svg className="monogram" viewBox="0 0 200 250" role="img" aria-label={name}>
      <path d="M0 0h200v250H0z" fill="#14285f" />
      <g transform="translate(128 96) scale(1.35)" color="#7fa0ea" strokeWidth={0.7} opacity={0.75}>
        <Rosette id={`mono-${index}`} petals={7 + index * 2} />
      </g>
      <path d="M0 150h200v100H0z" fill="#14285f" />
      <path d="M20 170h160" stroke="#7fa0ea" strokeWidth={0.8} />
      <text x={19} y={222} fontSize={40} fontWeight={700} letterSpacing={-1} fill="#ffffff">
        {parts[0][0] + parts[parts.length - 1][0]}
      </text>
    </svg>
  );
}

/** Large rosette behind the contact section */
export function ContactRosette() {
  return (
    <svg className="contact-rosette" viewBox="-104 -104 208 208" aria-hidden="true">
      <g color="#8fc0f5" strokeWidth={1}>
        <Rosette id="contact-ros" petals={12} rings={34} />
      </g>
    </svg>
  );
}
