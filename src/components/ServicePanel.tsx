import { PAYROLL_SAMPLE, type RegionContent } from "@/lib/regions";

function CheckIcon() {
  return (
    <svg
      width={13}
      height={13}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      style={{ flex: "none" }}
    >
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  );
}

const PANEL_BASE = {
  display: "block",
  background: "#ffffff",
  borderRadius: 10,
  padding: "18px 20px",
  boxSizing: "border-box" as const,
};

/** Sample screen for a service, by its place in REGION_DATA.services */
export function ServicePanel({ index, region: m }: { index: number; region: RegionContent }) {
  switch (index) {
    case 0:
      return (
        <div style={{ ...PANEL_BASE, padding: "10px 18px" }}>
          {[
            { label: "Card receipts", amt: "1,250.00", ok: true },
            { label: "Office rent", amt: "2,400.00", ok: true },
            { label: "Courier", amt: "86.40", ok: true },
            { label: "Unknown payee", amt: "312.00", ok: false },
          ].map((row, idx, arr) => (
            <div
              key={row.label}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                padding: "9px 0",
                fontSize: 13,
                color: "#14285f",
                borderBottom: idx < arr.length - 1 ? "1px solid #e6ecf5" : "none",
              }}
            >
              <span style={{ flexGrow: 1 }}>{row.label}</span>
              <span style={{ fontVariantNumeric: "tabular-nums", fontWeight: 600 }}>
                {m.cur}
                {row.amt}
              </span>
              {row.ok ? (
                <span
                  style={{
                    width: 20,
                    height: 20,
                    borderRadius: "50%",
                    background: "#0c54a0",
                    color: "#ffffff",
                    display: "grid",
                    placeItems: "center",
                    flex: "none",
                  }}
                >
                  <CheckIcon />
                </span>
              ) : (
                <span
                  style={{
                    fontSize: 11,
                    fontWeight: 700,
                    color: "#c41520",
                    border: "1px solid #c41520",
                    borderRadius: 99,
                    padding: "1px 8px",
                    flex: "none",
                  }}
                >
                  Query
                </span>
              )}
            </div>
          ))}
        </div>
      );
    case 1:
      return (
        <div style={{ ...PANEL_BASE, position: "relative", height: 178, overflow: "hidden" }}>
          <div
            style={{
              position: "absolute",
              left: "12%",
              top: 22,
              width: "52%",
              height: 138,
              background: "#dce6f6",
              borderRadius: 6,
              transform: "rotate(-10deg)",
              boxShadow: "0 10px 22px rgba(8,20,60,0.14)",
            }}
          />
          <div
            style={{
              position: "absolute",
              left: "36%",
              top: 20,
              width: "52%",
              height: 138,
              background: "#ffffff",
              borderRadius: 6,
              transform: "rotate(6deg)",
              boxShadow: "0 10px 22px rgba(8,20,60,0.14)",
            }}
          />
          <div
            style={{
              position: "absolute",
              left: "24%",
              top: 14,
              width: "54%",
              height: 146,
              boxSizing: "border-box",
              padding: 14,
              background: "#ffffff",
              borderRadius: 6,
              transform: "rotate(-1deg)",
              boxShadow: "0 12px 26px rgba(8,20,60,0.18)",
              color: "#14285f",
            }}
          >
            <b style={{ fontSize: 13, lineHeight: 1.2, display: "block" }}>{m.pack}</b>
            {["92%", "72%", "84%", "58%"].map((w) => (
              <div
                key={w}
                style={{ height: 5, width: w, background: "#cfd9ea", borderRadius: 4, marginTop: 9 }}
              />
            ))}
            <span
              style={{
                position: "absolute",
                right: 10,
                bottom: 10,
                color: "#dd222d",
                border: "2px solid #dd222d",
                borderRadius: 4,
                fontWeight: 700,
                fontSize: 10,
                padding: "2px 6px",
                transform: "rotate(-6deg)",
              }}
            >
              For review
            </span>
          </div>
        </div>
      );
    case 2:
      return (
        <div style={PANEL_BASE}>
          {PAYROLL_SAMPLE.map((row) => (
            <div
              key={row.initials}
              style={{ display: "flex", alignItems: "center", gap: 10, padding: "7px 0", fontSize: 12, color: "#14285f" }}
            >
              <span
                style={{
                  width: 28,
                  height: 28,
                  borderRadius: "50%",
                  background: row.color,
                  color: "#ffffff",
                  display: "grid",
                  placeItems: "center",
                  fontWeight: 700,
                  fontSize: 11,
                  flex: "none",
                }}
              >
                {row.initials}
              </span>
              <span style={{ flexGrow: 1, minWidth: 0 }}>
                <span style={{ display: "flex", justifyContent: "space-between", gap: 6 }}>
                  <b>{row.name}</b>
                  <span style={{ fontVariantNumeric: "tabular-nums" }}>
                    {m.cur}
                    {row.amount}
                  </span>
                </span>
                <span style={{ display: "block", height: 5, borderRadius: 4, background: "#dbe3f0", marginTop: 5 }}>
                  <span style={{ display: "block", height: 5, borderRadius: 4, width: row.pct, background: "#044f9e" }} />
                </span>
              </span>
            </div>
          ))}
        </div>
      );
    case 3:
      return (
        <div style={{ ...PANEL_BASE, display: "flex", alignItems: "center", gap: 16 }}>
          <svg
            viewBox="0 0 120 120"
            style={{ width: 96, flex: "none" }}
            role="img"
            aria-label="Three of four quarters complete"
          >
            <circle cx={60} cy={60} r={44} fill="none" stroke="#dbe3f0" strokeWidth={16} />
            <circle
              cx={60}
              cy={60}
              r={44}
              fill="none"
              stroke="#044f9e"
              strokeWidth={16}
              strokeDasharray="66 212"
              transform="rotate(-88 60 60)"
            />
            <circle
              cx={60}
              cy={60}
              r={44}
              fill="none"
              stroke="#044f9e"
              strokeWidth={16}
              strokeDasharray="66 212"
              transform="rotate(2 60 60)"
            />
            <circle
              cx={60}
              cy={60}
              r={44}
              fill="none"
              stroke="#c41520"
              strokeWidth={16}
              strokeDasharray="66 212"
              transform="rotate(92 60 60)"
            />
            <text x={60} y={67} textAnchor="middle" fontSize={22} fontWeight={800} fill="#14285f">
              Q3
            </text>
          </svg>
          <div style={{ fontSize: 13, lineHeight: 1.35, color: "#14285f" }}>
            <b style={{ display: "block", fontSize: 14 }}>{m.vatDue}</b>
            <span style={{ color: "#46536f" }}>Return ready to review</span>
          </div>
        </div>
      );
    case 4:
      return (
        <div style={PANEL_BASE}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 12, marginBottom: 12, color: "#14285f" }}>
            <b>{m.taxMonth}</b>
            <span style={{ color: "#c41520", fontWeight: 700 }}>Filing deadline</span>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(6, minmax(0, 1fr))", gap: 6 }}>
            {m.days.map((d, i) => (
              <span
                key={d}
                style={{
                  aspectRatio: "1",
                  display: "grid",
                  placeItems: "center",
                  borderRadius: 6,
                  fontSize: 12,
                  background: i === 11 ? "#dd222d" : "#e8eef8",
                  color: i === 11 ? "#ffffff" : "#46536f",
                  fontWeight: i === 11 ? 700 : 500,
                  fontVariantNumeric: "tabular-nums",
                }}
              >
                {d}
              </span>
            ))}
          </div>
        </div>
      );
    case 5:
      return (
        <div style={PANEL_BASE}>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, marginBottom: 10, color: "#14285f" }}>
            <b>Revenue and cash</b>
            <span style={{ color: "#46536f" }}>Last 10 months</span>
          </div>
          <svg
            viewBox="0 0 304 108"
            style={{ width: "100%", display: "block" }}
            role="img"
            aria-label="Sample chart rising over ten months"
          >
            {[
              [4, 70, 34],
              [34, 62, 42],
              [64, 66, 38],
              [94, 49, 55],
              [124, 54, 50],
              [154, 38, 66],
              [184, 42, 62],
              [214, 26, 78],
              [244, 30, 74],
              [274, 12, 92],
            ].map(([x, y, h], i) => (
              <rect
                key={x}
                x={x}
                y={y}
                width={18}
                height={h}
                rx={3}
                fill={i === 9 ? "#c41520" : "#044f9e"}
              />
            ))}
            <polyline
              points="13,71 43,66 73,68 103,58 133,61 163,51 193,54 223,44 253,46 283,35"
              fill="none"
              stroke="#14285f"
              strokeWidth={2.5}
              strokeLinejoin="round"
            />
          </svg>
        </div>
      );
    case 6:
      return (
        <div
          className="bento-migration"
          style={{
            ...PANEL_BASE,
            padding: "16px 22px",
            display: "flex",
            alignItems: "center",
            gap: 14,
          }}
        >
          <div
            style={{
              flex: 1,
              minWidth: 0,
              textAlign: "center",
              background: "#edf2fa",
              color: "#14285f",
              borderRadius: 8,
              padding: "16px 12px",
              fontWeight: 700,
              fontSize: 14,
            }}
          >
            Old ledger
          </div>
          <svg viewBox="0 0 70 40" style={{ width: 62, flex: "none" }} aria-hidden="true">
            <path
              d="M2 12H60M2 28H60"
              stroke="#c41520"
              strokeWidth={4}
              strokeDasharray="7 7"
              style={{ animation: "flow 1.4s linear infinite" }}
            />
            <path d="M54 8l12 12-12 12" fill="none" stroke="#c41520" strokeWidth={4} />
          </svg>
          <div
            style={{
              flex: 1,
              minWidth: 0,
              textAlign: "center",
              background: "#044f9e",
              color: "#ffffff",
              borderRadius: 8,
              padding: "16px 12px",
              fontWeight: 700,
              fontSize: 14,
            }}
          >
            New ledger
          </div>
        </div>
      );
    default:
      return null;
  }
}
