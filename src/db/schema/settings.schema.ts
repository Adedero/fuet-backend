import { ulid } from "ulid";
import { timestamp } from "./timestamp.schema";
import { sqliteTable, integer, text } from "drizzle-orm/sqlite-core";

export const settings = sqliteTable("settings", {
  id: text()
    .primaryKey()
    .$defaultFn(() => ulid()),

  applicationsOpen: integer("applications_open", { mode: "boolean" }),
  applicationsOpenAt: integer("applications_open_at", { mode: "timestamp" }),
  applicationsClosedAt: integer("applications_closed_at", {
    mode: "timestamp"
  }),

  courseRegistrationsOpen: integer("course_registrations_open", {
    mode: "boolean"
  }),
  courseRegistrationsOpenAt: integer("course_registrations_open_at", {
    mode: "timestamp"
  }),
  courseRegistrationsClosedAt: integer("course_registrations_Closed_at", {
    mode: "timestamp"
  }),
  ...timestamp
});
