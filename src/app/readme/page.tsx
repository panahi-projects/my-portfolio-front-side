import { getLocale } from "@/services/locale";
import { getContent } from "@/services/content/content";
import type { Metadata } from "next";
import { ReadmeView } from "@/features/readme/components/ReadmeView";
import { pageMetadata, pageSeo } from "@/content/seo";

export const metadata: Metadata = pageMetadata(pageSeo.readme);

export default async function ReadmePage() {
  const data = await getContent(await getLocale(), "readme");
  return <ReadmeView data={data} />;
}
