import type { HobbiesData } from "@/features/hobbies/types";
import { hobbiesMock } from "./mock/hobbies.mock";

/** Returns the Passions / Hobbies page data. */
export async function getHobbiesData(): Promise<HobbiesData> {
  // TODO: Replace with real API call
  return hobbiesMock;
}
