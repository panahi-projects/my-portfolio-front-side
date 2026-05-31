/** Business logic for the about singleton. */
import { aboutRepository } from "@/lib/repositories/about.repository";
import type { AboutRecord, AboutUpdateDTO } from "@/lib/types/entities";

export const aboutService = {
  get(): AboutRecord {
    return aboutRepository.get();
  },
  update(data: AboutUpdateDTO): AboutRecord {
    return aboutRepository.update(data);
  },
};
