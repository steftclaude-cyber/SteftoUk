import type { RegionContent } from "@/lib/regions";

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
        <div style={{ ...PANEL_BASE, padding: "12px 18px" }}>
          <div style={{ display: "flex", gap: 8, marginBottom: 8 }}>
            {[
              { label: "Owed to you", amt: "24,860", color: "#044f9e" },
              { label: "You owe", amt: "11,375", color: "#c41520" },
            ].map((t) => (
              <div key={t.label} style={{ flex: 1, minWidth: 0, background: "#edf2fa", borderRadius: 8, padding: "8px 10px", color: "#14285f" }}>
                <span style={{ display: "block", fontSize: 11, color: "#46536f" }}>{t.label}</span>
                <b style={{ fontSize: 15, color: t.color, fontVariantNumeric: "tabular-nums" }}>
                  {m.cur}
                  {t.amt}
                </b>
              </div>
            ))}
          </div>
          {[
            { label: "INV-1042", amt: "3,200.00", status: "Paid", ok: true },
            { label: "Supplier bill 318", amt: "940.00", status: "Due Fri", ok: true },
            { label: "INV-1037", amt: "1,780.00", status: "Overdue", ok: false },
          ].map((row, idx, arr) => (
            <div
              key={row.label}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                padding: "7px 0",
                fontSize: 12,
                color: "#14285f",
                borderBottom: idx < arr.length - 1 ? "1px solid #e6ecf5" : "none",
              }}
            >
              <span style={{ flexGrow: 1 }}>{row.label}</span>
              <span style={{ fontVariantNumeric: "tabular-nums", fontWeight: 600 }}>
                {m.cur}
                {row.amt}
              </span>
              <span
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  color: row.ok ? "#044f9e" : "#c41520",
                  border: `1px solid ${row.ok ? "#044f9e" : "#c41520"}`,
                  borderRadius: 99,
                  padding: "1px 8px",
                  flex: "none",
                }}
              >
                {row.status}
              </span>
            </div>
          ))}
        </div>
      );
    case 2:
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
    case 3:
      return (
        <div style={PANEL_BASE}>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, marginBottom: 8, color: "#14285f" }}>
            <b>Month-end checklist</b>
            <span style={{ color: "#46536f" }}>4 of 5 done</span>
          </div>
          {[
            { label: "Bank and card reconciled", ok: true },
            { label: "Accruals and prepayments", ok: true },
            { label: "Payables and receivables agreed", ok: true },
            { label: "Balance sheet reconciled", ok: true },
            { label: "Your review", ok: false },
          ].map((row) => (
            <div key={row.label} style={{ display: "flex", alignItems: "center", gap: 10, padding: "5px 0", fontSize: 12, color: "#14285f" }}>
              <span
                style={{
                  width: 18,
                  height: 18,
                  borderRadius: "50%",
                  background: row.ok ? "#0c54a0" : "transparent",
                  border: row.ok ? "none" : "2px solid #c41520",
                  boxSizing: "border-box",
                  color: "#ffffff",
                  display: "grid",
                  placeItems: "center",
                  flex: "none",
                }}
              >
                {row.ok ? <CheckIcon /> : null}
              </span>
              <span style={{ color: row.ok ? "#14285f" : "#c41520", fontWeight: row.ok ? 500 : 700 }}>{row.label}</span>
            </div>
          ))}
        </div>
      );
    case 4:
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
    default:
      return null;
  }
}
