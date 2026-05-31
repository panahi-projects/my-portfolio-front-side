/** Row ⇄ record adapter for the `contact` singleton. */
import type { ContactRecord } from "@/lib/types/entities";
import type { ContactData } from "@/features/contact/types";

export interface ContactRow {
  id: number;
  email: string;
  location: string;
  timezone: string;
  social_links: string;
  created_at: string;
  updated_at: string;
}

export function rowToContact(row: ContactRow): ContactRecord {
  return {
    id: row.id,
    email: row.email,
    location: row.location,
    timezone: row.timezone,
    socialLinks: JSON.parse(row.social_links),
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

export function contactToContactData(record: ContactRecord): ContactData {
  return {
    email: record.email,
    location: record.location,
    timezone: record.timezone,
    socialLinks: record.socialLinks,
  };
}
