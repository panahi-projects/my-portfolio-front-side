/**
 * Skills repository — collection with pagination + filtering.
 * All SQL for the `skills` table lives here.
 *
 * `pagination.sort` is expected to be a safe column name already validated
 * against an allowlist by the caller (service layer).
 */
import { getDb } from "@/lib/db";
import {
  buildPaginationMeta,
  type IRepository,
  type PaginatedResult,
  type PaginationOptions,
} from "./base.repository";
import type {
  SkillRecord,
  SkillCreateDTO,
  SkillUpdateDTO,
} from "@/lib/types/entities";
import { rowToSkill, type SkillRow } from "@/lib/mappers/skills.mapper";

export interface SkillFilters {
  category?: string;
}

class SkillsRepository
  implements IRepository<SkillRecord, SkillCreateDTO, SkillUpdateDTO>
{
  private buildWhere(filters: SkillFilters = {}): {
    clause: string;
    params: Record<string, unknown>;
  } {
    const conditions: string[] = [];
    const params: Record<string, unknown> = {};
    if (filters.category !== undefined) {
      conditions.push("category = @category");
      params.category = filters.category;
    }
    return {
      clause: conditions.length ? `WHERE ${conditions.join(" AND ")}` : "",
      params,
    };
  }

  findAll(
    pagination: PaginationOptions,
    filters: SkillFilters = {}
  ): PaginatedResult<SkillRecord> {
    const db = getDb();
    const { clause, params } = this.buildWhere(filters);

    const { total } = db
      .prepare(`SELECT COUNT(*) AS total FROM skills ${clause}`)
      .get(params) as { total: number };

    const offset = (pagination.page - 1) * pagination.limit;
    const rows = db
      .prepare(
        `SELECT * FROM skills ${clause}
         ORDER BY ${pagination.sort} ${pagination.order.toUpperCase()}, id ASC
         LIMIT @limit OFFSET @offset`
      )
      .all({ ...params, limit: pagination.limit, offset }) as SkillRow[];

    return {
      data: rows.map(rowToSkill),
      meta: buildPaginationMeta(total, pagination.page, pagination.limit),
    };
  }

  findById(id: number): SkillRecord | null {
    const row = getDb().prepare("SELECT * FROM skills WHERE id = ?").get(id) as
      | SkillRow
      | undefined;
    return row ? rowToSkill(row) : null;
  }

  create(data: SkillCreateDTO): SkillRecord {
    const info = getDb()
      .prepare(
        `INSERT INTO skills (name, icon, proficiency, category, sort_order)
         VALUES (@name, @icon, @proficiency, @category, @sortOrder)`
      )
      .run({
        name: data.name,
        icon: data.icon,
        proficiency: data.proficiency,
        category: data.category,
        sortOrder: data.sortOrder ?? 0,
      });
    return this.findById(Number(info.lastInsertRowid))!;
  }

  update(id: number, data: SkillUpdateDTO): SkillRecord | null {
    const db = getDb();
    const sets: string[] = [];
    const params: Record<string, unknown> = { id };
    const assign = (col: string, value: unknown) => {
      sets.push(`${col} = @${col}`);
      params[col] = value;
    };

    if (data.name !== undefined) assign("name", data.name);
    if (data.icon !== undefined) assign("icon", data.icon);
    if (data.proficiency !== undefined) assign("proficiency", data.proficiency);
    if (data.category !== undefined) assign("category", data.category);
    if (data.sortOrder !== undefined) assign("sort_order", data.sortOrder);

    if (sets.length > 0) {
      sets.push("updated_at = datetime('now')");
      const info = db
        .prepare(`UPDATE skills SET ${sets.join(", ")} WHERE id = @id`)
        .run(params);
      if (info.changes === 0) return null;
    } else if (!this.findById(id)) {
      return null;
    }
    return this.findById(id);
  }

  delete(id: number): boolean {
    const info = getDb().prepare("DELETE FROM skills WHERE id = ?").run(id);
    return info.changes > 0;
  }
}

export const skillsRepository = new SkillsRepository();
