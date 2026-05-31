/** Site-settings repository — singleton row pinned at id = 1. */
import { getDb } from "@/lib/db";
import type { ISingletonRepository } from "./base.repository";
import type { SettingsRecord, SettingsUpdateDTO } from "@/lib/types/entities";
import { rowToSettings, type SettingsRow } from "@/lib/mappers/settings.mapper";

class SettingsRepository
  implements ISingletonRepository<SettingsRecord, SettingsUpdateDTO>
{
  get(): SettingsRecord {
    const row = getDb()
      .prepare("SELECT * FROM settings WHERE id = 1")
      .get() as SettingsRow;
    return rowToSettings(row);
  }

  update(data: SettingsUpdateDTO): SettingsRecord {
    const db = getDb();
    const sets: string[] = [];
    const params: Record<string, unknown> = {};
    const assign = (col: string, value: unknown) => {
      sets.push(`${col} = @${col}`);
      params[col] = value;
    };

    if (data.metaTitle !== undefined) assign("meta_title", data.metaTitle);
    if (data.metaDescription !== undefined)
      assign("meta_description", data.metaDescription);
    if (data.defaultTheme !== undefined) assign("default_theme", data.defaultTheme);

    if (sets.length > 0) {
      sets.push("updated_at = datetime('now')");
      db.prepare(`UPDATE settings SET ${sets.join(", ")} WHERE id = 1`).run(params);
    }
    return this.get();
  }
}

export const settingsRepository = new SettingsRepository();
