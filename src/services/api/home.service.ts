import type { HomeData } from "@/features/home/types";
import type { Locale } from "@/content/locale";
import { getContent } from "../content/content";

/** Returns the Home page data. */
export async function getHomeData(locale: Locale = "en"): Promise<HomeData> {
  return getContent(locale, "home");
}
