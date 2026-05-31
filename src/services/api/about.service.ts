import type { AboutData } from "@/features/about/types";
import type { AboutRecord } from "@/lib/types/entities";
import { aboutToAboutData } from "@/lib/mappers/about.mapper";
import { apiGet } from "./client";

/** Returns the About page data from the about API. */
export async function getAboutData(): Promise<AboutData> {
  const about = await apiGet<AboutRecord>("/api/v1/about");
  return aboutToAboutData(about);
}
