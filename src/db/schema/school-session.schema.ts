import { sqliteTable, integer, text } from "drizzle-orm/sqlite-core";
import { ulid } from "ulid";
import { timestamp } from "./timestamp.schema";

export const schoolSession = sqliteTable("school_session", {
  id: text()
    .primaryKey()
    .$defaultFn(() => ulid()),
  name: text().notNull().unique(),
  startYear: integer("start_year").notNull(),
  currentYear: integer("current_year").notNull(),
  isCurrent: integer("is_current", { mode: "boolean" })
    .notNull()
    .default(false),
  ...timestamp
});
