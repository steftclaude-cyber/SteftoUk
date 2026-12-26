export type RegionKey = "uk" | "us";

export interface ServiceItem {
  t: string;
  d: string;
}

export interface RegionContent {
  cur: string;
  pack: string;
  vatDue: string;
  law: string;
  firm: string;
  season: string;
  soft: string;
  who: string;
  client: string;
  services: ServiceItem[];
}

export const REGION_DATA: Record<RegionKey, RegionContent> = {
  uk: {
    cur: "£",
    pack: "Year-end accounts",
    vatDue: "VAT return",
    law: "UK GDPR",
    firm: "accountancy practice",
    season: "the busy season",
    soft: "Xero, QuickBooks and Sage",
    who: "UK",
    client: "Ltd",
    services: [
      { t: "Bookkeeping and bank reconciliations", d: "Sales, purchases and bank feeds matched, and every account reconciled." },
      { t: "Accounts payable and receivable", d: "Supplier bills and customer invoices recorded, matched and kept current." },
      { t: "VAT support", d: "Returns prepared for filing under Making Tax Digital." },
      { t: "Month-end accounting", d: "Accruals, prepayments and reconciliations, closed every month." },
      { t: "Year-end accounts preparation", d: "Statutory accounts and working papers, ready to review." },
    ],
  },
  us: {
    cur: "$",
    pack: "Year-end financials",
    vatDue: "Sales tax return",
    law: "US data terms",
    firm: "CPA firm",
    season: "tax season",
    soft: "QuickBooks, Xero and Sage",
    who: "US",
    client: "Inc",
    services: [
      { t: "Bookkeeping and bank reconciliations", d: "Sales, bills and bank feeds matched, and every account reconciled." },
      { t: "Accounts payable and receivable", d: "Vendor bills and customer invoices recorded, matched and kept current." },
      { t: "Sales tax", d: "State returns prepared for your approval." },
      { t: "Month-end close", d: "Accruals, schedules and a close checklist to review." },
      { t: "Year-end close", d: "Financial statements and workpapers, ready for your CPA." },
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

