import type { Metadata } from "next";
import Link from "next/link";
import { CallToAction } from "@/components/CallToAction";
import { Faq } from "@/components/Faq";
import { PageHero } from "@/components/PageHero";
import { TimezoneSection } from "@/components/TimezoneSection";
import { WorldClocks } from "@/components/WorldClocks";
import { CompareSection } from "@/components/sections/CompareSection";
import { HowSection } from "@/components/sections/HowSection";

export const metadata: Metadata = {
  title: "How it works",
  description: "You send the papers, we prepare and check them in India, and you sign off. See the steps, the hours and how we compare.",
  alternates: { canonical: "/how-it-works" },
};

export default function HowItWorksPage() {
  return (
    <>
      <PageHero
        title="You send it, we sort it, you sign it off"
        lead="One person prepares your work and a second one checks it, before you see it."
        background="#0e57a6"
        actions={
          <Link href="/contact" className="btn-3d btn-3d-light">
            Start with a trial
          </Link>
        }
        visual={<WorldClocks />}
      />
      <HowSection />
      <TimezoneSection />
      <CompareSection />
      <Faq />
      <CallToAction />
    </>
  );
}
