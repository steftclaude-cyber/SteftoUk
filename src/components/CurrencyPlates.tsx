"use client";

import { Rosette } from "./Engraving";
import { useRegion } from "./RegionProvider";

function Plate({ sign, id, petals, x, y, size, fill }: { sign: string; id: string; petals: number; x: number; y: number; size: number; fill: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${size})`}>
      <circle r={106} fill={fill} />
      <g strokeWidth={0.9} opacity={0.62}>
        <Rosette id={id} petals={petals} rings={26} />
      </g>
      <circle r={54} fill={fill} />
      <g fill="none" stroke="currentColor">
        <circle r={54} strokeWidth={1.6} />
        <circle r={48} strokeWidth={0.7} />
        <circle r={106} strokeWidth={1.6} />
      </g>
      <text textAnchor="middle" y={25} fontSize={72} fontWeight={700} fill="currentColor">
        {sign}
      </text>
    </g>
  );
}

/** Pound and dollar, engraved like bank-note seals. The chosen country's currency is in front. */
export function CurrencyPlates() {
  const { uk } = useRegion();
  return (
    <svg className="currency-plates" viewBox="0 0 520 400" aria-hidden="true">
      <Plate sign={uk ? "$" : "£"} id="plate-back" petals={16} x={378} y={132} size={1.12} fill="#0e57a6" />
      <Plate sign={uk ? "£" : "$"} id="plate-front" petals={11} x={190} y={226} size={1.58} fill="#dd222d" />
    </svg>
  );
}
