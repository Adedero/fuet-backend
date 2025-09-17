import { sqliteTable, text, integer } from "drizzle-orm/sqlite-core";
import { user } from "./user.schema";
import { timestamp } from "./timestamp.schema";

export const session = sqliteTable("session", {
  id: text().primaryKey(),
  userId: text("user_id")
    .notNull()
    .references(() => user.id),
  token: text().notNull(),
  expiresAt: integer("expires_at", { mode: "timestamp" }).notNull(),
  ipAddress: text("ip_address"),
  userAgent: text("user_agent"),
  ...timestamp
});
