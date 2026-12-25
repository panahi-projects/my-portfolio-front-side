import type { HobbiesData } from "@/features/hobbies/types";
import type { Locale } from "@/content/locale";
import { getContent } from "../content/content";

/** Returns the Passions / Hobbies page data. */
export async function getHobbiesData(locale: Locale = "en"): Promise<HobbiesData> {
  return getContent(locale, "hobbies");
}
