import type { ContactData } from "@/features/contact/types";
import type { Locale } from "@/content/locale";
import { getContent } from "../content/content";

/** Returns the Contact page data. */
export async function getContactData(locale: Locale = "en"): Promise<ContactData> {
  return getContent(locale, "contact");
}
