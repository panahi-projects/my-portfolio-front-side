import { getHobbiesData } from "@/services/api/hobbies.service";
import { HobbiesView } from "@/features/hobbies/components/HobbiesView";

export default async function HobbiesPage() {
  const data = await getHobbiesData();
  return <HobbiesView data={data} />;
}
