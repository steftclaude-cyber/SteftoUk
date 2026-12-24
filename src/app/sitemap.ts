import type { MetadataRoute } from "next";
import { SERVICE_SLUGS } from "@/lib/services";
import { SITE_URL } from "@/lib/site";
import { STEP_SLUGS } from "@/lib/steps";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    "/services",
    ...SERVICE_SLUGS.map((s) => `/services/${s}`),
    "/how-it-works",
    ...STEP_SLUGS.map((s) => `/how-it-works/${s}`),
    "/about",
    "/contact",
  ];
  return paths.map((path) => ({ url: `${SITE_URL}${path}` }));
}
