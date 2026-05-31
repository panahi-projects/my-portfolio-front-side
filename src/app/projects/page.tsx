import { getProjectsData } from "@/services/api/projects.service";
import { ProjectsView } from "@/features/projects/components/ProjectsView";

export default async function ProjectsPage() {
  const data = await getProjectsData();
  return <ProjectsView data={data} />;
}
