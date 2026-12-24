import type { Metadata } from "next";
import { CallToAction } from "@/components/CallToAction";
import { ServicesIndex } from "@/components/ServicesIndex";

export const metadata: Metadata = {
  title: "Accounting services",
  description: "Bookkeeping, year-end and month-end, payroll, VAT and sales tax, tax returns, management accounts and software migration.",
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
