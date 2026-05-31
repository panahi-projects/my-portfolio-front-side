/** Business logic for skills. */
import {
  skillsRepository,
  type SkillFilters,
} from "@/lib/repositories/skills.repository";
import type { PaginationOptions } from "@/lib/repositories/base.repository";
import { notFound } from "@/lib/http/response";
import type {
  SkillRecord,
  SkillCreateDTO,
  SkillUpdateDTO,
} from "@/lib/types/entities";

/** SQL-safe sort columns; the first is the default. */
export const SKILLS_SORTABLE = [
  "sort_order",
  "name",
  "proficiency",
  "created_at",
] as const;

export const skillsService = {
  list(pagination: PaginationOptions, filters: SkillFilters) {
    return skillsRepository.findAll(pagination, filters);
  },

  get(id: number): SkillRecord {
    const skill = skillsRepository.findById(id);
    if (!skill) throw notFound("Skill not found.");
    return skill;
  },

  create(data: SkillCreateDTO): SkillRecord {
    return skillsRepository.create(data);
  },

  update(id: number, data: SkillUpdateDTO): SkillRecord {
    const updated = skillsRepository.update(id, data);
    if (!updated) throw notFound("Skill not found.");
    return updated;
  },

  remove(id: number): void {
    if (!skillsRepository.delete(id)) throw notFound("Skill not found.");
  },
};
