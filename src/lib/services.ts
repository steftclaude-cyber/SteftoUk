import type { RegionKey } from "./regions";

/** Same order as REGION_DATA[region].services, which holds each service's name and one-line description */
export const SERVICE_SLUGS = [
  "bookkeeping",
  "year-end-and-month-end",
  "payroll",
  "vat-and-sales-tax",
  "tax-returns",
  "management-accounts",
  "software-migration",
] as const;

export type ServiceSlug = (typeof SERVICE_SLUGS)[number];

export interface ServiceDetailText {
  send: string[];
  work: string[];
  receive: string[];
}

/** Page and card colour, with dark or light text on it */
export const SERVICE_THEMES: { background: string; dark: boolean }[] = [
  { background: "#18295c", dark: true },
  { background: "#ffe1a6", dark: false },
  { background: "#cde1fb", dark: false },
  { background: "#044f9e", dark: true },
  { background: "#ffc0ad", dark: false },
  { background: "#d4e6fd", dark: false },
  { background: "#18295c", dark: true },
];

export const SERVICE_DETAILS: Record<RegionKey, ServiceDetailText[]> = {
  uk: [
    {
      send: ["Sales and purchase invoices", "Receipts, as photos or scans", "Bank feeds or statements"],
      work: ["Post and code each entry", "Match it to the bank", "Chase the entries that don't match", "Have a second person check the file"],
      receive: ["Books that are up to date", "A short list of queries", "A reconciled bank balance"],
    },
    {
      send: ["The closing trial balance", "Bank, loan and stock balances at year end", "Last year's accounts"],
      work: ["Post accruals, prepayments and depreciation", "Agree each balance to its support", "Draft the statutory accounts", "Review the file before you see it"],
      receive: ["Draft statutory accounts", "Working papers behind each figure", "Queries listed in one place"],
    },
    {
      send: ["Hours, salaries and changes for the period", "Starters and leavers", "Pension scheme details"],
      work: ["Work out gross to net pay", "Compare it with last period", "Prepare RTI and pension files", "Check the run a second time"],
      receive: ["Payslips ready to issue", "RTI files ready to submit", "A pension upload file"],
    },
    {
      send: ["Access to your bookkeeping software", "Sales and purchase records for the quarter", "Your VAT scheme"],
      work: ["Check the VAT code on each entry", "Look for missing invoices", "Agree the return to the ledger", "Have a second person review it"],
      receive: ["A return ready for your approval", "The figures behind each box", "A list of items to confirm"],
    },
    {
      send: ["Final accounts or income records", "Last year's return", "Details of reliefs and allowances you claim"],
      work: ["Prepare the tax computation", "Draft the return", "Compare it with last year", "Review it before it reaches you"],
      receive: ["A draft return", "The computation behind it", "Points that need your decision"],
    },
    {
      send: ["Up-to-date books, or let us keep them", "Your budget, if you have one", "The layout you like to read"],
      work: ["Close the month", "Prepare profit and loss, balance sheet and cash", "Explain the larger movements", "Check the pack a second time"],
      receive: ["A monthly pack in your layout", "Notes on what changed", "Figures that agree to the ledger"],
    },
    {
      send: ["Access to the old and new systems", "Your chart of accounts", "The date you want to switch"],
      work: ["Map the old accounts to the new ones", "Move balances and open items", "Compare both systems line by line", "Get your approval before the old one closes"],
      receive: ["A new system ready to use", "A before and after comparison", "A record of every mapping"],
    },
  ],
  us: [
    {
      send: ["Sales and vendor bills", "Receipts, as photos or scans", "Bank and card feeds or statements"],
      work: ["Post and code each entry", "Match it to the bank", "Chase the entries that don't match", "Have a second person check the file"],
      receive: ["Books that are up to date", "A short list of queries", "A reconciled bank balance"],
    },
    {
      send: ["Access to your ledger", "Bank, card and loan statements", "Your close calendar"],
      work: ["Post accruals and recurring entries", "Reconcile the balance sheet accounts", "Update the supporting schedules", "Work through the close checklist"],
      receive: ["A closed month to review", "Schedules behind each balance", "Queries listed in one place"],
    },
    {
      send: ["Hours, salaries and changes for the period", "New hires and departures", "Access to your payroll system"],
      work: ["Prepare the pay run in your system", "Compare it with last period", "Reconcile it to the ledger", "Check the run a second time"],
      receive: ["A pay run ready to approve", "A list of changes since last time", "A payroll reconciliation"],
    },
    {
      send: ["Sales by state", "Exemption certificates", "The states where you are registered"],
      work: ["Check how each sale was taxed", "Agree the totals to the ledger", "Prepare each state return", "Have a second person review it"],
      receive: ["Returns ready for your approval", "The figures behind each one", "A list of items to confirm"],
    },
    {
      send: ["The year's books", "Last year's return", "Contractor payments and W-9 details"],
      work: ["Prepare the workpapers", "Draft the 1099s", "Draft the return for your CPA", "Review the file before it leaves us"],
      receive: ["Workpapers in order", "Draft 1099s and returns", "Points that need a decision"],
    },
    {
      send: ["Up-to-date books, or let us keep them", "Your budget, if you have one", "The layout you like to read"],
      work: ["Close the month", "Prepare profit and loss, balance sheet and cash", "Explain the larger movements", "Check the pack a second time"],
      receive: ["A monthly pack in your layout", "Notes on what changed", "Figures that agree to the ledger"],
    },
    {
      send: ["Access to the old and new systems", "Your chart of accounts", "The date you want to switch"],
      work: ["Map the old accounts to the new ones", "Move balances and open items", "Compare both systems line by line", "Get your approval before the old one closes"],
      receive: ["A new system ready to use", "A before and after comparison", "A record of every mapping"],
    },
  ],
};
