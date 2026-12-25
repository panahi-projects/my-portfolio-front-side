import type { ExperienceData } from "@/features/experience/types";
import type { Locale } from "@/content/locale";
import { getContent } from "../content/content";

/** Returns the Experience page data. */
export async function getExperienceData(locale: Locale = "en"): Promise<ExperienceData> {
  return getContent(locale, "experience");
}
