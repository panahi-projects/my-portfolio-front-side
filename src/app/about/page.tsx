import type { Metadata } from "next";
import { getAboutData } from "@/services/api/about.service";
import { AboutView } from "@/features/about/components/AboutView";
import { pageMetadata, pageSeo } from "@/content/seo";

export const metadata: Metadata = pageMetadata(pageSeo.about);

export default async function AboutPage() {
  const data = await getAboutData();
  return <AboutView data={data} />;
}
