import { getLocale } from "@/services/locale";
import type { Metadata } from "next";
import { getHomeData } from "@/services/api/home.service";
import { HomeHero } from "@/features/home/components/HomeHero";
import { pageMetadata, pageSeo } from "@/content/seo";

export const metadata: Metadata = pageMetadata(pageSeo.home);

export default async function HomePage() {
  const locale = await getLocale();
  const data = await getHomeData(locale);
  return <HomeHero data={data} locale={locale} />;
}
