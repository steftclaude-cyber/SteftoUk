"use client";

import { Globe } from "../Globe";
import { useRegion } from "../RegionProvider";
import { WorldClocks } from "../WorldClocks";

export function ReachSection() {
  const { data: m } = useRegion();
  return (
    <section className="reach">
      <div className="reach-inner">
        <div className="reach-copy">
          <h2>The work travels. Your books stay yours.</h2>
          <p>Our team in India works inside your own {m.soft}, for firms in the UK and the US.</p>
          <WorldClocks />
        </div>
        <Globe />
      </div>
    </section>
  );
}
