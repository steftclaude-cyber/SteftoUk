export type RegionKey = "uk" | "us";

export interface ServiceItem {
  t: string;
  d: string;
}

export interface RegionContent {
  cur: string;
  pack: string;
  vatDue: string;
  taxMonth: string;
  law: string;
  firm: string;
  season: string;
  soft: string;
  who: string;
  client: string;
  days: number[];
  services: ServiceItem[];
}

export const REGION_DATA: Record<RegionKey, RegionContent> = {
  uk: {
    cur: "£",
    pack: "Year-end accounts",
    vatDue: "VAT return",
    taxMonth: "January",
    law: "UK GDPR",
    firm: "accountancy practice",
    season: "Self Assessment season",
    soft: "Xero, QuickBooks and Sage",
    who: "UK",
    client: "Ltd",
    days: Array.from({ length: 12 }, (_, i) => i + 20),
    services: [
      { t: "Bookkeeping", d: "Sales, purchases and bank feeds matched and kept current." },
      { t: "Year-end accounts", d: "Statutory accounts and working papers, ready to review." },
      { t: "Payroll", d: "Payslips, RTI files and pension uploads." },
      { t: "VAT & MTD", d: "Returns prepared for filing under Making Tax Digital." },
      { t: "Corporation tax & Self Assessment", d: "Computations and returns drafted for your approval." },
      { t: "Management accounts", d: "Profit and loss, balance sheet and cash each month." },
      { t: "Xero, QuickBooks & Sage migration", d: "Balances moved and checked, old system closed." },
    ],
  },
  us: {
    cur: "$",
    pack: "Month-end close",
    vatDue: "Sales tax return",
    taxMonth: "April",
    law: "US data terms",
    firm: "CPA firm",
    season: "tax season",
    soft: "QuickBooks, Xero and Sage",
    who: "US",
    client: "Inc",
    days: Array.from({ length: 12 }, (_, i) => i + 4),
    services: [
      { t: "Bookkeeping", d: "Sales, bills and bank feeds matched and kept current." },
      { t: "Month-end close", d: "Accruals, schedules and a close checklist to review." },
      { t: "Payroll support", d: "Pay runs prepared and reconciled in your system." },
      { t: "Sales tax", d: "State returns prepared for your approval." },
      { t: "1099 & tax preparation", d: "Workpapers and draft returns for your CPA." },
      { t: "Management reporting", d: "Profit and loss, balance sheet and cash each month." },
      { t: "QuickBooks & Xero migration", d: "Balances moved and checked, old system closed." },
    ],
  },
};

export const howSteps = (region: RegionContent) => [
  {
    step: "You send",
    desc: `Share receipts, statements or a login to ${region.soft}.`,
    flags: "uk-us" as const,
  },
  {
    step: "We prepare",
    desc: "A bookkeeper or accountant does the work in India.",
    flags: "in" as const,
  },
  {
    step: "We check",
    desc: "A second person reviews every file and lists queries.",
    flags: "in" as const,
  },
  {
    step: "You sign off",
    desc: "You approve, file or send it on to your client.",
    flags: "uk-us" as const,
  },
];

export const GROUP_CAPABILITIES = [
  { title: "Inbound customer support", desc: "24×7 helplines for queries, complaints and escalations" },
  { title: "Outbound engagement", desc: "Welcome calls, reminders, renewals and win-back" },
  { title: "Email and chat support", desc: "Queues linked to the client’s CRM" },
  { title: "Retention desk", desc: "Cancellation saves and complaint recovery" },
  { title: "Video KYC and verification", desc: "Agent-assisted onboarding with an audit trail" },
  { title: "Collections, back office and QA", desc: "Every bucket, plus data processing and quality audit" },
];

export interface PersonItem {
  name: string;
  role: string;
  linkedin?: string;
  /** portrait, 4:5; initials are shown until there is one */
  photo?: string;
}

export const LEADERSHIP_TEAM: PersonItem[] = [
  {
    name: "Rajnish Datta",
    role: "Co-founder and Director",
    linkedin: "https://www.linkedin.com/in/rajnish-datta/",
    photo: "/images/team/rajnish-datta.webp",
  },
  {
    name: "Parvesh Paul Sood",
    role: "Director, based in Belfast",
    linkedin: "https://www.linkedin.com/in/parvesh-paul-sood-7924025/",
    photo: "/images/team/parvesh-paul-sood.webp",
  },
  {
    name: "Dharmendra Kalra",
    role: "Chief Executive Officer",
    linkedin: "https://www.linkedin.com/in/dharmendrakalra/",
    // the photo in use on www.stefto.com, cropped and resized by Cloudinary
    photo:
      "https://res.cloudinary.com/dtz8hacj4/image/upload/c_fill,g_north,ar_4:5,w_820/c_crop,g_south,w_0.78,h_0.78/f_auto,q_auto/v1779884703/ChatGPT_Image_May_27_2026_05_54_47_PM_aqvshw.png",
  },
  {
    name: "Rachna Saxena",
    role: "Chief Compliance Officer and Head of Human Capital Management",
    photo: "/images/team/rachna-saxena.webp",
  },
  {
    name: "Meghna Khosla",
    role: "Chief Financial Officer",
  },
];

export const COMPARISON_ROWS = [
  ["Second person checks the work", "Every file", "Rarely", "Only with a second hire"],
  ["Cover for leave and sickness", "Team covers", "Usually none", "You arrange it"],
  ["Busy season", "Add people, then release them", "Limited to one person", "Overtime or temps"],
  ["Process kept in", "A written checklist", "Their own notes", "Your files"],
  ["Recruitment and training", "We do it", "You search again each time", "You pay for both"],
] as const;

export const PAYROLL_SAMPLE = [
  { initials: "AK", name: "A. Khan", amount: "2,180.00", pct: "82%", color: "#0e57a6" },
  { initials: "JM", name: "J. Moore", amount: "1,940.00", pct: "72%", color: "#dd222d" },
  { initials: "SP", name: "S. Patel", amount: "2,415.00", pct: "92%", color: "#5b6fa8" },
] as const;
