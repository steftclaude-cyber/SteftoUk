"use client";

import Link from "next/link";
import type { RegionContent } from "@/lib/regions";
import { SERVICE_SLUGS } from "@/lib/services";
import { ServicePanel } from "./ServicePanel";

interface DuskToDawnServicesProps {
  region: RegionContent;
}

const CARD_BASE = {
  borderRadius: 12,
  padding: "26px 24px",
  textDecoration: "none",
  display: "flex",
  flexDirection: "column" as const,
  justifyContent: "space-between",
  gap: 24,
  boxSizing: "border-box" as const,
  transition: "transform 0.18s ease, box-shadow 0.18s ease",
};

export function DuskToDawnServices({ region: m }: DuskToDawnServicesProps) {
  const [s0, s1, s2, s3, s4, s5, s6] = m.services;

  return (
    <section
      id="services"
      style={{
        background: "#ffffff",
        color: "#14285f",
        padding: "88px 24px 72px",
      }}
    >
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <h2
          style={{
            fontWeight: 800,
            fontSize: "clamp(32px, 4vw, 52px)",
            lineHeight: 1.06,
            letterSpacing: "-0.03em",
            margin: "0 0 34px",
            color: "#14285f",
          }}
        >
          From dusk to dawn, seven jobs done
        </h2>

        <div className="bento-grid">
          {/* Row 1, Card 1: Bookkeeping (4/10) */}
          <Link
            href={`/services/${SERVICE_SLUGS[0]}`}
            className="bento-card bento-span-4"
            style={{ ...CARD_BASE, background: "#18295c", color: "#ffffff" }}
          >
            <div>
              <h3 style={{ margin: 0, fontSize: 24, fontWeight: 800, letterSpacing: "-0.025em", lineHeight: 1.15 }}>
                {s0.t}
              </h3>
              <p style={{ margin: "10px 0 0", fontSize: 14, lineHeight: 1.5, color: "#c9d5ee" }}>
                {s0.d}
              </p>
            </div>
            <ServicePanel index={0} region={m} />
          </Link>

          {/* Row 1, Card 2: Corporation tax & Self Assessment (3/10) */}
          <Link
            href={`/services/${SERVICE_SLUGS[4]}`}
            className="bento-card bento-span-3"
            style={{ ...CARD_BASE, background: "#ffc0ad", color: "#14285f" }}
          >
            <div>
              <h3 style={{ margin: 0, fontSize: 24, fontWeight: 800, letterSpacing: "-0.025em", lineHeight: 1.15 }}>
                {s4.t}
              </h3>
              <p style={{ margin: "10px 0 0", fontSize: 14, lineHeight: 1.5, color: "#3d2f3e" }}>
                {s4.d}
              </p>
            </div>
            <ServicePanel index={4} region={m} />
          </Link>

          {/* Row 1, Card 3: VAT & MTD (3/10) */}
          <Link
            href={`/services/${SERVICE_SLUGS[3]}`}
            className="bento-card bento-span-3"
            style={{ ...CARD_BASE, background: "#044f9e", color: "#ffffff" }}
          >
            <div>
              <h3 style={{ margin: 0, fontSize: 24, fontWeight: 800, letterSpacing: "-0.025em", lineHeight: 1.15 }}>
                {s3.t}
              </h3>
              <p style={{ margin: "10px 0 0", fontSize: 14, lineHeight: 1.5, color: "#d6e6fa" }}>
                {s3.d}
              </p>
            </div>
            <ServicePanel index={3} region={m} />
          </Link>

          {/* Row 2, Card 1: Year-end accounts (3/10) */}
          <Link
            href={`/services/${SERVICE_SLUGS[1]}`}
            className="bento-card bento-span-3"
            style={{ ...CARD_BASE, background: "#ffe1a6", color: "#14285f" }}
          >
            <div>
              <h3 style={{ margin: 0, fontSize: 24, fontWeight: 800, letterSpacing: "-0.025em", lineHeight: 1.15 }}>
                {s1.t}
              </h3>
              <p style={{ margin: "10px 0 0", fontSize: 14, lineHeight: 1.5, color: "#463f38" }}>
                {s1.d}
              </p>
            </div>
            <ServicePanel index={1} region={m} />
          </Link>

          {/* Row 2, Card 2: Management accounts (4/10) */}
          <Link
            href={`/services/${SERVICE_SLUGS[5]}`}
            className="bento-card bento-span-4"
            style={{ ...CARD_BASE, background: "#d4e6fd", color: "#14285f" }}
          >
            <div>
              <h3 style={{ margin: 0, fontSize: 24, fontWeight: 800, letterSpacing: "-0.025em", lineHeight: 1.15 }}>
                {s5.t}
              </h3>
              <p style={{ margin: "10px 0 0", fontSize: 14, lineHeight: 1.5, color: "#2c3f63" }}>
                {s5.d}
              </p>
            </div>
            <ServicePanel index={5} region={m} />
          </Link>

          {/* Row 2, Card 3: Payroll (3/10) */}
          <Link
            href={`/services/${SERVICE_SLUGS[2]}`}
            className="bento-card bento-span-3"
            style={{ ...CARD_BASE, background: "#cde1fb", color: "#14285f" }}
          >
            <div>
              <h3 style={{ margin: 0, fontSize: 24, fontWeight: 800, letterSpacing: "-0.025em", lineHeight: 1.15 }}>
                {s2.t}
              </h3>
              <p style={{ margin: "10px 0 0", fontSize: 14, lineHeight: 1.5, color: "#2c3f63" }}>
                {s2.d}
              </p>
            </div>
            <ServicePanel index={2} region={m} />
          </Link>

          {/* Row 3, Card 1: Migration (full width 10/10) */}
          <Link
            href={`/services/${SERVICE_SLUGS[6]}`}
            className="bento-card bento-span-10"
            style={{ ...CARD_BASE, background: "#18295c", color: "#ffffff", gap: 20 }}
          >
            <div>
              <h3 style={{ margin: 0, fontSize: 24, fontWeight: 800, letterSpacing: "-0.025em", lineHeight: 1.15 }}>
                {s6.t}
              </h3>
              <p style={{ margin: "8px 0 0", fontSize: 14, lineHeight: 1.5, color: "#c9d5ee" }}>
                {s6.d}
              </p>
            </div>
            <ServicePanel index={6} region={m} />
          </Link>
        </div>

        <p style={{ margin: "18px 0 0", fontSize: 13, color: "#46536f" }}>
          Names and figures are samples.
        </p>
      </div>
    </section>
  );
}
