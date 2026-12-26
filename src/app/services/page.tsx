import type { Metadata } from "next";
import { CallToAction } from "@/components/CallToAction";
import { ServicesIndex } from "@/components/ServicesIndex";

export const metadata: Metadata = {
  title: "Accounting services",
  description: "Bookkeeping and bank reconciliations, accounts payable and receivable, VAT, month-end accounting and year-end accounts.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <ServicesIndex />
      <CallToAction />
    </>
  );
}
