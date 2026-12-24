import Link from "next/link";
import { Monogram } from "@/components/Engraving";
import { ArrowRight, ArrowUpRight } from "@/components/Icons";
import { LEADERSHIP_TEAM } from "@/lib/regions";

export function PeopleSection({ aboutLink = false }: { aboutLink?: boolean }) {
  return (
    <section id="people" style={{ background: "#eef2f9", color: "#14285f", padding: "104px 24px" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "20px 48px",
            justifyContent: "space-between",
            alignItems: "flex-end",
            marginBottom: 44,
          }}
        >
          <h2
            style={{
              fontWeight: 800,
              fontSize: "clamp(34px, 4.2vw, 62px)",
              lineHeight: 1.05,
              letterSpacing: "-0.035em",
              margin: 0,
              maxWidth: 780,
              textWrap: "balance",
            }}
          >
            The people accountable for your work
          </h2>
          {aboutLink && (
            <Link href="/about" className="btn-3d">
              About us <ArrowRight />
            </Link>
          )}
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(140px, 100%), 1fr))",
            gap: "32px 20px",
          }}
        >
          {LEADERSHIP_TEAM.map((person, i) => (
            <div key={person.name} style={{ color: "#14285f", display: "flex", flexDirection: "column", gap: 14 }}>
              {person.photo ? (
                <img className="portrait" src={person.photo} alt={person.name} width={640} height={800} loading="lazy" />
              ) : (
                <Monogram name={person.name} index={i} />
              )}
              <div style={{ flexGrow: 1 }}>
                <b style={{ fontSize: 22, letterSpacing: "-0.02em", lineHeight: 1.15, display: "block" }}>
                  {person.name}
                </b>
                <span style={{ display: "block", marginTop: 5, color: "#33415f", fontSize: 15, lineHeight: 1.45 }}>
                  {person.role}
                </span>
              </div>
              <div>
                {person.linkedin ? (
                  <a
                    href={person.linkedin}
                    aria-label={`${person.name} on LinkedIn`}
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 8,
                      minHeight: 44,
                      boxSizing: "border-box",
                      padding: "0 18px",
                      borderRadius: 999,
                      fontWeight: 700,
                      fontSize: 15,
                      background: "#14285f",
                      color: "#ffffff",
                      textDecoration: "none",
                    }}
                  >
                    LinkedIn <ArrowUpRight />
                  </a>
                ) : (
                  <span
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 8,
                      minHeight: 44,
                      boxSizing: "border-box",
                      padding: "0 18px",
                      borderRadius: 999,
                      fontWeight: 700,
                      fontSize: 15,
                      border: "1.5px dashed currentColor",
                    }}
                  >
                    [LinkedIn link]
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
