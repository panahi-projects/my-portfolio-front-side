import { getAboutData } from "@/services/api/about.service";
import { AboutView } from "@/features/about/components/AboutView";

export const dynamic = "force-dynamic";

export default async function AboutPage() {
  const data = await getAboutData();
  return <AboutView data={data} />;
}
