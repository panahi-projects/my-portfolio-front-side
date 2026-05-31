import type { ProjectsData } from "@/features/projects/types";
import { projectsMock } from "./mock/projects.mock";

/** Returns the Projects page data. */
export async function getProjectsData(): Promise<ProjectsData> {
  // TODO: Replace with real API call
  return projectsMock;
}
