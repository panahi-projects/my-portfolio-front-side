/** About repository — singleton row pinned at id = 1. */
import { getDb } from "@/lib/db";
import type { ISingletonRepository } from "./base.repository";
import type { AboutRecord, AboutUpdateDTO } from "@/lib/types/entities";
import { rowToAbout, type AboutRow } from "@/lib/mappers/about.mapper";

class AboutRepository
  implements ISingletonRepository<AboutRecord, AboutUpdateDTO>
{
  get(): AboutRecord {
    const row = getDb().prepare("SELECT * FROM about WHERE id = 1").get() as AboutRow;
    return rowToAbout(row);
  }

  update(data: AboutUpdateDTO): AboutRecord {
    const db = getDb();
    const sets: string[] = [];
    const params: Record<string, unknown> = {};
    const assign = (col: string, value: unknown) => {
      sets.push(`${col} = @${col}`);
      params[col] = value;
    };

    if (data.bio !== undefined) assign("bio", data.bio);
    if (data.location !== undefined) assign("location", data.location);
    if (data.availabilityStatus !== undefined)
      assign("availability_status", data.availabilityStatus);
    if (data.currentFocus !== undefined)
      assign("current_focus", JSON.stringify(data.currentFocus));
    if (data.education !== undefined)
      assign("education", JSON.stringify(data.education));
    if (data.cvUrl !== undefined) assign("cv_url", data.cvUrl);

    if (sets.length > 0) {
      sets.push("updated_at = datetime('now')");
      db.prepare(`UPDATE about SET ${sets.join(", ")} WHERE id = 1`).run(params);
    }
    return this.get();
  }
}

export const aboutRepository = new AboutRepository();
