"use client";

import Link from "next/link";
import { StepDocument } from "@/components/StepDocument";
import { useRegion } from "@/components/RegionProvider";
import { howSteps } from "@/lib/regions";
import { STEP_SLUGS } from "@/lib/steps";

/** Who looks at the work in each step: the "two pairs of eyes" */
const STEP_TAGS = ["Your files", "First pair of eyes", "Second pair of eyes", "Your approval"];

export function HowSection() {
  const { uk, data: m } = useRegion();
  return (
    <section id="how" style={{ background: "#dd222d", color: "#ffffff", padding: "104px 24px" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <h2
          style={{
            maxWidth: 900,
            fontWeight: 800,
            fontSize: "clamp(28px, 3.2vw, 44px)",
            lineHeight: 1.15,
            letterSpacing: "-0.02em",
            margin: "0 0 48px",
            color: "#ffffff",
            textWrap: "balance",
          }}
        >
          Four steps, two pairs of eyes.{" "}
          <span style={{ fontWeight: 500, color: "rgba(255, 255, 255, 0.78)" }}>
            You send and sign off in the {m.who}. In India,{" "}
            <span style={{ color: "#ffffff", fontWeight: 700 }}>one person prepares and a second person checks</span>{" "}
            every file before it comes back to you.
          </span>
        </h2>
        <ol className="steps">
          {howSteps(m).map((item, i) => (
            <li key={item.step} className={item.flags === "in" ? "step-in" : undefined}>
              <div className="step-top">
                <span className="step-num">{String(i + 1).padStart(2, "0")}</span>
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
              </div>
              <span className="step-tag">{STEP_TAGS[i]}</span>
              <h3>
                <Link href={`/how-it-works/${STEP_SLUGS[i]}`}>{item.step}</Link>
              </h3>
              <p>{item.desc}</p>
              <StepDocument step={i} currency={m.cur} />
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
