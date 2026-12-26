import type { RegionKey } from "./regions";

/** Same order as REGION_DATA[region].services, which holds each service's name and one-line description */
export const SERVICE_SLUGS = [
  "bookkeeping",
  "payables-and-receivables",
  "vat-and-sales-tax",
  "month-end",
  "year-end",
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
];

export const SERVICE_DETAILS: Record<RegionKey, ServiceDetailText[]> = {
  uk: [
    {
      send: ["Sales and purchase invoices", "Receipts, as photos or scans", "Bank feeds or statements"],
      work: ["Post and code each entry", "Reconcile each bank and card account", "Chase the entries that don't match", "Have a second person check the file"],
      receive: ["Books that are up to date", "Reconciled bank and card balances", "A short list of queries"],
    },
    {
      send: ["Supplier bills and statements", "Sales invoices and remittances", "Your payment run dates"],
      work: ["Record and code each bill and invoice", "Match payments and receipts to them", "Reconcile supplier statements", "Have a second person check the ledgers"],
      receive: ["Aged creditor and debtor lists", "A payment run ready to approve", "A list of overdue customer invoices"],
    },
    {
      send: ["Access to your bookkeeping software", "Sales and purchase records for the quarter", "Your VAT scheme"],
      work: ["Check the VAT code on each entry", "Look for missing invoices", "Agree the return to the ledger", "Have a second person review it"],
      receive: ["A return ready for your approval", "The figures behind each box", "A list of items to confirm"],
    },
    {
      send: ["Access to your ledger", "Bank, card and loan statements", "Your month-end timetable"],
      work: ["Post accruals, prepayments and recurring entries", "Reconcile the balance sheet accounts", "Update the supporting schedules", "Work through the close checklist"],
      receive: ["A closed month to review", "Profit and loss and balance sheet", "Queries listed in one place"],
    },
    {
      send: ["The closing trial balance", "Bank, loan and stock balances at year end", "Last year's accounts"],
      work: ["Post accruals, prepayments and depreciation", "Agree each balance to its support", "Draft the statutory accounts", "Review the file before you see it"],
      receive: ["Draft statutory accounts", "Working papers behind each figure", "Queries listed in one place"],
    },
  ],
  us: [
    {
      send: ["Sales and vendor bills", "Receipts, as photos or scans", "Bank and card feeds or statements"],
      work: ["Post and code each entry", "Reconcile each bank and card account", "Chase the entries that don't match", "Have a second person check the file"],
      receive: ["Books that are up to date", "Reconciled bank and card balances", "A short list of queries"],
    },
    {
      send: ["Vendor bills and statements", "Customer invoices and payments", "Your payment run dates"],
      work: ["Record and code each bill and invoice", "Match payments and receipts to them", "Reconcile vendor statements", "Have a second person check the ledgers"],
      receive: ["Aged payables and receivables", "A payment run ready to approve", "A list of overdue customer invoices"],
    },
    {
      send: ["Sales by state", "Exemption certificates", "The states where you are registered"],
      work: ["Check how each sale was taxed", "Agree the totals to the ledger", "Prepare each state return", "Have a second person review it"],
      receive: ["Returns ready for your approval", "The figures behind each one", "A list of items to confirm"],
    },
    {
      send: ["Access to your ledger", "Bank, card and loan statements", "Your close calendar"],
      work: ["Post accruals and recurring entries", "Reconcile the balance sheet accounts", "Update the supporting schedules", "Work through the close checklist"],
      receive: ["A closed month to review", "Schedules behind each balance", "Queries listed in one place"],
    },
    {
      send: ["The year's books", "Bank, loan and inventory balances at year end", "Last year's financial statements"],
      work: ["Post the year-end adjustments", "Agree each balance to its support", "Prepare the financial statements", "Review the file before it reaches your CPA"],
      receive: ["Year-end financial statements", "Workpapers behind each figure", "Queries listed in one place"],
    },
  ],
};
