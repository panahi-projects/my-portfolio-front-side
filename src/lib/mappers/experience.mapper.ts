/** Row ⇄ record adapter for `experience`. */
import type { ExperienceRecord } from "@/lib/types/entities";
import type { ExperienceData, ExperienceItem } from "@/features/experience/types";

export interface ExperienceRow {
  id: number;
  company: string;
  role: string;
  start_date: string;
  end_date: string | null;
  location: string;
  current: number;
  achievements: string;
  tech_stack: string;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

export function rowToExperience(row: ExperienceRow): ExperienceRecord {
  return {
    id: row.id,
    company: row.company,
    role: row.role,
    startDate: row.start_date,
    endDate: row.end_date,
    location: row.location,
    current: row.current === 1,
    achievements: JSON.parse(row.achievements),
    techStack: JSON.parse(row.tech_stack),
    sortOrder: row.sort_order,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

function toItem(record: ExperienceRecord): ExperienceItem {
  return {
    company: record.company,
    role: record.role,
    startDate: record.startDate,
    endDate: record.endDate,
    location: record.location,
    current: record.current,
    achievements: record.achievements,
    techStack: record.techStack,
  };
}

export function experienceToExperienceData(
  records: ExperienceRecord[]
): ExperienceData {
  return { experiences: records.map(toItem) };
}
