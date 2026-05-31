/** Row → record adapter for contact `messages`. */
import type { MessageRecord } from "@/lib/types/entities";

export interface MessageRow {
  id: number;
  name: string;
  email: string;
  subject: string | null;
  message: string;
  created_at: string;
  updated_at: string;
}

export function rowToMessage(row: MessageRow): MessageRecord {
  return {
    id: row.id,
    name: row.name,
    email: row.email,
    subject: row.subject,
    message: row.message,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}
