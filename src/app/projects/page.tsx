import type { Metadata } from "next";
import { getProjectsData } from "@/services/api/projects.service";
import { ProjectsView } from "@/features/projects/components/ProjectsView";
import { pageMetadata, pageSeo } from "@/content/seo";

export const metadata: Metadata = pageMetadata(pageSeo.projects);

export default async function ProjectsPage() {
  const data = await getProjectsData();
  return <ProjectsView data={data} />;
}
