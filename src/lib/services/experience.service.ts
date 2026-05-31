/** Business logic for experience. */
import {
  experienceRepository,
  type ExperienceFilters,
} from "@/lib/repositories/experience.repository";
import type { PaginationOptions } from "@/lib/repositories/base.repository";
import { notFound } from "@/lib/http/response";
import type {
  ExperienceRecord,
  ExperienceCreateDTO,
  ExperienceUpdateDTO,
} from "@/lib/types/entities";

/** SQL-safe sort columns; the first is the default. */
export const EXPERIENCE_SORTABLE = [
  "sort_order",
  "start_date",
  "company",
  "created_at",
] as const;

export const experienceService = {
  list(pagination: PaginationOptions, filters: ExperienceFilters) {
    return experienceRepository.findAll(pagination, filters);
  },

  get(id: number): ExperienceRecord {
    const exp = experienceRepository.findById(id);
    if (!exp) throw notFound("Experience entry not found.");
    return exp;
  },

  create(data: ExperienceCreateDTO): ExperienceRecord {
    return experienceRepository.create(data);
  },

  update(id: number, data: ExperienceUpdateDTO): ExperienceRecord {
    const updated = experienceRepository.update(id, data);
    if (!updated) throw notFound("Experience entry not found.");
    return updated;
  },

  remove(id: number): void {
    if (!experienceRepository.delete(id))
      throw notFound("Experience entry not found.");
  },
};
