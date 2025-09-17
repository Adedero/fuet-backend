import { sqliteTable, text, integer } from "drizzle-orm/sqlite-core";
import { timestamp } from "./timestamp.schema";

// Verification Table
export const verification = sqliteTable("verification", {
  id: text().primaryKey(),
  identifier: text().notNull(),
  value: text().notNull(),
  expiresAt: integer("expires_at", { mode: "timestamp" }).notNull(),
  ...timestamp
});
