import type { Metadata } from "next";
import { getHobbiesData } from "@/services/api/hobbies.service";
import { HobbiesView } from "@/features/hobbies/components/HobbiesView";
import { pageMetadata, pageSeo } from "@/content/seo";

export const metadata: Metadata = pageMetadata(pageSeo.hobbies);

export default async function HobbiesPage() {
  const data = await getHobbiesData();
  return <HobbiesView data={data} />;
}
