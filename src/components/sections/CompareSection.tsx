"use client";

import { TickIcon } from "@/components/Icons";
import { useRegion } from "@/components/RegionProvider";
import { COMPARISON_ROWS } from "@/lib/regions";

export function CompareSection() {
  const { data: m } = useRegion();
  return (
    <section id="compare" style={{ background: "#ffffff", padding: "112px 24px" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <h2
          style={{
            fontWeight: 800,
            fontSize: "clamp(34px, 4.2vw, 76px)",
            lineHeight: 1.05,
            letterSpacing: "-0.035em",
            margin: "0 0 40px",
            color: "#14285f",
            textWrap: "balance",
          }}
        >
          Us, a freelancer or a new hire?
        </h2>
        <div style={{ overflowX: "auto" }}>
          <table className="cmp" style={{ width: "100%", minWidth: 760, color: "#14285f", fontSize: 16, borderRadius: 26 }}>
            <thead>
              <tr>
                <th scope="col" style={{ width: "28%", textAlign: "left", padding: 20, fontSize: 17, borderBottom: "1px solid #dbe3f0", background: "transparent", color: "#14285f" }}>
                  What you get
                </th>
                <th scope="col" style={{ width: "26%", textAlign: "left", padding: 20, fontSize: 17, borderBottom: "1px solid #dbe3f0", background: "#e4eefb", color: "#14285f" }}>
                  Stefto Global
                </th>
                <th scope="col" style={{ width: "22%", textAlign: "left", padding: 20, fontSize: 17, borderBottom: "1px solid #dbe3f0", background: "transparent", color: "#14285f" }}>
                  Freelancer
                </th>
                <th scope="col" style={{ width: "24%", textAlign: "left", padding: 20, fontSize: 17, borderBottom: "1px solid #dbe3f0", background: "transparent", color: "#14285f" }}>
                  Hiring in-house
                </th>
              </tr>
            </thead>
            <tbody>
              {COMPARISON_ROWS.map(([label, stefto, freelancer, inhouse]) => (
                <tr key={label}>
                  <th scope="row" style={{ textAlign: "left", padding: "18px 20px", fontWeight: 600, borderBottom: "1px solid #dbe3f0" }}>
                    {label}
                  </th>
                  <td style={{ padding: "18px 20px", fontWeight: 700, background: "#e4eefb", color: "#14285f", borderBottom: "1px solid #dbe3f0" }}>
                    <TickIcon />
                    {stefto}
                  </td>
                  <td style={{ padding: "18px 20px", borderBottom: "1px solid #dbe3f0" }}>{freelancer}</td>
                  <td style={{ padding: "18px 20px", borderBottom: "1px solid #dbe3f0" }}>{inhouse}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(220px, 100%), 1fr))",
            gap: 20,
            marginTop: 44,
          }}
        >
          <div>
            <b style={{ fontSize: 18, color: "#0e57a6" }}>ISO 27001</b>
            <br />
            [certificate number]
          </div>
          <div>
            <b style={{ fontSize: 18, color: "#0e57a6" }}>{m.law}</b>
            <br />
            [transfer terms confirmed]
          </div>
          <div>
            <b style={{ fontSize: 18, color: "#0e57a6" }}>Qualified reviewers</b>
            <br />
            Led by an ACCA professional with five years in UK accounting
          </div>
          <div>
            <b style={{ fontSize: 18, color: "#0e57a6" }}>NDA first</b>
            <br />
            Signed before we see your data
          </div>
        </div>
      </div>
    </section>
  );
}
