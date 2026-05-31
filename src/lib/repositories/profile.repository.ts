/**
 * Profile (home hero) repository — singleton row pinned at id = 1.
 * All SQL for the `profile` table lives here.
 */
import { getDb } from "@/lib/db";
import type { ISingletonRepository } from "./base.repository";
import type { ProfileRecord, ProfileUpdateDTO } from "@/lib/types/entities";
import { rowToProfile, type ProfileRow } from "@/lib/mappers/profile.mapper";

const SELECT = "SELECT * FROM profile WHERE id = 1";

class ProfileRepository
  implements ISingletonRepository<ProfileRecord, ProfileUpdateDTO>
{
  get(): ProfileRecord {
    const row = getDb().prepare(SELECT).get() as ProfileRow;
    return rowToProfile(row);
  }

  update(data: ProfileUpdateDTO): ProfileRecord {
    const db = getDb();
    const sets: string[] = [];
    const params: Record<string, unknown> = {};

    const assign = (col: string, value: unknown) => {
      sets.push(`${col} = @${col}`);
      params[col] = value;
    };

    if (data.name !== undefined) assign("name", data.name);
    if (data.lastName !== undefined) assign("last_name", data.lastName);
    if (data.title !== undefined) assign("title", data.title);
    if (data.intro !== undefined) assign("intro", data.intro);
    if (data.tagline !== undefined) assign("tagline", JSON.stringify(data.tagline));
    if (data.roleChips !== undefined)
      assign("role_chips", JSON.stringify(data.roleChips));
    if (data.ctaButtons !== undefined)
      assign("cta_buttons", JSON.stringify(data.ctaButtons));
    if (data.socialLinks !== undefined)
      assign("social_links", JSON.stringify(data.socialLinks));
    if (data.stats !== undefined) assign("stats", JSON.stringify(data.stats));

    if (sets.length > 0) {
      sets.push("updated_at = datetime('now')");
      db.prepare(`UPDATE profile SET ${sets.join(", ")} WHERE id = 1`).run(params);
    }

    return this.get();
  }
}

export const profileRepository = new ProfileRepository();
