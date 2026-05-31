/** Contact-info repository — singleton row pinned at id = 1. */
import { getDb } from "@/lib/db";
import type { ISingletonRepository } from "./base.repository";
import type { ContactRecord, ContactUpdateDTO } from "@/lib/types/entities";
import { rowToContact, type ContactRow } from "@/lib/mappers/contact.mapper";

class ContactRepository
  implements ISingletonRepository<ContactRecord, ContactUpdateDTO>
{
  get(): ContactRecord {
    const row = getDb()
      .prepare("SELECT * FROM contact WHERE id = 1")
      .get() as ContactRow;
    return rowToContact(row);
  }

  update(data: ContactUpdateDTO): ContactRecord {
    const db = getDb();
    const sets: string[] = [];
    const params: Record<string, unknown> = {};
    const assign = (col: string, value: unknown) => {
      sets.push(`${col} = @${col}`);
      params[col] = value;
    };

    if (data.email !== undefined) assign("email", data.email);
    if (data.location !== undefined) assign("location", data.location);
    if (data.timezone !== undefined) assign("timezone", data.timezone);
    if (data.socialLinks !== undefined)
      assign("social_links", JSON.stringify(data.socialLinks));

    if (sets.length > 0) {
      sets.push("updated_at = datetime('now')");
      db.prepare(`UPDATE contact SET ${sets.join(", ")} WHERE id = 1`).run(params);
    }
    return this.get();
  }
}

export const contactRepository = new ContactRepository();
