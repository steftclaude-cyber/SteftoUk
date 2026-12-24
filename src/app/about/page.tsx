import type { Metadata } from "next";
import Link from "next/link";
import { CallToAction } from "@/components/CallToAction";
import { Globe } from "@/components/Globe";
import { PageHero } from "@/components/PageHero";
import { GroupSection } from "@/components/sections/GroupSection";
import { PeopleSection } from "@/components/sections/PeopleSection";

export const metadata: Metadata = {
  title: "About us",
  description: "Stefto Global is the UK and US accounting arm of the Stefto Group, which has worked in India since 2007.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="A new name in accounting, from a group working since 2007"
        lead="Stefto Global brings the Stefto Group's people and process to UK and US accounting. Shaleen Sharma leads it and will take your first call."
        background="#dd222d"
        actions={
          <Link href="/contact" className="btn-3d btn-3d-light">
            Talk to Shaleen
          </Link>
        }
        visual={<Globe dark />}
      />
      <PeopleSection />
      <GroupSection />
      <CallToAction />
    </>
  );
}
