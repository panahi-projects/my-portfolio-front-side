/** Business logic for the profile (home hero) singleton. */
import { profileRepository } from "@/lib/repositories/profile.repository";
import type { ProfileRecord, ProfileUpdateDTO } from "@/lib/types/entities";

export const profileService = {
  get(): ProfileRecord {
    return profileRepository.get();
  },
  update(data: ProfileUpdateDTO): ProfileRecord {
    return profileRepository.update(data);
  },
};
