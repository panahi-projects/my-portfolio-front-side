/**
 * Contact-messages repository — collection (public create, admin read/delete).
 * All SQL for the `messages` table lives here.
 */
import { getDb } from "@/lib/db";
import {
  buildPaginationMeta,
  type PaginatedResult,
  type PaginationOptions,
} from "./base.repository";
import type { MessageRecord, MessageCreateDTO } from "@/lib/types/entities";
import { rowToMessage, type MessageRow } from "@/lib/mappers/message.mapper";

class MessagesRepository {
  findAll(pagination: PaginationOptions): PaginatedResult<MessageRecord> {
    const db = getDb();
    const { total } = db
      .prepare("SELECT COUNT(*) AS total FROM messages")
      .get() as { total: number };

    const offset = (pagination.page - 1) * pagination.limit;
    const rows = db
      .prepare(
        `SELECT * FROM messages
         ORDER BY ${pagination.sort} ${pagination.order.toUpperCase()}, id DESC
         LIMIT @limit OFFSET @offset`
      )
      .all({ limit: pagination.limit, offset }) as MessageRow[];

    return {
      data: rows.map(rowToMessage),
      meta: buildPaginationMeta(total, pagination.page, pagination.limit),
    };
  }

  findById(id: number): MessageRecord | null {
    const row = getDb().prepare("SELECT * FROM messages WHERE id = ?").get(id) as
      | MessageRow
      | undefined;
    return row ? rowToMessage(row) : null;
  }

  create(data: MessageCreateDTO): MessageRecord {
    const info = getDb()
      .prepare(
        `INSERT INTO messages (name, email, subject, message)
         VALUES (@name, @email, @subject, @message)`
      )
      .run({
        name: data.name,
        email: data.email,
        subject: data.subject ?? null,
        message: data.message,
      });
    return this.findById(Number(info.lastInsertRowid))!;
  }

  delete(id: number): boolean {
    const info = getDb().prepare("DELETE FROM messages WHERE id = ?").run(id);
    return info.changes > 0;
  }
}

export const messagesRepository = new MessagesRepository();
