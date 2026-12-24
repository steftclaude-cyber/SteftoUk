"use client";

import { DuskToDawnServices } from "./DuskToDawnServices";
import { HomeHero } from "./HomeHero";
import { useRegion } from "./RegionProvider";
import { TimezoneSection } from "./TimezoneSection";
import { CompareSection } from "./sections/CompareSection";
import { ContactSection } from "./sections/ContactSection";
import { GroupSection } from "./sections/GroupSection";
import { HowSection } from "./sections/HowSection";
import { PeopleSection } from "./sections/PeopleSection";
import { ReachSection } from "./sections/ReachSection";

export function SteftoGlobalPage() {
  const { data: m } = useRegion();
  return (
    <>
      <HomeHero />
      <DuskToDawnServices region={m} />
      <ReachSection />
      <TimezoneSection />
      <HowSection />
      <GroupSection />
      <PeopleSection aboutLink />
      <CompareSection />
      <ContactSection />
    </>
  );
}
