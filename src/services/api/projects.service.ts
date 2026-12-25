import type { ProjectsData } from "@/features/projects/types";
import type { Locale } from "@/content/locale";
import { getContent } from "../content/content";

/** Returns the Projects page data. */
export async function getProjectsData(locale: Locale = "en"): Promise<ProjectsData> {
  return getContent(locale, "projects");
}
