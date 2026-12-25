import type { SkillsData } from "@/features/skills/types";
import type { Locale } from "@/content/locale";
import { getContent } from "../content/content";

/** Returns the Skills page data. */
export async function getSkillsData(locale: Locale = "en"): Promise<SkillsData> {
  return getContent(locale, "skills");
}
