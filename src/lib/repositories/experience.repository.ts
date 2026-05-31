/**
 * Experience repository — collection with pagination + filtering.
 * All SQL for the `experience` table lives here.
 */
import { getDb } from "@/lib/db";
import {
  buildPaginationMeta,
  type IRepository,
  type PaginatedResult,
  type PaginationOptions,
} from "./base.repository";
import type {
  ExperienceRecord,
  ExperienceCreateDTO,
  ExperienceUpdateDTO,
} from "@/lib/types/entities";
import {
  rowToExperience,
  type ExperienceRow,
} from "@/lib/mappers/experience.mapper";

export interface ExperienceFilters {
  current?: boolean;
  company?: string;
}

class ExperienceRepository
  implements
    IRepository<ExperienceRecord, ExperienceCreateDTO, ExperienceUpdateDTO>
{
  private buildWhere(filters: ExperienceFilters = {}): {
    clause: string;
    params: Record<string, unknown>;
  } {
    const conditions: string[] = [];
    const params: Record<string, unknown> = {};
    if (filters.current !== undefined) {
      conditions.push("current = @current");
      params.current = filters.current ? 1 : 0;
    }
    if (filters.company !== undefined) {
      conditions.push("company = @company");
      params.company = filters.company;
    }
    return {
      clause: conditions.length ? `WHERE ${conditions.join(" AND ")}` : "",
      params,
    };
  }

  findAll(
    pagination: PaginationOptions,
    filters: ExperienceFilters = {}
  ): PaginatedResult<ExperienceRecord> {
    const db = getDb();
    const { clause, params } = this.buildWhere(filters);

    const { total } = db
      .prepare(`SELECT COUNT(*) AS total FROM experience ${clause}`)
      .get(params) as { total: number };

    const offset = (pagination.page - 1) * pagination.limit;
    const rows = db
      .prepare(
        `SELECT * FROM experience ${clause}
         ORDER BY ${pagination.sort} ${pagination.order.toUpperCase()}, id ASC
         LIMIT @limit OFFSET @offset`
      )
      .all({ ...params, limit: pagination.limit, offset }) as ExperienceRow[];

    return {
      data: rows.map(rowToExperience),
      meta: buildPaginationMeta(total, pagination.page, pagination.limit),
    };
  }

  findById(id: number): ExperienceRecord | null {
    const row = getDb()
      .prepare("SELECT * FROM experience WHERE id = ?")
      .get(id) as ExperienceRow | undefined;
    return row ? rowToExperience(row) : null;
  }

  create(data: ExperienceCreateDTO): ExperienceRecord {
    const info = getDb()
      .prepare(
        `INSERT INTO experience
           (company, role, start_date, end_date, location, current, achievements, tech_stack, sort_order)
         VALUES
           (@company, @role, @start_date, @end_date, @location, @current, @achievements, @tech_stack, @sort_order)`
      )
      .run({
        company: data.company,
        role: data.role,
        start_date: data.startDate,
        end_date: data.endDate ?? null,
        location: data.location,
        current: data.current ? 1 : 0,
        achievements: JSON.stringify(data.achievements),
        tech_stack: JSON.stringify(data.techStack),
        sort_order: data.sortOrder ?? 0,
      });
    return this.findById(Number(info.lastInsertRowid))!;
  }

  update(id: number, data: ExperienceUpdateDTO): ExperienceRecord | null {
    const db = getDb();
    const sets: string[] = [];
    const params: Record<string, unknown> = { id };
    const assign = (col: string, value: unknown) => {
      sets.push(`${col} = @${col}`);
      params[col] = value;
    };

    if (data.company !== undefined) assign("company", data.company);
    if (data.role !== undefined) assign("role", data.role);
    if (data.startDate !== undefined) assign("start_date", data.startDate);
    if (data.endDate !== undefined) assign("end_date", data.endDate);
    if (data.location !== undefined) assign("location", data.location);
    if (data.current !== undefined) assign("current", data.current ? 1 : 0);
    if (data.achievements !== undefined)
      assign("achievements", JSON.stringify(data.achievements));
    if (data.techStack !== undefined)
      assign("tech_stack", JSON.stringify(data.techStack));
    if (data.sortOrder !== undefined) assign("sort_order", data.sortOrder);

    if (sets.length > 0) {
      sets.push("updated_at = datetime('now')");
      const info = db
        .prepare(`UPDATE experience SET ${sets.join(", ")} WHERE id = @id`)
        .run(params);
      if (info.changes === 0) return null;
    } else if (!this.findById(id)) {
      return null;
    }
    return this.findById(id);
  }

  delete(id: number): boolean {
    const info = getDb().prepare("DELETE FROM experience WHERE id = ?").run(id);
    return info.changes > 0;
  }
}

export const experienceRepository = new ExperienceRepository();
