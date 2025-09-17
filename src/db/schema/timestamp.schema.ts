import { integer } from "drizzle-orm/sqlite-core";
import { sql } from "drizzle-orm";

export const timestamp = {
  createdAt: integer("created_at", { mode: "timestamp" })
    .notNull()
    .default(sql`(strftime('%s','now'))`),
  updatedAt: integer("updated_at", { mode: "timestamp" })
    .notNull()
    .default(sql`(strftime('%s','now'))`)
};
