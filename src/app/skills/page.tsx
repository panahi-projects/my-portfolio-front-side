import type { Metadata } from "next";
import { getSkillsData } from "@/services/api/skills.service";
import { SkillsView } from "@/features/skills/components/SkillsView";
import { pageMetadata, pageSeo } from "@/content/seo";

export const metadata: Metadata = pageMetadata(pageSeo.skills);

export default async function SkillsPage() {
  const data = await getSkillsData();
  return <SkillsView data={data} />;
}
