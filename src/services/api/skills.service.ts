import type { SkillsData } from "@/features/skills/types";
import type { SkillRecord } from "@/lib/types/entities";
import { groupSkillsByCategory } from "@/lib/mappers/skills.mapper";
import { apiGet } from "./client";

/**
 * Returns the Skills page data from the skills API.
 * Fetches the full set (sorted by sort_order) and regroups into categories —
 * the shape the Skills view expects.
 */
export async function getSkillsData(): Promise<SkillsData> {
  const skills = await apiGet<SkillRecord[]>(
    "/api/v1/skills?limit=50&sort=sort_order&order=asc"
  );
  return groupSkillsByCategory(skills);
}
