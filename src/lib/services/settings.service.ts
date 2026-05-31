/** Business logic for the site-settings singleton. */
import { settingsRepository } from "@/lib/repositories/settings.repository";
import type { SettingsRecord, SettingsUpdateDTO } from "@/lib/types/entities";

export const settingsService = {
  get(): SettingsRecord {
    return settingsRepository.get();
  },
  update(data: SettingsUpdateDTO): SettingsRecord {
    return settingsRepository.update(data);
  },
};
