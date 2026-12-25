import { getLocale } from "@/services/locale";
import type { Metadata } from "next";
import { getContactData } from "@/services/api/contact.service";
import { ContactView } from "@/features/contact/components/ContactView";
import { pageMetadata, pageSeo } from "@/content/seo";

export const metadata: Metadata = pageMetadata(pageSeo.contact);

export default async function ContactPage() {
  const locale = await getLocale();
  const data = await getContactData(locale);
  return <ContactView data={data} locale={locale} />;
}
