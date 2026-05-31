import type { HomeData } from "@/features/home/types";
import type { ProfileRecord } from "@/lib/types/entities";
import { profileToHomeData } from "@/lib/mappers/profile.mapper";
import { apiGet } from "./client";

/** Returns the Home page data from the profile API. */
export async function getHomeData(): Promise<HomeData> {
  const profile = await apiGet<ProfileRecord>("/api/v1/profile");
  return profileToHomeData(profile);
}
