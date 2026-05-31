import type { ContactData } from "@/features/contact/types";
import type { ContactRecord } from "@/lib/types/entities";
import { contactToContactData } from "@/lib/mappers/contact.mapper";
import { apiGet } from "./client";

/** Returns the Contact page data from the contact API. */
export async function getContactData(): Promise<ContactData> {
  const contact = await apiGet<ContactRecord>("/api/v1/contact");
  return contactToContactData(contact);
}
