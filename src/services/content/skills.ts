import { z } from "zod";
import type { SkillCategory } from "@/features/skills/types";
import { maxSkills, maxSkillName, skillIcons } from "@/features/skills/constants/icons";
import { skillsMock } from "../api/mock/skills.mock";

const name = z.string().trim().min(1).max(maxSkillName);
const skill = z.strictObject({
  name,
  icon: z.string().refine((slug) => skillIcons.has(slug)),
});
const category = z.strictObject({
  name,
  skills: z
    .array(skill)
    .max(maxSkills)
    .refine((items) => new Set(items.map((item) => item.name.toLowerCase())).size === items.length),
});
const categories = z.array(category).length(skillsMock.categories.length);

export function parseCategories(raw: unknown) {
  if (typeof raw !== "string" || raw.length > 65536) return null;
  try {
    return categories.safeParse(JSON.parse(raw)).data ?? null;
  } catch {
    return null;
  }
}

export function storedCategories(source: SkillCategory[], values: Record<string, string>) {
  const saved = parseCategories(values.categories);
  if (saved) return saved;

  // Older documents saved individual names by their original positions.
  return source.map((group, i) => ({
    name: values[`categories.${i}.name`] || group.name,
    skills: group.skills.map((skill, j) => ({
      name: values[`categories.${i}.skills.${j}.name`] || skill.name,
      icon: skill.icon,
    })),
  }));
}
