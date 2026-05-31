/** Row ⇄ record adapter for the `about` singleton. */
import type { AboutRecord } from "@/lib/types/entities";
import type { AboutData } from "@/features/about/types";

export interface AboutRow {
  id: number;
  bio: string;
  location: string;
  availability_status: string;
  current_focus: string;
  education: string;
  cv_url: string;
  created_at: string;
  updated_at: string;
}

export function rowToAbout(row: AboutRow): AboutRecord {
  return {
    id: row.id,
    bio: row.bio,
    location: row.location,
    availabilityStatus: row.availability_status,
    currentFocus: JSON.parse(row.current_focus),
    education: JSON.parse(row.education),
    cvUrl: row.cv_url,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

export function aboutToAboutData(record: AboutRecord): AboutData {
  return {
    bio: record.bio,
    location: record.location,
    availabilityStatus: record.availabilityStatus,
    currentFocus: record.currentFocus,
    education: record.education,
    cvUrl: record.cvUrl,
  };
}
