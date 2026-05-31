/** Row ⇄ record adapter for the `profile` singleton. */
import type { ProfileRecord } from "@/lib/types/entities";
import type { HomeData } from "@/features/home/types";

export interface ProfileRow {
  id: number;
  name: string;
  last_name: string;
  title: string;
  intro: string;
  tagline: string;
  role_chips: string;
  cta_buttons: string;
  social_links: string;
  stats: string;
  created_at: string;
  updated_at: string;
}

export function rowToProfile(row: ProfileRow): ProfileRecord {
  return {
    id: row.id,
    name: row.name,
    lastName: row.last_name,
    title: row.title,
    intro: row.intro,
    tagline: JSON.parse(row.tagline),
    roleChips: JSON.parse(row.role_chips),
    ctaButtons: JSON.parse(row.cta_buttons),
    socialLinks: JSON.parse(row.social_links),
    stats: JSON.parse(row.stats),
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

/** Adapt a profile record to the frontend Home page contract. */
export function profileToHomeData(record: ProfileRecord): HomeData {
  return {
    name: record.name,
    lastName: record.lastName,
    title: record.title,
    tagline: record.tagline,
    intro: record.intro,
    roleChips: record.roleChips,
    ctaButtons: record.ctaButtons,
    socialLinks: record.socialLinks,
    stats: record.stats,
  };
}
