import type { Metadata } from "next";
import { getExperienceData } from "@/services/api/experience.service";
import { ExperienceView } from "@/features/experience/components/ExperienceView";
import { pageMetadata, pageSeo } from "@/content/seo";

export const metadata: Metadata = pageMetadata(pageSeo.experience);

export default async function ExperiencePage() {
  const data = await getExperienceData();
  return <ExperienceView data={data} />;
}
