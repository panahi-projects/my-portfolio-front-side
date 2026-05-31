/** Business logic for contact messages. */
import { messagesRepository } from "@/lib/repositories/messages.repository";
import type { PaginationOptions } from "@/lib/repositories/base.repository";
import { notFound } from "@/lib/http/response";
import type { MessageRecord, MessageCreateDTO } from "@/lib/types/entities";

/** SQL-safe sort columns; the first is the default. */
export const MESSAGES_SORTABLE = ["created_at", "name", "email"] as const;

export const messagesService = {
  list(pagination: PaginationOptions) {
    return messagesRepository.findAll(pagination);
  },

  create(data: MessageCreateDTO): MessageRecord {
    return messagesRepository.create(data);
  },

  remove(id: number): void {
    if (!messagesRepository.delete(id)) throw notFound("Message not found.");
  },
};
