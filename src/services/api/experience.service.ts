import type { ExperienceData } from "@/features/experience/types";
import type { ExperienceRecord } from "@/lib/types/entities";
import { experienceToExperienceData } from "@/lib/mappers/experience.mapper";
import { apiGet } from "./client";

/**
 * Returns the Experience page data from the experience API.
 * Sorted by sort_order so the timeline reads most-recent-first, as seeded.
 */
export async function getExperienceData(): Promise<ExperienceData> {
  const experiences = await apiGet<ExperienceRecord[]>(
    "/api/v1/experience?limit=50&sort=sort_order&order=asc"
  );
  return experienceToExperienceData(experiences);
}
