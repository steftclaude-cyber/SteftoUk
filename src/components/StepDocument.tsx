// The same page of entries in all four steps: as sent, coded, checked, signed off.

const NAVY = "#14285f";
const GREY = "#66748f";
const LINE = "#dfe6f0";
const RED = "#c41520";
const BLUE = "#1c44b4";

// Same sample entries as the Bookkeeping card
const ENTRIES = [
  { day: "03", text: "Card receipts", code: "Sales", amount: "1,250.00" },
  { day: "05", text: "Office rent", code: "Rent", amount: "2,400.00" },
  { day: "09", text: "Courier", code: "Postage", amount: "86.40" },
  { day: "12", text: "Unknown payee", code: "Query", amount: "312.00" },
];
const TITLES = ["Bank statement", "Ledger", "Ledger, second review", "Approved for filing"];
const ROW = 27;

function Tick({ y }: { y: number }) {
  return <path d={`M249 ${y - 4}l4 4 7-9`} fill="none" stroke={BLUE} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />;
}

export function StepDocument({ step, currency }: { step: number; currency: string }) {
  const coded = step >= 1;
  const checked = step >= 2;
  const signed = step === 3;
  return (
    <svg className="step-doc" viewBox="0 0 300 220" aria-hidden="true">
      <defs>
        <filter id={`doc-shadow-${step}`} x="-10%" y="-10%" width="120%" height="125%">
          <feDropShadow dx="0" dy="6" stdDeviation="7" floodColor="#4a0409" floodOpacity="0.38" />
        </filter>
      </defs>
      <g filter={`url(#doc-shadow-${step})`}>
        {step === 0 && <path d="M38 16h232v220H38z" fill="#e9eef6" />}
        <path d="M24 26h252v210H24z" fill="#ffffff" />
      </g>

      <text x={40} y={52} fontSize={13.5} fontWeight={700} fill={NAVY}>
        {TITLES[step]}
      </text>
      <path d="M40 64h220" stroke={NAVY} strokeWidth={1.4} />

      {!signed &&
        ENTRIES.map((e, i) => {
          const y = 84 + i * ROW;
          const query = coded && e.code === "Query";
          return (
            <g key={e.day} fontSize={10.5}>
              {query && checked && <path d={`M34 ${y - 15}h232v${ROW - 4}H34z`} fill="#fdecec" />}
              <text x={40} y={y} fill={GREY}>
                {e.day}
              </text>
              <text x={60} y={y} fill={NAVY} fontWeight={500}>
                {e.text}
              </text>
              {coded && (
                <text x={149} y={y} fill={query ? RED : BLUE} fontWeight={600}>
                  {e.code}
                </text>
              )}
              <text x={checked ? 238 : 260} y={y} textAnchor="end" fill={NAVY} fontWeight={600} style={{ fontVariantNumeric: "tabular-nums" }}>
                {currency}
                {e.amount}
              </text>
              {checked && !query && <Tick y={y} />}
              {checked && query && (
                <text x={254} y={y} textAnchor="middle" fill={RED} fontWeight={800} fontSize={12}>
                  ?
                </text>
              )}
              {i < 3 && <path d={`M40 ${y + 9}h220`} stroke={LINE} />}
            </g>
          );
        })}
      {step === 0 && <path d="M40 186h96M40 200h64" stroke={LINE} strokeWidth={5} />}
      {step === 1 && (
        <text x={40} y={200} fontSize={10.5} fill={GREY}>
          Prepared by a bookkeeper
        </text>
      )}
      {step === 2 && (
        <text x={40} y={200} fontSize={10.5} fill={RED} fontWeight={600}>
          Who was paid on the 12th?
        </text>
      )}

      {signed && (
        <g fontSize={10.5}>
          {[
            ["Entries reviewed", "4 of 4"],
            ["Open queries", "0"],
          ].map(([k, v], i) => (
            <g key={k}>
              <text x={40} y={86 + i * ROW} fill={NAVY} fontWeight={500}>
                {k}
              </text>
              <text x={260} y={86 + i * ROW} textAnchor="end" fill={NAVY} fontWeight={700}>
                {v}
              </text>
              <path d={`M40 ${95 + i * ROW}h220`} stroke={LINE} />
            </g>
          ))}
          <path
            d="M46 176c9-25 21-39 24-33 4 9-17 38-11 40 7 2 15-23 22-21 5 2-5 17 1 17 7 0 10-15 17-14 5 1-2 12 5 12 9 0 14-20 21-19 5 1-4 16 4 17 9 1 18-9 34-11"
            fill="none"
            stroke={NAVY}
            strokeWidth={1.9}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M40 188h136" stroke={GREY} />
          <text x={40} y={203} fill={GREY}>
            Signed by you
          </text>
        </g>
      )}
    </svg>
  );
}
