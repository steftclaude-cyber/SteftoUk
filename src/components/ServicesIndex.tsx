"use client";

import Link from "next/link";
import { SERVICE_SLUGS, SERVICE_THEMES } from "@/lib/services";
import { CurrencyPlates } from "./CurrencyPlates";
import { ArrowRight } from "./Icons";
import { PageHero } from "./PageHero";
import { useRegion } from "./RegionProvider";
import { ServicePanel } from "./ServicePanel";

export function ServicesIndex() {
  const { data: m } = useRegion();
  return (
    <>
      <PageHero
        title="Five jobs, one team"
        background="#ffe1a6"
        dark={false}
        lead={`Take one service or all of them. The team is led by an ACCA professional with five years of UK accounting experience. We work in ${m.soft}, and a second person checks every file.`}
        visual={<CurrencyPlates />}
      />
      <section className="service-list">
        {m.services.map((s, i) => (
          <Link key={SERVICE_SLUGS[i]} href={`/services/${SERVICE_SLUGS[i]}`} className="service-row">
            <div className="service-row-copy">
              <h2>{s.t}</h2>
              <span>{s.d}</span>
              <b>
                See what we do <ArrowRight />
              </b>
            </div>
            <div className="service-row-panel" aria-hidden="true" style={{ background: SERVICE_THEMES[i].background }}>
              <ServicePanel index={i} region={m} />
            </div>
          </Link>
        ))}
        <p className="sample-note">Names and figures in the pictures are samples.</p>
      </section>
    </>
  );
}
