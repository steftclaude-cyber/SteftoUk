import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServiceDetail } from "@/components/ServiceDetail";
import { REGION_DATA } from "@/lib/regions";
import { SERVICE_SLUGS, type ServiceSlug } from "@/lib/services";

interface Props {
  params: Promise<{ slug: string }>;
}

const isService = (slug: string): slug is ServiceSlug => SERVICE_SLUGS.some((s) => s === slug);

export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICE_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  if (!isService(slug)) return {};
  const i = SERVICE_SLUGS.indexOf(slug);
  const uk = REGION_DATA.uk.services[i];
  return {
    title: uk.t,
    description: `${uk.d} Prepared in India and checked by a second person, for UK businesses.`,
    alternates: { canonical: `/services/${slug}` },
  };
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  if (!isService(slug)) notFound();
  return <ServiceDetail slug={slug} />;
}
