"use client";

import Link from "next/link";
import { StepDocument } from "@/components/StepDocument";
import { useRegion } from "@/components/RegionProvider";
import { howSteps } from "@/lib/regions";
import { STEP_SLUGS } from "@/lib/steps";

export function HowSection() {
  const { uk, data: m } = useRegion();
  return (
    <section id="how" style={{ background: "#dd222d", color: "#ffffff", padding: "112px 24px" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <h2
          style={{
            fontWeight: 800,
            fontSize: "clamp(34px, 4.2vw, 88px)",
            lineHeight: 1.05,
            letterSpacing: "-0.035em",
            margin: "0 0 48px",
            color: "#ffffff",
            textWrap: "balance",
          }}
        >
          Four steps, two pairs of eyes
        </h2>
        <ol className="steps">
          {howSteps(m).map((item, i) => (
            <li key={item.step}>
              <StepDocument step={i} currency={m.cur} />
              <h3>
                <Link href={`/how-it-works/${STEP_SLUGS[i]}`}>{item.step}</Link>
              </h3>
              <p>{item.desc}</p>
              <span className="step-place">
                {item.flags === "uk-us" ? (
                  <>
                    <img src={uk ? "/images/flag-uk.svg" : "/images/flag-us.svg"} alt="" />
                    {uk ? "UK" : "US"}
                  </>
                ) : (
                  <>
                    <img src="/images/flag-india.svg" alt="" />
                    India
                  </>
                )}
              </span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
