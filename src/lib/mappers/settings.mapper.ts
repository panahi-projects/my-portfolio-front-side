/** Row ⇄ record adapter for the `settings` singleton. */
import type { SettingsRecord } from "@/lib/types/entities";

export interface SettingsRow {
  id: number;
  meta_title: string;
  meta_description: string;
  default_theme: string;
  created_at: string;
  updated_at: string;
}

export function rowToSettings(row: SettingsRow): SettingsRecord {
  return {
    id: row.id,
    metaTitle: row.meta_title,
    metaDescription: row.meta_description,
    defaultTheme: row.default_theme,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}
