import { getLocale } from "@/services/locale";
import type { Metadata } from "next";
import { getExperienceData } from "@/services/api/experience.service";
import { ExperienceView } from "@/features/experience/components/ExperienceView";
import { pageMetadata, pageSeo } from "@/content/seo";

export const metadata: Metadata = pageMetadata(pageSeo.experience);

export default async function ExperiencePage() {
  const locale = await getLocale();
  const data = await getExperienceData(locale);
  return <ExperienceView data={data} locale={locale} />;
}
