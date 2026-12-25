import { getLocale } from "@/services/locale";
import type { Metadata } from "next";
import { getSkillsData } from "@/services/api/skills.service";
import { SkillsView } from "@/features/skills/components/SkillsView";
import { pageMetadata, pageSeo } from "@/content/seo";

export const metadata: Metadata = pageMetadata(pageSeo.skills);

export default async function SkillsPage() {
  const locale = await getLocale();
  const data = await getSkillsData(locale);
  return <SkillsView data={data} locale={locale} />;
}
