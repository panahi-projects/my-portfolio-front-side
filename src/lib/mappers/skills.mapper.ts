/** Row ⇄ record adapter for `skills`, plus grouping into the UI contract. */
import type { SkillRecord } from "@/lib/types/entities";
import type { SkillsData } from "@/features/skills/types";

export interface SkillRow {
  id: number;
  name: string;
  icon: string;
  proficiency: number;
  category: string;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

export function rowToSkill(row: SkillRow): SkillRecord {
  return {
    id: row.id,
    name: row.name,
    icon: row.icon,
    proficiency: row.proficiency,
    category: row.category,
    sortOrder: row.sort_order,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

/**
 * Group flat skill records into the `{ categories: [{ name, skills }] }`
 * shape the Skills page expects. Category order follows first appearance
 * (records should be pre-sorted by `sortOrder`).
 */
export function groupSkillsByCategory(records: SkillRecord[]): SkillsData {
  const order: string[] = [];
  const byCategory = new Map<string, SkillsData["categories"][number]["skills"]>();

  for (const record of records) {
    if (!byCategory.has(record.category)) {
      byCategory.set(record.category, []);
      order.push(record.category);
    }
    byCategory.get(record.category)!.push({
      name: record.name,
      icon: record.icon,
      proficiency: record.proficiency,
    });
  }

  return {
    categories: order.map((name) => ({ name, skills: byCategory.get(name)! })),
  };
}
