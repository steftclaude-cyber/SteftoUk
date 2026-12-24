import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <PageHero
      title="This page isn't in the file"
      petals={9}
      lead="The address may have changed. Start again from the home page, or see what we do."
      actions={
        <>
          <Link href="/" className="btn-3d btn-3d-light">
            Go to the home page
          </Link>
          <Link href="/services" className="text-link">
            See services
          </Link>
        </>
      }
    />
  );
}
