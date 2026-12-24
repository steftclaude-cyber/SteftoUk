import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { StepDetail } from "@/components/StepDetail";
import { REGION_DATA, howSteps } from "@/lib/regions";
import { STEP_PAGES, STEP_SLUGS, type StepSlug } from "@/lib/steps";

interface Props {
  params: Promise<{ step: string }>;
}

const isStep = (step: string): step is StepSlug => STEP_SLUGS.some((s) => s === step);

export const dynamicParams = false;

export function generateStaticParams() {
  return STEP_SLUGS.map((step) => ({ step }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { step } = await params;
  if (!isStep(step)) return {};
  const i = STEP_SLUGS.indexOf(step);
  const { step: name, desc } = howSteps(REGION_DATA.uk)[i];
  return {
    title: `${name}: step ${i + 1} of 4`,
    description: `${desc} ${STEP_PAGES[i].note}`,
    alternates: { canonical: `/how-it-works/${step}` },
  };
}

export default async function StepPage({ params }: Props) {
  const { step } = await params;
  if (!isStep(step)) notFound();
  return <StepDetail slug={step} />;
}
