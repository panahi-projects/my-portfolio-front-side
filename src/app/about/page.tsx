import { getLocale } from "@/services/locale";
import type { Metadata } from "next";
import { getAboutData } from "@/services/api/about.service";
import { AboutView } from "@/features/about/components/AboutView";
import { pageMetadata, pageSeo } from "@/content/seo";

export const metadata: Metadata = pageMetadata(pageSeo.about);

export default async function AboutPage() {
  const locale = await getLocale();
  const data = await getAboutData(locale);
  return <AboutView data={data} locale={locale} />;
}
