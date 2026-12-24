export function ArrowRight({ size = 18 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      style={{ flex: "none" }}
    >
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export function TickIcon() {
  return (
    <svg width={22} height={22} viewBox="0 0 22 22" aria-hidden="true" style={{ marginRight: 10, verticalAlign: -5 }}>
      <circle cx={11} cy={11} r={11} fill="#1c44b4" />
      <path d="M6 11.400l3.400 3.500L16 7.800" fill="none" stroke="#ffffff" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ArrowUpRight() {
  return (
    <svg
      width={16}
      height={16}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      style={{ flex: "none" }}
    >
      <path d="M7 17L17 7M9 7h8v8" />
    </svg>
  );
}
