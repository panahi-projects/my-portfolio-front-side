/** Business logic for the contact-info singleton. */
import { contactRepository } from "@/lib/repositories/contact.repository";
import type { ContactRecord, ContactUpdateDTO } from "@/lib/types/entities";

export const contactService = {
  get(): ContactRecord {
    return contactRepository.get();
  },
  update(data: ContactUpdateDTO): ContactRecord {
    return contactRepository.update(data);
  },
};
