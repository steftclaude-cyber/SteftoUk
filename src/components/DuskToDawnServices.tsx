"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import type { RegionContent, ServiceItem } from "@/lib/regions";
import { SERVICE_SLUGS } from "@/lib/services";
import { ServicePanel } from "./ServicePanel";

interface DuskToDawnServicesProps {
  region: RegionContent;
}

/** Corner button on every card (same idea as the Wapine bento cards) */
function ExpandIcon() {
  return (
    <svg
      width={14}
      height={14}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
    </svg>
  );
}

interface CardProps {
  item: ServiceItem;
  index: number;
  region: RegionContent;
  tone: string;
  accent?: boolean;
  wide?: boolean;
  aside?: ReactNode;
}

function ServiceCard({ item, index, region, tone, accent, wide, aside }: CardProps) {
  const button = (
    <span className={`wb-expand${accent ? " wb-expand-accent" : ""}`} aria-hidden="true">
      <ExpandIcon />
    </span>
  );

  if (wide) {
    return (
      <Link href={`/services/${SERVICE_SLUGS[index]}`} className={`wb-card wb-card-wide ${tone}`}>
        <span className="wb-wide-button">{button}</span>
        <div className="wb-wide-text">
          <h3 className="wb-title">{item.t}</h3>
          <p className="wb-desc">{item.d}</p>
        </div>
        <div className="wb-stage wb-stage-inline">
          <ServicePanel index={index} region={region} />
        </div>
      </Link>
    );
  }

  return (
    <Link href={`/services/${SERVICE_SLUGS[index]}`} className={`wb-card ${tone}`}>
      <div className="wb-card-top">
        <div>
          <h3 className="wb-title">{item.t}</h3>
          <p className="wb-desc">{item.d}</p>
        </div>
        {button}
      </div>
      <div className={`wb-stage${aside ? " wb-stage-dual" : ""}`}>
        <ServicePanel index={index} region={region} />
        {aside}
      </div>
    </Link>
  );
}

/** Small summary panel beside the bookkeeping sample, filling the wide card */
function BookkeepingSummary({ cur }: { cur: string }) {
  return (
    <div className="wb-summary">
      <span className="wb-summary-label">This month</span>
      <div className="wb-summary-line">
        <span>Matched</span>
        <b>142</b>
      </div>
      <div className="wb-summary-line">
        <span>Queries</span>
        <b>1</b>
      </div>
      <div className="wb-summary-line">
        <span>Bank</span>
        <b>
          {cur}
          18,420
        </b>
      </div>
      <div className="wb-summary-total">
        <span>Status</span>
        <b>Up to date</b>
      </div>
    </div>
  );
}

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
            maxWidth: 860,
            fontWeight: 800,
            fontSize: "clamp(26px, 3vw, 38px)",
            lineHeight: 1.18,
            letterSpacing: "-0.02em",
            margin: "0 0 40px",
            color: "#14285f",
            textWrap: "balance",
          }}
        >
          From dusk to dawn, seven jobs done.{" "}
          <span style={{ fontWeight: 500, color: "#5b6fa8" }}>
            Hand off a complete set of{" "}
            <span style={{ color: "#0e57a6", fontWeight: 700 }}>bookkeeping, tax and payroll services</span>{" "}
            for your {m.firm} – designed to work individually or together.
          </span>
        </h2>

        <div className="wb-grid">
          {/* Row 1: wide + narrow */}
          <div className="wb-row wb-row-top">
            <ServiceCard
              item={s0}
              index={0}
              region={m}
              tone="wb-tone-1"
              aside={<BookkeepingSummary cur={m.cur} />}
            />
            <ServiceCard item={s4} index={4} region={m} tone="wb-tone-2" />
          </div>

          {/* Row 2: three equal */}
          <div className="wb-row wb-row-mid">
            <ServiceCard item={s1} index={1} region={m} tone="wb-tone-3" />
            <ServiceCard item={s3} index={3} region={m} tone="wb-tone-4" accent />
            <ServiceCard item={s2} index={2} region={m} tone="wb-tone-5" />
          </div>

          {/* Row 3: narrow + wide, mirror of row 1 */}
          <div className="wb-row wb-row-bottom">
            <ServiceCard item={s5} index={5} region={m} tone="wb-tone-7" />
            <ServiceCard item={s6} index={6} region={m} tone="wb-tone-6" accent wide />
          </div>
        </div>

        <p style={{ margin: "18px 0 0", fontSize: 13, color: "#46536f" }}>
          Names and figures are samples.
        </p>
      </div>
    </section>
  );
}
