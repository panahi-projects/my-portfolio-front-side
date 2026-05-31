import type { Metadata } from "next";
import { ReadmeView } from "@/features/readme/components/ReadmeView";
import { pageMetadata, pageSeo } from "@/content/seo";

export const metadata: Metadata = pageMetadata(pageSeo.readme);

export default async function ReadmePage() {
  return <ReadmeView />;
}
