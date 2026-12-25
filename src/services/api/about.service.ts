import type { AboutData } from "@/features/about/types";
import type { Locale } from "@/content/locale";
import { getContent } from "../content/content";

/** Returns the About page data. */
export async function getAboutData(locale: Locale = "en"): Promise<AboutData> {
  return getContent(locale, "about");
}
