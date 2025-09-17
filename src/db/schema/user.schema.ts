import { sqliteTable, text, integer } from "drizzle-orm/sqlite-core";
import { timestamp } from "./timestamp.schema";

export enum UserRole {
  ADMIN = "admin",
  STUDENT = "student",
  STAFF = "staff",
  APPLICANT = "applicant"
}

export const user = sqliteTable("user", {
  id: text().primaryKey(),
  name: text().notNull(),
  email: text().notNull().unique(),
  emailVerified: integer("email_verified", { mode: "boolean" })
    .notNull()
    .default(false),
  image: text(),
  role: text({
    enum: [UserRole.ADMIN, UserRole.STAFF, UserRole.STUDENT, UserRole.APPLICANT]
  })
    .notNull()
    .default(UserRole.APPLICANT),
  ...timestamp
});
