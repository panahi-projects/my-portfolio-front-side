import { getHomeData } from "@/services/api/home.service";
import { HomeHero } from "@/features/home/components/HomeHero";

// Rendered at request time so it reads live API/DB data (and so the production
// build doesn't try to fetch a server that isn't running yet).
export const dynamic = "force-dynamic";

export default async function HomePage() {
  const data = await getHomeData();
  return <HomeHero data={data} />;
}
